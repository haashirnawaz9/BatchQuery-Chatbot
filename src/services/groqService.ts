import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
});

export interface ImageAnalysisRequest {
  query: string;
  imageData: string;
  imageName: string;
  imageIndex: number;
}

export const analyzeImageWithGroq = async (request: ImageAnalysisRequest): Promise<string> => {
  const systemPrompt = `You are an expert AI assistant specialized in product image analysis for e-commerce quality assurance. 

Your role is to analyze product images and provide detailed, actionable insights based on user queries. Focus on:
- Visual defects, damage, or quality issues
- Product condition assessment (new vs used)
- Counting items or components
- Image quality and presentation standards
- Compliance with e-commerce guidelines

Provide clear, concise responses that are helpful for retailers and product teams. Be specific about what you observe and offer practical recommendations when relevant.

Current image being analyzed: ${request.imageName} (Image ${request.imageIndex + 1})`;

  try {
    const completion = await groq.chat.completions.create({
      model: "meta-llama/llama-4-maverick-17b-128e-instruct",
      messages: [
        { role: "system", content: systemPrompt },
        { 
          role: "user", 
          content: [
            {
              type: "text",
              text: `Please analyze this product image and answer the following question: "${request.query}"\n\nProvide a detailed but concise analysis focusing specifically on the user's question.`
            },
            {
              type: "image_url",
              image_url: {
                url: request.imageData
              }
            }
          ]
        }
      ],
      stream: true,
      max_tokens: 500,
      temperature: 0.3
    });

    let response = '';
    for await (const chunk of completion) {
      const content = chunk.choices[0]?.delta?.content || '';
      response += content;
    }

    return response.trim() || 'I was unable to analyze this image. Please try again with a different image or question.';
  } catch (error) {
    console.error('Groq API error:', error);
    throw new Error('Failed to analyze image. Please check your connection and try again.');
  }
};

export const convertImageToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};