package com.pdfviewer.ui.reader

import android.graphics.Bitmap
import android.net.Uri
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.State
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalContext
import com.pdfviewer.data.PdfRenderSession

/** Renders page 0 of [uri] to a [Bitmap] [widthPx] wide. Null while loading / on error. */
@Composable
fun rememberPdfThumbnail(uri: String, widthPx: Int): State<Bitmap?> {
    val context = LocalContext.current
    return produceState<Bitmap?>(initialValue = null, uri, widthPx) {
        value = runCatching {
            val session = PdfRenderSession.open(context, Uri.parse(uri))
            try {
                session.renderPage(0, widthPx)
            } finally {
                session.close()
            }
        }.getOrNull()
    }
}

/**
 * Opens a long-lived [PdfRenderSession] for the reader and closes it when the
 * composable leaves the composition.
 */
@Composable
fun rememberPdfSession(uri: String): State<PdfRenderSession?> {
    val context = LocalContext.current
    val state = produceState<PdfRenderSession?>(initialValue = null, uri) {
        value = runCatching { PdfRenderSession.open(context, Uri.parse(uri)) }.getOrNull()
    }
    DisposableEffect(uri) {
        onDispose { state.value?.close() }
    }
    return state
}
