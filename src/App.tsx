import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, Check, Copy } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  GEMINI_MODELS,
  MARKDOWN_EXPORT,
  THINKING_LEVELS,
  USE_CASE_CATEGORIES,
  USE_CASE_RECOMMENDATIONS,
  type ModelId,
  type UseCaseCategory,
} from './data/models';
import { ExplainerReel } from './components/ExplainerReel';
import { GeminiPeriodicTable } from './components/GeminiPeriodicTable';
import { ModelMatchQuiz } from './components/ModelMatchQuiz';
import { ComparisonCharts } from './components/ComparisonCharts';
import { CostEstimator } from './components/CostEstimator';

type TabId = 'overview' | 'periodic' | 'interactive' | 'compare' | 'guide';

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'overview', label: '概要' },
  { id: 'periodic', label: '周期表' },
  { id: 'interactive', label: '診断・リール' },
  { id: 'compare', label: '比較表・図' },
  { id: 'guide', label: '用途・試算' },
];

function RatingBars({ value, color }: { value: number; color: string }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((idx) => {
        const filled = idx <= Math.floor(value);
        const half = !filled && idx - 0.5 <= value;
        return (
          <span
            key={idx}
            className="inline-block h-1.5 w-3.5 rounded-[1px]"
            style={{
              backgroundColor: filled
                ? color
                : half
                ? `${color}77`
                : 'rgba(255,255,255,0.12)',
            }}
          />
        );
      })}
    </span>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [selectedModelId, setSelectedModelId] = useState<ModelId>('gemini-helium');
  const [tierFilter, setTierFilter] = useState<'all' | 'free'>('all');
  const [categoryFilter, setCategoryFilter] = useState<UseCaseCategory>('すべて');
  const [markdownCopied, setMarkdownCopied] = useState(false);

  const selectedModel =
    GEMINI_MODELS.find((m) => m.id === selectedModelId) ?? GEMINI_MODELS[0];

  const visibleModels =
    tierFilter === 'free' ? GEMINI_MODELS.filter((m) => m.freeTierAvailable) : GEMINI_MODELS;

  const visibleUseCases =
    categoryFilter === 'すべて'
      ? USE_CASE_RECOMMENDATIONS
      : USE_CASE_RECOMMENDATIONS.filter((u) => u.category === categoryFilter);

  const switchTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(MARKDOWN_EXPORT);
      setMarkdownCopied(true);
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { x: 0.85, y: 0.1 },
        colors: ['#38bdf8', '#a3e635', '#c084fc', '#fbbf24'],
        disableForReducedMotion: true,
      });
      window.setTimeout(() => setMarkdownCopied(false), 2000);
    } catch {
      setMarkdownCopied(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#090b10] text-slate-50">
        {/* Top Bar Contract: 3 zones */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090b10]/95 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => switchTab('overview')}
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-base font-bold tracking-tight text-white"
            >
              <img
                src={BRAND_LOGO_URL}
                alt="Gemini 4 ガイド ロゴ"
                referrerPolicy="no-referrer"
                className="h-7 w-7 rounded-md object-cover"
              />
              Gemini 4
            </button>

            <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
              <button
                type="button"
                onClick={() => switchTab('periodic')}
                className={`whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'periodic' ? 'text-white' : 'hover:text-white'
                }`}
              >
                周期表
              </button>
              <button
                type="button"
                onClick={() => switchTab('compare')}
                className={`whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'compare' ? 'text-white' : 'hover:text-white'
                }`}
              >
                比較表
              </button>
              <button
                type="button"
                onClick={() => switchTab('guide')}
                className={`whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'guide' ? 'text-white' : 'hover:text-white'
                }`}
              >
                用途・試算
              </button>
            </nav>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-transform hover:scale-[1.02] hover:bg-slate-200 active:scale-[0.98]"
            >
              {markdownCopied ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {markdownCopied ? 'コピー完了' : 'Markdownコピー'}
            </button>
          </div>

          {/* Dedicated Workspace Tab Strip */}
          <div className="border-t border-white/5 bg-[#0c0f17]">
            <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6 lg:px-8">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => switchTab(tab.id)}
                    className={`relative whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="main-tab-highlight"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-md bg-white/10"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Active Tab Viewport */}
        <main className="kinetic-grid-bg flex-1">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="tab-overview"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-8"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                        <span className="text-sky-300">Helium</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-lime-300">Hydrogen</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-violet-300">Neon</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-300">Carbon</span>
                      </div>
                      <h1 className="font-display text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                        4つのGemini、3秒で使い分け。
                      </h1>
                      <p className="text-sm leading-relaxed text-slate-300">
                        上部タブで <strong className="text-white">周期表・診断リール・比較表・用途・試算</strong> を切り替えて確認できます。
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => switchTab('interactive')}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-sky-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition-transform hover:scale-[1.02] active:scale-[0.98] sm:text-sm"
                      >
                        10秒モデル診断
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => switchTab('periodic')}
                        className="whitespace-nowrap rounded-lg border border-white/15 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-white/10 sm:text-sm"
                      >
                        周期表を開く
                      </button>
                    </div>
                  </div>

                  {/* 4 Model Visual Cards */}
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {GEMINI_MODELS.map((model, idx) => {
                      const active = model.id === selectedModelId;
                      return (
                        <motion.button
                          key={model.id}
                          type="button"
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05, duration: 0.3 }}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.985 }}
                          onClick={() => setSelectedModelId(model.id)}
                          className="group flex h-full flex-col overflow-hidden border bg-[#0f141f] text-left transition-colors"
                          style={{
                            borderColor: active ? model.accentHex : 'rgba(255,255,255,0.1)',
                          }}
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090b10]">
                            <img
                              src={model.imageUrl}
                              alt={`${model.name} ビジュアル`}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0f141f] via-transparent to-transparent" />
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-4">
                            <div>
                              <div className="flex items-baseline justify-between gap-2">
                                <h2
                                  className="font-display text-lg font-extrabold"
                                  style={{ color: active ? model.accentHex : '#ffffff' }}
                                >
                                  {model.name}
                                </h2>
                                <span className="font-mono text-xs text-slate-300 tabular-nums">
                                  ${model.inputPricePerM.toFixed(1)}/${model.outputPricePerM.toFixed(1)}
                                </span>
                              </div>
                              <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                                {model.id}
                              </p>
                              <p className="mt-2 text-xs font-medium leading-snug text-slate-200 sm:text-sm">
                                {model.tagline}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs text-slate-400">
                              <span>{model.speedLabel}</span>
                              <span>{model.keyRequirement}</span>
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Active Model Spotlight */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedModel.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="border border-white/10 bg-[#0f141f] p-5 sm:p-6"
                    >
                      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                        <div className="space-y-2.5 lg:col-span-7">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                            <span style={{ color: selectedModel.accentHex }} className="font-semibold">
                              選択中モデル
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{selectedModel.tierLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{selectedModel.contextWindow}</span>
                          </div>
                          <h3 className="font-display text-2xl font-bold text-white">
                            {selectedModel.name}
                            <span className="ml-2.5 font-mono text-sm font-normal text-slate-400">
                              {selectedModel.id}
                            </span>
                          </h3>
                          <p className="text-sm leading-relaxed text-slate-300">
                            {selectedModel.summary}
                          </p>
                          <p className="text-xs text-slate-400">
                            得意なタスク：<span className="text-slate-200">{selectedModel.bestFor}</span>
                          </p>
                        </div>

                        <div className="space-y-2 border-t border-white/10 pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                          <p className="text-xs font-medium text-slate-400">主なポイント</p>
                          <ul className="space-y-1.5 text-sm text-slate-200">
                            {selectedModel.strengths.map((point) => (
                              <li key={point} className="leading-snug">
                                ・{point}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              )}

              {activeTab === 'periodic' && (
                <motion.div
                  key="tab-periodic"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <GeminiPeriodicTable
                    onSelectModel={(id) => {
                      setSelectedModelId(id);
                      switchTab('compare');
                    }}
                  />
                </motion.div>
              )}

              {activeTab === 'interactive' && (
                <motion.div
                  key="tab-interactive"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-12"
                >
                  <ModelMatchQuiz
                    onSelectModel={(id) => {
                      setSelectedModelId(id);
                      switchTab('compare');
                    }}
                  />
                  <ExplainerReel />
                </motion.div>
              )}

              {activeTab === 'compare' && (
                <motion.div
                  key="tab-compare"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-10"
                >
                  <section id="matrix">
                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                          スペック比較マトリクス
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                          パラメータ数は全モデル非公開（未公表）です。キャッシュ入力は標準比95%オフです。
                        </p>
                      </div>
                      <div className="flex w-fit items-center gap-1 rounded-lg bg-white/5 p-1">
                        <button
                          type="button"
                          onClick={() => setTierFilter('all')}
                          className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                            tierFilter === 'all'
                              ? 'bg-white text-slate-950'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          全モデル
                        </button>
                        <button
                          type="button"
                          onClick={() => setTierFilter('free')}
                          className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                            tierFilter === 'free'
                              ? 'bg-white text-slate-950'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          無料枠対応のみ
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto border border-white/10 bg-[#0f141f]">
                      <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-medium text-slate-400">
                            <th className="px-4 py-3">モデル</th>
                            <th className="px-4 py-3">パラメータ数</th>
                            <th className="px-4 py-3">単価（入力/出力 per 1M）</th>
                            <th className="px-4 py-3">キャッシュ入力</th>
                            <th className="px-4 py-3">推論速度</th>
                            <th className="px-4 py-3">精度</th>
                            <th className="px-4 py-3">コスパ</th>
                            <th className="px-4 py-3">APIキー要件</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {visibleModels.map((model) => {
                            const active = model.id === selectedModelId;
                            return (
                              <tr
                                key={model.id}
                                onClick={() => setSelectedModelId(model.id)}
                                className={`cursor-pointer transition-colors ${
                                  active ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                                }`}
                              >
                                <td className="px-4 py-3">
                                  <div
                                    className="font-display font-bold"
                                    style={{ color: model.accentHex }}
                                  >
                                    {model.name}
                                  </div>
                                  <div className="font-mono text-xs text-slate-400">{model.id}</div>
                                </td>
                                <td className="px-4 py-3 text-xs text-slate-300">
                                  {model.parameterNote}
                                </td>
                                <td className="px-4 py-3 font-mono text-xs text-white tabular-nums">
                                  <div>
                                    ${model.inputPricePerM.toFixed(2)} / ${model.outputPricePerM.toFixed(2)}
                                  </div>
                                  <div className="mt-0.5 font-sans text-[11px] text-slate-400">
                                    {model.priceNote}
                                  </div>
                                </td>
                                <td className="px-4 py-3 font-mono text-xs text-sky-300 tabular-nums">
                                  ${model.cachedInputPricePerM}
                                </td>
                                <td className="px-4 py-3">
                                  <div className="flex flex-col gap-1">
                                    <RatingBars value={model.speedRating} color={model.accentHex} />
                                    <span className="text-xs text-slate-300">{model.speedLabel}</span>
                                  </div>
                                </td>
                                <td className="px-4 py-3">
                                  <div className="flex flex-col gap-1">
                                    <RatingBars value={model.accuracyRating} color={model.accentHex} />
                                    <span className="text-xs text-slate-300">{model.accuracyLabel}</span>
                                  </div>
                                </td>
                                <td className="px-4 py-3">
                                  <div className="flex flex-col gap-1">
                                    <RatingBars value={model.costPerfRating} color={model.accentHex} />
                                    <span className="text-xs text-slate-300">{model.costPerfLabel}</span>
                                  </div>
                                </td>
                                <td className="px-4 py-3 text-xs text-slate-200">
                                  {model.keyRequirement}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-4 overflow-x-auto border border-white/10 bg-[#0f141f]">
                      <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-white/10 bg-white/[0.03] font-medium text-slate-400">
                            <th className="px-4 py-2.5">thinking_level 対応表</th>
                            {THINKING_LEVELS.map((level) => (
                              <th key={level} className="px-4 py-2.5 text-center font-mono">
                                {level}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {GEMINI_MODELS.map((model) => (
                            <tr key={model.id}>
                              <td
                                className="px-4 py-2.5 font-display font-semibold"
                                style={{ color: model.accentHex }}
                              >
                                {model.name}
                              </td>
                              {THINKING_LEVELS.map((level) => {
                                const supported = model.supportedLevels.includes(level);
                                const isDefault = model.defaultLevel === level;
                                return (
                                  <td key={level} className="px-4 py-2.5 text-center font-mono">
                                    {supported ? (
                                      <span
                                        className={
                                          isDefault ? 'font-bold text-white' : 'text-slate-300'
                                        }
                                      >
                                        {isDefault ? '既定' : '対応'}
                                      </span>
                                    ) : (
                                      <span className="text-slate-600">—</span>
                                    )}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <ComparisonCharts />
                </motion.div>
              )}

              {activeTab === 'guide' && (
                <motion.div
                  key="tab-guide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-12"
                >
                  <CostEstimator />

                  <section id="usecases">
                    <div className="mb-5 flex flex-col gap-3">
                      <div>
                        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                          ユースケース別の推奨モデル
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                          用途で絞り込むと、ベストなモデルとエスカレーション先が即座に見つかります。
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-white/5 p-1">
                        {USE_CASE_CATEGORIES.map((category) => {
                          const active = categoryFilter === category;
                          return (
                            <button
                              key={category}
                              type="button"
                              onClick={() => setCategoryFilter(category)}
                              className={`relative whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                                active ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="usecase-active-pill"
                                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                  className="absolute inset-0 rounded-md bg-white"
                                />
                              )}
                              <span className="relative z-10">{category}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <AnimatePresence mode="popLayout">
                        {visibleUseCases.map((item) => {
                          const primaryModel = GEMINI_MODELS.find(
                            (m) => m.id === item.primaryModelId
                          );
                          return (
                            <motion.div
                              key={item.id}
                              layout
                              initial={{ opacity: 0, scale: 0.97 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.97 }}
                              transition={{ duration: 0.2 }}
                              className="flex flex-col justify-between border border-white/10 bg-[#0f141f] p-5"
                            >
                              <div>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                                  <span>{item.category}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono">{item.recommendedLevel}</span>
                                </div>
                                <h3 className="mt-1.5 text-base font-bold text-white">
                                  {item.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                                  {item.reason}
                                </p>
                              </div>

                              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-3 text-xs">
                                <span
                                  className="font-semibold"
                                  style={{ color: primaryModel?.accentHex ?? '#ffffff' }}
                                >
                                  推奨：{item.primaryModelName}
                                </span>
                                <span className="text-slate-400">{item.escalationNote}</span>
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  </section>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        <footer className="border-t border-white/10 bg-[#07090e]">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <img
                src={BRAND_LOGO_URL}
                alt="Gemini 4 ロゴ"
                referrerPolicy="no-referrer"
                className="h-4 w-4 rounded object-cover"
              />
              <span>Gemini 4 モデル比較・選定ガイド</span>
            </div>
            <span>Helium · Hydrogen · Neon · Carbon · Argon</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
