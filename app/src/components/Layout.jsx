import { Link, NavLink } from "react-router-dom";
import { Tools } from "./Dialogs";
export function Header() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Перейти к содержимому
      </a>
      <header className="site-header">
        <div className="site-header__inner container">
          <Link aria-label="ТехноЛавка — главная" className="site-logo" to="/">
            <span aria-hidden="true" className="site-logo__mark">
              Т
            </span>
            <span className="site-logo__text">
              Техно<span>Лавка</span>
            </span>
          </Link>
          <nav aria-label="Основная навигация" className="site-nav">
            <ul className="site-nav__list">
              <li className="site-nav__item">
                <NavLink
                  className={({ isActive }) =>
                    "site-nav__link" +
                    (isActive ? " site-nav__link--active" : "")
                  }
                  to="/"
                >
                  Главная
                </NavLink>
              </li>
              <li className="site-nav__item">
                <NavLink
                  className={({ isActive }) =>
                    "site-nav__link" +
                    (isActive ? " site-nav__link--active" : "")
                  }
                  to="/catalog"
                >
                  Каталог
                </NavLink>
              </li>
              <li className="site-nav__item">
                <NavLink
                  className={({ isActive }) =>
                    "site-nav__link" +
                    (isActive ? " site-nav__link--active" : "")
                  }
                  to="/about"
                >
                  О магазине
                </NavLink>
              </li>
              <li className="site-nav__item">
                <NavLink
                  className={({ isActive }) =>
                    "site-nav__link" +
                    (isActive ? " site-nav__link--active" : "")
                  }
                  to="/contacts"
                >
                  Контакты
                </NavLink>
              </li>
            </ul>
          </nav>
          <Link
            className="button button--small button--primary site-header__action"
            to="/order"
          >
            Оставить заявку
          </Link>
          <Tools />
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Link className="site-logo site-logo--footer" to="/">
              <span aria-hidden="true" className="site-logo__mark">
                Т
              </span>
              <span className="site-logo__text">
                Техно<span>Лавка</span>
              </span>
            </Link>
            <p className="site-footer__note">
              Технологии, которые делают каждый день удобнее. Выбирайте технику
              для работы, учёбы и отдыха.
            </p>
            <span className="footer-tag">
              Техника и аксессуары для каждого дня
            </span>
          </div>
          <nav aria-label="Навигация в подвале" className="footer-nav">
            <h2>Разделы сайта</h2>
            <div className="site-footer__links">
              <Link to="/">Главная</Link>
              <Link to="/catalog">Каталог</Link>
              <Link to="/about">О магазине</Link>
            </div>
          </nav>
          <div className="footer-contact">
            <h2>Наши контакты</h2>
            <p className="footer-contact__detail">
              <strong>Адрес</strong>
              <span>Москва, улица Саларьево, 8</span>
            </p>
            <p className="footer-contact__detail">
              <strong>Телефон</strong>
              <a href="tel:+79615351133">+7 (961) 535-11-33</a>
            </p>
            <p className="footer-contact__detail">
              <strong>Время работы</strong>
              <span>Ежедневно, 9:00–20:00</span>
            </p>
            <p className="footer-contact__detail">
              <strong>Электронная почта</strong>
              <a href="mailto:vladiworld2007@gmail.com">
                vladiworld2007@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <p className="site-footer__copy">
            © 2026 ТехноЛавка. Все права защищены.
          </p>
          <p>Выбирайте с уверенностью · Мы всегда на связи</p>
        </div>
      </footer>
      <a
        aria-label="Вернуться наверх страницы"
        className="back-to-top"
        href="#top"
      >
        Наверх
      </a>
    </>
  );
}
