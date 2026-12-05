/*
 * Design: Montessori Naturalism / Scandinavian Minimalism
 * Mobile-first responsive design with referral module
 * Supports discontinued and new toy badges
 * Full CN/EN language toggle support
 */

import { getKitById, kits, type Toy } from "@/data/kits";
import { getToyImage, getKitHeroImage, getKitToyImages } from "@/data/toyImages";
import { getToyThumbnailUrl, getKitHeroOptimizedUrl, getLightboxImageUrl } from "@/lib/imageUtils";
import { getToyReview } from "@/data/toyReviews";
import { getCleaningInfo } from "@/data/toyCleaningGuide";
import { getKitSeoData } from "@/data/seoData";
import { applyKitPageSeo, cleanupKitPageSeo } from "@/lib/seoHelpers";
import { useLanguage } from "@/contexts/LanguageContext";
import { useI18n } from "@/hooks/useI18n";
import LanguageToggle from "@/components/LanguageToggle";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Target,
  MessageSquare,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Puzzle,
  Star,
  Heart,
  Gift,
  ExternalLink,
  AlertCircle,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Droplets,
} from "lucide-react";
import { useState, useEffect, useCallback, memo, useMemo } from "react";
import { Link, useParams } from "wouter";
import Lightbox from "@/components/Lightbox";
import { RecommendedReading } from "@/components/RecommendedReading";
import { AlternativesSection } from "@/components/AlternativesSection";
import { ShareSection } from "@/components/ShareSection";
import { getToyAlternatives, alternatives as allAlternatives } from "@/data/alternatives";
import { trackEvent } from "@/lib/analytics";
import { useFavorites } from "@/hooks/useFavorites";
import LikeButton from "@/components/LikeButton";
import ReadingProgress from "@/components/ReadingProgress";
import Breadcrumb from "@/components/Breadcrumb";
import ProductBadge from "@/components/ProductBadge";
import BackToTop from "@/components/BackToTop";
import KitComparisonBanner from "@/components/KitComparisonBanner";
import { AdjacentKitsSection } from "@/components/AdjacentKitsSection";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation";
import KitSubscribePrompt from "@/components/KitSubscribePrompt";
import SameAgeMiniSection from "@/components/SameAgeMiniSection";
import { REFERRAL_CODE, appendLoveveryReferral, getKitPurchaseUrl, getReferralProgramUrl } from "@/lib/referral";

