import React from 'react';
import { MapPin, Phone, ExternalLink } from 'lucide-react';

interface VisitFooterSectionProps {
  onNavigate: (section: string) => void;
}

const MASCOTS = [
  { name: 'Pure Milk', bg: '#1FB6FF', emoji: '🥛', image: '/images/milk-hero.jpg' },
  { name: 'Yogurt', bg: '#FFD426', emoji: '🥣', image: '/images/yogurt-hero.jpg' },
  { name: 'Kheer', bg: '#18B87A', emoji: '🍮', image: '/images/kheer-hero.jpg' },
  { name: 'Almond Milk', bg: '#F28C28', emoji: '🌰', image: '/images/almond-hero.jpg' },
  { name: 'Desi Ghee', bg: '#0A3D91', emoji: '🧈', image: '/images/ghee-hero.jpg' },
];

export const VisitFooterSection: React.FC<VisitFooterSectionProps> = ({
  onNavigate,
}) => {
  return (
    <div id="visit" className="bg-[#FFFDF2] text-[#2E1A0F]">
      {/* Visit Us & Custom Map Section */}
      <section className="max-w-7xl mx-auto py-24 px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Address & Contact */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display font-bold text-5xl sm:text-6xl leading-[0.98] text-[#2E1A0F]">
              122-J, Oppo Amaan Plaza
            </h2>
            <p className="text-xl font-medium text-[#2E1A0F]/80">
              Johar Town, Lahore
              <br />
              Fresh dairy counter &amp; takeaway
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://www.google.com/maps/search/?api=1&query=122-J+Johar+Town+Lahore+Dairy+King"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#2E1A0F] text-[#FFFDF2] font-bold px-6 py-3.5 rounded-full hover:bg-[#0A3D91] transition-colors shadow-lg"
              >
                <MapPin className="w-4 h-4 text-[#FFD426]" />
                <span>Get directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a
                href="tel:03082220022"
                className="inline-flex items-center gap-2 bg-[#FFFDF2] border-2 border-[#2E1A0F]/15 text-[#2E1A0F] font-bold px-6 py-3.5 rounded-full hover:border-[#0A3D91] transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#0A3D91]" />
                <span>0308-2220022</span>
              </a>
            </div>
          </div>

          {/* Right Custom Stylized Map + Hours */}
          <div className="lg:col-span-6 space-y-8">
            <div className="relative h-64 sm:h-72 rounded-[2rem] overflow-hidden border-4 border-[#FFD426] shadow-[0_18px_45px_rgba(46,26,15,0.12)] bg-[#FFF8C9]">
              {/* Stylized Vector Road Grid */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 600 320"
                preserveAspectRatio="none"
              >
                <rect width="600" height="320" fill="#FFF8C9" />
                <path d="M0 90 L600 140" stroke="#FFFFFF" strokeWidth="18" />
                <path d="M120 0 L180 320" stroke="#FFFFFF" strokeWidth="16" />
                <path d="M420 0 L360 320" stroke="#FFFFFF" strokeWidth="18" />
                <path d="M220 260 L440 70" stroke="#0A3D91" strokeWidth="8" strokeLinecap="round" />
                <rect x="60" y="30" width="55" height="35" rx="6" fill="#FFE67A" />
                <rect x="240" y="45" width="75" height="45" rx="6" fill="#FFE67A" />
                <rect x="460" y="170" width="80" height="55" rx="6" fill="#FFE67A" />
                <rect x="90" y="180" width="60" height="75" rx="6" fill="#FFE67A" />
              </svg>

              {/* Street Labels */}
              <span className="absolute top-14 left-12 text-xs font-bold text-[#2E1A0F]/65 -rotate-6">
                Khayaban-e-Firdousi
              </span>
              <span className="absolute bottom-14 right-14 text-xs font-bold text-[#2E1A0F]/65 rotate-6">
                Oppo Amaan Plaza
              </span>

              {/* Animated Milk Can Mascot Pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="animate-float-slow bg-[#0A3D91] text-[#FFD426] w-14 h-16 rounded-2xl border-4 border-white shadow-xl flex flex-col items-center justify-center">
                  <div className="flex gap-2 mb-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                  <div className="w-3 h-1.5 rounded-b-full bg-[#FFD426]" />
                  <span className="text-[8px] font-extrabold uppercase tracking-tighter mt-1 text-white">
                    KING
                  </span>
                </div>
                <span className="mt-1.5 bg-[#E03A2F] text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                  122-J Johar Town
                </span>
              </div>
            </div>

            {/* Hours Table */}
            <div className="divide-y divide-[#2E1A0F]/10 text-base sm:text-lg font-medium">
              <div className="py-3 flex justify-between">
                <span>Monday – Thursday</span>
                <span className="font-bold">6:00 am to 11:30 pm</span>
              </div>
              <div className="py-3 flex justify-between">
                <span>Friday – Sunday</span>
                <span className="font-bold">6:00 am to 12:30 am</span>
              </div>
              <div className="py-3 flex justify-between text-[#0A3D91]">
                <span>Morning Fresh Milk Batch</span>
                <span className="font-bold">6:00 am &amp; 5:00 pm</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Giant Playful Mascot Footer (matching Aalu's signature footer) */}
      <footer className="relative overflow-hidden pt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 text-center relative">
          {/* Sticker Badges */}
          <div className="relative inline-block">
            <span className="hidden sm:inline-block absolute -left-8 bottom-4 -rotate-6 bg-[#FFD426] text-[#2E1A0F] font-bold text-sm px-4 py-1.5 rounded-md shadow-md z-10">
              stay healthy
            </span>
            <span className="hidden sm:inline-block absolute left-1/3 -top-3 rotate-3 bg-[#FFD426] text-[#2E1A0F] font-bold text-sm px-4 py-1.5 rounded-md shadow-md z-10">
              pure &amp; fresh
            </span>
            <span className="hidden sm:inline-block absolute right-1/4 -top-5 -rotate-3 bg-[#FFD426] text-[#2E1A0F] font-urdu font-bold text-base px-4 py-1 rounded-md shadow-md z-10">
              خوش آمدید
            </span>
            <span className="hidden sm:inline-block absolute right-12 -bottom-2 -rotate-3 bg-[#E03A2F] text-white font-bold text-sm px-4 py-1.5 rounded-md shadow-md z-10">
              Lahore, for now
            </span>

            <h2 className="font-display font-bold text-6xl sm:text-8xl md:text-[9.5rem] tracking-tight text-[#0A3D91] leading-none select-none">
              Dairy King.
            </h2>
          </div>

          {/* Row of Kawaii Dairy Characters */}
          <div className="mt-14 flex items-end justify-center gap-4 sm:gap-8 flex-wrap">
            {MASCOTS.map((m, idx) => (
              <div
                key={m.name}
                style={{ animationDelay: `${idx * 0.35}s` }}
                className="group relative flex flex-col items-center animate-float-slow"
              >
                <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border-4 border-white shadow-xl">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Kawaii Face Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10">
                    <div className="flex gap-3 bg-white/90 px-2.5 py-1 rounded-full shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-[#2E1A0F]" />
                      <span className="w-2 h-2 rounded-full bg-[#2E1A0F]" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Gold Bar */}
        <div className="bg-[#FFD426] text-[#2E1A0F] mt-4 py-5 px-5 sm:px-10">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-bold">
            <div className="flex flex-wrap items-center gap-5">
              {['order', 'menu', 'dairy', 'visit'].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => onNavigate(sec)}
                  className="capitalize underline underline-offset-4 hover:text-[#0A3D91] cursor-pointer"
                >
                  {sec}
                </button>
              ))}
              <a
                href="tel:03082220022"
                className="underline underline-offset-4 hover:text-[#0A3D91]"
              >
                Call 0308-2220022
              </a>
            </div>
            <p className="text-xs font-semibold text-[#2E1A0F]/80 text-center sm:text-right">
              Dairy King • 122-J, Oppo Amaan Plaza, Johar Town, Lahore • Powered by Supabase
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
