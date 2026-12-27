import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StoryPathSection } from './components/StoryPathSection';
import { MenuSection } from './components/MenuSection';
import { DairyCarouselSection } from './components/DairyCarouselSection';
import { VisitFooterSection } from './components/VisitFooterSection';
import { CartDrawer } from './components/CartDrawer';
import { DAIRY_PRODUCTS, DairyProduct } from './data/products';
import { CartItem, fetchDairyProducts } from './lib/supabase';
import { soundEngine } from './utils/sound';

export function App() {
  const [products, setProducts] = useState<DairyProduct[]>(DAIRY_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState('order');

  useEffect(() => {
    fetchDairyProducts().then(({ products: loaded }) => {
      setProducts(loaded);
    });
  }, []);

  useEffect(() => {
    const sections = ['order', 'menu', 'dairy', 'visit'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 220;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.enabled = next;
    if (next) soundEngine.playPop(560);
  };

  const handleAddToCart = (product: DairyProduct, quantity = 1) => {
    soundEngine.playAddToTray();
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    soundEngine.playPop(480);
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleNavigate = (sectionId: string) => {
    soundEngine.playPop(500);
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FFFDF2] text-[#2E1A0F]">
      <Navbar
        activeSection={activeSection}
        cartCount={cartCount}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenCart={() => {
          soundEngine.playPop(540);
          setCartOpen(true);
        }}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection
          products={products}
          onAddToCart={handleAddToCart}
          onSwitchProduct={() => soundEngine.playSwitch()}
        />

        <StoryPathSection
          products={products}
          onQuickAdd={(product) => handleAddToCart(product, 1)}
        />

        <MenuSection products={products} onAddToCart={handleAddToCart} />

        <DairyCarouselSection />
      </main>

      <VisitFooterSection onNavigate={handleNavigate} />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}

export default App;
