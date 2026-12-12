import { Link } from "react-router-dom";
import { Day } from "../components/Products";
export default function Contacts() {
  return (
    <>
      <Day />
      <nav aria-label="Хлебные крошки" className="breadcrumbs container">
        <ol className="breadcrumbs__list">
          <li className="breadcrumbs__item">
            <Link to="/">Главная</Link>
          </li>
          <li aria-current="page" className="breadcrumbs__item">
            Контакты
          </li>
        </ol>
      </nav>
      <section className="page-intro container">
        <p className="eyebrow">Мы рядом</p>
        <h1 className="page-intro__title">Контакты</h1>
        <p className="page-intro__text">
          Свяжитесь с нами удобным способом — поможем с вопросом о товаре или
          заказе.
        </p>
      </section>
      <section className="container contacts-layout">
        <div className="contacts-grid">
          <article className="contact-card">
            <span aria-hidden="true" className="contact-card__icon">
              ⌖
            </span>
            <p className="contact-card__label">Адрес</p>
            <p className="contact-card__value">Москва, улица Саларьево, 8</p>
            <p className="contact-card__note">Адрес на карте</p>
          </article>
          <article className="contact-card">
            <span aria-hidden="true" className="contact-card__icon">
              ☎
            </span>
            <p className="contact-card__label">Телефон</p>
            <a className="contact-card__value" href="tel:+79615351133">
              +7 (961)-535-11-33
            </a>
            <p className="contact-card__note">Ежедневно с 9:00 до 20:00</p>
          </article>
          <article className="contact-card">
            <span aria-hidden="true" className="contact-card__icon">
              ✉
            </span>
            <p className="contact-card__label">Электронная почта</p>
            <a
              className="contact-card__value"
              href="mailto:vladiworld2007@gmail.com"
            >
              vladiworld2007@gmail.com
            </a>
            <p className="contact-card__note">Ответим в течение рабочего дня</p>
          </article>
        </div>
        <aside className="contacts-note">
          <p className="eyebrow">Есть вопрос?</p>
          <h2>Напишите нам</h2>
          <p>
            Для вопросов о наличии и характеристиках оставьте заявку. Мы
            свяжемся с вами и подскажем.
          </p>
          <Link className="button button--primary" to="/order">
            Оставить заявку
          </Link>
        </aside>
      </section>
      <section
        aria-labelledby="map-title"
        className="section container map-section"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Где нас найти</p>
            <h2 className="section-heading__title" id="map-title">
              Адрес на карте
            </h2>
          </div>
          <p className="section-heading__text">
            Москва, улица Саларьево, 8. Перед визитом уточните возможность
            посещения по телефону.
          </p>
        </div>
        <div className="map-frame">
          <iframe
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://yandex.ru/map-widget/v1/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%A1%D0%B0%D0%BB%D0%B0%D1%80%D1%8C%D0%B5%D0%B2%D0%BE%2C%208&amp;z=15"
            title="Яндекс Карты — Москва, улица Саларьево, 8"
          ></iframe>
        </div>
        <p className="map-section__link">
          <a
            className="text-link"
            href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%A1%D0%B0%D0%BB%D0%B0%D1%80%D1%8C%D0%B5%D0%B2%D0%BE%2C%208"
            rel="noopener noreferrer"
            target="_blank"
          >
            Открыть адрес в Яндекс Картах ↗
          </a>
        </p>
      </section>
      <section className="section section--tinted">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Поможем разобраться</p>
              <h2 className="section-heading__title">С чем можно обратиться</h2>
            </div>
            <p className="section-heading__text">
              Собрали самые частые темы обращений, чтобы вы сразу нашли нужный
              способ связи.
            </p>
          </div>
          <div className="info-grid">
            <article className="info-card">
              <span aria-hidden="true" className="info-card__icon">
                ?
              </span>
              <h3>Помощь с выбором</h3>
              <p>
                Расскажите, для чего нужна техника, какие функции важны и на
                какой бюджет ориентируетесь.
              </p>
            </article>
            <article className="info-card">
              <span aria-hidden="true" className="info-card__icon">
                ⌕
              </span>
              <h3>Характеристики товара</h3>
              <p>
                Уточните интересующую модель, совместимость с устройствами и
                особенности использования.
              </p>
            </article>
            <article className="info-card">
              <span aria-hidden="true" className="info-card__icon">
                ✉
              </span>
              <h3>Вопрос по заявке</h3>
              <p>
                Укажите название товара и способ обратной связи. Уточнить детали
                можно по телефону или электронной почте.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Ответы на вопросы</p>
            <h2 className="section-heading__title">Перед тем как написать</h2>
          </div>
        </div>
        <div className="contact-faq">
          <details className="faq-item">
            <summary>
              Как заранее уточнить, можно ли посетить магазин по указанному
              адресу и в какое время лучше приехать?
            </summary>
            <p>
              Позвоните по указанному номеру перед визитом. Мы рекомендуем
              заранее согласовать время и уточнить возможность посещения.
            </p>
          </details>
          <details className="faq-item">
            <summary>
              Каким способом лучше задать вопрос о характеристиках, наличии
              товара или подборе аксессуаров?
            </summary>
            <p>
              Можно позвонить в часы связи или написать на электронную почту.
              Укажите название модели и интересующие характеристики, чтобы
              вопрос был понятнее.
            </p>
          </details>
          <details className="faq-item">
            <summary>
              Как найти подходящий товар, если я выбираю устройство впервые и не
              разбираюсь в технических параметрах?
            </summary>
            <p>
              Начните с каталога: там представлены описания и основные
              параметры. Если остались вопросы, напишите нам, для каких задач
              нужна техника.
            </p>
          </details>
          <details className="faq-item">
            <summary>
              Где можно посмотреть расположение магазина на карте и как узнать
              ориентиры для поездки?
            </summary>
            <p>
              В разделе ниже размещена Яндекс-карта. Вы можете открыть адрес в
              картографическом сервисе и построить маршрут от удобной точки.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
