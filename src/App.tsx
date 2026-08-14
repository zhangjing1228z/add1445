import { useMemo, useState } from "react";
import {
  CATEGORIES,
  PRODUCT_MAP,
  PRODUCTS,
  ROAST_DOT,
  type Product,
  type RoastLabel,
} from "./data/products";
import { useCart } from "./hooks/useCart";
import type { CartLine } from "./components/CartDrawer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import {
  BeanIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  SearchIcon,
} from "./components/icons";

interface Toast {
  id: number;
  msg: string;
  tone: "success" | "info";
}

type Category = "全部" | RoastLabel;
type SortKey = "featured" | "priceAsc" | "priceDesc" | "score";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

/** 环境背景：暖色光晕 + 一枚漂浮咖啡豆 */
function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-roast-950" />
      <div
        className="absolute -top-40 left-[-10%] h-[560px] w-[720px] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(209,143,56,0.14), transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-15%] right-[-10%] h-[480px] w-[620px] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(187,90,46,0.09), transparent 70%)" }}
      />
      <BeanIcon className="animate-drift absolute right-[7%] top-[16%] h-28 w-28 text-caramel-500/[0.06]" />
    </div>
  );
}

export default function App() {
  const cart = useCart();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("全部");
  const [sort, setSort] = useState<SortKey>("featured");

  const [detail, setDetail] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutLines, setCheckoutLines] = useState<CartLine[]>([]);

  const [toasts, setToasts] = useState<Toast[]>([]);
  const [pulseKey, setPulseKey] = useState(0);

  const pushToast = (msg: string, tone: Toast["tone"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-3), { id, msg, tone }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  };

  const lines: CartLine[] = useMemo(
    () =>
      cart.items
        .map((i) => ({ product: PRODUCT_MAP[i.id], qty: i.qty }))
        .filter((l): l is CartLine => Boolean(l.product)),
    [cart.items]
  );
  const subtotal = useMemo(
    () => lines.reduce((s, l) => s + l.product.price * l.qty, 0),
    [lines]
  );

  /* ---------- 筛选与排序 ---------- */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const hitCat = category === "全部" || p.roast === category;
      if (!hitCat) return false;
      if (!q) return true;
      const hay = [p.name, p.en, p.country, p.region, p.process, p.roast, ...p.notes]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
    switch (sort) {
      case "priceAsc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "priceDesc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "score":
        list = [...list].sort((a, b) => b.score - a.score);
        break;
    }
    return list;
  }, [query, category, sort]);

  const catCount = (c: Category) =>
    c === "全部" ? PRODUCTS.length : PRODUCTS.filter((p) => p.roast === c).length;

  /* ---------- 购物袋操作 ---------- */
  const addToCart = (p: Product, qty = 1) => {
    cart.add(p.id, qty);
    setPulseKey((k) => k + 1);
    pushToast(`${p.name} ×${qty} 已加入购物袋`);
  };

  const openCheckout = (ls: CartLine[]) => {
    if (ls.length === 0) {
      pushToast("购物袋还是空的，先挑几支豆子吧", "info");
      return;
    }
    setCheckoutLines(ls);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const buyNow = (p: Product, qty: number) => {
    const existing = cart.items.find((i) => i.id === p.id)?.qty ?? 0;
    const merged: CartLine[] = [
      ...cart.items
        .filter((i) => i.id !== p.id)
        .map((i) => ({ product: PRODUCT_MAP[i.id], qty: i.qty }))
        .filter((l) => l.product),
      { product: p, qty: existing + qty },
    ];
    cart.add(p.id, qty);
    setPulseKey((k) => k + 1);
    setDetail(null);
    openCheckout(merged);
  };

  const featured = PRODUCT_MAP["yirgacheffe"];

  return (
    <div className="relative min-h-screen overflow-x-clip font-body text-cream-100">
      <Ambient />
      <div className="noise-overlay" />

      <div className="relative z-10">
        <Header cartCount={cart.count} pulseKey={pulseKey} onOpenCart={() => setCartOpen(true)} />

        <main>
          <Hero
            featured={featured}
            onOpenDetail={setDetail}
            onQuickAdd={(p) => addToCart(p, 1)}
            onBrowse={() => scrollTo("shop")}
          />

          {/* ============ 豆单 ============ */}
          <section id="shop" className="scroll-mt-20 border-t border-cream-100/8">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
              <Reveal>
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.3em] text-caramel-400">
                      THE SHELF · 每周三更新
                    </p>
                    <h2 className="mt-3 font-display text-4xl font-black text-cream-100 sm:text-5xl">
                      本周<em className="italic text-caramel-400">豆单</em>
                    </h2>
                    <p className="mt-3 text-[13.5px] text-cream-500">
                      共 {PRODUCTS.length} 支在售 · 已筛选出{" "}
                      <b className="font-mono text-caramel-300">{filtered.length}</b> 支
                    </p>
                  </div>

                  {/* 搜索 */}
                  <div className="relative w-full lg:w-80">
                    <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cream-500" />
                    <input
                      className="field pl-10 pr-9"
                      placeholder="搜索豆子 / 产地 / 风味…"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      aria-label="搜索商品"
                    />
                    {query && (
                      <button
                        onClick={() => setQuery("")}
                        aria-label="清空搜索"
                        className="btn-press absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-cream-500 hover:bg-roast-700 hover:text-cream-200"
                      >
                        <CloseIcon className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </Reveal>

              {/* 筛选与排序 */}
              <Reveal delay={80}>
                <div className="mt-8 flex flex-col gap-4 border-y border-cream-100/10 py-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((c) => (
                      <button
                        key={c}
                        onClick={() => setCategory(c)}
                        className={`btn-press flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] transition-all ${
                          category === c
                            ? "bg-caramel-500 font-bold text-roast-950 shadow-[0_8px_24px_-10px_rgba(209,143,56,0.6)]"
                            : "border border-cream-100/15 text-cream-300 hover:border-caramel-500/50 hover:text-caramel-300"
                        }`}
                      >
                        {c !== "全部" && (
                          <span className={`h-1.5 w-1.5 rounded-full ${ROAST_DOT[c]}`} />
                        )}
                        {c}
                        <span
                          className={`font-mono text-[10px] ${
                            category === c ? "text-roast-950/70" : "text-cream-700"
                          }`}
                        >
                          {catCount(c)}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="relative md:w-44">
                    <select
                      className="field pr-9 text-[13px]"
                      value={sort}
                      onChange={(e) => setSort(e.target.value as SortKey)}
                      aria-label="排序方式"
                    >
                      <option value="featured">推荐排序</option>
                      <option value="score">SCA 评分优先</option>
                      <option value="priceAsc">价格从低到高</option>
                      <option value="priceDesc">价格从高到低</option>
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cream-500" />
                  </div>
                </div>
              </Reveal>

              {/* 商品网格 */}
              {filtered.length > 0 ? (
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((p, i) => (
                    <Reveal key={p.id} delay={(i % 3) * 90}>
                      <ProductCard product={p} onOpen={setDetail} onAdd={(x) => addToCart(x, 1)} />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-cream-100/15 py-20 text-center">
                  <BeanIcon className="h-12 w-12 text-cream-700" />
                  <p className="mt-4 font-display text-lg text-cream-200">没有找到匹配的豆子</p>
                  <p className="mt-1.5 text-[13px] text-cream-500">
                    换个关键词试试，比如「花香」「日晒」或「肯尼亚」
                  </p>
                  <button
                    onClick={() => {
                      setQuery("");
                      setCategory("全部");
                    }}
                    className="btn-press mt-5 rounded-lg border border-caramel-500/40 px-5 py-2.5 text-sm text-caramel-300 hover:bg-caramel-500/10"
                  >
                    重置筛选条件
                  </button>
                </div>
              )}
            </div>
          </section>
        </main>

        <Footer
          onCategory={(c) => {
            setCategory(c as Category);
            scrollTo("shop");
          }}
        />
      </div>

      {/* ============ 弹层 ============ */}
      <ProductModal
        product={detail}
        onClose={() => setDetail(null)}
        onAdd={(p, q) => addToCart(p, q)}
        onBuyNow={buyNow}
      />

      <CartDrawer
        open={cartOpen}
        lines={lines}
        subtotal={subtotal}
        onClose={() => setCartOpen(false)}
        onSetQty={cart.setQty}
        onRemove={(id) => {
          cart.remove(id);
          pushToast("已从购物袋移除", "info");
        }}
        onCheckout={() => openCheckout(lines)}
      />

      <CheckoutModal
        open={checkoutOpen}
        lines={checkoutLines}
        onClose={() => setCheckoutOpen(false)}
        onPaid={() => cart.clear()}
        onToast={(m) => pushToast(m)}
      />

      {/* ============ Toast ============ */}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[70] flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4 sm:left-auto sm:right-6 sm:translate-x-0 sm:items-end">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-rise pointer-events-auto flex items-center gap-2.5 rounded-lg border border-caramel-500/30 bg-roast-800/95 px-4 py-3 shadow-[0_18px_50px_-16px_rgba(0,0,0,0.9)] backdrop-blur-sm"
          >
            <span
              className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                t.tone === "success" ? "bg-sage-500/20 text-sage-300" : "bg-caramel-500/20 text-caramel-300"
              }`}
            >
              {t.tone === "success" ? (
                <CheckIcon className="h-3.5 w-3.5" />
              ) : (
                <BeanIcon className="h-3.5 w-3.5" />
              )}
            </span>
            <p className="text-[13px] text-cream-100">{t.msg}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
