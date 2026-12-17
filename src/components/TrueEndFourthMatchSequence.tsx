import { useCallback, useEffect, useRef, useState } from 'react';
import { FictionNotice } from './FictionNotice';
import { NextCaseBlogTeaser } from './NextCaseBlogTeaser';

interface TrueEndFourthMatchSequenceProps {
  onProceedToEnding: () => void;
}

type TrueSequenceStage = 'letter' | 'question' | 'blackout' | 'aftermath' | 'teaser';

export function TrueEndFourthMatchSequence({
  onProceedToEnding,
}: TrueEndFourthMatchSequenceProps) {
  const [stage, setStage] = useState<TrueSequenceStage>('letter');
  const timersRef = useRef<number[]>([]);
  const completedRef = useRef(false);
  const onProceedRef = useRef(onProceedToEnding);
  onProceedRef.current = onProceedToEnding;

  const clearSequenceTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishToEnding = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearSequenceTimers();
    onProceedRef.current();
  }, [clearSequenceTimers]);

  useEffect(() => {
    completedRef.current = false;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const questionDelay = prefersReducedMotion ? 2200 : 4500;
    const blackoutDelay = prefersReducedMotion ? 5200 : 11000;
    const aftermathDelay = prefersReducedMotion ? 7000 : 15500;

    const t1 = window.setTimeout(() => setStage('question'), questionDelay);
    const t2 = window.setTimeout(() => setStage('blackout'), blackoutDelay);
    const t3 = window.setTimeout(() => setStage('aftermath'), aftermathDelay);
    timersRef.current = [t1, t2, t3];

    return clearSequenceTimers;
  }, [clearSequenceTimers]);

  const handleOpenOptionalTeaser = () => {
    clearSequenceTimers();
    setStage('teaser');
  };

  if (stage === 'teaser') {
    return <NextCaseBlogTeaser onComplete={finishToEnding} />;
  }

  return (
    <div
      data-true-sequence={stage}
      className={`min-h-screen transition-colors duration-1000 ease-out flex flex-col justify-between px-6 py-10 ${
        stage === 'blackout'
          ? 'bg-black text-black'
          : stage === 'question' || stage === 'aftermath'
          ? 'bg-[#06090e] text-slate-100'
          : 'bg-[#100c08] text-amber-50'
      }`}
    >
      <div className="max-w-3xl w-full mx-auto flex justify-end">
        <button
          type="button"
          onClick={finishToEnding}
          className={`text-xs hover:underline cursor-pointer whitespace-nowrap transition-opacity duration-700 ${
            stage === 'blackout' ? 'text-neutral-700 opacity-50' : 'text-slate-400 hover:text-white'
          }`}
        >
          スキップ
        </button>
      </div>

      <main className="max-w-2xl w-full mx-auto my-auto py-12 space-y-8 text-center">
        {stage === 'letter' && (
          <div className="space-y-5 font-serif-editorial">
            <div className="text-xs font-mono-tabular tracking-widest text-amber-300/80">
              2025年10月 · 柊 紗枝の個人的な記録
            </div>
            <p className="text-lg sm:text-2xl leading-relaxed text-amber-50">
              「灯里が私を忘れてしまっても、構わない。
              <br />
              私の記憶に縛られず、あの子自身の人生を歩んでほしい。」
            </p>
          </div>
        )}

        {stage === 'question' && (
          <div className="space-y-6">
            <div className="text-xs font-mono-tabular tracking-widest text-cyan-300/75">
              SAE_v4.2 // FINAL_OUTPUT
            </div>
            <p
              className="font-serif-editorial text-2xl sm:text-4xl font-bold text-white leading-relaxed"
              style={{ textWrap: 'balance' }}
            >
              「あなたは、私が本物だと思いますか？」
            </p>
          </div>
        )}

        {stage === 'blackout' && (
          <div aria-label="画面暗転" className="py-12" />
        )}

        {stage === 'aftermath' && (
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-mono-tabular tracking-widest text-cyan-300/70">
                THE FOURTH MATCH // SILENCE
              </div>
              <p
                className="font-serif-editorial text-xl sm:text-3xl font-bold text-white leading-relaxed"
                style={{ textWrap: 'balance' }}
              >
                「あなたは、私が本物だと思いますか？」
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-lg mx-auto">
                四本目の燐寸が燃え尽きたあとも、その問いかけだけは静かな暗闇の中に残っている。
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={finishToEnding}
                className="w-full sm:w-auto px-6 py-3 text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer whitespace-nowrap"
              >
                調査報告・アンケートへ進む
              </button>
              <button
                type="button"
                onClick={handleOpenOptionalTeaser}
                className="w-full sm:w-auto px-5 py-3 text-xs sm:text-sm font-medium border border-slate-700 bg-[#0b111b] text-slate-300 hover:border-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                別の記録断片（white-house-diary.jp）を数秒間見る
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-3xl w-full mx-auto text-center">
        {stage !== 'blackout' && <FictionNotice tone="dark" />}
      </footer>
    </div>
  );
}
