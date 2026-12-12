const base = import.meta.env.VITE_API_URL;
async function request(path, options) {
  const response = await fetch(path, options);
  if (!response.ok) throw Error("Ошибка сервера " + response.status);
  return response;
}
export async function getProducts() {
  if (base) return (await request(base + "/products")).json();
  const root = import.meta.env.BASE_URL;
  const products = await (await request(root + "products.json")).json();
  return products.map(p => ({ ...p, image: root + p.image.slice(1) }));
}
export async function order(data) {
  if (!base)
    return "Форма заполнена в учебном режиме. Для оформления свяжитесь с магазином через раздел «Контакты».";
  await request(base + "/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return "Заявка отправлена!";
}
