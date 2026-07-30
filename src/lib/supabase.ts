import { createClient } from '@supabase/supabase-js';



const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;

const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;



console.log('SUPABASE URL:', supabaseUrl);

console.log('SUPABASE KEY:', supabaseAnonKey.substring(0,20));



export const supabase = createClient(supabaseUrl, supabaseAnonKey);



export type Category = {

  id: string;

  name: string;

  slug: string;

  description: string | null;

  image_url: string;

};



export type Product = {

  id: string;

  name: string;

  slug: string;

  description: string;

  price: number;

  compare_at_price: number | null;

  image_url: string;

  category_id: string | null;

  brand: string | null;

  rating: number;

  review_count: number;

  is_featured: boolean;

  created_at: string;
  
};



export type ProductWithCategory = Product & {

  category: Category | null;

};



export type ProductImage = {

  id: string;

  product_id: string;

  image_url: string;

  sort_order: number;

};

export type ProductReview = {

  id: string;

  product_id: string;

  name: string;

  rating: number;

  review: string;

  created_at: string;

};



export type Order = {

  id: string;

  user_id: string;

  total_amount: number;

  status: string;

shipping_address: {

  fullName: string;

  email: string;

  phone: string;

  address: string;

  city: string;

  state: string;

  zip: string;

  country: string;

};

  payment_method: string;

  created_at: string;

};



export type OrderItem = {

  id: string;

  order_id: string;

  product_id: string;

  quantity: number;

  price: number;

  created_at: string;



  products?: {

    name: string;

    image_url: string;

  };

};
