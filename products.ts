import products from "@/data/products.json";

export type Product = {
  id: number;
  brand: string;
  model: string;
  category: string;
  name: string;
  part: string;
  oemCode: string;
  origin: string;
  stockStatus: string;
  shipping: string;
  oldPrice: number;
  price: number;
  discountBadge: string;
  image: string;
  compatibility: string;
};

export const allProducts = products as Product[];
export const brands = Array.from(new Set(allProducts.map((p) => p.brand)));
export const categories = Array.from(new Set(allProducts.map((p) => p.category)));

export function formatPrice(price: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0
  }).format(price);
}
