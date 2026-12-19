import { useState } from 'react';
import { motion } from 'framer-motion';
import { GEMINI_MODELS, type ThinkingLevel } from '../data/models';

const PRESETS = [
  { label: '社内FAQボット', requests: 30000, inputTokens: 1200, outputTokens: 500, cacheHit: 40, level: 'low' as ThinkingLevel },
  { label: '開発レビュー支援', requests: 5000, inputTokens: 8000, outputTokens: 1500, cacheHit: 60, level: 'high' as ThinkingLevel },
  { label: '文書横断分析', requests: 1000, inputTokens: 40000, outputTokens: 4000, cacheHit: 75, level: 'high' as ThinkingLevel },
];

const LEVEL_MULTIPLIER: Record<Exclude<ThinkingLevel, 'minimal'>, number> = {
  low: 1.0,
  medium: 1.25,
  high: 1.6,
  xhigh: 2.2,
};

export function CostEstimator() {
  const [requests, setRequests] = useState(10000);
  const [inputTokens, setInputTokens] = useState(3000);
  const [outputTokens, setOutputTokens] = useState(1000);
  const [cacheHitRate, setCacheHitRate] = useState(40);
  const [thinkingMode, setThinkingMode] = useState<Exclude<ThinkingLevel, 'minimal'>>('medium');
  const [applyHeliumEfficiency, setApplyHeliumEfficiency] = useState(true);

  const estimates = GEMINI_MODELS.map((model) => {
    const effectiveMode =
      thinkingMode === 'xhigh' && !model.supportedLevels.includes('xhigh') ? 'high' : thinkingMode;
    const thinkingFactor = LEVEL_MULTIPLIER[effectiveMode];

    const rawOut =
      model.id === 'gemini-helium' && applyHeliumEfficiency
        ? outputTokens * model.outputEfficiencyFactor
        : outputTokens;
    const billedOutputTokens = rawOut * thinkingFactor;

    const cachedRatio = cacheHitRate / 100;
    const freshRatio = 1 - cachedRatio;
    const effectiveInputUnitPrice =
      model.inputPricePerM * freshRatio + model.cachedInputPricePerM * cachedRatio;

    const inputCost = (requests * inputTokens * effectiveInputUnitPrice) / 1_000_000;
    const outputCost = (requests * billedOutputTokens * model.outputPricePerM) / 1_000_000;
    const total = inputCost + outputCost;

    return {
      model,
      effectiveMode,
      billedOutputTokens: Math.round(billedOutputTokens),
      inputCost,
      outputCost,
      total,
    };
  });

  const maxTotal = Math.max(...estimates.map((e) => e.total), 0.01);
  const minTotal = Math.min(...estimates.map((e) => e.total));

  const formatUsd = (amount: number) => {
    if (amount >= 100) return `$${amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
    if (amount >= 1) return `$${amount.toFixed(2)}`;
    return `$${amount.toFixed(3)}`;
  };

  return (
    <section id="cost" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            月額APIコスト試算（キャッシュ・思考トークン込み）
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            入力キャッシュ割引（95%オフ）と、出力単価に加算される思考トークン負荷まで含めて現実的な月額を比較します。
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-white/5 p-1">
          {PRESETS.map((preset) => {
            const active =
              requests === preset.requests &&
              inputTokens === preset.inputTokens &&
              outputTokens === preset.outputTokens;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setRequests(preset.requests);
                  setInputTokens(preset.inputTokens);
                  setOutputTokens(preset.outputTokens);
                  setCacheHitRate(preset.cacheHit);
                  if (preset.level !== 'minimal') setThinkingMode(preset.level);
                }}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 border border-white/10 bg-[#0f141f] p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <label htmlFor="req-range" className="text-sm font-medium text-slate-200">
                月間リクエスト数
              </label>
              <span className="font-mono text-sm font-semibold text-white tabular-nums">
                {requests.toLocaleString('en-US')} 回
              </span>
            </div>
            <input
              id="req-range"
              type="range"
              min={500}
              max={100000}
              step={500}
              value={requests}
              onChange={(e) => setRequests(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-sky-400"
            />
          </div>

          <div>
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <label htmlFor="in-range" className="text-sm font-medium text-slate-200">
                平均入力トークン / 回
              </label>
              <span className="font-mono text-sm font-semibold text-white tabular-nums">
                {inputTokens.toLocaleString('en-US')}
              </span>
            </div>
            <input
              id="in-range"
              type="range"
              min={200}
              max={60000}
              step={200}
              value={inputTokens}
              onChange={(e) => setInputTokens(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-sky-400"
            />
          </div>

          <div>
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <label htmlFor="out-range" className="text-sm font-medium text-slate-200">
                平均本文出力トークン / 回
              </label>
              <span className="font-mono text-sm font-semibold text-white tabular-nums">
                {outputTokens.toLocaleString('en-US')}
              </span>
            </div>
            <input
              id="out-range"
              type="range"
              min={100}
              max={16000}
              step={100}
              value={outputTokens}
              onChange={(e) => setOutputTokens(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-sky-400"
            />
          </div>

          <div>
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <label htmlFor="cache-range" className="text-sm font-medium text-slate-200">
                キャッシュ入力ヒット率
              </label>
              <span className="font-mono text-sm font-semibold text-sky-300 tabular-nums">
                {cacheHitRate}%（割引95%）
              </span>
            </div>
            <input
              id="cache-range"
              type="range"
              min={0}
              max={90}
              step={5}
              value={cacheHitRate}
              onChange={(e) => setCacheHitRate(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-sky-400"
            />
          </div>

          <div className="space-y-2 border-t border-white/10 pt-4">
            <span className="text-xs font-medium text-slate-400">
              想定 thinking_level（思考トークン係数）
            </span>
            <div className="grid grid-cols-4 gap-1 rounded-lg bg-white/5 p-1 font-mono text-xs">
              {(['low', 'medium', 'high', 'xhigh'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setThinkingMode(lvl)}
                  className={`rounded py-1.5 transition-colors ${
                    thinkingMode === lvl
                      ? 'bg-white font-semibold text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 pt-1 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={applyHeliumEfficiency}
              onChange={(e) => setApplyHeliumEfficiency(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-white/20 bg-white/10 accent-sky-400"
            />
            <span>Heliumの出力トークン削減（約40%減）を試算に反映する</span>
          </label>
        </div>

        <div className="flex flex-col justify-between space-y-5 border-t border-white/10 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div className="space-y-4">
            {estimates.map(({ model, effectiveMode, billedOutputTokens, inputCost, outputCost, total }) => {
              const widthPct = Math.max(4, Math.round((total / maxTotal) * 100));
              const isCheapest = Math.abs(total - minTotal) < 0.0001;
              return (
                <div key={model.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-sm font-bold text-white">{model.name}</span>
                      <span className="font-mono text-xs text-slate-400">
                        ${model.inputPricePerM.toFixed(2)} / ${model.outputPricePerM.toFixed(2)}
                      </span>
                      {effectiveMode !== thinkingMode && (
                        <span className="text-[11px] text-amber-300">
                          · {effectiveMode}上限で算出
                        </span>
                      )}
                      {isCheapest && (
                        <span className="text-[11px] font-medium text-sky-300">· 最安</span>
                      )}
                    </div>
                    <span className="font-mono text-base font-semibold text-white tabular-nums">
                      {formatUsd(total)} / 月
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-sm bg-white/5">
                    <motion.div
                      animate={{ width: `${widthPct}%` }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-sm"
                      style={{ backgroundColor: model.accentHex }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
                    <span>入力 {formatUsd(inputCost)}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      出力＋思考 {formatUsd(outputCost)}（約{billedOutputTokens.toLocaleString('en-US')} tok/回）
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs leading-relaxed text-slate-500">
            ※ 思考トークン（thinking tokens）は出力単価に課金される仕様です。係数は目安（low ×1.0 / medium ×1.25 / high ×1.6 / xhigh ×2.2）、Carbonはxhigh非対応のためhighで算出しています。
          </p>
        </div>
      </div>
    </section>
  );
}
