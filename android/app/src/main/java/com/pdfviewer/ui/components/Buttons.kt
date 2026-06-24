package com.pdfviewer.ui.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.PdfType
import com.pdfviewer.ui.theme.Radius
import com.pdfviewer.ui.theme.Space

enum class ButtonVariant { Primary, Secondary, Ghost, Danger }
enum class ControlSize { Sm, Md, Lg }

/** DS Button — ported from components/actions/Button.jsx. */
@Composable
fun PdfButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: ButtonVariant = ButtonVariant.Primary,
    size: ControlSize = ControlSize.Md,
    fullWidth: Boolean = false,
    enabled: Boolean = true,
    leadingIconName: String? = null,
) {
    val c = PdfTheme.colors
    val height = when (size) {
        ControlSize.Sm -> Space.controlSm
        ControlSize.Md -> Space.controlMd
        ControlSize.Lg -> Space.controlLg
    }
    val hPad = when (size) {
        ControlSize.Sm -> Space.s3
        ControlSize.Md -> Space.s4
        ControlSize.Lg -> Space.s5
    }
    val radius = if (size == ControlSize.Sm) Radius.shapeSm else Radius.shapeMd
    val style = when (size) {
        ControlSize.Sm -> PdfType.smSemibold
        ControlSize.Lg -> PdfType.bodyLg.copy(fontWeight = PdfType.bodySemibold.fontWeight)
        else -> PdfType.bodySemibold
    }

    val bg: Color
    val fg: Color
    val border: BorderStroke?
    when (variant) {
        ButtonVariant.Primary -> { bg = c.brand; fg = c.onBrand; border = null }
        ButtonVariant.Danger -> { bg = c.danger; fg = Color.White; border = null }
        ButtonVariant.Secondary -> { bg = c.surfaceCard; fg = c.textPrimary; border = BorderStroke(1.dp, c.borderDefault) }
        ButtonVariant.Ghost -> { bg = Color.Transparent; fg = c.textPrimary; border = null }
    }

    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val scale by animateFloatAsState(if (pressed && enabled) 0.97f else 1f, label = "btnScale")

    Row(
        modifier = modifier
            .then(if (fullWidth) Modifier.fillMaxWidth() else Modifier)
            .scale(scale)
            .height(height)
            .defaultMinSize(minWidth = height)
            .clip(radius)
            .background(if (enabled) bg else bg.copy(alpha = 0.5f))
            .then(if (border != null) Modifier.border(border, radius) else Modifier)
            .clickable(enabled = enabled, interactionSource = interaction, indication = null) { onClick() }
            .padding(horizontal = hPad),
        horizontalArrangement = Arrangement.spacedBy(Space.s2, Alignment.CenterHorizontally),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        val content = if (enabled) fg else fg.copy(alpha = 0.6f)
        CompositionLocalProvider(LocalContentColor provides content) {
            if (leadingIconName != null) PdfIcon(leadingIconName, sizeDp = 16, tint = content)
            Text(text, style = style, color = content, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
    }
}

/** DS IconButton — ported from components/actions/IconButton.jsx. */
@Composable
fun PdfIconButton(
    iconName: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    size: ControlSize = ControlSize.Md,
    active: Boolean = false,
    enabled: Boolean = true,
    iconFill: Boolean = false, // bookmark filled state, etc.
) {
    val c = PdfTheme.colors
    val box = when (size) {
        ControlSize.Sm -> Space.controlSm
        ControlSize.Md -> Space.controlMd
        ControlSize.Lg -> Space.controlLg
    }
    val radius = if (size == ControlSize.Sm) Radius.shapeSm else Radius.shapeMd
    val bg = if (active) c.brandSubtle else Color.Transparent
    val tint = if (active) c.brand else c.iconDefault

    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val scale by animateFloatAsState(if (pressed && enabled) 0.92f else 1f, label = "iconBtnScale")

    Box(
        modifier = modifier
            .scale(scale)
            .size(box)
            .clip(radius)
            .background(bg)
            .clickable(enabled = enabled, interactionSource = interaction, indication = null) { onClick() },
        contentAlignment = Alignment.Center,
    ) {
        PdfIcon(if (iconFill) iconName else iconName, sizeDp = 20, tint = if (enabled) tint else tint.copy(alpha = 0.4f))
    }
}
