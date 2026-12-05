/*
 * MiniKitDetail — /mini-kit/:id detail page for one Mini Kit.
 * Reuses the Play Kit detail layout language (hero, numbered contents list,
 * prev/next navigation) but with Mini Kit data only: official contents list,
 * crossover warnings, and the reverse path to the same-age Play Kit.
 * Data: data/miniKits.ts (verified 2026-12-05 against lovevery.com).
 */

import { useEffect } from "react";
import { Link, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  AlertCircle,
  Info,
  Gift,
  Lightbulb,
  Target,
  MessagesSquare,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { getMiniKitById, miniKits, playKitIdsForMiniKit } from "@/data/miniKits";
import { getKitById } from "@/data/kits";
import { getKitHeroImage, getToyImage } from "@/data/toyImages";
import { getToyThumbnailUrl, getKitHeroOptimizedUrl } from "@/lib/imageUtils";

const sorted = [...miniKits].sort(
  (a, b) => a.ageStartMonths - b.ageStartMonths || b.batch - a.batch || a.name.localeCompare(b.name),
);

export default function MiniKitDetail() {
  const params = useParams();
  const id = params.id ?? "";
  const mini = getMiniKitById(id);
  const { lang, t, convert } = useLanguage();

  useEffect(() => {
    if (mini) {
      document.title = `${mini.name} ($50) | Lovevery Mini Kit Guide | Lovevery Fans`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute(
          "content",
          `${mini.name} — Lovevery Mini Kit for ${mini.ageRangeEn}, $50 one-time purchase. Full official contents list, what's included, and the same-age Play Kit comparison.`,
        );
      }
    }
  }, [mini]);

  if (!mini) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="font-display text-2xl text-foreground mb-3">{t("未找到该 Mini Kit", "Mini Kit Not Found")}</h1>
            <Link href="/mini-kit/">
              <span className="text-sm text-primary hover:underline">{t("查看全部 Mini Kit", "See all Mini Kits")}</span>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const idx = sorted.findIndex((m) => m.id === mini.id);
  const prevMini = idx > 0 ? sorted[idx - 1] : null;
  const nextMini = idx < sorted.length - 1 ? sorted[idx + 1] : null;
  const sameAgePlayKits = playKitIdsForMiniKit(mini.id)
    .map((kitId) => getKitById(kitId))
    .filter((k): k is NonNullable<typeof k> => Boolean(k));
  const crossovers = mini.items.filter((item) => item.crossoverFrom);
  const heroImage = getKitHeroImage(mini.id);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/70 shadow-sm shadow-foreground/3">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <Link href="/mini-kit/">
              <span className="group flex items-center gap-1.5 sm:gap-2 text-muted-foreground hover:text-foreground transition-colors min-h-[44px] items-center">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-xs sm:text-sm font-medium">{t("全部 Mini Kit", "All Mini Kits")}</span>
              </span>
            </Link>
            <div className="flex items-center gap-3">
              <LanguageToggle />
              <Link href="/">
                <span data-logo-target className="font-['Manrope'] text-base sm:text-lg text-foreground select-none hover:opacity-80 transition-opacity">
                  Lovevery
                </span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="h-1 sm:h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${mini.color}, ${mini.color}88, ${mini.color}44)` }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative">
          <div
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6 border"
            style={{ backgroundColor: mini.color + "12", color: mini.color, borderColor: mini.color + "25" }}
          >
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            The Mini Kits · {lang === "cn" ? mini.ageRange : mini.ageRangeEn}
            {mini.batch === 2026 && <span>· {t("2026 新款", "New 2026")}</span>}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground tracking-tight leading-[1.1] mb-2">
            {mini.name}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mb-5">{convert(mini.nameCn)}</p>
          {(mini.tagline || mini.taglineCn) && (
            <p className="text-base sm:text-lg text-foreground leading-relaxed max-w-3xl">
              {lang === "cn" ? (mini.taglineCn ?? mini.tagline) : (mini.tagline ?? mini.taglineCn)}
            </p>
          )}
          <div className="mt-5 space-y-1.5 text-sm sm:text-base text-muted-foreground">
            <p>
              <span className="font-semibold text-foreground">$50</span>
              {t(" 单买（非订阅）", " one-time purchase (no subscription)")}
              {(mini.composition || mini.compositionCn) && (
                <span> · {lang === "cn" ? (mini.compositionCn ?? mini.composition) : (mini.composition ?? mini.compositionCn)}</span>
              )}
            </p>
            <p className="text-xs sm:text-sm">
              {t("销售渠道（官方/发布口径）：", "Channels (official / launch sources): ")}
              {mini.channels.join(" · ")}
            </p>
          </div>
          <a
            href={mini.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-white text-sm font-medium hover:shadow-md transition-all active:scale-95 min-h-[44px]"
            style={{ backgroundColor: mini.color }}
          >
            {t("在 Lovevery 官网查看", "View on Lovevery")}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          {heroImage && (
            <div className="mt-6 sm:mt-8 rounded-2xl overflow-hidden border border-border bg-white max-w-2xl">
              <img
                src={getKitHeroOptimizedUrl(heroImage)}
                alt={`${mini.name} - Lovevery Mini Kit full contents`}
                className="w-full h-auto object-contain"
                loading="eager"
                decoding="async"
              />
            </div>
          )}
        </div>
      </section>

      {/* Contents */}
      <section className="pb-6 sm:pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: mini.color + "15" }}>
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" style={{ color: mini.color }} />
            </div>
            <h2 className="font-['Manrope'] text-xl sm:text-2xl md:text-3xl text-foreground">
              {t("内容物清单", "What's in the Kit")}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground ml-9 sm:ml-11 mb-6">
            {t("逐件清单来自 lovevery.com 官网（核实于 2026-12-05）", "Item-by-item list from lovevery.com (verified 2026-12-05)")}
          </p>

          <div className="space-y-3 sm:space-y-4">
            {mini.items.map((item, i) => {
              const itemImage = getToyImage(mini.id, item.englishName);
              const howToUse = lang === "en" && item.howToUseEn ? item.howToUseEn : item.howToUse ? convert(item.howToUse) : undefined;
              const devGoal = lang === "en" && item.developmentGoalEn ? item.developmentGoalEn : item.developmentGoal ? convert(item.developmentGoal) : undefined;
              const parentRev = lang === "en" && item.parentReviewEn ? item.parentReviewEn : item.parentReview ? convert(item.parentReview) : undefined;
              const category = lang === "en" && item.categoryEn ? item.categoryEn : item.category ? convert(item.category) : undefined;
              return (
                <div key={item.englishName + i} className="bg-card rounded-xl sm:rounded-2xl border border-border overflow-hidden">
                  <div className="p-4 sm:p-5">
                    <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-5">
                      {itemImage ? (
                        <div className="w-full sm:w-24 md:w-28 aspect-square rounded-lg sm:rounded-xl overflow-hidden shrink-0 bg-background border border-accent flex items-center justify-center p-2 max-w-[200px] mx-auto sm:mx-0">
                          <img
                            src={getToyThumbnailUrl(itemImage)}
                            alt={`${item.englishName} - Lovevery ${mini.name}`}
                            className="w-full h-full object-contain"
                            loading="lazy"
                            width={224}
                            height={224}
                            decoding="async"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 text-lg sm:text-xl font-display text-white mx-auto sm:mx-0"
                          style={{ backgroundColor: mini.color }}
                        >
                          {i + 1}
                        </div>
                      )}
                      <div className="flex-1 min-w-0 w-full">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[10px] sm:text-xs font-bold text-white shrink-0"
                            style={{ backgroundColor: mini.color }}
                          >
                            {i + 1}
                          </span>
                          <p className="font-display text-base sm:text-lg text-foreground leading-snug">
                            {lang === "cn" ? convert(item.name) : item.englishName}
                          </p>
                          {category && (
                            <span
                              className="inline-block px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium"
                              style={{ backgroundColor: mini.color + "15", color: mini.color }}
                            >
                              {category}
                            </span>
                          )}
                        </div>
                        {lang === "cn" && <p className="text-xs text-muted-foreground mt-0.5">{item.englishName}</p>}
                        {(item.note || item.noteEn) && (
                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1.5">
                            {lang === "cn" ? (item.note ?? item.noteEn) : (item.noteEn ?? item.note)}
                          </p>
                        )}
                        {item.crossoverFrom && (
                          <p className="mt-2 inline-flex items-start gap-1.5 text-xs text-[#8B6914] bg-[#FFF5EE] border border-[#E8A87C]/30 rounded-lg px-2.5 py-1.5 leading-relaxed">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-px" />
                            {t(
                              `与 ${item.crossoverFrom} 内容重叠（官方 Help Center 明示）——已订阅该 Play Kit 的话，注意避开重复购买。`,
                              `Overlaps with ${item.crossoverFrom} (per the official Help Center) — if you already get that Play Kit, watch out for duplicates.`,
                            )}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  {(howToUse || devGoal || parentRev) && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-2.5 sm:space-y-3">
                      {howToUse && (
                        <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-background">
                          <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 text-[#D4A574]" />
                          <div>
                            <p className="text-[10px] sm:text-xs font-semibold text-[#D4A574] uppercase tracking-wider mb-1 sm:mb-1.5">
                              {t("玩法", "How to Play")}
                            </p>
                            <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">{howToUse}</p>
                          </div>
                        </div>
                      )}
                      {devGoal && (
                        <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-background">
                          <Target className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 text-primary" />
                          <div>
                            <p className="text-[10px] sm:text-xs font-semibold text-primary uppercase tracking-wider mb-1 sm:mb-1.5">
                              {t("发育目标", "Developmental Goal")}
                            </p>
                            <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">{devGoal}</p>
                          </div>
                        </div>
                      )}
                      {parentRev && (
                        <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-background">
                          <MessagesSquare className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 text-[#7FB685]" />
                          <div>
                            <p className="text-[10px] sm:text-xs font-semibold text-[#7FB685] uppercase tracking-wider mb-1 sm:mb-1.5">
                              {t("家长口碑", "What Parents Say")}
                            </p>
                            <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">{parentRev}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {mini.playGuideNotListed && (
            <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
              {t(
                "注：官网该款的内容物列表未单列 Play Guide，这不等于不包含；以官网产品页为准。",
                "Note: the official contents list for this kit does not separately list a Play Guide — that does not mean none is included. See the official product page.",
              )}
            </p>
          )}

          {mini.dataNote && (
            <div className="mt-5 flex items-start gap-2 rounded-xl bg-background border border-border px-4 py-3">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-muted-foreground" />
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {lang === "cn" ? mini.dataNote : (mini.dataNoteEn ?? mini.dataNote)}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Reverse path: same-age Play Kits */}
      {sameAgePlayKits.length > 0 && (
        <section className="pb-10 sm:pb-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Gift className="w-4 h-4 text-primary" />
                </div>
                <h2 className="font-display text-lg sm:text-2xl text-foreground">
                  {t("想要完整的阶段盒？看看同月龄 Play Kit", "Want the full stage box? See the same-age Play Kits")}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                {t(
                  "Play Kit 是按月龄段的订阅盒：玩具更多，并含 App 免费使用、订阅者商店等权益。官网现行政策：新开 Play Kits 订阅可免费得一款 Mini Kit（Terms apply，2026-12-05 核实）。",
                  "Play Kits are the age-based subscription boxes: more playthings, plus perks like free Lovevery App access and the Subscriber Shop. Current official offer: new Play Kits subscribers can get a Mini Kit free (terms apply; verified 2026-12-05).",
                )}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {sameAgePlayKits.slice(0, 4).map((k) => (
                  <Link key={k.id} href={`/kit/${k.id}/`}>
                    <div className="group rounded-xl border border-border bg-background hover:shadow-lg hover:shadow-foreground/5 transition-all p-4 cursor-pointer active:scale-[0.98]">
                      <p className="font-display text-sm sm:text-base text-foreground">{k.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {lang === "cn" ? k.ageRange : (k.ageRangeEn || k.ageRange)}
                        {" · "}
                        {k.purchaseType === "subscription-only"
                          ? `$${k.price} ${t("订阅价", "subscription")}`
                          : `$${k.price} ${t("单盒", "single")} · $${k.subscriptionPrice} ${t("订阅", "subscription")}`}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium" style={{ color: k.color }}>
                        {t("查看", "View")}
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
              {crossovers.length > 0 && (
                <p className="text-xs text-muted-foreground leading-relaxed mt-4">
                  {t(
                    `本款有 ${crossovers.length} 件内容与 Play Kit 官方明示重叠（见上方清单标注），订阅用户购买前请核对。`,
                    `${crossovers.length} item(s) in this kit officially overlap with Play Kits (flagged in the list above) — subscribers should check before buying.`,
                  )}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Prev / Next */}
      <section className="border-t border-border bg-gradient-to-b from-white to-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <p className="text-center text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 font-medium">
            {t("继续探索其他 Mini Kit", "Explore More Mini Kits")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {prevMini ? (
              <Link href={`/mini-kit/${prevMini.id}/`}>
                <div className="group p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-lg hover:shadow-foreground/5 transition-all cursor-pointer active:scale-[0.98] min-h-[44px]">
                  <p className="text-[10px] sm:text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
                    {t("上一款", "Previous Mini Kit")}
                  </p>
                  <p className="font-display text-base sm:text-lg text-foreground">{prevMini.name}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{lang === "cn" ? prevMini.ageRange : prevMini.ageRangeEn}</p>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {nextMini ? (
              <Link href={`/mini-kit/${nextMini.id}/`}>
                <div className="group p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-lg hover:shadow-foreground/5 transition-all text-right cursor-pointer active:scale-[0.98] min-h-[44px]">
                  <p className="text-[10px] sm:text-xs text-muted-foreground mb-1.5 flex items-center justify-end gap-1">
                    {t("下一款", "Next Mini Kit")}
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </p>
                  <p className="font-display text-base sm:text-lg text-foreground">{nextMini.name}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{lang === "cn" ? nextMini.ageRange : nextMini.ageRangeEn}</p>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
          </div>
        </div>
      </section>

      <BackToTop />
      <Footer />
    </div>
  );
}
