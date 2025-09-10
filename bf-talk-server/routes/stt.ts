import express from "express";
import multer from "multer";
import speech from "@google-cloud/speech";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

const client = new speech.SpeechClient();

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const audioBytes = req.file?.buffer.toString("base64");
    const [response] = await client.recognize({
      audio: { content: audioBytes },
      config: { encoding: "WEBM_OPUS", languageCode: "ko-KR" }
    });
    const result = response.results?.[0]?.alternatives?.[0]?.transcript ?? "인식 실패";
    res.json({ text: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "STT 실패" });
  }
});

export default router;
