-- Core schema for Digital Learning & Book Sales Platform (PostgreSQL)

CREATE TABLE users (
  id UUID PRIMARY KEY,
  role VARCHAR(20) NOT NULL CHECK (role IN ('guest','registered','instructor')),
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE products (
  id UUID PRIMARY KEY,
  module VARCHAR(20) NOT NULL CHECK (module IN ('course','ebook','live_class','bookstore')),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  price_inr INTEGER NOT NULL CHECK (price_inr >= 0),
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE coupons (
  id UUID PRIMARY KEY,
  code VARCHAR(60) UNIQUE NOT NULL,
  discount_type VARCHAR(20) NOT NULL CHECK (discount_type IN ('percentage','flat','free_access')),
  discount_value NUMERIC(10,2) NOT NULL CHECK (discount_value >= 0),
  usage_limit INTEGER,
  used_count INTEGER NOT NULL DEFAULT 0,
  valid_from TIMESTAMPTZ NOT NULL,
  valid_to TIMESTAMPTZ NOT NULL,
  applicable_modules TEXT[] NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  module VARCHAR(20) NOT NULL CHECK (module IN ('course','ebook','live_class','bookstore')),
  subtotal_inr INTEGER NOT NULL CHECK (subtotal_inr >= 0),
  discount_inr INTEGER NOT NULL DEFAULT 0 CHECK (discount_inr >= 0),
  total_inr INTEGER NOT NULL CHECK (total_inr >= 0),
  payment_status VARCHAR(20) NOT NULL CHECK (payment_status IN ('pending','paid','failed','refunded')),
  payment_reference VARCHAR(120),
  coupon_id UUID REFERENCES coupons(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE order_items (
  id UUID PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  unit_price_inr INTEGER NOT NULL CHECK (unit_price_inr >= 0)
);

CREATE TABLE book_shipping_addresses (
  id UUID PRIMARY KEY,
  order_id UUID NOT NULL UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  full_address TEXT NOT NULL,
  postal_pin_code VARCHAR(6) NOT NULL,
  dtdc_serviceable BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE access_entitlements (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  product_id UUID NOT NULL REFERENCES products(id),
  access_type VARCHAR(20) NOT NULL CHECK (access_type IN ('preview','full')),
  valid_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, product_id)
);

CREATE TABLE live_class_sessions (
  id UUID PRIMARY KEY,
  product_id UUID NOT NULL REFERENCES products(id),
  meeting_provider VARCHAR(30) NOT NULL DEFAULT 'google_meet',
  meeting_link TEXT NOT NULL,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ,
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE analytics_daily_sales (
  id BIGSERIAL PRIMARY KEY,
  date_key DATE NOT NULL,
  module VARCHAR(20) NOT NULL,
  revenue_inr INTEGER NOT NULL DEFAULT 0,
  orders_count INTEGER NOT NULL DEFAULT 0,
  UNIQUE (date_key, module)
);
