import { useEffect, useState } from "react";
import { discoverMovie, discoverTv, genreMovieList, genreTvList } from "../api/generated/tmdb";
import type { CatalogCard } from "../types/catalog";

const CATALOG_ROWS = [
  { title: "Комедии", movieGenre: 35, tvGenre: 35 },
  { title: "Драмы", movieGenre: 18, tvGenre: 18 },
  { title: "Фэнтези", movieGenre: 14, tvGenre: 10765 },
  { title: "Триллеры", movieGenre: 53, tvGenre: 80 },
  { title: "Детективы", movieGenre: 9648, tvGenre: 9648 },
];

export interface CatalogRowData {
  title: string;
  items: CatalogCard[];
}

const fetchGenreNames = async (signal: AbortSignal): Promise<Record<number, string>> => {
  const [movie, tv] = await Promise.all([
    genreMovieList(undefined, { signal }),
    genreTvList(undefined, { signal }),
  ]);

  const names: Record<number, string> = {};
  for (const genre of [...(movie.data.genres ?? []), ...(tv.data.genres ?? [])]) {
    if (genre.id !== undefined && genre.name) names[genre.id] = genre.name;
  }
  return names;
};

const fetchRow = async (movieGenre: number, tvGenre: number, signal: AbortSignal) => {
  const [movies, tv] = await Promise.all([
    discoverMovie({ with_genres: String(movieGenre), sort_by: "popularity.desc" }, { signal }),
    discoverTv({ with_genres: String(tvGenre), sort_by: "popularity.desc" }, { signal }),
  ]);

  const movieCards = (movies.data.results ?? []).map((item) => ({
    id: item.id ?? 0,
    title: item.title ?? "",
    backdrop_path: item.backdrop_path ?? null,
    vote_average: item.vote_average ?? 0,
    popularity: item.popularity ?? 0,
    genre_ids: item.genre_ids ?? [],
    type: "movie" as const,
  }));

  const tvCards = (tv.data.results ?? []).map((item) => ({
    id: item.id ?? 0,
    title: item.name ?? "",
    backdrop_path: item.backdrop_path ?? null,
    vote_average: item.vote_average ?? 0,
    popularity: item.popularity ?? 0,
    genre_ids: item.genre_ids ?? [],
    type: "tv" as const,
  }));

  return [...movieCards, ...tvCards].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
};

export function useCatalog() {
  const [rows, setRows] = useState<CatalogRowData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      const names = await fetchGenreNames(controller.signal);

      const data = await Promise.all(
        CATALOG_ROWS.map(async (row) => {
          const items = await fetchRow(row.movieGenre, row.tvGenre, controller.signal);
          return {
            title: row.title,
            items: items.map((item) => ({
              ...item,
              genreNames: item.genre_ids
                .slice(0, 2)
                .map((id) => names[id])
                .filter(Boolean)
                .join(", "),
            })),
          };
        }),
      );

      setRows(data);
    };

    load()
      .catch((err: Error) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return { rows, loading, error };
}
