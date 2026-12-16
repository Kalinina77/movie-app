import styles from "./DetailsInfo.module.css";

export interface TmdbDetails {
  vote_average?: number;
  genres?: { id: number; name: string }[];
  runtime?: number;
  episode_run_time?: number[];
  production_countries?: { name: string }[];
  spoken_languages?: { name: string }[];
  created_by?: { name: string }[];
}

export interface TmdbCredits {
  cast?: { name: string }[];
  crew?: { name: string; job: string }[];
}

interface DetailsInfoProps {
  type: "movie" | "tv";
  details: TmdbDetails;
  credits: TmdbCredits;
}

const DetailsInfo = ({ type, details, credits }: DetailsInfoProps) => {
  const runtime = details.runtime ?? details.episode_run_time?.[0];

  const director =
    type === "tv"
      ? details.created_by?.map((p) => p.name).join(", ")
      : credits.crew
          ?.filter((p) => p.job === "Director")
          .map((p) => p.name)
          .join(", ");

  const rows: [string, string | undefined][] = [
    ["Рейтинг TMDB", details.vote_average?.toFixed(1)],
    ["Жанр", details.genres?.map((g) => g.name).join(", ")],
    [type === "tv" ? "Создатель" : "Режиссёр", director],
    [
      "Актёрский состав",
      credits.cast
        ?.slice(0, 8)
        .map((p) => p.name)
        .join(", "),
    ],
    ["Страна", details.production_countries?.map((c) => c.name).join(", ")],
    ["Время", runtime ? `${runtime} мин` : undefined],
    ["Аудиодорожки", details.spoken_languages?.map((l) => l.name).join(", ")],
  ];

  return (
    <dl className={styles.info}>
      {rows.map(([label, value]) =>
        value ? (
          <div key={label} className={styles.row}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ) : null,
      )}
    </dl>
  );
};

export default DetailsInfo;
