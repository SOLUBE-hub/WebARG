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
        <div className="pt-4 space-y-1">
          <p className="text-xs font-mono-tabular tracking-widest text-amber-300/80">
            2026.12 · M.A.T.C.H.
          </p>
          <p className="text-xs font-serif-editorial text-slate-300/85">
            『凍夜に灯る四本目の燐寸』
          </p>
        </div>

        <div className="max-w-2xl my-auto py-12">
          <h1 className="font-serif-editorial text-xl sm:text-3xl font-bold text-amber-50 leading-relaxed mb-5">
            嘘も事実も、有用であれば
            <br className="hidden sm:inline" />
            それが道理となりうるのか。
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 leading-loose max-w-lg mb-9">
            2026年12月。ネット上で見かけた「治験参加後に消息を絶った弟・佐伯陽翔（MP-03）」の捜索投稿をきっかけに、あなたは星灯製薬と聖和医科大学による共同研究『M.A.T.C.H.』の記録を辿り始める――。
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
