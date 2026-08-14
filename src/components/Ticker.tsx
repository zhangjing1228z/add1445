const ITEMS = [
  "每周三 08:00 新鲜开炉",
  "满 ¥128 顺丰包邮",
  "烘焙后 48h 养豆再发货",
  "SCA 86+ 精选批次",
  "8 天无忧退换",
  "随单附赠冲煮参数卡",
  "生豆产地直采 · 可溯源",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-5 font-mono text-[11px] tracking-[0.14em] text-cream-300/80 whitespace-nowrap">
            {t}
          </span>
          <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 text-caramel-500" fill="currentColor">
            <path d="M12 2.8c4.8 0 7.7 4.2 7.7 9.2s-2.9 9.2-7.7 9.2-7.7-4.2-7.7-9.2S7.2 2.8 12 2.8Z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="ticker-shell overflow-hidden border-y border-cream-100/10 bg-roast-900/70 py-2.5">
      <div className="ticker-track flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
