import { Link } from "react-router-dom";

const categories = [
  {
    name: "Jackets",
    slug: "jackets",
    image: "/images/products/Jackets/bomber-jacket/1.jpg",
  },
  {
    name: "Shirts",
    slug: "shirts",
    image: "/images/products/shirts/slim-fit-shirt/1.jpg",
  },
  {
    name: "T-Shirts",
    slug: "t-shirts",
    image: "/images/products/T-shirt/oversized-cotton-tee/1.jpg",
  },
  {
    name: "Jeans",
    slug: "jeans",
    image: "/images/products/Jeans/relaxed-fit-jeans/1.jpg",
  },
  {
    name: "Trousers",
    slug: "trousers",
    image: "/images/products/Trousers/cotton-chinos/1.jpg",
  },
  {
    name: "Shoes",
    slug: "shoes",
    image: "/images/products/Shoes/leather-loafers/1.jpg",
  },
];

export default function Categories() {
  return (
    <main className="min-h-screen bg-white dark:bg-ink-950">
      <div className="container-x py-24">
        <h1 className="text-5xl font-display font-semibold text-center mb-3">
          Shop by Category
        </h1>

        <p className="text-center text-ink-500 dark:text-ink-400 mb-12">
          Explore our premium men's fashion collection.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/shop/${category.slug}`}
              className="group overflow-hidden rounded-3xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-sm hover:shadow-xl transition"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-72 w-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="p-6">
                <h2 className="text-2xl font-semibold">
                  {category.name}
                </h2>

                <p className="mt-2 text-ink-500 dark:text-ink-400">
                  View Collection →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}