package com.pdfviewer.data

import org.json.JSONObject

/** A document the user has opened. Persisted in [DocumentStore]. */
data class PdfDoc(
    val uri: String,
    val title: String,
    val pages: Int,
    val sizeBytes: Long,
    val lastOpened: Long,
    val starred: Boolean = false,
    val notes: Int = 0,
) {
    /** Human size label, e.g. "2.4 MB" — mirrors the mock metadata. */
    val sizeLabel: String
        get() = when {
            sizeBytes <= 0 -> "—"
            sizeBytes < 1024 -> "$sizeBytes B"
            sizeBytes < 1024 * 1024 -> "%.0f KB".format(sizeBytes / 1024.0)
            else -> "%.1f MB".format(sizeBytes / (1024.0 * 1024.0))
        }

    fun toJson(): JSONObject = JSONObject().apply {
        put("uri", uri)
        put("title", title)
        put("pages", pages)
        put("sizeBytes", sizeBytes)
        put("lastOpened", lastOpened)
        put("starred", starred)
        put("notes", notes)
    }

    companion object {
        fun fromJson(o: JSONObject) = PdfDoc(
            uri = o.getString("uri"),
            title = o.getString("title"),
            pages = o.optInt("pages", 0),
            sizeBytes = o.optLong("sizeBytes", 0),
            lastOpened = o.optLong("lastOpened", 0),
            starred = o.optBoolean("starred", false),
            notes = o.optInt("notes", 0),
        )
    }
}
