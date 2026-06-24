package com.pdfviewer.ui.library

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.material3.Text
import com.pdfviewer.R
import com.pdfviewer.data.PdfDoc
import com.pdfviewer.ui.components.BadgeTone
import com.pdfviewer.ui.components.PdfAvatar
import com.pdfviewer.ui.components.PdfBadge
import com.pdfviewer.ui.components.PdfButton
import com.pdfviewer.ui.components.PdfCard
import com.pdfviewer.ui.components.PdfIcon
import com.pdfviewer.ui.components.PdfIconButton
import com.pdfviewer.ui.components.PdfInput
import com.pdfviewer.ui.reader.rememberPdfThumbnail
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.PdfType
import com.pdfviewer.ui.theme.Radius
import com.pdfviewer.ui.theme.Space

@Composable
fun LibraryScreen(
    docs: List<PdfDoc>,
    onOpen: (PdfDoc) -> Unit,
    onAddClick: () -> Unit,
    onToggleStar: (PdfDoc) -> Unit,
    onRemove: (PdfDoc) -> Unit,
) {
    val c = PdfTheme.colors
    var filter by remember { mutableStateOf("Recent") }
    var query by remember { mutableStateOf("") }
    val tabs = listOf("Recent", "All", "Starred")

    val visible = docs
        .let { if (filter == "Starred") it.filter { d -> d.starred } else it }
        .let { if (query.isBlank()) it else it.filter { d -> d.title.contains(query, ignoreCase = true) } }

    val topInset = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()

    Column(
        Modifier
            .fillMaxSize()
            .background(c.surfaceApp)
            .padding(top = topInset),
    ) {
        // Header
        Column(
            Modifier.padding(start = Space.s4, end = Space.s4, top = Space.s4, bottom = Space.s3),
            verticalArrangement = Arrangement.spacedBy(Space.s4),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Image(
                    painter = painterResource(R.drawable.ic_launcher),
                    contentDescription = null,
                    modifier = Modifier.size(30.dp).clip(Radius.shapeSm),
                )
                Spacer(Modifier.width(10.dp))
                Text("Library", style = PdfType.h1, color = c.textPrimary)
                Spacer(Modifier.weight(1f))
                PdfIconButton(iconName = "plus", onClick = onAddClick)
                Spacer(Modifier.width(Space.s1))
                PdfAvatar("Maya Okonkwo", small = true)
            }
            PdfInput(
                value = query,
                onValueChange = { query = it },
                placeholder = "Search documents",
                leadingIconName = "search",
            )
            Row(horizontalArrangement = Arrangement.spacedBy(Space.s2)) {
                tabs.forEach { t -> FilterPill(t, selected = filter == t) { filter = t } }
            }
        }

        if (visible.isEmpty()) {
            EmptyState(hasDocs = docs.isNotEmpty(), onAddClick = onAddClick)
        } else {
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(
                    start = Space.s4, end = Space.s4, bottom = Space.s6,
                ),
                verticalArrangement = Arrangement.spacedBy(Space.s3),
            ) {
                items(visible, key = { it.uri }) { doc ->
                    DocRow(
                        doc = doc,
                        onOpen = { onOpen(doc) },
                        onToggleStar = { onToggleStar(doc) },
                        onRemove = { onRemove(doc) },
                    )
                }
            }
        }
    }
}

@Composable
private fun FilterPill(text: String, selected: Boolean, onClick: () -> Unit) {
    val c = PdfTheme.colors
    Box(
        Modifier
            .height(32.dp)
            .clip(Radius.shapeFull)
            .background(if (selected) c.brand else androidx.compose.ui.graphics.Color.Transparent)
            .then(if (selected) Modifier else Modifier.border(1.dp, c.borderDefault, Radius.shapeFull))
            .clickable { onClick() }
            .padding(horizontal = Space.s4),
        contentAlignment = Alignment.Center,
    ) {
        Text(
            text,
            style = PdfType.smSemibold,
            color = if (selected) c.onBrand else c.textSecondary,
        )
    }
}

@Composable
private fun DocRow(
    doc: PdfDoc,
    onOpen: () -> Unit,
    onToggleStar: () -> Unit,
    onRemove: () -> Unit,
) {
    val c = PdfTheme.colors
    PdfCard(
        interactive = true,
        onClick = onOpen,
        padding = PaddingValues(Space.s3),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            MiniThumb(doc.uri)
            Spacer(Modifier.width(Space.s3))
            Column(Modifier.weight(1f)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        doc.title,
                        style = PdfType.bodySemibold,
                        color = c.textPrimary,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f, fill = false),
                    )
                    Spacer(Modifier.width(6.dp))
                    PdfIcon(
                        if (doc.starred) "star" else "star",
                        sizeDp = 14,
                        tint = if (doc.starred) c.amber else c.iconMuted,
                        modifier = Modifier.clickable { onToggleStar() },
                    )
                }
                Spacer(Modifier.height(4.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text("${doc.pages} pp", style = PdfType.monoCaption, color = c.textTertiary)
                    Text(doc.sizeLabel, style = PdfType.monoCaption, color = c.textTertiary)
                }
                Spacer(Modifier.height(8.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                    PdfBadge("PDF", tone = BadgeTone.Success, small = true, dot = true)
                    if (doc.notes > 0) PdfBadge("${doc.notes} notes", tone = BadgeTone.Info, small = true)
                }
            }
            Spacer(Modifier.width(Space.s2))
            PdfIcon("chevron-right", sizeDp = 18, tint = c.iconMuted)
        }
    }
}

@Composable
private fun MiniThumb(uri: String) {
    val c = PdfTheme.colors
    val bmp by rememberPdfThumbnail(uri, widthPx = 120)
    Box(
        Modifier
            .size(width = 46.dp, height = 60.dp)
            .clip(RoundedCornerShape(4.dp))
            .background(c.surfaceSunken)
            .border(1.dp, c.borderSubtle, RoundedCornerShape(4.dp)),
        contentAlignment = Alignment.Center,
    ) {
        val b = bmp
        if (b != null) {
            Image(
                bitmap = b.asImageBitmap(),
                contentDescription = null,
                modifier = Modifier.fillMaxSize(),
                contentScale = ContentScale.Crop,
                alignment = Alignment.TopCenter,
            )
        } else {
            PdfIcon("image", sizeDp = 18, tint = c.iconMuted)
        }
    }
}

@Composable
private fun EmptyState(hasDocs: Boolean, onAddClick: () -> Unit) {
    val c = PdfTheme.colors
    Column(
        Modifier.fillMaxSize().padding(Space.s6),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center,
    ) {
        Box(
            Modifier.size(72.dp).clip(Radius.shapeXl).background(c.brandSubtle),
            contentAlignment = Alignment.Center,
        ) { PdfIcon("image-up", sizeDp = 30, tint = c.brand) }
        Spacer(Modifier.height(Space.s4))
        Text(
            if (hasDocs) "Sin resultados" else "Tu biblioteca está vacía",
            style = PdfType.h3,
            color = c.textPrimary,
        )
        Spacer(Modifier.height(Space.s2))
        Text(
            if (hasDocs) "Prueba con otro término de búsqueda." else "Abre un PDF para empezar a leer y firmar.",
            style = PdfType.sm,
            color = c.textTertiary,
        )
        if (!hasDocs) {
            Spacer(Modifier.height(Space.s5))
            PdfButton("Abrir PDF", onClick = onAddClick, leadingIconName = "upload")
        }
    }
}
