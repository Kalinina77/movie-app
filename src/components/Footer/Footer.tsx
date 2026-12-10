import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <div className={styles.column}>
        <Link to="/" className={styles.logo}>
          кино<span>дом</span>
        </Link>
      </div>

      <div className={styles.column}>
        <h3 className={styles.title}>Меню</h3>
        <a className={styles.link} href="#">
          Фильмы
        </a>
        <a className={styles.link} href="#">
          Сериалы
        </a>
        <a className={styles.link} href="#">
          Подборки
        </a>

        <h3 className={styles["footer__title--spaced"]}>Подписка</h3>
        <a className={styles.link} href="#">
          Тарифный план
        </a>
        <a className={styles.link} href="#">
          Акции
        </a>
        <a className={styles.link} href="#">
          Подписка за баллы
        </a>
      </div>

      <div className={styles.column}>
        <h3 className={styles.title}>Кино и сериалы</h3>
        <a className={styles.link} href="#">
          Весь каталог
        </a>
        <a className={styles.link} href="#">
          Комедии
        </a>
        <a className={styles.link} href="#">
          Драмы
        </a>
        <a className={styles.link} href="#">
          Фэнтези
        </a>
        <a className={styles.link} href="#">
          Триллеры
        </a>
        <a className={styles.link} href="#">
          Детективы
        </a>
      </div>

      <div className={styles.column}>
        <h3 className={styles.title}>Сотрудничество</h3>
        <a className={styles.link} href="#">
          Размещение рекламы
        </a>
        <a className={styles.link} href="#">
          Партнерам
        </a>
        <a className={styles.link} href="#">
          Партнерская программа
        </a>
        <a className={styles.link} href="#">
          Пользовательское соглашение
        </a>
        <a className={styles.link} href="#">
          Политика конфиденциальности
        </a>

        <h3 className={styles["footer__title--spaced"]}>Вопросы и ответы</h3>
      </div>

      <div className={styles.column}>
        <h3 className={styles.title}>Техническая поддержка</h3>
        <a className={styles.link} href="tel:88008000080">
          8 800 800 80 80
        </a>
        <a className={styles.link} href="mailto:support@mail.ru">
          support@mail.ru
        </a>

        <h3 className={styles["footer__title--spaced"]}>Подписывайтесь на нас</h3>
      </div>
    </div>

    <p className={styles.copy}>© КиноДом 2026</p>
  </footer>
);

export default Footer;
