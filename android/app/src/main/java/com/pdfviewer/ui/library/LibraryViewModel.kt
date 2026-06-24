package com.pdfviewer.ui.library

import android.app.Application
import android.net.Uri
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.pdfviewer.data.DocumentStore
import com.pdfviewer.data.PdfDoc
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class LibraryViewModel(app: Application) : AndroidViewModel(app) {
    private val store = DocumentStore(app)

    val docs: StateFlow<List<PdfDoc>> =
        store.docs.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    /** Imports a picked PDF; invokes [onAdded] with the stored doc (or null on failure). */
    fun add(uri: Uri, onAdded: (PdfDoc?) -> Unit) = viewModelScope.launch {
        onAdded(store.addFromUri(uri, System.currentTimeMillis()))
    }

    fun touch(uri: String) = viewModelScope.launch { store.touch(uri, System.currentTimeMillis()) }
    fun toggleStar(uri: String) = viewModelScope.launch { store.toggleStar(uri) }
    fun remove(uri: String) = viewModelScope.launch { store.remove(uri) }
}
