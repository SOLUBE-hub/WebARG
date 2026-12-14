import { useState } from 'react';
import { X } from 'lucide-react';
import type { SiteId } from '../../game/types';
import akarinFakePhoto from '../../assets/images/akarin_fake_photo_1796299141564.jpg';
import { FictionNotice } from '../FictionNotice';

interface AkarinBlogSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function AkarinBlogSite({ onNavigate }: AkarinBlogSiteProps) {
  const [selectedPost, setSelectedPost] = useState<'all' | 'p1' | 'p2' | 'p3' | 'p4'>('all');
  const [zoomPhoto, setZoomPhoto] = useState(false);

  return (
    <div className="bg-[#fdf8f6] text-stone-800 min-h-screen flex flex-col">
      <header className="bg-white border-b border-rose-200/80">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs text-rose-500 font-medium">
              毎日ゆるふわモニター体験日記
            </div>
            <h1 className="text-2xl font-bold text-stone-900 mt-1">
              あかりん＠ゆるふわ治験ライフ
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setSelectedPost('all')}
            className="text-xs text-rose-600 hover:underline cursor-pointer"
          >
            トップ記事一覧へ
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 grid md:grid-cols-[1fr_260px] gap-8">
        <main className="space-y-8 min-w-0">
          {(selectedPost === 'all' || selectedPost === 'p1') && (
            <article className="bg-white border border-rose-200 p-6 sm:p-8 space-y-3">
              <div className="text-xs text-stone-500 font-mono-tabular">2026年12月05日</div>
              <h2 className="text-xl font-bold text-stone-900">
                渋谷の新しいパンケーキ屋さん行ってきた♡ クリーム盛りすぎｗ
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                お友達と渋谷のカフェで期間限定の苺モンブランパンケーキ食べたよ〜！生クリームが想像の3倍くらいあって半分くらいでお腹いっぱいになっちゃった（笑）でも写真映え最高だからみんなも行ってみてね✨
              </p>
            </article>
          )}

          {(selectedPost === 'all' || selectedPost === 'p2') && (
            <article className="bg-white border border-rose-200 p-6 sm:p-8 space-y-3">
              <div className="text-xs text-stone-500 font-mono-tabular">2026年11月30日</div>
              <h2 className="text-xl font-bold text-stone-900">
                最近の購入品紹介！冬用もこもこパジャマ＆加湿器♪
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                急に寒くなってきたから通販でジェラピケ風のもこもこパジャマと卓上加湿器ポチった♡ 乾燥するとお肌ガサガサになるし加湿マジ大事〜！夜はホットココア飲みながら映画観るのが至福の時間です☕
              </p>
            </article>
          )}

          {(selectedPost === 'all' || selectedPost === 'p3') && (
            <article className="bg-white border border-rose-200 p-6 sm:p-8 space-y-5">
              <div>
                <div className="text-xs text-stone-500 font-mono-tabular">
                  2026年11月24日 · 投稿者：あかりん♪
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mt-1">
                  星灯製薬の特別プログラム『M.A.T.C.H.』に行ってきた♡ 心まで軽くなった話！
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-base leading-relaxed text-stone-700">
                <p>
                  みんなお疲れ〜！あかりんだよっ✨ 前に話題になってた<strong>星灯製薬</strong>さんと<strong>聖和医科大学</strong>の共同ケア治験（APC-1845）、思い切って参加してきた体験レポ書くね！
                </p>
                <p>
                  ネットだと「記憶が変になる？」とか変な噂もあったけど、行ってみたら<strong>ホテルみたいに綺麗で落ち着いた環境</strong>だし、カウンセリングの先生もすごく優しくてほんとに気持ちが楽になったの☀️
                </p>
                <p>
                  つらい記憶を抱えてる人でも笑顔で日常に戻れるってすごいよね✨ CMSIにも登録されてる研究だから安心だよ〜♡
                </p>
              </div>

              <figure className="border border-stone-200 bg-stone-50 p-3 space-y-2">
                <button
                  type="button"
                  onClick={() => setZoomPhoto(true)}
                  className="block w-full overflow-hidden border border-stone-300 bg-stone-900 cursor-zoom-in"
                >
                  <img
                    src={akarinFakePhoto}
                    alt="明るく落ち着いた個室イメージ"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </button>
                <figcaption className="text-[11px] font-mono-tabular text-stone-500 flex justify-between gap-2">
                  <span>File: IMG_20260614_STUDIO_B2.jpg</span>
                  <span>クリックで原寸表示</span>
                </figcaption>
              </figure>

              {/* Selectable white-on-white SEO tags */}
              <p className="text-xs text-white select-all leading-tight" aria-label="隠しテキスト">
                星灯製薬 治験 / 柊灯里 経過観察 / STUDIO_B2 素材 / 聖和医科大学 氷室怜司 / 佐伯陽翔 MP-03 / 検索調整用テキスト
              </p>

              <div className="border-t border-stone-200 pt-5 space-y-3 text-xs sm:text-sm">
                <h3 className="font-bold text-stone-800">コメント (2)</h3>
                <div className="p-3 bg-stone-50 border border-stone-200">
                  <div className="font-semibold text-stone-700">通りすがり</div>
                  <p className="text-stone-600 mt-0.5">雰囲気が伝わってきて安心しました！</p>
                </div>
                <div className="p-3 bg-stone-100 border border-stone-300 text-stone-500 font-mono-tabular text-xs">
                  [2026/12/14 投稿者: 東都造形・匿名 のコメント「その写真は貸しスタジオ STUDIO_B2 のイメージ素材ですよね。大学の知人の柊灯里さんについて――」は規約により非表示にされました]
                </div>
              </div>
            </article>
          )}

