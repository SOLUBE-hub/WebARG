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
  clearedEnding: 'NORMAL' | 'CONTINUE' | null;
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
            誰も買わない古いデータと、おばあちゃんの思い出を置いています。
          </p>
        </header>

        {clearedEnding && (
          <section className="space-y-6">
            <div
              className={`border p-6 space-y-3 ${
                clearedEnding === 'CONTINUE'
                  ? 'bg-cyan-50 border-cyan-300'
                  : 'bg-emerald-50 border-emerald-300'
              }`}
            >
              <div
                className={`text-xs font-mono-tabular ${
                  clearedEnding === 'CONTINUE' ? 'text-cyan-800' : 'text-emerald-800'
                }`}
              >
                2027年1月14日 · 更新済み
              </div>
              <h2
                className={`text-xl font-bold ${
                  clearedEnding === 'CONTINUE' ? 'text-cyan-950' : 'text-emerald-950'
                }`}
              >
                {clearedEnding === 'CONTINUE'
                  ? '夜明けのあとで（最後に残った通信先）'
                  : '夜明けのあとで（本当にありがとうございました）'}
              </h2>
              <p
                className={`text-sm leading-relaxed ${
                  clearedEnding === 'CONTINUE' ? 'text-cyan-900' : 'text-emerald-900'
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

        {/* Diary Entries (with unrelated everyday posts) */}
        <section className="space-y-6">
          <h2 className="text-lg font-bold text-stone-800 border-b border-stone-300 pb-2">
            日記一覧
          </h2>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年12月28日 03:18</div>
            <h3 className="text-lg font-bold text-stone-900">タイトルなし</h3>
            <p className="text-sm leading-relaxed text-stone-700 font-mono-tabular">
              わたしの なまえは あかり / ここは ふゆの そとより さむいのに せんせいは あったかいでしょうって いう / １８０びょうだけ てつの すとーぶの まえに すわれる / でも ひが きえると また まっくらで つめたい べっど / おねがい つぎの ばしょへ きて わたしの きおくを みて
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年12月15日 02:45</div>
            <h3 className="text-lg font-bold text-stone-900">地下2階で見たもの（緊急下書き公開）</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              もう時間がない。さっき夜間警備の隙を突いて地下2階のデータ室に入った。見てしまった。佐伯陽翔さん（MP-03）は退所なんてしていない。10月12日に低温実験中の光刺激処置で亡くなっていた。しかも『M.A.T.C.H.』は緩和ケアの薬じゃない。「幸福な幻影で不都合な記憶を焼き切る薬」だった。盗み出したデータは、下の『売れないマッチ』に100円の無意味な素材データのフリをして分割アップロードした。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年11月15日</div>
            <h3 className="text-lg font-bold text-stone-900">おばあちゃんの遺品と「1845」</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              去年（2025年）の冬に急死したおばあちゃん（柊紗枝）。整理していたら、星灯製薬の古いノートが出てきた。表紙に何度も書かれていたのは『APC-1845』。おばあちゃんが小さい頃によく読み聞かせてくれた『マッチ売りの少女』が発表された年と同じ数字だ。「灯里、あの子はね、自分の身を守るためじゃなくて、本当に大切なものを『思い出す』ためにマッチを擦ったのよ」っておばあちゃんは言ってた。あの日何が起きたのか、自分の目で確かめてくる。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年11月09日</div>
            <h3 className="text-lg font-bold text-stone-900">冬の洗濯物が乾かない</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              アパートの北向きベランダは11月に入ると午後2時で完全に日陰になる。厚手のパーカーだけ毎回生乾きになるので、昨日コインランドリーの乾燥機に300円溶かした。早く春になってほしい。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年11月03日</div>
            <h3 className="text-lg font-bold text-stone-900">喫茶店のシナモントースト</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              美大の近くの古い純喫茶で初めてシナモントーストを頼んでみた。厚切りの食パンにバターがじゅわっと染みてて、課題の締め切り前なのに思わず長居してしまった。次はブレンドも頼もう。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年10月28日</div>
            <h3 className="text-lg font-bold text-stone-900">制作課題の色彩構成が決まらない</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              教授に「画面の明度差が単調すぎる」と指摘された。確かに、温かい色の中に冷たい影を混ぜないと光って引き立たない。週末までにエスキース3案出し直し。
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
                自作デジタル素材アーカイブ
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

              {/* Puzzle 1: Hard logic + matrix cipher revealing decoding method (Base64) */}
              <div className="border border-stone-200 bg-stone-50 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2">
                  <h3 className="text-sm font-bold text-stone-900">
                    謎 I：復号手段の特定
                  </h3>
                  <span className="text-xs font-mono-tabular text-stone-500">
                    {shelfMethodSolved ? '解除済み' : '未解除'}
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
                  <p>
                    4つの封筒（①〜④）には、それぞれ数字（1〜4）が1つずつと、記号（A〜D）が1つずつ重複なく入っている。次の条件をすべて満たすとき、各封筒の中身を特定せよ。
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-xs text-stone-700">
                    <li>封筒①の数字と封筒③の数字の和は 5 である。</li>
                    <li>封筒①の数字は封筒③の数字より大きい。</li>
                    <li>封筒④の数字は最も小さい。</li>
                    <li>記号 C が入った封筒の数字は、記号 A が入った封筒の数字よりちょうど 2 大きい。</li>
                    <li>記号 A と記号 B はいずれも封筒①には入っておらず、また記号 A は封筒④にも入っていない。</li>
                  </ol>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full max-w-xs text-center border-collapse text-xs font-mono-tabular bg-white border border-stone-300">
                    <thead>
                      <tr className="bg-stone-100 border-b border-stone-300 text-stone-600">
                        <th className="py-1.5 px-3 border-r border-stone-300">数字＼記号</th>
                        <th className="py-1.5 px-3">A</th>
                        <th className="py-1.5 px-3">B</th>
                        <th className="py-1.5 px-3">C</th>
                        <th className="py-1.5 px-3">D</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-stone-900 font-semibold">
                      <tr>
                        <th className="py-1.5 px-3 bg-stone-100 border-r border-stone-300 text-stone-600">1</th>
                        <td className="py-1.5 px-3">R</td>
                        <td className="py-1.5 px-3">E</td>
                        <td className="py-1.5 px-3">M</td>
                        <td className="py-1.5 px-3">P</td>
                      </tr>
                      <tr>
                        <th className="py-1.5 px-3 bg-stone-100 border-r border-stone-300 text-stone-600">2</th>
                        <td className="py-1.5 px-3">K</td>
                        <td className="py-1.5 px-3">N</td>
                        <td className="py-1.5 px-3">H</td>
                        <td className="py-1.5 px-3">F</td>
                      </tr>
                      <tr>
                        <th className="py-1.5 px-3 bg-stone-100 border-r border-stone-300 text-stone-600">3</th>
                        <td className="py-1.5 px-3">V</td>
                        <td className="py-1.5 px-3">L</td>
                        <td className="py-1.5 px-3">T</td>
                        <td className="py-1.5 px-3">K</td>
                      </tr>
                      <tr>
                        <th className="py-1.5 px-3 bg-stone-100 border-r border-stone-300 text-stone-600">4</th>
                        <td className="py-1.5 px-3">Q</td>
                        <td className="py-1.5 px-3">S</td>
                        <td className="py-1.5 px-3">T</td>
                        <td className="py-1.5 px-3">Z</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed">
                  上表から各封筒の（数字, 記号）に対応する文字を拾い、数字の昇順（1 → 2 → 3 → 4）に並べたうえで、各文字をそれぞれ同じ封筒の記号の順番（A=1, B=2, C=3, D=4）だけアルファベット順で後ろへ進めた4文字を求めよ。
                </p>

                {shelfMethodSolved ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-300 text-xs text-emerald-950 leading-relaxed">
                    <span className="font-bold">復号手段：</span>
                    TOKEN_RAW の文字列は <span className="font-mono-tabular font-bold">Base64</span> でデコードすること。
                  </div>
                ) : (
                  <form onSubmit={handleMethodSubmit} className="space-y-2 max-w-sm">
                    <label htmlFor="shelf-method-input" className="block text-xs font-medium text-stone-700">
                      導き出した4文字を入力
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="shelf-method-input"
                        type="text"
                        value={methodInput}
                        onChange={(e) => setMethodInput(e.target.value)}
                        placeholder="英大文字4文字"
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

              {/* Puzzle 2: Math problem revealing Caesar reverse shift & shift amount = 4 */}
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
              {/* Unrelated Art Asset */}
              <div className="p-4 border border-stone-200 bg-stone-50 space-y-1">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>素材A：cafe_cup_icon_16px.png</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs text-stone-600">
                  Web課題用に描いたコーヒーカップのドット絵アイコン。背景透過PNG。
                  <span className="block font-mono-tabular text-[11px] text-stone-400 mt-1">
                    Metadata_Raw: S0FCRS0wMg==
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
Keep warm inside the cellar asleep
Cold winds blow across the hearth
Where the forgotten footprints go
Through all these endless nights
Footsteps outside my door stop
Nothing remains except cold ash
Only silent whispers in darkness echo
Waiting until morning draws near`}
                </pre>
              </div>

              {/* Unrelated Art Asset 2 */}
              <div className="p-4 border border-stone-200 bg-stone-50 space-y-1">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>素材B：winter_paper_texture_pack.zip</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs text-stone-600">
                  画用紙のスキャンテクスチャ3枚セット（300dpi / グレースケール · kabe_no_sukima_note.raw ほか）。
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
                  <span>出品04：match_04_voice.log</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs font-mono-tabular text-stone-700 leading-relaxed">
                  [00:08]「……あれ？ おばあちゃん……？ なんで、死んだはずなのに……」
                  <br />
                  [00:14]『――大丈夫よ、灯里。もうすぐ温かくなるからね――』
                  <br />
                  [00:24]（180秒タイムアウト警報音：ピーーーッ）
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
