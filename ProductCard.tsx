import { Product, formatPrice } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card group overflow-hidden">
      <div className="relative h-40 bg-gradient-to-br from-zinc-900 to-zinc-800">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-turbo-red px-3 py-1 text-xs font-bold">
          {product.discountBadge}
        </span>
      </div>
      <div className="space-y-3 p-5">
        <div>
          <p className="text-xs uppercase tracking-widest text-turbo-red">{product.brand} • {product.category}</p>
          <h3 className="mt-1 min-h-12 font-bold leading-snug">{product.name}</h3>
        </div>
        <p className="text-xs text-white/60">OEM: {product.oemCode}</p>
        <p className="text-xs text-white/60">{product.compatibility}</p>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm text-white/40 line-through">{formatPrice(product.oldPrice)}</p>
            <p className="text-2xl font-black text-turbo-red">{formatPrice(product.price)}</p>
          </div>
          <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs text-green-300">
            {product.stockStatus}
          </span>
        </div>
        <button className="w-full rounded-xl border border-turbo-line py-3 text-sm font-bold transition hover:border-turbo-red hover:bg-turbo-red">
          Detayları Gör
        </button>
      </div>
    </article>
  );
}
