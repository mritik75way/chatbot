import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { GoogleGenerativeAI } from "@google/generative-ai";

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
