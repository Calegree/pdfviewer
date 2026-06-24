package com.pdfviewer.ui.sign

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshots.SnapshotStateList
import androidx.compose.runtime.toMutableStateList
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.dp
import androidx.compose.material3.Text
import com.pdfviewer.ui.components.ButtonVariant
import com.pdfviewer.ui.components.PdfButton
import com.pdfviewer.ui.components.PdfIcon
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.PdfType
import com.pdfviewer.ui.theme.Radius
import com.pdfviewer.ui.theme.Space
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

@Composable
fun CaptureModal(onClose: () -> Unit, onDone: (Bitmap) -> Unit) {
    val context = LocalContext.current
    var mode by remember { mutableStateOf("choose") }
    var recents by remember { mutableStateOf(SignatureRecents.load(context)) }

    fun useSignature(bmp: Bitmap) {
        recents = SignatureRecents.add(context, bmp)
        onDone(bmp)
    }

    SheetScaffold(onClose = onClose) {
        when (mode) {
            "choose" -> Column {
                SheetTitle("Firmar documento", "Elige una firma guardada o añade una nueva.")
                if (recents.isNotEmpty()) {
                    RecentsRow(
                        items = recents,
                        onUse = { useSignature(it) },
                        onDelete = { recents = SignatureRecents.remove(context, it) },
                    )
                }
                Column(verticalArrangement = Arrangement.spacedBy(Space.s3)) {
                    ChooseOption("image-up", "Subir foto de la firma", "Le quitamos el fondo automáticamente") { mode = "upload" }
                    ChooseOption("pen-tool", "Dibujar firma", "Dibújala sobre fondo blanco") { mode = "draw" }
                }
            }
            "upload" -> UploadStep(onBack = { mode = "choose" }, onDone = { useSignature(it) })
            "draw" -> DrawStep(onBack = { mode = "choose" }, onDone = { useSignature(it) })
        }
    }
}

// ---- Sheet shell ------------------------------------------------------------

@Composable
fun SheetScaffold(onClose: () -> Unit, content: @Composable () -> Unit) {
    val c = PdfTheme.colors
    val bottomInset = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()
    Box(
        Modifier
            .fillMaxSize()
            .background(c.surfaceOverlay)
            .clickable(interactionSource = remember { MutableInteractionSource() }, indication = null) { onClose() },
        contentAlignment = Alignment.BottomCenter,
    ) {
        Column(
            Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(topStart = Radius.xxl, topEnd = Radius.xxl))
                .background(c.surfaceCard)
                .clickable(interactionSource = remember { MutableInteractionSource() }, indication = null) {}
                .padding(start = Space.s5, end = Space.s5, top = Space.s5)
                .padding(bottom = Space.s6 + bottomInset),
        ) {
            Box(
                Modifier
                    .align(Alignment.CenterHorizontally)
                    .padding(bottom = Space.s4)
                    .width(36.dp)
                    .height(5.dp)
                    .clip(Radius.shapeFull)
                    .background(c.borderStrong),
            )
            content()
        }
    }
}

@Composable
fun SheetTitle(title: String, sub: String? = null) {
    val c = PdfTheme.colors
    Column(Modifier.padding(bottom = Space.s4)) {
        Text(title, style = PdfType.h3, color = c.textPrimary)
        if (sub != null) {
            Spacer(Modifier.height(2.dp))
            Text(sub, style = PdfType.sm, color = c.textTertiary)
        }
    }
}

@Composable
private fun ChooseOption(icon: String, title: String, desc: String, onClick: () -> Unit) {
    val c = PdfTheme.colors
    Row(
        Modifier
            .fillMaxWidth()
            .clip(Radius.shapeLg)
            .border(1.dp, c.borderDefault, Radius.shapeLg)
            .clickable { onClick() }
            .padding(Space.s4),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(Space.s3),
    ) {
        Box(
            Modifier.size(44.dp).clip(Radius.shapeMd).background(c.brandSubtle),
            contentAlignment = Alignment.Center,
        ) { PdfIcon(icon, sizeDp = 22, tint = c.brand) }
        Column(Modifier.weight(1f)) {
            Text(title, style = PdfType.bodySemibold, color = c.textPrimary)
            Spacer(Modifier.height(2.dp))
            Text(desc, style = PdfType.sm, color = c.textTertiary)
        }
        PdfIcon("chevron-right", sizeDp = 18, tint = c.iconMuted)
    }
}

