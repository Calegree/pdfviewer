package com.pdfviewer.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.unit.dp
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.Radius
import com.pdfviewer.ui.theme.Space

/**
 * DS Card — surface with 1px border + whisper of elevation.
 * `interactive` makes the whole card tappable.
 */
@Composable
fun PdfCard(
    modifier: Modifier = Modifier,
    interactive: Boolean = false,
    onClick: (() -> Unit)? = null,
    padding: PaddingValues = PaddingValues(Space.s4),
    shape: RoundedCornerShape = Radius.shapeLg,
    content: @Composable () -> Unit,
) {
    val c = PdfTheme.colors
    var m = modifier
        .shadow(1.dp, shape, clip = false)
        .clip(shape)
        .background(c.surfaceCard)
        .border(1.dp, c.borderSubtle, shape)
    if (interactive && onClick != null) {
        m = m.clickable { onClick() }
    }
    androidx.compose.foundation.layout.Box(m.padding(padding)) { content() }
}
