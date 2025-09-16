import { useState, useCallback } from "react";
import { ChatMessageData } from "../components/ChatMessage";
import {
  analyzeImageWithGroq,
  convertImageToBase64,
  ImageAnalysisRequest,
} from "../services/groqService";

export const useChatbot = () => {
  const [messages, setMessages] = useState<ChatMessageData[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const processQuery = useCallback(
    async (query: string, images: File[], targetIndex?: number) => {
      if (images.length === 0) {
        throw new Error("Please upload at least one image before asking a question.");
      }

      setIsProcessing(true);

      try {
        const userMessage: ChatMessageData = {
          id: Date.now().toString(),
          type: "user",
          content: query,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, userMessage]);

        let selectedImages: { file: File; index: number }[] = [];

        if (targetIndex !== undefined) {
          if (images[targetIndex]) {
            selectedImages = [{ file: images[targetIndex], index: targetIndex }];
          }
        } else {
          selectedImages = images.map((file, index) => ({ file, index }));
        }

        for (const { file, index } of selectedImages) {
          try {
            const imageData = await convertImageToBase64(file);

            const analysisRequest: ImageAnalysisRequest = {
              query,
              imageData,
              imageName: file.name,
              imageIndex: index,
            };

            const aiResponse = await analyzeImageWithGroq(analysisRequest);

            const botMessage: ChatMessageData = {
              id: `${Date.now()}_${index}`,
              type: "bot",
              content: aiResponse,
              timestamp: new Date(),
              imageIndex: index,
              imageName: file.name,
            };

            setMessages((prev) => [...prev, botMessage]);
          } catch (error) {
            console.error(`Error analyzing image ${index + 1}:`, error);

            const userFriendlyMessage = `Sorry, I encountered an error analyzing "${file.name}". Please try again.`;

            const errorMessage: ChatMessageData = {
              id: `${Date.now()}_${index}_error`,
              type: "bot",
              content: userFriendlyMessage,
              timestamp: new Date(),
              imageIndex: index,
              imageName: file.name,
            };

            setMessages((prev) => [...prev, errorMessage]);
          }

          if (selectedImages.length > 1 && index < selectedImages.length - 1) {
            await new Promise((resolve) => setTimeout(resolve, 2000));
          }
        }
      } finally {
        setIsProcessing(false);
      }
    },
    []
  );

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isProcessing,
    processQuery,
    clearChat,
  };
};
