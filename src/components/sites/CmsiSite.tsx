import type { SiteId } from '../../game/types';
import { FictionNotice } from '../FictionNotice';

interface CmsiSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function CmsiSite({ onNavigate }: CmsiSiteProps) {
  const companies = [
    ['CMSI-2026-01-1402', '大東京製薬株式会社', 'DT-302（高血圧治療配合錠）', '一般審査第2班', '継続中'],
    ['CMSI-2026-01-1812', '青葉ヘルスケア株式会社', 'AB-118（睡眠障害改善剤）', '一般審査第1班', '承認・継続中'],
    ['CMSI-2026-02-0911', 'さくら医療機器株式会社', 'SK-90（植込み型血糖測定器）', '医療機器審査班', '承認済'],
    ['CMSI-2026-04-2204', '富士見バイオテック株式会社', 'FB-114（抗アレルギー内服液）', '一般審査第1班', '第III相移行'],
    ['CMSI-2026-07-1845', '星灯製薬 × 聖和医科大学', 'APC-1845（M.A.T.C.H. 心理療法併用）', '特別審査第2班', '終盤評価中'],
    ['CMSI-2026-08-4412', '東邦メディカル株式会社', 'TM-77（眼科用洗浄保存液）', '一般審査第2班', '承認済'],
  ];

  return (
    <div className="bg-[#f3f6fa] text-slate-900 min-h-screen flex flex-col">
      <header className="bg-[#1b365d] text-white">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <div className="text-xs text-blue-200 mb-1">
            Center for Medical Safety Information
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            厚生医療安全情報センター（CMSI）
          </h1>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 space-y-8">
        {/* Public Safety Notices & Guidelines */}
        <section className="bg-white border border-slate-300 p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900">医療機関向け通知・医薬品安全性情報</h2>
          <ul className="divide-y divide-slate-200 text-xs sm:text-sm text-slate-700">
            <li className="py-2 flex flex-wrap justify-between gap-2">
              <span>心理療法併用型臨床試験における「記憶再構成」の倫理評価基準に関する指針（通知第84号）</span>
              <span className="font-mono-tabular text-slate-500">2026/10/12</span>
            </li>
            <li className="py-2 flex flex-wrap justify-between gap-2">
              <span>治験参加者の自発的同意撤回および長期経過観察データの整合性監査について</span>
              <span className="font-mono-tabular text-slate-500">2026/09/20</span>
            </li>
            <li className="py-2 flex flex-wrap justify-between gap-2">
              <span>令和8年度冬季 インフルエンザ予防接種副反応疑い報告集計</span>
              <span className="font-mono-tabular text-slate-500">2026/12/11</span>
            </li>
          </ul>
        </section>

        {/* Registry Table */}
        <section className="bg-white border border-slate-300 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">
            公開臨床試験データ・承認実施機関一覧
          </h2>
          <p className="text-xs text-slate-600 mb-4">
            当センター安全性情報データベースに登録された公開対象案件（抜粋）です。
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono-tabular">
              <thead>
                <tr className="border-b-2 border-slate-300 bg-slate-100 text-slate-700">
                  <th className="py-2.5 px-3">承認番号</th>
                  <th className="py-2.5 px-3">実施主体</th>
                  <th className="py-2.5 px-3">治験名称</th>
                  <th className="py-2.5 px-3">審査担当</th>
                  <th className="py-2.5 px-3">ステータス</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {companies.map(([num, corp, code, dept, status]) => (
                  <tr
                    key={num}
                    className={num === 'CMSI-2026-07-1845' ? 'bg-blue-50/70 font-semibold' : ''}
                  >
                    <td className="py-2.5 px-3">{num}</td>
                    <td className="py-2.5 px-3 font-sans">{corp}</td>
                    <td className="py-2.5 px-3">{code}</td>
                    <td className="py-2.5 px-3">{dept}</td>
                    <td className="py-2.5 px-3 font-sans">{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Independent Public Oversight Statistics (38 Participants) */}
        <section className="bg-white border border-slate-300 p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900">
            公開安全評価サマリー：M.A.T.C.H.（APC-1845 併用療法）
          </h2>

          <div className="grid sm:grid-cols-4 gap-3 text-center font-mono-tabular">
            <div className="border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs text-slate-500 font-sans">治験参加者総数</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">38名</div>
              <div className="text-[11px] text-slate-500 mt-0.5">MP-01〜MP-38</div>
            </div>
            <div className="border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs text-slate-500 font-sans">離脱・辞退確認記録</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">MP-03</div>
              <div className="text-[11px] text-slate-500 mt-0.5">2026年4月自発離脱（総内訳は精査中）</div>
            </div>
            <div className="border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs text-slate-500 font-sans">重点経過観察症例</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">MP-04 他</div>
              <div className="text-[11px] text-slate-500 mt-0.5">3月復学・7月以降再確認中</div>
            </div>
            <div className="border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs text-slate-500 font-sans">症例内訳（38名）</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">未確定</div>
              <div className="text-[11px] text-slate-500 mt-0.5">成功・継続・離脱人数は最終評価待ち</div>
            </div>
          </div>

          <div className="text-sm text-slate-700 leading-relaxed border-t border-slate-200 pt-4 space-y-2">
            <p>
              <strong>CMSI審査メモ（独立視点）：</strong> APC-1845は単体で記憶を改変する薬剤ではなく、心理的介入の補助薬として届け出られています。38名の参加者は同一の治療経過をたどったわけではなく、成功・継続・離脱の詳細な症例内訳は現時点で確定していません。
            </p>
            <p className="text-xs text-slate-600">
              実施機関側の広報では「日常復帰した好事例」として案内されていますが、2026年9月の定期資料確認において当センターは「MP-04を含む成功症例の主観記憶と客観記録との整合性」および「4月に自発的に治療環境を離れたMP-03の経緯」について追加説明を求めています。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-300 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 space-y-2">
          <div className="text-xs text-slate-500 flex flex-wrap items-center justify-between gap-3">
            <span>運営：厚生医療安全情報センター（CMSI）安全性情報部</span>
            <div className="flex items-center gap-4">
              <a
                href="#/hoshiakari"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('pharma');
                }}
                className="text-blue-900 hover:underline"
              >
                星灯製薬公式サイト
              </a>
              <a
                href="#/search"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('search');
                }}
                className="text-blue-900 hover:underline"
              >
                KAGAMI検索へ戻る
              </a>
            </div>
          </div>
          <FictionNotice tone="light" />
        </div>
      </footer>
    </div>
  );
}
