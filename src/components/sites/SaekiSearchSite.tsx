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
              ren-saeki-search.jp/mp03 · 個人捜索アーカイブ
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              消えた弟 MP-03 佐伯陽翔の捜索記録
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
        {/* Missing Person Overview */}
        <section className="border border-stone-700 bg-[#1a1d23] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700 pb-3">
            <h2 className="text-base sm:text-lg font-bold text-white">
              基本情報・最後のGPS座標
            </h2>
            <span className="text-xs font-mono-tabular text-red-400">
              2026年10月12日 03:10 以降消息不明
            </span>
          </div>

          <dl className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs text-stone-400">対象者氏名 / 登録番号</dt>
              <dd className="font-semibold text-white mt-0.5">佐伯 陽翔（21歳） / MP-03</dd>
            </div>
            <div>
              <dt className="text-xs text-stone-400">参加していた治験案件</dt>
              <dd className="font-mono-tabular text-stone-200 mt-0.5">
                星灯製薬 APC-1845（第4研究棟）
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-400">最終位置情報</dt>
              <dd className="flex items-center gap-1.5 text-stone-200 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" aria-hidden="true" />
                <span>埼玉中央研究所 第4研究棟 地下階層付近（電源途絶）</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-400">会社側の説明</dt>
              <dd className="text-stone-300 mt-0.5">
                「10月12日深夜に自己都合で途中退所」（※筆跡不一致を確認）
              </dd>
            </div>
          </dl>
        </section>

        {/* Chronological Timeline */}
        <section className="border border-stone-700 bg-[#1a1d23] p-6 sm:p-8 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white border-b border-stone-700 pb-3">
            経緯タイムライン（兄・佐伯 蓮による記録）
          </h2>
          <ol className="space-y-3 text-sm leading-relaxed">
            <li className="border-l-2 border-stone-600 pl-4">
              <div className="text-xs font-mono-tabular text-stone-400">2026/10/10 14:00</div>
              <p>
                陽翔が「1週間で40万円になるから卒論の学費を返せる」と言い残し、埼玉中央研究所の第4研究棟へ入所。入所時の写真と契約書控えを俺のスマホに送ってきた。
              </p>
            </li>
            <li className="border-l-2 border-stone-600 pl-4">
              <div className="text-xs font-mono-tabular text-stone-400">2026/10/11 21:40</div>
              <p>
                最後のLINEメッセージ。「なんか部屋が異常に寒いんだけど暖房壊れてるのかな。でも点滴受けたらすごく暖かくなった気がする」。それ以降既読がつかなくなった。
              </p>
            </li>
            <li className="border-l-2 border-red-500 pl-4">
              <div className="text-xs font-mono-tabular text-red-400">2026/10/12 03:10</div>
              <p>
                ファミリー共有のGPSが第4研究棟の建物中央で更新停止。その日の昼、星灯製薬の担当医（氷室 怜司）から「夜中に自分で荷物をまとめて帰った」と事務的な連絡が入った。
              </p>
            </li>
            <li className="border-l-2 border-stone-600 pl-4">
              <div className="text-xs font-mono-tabular text-stone-400">2026/11/16 〜 12/22</div>
              <p>
                匿名掲示板の書き込みを見て個別に連絡をくれた「次の被験者枠（MP-04）」の彼女と連絡を取り合っていた。彼女は去年亡くなった元研究員・<strong>柊 紗枝（HS-004）</strong>の孫で、第4研究棟に潜入して陽翔の記録を探すと約束してくれたが、12月22日を最後に連絡が途絶えた。
              </p>
            </li>
          </ol>
        </section>

        {/* Anonymous Informant Log - Fragment 1 */}
        <section className="border border-amber-700/70 bg-[#1e1812] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-amber-400">
            <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
            <h2 className="text-base font-bold text-amber-100">
              匿名協力者からの情報提供ログ（2026/12/24 受信）
            </h2>
          </div>

          <p className="text-sm text-stone-300 leading-relaxed">
            第4研究棟の清掃委託業者を名乗る人物から、MP-04の彼女が潜入前に作業用端末へメモしていた避難ページの断片情報が届いた。星灯製薬の監視クローラーが彼女のページを自動削除するのを防ぐため、彼女はドメインやブログ名を意図的にバラバラに分散させていたらしい。
          </p>

          <pre className="p-4 bg-black/60 border border-amber-900/70 text-xs font-mono-tabular text-amber-200 overflow-x-auto leading-relaxed">
{`[RECOVERED_NOTE_FRAGMENT_01]
・彼女が選んだ秘密ドメインの前半（8文字）は、マッチの側面に塗られる発光物質「白リン」の英語名：
  ⇒ phosphor

・秘密ブログのタイトル前半2文字は、昔ながらのマッチを漢字で表した二字熟語：
  ⇒ 燐寸

※残りのドメイン後半とディレクトリ（/xxxxxxx）は、彼女の大学側の記録や、
　元研究員「柊紗枝」名義の学会アーカイブ側に別れて残されている可能性が高い。`}
          </pre>

          <p className="text-xs text-stone-400 leading-relaxed">
            ※俺自身は会社側からアクセス遮断されたため、これ以上の追跡ができていない。もしこのページを見つけた人がいたら、偽ブログに貼られた撮影場所（<span className="font-mono-tabular text-stone-200">STUDIO_B2</span>）の正体や、元研究員・<strong>柊紗枝</strong>の記録も調べてくれ。
          </p>
        </section>
      </main>

      <footer className="border-t border-stone-800 bg-[#0e1013]">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between">
            <span>佐伯陽翔（MP-03）捜索対策メモ</span>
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
