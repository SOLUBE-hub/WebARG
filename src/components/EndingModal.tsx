import { ENDING_TEXTS } from '../game/data';
import type { EndingType } from '../game/types';
import { ShareAndFeedbackArticle } from './ShareAndFeedbackArticle';

interface EndingModalProps {
  ending: EndingType;
  strikeCount: number;
  rawCount: number;
  onContinueExplore: () => void;
  onReopenSequence?: () => void;
  onOpenTeaser?: () => void;
  onRestart: () => void;
}

export function EndingModal({
  ending,
  strikeCount,
  rawCount,
  onContinueExplore,
  onReopenSequence,
  onOpenTeaser,
  onRestart,
}: EndingModalProps) {
  const data = ENDING_TEXTS[ending];
  const isClear = ending === 'NORMAL' || ending === 'TRUE';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ending-heading"
      className="fixed inset-0 z-50 bg-black/90 overflow-y-auto px-4 py-8 flex items-start justify-center"
    >
      <div
        className={`w-full max-w-2xl my-auto border p-6 sm:p-10 space-y-6 ${
          ending === 'TRUE'
            ? 'border-cyan-600/80 bg-[#050c14] text-slate-100'
            : ending === 'NORMAL'
            ? 'border-emerald-700 bg-[#07110d] text-slate-100'
            : 'border-amber-800/80 bg-[#140e07] text-slate-100'
        }`}
      >
        <div className="space-y-2 border-b border-white/10 pb-4">
          <div
            className={`text-xs font-mono-tabular font-bold ${
              ending === 'TRUE'
                ? 'text-cyan-400'
                : ending === 'NORMAL'
                ? 'text-emerald-400'
                : 'text-amber-400'
            }`}
          >
            {data.badge}
          </div>
          <h2
            id="ending-heading"
            className="font-serif-editorial text-2xl sm:text-3xl font-bold"
            style={{ textWrap: 'balance' }}
          >
            {data.title}
          </h2>
          <p className="text-xs font-mono-tabular opacity-75">{data.subtitle}</p>
        </div>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed font-serif-editorial">
          {data.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="p-4 border border-white/15 bg-black/35 space-y-1">
          <div className="text-[11px] font-mono-tabular opacity-70">問い · QUESTION</div>
          <p className="font-serif-editorial text-sm sm:text-base font-bold text-amber-100">
            {data.themeQuestion}
          </p>
        </div>

        {data.epilogueBody && (
          <div
            className={`p-4 border space-y-1.5 ${
              ending === 'TRUE'
                ? 'border-cyan-700/60 bg-cyan-950/30'
                : ending === 'NORMAL'
                ? 'border-emerald-700/60 bg-emerald-950/30'
                : 'border-amber-700/60 bg-amber-950/30'
            }`}
          >
            <div
              className={`text-xs font-mono-tabular ${
                ending === 'TRUE'
                  ? 'text-cyan-300'
                  : ending === 'NORMAL'
                  ? 'text-emerald-300'
                  : 'text-amber-300'
              }`}
            >
              {data.epilogueTitle}
            </div>
            <p
              className={`text-sm ${
                ending === 'TRUE'
                  ? 'text-cyan-100'
                  : ending === 'NORMAL'
                  ? 'text-emerald-100'
                  : 'text-amber-100'
              }`}
            >
              {data.epilogueBody}
            </p>
          </div>
        )}

        {/* Progress Metrics */}
        <div className="grid grid-cols-2 gap-3 pt-2 font-mono-tabular text-xs">
          <div className="p-3 border border-white/10 bg-black/30">
            <div className="opacity-65">照合済み記録</div>
            <div className="text-lg font-bold mt-0.5">{rawCount} / 4</div>
          </div>
          <div className="p-3 border border-white/10 bg-black/30">
            <div className="opacity-65">マッチ点火回数</div>
            <div className="text-lg font-bold mt-0.5">{strikeCount} 回</div>
          </div>
        </div>

        <ShareAndFeedbackArticle
          ending={ending}
          rawCount={rawCount}
          strikeCount={strikeCount}
          variant="dark"
        />

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onContinueExplore}
            className="px-5 py-2.5 text-sm font-semibold border border-slate-500 bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
          >
            {isClear ? '『燐寸箱の隅っこ』を見る' : '直前の端末へ戻る'}
          </button>
          {onReopenSequence && (ending === 'TRUE' || ending === 'BAD') && (
            <button
              type="button"
              onClick={onReopenSequence}
              className="px-5 py-2.5 text-sm font-semibold border border-cyan-600 bg-cyan-950/50 text-cyan-200 hover:bg-cyan-900 hover:text-white cursor-pointer"
            >
              {ending === 'TRUE' ? '最後の演出を見直す' : '日記の記録を見直す'}
            </button>
          )}
          {onOpenTeaser && ending === 'TRUE' && (
            <button
              type="button"
              onClick={onOpenTeaser}
              className="px-5 py-2.5 text-sm font-medium border border-slate-600 bg-slate-950/70 text-slate-200 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              別の記録断片を見る
            </button>
          )}
          <button
            type="button"
            data-start="true"
            onClick={onRestart}
            className="px-5 py-2.5 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer"
          >
            最初からやり直す
          </button>
        </div>
      </div>
    </div>
  );
}
