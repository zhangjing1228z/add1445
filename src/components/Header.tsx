import { useEffect, useState } from "react";
import { BasketIcon, BeanIcon } from "./icons";

const NAV = [
  { label: "豆单", href: "#shop" },
  { label: "烘焙所", href: "#roastery" },
  { label: "联系", href: "#footer" },
];

export default function Header({
  cartCount,
  pulseKey,
  onOpenCart,
}: {
  cartCount: number;
  pulseKey: number;
  onOpenCart: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-cream-100/10 bg-roast-950/85 backdrop-blur-md shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-caramel-500 text-roast-950 transition-transform duration-300 group-hover:rotate-12">
            <BeanIcon className="h-5 w-5" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-bold tracking-wide text-cream-100">
              拾焙烘焙所
            </span>
            <span className="mt-1 block font-mono text-[9px] tracking-[0.3em] text-caramel-400/90">
              SHÍBÈI ROASTERY
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="relative text-sm text-cream-300 transition-colors hover:text-cream-100 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-caramel-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <button
          onClick={onOpenCart}
          className="btn-press relative flex items-center gap-2 rounded-lg border border-cream-100/15 bg-roast-800/80 px-3.5 py-2 text-sm text-cream-100 hover:border-caramel-500/50 hover:bg-roast-750"
          aria-label="打开购物袋"
        >
          <BasketIcon className="h-[18px] w-[18px] text-caramel-400" />
          <span className="hidden sm:inline">购物袋</span>
          {cartCount > 0 && (
            <span
              key={pulseKey}
              className="animate-pop absolute -right-1.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-caramel-500 px-1 font-mono text-[10px] font-semibold text-roast-950"
            >
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
