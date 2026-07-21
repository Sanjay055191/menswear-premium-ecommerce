import { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Star,
  ShoppingBag,
  Minus,
  Plus,
  ArrowLeft,
} from 'lucide-react';
import {
  fetchProducts,
  fetchProductBySlug,
  fetchProductImages,
  fetchProductReviews,
  addProductReview,
  formatPrice,
} from '../lib/api';
import type {
  ProductWithCategory,
  ProductImage,
  ProductReview,
} from '../lib/supabase';
import { useCart } from '../context/CartContext';



export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { add, open } = useCart();
  const [product, setProduct] = useState<ProductWithCategory | null>(null);
  const [related, setRelated] = useState<ProductWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  const [galleryImages, setGalleryImages] = useState<ProductImage[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
const [selectedSize, setSelectedSize] = useState('M');
const [selectedColor, setSelectedColor] = useState('Black');
  
const [reviewName, setReviewName] = useState('');
const [reviewRating, setReviewRating] = useState(5);
const [reviewText, setReviewText] = useState('');
const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!slug) return;
      setLoading(true);
      setError(null);
      setQty(1);
      try {
        const prod = await fetchProductBySlug(slug);
        if (cancelled) return;
        if (!prod) {
          setError('Product not found.');
          setProduct(null);
        } else {
          setProduct(prod);

console.log("Product ID:", prod.id);
const images = await fetchProductImages(prod.id);
console.log(images);

const productReviews = await fetchProductReviews(prod.id);
setReviews(productReviews);

setGalleryImages(images);


          if (prod.category_id) {
            const catProducts = await fetchProducts(prod.category?.slug);
            if (cancelled) return;
            setRelated(
              catProducts
                .filter((p) => p.id !== prod.id)
                .slice(0, 4)
            );
          }
        }
      } catch {
        if (!cancelled) setError('Unable to load product.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  
    const handleSubmitReview = async () => {
  if (!product) return;

  if (!reviewName.trim() || !reviewText.trim()) {
    alert('Please enter your name and review.');
    return;
  }

  try {
    setSubmittingReview(true);

    await addProductReview(
      product.id,
      reviewName,
      reviewRating,
      reviewText
    );

    const updatedReviews = await fetchProductReviews(product.id);
    setReviews(updatedReviews);

    setReviewName('');
    setReviewRating(5);
    setReviewText('');

    alert('Review submitted successfully!');
  } catch (error) {
    console.error(error);
    alert('Failed to submit review.');
  } finally {
    setSubmittingReview(false);
  }
};

const handleAdd = () => {
    if (!product) return;
    add(
      {
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image_url: product.image_url,
        size: selectedSize,
      },
      qty
    );
    open();
  };


  const stockStatus = useMemo(() => {
    if (!product) return 'Out of Stock';
    if (product.rating < 2.5) return 'Low Stock';
    return 'In Stock';
  }, [product]);

  const availabilityClass =
    stockStatus === 'In Stock'
      ? 'text-emerald-600 dark:text-emerald-400'
      : stockStatus === 'Low Stock'
      ? 'text-amber-600 dark:text-amber-400'
      : 'text-red-500 dark:text-red-400';

  if (loading) {
    return (
      <div className="pt-32 pb-20 text-center text-ink-400">Loading product…</div>
    );
  }

  if (error || !product) {
    return (
      <div className="pt-32 pb-20 container-x text-center">
        <p className="text-red-500">{error ?? 'Product not found.'}</p>
        <Link to="/shop" className="mt-4 inline-block text-accent-500 text-sm">
          Back to shop
        </Link>
      </div>
    );
  }

  const hasDiscount =
    product.compare_at_price && product.compare_at_price > product.price;

  const deliveryEligible = product.price >= 1000;

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="container-x">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs text-ink-500 hover:text-accent-500 transition-colors mb-6"
        >
          <ArrowLeft size={14} />
          Back
        </button>

        <nav className="flex items-center gap-1.5 text-xs text-ink-400 mb-8">
          <Link to="/" className="hover:text-accent-500 transition-colors">Home</Link>
          <ChevronRight size={13} />
          <Link to="/shop" className="hover:text-accent-500 transition-colors">Shop</Link>
          {product.category && (
            <>
              <ChevronRight size={13} />
              <Link
                to={`/shop/${product.category.slug}`}
                className="hover:text-accent-500 transition-colors"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <ChevronRight size={13} />
          <span className="text-ink-900 dark:text-ink-50 font-medium">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16">
          <div>
    
            <div className="grid gap-4">

         <div className="overflow-hidden rounded-3xl border border-ink-200 dark:border-ink-700">
  <img
    src={
      galleryImages.length > 0
        ? galleryImages[selectedImage].image_url
        : product.image_url
    }
    alt={product.name}
    className="w-full aspect-[4/5] object-cover"
  />
</div>

 <div className="grid grid-cols-4 gap-3">
  {(galleryImages.length > 0
    ? galleryImages
    : [{ id: 'main', image_url: product.image_url }]
  ).map((image, index) => (
    <button
      key={image.id}
      type="button"
      onClick={() => setSelectedImage(index)}
      className={`overflow-hidden rounded-xl border-2 transition-all ${
        selectedImage === index
          ? 'border-accent-500'
          : 'border-ink-200 dark:border-ink-700'
      }`}
    >
      <img
        src={image.image_url}
        alt={product.name}
        className="h-24 w-full object-cover"
      />
    </button>
  ))}
</div>
            </div>

            <div className="mt-10 rounded-3xl border border-ink-200 dark:border-ink-800 bg-white/70 dark:bg-ink-950/70 p-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 font-medium mb-2">
                    Customer Ratings
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }, (_, idx) => (
                        <Star
                          key={idx}
                          size={18}
                          className={
                            idx < Math.floor(product.rating)
                              ? 'fill-accent-500 text-accent-500'
                              : 'text-ink-300 dark:text-ink-700'
                          }
                        />
                      ))}
                    </div>
                    <span className="text-sm text-ink-900 dark:text-ink-50 font-semibold">
                      {product.rating.toFixed(1)}/5
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 font-medium mb-2">
                    Availability
                  </p>
                  <p className={`text-sm font-semibold ${availabilityClass}`}>
                    {stockStatus}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 border-t border-ink-200 dark:border-ink-700 pt-6">
                <div className="rounded-2xl bg-ink-100 dark:bg-ink-900 p-4">
                  <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 mb-2">
                    Delivery
                  </p>
                  <p className="text-sm text-ink-700 dark:text-ink-200">
                    {deliveryEligible ? 'Free delivery available' : 'Standard delivery charges apply'}
                  </p>
                  <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
                    Estimated delivery: 3-5 business days
                  </p>
                </div>
                <div className="rounded-2xl bg-ink-100 dark:bg-ink-900 p-4">
                  <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 mb-2">
                    Returns
                  </p>
                  <p className="text-sm text-ink-700 dark:text-ink-200">
                    Easy returns within 30 days of receipt.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-[5.5rem]">
            {product.category && (
              <p className="text-xs uppercase tracking-widest text-accent-600 dark:text-accent-400 font-medium mb-3">
                {product.category.name}
              </p>
            )}
            <h1 className="font-display text-4xl lg:text-5xl font-light text-ink-900 dark:text-ink-50 text-balance">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={15}
                    className={
                      i <= Math.round(product.rating)
                        ? 'fill-accent-500 text-accent-500'
                        : 'text-ink-300 dark:text-ink-700'
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-ink-500 dark:text-ink-300">
                {product.rating.toFixed(1)} / 5
              </span>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <span className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
                {formatPrice(product.price)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-ink-400 line-through">
                  {formatPrice(product.compare_at_price as number)}
                </span>
              )}
            </div>

            <p className="mt-6 text-ink-600 dark:text-ink-300 leading-relaxed">
              {product.description}
            </p>
            <div className="mt-8">
  <p className="text-sm font-medium text-ink-900 dark:text-ink-50 mb-3">
    Select Size
  </p>

  <div className="flex gap-3">
    {['S', 'M', 'L', 'XL'].map((size) => (
      <button
        key={size}
        type="button"
        onClick={() => setSelectedSize(size)}
        className={`w-12 h-12 rounded-lg border text-sm font-medium transition-all ${
          selectedSize === size
            ? 'bg-ink-900 text-white dark:bg-white dark:text-ink-900 border-ink-900 dark:border-white'
            : 'border-ink-300 dark:border-ink-700 hover:border-accent-500'
        }`}
      >
        {size}
      </button>
    ))}
  </div>
</div>
<div className="mt-8">
  <p className="text-sm font-medium text-ink-900 dark:text-ink-50 mb-3">
    Select Color
  </p>

  <div className="flex gap-3 flex-wrap">
    {[
      { name: 'Black', color: '#000000' },
      { name: 'White', color: '#FFFFFF' },
      { name: 'Blue', color: '#2563EB' },
      { name: 'Brown', color: '#8B4513' },
    ].map((item) => (
      <button
        key={item.name}
        type="button"
        onClick={() => setSelectedColor(item.name)}
        className={`w-10 h-10 rounded-full border-4 transition-all ${
          selectedColor === item.name
            ? 'border-accent-500 scale-110'
            : 'border-gray-300'
        }`}
        style={{ backgroundColor: item.color }}
        title={item.name}
      />
    ))}
  </div>

  <p className="mt-3 text-sm text-ink-500 dark:text-ink-300">
    Selected Color:
    <span className="font-semibold text-ink-900 dark:text-ink-50 ml-1">
      {selectedColor}
    </span>
  </p>
</div>

            <div className="mt-8 rounded-3xl border border-ink-200 dark:border-ink-800 bg-white/70 dark:bg-ink-950/70 p-6">
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 font-medium mb-2">
                    Product details
                  </p>
                  <div className="grid gap-3 text-sm text-ink-700 dark:text-ink-200">
                    <div className="flex justify-between">
                      <span>Material</span>
                      <span>Soft cotton blend</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Category</span>
                      <span>{product.category?.name ?? 'Lifestyle'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Brand</span>
                      <span>{product.brand ?? 'TrendWear'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Weight</span>
                      <span>220g</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Warranty</span>
                      <span>6 months</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 font-medium mb-2">
                    Availability
                  </p>
                  <p className={`text-sm font-semibold ${availabilityClass}`}>
                    {stockStatus}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <span className="text-sm text-ink-500 dark:text-ink-300">Quantity</span>
              <div className="flex items-center border border-ink-200 dark:border-ink-700">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-ink-600 dark:text-ink-300 hover:text-accent-500 disabled:opacity-50 disabled:pointer-events-none"
                  aria-label="Decrease quantity"
                  disabled={qty === 1}
                >
                  <Minus size={14} />
                </button>
                <span className="px-4 text-sm text-ink-900 dark:text-ink-50 min-w-[3ch] text-center">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="p-2.5 text-ink-600 dark:text-ink-300 hover:text-accent-500"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <button
              onClick={handleAdd}
              className="mt-8 w-full bg-ink-900 dark:bg-white text-white dark:text-ink-900 py-4 text-sm font-medium tracking-wide hover:bg-accent-500 hover:text-white transition-colors inline-flex items-center justify-center gap-2"
            >
              <ShoppingBag size={16} />
              Add to Bag
            </button>
            <button
  onClick={() => {
    handleAdd();
    navigate('/checkout');
  }}
  className="mt-4 w-full border border-ink-900 dark:border-white text-ink-900 dark:text-white py-4 text-sm font-medium tracking-wide hover:bg-ink-900 hover:text-white dark:hover:bg-white dark:hover:text-ink-900 transition-colors"
>
  Buy Now
</button>

            <div className="mt-6 text-sm text-ink-500 dark:text-ink-300 space-y-2">
              <p>{deliveryEligible ? 'Eligible for free delivery' : 'Standard delivery applies'}</p>
              <p>Estimated delivery in 3-5 business days.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <div className="rounded-3xl border border-ink-200 dark:border-ink-800 bg-white/70 dark:bg-ink-950/70 p-6">
              <h2 className="font-display text-2xl text-ink-900 dark:text-ink-50 mb-4">
                Product specifications
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 text-sm text-ink-600 dark:text-ink-300">
                <div className="rounded-2xl bg-ink-100 dark:bg-ink-900 p-4">
                  <p className="font-medium text-ink-900 dark:text-ink-50">Material</p>
                  <p className="mt-2">Soft cotton blend</p>
                </div>
                <div className="rounded-2xl bg-ink-100 dark:bg-ink-900 p-4">
                  <p className="font-medium text-ink-900 dark:text-ink-50">Category</p>
                  <p className="mt-2">{product.category?.name ?? 'Lifestyle'}</p>
                </div>
                <div className="rounded-2xl bg-ink-100 dark:bg-ink-900 p-4">
                  <p className="font-medium text-ink-900 dark:text-ink-50">Brand</p>
                  <p className="mt-2">{product.brand ?? 'TrendWear'}</p>
                </div>
                <div className="rounded-2xl bg-ink-100 dark:bg-ink-900 p-4">
                  <p className="font-medium text-ink-900 dark:text-ink-50">Weight</p>
                  <p className="mt-2">220g</p>
                </div>
                <div className="rounded-2xl bg-ink-100 dark:bg-ink-900 p-4 sm:col-span-2">
                  <p className="font-medium text-ink-900 dark:text-ink-50">Warranty</p>
                  <p className="mt-2">6 months manufacturer warranty</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-ink-200 dark:border-ink-800 bg-white/70 dark:bg-ink-950/70 p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 font-medium">
                    Customer reviews
                  </p>
                  <p className="text-sm text-ink-600 dark:text-ink-300 mt-1">
                    Read what others are saying.
                  </p>
                </div>
                <span className="rounded-full bg-ink-100 dark:bg-ink-900 px-3 py-1 text-xs font-semibold text-ink-700 dark:text-ink-200">
                  {reviews.length} reviews
                </span>
              </div>
             <div className="space-y-4">
  {reviews.length === 0 ? (
    <p className="text-sm text-ink-500 dark:text-ink-400">
      No reviews yet.
    </p>
  ) : (
    reviews.map((review) => (
      <div
        key={review.id}
        className="rounded-3xl bg-ink-100 dark:bg-ink-900 p-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-semibold text-ink-900 dark:text-ink-50">
              {review.name}
            </p>

            <p className="text-xs text-ink-500 dark:text-ink-400 mt-1">
              {new Date(review.created_at).toLocaleDateString()}
            </p>
          </div>

          <div className="flex items-center gap-1 text-amber-500">
            {Array.from({ length: 5 }, (_, idx) => (
              <Star
                key={idx}
                size={14}
                className={
                  idx < Math.round(review.rating)
                    ? 'fill-amber-500'
                    : 'text-ink-300 dark:text-ink-700'
                }
              />
            ))}

            <span className="text-xs text-ink-500 dark:text-ink-400">
              {review.rating.toFixed(1)}
            </span>
          </div>
        </div>

        <p className="mt-3 text-sm text-ink-600 dark:text-ink-300">
          {review.review}
        </p>
      </div>
    ))
  )}
</div>

<div className="mt-12 border rounded-2xl p-6 bg-white dark:bg-ink-900">
  <h3 className="font-display text-2xl mb-6">
    Write a Review
  </h3>

  <div className="space-y-4">
    <input
      type="text"
      placeholder="Your Name"
      value={reviewName}
      onChange={(e) => setReviewName(e.target.value)}
      className="w-full border rounded-lg px-4 py-3 dark:bg-ink-800"
    />

    <div>
      <label className="block mb-2 font-medium">
        Rating
      </label>

      <select
        value={reviewRating}
        onChange={(e) => setReviewRating(Number(e.target.value))}
        className="w-full border rounded-lg px-4 py-3 dark:bg-ink-800"
      >
        <option value={5}>★★★★★ (5)</option>
        <option value={4}>★★★★☆ (4)</option>
        <option value={3}>★★★☆☆ (3)</option>
        <option value={2}>★★☆☆☆ (2)</option>
        <option value={1}>★☆☆☆☆ (1)</option>
      </select>
    </div>

    <textarea
      rows={5}
      placeholder="Write your review..."
      value={reviewText}
      onChange={(e) => setReviewText(e.target.value)}
      className="w-full border rounded-lg px-4 py-3 dark:bg-ink-800"
    />

    <button
      onClick={handleSubmitReview}
      disabled={submittingReview}
      className="bg-accent-500 text-white px-6 py-3 rounded-lg hover:bg-accent-600 disabled:opacity-50"
    >
      {submittingReview ? 'Submitting...' : 'Submit Review'}
    </button>
  </div>
</div>
          </div>
          </div>
          <div className="rounded-3xl border border-ink-200 dark:border-ink-800 bg-white/70 dark:bg-ink-950/70 p-6">
            <h2 className="font-display text-2xl text-ink-900 dark:text-ink-50 mb-4">
              Related products
            </h2>
            <div className="space-y-4">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  className="group block rounded-3xl border border-transparent bg-ink-100 dark:bg-ink-900 p-4 transition-all hover:border-accent-500/20 hover:bg-white/80 dark:hover:bg-ink-900"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="h-20 w-20 rounded-3xl object-cover"
                    />
                    <div>
                      <p className="font-medium text-ink-900 dark:text-ink-50">{p.name}</p>
                      <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">{formatPrice(p.price)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
