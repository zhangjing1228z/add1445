import { useEffect, useState } from "react";
import { ROAST_DOT, type Product } from "../data/products";
import {
  BagIcon,
  BeanIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  DropIcon,
  MinusIcon,
  PinIcon,
  PlusIcon,
  RoastMeter,
  StarIcon,
  ThermoIcon,
} from "./icons";

export default function ProductModal({
  product,
  onClose,
  onAdd,
  onBuyNow,
}: {
  product: Product | null;
  onClose: () => void;
  onAdd: (p: Product, qty: number) => void;
  onBuyNow: (p: Product, qty: number) => void;
}) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQty(1);
    setAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  const maxQty = Math.min(product.stock, 20);

  const handleAdd = () => {
    onAdd(product, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const brewCells = [
    { icon: <DropIcon className="h-4 w-4" />, label: "粉水比", value: product.brew.ratio },
    { icon: <ThermoIcon className="h-4 w-4" />, label: "水温", value: product.brew.temp },
    { icon: <ClockIcon className="h-4 w-4" />, label: "时间", value: product.brew.time },
    { icon: <BeanIcon className="h-4 w-4" />, label: "研磨", value: product.brew.grind },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="animate-rise absolute inset-0 bg-roast-950/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="animate-rise relative flex max-h-[94vh] w-full flex-col overflow-hidden rounded-t-2xl border border-cream-100/12 bg-roast-900 shadow-2xl sm:max-w-3xl sm:rounded-xl">
        <button
          onClick={onClose}
          aria-label="关闭详情"
          className="btn-press absolute right-3.5 top-3.5 z-10 grid h-9 w-9 place-items-center rounded-full border border-cream-100/15 bg-roast-950/70 text-cream-200 backdrop-blur-sm hover:border-caramel-500/50 hover:text-caramel-300"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="grid overflow-y-auto sm:grid-cols-2">
          {/* 图片 */}
          <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-full">
            <img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-roast-950/60 via-transparent to-transparent sm:bg-gradient-to-r" />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-md bg-rust-500 px-2.5 py-1 font-mono text-[10px] tracking-wider text-cream-100">
                {product.badge}
              </span>
            )}
            <div className="absolute bottom-4 left-4 sm:hidden">
              <p className="font-mono text-[10px] tracking-[0.22em] text-caramel-300">{product.en.toUpperCase()}</p>
            </div>
          </div>

          {/* 信息 */}
          <div className="flex flex-col p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center gap-1.5 rounded-md border border-cream-100/15 px-2 py-1">
                <span className={`h-1.5 w-1.5 rounded-full ${ROAST_DOT[product.roast]}`} />
                <span className="text-[11px] text-cream-200">{product.roast}</span>
              </span>
              <RoastMeter level={product.roastLevel} className="text-caramel-400" />
              <span className="ml-auto flex items-center gap-1 font-mono text-[11px] text-cream-300">
                <StarIcon className="h-3.5 w-3.5 text-caramel-400" />
                SCA {product.score}
              </span>
            </div>

            <h2 className="mt-3.5 font-display text-2xl font-bold leading-snug text-cream-100">
              {product.name}
            </h2>
            <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-cream-500">
              <PinIcon className="h-3.5 w-3.5 text-caramel-500" />
              {product.country} · {product.region}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg border border-cream-100/10 bg-roast-800/60 p-4">
              {[
                { label: "处理法", value: product.process },
                { label: "海拔", value: product.altitude },
                { label: "品种", value: product.variety },
                { label: "规格", value: `${product.weight}g / 袋` },
              ].map((m) => (
                <div key={m.label}>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-cream-500">{m.label}</p>
                  <p className="mt-1 text-[13px] font-medium text-cream-200">{m.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {product.notes.map((n) => (
                <span key={n} className="rounded-full border border-caramel-500/30 bg-caramel-500/10 px-3 py-1 text-[12px] text-caramel-300">
                  {n}
                </span>
              ))}
            </div>

            <p className="mt-5 text-[13.5px] leading-6 text-cream-300/90">{product.desc}</p>

            {/* 冲煮建议 */}
            <div className="mt-5">
              <p className="font-mono text-[10px] tracking-[0.25em] text-caramel-400">
                冲煮建议 · BREW GUIDE
              </p>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {brewCells.map((c) => (
                  <div key={c.label} className="rounded-lg border border-cream-100/10 bg-roast-800/60 px-2 py-2.5 text-center">
                    <span className="mx-auto grid text-caramel-400">{c.icon}</span>
                    <p className="mt-1.5 text-[10px] text-cream-500">{c.label}</p>
                    <p className="mt-0.5 font-mono text-[11px] font-medium text-cream-200">{c.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 购买区 */}
            <div className="mt-6 flex items-center justify-between border-t border-cream-100/10 pt-5">
              <p className="font-display text-3xl font-bold text-cream-100">
                ¥{product.price}
                <span className="ml-1 align-middle font-mono text-[10px] font-normal text-cream-500">
                  / {product.weight}g
                </span>
              </p>
              <p className="font-mono text-[11px] text-sage-300">
                库存 {product.stock} 件 · 下单后 48h 内发货
              </p>
            </div>

            <div className="mt-4 flex items-stretch gap-3">
              <div className="flex items-center rounded-lg border border-cream-100/15 bg-roast-800">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="减少数量"
                  className="btn-press grid h-11 w-10 place-items-center text-cream-300 hover:text-caramel-300 disabled:opacity-30"
                >
                  <MinusIcon className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-mono text-sm text-cream-100">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                  disabled={qty >= maxQty}
                  aria-label="增加数量"
                  className="btn-press grid h-11 w-10 place-items-center text-cream-300 hover:text-caramel-300 disabled:opacity-30"
                >
                  <PlusIcon className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={handleAdd}
                className={`btn-press flex flex-1 items-center justify-center gap-2 rounded-lg text-sm font-bold ${
                  added
                    ? "bg-sage-500 text-roast-950"
                    : "bg-caramel-500 text-roast-950 hover:bg-caramel-400"
                }`}
              >
                {added ? (
                  <>
                    <CheckIcon className="h-4 w-4" /> 已加入购物袋
                  </>
                ) : (
                  <>
                    <BagIcon className="h-4 w-4" /> 加入购物车
                  </>
                )}
              </button>
            </div>

            <button
              onClick={() => onBuyNow(product, qty)}
              className="btn-press mt-2.5 w-full rounded-lg border border-caramel-500/40 py-3 text-sm font-medium text-caramel-300 hover:bg-caramel-500/10"
            >
              立即购买 · ¥{product.price * qty}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
