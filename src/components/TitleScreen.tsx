import { useEffect, type CSSProperties } from 'react';
import titleMatchKeyart from '../assets/images/title_match_keyart_1796299143048.jpg';

interface TitleScreenProps {
  hasSavedProgress: boolean;
  onStartNew: () => void;
  onContinue: () => void;
}

interface SnowflakeSpec {
  left: string;
  size: number;
  dur: string;
  delay: string;
  drift: string;
  opacity: number;
  blur: boolean;
}

const SNOWFLAKES: SnowflakeSpec[] = [
  { left: '3%', size: 3, dur: '13.5s', delay: '-2.1s', drift: '22px', opacity: 0.65, blur: false },
  { left: '7%', size: 5, dur: '9.8s', delay: '-6.4s', drift: '-18px', opacity: 0.8, blur: true },
  { left: '11%', size: 2, dur: '16.2s', delay: '-9.3s', drift: '14px', opacity: 0.5, blur: false },
  { left: '15%', size: 4, dur: '11.4s', delay: '-1.7s', drift: '30px', opacity: 0.72, blur: false },
  { left: '19%', size: 6, dur: '8.9s', delay: '-4.8s', drift: '-24px', opacity: 0.62, blur: true },
  { left: '23%', size: 3, dur: '14.6s', delay: '-11.2s', drift: '18px', opacity: 0.75, blur: false },
  { left: '27%', size: 2, dur: '17.4s', delay: '-3.5s', drift: '-12px', opacity: 0.48, blur: false },
  { left: '31%', size: 5, dur: '10.6s', delay: '-7.9s', drift: '26px', opacity: 0.78, blur: true },
  { left: '35%', size: 3, dur: '13.1s', delay: '-0.8s', drift: '-20px', opacity: 0.68, blur: false },
  { left: '39%', size: 4, dur: '11.9s', delay: '-5.6s', drift: '16px', opacity: 0.82, blur: false },
  { left: '43%', size: 2, dur: '15.8s', delay: '-12.4s', drift: '24px', opacity: 0.52, blur: false },
  { left: '47%', size: 6, dur: '9.2s', delay: '-3.1s', drift: '-28px', opacity: 0.64, blur: true },
  { left: '51%', size: 3, dur: '14.1s', delay: '-8.5s', drift: '12px', opacity: 0.74, blur: false },
  { left: '55%', size: 4, dur: '11.0s', delay: '-2.6s', drift: '-16px', opacity: 0.85, blur: false },
  { left: '59%', size: 2, dur: '16.8s', delay: '-10.7s', drift: '20px', opacity: 0.5, blur: false },
  { left: '63%', size: 5, dur: '10.1s', delay: '-4.3s', drift: '-22px', opacity: 0.76, blur: true },
  { left: '67%', size: 3, dur: '13.9s', delay: '-9.8s', drift: '28px', opacity: 0.7, blur: false },
  { left: '71%', size: 4, dur: '11.7s', delay: '-1.4s', drift: '-14px', opacity: 0.8, blur: false },
  { left: '75%', size: 6, dur: '8.6s', delay: '-6.9s', drift: '22px', opacity: 0.58, blur: true },
  { left: '79%', size: 2, dur: '15.4s', delay: '-13.2s', drift: '-18px', opacity: 0.46, blur: false },
  { left: '83%', size: 4, dur: '12.2s', delay: '-5.0s', drift: '16px', opacity: 0.78, blur: false },
  { left: '87%', size: 3, dur: '14.4s', delay: '-7.3s', drift: '-24px', opacity: 0.72, blur: false },
  { left: '91%', size: 5, dur: '9.6s', delay: '-2.9s', drift: '20px', opacity: 0.74, blur: true },
  { left: '95%', size: 3, dur: '13.3s', delay: '-11.8s', drift: '-15px', opacity: 0.66, blur: false },
  { left: '9%', size: 3, dur: '12.8s', delay: '-8.1s', drift: '15px', opacity: 0.6, blur: false },
  { left: '21%', size: 4, dur: '10.9s', delay: '-9.0s', drift: '-19px', opacity: 0.7, blur: false },
  { left: '33%', size: 2, dur: '15.1s', delay: '-4.2s', drift: '11px', opacity: 0.45, blur: false },
  { left: '45%', size: 5, dur: '10.3s', delay: '-11.5s', drift: '25px', opacity: 0.72, blur: true },
  { left: '57%', size: 3, dur: '13.7s', delay: '-0.5s', drift: '-21px', opacity: 0.68, blur: false },
  { left: '69%', size: 4, dur: '11.5s', delay: '-7.1s', drift: '17px', opacity: 0.76, blur: false },
  { left: '81%', size: 2, dur: '16.5s', delay: '-3.8s', drift: '-13px', opacity: 0.48, blur: false },
  { left: '93%', size: 4, dur: '12.0s', delay: '-6.2s', drift: '19px', opacity: 0.75, blur: false },
];

export function TitleScreen({
  hasSavedProgress,
  onStartNew,
  onContinue,
}: TitleScreenProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'BUTTON' ||
        target?.tagName === 'A' ||
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT'
      ) {
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (hasSavedProgress) {
          onContinue();
        } else {
          onStartNew();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasSavedProgress, onContinue, onStartNew]);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#070b11] text-slate-100 flex items-center justify-center">
      <h1 className="sr-only">M.A.T.C.H. — 凍夜に灯る四本目の燐寸 —</h1>

      <img
        src={titleMatchKeyart}
        alt="雪の夜の古い病院の中庭と一本の燃えるマッチ"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#05080d]/85 via-[#070b11]/25 to-[#05080d]/60"
      />

      {/* Snowfall atmospheric layer */}
      <div
        aria-hidden="true"
        data-testid="index-snowfall"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {SNOWFLAKES.map((flake, idx) => (
          <span
            key={idx}
            className={`absolute top-0 rounded-full bg-slate-100 animate-snowfall ${
              flake.blur ? 'blur-[1px]' : ''
            }`}
            style={
              {
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                '--snow-dur': flake.dur,
                '--snow-delay': flake.delay,
                '--snow-drift': flake.drift,
                '--snow-opacity': flake.opacity,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Only Start & Resume buttons */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 px-6">
        <button
          type="button"
          data-start="true"
          onClick={onStartNew}
          className="min-w-[200px] min-h-[48px] px-8 py-3.5 bg-amber-500 text-slate-950 font-semibold text-sm tracking-wide hover:bg-amber-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-black/40"
        >
          調査を開始する
        </button>

        <button
          type="button"
          data-resume="true"
          onClick={onContinue}
          disabled={!hasSavedProgress}
          title={hasSavedProgress ? '前回の続きから再開する' : '保存された進行データはありません'}
          className={`min-w-[200px] min-h-[48px] px-8 py-3.5 border font-semibold text-sm tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0 backdrop-blur-sm ${
            hasSavedProgress
              ? 'border-slate-300/60 bg-slate-950/65 text-slate-100 hover:bg-slate-900/85 hover:border-amber-300/70 cursor-pointer shadow-lg shadow-black/40'
              : 'border-slate-700/50 bg-slate-950/45 text-slate-500 cursor-not-allowed'
          }`}
        >
          再開する
        </button>
      </div>
    </main>
  );
}
