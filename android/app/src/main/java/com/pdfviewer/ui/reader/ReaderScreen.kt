package com.pdfviewer.ui.reader

import android.content.Intent
import android.graphics.Bitmap
import android.net.Uri
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.calculateCentroid
import androidx.compose.foundation.gestures.calculatePan
import androidx.compose.foundation.gestures.calculateZoom
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.toMutableStateList
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInWindow
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.material3.Text
import com.pdfviewer.data.PdfDoc
import com.pdfviewer.ui.components.PdfIcon
import com.pdfviewer.ui.components.PdfIconButton
import com.pdfviewer.ui.sign.CaptureModal
import com.pdfviewer.ui.sign.HighlightSheet
import com.pdfviewer.ui.sign.MoreMenu
import com.pdfviewer.ui.sign.PlaceBar
import com.pdfviewer.ui.sign.PlacedSignatureView
import com.pdfviewer.ui.sign.SaveSheet
import com.pdfviewer.ui.sign.Toast
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.PdfType
import com.pdfviewer.ui.theme.Radius
import com.pdfviewer.ui.theme.Space

private val HighlightColors = listOf(0xFFFDE68A, 0xFFBBF7D0, 0xFFBFDBFE, 0xFFFBCFE8)

@Composable
fun ReaderScreen(doc: PdfDoc, onBack: () -> Unit) {
    val c = PdfTheme.colors
    val context = LocalContext.current
    val session by rememberPdfSession(doc.uri)

    val listState = rememberLazyListState()
    var highlightMode by remember { mutableStateOf(false) }
    var bookmarked by remember { mutableStateOf(false) }
    var moreMenu by remember { mutableStateOf(false) }
    var capturing by remember { mutableStateOf(false) }
    var saving by remember { mutableStateOf(false) }
    var hlColor by remember { mutableLongStateOf(HighlightColors.first()) }
    var toast by remember { mutableStateOf<String?>(null) }
    var activeId by remember { mutableLongStateOf(-1L) }
    val nextId = remember { mutableLongStateOf(1L) }

    val placed = remember { mutableListOf<PlacedSig>().toMutableStateList() }
    val highlights = remember { mutableListOf<Highlight>().toMutableStateList() }

    // Pinch-to-zoom: two-finger gesture scales/pans the whole page area. One
    // finger pans the document when zoomed (unless it lands on the signature).
    var scale by remember { mutableFloatStateOf(1f) }
    var pan by remember { mutableStateOf(Offset.Zero) }
    var boxOffset by remember { mutableStateOf(Offset.Zero) }     // page area position in window
    var activeSigBounds by remember { mutableStateOf<Rect?>(null) } // active signature bounds in window

    LaunchedEffect(activeId) { if (activeId == -1L) activeSigBounds = null }

    val pageCount = session?.pageCount ?: doc.pages
    val currentPage by remember {
        derivedStateOf { (listState.firstVisibleItemIndex + 1).coerceIn(1, maxOf(1, pageCount)) }
    }
    val placing = placed.isNotEmpty()

    LaunchedEffect(toast) {
        if (toast != null) {
            kotlinx.coroutines.delay(2600)
            toast = null
        }
    }

    fun onCaptured(bmp: Bitmap) {
        capturing = false
        val id = nextId.longValue++
        val k = placed.size % 3
        placed.add(
            PlacedSig(id, currentPage - 1, bmp, xPct = 26f + k * 7, yPct = 54f + k * 8, wPct = 40f)
        )
        activeId = id
    }
    fun cancelPlacing() { placed.clear(); activeId = -1L }
    fun finishSign(msg: String) { saving = false; cancelPlacing(); toast = msg }

    Box(Modifier.fillMaxSize().background(c.surfacePage)) {
        Column(Modifier.fillMaxSize()) {
            TopBar(
                doc = doc,
                onBack = onBack,
                onMore = { moreMenu = true },
            )

            Box(
                Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .clipToBounds()
                    .onGloballyPositioned { boxOffset = it.positionInWindow() }
                    .pointerInput(Unit) {
                        awaitEachGesture {
                            // Decide at touch-down whether this gesture pans the document.
                            // If the finger lands on the active signature, we leave the drag
                            // to it; otherwise (and only when zoomed) we pan the document.
                            val down = awaitFirstDown(requireUnconsumed = false)
                            val downWindow = boxOffset + down.position
                            val onSignature = activeSigBounds?.contains(downWindow) == true
                            val panning = scale > 1f && !onSignature
                            var anyPressed: Boolean
                            do {
                                val ev = awaitPointerEvent(PointerEventPass.Initial)
                                anyPressed = ev.changes.any { it.pressed }
                                val count = ev.changes.count { it.pressed }
                                if (count >= 2) {
                                    // Pinch zoom (+ two-finger pan).
                                    val zoomChange = ev.calculateZoom()
                                    val panChange = ev.calculatePan()
                                    val centroid = ev.calculateCentroid(useCurrent = true)
                                    val old = scale
                                    val new = (old * zoomChange).coerceIn(1f, 5f)
                                    val center = Offset(size.width / 2f, size.height / 2f)
                                    var np = (centroid - center) * (1f - new / old) + pan * (new / old) + panChange
                                    val mx = (new - 1f) * size.width / 2f
                                    val my = (new - 1f) * size.height / 2f
                                    np = Offset(np.x.coerceIn(-mx, mx), np.y.coerceIn(-my, my))
                                    scale = new
                                    pan = if (new <= 1f) Offset.Zero else np
                                    ev.changes.forEach { it.consume() }
                                } else if (count == 1 && panning) {
                                    // One-finger document pan (zoomed, not on a signature).
                                    val panChange = ev.calculatePan()
                                    if (panChange != Offset.Zero) {
                                        val maxX = (scale - 1f) * size.width / 2f
                                        val maxY = (scale - 1f) * size.height / 2f
                                        val desiredX = pan.x + panChange.x
                                        val desiredY = pan.y + panChange.y
                                        val clampedX = desiredX.coerceIn(-maxX, maxX)
                                        val clampedY = desiredY.coerceIn(-maxY, maxY)
                                        val overflowY = desiredY - clampedY
                                        pan = Offset(clampedX, clampedY)
                                        if (overflowY != 0f) listState.dispatchRawDelta(-overflowY / scale)
                                        ev.changes.forEach { it.consume() }
                                    }
                                }
                            } while (anyPressed)
                        }
                    },
            ) {
            LazyColumn(
                state = listState,
                userScrollEnabled = scale <= 1f, // when zoomed, panning is driven by the gesture above
                modifier = Modifier
                    .fillMaxSize()
                    .graphicsLayer {
                        scaleX = scale; scaleY = scale
                        translationX = pan.x; translationY = pan.y
                    },
                contentPadding = PaddingValues(vertical = Space.s5, horizontal = Space.s4),
                verticalArrangement = Arrangement.spacedBy(Space.s4),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                items(count = maxOf(1, pageCount)) { index ->
                    PageItem(
                        session = session,
                        index = index,
                        placed = placed.filter { it.pageIndex == index },
                        highlights = highlights.filter { it.pageIndex == index },
                        highlightMode = highlightMode && !placing,
                        activeId = activeId,
                        onAddHighlight = { xPct, yPct ->
                            highlights.add(
                                Highlight(nextId.longValue++, index, xPct, (yPct - 1.6f).coerceAtLeast(0f), 64f, 3.2f, hlColor)
                            )
                        },
                        onSelectSig = { activeId = it },
                        onChangeSig = { id, nx, ny, nw ->
                            val i = placed.indexOfFirst { it.id == id }
                            if (i >= 0) {
                                val s = placed[i]
                                placed[i] = s.copy(
                                    xPct = nx ?: s.xPct, yPct = ny ?: s.yPct, wPct = nw ?: s.wPct,
                                )
                            }
                        },
                        onDeleteSig = { id ->
                            placed.removeAll { it.id == id }
                            activeId = placed.lastOrNull()?.id ?: -1L
                        },
                        onActiveSigBounds = { activeSigBounds = it },
                    )
                }
            }
            } // end zoom Box wrapping the page list

            if (placing) {
                PlaceBar(
                    count = placed.size,
                    onCancel = { cancelPlacing() },
                    onAdd = { capturing = true },
                    onSave = { saving = true },
                )
            } else {
                BottomBar(
                    current = currentPage,
                    total = maxOf(1, pageCount),
                    onSign = { capturing = true },
                    bookmarked = bookmarked,
                    onToggleBookmark = { bookmarked = !bookmarked },
                    onShare = { shareDoc(context, doc) },
                    onThumbnails = { toast = "Miniaturas" },
                )
            }
        }

        if (placing) {
            Box(
                Modifier.fillMaxWidth().padding(top = Space.s16),
                contentAlignment = Alignment.TopCenter,
            ) {
                Text(
                    "Toca una firma para seleccionar · arrastra para mover",
                    style = PdfType.caption,
                    color = c.textOnInverse,
                    modifier = Modifier
                        .padding(top = Space.s8)
                        .clip(Radius.shapeFull)
                        .background(c.surfaceInverse)
                        .padding(horizontal = Space.s3, vertical = 6.dp),
                )
            }
        }

        if (highlightMode && !placing) {
            HighlightSheet(
                colors = HighlightColors,
                selected = hlColor,
                onSelect = { hlColor = it },
                modifier = Modifier.align(Alignment.BottomCenter).padding(bottom = 72.dp),
            )
        }

        toast?.let { Toast(it, Modifier.align(Alignment.BottomCenter).padding(bottom = 90.dp)) }

        if (moreMenu) MoreMenu(onClose = { moreMenu = false }, onSign = { capturing = true })
        if (capturing) CaptureModal(onClose = { capturing = false }, onDone = ::onCaptured)
        if (saving) SaveSheet(
            count = placed.size,
            onClose = { saving = false },
            onSend = { finishSign("Documento firmado enviado") },
            onSave = { dest -> finishSign("Guardado en /$dest") },
        )
    }
}

