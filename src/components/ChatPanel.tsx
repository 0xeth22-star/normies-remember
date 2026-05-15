"use client";

import { useState } from "react";

type Props = {
  onEmotion: (
    emotion: string,
    intensity: number
  ) => void;
};

export default function ChatPanel({
  onEmotion,
}: Props) {
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<
    { role: string; text: string }[]
  >([]);

  async function sendMessage() {
    if (!input) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setInput("");

    const res = await fetch("/api/chat", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        message: userMessage,
      }),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      {
        role: "ai",
        text: data.reply,
      },
    ]);

    onEmotion(data.emotion, data.intensity);
  }

  return (
    <div className="w-[420px] h-[600px] border border-neutral-800 bg-black/60 backdrop-blur-xl p-4 flex flex-col">
      <div className="flex-1 overflow-y-auto space-y-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.role === "user"
                ? "text-right"
                : "text-left text-neutral-300"
            }
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-4">
        <input
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          className="flex-1 bg-neutral-900 border border-neutral-700 px-3 py-2 outline-none"
          placeholder="Speak to the Normie..."
        />

        <button
          onClick={sendMessage}
          className="px-4 bg-white text-black"
        >
          Send
        </button>
      </div>
    </div>
  );
}