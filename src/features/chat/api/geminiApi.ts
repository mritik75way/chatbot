import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { GoogleGenerativeAI,type Part } from "@google/generative-ai";

interface GeminiRequest {
  message: string;
}

interface GeminiResponse {
  text: string;
}

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export const streamGeminiResponse = async (message: string, image?: string) => {
  const prompt: (string | Part)[] = [message];
  if (image) {
    prompt.push({
      inlineData: {
        data: image,
        mimeType: "image/jpeg",
      },
    });
  }
  const result = await model.generateContentStream(prompt);
  return result.stream;
};

export const geminiApi = createApi({
  reducerPath: "geminiApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    sendMessage: builder.mutation<GeminiResponse, GeminiRequest>({
      async queryFn({ message }) {
        try {
          const result = await model.generateContent(message);
          const text = result.response.text();
          return { data: { text } };
        } catch {
          return {
            error: {
              status: "CUSTOM_ERROR",
              error: "Gemini Request Failed",
            },
          };
        }
      },
    }),
  }),
});

export const { useSendMessageMutation } = geminiApi;
