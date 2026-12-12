import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useShop, rub } from "../hooks/shop";
import { reply } from "../services/chat";
import { Rating } from "./Products";
import { RequestForm } from "./Shopping";
import Icon from "./Icon";
export function Tools() {
  const { open, favorites, entries } = useShop();
  return (
    <div className="header-feature-tools">
      <button
        className="shop-icon-control"
        aria-label="Избранное"
        title="Избранное"
        onClick={() => open({ type: "favorites" })}
      >
        <Icon name="favorites" />{" "}
        <span id="favorite-count">{favorites.length}</span>
      </button>
      <button
        className="shop-icon-control"
        aria-label="Личный кабинет"
        title="Личный кабинет"
        onClick={() => open({ type: "account" })}
      >
        <Icon name="account" />
      </button>
      <Link
        className="shop-header-link shop-icon-control"
        aria-label="Корзина"
        title="Корзина"
        to="/cart"
      >
        <Icon name="cart" />
        <span id="shop-count">{entries.reduce((s, [, q]) => s + q, 0)}</span>
      </Link>
    </div>
  );
}
function Row({ p }) {
  return (
    <div className="feature-product">
      <img src={p.image} alt="" />
      <div>
        <Link to={"/product/" + p.id}>
          <strong>{p.title}</strong>
        </Link>
        <p>{p.description}</p>
        <b>{rub(p.price)}</b>
      </div>
    </div>
  );
}
function Panel({ type, p }) {
  const shop = useShop(),
    {
      items,
      find,
      profile,
      setProfile,
      reviews,
      setReviews,
      toggle,
      add,
      open,
    } = shop;
  const [result, set] = useState(""),
    [chat, update] = useState([]),
    log = useRef();
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [chat]);
  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      d = Object.fromEntries(new FormData(form));
    if (type === "account") {
      if (!d.name.trim()) return set("Введите имя");
      setProfile(d);
      set("Профиль сохранён в этом браузере.");
    }
    if (type === "chat" && d.q.trim()) {
      update([...chat, d.q, reply(d.q)]);
      form.reset();
    }
    if (type === "calculator") {
      const total = find(d.product).price * d.qty,
        discount = Math.round((total * d.discount) / 100);
      set(
        "Товары: " +
          rub(total) +
          " · Скидка: −" +
          rub(discount) +
          " · Доставка: " +
          rub(+d.delivery) +
          " · Итого: " +
          rub(total - discount + Number(d.delivery)),
      );
    }
    if (type === "reviews") {
      if (!d.name.trim() || !d.text.trim()) return set("Заполните имя и отзыв");
      setReviews({
        ...reviews,
        [p.id]: [...(reviews[p.id] || []), { ...d, rating: +d.rating }],
      });
      form.reset();
      set("Отзыв сохранён в этом браузере.");
    }
  }
  if (type === "order")
    return (
      <>
        <Row p={p} />
        <button
          className="button button--outline"
          onClick={() => open({ type: "calculator", p })}
        >
          Калькулятор стоимости
        </button>
        <RequestForm className="feature-form">
          <input type="hidden" name="product" value={p.id} />
          <label>
            Имя
            <input name="name" required />
          </label>
          <label>
            Телефон
            <input
              type="tel"
              name="phone"
              required
              pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}"
              placeholder="+7 (900) 000-00-00"
            />
          </label>
          <label className="form-check">
            <input
              className="form-check__input"
              type="checkbox"
              name="agreement"
              required
            />
            Согласен на обработку данных
          </label>
          <button className="button button--primary">Отправить заявку</button>
        </RequestForm>
      </>
    );
  if (type === "compare" || type === "favorites") {
    const rows = shop[type].map(find).filter(Boolean);
    if (!rows.length) return <p>Пока пусто. Выберите товары в каталоге.</p>;
    if (type === "compare")
      return (
        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Товар</th>
                <th>Цена</th>
                <th>Описание</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x.id}>
                  <th>{x.title}</th>
                  <td>{rub(x.price)}</td>
                  <td>{x.description}</td>
                  <td>
                    <button
                      className="feature-remove"
                      onClick={() => toggle(type, x.id)}
                    >
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    return rows.map((x) => (
      <div key={x.id}>
        <Row p={x} />
        <button className="feature-remove" onClick={() => toggle(type, x.id)}>
          Удалить из избранного
        </button>
      </div>
    ));
  }
  return (
    <>
      <form className="feature-form" onSubmit={submit}>
        {type === "reviews" && (
          <>
            <Row p={p} />
            <button
              className="button button--primary"
              type="button"
              onClick={() => {
                add(p.id);
                open(null);
              }}
            >
              В корзину
            </button>
            <h3>Отзывы покупателей</h3>
            <Rating p={p} />
            {reviews[p.id]?.map((r, i) => (
              <article className="shop-review" key={i}>
                <strong>
                  {r.name} · {"★".repeat(r.rating)}
                </strong>
                <p>{r.text}</p>
              </article>
            ))}
            <label>
              Имя
              <input name="name" required maxLength={60} />
            </label>
            <label>
              Оценка
              <select name="rating">
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} из 5
                  </option>
                ))}
              </select>
            </label>
            <label>
              Отзыв
              <textarea name="text" required maxLength={1000} />
            </label>
            <button className="button button--primary">Оставить отзыв</button>
          </>
        )}
        {type === "account" && (
          <>
            <p>Данные хранятся только в этом браузере.</p>
            <label>
              Имя
              <input
                name="name"
                required
                maxLength={70}
                defaultValue={profile.name}
              />
            </label>
            <label>
              Электронная почта
              <input
                type="email"
                name="email"
                defaultValue={profile.email}
                required
              />
            </label>
            <button className="button button--primary">
              Сохранить профиль
            </button>
          </>
        )}
        {type === "chat" && (
          <>
            <div className="chat-history" role="log" ref={log}>
              <p className="chat-bubble">
                Здравствуйте! Спросите про доставку, оплату, гарантию, каталог
                или контакты.
              </p>
              {chat.map((text, i) => (
                <p
                  key={i}
                  className={"chat-bubble " + (i % 2 ? "" : "chat-bubble--own")}
                >
                  {text}
                </p>
              ))}
            </div>
            <input
              name="q"
              maxLength={250}
              required
              placeholder="Напишите вопрос…"
            />
            <button className="button button--primary">Отправить</button>
          </>
        )}
        {type === "calculator" && (
          <>
            <label>
              Товар
              <select name="product" defaultValue={p.id}>
                {items.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Количество
              <input
                name="qty"
                type="number"
                min="1"
                max="99"
                defaultValue="1"
                required
              />
            </label>
            <label>
              Доставка
              <select name="delivery">
                <option value="0">Самовывоз — 0 ₽</option>
                <option value="390">Курьер — 390 ₽</option>
                <option value="690">Экспресс — 690 ₽</option>
              </select>
            </label>
            <label>
              Скидка
              <select name="discount">
                <option value="0">Без скидки</option>
                <option value="5">5%</option>
                <option value="10">10%</option>
              </select>
            </label>
            <button className="button button--primary">Рассчитать</button>
          </>
        )}
      </form>
      <output className="feature-result">{result}</output>
    </>
  );
}
export function Dialogs() {
  const { dialog, open } = useShop(),
    ref = useRef();
  useEffect(() => {
    if (dialog) ref.current.showModal();
  }, [dialog]);
  const labels = {
    order: "Оставить заявку",
    calculator: "Калькулятор стоимости",
    chat: "Чат-помощник",
    account: "Личный кабинет",
    favorites: "Избранное",
    compare: "Сравнение товаров",
    reviews: dialog?.p?.title,
  };
  return (
    <>
      <button
        className="chat-launcher"
        aria-label="Открыть чат-помощник"
        onClick={() => open({ type: "chat" })}
      >
        👤
      </button>
      {dialog && (
        <dialog
          className="feature-dialog"
          ref={ref}
          aria-labelledby="modal-title"
          onCancel={() => open(null)}
          onClick={(e) => {
            if (e.target === ref.current) open(null);
          }}
        >
          <div className="feature-dialog__head">
            <h2 id="modal-title">{labels[dialog.type]}</h2>
            <button
              className="feature-dialog__close"
              aria-label="Закрыть"
              onClick={() => open(null)}
            >
              ×
            </button>
          </div>
          <div id="feature-content">
            <Panel key={dialog.type} {...dialog} />
          </div>
        </dialog>
      )}
    </>
  );
}
