import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { GEMINI_MODELS, type ModelId, type ThinkingLevel } from '../data/models';

interface Props {
  onSelectModel: (id: ModelId, level?: ThinkingLevel) => void;
}

interface QuizResult {
  modelId: ModelId;
  level: ThinkingLevel;
  headline: string;
  reason: string;
}

const QUESTIONS = [
  {
    key: 'priority',
    question: 'いま一番ゆずれないのは？',
    options: [
      { value: 'speed', label: 'とにかく爆速＆安く大量に回したい' },
      { value: 'compat', label: '既存の Hydrogen 実装と互換を保ちたい' },
      { value: 'balance', label: '精度もコスパも両取りで複雑タスクを解きたい' },
      { value: 'depth', label: '時間もお金もかけていいから絶対に外したくない' },
    ],
  },
  {
    key: 'task',
    question: 'どんなタスクに使う？',
    options: [
      { value: 'chat', label: 'チャットボット・要約・JSON整形・並列処理' },
      { value: 'coding', label: '複数ファイル実装・データ横断分析・STEM' },
      { value: 'audit', label: '大規模設計・根本原因デバッグ・監査・証明' },
    ],
  },
  {
    key: 'key',
    question: 'APIキーの環境は？',
    options: [
      { value: 'free', label: '無料枠でまずは試したい' },
      { value: 'paid', label: '有料キーで本気運用する' },
    ],
  },
] as const;

function computeMatch(answers: Record<string, string>): QuizResult {
  if (answers.priority === 'compat') {
    return {
      modelId: 'gemini-4-hydrogen',
      level: 'high',
      headline: '既存互換なら Hydrogen が安心',
      reason: 'プロンプトや挙動の再現性を保ちながら、無料枠から軽量・低コストに運用できます。',
    };
  }
  if (answers.key === 'free') {
    return {
      modelId: 'gemini-helium',
      level: answers.task === 'chat' ? 'low' : 'high',
      headline: '無料枠で最強パフォーマンスの Helium',
      reason: 'Neon と Carbon は有料キー必須のため、まずは出力40%以上削減で高速な Helium（必要に応じて xhigh）がベストです。',
    };
  }
  if (answers.priority === 'depth' || answers.task === 'audit') {
    return {
      modelId: 'gemini-4-carbon',
      level: 'high',
      headline: '難題を仕留めるフラッグシップ Carbon',
      reason: '検証の深さが最上位。大規模設計・根本原因デバッグ・脆弱性監査・証明タスクに集中投入する価値があります。',
    };
  }
  if (answers.priority === 'balance' || answers.task === 'coding') {
    return {
      modelId: 'gemini-4-neon',
      level: 'high',
      headline: '攻めの開発・分析バランス最強 Neon',
      reason: '複数ファイルの実装や矛盾を含む横断分析で、Carbon よりコストを抑えつつ高精度を出せます。',
    };
  }
  return {
    modelId: 'gemini-helium',
    level: 'minimal',
    headline: '爆速・省トークン王者の Helium',
    reason: 'minimal 指定ができる唯一のモデル。大量処理・高頻度チャット・並列サブエージェントで圧倒的なコスパを発揮します。',
  };
}

export function ModelMatchQuiz({ onSelectModel }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);

  const handleAnswer = (key: string, value: string) => {
    const nextAnswers = { ...answers, [key]: value };
    setAnswers(nextAnswers);

    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
      return;
    }

    const matched = computeMatch(nextAnswers);
    setResult(matched);
    const model = GEMINI_MODELS.find((m) => m.id === matched.modelId);
    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.65 },
      colors: [model?.accentHex ?? '#38bdf8', '#ffffff', '#e2e8f0'],
      disableForReducedMotion: true,
    });
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
  };

  const matchedModel = result
    ? GEMINI_MODELS.find((m) => m.id === result.modelId) ?? GEMINI_MODELS[0]
    : null;

  return (
    <section id="quiz" className="scroll-mt-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            10秒で即決！モデル診断
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            3タップであなたの用途とAPI環境に合ったモデルと推奨 <code className="font-mono text-xs">thinking_level</code> を提案します。
          </p>
        </div>
        {(step > 0 || result) && (
          <button
            type="button"
            onClick={resetQuiz}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            やり直す
          </button>
        )}
      </div>

      <div className="overflow-hidden border border-white/10 bg-[#0f141f] p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key={QUESTIONS[step].key}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-sky-400 tabular-nums">
                  Q{step + 1} / {QUESTIONS.length}
                </span>
                <div className="flex gap-1.5">
                  {QUESTIONS.map((q, idx) => (
                    <span
                      key={q.key}
                      className={`h-1.5 w-8 rounded-full transition-colors ${
                        idx <= step ? 'bg-sky-400' : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {QUESTIONS[step].question}
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleAnswer(QUESTIONS[step].key, opt.value)}
                    className="group flex items-center justify-between gap-3 border border-white/10 bg-[#141a28] px-4 py-4 text-left text-sm font-medium text-slate-100 transition-all hover:border-white/30 hover:bg-[#1a2235] active:scale-[0.99]"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            matchedModel && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid items-center gap-6 md:grid-cols-12"
              >
                <div className="overflow-hidden border border-white/10 bg-[#090b10] md:col-span-4">
                  <img
                    src={matchedModel.imageUrl}
                    alt={matchedModel.name}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="space-y-4 md:col-span-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span style={{ color: matchedModel.accentHex }} className="font-semibold">
                      おすすめ診断結果
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">thinking_level: {result.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{matchedModel.keyRequirement}</span>
                  </div>
                  <h3 className="font-display text-3xl font-extrabold text-white">
                    {matchedModel.name}
                    <span className="ml-3 font-mono text-sm font-normal text-slate-400">
                      {matchedModel.id}
                    </span>
                  </h3>
                  <p className="text-base font-medium text-slate-100">{result.headline}</p>
                  <p className="text-sm leading-relaxed text-slate-300">{result.reason}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectModel(matchedModel.id, result.level)}
                      className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                      style={{ backgroundColor: matchedModel.accentHex }}
                    >
                      比較表でこのモデルを見る
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
                    >
                      もう一度診断する
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
