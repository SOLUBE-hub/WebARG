import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface StudioB2SiteProps {
  onNavigate: (site: SiteId) => void;
}

export function StudioB2Site({ onNavigate }: StudioB2SiteProps) {
  return (
    <div className="bg-[#fafaf9] text-stone-900 min-h-screen flex flex-col">
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-base font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0">
            川口撮影所 STUDIO_B2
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

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 space-y-8">
        <section className="bg-white border border-stone-200 p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-stone-200 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span>埼玉県川口市</span>
              <span aria-hidden="true">·</span>
              <span>商業・SNS撮影用レンタルスペース</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
              Room B2：ホテル風プライベートルーム＆医療施設イメージセット
            </h1>
            <p className="text-sm text-stone-600 leading-relaxed max-w-2xl">
              Web広告、求人サイト、インフルエンサータイアップ撮影に最適な自然光風LEDライティング完備のワンルームセットです。点滴スタンド・ホテルリネン・清潔感のある木目調サイドテーブル一式を常設しています。
            </p>
          </div>

          <dl className="grid sm:grid-cols-3 gap-6 text-sm border-b border-stone-200 pb-6">
            <div>
              <dt className="text-xs text-stone-500">基本利用料</dt>
              <dd className="font-mono-tabular font-semibold text-stone-900 mt-0.5">
                ¥6,800 / 1時間（最低3時間〜）
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500">室内環境</dt>
              <dd className="font-mono-tabular text-stone-800 mt-0.5">
                全館空調 24.0℃常時設定 · Wi-Fi完備
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500">画像ファイル識別規約</dt>
              <dd className="font-mono-tabular text-stone-800 mt-0.5">
                貸出カメラ利用時：IMG_YYYYMMDD_STUDIO_B2
              </dd>
            </div>
          </dl>

          <div className="space-y-3 text-sm text-stone-700 leading-relaxed max-w-2xl">
            <h2 className="text-base font-bold text-stone-900">法人・制作代理店様の利用実績（抜粋）</h2>
            <ul className="divide-y divide-stone-200 text-xs sm:text-sm">
              <li className="py-2.5 flex flex-wrap justify-between gap-2">
                <span>医療系求人バナーおよび体験談タイアップ素材撮影（都内PR代理店様）</span>
                <span className="font-mono-tabular text-stone-500">2026年06月14日 半日貸切</span>
              </li>
              <li className="py-2.5 flex flex-wrap justify-between gap-2">
                <span>美容サプリメントSNS広告動画収録</span>
                <span className="font-mono-tabular text-stone-500">2026年08月02日 4時間</span>
              </li>
              <li className="py-2.5 flex flex-wrap justify-between gap-2">
                <span>再現ドラマ（病院面会シーン）収録</span>
                <span className="font-mono-tabular text-stone-500">2026年10月19日 終日</span>
              </li>
            </ul>
            <p className="text-xs text-stone-500 pt-2">
              ※当スタジオで撮影した写真を「実在する宿泊施設・医療機関の個室」と偽って掲載する行為につきましては、当施設は一切関知いたしません。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between gap-4">
            <span>studio-b2-kawaguchi.jp · 川口レンタル撮影スタジオ運営事務局</span>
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
