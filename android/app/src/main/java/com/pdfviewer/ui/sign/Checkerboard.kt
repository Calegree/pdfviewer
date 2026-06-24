package com.pdfviewer.ui.sign

import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color

private val CheckLight = Color(0xFFF7F8F8) // gray-50
private val CheckDark = Color(0xFFE2E5E7)  // gray-200

/** Transparency checkerboard, like the web kit's repeating-conic-gradient. */
fun Modifier.checkerboard(cell: Float = 14f): Modifier = this
    .drawBehind {
        drawRect(CheckLight)
        val cols = (size.width / cell).toInt() + 1
        val rows = (size.height / cell).toInt() + 1
        for (r in 0 until rows) {
            for (col in 0 until cols) {
                if ((r + col) % 2 == 0) {
                    drawRect(
                        color = CheckDark,
                        topLeft = Offset(col * cell, r * cell),
                        size = Size(cell, cell),
                    )
                }
            }
        }
    }
