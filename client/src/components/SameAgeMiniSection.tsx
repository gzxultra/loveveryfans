/**
 * SameAgeMiniSection — on a Play Kit page, shows the same-age Mini Kits
 * ($50 one-time) as the lighter-weight alternative, per the official
 * positioning (gifting / trying Lovevery / travel). Play Kit remains the
 * default recommendation; this module is the alternative, never a replacement.
 * Mapping + crossover facts: data/miniKits.ts (official sources, 2026-12-05).
 */
import { Link } from "wouter";
import { Gift, ArrowRight, AlertCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { miniKitsForPlayKit } from "@/data/miniKits";

export default function SameAgeMiniSection({ playKitId, playKitName }: { playKitId: string; playKitName: string }) {
  const { lang, t, convert } = useLanguage();
  const minis = miniKitsForPlayKit(playKitId);
  if (minis.length === 0) return null;

  // Items in these Mini Kits that officially overlap with THIS Play Kit.
  const overlaps = minis.flatMap((m) =>
    m.items
      .filter((item) => item.crossoverFrom && item.crossoverFrom.startsWith(playKitName))
      .map((item) => ({ miniName: m.name, itemName: item.englishName })),
  );

  return (
    <section className="pb-6 sm:pb-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Gift className="w-4 h-4 text-primary" />
            </div>
            <h2 className="font-display text-lg sm:text-2xl text-foreground">
              {t("同月龄的轻量选择：Mini Kit（$50 单买）", "Same-age lighter option: Mini Kits ($50, one-time)")}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
            {t(
              "Mini Kit 是单买制的小套装：件数比 Play Kit 少，也不含 App 等订阅权益（来源：官方 Help Center）。适合送礼、先试水，或出行时带。想要完整的阶段盒，仍推荐本页的 Play Kit。",
              "Mini Kits are smaller one-time-purchase sets: fewer playthings than a Play Kit and no subscriber perks such as the Lovevery App (source: official Help Center). Good for gifting, trying Lovevery, or travel. For the full stage box, the Play Kit on this page is still the pick.",
            )}
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {minis.map((m) => (
              <Link key={m.id} href={`/mini-kit/${m.id}/`}>
                <div className="group h-full rounded-xl border border-border bg-background hover:shadow-lg hover:shadow-foreground/5 transition-all p-4 cursor-pointer active:scale-[0.98]">
                  <div className="h-1 rounded-full mb-3" style={{ background: `linear-gradient(90deg, ${m.color}, ${m.color}88)` }} />
                  <p className="font-display text-sm sm:text-base text-foreground leading-snug">{m.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{convert(m.nameCn)}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {lang === "cn" ? m.ageRange : m.ageRangeEn} · <span className="font-semibold text-foreground">$50</span>
                    {" · "}
                    {lang === "cn" ? (m.compositionCn ?? "") : (m.composition ?? m.compositionCn ?? "")}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium" style={{ color: m.color }}>
                    {t("查看", "View")}
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          {overlaps.length > 0 && (
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#FFF5EE] border border-[#E8A87C]/30 px-4 py-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#A0845C]" />
              <p className="text-xs sm:text-sm text-[#8B6914] leading-relaxed">
                {t(
                  `避重复购买：以下内容与 ${playKitName} 官方明示重叠——`,
                  `Avoid duplicates: the following items officially overlap with ${playKitName} — `,
                )}
                {overlaps.map((o) => `${o.itemName}（${o.miniName}）`).join("; ")}
                {t(
                  "。已订阅 Play Kit 的话，买这些 Mini Kit 前先核对。",
                  ". If you already subscribe to the Play Kit, check before buying these Mini Kits.",
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
