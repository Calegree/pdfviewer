package com.pdfviewer.ui.theme

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color

// ============================================================
//  Raw palette — ported 1:1 from tokens/colors.css
// ============================================================

// Brand: Emerald
val Emerald50 = Color(0xFFECFDF5)
val Emerald100 = Color(0xFFD1FAE5)
val Emerald200 = Color(0xFFA7F3D0)
val Emerald300 = Color(0xFF6EE7B7)
val Emerald400 = Color(0xFF34D399)
val Emerald500 = Color(0xFF10B981)
val Emerald600 = Color(0xFF059669) // primary
val Emerald700 = Color(0xFF047857)
val Emerald800 = Color(0xFF065F46)
val Emerald900 = Color(0xFF064E3B)

// Neutral: cool gray
val Gray0 = Color(0xFFFFFFFF)
val Gray50 = Color(0xFFF7F8F8)
val Gray100 = Color(0xFFEEF0F1)
val Gray200 = Color(0xFFE2E5E7)
val Gray300 = Color(0xFFCDD2D5)
val Gray400 = Color(0xFF9BA3A8)
val Gray500 = Color(0xFF6B7479)
val Gray600 = Color(0xFF4B5358)
val Gray700 = Color(0xFF353B3F)
val Gray800 = Color(0xFF22272A)
val Gray900 = Color(0xFF14181A)
val Gray950 = Color(0xFF0B0E0F)

// Semantic hues
val Red500 = Color(0xFFDC2626)
val Red600 = Color(0xFFB91C1C)
val Amber500 = Color(0xFFD97706)
val Amber600 = Color(0xFFB45309)
val Blue500 = Color(0xFF2563EB)
val Blue600 = Color(0xFF1D4ED8)

// Annotation / highlight palette
val HlYellow = Color(0xFFFDE68A)
val HlGreen = Color(0xFFBBF7D0)
val HlBlue = Color(0xFFBFDBFE)
val HlPink = Color(0xFFFBCFE8)

/**
 * Semantic color roles — mirrors the `--*` CSS custom properties.
 * Held in a CompositionLocal so any composable can read [PdfTheme.colors].
 */
@Immutable
data class PdfColors(
    val brand: Color,
    val brandHover: Color,
    val brandActive: Color,
    val brandSubtle: Color,
    val brandSubtle2: Color,
    val onBrand: Color,
    val brandRing: Color,

    val surfacePage: Color,
    val surfaceApp: Color,
    val surfaceCard: Color,
    val surfaceRaised: Color,
    val surfaceSunken: Color,
    val surfaceInverse: Color,
    val surfaceOverlay: Color,

    val textPrimary: Color,
    val textSecondary: Color,
    val textTertiary: Color,
    val textDisabled: Color,
    val textOnInverse: Color,
    val textLink: Color,

    val borderSubtle: Color,
    val borderDefault: Color,
    val borderStrong: Color,
    val borderFocus: Color,

    val iconDefault: Color,
    val iconMuted: Color,

    val success: Color,
    val successSubtle: Color,
    val danger: Color,
    val dangerHover: Color,
    val dangerSubtle: Color,
    val warning: Color,
    val warningSubtle: Color,
    val info: Color,
    val infoSubtle: Color,

    val amber: Color, // star fill (--amber-500)
    val isDark: Boolean,
)

val LightPdfColors = PdfColors(
    brand = Emerald600,
    brandHover = Emerald700,
    brandActive = Emerald800,
    brandSubtle = Emerald50,
    brandSubtle2 = Emerald100,
    onBrand = Color(0xFFFFFFFF),
    brandRing = Emerald600.copy(alpha = 0.35f),

    surfacePage = Gray100,
    surfaceApp = Gray50,
    surfaceCard = Gray0,
    surfaceRaised = Gray0,
    surfaceSunken = Gray50,
    surfaceInverse = Gray900,
    surfaceOverlay = Gray950.copy(alpha = 0.55f),

    textPrimary = Gray900,
    textSecondary = Gray600,
    textTertiary = Gray500,
    textDisabled = Gray400,
    textOnInverse = Gray50,
    textLink = Emerald700,

    borderSubtle = Gray200,
    borderDefault = Gray300,
    borderStrong = Gray400,
    borderFocus = Emerald600,

    iconDefault = Gray600,
    iconMuted = Gray400,

    success = Emerald600,
    successSubtle = Emerald50,
    danger = Red500,
    dangerHover = Red600,
    dangerSubtle = Color(0xFFFEF2F2),
    warning = Amber500,
    warningSubtle = Color(0xFFFFFBEB),
    info = Blue500,
    infoSubtle = Color(0xFFEFF6FF),

    amber = Amber500,
    isDark = false,
)

val DarkPdfColors = PdfColors(
    brand = Emerald500,
    brandHover = Emerald400,
    brandActive = Emerald300,
    brandSubtle = Color(0xFF0F2A20),
    brandSubtle2 = Color(0xFF163A2C),
    onBrand = Color(0xFF04130D),
    brandRing = Emerald500.copy(alpha = 0.45f),

    surfacePage = Color(0xFF060809),
    surfaceApp = Gray950,
    surfaceCard = Gray900,
    surfaceRaised = Gray800,
    surfaceSunken = Color(0xFF090C0D),
    surfaceInverse = Gray50,
    surfaceOverlay = Color(0xFF000000).copy(alpha = 0.65f),

    textPrimary = Gray50,
    textSecondary = Gray300,
    textTertiary = Gray400,
    textDisabled = Gray600,
    textOnInverse = Gray900,
    textLink = Emerald400,

    borderSubtle = Gray50.copy(alpha = 0.08f),
    borderDefault = Gray50.copy(alpha = 0.14f),
    borderStrong = Gray50.copy(alpha = 0.24f),
    borderFocus = Emerald500,

    iconDefault = Gray300,
    iconMuted = Gray500,

    success = Emerald500,
    successSubtle = Color(0xFF12241C),
    danger = Color(0xFFF87171),
    dangerHover = Color(0xFFFCA5A5),
    dangerSubtle = Color(0xFF2A1717),
    warning = Color(0xFFFBBF24),
    warningSubtle = Color(0xFF2A2410),
    info = Color(0xFF60A5FA),
    infoSubtle = Color(0xFF101D2A),

    amber = Color(0xFFFBBF24),
    isDark = true,
)
