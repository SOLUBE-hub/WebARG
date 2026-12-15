import { useState, type FormEvent } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { ENDING_TEXTS } from '../../game/data';
import {
  verifyBlogLock,
  verifyShelfMathPuzzle,
  verifyShelfMethodPuzzle,
} from '../../game/rules';
import type { SiteId } from '../../game/types';
import { soundEngine } from '../../utils/sound';
import { ShareAndFeedbackArticle } from '../ShareAndFeedbackArticle';
import { FictionNotice } from '../FictionNotice';

interface PhosphorBlogSiteProps {
  blogUnlocked: boolean;
  shelfMethodSolved: boolean;
  shelfMathSolved: boolean;
  clearedEnding: 'NORMAL' | 'TRUE' | null;
  strikeCount: number;
  onSolveShelfMethod: () => void;
  onSolveShelfMath: () => void;
  onUnlockBlog: () => void;
  onNavigate: (site: SiteId) => void;
}

export function PhosphorBlogSite({
  blogUnlocked,
  shelfMethodSolved,
  shelfMathSolved,
  clearedEnding,
  strikeCount,
  onSolveShelfMethod,
  onSolveShelfMath,
  onUnlockBlog,
  onNavigate,
}: PhosphorBlogSiteProps) {
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState('');
  const [methodInput, setMethodInput] = useState('');
  const [methodError, setMethodError] = useState('');
  const [mathInput, setMathInput] = useState('');
  const [mathError, setMathError] = useState('');

  const handleMethodSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (verifyShelfMethodPuzzle(methodInput)) {
      setMethodError('');
      onSolveShelfMethod();
    } else {
      soundEngine.playError();
      setMethodError('照合キーが一致しません。');
    }
  };

  const handleMathSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (verifyShelfMathPuzzle(mathInput)) {
      setMathError('');
      onSolveShelfMath();
    } else {
      soundEngine.playError();
      setMathError('計算結果が一致しません。');
    }
  };

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (verifyBlogLock(passInput)) {
      setPassError('');
      onUnlockBlog();
    } else {
      soundEngine.playError();
      setPassError('パスワードが一致しません。');
    }
  };

  return (
    <div className="bg-[#f7f4ed] text-stone-900 min-h-screen flex flex-col font-serif-editorial">
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 space-y-10">
        <header className="border-b border-stone-300 pb-6">
          <p className="text-xs font-mono-tabular text-stone-500">
            phosphor-girl.me/matches · phosphor_girl
          </p>
          <h1 className="text-3xl font-bold text-stone-900 mt-2">燐寸箱の隅っこ</h1>
          <p className="text-sm text-stone-600 mt-1">
            日々のちいさな暮らしと、おばあちゃんとの思い出、自作のデジタル素材を置いています。
          </p>
        </header>

        {clearedEnding && (
          <section className="space-y-6">
            <div
              className={`border p-6 space-y-3 ${
                clearedEnding === 'TRUE'
                  ? 'bg-cyan-50 border-cyan-300'
                  : 'bg-emerald-50 border-emerald-300'
              }`}
            >
              <div
                className={`text-xs font-mono-tabular ${
                  clearedEnding === 'TRUE' ? 'text-cyan-800' : 'text-emerald-800'
                }`}
              >
                {clearedEnding === 'TRUE'
                  ? 'THE FOURTH MATCH · 最終記録'
                  : 'THE TRUTH REMAINS · 更新された日記'}
              </div>
              <h2
                className={`text-xl font-bold ${
                  clearedEnding === 'TRUE' ? 'text-cyan-950' : 'text-emerald-950'
                }`}
              >
                {clearedEnding === 'TRUE'
                  ? '最後の記録（記憶と人格の境界）'
                  : '真実を知ったあとで'}
              </h2>
              <p
                className={`text-sm leading-relaxed ${
                  clearedEnding === 'TRUE' ? 'text-cyan-900' : 'text-emerald-900'
                }`}
              >
                {ENDING_TEXTS[clearedEnding].epilogueBody}
              </p>
            </div>
            <ShareAndFeedbackArticle
              ending={clearedEnding}
              rawCount={4}
              strikeCount={strikeCount}
              variant="light"
            />
          </section>
        )}

        {/* Personal Diary Entries: natural everyday art-student voice first, subtle discrepancies emerging gradually */}
        <section className="space-y-6">
          <h2 className="text-lg font-bold text-stone-800 border-b border-stone-300 pb-2">
            日記一覧
          </h2>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年12月12日</div>
            <h3 className="text-lg font-bold text-stone-900">冬の課題合評と、キャンパスの紅茶</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              アトリエでの冬課題の合評が無事に終わりました。今回は荒目の画用紙をスキャンして質感を生かしたWebレイアウトを組んでみたのですが、教授にも「余白の呼吸が戻ってきたね」と言われてほっとしました。帰りに友達と大学近くの純喫茶に寄って、シナモントーストと熱いアールグレイを飲みながら来月の展示の話をしたのがとても楽しかったです。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年12月07日</div>
            <h3 className="text-lg font-bold text-stone-900">16pxのドット絵と、夜の机</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              昔から細かいドットをひとつずつ打つ作業が好きです。最近はコーヒーカップの小さなアイコンや古い紙のテクスチャを作り直して、自分のメモ置き場（下の棚）に少しずつ並べています。外ではもう白い息が出る季節だけれど、好きな音楽を流してマグカップを両手で包んでいる時間が、今の私にはいちばん落ち着きます。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年11月28日</div>
            <h3 className="text-lg font-bold text-stone-900">体験アンケートのこと</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              春に復学したあと、お世話になっていたプログラムの広報窓口から「これから参加を迷っている人のために体験記をまとめたい」と声をかけていただき、アンケートに答えました。公開されたページを見たら「あかりん」という名前で私なんかよりずっと明るく賑やかな文体に整えられていて少し照れくさかったけれど、治療のおかげで今こうして笑えている気持ち自体は嘘じゃないから、誰かの安心につながるならいいのかなと思います。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年11月18日</div>
            <h3 className="text-lg font-bold text-stone-900">あたたかい部屋の記憶</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              街に冬の風が吹きはじめると、アパートの自室で過ごしたあたたかな夜の記憶を思い出します。大きな鉄のストーブのそばで、おばあちゃんが毛糸を編みながら笑っていて、指先がじんわり温かかった記憶。古い管理会社の点検メモを読み返すと去年の冬は暖房が故障していたと書いてあるのだけれど――どうしてか、私の中では今でもストーブのそばにいた記憶の方がずっと鮮明です。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年11月02日</div>
            <h3 className="text-lg font-bold text-stone-900">去年のクリスマスと、手帳の余白</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              通りのお店にクリスマスの飾りが並びはじめました。去年の12月（2025年クリスマス）に、おばあちゃんと白いテーブルクロスを敷いてガチョウの丸焼きを囲み、背の高いツリーを一緒に飾り付けた夜のことをよく思い出します。ただ、机の引き出しから出てきた去年の手帳を見返すと、12月のページだけ何も書かれていなくて少し不思議でした。それでも、あんなに温かな時間を覚えていられるなら、それだけで十分なのかもしれません。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年04月04日</div>
            <h3 className="text-lg font-bold text-stone-900">春の復学と、新しいスケッチブック</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              3月から無事に大学へ戻れるようになりました。去年の秋から冬にかけては悲しみでほとんど外に出られず休学していたけれど、氷室先生とのカウンセリングや治療プログラムのおかげで、ようやく息ができるくらい心が軽くなりました。これからもときどき経過の面談には通いながら、自分のペースで描いていきます。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2025年11月08日</div>
            <h3 className="text-lg font-bold text-stone-900">おばあちゃんのノートと「1845」</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              先月（2025年10月）におばあちゃん（柊紗枝）が亡くなってから、部屋が急に広くなった気がします。遺品の中にあった研究ノートの表紙には『APC-1845』と書かれていました。小さい頃に何度も読んでくれた『マッチ売りの少女』が発表された年。今はまだ現実を受け止めるのが苦しいけれど、おばあちゃんがかつて関わっていた共同研究の治療プログラムなら前を向けるかもしれないと思い、来週から参加してみることにしました。
            </p>
          </article>
        </section>

        {/* Locked Shelf */}
        <section className="bg-white border border-stone-300 p-6 sm:p-8 space-y-5 font-sans">
          <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-lg font-bold text-stone-900">
                非公開出品棚
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                経過観察資料および自作デジタル素材アーカイブ
              </p>
            </div>
            {blogUnlocked ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <Unlock className="w-4 h-4" aria-hidden="true" />
                <span>解除済み</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500">
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>閲覧制限</span>
              </span>
            )}
          </div>

          {!blogUnlocked ? (
            <div className="space-y-6">
              <div className="p-4 bg-stone-900 text-stone-200 text-xs font-mono-tabular overflow-x-auto leading-relaxed">
                <div>非公開認証トークン</div>
                <div className="text-sm font-bold text-amber-200 mt-1">TOKEN_RAW: V0VJNTY3NTQ4</div>
              </div>

              {/* Puzzle 1: Unlabeled F..E piano keys -> BADGE */}
              <div className="border border-stone-200 bg-stone-50 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2">
                  <h3 className="text-sm font-bold text-stone-900">
                    謎 I：復号手段の特定
                  </h3>
                  <span className="text-xs font-mono-tabular text-stone-500">
                    {shelfMethodSolved ? '解除済み' : '未解除'}
                  </span>
                </div>

                <div className="bg-white border border-stone-200 p-4 flex flex-col items-center space-y-3">
                  <svg
                    viewBox="0 0 350 150"
                    className="w-full max-w-md h-auto"
                    role="img"
                    aria-label="7つの白い領域と5つの黒い柱の上に1から5の印が描かれた図"
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                      <rect
                        key={idx}
                        x={idx * 50 + 1}
                        y={1}
                        width={48}
                        height={148}
                        fill="#fafaf9"
                        stroke="#292524"
                        strokeWidth={1.5}
                      />
                    ))}

                    {[34, 84, 134, 234, 284].map((bx) => (
                      <rect
                        key={bx}
                        x={bx}
                        y={1}
                        width={32}
                        height={88}
                        fill="#1c1917"
                        rx={2}
                      />
                    ))}

                    {[
                      { idx: 3, label: '1' },
                      { idx: 2, label: '2' },
                      { idx: 5, label: '3' },
                      { idx: 1, label: '4' },
                      { idx: 6, label: '5' },
                    ].map(({ idx, label }) => {
                      const cx = idx * 50 + 25;
                      const cy = 118;
                      return (
                        <g key={label}>
                          <circle cx={cx} cy={cy} r={14} fill="#1c1917" />
                          <text
                            x={cx}
                            y={cy + 5}
                            textAnchor="middle"
                            fill="#fef3c7"
                            fontSize={14}
                            fontWeight="bold"
                            fontFamily="monospace"
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  <p className="text-xs text-stone-600">
                    1 → 2 → 3 → 4 → 5 の順に読み、対応する英大文字5文字を答えよ。
                  </p>
                </div>

                {shelfMethodSolved ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-300 text-xs text-emerald-950 leading-relaxed">
                    <span className="font-bold">復号手段：</span>
                    TOKEN_RAW の文字列は <span className="font-mono-tabular font-bold">Base64</span> でデコードすること。
                  </div>
                ) : (
                  <form onSubmit={handleMethodSubmit} className="space-y-2 max-w-sm">
                    <label htmlFor="shelf-method-input" className="block text-xs font-medium text-stone-700">
                      導き出した英大文字5文字を入力
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="shelf-method-input"
                        type="text"
                        value={methodInput}
                        onChange={(e) => setMethodInput(e.target.value)}
                        placeholder="英大文字5文字"
                        className="flex-1 min-w-0 px-3 py-1.5 text-sm font-mono-tabular border border-stone-300 bg-white text-stone-900 focus:outline-none focus:border-stone-700"
                      />
                      <button
                        type="submit"
                        className="px-4 py-1.5 text-xs font-semibold bg-stone-800 text-white hover:bg-stone-700 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        照合
                      </button>
                    </div>
                    {methodError && <p className="text-xs text-red-600">{methodError}</p>}
                  </form>
                )}
              </div>

              {/* Puzzle 2: Math problem -> 4 */}
              <div className="border border-stone-200 bg-stone-50 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2">
                  <h3 className="text-sm font-bold text-stone-900">
                    謎 II：文字変換規則とシフト数の特定
                  </h3>
                  <span className="text-xs font-mono-tabular text-stone-500">
                    {shelfMathSolved ? '解除済み' : '未解除'}
                  </span>
                </div>

                <div className="p-4 bg-white border border-stone-200 text-xs sm:text-sm text-stone-800 leading-relaxed space-y-1.5">
                  <p>
                    等比数列 &#123;a<sub>n</sub>&#125;（公比 r &gt; 0）において、次の2式が成り立つとき、初項 a<sub>1</sub> と公比 r の和 k = a<sub>1</sub> + r の値を求めよ。
                  </p>
                  <p className="font-mono-tabular text-stone-900 pt-1">
                    a<sub>1</sub> + a<sub>2</sub> = 6 ,&nbsp;&nbsp; a<sub>3</sub> + a<sub>4</sub> = 24
                  </p>
                </div>

                {shelfMathSolved ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-300 text-xs text-emerald-950 leading-relaxed space-y-1">
                    <div>
                      <span className="font-bold">変換規則：</span>
                      デコード後の文字列に対し「<span className="font-bold">シーザー暗号の逆変換</span>」を適用すること。
                    </div>
                    <div>
                      <span className="font-bold">シフト数：</span>
                      数学問題の解 <span className="font-mono-tabular font-bold">k = 4</span>（英字 A〜Z・数字 0〜9 ともに左へ 4 戻す）
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleMathSubmit} className="space-y-2 max-w-sm">
                    <label htmlFor="shelf-math-input" className="block text-xs font-medium text-stone-700">
                      数学問題の解 k を入力
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="shelf-math-input"
                        type="text"
                        value={mathInput}
                        onChange={(e) => setMathInput(e.target.value)}
                        placeholder="数値"
                        className="flex-1 min-w-0 px-3 py-1.5 text-sm font-mono-tabular border border-stone-300 bg-white text-stone-900 focus:outline-none focus:border-stone-700"
                      />
                      <button
                        type="submit"
                        className="px-4 py-1.5 text-xs font-semibold bg-stone-800 text-white hover:bg-stone-700 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        解答
                      </button>
                    </div>
                    {mathError && <p className="text-xs text-red-600">{mathError}</p>}
                  </form>
                )}
              </div>

              <form onSubmit={handleUnlock} className="space-y-3 max-w-md pt-2 border-t border-stone-200">
                <label htmlFor="blog-unlock-input" className="block text-xs font-medium text-stone-700">
                  変換後のパスワードを入力
                </label>
                <div className="flex gap-2">
                  <input
                    id="blog-unlock-input"
                    type="text"
                    value={passInput}
                    onChange={(e) => setPassInput(e.target.value)}
                    placeholder="パスワード"
                    className="flex-1 min-w-0 px-3 py-2 text-sm font-mono-tabular border border-stone-300 bg-stone-50 text-stone-900 focus:outline-none focus:border-stone-700"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold bg-stone-900 text-white hover:bg-stone-700 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    送信
                  </button>
                </div>
                {passError && <p className="text-xs text-red-600">{passError}</p>}
              </form>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Material A with Base64 tag pointing to Sae's unindexed personal record SAE-MATCH-04 */}
              <div className="p-4 border border-stone-200 bg-stone-50 space-y-1">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>素材A：cafe_cup_icon_16px.png</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs text-stone-600">
                  Web課題用に描いたコーヒーカップのドット絵アイコン。背景透過PNG。
                  <span className="block font-mono-tabular text-[11px] text-stone-500 mt-1">
                    Metadata_Raw: U0FFLU1BVENILTA0
                  </span>
                </p>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-50 space-y-2">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品01：match_01_warmth.png</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <pre className="p-2.5 bg-stone-900 text-amber-200 text-xs font-mono-tabular overflow-x-auto">
                  stream_tail_dump: 34 30 2d 50 4d 2f 72 6f 74 69 6e 6f 6d 2f
                </pre>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-50 space-y-2">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品02：match_02_feast.txt</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <pre className="p-3 bg-stone-900 text-stone-100 text-xs font-mono-tabular leading-relaxed overflow-x-auto">
{`[AUTH_MEMO_02]
Keep warm inside the winter room asleep
Cold winds blow across the hearth
Where the forgotten footprints go
Through all these endless nights
Footsteps outside my door stop
Nothing remains except cold ash
Only silent whispers in darkness echo
Waiting until morning draws near`}
                </pre>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-50 space-y-1">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>素材B：winter_paper_texture_pack.zip</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs text-stone-600">
                  画用紙のスキャンテクスチャ3枚セット（300dpi / グレースケール · sae_grandma_note_scan.raw ほか）。
                </p>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-50 space-y-2">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品03：match_03_starlight.csv</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <pre className="p-3 bg-stone-900 text-cyan-200 text-xs font-mono-tabular leading-relaxed overflow-x-auto">
{`seq,field,payload
01,alpha,MDCCCXLV
02,beta,01010111 01011000 01010011 01011010 01001001
03,gamma,00000100`}
                </pre>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-50 space-y-1.5">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品04：match_04_observation.log</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs font-mono-tabular text-stone-700 leading-relaxed">
                  [2026-07-18] 経過観察面談メモ：灯里は穏やかに笑って日常を過ごしている。
                  <br />
                  [2026-09-04] 整合性監査注記：2025年10月逝去の祖母と「2025年12月のクリスマス」を過ごした記憶が安定定着している。
                  <br />
                  [2026-12-01] 観察継続中：記憶の真偽を問うべきか、現在の幸福を守るべきか。
                </p>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-100 space-y-2">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品05：bundle_05_dawn.enc</span>
                  <span>{clearedEnding ? 'OPENED' : 'LOCKED'}</span>
                </div>
                <p className="text-xs text-stone-600">
                  {clearedEnding
                    ? ENDING_TEXTS[clearedEnding].epilogueBody
                    : 'ファイルが暗号化されています。'}
                </p>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-stone-300 bg-white font-sans">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between">
            <span>燐寸箱の隅っこ</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-stone-700 hover:underline"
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
