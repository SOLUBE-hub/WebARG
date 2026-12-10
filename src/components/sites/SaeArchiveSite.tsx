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
              neuro-archive.org/hs-004 · 関東神経薬理学会 研究記録リポジトリ
            </div>
            <h1 className="text-xl sm:text-2xl font-bold mt-1">
              追悼・研究記録アーカイブ：柊 紗枝（元主任研究員）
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
        {/* Researcher Profile & Obituary Record */}
        <section className="bg-white border border-slate-300 p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h2 className="text-lg font-bold text-slate-900 font-serif-editorial">
              研究者プロフィール・訃報登録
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
              <dt className="text-xs text-slate-500">最終所属</dt>
              <dd className="text-slate-700 mt-0.5">星灯製薬 基礎神経薬理学 主任研究員</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">逝去日（公的届出）</dt>
              <dd className="font-mono-tabular text-slate-700 mt-0.5">
                2025年12月31日（急性心不全・自宅にて）
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">代表開発案件</dt>
              <dd className="font-mono-tabular text-slate-700 mt-0.5">
                APC-1845 初期プロトコル設計者
              </dd>
            </div>
          </dl>
        </section>

        {/* Paper Abstract & Ethical Dispute */}
        <section className="bg-white border border-slate-300 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-slate-800 border-b border-slate-200 pb-3">
            <BookOpen className="w-4 h-4 text-sky-800 shrink-0" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold font-serif-editorial">
              学会提出要旨（2025年11月 最終改訂版）：APC-1845 の倫理設計について
            </h2>
          </div>

          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              本課題『APC-1845』は、終末期患者が自らの人生の記憶と尊厳を失うことなく疼痛のみを緩和するための設計として発案したものである。愛称として付した暗号名は、1845年に発表されたアンデルセンの童話『マッチ売りの少女』に由来する。
            </p>
            <p>
              しかし2025年秋以降、開発管理責任者である<strong>氷室 怜司（HS-019）</strong>および経営陣（黒川朔太郎）により、大脳辺縁系へ強制的な疑似温感幻影と40Hz光駆動刺激を重ね合わせることで「特定の視覚記憶を上書き・焼灼する」用途へ無断改変する計画が持ち上がった。
            </p>
            <p className="font-semibold text-slate-900">
              著者は本計画の中止と第4研究棟地下実験の差し止めを正式に要請しており、もし2025年12月以降に著者不在のまま臨床試験が強行された場合、それは完全に設計者の意図に反するものであることをここに記す。
            </p>
          </div>

          <div className="p-4 bg-slate-100 border border-slate-200 text-xs font-mono-tabular text-slate-600">
            [システム注記] 当学会の検閲前データベースに上記最終要旨が自動ミラーリングされていたため、星灯製薬側からの削除要請後も一部テキストが閲覧可能となっています。
          </div>
        </section>

        {/* Condolence Archive - Fragment 3 */}
        <section className="bg-white border border-sky-900/30 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-sky-900 border-b border-slate-200 pb-3">
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <h2 className="text-base font-bold font-serif-editorial">
              遺族・関係者コメントアーカイブ（2026年11月16日投稿 · 自動削除前キャッシュ）
            </h2>
          </div>

          <div className="p-4 bg-sky-50/70 border border-sky-200 space-y-3 text-sm text-slate-800 leading-relaxed">
            <div className="text-xs font-mono-tabular text-slate-500">
              投稿者：孫（東都造形美術大学 3年・柊 灯里）
            </div>
            <p>
              おばあちゃんのノートを読み終えました。会社がおばあちゃんの大切な『APC-1845』をどんな恐ろしいものに変えてしまったのか、必ず自分の目で確かめてきます。
            </p>
            <p>
              私が集めた記録やメモは、おばあちゃんと読んだあの童話にちなんだURLの引き出し――英語で「マッチ（複数形）」を意味する7文字のパス：
            </p>
            <div className="p-3 bg-slate-900 text-sky-200 font-mono-tabular text-xs">
              ディレクトリパス： /matches
            </div>
            <p className="text-xs text-slate-600">
              の先にまとめて置いておきます。ドメインの本体は私の大学の記録や、同じように家族を探している佐伯さん側のメモを辿れば繋がるはずです。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-300 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-slate-500 flex justify-between">
            <span>関東神経薬理学会 デジタルアーカイブ委員会</span>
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
