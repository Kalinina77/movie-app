export interface CatalogCard {
  id: number;
  title: string;
  backdrop_path: string | null;
  vote_average: number;
  popularity: number;
  genre_ids: number[];
  type: "movie" | "tv";
  genreNames: string;
}
