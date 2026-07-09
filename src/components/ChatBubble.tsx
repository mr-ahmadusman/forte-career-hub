import { Bot, User as UserIcon } from "lucide-react";

export function ChatBubble({
  sender,
  text,
  timestamp,
}: {
  sender: "user" | "ai";
  text: string;
  timestamp?: string;
}) {
  const isUser = sender === "user";
  return (
    <div className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
          isUser ? "bg-[#003152] text-white" : "bg-[#ADDFF1] text-[#003152]"
        }`}
      >
        {isUser ? <UserIcon className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
          isUser
            ? "rounded-br-sm bg-[#003152] text-white"
            : "rounded-bl-sm bg-[#ADDFF1]/60 text-[#003152]"
        }`}
      >
        <p className="whitespace-pre-wrap leading-relaxed">{text}</p>
        {timestamp && (
          <div className={`mt-1 text-[10px] ${isUser ? "text-white/60" : "text-[#003152]/60"}`}>{timestamp}</div>
        )}
      </div>
    </div>
  );
}
