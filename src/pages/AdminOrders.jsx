
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getOrders,
  getOrderById,
  updateOrderStatus,
} from "../services/api";
import Button from "../components/Button/Button";

export default function AdminOrders() {
  const { token } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getOrders(token);
      setOrders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  const handleStatusChange = async (id, status) => {
    try {
      setError("");
      setSuccess("");

      await updateOrderStatus(id, status, token);

      setSuccess("Status pesanan berhasil diperbarui!");

      await fetchOrders();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleViewDetails = async (id) => {
  try {
    setDetailLoading(true);
    setError("");

    const data = await getOrderById(id, token);

    setSelectedOrder(data);
  } catch (err) {
    setError(err.message);
  } finally {
    setDetailLoading(false);
  }
};

  const formatPrice = (price) => {
    return Number(price).toLocaleString("id-ID");
  };

  if (loading) {
    return <div className="p-6">Loading orders...</div>;
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-amber-900">
          Order Management
        </h1>

        <p className="mt-1 text-gray-500">
          Kelola pesanan pelanggan Cafe Delight.
        </p>
      </div>

      {success && (
        <div className="mb-4 rounded-lg bg-green-50 p-4 text-green-700">
          {success}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div className="mb-4 rounded-xl bg-white p-4 shadow">
        <p className="text-gray-500">Total Orders</p>

        <h2 className="text-3xl font-bold text-amber-900">
          {orders.length}
        </h2>
      </div>

      {detailLoading && (
  <p className="mt-4">Loading order details...</p>
)}

{selectedOrder && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-amber-900">
          Order Details #{selectedOrder.id}
        </h2>

        <button
          onClick={() => setSelectedOrder(null)}
          className="text-2xl text-gray-500"
        >
          ×
        </button>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-500">Customer</p>
          <p className="font-semibold">
            {selectedOrder.customer_name}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Phone</p>
          <p className="font-semibold">
            {selectedOrder.phone}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Order Type</p>
          <p className="font-semibold">
            {selectedOrder.order_type}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Status</p>
          <p className="font-semibold">
            {selectedOrder.status}
          </p>
        </div>
      </div>

      <h3 className="mb-3 font-bold">Ordered Items</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-amber-100">
            <tr>
              <th className="p-3">Menu</th>
              <th className="p-3">Qty</th>
              <th className="p-3">Price</th>
              <th className="p-3">Subtotal</th>
            </tr>
          </thead>

          <tbody>
            {selectedOrder.items.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-3">
                  {item.menu_name}
                </td>

                <td className="p-3">
                  {item.quantity}
                </td>

                <td className="p-3">
                  Rp {formatPrice(item.price)}
                </td>

                <td className="p-3">
                  Rp {formatPrice(
                    item.price * item.quantity
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 border-t pt-4">
        <p className="text-right text-lg font-bold text-amber-900">
          Total: Rp {formatPrice(selectedOrder.total_price)}
        </p>
      </div>

      {selectedOrder.note && (
        <div className="mt-4">
          <p className="text-sm text-gray-500">Customer Note</p>
          <p>{selectedOrder.note}</p>
        </div>
      )}

      <button
        onClick={() => setSelectedOrder(null)}
        className="mt-5 w-full rounded-lg bg-orange-800 py-2 text-white hover:bg-orange-900"
      >
        Close
      </button>

    </div>
  </div>
)}

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-amber-100 text-amber-900">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Order Type</th>
              <th className="p-4">Total Price</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="p-4 font-semibold">
                  #{order.id}
                </td>

                <td className="p-4">
                  <div className="font-medium">
                    {order.customer_name}
                  </div>

                  <div className="text-sm text-gray-500">
                    {order.phone}
                  </div>
                </td>

                <td className="p-4">
                  {order.order_type}
                  {order.order_type === "Dine In" &&
                    ` - Meja ${order.table_number}`}
                </td>

                <td className="p-4">
                  Rp {formatPrice(order.total_price)}
                </td>

                <td className="p-4 text-sm">
                  {new Date(order.created_at).toLocaleString("id-ID")}
                </td>

                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(
                        order.id,
                        e.target.value
                      )
                    }
                    className="rounded-lg border p-2"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>

                <td className="p-4">
                  <Button variant="outline" onClick={() => handleViewDetails(order.id)}>
                    View Details
                  </Button>
                </td>

              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="p-6 text-center text-gray-500"
                >
                  Belum ada pesanan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
