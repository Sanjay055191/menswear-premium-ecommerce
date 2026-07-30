import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { formatPrice, fetchUserOrders } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import type { Order } from '../lib/supabase';



export default function OrderHistory() {
  const { user } = useAuth();

const [orders, setOrders] = useState<Order[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const loadOrders = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const data = await fetchUserOrders(user.id);
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  loadOrders();
}, [user]);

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

        {loading ? (
  <p className="text-center py-10">Loading orders...</p>
) : orders.length === 0 ? (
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
  <div>
    <h2 className="font-semibold">
      Order #{order.id.slice(0, 8)}
    </h2>

    <p className="text-sm text-ink-500">
      {new Date(order.created_at).toLocaleDateString()}
    </p>

    <div className="mt-3">
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
          order.status === 'delivered'
            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
            : order.status === 'pending'
            ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
        }`}
      >
        {order.status}
      </span>
    </div>
  </div>

  <div className="text-right">
    <p className="text-sm">
      {order.payment_method}
    </p>

    <h3 className="text-xl font-bold">
      {formatPrice(order.total_amount)}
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