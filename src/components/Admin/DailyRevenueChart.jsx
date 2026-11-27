import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function DailyRevenueChart({ data }) {
  const chartData = data.map((item) => ({
    ...item,
    revenue: Number(item.revenue),
    label: new Date(`${item.date}T00:00:00`).toLocaleDateString(
      "id-ID",
      {
        day: "2-digit",
        month: "short",
      }
    ),
  }));

  const formatRupiah = (value) =>
    `Rp ${Number(value).toLocaleString("id-ID")}`;

  return (
    <div className="rounded-xl border border-amber-100 bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-bold text-gray-800">
        Daily Revenue
      </h2>

      <p className="mb-5 text-sm text-gray-500">
        Pendapatan 7 hari terakhir
      </p>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="label" />

            <YAxis
              tickFormatter={(value) =>
                `${Number(value) / 1000}k`
              }
            />

            <Tooltip
              formatter={(value) => formatRupiah(value)}
              labelFormatter={(label) => `Tanggal: ${label}`}
            />

            <Bar
              dataKey="revenue"
              name="Revenue"
              fill="#92400e"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DailyRevenueChart;
