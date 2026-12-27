import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { DAIRY_PRODUCTS, DairyProduct } from '../data/products';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured =
  Boolean(supabaseUrl) &&
  Boolean(supabaseAnonKey) &&
  !supabaseUrl?.includes('your-project-id') &&
  !supabaseAnonKey?.includes('your-anon-key');

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export interface CartItem {
  product: DairyProduct;
  quantity: number;
}

export interface OrderPayload {
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  area: string;
  paymentMethod: 'Cash on Delivery' | 'JazzCash' | 'EasyPaisa';
  notes: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface OrderResult {
  orderCode: string;
  source: 'supabase' | 'local';
  createdAt: string;
}

export async function fetchDairyProducts(): Promise<{
  products: DairyProduct[];
  source: 'supabase' | 'local';
}> {
  if (!supabase) {
    return { products: DAIRY_PRODUCTS, source: 'local' };
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('in_stock', true);

    if (error || !data || data.length === 0) {
      return { products: DAIRY_PRODUCTS, source: 'local' };
    }

    const mapped: DairyProduct[] = data.map((row) => {
      const localMatch = DAIRY_PRODUCTS.find((p) => p.id === row.id);
      return {
        id: row.id,
        name: row.name,
        shortName: localMatch?.shortName ?? row.name,
        tagline: row.tagline,
        description: row.description,
        price: row.price,
        unit: row.unit,
        category: row.category,
        badge: row.badge ?? localMatch?.badge ?? 'Fresh',
        image: row.image_url || localMatch?.image || '/images/milk-hero.jpg',
        isHero: Boolean(row.is_hero),
        heroBg: localMatch?.heroBg ?? '#1FB6FF',
        heroAccent: localMatch?.heroAccent ?? '#0A3D91',
        heroText: localMatch?.heroText ?? '#FFFFFF',
        badgeBg: localMatch?.badgeBg ?? '#2E1A0F',
        badgeText: localMatch?.badgeText ?? '#FFD426',
        floatingLabel: localMatch?.floatingLabel ?? 'Quality & Quantity',
      };
    });

    return { products: mapped, source: 'supabase' };
  } catch {
    return { products: DAIRY_PRODUCTS, source: 'local' };
  }
}

export async function submitDairyOrder(payload: OrderPayload): Promise<OrderResult> {
  const orderCode = `DK-${Math.floor(100000 + Math.random() * 900000)}`;
  const createdAt = new Date().toISOString();

  if (supabase) {
    try {
      const { data: orderRow, error: orderError } = await supabase
        .from('orders')
        .insert({
          order_code: orderCode,
          customer_name: payload.customerName,
          customer_phone: payload.customerPhone,
          delivery_address: payload.deliveryAddress,
          area: payload.area,
          payment_method: payload.paymentMethod,
          notes: payload.notes,
          subtotal: payload.subtotal,
          delivery_fee: payload.deliveryFee,
          total: payload.total,
          status: 'pending',
        })
        .select('id, order_code, created_at')
        .single();

      if (!orderError && orderRow) {
        const orderItems = payload.items.map((item) => ({
          order_id: orderRow.id,
          product_id: item.product.id,
          product_name: item.product.name,
          unit: item.product.unit,
          unit_price: item.product.price,
          quantity: item.quantity,
          line_total: item.product.price * item.quantity,
        }));

        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(orderItems);

        if (!itemsError) {
          return {
            orderCode: orderRow.order_code,
            source: 'supabase',
            createdAt: orderRow.created_at,
          };
        }
      }
    } catch {
      // Fallback to local storage receipt if Supabase is unreachable
    }
  }

  const existing = JSON.parse(localStorage.getItem('dairy_king_orders') || '[]');
  existing.unshift({ orderCode, ...payload, createdAt });
  localStorage.setItem('dairy_king_orders', JSON.stringify(existing.slice(0, 20)));

  return {
    orderCode,
    source: 'local',
    createdAt,
  };
}
