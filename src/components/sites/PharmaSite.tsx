import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface PharmaSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function PharmaSite({ onNavigate }: PharmaSiteProps) {
  const [tab, setTab] = useState<'top' | 'products' | 'research' | 'news' | 'company'>('top');
  const [showSource, setShowSource] = useState(false);

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setTab('top')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap cursor-pointer"
          >
            星灯製薬株式会社
          </button>
          <nav className="flex flex-wrap items-center gap-3 sm:gap-5 text-sm font-medium">
            <button
              type="button"
              onClick={() => setTab('top')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'top' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              会社概要・理念
            </button>
            <button
              type="button"
              onClick={() => setTab('products')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'products' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              医薬品情報
            </button>
            <button
              type="button"
              onClick={() => setTab('research')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'research' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              研究開発
            </button>
            <button
              type="button"
              onClick={() => setTab('news')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'news' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              IR・お知らせ
            </button>
            <button
              type="button"
              onClick={() => setTab('company')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'company' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              採用・拠点案内
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 space-y-8">
        {tab === 'top' && (
          <>
            <section className="bg-white border border-slate-200 p-8">
              <p className="text-xs text-slate-500 mb-2">
                Hoshiakari Pharmaceutical Co., Ltd. · 企業理念
              </p>
              <h1 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-slate-900 mb-4 leading-snug">
                科学の光で、明日の暮らしに灯りを。
              </h1>
              <p className="text-base text-slate-700 leading-relaxed max-w-2xl">
                星灯製薬は、医療用医薬品の研究開発・製造・販売を担う中堅製薬企業として、誠実な臨床研究と確かな品質で患者様の日常生活への復帰を支えています。
              </p>
            </section>

            <section className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 p-5">
                <div className="text-xs text-slate-500">2026年3月期 売上高</div>
                <div className="text-2xl font-bold font-mono-tabular text-slate-900 mt-1">
                  148.2 億円
                </div>
                <div className="text-xs text-slate-600 mt-1">医療用医薬品および外用剤部門が堅調に推移</div>
              </div>
              <div className="bg-white border border-slate-200 p-5">
                <div className="text-xs text-slate-500">重点共同研究プロジェクト</div>
                <div className="text-2xl font-bold font-mono-tabular text-slate-900 mt-1">
                  M.A.T.C.H.
                </div>
                <div className="text-xs text-slate-600 mt-1">聖和医科大学との共同研究（2024年12月〜）</div>
              </div>
              <div className="bg-white border border-slate-200 p-5">
                <div className="text-xs text-slate-500">登録臨床試験参加者</div>
                <div className="text-2xl font-bold font-mono-tabular text-slate-900 mt-1">
                  38 名
                </div>
                <div className="text-xs text-slate-600 mt-1">被験者番号 MP-01〜MP-38（終盤評価中）</div>
              </div>
            </section>

            <section className="bg-white border border-slate-200 p-8 space-y-4">
              <h2 className="text-xl font-bold text-slate-900">
                事業紹介・代表メッセージ：深い喪失を抱えた人が、再び日常へ戻れる医療を目指して
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                心的外傷や大切な人の喪失によって日常を失った方々が、精神的な安定を取り戻し、もう一度社会の中で暮らしていけるようにすること――それが私たちが聖和医科大学と共同で進めている『M.A.T.C.H.』プロジェクトの使命です。
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                治験薬剤『APC-1845』は、心理療法と組み合わせて用いる補助的薬物療法として開発されており、研究開始から約2年を迎える現在、将来的な承認申請と事業化に向けた最終評価を進めています。
              </p>
              <p className="pt-2 text-sm font-semibold text-slate-900">
                経営企画・統括責任者 黒川 朔太郎（社員ID: HS-001）
              </p>
            </section>

            <section className="bg-white border border-slate-200 p-6 space-y-3 text-sm">
              <h2 className="font-bold text-slate-900">年末年始のお客様相談室 休業案内</h2>
              <p className="text-slate-600">
                誠に勝手ながら、2026年12月29日（火）〜2027年1月4日（月）は一般医薬品お問い合わせ窓口を休業いたします。治験・経過観察に関する連絡は各担当窓口へご連絡ください。
              </p>
            </section>
          </>
        )}

        {tab === 'products' && (
          <section className="bg-white border border-slate-200 p-8 space-y-6">
            <h1 className="text-2xl font-bold text-slate-900">医療用・市販医薬品情報</h1>
            <div className="divide-y divide-slate-200 text-sm">
              <div className="py-4">
                <div className="font-bold text-slate-900">APC-1845（治験薬 / M.A.T.C.H. プログラム併用）</div>
                <p className="text-slate-600 mt-1">
                  心理療法と組み合わせて使用する補助的薬物療法候補。単独で記憶を改変する製剤ではなく、心理的介入下における情動安定と記憶再構成の補助を目的として臨床評価を行っています。
                </p>
              </div>
              <div className="py-4">
                <div className="font-bold text-slate-900">ホシアカリ温感貼付剤EX（医療用・一般用外用消炎鎮痛剤）</div>
                <p className="text-slate-600 mt-1">
                  関節痛・腰痛・筋骨格系疼痛の緩和を目的とした経皮吸収製剤。全国の医療機関・薬局にて取り扱い。
                </p>
              </div>
              <div className="py-4">
                <div className="font-bold text-slate-900">リラクゼアイ点眼液 / アレルガード点鼻薬S</div>
                <p className="text-slate-600 mt-1">
                  一般向けOTC医薬品として、眼精疲労ケア・季節性アレルギー症状緩和製品を製造販売しています。
                </p>
              </div>
            </div>
          </section>
        )}

        {tab === 'research' && (
          <section className="bg-white border border-slate-200 p-8 space-y-6">
            <h1 className="text-2xl font-bold text-slate-900">研究開発プロジェクト『M.A.T.C.H.』</h1>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-500">
                    <th className="py-2 px-2">項目</th>
                    <th className="py-2 px-2">内容</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-2 font-semibold">正式名称</td>
                    <td className="py-2.5 px-2 font-mono-tabular">
                      Memory Adaptation and Therapeutic Cognitive Harmonization
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 font-semibold">研究開始・体制</td>
                    <td className="py-2.5 px-2">
                      2024年12月開始 ／ 星灯製薬株式会社 × 聖和医科大学（共同研究）
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 font-semibold">併用治験薬</td>
                    <td className="py-2.5 px-2 font-mono-tabular">
                      APC-1845（心理療法の補助的薬物療法 · 単独書換不可）
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 font-semibold">治験参加規模</td>
                    <td className="py-2.5 px-2 font-mono-tabular">
                      合計 38名（被験者番号 MP-01〜MP-38）
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 font-semibold">治療プログラム実務責任</td>
                    <td className="py-2.5 px-2">氷室 怜司（医師・研究者 / ID: HS-019）</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-3 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">
                研究方針の歩みと成功評価基準（3項目）
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                2024年12月の発足時は苦痛を伴う記憶と向き合う受容支援として始まりましたが、初期段階で生活復帰が困難な患者様が多く見られたことを受け、2025年5月に「記憶に対する認知の再構成と情動安定の支援」へと研究方針を拡張いたしました。
              </p>
              <ol className="list-decimal list-inside space-y-1">
                <li>再構成された記憶が安定して定着していること。</li>
                <li>患者本人が再構成された記憶を受け入れていること。</li>
                <li>日常生活に復帰し、重大な支障なく生活できていること。</li>
              </ol>
              <div className="bg-slate-100 border border-slate-200 p-4 text-xs text-slate-600 font-mono-tabular space-y-1 mt-3">
                <div>経過観察端末接続規定：被験者識別コード（MP-01〜MP-38）および照合トリガー入力が必要</div>
                <div>第1景トリガー書式：[治験薬番号4桁]-[第1景象徴5文字]-[被験者番号2桁]</div>
                <div>※継続経過観察対象（例：MP-04）の記録照合は担当医師・承認ルートに従う</div>
              </div>
            </div>
          </section>
        )}

        {tab === 'news' && (
          <section className="bg-white border border-slate-200 p-8 space-y-4">
            <h1 className="text-2xl font-bold text-slate-900">IR・お知らせ一覧</h1>
            <div className="divide-y divide-slate-200 text-sm">
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年11月18日 · IR・研究</div>
                <h2 className="font-semibold text-slate-900">
                  『M.A.T.C.H.』プロジェクト 2年次最終評価および次段階移行準備のお知らせ
                </h2>
                <p className="text-slate-600">
                  2024年12月より聖和医科大学と進めてまいりました共同研究（38症例）について、治験終盤の総括評価および成果公表の準備を進めております。
                </p>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年07月22日 · 経過報告</div>
                <h2 className="font-semibold text-slate-900">
                  厚生医療安全情報センター（CMSI）承認治験 経過情報更新のお知らせ
                </h2>
                <p className="text-slate-600">
                  承認番号：<span className="font-mono-tabular">CMSI-2026-07-1845</span>（2026年3月に日常生活へ復帰した好事例を含め継続的な経過観察を実施中）
                </p>
                <a
                  href="#/cmsi"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('cmsi');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                >
                  <span>CMSI公開情報ポータル</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年04月20日 · お知らせ</div>
                <h2 className="font-semibold text-slate-900">
                  共同臨床試験 一部参加者の自己都合による参加辞退・離脱について
                </h2>
                <p className="text-slate-600">
                  2026年1月より参加していた被験者（MP-03）が、本人の意思により治験環境から離脱いたしました。強制的な処置等は一切なく、本人の意思を尊重し離脱手続きを行っております。
                </p>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2025年10月 · 訃報</div>
                <h2 className="font-semibold text-slate-900">
                  元・研究企画主任 柊 紗枝氏（ID: HS-004）逝去のお知らせ
                </h2>
                <p className="text-slate-600">
                  M.A.T.C.H.初期構想の立ち上げに尽力し、研究方針に関する議論を経て2025年9月に第一線を退いていた柊紗枝氏が、2025年10月に逝去いたしました。心より哀悼の意を表します。
                </p>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2025年05月 · 研究方針拡張</div>
                <h2 className="font-semibold text-slate-900">
                  『M.A.T.C.H.』心理的介入プロトコル拡張および記憶再構成アプローチ導入のお知らせ
                </h2>
                <p className="text-slate-600">
                  2024年12月の研究開始以降、苦痛な記憶と向き合うだけでは日常復帰に至らない症例が見られたため、患者様の生活安定を最優先とする立場から、心理的介入とAPC-1845の併用による記憶再構成支援へ対象領域を拡張いたしました。
                </p>
              </article>
            </div>
          </section>
        )}

        {tab === 'company' && (
          <section className="bg-white border border-slate-200 p-8 space-y-6 text-sm">
            <h1 className="text-2xl font-bold text-slate-900">会社概要・採用情報</h1>
            <dl className="grid sm:grid-cols-2 gap-4 border-t border-b border-slate-200 py-5">
              <div>
                <dt className="text-xs text-slate-500">商号</dt>
                <dd className="font-semibold mt-0.5">星灯製薬株式会社</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">企業理念</dt>
                <dd className="font-semibold mt-0.5">科学の光で、明日の暮らしに灯りを。</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">主な事業内容</dt>
                <dd className="mt-0.5">医療用医薬品の研究開発、製造、販売</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">共同研究機関</dt>
                <dd className="mt-0.5">聖和医科大学（M.A.T.C.H.プロジェクト）</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">本社所在地</dt>
                <dd className="mt-0.5">〒140-0002 東京都品川区東品川2-X-XX</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">研究拠点</dt>
                <dd className="mt-0.5">埼玉中央研究所（第1〜第4研究棟）</dd>
              </div>
            </dl>
            <div>
              <h2 className="font-bold text-slate-900 mb-2">採用情報（2027年度）</h2>
              <p className="text-slate-600">
                研究開発職、臨床開発モニター（CRA）、MR職、品質保証職の募集要項を順次公開しています。
              </p>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>© 2026 Hoshiakari Pharmaceutical Co., Ltd.</span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShowSource((v) => !v)}
                className="hover:underline font-mono-tabular cursor-pointer"
              >
                {showSource ? 'HTMLソースを閉じる' : 'ページソース (DOM)'}
              </button>
              <a
                href="#/search"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('search');
                }}
                className="text-blue-800 hover:underline"
              >
                KAGAMI検索へ戻る
              </a>
            </div>
          </div>

          {showSource && (
            <pre className="bg-slate-900 text-emerald-300 p-4 text-xs font-mono-tabular overflow-x-auto leading-relaxed">
{`<!-- 
  [INTERNAL_NOTE / M.A.T.C.H. AUDIT]:
  2026-09 記録整合性確認に伴い、故・柊紗枝（HS-004）の未統合私的資料タグ「SAE-MATCH-04」は
  一般公開インデックスから除外済み。経過観察対象 MP-04 の記憶安定性評価を最優先すること。
-->`}
            </pre>
          )}
          <FictionNotice tone="light" />
        </div>
      </footer>
    </div>
  );
}
