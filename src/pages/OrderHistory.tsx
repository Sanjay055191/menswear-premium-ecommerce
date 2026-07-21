import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { formatPrice } from '../lib/api';

type Order = {
  id: string;
  date: string;
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number;
    image_url: string;
  }[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: string;
  status: string;
};

export default function OrderHistory() {
  const orders: Order[] = JSON.parse(
    localStorage.getItem('trendwear-orders') || '[]'
  );

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="container-x">

        <div className="flex items-center gap-3 mb-8">
          <Link
            to="/profile"
            className="flex items-center gap-2 text-sm hover:text-accent-500"
          >
            <ChevronLeft size={16} />
            Back
          </Link>
        </div>

        <h1 className="font-display text-4xl mb-10">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="border rounded-xl p-12 text-center">
            <h2 className="text-2xl mb-3">
              No Orders Yet
            </h2>

            <p className="text-ink-500 mb-6">
              Start shopping to see your orders here.
            </p>

            <Link
              to="/shop"
              className="bg-ink-900 text-white px-6 py-3 rounded-lg"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border rounded-2xl p-6"
              >
                <div className="flex justify-between items-start flex-wrap gap-4">

                 <div className="flex items-center gap-4">

  <img
    src={order.items[0]?.image_url}
    alt={order.items[0]?.name}
    className="w-20 h-24 rounded-lg object-cover border"
  />

  <div>
    <h2 className="font-semibold">
      {order.id}
    </h2>

    <p className="text-sm text-ink-500">
      {order.date}
    </p>

    <div className="mt-1">
  <p className="text-sm text-ink-500">
    {order.items[0]?.name}
  </p>

  {order.items.length > 1 && (
    <p className="text-xs text-ink-400">
      +{order.items.length - 1} more item(s)
    </p>
  )}
</div>

    <div className="mt-3">
  <span
    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
      order.status === 'Delivered'
        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
        : order.status === 'Processing'
        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
    }`}
  >
    {order.status}
  </span>
</div>
  </div>

</div>

                  <div className="text-right">
                    <p className="text-sm">
                      {order.items.length} Item(s)
                    </p>

                    <h3 className="text-xl font-bold">
                      {formatPrice(order.total)}
                    </h3>

                    <Link
                      to={`/profile/orders/${order.id}`}
                      className="text-accent-500 text-sm"
                    >
                      View Details
                    </Link>

                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}