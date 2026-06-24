package com.pdfviewer.ui

import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.pdfviewer.data.PdfDoc
import com.pdfviewer.ui.library.LibraryScreen
import com.pdfviewer.ui.library.LibraryViewModel
import com.pdfviewer.ui.reader.ReaderScreen
import com.pdfviewer.ui.theme.PdfTheme

@Composable
fun AppRoot() {
    val vm: LibraryViewModel = viewModel()
    val docs by vm.docs.collectAsStateWithLifecycle()
    var openDoc by remember { mutableStateOf<PdfDoc?>(null) }

    val picker = rememberLauncherForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri != null) vm.add(uri) { added -> if (added != null) openDoc = added }
    }

    AnimatedContent(
        targetState = openDoc,
        transitionSpec = {
            if (targetState != null) {
                (slideInHorizontally { it } + fadeIn()) togetherWith
                    (slideOutHorizontally { -it / 4 } + fadeOut())
            } else {
                (slideInHorizontally { -it / 4 } + fadeIn()) togetherWith
                    (slideOutHorizontally { it } + fadeOut())
            }
        },
        modifier = Modifier.fillMaxSize().background(PdfTheme.colors.surfaceApp),
        label = "screen",
    ) { doc ->
        if (doc == null) {
            LibraryScreen(
                docs = docs,
                onOpen = { vm.touch(it.uri); openDoc = it },
                onAddClick = { picker.launch(arrayOf("application/pdf")) },
                onToggleStar = { vm.toggleStar(it.uri) },
                onRemove = { vm.remove(it.uri) },
            )
        } else {
            ReaderScreen(doc = doc, onBack = { openDoc = null })
        }
    }
}
