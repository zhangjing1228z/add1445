import { useState } from "react";
import { BeanIcon, ClockIcon, PinIcon } from "./icons";

export default function Footer({
  onToast,
  onCategory,
}: {
  onToast: (msg: string) => void;
  onCategory: (cat: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [emailErr, setEmailErr] = useState(false);

  const subscribe = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailErr(true);
      onToast("请输入有效的邮箱地址");
      return;
    }
    setEmailErr(false);
    setEmail("");
    onToast("订阅成功！每周三早上 8 点见 ☕".replace(" ☕", ""));
  };

  return (
    <footer id="footer" className="relative border-t border-cream-100/10 bg-roast-950/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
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
          <p className="mt-5 max-w-sm text-[13px] leading-6 text-cream-500">
            一间藏在转塘山脚下的小烘焙所。我们相信好咖啡不需要复杂的故事——新鲜的生豆、克制的火候、诚实的养豆时间，仅此而已。
          </p>
          <div className="mt-5 space-y-2.5 text-[13px] text-cream-300">
            <p className="flex items-center gap-2.5">
              <PinIcon className="h-4 w-4 text-caramel-500" />
              杭州市西湖区转塘街道 · 象山艺术公社 27 幢
            </p>
            <p className="flex items-center gap-2.5">
              <ClockIcon className="h-4 w-4 text-caramel-500" />
              周二至周日 10:00 – 19:00（周三烘焙日 08:00 开炉）
            </p>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-mono text-[10px] tracking-[0.28em] text-caramel-400">豆单导航</h4>
          <ul className="mt-4 space-y-2.5 text-[13.5px]">
            {["全部", "浅焙", "中焙", "中深焙", "深焙"].map((c) => (
              <li key={c}>
                <button
                  onClick={() => onCategory(c)}
                  className="group flex items-center gap-2 text-cream-300 transition-colors hover:text-caramel-300"
                >
                  <span className="h-px w-3 bg-caramel-600/60 transition-all duration-300 group-hover:w-5 group-hover:bg-caramel-400" />
                  {c === "全部" ? "全部豆单" : `${c}咖啡豆`}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="font-mono text-[10px] tracking-[0.28em] text-caramel-400">订阅烘焙日历</h4>
          <p className="mt-4 text-[13px] leading-6 text-cream-500">
            每周三开炉前，把本周豆单、烘焙曲线与冲煮参数发到你的邮箱。
          </p>
          <div className="mt-4 flex gap-2">
            <input
              className={`field flex-1 ${emailErr ? "field-error" : ""}`}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailErr(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && subscribe()}
            />
            <button
              onClick={subscribe}
              className="btn-press shrink-0 rounded-lg bg-caramel-500 px-5 text-sm font-bold text-roast-950 hover:bg-caramel-400"
            >
              订阅
            </button>
          </div>
          <p className="mt-2 font-mono text-[10px] tracking-wider text-cream-700">
            已有 2,347 位咖啡爱好者订阅
          </p>
        </div>
      </div>

      <div className="border-t border-cream-100/8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 font-mono text-[10px] tracking-[0.15em] text-cream-700 sm:flex-row sm:px-6">
          <p>© 2026 拾焙烘焙所 · 前端演示项目，商品与交易均为模拟数据</p>
          <p>ROASTED SLOW, SERVED FRESH</p>
        </div>
      </div>
    </footer>
  );
}
