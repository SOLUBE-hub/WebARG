import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface YodakaBbsSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function YodakaBbsSite({ onNavigate }: YodakaBbsSiteProps) {
  const posts = [
    {
      no: '01',
      name: '名無しさん＠深夜の雑談',
      date: '2026/05/12(火) 01:14:09',
      id: 'k8LmP2x',
      body: '最近たまに話題になる星灯製薬の『M.A.T.C.H.』って普通の製薬会社の治験だろ？ 聖和医科大学と共同で38人くらい参加してるらしいが',
    },
    {
      no: '02',
      name: '名無しさん＠深夜の雑談',
      date: '2026/05/12(火) 01:19:41',
      id: 'T9pQm11',
      body: '前スレで出てた都内のジェネリック風邪薬モニターは普通に2万だったぞ。ここは心理療法と併用する特殊枠だから協力費高めらしいな',
    },
    {
      no: '03',
      name: '名無しさん＠深夜の雑談',
      date: '2026/05/12(火) 02:04:12',
      id: 'vB7kLp0',
      body: 'てか精神系の治験って事前問診で半分弾かれるイメージ。健康体だと通らんのかね',
    },
    {
      no: '04',
      name: '名無しさん＠深夜の雑談',
      date: '2026/05/13(水) 01:02:44',
      id: 'a99RstQ',
      body: 'MP-02枠で通ってた知人は普通に社会復帰して感謝してたぞ。先生も親切だったってさ',
    },
    {
      no: '05',
      name: '名無しさん＠深夜の雑談',
      date: '2026/05/13(水) 01:18:55',
      id: 'mQ2wEr8',
      body: '>>04 なるほど、心理ケア系なのか。担当は聖和医大から移った氷室怜司って人だっけ？ 前に40Hzの論文書いてたの見たわ',
    },
    {
      no: '06',
      name: '名無しさん＠深夜の雑談',
      date: '2026/05/15(金) 02:40:10',
      id: 'Z3xCv5n',
      body: '元の構想を作ったのは柊紗枝って女性研究者らしいな。去年10月に亡くなったって学会誌に出てた気がする',
    },
    {
      no: '07',
      name: 'Matchbox_03',
      date: '2026/05/18(月) 02:14:09',
      id: 'S_REN03',
      body: '1月から星灯製薬のM.A.T.C.H.に参加していた弟（佐伯陽翔、番号MP-03）が4月に治験環境から自発的に逃亡し、それきり連絡が取れなくなっている。\n会社側は「本人の意思による離脱」と言っていて強制連行されたわけではないようだが、3月頃から弟が「思い出す記憶と実際の出来事が食い違っている」と怖がっていたのが気になっている。',
    },
    {
      no: '08',
      name: '名無しさん＠深夜の雑談',
      date: '2026/05/18(月) 02:21:08',
      id: 'jU6yH4t',
      body: '>>07 いや本人が自分で抜け出したなら事件じゃないだろ。ただの人間関係の逃亡とかじゃねえの？',
    },
    {
      no: '09',
      name: 'Matchbox_03',
      date: '2026/05/18(月) 02:29:20',
      id: 'S_REN03',
      body: '>>08 それでも、弟が部屋に残したメモに「同じ記憶の違和感を抱えている被験者がいる」「黒川社長や氷室医師は善意でやっていても、何かがおかしい」と書いてあったんだ。4月以降に陽翔を見かけた人や、同じ治験に参加していた人はいないか。',
    },
    {
      no: '10',
      name: '名無しさん＠深夜の雑談',
      date: '2026/07/25(土) 01:33:14',
      id: 'N8bVc1x',
      body: 'なんか微妙に不気味な話だな…記憶が勝手に前向きに書き換わるってそれ本当に効いてるのかよ',
    },
    {
      no: '11',
      name: '名無しさん＠深夜の雑談',
      date: '2026/09/12(土) 02:20:49',
      id: 'K4jHg9f',
      body: '>>04 というか別の体験レポブログ（あかりん）の写真、川口のSTUDIO_B2ってレンタルスタジオの部屋と同じ壁紙じゃね？ 宣伝用に借りただけだろうけど',
    },
    {
      no: '12',
      name: '名無しさん＠深夜の雑談',
      date: '2026/09/12(土) 02:28:13',
      id: 'P2oIu7y',
      body: '広報写真はイメージ画像だろｗ でも3月に復学したMP-04の子って東都造形の学生だったよな、同じ名前で検索避けしてんのか？',
    },
    {
      no: '13',
      name: '[削除済みレス - 管理人により削除]',
      date: '2026/11/22(日) 02:33:01',
      id: 'DELETED',
      deleted: true,
      body: '[この書き込みは個人特定情報を含むため削除されました]',
    },
    {
      no: '14',
      name: '名無しさん＠深夜の雑談',
      date: '2026/12/10(木) 03:44:12',
      id: 'W1qAz9x',
      body: 'そろそろ研究開始から2年だろ。CMSIのサイト見たら38名分の最終評価に向けて整合性の確認中とか書いてあったな',
    },
    {
      no: '15',
      name: '名無しさん＠深夜の雑談',
      date: '2026/12/14(月) 02:18:59',
      id: 'L7kJh3g',
      body: 'でもさ、もし本当に辛い過去を忘れて普通に大学戻れるようになったなら、それはそれで本人の救いになってるんじゃないのか？',
    },
  ];

  return (
    <div className="bg-[#18181b] text-stone-200 min-h-screen flex flex-col">
      <main className="flex-1 py-8 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto border border-stone-700 bg-[#222226] p-5 sm:p-8 space-y-6">
          <header className="border-b border-stone-700 pb-4">
            <div className="text-xs font-mono-tabular text-stone-400">
              夜鷹ちゃんねる · 治験・研究情報板 · thread/1845
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-stone-100 mt-1">
              星灯製薬×聖和医大『M.A.T.C.H. / APC-1845』の治験スレッド Part.4
            </h1>
          </header>

          <div className="space-y-3.5">
            {posts.map((post) => (
              <article
                key={post.no}
                className={`p-4 border text-sm leading-relaxed ${
                  post.deleted
                    ? 'border-red-900/60 bg-red-950/20 text-red-300/80'
                    : 'border-stone-700/70 bg-[#1c1c20] text-stone-300'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-stone-400 mb-2">
                  <span className="font-bold text-stone-200">{post.no}</span>
                  <span>:</span>
                  <span className="text-emerald-400">{post.name}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>ID:{post.id}</span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {post.body}
                </pre>
              </article>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-stone-800 bg-[#141417]">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between">
            <span>夜鷹ちゃんねる 匿名掲示板システム</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-stone-300 hover:underline"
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
