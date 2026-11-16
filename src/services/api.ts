const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, "");

export function getApiBaseUrl() {
  if (!API_URL) {
    throw new Error("EXPO_PUBLIC_API_URL is not configured");
  }
  return API_URL;
}

interface ApiOptions extends RequestInit {
  token?: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function fetchWithNetworkMessage(
  url: string,
  options: RequestInit
): Promise<Response> {
  try {
    return await fetch(url, options);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Cannot reach the GrowthTrack API. Make sure the backend is running and this device can reach EXPO_PUBLIC_API_URL."
      );
    }
    throw error;
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const { token, headers, ...requestOptions } = options;
  const response = await fetchWithNetworkMessage(
    `${getApiBaseUrl()}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`,
    {
      ...requestOptions,
      headers: {
        "Content-Type": "application/json",
        ...headers,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    }
  );
  const responseText = await response.text();
  const data: unknown = responseText ? JSON.parse(responseText) : undefined;

  if (!response.ok) {
    const message =
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof data.message === "string"
        ? data.message
        : "Something went wrong";
    throw new ApiError(message, response.status);
  }

  return data as T;
}
