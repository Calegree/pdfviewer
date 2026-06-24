package com.pdfviewer.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Text
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.PdfType
import com.pdfviewer.ui.theme.Radius
import com.pdfviewer.ui.theme.Space
import androidx.compose.ui.text.TextStyle
import androidx.compose.foundation.text.selection.LocalTextSelectionColors
import androidx.compose.foundation.text.selection.TextSelectionColors
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.graphics.SolidColor

/** DS Input — single-line field, ported from components/forms/Input.jsx. */
@Composable
fun PdfInput(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    placeholder: String = "",
    leadingIconName: String? = null,
    imeAction: ImeAction = ImeAction.Search,
) {
    val c = PdfTheme.colors
    val interaction = remember { MutableInteractionSource() }
    val focused by interaction.collectIsFocusedAsState()
    val borderColor = if (focused) c.borderFocus else c.borderDefault

    Row(
        modifier = modifier
            .fillMaxWidth()
            .height(Space.controlMd)
            .clip(Radius.shapeMd)
            .background(c.surfaceCard)
            .border(1.dp, borderColor, Radius.shapeMd)
            .padding(horizontal = Space.s3),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = androidx.compose.foundation.layout.Arrangement.spacedBy(Space.s2),
    ) {
        if (leadingIconName != null) {
            PdfIcon(leadingIconName, sizeDp = 16, tint = c.iconMuted)
        }
        val selectionColors = TextSelectionColors(handleColor = c.brand, backgroundColor = c.brand.copy(alpha = 0.25f))
        CompositionLocalProvider(LocalTextSelectionColors provides selectionColors) {
            Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                BasicTextField(
                    value = value,
                    onValueChange = onValueChange,
                    singleLine = true,
                    interactionSource = interaction,
                    textStyle = TextStyle(
                        fontFamily = PdfType.body.fontFamily,
                        fontSize = PdfType.body.fontSize,
                        color = c.textPrimary,
                    ),
                    cursorBrush = SolidColor(c.brand),
                    keyboardOptions = KeyboardOptions(imeAction = imeAction),
                    modifier = Modifier.fillMaxWidth(),
                )
                if (value.isEmpty()) {
                    Text(placeholder, style = PdfType.body, color = c.textTertiary)
                }
            }
        }
    }
}
