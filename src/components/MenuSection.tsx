import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { DairyProduct } from '../data/products';

interface MenuSectionProps {
  products: DairyProduct[];
  onAddToCart: (product: DairyProduct, quantity: number) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  products,
  onAddToCart,
}) => {
  const [hoveredProduct, setHoveredProduct] = useState<DairyProduct | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [addedId, setAddedId] = useState<string | null>(null);

  const quickAddItems = products.slice(0, 5);
  const leftColumn = products.slice(0, Math.ceil(products.length / 2));
  const rightColumn = products.slice(Math.ceil(products.length / 2));

  const handleQuickAdd = (product: DairyProduct) => {
    onAddToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 900);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      id="menu"
      onMouseMove={handleMouseMove}
      className="relative bg-[#FFFDF2] text-[#2E1A0F]"
    >
      {/* Quick-Add Dark Cocoa Strip (matching Aalu's top menu bar) */}
      <div className="bg-[#2E1A0F] text-[#FFFDF2] py-10 px-5 sm:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FFD426]">
                Quick-Add Classics
              </h2>
              <p className="text-sm text-[#FFFDF2]/75">
                Tap any staple to drop it straight into your Dairy King tray.
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider bg-[#0A3D91] text-[#FFD426] px-4 py-1.5 rounded-full">
              Fresh Daily Batch
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {quickAddItems.map((item) => {
              const isJustAdded = addedId === item.id;
              return (
                <div
                  key={item.id}
                  style={{ backgroundColor: item.heroBg, color: item.heroText }}
                  className="rounded-3xl p-4 flex items-center justify-between gap-3 shadow-lg hover:scale-[1.03] transition-transform"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image}
                      alt={item.shortName}
                      className="w-12 h-12 rounded-2xl object-cover border-2 border-white/50 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-display font-bold text-base truncate">
                        {item.shortName}
                      </div>
                      <div className="text-xs font-bold opacity-85">
                        Rs {item.price.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(item)}
                    className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-extrabold transition cursor-pointer active:scale-90 ${
                      isJustAdded
                        ? 'bg-[#2E1A0F] text-[#FFD426]'
                        : 'bg-[#FFFDF2] text-[#2E1A0F] hover:bg-[#FFD426]'
                    }`}
                  >
                    {isJustAdded ? 'Added' : 'Add'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Two-Column Interactive Menu List (matching Aalu's hover-preview menu) */}
      <div className="max-w-7xl mx-auto py-20 sm:py-28 px-5 sm:px-10 relative">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#0A3D91]">
              Full Dairy Menu
            </h2>
            <p className="text-[#2E1A0F]/70 mt-2 text-base">
              Hover to preview, click any item to add to your tray.
            </p>
          </div>
          <span className="text-xs font-bold text-[#2E1A0F]/60">
            Prices in PKR • Johar Town, Lahore
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-2">
          {[leftColumn, rightColumn].map((col, colIdx) => (
            <div key={colIdx} className="divide-y divide-[#2E1A0F]/10">
              {col.map((item) => {
                const isHovered = hoveredProduct?.id === item.id;
                const isAdded = addedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredProduct(item)}
                    onMouseLeave={() => setHoveredProduct(null)}
                    onClick={() => handleQuickAdd(item)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-display font-bold text-3xl sm:text-4xl transition-colors duration-200 ${
                          isHovered
                            ? 'text-[#0A3D91]'
                            : 'text-[#2E1A0F]/35 group-hover:text-[#0A3D91]'
                        }`}
                      >
                        {item.name}
                      </span>
                      <span className="hidden sm:inline-block text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FFD426]/40 text-[#2E1A0F] opacity-0 group-hover:opacity-100 transition-opacity">
                        {item.unit}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`font-bold text-base sm:text-lg transition-colors ${
                          isHovered ? 'text-[#2E1A0F]' : 'text-[#2E1A0F]/45'
                        }`}
                      >
                        Rs {item.price.toLocaleString()}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                          isAdded
                            ? 'bg-[#18B87A] text-white scale-110'
                            : 'bg-[#0A3D91]/10 text-[#0A3D91] group-hover:bg-[#0A3D91] group-hover:text-[#FFD426]'
                        }`}
                      >
                        {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Tilted Preview Image following Cursor */}
      {hoveredProduct && (
        <div
          style={{
            left: `${cursorPos.x + 24}px`,
            top: `${cursorPos.y - 90}px`,
          }}
          className="hidden lg:block fixed z-40 pointer-events-none w-52 h-52 rounded-3xl overflow-hidden shadow-[0_24px_50px_rgba(46,26,15,0.28)] border-4 border-white -rotate-6 transition-transform duration-150"
        >
          <img
            src={hoveredProduct.image}
            alt={hoveredProduct.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 left-2 right-2 bg-[#2E1A0F]/85 backdrop-blur-xs text-[#FFD426] text-xs font-bold px-3 py-1.5 rounded-full text-center">
            + Add {hoveredProduct.shortName}
          </div>
        </div>
      )}
    </section>
  );
};
