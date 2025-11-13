import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const ChartCard = ({ title, dataKey, data }) => {
  return (
    <div className="rounded-3xl border border-forest/10 bg-sand p-6 shadow-card">
      <p className="text-sm uppercase tracking-[0.25em] text-forest/60">
        {title}
      </p>
      <div className="mt-4 h-64">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#c9d3c0" />
            <XAxis dataKey="label" stroke="#6F8F5D" />
            <YAxis stroke="#6F8F5D" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#F6F1E1",
                borderRadius: "1rem",
                border: "1px solid rgba(63,107,74,0.15)",
              }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke="#3F6B4A"
              strokeWidth={3}
              dot={{ fill: "#B68C6A", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
