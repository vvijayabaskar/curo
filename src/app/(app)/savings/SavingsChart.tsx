'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface DataPoint {
  month: string;
  captured: number;
  identified: number;
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-xl p-3 text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-300 capitalize">{entry.name}:</span>
          <span className="text-white font-medium">${entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

export default function SavingsChart({ data }: { data: DataPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="identifiedGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#64748b" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="capturedGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
        <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis
          tick={{ fill: '#64748b', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#334155' }} />
        <Legend
          formatter={(value) => <span className="text-slate-400 text-xs capitalize">{value}</span>}
        />
        <Area
          type="monotone"
          dataKey="identified"
          stroke="#64748b"
          strokeWidth={2}
          fill="url(#identifiedGradient)"
          strokeDasharray="4 2"
        />
        <Area
          type="monotone"
          dataKey="captured"
          stroke="#10b981"
          strokeWidth={2}
          fill="url(#capturedGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
