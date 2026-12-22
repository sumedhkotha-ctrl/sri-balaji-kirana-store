-- Add optional per-customer maximum order quantity per product
ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS max_order_qty INTEGER
  CHECK (max_order_qty IS NULL OR max_order_qty > 0);