@Composable
private fun TopBar(doc: PdfDoc, onBack: () -> Unit, onMore: () -> Unit) {
    val c = PdfTheme.colors
    val topInset = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    Row(
        Modifier
            .fillMaxWidth()
            .background(c.surfaceCard)
            .padding(top = topInset)
            .padding(horizontal = Space.s2, vertical = Space.s2),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(Space.s2),
    ) {
        PdfIconButton(iconName = "arrow-left", onClick = onBack)
        Column(Modifier.weight(1f)) {
            Text(doc.title, style = PdfType.bodySemibold, color = c.textPrimary, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text("${doc.sizeLabel} · ${doc.pages} páginas", style = PdfType.monoMicro, color = c.textTertiary, maxLines = 1)
        }
        PdfIconButton(iconName = "more-vertical", onClick = onMore)
    }
}

@Composable
private fun BottomBar(
    current: Int,
    total: Int,
    onSign: () -> Unit,
    bookmarked: Boolean,
    onToggleBookmark: () -> Unit,
    onShare: () -> Unit,
    onThumbnails: () -> Unit,
) {
    val c = PdfTheme.colors
    val bottomInset = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()
    Row(
        Modifier
            .fillMaxWidth()
            .background(c.surfaceCard)
            .padding(bottom = bottomInset)
            .padding(horizontal = Space.s3, vertical = Space.s2),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
    ) {
        PdfIconButton(iconName = "layout-grid", onClick = onThumbnails)
        // Direct access to signing from the toolbar (replaces the highlighter).
        PdfIconButton(iconName = "pen-tool", active = true, onClick = onSign)
        Box(
            Modifier.clip(Radius.shapeFull).background(c.surfaceSunken).padding(horizontal = 12.dp, vertical = 6.dp),
        ) {
            Text("$current / $total", style = PdfType.monoSm, color = c.textSecondary)
        }
        PdfIconButton(iconName = "bookmark", active = bookmarked, onClick = onToggleBookmark)
        PdfIconButton(iconName = "share-2", onClick = onShare)
    }
}

/** Fires the system share sheet for the document's PDF. */
private fun shareDoc(context: android.content.Context, doc: PdfDoc) {
    val uri = Uri.parse(doc.uri)
    val intent = Intent(Intent.ACTION_SEND).apply {
        type = "application/pdf"
        putExtra(Intent.EXTRA_STREAM, uri)
        putExtra(Intent.EXTRA_TITLE, doc.title)
        clipData = android.content.ClipData.newRawUri(doc.title, uri)
        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
    }
    context.startActivity(Intent.createChooser(intent, "Compartir PDF").apply {
        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    })
}

@Composable
private fun PageItem(
    session: com.pdfviewer.data.PdfRenderSession?,
    index: Int,
    placed: List<PlacedSig>,
    highlights: List<Highlight>,
    highlightMode: Boolean,
    activeId: Long,
    onAddHighlight: (xPct: Float, yPct: Float) -> Unit,
    onSelectSig: (Long) -> Unit,
    onChangeSig: (id: Long, xPct: Float?, yPct: Float?, wPct: Float?) -> Unit,
    onDeleteSig: (Long) -> Unit,
    onActiveSigBounds: (Rect) -> Unit,
) {
    val c = PdfTheme.colors
    val density = LocalDensity.current

    BoxWithConstraints(Modifier.fillMaxWidth()) {
        val pageW = maxWidth // captured here (BoxWithConstraints scope) for use in nested Box scopes
        val widthPx = with(density) { pageW.toPx().toInt() }
        // Oversample the render so pinch-zoom stays sharp; displayed downscaled at 1x.
        val renderPx = (widthPx * 1.5f).toInt().coerceAtMost(1800)
        val bmp = remember(session, index, renderPx) { mutableStateOf<Bitmap?>(null) }
        LaunchedEffect(session, index, renderPx) {
            if (session != null && index < session.pageCount && renderPx > 0) {
                bmp.value = runCatching { session.renderPage(index, renderPx) }.getOrNull()
            }
        }
        val b = bmp.value
        val aspect = if (b != null) b.width.toFloat() / b.height.toFloat() else 0.773f // ~A4

        Box(
            Modifier
                .fillMaxWidth()
                .aspectRatio(aspect)
                .shadow(6.dp, Radius.shapeXs, clip = false)
                .clip(Radius.shapeXs)
                .background(Color.White)
                .then(
                    if (highlightMode) Modifier.pointerInput(index) {
                        detectTapGestures { offset ->
                            onAddHighlight(
                                (offset.x / size.width * 100f).coerceIn(0f, 100f),
                                (offset.y / size.height * 100f).coerceIn(0f, 100f),
                            )
                        }
                    } else Modifier
                ),
        ) {
            if (b != null) {
                Image(bitmap = b.asImageBitmap(), contentDescription = "Página ${index + 1}", modifier = Modifier.fillMaxSize())
            }

            // Highlights
            val parentW = pageW
            val parentH = pageW / aspect
            highlights.forEach { h ->
                Box(
                    Modifier
                        .padding(start = parentW * (h.xPct / 100f), top = parentH * (h.yPct / 100f))
                        .width(parentW * (h.wPct / 100f))
                        .height(parentH * (h.hPct / 100f))
                        .clip(Radius.shapeXs)
                        .background(Color(h.color).copy(alpha = 0.55f)),
                )
            }

            // Placed signatures
            placed.forEach { sig ->
                PlacedSignatureView(
                    sig = sig,
                    active = sig.id == activeId,
                    pageWidthDp = pageW,
                    pageHeightDp = pageW / aspect,
                    onSelect = { onSelectSig(sig.id) },
                    onChange = { nx, ny, nw -> onChangeSig(sig.id, nx, ny, nw) },
                    onDelete = { onDeleteSig(sig.id) },
                    onActiveBounds = onActiveSigBounds,
                )
            }
        }
    }
}
