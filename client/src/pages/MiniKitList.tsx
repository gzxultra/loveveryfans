/*
 * MiniKitList — /mini-kit/ collection page for The Mini Kits (21 kits, $50 each).
 * Data: data/miniKits.ts (verified 2026-12-05 against lovevery.com).
 */

import { Link } from "wouter";
import { ArrowLeft, ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import Footer from "@/components/Footer";
import MiniVsPlayTable from "@/components/MiniVsPlayTable";
import { miniKits } from "@/data/miniKits";
import { getKitHeroImage } from "@/data/toyImages";
import { getKitHeroOptimizedUrl } from "@/lib/imageUtils";

const sorted = [...miniKits].sort(
  (a, b) => a.ageStartMonths - b.ageStartMonths || b.batch - a.batch || a.name.localeCompare(b.name),
);

export default function MiniKitList() {
  const { lang, t, convert } = useLanguage();

  useEffect(() => {
    document.title = "The Mini Kits (21 Kits, $50 Each) | Lovevery Fans";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        "All 21 Lovevery Mini Kits at $50 each — one-time purchase, no subscription. Full official contents lists, same-age Play Kit comparison, and crossover notes to avoid duplicate buys.",
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/70 shadow-sm shadow-foreground/3">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <Link href="/">
              <span className="group flex items-center gap-1.5 sm:gap-2 text-muted-foreground hover:text-foreground transition-colors min-h-[44px] items-center">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-xs sm:text-sm font-medium">{t("返回首页", "Back to Home")}</span>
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

      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-4 border bg-primary/10 text-primary border-primary/25">
          <Sparkles className="w-3.5 h-3.5" />
          {t("单买制 · 非订阅 · 每款 $50", "One-time purchase · No subscription · $50 each")}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground tracking-tight leading-[1.1] mb-4">
          The Mini Kits
        </h1>
        <p className="text-base sm:text-lg text-foreground leading-relaxed max-w-3xl">
          {t(
            "Mini Kit 是 Lovevery 的单买制小套装线，共 21 款，每款 $50，不需要订阅。官方定位是「尺寸正适合送礼，或者先试一试 Lovevery」（官方博客原文）。第一批 9 款（2025 年，居家发育主题）+ 第二批 12 款（2026 年，出行场景主题）。",
            "The Mini Kits are Lovevery's one-time-purchase mini sets: 21 kits at $50 each, no subscription required. In Lovevery's own words, they are “sized right for gifting or giving Lovevery a try” (official blog). Batch one (2025, 9 kits, at-home development themes) plus batch two (2026, 12 kits, on-the-go scenes).",
          )}
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl mt-3">
          {t(
            "和 Play Kit 的区别：件数更少，且不含 App、订阅者商店等订阅权益（官方 Help Center）。新开 Play Kits 订阅可免费得一款 Mini Kit（Terms apply）。",
            "How they differ from The Play Kits: fewer playthings, and no subscriber perks such as the Lovevery App or Subscriber Shop (official Help Center). New Play Kits subscribers can get a Mini Kit free (terms apply).",
          )}{" "}
          <a
            href="https://help.lovevery.com/hc/en-us/articles/48233962573965-How-are-The-Mini-Kits-different-from-The-Play-Kits"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary hover:underline"
          >
            {t("官方说明", "Official explanation")}
            <ExternalLink className="w-3 h-3" />
          </a>
        </p>
      </div>

      {/* Comparison table */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <h2 className="font-display text-xl sm:text-2xl text-foreground mb-4">
          {t("Mini Kit 与 Play Kit 对照", "Mini Kits vs Play Kits")}
        </h2>
        <MiniVsPlayTable />
      </div>

      {/* Kit grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <h2 className="font-display text-xl sm:text-2xl text-foreground mb-4">
          {t("全部 21 款（按月龄排序）", "All 21 Mini Kits (by age)")}
        </h2>
        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((m) => (
            <Link key={m.id} href={`/mini-kit/${m.id}/`}>
              <div className="group h-full rounded-2xl bg-card border border-border overflow-hidden hover:shadow-xl hover:shadow-foreground/8 transition-all duration-300 hover:-translate-y-1 cursor-pointer active:scale-[0.99]">
                <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${m.color}, ${m.color}88)` }} />
                {getKitHeroImage(m.id) && (
                  <div className="aspect-[16/10] overflow-hidden bg-white border-b border-border/60">
                    <img
                      src={getKitHeroOptimizedUrl(getKitHeroImage(m.id)!)}
                      alt={`${m.name} - Lovevery Mini Kit`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span
                      className="inline-block px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium"
                      style={{ backgroundColor: m.color + "15", color: m.color }}
                    >
                      {lang === "cn" ? m.ageRange : m.ageRangeEn}
                    </span>
                    {m.batch === 2026 ? (
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium bg-secondary text-[#4CAF50] border border-border">
                        {t("2026 新款", "New 2026")}
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium bg-accent text-muted-foreground border border-border">
                        {t("2025 首批", "2025 batch")}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-base sm:text-lg text-foreground leading-snug">{m.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{convert(m.nameCn)}</p>
                  {(m.tagline || m.taglineCn) && (
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2 line-clamp-2">
                      {lang === "cn" ? (m.taglineCn ?? m.tagline) : (m.tagline ?? m.taglineCn)}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-accent">
                    <span className="text-sm">
                      <span className="font-semibold text-foreground">$50</span>
                      <span className="text-xs text-muted-foreground"> {t("单买", "one-time")}</span>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {lang === "cn" ? (m.compositionCn ?? "") : (m.composition ?? m.compositionCn ?? "")}
                    </span>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium group-hover:gap-2.5 transition-all" style={{ color: m.color }}>
                    {t("查看内容物", "See contents")}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-6 leading-relaxed">
          {t(
            "价格与内容物核实于 2026-12-05（lovevery.com）。Anywhere Activities Organizer（$34）是多个 Mini Kit 页面的搭配销售件，不计入任何一款的内容物。",
            "Prices and contents verified 2026-12-05 on lovevery.com. The Anywhere Activities Organizer ($34) is a “pairs perfectly with” add-on on several Mini Kit pages and is not part of any kit's contents.",
          )}
        </p>
      </div>

      <Footer />
    </div>
  );
}
