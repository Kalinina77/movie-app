const API_KEY = import.meta.env.VITE_TMDB_API_KEY ?? "";
const BASE_URL = "https://api.themoviedb.org";

export const customFetch = async <T>(url: string, options: RequestInit): Promise<T> => {
  const separator = url.includes("?") ? "&" : "?";
  const response = await fetch(`${BASE_URL}${url}${separator}api_key=${API_KEY}`, options);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.status_message ?? "Ошибка запроса к TMDB");
  }

  return {
    data,
    status: response.status,
    headers: response.headers,
  } as T;
};
