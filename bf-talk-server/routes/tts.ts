import express from "express";
import textToSpeech from "@google-cloud/text-to-speech";

const router = express.Router();
const client = new textToSpeech.TextToSpeechClient();

router.post("/", async (req, res) => {
  try {
    const { text } = req.body;
    const [response] = await client.synthesizeSpeech({
      input: { text },
      voice: { languageCode: "ko-KR", ssmlGender: "NEUTRAL" },
      audioConfig: { audioEncoding: "MP3" }
    });
    res.setHeader("Content-Type", "audio/mpeg");
    res.send(response.audioContent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "TTS 실패" });
  }
});

export default router;
