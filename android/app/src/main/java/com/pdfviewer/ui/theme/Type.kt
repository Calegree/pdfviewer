package com.pdfviewer.ui.theme

import androidx.compose.runtime.Immutable
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

// ============================================================
//  Typography — ported from tokens/typography.css
//
//  The brand faces are "Hanken Grotesk" (sans) and "JetBrains Mono"
//  (numerals/metadata). To keep the project buildable with no extra
//  setup we fall back to the system grotesque + monospace. To restore
//  the exact brand faces, add downloadable Google Fonts (see README)
//  and swap [SansFamily] / [MonoFamily] below.
// ============================================================

val SansFamily: FontFamily = FontFamily.SansSerif
val MonoFamily: FontFamily = FontFamily.Monospace

// Weights (--fw-*)
val FwLight = FontWeight(300)
val FwRegular = FontWeight(400)
val FwMedium = FontWeight(500)
val FwSemibold = FontWeight(600)
val FwBold = FontWeight(700)
val FwExtra = FontWeight(800)

private fun sans(
    sizeSp: Int,
    weight: FontWeight = FwRegular,
    lineHeight: Float = 1.45f,
    letterSpacingEm: Float = 0f,
) = TextStyle(
    fontFamily = SansFamily,
    fontWeight = weight,
    fontSize = sizeSp.sp,
    lineHeight = (sizeSp * lineHeight).sp,
    letterSpacing = letterSpacingEm.em,
)

private fun mono(sizeSp: Int, weight: FontWeight = FwRegular) = TextStyle(
    fontFamily = MonoFamily,
    fontWeight = weight,
    fontSize = sizeSp.sp,
    lineHeight = (sizeSp * 1.3f).sp,
)

/** Named type roles mapped from the --fs-* / semantic scale. */
@Immutable
object PdfType {
    // Sans roles
    val display = sans(40, FwExtra, 1.1f, -0.02f)
    val h1 = sans(28, FwExtra, 1.1f, -0.02f)
    val h2 = sans(22, FwBold, 1.25f, -0.01f)
    val h3 = sans(18, FwBold, 1.25f)
    val bodyLg = sans(17, FwRegular, 1.45f)
    val body = sans(15, FwRegular, 1.45f)
    val bodyMedium = sans(15, FwMedium, 1.45f)
    val bodySemibold = sans(15, FwSemibold, 1.45f)
    val sm = sans(13, FwRegular, 1.45f)
    val smMedium = sans(13, FwMedium, 1.45f)
    val smSemibold = sans(13, FwSemibold, 1.45f)
    val caption = sans(12, FwRegular, 1.45f)
    val micro = sans(11, FwSemibold, 1.45f)
    val overline = sans(11, FwSemibold, 1.45f, 0.08f)

    // Mono roles (numerals / metadata)
    val monoMicro = mono(11)
    val monoCaption = mono(12)
    val monoSm = mono(13, FwMedium)
}
