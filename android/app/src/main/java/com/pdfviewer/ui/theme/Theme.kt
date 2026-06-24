package com.pdfviewer.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.staticCompositionLocalOf

private val LocalPdfColors = staticCompositionLocalOf { LightPdfColors }

/** Accessor object — `PdfTheme.colors.brand`, etc. */
object PdfTheme {
    val colors: PdfColors
        @Composable @ReadOnlyComposable get() = LocalPdfColors.current
}

@Composable
fun PDFViewerTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    val pdfColors = if (darkTheme) DarkPdfColors else LightPdfColors

    // Bridge a subset into a Material3 scheme so M3 components (ripple,
    // text selection, etc.) pick up brand colors too.
    val material = if (darkTheme) {
        darkColorScheme(
            primary = pdfColors.brand,
            onPrimary = pdfColors.onBrand,
            background = pdfColors.surfaceApp,
            onBackground = pdfColors.textPrimary,
            surface = pdfColors.surfaceCard,
            onSurface = pdfColors.textPrimary,
            error = pdfColors.danger,
        )
    } else {
        lightColorScheme(
            primary = pdfColors.brand,
            onPrimary = pdfColors.onBrand,
            background = pdfColors.surfaceApp,
            onBackground = pdfColors.textPrimary,
            surface = pdfColors.surfaceCard,
            onSurface = pdfColors.textPrimary,
            error = pdfColors.danger,
        )
    }

    CompositionLocalProvider(LocalPdfColors provides pdfColors) {
        MaterialTheme(colorScheme = material, content = content)
    }
}
