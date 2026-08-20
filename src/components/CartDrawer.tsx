import { useEffect } from "react";
import { FREE_SHIPPING, SHIPPING_FEE, type Product } from "../data/products";
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon, TruckIcon } from "./icons";

export interface CartLine {
  product: Product;
  qty: number;
}

export default function CartDrawer({
  open,
  lines,
  subtotal,
  onClose,
  onSetQty,
  onRemove,
  onCheckout,
}: {
  open: boolean;
  lines: CartLine[];
  subtotal: number;
  onClose: () => void;
  onSetQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING) * 100));
  const count = lines.reduce((s, l) => s + l.qty, 0);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-roast-950/75 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-cream-100/12 bg-roast-900 shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="购物袋"
      >
        <header className="flex items-center justify-between border-b border-cream-100/10 px-5 py-4">
          <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-cream-100">
            购物袋
            {count > 0 && (
              <span className="rounded-full bg-caramel-500/15 px-2 py-0.5 font-mono text-[11px] text-caramel-300">
                {count} 件
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            aria-label="关闭购物袋"
            className="btn-press grid h-9 w-9 place-items-center rounded-full border border-cream-100/15 text-cream-300 hover:border-caramel-500/50 hover:text-caramel-300"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full border border-cream-100/12 bg-roast-800 text-cream-500">
              <BagIcon className="h-7 w-7" />
            </span>
            <p className="font-display text-lg text-cream-200">购物袋还空着</p>
            <p className="text-[13px] leading-6 text-cream-500">
              本周豆单已经出炉，去挑一袋带花果香的回家吧。
            </p>
            <button
              onClick={onClose}
              className="btn-press mt-2 rounded-lg bg-caramel-500 px-6 py-2.5 text-sm font-bold text-roast-950 hover:bg-caramel-400"
            >
              去逛逛豆单
            </button>
          </div>
        ) : (
          <>
            {/* 包邮进度 */}
            <div className="border-b border-cream-100/10 px-5 py-3.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="flex items-center gap-1.5 text-cream-300">
                  <TruckIcon className="h-4 w-4 text-caramel-400" />
                  {subtotal >= FREE_SHIPPING ? (
                    <span className="text-sage-300">已达免邮门槛，顺丰包邮</span>
                  ) : (
                    <>
                      还差 <b className="font-mono text-caramel-300">¥{FREE_SHIPPING - subtotal}</b> 免顺丰运费
                    </>
                  )}
                </span>
                <span className="font-mono text-[11px] text-cream-500">¥{FREE_SHIPPING} 免邮</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-roast-700">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    subtotal >= FREE_SHIPPING ? "bg-sage-400" : "bg-caramel-500"
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-cream-100/8 overflow-y-auto px-5">
              {lines.map(({ product, qty }) => (
                <li key={product.id} className="animate-rise flex gap-3.5 py-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-16 shrink-0 rounded-lg border border-cream-100/10 object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-medium text-cream-100">{product.name}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-cream-500">
                          {product.roast} · ¥{product.price}/{product.weight}g
                        </p>
                      </div>
                      <button
                        onClick={() => onRemove(product.id)}
                        aria-label={`移除${product.name}`}
                        className="btn-press grid h-7 w-7 shrink-0 place-items-center rounded-md text-cream-500 hover:bg-rust-500/15 hover:text-rust-400"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-lg border border-cream-100/15 bg-roast-800">
                        <button
                          onClick={() => onSetQty(product.id, qty - 1)}
                          aria-label="减少数量"
                          className="btn-press grid h-8 w-8 place-items-center text-cream-300 hover:text-caramel-300"
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-[13px] text-cream-100">{qty}</span>
                        <button
                          onClick={() => onSetQty(product.id, qty + 1)}
                          aria-label="增加数量"
                          className="btn-press grid h-8 w-8 place-items-center text-cream-300 hover:text-caramel-300"
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="font-mono text-[15px] font-semibold text-caramel-300">
                        ¥{product.price * qty}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-cream-100/10 bg-roast-850/60 px-5 py-4">
              <div className="space-y-1.5 text-[13px]">
                <div className="flex justify-between text-cream-300">
                  <span>商品小计</span>
                  <span className="font-mono">¥{subtotal}</span>
                </div>
                <div className="flex justify-between text-cream-300">
                  <span>运费</span>
                  <span className={`font-mono ${shipping === 0 ? "text-sage-300" : ""}`}>
                    {shipping === 0 ? "免运费" : `¥${shipping}`}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-cream-100/10 pt-2.5">
                  <span className="font-medium text-cream-100">合计</span>
                  <span className="font-display text-2xl font-bold text-caramel-300">
                    ¥{subtotal + shipping}
                  </span>
                </div>
              </div>
              <button
                onClick={onCheckout}
                className="btn-press mt-4 w-full rounded-lg bg-caramel-500 py-3.5 text-[15px] font-bold text-roast-950 shadow-[0_12px_32px_-12px_rgba(209,143,56,0.6)] hover:bg-caramel-400"
              >
                去结算
              </button>
              <p className="mt-2.5 text-center font-mono text-[10px] tracking-wider text-cream-700">
                演示环境 · 结算不会产生真实扣款
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
