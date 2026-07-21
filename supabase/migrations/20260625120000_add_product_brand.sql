-- Add brand column for product search
ALTER TABLE products ADD COLUMN IF NOT EXISTS brand text;

CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
