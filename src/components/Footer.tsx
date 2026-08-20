import { BeanIcon, ClockIcon, PinIcon } from "./icons";

export default function Footer({ onCategory }: { onCategory: (cat: string) => void }) {
  return (
    <footer id="footer" className="relative border-t border-cream-100/10 bg-roast-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-caramel-500 text-roast-950">
              <BeanIcon className="h-5 w-5" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg font-bold text-cream-100">拾焙烘焙所</span>
              <span className="mt-1 block font-mono text-[9px] tracking-[0.3em] text-caramel-400/90">
                SHÍBÈI ROASTERY
              </span>
            </span>
          </a>
          <div className="mt-4 space-y-2 text-[13px] text-cream-300">
            <p className="flex items-center gap-2.5">
              <PinIcon className="h-4 w-4 shrink-0 text-caramel-500" />
              杭州市西湖区转塘街道 · 象山艺术公社 27 幢
            </p>
            <p className="flex items-center gap-2.5">
              <ClockIcon className="h-4 w-4 shrink-0 text-caramel-500" />
              周二至周日 10:00 – 19:00 · 周三 08:00 开炉
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2.5 lg:pt-2" aria-label="豆单导航">
          {["全部", "浅焙", "中焙", "中深焙", "深焙"].map((c) => (
            <button
              key={c}
              onClick={() => onCategory(c)}
              className="group flex items-center gap-2 text-[13.5px] text-cream-300 transition-colors hover:text-caramel-300"
            >
              <span className="h-px w-3 bg-caramel-600/60 transition-all duration-300 group-hover:w-5 group-hover:bg-caramel-400" />
              {c === "全部" ? "全部豆单" : `${c}咖啡豆`}
            </button>
          ))}
        </nav>
      </div>

      <div className="border-t border-cream-100/8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 font-mono text-[10px] tracking-[0.15em] text-cream-700 sm:flex-row sm:px-6">
          <p>© 2026 拾焙烘焙所 · 前端演示项目，商品与交易均为模拟数据</p>
          <p>ROASTED SLOW, SERVED FRESH</p>
        </div>
      </div>
    </footer>
  );
}
