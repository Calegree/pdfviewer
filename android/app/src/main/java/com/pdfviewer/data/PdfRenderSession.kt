package com.pdfviewer.data

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.pdf.PdfRenderer
import android.net.Uri
import android.os.ParcelFileDescriptor
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext

/**
 * Wraps [PdfRenderer] for a single document. PdfRenderer only allows one open
 * page at a time and is not thread-safe, so every render is serialized behind a
 * [Mutex] and runs on the IO dispatcher.
 */
class PdfRenderSession private constructor(
    private val pfd: ParcelFileDescriptor,
    private val renderer: PdfRenderer,
) {
    private val mutex = Mutex()

    val pageCount: Int get() = renderer.pageCount

    /** Native page size (points) for [index]; used to keep the aspect ratio. */
    suspend fun pageSize(index: Int): Pair<Int, Int> = withContext(Dispatchers.IO) {
        mutex.withLock {
            val page = renderer.openPage(index)
            try {
                page.width to page.height
            } finally {
                page.close()
            }
        }
    }

    /**
     * Render [index] into a bitmap [targetWidthPx] wide, height following the
     * page aspect ratio. White background so transparent PDFs read as paper.
     */
    suspend fun renderPage(index: Int, targetWidthPx: Int): Bitmap =
        withContext(Dispatchers.IO) {
            mutex.withLock {
                val page = renderer.openPage(index)
                try {
                    val w = targetWidthPx.coerceAtLeast(1)
                    val h = (w.toFloat() * page.height / page.width).toInt().coerceAtLeast(1)
                    val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
                    bmp.eraseColor(Color.WHITE)
                    page.render(bmp, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
                    bmp
                } finally {
                    page.close()
                }
            }
        }

    fun close() {
        runCatching { renderer.close() }
        runCatching { pfd.close() }
    }

    companion object {
        /** Opens [uri]. Throws if the document can't be read / is encrypted. */
        suspend fun open(context: Context, uri: Uri): PdfRenderSession =
            withContext(Dispatchers.IO) {
                val pfd = context.contentResolver.openFileDescriptor(uri, "r")
                    ?: error("No se pudo abrir el archivo")
                val renderer = PdfRenderer(pfd)
                PdfRenderSession(pfd, renderer)
            }
    }
}
