import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Flame } from 'lucide-react';
import type { SiteId } from '../../game/types';
import { soundEngine } from '../../utils/sound';
import { FictionNotice } from '../FictionNotice';

interface IntroStorySiteProps {
  onNavigate: (site: SiteId, options?: { skipClickSound?: boolean }) => void;
}

type MatchStage = 0 | 1 | 2 | 3 | 4;
type BurnPhase = 'idle' | 'igniting' | 'burning' | 'ash';

const EMBER_SPECS = [
  { left: '8%', delay: '0.1s', dur: '1.35s', drift: '-22px', size: 4 },
  { left: '15%', delay: '0.32s', dur: '1.15s', drift: '18px', size: 3 },
  { left: '23%', delay: '0.18s', dur: '1.45s', drift: '-14px', size: 5 },
  { left: '31%', delay: '0.45s', dur: '1.2s', drift: '26px', size: 3 },
  { left: '38%', delay: '0.24s', dur: '1.5s', drift: '-20px', size: 4 },
  { left: '46%', delay: '0.12s', dur: '1.3s', drift: '12px', size: 6 },
  { left: '53%', delay: '0.38s', dur: '1.25s', drift: '-16px', size: 3 },
  { left: '61%', delay: '0.22s', dur: '1.4s', drift: '24px', size: 5 },
  { left: '69%', delay: '0.52s', dur: '1.18s', drift: '-28px', size: 4 },
  { left: '76%', delay: '0.16s', dur: '1.48s', drift: '16px', size: 3 },
  { left: '84%', delay: '0.4s', dur: '1.32s', drift: '-18px', size: 5 },
  { left: '91%', delay: '0.28s', dur: '1.22s', drift: '20px', size: 4 },
];

