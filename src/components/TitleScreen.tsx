import { useEffect } from 'react';
import titleMatchKeyart from '../assets/images/title_match_keyart_1796299143048.jpg';
import { FictionNotice } from './FictionNotice';

interface TitleScreenProps {
  hasSavedProgress: boolean;
  onStartNew: () => void;
  onContinue: () => void;
}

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
    <main className="relative min-h-screen w-full overflow-hidden bg-[#070b11] text-slate-100 flex items-center">
      <img
        src={titleMatchKeyart}
        alt="雪の夜の古い病院の中庭と一本の燃えるマッチ"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#06090f] via-[#06090f]/82 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#06090f] via-transparent to-[#06090f]/60"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-12 py-16 flex flex-col justify-between min-h-screen">
        <div className="pt-4">
          <p className="text-xs font-mono-tabular tracking-widest text-amber-300/80">
            2026.12.31
          </p>
        </div>

        <div className="max-w-xl my-auto py-12">
          <h1
            className="font-serif-editorial text-xl sm:text-3xl font-bold text-amber-50 leading-relaxed mb-5"
            style={{ textWrap: 'balance' }}
          >
            学費と年末の家賃・光熱費に追い詰められた、お金に苦心する大学生のあなた。
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 leading-loose max-w-lg mb-9">
            友人から「治験のバイトなら短期間で稼げる。しかも最近『星灯製薬』という製薬会社の治験は報酬が異常に高いらしい」と聞き、半信半疑のままブラウザを開いて調べ始める――。
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {hasSavedProgress ? (
              <>
                <button
                  type="button"
                  data-start="true"
                  onClick={onContinue}
                  className="px-7 py-3.5 bg-amber-500 text-slate-950 font-semibold text-sm tracking-wide hover:bg-amber-400 transition-colors focus-visible:outline-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  調査を再開する
                </button>
                <button
                  type="button"
                  onClick={onStartNew}
                  className="px-6 py-3.5 border border-slate-600 bg-slate-900/70 text-slate-200 font-medium text-sm hover:border-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  最初から始める
                </button>
              </>
            ) : (
              <button
                type="button"
                data-start="true"
                onClick={onStartNew}
                className="px-8 py-3.5 bg-amber-500 text-slate-950 font-semibold text-sm tracking-wide hover:bg-amber-400 transition-colors focus-visible:outline-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                調査を開始する
              </button>
            )}
          </div>
        </div>

        <footer className="pb-2 space-y-1">
          <p className="text-xs text-slate-400 font-mono-tabular">
            Enter / Space で開始 · M 消音 · Esc 一時停止
          </p>
          <FictionNotice tone="dark" />
        </footer>
      </div>
    </main>
  );
}
