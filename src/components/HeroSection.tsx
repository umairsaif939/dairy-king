import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronUp, ChevronDown, Minus, Plus, Sparkles } from 'lucide-react';
import { DairyProduct } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  products: DairyProduct[];
  onAddToCart: (product: DairyProduct, quantity: number) => void;
  onSwitchProduct: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  products,
  onAddToCart,
  onSwitchProduct,
}) => {
  const heroProducts = products.filter((p) => p.isHero);
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const current = heroProducts[activeIndex] || heroProducts[0];
  const sectionRef = useRef<HTMLElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeIndexRef = useRef(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || heroProducts.length <= 1) return;

    const totalSteps = heroProducts.length;
    const ctx = gsap.context(() => {
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${(totalSteps - 1) * 70}%`,
        pin: true,
        pinSpacing: true,
        scrub: 0.25,
        snap: {
          snapTo: 1 / (totalSteps - 1),
          duration: { min: 0.2, max: 0.45 },
          ease: 'power2.inOut',
        },
        onUpdate: (self) => {
          const nextIdx = Math.min(
            totalSteps - 1,
            Math.max(0, Math.round(self.progress * (totalSteps - 1)))
          );
          if (nextIdx !== activeIndexRef.current) {
            activeIndexRef.current = nextIdx;
            onSwitchProduct();
            setActiveIndex(nextIdx);
          }
        },
      });
    }, sectionRef);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [heroProducts.length]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    setQuantity(1);
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 36, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }
        );
      }
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { y: 50, scale: 0.78, rotate: -6, opacity: 0 },
          { y: 0, scale: 1, rotate: 0, opacity: 1, duration: 0.65, ease: 'elastic.out(1, 0.7)' }
        );
      }
      if (badgeRef.current) {
        gsap.fromTo(
          badgeRef.current,
          { scale: 0, rotate: -30 },
          { scale: 1, rotate: 8, duration: 0.5, delay: 0.1, ease: 'back.out(2)' }
        );
      }
    });
    return () => ctx.revert();
  }, [activeIndex]);

  const scrollToProductIndex = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (st && heroProducts.length > 1) {
      const targetY = st.start + (idx / (heroProducts.length - 1)) * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      onSwitchProduct();
      setActiveIndex(idx);
    }
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    scrollToProductIndex(idx);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + heroProducts.length) % heroProducts.length;
    scrollToProductIndex(prevIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % heroProducts.length;
    scrollToProductIndex(nextIdx);
  };

  const handleAdd = () => {
    onAddToCart(current, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  if (!current) return null;

  return (
    <section
      ref={sectionRef}
      id="order"
      style={{ backgroundColor: current.heroBg, color: current.heroText }}
      className="relative min-h-screen w-full overflow-hidden transition-colors duration-700 ease-out flex items-center pt-24 pb-16 px-5 sm:px-10"
    >
      {/* Smooth Organic Milk Splash SVG Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          className="absolute -bottom-16 -left-16 w-[120%] h-72 opacity-20 animate-milk-wave"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#FFFFFF"
            d="M0,192L48,176C96,160,192,128,288,138.7C384,149,480,203,576,208C672,213,768,171,864,144C960,117,1056,107,1152,128C1248,149,1344,203,1392,229.3L1440,256L1440,320L0,320Z"
          />
        </svg>

        {/* Floating Milk Droplets */}
        <div className="absolute top-[18%] left-[44%] w-10 h-10 rounded-full bg-white/30 backdrop-blur-xs animate-float-slow" />
        <div className="absolute top-[68%] left-[38%] w-6 h-6 rounded-full bg-white/40 animate-float-reverse" />
        <div className="absolute top-[28%] right-[22%] w-14 h-14 rounded-full bg-white/20 animate-float-reverse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Copy + Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold tracking-wide">
            <Sparkles className="w-4 h-4" />
            <span>Stay Healthy &amp; Stay Happy • {current.unit}</span>
          </div>

          <h1
            ref={titleRef}
            className="font-display font-bold text-6xl sm:text-7xl xl:text-[5.5rem] leading-[0.95] tracking-tight drop-shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
          >
            {current.name.split(' ').map((word, i) => (
              <span key={i} className="block">
                {word}
              </span>
            ))}
          </h1>

          <p className="max-w-md text-base sm:text-lg font-medium opacity-95 leading-relaxed">
            {current.description}
          </p>

          {/* Quantity Stepper + Add to Tray CTA */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="flex items-center bg-[#FFFDF2] text-[#2E1A0F] rounded-full p-1.5 shadow-[0_8px_24px_rgba(46,26,15,0.18)]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#FFD426]/40 active:scale-90 transition cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-9 text-center font-extrabold text-base">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#FFD426]/40 active:scale-90 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`group flex items-center gap-3 px-6 py-3.5 rounded-full font-bold text-base shadow-[0_8px_24px_rgba(46,26,15,0.2)] transition-all duration-200 cursor-pointer active:scale-95 ${
                justAdded
                  ? 'bg-[#2E1A0F] text-[#FFD426] scale-105'
                  : 'bg-[#FFFDF2] text-[#2E1A0F] hover:bg-[#FFD426]'
              }`}
            >
              <span>{justAdded ? 'Added to tray!' : 'Add to tray'}</span>
              <span className="opacity-30">|</span>
              <span className="font-extrabold">Rs {(current.price * quantity).toLocaleString()}</span>
            </button>
          </div>
        </div>

        {/* Center/Right 3D Visual + Starburst Badge */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          {/* Starburst Badge (like Aalu's "Cut thick" / "Smashed flat") */}
          <div
            ref={badgeRef}
            style={{ backgroundColor: current.badgeBg, color: current.badgeText }}
            className="starburst absolute -top-4 right-4 sm:right-10 z-20 w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center text-center p-4 shadow-xl animate-wobble"
          >
            <span className="font-display font-bold text-sm sm:text-base leading-tight">
              {current.badge}
            </span>
          </div>

          <div
            ref={imageRef}
            className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[440px] lg:h-[440px] flex items-center justify-center"
          >
            <div className="absolute inset-4 rounded-full bg-white/25 blur-2xl" />
            <img
              src={current.image}
              alt={current.name}
              className="relative z-10 w-full h-full object-cover rounded-[3rem] shadow-[0_24px_60px_rgba(46,26,15,0.28)] border-4 border-white/40 animate-float-slow"
            />
          </div>
        </div>

        {/* Vertical Product Switcher Rail (matching Aalu right rail) */}
        <div className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-3 z-20">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous dairy item"
            className="w-10 h-10 rounded-full border-2 border-white/60 bg-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition cursor-pointer"
          >
            <ChevronUp className="w-5 h-5" />
          </button>

          <div className="flex lg:flex-col items-center gap-2.5">
            {heroProducts.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  title={item.shortName}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'ring-4 ring-white scale-115 shadow-lg'
                      : 'opacity-75 hover:opacity-100 hover:scale-105'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.shortName}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next dairy item"
            className="w-10 h-10 rounded-full border-2 border-white/60 bg-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition cursor-pointer"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scroll-to-Explore Indicator (hidden on last item so arch rises cleanly) */}
      {activeIndex < heroProducts.length - 1 && (
        <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden sm:flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
          <span>Scroll to pop:</span>
          {heroProducts.map((p, idx) => (
            <span
              key={p.id}
              className={`transition-all ${
                idx === activeIndex ? 'underline underline-offset-4 scale-105 font-extrabold' : 'opacity-65'
              }`}
            >
              {p.shortName}
            </span>
          ))}
        </div>
      )}
    </section>
  );
};
