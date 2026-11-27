import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function MonthlyRevenueChart({ data }) {
  const chartData = data.map((item) => {
    const [year, month] = item.month.split("-");

    const date = new Date(Number(year), Number(month) - 1);

    return {
      ...item,
      revenue: Number(item.revenue),
      label: date.toLocaleDateString("id-ID", {
        month: "short",
        year: "2-digit",
      }),
    };
  });

  const formatRupiah = (value) =>
    `Rp ${Number(value).toLocaleString("id-ID")}`;

  return (
    <div className="rounded-xl border border-amber-100 bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-bold text-gray-800">
        Monthly Revenue
      </h2>

      <p className="mb-5 text-sm text-gray-500">
        Pendapatan 12 bulan terakhir
      </p>

      <div className="h-80 w-full">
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
              labelFormatter={(label) => `Bulan: ${label}`}
            />

            <Bar
              dataKey="revenue"
              name="Revenue"
              fill="#c2410c"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MonthlyRevenueChart;
