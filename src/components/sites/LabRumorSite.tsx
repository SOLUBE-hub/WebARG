import { Camera, FileSearch } from 'lucide-react';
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
              kanto-urban-log.jp/saitama-b2 · 地域・施設調査メモ
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              M.A.T.C.H.広報ブログの撮影スタジオ『STUDIO_B2』と被験者経過の検証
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
            調査更新日：2026年11月28日 · 検証担当：K.T.
          </div>

          <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            <p>
              星灯製薬と聖和医科大学の共同治験『M.A.T.C.H.』をめぐり、体験談ブログ『あかりん＠ゆるふわ治験ライフ』に掲載された写真ファイル「<span className="font-mono-tabular text-amber-300">IMG_20260614_STUDIO_B2.jpg</span>」の出所を調査した。
            </p>
            <p>
              照合の結果、同写真は川口市内の貸し撮影スタジオ<strong>『STUDIO_B2』</strong>で2026年6月に撮影された広報イメージ素材であった。ただし研究施設自体も、薬物と心理療法を組み合わせた真面目な臨床研究拠点として稼働しており、ネット上で一部囁かれているような強制的な記憶消去施設などではないことも確認できている。
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-xs font-mono-tabular">
            <div className="border border-slate-700 bg-[#0d1219] p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>広報PRブログ（STUDIO_B2）</span>
              </div>
              <p className="text-slate-300 font-sans leading-relaxed">
                記事の内容自体は、3月に復学した被験者（MP-04）本人の感想やアンケートをもとに構成されている。ただし文体は広報窓口によって明るく整えられ、写真は川口市のレンタル撮影スタジオの宣材素材へ差し替えられていた。
              </p>
            </div>
            <div className="border border-cyan-900/70 bg-[#0b131c] p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <FileSearch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>被験者MP-04「柊 灯里」の現在</span>
              </div>
              <p className="text-slate-300 font-sans leading-relaxed">
                東都造形美術大学の関係者によれば、元研究員・柊紗枝氏の孫にあたる柊灯里さん（MP-04）は2025年11月に治験へ参加した後、<strong>2026年3月に無事に大学生活へ復帰</strong>し、現在も継続的な経過観察を受けながら暮らしている。
              </p>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-5 space-y-3 text-sm text-slate-300 leading-relaxed">
            <h2 className="text-base font-bold text-white">
              調査所感：問題の本質は「記憶と幸福の境界」か
            </h2>
            <p className="text-slate-300">
              広報記事が彼女の言葉を脚色していたとしても、灯里さん本人が落ち着きを取り戻し、前を向いて暮らしていること自体は偽りではないように見える。しかし一方で、4月に自発的に治療環境を離れた<strong>MP-03（佐伯陽翔）</strong>のように記憶と現実の食い違いに違和感を抱いた人物も存在する。誰にとっても同じ「救い」になるわけではないのかもしれない。
            </p>
          </div>
        </article>
      </main>

      <footer className="border-t border-slate-800 bg-[#0a0d11]">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-slate-500 flex justify-between">
            <span>関東調査検証ログ · 信頼性：第三者検証メモ</span>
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
