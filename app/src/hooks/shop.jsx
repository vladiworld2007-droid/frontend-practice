import { createContext, useState, useEffect, useContext, useRef } from "react";
import { useLocation } from "react-router-dom";
const Shop = createContext(null);
export const useShop = () => useContext(Shop);
export const rub = (n) => n.toLocaleString("ru-RU") + " ₽";
export const codes = { TECHNO10: 10, SALE15: 15 };
function useLocal(key, initial) {
  const [value, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tl-" + key)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("tl-" + key, JSON.stringify(value));
    } catch {}
  }, [value, key]);
  return [value, set];
}
export function Provider({ items, children }) {
  const [cart, setCart] = useLocal("cart", {}),
    [promo, setPromo] = useLocal("promo", ""),
    [favorites, setFavorites] = useLocal("favorites", []),
    [compare, setCompare] = useLocal("compare", []),
    [profile, setProfile] = useLocal("profile", {}),
    [reviews, setReviews] = useLocal("reviews", {}),
    [viewed, setViewed] = useLocal("viewed", []);
  const [dialog, open] = useState(null),
    [notice, notify] = useState(false),
    timer = useRef();
  const location = useLocation();
  useEffect(() => {
    open(null);
    window.scrollTo(0, 0);
    document.title =
      (document.querySelector("h1")?.innerText || "Магазин") + " — ТехноЛавка";
  }, [location.key]);
  const find = (id) => items.find((p) => p.id === id);
  const entries = Object.entries(cart).filter(([id, q]) => find(id) && q > 0);
  const total = entries.reduce((s, [id, q]) => s + find(id).price * q, 0);
  const discount = Math.round((total * (codes[promo] || 0)) / 100),
    final = total - discount;
  const query = new URLSearchParams(location.search);
  const summary =
    query.get("cart") === "1" && entries.length
      ? entries.map(([id, q]) => find(id).title + " × " + q).join("\n") +
        "\nИтого: " +
        rub(final) +
        (promo ? " (" + promo + ")" : "")
      : "";
  function change(id, q) {
    const next = { ...cart };
    if (q) next[id] = Math.min(q, 99);
    else delete next[id];
    setCart(next);
  }
  function add(id) {
    change(id, (cart[id] || 0) + 1);
    notify(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => notify(false), 2300);
  }
  function remember(id) {
    setViewed((old) => [id, ...old.filter((x) => x !== id)].slice(0, 6));
  }
  function toggle(type, id) {
    (type === "favorites" ? setFavorites : setCompare)((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
  }
  return (
    <Shop.Provider
      value={{
        items,
        find,
        cart,
        entries,
        change,
        add,
        promo,
        setPromo,
        total,
        discount,
        final,
        summary,
        query,
        dialog,
        open,
        profile,
        setProfile,
        reviews,
        setReviews,
        viewed,
        setViewed,
        remember,
        favorites,
        compare,
        toggle,
      }}
    >
      {children}
      <div role="status" className={"shop-notice " + (notice ? "visible" : "")}>
        {notice && "Товар добавлен в корзину"}
      </div>
    </Shop.Provider>
  );
}
