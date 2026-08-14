import { ROAST_DOT, type Product } from "../data/products";
import { ArrowDownIcon, BeanIcon, PlusIcon, RoastMeter, Steam, StarIcon } from "./icons";

export default function Hero({
  featured,
  onOpenDetail,
  onQuickAdd,
  onBrowse,
  onRoastery,
}: {
  featured: Product;
  onOpenDetail: (p: Product) => void;
  onQuickAdd: (p: Product) => void;
  onBrowse: () => void;
  onRoastery: () => void;
}) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-16">
        {/* 左侧文案 */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-2 rounded-full border border-sage-400/30 bg-sage-500/10 px-3 py-1.5">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-sage-400" />
              <span className="font-mono text-[11px] tracking-[0.12em] text-sage-300">
                正在烘焙 · 第 47 炉 · 炉温 208°C
              </span>
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] text-cream-500">
              EST. 2019 · 杭州转塘
            </span>
          </div>

          <h1 className="mt-7 font-display text-[2.6rem] font-black leading-[1.12] text-cream-100 sm:text-6xl lg:text-[4.1rem]">
            从产地到杯中，
            <br />
            只隔一炉
            <em className="relative ml-2 inline-block font-display italic text-caramel-400">
              新鲜烘焙
              <svg
                viewBox="0 0 200 12"
                className="absolute -bottom-1.5 left-0 w-full text-caramel-600/60"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M3 9c40-6 120-7 194-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </em>
            。
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-cream-300/90">
            每周三清晨开炉，六支当季产地风味在售。我们只做 SCA 86
            分以上的精品批次，小批量直火烘焙，养豆 48 小时后带着烘焙曲线卡一起发出——你喝到的每一口，都离炉火不超过七天。
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={onBrowse}
              className="btn-press group flex items-center gap-2.5 rounded-lg bg-caramel-500 px-6 py-3.5 text-[15px] font-bold text-roast-950 shadow-[0_14px_40px_-12px_rgba(209,143,56,0.55)] hover:bg-caramel-400"
            >
              浏览本周豆单
              <ArrowDownIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
            <button
              onClick={onRoastery}
              className="btn-press flex items-center gap-2 rounded-lg border border-cream-100/20 px-6 py-3.5 text-[15px] text-cream-200 hover:border-caramel-500/50 hover:text-caramel-300"
            >
              走进烘焙所
            </button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 divide-x divide-cream-100/10 border-t border-cream-100/10 pt-6">
            {[
              { num: "48h", label: "养豆周期" },
              { num: "86+", label: "SCA 杯测分" },
              { num: "6 支", label: "在售豆单" },
            ].map((s, i) => (
              <div key={i} className={i === 0 ? "pr-5" : "px-5"}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-cream-100 sm:text-3xl">
                  {s.num}
                </dd>
                <dd className="mt-1 font-mono text-[10px] tracking-[0.2em] text-cream-500">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 右侧本周主打 */}
        <div className="relative lg:col-span-5">
          <BeanIcon className="animate-spin-slower absolute -right-8 -top-10 h-32 w-32 text-caramel-500/10" />
          <article
            className="group relative mx-auto max-w-sm cursor-pointer overflow-hidden rounded-xl border border-cream-100/12 bg-roast-800 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)] transition-all duration-500 hover:-translate-y-1.5 hover:border-caramel-500/40 lg:rotate-1 lg:hover:rotate-0"
            onClick={() => onOpenDetail(featured)}
          >
            <div className="flex items-center justify-between border-b border-cream-100/10 px-5 py-3">
              <span className="font-mono text-[10px] tracking-[0.25em] text-caramel-400">
                本周主打 · THIS WEEK
              </span>
              <Steam className="h-7 w-9" />
            </div>

            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={featured.image}
                alt={featured.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-roast-950/95 via-roast-950/40 to-transparent" />
              {featured.badge && (
                <span className="absolute left-4 top-4 rounded-md bg-rust-500 px-2.5 py-1 font-mono text-[10px] tracking-wider text-cream-100">
                  {featured.badge}
                </span>
              )}
              <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-md border border-cream-100/15 bg-roast-950/70 px-2.5 py-1 backdrop-blur-sm">
                <span className={`h-1.5 w-1.5 rounded-full ${ROAST_DOT[featured.roast]}`} />
                <span className="text-[11px] text-cream-200">{featured.roast}</span>
              </span>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-caramel-300">
                    {featured.country.toUpperCase()}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-cream-100">
                    {featured.name}
                  </h3>
                  <div className="mt-2 flex items-center gap-3">
                    <RoastMeter level={featured.roastLevel} className="text-caramel-400" />
                    <span className="flex items-center gap-1 text-[11px] text-cream-300">
                      <StarIcon className="h-3 w-3 text-caramel-400" />
                      SCA {featured.score}
                    </span>
                  </div>
                </div>
                <p className="font-mono text-xl font-semibold text-caramel-300">
                  ¥{featured.price}
                </p>
              </div>
            </div>

            <div className="flex divide-x divide-cream-100/10 border-t border-cream-100/10">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDetail(featured);
                }}
                className="btn-press flex-1 py-3.5 text-sm text-cream-200 transition-colors hover:bg-roast-750 hover:text-cream-100"
              >
                查看详情
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAdd(featured);
                }}
                className="btn-press flex flex-1 items-center justify-center gap-1.5 py-3.5 text-sm font-bold text-caramel-400 transition-colors hover:bg-caramel-500/10"
              >
                <PlusIcon className="h-4 w-4" />
                加入购物袋
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
