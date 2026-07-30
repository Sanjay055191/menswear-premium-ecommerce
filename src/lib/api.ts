import {
  supabase,
  type Category,
  type ProductWithCategory,
  type ProductImage,
  type ProductReview,
  type Order,
  type OrderItem,
} from './supabase';

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function fetchFeaturedProducts(): Promise<ProductWithCategory[]> {
  const { data, error } = await supabase
    .from('products')
.select('*, category:categories(*)')
.eq('is_featured', true)
.eq('is_deleted', false)
.order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchProducts(
  categorySlug?: string
): Promise<ProductWithCategory[]> {
  let query = supabase
  .from('products')
  .select('*, category:categories(*)')
  .eq('is_deleted', false)
  .order('created_at', { ascending: false });

  if (categorySlug) {
    const { data: cat } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', categorySlug)
      .maybeSingle();
    if (cat) query = query.eq('category_id', cat.id);
    else return [];
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function fetchProductBySlug(
  slug: string
): Promise<ProductWithCategory | null> {
  const { data, error } = await supabase
    .from('products')
.select('*, category:categories(*)')
.eq('slug', slug)
.eq('is_deleted', false)
.maybeSingle();
  if (error) throw error;
  return data;
}

const PRODUCT_SELECT = '*, category:categories(*)';

function sanitizeSearchQuery(query: string): string {
  return query.trim().replace(/\s+/g, ' ');
}

function toIlikePattern(query: string): string {
  const escaped = query.replace(/[%_\\]/g, '\\$&');
  return `%${escaped}%`;
}

export function filterProductsByQuery(
  products: ProductWithCategory[],
  query: string
): ProductWithCategory[] {
  const q = sanitizeSearchQuery(query);
  if (!q) return products;

  const needle = q.toLowerCase();
  return products.filter((product) => {
    const searchableText = [
      product.name,
      product.brand ?? '',
      product.description,
      product.category?.name ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(needle);
  });
}

export async function searchProducts(
  query: string
): Promise<ProductWithCategory[]> {
  const q = sanitizeSearchQuery(query);
  if (!q) return [];

  const term = toIlikePattern(q);

  const [categoriesRes, byNameRes, byBrandRes, byDescriptionRes] = await Promise.all([
    supabase.from('categories').select('id').ilike('name', term),
    supabase.from('products').select(PRODUCT_SELECT).ilike('name', term),
    supabase.from('products').select(PRODUCT_SELECT).ilike('brand', term),
    supabase.from('products').select(PRODUCT_SELECT).ilike('description', term),
  ]);

  if (categoriesRes.error) throw categoriesRes.error;
  if (byNameRes.error) throw byNameRes.error;
  if (byBrandRes.error) throw byBrandRes.error;
  if (byDescriptionRes.error) throw byDescriptionRes.error;

  const byBrand = byBrandRes.data ?? [];
  const byDescription = byDescriptionRes.data ?? [];

  const categoryIds = categoriesRes.data?.map((c) => c.id) ?? [];

  let byCategory: ProductWithCategory[] = [];
  if (categoryIds.length > 0) {
    const { data, error } = await supabase
      .from('products')
      .select(PRODUCT_SELECT)
      .in('category_id', categoryIds)
      .order('created_at', { ascending: false });
    if (error) throw error;
    byCategory = data ?? [];
  }

  const merged = new Map<string, ProductWithCategory>();
  for (const product of [
    ...(byNameRes.data ?? []),
    ...byBrand,
    ...byDescription,
    ...byCategory,
  ]) {
    merged.set(product.id, product);
  }

  return [...merged.values()];
}

export async function subscribeNewsletter(email: string): Promise<void> {
  const { error } = await supabase
    .from('newsletter_subscribers')
    .insert([{ email }]);
  if (error) throw error;
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export async function fetchProductImages(
  productId: string
): Promise<ProductImage[]> {
  const { data, error } = await supabase
    .from('product_images')
    .select('*')
    .eq('product_id', productId)
    .order('sort_order', { ascending: true });

  if (error) throw error;

  return data ?? [];
}
export async function fetchProductReviews(
  productId: string
): Promise<ProductReview[]> {
  const { data, error } = await supabase
    .from('product_reviews')
    .select('*')
    .eq('product_id', productId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return data ?? [];
}
export async function addProductReview(
  productId: string,
  name: string,
  rating: number,
  review: string
): Promise<void> {
  const { error } = await supabase
    .from('product_reviews')
    .insert([
      {
        product_id: productId,
        name,
        rating,
        review,
      },
    ]);

  if (error) throw error;
}

export type CheckoutFormData = {
  shipping: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
};

type CreateOrderParams = {
  userId: string;
  totalAmount: number;
  shippingAddress: CheckoutFormData['shipping'];
  paymentMethod: string;
  items: Array<{ productId: string; name: string; price: number; quantity: number; imageUrl?: string; size?: string }>;
};

export async function createOrder({
  userId,
  totalAmount,
  shippingAddress,
  paymentMethod,
  items,
}: CreateOrderParams): Promise<Order> {

  // Create Order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: userId,
      total_amount: totalAmount,
      shipping_address: shippingAddress,
      billing_address: shippingAddress,
      payment_method: paymentMethod,
      status: "pending",
    })
    .select()
    .single();

  if (orderError) throw orderError;

  if (!order) {
    throw new Error("Failed to create order");
  }

  // Create Order Items
  const orderItems = items.map((item) => ({
    order_id: order.id,
    product_id: item.productId,
    product_name: item.name,
    price: item.price,
    quantity: item.quantity,
    image_url: item.imageUrl ?? null,
    size: item.size ?? null,
  }));

  const { error: itemError } = await supabase
    .from("order_items")
    .insert(orderItems);

  if (itemError) {
    throw itemError;
  }

  return order;
}

export async function fetchUserOrders(userId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function fetchOrderDetails(orderId: string): Promise<(Order & { order_items: OrderItem[] }) | null> {
  const { data, error } = await supabase
    .from("orders")
    .select(`
  *,
  order_items(
    *,
    products(
      name,
      image_url
    )
  )
`)
    .eq("id", orderId)
    .single();

  if (error) throw error;
  return data;
}

