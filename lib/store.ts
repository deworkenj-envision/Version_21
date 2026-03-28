export interface StoredQuote {
  id: string;
  product: string;
  quantity: number;
  total: number;
  turnaround: string;
  createdAt: string;
}

export interface StoredOrder {
  id: string;
  product: string;
  total: number;
  status: "Awaiting Artwork" | "Pending Payment" | "In Production" | "Quality Check" | "Shipped";
  eta: string;
}

const QUOTES_KEY = "plx_quotes_v21";
const CART_KEY = "plx_cart_v21";
const ORDERS_KEY = "plx_orders_v21";
const ARTWORK_KEY = "plx_artwork_v21";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getQuotes() { return read<StoredQuote[]>(QUOTES_KEY, []); }
export function saveQuote(quote: StoredQuote) { write(QUOTES_KEY, [quote, ...getQuotes()].slice(0, 12)); }
export function getCart() { return read<StoredQuote | null>(CART_KEY, null); }
export function setCart(quote: StoredQuote) { write(CART_KEY, quote); }
export function clearCart() { if (typeof window !== "undefined") window.localStorage.removeItem(CART_KEY); }

export function getOrders() {
  return read<StoredOrder[]>(ORDERS_KEY, [
    { id: "PLX-2048", product: "Luxury Business Cards", status: "In Production", total: 128, eta: "Apr 1" },
    { id: "PLX-2051", product: "Real Estate Flyers", status: "Shipped", total: 212.5, eta: "Mar 30" },
    { id: "PLX-2055", product: "Vinyl Banner", status: "Awaiting Artwork", total: 89, eta: "Apr 3" }
  ]);
}
export function addOrder(order: StoredOrder) { write(ORDERS_KEY, [order, ...getOrders()].slice(0, 20)); }

export function getArtwork() { return read<string[]>(ARTWORK_KEY, ["luxury-card-front.pdf", "open-house-flyer.ai", "banner-proof-v3.png"]); }
export function saveArtwork(name: string) { write(ARTWORK_KEY, [name, ...getArtwork()].slice(0, 20)); }
