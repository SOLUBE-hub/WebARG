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
        <section className="bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono-tabular">
              <span>REPOSITORY ID: SWM-NEURO-2021-019</span>
              <span aria-hidden="true">·</span>
              <span>神経生理学講座</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              40Hz光駆動刺激と末梢温度受容体遮断による擬似温感幻覚の誘発および辺縁系記憶干渉について
            </h1>
          </div>

          <dl className="grid sm:grid-cols-2 gap-4 text-sm border-b border-slate-200 pb-6">
            <div>
              <dt className="text-xs text-slate-500">筆頭著者</dt>
              <dd className="font-semibold text-slate-900 mt-0.5">
                氷室 怜司（当時・神経生理学講座 准教授）
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">受理・公開年</dt>
              <dd className="font-mono-tabular text-slate-700 mt-0.5">2021年11月（2024年改訂記録あり）</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">関連キーワード</dt>
              <dd className="text-slate-700 mt-0.5">40Hz光駆動 / 寒冷感覚遮断 / 情動記憶上書き</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">現在の所属（参考記録）</dt>
              <dd className="font-mono-tabular text-slate-700 mt-0.5">
                2025年退官 · 星灯製薬株式会社 移籍（HS-019）
              </dd>
            </div>
          </dl>

          <div className="space-y-4 text-sm text-slate-700 leading-relaxed max-w-2xl">
            <h2 className="text-base font-bold text-slate-900">研究要旨（Abstract）</h2>
            <p>
              被験者を4°C前後の低温環境下に置き、末梢の冷覚受容信号を一時的に薬理遮断した状態で40Hz帯域の点滅光刺激および局所的な疑似温感幻覚（熱源・祝祭風景等の鮮烈な視覚イメージ）を負荷した場合、海馬から扁桃体へ伝達される直近の恐怖・苦痛記憶が著しく減衰する現象が確認された。
            </p>
            <p>
              適切な記憶消去プロトコルを確立するためには、被験者が「自ら暖かい幻覚を望んで受け入れる」自発的同調状態を作ることが極めて重要であり、単なる強制鎮静よりもはるかに強固な忘却効果が得られる。
            </p>
          </div>

          <div className="border border-red-200 bg-red-50/60 p-5 space-y-2 text-xs text-red-950">
            <div className="font-bold">学内研究倫理審査委員会 付記（2024年8月19日）</div>
            <p className="leading-relaxed">
              本論文の予備実験において、学内規定で許可されていない低温隔離室での長時間ヒト被験者拘束および未承認鎮痛化合物の併用が行われていた疑いが判明したため、本研究課題の学内助成を停止し、追試実験の無期限中止を勧告した。著者は2025年3月末をもって本学を退職している。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-slate-500 flex justify-between gap-4">
            <span>seiwa-med-repo.jp · 聖和医科大学 図書館アーカイブ</span>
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
