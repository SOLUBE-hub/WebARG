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
              臨床ケア体験共有プログラム · 参加者レポート連載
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
              <div className="text-xs text-stone-500 font-mono-tabular">
                2026年12月05日 · 編集部構成メモ（近況アンケートより）
              </div>
              <h2 className="text-xl font-bold text-stone-900">
                大学近くのカフェで友達とご褒美パンケーキ♡ 冬でも毎日お出かけが楽しい！
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                合評終わりのご褒美に、お友達とカフェで期間限定の苺モンブランパンケーキを食べてきました〜！ 去年の今頃は寒くて外出するのもおっくうだったのに、春に生活リズムを取り戻してからは毎日すごく前向きです✨ 温かい紅茶と甘いものの組み合わせはやっぱり最高ですね☕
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
                急に冷え込んできたから通販でもこもこパジャマと卓上加湿器を購入しました♡ お部屋をあたたかくしてホットココアを飲みながら、最近は夜もぐっすり眠れています。冬支度バッチリです〜！
              </p>
            </article>
          )}

          {(selectedPost === 'all' || selectedPost === 'p3') && (
            <article className="bg-white border border-rose-200 p-6 sm:p-8 space-y-5">
              <div>
                <div className="text-xs text-stone-500 font-mono-tabular">
                  2026年11月24日 · 投稿者：あかりん♪（インタビュー再構成記事）
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mt-1">
                  星灯製薬の特別プログラム『M.A.T.C.H.』に参加して♡ また前を向いて歩けるようになった話
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-base leading-relaxed text-stone-700">
                <p>
                  みんなお疲れ〜！あかりんだよっ✨ 前に話題になってた<strong>星灯製薬</strong>さんと<strong>聖和医科大学</strong>の共同ケア治験（APC-1845）、思い切って参加して本当に心が楽になった体験をシェアするね！
                </p>
                <p>
                  大切な家族との別れがあって一時は学校に通うのもつらかったけれど、面談の先生がじっくり話を聞いてくれて、<strong>とても落ち着いた安心できる環境</strong>のなかで気持ちを整理することができました☀️ おかげで今年3月からは無事に学校生活にも戻れています！
                </p>
                <p>
                  ネットではいろんな噂もあるみたいだけど、つらい記憶を抱えた人がもう一度笑顔で日常に戻れるってすごいことだよね✨ CMSIにも登録されている臨床研究だから安心して読んでもらえたら嬉しいな♡
                </p>
                <p className="text-xs text-stone-500 bg-rose-50/70 border border-rose-100 px-3 py-2">
                  ※本記事はプログラム参加者の体験談をもとに、読みやすさとプライバシー保護のため広報サポート窓口にて表現の一部を整えて掲載しています。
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
                    alt="明るく落ち着いた個室イメージ（広報用イメージカット）"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </button>
                <figcaption className="text-[11px] font-mono-tabular text-stone-500 flex justify-between gap-2">
                  <span>File: IMG_20260614_STUDIO_B2.jpg（広報イメージ素材）</span>
                  <span>クリックで原寸表示</span>
                </figcaption>
              </figure>

              <div className="border-t border-stone-200 pt-5 space-y-3 text-xs sm:text-sm">
                <h3 className="font-bold text-stone-800">コメント (3)</h3>
                <div className="p-3 bg-stone-50 border border-stone-200">
                  <div className="font-semibold text-stone-700">通りすがり</div>
                  <p className="text-stone-600 mt-0.5">
                    3月から日常に戻られたというお話を読んで安心しました。穏やかな雰囲気が伝わってきます！
                  </p>
                </div>
                <div className="p-3 bg-stone-50 border border-stone-200">
                  <div className="font-semibold text-stone-700">東都造形・知人</div>
                  <p className="text-stone-600 mt-0.5">
                    3月に大学へ戻ってきた柊灯里さんの話そのままですね。ただ本人の普段の語り口よりだいぶ広報記事っぽく整えられてるような……お部屋の写真もSTUDIO_B2のイメージ素材ですよね？
                  </p>
                </div>
                <div className="p-3 bg-rose-50/60 border border-rose-200 text-stone-700 text-xs">
                  <div className="font-semibold text-rose-800">運営サポート（星灯製薬 広報連携窓口）</div>
                  <p className="mt-0.5 leading-relaxed">
                    温かいコメントありがとうございます。本コンテンツは体験者ご本人のアンケート・インタビュー内容をもとに広報担当者が構成しており、施設および個人のプライバシー保護のため、一部表現の整理とイメージ素材（STUDIO_B2撮影写真）の差し替えを行っております。
                  </p>
                </div>
              </div>
            </article>
          )}

          {(selectedPost === 'all' || selectedPost === 'p4') && (
            <article className="bg-white border border-rose-200 p-6 sm:p-8 space-y-3">
              <div className="text-xs text-stone-500 font-mono-tabular">2026年11月10日</div>
              <h2 className="text-xl font-bold text-stone-900">
                冬の気配とお気に入りのマグカップ♪ 制作の合間にほっと一息
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                最近は課題の制作と並行して、お気に入りのマグカップで温かい紅茶を飲むのが日課です❄️ 一年前の今頃を思うと、こんなふうに穏やかな冬を迎えられるなんてほんとに夢みたい！
              </p>
            </article>
          )}
        </main>

        <aside className="space-y-6 text-xs">
          <div className="bg-white border border-rose-200 p-4 space-y-2">
            <h2 className="font-bold text-stone-900">プロフィール</h2>
            <p className="text-stone-600 leading-relaxed">
              あかりん♪ 都内在住の学生。2026年春に日常の生活リズムを取り戻し、制作活動やカフェ巡りを再開しています♡
            </p>
            <p className="text-[11px] text-stone-400 pt-1 border-t border-rose-100 leading-relaxed">
              管理・編集：星灯製薬 体験共有サポート窓口（参加者アンケートをもとに作成）
            </p>
          </div>

          <div className="bg-white border border-rose-200 p-4 space-y-2">
            <h2 className="font-bold text-stone-900">最近の記事</h2>
            <ul className="space-y-1.5 text-rose-700">
              <li>
                <button type="button" onClick={() => setSelectedPost('p1')} className="text-left hover:underline cursor-pointer">
                  12/05 大学近くのカフェでパンケーキ♡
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
                  11/10 冬の気配とお気に入りのマグカップ♪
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
          <div className="text-xs text-stone-500 flex flex-wrap justify-between gap-2">
            <span>あかりん＠ゆるふわ治験ライフ（構成・運営：星灯製薬 体験共有サポート）</span>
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
