import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface KurokawaInterviewSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function KurokawaInterviewSite({ onNavigate }: KurokawaInterviewSiteProps) {
  return (
    <div className="bg-[#FBF9F5] text-stone-900 min-h-screen flex flex-col">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-base font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 font-serif-editorial">
            東経ビジネスレビュー
          </span>
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('search');
            }}
            className="text-xs font-medium text-stone-600 hover:text-stone-900 hover:underline whitespace-nowrap shrink-0"
          >
            KAGAMI検索へ戻る
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 space-y-10">
        <article className="space-y-8">
          <header className="space-y-4 border-b border-stone-200 pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span>バイオ・創薬事業特集</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">2025年08月18日</span>
              <span aria-hidden="true">·</span>
              <span>聞き手：高瀬 健一</span>
            </div>
            <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-stone-900 leading-snug text-balance">
              「治療の恩恵を、より多くの患者へ」――星灯製薬・黒川朔太郎氏が語る事業化への葛藤
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              東京都品川区の星灯製薬で経営を率いる黒川朔太郎氏（HS-001）は、聖和医科大学との共同研究『M.A.T.C.H.』の事業化を重視する。研究の成果と倫理的懸念の間で、経営者は何を判断基準とするのか。
            </p>
          </header>

          <div className="space-y-6 text-[15px] sm:text-base text-stone-800 leading-relaxed max-w-2xl">
            <p>
              <strong>――2024年12月に始まった『M.A.T.C.H.』プロジェクトについて、研究の過程で記憶の再構成というアプローチへ踏み込まれたと聞きます。</strong>
            </p>
            <p>
              <strong>黒川：</strong>
              当初の構想は尊いものでしたが、つらい記憶に向き合うだけでは社会に戻れない患者があまりに多かったのです。研究が研究室の理想論の中で止まってしまえば、何万人もの苦しむ人に治療を届けることはできません。もちろん、初期構想から携わっていた研究員の中にも「記憶の置き換えや過度な再構成には慎重であるべきだ」という真摯な懸念がありました。それでも私は、日常を取り戻せる患者が増えるなら、課題を引き受けた上で社会実装へ進める責任があると考えています。
            </p>
            <p>
              <strong>――実務を主導する氷室怜司先生との役割分担はどのようなものですか。</strong>
            </p>
            <p>
              <strong>黒川：</strong>
              氷室先生は誰よりも「目の前の患者を苦しみから救いたい」と願う医師です。私は経営者として、その治療法が持続可能な形で社会に届くよう企業価値と承認への道筋を守る。嘘であれ事実であれ、人を立ち直らせる確かな有用性があるならそれを道理として引き受けるべきではないか――もちろん、その判断の責任を誰が負うのかという重い問いから目を背けるつもりはありません。
            </p>

            <blockquote className="py-6 border-y border-stone-300 font-serif-editorial text-xl sm:text-2xl italic text-stone-800 leading-relaxed">
              「完璧な理想論を待って誰も救えないままでいるより、現実の社会で機能する治療を届けること。他者の幸福を左右する判断の重みと責任を引き受けるのが、経営という仕事です。」
            </blockquote>
          </div>

          <aside className="border border-stone-200 bg-white p-6 space-y-2 text-xs text-stone-600 max-w-2xl">
            <div className="font-semibold text-stone-900">編集部注記（2026年10月追記）</div>
            <p className="leading-relaxed">
              本記事掲載後の2025年9月、初期研究構想を牽引していた柊紗枝氏が第一線を退き、同年10月に逝去された。その後も共同研究は38症例規模で継続され、2026年末の最終評価に向けた準備が進められている。
            </p>
          </aside>
        </article>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between gap-4">
            <span>tokei-biz.example.jp · 東経ビジネスレビュー（更新日：2026年10月）</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-stone-700 hover:underline whitespace-nowrap"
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
