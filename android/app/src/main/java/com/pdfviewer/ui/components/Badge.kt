package com.pdfviewer.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.PdfType
import com.pdfviewer.ui.theme.Radius
import com.pdfviewer.ui.theme.Space
import androidx.compose.material3.Text

enum class BadgeTone { Neutral, Brand, Success, Warning, Danger, Info }

/** DS Badge — small status pill, ported from components/display/Badge.jsx. */
@Composable
fun PdfBadge(
    text: String,
    tone: BadgeTone = BadgeTone.Neutral,
    small: Boolean = false,
    dot: Boolean = false,
) {
    val c = PdfTheme.colors
    val bg: Color
    val fg: Color
    when (tone) {
        BadgeTone.Neutral -> { bg = c.surfaceSunken; fg = c.textSecondary }
        BadgeTone.Brand -> { bg = c.brandSubtle; fg = c.brand }
        BadgeTone.Success -> { bg = c.successSubtle; fg = c.success }
        BadgeTone.Warning -> { bg = c.warningSubtle; fg = c.warning }
        BadgeTone.Danger -> { bg = c.dangerSubtle; fg = c.danger }
        BadgeTone.Info -> { bg = c.infoSubtle; fg = c.info }
    }
    Row(
        modifier = Modifier
            .height(if (small) 18.dp else 22.dp)
            .clip(Radius.shapeFull)
            .background(bg)
            .padding(horizontal = if (small) Space.s2 else Space.s3),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(Space.s1),
    ) {
        if (dot) {
            Box(Modifier.size(6.dp).clip(CircleShape).background(fg))
        }
        Text(text, style = if (small) PdfType.micro else PdfType.caption.copy(fontWeight = PdfType.micro.fontWeight), color = fg)
    }
}
