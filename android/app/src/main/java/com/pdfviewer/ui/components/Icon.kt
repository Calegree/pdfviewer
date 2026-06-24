package com.pdfviewer.ui.components

import androidx.compose.foundation.layout.size
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.Backspace
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.AddPhotoAlternate
import androidx.compose.material.icons.filled.BatteryFull
import androidx.compose.material.icons.filled.Bookmark
import androidx.compose.material.icons.filled.BookmarkBorder
import androidx.compose.material.icons.filled.BorderColor
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.CreateNewFolder
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material.icons.filled.FileUpload
import androidx.compose.material.icons.filled.Folder
import androidx.compose.material.icons.filled.FolderSpecial
import androidx.compose.material.icons.filled.GridView
import androidx.compose.material.icons.filled.Image
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.Print
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.SignalCellular4Bar
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.Wifi
import androidx.compose.material.icons.filled.MoreVert
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor

/** Resolves the Lucide icon name used in the original web kit to a Material icon. */
fun lucide(name: String): ImageVector = when (name) {
    "arrow-left" -> Icons.AutoMirrored.Filled.ArrowBack
    "search" -> Icons.Filled.Search
    "more-vertical" -> Icons.Filled.MoreVert
    "pen-tool" -> Icons.Filled.Edit
    "bookmark" -> Icons.Filled.Bookmark
    "bookmark-outline" -> Icons.Filled.BookmarkBorder
    "printer" -> Icons.Filled.Print
    "info" -> Icons.Filled.Info
    "layout-grid" -> Icons.Filled.GridView
    "highlighter" -> Icons.Filled.BorderColor
    "share-2" -> Icons.Filled.Share
    "x" -> Icons.Filled.Close
    "plus" -> Icons.Filled.Add
    "check" -> Icons.Filled.Check
    "check-circle-2" -> Icons.Filled.CheckCircle
    "folder-check" -> Icons.Filled.FolderSpecial
    "folder" -> Icons.Filled.Folder
    "folder-plus" -> Icons.Filled.CreateNewFolder
    "send" -> Icons.AutoMirrored.Filled.Send
    "download" -> Icons.Filled.Download
    "image-up" -> Icons.Filled.AddPhotoAlternate
    "image" -> Icons.Filled.Image
    "upload" -> Icons.Filled.FileUpload
    "chevron-right" -> Icons.Filled.ChevronRight
    "star" -> Icons.Filled.Star
    "eraser" -> Icons.AutoMirrored.Filled.Backspace
    "signal" -> Icons.Filled.SignalCellular4Bar
    "wifi" -> Icons.Filled.Wifi
    "battery-full" -> Icons.Filled.BatteryFull
    else -> Icons.Filled.Info
}

/** Themed icon. Pass a Lucide-style [name]; size in dp; optional [tint]. */
@Composable
fun PdfIcon(
    name: String,
    sizeDp: Int = 20,
    tint: Color = LocalContentColor.current,
    modifier: Modifier = Modifier,
) {
    Icon(
        imageVector = lucide(name),
        contentDescription = null,
        tint = tint,
        modifier = modifier.size(sizeDp.dp),
    )
}
