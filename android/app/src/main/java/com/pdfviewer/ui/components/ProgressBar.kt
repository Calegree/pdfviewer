package com.pdfviewer.ui.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.dp
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.Radius

/** DS ProgressBar — determinate track + brand fill. */
@Composable
fun PdfProgressBar(progress: Float, modifier: Modifier = Modifier) {
    val c = PdfTheme.colors
    val p by animateFloatAsState(progress.coerceIn(0f, 1f), label = "progress")
    Box(
        modifier
            .fillMaxWidth()
            .height(6.dp)
            .clip(Radius.shapeFull)
            .background(c.surfaceSunken),
    ) {
        Box(
            Modifier
                .fillMaxWidth(p)
                .fillMaxHeight()
                .clip(Radius.shapeFull)
                .background(c.brand),
        )
    }
}
