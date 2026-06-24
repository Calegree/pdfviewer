package com.pdfviewer.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.dp
import androidx.compose.material3.Text
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.PdfType

/** DS Avatar — initials chip. */
@Composable
fun PdfAvatar(name: String, small: Boolean = false) {
    val c = PdfTheme.colors
    val box = if (small) 32.dp else 40.dp
    val initials = name.trim().split(" ").filter { it.isNotEmpty() }
        .take(2).joinToString("") { it.first().uppercase() }
    Box(
        modifier = Modifier.size(box).clip(CircleShape).background(c.brandSubtle),
        contentAlignment = Alignment.Center,
    ) {
        Text(initials, style = PdfType.smSemibold, color = c.brand)
    }
}
