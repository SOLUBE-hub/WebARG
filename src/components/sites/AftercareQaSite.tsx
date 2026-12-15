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
            <span>メンタル・医療相談</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">2026年08月28日 01:42</span>
            <span aria-hidden="true">·</span>
            <span>投稿者：匿名（M.A.T.C.H. 元MP-02）</span>
          </div>

          <h1 className="text-xl font-bold text-slate-900 leading-snug">
            星灯製薬のM.A.T.C.H.参加後、穏やかに復職できた一方で「記憶と日記の齟齬」に気づいてしまった
          </h1>

          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              38名の臨床研究（MP-01〜MP-38）のうち初期のMP-02枠として、星灯製薬と聖和医科大学の共同プログラムに参加しました。先生も親切で、心理療法とAPC-1845の併用によって長年苦しかった喪失感が嘘のように和らぎ、無事に仕事へ復帰できて心から感謝しています。
            </p>
            <p>
              ただ最近、ふと古い手帳を見返したとき、自分の頭の中にある「暖かい食卓で笑い合った穏やかな思い出」と、当時の写真やメモの記録が微妙に食い違っていることに気づきました。本人が受け入れた記憶なら、それは自分の記憶と呼んでいいのでしょうか。38人全員が同じ経過ではないそうですが、MP-01やMP-03の方も同じ違和感を持ったのでしょうか。
            </p>
            <p>
              今は毎日とても穏やかで幸せです。だからこそ、嘘によって救われたとしても本当に救われたと言えるのか、それとも食い違いを確かめずにこのまま優しい記憶を抱えて生きていく方がいいのか分からなくなっています。
            </p>
          </div>
        </article>

        <section className="space-y-4">
          <h2 className="text-sm font-bold text-slate-700">回答（2件）</h2>

          <div className="bg-white border border-slate-200 p-5 space-y-2 text-sm">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">臨床心理士</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">2026年08月28日 09:15</span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              日常へ戻れたこと自体は大きな前進です。ただ、他者の幸福の形を医療側が決めてしまってよいのかという問題は慎重に見極める必要があります。記録と主観記憶の間に不整合が残っているなら、担当医や第三者窓口と一度落ち着いて確認されることをおすすめします。
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 space-y-2 text-sm">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">通りすがり</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">2026年08月29日 14:03</span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              本人が本当に救われて毎日笑えているなら、記憶の細部が少し違っていてもそれがその人にとっての答えになるんじゃないかな……とも思います。ただ、誰かが用意した優しさを「本当に自分のものだ」と言い切れるのかは、簡単には決められませんね。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-slate-500 flex justify-between gap-4">
            <span>kagami-q.example.jp · 質問スレッドアーカイブ（信頼性：個人証言）</span>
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
