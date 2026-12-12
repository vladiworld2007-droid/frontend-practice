import { Link } from "react-router-dom";
import { useShop } from "../hooks/shop";
import { Day, Card } from "../components/Products";
export default function Home() {
  const base = import.meta.env.BASE_URL;
  const { items } = useShop();

  return (
    <>
      <Day />
      <section aria-labelledby="hero-title" className="hero container">
        <div className="hero__content">
          <p className="eyebrow">Техника для вашего ритма</p>
          <h1 className="hero__title" id="hero-title">
            Удобные технологии <span>на каждый день</span>
          </h1>
          <p className="hero__text">
            Наушники, аксессуары и умные устройства с понятным выбором и
            внимательным сервисом.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/catalog">
              Смотреть каталог <span aria-hidden="true">↗</span>
            </Link>
            <a className="text-link" href="#advantages">
              Почему мы
            </a>
          </div>
          <ul className="hero__facts">
            <li>
              <strong>500+</strong>
              <span>товаров в каталоге</span>
            </li>
            <li>
              <strong>1 год</strong>
              <span>гарантии на технику</span>
            </li>
            <li>
              <strong>Быстро</strong>
              <span>ответим на заявку</span>
            </li>
          </ul>
        </div>
        <div className="hero__visual">
          <div className="hero__glow"></div>
          <img
            alt="Наушники Sonic Pro"
            className="hero__image"
            decoding="async"
            height="360"
            loading="eager"
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            src={import.meta.env.BASE_URL+"images/headphones.svg"}
            srcSet={base+"images/headphones-480.png 480w, "+base+"images/headphones-960.png 960w"}
            width="400"
          />
          <div className="hero__note">
            <span aria-hidden="true" className="hero__note-icon">
              ✦
            </span>
            <span>
              <strong>Подбор без сложностей</strong>
              <small>Поможем выбрать подходящее</small>
            </span>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="advantages-title"
        className="section container"
        id="advantages"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Сервис и качество</p>
            <h2 className="section-heading__title" id="advantages-title">
              Преимущества
            </h2>
          </div>
          <p className="section-heading__text">
            Выбирайте технику с комфортом — мы позаботились о деталях.
          </p>
        </div>
        <div className="benefits-grid">
          <article className="benefit-card">
            <span aria-hidden="true" className="benefit-card__icon">
              ⌁
            </span>
            <h3 className="benefit-card__title">Проверенные товары</h3>
            <p className="benefit-card__text">
              Подбираем устройства с хорошими характеристиками и гарантией.
            </p>
          </article>
          <article className="benefit-card">
            <span aria-hidden="true" className="benefit-card__icon">
              ◷
            </span>
            <h3 className="benefit-card__title">Быстрый ответ</h3>
            <p className="benefit-card__text">
              Оставьте заявку — поможем определиться и уточним наличие.
            </p>
          </article>
          <article className="benefit-card">
            <span aria-hidden="true" className="benefit-card__icon">
              ✓
            </span>
            <h3 className="benefit-card__title">Понятный выбор</h3>
            <p className="benefit-card__text">
              В каталоге есть описания, цены и основные характеристики.
            </p>
          </article>
        </div>
      </section>
      <section
        aria-labelledby="popular-title"
        className="section section--tinted"
        id="popular"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Выбор покупателей</p>
              <h2 className="section-heading__title" id="popular-title">
                Популярные товары
              </h2>
            </div>
            <Link className="text-link" to="/catalog">
              Весь каталог <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="products-grid products-grid--featured">
            {items.slice(0, 3).map((p) => (
              <Card key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="promo container">
        <div className="promo__content">
          <p className="eyebrow">Нужна помощь?</p>
          <h2 className="promo__title">Подберём технику под ваши задачи</h2>
          <p className="promo__text">
            Расскажите, что ищете, и мы предложим подходящие варианты.
          </p>
          <Link className="button button--light" to="/order">
            Оставить заявку <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div aria-hidden="true" className="promo__decoration">
          Т
        </div>
      </section>
      <section aria-labelledby="reviews-title" className="section container">
        <h2 id="reviews-title">Отзывы покупателей</h2>
        <div className="extra-grid">
          <article className="extra-card">
            <h3>★★★★★ — Алексей</h3>
            <p>
              Искал наушники для ежедневных поездок и работы. Понравилось, что
              основные характеристики вынесены прямо в карточку, а на странице
              модели можно спокойно сравнить параметры. Навигация понятная даже
              с телефона.
            </p>
          </article>
          <article className="extra-card">
            <h3>★★★★★ — Мария</h3>
            <p>
              Удобно выбирать аксессуары: описания написаны простым языком, цены
              хорошо видны, а каталог не перегружен лишними элементами. Особенно
              понравилось, что можно быстро перейти к информации о магазине и
              контактам.
            </p>
          </article>
          <article className="extra-card">
            <h3>★★★★★ — Дмитрий</h3>
            <p>
              Подбирал клавиатуру и мышь для домашнего рабочего места. Карточки
              помогли быстро посмотреть несколько вариантов, а характеристики —
              понять различия между моделями. Сайт аккуратно выглядит и на
              ноутбуке, и на смартфоне.
            </p>
          </article>
          <article className="extra-card">
            <h3>★★★★★ — Екатерина</h3>
            <p>
              Смотрела умные часы и портативные колонки в подарок. Понравились
              изображения товаров, понятная структура каталога и возможность
              открыть подробную информацию. Ответы на частые вопросы тоже
              оказались полезными.
            </p>
          </article>
        </div>
      </section>
      <section aria-labelledby="faq-title" className="section container">
        <h2 id="faq-title">Частые вопросы</h2>
        <details className="faq-item">
          <summary>
            Как выбрать технику, если я пока не определился с моделью и хочу
            сравнить несколько подходящих вариантов?
          </summary>
          <p>
            Откройте каталог, посмотрите назначение устройств, цены и основные
            характеристики. Для уточнения деталей воспользуйтесь контактами
            магазина.
          </p>
        </details>
        <details className="faq-item">
          <summary>
            Где посмотреть характеристики и узнать, какие аксессуары подойдут к
            выбранному устройству?
          </summary>
          <p>
            На странице товара представлены основные параметры. Если нужно
            сравнить совместимость, комплектацию или особенности использования,
            свяжитесь с нами.
          </p>
        </details>
        <details className="faq-item">
          <summary>
            Какие способы оформления заявки доступны на сайте и что нужно
            указать в форме для связи?
          </summary>
          <p>
            Откройте страницу оформления заявки, укажите имя, телефон и
            интересующий товар. Форма проверяет корректность заполнения; для
            непосредственной связи используйте телефон или почту.
          </p>
        </details>
        <details className="faq-item">
          <summary>
            Как узнать о наличии интересующего товара, вариантах доставки и
            актуальных условиях получения заказа?
          </summary>
          <p>
            Для уточнения наличия, сроков и вариантов получения обратитесь по
            телефону или электронной почте, указанным в разделе «Контакты».
          </p>
        </details>
        <details className="faq-item">
          <summary>
            Где найти адрес магазина, часы связи и подробную карту, чтобы
            заранее спланировать обращение или визит?
          </summary>
          <p>
            На странице «Контакты» указаны телефон, электронная почта, адрес и
            карта. Перед посещением рекомендуем уточнить возможность личного
            приёма.
          </p>
        </details>
      </section>
    </>
  );
}