export function IntroStorySite({ onNavigate }: IntroStorySiteProps) {
  const [struckLevel, setStruckLevel] = useState<MatchStage>(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [flashMode, setFlashMode] = useState<'warm' | 'eerie' | 'cold'>('warm');
  const [burnPhase, setBurnPhase] = useState<BurnPhase>('idle');

  const rafRef = useRef<number | null>(null);
  const stageRefs = useRef<(HTMLElement | null)[]>([null, null, null]);
  const struckLevelRef = useRef<MatchStage>(0);
  const burnTimersRef = useRef<number[]>([]);

  useEffect(() => {
    struckLevelRef.current = struckLevel;
  }, [struckLevel]);

  const clearBurnTimers = useCallback(() => {
    burnTimersRef.current.forEach((id) => window.clearTimeout(id));
    burnTimersRef.current = [];
  }, []);

  useEffect(() => {
    return clearBurnTimers;
  }, [clearBurnTimers]);

  const handleProceedToSearch = useCallback(() => {
    clearBurnTimers();
    soundEngine.playMatchExtinguish();
    onNavigate('search', { skipClickSound: true });
  }, [clearBurnTimers, onNavigate]);

  const triggerFourthMatchBurn = useCallback(() => {
    if (burnPhase !== 'idle') return;
    clearBurnTimers();
    setStruckLevel(4);
    setFlashMode('cold');
    setFlashKey((k) => k + 1);
    soundEngine.playMatchStrikeEscalated(4);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setBurnPhase('ash');
      const doneTimer = window.setTimeout(() => {
        onNavigate('search', { skipClickSound: true });
      }, 450);
      burnTimersRef.current = [doneTimer];
      return;
    }

    setBurnPhase('igniting');
    const t1 = window.setTimeout(() => {
      setBurnPhase('burning');
      soundEngine.playScreenBurn();
    }, 240);

    const t2 = window.setTimeout(() => {
      setBurnPhase('ash');
      soundEngine.playMatchExtinguish();
    }, 1920);

    const t3 = window.setTimeout(() => {
      onNavigate('search', { skipClickSound: true });
    }, 2320);

    burnTimersRef.current = [t1, t2, t3];
  }, [burnPhase, clearBurnTimers, onNavigate]);

  const triggerMatchStrike = useCallback(
    (level: 1 | 2 | 3 | 4, shouldScrollIntoView: boolean) => {
      if (level === 4) {
        triggerFourthMatchBurn();
        return;
      }

      soundEngine.playMatchStrikeEscalated(level);
      setFlashMode(level === 1 ? 'warm' : 'eerie');
      setFlashKey((k) => k + 1);
      setStruckLevel((prev) => (level > prev ? level : prev));

      if (shouldScrollIntoView) {
        const target = stageRefs.current[level - 1];
        if (target) {
          window.setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 140);
        }
      }
    },
    [triggerFourthMatchBurn],
  );

  // Track smooth scroll progress bar
  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(ratio);
      rafRef.current = null;
    };

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Automatically strike matches 1..3 when scrolling into sections (4th requires explicit button click)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const attr = entry.target.getAttribute('data-match-stage');
          const stageNum = Number(attr) as 1 | 2 | 3;
          if (stageNum >= 1 && stageNum <= 3 && struckLevelRef.current < stageNum) {
            triggerMatchStrike(stageNum, false);
          }
        }
      },
      { threshold: 0.45 },
    );

    stageRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [triggerMatchStrike]);

  const themeClass =
    struckLevel === 0
      ? 'bg-[#f7f4ed] text-stone-900'
      : struckLevel === 1
      ? 'bg-[#ede8dc] text-stone-900'
      : struckLevel === 2
      ? 'bg-[#211b17] text-stone-100'
      : struckLevel === 3
      ? 'bg-[#0d121b] text-slate-100'
      : 'bg-[#05080d] text-slate-200';

  const headerClass =
    struckLevel <= 1
      ? 'bg-[#f7f4ed]/92 border-stone-300 text-stone-700'
      : struckLevel === 2
      ? 'bg-[#211b17]/92 border-amber-900/50 text-amber-100'
      : 'bg-[#05080d]/92 border-slate-800 text-slate-300';

  const stageLabel =
    struckLevel === 0
      ? 'warm'
      : struckLevel === 1
      ? 'chill'
      : struckLevel === 2
      ? 'dusk'
      : struckLevel === 3
      ? 'breach'
      : 'clinical';

  return (
    <div
      data-scroll-stage={stageLabel}
      data-match-count={struckLevel}
      data-burn-phase={burnPhase}
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-700 ease-out ${themeClass}`}
    >
      {/* Match-Strike Ignition Vignette Overlay (Compositor-only opacity) */}
      {flashKey > 0 && burnPhase === 'idle' && (
        <div
          key={flashKey}
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-40 animate-match-flash ${
            flashMode === 'warm'
              ? 'bg-[radial-gradient(circle_at_50%_42%,rgba(251,191,36,0.45),rgba(180,83,9,0.12)_55%,transparent_80%)]'
              : flashMode === 'eerie'
              ? 'bg-[radial-gradient(circle_at_50%_42%,rgba(245,158,11,0.38),rgba(127,29,29,0.22)_58%,rgba(0,0,0,0.5)_90%)]'
              : 'bg-[radial-gradient(circle_at_50%_42%,rgba(248,113,113,0.28),rgba(15,23,42,0.55)_60%,rgba(0,0,0,0.75)_92%)]'
          }`}
        />
      )}

      {/* Full-Screen 4th-Match Burn-Down Effect ("画面が焼け落ちる演出") */}
      {burnPhase !== 'idle' && (
        <div
          aria-live="assertive"
          className="fixed inset-0 z-50 overflow-hidden bg-transparent"
        >
          {/* Sudden blinding flare when 4th match strikes */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-500 ${
              burnPhase === 'igniting'
                ? 'opacity-100 bg-[radial-gradient(circle_at_50%_55%,rgba(254,240,138,0.95),rgba(234,88,12,0.78)_45%,rgba(127,29,29,0.85)_85%)]'
                : 'opacity-0'
            }`}
          />

          {/* Sweeping fire front & charred black ash curtain */}
          {(burnPhase === 'burning' || burnPhase === 'ash') && (
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 min-h-[135vh] ${
                burnPhase === 'burning' ? 'animate-burn-curtain' : ''
              }`}
            >
              <div className="relative h-36 w-full overflow-hidden animate-burn-glow">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(28% 95% at 14% 100%, rgba(251,191,36,0.92), rgba(234,88,12,0.75) 55%, transparent 82%), radial-gradient(32% 110% at 44% 100%, rgba(254,240,138,0.95), rgba(234,88,12,0.8) 52%, transparent 84%), radial-gradient(30% 100% at 72% 100%, rgba(251,191,36,0.9), rgba(220,38,38,0.75) 58%, transparent 85%), radial-gradient(26% 90% at 92% 100%, rgba(253,224,71,0.88), rgba(234,88,12,0.72) 55%, transparent 82%)',
                  }}
                />
              </div>
              <div className="h-14 w-full bg-gradient-to-b from-orange-600/95 via-red-950 to-[#060404]" />
              <div className="min-h-[120vh] w-full bg-[#060404]" />
            </div>
          )}

          {/* Rising glowing embers */}
          {burnPhase === 'burning' && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {EMBER_SPECS.map((ember, idx) => (
                <span
                  key={idx}
                  className="absolute bottom-8 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(251,146,60,0.9)] animate-ember-rise"
                  style={
                    {
                      left: ember.left,
                      width: `${ember.size}px`,
                      height: `${ember.size}px`,
                      '--ember-delay': ember.delay,
                      '--ember-dur': ember.dur,
                      '--ember-x': ember.drift,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          )}

          {/* Haunting 4th match apparition appearing cleanly from the charred darkness */}
          <div
            className={`relative z-10 h-full w-full flex flex-col items-center justify-center px-6 text-center transition-opacity ${
              burnPhase === 'burning'
                ? 'opacity-100 delay-500 duration-700'
                : 'opacity-0 duration-300'
            }`}
          >
            <div className="max-w-lg space-y-4">
              <p className="text-xs font-mono-tabular tracking-widest text-amber-400/90">
                4本目の炎 · 亡くなったおばあちゃん
              </p>
              <p
                className="font-serif-editorial text-xl sm:text-2xl font-bold text-amber-50 leading-relaxed"
                style={{ textWrap: 'balance' }}
              >
                「つらい記憶は全部消して、ずっと温かい夢の中にいましょう？」
              </p>
              <p className="text-xs font-mono-tabular text-slate-400">
                記録焼失完了 ―― 2026年12月31日 検索記録『星灯製薬 治験』へ接続
              </p>
            </div>
          </div>

          {burnPhase !== 'ash' && (
            <button
              type="button"
              onClick={handleProceedToSearch}
              className="absolute bottom-6 right-6 z-20 text-xs text-slate-300/80 hover:text-white hover:underline cursor-pointer whitespace-nowrap"
            >
              スキップ
            </button>
          )}
        </div>
      )}

      {/* Sticky Header with 4-Match Progress Tracker */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-sm transition-colors duration-700 ${headerClass}`}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 text-xs">
          <span className="font-mono-tabular tracking-wide truncate">
            {struckLevel === 4
              ? 'ARCHIVE // APC-1845 · 4.2 °C'
              : struckLevel === 3
              ? 'CLINICAL LOG // MP-04 · NOISE'
              : struckLevel === 2
              ? '童話解説アーカイブ · 記録照合中'
              : '童話解説アーカイブ · 1845年12月'}
          </span>

          <div className="flex items-center gap-4 shrink-0">
            {/* 4 Interactive Matchsticks */}
            <div className="flex items-center gap-1.5" aria-label={`マッチ点火 ${struckLevel} / 4`}>
              {[1, 2, 3, 4].map((num) => {
                const n = num as 1 | 2 | 3 | 4;
                const isBurning = struckLevel === n;
                const isSpent = struckLevel > n;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => triggerMatchStrike(n, true)}
                    title={`${n}本目のマッチを擦る`}
                    aria-label={`${n}本目のマッチを擦る`}
                    className="p-1 cursor-pointer flex items-center justify-center"
                  >
                    <svg viewBox="0 0 14 24" className="w-3.5 h-6" aria-hidden="true">
                      <rect
                        x="6"
                        y="10"
                        width="2"
                        height="13"
                        rx="0.5"
                        fill={isSpent ? '#57534e' : '#d6b48c'}
                      />
                      <ellipse
                        cx="7"
                        cy="9"
                        rx="2.3"
                        ry="2.8"
                        fill={isSpent ? '#292524' : isBurning ? '#ea580c' : '#991b1b'}
                      />
                      {isBurning && (
                        <path
                          d="M7 1 C9.5 4 10 7 7 9.5 C4 7 4.5 4 7 1 Z"
                          fill={n >= 3 ? '#f87171' : '#f59e0b'}
                          className="animate-flame origin-bottom"
                        />
                      )}
                    </svg>
                  </button>
                );
              })}
              <span className="font-mono-tabular opacity-80 hidden sm:inline">
                {struckLevel} / 4
              </span>
            </div>

            <button
              type="button"
              onClick={handleProceedToSearch}
              className={`whitespace-nowrap shrink-0 hover:underline cursor-pointer ${
                struckLevel >= 2 ? 'text-amber-300' : 'text-stone-700'
              }`}
            >
              検索ポータルへ進む
            </button>
          </div>
        </div>
        <div className="h-0.5 w-full bg-black/10 overflow-hidden">
          <div
            className={`h-full w-full origin-left transition-colors duration-500 ${
              struckLevel >= 3
                ? 'bg-red-500'
                : struckLevel === 2
                ? 'bg-amber-500'
                : 'bg-amber-700'
            }`}
            style={{ transform: `scaleX(${Math.max(0.04, scrollProgress)})` }}
          />
        </div>
      </header>

      <main
        className={`max-w-3xl mx-auto px-6 py-14 sm:py-20 space-y-24 sm:space-y-28 transition-all duration-500 ease-in origin-bottom ${
          burnPhase !== 'idle'
            ? 'opacity-0 scale-[0.98] translate-y-3 brightness-50 contrast-125'
            : 'opacity-100'
        }`}
      >
        {/* Opening Section (0/4 Matches) */}
        <section className="min-h-[68vh] flex flex-col justify-between gap-10">
          <div className="space-y-8">
            <div className="border-l-2 border-amber-700/70 pl-4 py-1 text-xs sm:text-sm opacity-80 leading-relaxed">
              検索を実行した瞬間、画面全体に柔らかな炎の灯がともり、かつて綴られた古い童話の記録が浮かび上がった――
            </div>
            <div className="space-y-3 border-b border-current/15 pb-8">
              <p className="text-xs font-mono-tabular tracking-widest opacity-65">
                DEN LILLE PIGE MED SVOVLSTIKKERNE · 1845
              </p>
              <h1
                className="font-serif-editorial text-3xl sm:text-5xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                マッチ売りの少女
              </h1>
              <p className="text-sm opacity-75">
                ハンス・クリスチャン・アンデルセン（1845年発表）― 4本の炎と幻影の記録
              </p>
            </div>

            <div className="space-y-6 font-serif-editorial text-base sm:text-lg leading-loose max-w-2xl">
              <p>
                凍てつく大晦日の夜、裸足のまま雪の石畳を歩くひとりの少女がいました。手には、誰も買ってくれないひと束のマッチ。
              </p>
              <p>
                凍える指先を庇いながら通りの片隅にうずくまった彼女は、せめて少しだけ温まろうと、震える手で最初の1本を壁に擦りつけます――。
              </p>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => triggerMatchStrike(1, true)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-amber-600 text-white font-semibold text-sm hover:bg-amber-500 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>1本目のマッチを擦る</span>
            </button>
          </div>
        </section>

        {/* Match 1: Iron Stove (Subtle Physical Chill) */}
        <section
          id="intro-stage-1"
          data-match-stage="1"
          ref={(el) => {
            stageRefs.current[0] = el;
          }}
          className={`scroll-mt-20 border-t border-current/15 pt-14 space-y-8 transition-opacity duration-700 ${
            struckLevel >= 1 ? 'opacity-100' : 'opacity-45'
          }`}
        >
          <div className="space-y-2">
            <div className="text-xs font-mono-tabular opacity-65">
              1本目の炎 · 鉄のストーブ
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
              「足先が、驚くほど温かい」
            </h2>
          </div>

          <div className="space-y-6 font-serif-editorial text-base sm:text-lg leading-loose max-w-2xl">
            <p>
              シュッ、と小さな音がして温かい炎が灯ると、目の前には磨かれた真鍮の脚をもつ立派な鉄のストーブが現れました。少女が足を伸ばしたその瞬間――さっきまで感覚がちぎれるほど冷たかった指先から、痛みがすっと消え去りました。
            </p>
            <p>
              けれど、炎はほんの数分で消えてしまいます。暗闇に戻ったとき、彼女の足は温まっていたわけではありません。ただ、感覚が失われていただけでした。
            </p>
          </div>

          <aside
            className={`p-5 border text-sm leading-relaxed transition-colors duration-700 ${
              struckLevel >= 2
                ? 'border-amber-900/60 bg-black/25 text-amber-100/90'
                : 'border-stone-400/50 bg-white/60 text-stone-700'
            }`}
          >
            <div className="text-xs font-mono-tabular opacity-70 mb-1.5">
              MARGINALIA 01 · 感覚の錯覚
            </div>
            <p>
              極度の低体温（4.2 °C前後）で末梢神経が遮断されると、実際の凍傷が進行していても脳は「温かい」と誤認する。
            </p>
          </aside>

          <div>
            <button
              type="button"
              onClick={() => triggerMatchStrike(2, true)}
              className={`inline-flex items-center gap-2.5 px-6 py-3 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap ${
                struckLevel >= 2
                  ? 'border border-amber-600/60 text-amber-300 hover:bg-amber-950/50'
                  : 'bg-amber-700 text-white hover:bg-amber-600'
              }`}
            >
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>2本目のマッチを擦る</span>
            </button>
          </div>
        </section>

        {/* Match 2: Roast Goose (Twilight Dusk & Intrusion) */}
        <section
          id="intro-stage-2"
          data-match-stage="2"
          ref={(el) => {
            stageRefs.current[1] = el;
          }}
          className={`scroll-mt-20 border-t border-current/15 pt-14 space-y-8 transition-opacity duration-700 ${
            struckLevel >= 2 ? 'opacity-100' : 'opacity-45'
          }`}
        >
          <div className="space-y-2">
            <div
              className={`text-xs font-mono-tabular ${
                struckLevel >= 2 ? 'text-amber-400' : 'text-amber-800'
              }`}
            >
              2本目の炎 · ガチョウの丸焼き
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
              「嫌なことは全部おいしく消えていくよ」
            </h2>
          </div>

          <div className="space-y-6 font-serif-editorial text-base sm:text-lg leading-loose max-w-2xl">
            <p>
              2本目の火が灯ると、冷たい壁が透き通って豪華なクリスマスの食卓が見えました。真っ白なテーブルクロス、銀の大皿、お腹にリンゴを詰めたガチョウの丸焼き。
            </p>
            <p>
              飢えた少女の前で、ごちそうは自ら歩き出します。――しかしその食卓のすぐ後ろ、暗い扉の奥で、誰かが「動かない誰か」を運び出していた気配までは、童話は語ろうとしません。
            </p>
          </div>

          <div className="p-5 border border-amber-900/60 bg-[#17120e] font-mono-tabular text-xs sm:text-sm space-y-2 text-amber-200/95">
            <div>[RECORD FRAGMENT 02 · 180.0s]</div>
            <p className="leading-relaxed">
              絶食ストレス下における報酬系への強制干渉。空腹も恐怖も、作られた「幸福な幻覚」によって上書きされる。
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => triggerMatchStrike(3, true)}
              className={`inline-flex items-center gap-2.5 px-6 py-3 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap ${
                struckLevel >= 3
                  ? 'border border-red-500/60 text-red-300 hover:bg-red-950/40'
                  : 'bg-amber-600 text-slate-950 hover:bg-amber-500'
              }`}
            >
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>3本目のマッチを擦る</span>
            </button>
          </div>
        </section>

        {/* Match 3: Christmas Tree (Clinical Strobe & Breach) */}
        <section
          id="intro-stage-3"
          data-match-stage="3"
          ref={(el) => {
            stageRefs.current[2] = el;
          }}
          className={`scroll-mt-20 border-t border-slate-700/60 pt-14 space-y-8 transition-opacity duration-700 ${
            struckLevel >= 3 ? 'opacity-100' : 'opacity-45'
          }`}
        >
          <div className="space-y-2">
            <div
              className={`text-xs font-mono-tabular ${
                struckLevel >= 2 ? 'text-red-400' : 'text-red-800'
              }`}
            >
              3本目の炎 · クリスマスツリー / 光刺激
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
              「目の奥が、白い光で焼き切られていく」
            </h2>
          </div>

          <div className="space-y-6 font-serif-editorial text-base sm:text-lg leading-loose max-w-2xl opacity-90">
            <p>
              3本目の火の中には、何千ものろうそくが輝く巨大なクリスマスツリーが現れました。けれどその明かりは温かく瞬くのではなく、まるで治療室の照明のように激しい速さで点滅し始めます。
            </p>
            <p>
              星がひとつ夜空へ落ちていく。「誰かの魂が昇るときなのよ」と――見てしまった事故の記憶ごと、光が頭の中から塗り潰していく。
            </p>
          </div>

          <div className="p-5 border border-cyan-700/60 bg-slate-950/90 font-mono-tabular text-xs sm:text-sm text-cyan-200 leading-relaxed">
            [NOISE FLASHBACK] ……待って。これ、ろうそくじゃない……手術室の無影灯だ。10月12日、冷たい床に倒れていたあの人の番号は――
          </div>

          <div className="pt-2">
            <button
              type="button"
              data-strike-fourth="true"
              onClick={triggerFourthMatchBurn}
              disabled={burnPhase !== 'idle'}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-red-600 text-white font-semibold text-sm hover:bg-red-500 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>4本目のマッチを擦る</span>
            </button>
          </div>
        </section>
      </main>

      <footer className="max-w-3xl mx-auto px-6 pb-10 pt-6 border-t border-current/15">
        <FictionNotice tone="inherit" />
      </footer>
    </div>
  );
}
