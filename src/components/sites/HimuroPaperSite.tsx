import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface HimuroPaperSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function HimuroPaperSite({ onNavigate }: HimuroPaperSiteProps) {
  return (
    <div className="bg-[#f8fafc] text-slate-900 min-h-screen flex flex-col">
      <header className="bg-[#0f172a] text-white border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-base font-bold tracking-tight whitespace-nowrap shrink-0">
            聖和医科大学 学術研究リポジトリ
          </span>
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('search');
            }}
            className="text-xs font-medium text-sky-200 hover:underline whitespace-nowrap shrink-0"
          >
            KAGAMI検索へ戻る
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 space-y-8">
        {/* Joint Research Overview (Mandatory Site #5) */}
        <section className="bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono-tabular">
              <span>REPOSITORY ID: SWM-MATCH-2024-019</span>
              <span aria-hidden="true">·</span>
              <span>星灯製薬株式会社 共同研究アーカイブ</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              共同研究『M.A.T.C.H.』経過報告および薬物併用記憶再構成療法の研究要旨
            </h1>
          </div>

          <dl className="grid sm:grid-cols-2 gap-4 text-sm border-b border-slate-200 pb-6">
            <div>
              <dt className="text-xs text-slate-500">共同研究開始</dt>
              <dd className="font-mono-tabular text-slate-900 mt-0.5">2024年12月（現在終盤評価中）</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">研究・治療プログラム実務主導</dt>
              <dd className="font-semibold text-slate-900 mt-0.5">
                氷室 怜司（医師・研究者 / 識別ID: HS-019）
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">対象治験薬・手法</dt>
              <dd className="text-slate-700 mt-0.5">
                APC-1845（心理療法の補助的薬物療法 · 単独書換不可）
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">登録症例規模</dt>
              <dd className="font-mono-tabular text-slate-700 mt-0.5">
                合計 38名（MP-01〜MP-38）
              </dd>
            </div>
          </dl>

          <div className="space-y-4 text-sm text-slate-700 leading-relaxed max-w-2xl">
            <h2 className="text-base font-bold text-slate-900">客観的研究経過タイムライン（2024〜2026）</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm list-disc list-inside">
              <li>
                <span className="font-mono-tabular font-semibold">2024年12月</span>：星灯製薬・柊紗枝氏の構想を中心に共同研究発足。当初は苦痛な記憶と向き合う支援として開始。
              </li>
              <li>
                <span className="font-mono-tabular font-semibold">2025年05月</span>：生活復帰の停滞例を受け、心理的介入強化とAPC-1845併用による「記憶の再構成」へと研究方針を拡張（氷室が治療実務を主導）。
              </li>
              <li>
                <span className="font-mono-tabular font-semibold">2025年07月〜09月</span>：7月に紗枝氏が「記憶の真正性・自己決定」の観点から方針拡張へ異議を申し立て。議論を経て9月に研究の第一線を離脱。
              </li>
              <li>
                <span className="font-mono-tabular font-semibold">2025年10月</span>：柊紗枝氏が逝去。11月より孫のMP-04（柊灯里）が治験へ参加。
              </li>
              <li>
                <span className="font-mono-tabular font-semibold">2026年03月〜04月</span>：MP-04が日常生活へ復帰し成功症例と評価される一方、MP-03（佐伯陽翔）が記憶と現実の食い違いへの不信から自発的に治療環境を離脱。
              </li>
              <li>
                <span className="font-mono-tabular font-semibold">2026年07月〜09月</span>：MP-04の記憶に客観記録との不一致（2025年10月死去後の出来事の記憶混在等）が確認され、内部で記録整合性の検討が浮上。
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm text-slate-700 leading-relaxed border-t border-slate-200 pt-5 max-w-2xl">
            <h2 className="text-base font-bold text-slate-900">氷室怜司 学会発表要旨（抜粋：2026年夏）</h2>
            <p>
              診察室で私たちが向き合っているのは、過去の正確さを論じる理念ではなく、喪失の痛みに凍りついたまま動けなくなった生身の患者である。2025年5月の方針転換は、決して安易な改変ではない。再構成された記憶を受け入れることで再び食事をとり、笑い、大学や職場へ戻れた症例が現実に存在する以上、真実を告げて再び絶望へ引き戻すことだけが医療の誠実さと言えるのか――臨床医としての迷いは今も消えていない。
            </p>
            <div className="border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 leading-relaxed">
              <strong>学内倫理委員会メモ（2026年9月付記）：</strong>
              患者が再構成された記憶を自由意思で受け入れているか、自己認識が損なわれていないか、そして「有用性」を基準に判断する研究者側がその責任を負えるのかについて、2026年12月の最終評価までに再確認を求める。
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-slate-500 flex justify-between gap-4">
            <span>seiwa-med-repo.jp · 聖和医科大学 研究リポジトリ（更新：2026年9月）</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-slate-700 hover:underline whitespace-nowrap"
            >
              KAGAMI検索へ戻る
            </a>
          </div>
          <FictionNotice tone="light" />
        </div>
      </footer>
    </div>
  );
}
