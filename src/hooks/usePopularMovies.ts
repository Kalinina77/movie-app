import { useEffect, useState } from "react";
import { moviePopularList, type moviePopularListResponseSuccess } from "../api/generated/tmdb";

type PopularMovie = NonNullable<moviePopularListResponseSuccess["data"]["results"]>[number];

export function usePopularMovies() {
  const [movies, setMovies] = useState<PopularMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    moviePopularList({ language: "ru-RU", page: 1 }, { signal: controller.signal })
      .then((response) => {
        const success = response as moviePopularListResponseSuccess;
        setMovies(success.data.results ?? []);
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return { movies, loading, error };
}
