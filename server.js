
import express from "express";
import cors from "cors";
import multer from "multer";

const app = express();
const upload = multer({
  dest: "/tmp/uploads",
  limits: { fileSize: 200 * 1024 * 1024 }
});

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    service: "Khmer Chinese Drama Backend",
    status: "online"
  });
});

app.post("/api/translate", (req, res) => {
  res.status(501).json({
    success: false,
    message: "AI translation provider is not configured"
  });
});

app.post("/api/video/translate-and-dub",
  upload.single("video"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a video"
      });
    }

    res.status(501).json({
      success: false,
      message: "Video processing engine is not configured"
    });
  }
);

const PORT = process.env.PORT || 10000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
         
