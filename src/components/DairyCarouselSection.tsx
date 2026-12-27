import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

const CAROUSEL_SLIDES = [
  {
    title: 'Our Johar Town Shopfront',
    subtitle: '122-J, Oppo Amaan Plaza',
    image: '/images/shopfront.jpg',
  },
  {
    title: 'Morning Pure Milk',
    subtitle: 'Chilled & uncompromised',
    image: '/images/milk-hero.jpg',
  },
  {
    title: 'Velvety Set Yogurt',
    subtitle: 'Thick malai layer',
    image: '/images/yogurt-hero.jpg',
  },
  {
    title: 'Slow-Cooked Badam Kheer',
    subtitle: 'Pistachios & saffron',
    image: '/images/kheer-hero.jpg',
  },
  {
    title: 'Stone-Ground Almond Milk',
    subtitle: 'Chilled & energizing',
    image: '/images/almond-hero.jpg',
  },
  {
    title: 'Golden Danedar Desi Ghee',
    subtitle: 'Hand-churned purity',
    image: '/images/ghee-hero.jpg',
  },
];

export const DairyCarouselSection: React.FC = () => {
  const [rotation, setRotation] = useState(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startRotRef = useRef(0);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    startXRef.current = e.clientX;
    startRotRef.current = rotation;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const deltaX = e.clientX - startXRef.current;
    setRotation(startRotRef.current + deltaX * 0.45);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const stepAngle = 360 / CAROUSEL_SLIDES.length;

  return (
    <div id="dairy">
      {/* 3D Drag-to-Spin Carousel Section (matching Aalu's "Straight from the kitchen") */}
      <section className="relative bg-[#1FB6FF] text-white py-24 sm:py-32 overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 text-center">
          <h2 className="font-display font-bold text-5xl sm:text-7xl tracking-tight mb-14 drop-shadow-sm">
            Straight from our dairy
          </h2>

          {/* 3D Perspective Stage */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative h-80 sm:h-96 flex items-center justify-center cursor-grab active:cursor-grabbing"
            style={{ perspective: '1200px', touchAction: 'pan-y' }}
          >
            <div
              className="relative w-52 sm:w-64 h-72 sm:h-84 transition-transform duration-100 ease-out"
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateY(${rotation}deg)`,
              }}
            >
              {CAROUSEL_SLIDES.map((slide, idx) => {
                const angle = idx * stepAngle;
                return (
                  <div
                    key={slide.title}
                    onClick={() => setRotation(-angle)}
                    style={{
                      transform: `rotateY(${angle}deg) translateZ(310px)`,
                      backfaceVisibility: 'hidden',
                    }}
                    className="absolute inset-0 rounded-[2rem] overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(10,61,145,0.35)] bg-[#0A3D91]"
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      draggable={false}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2E1A0F]/90 via-[#2E1A0F]/45 to-transparent p-4 text-left">
                      <div className="font-display font-bold text-lg leading-tight text-white">
                        {slide.title}
                      </div>
                      <div className="text-xs font-semibold text-[#FFD426]">
                        {slide.subtitle}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-bold">
            <MoveHorizontal className="w-4 h-4" />
            <span>Drag to spin</span>
          </div>
        </div>
      </section>

      {/* Bold Crimson Quote Section (matching Aalu's founder quote) */}
      <section className="relative bg-[#E03A2F] text-[#FFFDF2] py-24 sm:py-32 px-5 sm:px-10 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-84 -rotate-3 hover:rotate-0 transition-transform duration-300 rounded-[2rem] overflow-hidden border-4 border-[#FFFDF2] shadow-[0_24px_60px_rgba(46,26,15,0.35)]">
              <img
                src="/images/shopfront.jpg"
                alt="Dairy King Shopfront in Johar Town, Lahore"
                className="w-full h-80 object-cover"
              />
              <div className="bg-[#0A3D91] text-[#FFD426] text-xs font-extrabold uppercase tracking-wider px-4 py-2 text-center">
                Dairy King • Johar Town, Lahore
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <blockquote className="font-display font-bold text-4xl sm:text-6xl xl:text-7xl leading-[1.02] tracking-tight">
              “We don’t compromise quality &amp; quantity.”
            </blockquote>
            <p className="text-lg sm:text-xl font-medium text-[#FFFDF2]/90">
              Dairy King — Stay Healthy &amp; Stay Happy, serving pure milk, yogurt, kheer, almond milk &amp; desi ghee daily.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
