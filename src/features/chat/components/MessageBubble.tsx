import ReactMarkdown from "react-markdown";
import { type ChatMessage } from "../../../shared/types/chat";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Bot, User } from "lucide-react";

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-4 w-full max-w-4xl mx-auto ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
        isUser ? "bg-blue-600 text-white" : "bg-emerald-600 text-white"
      }`}>
        {isUser ? <User size={20} /> : <Bot size={20} />}
      </div>

      <div className={`flex flex-col max-w-[80%] ${isUser ? "items-end" : "items-start"}`}>
        <div className={`px-5 py-3.5 rounded-2xl shadow-sm ${
          isUser 
            ? "bg-blue-600 text-white rounded-tr-sm" 
            : "bg-white border border-gray-200 text-gray-800 rounded-tl-sm"
        }`}>
          {message.image && (
            <img
              src={message.image}
              alt="Uploaded"
              className="max-w-full rounded-lg mb-3 shadow-sm border border-black/10"
            />
          )}
          <div className="prose prose-sm max-w-none dark:prose-invert leading-relaxed">
             <ReactMarkdown
              components={{
                code(props) {
                  const { children, className, ...rest } = props;
                  const match = /language-(\w+)/.exec(className || "");
                  return match ? (
                    <div className="rounded-md overflow-hidden my-2 border border-gray-700/50 shadow-sm">
                       <SyntaxHighlighter
                        PreTag="div"
                        children={String(children).replace(/\n$/, "")}
                        language={match[1]}
                        style={vscDarkPlus}
                      /> 
                    </div>
                  ) : (
                    <code {...rest} className={`${className} bg-black/10 px-1 py-0.5 rounded text-xs font-mono`}>
                      {children}
                    </code>
                  );
                },
                p: ({ children }) => <p className="mb-0">{children}</p>,
              }}
            >
              {message.content}
            </ReactMarkdown>       
          </div>
        </div>
      </div>
    </div>
  );
}
