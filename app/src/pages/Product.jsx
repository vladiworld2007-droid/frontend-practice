import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useShop } from "../hooks/shop";
import { Day, Detail, Missing } from "../components/Products";
export default function Product() {
  const { find, remember } = useShop();

  const { id } = useParams();
  const p = find(id);
  useEffect(() => {
    if (p) remember(id);
  }, [id]);
  if (!p) return <Missing />;
  return (
    <>
      <Day />
      <nav aria-label="Хлебные крошки" className="breadcrumbs container">
        <ol className="breadcrumbs__list">
          <li className="breadcrumbs__item">
            <Link to="/">Главная</Link>
          </li>
          <li aria-current="page" className="breadcrumbs__item">
            {p.title}
          </li>
        </ol>
      </nav>
      <Detail p={p} />
      {id === "item-1" && (
        <section className="section container product-info">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Подробности</p>
              <h2 className="section-heading__title">Характеристики</h2>
            </div>
          </div>
          <div className="product-info__layout">
            <div>
              <p className="product-info__text">
                Sonic Pro подойдут для долгих поездок и ежедневной работы.
                Мягкие амбушюры, складная конструкция и сенсорное управление
                делают использование удобным дома и в дороге.
              </p>
              <h3 className="product-info__subtitle">В комплекте</h3>
              <ul className="check-list">
                <li>{p.title}</li>
                <li>Кабель для зарядки USB-C</li>
                <li>Мягкий чехол и инструкция</li>
              </ul>
            </div>
            <div className="spec-table-wrap">
              <table className="spec-table">
                <caption>Технические характеристики Sonic Pro</caption>
                <thead>
                  <tr>
                    <th scope="col">Параметр</th>
                    <th scope="col">Значение</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Тип подключения</th>
                    <td>Bluetooth 5.3</td>
                  </tr>
                  <tr>
                    <th scope="row">Время работы</th>
                    <td>До 32 часов</td>
                  </tr>
                  <tr>
                    <th scope="row">Зарядка</th>
                    <td>USB-C</td>
                  </tr>
                  <tr>
                    <th scope="row">Вес</th>
                    <td>245 г</td>
                  </tr>
                  <tr>
                    <th scope="row">Микрофон</th>
                    <td>Встроенный</td>
                  </tr>
                  <tr>
                    <th scope="row">Управление</th>
                    <td>Сенсорное</td>
                  </tr>
                  <tr>
                    <th scope="row">Конструкция</th>
                    <td>Складная</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