// ---- Recents row ------------------------------------------------------------

@Composable
private fun RecentsRow(
    items: List<SignatureRecents.Recent>,
    onUse: (Bitmap) -> Unit,
    onDelete: (java.io.File) -> Unit,
) {
    val c = PdfTheme.colors
    Column(Modifier.padding(bottom = Space.s5)) {
        Text("RECIENTES", style = PdfType.overline, color = c.textTertiary)
        Spacer(Modifier.height(Space.s2))
        Row(
            Modifier.fillMaxWidth().padding(vertical = 6.dp),
            horizontalArrangement = Arrangement.spacedBy(Space.s3),
        ) {
            items.take(6).forEach { rec ->
                Box {
                    Box(
                        Modifier
                            .size(width = 84.dp, height = 52.dp)
                            .clip(Radius.shapeMd)
                            .checkerboard()
                            .border(1.dp, c.borderDefault, Radius.shapeMd)
                            .clickable { onUse(rec.bitmap) }
                            .padding(6.dp),
                        contentAlignment = Alignment.Center,
                    ) {
                        Image(bitmap = rec.bitmap.asImageBitmap(), contentDescription = "Firma")
                    }
                    Box(
                        Modifier
                            .align(Alignment.TopEnd)
                            .offsetTopRight()
                            .size(20.dp)
                            .clip(androidx.compose.foundation.shape.CircleShape)
                            .background(c.surfaceInverse)
                            .clickable { onDelete(rec.file) },
                        contentAlignment = Alignment.Center,
                    ) { PdfIcon("x", sizeDp = 11, tint = c.textOnInverse) }
                }
            }
        }
    }
}

// ---- Upload step ------------------------------------------------------------

@Composable
private fun UploadStep(onBack: () -> Unit, onDone: (Bitmap) -> Unit) {
    val c = PdfTheme.colors
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var status by remember { mutableStateOf("idle") } // idle|processing|ready|error
    var result by remember { mutableStateOf<Bitmap?>(null) }

    val picker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { uri ->
        if (uri == null) return@rememberLauncherForActivityResult
        status = "processing"; result = null
        scope.launch {
            val processed = withContext(Dispatchers.IO) {
                runCatching {
                    context.contentResolver.openInputStream(uri)!!.use { BitmapFactory.decodeStream(it) }
                }.getOrNull()?.let { SignatureImage.processUpload(it) }
            }
            if (processed != null) { result = processed; status = "ready" } else status = "error"
        }
    }

    Column {
        SheetTitle("Subir foto de la firma", "Quitamos el fondo automáticamente para superponerla en el PDF.")
        Box(
            Modifier
                .fillMaxWidth()
                .height(190.dp)
                .clip(Radius.shapeLg)
                .then(if (status == "ready") Modifier.checkerboard() else Modifier.background(c.surfaceSunken))
                .border(1.dp, c.borderStrong, Radius.shapeLg)
                .padding(Space.s4),
            contentAlignment = Alignment.Center,
        ) {
            when (status) {
                "idle" -> Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    PdfIcon("image-up", sizeDp = 28, tint = c.iconMuted)
                    Spacer(Modifier.height(8.dp))
                    Text("Elige una foto de tu firma sobre papel blanco", style = PdfType.sm, color = c.textTertiary)
                }
                "processing" -> Text("Quitando el fondo…", style = PdfType.sm, color = c.textSecondary)
                "ready" -> result?.let { Image(bitmap = it.asImageBitmap(), contentDescription = "Firma") }
                "error" -> Text("No se pudo procesar la imagen.", style = PdfType.sm, color = c.danger)
            }
        }
        Spacer(Modifier.height(Space.s4))
        if (status == "ready") {
            Row(horizontalArrangement = Arrangement.spacedBy(Space.s3)) {
                PdfButton("Elegir otra", onClick = { picker.launch("image/*") }, variant = ButtonVariant.Secondary, fullWidth = true, modifier = Modifier.weight(1f))
                PdfButton("Usar firma", onClick = { result?.let(onDone) }, variant = ButtonVariant.Primary, fullWidth = true, modifier = Modifier.weight(1f))
            }
        } else {
            Row(horizontalArrangement = Arrangement.spacedBy(Space.s3)) {
                PdfButton("Atrás", onClick = onBack, variant = ButtonVariant.Ghost)
                PdfButton("Elegir foto", onClick = { picker.launch("image/*") }, variant = ButtonVariant.Primary, fullWidth = true, leadingIconName = "upload", modifier = Modifier.weight(1f))
            }
        }
    }
}

