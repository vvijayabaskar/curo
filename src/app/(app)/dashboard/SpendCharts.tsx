'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface MonthlyDataPoint {
  month: string;
  CRM: number;
  Marketing: number;
  Engineering: number;
  HR: number;
  Other: number;
}

interface CategoryDataPoint {
  name: string;
  value: number;
  fill: string;
}

interface Props {
  monthlyData: MonthlyDataPoint[];
  categoryData: CategoryDataPoint[];
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; fill: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-xl p-3 text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.fill }} />
          <span className="text-slate-300">{entry.name}:</span>
          <span className="text-white font-medium">${entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

function PieTooltip({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { fill: string } }> }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-xl p-3 text-xs">
      <p className="text-white font-medium">{payload[0].name}</p>
      <p className="text-emerald-400 font-bold">${payload[0].value.toLocaleString()}</p>
    </div>
  );
}

export default function SpendCharts({ monthlyData, categoryData }: Props) {
  const totalSpend = categoryData.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8 animate-fade-in-up animation-delay-300">
      {/* Bar Chart */}
      <div className="lg:col-span-2 rounded-xl bg-slate-900 border border-slate-800 p-5">
        <div className="mb-4">
          <h2 className="text-white font-semibold">Monthly Spend by Category</h2>
          <p className="text-slate-500 text-xs mt-0.5">Last 12 months</p>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthlyData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="Engineering" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Marketing" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
            <Bar dataKey="CRM" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} />
            <Bar dataKey="HR" stackId="a" fill="#ec4899" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Other" stackId="a" fill="#475569" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Donut Chart */}
      <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
        <div className="mb-4">
          <h2 className="text-white font-semibold">Spend by Category</h2>
          <p className="text-slate-500 text-xs mt-0.5">Total annual</p>
        </div>
        <div className="relative">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={76}
                paddingAngle={2}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center mt-2">
              <p className="text-white font-bold text-lg">${(totalSpend / 1000).toFixed(0)}k</p>
              <p className="text-slate-500 text-[10px]">total/yr</p>
            </div>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          {categoryData.slice(0, 4).map((d) => (
            <div key={d.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.fill }} />
                <span className="text-slate-400">{d.name}</span>
              </div>
              <span className="text-slate-300">${(d.value / 1000).toFixed(0)}k</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
