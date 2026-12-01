/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  ChevronDown,
  ExternalLink,
  Star,
  BookOpen,
  Compass,
  ShieldCheck,
  Mail,
  Globe,
  Check,
  AlertCircle,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import {
  SITE_CONTENT,
  Language,
  PHONE_NUMBER_DISPLAY,
  PHONE_NUMBER_TEL,
  GOOGLE_MAPS_URL,
  FACEBOOK_URL,
  EMAIL_ADDRESS,
  buildWhatsAppLink,
} from './data/content';

const HERO_PORTRAIT_PATH = '/assets/aistudio/image_d02f0e9e.png';
const PROFILE_PORTRAIT_NAVY_PATH = '/assets/aistudio/image_8a66f0af.png';
const LECTURE_SEMINAR_PATH = '/assets/aistudio/image_b98a137d.png';
const CREATOLOGY_IMAGE_PATH = '/src/assets/images/creatology_cognitive_hub_1794240144396.jpg';
const BOOKS_IMAGE_PATH = '/src/assets/images/book_trauma_cbt_cover_1794240144308.jpg';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
}

function ResilientImage({ src, alt, className = '', fallbackLabel }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E9F0EC] via-[#F2F6F4] to-[#E2EBE6] dark:from-[#13221D] dark:via-[#182A24] dark:to-[#0D1714] text-[#2D5A4C] dark:text-[#68B69E] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-10 h-10 mb-3 opacity-75" />
        <p className="text-sm font-semibold max-w-xs text-[#1A2E26] dark:text-[#ECF3F0]">
          {fallbackLabel}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

const THEME_STORAGE_KEY = 'mostafa_elazab_theme';

function getInitialDarkTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Fallback to DOM or matchMedia if storage is restricted
  }
  if (document.documentElement.classList.contains('dark')) {
    return true;
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return true;
  }
  return false;
}

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('ar');
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkTheme);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');
  const [activeHeroPhotoIndex, setActiveHeroPhotoIndex] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const content = SITE_CONTENT[currentLang];
  const isRtl = currentLang === 'ar';

  const practitionerPhotos = [
    {
      src: HERO_PORTRAIT_PATH,
      title: isRtl
        ? 'أ. مصطفى أحمد العزب — أخصائي نفسي وباحث في علم النفس المعرفي'
        : 'Mostafa Ahmed Elazab — Psychologist & Cognitive Psychology Researcher',
      subtitle: isRtl
        ? 'مؤسس مركز Creatology للاستشارات النفسية وتنمية التفكير الإبداعي'
        : 'Founder of Creatology Center for Psychological Consultation & Creativity',
      tag: isRtl ? 'البروفايل المهني' : 'Clinical Profile',
      objectPos: 'object-top',
    },
    {
      src: PROFILE_PORTRAIT_NAVY_PATH,
      title: isRtl
        ? 'حضور إنساني هادئ ومساحة آمنة للاستشارات النفسية'
        : 'Empathetic Clinical Presence & Confidential Therapeutic Space',
      subtitle: isRtl
        ? '+7 سنوات من الممارسة النفسية والتقييم الإكلينيكي والنيوروسيكولوجي'
        : '7+ Years of Clinical Practice, Assessment & Counseling',
      tag: isRtl ? 'الممارسة الإكلينيكية' : 'Clinical Practice',
      objectPos: 'object-top',
    },
    {
      src: LECTURE_SEMINAR_PATH,
      title: isRtl
        ? 'المحاضر مصطفى العزب — الندوات العلمية والتدريب المؤسسي'
        : 'Lecturer Mostafa Elazab — Academic Seminars & Institutional Workshops',
      subtitle: isRtl
        ? 'تقديم المحاضرات التخصصية وبرامج تدريب الكوادر التعليمية والتربوية'
        : 'Delivering Specialized Psychology Lectures & Educator Training Programs',
      tag: isRtl ? 'المحاضرات والتدريب' : 'Lectures & Seminars',
      objectPos: 'object-center',
    },
  ];

  useEffect(() => {
    const htmlEl = document.documentElement;
    htmlEl.lang = currentLang;
    htmlEl.dir = isRtl ? 'rtl' : 'ltr';
    document.title =
      currentLang === 'ar'
        ? 'مصطفى العزب | أخصائي نفسي وباحث في علم النفس المعرفي — Mostafa Elazab'
        : 'Mostafa Elazab | Psychologist & Cognitive Psychology Researcher — مصطفى العزب';
  }, [currentLang, isRtl]);

  useEffect(() => {
    const htmlEl = document.documentElement;
    if (isDark) {
      htmlEl.classList.add('dark');
      htmlEl.style.colorScheme = 'dark';
    } else {
      htmlEl.classList.remove('dark');
      htmlEl.style.colorScheme = 'light';
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }, [isDark]);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY && (e.newValue === 'dark' || e.newValue === 'light')) {
        setIsDark(e.newValue === 'dark');
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    const sectionIds = ['about', 'services', 'reviews', 'creatology', 'policies'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleLanguage = () => {
    setCurrentLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const toggleTheme = () => {
    const htmlEl = document.documentElement;
    htmlEl.classList.add('theme-transition');
    setIsDark((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
    window.setTimeout(() => {
      htmlEl.classList.remove('theme-transition');
    }, 380);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  const activeHeroPhoto = practitionerPhotos[activeHeroPhotoIndex] || practitionerPhotos[0];

  const navItems = [
    { id: 'about', label: content.nav.about },
    { id: 'services', label: content.nav.services },
    { id: 'reviews', label: content.nav.reviews },
    { id: 'creatology', label: content.nav.creatology },
    { id: 'policies', label: content.nav.policies },
  ];

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F8FAF9] dark:bg-[#0D1714] text-[#1A2E26] dark:text-[#ECF3F0] flex flex-col pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
      {/* Top Navigation Bar — Responsive 3-Zone Contract */}
      <header className="sticky top-0 z-40 w-full bg-[#F8FAF9]/95 dark:bg-[#0D1714]/95 backdrop-blur-md border-b border-[#E2EBE6] dark:border-[#213830]">
        <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#1A2E26] dark:text-[#ECF3F0] hover:text-[#2D5A4C] dark:hover:text-[#68B69E] transition-colors whitespace-nowrap truncate min-w-0 focus-visible:outline-2 focus-visible:outline-[#2D5A4C]"
          >
            <span className="sm:hidden">{content.meta.brandFull}</span>
            <span className="hidden sm:inline">{content.meta.brandName}</span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links (Desktop) */}
          <nav
            aria-label={isRtl ? 'التنقل الرئيسي' : 'Main Navigation'}
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-[#52665E] dark:text-[#9EB5AC]"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#2D5A4C] dark:border-[#68B69E] text-[#1A2E26] dark:text-[#ECF3F0] font-semibold'
                      : 'border-transparent hover:text-[#1A2E26] dark:hover:text-[#ECF3F0] hover:border-[#C5D6CD] dark:hover:border-[#34574B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile/Tablet Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={buildWhatsAppLink(currentLang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2D5A4C] hover:bg-[#23473C] dark:bg-[#3B7664] dark:hover:bg-[#498D78] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A4C]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span className="sm:hidden">{isRtl ? 'حجز واتساب' : 'Book'}</span>
              <span className="hidden sm:inline">{content.hero.primaryCta}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen
                  ? isRtl
                    ? 'إغلاق القائمة'
                    : 'Close menu'
                  : isRtl
                  ? 'فتح قائمة التنقل'
                  : 'Open navigation menu'
              }
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2EBE6] dark:border-[#213830] bg-white dark:bg-[#13221D] text-[#1A2E26] dark:text-[#ECF3F0] hover:border-[#2D5A4C] dark:hover:border-[#68B69E] transition-colors cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Collapsible Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label={isRtl ? 'قائمة التنقل للهاتف' : 'Mobile Navigation'}
            className="lg:hidden border-t border-[#E2EBE6] dark:border-[#213830] bg-[#F8FAF9] dark:bg-[#0D1714] px-4 sm:px-6 py-3"
          >
            <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E9F0EC] dark:bg-[#182A24] text-[#1A2E26] dark:text-[#ECF3F0] font-semibold'
                        : 'text-[#52665E] dark:text-[#9EB5AC] hover:bg-[#F1F5F3] dark:hover:bg-[#13221D] hover:text-[#1A2E26] dark:hover:text-[#ECF3F0]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1 w-full">
        {/* Utility Language, Theme Switcher & Quick Contact Strip */}
        <div className="bg-[#F1F5F3] dark:bg-[#13221D] border-b border-[#E2EBE6] dark:border-[#213830]">
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-2.5 sm:gap-4 text-xs sm:text-sm text-[#52665E] dark:text-[#9EB5AC]">
            <div className="font-medium text-[#1A2E26] dark:text-[#ECF3F0] leading-snug">
              <span>{content.meta.strictTitle}</span>
            </div>

            <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:gap-3">
              <a
                href={PHONE_NUMBER_TEL}
                className="inline-flex items-center gap-1.5 text-[#1A2E26] dark:text-[#ECF3F0] hover:text-[#2D5A4C] dark:hover:text-[#68B69E] font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 text-[#2D5A4C] dark:text-[#68B69E]" />
                <span>{content.meta.directCallLabel}:</span>
                <span dir="ltr">{PHONE_NUMBER_DISPLAY}</span>
              </a>

              <span aria-hidden="true" className="hidden sm:inline text-[#C5D6CD] dark:text-[#34574B]">
                ·
              </span>

              <div className="flex items-center gap-2 shrink-0">

              {/* Tactile Interactive Theme Switcher Button (Light / Dark) */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={isDark}
                aria-label={
                  isDark
                    ? isRtl
                      ? 'تفعيل الوضع الفاتح'
                      : 'Activate Light Mode'
                    : isRtl
                    ? 'تفعيل الوضع الداكن'
                    : 'Activate Dark Mode'
                }
                title={
                  isDark
                    ? isRtl
                      ? 'الوضع الحالي: داكن — اضغط للتبديل إلى الوضع الفاتح'
                      : 'Current: Dark Mode — Click to switch to Light Mode'
                    : isRtl
                    ? 'الوضع الحالي: فاتح — اضغط للتبديل إلى الوضع الداكن'
                    : 'Current: Light Mode — Click to switch to Dark Mode'
                }
                className="group inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white dark:bg-[#182A24] border border-[#E2EBE6] dark:border-[#213830] text-[#1A2E26] dark:text-[#ECF3F0] hover:border-[#2D5A4C] dark:hover:border-[#68B69E] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2D5A4C]"
              >
                <span className="relative flex items-center justify-center w-4 h-4">
                  <Sun
                    className={`w-3.5 h-3.5 text-[#D4A373] dark:text-[#DFB387] transition-all duration-300 ${
                      isDark
                        ? 'opacity-100 rotate-0 scale-100'
                        : 'opacity-0 -rotate-90 scale-75 absolute'
                    }`}
                  />
                  <Moon
                    className={`w-3.5 h-3.5 text-[#2D5A4C] dark:text-[#68B69E] transition-all duration-300 ${
                      !isDark
                        ? 'opacity-100 rotate-0 scale-100'
                        : 'opacity-0 rotate-90 scale-75 absolute'
                    }`}
                  />
                </span>
                <span>
                  {isDark
                    ? isRtl
                      ? 'الوضع الفاتح'
                      : 'Light Mode'
                    : isRtl
                    ? 'الوضع الداكن'
                    : 'Dark Mode'}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center w-7 h-4 p-0.5 rounded-full bg-[#E2EBE6] dark:bg-[#2D5A4C] transition-colors duration-200"
                >
                  <span
                    className={`w-3 h-3 rounded-full bg-[#2D5A4C] dark:bg-[#ECF3F0] transition-transform duration-200 ${
                      isDark
                        ? isRtl
                          ? '-translate-x-3'
                          : 'translate-x-3'
                        : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>

              {/* Language Switcher Button (AR / EN) */}
              <button
                type="button"
                onClick={toggleLanguage}
                aria-label={isRtl ? 'Switch language to English' : 'تغيير اللغة إلى العربية'}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-white dark:bg-[#182A24] border border-[#E2EBE6] dark:border-[#213830] text-[#1A2E26] dark:text-[#ECF3F0] hover:border-[#2D5A4C] dark:hover:border-[#68B69E] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2D5A4C]"
              >
                <Globe className="w-3.5 h-3.5 text-[#2D5A4C] dark:text-[#68B69E]" />
                <span className="sm:hidden">{isRtl ? 'EN' : 'AR'}</span>
                <span className="hidden sm:inline">{isRtl ? 'English (EN)' : 'العربية (AR)'}</span>
              </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section: High Trust & Dual Conversion */}
        <section className="py-10 sm:py-14 lg:py-20 border-b border-[#E2EBE6] dark:border-[#213830]">
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* 2-Column Balanced Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
              {/* Typographic Hierarchy Column */}
              <div className="lg:col-span-7 flex flex-col justify-center min-w-0">
                <p className="text-xs sm:text-sm lg:text-base font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-3 leading-relaxed">
                  {content.hero.name} · {content.hero.kicker}
                </p>

                <h1
                  className="text-[1.85rem] sm:text-[2.5rem] lg:text-[3.15rem] xl:text-[3.4rem] font-bold text-[#1A2E26] dark:text-[#ECF3F0] leading-[1.22] tracking-tight mb-5 sm:mb-6 max-w-2xl"
                  style={{ textWrap: 'balance' }}
                >
                  {content.hero.headline}
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-[#52665E] dark:text-[#9EB5AC] leading-[1.75] mb-7 sm:mb-8 max-w-[65ch]">
                  {content.hero.lead}
                </p>

                {/* Conversion CTA Pair */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-6">
                  <a
                    href={buildWhatsAppLink(currentLang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2D5A4C] hover:bg-[#23473C] dark:bg-[#3B7664] dark:hover:bg-[#498D78] rounded-xl shadow-sm transition-colors text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A4C]"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>{content.hero.primaryCta}</span>
                  </a>

                  <a
                    href={PHONE_NUMBER_TEL}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1A2E26] dark:text-[#ECF3F0] bg-white dark:bg-[#13221D] hover:bg-[#F1F5F3] dark:hover:bg-[#182A24] border border-[#E2EBE6] dark:border-[#213830] rounded-xl transition-colors text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A4C]"
                  >
                    <Phone className="w-4 h-4 text-[#2D5A4C] dark:text-[#68B69E] shrink-0" />
                    <span>{content.hero.secondaryCta}</span>
                    <span dir="ltr" className="text-xs text-[#52665E] dark:text-[#9EB5AC] tabular-nums">
                      ({PHONE_NUMBER_DISPLAY})
                    </span>
                  </a>
                </div>

                {/* Unboxed Metadata Trust Line */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#52665E] dark:text-[#9EB5AC]">
                  <span className="font-semibold text-[#1A2E26] dark:text-[#ECF3F0] tabular-nums">
                    4.9 ★ Google Maps
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{content.reviewsSection.totalReviewsCount}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isRtl
                      ? 'الدقي · المهندسين · حدائق الأهرام · أونلاين'
                      : 'Dokki · Mohandessin · Hadayek El-Ahram · Online'}
                  </span>
                </div>
              </div>

              {/* Practitioner Portrait Showcase Column */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-3 w-full max-w-xl mx-auto lg:max-w-none min-w-0">
                <div className="relative flex-1 rounded-2xl overflow-hidden border border-[#E2EBE6] dark:border-[#213830] bg-white dark:bg-[#13221D] shadow-[0_4px_20px_-2px_rgba(47,93,80,0.05)] aspect-[4/4.4] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[430px] max-h-[520px]">
                  <ResilientImage
                    src={activeHeroPhoto.src}
                    alt={activeHeroPhoto.title}
                    fallbackLabel={activeHeroPhoto.title}
                    className={`w-full h-full object-cover ${activeHeroPhoto.objectPos}`}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 sm:p-6">
                    <p className="text-sm sm:text-base font-bold text-white leading-snug mb-1">
                      {activeHeroPhoto.title}
                    </p>
                    <p className="text-xs text-white/85 leading-relaxed">
                      {activeHeroPhoto.subtitle}
                    </p>
                  </div>
                </div>

                {/* Interactive Segmented Photo Switcher */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 p-1.5 bg-white dark:bg-[#13221D] rounded-xl border border-[#E2EBE6] dark:border-[#213830]">
                  {practitionerPhotos.map((photo, idx) => {
                    const isSelected = activeHeroPhotoIndex === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveHeroPhotoIndex(idx)}
                        className={`flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1.5 sm:gap-2 p-2 sm:p-1.5 rounded-lg text-center sm:text-start transition-colors cursor-pointer min-w-0 ${
                          isSelected
                            ? 'bg-[#E9F0EC] dark:bg-[#213830] text-[#1A2E26] dark:text-[#ECF3F0] font-semibold'
                            : 'text-[#52665E] dark:text-[#9EB5AC] hover:bg-[#F8FAF9] dark:hover:bg-[#182A24] hover:text-[#1A2E26] dark:hover:text-[#ECF3F0]'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.tag}
                          className="w-9 h-9 rounded-md object-cover object-top shrink-0 border border-[#E2EBE6] dark:border-[#213830]"
                        />
                        <span className="text-[11px] sm:text-xs leading-tight line-clamp-2 sm:truncate w-full">
                          {photo.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Credentials Row Below Hero Split */}
            <div className="mt-12 pt-10 border-t border-[#E2EBE6] dark:border-[#213830] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.hero.credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="calm-card rounded-xl p-5 flex flex-col justify-between"
                >
                  <div className="text-xs font-semibold text-[#2D5A4C] dark:text-[#68B69E] tabular-nums mb-2">
                    0{idx + 1}.
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-1 leading-snug">
                      {cred.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                      {cred.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Clinical Philosophy Section + 3-Photo Practitioner Gallery */}
        <section
          id="about"
          className="py-12 sm:py-16 lg:py-20 border-b border-[#E2EBE6] dark:border-[#213830] bg-white dark:bg-[#111E1A] transition-colors duration-200"
        >
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start mb-12 sm:mb-14">
              <div className="lg:col-span-7 min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-2">
                  {content.about.kicker}
                </p>
                <h2
                  className="text-2xl sm:text-[2rem] font-bold text-[#1A2E26] dark:text-[#ECF3F0] leading-tight mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  {content.about.title}
                </h2>
                <p className="text-sm font-semibold text-[#52665E] dark:text-[#9EB5AC] pb-5 mb-6 border-b border-[#E2EBE6] dark:border-[#213830]">
                  {content.about.summary}
                </p>

                <div className="space-y-4 text-sm sm:text-base text-[#1A2E26]/90 dark:text-[#ECF3F0]/90 leading-[1.8] max-w-[68ch]">
                  {content.about.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4 min-w-0">
                {content.about.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-xl bg-[#F8FAF9] dark:bg-[#182A24] border border-[#E2EBE6] dark:border-[#213830]"
                  >
                    <div className="flex items-baseline gap-2 mb-1.5">
                      <span className="text-xs font-bold text-[#2D5A4C] dark:text-[#68B69E] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#1A2E26] dark:text-[#ECF3F0]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-Card Practitioner & Academic Portrait Gallery */}
            <div className="pt-10 border-t border-[#E2EBE6] dark:border-[#213830]">
              <div className="mb-6">
                <p className="text-xs font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-1">
                  {isRtl
                    ? 'البروفايل المهني والمحاضرات العلمية'
                    : 'Professional Profile & Academic Lectures'}
                </p>
                <h3 className="text-xl font-bold text-[#1A2E26] dark:text-[#ECF3F0]">
                  {isRtl
                    ? 'لقطات من الممارسة النفسية والنشاط العلمي للأخصائي مصطفى العزب'
                    : 'Highlights from Clinical Practice, Counseling & Academic Seminars'}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {practitionerPhotos.map((photo, idx) => (
                  <figure
                    key={idx}
                    className="calm-card rounded-2xl overflow-hidden flex flex-col justify-between min-w-0"
                  >
                    <div className="aspect-[4/3.6] sm:aspect-[4/3.8] w-full overflow-hidden bg-white dark:bg-[#0D1714] border-b border-[#E2EBE6] dark:border-[#213830]">
                      <ResilientImage
                        src={photo.src}
                        alt={photo.title}
                        fallbackLabel={photo.title}
                        className={`w-full h-full object-cover ${photo.objectPos}`}
                      />
                    </div>
                    <figcaption className="p-5">
                      <p className="text-xs font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-1">
                        0{idx + 1}. {photo.tag}
                      </p>
                      <h4 className="text-base font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-1 leading-snug">
                        {photo.title}
                      </h4>
                      <p className="text-xs text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                        {photo.subtitle}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Clinical & Psychological Services (All 6 Services) */}
        <section id="services" className="py-12 sm:py-16 lg:py-20 border-b border-[#E2EBE6] dark:border-[#213830]">
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs sm:text-sm font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-2">
                {content.servicesSection.kicker}
              </p>
              <h2
                className="text-2xl sm:text-[2rem] font-bold text-[#1A2E26] dark:text-[#ECF3F0] leading-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                {content.servicesSection.title}
              </h2>
              <p className="text-base text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                {content.servicesSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
              {content.servicesSection.items.map((service) => (
                <article
                  key={service.id}
                  className="calm-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between min-w-0"
                >
                  <div>
                    {/* Clean unboxed metadata header */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#52665E] dark:text-[#9EB5AC] mb-3 pb-3 border-b border-[#E2EBE6] dark:border-[#213830]">
                      <span className="font-bold text-[#2D5A4C] dark:text-[#68B69E] tabular-nums">
                        {service.number}. {service.subtitle}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-3 leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#52665E] dark:text-[#9EB5AC] leading-relaxed mb-5">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#1A2E26] dark:text-[#ECF3F0]"
                        >
                          <Check className="w-4 h-4 text-[#2D5A4C] dark:text-[#68B69E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E2EBE6] dark:border-[#213830]">
                    {/* Unboxed session delivery modes */}
                    <p className="text-xs font-medium text-[#52665E] dark:text-[#9EB5AC] mb-4">
                      {service.modes}
                    </p>

                    <a
                      href={buildWhatsAppLink(currentLang, service.whatsappServiceName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-white bg-[#2D5A4C] hover:bg-[#23473C] dark:bg-[#3B7664] dark:hover:bg-[#498D78] rounded-xl transition-colors text-center leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A4C]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{service.ctaLabel}</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section: 12 Verified 5-Star Google Maps Reviews (Full Static Grid) */}
        <section
          id="reviews"
          className="py-12 sm:py-16 lg:py-20 border-b border-[#E2EBE6] dark:border-[#213830] bg-white dark:bg-[#111E1A] transition-colors duration-200"
        >
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header + Aggregate Rating Summary Card */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 pb-8 border-b border-[#E2EBE6] dark:border-[#213830]">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-2">
                  {content.reviewsSection.kicker}
                </p>
                <h2
                  className="text-2xl sm:text-[2rem] font-bold text-[#1A2E26] dark:text-[#ECF3F0] leading-tight mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  {content.reviewsSection.title}
                </h2>
                <p className="text-base text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                  {content.reviewsSection.subtitle}
                </p>
              </div>

              {/* Google Maps Aggregate Proof Box */}
              <div className="w-full lg:w-auto p-5 sm:p-6 rounded-2xl bg-[#F8FAF9] dark:bg-[#182A24] border border-[#E2EBE6] dark:border-[#213830] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5 shrink-0">
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-4xl font-bold text-[#1A2E26] dark:text-[#ECF3F0] tabular-nums">
                    {content.reviewsSection.ratingScore}
                  </span>
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#D4A373] dark:text-[#DFB387]"
                      aria-label="5 out of 5 stars"
                    >
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#D4A373] dark:fill-[#DFB387] text-[#D4A373] dark:text-[#DFB387]"
                        />
                      ))}
                    </div>
                    <p className="text-xs font-semibold text-[#52665E] dark:text-[#9EB5AC] mt-1 tabular-nums">
                      {content.reviewsSection.totalReviewsCount} · Google Maps
                    </p>
                  </div>
                </div>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#2D5A4C] dark:text-[#ECF3F0] bg-white dark:bg-[#13221D] hover:bg-[#E9F0EC] dark:hover:bg-[#213830] border border-[#C5D6CD] dark:border-[#34574B] rounded-xl transition-colors text-center"
                >
                  <span>{content.reviewsSection.viewOnMapsCta}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Static 12-Review Grid — All 12 5-Star Reviews Displayed Simultaneously */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {content.reviewsSection.items.map((review, index) => (
                <article
                  key={review.id}
                  className="calm-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-w-0"
                >
                  <div>
                    {/* Reviewer Header */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-[#1A2E26] dark:text-[#ECF3F0] break-words">
                          {review.author}
                        </h3>
                        <p className="text-xs text-[#52665E] dark:text-[#9EB5AC] mt-0.5 leading-relaxed">
                          <span>{review.reviewCountLabel}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{review.timeAgo}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="text-[#2D5A4C] dark:text-[#68B69E] font-medium">
                            {review.topicTag}
                          </span>
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#52665E] dark:text-[#9EB5AC] tabular-nums shrink-0">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* 5 Stars Row */}
                    <div className="flex flex-wrap items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#D4A373] dark:fill-[#DFB387] text-[#D4A373] dark:text-[#DFB387]"
                        />
                      ))}
                      <span className="text-xs text-[#52665E] dark:text-[#9EB5AC] mx-1.5">
                        · {content.reviewsSection.verifiedLabel}
                      </span>
                    </div>

                    {/* Review Body */}
                    <p className="text-sm sm:text-base text-[#1A2E26] dark:text-[#ECF3F0] leading-relaxed mb-2 break-words">
                      “{review.text}”
                    </p>
                    {review.secondaryText && (
                      <p className="text-xs text-[#52665E] dark:text-[#9EB5AC] leading-relaxed mb-4 italic break-words">
                        “{review.secondaryText}”
                      </p>
                    )}
                  </div>

                  {/* Owner Reply Box (Subtle all-around hairline border, no thick left bar) */}
                  <div className="mt-4 pt-3.5 border-t border-[#E2EBE6] dark:border-[#213830] bg-[#F8FAF9] dark:bg-[#182A24] rounded-xl p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-[#2D5A4C] dark:text-[#68B69E] font-semibold mb-1">
                      <span>{content.reviewsSection.ownerReplyLabel}</span>
                      <span className="text-[#52665E] dark:text-[#9EB5AC] font-normal">
                        {review.ownerReplyTime}
                      </span>
                    </div>
                    <p className="text-xs text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                      {review.ownerReply}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Creatology Hub & Research Showcase */}
        <section id="creatology" className="py-12 sm:py-16 lg:py-20 border-b border-[#E2EBE6] dark:border-[#213830]">
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-2">
                {content.creatologySection.kicker}
              </p>
              <h2
                className="text-2xl sm:text-[2rem] font-bold text-[#1A2E26] dark:text-[#ECF3F0] leading-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                {content.creatologySection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                {content.creatologySection.subtitle}
              </p>
            </div>

            {/* Creatology Hub Spotlight */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mb-12 sm:mb-14">
              <div className="lg:col-span-7 calm-card rounded-2xl p-5 sm:p-8 flex flex-col justify-center min-w-0">
                <p className="text-xs font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-2">
                  Creatology · Since 2021
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-4">
                  {content.creatologySection.hubStoryTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#52665E] dark:text-[#9EB5AC] leading-[1.8] mb-6">
                  {content.creatologySection.hubStoryText}
                </p>
                <ul className="space-y-2.5 mb-6">
                  {content.creatologySection.hubHighlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[#1A2E26] dark:text-[#ECF3F0]"
                    >
                      <Check className="w-4 h-4 text-[#2D5A4C] dark:text-[#68B69E] shrink-0 mt-1" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
                <div>
                  <a
                    href={buildWhatsAppLink(
                      currentLang,
                      isRtl ? 'برامج وأنشطة مركز Creatology' : 'Creatology Center Programs'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2D5A4C] hover:bg-[#23473C] dark:bg-[#3B7664] dark:hover:bg-[#498D78] rounded-xl transition-colors text-center"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>
                      {isRtl
                        ? 'استفسر عن برامج Creatology عبر واتساب'
                        : 'Inquire About Creatology via WhatsApp'}
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E2EBE6] dark:border-[#213830] bg-white dark:bg-[#13221D] aspect-[16/10] lg:aspect-auto lg:min-h-[280px]">
                <ResilientImage
                  src={CREATOLOGY_IMAGE_PATH}
                  alt={content.creatologySection.hubStoryTitle}
                  fallbackLabel={content.creatologySection.hubStoryTitle}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Publications & Academic Research */}
            <div className="mb-14">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-[#1A2E26] dark:text-[#ECF3F0] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#2D5A4C] dark:text-[#68B69E]" />
                  <span>{content.creatologySection.publicationsHeading}</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-8 grid grid-cols-1 gap-5">
                  {content.creatologySection.publications.map((pub, idx) => (
                    <article
                      key={pub.id}
                      className="calm-card rounded-2xl p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#52665E] dark:text-[#9EB5AC] mb-2">
                          <span className="font-bold text-[#2D5A4C] dark:text-[#68B69E] tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span className="font-semibold text-[#2D5A4C] dark:text-[#68B69E]">
                            {pub.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{pub.status}</span>
                        </div>
                        <h4 className="text-lg font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-2 leading-snug">
                          {pub.title}
                        </h4>
                        <p className="text-xs font-medium text-[#52665E] dark:text-[#9EB5AC] mb-3">
                          {pub.publisherOrContext}
                        </p>
                        <p className="text-sm text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                          {pub.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-[#E2EBE6] dark:border-[#213830] bg-white dark:bg-[#13221D] flex flex-col aspect-[16/10] lg:aspect-auto">
                  <ResilientImage
                    src={BOOKS_IMAGE_PATH}
                    alt={content.creatologySection.publicationsHeading}
                    fallbackLabel={content.creatologySection.publicationsHeading}
                    className="w-full h-full object-cover lg:min-h-[260px]"
                  />
                </div>
              </div>
            </div>

            {/* Intellectual & Literary Gallery */}
            <div className="pt-8 border-t border-[#E2EBE6] dark:border-[#213830]">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-1">
                  {content.creatologySection.intellectualGalleryTitle}
                </h3>
                <p className="text-sm text-[#52665E] dark:text-[#9EB5AC]">
                  {content.creatologySection.intellectualGallerySubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {content.creatologySection.intellectualStreams.map((stream, i) => (
                  <div
                    key={i}
                    className="calm-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-w-0"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-2">
                        {stream.outlet}
                      </p>
                      <h4 className="text-base sm:text-lg font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-2.5">
                        {stream.title}
                      </h4>
                      <p className="text-sm text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                        {stream.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Practice Policies (السياسات المالية والتنظيمية) */}
        <section
          id="policies"
          className="py-12 sm:py-16 lg:py-20 border-b border-[#E2EBE6] dark:border-[#213830] bg-white dark:bg-[#111E1A] transition-colors duration-200"
        >
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-2">
                {content.policiesSection.kicker}
              </p>
              <h2
                className="text-2xl sm:text-[2rem] font-bold text-[#1A2E26] dark:text-[#ECF3F0] leading-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                {content.policiesSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                {content.policiesSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {content.policiesSection.items.map((policy) => (
                <div
                  key={policy.id}
                  className="p-5 sm:p-6 rounded-2xl bg-[#F8FAF9] dark:bg-[#182A24] border border-[#E2EBE6] dark:border-[#213830] flex flex-col justify-between min-w-0"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-[#2D5A4C] dark:text-[#68B69E] tabular-nums mb-3">
                      <span>{policy.number}.</span>
                      <ShieldCheck className="w-4 h-4 text-[#2D5A4C] dark:text-[#68B69E]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-2.5">
                      {policy.title}
                    </h3>
                    <p className="text-sm text-[#52665E] dark:text-[#9EB5AC] leading-relaxed mb-4">
                      {policy.description}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-[#2D5A4C] dark:text-[#68B69E] pt-3 border-t border-[#E2EBE6] dark:border-[#213830]">
                    {policy.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: FAQ Accordion */}
        <section id="faq" className="py-12 sm:py-16 lg:py-20 border-b border-[#E2EBE6] dark:border-[#213830]">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 sm:mb-10">
              <p className="text-xs sm:text-sm font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-2">
                {content.faqSection.kicker}
              </p>
              <h2
                className="text-2xl sm:text-[2rem] font-bold text-[#1A2E26] dark:text-[#ECF3F0] leading-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                {content.faqSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                {content.faqSection.subtitle}
              </p>
            </div>

            <div className="space-y-3.5 sm:space-y-4">
              {content.faqSection.items.map((faq, index) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="calm-card rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 sm:px-6 py-4 sm:py-5 text-start flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2D5A4C]"
                    >
                      <span className="text-sm sm:text-lg font-bold text-[#1A2E26] dark:text-[#ECF3F0] leading-snug">
                        <span className="text-[#2D5A4C] dark:text-[#68B69E] tabular-nums me-2">
                          0{index + 1}.
                        </span>
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#2D5A4C] dark:text-[#68B69E] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#E2EBE6] dark:border-[#213830] text-sm sm:text-base text-[#52665E] dark:text-[#9EB5AC] leading-[1.8]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section: Practice Locations & Direct Contact */}
        <section
          id="contact"
          className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#111E1A] border-b border-[#E2EBE6] dark:border-[#213830] transition-colors duration-200"
        >
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs sm:text-sm font-semibold text-[#2D5A4C] dark:text-[#68B69E] mb-2">
                {content.contactSection.kicker}
              </p>
              <h2
                className="text-2xl sm:text-[2rem] font-bold text-[#1A2E26] dark:text-[#ECF3F0] leading-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                {content.contactSection.title}
              </h2>
              <p className="text-base text-[#52665E] dark:text-[#9EB5AC] leading-relaxed">
                {content.contactSection.subtitle}
              </p>
            </div>

            {/* 3 Branches Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
              {content.contactSection.branches.map((branch) => (
                <div
                  key={branch.id}
                  className="p-5 sm:p-6 rounded-2xl bg-[#F8FAF9] dark:bg-[#182A24] border border-[#E2EBE6] dark:border-[#213830] flex flex-col justify-between min-w-0"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#52665E] dark:text-[#9EB5AC] mb-3">
                      <span className="font-semibold text-[#2D5A4C] dark:text-[#68B69E]">
                        {branch.area}
                      </span>
                      <MapPin className="w-4 h-4 text-[#2D5A4C] dark:text-[#68B69E] shrink-0" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-2">
                      {branch.name}
                    </h3>
                    <p className="text-sm font-medium text-[#1A2E26] dark:text-[#ECF3F0] mb-2">
                      {branch.address}
                    </p>
                    <p className="text-xs text-[#52665E] dark:text-[#9EB5AC] mb-3">
                      {branch.landmark}
                    </p>
                    <p className="text-xs text-[#52665E] dark:text-[#9EB5AC] pb-4 mb-4 border-b border-[#E2EBE6] dark:border-[#213830]">
                      {branch.hours}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={buildWhatsAppLink(currentLang, branch.whatsappInquiryText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#2D5A4C] hover:bg-[#23473C] dark:bg-[#3B7664] dark:hover:bg-[#498D78] rounded-xl transition-colors text-center leading-snug"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{content.contactSection.bookLocationCta}</span>
                    </a>

                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#1A2E26] dark:text-[#ECF3F0] bg-white dark:bg-[#13221D] hover:bg-[#E9F0EC] dark:hover:bg-[#213830] border border-[#E2EBE6] dark:border-[#213830] rounded-xl transition-colors text-center"
                    >
                      <span>{isRtl ? 'الموقع على خرائط جوجل' : 'Open in Google Maps'}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#2D5A4C] dark:text-[#68B69E] shrink-0" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Contact Channels Row */}
            <div className="p-5 sm:p-8 rounded-2xl bg-[#F8FAF9] dark:bg-[#182A24] border border-[#E2EBE6] dark:border-[#213830]">
              <h3 className="text-lg font-bold text-[#1A2E26] dark:text-[#ECF3F0] mb-5 sm:mb-6">
                {content.contactSection.directChannelsTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {/* Phone & WhatsApp */}
                <div className="p-5 rounded-xl bg-white dark:bg-[#13221D] border border-[#E2EBE6] dark:border-[#213830] min-w-0">
                  <p className="text-xs text-[#52665E] dark:text-[#9EB5AC] mb-1">
                    {content.contactSection.phoneLabel}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mt-2">
                    <a
                      href={PHONE_NUMBER_TEL}
                      dir="ltr"
                      className="text-base sm:text-lg font-bold text-[#1A2E26] dark:text-[#ECF3F0] hover:text-[#2D5A4C] dark:hover:text-[#68B69E] tabular-nums"
                    >
                      {PHONE_NUMBER_DISPLAY}
                    </a>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={PHONE_NUMBER_TEL}
                        className="px-3 py-1.5 text-xs font-semibold text-[#1A2E26] dark:text-[#ECF3F0] bg-[#F8FAF9] dark:bg-[#182A24] hover:bg-[#E9F0EC] dark:hover:bg-[#213830] border border-[#E2EBE6] dark:border-[#213830] rounded-lg transition-colors whitespace-nowrap"
                      >
                        {content.meta.directCallLabel}
                      </a>
                      <a
                        href={buildWhatsAppLink(currentLang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-[#2D5A4C] hover:bg-[#23473C] dark:bg-[#3B7664] dark:hover:bg-[#498D78] rounded-lg transition-colors whitespace-nowrap"
                      >
                        {content.meta.whatsappLabel}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="p-5 rounded-xl bg-white dark:bg-[#13221D] border border-[#E2EBE6] dark:border-[#213830] min-w-0">
                  <p className="text-xs text-[#52665E] dark:text-[#9EB5AC] mb-1">
                    {content.contactSection.emailLabel}
                  </p>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#1A2E26] dark:text-[#ECF3F0] hover:text-[#2D5A4C] dark:hover:text-[#68B69E] mt-2 break-all"
                  >
                    <Mail className="w-4 h-4 text-[#2D5A4C] dark:text-[#68B69E] shrink-0" />
                    <span>{EMAIL_ADDRESS}</span>
                  </a>
                </div>

                {/* Facebook */}
                <div className="p-5 rounded-xl bg-white dark:bg-[#13221D] border border-[#E2EBE6] dark:border-[#213830] md:col-span-2 lg:col-span-1 min-w-0">
                  <p className="text-xs text-[#52665E] dark:text-[#9EB5AC] mb-1">
                    {content.contactSection.facebookLabel}
                  </p>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full gap-2 text-sm sm:text-base font-bold text-[#1A2E26] dark:text-[#ECF3F0] hover:text-[#2D5A4C] dark:hover:text-[#68B69E] mt-2 min-w-0"
                  >
                    <span className="truncate">{content.contactSection.facebookName}</span>
                    <ExternalLink className="w-4 h-4 text-[#2D5A4C] dark:text-[#68B69E] shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer & Ethics Disclaimer */}
      <footer className="bg-[#1A2E26] dark:bg-[#09100E] text-white py-12 sm:py-16 border-t border-transparent dark:border-[#213830]">
        <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-white/15">
            {/* Medical & Clinical Boundary Disclaimer */}
            <div className="lg:col-span-6 space-y-2 min-w-0">
              <p className="text-xs font-semibold text-[#E9EDC9] tracking-wide">
                {content.footer.medicalDisclaimerTitle}
              </p>
              <p className="text-sm text-white/85 leading-relaxed">
                {content.footer.medicalDisclaimerText}
              </p>
            </div>

            {/* Mental Health Emergency Protocol Box */}
            <div className="lg:col-span-6 p-4 sm:p-5 rounded-xl bg-white/5 border border-white/15 min-w-0">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#E9EDC9] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white mb-1">
                    {content.footer.emergencyProtocolTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-2">
                    {content.footer.emergencyProtocolText}
                  </p>
                  <a
                    href={`tel:${content.footer.hotlineNumber}`}
                    className="inline-flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#E9EDC9] hover:underline tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isRtl ? 'الخط الساخن للطوارئ النفسية:' : 'Emergency Mental Health Hotline:'}{' '}
                      {content.footer.hotlineNumber}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-white/75 text-center sm:text-start">
            <div className="leading-relaxed">
              <span className="font-semibold text-white">{content.meta.brandFull}</span>
              <span aria-hidden="true"> · </span>
              <span>{content.meta.strictTitle}</span>
            </div>
            <p>{content.footer.copyright}</p>
          </div>
        </div>
      </footer>

      {/* Persistent Mobile Action Bar (<= 768px, Glassmorphism, Safe-Area Aware) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 backdrop-blur-md bg-white/95 dark:bg-[#13221D]/95 border-t border-[#E2EBE6] dark:border-[#213830] px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-lg">
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          <a
            href={buildWhatsAppLink(currentLang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#2D5A4C] hover:bg-[#23473C] dark:bg-[#3B7664] dark:hover:bg-[#498D78] text-white text-xs font-bold whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{isRtl ? 'واتساب للحجز' : 'WhatsApp'}</span>
          </a>

          <a
            href={PHONE_NUMBER_TEL}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#1A2E26] hover:bg-[#23473C] dark:bg-[#213830] dark:hover:bg-[#2D5A4C] text-white text-xs font-bold whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>{isRtl ? 'اتصال مباشر' : 'Direct Call'}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
