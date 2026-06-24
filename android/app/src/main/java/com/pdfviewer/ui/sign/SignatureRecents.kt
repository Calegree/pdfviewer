package com.pdfviewer.ui.sign

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import java.io.File
import java.io.FileOutputStream

/**
 * Recent signatures, persisted as trimmed transparent PNGs in app storage
 * (the native equivalent of the web kit's localStorage["pdfviewer.recentSignatures"]).
 * Newest first, capped at 8.
 */
object SignatureRecents {
    private const val MAX = 8
    private const val DIR = "signatures"

    data class Recent(val file: File, val bitmap: Bitmap)

    private fun dir(context: Context): File =
        File(context.filesDir, DIR).apply { if (!exists()) mkdirs() }

    fun load(context: Context): List<Recent> =
        dir(context).listFiles { f -> f.extension == "png" }
            ?.sortedByDescending { it.lastModified() }
            ?.take(MAX)
            ?.mapNotNull { f -> BitmapFactory.decodeFile(f.absolutePath)?.let { Recent(f, it) } }
            ?: emptyList()

    /** Saves [bmp] as a new recent and returns the refreshed list. */
    fun add(context: Context, bmp: Bitmap): List<Recent> {
        val d = dir(context)
        val out = File(d, "sig_${System.currentTimeMillis()}.png")
        FileOutputStream(out).use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
        // Trim to the max count.
        d.listFiles { f -> f.extension == "png" }
            ?.sortedByDescending { it.lastModified() }
            ?.drop(MAX)
            ?.forEach { it.delete() }
        return load(context)
    }

    fun remove(context: Context, file: File): List<Recent> {
        runCatching { file.delete() }
        return load(context)
    }
}
