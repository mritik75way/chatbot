import { useState, useEffect, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { type RootState, type AppDispatch } from "../../../app/store";
import { sendMessageStream } from "../chatSlice";
import MessageBubble from "../components/MessageBubble";
import ChatSidebar from "../components/ChatSidebar";
import { Button, Input } from "antd";

export default function ChatPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { sessions, currentSessionId, loading } = useSelector((state: RootState) => state.chat);
  
  const messages = useMemo(() => {
    return sessions?.[currentSessionId]?.messages || [];
  }, [sessions, currentSessionId]);

  const [text, setText] = useState(""); 
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, currentSessionId]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const send = async () => {
    if (!text.trim() && !image) return;

    const userText = text;
    const userImage = image;
    setText("");
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";

    dispatch(sendMessageStream({ message: userText, image: userImage || undefined }));
  };

  return (
    <div className="flex h-full bg-gray-50 rounded-xl overflow-hidden">
      <ChatSidebar />
      <div className="flex-1 flex flex-col p-4 w-full max-w-full">
        <div className="flex-1 overflow-y-auto space-y-2">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="flex flex-col gap-2 pt-2">
          {image && (
            <div className="relative w-fit">
              <img src={image} alt="Preview" className="h-20 rounded-lg border" />
              <button
                onClick={() => {
                  setImage(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
              >
                ×
              </button>
            </div>
          )}
          <div className="flex gap-2">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            <Button onClick={() => fileInputRef.current?.click()}>📷</Button>
            <Input
              value={text}
              disabled={loading}
              onChange={(e) => setText(e.target.value)}
              onPressEnter={send}
            />
            <Button type="primary" loading={loading} onClick={send}>
              Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
