import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface KurokawaInterviewSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function KurokawaInterviewSite({ onNavigate }: KurokawaInterviewSiteProps) {
  return (
    <div className="bg-[#FBF9F5] text-stone-900 min-h-screen flex flex-col">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-base font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 font-serif-editorial">
            東経ビジネスレビュー
          </span>
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('search');
            }}
            className="text-xs font-medium text-stone-600 hover:text-stone-900 hover:underline whitespace-nowrap shrink-0"
          >
            KAGAMI検索へ戻る
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 space-y-10">
        <article className="space-y-8">
          <header className="space-y-4 border-b border-stone-200 pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span>創薬・バイオ経営特集</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">2025年10月14日</span>
              <span aria-hidden="true">·</span>
              <span>聞き手：高瀬 健一</span>
            </div>
            <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-stone-900 leading-snug text-balance">
              「痛みの記憶を終わらせる」――星灯製薬・黒川朔太郎社長が語る創薬戦略
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              湿布薬と一般用点眼薬のメーカーとして知られた東京都品川区東品川の星灯製薬が、なぜ今、外部非公開の研究棟を構えてまで新薬『APC-1845』に社運を賭けるのか。創業者二代目・黒川朔太郎氏（HS-001）に聞いた。
            </p>
          </header>

          <div className="space-y-6 text-[15px] sm:text-base text-stone-800 leading-relaxed max-w-2xl">
            <p>
              <strong>――市販薬市場の頭打ちが続く中、終末期緩和ケアの新薬『APC-1845』へ巨額の開発費を振り向ける決断には、社内外から慎重論もあったと聞きます。</strong>
            </p>
            <p>
              <strong>黒川：</strong>
              ええ、従来のドラッグストア向け製品だけでは5年後にジリ貧になるのは明らかでした。もちろん社内にも「基礎研究の延長で時間をかけて安全性を見極めるべきだ」と主張する古参の研究者はいましたよ。ですが、臨床の現場も投資家も、そんな悠長な理想論を待ってはくれない。
            </p>
            <p>
              <strong>――第4研究棟には、一般社員すら立ち入れない区画があると伺いました。</strong>
            </p>
            <p>
              <strong>黒川：</strong>
              秘密保持と温度管理の徹底です。幸い、昨年からは厚生医療安全情報センター側の特別審査枠とも足並みを揃えつつ、特定の匿名スポンサー財団から潤沢な開発助成を受けられる体制が整いました。
            </p>

            <blockquote className="py-6 border-y border-stone-300 font-serif-editorial text-xl sm:text-2xl italic text-stone-800 leading-relaxed">
              「人は苦痛そのものではなく、『苦しかった記憶』に縛られて壊れていく。ならば記憶の側を静かに閉じてあげる方が、よほど慈悲深いと思いませんか。」
            </blockquote>

            <p>
              <strong>――共同研究を牽引していた元主任研究員との間で、研究方針を巡る意見の相違はなかったのでしょうか。</strong>
            </p>
            <p>
              <strong>黒川：</strong>
              （少し笑って）どんな組織でも、設計図を描いた人間と、それを社会実装する経営側では見ている景色が違います。ただ、我が社は昨年秋に聖和医大から優秀な管理医師を招き入れ、ようやく「結果を出せる体制」へ切り替わりました。2026年は、星灯製薬が本当の意味で生まれ変わる年になります。
            </p>
          </div>

          <aside className="border border-stone-200 bg-white p-6 space-y-2 text-xs text-stone-600 max-w-2xl">
            <div className="font-semibold text-stone-900">編集部注記（2026年1月追記）</div>
            <p className="leading-relaxed">
              本記事の公開から約2か月半後となる2025年12月31日、記事内で触れられていた星灯製薬の元基礎研究主任・柊紗枝氏が急性心不全により急逝したことが同社IRにて発表された。同社は「研究データの承継に支障はない」としている。
            </p>
          </aside>
        </article>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-stone-500 flex justify-between gap-4">
            <span>tokei-biz.example.jp · 東経ビジネスレビュー アーカイブ</span>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-stone-700 hover:underline whitespace-nowrap"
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
