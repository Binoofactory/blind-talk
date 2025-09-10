"use client";
export default function MessageBubble({ text, sender }: { text: string; sender: "user" | "system" }) {
  return (
    <div className={`p-2 rounded my-1 ${sender === "user" ? "bg-blue-200 self-end" : "bg-gray-200 self-start"}`}>
      {text}
    </div>
  );
}
