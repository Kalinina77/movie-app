import { getBackdropUrl } from "../../api/images";
import type { CatalogCard } from "../../types/catalog";
import styles from "./MovieCard.module.css";
import { Link } from "react-router-dom";

const MovieCard = ({ item }: { item: CatalogCard }) => {
  const image = getBackdropUrl(item.backdrop_path);
  const typeLabel = item.type === "movie" ? "Фильм" : "Сериал";

  return (
    <Link className={styles.card} to={`/${item.type}/${item.id}`}>
      {image && <img className={styles.image} src={image} alt={item.title} />}
      <div className={styles.meta}>
        <span className={styles.rating}>{item.vote_average.toFixed(1)}</span>
        {" • "}
        {typeLabel}
        {item.genreNames && ` • ${item.genreNames}`}
      </div>
      <p className={styles.title}>{item.title}</p>
    </Link>
  );
};

export default MovieCard;
