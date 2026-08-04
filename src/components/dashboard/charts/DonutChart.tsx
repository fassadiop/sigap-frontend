// src/components/dashboard/charts/DonutChart.tsx

"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface DonutChartData {
  libelle: string;
  valeur: number;
}

interface DonutChartProps {
  data: DonutChartData[];
}

const COLORS = [
  "#2563eb",
  "#0ea5e9",
  "#14b8a6",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
];

export default function DonutChart({
  data,
}: DonutChartProps) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="valeur"
            nameKey="libelle"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={3}
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {data.map((item, index) => (
          <div
            key={item.libelle}
            className="flex items-center gap-2 text-sm"
          >
            <span
              className="h-3 w-3 rounded-full"
              style={{
                backgroundColor:
                  COLORS[index % COLORS.length],
              }}
            />

            <span className="text-muted-foreground">
              {item.libelle}
            </span>

            <span className="ml-auto font-semibold">
              {item.valeur}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}