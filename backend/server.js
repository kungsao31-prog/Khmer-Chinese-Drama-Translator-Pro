
import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import path from "path";
import os from "os";
import crypto from "crypto";

const app = express();
const PORT = process.env.PORT || 10000;

const uploadDir = path.join(os.tmpdir(), "khmer-drama-uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  dest: uploadDir,
  limits: {
    fileSize: 200 * 1024 * 1024
  }
});

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.get("/", (req, res) => {
  res.send("Khmer Chinese Drama Translator Pro Backend");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    service: "Khmer Chinese Drama Translator Pro",
    status: "online",
    version: "1.0.0"
  });
});

// AI translation endpoint
app.post("/api/translate", async (req, res) => {
  try {
    const { text, targetLanguage = "Khmer" } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Please provide text"
      });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return res.status(503).json({
        success: false,
        message: "AI API key is not configured"
      });
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
          instructions:
            "Translate Chinese drama dialogue into natural, complete Khmer. Preserve meaning, names and context.",
          input: `Translate into ${targetLanguage}:\n${text}`
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        message: data.error?.message || "AI translation failed"
      });
    }

    const translatedText =
      data.output?.flatMap(item => item.content || [])
        .filter(item => item.type === "output_text")
        .map(item => item.text)
        .join("\n") || "";

    res.json({
      success: true,
      translatedText
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Upload video
app.post("/api/video/upload", upload.single("video"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please select a video"
    });
  }

  res.json({
    success: true,
    jobId: crypto.randomUUID(),
    filename: req.file.originalname,
    size: req.file.size,
    message: "Video uploaded successfully. Processing engine is not yet configured."
  });
});

// OCR and Chinese text detection status
app.post("/api/video/ocr", (req, res) => {
  res.status(501).json({
    success: false,
    message: "OCR engine needs to be configured"
  });
});

// Khmer voice generation status
app.post("/api/tts", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Khmer voice provider needs to be configured"
  });
});

// Video dubbing and export status
app.post("/api/video/translate-and-dub", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Video processing engine needs to be configured"
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: "Server error"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Khmer Drama Backend running on port ${PORT}`);
});
        
