import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { nanoid } from "@reduxjs/toolkit";
import { type RootState } from "../../../app/store";
import { addMessage } from "../chatSlice";
import { useSendMessageMutation } from "../api/geminiApi";
import { Button, Input } from "antd";
import ReactMarkdown from "react-markdown";

export default function ChatPage() {
  const dispatch = useDispatch();
  const messages = useSelector((state: RootState) => state.chat.messages);

  const [text, setText] = useState("");
  const [sendMessage, {isLoading}] = useSendMessageMutation();

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const send = async () => {
    if (!text.trim()) return;

    const userText = text;
    setText("");

    dispatch(
      addMessage({
        id: nanoid(),
        role: "user",
        content: userText,
      }),
    );

    try {
      const res = await sendMessage({
        message: userText,
      }).unwrap();

      dispatch(
        addMessage({
          id: nanoid(),
          role: "assistant",
          content: res.text,
        }),
      );
    } catch {
      dispatch(
        addMessage({
          id: nanoid(),
          role: "assistant",
          content: "Error contacting AI.",
        }),
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 rounded-xl p-4">
      <div className="flex-1 overflow-y-auto space-y-2">
        {messages.map((m) => {
          const isUser = m.role === "user";
          return (
            <div
              key={m.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] px-4 py-2 rounded-xl shadow-sm ${
                  isUser ? "bg-blue-500 text-white" : "bg-white border"
                }`}
              >
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2 pt-2">
        <Input
          value={text}
          disabled={isLoading}
          onChange={(e) => setText(e.target.value)}
          onPressEnter={send}
        />
        <Button type="primary" loading={isLoading} onClick={send}>
          Send
        </Button>
      </div>
    </div>
  );
}
