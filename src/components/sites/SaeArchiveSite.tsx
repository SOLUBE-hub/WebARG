import { BookOpen, FileText } from 'lucide-react';
import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface SaeArchiveSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function SaeArchiveSite({ onNavigate }: SaeArchiveSiteProps) {
  return (
    <div className="bg-[#f8fafc] text-slate-900 min-h-screen flex flex-col">
      <header className="bg-[#0f2942] text-white border-b border-slate-700">
        <div className="max-w-4xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-sky-200 font-mono-tabular">
              neuro-archive.org/hs-004 · 関東神経薬理学会 研究記録アーカイブ
            </div>
            <h1 className="text-xl sm:text-2xl font-bold mt-1">
              追悼・研究記録アーカイブ：柊 紗枝（元研究構想責任者）
            </h1>
          </div>
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('search');
            }}
            className="text-xs font-medium text-sky-200 hover:underline whitespace-nowrap"
          >
            KAGAMI検索へ戻る
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8 space-y-8">
        <section className="bg-white border border-slate-300 p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h2 className="text-lg font-bold text-slate-900 font-serif-editorial">
              研究者プロフィール・経歴記録
            </h2>
            <span className="text-xs font-mono-tabular text-slate-500">
              学会会員ID：KNPS-004 / 企業ID：HS-004
            </span>
          </div>

          <dl className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs text-slate-500">氏名</dt>
              <dd className="font-bold text-slate-900 mt-0.5">柊 紗枝（ひいらぎ さえ）</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">所属履歴</dt>
              <dd className="text-slate-700 mt-0.5">
                星灯製薬 研究開発部門（2025年9月 第一線を退く）
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">逝去時期</dt>
              <dd className="font-mono-tabular text-slate-700 mt-0.5">
                2025年10月 逝去
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">主導プロジェクト</dt>
              <dd className="font-mono-tabular text-slate-700 mt-0.5">
                M.A.T.C.H.（2024年12月発足・APC-1845 初期構想）
              </dd>
            </div>
          </dl>
        </section>

        <section className="bg-white border border-slate-300 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-slate-800 border-b border-slate-200 pb-3">
            <BookOpen className="w-4 h-4 text-sky-800 shrink-0" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold font-serif-editorial">
              研究理念メモ（第一線離脱前の記録）：M.A.T.C.H.における「記憶の真正性」について
            </h2>
          </div>

          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              2024年12月に星灯製薬と聖和医科大学で立ち上げたプロジェクト『M.A.T.C.H.（Memory Adaptation and Therapeutic Cognitive Harmonization）』の本来の目的は、患者の記憶を消去したり、事実と異なる記憶へ置き換えたりすることではなかった。心的外傷や喪失を抱える人が、苦痛を伴う記憶と向き合いながらも日常生活を取り戻せるよう支援する試みであった。
            </p>
            <p>
              しかしながら研究の過程で、治療後の生活安定と社会復帰をより重視する流れから、心理的介入とAPC-1845の併用によって記憶の再構成を積極的に促す技術へと発展していった。同僚たちが「目の前の患者を早く苦痛から解放したい」という善意から進めたことは理解しつつも、著者は記憶の置き換えや過度な再構成には否定的であり、「再構成された記憶によって得られた安定は、患者自身の自己決定と記憶の真正性を損なうのではないか」という懸念を抱き続けた。
            </p>
            <p>
              その後、臨床効果の拡大と事業化を優先する組織側との間で埋めがたい見解の隔たりが残り、著者は2025年9月をもって研究の第一線を離れる決断をした。
            </p>
            <p className="font-semibold text-slate-900">
              苦痛を和らげることへの願いと、本人の知らないところで人生の記憶を別の物語に差し替えることは同じではない。少なくとも患者本人が何を受け入れているのかを知る権利だけは、決して曖昧にしてはならないと記しておく。
            </p>
          </div>

          <div className="p-4 bg-slate-100 border border-slate-200 text-xs font-mono-tabular text-slate-600">
            [アーカイブ注記] 柊紗枝氏は2025年9月に第一線を退いた後、個人的な記録や音声資料を残したまま2025年10月に逝去された（逝去日および死因の詳細は非公開）。残された公開研究データは現在も大学および企業側に保存されている。
          </div>
        </section>

        <section className="bg-white border border-sky-900/30 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-sky-900 border-b border-slate-200 pb-3">
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <h2 className="text-base font-bold font-serif-editorial">
              遺族・関係者コメント欄（2025年11月投稿）
            </h2>
          </div>

          <div className="p-4 bg-sky-50/70 border border-sky-200 space-y-3 text-sm text-slate-800 leading-relaxed">
            <div className="text-xs font-mono-tabular text-slate-500">
              投稿者：孫（東都造形美術大学・柊 灯里）
            </div>
            <p>
              おばあちゃんが大切にしていた研究と童話のこと、少しずつ思い出しています。おばあちゃんがいなくなってつらいけれど、私も前を向いて歩けるようになりたくて、共同研究のプログラムに参加してみることにしました。
            </p>
            <p>
              昔おばあちゃんと一緒に読んでいた童話のメモや日々の写真は、私のブログの <span className="font-mono-tabular font-semibold text-slate-900">/matches</span> に残しています。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-300 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-slate-500 flex justify-between">
            <span>関東神経薬理学会 デジタルアーカイブ委員会（最終更新：2025年11月）</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-sky-900 hover:underline"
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
