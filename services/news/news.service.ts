import { api } from "../api/client";
import { NewsResponse } from "@/types/news";

const API_KEY = process.env.EXPO_PUBLIC_NEWSDATA_API_KEY;

export async function getLatestNews(): Promise<NewsResponse> {
  const response = await api.get<NewsResponse>("/latest", {
    params: {
      apikey: API_KEY,
      language: "en",
      size: 10,
    },
  });

  return response.data;
}