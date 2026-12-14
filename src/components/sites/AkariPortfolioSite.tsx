import { Palette } from 'lucide-react';
import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface AkariPortfolioSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function AkariPortfolioSite({ onNavigate }: AkariPortfolioSiteProps) {
  return (
    <div className="bg-[#fafaf9] text-stone-900 min-h-screen flex flex-col">
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-4xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono-tabular text-stone-500">
              toto-art-folio.jp/hiiragi-akari · 東都造形美術大学 学生ポートフォリオ
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-stone-900 mt-1">
              柊 灯里（Hiiragi Akari）制作ポートフォリオ
            </h1>
          </div>
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('search');
            }}
            className="text-xs font-medium text-stone-700 hover:underline whitespace-nowrap"
          >
            KAGAMI検索へ戻る
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8 space-y-8">
        <section className="bg-white border border-stone-200 p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2 text-stone-700">
            <Palette className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            <h2 className="text-base font-bold text-stone-900">プロフィール</h2>
          </div>
          <p className="text-sm text-stone-700 leading-relaxed">
            東都造形美術大学 デザイン学科（2026年3月復学）。祖母を亡くしたあと少し休んでいましたが、春から制作を再開しました。16pxドット絵と、紙の質感を生かしたスキャンテクスチャ制作が好きです。
          </p>
        </section>

        <section className="bg-white border border-stone-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-bold text-stone-900 border-b border-stone-200 pb-3">
            公開中の課題アーカイブ
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 border border-stone-200 bg-stone-50 space-y-1.5">
              <div className="font-mono-tabular text-xs text-stone-500">Work 01 · 2026/05/19</div>
              <h3 className="font-bold text-stone-900">cafe_cup_icon_16px.png</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                WebUI演習で制作した喫茶店のコーヒーカップアイコン。最近メタデータ欄に好きな文字列をメモ代わりに埋め込むのにハマっています。
              </p>
            </div>
            <div className="p-4 border border-stone-200 bg-stone-50 space-y-1.5">
              <div className="font-mono-tabular text-xs text-stone-500">Work 02 · 2026/11/02</div>
              <h3 className="font-bold text-stone-900">winter_paper_texture_pack.zip</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                画用紙と古いノート用紙のスキャン素材集。冬の夜の温かい灯りをテーマにした課題のベース用。
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white border border-amber-700/40 p-6 sm:p-8 space-y-4">
          <div className="text-xs font-mono-tabular text-amber-800">
            2026年10月14日 · 本人メモ
          </div>
          <h2 className="text-lg font-bold text-stone-900 font-serif-editorial">
            個人ブログの引っ越し先について
          </h2>
          <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
            <p>
              大学の課題ページとは別に、日々のなんてことない記録やおばあちゃんとの思い出を残す個人ブログ（<span className="font-mono-tabular">...-girl.me</span>）を置いています。
            </p>
            <p className="text-xs text-stone-500">
              去年おばあちゃんと過ごした冬の温かさを忘れないように、童話にちなんだドメインにしました。今でもたまに先生と経過の面談をしながら、毎日元気に制作しています。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between">
            <span>toto-art-folio.jp · 柊 灯里（個人制作アーカイブ）</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-stone-700 hover:underline"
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
