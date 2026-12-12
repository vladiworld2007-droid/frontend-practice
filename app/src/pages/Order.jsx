import { Link } from "react-router-dom";
import { useShop } from "../hooks/shop";
import { Day } from "../components/Products";
import { ProductSelect, RequestForm } from "../components/Shopping";
export default function Order() {
  const { summary } = useShop();

  return (
    <>
      <Day />
      <nav aria-label="Хлебные крошки" className="breadcrumbs container">
        <ol className="breadcrumbs__list">
          <li className="breadcrumbs__item">
            <Link to="/">Главная</Link>
          </li>
          <li aria-current="page" className="breadcrumbs__item">
            Оформление заявки
          </li>
        </ol>
      </nav>
      <section className="page-intro container">
        <p className="eyebrow">Мы на связи</p>
        <h1 className="page-intro__title">Оставить заявку</h1>
        <p className="page-intro__text">
          Заполните форму — мы свяжемся с вами, чтобы уточнить детали заказа.
        </p>
      </section>
      <section className="order-page container">
        <div className="order-page__aside">
          <span aria-hidden="true" className="order-page__icon">
            ✦
          </span>
          <h2 className="order-page__aside-title">Поможем с выбором</h2>
          <p>
            Укажите удобный способ связи и товар, который вас заинтересовал. Для
            уточнения деталей заказа свяжитесь с нами по телефону или
            электронной почте.
          </p>
          <Link className="text-link" to="/contacts">
            Контакты магазина →
          </Link>
        </div>
        <RequestForm className="order-page-form" id="order-page-form">
          <div className="order-page-form__heading">
            <h2>Данные для связи</h2>
            <p>Поля со звёздочкой обязательны.</p>
          </div>
          <div className="order-page-form__grid">
            <div className="form-field">
              <label className="form-field__label" htmlFor="order-name">
                Имя <span aria-hidden="true">*</span>
              </label>
              <input
                autoComplete="name"
                className="form-field__control"
                id="order-name"
                minLength="2"
                name="name"
                placeholder="Ваше имя"
                required
                type="text"
              />
            </div>
            <div className="form-field">
              <label className="form-field__label" htmlFor="order-phone">
                Телефон <span aria-hidden="true">*</span>
              </label>
              <input
                autoComplete="tel"
                className="form-field__control"
                id="order-phone"
                name="phone"
                pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}"
                placeholder="+7 (900) 000-00-00"
                required
                type="tel"
              />
            </div>
            <div className="form-field">
              <label className="form-field__label" htmlFor="order-email">
                Электронная почта *
              </label>
              <input
                autoComplete="email"
                className="form-field__control"
                id="order-email"
                required
                name="email"
                placeholder="name@example.ru"
                type="email"
              />
            </div>
            <div className="form-field">
              <label className="form-field__label" htmlFor="order-product">
                Товар <span aria-hidden="true">*</span>
              </label>
              <ProductSelect />
            </div>
            <div className="form-field order-page-form__wide">
              <label className="form-field__label" htmlFor="order-comment">
                Комментарий *
              </label>
              <textarea
                required
                defaultValue={summary}
                className="form-field__control form-field__control--textarea"
                id="order-comment"
                name="comment"
                placeholder="Задайте вопрос или укажите удобное время для звонка"
                rows="4"
              ></textarea>
            </div>
          </div>
          <label className="form-check">
            <input
              className="form-check__input"
              name="agreement"
              required
              type="checkbox"
            />
            <span className="form-check__label">
              Согласен на обработку персональных данных{" "}
              <span aria-hidden="true">*</span>
            </span>
          </label>
          <button className="button button--primary" type="submit">
            Отправить заявку
          </button>
        </RequestForm>
      </section>
    </>
  );
}
