package com.pdfviewer.ui.sign

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.material3.Text
import com.pdfviewer.ui.components.BadgeTone
import com.pdfviewer.ui.components.PdfBadge
import com.pdfviewer.ui.components.PdfButton
import com.pdfviewer.ui.components.PdfIcon
import com.pdfviewer.ui.components.PdfInput
import com.pdfviewer.ui.components.ButtonVariant
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.PdfType
import com.pdfviewer.ui.theme.Radius
import com.pdfviewer.ui.theme.Space

// ---- Search overlay (cosmetic results — PdfRenderer has no text layer) ------

private data class SearchResult(val page: Int, val text: String)

@Composable
fun SearchOverlay(onClose: () -> Unit) {
    val c = PdfTheme.colors
    var query by remember { mutableStateOf("ingresos") }
    val topInset = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    val results = listOf(
        SearchResult(4, "…los ingresos totales crecieron 18% interanual…"),
        SearchResult(12, "…el margen operativo se expandió a 24,1%…"),
        SearchResult(27, "…política de reconocimiento de ingresos…"),
    )
    Column(
        Modifier
            .fillMaxSize()
            .background(c.surfaceCard)
            .padding(top = topInset),
    ) {
        Row(
            Modifier.fillMaxWidth().padding(Space.s3),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(Space.s2),
        ) {
            Box(Modifier.weight(1f)) {
                PdfInput(value = query, onValueChange = { query = it }, leadingIconName = "search")
            }
            Text(
                "Listo",
                style = PdfType.bodySemibold,
                color = c.brand,
                modifier = Modifier.clickable { onClose() }.padding(horizontal = Space.s2, vertical = Space.s2),
            )
        }
        Text(
            "${results.size} resultados",
            style = PdfType.sm,
            color = c.textTertiary,
            modifier = Modifier.padding(horizontal = Space.s4, vertical = Space.s3),
        )
        results.forEach { r ->
            Row(
                Modifier
                    .fillMaxWidth()
                    .clickable { onClose() }
                    .padding(horizontal = Space.s4, vertical = Space.s3),
                horizontalArrangement = Arrangement.spacedBy(Space.s3),
                verticalAlignment = Alignment.Top,
            ) {
                PdfBadge("p.${r.page}", tone = BadgeTone.Neutral)
                Text(r.text, style = PdfType.sm, color = c.textSecondary)
            }
        }
    }
}

// ---- ⋮ More menu ------------------------------------------------------------

private data class MenuItem(val icon: String, val label: String, val accent: Boolean = false, val action: (() -> Unit)? = null)

@Composable
fun MoreMenu(onClose: () -> Unit, onSign: () -> Unit) {
    val c = PdfTheme.colors
    val topInset = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    val items = listOf(
        MenuItem("pen-tool", "Firmar", accent = true, action = onSign),
        MenuItem("bookmark", "Marcadores"),
        MenuItem("info", "Propiedades"),
    )
    Box(
        Modifier
            .fillMaxSize()
            .clickable(interactionSource = remember { MutableInteractionSource() }, indication = null) { onClose() },
    ) {
        Column(
            Modifier
                .align(Alignment.TopEnd)
                .padding(top = topInset + 8.dp, end = 8.dp)
                .width(210.dp)
                .shadow(12.dp, Radius.shapeLg)
                .clip(Radius.shapeLg)
                .background(c.surfaceCard)
                .border(1.dp, c.borderSubtle, Radius.shapeLg)
                .padding(Space.s2),
        ) {
            items.forEach { it ->
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clip(Radius.shapeSm)
                        .clickable { onClose(); it.action?.invoke() }
                        .padding(Space.s3),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(Space.s3),
                ) {
                    PdfIcon(it.icon, sizeDp = 18, tint = if (it.accent) c.brand else c.iconDefault)
                    Text(it.label, style = PdfType.bodyMedium, color = if (it.accent) c.brand else c.textPrimary)
                }
            }
        }
    }
}

// ---- Highlight color sheet --------------------------------------------------

@Composable
fun HighlightSheet(
    colors: List<Long>,
    selected: Long,
    onSelect: (Long) -> Unit,
    modifier: Modifier = Modifier,
) {
    val c = PdfTheme.colors
    Row(
        modifier
            .shadow(12.dp, Radius.shapeFull)
            .clip(Radius.shapeFull)
            .background(c.surfaceCard)
            .border(1.dp, c.borderSubtle, Radius.shapeFull)
            .padding(horizontal = Space.s4, vertical = Space.s3),
        horizontalArrangement = Arrangement.spacedBy(Space.s3),
    ) {
        colors.forEach { col ->
            Box(
                Modifier
                    .size(28.dp)
                    .clip(CircleShape)
                    .background(Color(col))
                    .border(2.dp, if (col == selected) c.brand else Color.Transparent, CircleShape)
                    .clickable { onSelect(col) },
            )
        }
    }
}

// ---- Place bar (signature placement) ----------------------------------------

@Composable
fun PlaceBar(count: Int, onCancel: () -> Unit, onAdd: () -> Unit, onSave: () -> Unit) {
    val c = PdfTheme.colors
    val bottomInset = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()
    Row(
        Modifier
            .fillMaxWidth()
            .background(c.surfaceCard)
            .padding(bottom = bottomInset)
            .padding(horizontal = Space.s4, vertical = Space.s3),
        horizontalArrangement = Arrangement.spacedBy(Space.s2),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        PdfButton("Cancelar", onClick = onCancel, variant = ButtonVariant.Ghost)
        PdfButton("Añadir", onClick = onAdd, variant = ButtonVariant.Secondary, leadingIconName = "plus")
        PdfButton(
            if (count > 1) "Aplicar $count firmas" else "Aplicar firma",
            onClick = onSave,
            variant = ButtonVariant.Primary,
            fullWidth = true,
            leadingIconName = "check",
            modifier = Modifier.weight(1f),
        )
    }
}

// ---- Toast ------------------------------------------------------------------

@Composable
fun Toast(text: String, modifier: Modifier = Modifier) {
    val c = PdfTheme.colors
    Row(
        modifier
            .shadow(12.dp, Radius.shapeFull)
            .clip(Radius.shapeFull)
            .background(c.surfaceInverse)
            .padding(horizontal = 16.dp, vertical = 10.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        PdfIcon("check-circle-2", sizeDp = 16, tint = c.brand)
        Text(text, style = PdfType.smMedium, color = c.textOnInverse)
    }
}
