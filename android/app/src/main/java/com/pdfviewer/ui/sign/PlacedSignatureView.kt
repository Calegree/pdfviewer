package com.pdfviewer.ui.sign

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.layout.boundsInWindow
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import com.pdfviewer.ui.components.PdfIcon
import com.pdfviewer.ui.reader.PlacedSig
import com.pdfviewer.ui.theme.PdfTheme
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * Draggable / resizable signature overlay.
 *
 * Gestures use **local pixel state** updated live, and the element is positioned
 * with `offset { IntOffset(...) }` (layout phase, no recomposition of the parent
 * list). Coordinates are only pushed up to the parent on drag END. Updating the
 * parent on every frame recomposed the whole page item mid-gesture, which made
 * dragging feel "stuck" and made the resize oscillate — this avoids that.
 *
 * Handles sit INSIDE the (padded) container bounds so they actually receive touch.
 */
private val HANDLE = 32.dp

@Composable
fun PlacedSignatureView(
    sig: PlacedSig,
    active: Boolean,
    pageWidthDp: Dp,
    pageHeightDp: Dp,
    onSelect: () -> Unit,
    onChange: (xPct: Float?, yPct: Float?, wPct: Float?) -> Unit,
    onDelete: () -> Unit,
    onActiveBounds: (Rect) -> Unit = {},
) {
    val c = PdfTheme.colors
    val density = LocalDensity.current
    val pageWpx = with(density) { pageWidthDp.toPx() }
    val pageHpx = with(density) { pageHeightDp.toPx() }
    val padPx = with(density) { (HANDLE / 2).toPx() }
    val aspect = sig.bitmap.width.toFloat() / sig.bitmap.height.toFloat()

    // Live local state in pixels — seeded from the model, re-seeded only when a
    // different signature takes this slot (key = sig.id).
    var xPx by remember(sig.id) { mutableFloatStateOf(pageWpx * sig.xPct / 100f) }
    var yPx by remember(sig.id) { mutableFloatStateOf(pageHpx * sig.yPct / 100f) }
    var wPx by remember(sig.id) { mutableFloatStateOf(pageWpx * sig.wPct / 100f) }
    val hPx = wPx / aspect

    fun clampF(v: Float, lo: Float, hi: Float) = max(lo, min(if (hi < lo) lo else hi, v))
    fun pushChange() {
        onChange(
            (xPx / pageWpx * 100f).coerceIn(0f, 100f),
            (yPx / pageHpx * 100f).coerceIn(0f, 100f),
            (wPx / pageWpx * 100f).coerceIn(2f, 100f),
        )
    }

    val containerW = with(density) { (wPx + padPx * 2).toDp() }
    val containerH = with(density) { (hPx + padPx * 2).toDp() }
    val sigWDp = with(density) { wPx.toDp() }
    val sigHDp = with(density) { hPx.toDp() }

    Box(
        Modifier
            .offset { IntOffset((xPx - padPx).roundToInt(), (yPx - padPx).roundToInt()) }
            .size(width = containerW, height = containerH)
            .then(
                if (active) Modifier.onGloballyPositioned { onActiveBounds(it.boundsInWindow()) }
                else Modifier
            ),
    ) {
        // Signature body — drag anywhere on it to move.
        Box(
            Modifier
                .align(Alignment.Center)
                .size(width = sigWDp, height = sigHDp)
                .border(
                    width = if (active) 1.5.dp else 1.dp,
                    color = if (active) c.brand else c.brand.copy(alpha = 0.38f),
                    shape = RoundedCornerShape(2.dp),
                )
                .pointerInput(sig.id) {
                    detectDragGestures(
                        onDragStart = { onSelect() },
                        onDragEnd = { pushChange() },
                        onDrag = { change, drag ->
                            change.consume()
                            xPx = clampF(xPx + drag.x, 0f, pageWpx - wPx)
                            yPx = clampF(yPx + drag.y, 0f, pageHpx - hPx)
                        },
                    )
                },
        ) {
            Image(
                bitmap = sig.bitmap.asImageBitmap(),
                contentDescription = "Firma",
                contentScale = ContentScale.Fit,
                modifier = Modifier.size(width = sigWDp, height = sigHDp),
            )
        }

        if (active) {
            // Resize handle — bottom-right; drag horizontally to scale.
            Box(
                Modifier
                    .align(Alignment.BottomEnd)
                    .size(HANDLE)
                    .pointerInput(sig.id) {
                        detectDragGestures(
                            onDragEnd = { pushChange() },
                            onDrag = { change, drag ->
                                change.consume()
                                val minW = pageWpx * 0.12f
                                val maxW = pageWpx * 0.95f
                                wPx = clampF(wPx + drag.x, minW, maxW)
                                // keep inside the page after growing
                                xPx = clampF(xPx, 0f, max(0f, pageWpx - wPx))
                                yPx = clampF(yPx, 0f, max(0f, pageHpx - wPx / aspect))
                            },
                        )
                    },
                contentAlignment = Alignment.Center,
            ) {
                Box(
                    Modifier
                        .size(20.dp)
                        .clip(CircleShape)
                        .background(c.brand)
                        .border(2.dp, Color.White, CircleShape),
                )
            }

            // Delete — top-right.
            Box(
                Modifier
                    .align(Alignment.TopEnd)
                    .size(HANDLE)
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                    ) { onDelete() },
                contentAlignment = Alignment.Center,
            ) {
                Box(
                    Modifier
                        .size(22.dp)
                        .clip(CircleShape)
                        .background(c.danger)
                        .border(2.dp, Color.White, CircleShape),
                    contentAlignment = Alignment.Center,
                ) {
                    PdfIcon("x", sizeDp = 12, tint = Color.White)
                }
            }
        }
    }
}
