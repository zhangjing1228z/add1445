import { useEffect, useMemo, useState } from "react";
import { FREE_SHIPPING, SHIPPING_FEE, type Product } from "../data/products";
import type { CartLine } from "./CartDrawer";
import {
  ArrowRightIcon,
  CardIcon,
  ChatIcon,
  CheckIcon,
  CloseIcon,
  ShieldIcon,
  SpinnerIcon,
} from "./icons";

type Step = "confirm" | "info" | "pay" | "done";

const STEPS: Array<{ key: Step; label: string }> = [
  { key: "confirm", label: "确认订单" },
  { key: "info", label: "收货信息" },
  { key: "pay", label: "支付" },
];

const PAY_METHODS = [
  { id: "wechat", label: "微信支付", desc: "推荐 · 即时到账", icon: <ChatIcon className="h-5 w-5" /> },
  { id: "alipay", label: "支付宝", desc: "花呗可用", icon: <ShieldIcon className="h-5 w-5" /> },
  { id: "card", label: "银行卡", desc: "借记卡 / 信用卡", icon: <CardIcon className="h-5 w-5" /> },
];

function genOrderNo() {
  const t = new Date();
  const d = `${String(t.getFullYear()).slice(2)}${String(t.getMonth() + 1).padStart(2, "0")}${String(
    t.getDate()
  ).padStart(2, "0")}`;
  const rand = Array.from({ length: 4 }, () =>
    "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]
  ).join("");
  return `SB${d}${rand}`;
}

