"use client";
import { useState } from "react";
import ChatBox from "../components/ChatBox";

export default function Page() {
  return (
    <main className="flex flex-col h-screen">
      <h1 className="text-2xl font-bold text-center p-4">🎤 Voice Chat Demo</h1>
      <ChatBox />
    </main>
  );
}
