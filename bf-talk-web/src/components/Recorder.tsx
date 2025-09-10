"use client";
import { useState } from "react";

export default function Recorder({ onResult }: { onResult: (text: string) => void }) {
  const [isRecording, setIsRecording] = useState(false);
  let mediaRecorder: MediaRecorder | null = null;
  let audioChunks: Blob[] = [];

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream, { mimeType: "audio/webm;codecs=opus" });
    audioChunks = [];
    mediaRecorder.ondataavailable = (e) => audioChunks.push(e.data);
    mediaRecorder.onstop = async () => {
      const blob = new Blob(audioChunks, { type: "audio/webm" });
      const formData = new FormData();
      formData.append("file", blob);
      const res = await fetch("http://localhost:5000/stt", { method: "POST", body: formData });
      const data = await res.json();
      onResult(data.text);
    };
    mediaRecorder.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorder?.stop();
    setIsRecording(false);
  };

  return (
    <button onClick={isRecording ? stopRecording : startRecording} className="bg-green-500 text-white px-4 rounded">
      {isRecording ? "■ Stop" : "🎤 Rec"}
    </button>
  );
}
