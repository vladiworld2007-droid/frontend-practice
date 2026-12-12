import Icon from "./Icon";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useShop, rub, codes } from "../hooks/shop";
import { Card } from "./Products";
import { order } from "../services/api";
export function CatalogTools() {
  const { items, open, compare } = useShop();
  const [filters, set] = useState({}),
    [sort, sortBy] = useState("0");
  const { q = "", category, min_price, max_price, available } = filters;
  const list = items.filter(
    (p) =>
      (p.title + " " + p.description)
        .toLowerCase()
        .includes(q.trim().toLowerCase()) &&
      (!category || p.category === category) &&
      p.price >= Number(min_price || 0) &&
      (!max_price || p.price <= Number(max_price)) &&
      (!available || p.available),
  );
  if (sort === "name")
    list.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  else list.sort((a, b) => (a.price - b.price) * Number(sort));
  return (
    <>
      <aside className="filter-panel">
        <p className="filter-panel__eyebrow">Подбор товара</p>
        <h2 className="filter-panel__title">Фильтры</h2>
        <form
          className="filter-form"
          onChange={(e) =>
            set(Object.fromEntries(new FormData(e.currentTarget)))
          }
          onReset={() => {
            set({});
            sortBy("0");
          }}
          onSubmit={(e) => {
            e.preventDefault();
            document.getElementById("catalog-products").scrollIntoView();
          }}
        >
          <label className="form-field">
            Поиск
            <input
              className="form-field__control"
              name="q"
              type="search"
              placeholder="Поиск товаров"
            />
          </label>
          <label className="form-field">
            Категория
            <select className="form-field__control" name="category">
              <option value="">Все товары</option>
              {[...new Set(items.map((p) => p.category))].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <fieldset className="filter-form__group">
            <legend>Цена</legend>
            <input
              className="form-field__control"
              min="0"
              name="min_price"
              placeholder="От"
              aria-label="Цена от"
              type="number"
            />
            <input
              className="form-field__control"
              min="0"
              name="max_price"
              placeholder="До"
              aria-label="Цена до"
              type="number"
            />
          </fieldset>
          <label className="form-check">
            <input
              className="form-check__input"
              type="checkbox"
              name="available"
            />
            Есть в наличии
          </label>
          <button className="button button--primary">Показать товары</button>
          <button type="reset" className="button button--outline">
            Сбросить
          </button>
        </form>
      </aside>
      <div className="catalog-results" id="catalog-products">
        <div className="catalog-results__top">
          <p aria-live="polite">
            Найдено товаров: <strong>{list.length}</strong>
          </p>
          <label className="sort-control">
            Сортировка
            <select
              className="form-field__control"
              value={sort}
              onChange={(e) => sortBy(e.target.value)}
            >
              <option value="0">Сначала популярные</option>
              <option value="1">Сначала дешевле</option>
              <option value="-1">Сначала дороже</option>
              <option value="name">По названию</option>
            </select>
          </label>
          <button
            className="catalog-compare-button shop-icon-control"
            aria-label="Сравнение товаров"
            title="Сравнение товаров"
            onClick={() => open({ type: "compare" })}
          >
            <Icon name="compare" /> <span>{compare.length}</span>
          </button>
        </div>
        <div className="products-grid">
          {list.map((p) => (
            <Card p={p} key={p.id} />
          ))}
        </div>
        {!list.length && "Измените запрос или сбросьте фильтры."}
      </div>
    </>
  );
}
export function ProductSelect() {
  const { items, query, summary } = useShop(),
    key = query.get("product");
  const selected = items.find((p) =>
    [p.id, p.title, p.image.split("/").pop().split(".")[0]].includes(key),
  );
  return (
    <select
      required
      className="form-field__control"
      id="order-product"
      name="product"
      defaultValue={summary ? "cart" : selected?.id || ""}
    >
      <option value="">Выберите товар</option>
      {summary && <option value="cart">Товары из корзины</option>}
      {items.map((p) => (
        <option value={p.id} key={p.id}>
          {p.title}
        </option>
      ))}
    </select>
  );
}
export function RequestForm({ children, ...props }) {
  const [status, set] = useState(""),
    [busy, wait] = useState(false);
  const { cart, promo } = useShop();
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form));
    if (data.name.trim().length < 2)
      return set("Введите имя из двух или более символов.");
    if (busy) return;
    if (!form.elements.phone.validity.valid)
      return set("Введите телефон в формате +7 (900) 000-00-00");
    if (
      form.elements.email &&
      (!form.elements.email.validity.valid ||
        !data.email.split("@").pop().includes("."))
    )
      return set("Введите корректный email.");
    if (data.product === "") return set("Выберите товар.");
    if (data.comment !== undefined && !data.comment.trim())
      return set("Заполните комментарий.");
    if (!data.agreement)
      return set("Подтвердите согласие на обработку данных.");
    wait(true);
    try {
      set(
        await order(data.product === "cart" ? { ...data, cart, promo } : data),
      );
      form.reset();
    } catch {
      set("Ошибка отправки. Повторите попытку.");
    } finally {
      wait(false);
    }
  }
  return (
    <form {...props} noValidate onChange={() => set("")} onSubmit={submit}>
      {children}
      {busy && <span>Отправка…</span>}
      {status && (
        <p role="status" className="form-status">
          {status}
        </p>
      )}
    </form>
  );
}
export function Basket() {
  const { entries, change, find, promo, setPromo, total, discount, final } =
    useShop();
  const [code, input] = useState(promo),
    [message, set] = useState("");
  function apply(e) {
    e.preventDefault();
    const key = code.trim().toUpperCase();
    if (!Object.hasOwn(codes, key)) return set("Промокод не найден.");
    setPromo(key);
    set("Промокод применён.");
  }
  return entries.length ? (
    <div className="shop-cart-layout">
      <div>
        {entries.map(([id, q]) => {
          const p = find(id);
          return (
            <article key={id} className="shop-cart-row">
              <img src={p.image} alt="" />
              <div>
                <h2>{p.title}</h2>
                <p>{rub(p.price)} за шт.</p>
                <div className="shop-quantity">
                  <button
                    aria-label="Уменьшить"
                    disabled={q <= 1}
                    onClick={() => change(id, q - 1)}
                  >
                    −
                  </button>
                  {q}
                  <button
                    aria-label="Увеличить"
                    disabled={q >= 99}
                    onClick={() => change(id, q + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  className="feature-remove"
                  onClick={() => change(id, 0)}
                >
                  Удалить
                </button>
              </div>
              <strong>{rub(q * p.price)}</strong>
            </article>
          );
        })}
      </div>
      <aside className="shop-summary">
        <h2>Ваш заказ</h2>
        <p>Товары: {rub(total)}</p>
        <p>
          Скидка ({codes[promo] || 0}%): {rub(discount)}
        </p>
        <form className="feature-form" onSubmit={apply}>
          <label>
            Промокод
            <input
              name="code"
              value={code}
              onChange={(e) => input(e.target.value)}
            />
          </label>
          <button className="button button--outline">Применить</button>
        </form>
        <p role="status">{message}</p>
        <button
          className="feature-remove"
          onClick={() => {
            input("");
            setPromo("");
            set("Промокод сброшен.");
          }}
        >
          Сбросить промокод
        </button>
        <h2>Итого: {rub(final)}</h2>
        <Link className="button button--primary" to="/order?cart=1">
          Оформить заявку
        </Link>
      </aside>
    </div>
  ) : (
    <div className="shop-summary">
      <h2>Корзина пока пуста</h2>
      <Link className="button button--primary" to="/catalog">
        Перейти в каталог
      </Link>
    </div>
  );
}
