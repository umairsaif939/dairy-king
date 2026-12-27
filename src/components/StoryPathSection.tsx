import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DairyProduct } from '../data/products';
import { MilkThreeScene } from './MilkThreeScene';

gsap.registerPlugin(ScrollTrigger);

interface StoryPathSectionProps {
  products: DairyProduct[];
  onQuickAdd: (product: DairyProduct) => void;
}

export const StoryPathSection: React.FC<StoryPathSectionProps> = ({
  products,
  onQuickAdd,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const archTextRef = useRef<SVGTextPathElement>(null);

  const milk = products.find((p) => p.id === 'fresh-milk') || products[0];
  const yogurt = products.find((p) => p.id === 'creamy-yogurt') || products[1];
  const kheer = products.find((p) => p.id === 'royal-kheer') || products[2];
  const ghee = products.find((p) => p.id === 'desi-ghee') || products[4];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 45%',
            scrub: 1,
          },
        });
      }

      if (archTextRef.current) {
        gsap.fromTo(
          archTextRef.current,
          { attr: { startOffset: '8%' } },
          {
            attr: { startOffset: '-22%' },
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'top 15%',
              scrub: 1,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.story-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0, rotate: i % 2 === 0 ? -4 : 4 },
          {
            y: 0,
            opacity: 1,
            rotate: i % 2 === 0 ? -2 : 2,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative z-30 -mt-20 sm:-mt-28 overflow-hidden">
      {/* Unique Dairy King Curved Milk-Crown Arch Transition */}
      <div className="relative w-full pointer-events-none select-none">
        <svg
          viewBox="0 0 1440 210"
          className="w-full h-28 sm:h-44 block"
          preserveAspectRatio="none"
        >
          <defs>
            <path
              id="dk-arch-text-curve"
              d="M -120 212 Q 720 46 1560 212"
              fill="none"
            />
          </defs>

          {/* Outer Royal Blue Curved Ribbon */}
          <path
            d="M -40 215 Q 720 -15 1480 215 L 1480 220 L -40 220 Z"
            fill="#0A3D91"
          />

          {/* Inner Cream Milk-Dome */}
          <path
            d="M -40 215 Q 720 68 1480 215 L 1480 220 L -40 220 Z"
            fill="#FFFDF2"
          />

          {/* Curved Gold Typography along the Royal Blue Arch */}
          <text
            fill="#FFD426"
            className="font-display font-bold uppercase tracking-wider"
            style={{ fontSize: '27px' }}
          >
            <textPath ref={archTextRef} href="#dk-arch-text-curve" startOffset="4%">
              ★ Pure Milk First ★ Thick Set Dahi ★ Royal Badam Kheer ★ Almond Milk ★ Danedar Desi Ghee ★ Johar Town, Lahore ★
            </textPath>
          </text>
        </svg>

        {/* Center Cream Pull-Pill Accent */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-[#0A3D91]/20" />
      </div>

      {/* Curved Milk-Stream Story Section */}
      <section className="relative bg-[#FFFDF2] pt-12 pb-24 sm:pt-16 sm:pb-32 px-5 sm:px-10">
        {/* Animated Curved Milk & Gold River SVG */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
          viewBox="0 0 1200 1400"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            ref={pathRef}
            d="M -50 140 C 320 60, 440 360, 820 260 C 1180 160, 1120 560, 620 580 C 140 600, 160 940, 620 960 C 1060 980, 1160 1260, 620 1320"
            stroke="#FFD426"
            strokeWidth="44"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto space-y-24 sm:space-y-32">
          {/* Floating Micro-copy */}
          <div className="text-center">
            <span className="inline-block -rotate-3 font-display text-xl sm:text-2xl text-[#0A3D91] font-semibold">
              pure milk, but make it royal
            </span>
          </div>

          {/* Card 1: Fresh Milk */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="story-card flex justify-center">
              <img
                src={milk.image}
                alt={milk.name}
                className="w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-[2.5rem] shadow-2xl border-4 border-white"
              />
            </div>
            <div
              onClick={() => onQuickAdd(milk)}
              className="story-card cursor-pointer bg-[#1FB6FF] text-white p-8 sm:p-10 rounded-[2rem] shadow-[0_18px_40px_rgba(31,182,255,0.28)] hover:scale-[1.03] transition-transform"
            >
              <h3 className="font-display font-bold text-4xl sm:text-5xl mb-3">
                {milk.badge}
              </h3>
              <p className="text-white/95 text-base sm:text-lg font-medium">
                {milk.name}, chilled from morning milking. Rs {milk.price} / {milk.unit}.
              </p>
              <span className="inline-block mt-4 text-xs font-extrabold uppercase tracking-wider bg-white/25 px-3 py-1 rounded-full">
                Click to add +
              </span>
            </div>
          </div>

          {/* Card 2: Creamy Yogurt */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div
              onClick={() => onQuickAdd(yogurt)}
              className="story-card order-2 md:order-1 cursor-pointer bg-[#FFD426] text-[#2E1A0F] p-8 sm:p-10 rounded-[2rem] shadow-[0_18px_40px_rgba(255,212,38,0.32)] hover:scale-[1.03] transition-transform"
            >
              <h3 className="font-display font-bold text-4xl sm:text-5xl mb-3">
                {yogurt.badge}
              </h3>
              <p className="text-[#2E1A0F]/90 text-base sm:text-lg font-medium">
                Velvety dahi set with rich malai on top. Rs {yogurt.price} / {yogurt.unit}.
              </p>
              <span className="inline-block mt-4 text-xs font-extrabold uppercase tracking-wider bg-[#2E1A0F]/10 px-3 py-1 rounded-full">
                Click to add +
              </span>
            </div>
            <div className="story-card order-1 md:order-2 flex justify-center">
              <img
                src={yogurt.image}
                alt={yogurt.name}
                className="w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-[2.5rem] shadow-2xl border-4 border-white"
              />
            </div>
          </div>

          {/* Card 3: Pure Desi Ghee */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="story-card flex justify-center">
              <img
                src={ghee.image}
                alt={ghee.name}
                className="w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-[2.5rem] shadow-2xl border-4 border-white"
              />
            </div>
            <div
              onClick={() => onQuickAdd(ghee)}
              className="story-card cursor-pointer bg-[#0A3D91] text-white p-8 sm:p-10 rounded-[2rem] shadow-[0_18px_40px_rgba(10,61,145,0.28)] hover:scale-[1.03] transition-transform"
            >
              <h3 className="font-display font-bold text-4xl sm:text-5xl text-[#FFD426] mb-3">
                Now churn it
              </h3>
              <p className="text-white/95 text-base sm:text-lg font-medium">
                Pure golden danedar desi ghee, slow-clarified. Rs {ghee.price.toLocaleString()} / {ghee.unit}.
              </p>
              <span className="inline-block mt-4 text-xs font-extrabold uppercase tracking-wider bg-[#FFD426] text-[#2E1A0F] px-3 py-1 rounded-full">
                Click to add +
              </span>
            </div>
          </div>

          <div className="text-right pr-6">
            <span className="inline-block rotate-3 font-display text-lg sm:text-xl text-[#2E1A0F]/70 font-semibold">
              hello, Johar Town ✨
            </span>
          </div>
        </div>
      </section>

      {/* Bold Kinetic Typography + 3D Milk Splash Centerpiece (like Aalu's "Fries first. Then we smash burgers.") */}
      <section className="relative bg-[#FFD426] text-[#2E1A0F] py-20 sm:py-28 px-5 sm:px-10 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="font-display font-bold text-5xl sm:text-7xl md:text-8xl leading-[1.02] tracking-tight">
            <span className="inline-flex items-center gap-3 flex-wrap justify-center">
              <span>Milk</span>
              <img
                src={milk.image}
                alt="Fresh Milk"
                className="inline-block w-24 h-14 sm:w-32 sm:h-16 object-cover rounded-full border-4 border-[#FFFDF2] shadow-md -rotate-3"
              />
              <span>first.</span>
            </span>
            <br />
            <span className="inline-flex items-center gap-3 flex-wrap justify-center mt-2">
              <span>Then we</span>
              <img
                src={kheer.image}
                alt="Royal Kheer"
                className="inline-block w-24 h-14 sm:w-32 sm:h-16 object-cover rounded-full border-4 border-[#FFFDF2] shadow-md rotate-3"
              />
              <span>churn the gold.</span>
            </span>
          </div>

          {/* Interactive Three.js 3D Dairy Droplets */}
          <div className="mt-8">
            <MilkThreeScene />
          </div>
        </div>
      </section>
    </div>
  );
};
