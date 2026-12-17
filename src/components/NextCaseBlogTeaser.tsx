import { useCallback, useEffect, useRef, useState } from 'react';
import { Home, Sun } from 'lucide-react';
import { FictionNotice } from './FictionNotice';

interface NextCaseBlogTeaserProps {
  onComplete: () => void;
}

function MouseSilhouetteSvg({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 88 52"
      className={`w-14 h-9 sm:w-16 sm:h-10 text-stone-800 drop-shadow-sm ${
        flip ? '-scale-x-100' : ''
      }`}
      aria-hidden="true"
    >
      {/* Tail */}
      <path
        d="M8 34 C2 28, 2 18, 12 20 C16 21, 18 28, 24 31"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Body */}
      <ellipse cx="44" cy="31" rx="22" ry="13" fill="currentColor" />
      {/* Head */}
      <ellipse cx="66" cy="28" rx="11" ry="8.5" fill="currentColor" />
      {/* Ears */}
      <circle cx="59" cy="18" r="6" fill="currentColor" />
      <circle cx="59" cy="18" r="3" fill="#e7d6c9" />
      <circle cx="65" cy="17" r="5" fill="currentColor" />
      <circle cx="65" cy="17" r="2.4" fill="#e7d6c9" />
      {/* Eye & Nose */}
      <circle cx="71" cy="26" r="1.4" fill="#fafaf9" />
      <circle cx="77.5" cy="28.5" r="1.8" fill="#be123c" />
      {/* Whiskers */}
      <path
        d="M74 30 L84 28 M74 31.5 L84 33"
        stroke="#57534e"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PAPER_SCRAPS = [
  { id: 's1', left: '10%', top: '14%', fallX: '-14px', fallRot: '-48deg', delay: '0.05s' },
  { id: 's2', left: '84%', top: '18%', fallX: '18px', fallRot: '62deg', delay: '0.18s' },
  { id: 's3', left: '16%', top: '76%', fallX: '-20px', fallRot: '-70deg', delay: '0.3s' },
  { id: 's4', left: '88%', top: '72%', fallX: '14px', fallRot: '55deg', delay: '0.42s' },
  { id: 's5', left: '52%', top: '8%', fallX: '8px', fallRot: '38deg', delay: '0.24s' },
];

export function NextCaseBlogTeaser({ onComplete }: NextCaseBlogTeaserProps) {
  const [phase, setPhase] = useState<'entering' | 'calm' | 'chewing' | 'fade'>('entering');
  const timersRef = useRef<number[]>([]);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const clearTeaserTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const handleFinish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearTeaserTimers();
    onCompleteRef.current();
  }, [clearTeaserTimers]);

  useEffect(() => {
    completedRef.current = false;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const t0 = window.setTimeout(() => setPhase('calm'), prefersReducedMotion ? 180 : 450);
    const t1 = window.setTimeout(() => setPhase('chewing'), prefersReducedMotion ? 1100 : 2400);
    const t2 = window.setTimeout(() => setPhase('fade'), prefersReducedMotion ? 2200 : 4900);
    const t3 = window.setTimeout(handleFinish, prefersReducedMotion ? 2600 : 5800);
    timersRef.current = [t0, t1, t2, t3];
    return clearTeaserTimers;
  }, [clearTeaserTimers, handleFinish]);

  const isDarkPhase = phase === 'entering' || phase === 'fade';

  return (
    <div
      data-teaser-phase={phase}
      className={`min-h-screen transition-colors duration-1000 ease-out flex flex-col justify-between px-4 sm:px-6 py-8 relative overflow-hidden ${
        isDarkPhase ? 'bg-black text-black' : 'bg-[#f4f1ea] text-stone-800'
      }`}
    >
      <div className="max-w-3xl w-full mx-auto flex items-center justify-between relative z-20">
        <div
          className={`text-[11px] font-mono-tabular transition-opacity duration-700 ${
            isDarkPhase ? 'opacity-0' : 'text-stone-500'
          }`}
        >
          https://white-house-diary.jp/
        </div>
        <button
          type="button"
          onClick={handleFinish}
          className={`text-xs hover:underline cursor-pointer whitespace-nowrap transition-opacity duration-500 ${
            isDarkPhase ? 'text-neutral-600' : 'text-stone-500 hover:text-stone-900'
          }`}
        >
          スキップ
        </button>
      </div>

      <main className="max-w-2xl w-full mx-auto my-auto py-8 relative z-10">
        <article
          className={`relative border border-stone-300/90 bg-[#fcfaf5] shadow-sm p-6 sm:p-10 space-y-6 transition-opacity duration-700 ${
            isDarkPhase ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {/* Quiet chewed bite cutouts appearing during chewing phase */}
          {phase === 'chewing' && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-3 w-12 h-12 rounded-full bg-[#f4f1ea] border-b border-r border-stone-300/80 transition-opacity duration-700"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-12 w-9 h-9 rounded-full bg-[#f4f1ea] border-b border-stone-300/80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 w-14 h-14 rounded-full bg-[#f4f1ea] border-t border-l border-stone-300/80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 -left-3 w-8 h-8 rounded-full bg-[#f4f1ea] border-r border-stone-300/80"
              />
            </>
          )}

          {/* Restrained mouse silhouettes & quiet paper dust */}
          {phase === 'chewing' && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 left-4 opacity-85 z-20"
              >
                <MouseSilhouetteSvg />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 right-4 opacity-85 z-20"
              >
                <MouseSilhouetteSvg flip />
              </div>
              {PAPER_SCRAPS.map((scrap) => (
                <span
                  key={scrap.id}
                  aria-hidden="true"
                  className="pointer-events-none absolute w-2.5 h-2 bg-stone-200 border border-stone-300 animate-paper-crumble z-20"
                  style={
                    {
                      left: scrap.left,
                      top: scrap.top,
                      animationDelay: scrap.delay,
                      '--fall-x': scrap.fallX,
                      '--fall-rot': scrap.fallRot,
                    } as React.CSSProperties
                  }
                />
              ))}
            </>
          )}

          <header className="border-b border-stone-200 pb-5 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800 bg-amber-50/70 border border-amber-200/70 px-2.5 py-0.5">
              <Sun className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
              <span>暮らしと新居の日記</span>
            </div>
            <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-stone-900">
              おひさまと私と、白いおうち。
            </h1>
            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
              <span>日当たりのいい静かな白い家で始める、ふたりと一匹の毎日。</span>
            </p>
          </header>

          <div className="space-y-4 text-sm sm:text-base leading-loose text-stone-700">
            <div className="text-xs font-mono-tabular text-stone-400">
              ENTRY #01 · 新しい暮らしのはじまり
            </div>
            <p>
              念願だった真っ白な一軒家に引っ越してから、今日でちょうど一週間になります。朝になると南向きの大きな窓からおひさまの光がたっぷり差し込んで、床の木目まであたたかく照らしてくれます。
            </p>
            <p>
              まだ段ボールは少し残っているけれど、台所の奥の壁からときどき聞こえる小さな「かさこそ」という音さえ、古いおうちが新しい暮らしに馴染もうとしている合図みたいで、なんだか愛おしく思えます。
            </p>
            <p
              className={`text-xs font-serif-editorial transition-colors duration-700 pt-2 border-t border-stone-100 ${
                phase === 'chewing' ? 'text-stone-700' : 'text-stone-400'
              }`}
            >
              {phase === 'chewing'
                ? '……壁の向こうから、ちいさな歯の音が静かに近づいてくる。'
                : '「この白い壁の向こうにも、きっと幸せが隠れているんだね。」'}
            </p>
          </div>
        </article>
      </main>

      <footer
        className={`max-w-3xl w-full mx-auto text-center relative z-10 transition-opacity duration-700 ${
          isDarkPhase ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <FictionNotice tone="light" />
      </footer>
    </div>
  );
}
