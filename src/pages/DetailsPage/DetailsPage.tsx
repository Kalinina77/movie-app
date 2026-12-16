import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  movieDetails,
  movieCredits,
  tvSeriesDetails,
  tvSeriesCredits,
} from "../../api/generated/tmdb";
import { getBackdropUrl } from "../../api/images";
import DetailsInfo, { type TmdbDetails, type TmdbCredits } from "../../components/DetailsInfo";
import styles from "./DetailsPage.module.css";
import Header from "../../components/Header/Header";

interface Details extends TmdbDetails {
  title?: string;
  name?: string;
  overview?: string;
  backdrop_path?: string | null;
  poster_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  genres?: { id: number; name: string }[];
}

const DetailsPage = () => {
  const { type, id } = useParams();
  const [details, setDetails] = useState<Details | null>(null);
  const [credits, setCredits] = useState<TmdbCredits | null>(null);
  const [error, setError] = useState<string | null>(null);

  const mediaType = type === "tv" ? "tv" : "movie";

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const numId = Number(id);
    const lang = { language: "ru-RU" };

    const load =
      mediaType === "tv"
        ? Promise.all([
            tvSeriesDetails(numId, lang, options),
            tvSeriesCredits(numId, lang, options),
          ])
        : Promise.all([movieDetails(numId, lang, options), movieCredits(numId, lang, options)]);

    load
      .then(([d, c]) => {
        setDetails(d.data as Details);
        setCredits(c.data as TmdbCredits);
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setError(err.message);
      });

    return () => controller.abort();
  }, [mediaType, id]);

  if (error) return <p>{error}</p>;
  if (!details || !credits) return <p>Загрузка...</p>;

  const title = details.title ?? details.name ?? "";
  const year = (details.release_date ?? details.first_air_date ?? "").slice(0, 4);
  const genres = details.genres?.map((g) => g.name).join(", ");
  const backdrop = getBackdropUrl(details.backdrop_path ?? null);

  const heading = mediaType === "tv" ? "О сериале" : "О фильме";

  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        {backdrop && <img className={styles.backdrop} src={backdrop} alt="" />}
        <div className={styles.hero__header}>
          <Header className={styles["header--transparent"]} />
        </div>
        <div className={styles.hero__content}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.meta}>
            <span className={styles.rating}>{details.vote_average?.toFixed(1)}</span>
            {" • "}
            {year}
            {genres && ` • ${genres}`}
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.primary}>
              Смотреть фильм
            </button>
            <button type="button" className={styles.outline}>
              Трейлер
            </button>
            <button type="button" className={styles["hero__icon-btn"]} aria-label="В избранное">
              ♡
            </button>
          </div>
        </div>
      </div>

      <div className={styles.body}>
        <h2 className={styles.heading}>{heading}</h2>
        <div className={styles.columns}>
          <p className={styles.overview}>{details.overview}</p>
          <DetailsInfo type={mediaType} details={details} credits={credits} />
        </div>
      </div>
    </section>
  );
};

export default DetailsPage;
