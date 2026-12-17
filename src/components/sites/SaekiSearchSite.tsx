import { MapPin, Radio } from 'lucide-react';
import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface SaekiSearchSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function SaekiSearchSite({ onNavigate }: SaekiSearchSiteProps) {
  return (
    <div className="bg-[#121417] text-stone-200 min-h-screen flex flex-col">
      <header className="border-b border-stone-800 bg-[#181b20]">
        <div className="max-w-4xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono-tabular text-amber-400/90">
              ren-saeki-search.jp/mp03 · 捜索・調査メモ（運営：佐伯 蓮）
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              佐伯陽翔（MP-03）捜索・調査記録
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
        <section className="border border-stone-700 bg-[#1a1d23] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700 pb-3">
            <h2 className="text-base sm:text-lg font-bold text-white">
              対象者情報・離脱状況
            </h2>
            <span className="text-xs font-mono-tabular text-amber-300">
              2026年4月 自発的離脱 · 所在未確認
            </span>
          </div>

          <dl className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs text-stone-400">対象者氏名 / 被験者番号</dt>
              <dd className="font-semibold text-white mt-0.5">佐伯 陽翔 / MP-03</dd>
            </div>
            <div>
              <dt className="text-xs text-stone-400">参加していた研究プロジェクト</dt>
              <dd className="font-mono-tabular text-stone-200 mt-0.5">
                星灯製薬 × 聖和医科大学『M.A.T.C.H.』（APC-1845）
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-400">最後の連絡地点</dt>
              <dd className="flex items-center gap-1.5 text-stone-200 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <span>治療施設周辺の宿泊先より、荷物をまとめて自ら退去</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-400">研究機関側の説明</dt>
              <dd className="text-stone-300 mt-0.5">
                「本人の強い意思による辞退・離脱（強制抑留や処分等の事実はなし）」
              </dd>
            </div>
          </dl>
        </section>

        <section className="border border-stone-700 bg-[#1a1d23] p-6 sm:p-8 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white border-b border-stone-700 pb-3">
            調査タイムライン（兄・佐伯 蓮による確認記録）
          </h2>
          <ol className="space-y-3 text-sm leading-relaxed">
            <li className="border-l-2 border-stone-600 pl-4">
              <div className="text-xs font-mono-tabular text-stone-400">2026年01月</div>
              <p>
                陽翔が喪失体験からの立ち直りを望み、MP-03としてM.A.T.C.H.治験へ参加。当初は「寒い部屋でも心が落ち着き、温かい感覚が戻る」と前向きに改善を実感していた。
              </p>
            </li>
            <li className="border-l-2 border-stone-600 pl-4">
              <div className="text-xs font-mono-tabular text-stone-400">2026年03月</div>
              <p>
                治療を重ねるうちに「冷えた室温や簡素な食事しかとっていない自分の手帳の記録と、頭に浮かぶ暖かい食卓や冬の記憶が食い違っている」と戸惑う電話が増えた。同じ時期に成功症例として日常復帰した被験者（MP-04・柊灯里さん）も同じ介入を受けていたと知り、彼女が本当に納得して戻ったのか気にかけていた。
              </p>
            </li>
            <li className="border-l-2 border-amber-500 pl-4">
              <div className="text-xs font-mono-tabular text-amber-400">2026年04月</div>
              <p>
                <strong>2026年4月、佐伯陽翔は自らの意思で治験環境を離れた。その後、所在は確認されていない。</strong>俺の元にも「自分の記憶を信じられなくなりそうだ。あの優しい記憶を受け入れるくらいなら、痛みを抱えたまま自分で確かめたい」と短いメモを残して連絡が途絶えている。
              </p>
            </li>
            <li className="border-l-2 border-stone-600 pl-4">
              <div className="text-xs font-mono-tabular text-stone-400">2026年05月〜現在（12月）</div>
              <p>
                5月から弟の行方とM.A.T.C.H.の実態を調べ始めた。星灯製薬の氷室医師も黒川氏も一概に悪人とは思えないからこそ、情報の真偽を慎重に確かめたい。陽翔の記録は「温かい感覚や満ち足りた記憶が薬物と心理介入による共通の再構成現象であったこと」を裏付ける一方で、「実際に日常へ戻ったMP-04の平穏が偽物かどうか」までは証明できない――その境界線が一番気になっている。
              </p>
            </li>
          </ol>
        </section>

        <section className="border border-amber-700/70 bg-[#1e1812] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-amber-400">
            <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
            <h2 className="text-base font-bold text-amber-100">
              陽翔が離脱前に残していたノート断片
            </h2>
          </div>

          <p className="text-sm text-stone-300 leading-relaxed">
            陽翔の部屋の机に置かれていたメモの末尾。自分自身の感覚・食事・カレンダーの記録を照らし合わせながら、同じ治験を受けた「MP-04」の個人サイトを追っていた形跡がある。
          </p>

          <pre className="p-4 bg-black/60 border border-amber-900/70 text-xs font-mono-tabular text-amber-200 overflow-x-auto leading-relaxed">
{`[HARUTO_MEMO // 2026-04]
・暖房の切れた冬部屋のはずが「ストーブの温もり」を覚えている（感覚の基準がずれている）
・現実の簡素な食事記録と、頭に浮かぶ豪華な食卓の記憶が一致しない
・カレンダーの時系列と記憶の季節が合わない。HS-019の臨床記録でも同じ仕組みが起きているはずだ
・先に日常へ戻った MP-04 の彼女（故・柊紗枝研究員の孫）は、これをどう受け止めているのか？
・記録の置き場所の断片 -> domain_head : phosphor-`}
          </pre>

          <p className="text-xs text-stone-400 leading-relaxed">
            ※もしこれを見ている人がいるなら、陽翔のメモが示す客観記録との対比と、彼女や元研究員「柊紗枝」さんの記録を併せて確かめてほしい。
          </p>
        </section>
      </main>

      <footer className="border-t border-stone-800 bg-[#0e1013]">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between">
            <span>佐伯陽翔（MP-03）捜索・調査メモ（信頼性：個人証言・継続調査中）</span>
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
