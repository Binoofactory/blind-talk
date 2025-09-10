import express from "express";
import cors from "cors";
import sttRouter from "./routes/stt";
import ttsRouter from "./routes/tts";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/stt", sttRouter);
app.use("/tts", ttsRouter);

const port = 5000;
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
