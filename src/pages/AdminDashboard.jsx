
import { useEffect, useState } from "react";
import {  FaCoffee,
          FaClipboardList,
          FaMoneyBillWave,
          FaUsers,
        } from "react-icons/fa";

import { useAuth } from "../context/AuthContext";
import {  getDashboardStats,
          getDailyRevenue,
          getMonthlyRevenue,
       } from "../services/api";

import DailyRevenueChart from "../components/Admin/DailyRevenueChart";
import MonthlyRevenueChart from "../components/Admin/MonthlyRevenueChart";

function AdminDashboard() {
  const { token } = useAuth();

  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dailyData, setDailyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [analyticsError, setAnalyticsError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getDashboardStats(token);
        setStatsData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchStats();
    }
  }, [token]);

  useEffect(() => {
  const fetchAnalytics = async () => {
    try {
      setAnalyticsLoading(true);
      setAnalyticsError("");

      const [daily, monthly] = await Promise.all([
        getDailyRevenue(token),
        getMonthlyRevenue(token),
      ]);

      setDailyData(daily);
      setMonthlyData(monthly);
    } catch (err) {
      setAnalyticsError(err.message);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  if (token) {
    fetchAnalytics();
  }
  }, [token]);

  const formatPrice = (price) => {
    return Number(price).toLocaleString("id-ID");
  };

  const stats = [
    {
      title: "Total Menu",
      value: statsData?.total_menu ?? "—",
      description: "Jumlah menu di database",
      icon: FaCoffee,
    },
    {
      title: "Total Orders",
      value: statsData?.total_orders ?? "—",
      description: "Jumlah pesanan tersimpan",
      icon: FaClipboardList,
    },
    {
      title: "Total Revenue",
      value: statsData
        ? `Rp ${formatPrice(statsData.total_revenue)}`
        : "—",
      description: "Pendapatan dari pesanan Completed",
      icon: FaMoneyBillWave,
    },
    {
      title: "Total Users",
      value: statsData?.total_users ?? "—",
      description: "Jumlah akun pelanggan terdaftar",
      icon: FaUsers,
    },
  ];

  return (
    <div>
      {/* Welcome */}
      <section className="mb-8 rounded-2xl bg-linear-to-r from-amber-950 to-orange-800 p-6 text-white sm:p-8">
        <p className="text-sm font-medium text-amber-200">
          CAFE DELIGHT ADMINISTRATION
        </p>

        <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
          Welcome to Admin Dashboard
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-amber-100 sm:text-base">
          Kelola menu, pantau pesanan pelanggan, dan
          periksa aktivitas Cafe Delight dari satu tempat.
        </p>
      </section>

      {/* Summary cards */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-gray-800">
          Overview
        </h2>

        {loading && (
          <p className="mb-4 text-gray-500">
            Loading dashboard statistics...
          </p>
        )}

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.title}
                className="rounded-xl border border-amber-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <div className="rounded-lg bg-amber-100 p-3 text-orange-800">
                    <Icon className="text-xl" />
                  </div>
                </div>

                <p className="mt-5 text-3xl font-bold text-gray-800">
                  {stat.value}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  {stat.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Sales Analytics */}
        <div className="mt-8">
          <h2 className="mb-5 text-xl font-bold text-gray-800">
            Sales Analytics
          </h2>

          {analyticsLoading ? (
            <p className="text-gray-500">Loading sales analytics...</p>
          ) : analyticsError ? (
            <p className="text-red-600">{analyticsError}</p>
          ) : (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <DailyRevenueChart data={dailyData} />
              <MonthlyRevenueChart data={monthlyData} />
            </div>
          )}
        </div>
      </section>

      {/* Next steps */}
      <section className="mt-8 rounded-xl border border-amber-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-800">
          Getting Started
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Dashboard ini menampilkan ringkasan data menu,
          pesanan, pendapatan, dan pengguna Cafe Delight.
          Gunakan menu navigasi untuk mengelola aktivitas cafe.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-amber-50 p-4">
            <FaCoffee className="text-xl text-orange-800" />
            <h3 className="mt-3 font-semibold text-gray-800">
              Menu Management
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Tambah, edit, dan hapus menu.
            </p>
          </div>

          <div className="rounded-lg bg-amber-50 p-4">
            <FaClipboardList className="text-xl text-orange-800" />
            <h3 className="mt-3 font-semibold text-gray-800">
              Order Management
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Periksa pesanan yang dibuat pelanggan.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
