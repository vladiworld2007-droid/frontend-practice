import { Basket } from "../components/Shopping";
export default function Cart() {
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">Ваши покупки</p>
        <h1 className="page-intro__title">Корзина</h1>
      </section>
      <section
        aria-label="Содержимое корзины"
        className="section container"
        id="shop-cart"
      >
        <Basket />
      </section>
    </>
  );
}
