import { Link } from "react-router-dom";
import { useShop, rub } from "../hooks/shop";
export function Day() {
  const { items } = useShop();
  const p = items[0];
  return (
    <p className="js-message container">
      Товар дня: {p.title}: {rub(Math.round(p.price * 0.9))} со скидкой 10%.{" "}
      {p.available ? "В наличии" : "Под заказ"}.
    </p>
  );
}
export function Missing() {
  return (
    <section className="section container">
      <h1>404 • Страница не найдена</h1>
      <Link className="button button--primary" to="/">
        На главную
      </Link>
    </section>
  );
}
export function Rating({ p }) {
  const list = useShop().reviews[p.id] || [];
  return (
    <small className="shop-rating">
      {list.length
        ? "★ " +
          (list.reduce((s, r) => s + r.rating, 0) / list.length).toFixed(1) +
          " / 5 · Отзывов: " +
          list.length
        : "Пока нет отзывов"}
    </small>
  );
}
function Actions({ p }) {
  const { favorites, compare, toggle, add, open, remember } = useShop(),
    id = p.id,
    f = favorites.includes(id),
    c = compare.includes(id);
  return (
    <>
      <div className="product-extra-actions">
        <button aria-pressed={f} onClick={() => toggle("favorites", id)}>
          {f ? "♥ В избранном" : "♡ В избранное"}
        </button>
        <button aria-pressed={c} onClick={() => toggle("compare", id)}>
          {c ? "✓ В сравнении" : "+ Сравнить"}
        </button>
      </div>
      <div className="product-extra-actions">
        <button onClick={() => add(id)}>В корзину</button>
        <button
          onClick={() => {
            remember(id);
            open({ type: "reviews", p });
          }}
        >
          Подробнее и отзывы
        </button>
        <Rating p={p} />
      </div>
    </>
  );
}
function Buy({ p }) {
  const { open } = useShop();
  return (
    <button
      className="button button--small button--primary product-card__button"
      onClick={() => open({ type: "order", p })}
    >
      Заказать
    </button>
  );
}
export function Card({ p }) {
  const url = "/product/" + p.id;
  return (
    <article className="product-card">
      <Link className="product-card__visual" to={url}>
        <img
          className="product-card__image"
          loading="lazy"
          src={p.image}
          alt={p.title}
        />
        {p.badge && <span className="product-card__badge">{p.badge}</span>}
      </Link>
      <div className="product-card__body">
        <p className="product-card__category">{p.category}</p>
        <h3 className="product-card__title">
          <Link to={url}>{p.title}</Link>
        </h3>
        <p className="product-card__description">{p.description}</p>
        <div className="product-card__bottom">
          <p className="product-card__price">{rub(p.price)}</p>
          <Buy p={p} />
        </div>
        <Actions p={p} />
      </div>
    </article>
  );
}
export function Detail({ p }) {
  return (
    <section className="product-detail container">
      <div className="product-detail__visual">
        {p.badge && <span className="product-detail__badge">{p.badge}</span>}
        <img className="product-detail__image" src={p.image} alt={p.title} />
      </div>
      <div className="product-detail__content">
        <p className="eyebrow">
          {p.category} · Артикул {p.id === "item-1" ? "TL-1042" : p.id}
        </p>
        <h1 className="product-detail__title">{p.title}</h1>
        <p className="product-detail__lead">{p.description}</p>
        {p.id === "item-1" && (
          <div className="product-detail__rating">
            <span>★★★★★</span> 4,8 · 126 отзывов
          </div>
        )}
        <p className="product-detail__price">
          {rub(p.price)} <span>Гарантия 12 месяцев</span>
        </p>
        <div className="product-detail__actions">
          <Buy p={p} />
          <Link
            className="button button--outline"
            to={"/order?product=" + p.id}
          >
            Перейти к оформлению
          </Link>
        </div>
        <Actions p={p} />
        <p className="product-detail__delivery">
          ✓ Поможем уточнить наличие и условия доставки
        </p>
      </div>
    </section>
  );
}
export function Recent() {
  const { viewed, setViewed, find } = useShop();
  return (
    viewed.length > 0 && (
      <section className="section container shop-recent">
        <div className="section-heading">
          <h2 className="section-heading__title">Недавно просмотренные</h2>
          <button
            className="button button--outline"
            onClick={() => setViewed([])}
          >
            Очистить историю
          </button>
        </div>
        <div className="shop-recent-grid">
          {viewed
            .map(find)
            .filter(Boolean)
            .map((p) => (
              <Link
                className="shop-recent-item"
                key={p.id}
                to={"/product/" + p.id}
              >
                <img src={p.image} alt="" />
                <strong>{p.title}</strong>
                {rub(p.price)}
              </Link>
            ))}
        </div>
      </section>
    )
  );
}
