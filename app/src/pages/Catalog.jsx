import { Link } from "react-router-dom";
import { Day } from "../components/Products";
import { CatalogTools } from "../components/Shopping";
export default function Catalog() {
  return (
    <>
      <Day />
      <nav aria-label="Хлебные крошки" className="breadcrumbs container">
        <ol className="breadcrumbs__list">
          <li className="breadcrumbs__item">
            <Link to="/">Главная</Link>
          </li>
          <li aria-current="page" className="breadcrumbs__item">
            Каталог
          </li>
        </ol>
      </nav>
      <section className="page-intro container">
        <p className="eyebrow">Выбирайте своё</p>
        <h1 className="page-intro__title">Каталог техники</h1>
        <p className="page-intro__text">
          Устройства для работы, учёбы и отдыха. Сравните варианты и оставьте
          заявку на понравившийся товар.
        </p>
      </section>
      <section
        aria-label="Товары каталога"
        className="container catalog-layout"
      >
        <CatalogTools />
      </section>
      <section className="section section--tinted">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Подсказки покупателю</p>
              <h2 className="section-heading__title">Как выбрать технику</h2>
            </div>
            <p className="section-heading__text">
              Несколько ориентиров, которые помогут сравнить модели и подобрать
              устройство под ваши задачи.
            </p>
          </div>
          <div className="info-grid">
            <article className="info-card">
              <span aria-hidden="true" className="info-card__icon">
                ♫
              </span>
              <h3>Для музыки и звонков</h3>
              <p>
                Обратите внимание на тип наушников, удобство посадки, время
                работы и наличие микрофона.
              </p>
            </article>
            <article className="info-card">
              <span aria-hidden="true" className="info-card__icon">
                ⌚
              </span>
              <h3>Для активности</h3>
              <p>
                Сравните автономность часов, защиту от влаги и доступные функции
                отслеживания активности.
              </p>
            </article>
            <article className="info-card">
              <span aria-hidden="true" className="info-card__icon">
                ⌨
              </span>
              <h3>Для рабочего места</h3>
              <p>
                Проверьте совместимость аксессуаров, тип подключения и удобство
                при ежедневном использовании.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
