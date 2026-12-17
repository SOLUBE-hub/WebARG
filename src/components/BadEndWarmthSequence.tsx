import { useCallback, useEffect, useRef, useState } from 'react';
import { FictionNotice } from './FictionNotice';

interface BadEndWarmthSequenceProps {
  onProceedToEnding: () => void;
}

interface DiaryLoopEntry {
  date: string;
  title: string;
  body: string;
}

const LOOP_ENTRIES: DiaryLoopEntry[] = [
  {
    date: '2027年02月14日',
    title: 'あたたかい冬の日記',
    body: '今日もストーブの前で、おばあちゃんと温かいお茶を飲みました。外は寒いけれど、ここはいつだってあたたかいです。',
  },
  {
    date: '2027年08月19日',
    title: '夏休みのこと',
    body: '今日もストーブの前で、おばあちゃんと温かいお茶を飲みました。外は寒いけれど、ここはいつだってあたたかいです。',
  },
  {
    date: '2027年12月24日',
    title: 'クリスマスイブ',
    body: '今日もストーブの前で、おばあちゃんと温かいお茶を飲みました。外は寒いけれど、ここはいつだってあたたかいです。',
  },
  {
    date: '2028年04月03日',
    title: '春のおとずれ',
    body: '今日もストーブの前で、おばあちゃんと温かいお茶を飲みました。外は寒いけれど、ここはいつだってあたたかいです。',
  },
  {
    date: '2028年11月18日',
    title: '今日も、同じ日',
    body: '今日もストーブの前で、おばあちゃんと温かいお茶を飲みました。外は寒いけれど、ここはいつだってあたたかいです。',
  },
];

export function BadEndWarmthSequence({ onProceedToEnding }: BadEndWarmthSequenceProps) {
  const [visibleCount, setVisibleCount] = useState(1);
  const timersRef = useRef<number[]>([]);
  const completedRef = useRef(false);
  const onProceedRef = useRef(onProceedToEnding);
  onProceedRef.current = onProceedToEnding;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const handleFinish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearTimers();
    onProceedRef.current();
  }, [clearTimers]);

  useEffect(() => {
    completedRef.current = false;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const stepMs = prefersReducedMotion ? 450 : 1050;
    const endMs = prefersReducedMotion ? 2400 : 6200;

    const timers: number[] = [];
    for (let i = 2; i <= LOOP_ENTRIES.length; i += 1) {
      timers.push(
        window.setTimeout(() => {
          setVisibleCount(i);
        }, (i - 1) * stepMs),
      );
    }
    timers.push(window.setTimeout(handleFinish, endMs));
    timersRef.current = timers;
    return clearTimers;
  }, [clearTimers, handleFinish]);

  return (
    <div
      data-bad-warmth-sequence="true"
      className="min-h-screen bg-[#f7f4ed] text-stone-900 flex flex-col font-serif-editorial"
    >
      <header className="border-b border-stone-300 bg-[#f2ede2]">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-xs font-mono-tabular text-stone-500">
            phosphor-girl.me/matches · 治療継続アーカイブ
          </div>
          <button
            type="button"
            onClick={handleFinish}
            className="text-xs font-sans text-stone-600 hover:text-stone-900 hover:underline cursor-pointer whitespace-nowrap"
          >
            スキップ
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-10 space-y-6">
        <div className="border-b border-stone-300 pb-4 space-y-1">
          <h1 className="text-2xl font-bold text-stone-900">燐寸箱の隅っこ</h1>
          <p className="text-xs text-stone-600">
            継続的な経過観察のもとで記録され続けた、穏やかな日常のログ
          </p>
        </div>

        <div className="space-y-4">
          {LOOP_ENTRIES.slice(0, visibleCount).map((entry, idx) => (
            <article
              key={entry.date}
              className={`border p-5 space-y-1.5 transition-all duration-500 ${
                idx >= 3
                  ? 'border-amber-700/40 bg-[#f3ead8]'
                  : 'border-stone-300 bg-white'
              }`}
            >
              <div className="text-xs font-mono-tabular text-stone-500">{entry.date}</div>
              <h2 className="text-base font-bold text-stone-900">{entry.title}</h2>
              <p className="text-sm leading-relaxed text-stone-800">{entry.body}</p>
            </article>
          ))}
        </div>

        {visibleCount >= LOOP_ENTRIES.length && (
          <p className="text-center text-xs sm:text-sm text-stone-600 pt-2">
            ―― 記憶は完全に安定し、二度と揺らぐことはなくなった。
          </p>
        )}
      </main>

      <footer className="max-w-3xl w-full mx-auto px-6 pb-8">
        <FictionNotice tone="light" />
      </footer>
    </div>
  );
}
