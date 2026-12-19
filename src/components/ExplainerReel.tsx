import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { GEMINI_MODELS } from '../data/models';

const SCENE_DURATION_MS = 4500;

interface SceneMeta {
  id: number;
  label: string;
  headline: string;
  caption: string;
}

const SCENES: SceneMeta[] = [
  {
    id: 0,
    label: '01 3秒でわかる棲み分け',
    headline: '迷ったら Helium → 攻めは Neon → 最終兵器は Carbon',
    caption: '4モデルとも100万トークン対応。必要なのは「速さ」か「深さ」かの選択だけ。',
  },
  {
    id: 1,
    label: '02 応答スピード比較',
    headline: '同じ質問でも、体感スピードと消費トークンはここまで違う',
    caption: 'Helium は出力トークンを40%以上カットし、最小レイテンシで完走します。',
  },
  {
    id: 2,
    label: '03 thinking_level 対応差',
    headline: 'minimal が使えるのは Helium だけ。Carbon は最大 high',
    caption: '設定ミス（400エラー）を防ぐため、対応範囲を1画面で確認できます。',
  },
  {
    id: 3,
    label: '04 最強のハイブリッド運用',
    headline: '役割分担で「爆速 × 高精度 × 低コスト」を全部取り',
    caption: '並列ワーカーは Helium、設計・統合は Neon、最後の監査だけ Carbon に渡す構成が鉄板。',
  },
];

export function ExplainerReel() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const stepMs = 50;
    const increment = (stepMs / SCENE_DURATION_MS) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          setSceneIndex((s) => (s + 1) % SCENES.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const jumpToScene = (idx: number) => {
    setSceneIndex(idx);
    setProgress(0);
  };

  const activeScene = SCENES[sceneIndex];

  return (
    <section className="overflow-hidden border border-white/10 bg-[#0d111a]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="font-mono font-semibold text-white">18秒モーショングラフ解説</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-400">インタラクティブ再生リール</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? '一時停止' : '再生'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSceneIndex(0);
              setProgress(0);
              setIsPlaying(true);
            }}
            aria-label="最初から再生"
            className="inline-flex items-center justify-center rounded-md border border-white/10 p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Story-style progress bars */}
      <div className="grid grid-cols-4 gap-1.5 px-4 pt-3 sm:px-6">
        {SCENES.map((scene, idx) => {
          const fill = idx < sceneIndex ? 100 : idx === sceneIndex ? progress : 0;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => jumpToScene(idx)}
              className="group space-y-1.5 text-left"
              aria-label={`シーン ${idx + 1}: ${scene.label}`}
            >
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-sky-400 transition-[width] duration-75 ease-linear"
                  style={{ width: `${fill}%` }}
                />
              </div>
              <span
                className={`hidden truncate text-[11px] font-medium sm:block ${
                  idx === sceneIndex ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                }`}
              >
                {scene.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated stage */}
      <div className="relative min-h-[270px] overflow-hidden px-5 py-7 sm:min-h-[300px] sm:px-8 sm:py-9">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="max-w-3xl space-y-1.5">
              <p className="font-mono text-xs text-sky-400">{activeScene.label}</p>
              <h3 className="font-display text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {activeScene.headline}
              </h3>
              <p className="text-sm text-slate-300">{activeScene.caption}</p>
            </div>

            {sceneIndex === 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {GEMINI_MODELS.map((m, i) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08, duration: 0.35 }}
                    className="overflow-hidden border border-white/10 bg-[#121723]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#090b10]">
                      <img
                        src={m.imageUrl}
                        alt={m.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-2.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-sm font-bold text-white">{m.name}</span>
                        <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                          ${m.inputPricePerM.toFixed(1)}/${m.outputPricePerM.toFixed(1)}
                        </span>
                      </div>
                      <p className={`mt-0.5 text-[11px] ${m.accentText}`}>{m.speedLabel}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {sceneIndex === 1 && (
              <div className="space-y-3.5 pt-1">
                {GEMINI_MODELS.map((m, i) => (
                  <div key={m.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{m.name}</span>
                      <span className="font-mono text-slate-300 tabular-nums">
                        {m.speedLabel} · {m.id === 'gemini-helium' ? '出力 −40% 省トークン' : m.priceNote}
                      </span>
                    </div>
                    <div className="h-4 w-full overflow-hidden rounded-sm bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${m.speedScore}%` }}
                        transition={{ delay: i * 0.1, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-sm"
                        style={{ backgroundColor: m.accentHex }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {sceneIndex === 2 && (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {GEMINI_MODELS.map((m, i) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="border border-white/10 bg-[#121723] p-4"
                  >
                    <div className="font-display text-base font-bold" style={{ color: m.accentHex }}>
                      {m.name}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
                      {(['minimal', 'low', 'medium', 'high', 'xhigh'] as const).map((lvl) => {
                        const ok = m.supportedLevels.includes(lvl);
                        const isDef = m.defaultLevel === lvl;
                        return (
                          <span
                            key={lvl}
                            className={`rounded px-1.5 py-0.5 ${
                              !ok
                                ? 'bg-white/5 text-slate-600 line-through'
                                : isDef
                                ? 'bg-white font-semibold text-slate-950'
                                : 'bg-white/10 text-slate-200'
                            }`}
                          >
                            {lvl}
                          </span>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {sceneIndex === 3 && (
              <div className="flex flex-col items-stretch gap-3 pt-2 md:flex-row">
                {[
                  {
                    step: 'STEP 01',
                    name: 'Helium',
                    color: '#38bdf8',
                    desc: '大量チャット・要約・並列ワーカーを爆速で処理',
                  },
                  {
                    step: 'STEP 02',
                    name: 'Neon',
                    color: '#c084fc',
                    desc: '複数ファイルの実装・横断分析・判断を担当',
                  },
                  {
                    step: 'STEP 03',
                    name: 'Carbon',
                    color: '#fbbf24',
                    desc: '最後の設計検証・脆弱性監査・難バグだけ投入',
                  },
                ].map((stage, i) => (
                  <motion.div
                    key={stage.name}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.14, duration: 0.4 }}
                    className="flex flex-1 flex-col justify-between border border-white/10 bg-[#121723] p-5"
                  >
                    <div className="font-mono text-xs" style={{ color: stage.color }}>
                      {stage.step}
                    </div>
                    <div className="mt-2 font-display text-2xl font-bold text-white">{stage.name}</div>
                    <p className="mt-2 text-sm text-slate-300">{stage.desc}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
