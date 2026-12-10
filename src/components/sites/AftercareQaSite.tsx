import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface AftercareQaSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function AftercareQaSite({ onNavigate }: AftercareQaSiteProps) {
  return (
    <div className="bg-[#f9fafb] text-slate-900 min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            KAGAMI Q&amp;A アーカイブ
          </span>
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('search');
            }}
            className="text-xs font-medium text-blue-800 hover:underline whitespace-nowrap shrink-0"
          >
            KAGAMI検索へ戻る
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-10 space-y-6">
        <article className="bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>健康・医療相談</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">2026年09月28日 01:42</span>
            <span aria-hidden="true">·</span>
            <span>投稿者：匿名（元MP-02）</span>
          </div>

          <h1 className="text-xl font-bold text-slate-900 leading-snug">
            先月参加した高額治験（特別審査第2班）の後遺症なのか、指先の感覚と数日分の記憶がおかしい
          </h1>

          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              先月、埼玉の方にあるホシアカリ製薬とかいう会社の緩和ケア新薬の治験（MP-01の人の次、MP-02の枠）に参加して、約束どおり口座に40万円が振り込まれました。
            </p>
            <p>
              ただ、退所してからずっと気になっていることがあります。施設にいた間の記憶が「暖かいホテルみたいな部屋で美味しいローストチキンを食べた」「すごく穏やかな夢を見た」という断片しか残っておらず、途中の3日間のスケジュール帳やスマホの写真が丸ごと空なんです。
            </p>
            <p>
              それと、なぜか部屋の暖房をつけているのに両手の指先だけずっと氷みたいに冷たくて感覚が鈍く、コンロの火やマッチを擦る音を見ると理由もなく動悸がします。同じMP-01枠だった人も退所後すぐアカウントを消してしまったのですが、これは普通の副作用でしょうか？
            </p>
          </div>
        </article>

        <section className="space-y-4">
          <h2 className="text-sm font-bold text-slate-700">回答（2件）</h2>

          <div className="bg-white border border-slate-200 p-5 space-y-2 text-sm">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">通りすがりの看護師</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">2026年09月28日 08:15</span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              末梢の冷感と記憶欠損が同時に出ているなら、単なるホテル泊の治験ではない可能性があります。守秘義務契約書が手元にあるなら、一度外部の総合病院の神経内科を受診した方がよいのでは。
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 space-y-2 text-sm">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">登録医療相談員（認証済）</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">2026年09月29日 11:03</span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              ご不安な点はよく分かりますが、CMSIの特別審査第2班による適合試験を完了した薬剤において重篤な後遺症は確認されておりません。一過性の安心感・睡眠記憶の整理による錯覚ですので、お気になさらず通常の生活へお戻りください。なお、機密保持条項により施設内部の憶測をSNS等へ再投稿することはご遠慮ください。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-slate-500 flex justify-between gap-4">
            <span>kagami-q.example.jp · 質問スレッドアーカイブ（受付終了）</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-blue-800 hover:underline whitespace-nowrap"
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
