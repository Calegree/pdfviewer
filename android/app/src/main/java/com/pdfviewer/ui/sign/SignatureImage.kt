package com.pdfviewer.ui.sign

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asAndroidBitmap
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * Signature image processing — direct port of SignFlow.jsx's canvas routines.
 *   removeBackground -> per-pixel luminance→alpha pass (keeps colored ink)
 *   trim             -> bounding-box crop of non-transparent pixels
 * Operates on android.graphics.Bitmap so it's fast and native.
 */
object SignatureImage {

    /** Remove a light/white background: map luminance to alpha, keep dark/colored ink. */
    fun removeBackground(src: Bitmap, maxDim: Int = 1100): Bitmap {
        val scale = min(1.0, maxDim.toDouble() / max(src.width, src.height))
        val w = max(1, (src.width * scale).roundToInt())
        val h = max(1, (src.height * scale).roundToInt())
        val scaled = if (w == src.width && h == src.height) {
            src.copy(Bitmap.Config.ARGB_8888, true)
        } else {
            Bitmap.createScaledBitmap(src, w, h, true).copy(Bitmap.Config.ARGB_8888, true)
        }

        val pixels = IntArray(w * h)
        scaled.getPixels(pixels, 0, w, 0, 0, w, h)

        val hi = 205.0
        val lo = 110.0
        for (i in pixels.indices) {
            val p = pixels[i]
            val r = (p ushr 16) and 0xFF
            val g = (p ushr 8) and 0xFF
            val b = p and 0xFF
            val a0 = (p ushr 24) and 0xFF
            val lum = 0.299 * r + 0.587 * g + 0.114 * b
            val sat = max(r, max(g, b)) - min(r, min(g, b))
            var a = when {
                lum >= hi -> 0
                lum <= lo -> 255
                else -> (((hi - lum) / (hi - lo)) * 255).roundToInt()
            }
            if (sat > 60) a = 255 // colored ink (e.g. blue pen) — keep
            a = min(a0, a)
            if (a > 0) {
                // deepen the ink slightly (×0.82), like the web version
                val nr = (r * 0.82).roundToInt()
                val ng = (g * 0.82).roundToInt()
                val nb = (b * 0.82).roundToInt()
                pixels[i] = (a shl 24) or (nr shl 16) or (ng shl 8) or nb
            } else {
                pixels[i] = 0
            }
        }
        val out = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        out.setPixels(pixels, 0, w, 0, 0, w, h)
        if (scaled != src) scaled.recycle()
        return out
    }

    /** Crop [bmp] to the bounding box of its non-transparent pixels, with [pad] px. */
    fun trim(bmp: Bitmap, pad: Int = 10): Bitmap {
        val w = bmp.width
        val h = bmp.height
        val pixels = IntArray(w * h)
        bmp.getPixels(pixels, 0, w, 0, 0, w, h)
        var minX = w; var minY = h; var maxX = 0; var maxY = 0; var found = false
        for (y in 0 until h) {
            val row = y * w
            for (x in 0 until w) {
                val a = (pixels[row + x] ushr 24) and 0xFF
                if (a > 14) {
                    found = true
                    if (x < minX) minX = x
                    if (x > maxX) maxX = x
                    if (y < minY) minY = y
                    if (y > maxY) maxY = y
                }
            }
        }
        if (!found) return bmp
        minX = max(0, minX - pad); minY = max(0, minY - pad)
        maxX = min(w - 1, maxX + pad); maxY = min(h - 1, maxY + pad)
        val tw = maxX - minX + 1
        val th = maxY - minY + 1
        return Bitmap.createBitmap(bmp, minX, minY, tw, th)
    }

    /** Convenience: full pipeline for an uploaded photo. */
    fun processUpload(src: Bitmap): Bitmap = trim(removeBackground(src), pad = 10)

    /** Flatten a transparent Compose drawing [ImageBitmap] onto nothing, then trim. */
    fun processDrawing(image: ImageBitmap, pad: Int = 12): Bitmap {
        val android = image.asAndroidBitmap().copy(Bitmap.Config.ARGB_8888, true)
        return trim(android, pad)
    }

    /** Solid-white canvas helper for previews (unused at runtime but handy). */
    fun whiteCanvas(w: Int, h: Int): Bitmap =
        Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).apply { Canvas(this).drawColor(Color.WHITE) }
}
