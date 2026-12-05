/**
 * MiniVsPlayTable — factual side-by-side of The Mini Kits vs The Play Kits.
 * Every cell traces to lovevery.com / the official Help Center article
 * "How are The Mini Kits different from The Play Kits?" (verified 2026-12-05).
 */
import { useLanguage } from "@/contexts/LanguageContext";

const ROWS: { label: { cn: string; en: string }; mini: { cn: string; en: string }; play: { cn: string; en: string } }[] = [
  {
    label: { cn: "价格", en: "Price" },
    mini: { cn: "$50 一次性", en: "$50 one-time" },
    play: { cn: "订阅 $88/盒（0–12 个月）、$132/盒（13 个月起）；部分 Kit 可单买 $156", en: "Subscription $88/kit (0–12 months), $132/kit (13+ months); some kits sold singly at $156" },
  },
  {
    label: { cn: "件数", en: "Contents" },
    mini: { cn: "每款约 3–5 件玩具/图书（以各款官网构成为准）", en: "About 3–5 playthings/books per kit (see each kit's official contents)" },
    play: { cn: "整盒多件玩具 + 玩乐指南", en: "A full box of playthings + Play Guide" },
  },
  {
    label: { cn: "玩乐指南 Play Guide", en: "Play Guide" },
    mini: { cn: "多数款包含（个别款官网未单列，以官网为准）", en: "Included in most kits (a few PDPs don't list one separately — see lovevery.com)" },
    play: { cn: "每盒包含", en: "Included in every kit" },
  },
  {
    label: { cn: "Lovevery App", en: "Lovevery App" },
    mini: { cn: "无（不含订阅权益）", en: "No (no subscriber perks)" },
    play: { cn: "订阅期间免费使用", en: "Free while subscribed" },
  },
  {
    label: { cn: "订阅者商店专属商品", en: "Subscriber Shop exclusives" },
    mini: { cn: "无", en: "No" },
    play: { cn: "有", en: "Yes" },
  },
  {
    label: { cn: "购买方式", en: "How to buy" },
    mini: { cn: "单买，非订阅", en: "One-time purchase, no subscription" },
    play: { cn: "订阅（可预付多盒）；部分 Kit 可单买", en: "Subscription (prepay available); some kits sold singly" },
  },
  {
    label: { cn: "更适合", en: "Best for" },
    mini: { cn: "送礼、试水、出行/外出场景", en: "Gifting, trying Lovevery, travel & on-the-go play" },
    play: { cn: "按月龄阶段系统地玩", en: "Stage-by-stage developmental play" },
  },
  {
    label: { cn: "与订阅的关系", en: "Subscription link" },
    mini: { cn: "新开 Play Kits 订阅可免费得一款 Mini Kit（官网现行政策，Terms apply）", en: "New Play Kits subscribers can get a Mini Kit free (current official offer, terms apply)" },
    play: { cn: "订阅用户也可以另行单买 Mini Kit", en: "Subscribers can also buy Mini Kits separately" },
  },
];

export default function MiniVsPlayTable() {
  const { lang, t } = useLanguage();
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full text-sm min-w-[560px]">
        <thead>
          <tr className="border-b border-border bg-background/60">
            <th className="text-left font-medium text-muted-foreground px-4 py-3 w-[22%]">{t("对比项", "Compare")}</th>
            <th className="text-left font-display text-foreground px-4 py-3 w-[39%]">The Mini Kits</th>
            <th className="text-left font-display text-foreground px-4 py-3 w-[39%]">The Play Kits</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.label.en} className="border-b border-accent last:border-0">
              <td className="px-4 py-3 font-medium text-foreground align-top">{row.label[lang]}</td>
              <td className="px-4 py-3 text-muted-foreground align-top">{row.mini[lang]}</td>
              <td className="px-4 py-3 text-muted-foreground align-top">{row.play[lang]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-4 py-3 text-xs text-muted-foreground border-t border-accent">
        {t(
          "数据来源：lovevery.com 与官方 Help Center《How are The Mini Kits different from The Play Kits?》，核实于 2026-12-05。",
          "Sources: lovevery.com and the official Help Center article “How are The Mini Kits different from The Play Kits?”, verified 2026-12-05.",
        )}
      </p>
    </div>
  );
}
