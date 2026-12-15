import { useEffect, useState } from 'react';
import { FictionNotice } from './FictionNotice';
import { NextCaseBlogTeaser } from './NextCaseBlogTeaser';

interface TrueEndFourthMatchSequenceProps {
  onProceedToEnding: () => void;
}

export function TrueEndFourthMatchSequence({
  onProceedToEnding,
}: TrueEndFourthMatchSequenceProps) {
  const [stage, setStage] = useState<'letter' | 'question' | 'blackout' | 'teaser'>('letter');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const t1 = window.setTimeout(() => setStage('question'), prefersReducedMotion ? 1400 : 2800);
    const t2 = window.setTimeout(() => setStage('blackout'), prefersReducedMotion ? 3200 : 6200);
    const t3 = window.setTimeout(() => setStage('teaser'), prefersReducedMotion ? 4400 : 8800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  if (stage === 'teaser') {
    return <NextCaseBlogTeaser onComplete={onProceedToEnding} />;
  }

  return (
    <div
      data-true-sequence={stage}
      className={`min-h-screen transition-colors duration-1000 ease-out flex flex-col justify-between px-6 py-10 ${
        stage === 'blackout'
          ? 'bg-black text-black'
          : stage === 'question'
          ? 'bg-[#06090e] text-slate-100'
          : 'bg-[#100c08] text-amber-50'
      }`}
    >
      <div className="max-w-3xl w-full mx-auto flex justify-end">
        <button
          type="button"
          onClick={onProceedToEnding}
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
      </main>

      <footer className="max-w-3xl w-full mx-auto text-center">
        {stage !== 'blackout' && <FictionNotice tone="dark" />}
      </footer>
    </div>
  );
}
