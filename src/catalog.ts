export const phones = [
  {
    id: "arc",
    name: "Arc Pro",
    brand: "Orbit",
    price: 46999,
    ram: 12,
    storage: 256,
    color: "#c0b2f5",
    finish: "Iris",
    battery: 5100,
  },
  {
    id: "mist",
    name: "Mist 5G",
    brand: "Luma",
    price: 24999,
    ram: 8,
    storage: 128,
    color: "#95d4c2",
    finish: "Sea glass",
    battery: 5200,
  },
  {
    id: "nova",
    name: "Nova Max",
    brand: "Aster",
    price: 52999,
    ram: 12,
    storage: 512,
    color: "#ffc0a4",
    finish: "Apricot",
    battery: 5700,
  },
  {
    id: "air",
    name: "Air Mini",
    brand: "Orbit",
    price: 19999,
    ram: 6,
    storage: 128,
    color: "#9bc6fc",
    finish: "Sky",
    battery: 4500,
  },
  {
    id: "sol",
    name: "Sol Plus",
    brand: "Aster",
    price: 32999,
    ram: 8,
    storage: 256,
    color: "#fed98f",
    finish: "Honey",
    battery: 5000,
  },
  {
    id: "wave",
    name: "Wave",
    brand: "Luma",
    price: 16999,
    ram: 6,
    storage: 128,
    color: "#f6abc9",
    finish: "Rose",
    battery: 4900,
  },
  {
    id: "arc2",
    name: "Arc Ultra",
    brand: "Orbit",
    price: 62999,
    ram: 16,
    storage: 512,
    color: "#a3aebb",
    finish: "Graphite",
    battery: 6000,
  },
  {
    id: "rise",
    name: "Rise 5G",
    brand: "Aster",
    price: 27999,
    ram: 8,
    storage: 256,
    color: "#b5db93",
    finish: "Pistachio",
    battery: 5400,
  },
];
export type Phone = (typeof phones)[number];
export type Cart = Record<string, number>;
export function filterPhones(
  query: string,
  brand: string,
  max: number,
  sort: string,
) {
  const list = phones.filter(
    (p) =>
      (!brand || p.brand === brand) &&
      p.price <= max &&
      [p.brand, p.name, p.finish]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (sort === "asc") list.sort((a, b) => a.price - b.price);
  if (sort === "desc") list.sort((a, b) => b.price - a.price);
  return list;
}
export function adjust(cart: Cart, id: string, delta: number) {
  const next = { ...cart };
  const qty = (cart[id] || 0) + delta;
  if (qty > 0) next[id] = qty;
  else delete next[id];
  return next;
}
export function total(cart: Cart) {
  return phones.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);
}
