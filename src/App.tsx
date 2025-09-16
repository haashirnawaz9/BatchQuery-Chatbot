import { useState } from "react";
import { ImageUpload } from "./components/ImageUpload";
import { QueryInput } from "./components/QueryInput";
import { ChatMessage } from "./components/ChatMessage";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { useChatbot } from "./hooks/useChatbot";
import { MessageSquare, RefreshCw, Zap } from "lucide-react";

function App() {
  const [images, setImages] = useState<File[]>([]);
  const { messages, isProcessing, processQuery, clearChat } = useChatbot();

  const handleQuerySubmit = async (query: string) => {
    try {
      const match = query.match(/image\s*(\d+)/i);
      const targetIndex = match ? parseInt(match[1], 10) - 1 : undefined;
  
      await processQuery(query, images, targetIndex);
    } catch (error) {
      console.error("Error processing query:", error);
    }
  };
  

  const handleReset = () => {
    setImages([]);
    clearChat();
  };

  const hasContent = images.length > 0 || messages.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="bg-blue-500 p-3 rounded-2xl">
              <MessageSquare className="h-8 w-8 text-white" />
            </div>
            <div className="bg-purple-500 p-3 rounded-2xl">
              <Zap className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            BatchQuery Chatbot
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            AI-powered quality checks for your product images
          </p>
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
            <Zap className="h-4 w-4" />
            <span>Upload up to 4 images and ask questions simultaneously</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Upload Product Images
              </h2>
              {hasContent && (
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Start Over</span>
                </button>
              )}
            </div>
            <ImageUpload
              images={images}
              onImagesChange={setImages}
              maxImages={4}
            />
          </div>

          {hasContent && (
            <div className="flex-1 flex flex-col max-h-96 overflow-hidden">
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                    images={images}
                  />
                ))}
                {isProcessing && (
                  <LoadingSpinner
                    message="AI is analyzing your images with Groq..."
                    size="md"
                  />
                )}
              </div>
            </div>
          )}

          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Ask Your Question
              </h3>
              <p className="text-sm text-gray-600">
                Your question will be applied to all uploaded images, unless you
                specify a number (e.g., "Check image 2").
              </p>
            </div>
            <QueryInput
              onSubmit={handleQuerySubmit}
              disabled={images.length === 0 || isProcessing}
              placeholder={
                images.length === 0
                  ? "Please upload images first..."
                  : "Ask a question about your product images..."
              }
            />
          </div>
        </div>

        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Built for efficient batch analysis of product images</p>
        </div>
      </div>
    </div>
  );
}

export default App;
