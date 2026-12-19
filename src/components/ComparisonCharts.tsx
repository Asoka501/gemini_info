import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GEMINI_MODELS, RADAR_DATA } from '../data/models';

export function ComparisonCharts() {
  const [chartMode, setChartMode] = useState<'radar' | 'price'>('radar');

  const priceBarData = GEMINI_MODELS.map((m) => ({
    name: m.name,
    input: m.inputPricePerM,
    output: m.outputPricePerM,
    color: m.accentHex,
  }));

  return (
    <section id="charts" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            ひと目でわかる性能バランス
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            公開されている設計ポジションとAPI標準単価をチャートで直感的に比較できます。
          </p>
        </div>

        <div className="flex w-fit items-center gap-1 rounded-lg bg-white/5 p-1">
          <button
            type="button"
            onClick={() => setChartMode('radar')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              chartMode === 'radar'
                ? 'bg-white text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            5軸バランス（レーダー）
          </button>
          <button
            type="button"
            onClick={() => setChartMode('price')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              chartMode === 'price'
                ? 'bg-white text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            標準単価（USD / 1M）
          </button>
        </div>
      </div>

      <div className="border border-white/10 bg-[#0f141f] p-4 sm:p-6">
        <div className="h-[340px] w-full sm:h-[380px]">
          {chartMode === 'radar' ? (
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="72%" data={RADAR_DATA}>
                <PolarGrid stroke="rgba(255,255,255,0.12)" />
                <PolarAngleAxis
                  dataKey="metric"
                  tick={{ fill: '#e2e8f0', fontSize: 13, fontWeight: 500 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={false}
                  axisLine={false}
                />
                <Radar
                  name="Helium"
                  dataKey="Helium"
                  stroke="#38bdf8"
                  fill="#38bdf8"
                  fillOpacity={0.22}
                  strokeWidth={2}
                />
                <Radar
                  name="Hydrogen"
                  dataKey="Hydrogen"
                  stroke="#a3e635"
                  fill="#a3e635"
                  fillOpacity={0.08}
                  strokeWidth={2}
                  strokeDasharray="4 4"
                />
                <Radar
                  name="Neon"
                  dataKey="Neon"
                  stroke="#c084fc"
                  fill="#c084fc"
                  fillOpacity={0.14}
                  strokeWidth={2}
                />
                <Radar
                  name="Carbon"
                  dataKey="Carbon"
                  stroke="#fbbf24"
                  fill="#fbbf24"
                  fillOpacity={0.12}
                  strokeWidth={2}
                />
                <Legend wrapperStyle={{ fontSize: 12, color: '#cbd5e1', paddingTop: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#090b10',
                    borderColor: 'rgba(255,255,255,0.15)',
                    color: '#f8fafc',
                    fontSize: 12,
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={priceBarData}
                margin={{ top: 16, right: 20, left: 4, bottom: 8 }}
                barGap={8}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#e2e8f0', fontSize: 13 }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v) => `$${v}`}
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => `$${Number(value).toFixed(2)} / 1M`}
                  contentStyle={{
                    backgroundColor: '#090b10',
                    borderColor: 'rgba(255,255,255,0.15)',
                    color: '#f8fafc',
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, color: '#cbd5e1' }} />
                <Bar name="入力単価" dataKey="input" radius={[4, 4, 0, 0]} maxBarSize={44}>
                  {priceBarData.map((entry) => (
                    <Cell key={`in-${entry.name}`} fill={entry.color} fillOpacity={0.55} />
                  ))}
                </Bar>
                <Bar name="出力単価" dataKey="output" radius={[4, 4, 0, 0]} maxBarSize={44}>
                  {priceBarData.map((entry) => (
                    <Cell key={`out-${entry.name}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
        <p className="mt-3 text-xs text-slate-400">
          {chartMode === 'radar'
            ? '※ レーダーチャートは各モデルの公開特性（速度・出力効率・推論深度・標準単価）をもとにした相対ポジションです。'
            : '※ 標準API単価（USD / 100万トークン）。Heliumは出力トークン自体がHydrogen比で40%以上削減されるため、実効コストはさらに下がります。'}
        </p>
      </div>
    </section>
  );
}