// ---- Draw step --------------------------------------------------------------

@Composable
private fun DrawStep(onBack: () -> Unit, onDone: (Bitmap) -> Unit) {
    val c = PdfTheme.colors
    val density = LocalDensity.current
    val strokes = remember { mutableListOf<List<Offset>>().toMutableStateList() }
    var current by remember { mutableStateOf<List<Offset>>(emptyList()) }
    var canvasSize by remember { mutableStateOf(androidx.compose.ui.unit.IntSize.Zero) }
    val hasInk = strokes.isNotEmpty() || current.size > 1

    Column {
        SheetTitle("Dibujar firma", "Dibuja tu firma con el dedo. La superponemos transparente.")
        Box(
            Modifier
                .fillMaxWidth()
                .height(190.dp)
                .clip(Radius.shapeLg)
                .background(Color.White)
                .border(1.dp, c.borderDefault, Radius.shapeLg),
        ) {
            Canvas(
                Modifier
                    .fillMaxSize()
                    .pointerInput(Unit) {
                        canvasSize = size
                        detectDragGestures(
                            onDragStart = { current = listOf(it) },
                            onDrag = { change, _ -> change.consume(); current = current + change.position },
                            onDragEnd = { if (current.size > 1) strokes.add(current); current = emptyList() },
                        )
                    },
            ) {
                val w = with(density) { 2.6.dp.toPx() }
                (strokes + listOf(current)).forEach { path ->
                    for (i in 1 until path.size) {
                        drawLine(Color(0xFF14181A), path[i - 1], path[i], strokeWidth = w, cap = StrokeCap.Round)
                    }
                }
            }
            // Baseline + hint
            if (!hasInk) {
                Text(
                    "Firma aquí",
                    style = PdfType.sm,
                    color = c.borderStrong,
                    modifier = Modifier.align(Alignment.Center),
                )
            }
        }
        Spacer(Modifier.height(Space.s4))
        Row(horizontalArrangement = Arrangement.spacedBy(Space.s3)) {
            PdfButton("Atrás", onClick = onBack, variant = ButtonVariant.Ghost)
            PdfButton("Limpiar", onClick = { strokes.clear(); current = emptyList() }, variant = ButtonVariant.Secondary, leadingIconName = "eraser", enabled = hasInk)
            PdfButton(
                "Listo",
                onClick = {
                    val bmp = renderStrokesToBitmap(strokes, canvasSize, with(density) { 2.6.dp.toPx() })
                    if (bmp != null) onDone(SignatureImage.trim(bmp, pad = 12))
                },
                variant = ButtonVariant.Primary,
                fullWidth = true,
                enabled = hasInk,
                modifier = Modifier.weight(1f),
            )
        }
    }
}

private fun renderStrokesToBitmap(
    strokes: List<List<Offset>>,
    size: androidx.compose.ui.unit.IntSize,
    strokeWidthPx: Float,
): Bitmap? {
    if (size.width <= 0 || size.height <= 0) return null
    val bmp = Bitmap.createBitmap(size.width, size.height, Bitmap.Config.ARGB_8888)
    val canvas = android.graphics.Canvas(bmp)
    val paint = android.graphics.Paint().apply {
        color = android.graphics.Color.parseColor("#14181A")
        strokeWidth = strokeWidthPx
        strokeCap = android.graphics.Paint.Cap.ROUND
        strokeJoin = android.graphics.Paint.Join.ROUND
        style = android.graphics.Paint.Style.STROKE
        isAntiAlias = true
    }
    strokes.forEach { path ->
        for (i in 1 until path.size) {
            canvas.drawLine(path[i - 1].x, path[i - 1].y, path[i].x, path[i].y, paint)
        }
    }
    return bmp
}

// ---- small modifiers --------------------------------------------------------

private fun Modifier.offsetTopRight() = this.offset(x = 7.dp, y = (-7).dp)
