import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowUpRight, LockOpen } from 'lucide-react';
import { PERIODIC_ELEMENTS, type PeriodicElement } from '../data/periodicElements';
import type { ModelId } from '../data/models';

interface Props {
  onSelectModel: (id: ModelId) => void;
}

export function GeminiPeriodicTable({ onSelectModel }: Props) {
  const [selectedNumber, setSelectedNumber] = useState<number>(6); // Default to Carbon just like the screenshot
  const [highlightOnly, setHighlightOnly] = useState(false);

  const selected =
    PERIODIC_ELEMENTS.find((el) => el.number === selectedNumber) ?? PERIODIC_ELEMENTS[5];

  const handleElementClick = (el: PeriodicElement) => {
    setSelectedNumber(el.number);
    if (el.number === 19) {
      confetti({
        particleCount: 55,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#fbbf24', '#fef08a', '#ffffff'],
        disableForReducedMotion: true,
      });
    }
  };

  const handlePrimaryAction = () => {
    if (selected.number === 19) {
      setSelectedNumber(41);
      return;
    }
    if (selected.modelId === 'gemini-4-argon') {
      onSelectModel('gemini-4-carbon');
      return;
    }
    if (selected.modelId) {
      onSelectModel(selected.modelId);
    }
  };

  return (
    <section id="periodic" className="scroll-mt-20">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Gemini の周期表
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Web版の隠し機能をインタラクティブに再現。発光する元素（H / He / C / Ne / Ar / K）をクリックすると役割や裏ネタを確認できます。
          </p>
        </div>

        <div className="flex w-fit items-center gap-1 rounded-lg bg-white/5 p-1">
          <button
            type="button"
            onClick={() => setHighlightOnly(false)}
            className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              !highlightOnly ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            全118元素
          </button>
          <button
            type="button"
            onClick={() => setHighlightOnly(true)}
            className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              highlightOnly ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            Gemini対象だけ強調
          </button>
        </div>
      </div>

      <div className="overflow-hidden border border-white/10 bg-[#0d111a] p-4 sm:p-6">
        {/* Legend */}
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
          <button
            type="button"
            onClick={() => setSelectedNumber(1)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#fb923c]" />
            <span>H Hydrogen</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedNumber(2)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#38bdf8]" />
            <span>He Helium</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedNumber(6)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#60a5fa]" />
            <span>C Carbon</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedNumber(10)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#f472b6]" />
            <span>Ne Neon</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedNumber(18)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#e879f9]" />
            <span>Ar Argon</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedNumber(19)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#fbbf24]" />
            <span>K バナナ隠し要素</span>
          </button>
        </div>

        {/* 18-column Periodic Grid (horizontally scrollable on narrow screens) */}
        <div className="overflow-x-auto pb-2">
          <div
            className="grid min-w-[760px] gap-1"
            style={{
              gridTemplateColumns: 'repeat(18, minmax(38px, 1fr))',
              gridTemplateRows: 'repeat(7, 42px) 10px repeat(2, 42px)',
            }}
          >
            {PERIODIC_ELEMENTS.map((el) => {
              const isSelected = el.number === selectedNumber;
              const isSpecial = Boolean(el.geminiType);
              const isDimmed = highlightOnly && !isSpecial;
              const isEasterCircle = el.number === 1 || el.number === 10 || el.number === 18 || el.number === 19;

              return (
                <motion.button
                  key={el.number}
                  type="button"
                  onClick={() => handleElementClick(el)}
                  whileHover={isDimmed ? undefined : { scale: 1.12, zIndex: 10 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                  style={{
                    gridRow: el.row,
                    gridColumn: el.col,
                    backgroundColor: isSpecial
                      ? `${el.accentHex}${isSelected ? 'dd' : '2e'}`
                      : 'rgba(255,255,255,0.04)',
                    borderColor: isSelected
                      ? '#ffffff'
                      : isSpecial
                      ? el.accentHex
                      : 'rgba(255,255,255,0.08)',
                    boxShadow:
                      isSpecial && (el.glow || isSelected)
                        ? `0 0 ${isSelected ? 18 : 10}px ${el.accentHex}${isSelected ? '88' : '40'}`
                        : undefined,
                  }}
                  className={`relative flex flex-col items-center justify-center border text-center leading-none transition-opacity focus-visible:outline-2 focus-visible:outline-white ${
                    isEasterCircle ? 'rounded-full' : 'rounded-md'
                  } ${isDimmed ? 'opacity-20' : 'opacity-100'}`}
                  aria-label={`${el.number} ${el.nameJa} (${el.symbol})`}
                >
                  <span
                    className={`font-mono text-[9px] tabular-nums ${
                      isSelected && isSpecial ? 'text-slate-950/80' : 'text-slate-400'
                    }`}
                  >
                    {el.number}
                  </span>
                  <span
                    className={`mt-0.5 font-display text-[13px] font-bold ${
                      isSelected && isSpecial
                        ? 'text-slate-950'
                        : isSpecial
                        ? 'text-white'
                        : 'text-slate-300'
                    }`}
                  >
                    {el.symbol}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Bottom inspector bar styled after the Gemini Periodic Table footer card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-4 flex flex-col gap-4 rounded-xl border border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
            style={{
              backgroundColor: selected.accentHex
                ? `${selected.accentHex}18`
                : 'rgba(255,255,255,0.04)',
              borderColor: selected.accentHex ? `${selected.accentHex}55` : 'rgba(255,255,255,0.1)',
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg border border-white/20 bg-[#090b10] leading-tight"
                style={{
                  borderColor: selected.accentHex ? `${selected.accentHex}88` : undefined,
                }}
              >
                <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                  {selected.number}
                </span>
                <span
                  className="font-display text-xl font-extrabold"
                  style={{ color: selected.accentHex ?? '#ffffff' }}
                >
                  {selected.symbol}
                </span>
                <span className="font-mono text-[9px] text-slate-400 tabular-nums">
                  {selected.mass}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="font-display text-lg font-bold text-white">
                    {selected.geminiTitle ?? `${selected.nameJa}（${selected.symbol}）`}
                  </h3>
                  {selected.modelId && (
                    <span className="font-mono text-xs text-slate-300">{selected.modelId}</span>
                  )}
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-200">
                  {selected.geminiDesc ?? selected.trivia}
                </p>
              </div>
            </div>

            {selected.actionLabel && (
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-slate-950 transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                {selected.modelId === 'gemini-4-carbon' ? (
                  <LockOpen className="h-3.5 w-3.5" />
                ) : (
                  <ArrowUpRight className="h-3.5 w-3.5" />
                )}
                {selected.actionLabel}
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
