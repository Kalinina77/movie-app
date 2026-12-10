import styles from "./Header.module.css";
import iconSearch from "../../assets/images/icons_search.png";
import iconLk from "../../assets/images/icon_lk.png";
import iconNotification from "../../assets/images/icon_notifications.png";
import { useState } from "react";
import SearchModal from "../SearchModal";
import clsx from "clsx";
import { Link } from "react-router-dom";

interface HeaderProps {
  className?: string;
}

const Header = ({ className }: HeaderProps) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className={clsx(styles.header, className)}>
      <div className={styles["header__container"]}>
        <nav className={styles["header__navigation"]}>
          <h1 className={styles["header__title"]}>
            <Link to="/">
              кино<span>дом</span>
            </Link>
          </h1>
          <div className={styles["header__navigation-link"]}>
            <a className={styles["header__link"]}>Фильмы</a>
            <a className={styles["header__link"]}>Сериалы</a>
            <a className={styles["header__link"]}>Подборки</a>
          </div>
        </nav>
        <nav className={styles["header__navigation-link"]}>
          <button
            type="button"
            className={styles["header__search"]}
            onClick={() => setIsSearchOpen(true)}
          >
            <img
              src={iconSearch}
              alt=""
              aria-hidden="true"
              className={styles["header__search-icon"]}
            />
            <span>Поиск</span>
          </button>

          {isSearchOpen && <SearchModal onClose={() => setIsSearchOpen(false)} />}

          <a className={styles["header__link-icon"]}>
            <img src={iconNotification} alt="Notification" />
          </a>
          <a className={styles["header__link-icon"]}>
            <img src={iconLk} alt="lk" />
          </a>
        </nav>
      </div>
    </div>
  );
};

export default Header;
