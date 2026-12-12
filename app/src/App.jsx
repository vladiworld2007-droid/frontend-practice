import { useState, useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Provider } from "./hooks/shop";
import { getProducts } from "./services/api";
import { Header, Footer } from "./components/Layout";
import { Recent, Missing } from "./components/Products";
import { Dialogs } from "./components/Dialogs";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
const pages = {
  "/": Home,
  "/catalog": Catalog,
  "/about": About,
  "/contacts": Contacts,
  "/product/:id": Product,
  "/cart": Cart,
  "/order": Order,
  "*": Missing,
};
export default function App() {
  const [items, set] = useState(),
    { pathname, search } = useLocation();
  function load() {
    set(undefined);
    getProducts()
      .then((data) => set(Array.isArray(data) && data.length ? data : null))
      .catch(() => set(null));
  }
  useEffect(load, []);
  if (!items)
    return (
      <main className="section container">
        {items === null ? (
          <>
            <p>Не удалось загрузить каталог.</p>
            <button className="button button--primary" onClick={load}>
              Повторить
            </button>
          </>
        ) : (
          "Загрузка…"
        )}
      </main>
    );
  if (
    [
      "/index.html",
      "/catalog.html",
      "/product.html",
      "/cart.html",
      "/order.html",
      "/pages/about.html",
      "/contacts.html",
    ].includes(pathname)
  )
    return (
      <Navigate
        replace
        to={
          pathname
            .replace(/(pages\/|index|\.html$)/g, "")
            .replace(/^\/product$/, "/product/item-1") + search
        }
      />
    );
  return (
    <Provider items={items}>
      <Header />
      <main id="main-content">
        <Routes key={pathname + search}>
          {Object.entries(pages).map(([path, Component]) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
        </Routes>
        {pathname != "/cart" && <Recent />}
      </main>
      <Footer />
      <Dialogs />
    </Provider>
  );
}
