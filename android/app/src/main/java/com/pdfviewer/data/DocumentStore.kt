package com.pdfviewer.data

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.OpenableColumns
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject

private val Context.dataStore by preferencesDataStore(name = "library")

/** Persists the list of opened documents (most-recent first). */
class DocumentStore(private val context: Context) {

    private val key = stringPreferencesKey("docs")

    val docs: Flow<List<PdfDoc>> = context.dataStore.data.map { prefs ->
        parse(prefs[key]).sortedByDescending { it.lastOpened }
    }

    /**
     * Imports [uri]: takes a persistable read grant, reads display name/size,
     * counts pages, and upserts into the store. Returns the stored doc, or null
     * if the file couldn't be opened as a PDF.
     */
    suspend fun addFromUri(uri: Uri, nowMillis: Long): PdfDoc? = withContext(Dispatchers.IO) {
        runCatching {
            context.contentResolver.takePersistableUriPermission(
                uri, Intent.FLAG_GRANT_READ_URI_PERMISSION
            )
        }
        var name = "Documento"
        var size = 0L
        runCatching {
            context.contentResolver.query(uri, null, null, null, null)?.use { cur ->
                if (cur.moveToFirst()) {
                    val ni = cur.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                    val si = cur.getColumnIndex(OpenableColumns.SIZE)
                    if (ni >= 0 && !cur.isNull(ni)) name = cur.getString(ni)
                    if (si >= 0 && !cur.isNull(si)) size = cur.getLong(si)
                }
            }
        }
        val pages = runCatching {
            val s = PdfRenderSession.open(context, uri)
            val p = s.pageCount
            s.close()
            p
        }.getOrElse { return@withContext null }

        val doc = PdfDoc(
            uri = uri.toString(),
            title = name.removeSuffix(".pdf").removeSuffix(".PDF"),
            pages = pages,
            sizeBytes = size,
            lastOpened = nowMillis,
        )
        upsert(doc)
        doc
    }

    suspend fun touch(uri: String, nowMillis: Long) = mutate { list ->
        list.map { if (it.uri == uri) it.copy(lastOpened = nowMillis) else it }
    }

    suspend fun toggleStar(uri: String) = mutate { list ->
        list.map { if (it.uri == uri) it.copy(starred = !it.starred) else it }
    }

    suspend fun remove(uri: String) = mutate { list -> list.filterNot { it.uri == uri } }

    private suspend fun upsert(doc: PdfDoc) = mutate { list ->
        listOf(doc) + list.filterNot { it.uri == doc.uri }
    }

    private suspend fun mutate(block: (List<PdfDoc>) -> List<PdfDoc>) {
        context.dataStore.edit { prefs ->
            val updated = block(parse(prefs[key]))
            prefs[key] = serialize(updated)
        }
    }

    private fun parse(raw: String?): List<PdfDoc> {
        if (raw.isNullOrBlank()) return emptyList()
        return runCatching {
            val arr = JSONArray(raw)
            (0 until arr.length()).map { PdfDoc.fromJson(arr.getJSONObject(it)) }
        }.getOrDefault(emptyList())
    }

    private fun serialize(list: List<PdfDoc>): String {
        val arr = JSONArray()
        list.forEach { arr.put(it.toJson()) }
        return arr.toString()
    }
}
