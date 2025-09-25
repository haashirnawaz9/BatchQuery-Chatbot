import React from "react";
import { User, Bot, Clock } from "lucide-react";


export interface ChatMessageData {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
  imageIndex?: number;
  imageName?: string;
}

interface ChatMessageProps {
  message: ChatMessageData;
  images?: File[];
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  images = [],
}) => {
  const isUser = message.type === "user";
  const image =
    message.imageIndex !== undefined ? images[message.imageIndex] : null;

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-6`}>
      <div className={`max-w-2xl ${isUser ? "order-2" : "order-1"}`}>
        <div className="flex items-center mb-2 space-x-2">
          {!isUser && <Bot className="h-4 w-4 text-blue-500" />}
          {isUser && <User className="h-4 w-4 text-gray-500" />}
          <span className="text-xs text-gray-500">
            {isUser ? "You" : "AI Assistant"}
          </span>
          <div className="flex items-center text-xs text-gray-400">
            <Clock className="h-3 w-3 mr-1" />
            {message.timestamp.toLocaleTimeString()}
          </div>
        </div>

        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "bg-blue-500 text-white"
              : "bg-white border border-gray-200 shadow-sm"
          }`}
        >
          {!isUser && image && (
            <div className="mb-3">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-12 h-12 rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={URL.createObjectURL(image)}
                    alt={`Analysis ${message.imageIndex! + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-sm">
                  <div className="font-medium text-gray-800">
                    Image {message.imageIndex! + 1}
                  </div>
                  <div className="text-xs text-gray-500 truncate max-w-32">
                    {message.imageName || image.name}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div
            className={`text-sm ${isUser ? "text-white" : "text-gray-800"}`}
          >
            {message.content}
          </div>
        </div>
      </div>
    </div>
  );
};
