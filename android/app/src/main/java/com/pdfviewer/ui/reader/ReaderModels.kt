package com.pdfviewer.ui.reader

import android.graphics.Bitmap
import androidx.compose.runtime.Immutable

/**
 * A signature placed on a page. Position/size are stored as percentages of the
 * page box so they're resolution-independent (mirrors the web kit's xPct/yPct/wPct).
 */
@Immutable
data class PlacedSig(
    val id: Long,
    val pageIndex: Int,
    val bitmap: Bitmap,
    val xPct: Float,
    val yPct: Float,
    val wPct: Float,
)

/** A highlight rectangle drawn on a page (percent coords). */
@Immutable
data class Highlight(
    val id: Long,
    val pageIndex: Int,
    val xPct: Float,
    val yPct: Float,
    val wPct: Float,
    val hPct: Float,
    val color: Long, // ARGB
)