export default function CheckoutModal({
  open,
  lines,
  onClose,
  onPaid,
  onToast,
}: {
  open: boolean;
  lines: CartLine[];
  onClose: () => void;
  onPaid: () => void;
  onToast: (msg: string) => void;
}) {
  const [step, setStep] = useState<Step>("confirm");
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [payMethod, setPayMethod] = useState("wechat");
  const [paying, setPaying] = useState(false);
  const [orderNo, setOrderNo] = useState("");

  const subtotal = useMemo(
    () => lines.reduce((s, l) => s + l.product.price * l.qty, 0),
    [lines]
  );
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  useEffect(() => {
    if (open) {
      setStep("confirm");
      setErrors({});
      setPaying(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !paying && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, paying, onClose]);

  if (!open) return null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "请填写收货人姓名";
    if (!/^1[3-9]\d{9}$/.test(form.phone.trim())) e.phone = "请填写 11 位手机号";
    if (form.address.trim().length < 5) e.address = "请填写详细收货地址（不少于 5 个字）";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submitPay = () => {
    setPaying(true);
    window.setTimeout(() => {
      setOrderNo(genOrderNo());
      setPaying(false);
      setStep("done");
      onPaid();
      onToast("支付成功，订单已提交");
    }, 1300);
  };

  const eta = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return `${d.getMonth() + 1} 月 ${d.getDate()} 日`;
  })();

  const stepIndex = STEPS.findIndex((s) => s.key === step);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true">
      <div className="animate-rise absolute inset-0 bg-roast-950/85 backdrop-blur-sm" onClick={() => !paying && onClose()} />

      <div className="animate-rise relative flex max-h-[94vh] w-full flex-col overflow-hidden rounded-t-2xl border border-cream-100/12 bg-roast-900 shadow-2xl sm:max-w-lg sm:rounded-xl">
        <header className="flex items-center justify-between border-b border-cream-100/10 px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-cream-100">
              {step === "done" ? "订单完成" : "模拟结算"}
            </h2>
            {step !== "done" && (
              <p className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-cream-500">
                第 {stepIndex + 1} 步 / 共 3 步
              </p>
            )}
          </div>
          {step !== "done" && step !== "pay" && (
            <button
              onClick={onClose}
              aria-label="关闭结算"
              className="btn-press grid h-9 w-9 place-items-center rounded-full border border-cream-100/15 text-cream-300 hover:border-caramel-500/50 hover:text-caramel-300"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </header>

        {/* 步骤条 */}
        {step !== "done" && (
          <div className="flex gap-1.5 px-6 pt-4">
            {STEPS.map((s, i) => (
              <div key={s.key} className="flex-1">
                <div
                  className={`h-1 rounded-full transition-colors duration-500 ${
                    i <= stepIndex ? "bg-caramel-500" : "bg-roast-700"
                  }`}
                />
                <p
                  className={`mt-1.5 text-[11px] transition-colors ${
                    i === stepIndex ? "text-caramel-300" : "text-cream-700"
                  }`}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="overflow-y-auto px-6 py-5">
          {/* 第一步：确认订单 */}
          {step === "confirm" && (
            <div>
              <ul className="divide-y divide-cream-100/8 rounded-lg border border-cream-100/10 bg-roast-800/50">
                {lines.map(({ product, qty }) => (
                  <li key={product.id} className="flex items-center gap-3 px-4 py-3">
                    <img src={product.image} alt="" className="h-12 w-10 rounded-md object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] text-cream-100">{product.name}</p>
                      <p className="font-mono text-[11px] text-cream-500">
                        ¥{product.price} × {qty}
                      </p>
                    </div>
                    <p className="font-mono text-[13px] text-caramel-300">¥{product.price * qty}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-1.5 rounded-lg border border-cream-100/10 bg-roast-800/50 px-4 py-3.5 text-[13px]">
                <div className="flex justify-between text-cream-300">
                  <span>商品小计</span>
                  <span className="font-mono">¥{subtotal}</span>
                </div>
                <div className="flex justify-between text-cream-300">
                  <span>运费{subtotal >= FREE_SHIPPING && "（已满 ¥128 免邮）"}</span>
                  <span className={`font-mono ${shipping === 0 ? "text-sage-300" : ""}`}>
                    {shipping === 0 ? "免运费" : `¥${shipping}`}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-cream-100/10 pt-2">
                  <span className="text-cream-100">应付合计</span>
                  <span className="font-display text-xl font-bold text-caramel-300">¥{total}</span>
                </div>
              </div>
            </div>
          )}

          {/* 第二步：收货信息 */}
          {step === "info" && (
            <div className="space-y-4">
              {[
                { key: "name", label: "收货人", placeholder: "如：林小满", type: "text" },
                { key: "phone", label: "手机号", placeholder: "用于顺丰派送联系", type: "tel" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="mb-1.5 block text-[12px] text-cream-300">{f.label}</label>
                  <input
                    className={`field ${errors[f.key] ? "field-error" : ""}`}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key as "name" | "phone"]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  />
                  {errors[f.key] && <p className="mt-1 text-[11px] text-rust-400">{errors[f.key]}</p>}
                </div>
              ))}
              <div>
                <label className="mb-1.5 block text-[12px] text-cream-300">收货地址</label>
                <textarea
                  className={`field min-h-[74px] resize-none ${errors.address ? "field-error" : ""}`}
                  placeholder="省 / 市 / 区 / 街道门牌号"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
                {errors.address && <p className="mt-1 text-[11px] text-rust-400">{errors.address}</p>}
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] text-cream-300">订单备注（选填）</label>
                <input
                  className="field"
                  placeholder="如：需要代磨粉 / 周六派送"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* 第三步：支付 */}
          {step === "pay" && (
            <div>
              <p className="mb-2.5 text-[12px] text-cream-300">选择支付方式</p>
              <div className="space-y-2.5">
                {PAY_METHODS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setPayMethod(m.id)}
                    className={`btn-press flex w-full items-center gap-3.5 rounded-lg border px-4 py-3.5 text-left transition-all ${
                      payMethod === m.id
                        ? "border-caramel-500 bg-caramel-500/10 shadow-[0_8px_28px_-14px_rgba(209,143,56,0.5)]"
                        : "border-cream-100/12 bg-roast-800/60 hover:border-cream-100/25"
                    }`}
                  >
                    <span className={payMethod === m.id ? "text-caramel-400" : "text-cream-500"}>
                      {m.icon}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[14px] font-medium text-cream-100">{m.label}</span>
                      <span className="block text-[11px] text-cream-500">{m.desc}</span>
                    </span>
                    <span
                      className={`grid h-5 w-5 place-items-center rounded-full border-2 ${
                        payMethod === m.id ? "border-caramel-500" : "border-cream-100/25"
                      }`}
                    >
                      {payMethod === m.id && <span className="h-2 w-2 rounded-full bg-caramel-500" />}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-baseline justify-between rounded-lg border border-caramel-500/25 bg-caramel-500/8 px-4 py-3">
                <span className="text-[13px] text-cream-300">
                  应付金额 · {form.name || "—"} 收
                </span>
                <span className="font-display text-2xl font-bold text-caramel-300">¥{total}</span>
              </div>
            </div>
          )}

          {/* 完成 */}
          {step === "done" && (
            <div className="flex flex-col items-center py-6 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-sage-500/15 text-sage-300">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12.5 4.5 4.5L19 7.5" className="draw-check" />
                </svg>
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-cream-100">支付成功，订单已提交</h3>
              <p className="mt-2 text-[13px] leading-6 text-cream-300">
                咖啡豆将在本周三烘焙完成后
                <br />
                养豆 48 小时，预计 <b className="text-caramel-300">{eta}</b> 顺丰送达
              </p>
              <div className="mt-5 w-full rounded-lg border border-cream-100/10 bg-roast-800/60 px-4 py-3.5">
                <p className="font-mono text-[10px] tracking-[0.25em] text-cream-500">订单编号</p>
                <p className="mt-1 font-mono text-lg font-semibold tracking-wider text-caramel-300">
                  {orderNo}
                </p>
                <p className="mt-2 border-t border-cream-100/8 pt-2 font-mono text-[11px] text-cream-500">
                  实付 ¥{total} · {PAY_METHODS.find((m) => m.id === payMethod)?.label}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 底部操作 */}
        {step !== "done" ? (
          <footer className="flex gap-3 border-t border-cream-100/10 px-6 py-4">
            {step !== "confirm" && (
              <button
                onClick={() => setStep(step === "pay" ? "info" : "confirm")}
                disabled={paying}
                className="btn-press rounded-lg border border-cream-100/15 px-5 py-3 text-sm text-cream-200 hover:border-cream-100/30 disabled:opacity-40"
              >
                上一步
              </button>
            )}
            {step === "confirm" && (
              <button
                onClick={() => setStep("info")}
                className="btn-press flex flex-1 items-center justify-center gap-2 rounded-lg bg-caramel-500 py-3 text-sm font-bold text-roast-950 hover:bg-caramel-400"
              >
                填写收货信息
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            )}
            {step === "info" && (
              <button
                onClick={() => validate() && setStep("pay")}
                className="btn-press flex flex-1 items-center justify-center gap-2 rounded-lg bg-caramel-500 py-3 text-sm font-bold text-roast-950 hover:bg-caramel-400"
              >
                选择支付方式
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            )}
            {step === "pay" && (
              <button
                onClick={submitPay}
                disabled={paying}
                className="btn-press flex flex-1 items-center justify-center gap-2 rounded-lg bg-caramel-500 py-3 text-sm font-bold text-roast-950 hover:bg-caramel-400 disabled:cursor-wait disabled:opacity-80"
              >
                {paying ? (
                  <>
                    <SpinnerIcon className="h-4 w-4" /> 正在提交订单…
                  </>
                ) : (
                  <>确认支付 ¥{total}</>
                )}
              </button>
            )}
          </footer>
        ) : (
          <footer className="border-t border-cream-100/10 px-6 py-4">
            <button
              onClick={onClose}
              className="btn-press w-full rounded-lg bg-caramel-500 py-3 text-sm font-bold text-roast-950 hover:bg-caramel-400"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckIcon className="h-4 w-4" /> 继续选购
              </span>
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
