import { useState } from "react";
import { ROAST_DOT, type Product } from "../data/products";
import { ArrowRightIcon, CheckIcon, PlusIcon, RoastMeter } from "./icons";

export default function ProductCard({
  product,
  onOpen,
  onAdd,
}: {
  product: Product;
  onOpen: (p: Product) => void;
  onAdd: (p: Product) => void;
}) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  };

  return (
    <article
      className="group cursor-pointer overflow-hidden rounded-xl border border-cream-100/10 bg-roast-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-caramel-500/40 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.85)]"
      onClick={() => onOpen(product)}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-roast-950/85 to-transparent" />

        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.badge && (
            <span className="rounded-md bg-rust-500 px-2 py-0.5 font-mono text-[10px] tracking-wider text-cream-100">
              {product.badge}
            </span>
          )}
          {product.stock <= 10 && (
            <span className="rounded-md bg-roast-950/80 px-2 py-0.5 font-mono text-[10px] tracking-wider text-caramel-300 backdrop-blur-sm">
              仅剩 {product.stock} 件
            </span>
          )}
        </div>

        <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-md border border-cream-100/15 bg-roast-950/70 px-2 py-1 backdrop-blur-sm">
          <span className={`h-1.5 w-1.5 rounded-full ${ROAST_DOT[product.roast]}`} />
          <span className="text-[11px] text-cream-200">{product.roast}</span>
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleAdd();
          }}
          aria-label={`将${product.name}加入购物袋`}
          className={`btn-press absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full shadow-lg transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 ${
            added
              ? "bg-sage-500 text-roast-950"
              : "bg-caramel-500 text-roast-950 hover:bg-caramel-400"
          }`}
        >
          {added ? <CheckIcon className="h-5 w-5" /> : <PlusIcon className="h-5 w-5" />}
        </button>
      </div>

      <div className="p-4 sm:p-5">
        <p className="font-mono text-[10px] tracking-[0.22em] text-caramel-400">
          {product.country} · {product.region.split(" · ")[0]}
        </p>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-cream-100 transition-colors group-hover:text-caramel-300">
          {product.name}
        </h3>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.notes.map((n) => (
            <span
              key={n}
              className="rounded-full border border-caramel-500/25 bg-caramel-500/8 px-2.5 py-0.5 text-[11px] text-caramel-300"
            >
              {n}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-cream-100/8 pt-3.5">
          <div>
            <p className="font-mono text-[11px] text-cream-500">
              SCA {product.score} · {product.weight}g
            </p>
            <p className="mt-0.5 font-display text-2xl font-bold text-cream-100">
              ¥{product.price}
              <span className="ml-1 align-middle font-mono text-[10px] font-normal text-cream-500">
                / 袋
              </span>
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <RoastMeter level={product.roastLevel} className="text-caramel-400" />
            <span className="flex items-center gap-1 text-[12px] font-medium text-cream-300 transition-colors group-hover:text-caramel-400">
              详情
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
