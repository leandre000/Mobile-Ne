import axios, { AxiosError } from "axios";
import { DictionaryResponse, ApiError } from "@/types/dictionary";
import { API_BASE_URL } from "@/constants";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchWordDefinition = async (
  word: string,
): Promise<DictionaryResponse> => {
  try {
    const trimmed = word.trim().toLowerCase();
    const response = await apiClient.get<DictionaryResponse>(`/${trimmed}`);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>;

    if (axiosError.response) {
      if (axiosError.response.status === 404) {
        throw new Error("NOT_FOUND");
      }
      throw new Error(
        axiosError.response.data?.message ||
          "Something went wrong. Please try again.",
      );
    } else if (axiosError.request) {
      throw new Error("NETWORK_ERROR");
    } else {
      throw new Error("An unexpected error occurred.");
    }
  }
};
