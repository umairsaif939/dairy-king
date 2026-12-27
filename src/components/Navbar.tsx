import React from 'react';
import { Volume2, VolumeX, ShoppingBag, Crown } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCart: () => void;
  onNavigate: (section: string) => void;
}

const NAV_ITEMS = [
  { id: 'order', label: 'Order' },
  { id: 'menu', label: 'Menu' },
  { id: 'dairy', label: 'Dairy' },
  { id: 'visit', label: 'Visit' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  cartCount,
  soundEnabled,
  onToggleSound,
  onOpenCart,
  onNavigate,
}) => {
  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand Pill */}
        <a
          href="#order"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('order');
          }}
          className="pointer-events-auto group flex items-center gap-2 bg-[#FFD426] border-2 border-[#2E1A0F]/10 shadow-[0_6px_20px_rgba(46,26,15,0.14)] px-4 py-2 rounded-2xl -rotate-2 hover:rotate-0 transition-transform duration-300"
        >
          <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#0A3D91]">
            Dairy King.
          </span>
          <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#0A3D91] text-[#FFD426] group-hover:scale-110 transition-transform">
            <Crown className="w-4 h-4 fill-[#FFD426]" />
          </span>
        </a>

        {/* Center Navigation Pill */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden md:flex items-center gap-1 bg-[#FFFDF2]/95 backdrop-blur-md px-2 py-1.5 rounded-full shadow-[0_8px_28px_rgba(46,26,15,0.12)] border border-[#2E1A0F]/10"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#FFD426] text-[#2E1A0F] shadow-sm scale-[1.03]'
                    : 'text-[#2E1A0F]/80 hover:text-[#0A3D91] hover:bg-[#FFD426]/20'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Sound + My Tray */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Sound On' : 'Sound Off'}
            className="w-11 h-11 rounded-full bg-[#FFFDF2]/95 backdrop-blur-md border border-[#2E1A0F]/10 shadow-[0_6px_20px_rgba(46,26,15,0.12)] flex items-center justify-center text-[#2E1A0F] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 opacity-50" />}
          </button>

          <button
            onClick={onOpenCart}
            className="flex items-center gap-2.5 bg-[#FFFDF2]/95 backdrop-blur-md border border-[#2E1A0F]/10 shadow-[0_6px_20px_rgba(46,26,15,0.14)] pl-4 pr-2.5 py-2 rounded-full hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#0A3D91] sm:hidden" />
            <span className="font-bold text-sm text-[#2E1A0F]">My tray</span>
            <span
              className={`min-w-7 h-7 px-2 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors ${
                cartCount > 0
                  ? 'bg-[#0A3D91] text-[#FFD426]'
                  : 'bg-[#2E1A0F] text-[#FFFDF2]'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Floating Nav */}
      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
        <nav className="flex items-center gap-1 bg-[#FFFDF2]/95 backdrop-blur-md px-2 py-1.5 rounded-full shadow-[0_8px_28px_rgba(46,26,15,0.2)] border border-[#2E1A0F]/10">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FFD426] text-[#2E1A0F]'
                    : 'text-[#2E1A0F]/75'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