const ToyCard = memo(function ToyCard({
  toy,
  index,
  kitColor,
  kitId,
  kitName,
  onImageClick,
}: {
  toy: Toy;
  index: number;
  kitColor: string;
  kitId: string;
  kitName: string;
  onImageClick?: (index: number) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
  const [userInteracted, setUserInteracted] = useState(false); // Track if user manually clicked
  const { lang, t, convert } = useLanguage();
  const i18n = useI18n();
  const toyImage = getToyImage(kitId, toy.englishName);
  const isDiscontinued = (toy as any).discontinued;
  const isNew = (toy as any).isNew;
  const hasDetails = !!(toy.developmentGoal && toy.parentReview);
  const toyReview = getToyReview(kitId, toy.name);
  const cleaningInfo = getCleaningInfo(kitId, toy.name);
  const toyAlternatives = getToyAlternatives(kitId, toy.englishName);

  const toyName = lang === "cn" ? convert(toy.name) : toy.englishName;
  const howToUse = lang === "en" && toy.howToUseEn ? toy.howToUseEn : convert(toy.howToUse);
  const devGoal = lang === "en" && toy.developmentGoalEn ? toy.developmentGoalEn : convert(toy.developmentGoal || "");
  const parentRev = lang === "en" && toy.parentReviewEn ? toy.parentReviewEn : convert(toy.parentReview || "");
  const category = lang === "en" && toy.categoryEn ? toy.categoryEn : convert(toy.category || "");

  // Handle hover with debounce for desktop only
  const handleMouseEnter = () => {
    if (!hasDetails || userInteracted) return; // Don't auto-expand if user manually interacted
    // Only enable hover on desktop (screen width > 640px)
    if (typeof window !== 'undefined' && window.innerWidth <= 640) return;
    const timeout = setTimeout(() => {
      setExpanded(true);
      
      // Send GA event when expanding to view alternatives
      if (toyAlternatives && toyAlternatives.length > 0) {
        trackEvent("view_alternatives", {
          toy_name: toy.englishName,
          kit_name: kitName,
        });
      }
    }, 250); // 250ms debounce
    setHoverTimeout(timeout);
  };

  const handleMouseLeave = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    // Only enable hover on desktop (screen width > 640px)
    if (typeof window !== 'undefined' && window.innerWidth <= 640) return;
    if (!userInteracted) {
      setExpanded(false); // Only auto-collapse if user hasn't manually interacted
    }
  };

  // Handle click for mobile
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!hasDetails) return;
    setUserInteracted(true); // Mark that user has manually interacted
    const willExpand = !expanded;
    setExpanded(willExpand);
    
    // Track module expand/collapse
    trackEvent(willExpand ? "module_expand" : "module_collapse", {
      module_name: "alternatives",
      toy_name: toy.englishName,
    });
    // Also track view_alternatives when expanding
    if (willExpand && toyAlternatives && toyAlternatives.length > 0) {
      trackEvent("view_alternatives", {
        toy_name: toy.englishName,
        kit_name: kitName,
      });
    }
  };

  return (
    <div
      className={`bg-card rounded-xl sm:rounded-2xl border overflow-hidden hover:shadow-xl hover:shadow-foreground/8 transition-all duration-300 ${
        isDiscontinued ? "border-border opacity-70" : "border-border hover:border-border"
      } hover-expand-card`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Toy Header with Image */}
      <div className="p-4 sm:p-6 pb-3 sm:pb-4">
        <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-5">
          {/* Toy Image */}
          {toyImage ? (
            <div
              className="w-full sm:w-24 md:w-28 aspect-square sm:aspect-square rounded-lg sm:rounded-xl overflow-hidden shrink-0 bg-background border border-accent flex items-center justify-center p-3 sm:p-2 max-w-[200px] mx-auto sm:mx-0 sm:max-w-none cursor-zoom-in hover:border-border hover:shadow-md transition-all"
              onClick={() => onImageClick?.(index)}
            >
              <img
                src={getToyThumbnailUrl(toyImage)}
                alt={`${toy.englishName} - Lovevery ${kitName} Play Kit educational toy`}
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
              style={{ backgroundColor: kitColor }}
            >
              {index + 1}
            </div>
          )}
          <div className="flex-1 min-w-0 w-full">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span
                className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[10px] sm:text-xs font-bold text-white shrink-0"
                style={{ backgroundColor: kitColor }}
              >
                {index + 1}
              </span>
              <h3 className="font-display text-base sm:text-xl text-foreground leading-snug">
                {toyName}
              </h3>
              {isDiscontinued && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-medium bg-accent text-[#A0845C] border border-[#E8D5BF]">
                  <AlertCircle className="w-2.5 h-2.5" />
                  {i18n.kitDetail.discontinued[lang]}
                </span>
              )}
              {isNew && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-medium bg-secondary text-[#4CAF50] border border-border">
                  <Sparkles className="w-2.5 h-2.5" />
                  {i18n.kitDetail.newOnSite[lang]}
                </span>
              )}
            </div>

            <span
              className="inline-block px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium"
              style={{ backgroundColor: kitColor + "15", color: kitColor }}
            >
              {category}
            </span>
          </div>
        </div>
      </div>

      {/* How to Use - Always visible */}
      <div className="px-4 sm:px-6 pb-3 sm:pb-4">
        <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-background">
          <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 text-[#D4A574]" />
          <div>
            <p className="text-[10px] sm:text-xs font-semibold text-[#D4A574] uppercase tracking-wider mb-1 sm:mb-1.5">
              {i18n.kitDetail.howToUse[lang]}
            </p>
            <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">{howToUse}</p>
          </div>
        </div>
      </div>

      {/* Expandable sections */}
      {hasDetails && (
        <>
          <div className="px-4 sm:px-6 pb-2">
            <button
              onClick={handleClick}
              className="w-full flex items-center justify-between py-3 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors border-t border-accent min-h-[44px] mobile-expand-trigger"
            >
              <span>{expanded ? i18n.kitDetail.collapse[lang] : i18n.kitDetail.expand[lang]}</span>
              {expanded ? (
                <ChevronUp className="w-4 h-4 shrink-0 ml-2" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0 ml-2" />
              )}
            </button>
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 space-y-3 sm:space-y-4">
                  {/* Development Goal */}
                  {devGoal && (
                    <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-background">
                      <Target className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 text-primary" />
                      <div>
                        <p className="text-[10px] sm:text-xs font-semibold text-primary uppercase tracking-wider mb-1 sm:mb-1.5">
                          {i18n.kitDetail.devGoal[lang]}
                        </p>
                        <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                          {devGoal}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Pros & Cons Review */}
                  {toyReview && (
                    <div className="rounded-lg sm:rounded-xl border border-border overflow-hidden">
                      {/* Section Header */}
                      <div className="px-3 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-r from-background to-secondary border-b border-border">
                        <p className="text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                          <Star className="w-3.5 h-3.5 text-[#D4A574]" />
                          {i18n.kitDetail.prosConsTitle[lang]}
                        </p>
                      </div>
                      {/* Pros & Cons Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                        {/* Pros */}
                        <div className="p-3 sm:p-4 bg-[#F6FBF6] dark:bg-[#1B2520]">
                          <div className="flex items-center gap-2 mb-2 sm:mb-2.5">
                            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-secondary flex items-center justify-center">
                              <ThumbsUp className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#4CAF50]" />
                            </div>
                            <span className="text-xs sm:text-sm font-semibold text-primary">
                              {i18n.kitDetail.prosTitle[lang]}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed pl-8 sm:pl-9">
                            {lang === "en" && toyReview.prosEn ? toyReview.prosEn : convert(toyReview.pros)}
                          </p>
                        </div>
                        {/* Cons */}
                        <div className="p-3 sm:p-4 bg-background">
                          <div className="flex items-center gap-2 mb-2 sm:mb-2.5">
                            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-background flex items-center justify-center">
                              <ThumbsDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F57C00]" />
                            </div>
                            <span className="text-xs sm:text-sm font-semibold text-[#E65100]">
                              {i18n.kitDetail.consTitle[lang]}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed pl-8 sm:pl-9">
                            {lang === "en" && toyReview.consEn ? toyReview.consEn : convert(toyReview.cons)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Amazon Alternatives */}
                  {toyAlternatives && toyAlternatives.length > 0 ? (
                    <AlternativesSection
                      alternatives={toyAlternatives}
                      toyName={toy.englishName}
                      toyNameCn={toy.name}
                      kitName={kitName}
                    />
                  ) : (
                    <p className="text-xs text-muted-foreground/70 text-center py-2">
                      {t("暂无平替推荐", "No alternatives yet")}
                    </p>
                  )}

                  {/* Cleaning Guide */}
                  {cleaningInfo && (
                    <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-[#F0F4F8] dark:bg-[#1C2530]">
                      <Droplets className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 text-[#5B9BD5]" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1.5 sm:mb-2">
                          <p className="text-[10px] sm:text-xs font-semibold text-[#5B9BD5] uppercase tracking-wider">
                            {i18n.kitDetail.cleaningTitle[lang]}
                          </p>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium bg-[#E3EDF7] text-[#3D6B99] border border-[#C5D9ED] dark:bg-[#2A3A4D] dark:text-[#A8C8E8] dark:border-[#3A4A5C]">
                            {lang === "cn" ? convert(cleaningInfo.materialCn) : cleaningInfo.materialEn}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                          {lang === "cn" ? convert(cleaningInfo.cleaningCn) : cleaningInfo.cleaningEn}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
});

/* Referral Module */
function ReferralCard({ kitId, kitColor }: { kitId: string; kitColor: string }) {
  const { lang, t } = useLanguage();
  const i18n = useI18n();
  const purchaseUrl = getKitPurchaseUrl(kitId);
  const referralUrl = getReferralProgramUrl();

  return (
    <div className="bg-card rounded-2xl sm:rounded-3xl border border-border p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
        <div
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: kitColor + "12" }}
        >
          <Gift className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: kitColor }} />
        </div>

        <div className="flex-1">
          <h3 className="font-display text-xl sm:text-2xl text-foreground mb-3">
            {i18n.referral.title[lang]}
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
            {i18n.referral.desc[lang]}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={purchaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground hover:shadow-lg hover:shadow-foreground/20 transition-all duration-300 active:scale-[0.98] min-h-[48px]"
              onClick={() => {
                trackEvent("lovevery_referral_click", {
                  kit_name: kitId,
                  kit_id: kitId,
                  page_url: typeof window !== "undefined" ? window.location.href : "",
                  link_type: "buy_kit_button"
                });
              }}
            >
              <Heart className="w-4 h-4" />
              {i18n.referral.buyKit[lang]}
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
            <a
              href={referralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card text-card-foreground rounded-full text-sm font-medium border border-border hover:bg-secondary transition-all duration-300 active:scale-[0.98] min-h-[48px]"
              onClick={() => {
                trackEvent("lovevery_referral_click", {
                  kit_name: kitId,
                  kit_id: kitId,
                  page_url: typeof window !== "undefined" ? window.location.href : "",
                  link_type: "learn_referral_button"
                });
              }}
            >
              {i18n.referral.learnReferral[lang]}
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>

          <p className="text-[10px] sm:text-xs text-[#B0A89E] mt-4">
            {t(`推荐码：${REFERRAL_CODE} · `, `Referral code: ${REFERRAL_CODE} · `)}
            {i18n.referral.disclaimer[lang]}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function KitDetail() {
  const params = useParams<{ id: string }>();
  const kit = getKitById(params.id || "");
  const { lang, t, convert } = useLanguage();
  const i18n = useI18n();
  const { isFavorite, toggleFavorite, getLikeCount } = useFavorites();

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // SEO data for this kit
  const seoData = kit ? getKitSeoData(kit.id) : undefined;

  // Get alternatives data for structured data
  const kitAlternatives = useMemo(() => {
    if (!kit) return [];
    const kitAlt = allAlternatives.find((k) => k.kitId === kit.id);
    return kitAlt?.toys || [];
  }, [kit]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (kit) {
      // Apply comprehensive SEO tags
      const metaTitle = lang === "cn" && seoData?.metaTitleCn
        ? seoData.metaTitleCn
        : seoData?.metaTitleEn || `${kit.name} | Lovevery Fans`;
      const metaDesc = lang === "cn" && seoData?.metaDescriptionCn
        ? seoData.metaDescriptionCn
        : seoData?.metaDescriptionEn || `${kit.name} Play Kit guide with parent reviews and affordable Amazon alternatives.`;

      applyKitPageSeo({
        kitId: kit.id,
        kitName: kit.name,
        ageRange: kit.ageRange,
        ageRangeEn: kit.ageRangeEn || kit.ageRange,
        description: kit.description,
        descriptionEn: kit.descriptionEn || kit.description,
        metaTitle: metaTitle,
        metaDescription: metaDesc,
        toyCount: kit.toys.filter((t) => !(t as any).discontinued).length,
        stage: kit.stage,
        color: kit.color,
        toys: kit.toys.filter((t) => !(t as any).discontinued).map((t) => ({
          name: t.name,
          englishName: t.englishName,
          category: t.categoryEn || t.category,
        })),
        alternatives: kitAlternatives.map((ta) => ({
          toyName: ta.toyName,
          alternatives: ta.alternatives.map((a) => ({
            name: a.name,
            price: a.price,
            rating: a.rating,
            reviewCount: a.reviewCount,
            amazonUrl: a.amazonUrl,
            imageUrl: a.imageUrl,
          })),
        })),
      });

      // Send Google Analytics event for kit view
      trackEvent("view_kit", {
        kit_name: kit.name,
        kit_id: kit.id,
      });
    }
    return () => {
      cleanupKitPageSeo();
    };
  }, [params.id, kit, lang, seoData, kitAlternatives]);

  if (!kit) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="font-display text-2xl sm:text-3xl text-foreground mb-4">
            {i18n.kitDetail.notFound[lang]}
          </h1>
          <Link href="/">
            <span className="text-primary hover:underline">{i18n.kitDetail.backHome[lang]}</span>
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = kits.findIndex((k) => k.id === kit.id);
  const prevKit = currentIndex > 0 ? kits[currentIndex - 1] : null;
  const nextKit = currentIndex < kits.length - 1 ? kits[currentIndex + 1] : null;

  // Mobile swipe navigation between kits
  const { ref: swipeRef } = useSwipeNavigation({
    onSwipeLeft: nextKit ? () => { window.location.href = `/kit/${nextKit.id}/`; } : undefined,
    onSwipeRight: prevKit ? () => { window.location.href = `/kit/${prevKit.id}/`; } : undefined,
    enabled: typeof window !== "undefined" && window.innerWidth < 768,
  });
  const heroImage = getKitHeroImage(kit.id);

  const categories = Array.from(
    new Set(
      kit.toys
        .filter((t) => !(t as any).discontinued)
        .flatMap((t) => {
          const cat = lang === "en" && t.categoryEn ? t.categoryEn : t.category;
          return cat.split("/");
        })
        .filter((c) => c !== "官网新增" && c !== "New")
    )
  );

  const activeToys = kit.toys.filter((t) => !(t as any).discontinued);
  const discontinuedToys = kit.toys.filter((t) => (t as any).discontinued);

  const kitDescription = lang === "en" && kit.descriptionEn ? kit.descriptionEn : convert(kit.description);
  const kitAgeRange = lang === "en" && kit.ageRangeEn ? kit.ageRangeEn : convert(kit.ageRange);
  const kitStageLabel = lang === "en" && kit.stageLabelEn ? kit.stageLabelEn : convert(kit.stageLabel);

  // Lightbox handlers
  const allToyImages = getKitToyImages(kit.id);
  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);
  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);
  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => (prev + 1) % allToyImages.length);
  }, [allToyImages.length]);
  const prevImage = useCallback(() => {
    setLightboxIndex((prev) => (prev - 1 + allToyImages.length) % allToyImages.length);
  }, [allToyImages.length]);

  return (
    <>
    <div
      className="min-h-screen bg-background"
      ref={swipeRef as React.RefObject<HTMLDivElement>}
      aria-label={`${kit.name} Play Kit detail. Swipe left or right to navigate between kits.`}
    >
      {/* Reading Progress Bar */}
      <ReadingProgress color={kit.color} />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/70 shadow-sm shadow-foreground/3">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <Link href="/">
              <span className="group flex items-center gap-1.5 sm:gap-2 text-muted-foreground hover:text-foreground transition-colors min-h-[44px] items-center">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-xs sm:text-sm font-medium">{i18n.kitDetail.backToAll[lang]}</span>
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

      {/* Breadcrumb */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-3">
        <Breadcrumb
          items={[
            { label: kitStageLabel, href: `/#stage-${kit.stage}` },
            { label: kit.name },
          ]}
        />
      </div>

      {/* Kit Header with Hero Image */}
      <section className="relative overflow-hidden">
        <div
          className="h-1 sm:h-1.5 w-full"
          style={{ background: `linear-gradient(90deg, ${kit.color}, ${kit.color}88, ${kit.color}44)` }}
        />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none z-0"
          style={{
            backgroundImage: `radial-gradient(circle at 15% 25%, ${kit.color} 0%, transparent 35%), radial-gradient(circle at 85% 75%, ${kit.color} 0%, transparent 35%), radial-gradient(circle at 50% 50%, ${kit.color} 0%, transparent 50%)`,
          }}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 relative z-10">
          {heroImage && (
            <div className="md:hidden mb-6 flex justify-center">
              <div className="relative w-48 sm:w-56 aspect-square rounded-2xl overflow-hidden bg-background border border-border shadow-lg shadow-foreground/5 p-3">
                <ProductBadge
                  addedAt={kit.addedAt}
                  priceDropFrom={kit.priceDropFrom}
                  price={kit.price}
                  className="absolute top-2 left-2 z-10"
                />
                <img
                  src={getKitHeroOptimizedUrl(heroImage)}
                  alt={`${kit.name} Play Kit - Lovevery alternatives and affordable dupes for ${kit.ageRangeEn || kit.ageRange}`}
                  className="w-full h-full object-contain"
                  width={576}
                  height={576}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          )}

          <div className="grid md:grid-cols-[1fr_auto] gap-6 sm:gap-8 items-start">
            <div>
              <div
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6 border"
                style={{ backgroundColor: kit.color + "12", color: kit.color, borderColor: kit.color + "25" }}
              >
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {kitStageLabel} · {kitAgeRange}
              </div>

              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight leading-[1.1]">
                  {kit.name}
                </h1>
                <div className="shrink-0 mt-2 sm:mt-3">
                  <LikeButton
                    kitId={kit.id}
                    isLiked={isFavorite(kit.id)}
                    likeCount={getLikeCount(kit.id)}
                    onToggle={toggleFavorite}
                    variant="full"
                    color={kit.color}
                  />
                </div>
              </div>

              <p className="text-base sm:text-lg md:text-xl text-foreground leading-relaxed max-w-3xl">
                {kitDescription}
              </p>

              {/* SEO Description - Natural language text for search engines */}
              {seoData && (
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl mt-3 sm:mt-4 opacity-90">
                  {lang === "cn" ? convert(seoData.seoDescriptionCn) : seoData.seoDescriptionEn}
                </p>
              )}

              {/* Official price line — honest purchase-type labeling (verified 2026-09-16) */}
              <p className="text-sm sm:text-base text-muted-foreground mt-4 sm:mt-5">
                {kit.purchaseType === "subscription-only" ? (
                  <>
                    <span className="font-semibold text-foreground">${kit.price}</span>
                    {t(" 订阅价", " subscription price")}
                    <span className="text-xs opacity-80">
                      {t("（官网仅提供订阅购买）", " (subscription only on lovevery.com)")}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-semibold text-foreground">${kit.price}</span>
                    {t(" 单盒", " single kit")}
                    {kit.subscriptionPrice && (
                      <span className="text-xs opacity-80">
                        {t(` · 订阅 $${kit.subscriptionPrice}/盒`, ` · subscribe $${kit.subscriptionPrice}/kit`)}
                      </span>
                    )}
                  </>
                )}
              </p>

              {/* View on Lovevery Official Site Button */}
              {kit.officialUrl && (
                <div className="mt-5 sm:mt-6">
                  <a
                    href={appendLoveveryReferral(
                      kit.officialUrl || "https://lovevery.com/products/the-play-kits",
                      `kit_${kit.id.toLowerCase().replace(/\s+/g, '_')}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent("lovevery_referral_click", {
                        kit_name: kit.id,
                        kit_id: kit.id,
                        page_url: typeof window !== "undefined" ? window.location.href : "",
                        link_type: "kit_header"
                      });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-sm font-medium border-2 transition-all hover:shadow-md active:scale-[0.98] group"
                    style={{
                      borderColor: kit.color,
                      color: kit.color,
                      backgroundColor: kit.color + "08",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = kit.color;
                      e.currentTarget.style.color = "#FFFFFF";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = kit.color + "08";
                      e.currentTarget.style.color = kit.color;
                    }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    {i18n.kitDetail.viewOnLovevery[lang]}
                  </a>
                  {/* Subtle referral hint */}
                  <p className="mt-2 flex items-center justify-start gap-1.5 text-[10px] sm:text-xs text-muted-foreground/60 opacity-70">
                    <Heart className="w-3 h-3 text-[#D4A574]/50" />
                    <span>
                      {t("通过此链接购买可享折扣，同时支持本站运营", "Using this link supports our site & gives you a discount")}
                    </span>
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-10 mt-6 sm:mt-10 pt-6 sm:pt-8 border-t border-border/80">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: kit.color + "15" }}
                  >
                    <Puzzle className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: kit.color }} />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-['Manrope'] text-foreground">
                      {activeToys.length}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">{i18n.kitDetail.toyCount[lang]}</p>
                  </div>
                </div>
                <div className="w-px h-8 sm:h-10 bg-border hidden sm:block" />
                <div className="flex items-center gap-2 sm:gap-3">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: kit.color + "15" }}
                  >
                    <Star className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: kit.color }} />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-['Manrope'] text-foreground">
                      {kitAgeRange}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">{i18n.kitDetail.ageLabel[lang]}</p>
                  </div>
                </div>
                <div className="w-px h-8 sm:h-10 bg-border hidden sm:block" />
                <div className="w-full sm:w-auto mt-2 sm:mt-0">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {categories.map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium"
                        style={{ backgroundColor: kit.color + "12", color: kit.color }}
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-1.5 sm:mt-2">{i18n.kitDetail.devAreas[lang]}</p>
                </div>
              </div>

              {/* Inline Subscribe Prompt */}
              <KitSubscribePrompt kitId={kit.id} kitColor={kit.color} />
            </div>

            {heroImage && (
              <div className="hidden md:block w-56 lg:w-72 shrink-0">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-background border border-border shadow-xl shadow-foreground/8 ring-1 ring-black/5 p-4 hover:shadow-2xl transition-shadow duration-500">
                  <ProductBadge
                    addedAt={kit.addedAt}
                    priceDropFrom={kit.priceDropFrom}
                    price={kit.price}
                    className="absolute top-2 left-2 z-10"
                  />
                  <img
                    src={getKitHeroOptimizedUrl(heroImage)}
                    alt={`${kit.name} Play Kit overview - toys and Amazon alternatives for ${kit.ageRangeEn || kit.ageRange}`}
                    className="w-full h-full object-contain"
                    loading="lazy"
                    width={576}
                    height={576}
                    decoding="async"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Toys List */}
      <section className="pb-6 sm:pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-10">
            <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
              <div
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: kit.color + "15" }}
              >
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" style={{ color: kit.color }} />
              </div>
              <h2 className="font-['Manrope'] text-xl sm:text-2xl md:text-3xl text-foreground">
                {i18n.kitDetail.toyList[lang]}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground ml-9 sm:ml-11">
              {i18n.kitDetail.toyListDesc[lang]}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-5">
            {kit.toys
              .filter((t) => !(t as any).discontinued)
              .map((toy, idx) => {
                const originalIndex = kit.toys.indexOf(toy);
                return (
                  <ToyCard
                    key={toy.englishName + idx}
                    toy={toy}
                    index={originalIndex}
                    kitColor={kit.color}
                    kitId={kit.id}
                    kitName={kit.name}
                    onImageClick={openLightbox}
                  />
                );
              })}
          </div>

          {discontinuedToys.length > 0 && (
            <div className="mt-8 sm:mt-12">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center bg-accent">
                  <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A0845C]" />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg text-muted-foreground">
                    {i18n.kitDetail.oldToys[lang]}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-[#B0A89E]">
                    {i18n.kitDetail.oldToysDesc[lang]}
                  </p>
                </div>
              </div>
              <div className="space-y-3 sm:space-y-5">
                {discontinuedToys.map((toy, idx) => {
                  const originalIndex = kit.toys.indexOf(toy);
                  return (
                    <ToyCard
                      key={toy.englishName + idx}
                      toy={toy}
                      index={originalIndex}
                      kitColor={kit.color}
                      kitId={kit.id}
                      kitName={kit.name}
                      onImageClick={openLightbox}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Recommended Reading */}
      <RecommendedReading kitId={kit.id} kitColor={kit.color} />

      {/* Savings Calculator */}
      {kitAlternatives.length > 0 && (() => {
        const allKitAlts = kitAlternatives.flatMap((ta) => ta.alternatives);
        return allKitAlts.length > 0 ? (
          <section className="pb-6 sm:pb-8">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <SavingsCalculator
                alternatives={allKitAlts}
                kitName={kit.name}
                kitId={kit.id}
                kitPrice={kit.price ?? 80}
                kitPurchaseType={kit.purchaseType ?? "single"}
              />
            </div>
          </section>
        ) : null;
      })()}
      {/* Referral Module */}
      <section className="pb-10 sm:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
          <ReferralCard kitId={kit.id} kitColor={kit.color} />
        </div>
      </section>

      {/* Same-age Mini Kits — lighter one-time alternative */}
      <SameAgeMiniSection playKitId={kit.id} playKitName={kit.name} />

      {/* Navigation between kits */}
      <section className="border-t border-border bg-gradient-to-b from-white to-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <p className="text-center text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 font-medium">{i18n.kitDetail.exploreMore[lang]}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {prevKit ? (
              <Link href={`/kit/${prevKit.id}/`}>
                <div className="group p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-border hover:border-border bg-card hover:shadow-lg hover:shadow-foreground/5 transition-all duration-300 cursor-pointer active:scale-[0.98] min-h-[44px]">
                  <p className="text-[10px] sm:text-xs text-muted-foreground mb-1.5 sm:mb-2 flex items-center gap-1">
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
                    {i18n.kitDetail.prevKit[lang]}
                  </p>
                  <p className="font-display text-base sm:text-lg text-foreground group-hover:text-foreground transition-colors">
                    {prevKit.name}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">
                    {lang === "en" && prevKit.ageRangeEn ? prevKit.ageRangeEn : prevKit.ageRange}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {nextKit ? (
              <Link href={`/kit/${nextKit.id}/`}>
                <div className="group p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-border hover:border-border bg-card hover:shadow-lg hover:shadow-foreground/5 transition-all duration-300 text-right cursor-pointer active:scale-[0.98] min-h-[44px]">
                  <p className="text-[10px] sm:text-xs text-muted-foreground mb-1.5 sm:mb-2 flex items-center justify-end gap-1">
                    {i18n.kitDetail.nextKit[lang]}
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </p>
                  <p className="font-display text-base sm:text-lg text-foreground group-hover:text-foreground transition-colors">
                    {nextKit.name}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">
                    {lang === "en" && nextKit.ageRangeEn ? nextKit.ageRangeEn : nextKit.ageRange}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
          </div>
        </div>
      </section>

      {/* Adjacent Age Groups — Internal Linking Network */}
      <section className="border-t border-border/60 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdjacentKitsSection currentKitId={kit.id} />
        </div>
      </section>

      {/* Kit Comparison */}
      <section className="pb-6 sm:pb-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <KitComparisonBanner currentKitId={kit.id} />
        </div>
      </section>

      {/* Share — elegant, subtle */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-border/60">
          <ShareSection />
        </div>
      </div>

      {/* Back to Top */}
      <BackToTop />

      {/* Footer */}
      <Footer />
    </div>
    {lightboxOpen && allToyImages.length > 0 && (
      <Lightbox
        images={allToyImages}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    )}
    </>
  );
}
