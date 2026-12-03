
package khmer.drama.translator

import android.app.Activity
import android.os.Bundle
import android.content.Intent
import android.net.Uri
import android.widget.*
import android.view.Gravity

class MainActivity : Activity() {
    private val pickVideo = 4101
    private lateinit var selected: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(28, 36, 28, 24)
            gravity = Gravity.CENTER_HORIZONTAL
            setBackgroundColor(0xFFF6F1FF.toInt())
        }

        val title = TextView(this).apply {
            text = "🇰🇭 Khmer Chinese Drama Translator Pro"
            textSize = 22f
            setTextColor(0xFF512DA8.toInt())
            gravity = Gravity.CENTER
        }

        selected = TextView(this).apply {
            text = "សូមជ្រើសរើសវីដេអូរឿងចិន"
            textSize = 16f
            setPadding(8, 28, 8, 28)
        }

        val choose = Button(this).apply {
            text = "ជ្រើសរើសវីដេអូ"
            setOnClickListener {
                val intent = Intent(Intent.ACTION_GET_CONTENT).apply {
                    type = "video/*"
                }
                startActivityForResult(intent, pickVideo)
            }
        }

        val status = TextView(this).apply {
            text = "មុខងារ AI, OCR, សំឡេងខ្មែរ និង Export ត្រូវភ្ជាប់ Backend មុនប្រើប្រាស់"
            textSize = 14f
            setPadding(8, 24, 8, 8)
        }

        layout.addView(title)
        layout.addView(selected)
        layout.addView(choose)
        layout.addView(status)
        setContentView(layout)
    }

    @Deprecated("Deprecated in Android API; kept for broad compatibility")
    override fun onActivityResult(
        requestCode: Int,
        resultCode: Int,
        data: Intent?
    ) {
        super.onActivityResult(requestCode, resultCode, data)

        if (requestCode == pickVideo && resultCode == RESULT_OK) {
            val uri: Uri? = data?.data
            selected.text = uri?.lastPathSegment ?: "បានជ្រើសរើសវីដេអូ"
        }
    }
}
