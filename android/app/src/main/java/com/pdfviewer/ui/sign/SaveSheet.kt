package com.pdfviewer.ui.sign

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.material3.Text
import com.pdfviewer.ui.components.ButtonVariant
import com.pdfviewer.ui.components.PdfButton
import com.pdfviewer.ui.components.PdfIcon
import com.pdfviewer.ui.theme.PdfTheme
import com.pdfviewer.ui.theme.PdfType
import com.pdfviewer.ui.theme.Radius
import com.pdfviewer.ui.theme.Space

private data class Folder(val name: String, val note: String?, val icon: String, val pick: Boolean = false)

@Composable
fun SaveSheet(
    count: Int,
    onClose: () -> Unit,
    onSend: () -> Unit,
    onSave: (String) -> Unit,
) {
    val c = PdfTheme.colors
    var dest by remember { mutableStateOf("Firmados") }
    val folders = listOf(
        Folder("Firmados", "Carpeta predeterminada", "folder-check"),
        Folder("Documentos", null, "folder"),
        Folder("Descargas", null, "folder"),
        Folder("Elegir carpeta…", null, "folder-plus", pick = true),
    )

    SheetScaffold(onClose = onClose) {
        SheetTitle(
            "Documento firmado",
            (if (count > 1) "$count firmas aplicadas. " else "") + "Guárdalo en el teléfono o envíalo.",
        )
        Column(verticalArrangement = Arrangement.spacedBy(Space.s2)) {
            folders.forEach { f ->
                val sel = dest == f.name
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clip(Radius.shapeMd)
                        .background(if (sel) c.brandSubtle else c.surfaceCard)
                        .border(1.dp, if (sel) c.brand else c.borderSubtle, Radius.shapeMd)
                        .clickable { dest = f.name }
                        .padding(Space.s3),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(Space.s3),
                ) {
                    PdfIcon(f.icon, sizeDp = 20, tint = if (sel) c.brand else c.iconDefault)
                    Column(Modifier.weight(1f)) {
                        Text(f.name, style = PdfType.bodySemibold, color = c.textPrimary)
                        if (f.note != null) Text(f.note, style = PdfType.caption, color = c.textTertiary)
                    }
                    if (sel && !f.pick) PdfIcon("check", sizeDp = 18, tint = c.brand)
                }
            }
        }
        Spacer(Modifier.height(Space.s5))
        Row(horizontalArrangement = Arrangement.spacedBy(Space.s3)) {
            PdfButton("Enviar", onClick = onSend, variant = ButtonVariant.Secondary, fullWidth = true, leadingIconName = "send", modifier = Modifier.weight(1f))
            PdfButton("Guardar", onClick = { onSave(dest) }, variant = ButtonVariant.Primary, fullWidth = true, leadingIconName = "download", modifier = Modifier.weight(1f))
        }
    }
}
