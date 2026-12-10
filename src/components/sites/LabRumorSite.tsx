import { AlertTriangle, Camera } from 'lucide-react';
import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface LabRumorSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function LabRumorSite({ onNavigate }: LabRumorSiteProps) {
  return (
    <div className="bg-[#0e1116] text-slate-200 min-h-screen flex flex-col">
      <header className="border-b border-slate-800 bg-[#141922]">
        <div className="max-w-4xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono-tabular text-amber-400">
              kanto-urban-log.jp/saitama-b2 · 関東都市・廃施設現地調査ログ
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              埼玉・第4研究棟と「STUDIO_B2」偽装スタジオの正体
            </h1>
          </div>
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('search');
            }}
            className="text-xs font-medium text-amber-300 hover:underline whitespace-nowrap"
          >
            KAGAMI検索へ戻る
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8 space-y-8">
        <article className="border border-slate-800 bg-[#151b24] p-6 sm:p-8 space-y-6">
          <div className="text-xs font-mono-tabular text-slate-400">
            取材日：2026年12月19日 · 調査担当：K.T.
          </div>

          <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            <p>
              高額治験で話題の「あかりん＠ゆるふわ治験ライフ」に掲載されている豪華な個室写真について、読者から「本当に埼玉の研究所なのか？」という検証依頼が寄せられた。
            </p>
            <p>
              結論から言えば、あの写真は<strong>完全な偽装（ヤラセ素材）</strong>である。画像ファイル名に残された「<span className="font-mono-tabular text-amber-300">IMG_20260614_STUDIO_B2.jpg</span>」を照合したところ、背景の照明器具と壁紙は川口市内の医療・ホテル系レンタル撮影セット<strong>『STUDIO_B2』</strong>で2026年6月に撮影された商用サンプルと完全に一致した。
            </p>
          </div>

          {/* Field Comparison Box */}
          <div className="grid sm:grid-cols-2 gap-4 text-xs font-mono-tabular">
            <div className="border border-slate-700 bg-[#0d1219] p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>偽ブログ側（STUDIO_B2）</span>
              </div>
              <p className="text-slate-300 font-sans leading-relaxed">
                川口市にある一般貸し撮影スタジオ。2026年6月14日に製薬会社広報代理店が半日貸切で利用した記録あり。室温24℃の快適空間として宣伝に使用。
              </p>
            </div>
            <div className="border border-red-900/70 bg-[#190d10] p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-red-400 font-bold">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>実在する埼玉中央研究所 第4研究棟</span>
              </div>
              <p className="text-slate-300 font-sans leading-relaxed">
                窓が一切なく、裏手には大型の産業用チラー（低温冷却機）が24時間稼働。搬出口付近の温度センサー漏れで周辺配管が常に4.0〜4.5℃付近まで結露している。
              </p>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-5 space-y-3 text-sm text-slate-300 leading-relaxed">
            <h2 className="text-base font-bold text-white">
              追記：偽ブログに名前を乗っ取られた女子大生について
            </h2>
            <p>
              調査の過程で、東都造形美術大学に通う女子大生・<strong>柊 灯里（ひいらぎ あかり）</strong>の友人からタレコミがあった。「あかりん」という名前を会社側がSEO対策に利用し、本物の柊灯里に関する検索結果を偽ブログで覆い隠しているという。
            </p>
            <p className="text-slate-400 text-xs">
              ※本人の大学時代の課題ポートフォリオページには「<strong>柊灯里</strong>」または「<strong>東都造形</strong>」で検索するとまだアクセスできる状態だ。彼女が11月中旬以降に音信不通になっている件と無関係ではないかもしれない。
            </p>
          </div>
        </article>
      </main>

      <footer className="border-t border-slate-800 bg-[#0a0d11]">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-slate-500 flex justify-between">
            <span>関東都市・廃施設現地調査ログ</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-amber-300 hover:underline"
            >
              KAGAMI検索へ戻る
            </a>
          </div>
          <FictionNotice tone="dark" />
        </div>
      </footer>
    </div>
  );
}
