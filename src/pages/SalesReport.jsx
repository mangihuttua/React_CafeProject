import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getSalesReport } from "../services/api";

function SalesReport() {
  const { token } = useAuth();

  const [startDate, setStartDate] = useState("2026-11-01");
  const [endDate, setEndDate] = useState("2026-11-30");
  const [status, setStatus] = useState("all");

  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReport = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getSalesReport(token, {
        startDate,
        endDate,
        status,
      });

      setReportData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
    };

    useEffect(() => {
        if (token) {
        fetchReport();
        }
    }, [token]);


    const exportToCSV = () => {
    if (!reportData || reportData.orders.length === 0) {
        alert("Tidak ada transaksi untuk diekspor.");
        return;
    }

    const headers = [
        "Order ID",
        "Customer",
        "Phone",
        "Order Type",
        "Table Number",
        "Date",
        "Total Price",
        "Status",
    ];

    const rows = reportData.orders.map((order) => [
        order.id,
        order.customer_name,
        order.phone,
        order.order_type,
        order.table_number || "-",
        new Date(order.created_at).toLocaleString("id-ID"),
        order.total_price,
        order.status,
    ]);

    const csvContent = [
        headers,
        ...rows,
    ]
        .map((row) =>
        row
            .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
            .join(",")
        )
        .join("\r\n");

    const BOM = "\uFEFF";
    const blob = new Blob([BOM + csvContent], {
        type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Cafe-Delight-Sales-Report-${startDate}-${endDate}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    };


  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Sales Report
      </h1>

      <p className="text-gray-500">
        Laporan transaksi dan pendapatan Cafe Delight.
      </p>

      
        {/* Filter Laporan */}
        <div className="rounded-xl border border-amber-100 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-gray-800">
            Filter Sales Report
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                Start Date
            </label>
            <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-2.5"
            />
            </div>

            <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                End Date
            </label>
            <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-2.5"
            />
            </div>

            <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                Order Status
            </label>
            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-2.5"
            >
                <option value="all">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
            </select>
            </div>
        </div>

        <button
            onClick={fetchReport}
            disabled={loading}
            className="mt-5 rounded-lg bg-amber-800 px-5 py-2.5 font-medium text-white hover:bg-amber-900 disabled:opacity-50"
        >
            {loading ? "Loading..." : "Apply Filter"}
        </button>
        </div>


        {/* Summary Report */}
        {reportData && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            <div className="rounded-xl border border-amber-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Transactions</p>
            <h3 className="mt-2 text-2xl font-bold text-gray-800">
                {reportData.summary.total_orders}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
                Semua pesanan sesuai filter
            </p>
            </div>

            <div className="rounded-xl border border-amber-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Completed Orders</p>
            <h3 className="mt-2 text-2xl font-bold text-green-700">
                {reportData.summary.completed_orders}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
                Pesanan yang telah selesai
            </p>
            </div>

            <div className="rounded-xl border border-amber-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Revenue</p>
            <h3 className="mt-2 text-2xl font-bold text-amber-800">
                Rp {Number(reportData.summary.total_revenue).toLocaleString("id-ID")}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
                Pendapatan dari pesanan Completed
            </p>
            </div>

        </div>

        )}

        {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
        </p>
        )}

          {/* Transaction Table */}
            <div className="overflow-hidden rounded-xl border border-amber-100 bg-white shadow-sm">           
            <div className="flex flex-col justify-between gap-3 border-b border-amber-100 p-5 sm:flex-row sm:items-center">
            <div>
                <h2 className="text-lg font-bold text-gray-800">
                Transaction History
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                Daftar transaksi berdasarkan periode dan status yang dipilih.
                </p>
            </div>

            <button
                onClick={exportToCSV}
                disabled={!reportData?.orders?.length}
                className="rounded-lg bg-amber-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-amber-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
                Export CSV
            </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                <thead className="bg-amber-50 text-gray-700">
                    <tr>
                    <th className="px-5 py-4">Order ID</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Order Type</th>
                    <th className="px-5 py-4">Total Price</th>
                    <th className="px-5 py-4">Status</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                    {reportData?.orders?.length > 0 ? (
                    reportData.orders.map((order) => (
                        <tr key={order.id} className="hover:bg-amber-50/50">
                        <td className="px-5 py-4 font-medium text-gray-800">
                            #{order.id}
                        </td>

                        <td className="px-5 py-4 text-gray-700">
                            {order.customer_name}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                            {new Date(order.created_at).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            })}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                            {order.order_type}
                        </td>

                        <td className="px-5 py-4 font-medium text-gray-800">
                            Rp {Number(order.total_price).toLocaleString("id-ID")}
                        </td>

                        <td className="px-5 py-4">
                            <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                order.status === "Completed"
                                ? "bg-green-100 text-green-700"
                                : order.status === "Pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : order.status === "Processing"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-red-100 text-red-700"
                            }`}
                            >
                            {order.status}
                            </span>
                        </td>
                        </tr>
                    ))
                    ) : (
                    <tr>
                        <td
                        colSpan="6"
                        className="px-5 py-10 text-center text-gray-500"
                        >
                        Tidak ada transaksi pada periode ini.
                        </td>
                    </tr>
                    )}
                </tbody>
                </table>
            </div>

            <div className="border-t border-amber-100 px-5 py-4 text-sm text-gray-500">
                Total transaksi ditampilkan: {reportData?.orders?.length || 0}
            </div>
            </div>

    </div>

    
  );
}

export default SalesReport;
