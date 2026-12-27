-- Dairy King Supabase Schema
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard)

create extension if not exists "pgcrypto";

-- 1. Products table
create table if not exists public.products (
  id text primary key,
  name text not null,
  tagline text not null,
  description text not null,
  price integer not null,
  unit text not null default '1 Litre',
  category text not null default 'dairy',
  badge text,
  image_url text,
  is_hero boolean default false,
  in_stock boolean default true,
  created_at timestamptz default now()
);

-- 2. Orders table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  area text default 'Johar Town, Lahore',
  payment_method text not null default 'Cash on Delivery',
  notes text,
  subtotal integer not null,
  delivery_fee integer not null default 100,
  total integer not null,
  status text not null default 'pending',
  created_at timestamptz default now()
);

-- 3. Order items table
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null,
  product_name text not null,
  unit text not null,
  unit_price integer not null,
  quantity integer not null check (quantity > 0),
  line_total integer not null
);

-- Enable Row Level Security
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Public read access for products
create policy "Anyone can view Dairy King products"
  on public.products for select
  using (true);

-- Public insert access for placing orders (guest checkout)
create policy "Anyone can place an order"
  on public.orders for insert
  with check (true);

create policy "Anyone can insert order items"
  on public.order_items for insert
  with check (true);

-- Seed Dairy King products
insert into public.products (id, name, tagline, description, price, unit, category, badge, image_url, is_hero)
values
  ('fresh-milk', 'Pure Fresh Milk', 'Farm fresh, zero compromise.', '100% pure, unpasteurized farm-fresh buffalo & cow milk chilled right from morning milking.', 220, '1 Litre', 'milk', 'Farm fresh', '/images/milk-hero.jpg', true),
  ('creamy-yogurt', 'Creamy Yogurt', 'Thick set, naturally sweet.', 'Velvety, probiotic-rich dahi set in traditional style with a thick malai layer on top.', 260, '1 Kg', 'yogurt', 'Thick set', '/images/yogurt-hero.jpg', true),
  ('royal-kheer', 'Royal Badam Kheer', 'Slow cooked in pure milk.', 'Traditional Lahore-style kheer simmered for hours with basmati, saffron, pistachios & almonds.', 380, '500g Bowl', 'desserts', 'Slow cooked', '/images/kheer-hero.jpg', true),
  ('almond-milk', 'Badam Almond Milk', 'Stone ground & chilled.', 'Rich roasted California almonds blended into chilled fresh milk with a hint of green cardamom.', 340, '500ml Bottle', 'milk', 'Stone ground', '/images/almond-hero.jpg', true),
  ('desi-ghee', 'Pure Desi Ghee', 'Golden, grainy & aromatic.', 'Hand-churned makhan slow-clarified into pure danedar desi ghee with unmistakable aroma.', 2400, '1 Kg Jar', 'ghee', 'Danedar', '/images/ghee-hero.jpg', true),
  ('sweet-lassi', 'Punjabi Sweet Lassi', 'Whipped frothy & cold.', 'Churned fresh yogurt blended with chilled milk and topped with a generous dollop of malai.', 180, 'Glass / Bottle', 'drinks', 'Chilled', '/images/yogurt-hero.jpg', false),
  ('fresh-paneer', 'Fresh Malai Paneer', 'Soft, crumbly & pure.', 'Made daily from whole fresh milk with zero preservatives — ready for karahi or grill.', 520, '500g Block', 'dairy', 'Daily batch', '/images/milk-hero.jpg', false),
  ('desi-makhan', 'White Desi Makhan', 'Hand-churned butter.', 'Unsalted, pillowy-soft white butter churned fresh every morning.', 950, '500g Tub', 'ghee', 'Morning churn', '/images/ghee-hero.jpg', false),
  ('pure-khoya', 'Danedar Khoya', 'Rich milk solids.', 'Slow-reduced whole milk solids perfect for halwa, barfi, and traditional desserts.', 780, '500g Pack', 'desserts', 'Slow reduced', '/images/kheer-hero.jpg', false),
  ('malai-rabri', 'Pista Malai Rabri', 'Layered clotted cream.', 'Rich caramelized milk layers studded with pistachios, almonds, and kewra essence.', 450, '400g Cup', 'desserts', 'House special', '/images/kheer-hero.jpg', false)
on conflict (id) do nothing;