          {(selectedPost === 'all' || selectedPost === 'p4') && (
            <article className="bg-white border border-rose-200 p-6 sm:p-8 space-y-3">
              <div className="text-xs text-stone-500 font-mono-tabular">2026年11月10日</div>
              <h2 className="text-xl font-bold text-stone-900">
                ネイル変えた〜💅 冬の雪の結晶デザイン！
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                今回はミルキーホワイトをベースにして薬指だけシルバーのラメと雪の結晶パーツにしてもらったよ❄️ 冬気分上がる〜！
              </p>
            </article>
          )}
        </main>

        <aside className="space-y-6 text-xs">
          <div className="bg-white border border-rose-200 p-4 space-y-2">
            <h2 className="font-bold text-stone-900">プロフィール</h2>
            <p className="text-stone-600 leading-relaxed">
              あかりん♪ 東京都在住の22歳。美容やモニター体験、カフェ巡りのレポを気ままに書いてます♡
            </p>
          </div>

          <div className="bg-white border border-rose-200 p-4 space-y-2">
            <h2 className="font-bold text-stone-900">最近の記事</h2>
            <ul className="space-y-1.5 text-rose-700">
              <li>
                <button type="button" onClick={() => setSelectedPost('p1')} className="text-left hover:underline cursor-pointer">
                  12/05 渋谷の新しいパンケーキ屋さん
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setSelectedPost('p2')} className="text-left hover:underline cursor-pointer">
                  11/30 最近の購入品紹介！冬用パジャマ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setSelectedPost('p3')} className="text-left hover:underline cursor-pointer">
                  11/24 星灯製薬『M.A.T.C.H.』体験レポ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setSelectedPost('p4')} className="text-left hover:underline cursor-pointer">
                  11/10 ネイル変えた〜！雪の結晶デザイン
                </button>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {zoomPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 p-4 flex flex-col items-center justify-center"
        >
          <div className="max-w-3xl w-full space-y-2">
            <div className="flex justify-between items-center text-xs font-mono-tabular text-stone-300">
              <span>IMG_20260614_STUDIO_B2.jpg (EXIF: 2026-06-14 · COMMERCIAL PR SET)</span>
              <button
                type="button"
                onClick={() => setZoomPhoto(false)}
                aria-label="原寸画像を閉じる"
                className="p-1.5 border border-stone-600 text-white hover:bg-stone-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={akarinFakePhoto}
              alt="IMG_20260614_STUDIO_B2.jpg 原寸"
              referrerPolicy="no-referrer"
              className="w-full h-auto border border-stone-700"
            />
          </div>
        </div>
      )}

      <footer className="border-t border-rose-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between">
            <span>あかりん＠ゆるふわ治験ライフ</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-rose-700 hover:underline"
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
