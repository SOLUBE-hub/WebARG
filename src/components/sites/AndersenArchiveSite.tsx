import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface AndersenArchiveSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function AndersenArchiveSite({ onNavigate }: AndersenArchiveSiteProps) {
  return (
    <div className="bg-[#FBF9F5] text-[#1C1917] min-h-screen flex flex-col">
      <header className="border-b border-[#E7E2D8] bg-[#F7F4EE]">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-base font-bold tracking-tight font-serif-editorial whitespace-nowrap shrink-0">
            近代童話・民俗学アーカイブ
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
          <header className="space-y-3 border-b border-[#E7E2D8] pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span>比較文学ノート</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">1845年初版資料</span>
              <span aria-hidden="true">·</span>
              <span>執筆：欧州児童文学研究会</span>
            </div>
            <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-stone-900 leading-snug text-balance">
              1845年『マッチ売りの少女』における白燐マッチの毒性と「4本の幻影」
            </h1>
          </header>

          <div className="space-y-5 text-[15px] sm:text-base text-stone-800 leading-relaxed max-w-2xl">
            <p>
              ハンス・クリスチャン・アンデルセンが1845年12月に発表した『マッチ売りの少女』において、少女が手にしていたのは、19世紀半ばの欧州で普及し始めたばかりの初期の黄燐（白燐・white phosphorus）マッチであった。
            </p>
            <p>
              白燐（phosphorus）は暗闇の中で青白く発光する性質を持ち、わずかな摩擦で発火する反面、極めて強い毒性を帯びていた。当時の工場労働者や路上の子供たちは、冷気の中でその煙を吸い込みながら、束の間の温もりにすがるほかなかったのである。
            </p>
          </div>

          <section className="border-t border-[#E7E2D8] pt-6 space-y-4">
            <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
              大晦日の夜に灯された4つの幻影
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-stone-300 text-stone-500">
                    <th className="py-2 pr-4">順</th>
                    <th className="py-2 pr-4">幻影の対象</th>
                    <th className="py-2">象徴する渇望と背景</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-700">
                  <tr>
                    <td className="py-3 pr-4 font-mono-tabular">1</td>
                    <td className="py-3 pr-4 font-semibold text-stone-900">大きな鉄のストーブ</td>
                    <td className="py-3">凍てつく路上で失われた身体の温もり</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-mono-tabular">2</td>
                    <td className="py-3 pr-4 font-semibold text-stone-900">ガチョウの丸焼き</td>
                    <td className="py-3">飢えと空腹からの一時的な解放</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-mono-tabular">3</td>
                    <td className="py-3 pr-4 font-semibold text-stone-900">クリスマスツリー</td>
                    <td className="py-3">手の届かない家庭の団欒と祝祭の光</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-mono-tabular">4</td>
                    <td className="py-3 pr-4 font-semibold text-stone-900">亡くなったおばあちゃん</td>
                    <td className="py-3">消えてしまわないよう、残りのマッチを一束すべて擦った唯一の記憶</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed max-w-2xl">
              少女が4本目以降、残りのマッチをまとめて擦ったのは「現実を忘れたかったから」ではなく、「優しかった祖母の記憶が闇に消えないよう、手元の光をすべて灯したから」だと多くの研究者が指摘している。
            </p>
          </section>
        </article>
      </main>

      <footer className="border-t border-[#E7E2D8] bg-[#F7F4EE]">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between gap-4">
            <span>folklore-db.example.jp · 近代童話・民俗学アーカイブ</span>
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
