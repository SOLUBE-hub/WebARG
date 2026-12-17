import { useState, type FormEvent } from 'react';
import { FileText, ShieldCheck } from 'lucide-react';
import { countUnlockedRaw, resolveVaultExecution } from '../../game/rules';
import type { EndingType, GameProgressState, SiteId, VaultDestination } from '../../game/types';
import { soundEngine } from '../../utils/sound';
import { FictionNotice } from '../FictionNotice';

interface IntranetVaultProps {
  progress: GameProgressState;
  onMergeBundle: () => void;
  onTriggerEnding: (ending: EndingType) => void;
  onNavigate: (site: SiteId) => void;
}

export function IntranetVault({
  progress,
  onMergeBundle,
  onTriggerEnding,
  onNavigate,
}: IntranetVaultProps) {
  const [docTab, setDocTab] = useState<'history' | 'cohort' | 'memo' | 'relay' | 'legacy' | 'menu'>('history');
  const [destination, setDestination] = useState<VaultDestination>('INTERNAL');
  const [overrideCode, setOverrideCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const rawCount = countUnlockedRaw(progress.rawUnlocked);

  const handleMerge = () => {
    soundEngine.playSuccess();
    onMergeBundle();
    setErrorMsg('');
  };

  const handleExecuteDecision = (e: FormEvent) => {
    e.preventDefault();
    const res = resolveVaultExecution(
      progress.rawUnlocked,
      progress.bundleMerged,
      destination,
      overrideCode,
    );
    if (res.status === 'ENDING' && res.ending) {
      if (res.ending === 'NORMAL' || res.ending === 'TRUE') {
        soundEngine.playSuccess();
      } else {
        soundEngine.playFlameOut();
      }
      onTriggerEnding(res.ending);
      return;
    }
    soundEngine.playError();
    setErrorMsg(res.message);
  };

  const tabs: { id: typeof docTab; label: string }[] = [
    { id: 'history', label: '2024_2026_研究方針変更履歴.log' },
    { id: 'cohort', label: '38名治験症例サマリー.csv' },
    { id: 'memo', label: '氷室_黒川_内部協議メモ.txt' },
    { id: 'relay', label: 'OUTBOUND_ARCHIVE_INDEX.csv' },
    { id: 'legacy', label: 'SAE_LEGACY_MEMO.txt' },
    { id: 'menu', label: '研究所厚生施設案内.txt' },
  ];

  return (
    <div className="min-h-screen bg-[#040907] text-slate-200 px-4 sm:px-6 py-8 flex flex-col">
      <div className="flex-1 max-w-5xl w-full mx-auto space-y-6">
        <header className="border border-emerald-700/70 bg-[#071510] p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-emerald-400">
            <span>CORE VAULT · HS-004 ARCHIVE ACCESS</span>
            <span>M.A.T.C.H. FINAL EVALUATION PHASE · 2026-12</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            星灯製薬 CORE VAULT 機密資料保管システム
          </h1>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs font-mono-tabular text-slate-300">
              照合記録：{rawCount} / 4 · パッケージ状態：
              <strong className={progress.bundleMerged ? 'text-emerald-400' : 'text-amber-300'}>
                {progress.bundleMerged ? 'TRUTH_BUNDLE_1845 統合完了' : '未統合'}
              </strong>
            </span>
            <a
              href="#/monitor/MP-04"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('monitor');
              }}
              className="text-xs font-mono-tabular text-slate-400 hover:text-white underline"
            >
              監視端末 MP-04 へ戻る
            </a>
          </div>
        </header>

        <section className="border border-slate-800 bg-[#08100d] p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setDocTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-tabular border cursor-pointer ${
                  docTab === t.id
                    ? 'border-emerald-500 bg-emerald-950/60 text-emerald-200'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          {docTab === 'history' && (
            <pre className="text-xs font-mono-tabular text-slate-300 leading-relaxed overflow-x-auto">
{`[M.A.T.C.H. 研究経過履歴 (2024-12 〜 2026-12)]
2024-12 : 星灯製薬 × 聖和医科大学 共同研究発足。柊紗枝(HS-004)が初期構想に関与。「苦痛を伴う記憶と向き合い日常生活を取り戻す支援」として開始（記憶消去を目的とせず）。
研究経過 : 治験の過程で、心理的介入とAPC-1845の併用による「記憶の再構成」という技術・アプローチへと発展。氷室怜司(HS-019)が治療実務を主導。
2025-09 : 記憶の置き換えや過度な再構成に否定的だった紗枝が研究の第一線を離脱。チームは38症例規模での臨床研究を継続。
2025-10 : 紗枝死去（逝去日・死因は社内一般通知非公開。私用記録・音声資料を残す）。
2025-11 : 柊灯里(MP-04)参加（祖母との喪失感。祖母との記憶中心に介入）。
2026-01 : 佐伯陽翔(MP-03)参加。灯里の経過は良好。
2026-03 : 灯里が日常生活復帰（成功症例評価・継続経過観察）。
2026-04 : 佐伯陽翔（MP-03）は記憶と記録の不一致に気づき、自らの意思で治験環境を離れた。その後、所在は確認されていない。
2026-05 : 兄・佐伯蓮が調査・ネット投稿を開始。
2026-07 : 灯里の記憶に客観記録との不一致が確認され始める。
2026-09 : 内部で記録整合性問題が浮上するも、最終評価・次段階移行準備は進行中。`}
            </pre>
          )}

          {docTab === 'cohort' && (
            <pre className="text-xs font-mono-tabular text-slate-300 leading-relaxed overflow-x-auto">
{`subject_id,name_or_group,entry_month,status,clinical_notes
MP-01,非公開,2025-XX,経過記録維持,症例内訳（成功/継続/離脱の詳細人数）は最終評価待ち
MP-02,非公開,2025-XX,日常復帰,主観記憶と過去メモの差異に関する相談履歴あり
MP-03,佐伯 陽翔,2026-01,2026-04 自発的離脱（所在未確認）,実際の出来事（気温・食事・時系列メモ）と想起内容の不一致を自覚し自らの意思で治験環境を離れた
MP-04,柊 灯里,2025-11,2026-03 日常復帰 / 経過観察中,祖母との幸福な記憶を再構成し精神安定。7月以降記録不一致を確認
MP-05..MP-38,その他登録被験者,2025..2026,個別経過観察中,総計38名。詳細内訳は未確定`}
            </pre>
          )}

          {docTab === 'memo' && (
            <div className="space-y-3 text-sm leading-relaxed text-slate-200">
              <div className="text-xs font-mono-tabular text-emerald-300">
                記録者：HS-019 氷室 怜司 ／ 協議相手：HS-001 黒川 朔太郎（2026年09月14日）
              </div>
              <p>
                <strong>氷室：</strong>
                灯里さん（MP-04）の7月以降の面談で、紗枝さん逝去後のクリスマスなど存在し得ない記憶が定着している点を確認した。佐伯陽翔さん（MP-03）が4月に治験環境を離れた理由も同じだ。……ただ、彼女はあの記憶によって救われ、大学へ戻って笑っている。紗枝さんがかねて危惧していた通り、私たちが良かれと思って導いた安定が本人の選択と言えるのかは今でも胸に引っかかっている。だが、嘘によって救われた人を「救われていない」と否定することが本当に正しい医療なのか、私には断言できない。
              </p>
              <p>
                <strong>黒川：</strong>
                研究上の矛盾と、紗枝さんが残した問いの重さは私も認識している。しかしM.A.T.C.H.がここで止まれば、これから救えたはずの多くの患者への治療提供も、これまで支えてきた現場も失われる。有用性を判断する立場として批判も責任も引き受ける覚悟の上で、記憶の正確さよりも「本人が日常を取り戻した事実」が評価されてよいはずだ――少なくとも、今はそう判断せざるを得ない。
              </p>
            </div>
          )}

          {docTab === 'relay' && (
            <div className="space-y-4">
              <p className="text-xs font-mono-tabular text-emerald-300">
                OUTBOUND ARCHIVE &amp; PERSONAL RECORD INDEX（未統合データ参照表）
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono-tabular">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-400">
                      <th className="py-2 px-2">記録日</th>
                      <th className="py-2 px-2">識別タグ</th>
                      <th className="py-2 px-2">種別</th>
                      <th className="py-2 px-2">備考</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr>
                      <td className="py-2 px-2">2025-10 (移管)</td>
                      <td className="py-2 px-2">HS004_VOICE_CORPUS</td>
                      <td className="py-2 px-2 font-sans">音声・研究資料</td>
                      <td className="py-2 px-2 font-sans">対話AI SAE_v4.2 生成用に社内データベースへ格納</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-2">2026-09-22</td>
                      <td className="py-2 px-2">CMSI_AUDIT_PEND</td>
                      <td className="py-2 px-2 font-sans">規制照会</td>
                      <td className="py-2 px-2 font-sans">最終評価提出前の記録整合性確認中</td>
                    </tr>
                    <tr className="bg-emerald-950/40 text-emerald-200">
                      <td className="py-2 px-2">2025-10 (退避)</td>
                      <td className="py-2 px-2">SAE-MATCH-04</td>
                      <td className="py-2 px-2 font-sans">個人記録退避</td>
                      <td className="py-2 px-2 font-sans">
                        KAGAMI検索未登録の紗枝私的アーカイブ（外部参照タグ：SAE-MATCH-04）
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {docTab === 'legacy' && (
            <div className="space-y-3 text-sm leading-relaxed text-emerald-100">
              <div className="text-xs font-mono-tabular text-emerald-400">
                作成者：HS-004 柊 紗枝（2025年09月 退職時システムメモ）
              </div>
              <p>
                監視端末で照合した4つの観察ログ（RAW_DATA_01〜04）をここで統合すれば、記憶再構成の実態を示す資料パッケージ『TRUTH_BUNDLE_1845』が作成できます。
              </p>
              <p>
                これを外部機関へそのまま提出し、研究の停止と問題公表を行うための標準開示コードは{' '}
                <span className="font-mono-tabular font-bold text-white">TRUTH-REMAINS-1845</span> です。
              </p>
              <p className="text-xs text-emerald-200/85">
                ――ただし、それだけでは「彼女自身のこれから」までは決められません。もし私が別保管した私的記録（タグ：
                <span className="font-mono-tabular font-bold">SAE-MATCH-04</span> / 検索ワード「個人記録」）をKAGAMI検索で見つけられたなら、その中に記したもう一つのコードを入力してください。
              </p>
            </div>
          )}

          {docTab === 'menu' && (
            <pre className="text-xs font-mono-tabular text-slate-400 leading-relaxed overflow-x-auto">
{`【埼玉中央研究所・年末利用案内】
・12/28〜01/03 食堂および一般来客受付は短縮営業。
・経過観察対象者の外来面談は臨床スケジュールに従い通常通り実施。`}
            </pre>
          )}
        </section>

        {/* Final Judgment Console */}
        <section className="border border-slate-800 bg-[#08100d] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <h2 className="text-base font-bold text-white">
              最終判断コンソール（TRUTH_BUNDLE_1845）
            </h2>
            <button
              type="button"
              onClick={handleMerge}
              disabled={progress.bundleMerged}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border cursor-pointer ${
                progress.bundleMerged
                  ? 'border-emerald-700 bg-emerald-950/50 text-emerald-300 cursor-default'
                  : 'border-emerald-500 bg-emerald-500 text-slate-950 hover:bg-emerald-400'
              }`}
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {progress.bundleMerged
                  ? 'TRUTH_BUNDLE_1845 統合完了'
                  : `観察ログを統合 (${rawCount}/4)`}
              </span>
            </button>
          </div>

          <form onSubmit={handleExecuteDecision} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="vault-dest" className="block text-xs font-mono-tabular text-slate-300 mb-1.5">
                  選択方針・提出先
                </label>
                <select
                  id="vault-dest"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value as VaultDestination)}
                  className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#040907] border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                >
                  <option value="INTERNAL">
                    A. 研究・経過観察を継続する（内部承認維持）
                  </option>
                  <option value="EXTERNAL">
                    B. 証拠を外部へ開示・提出する
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="vault-override" className="block text-xs font-mono-tabular text-slate-300 mb-1.5">
                  開示実行コード（方針 B 選択時）
                </label>
                <input
                  id="vault-override"
                  type="text"
                  value={overrideCode}
                  onChange={(e) => setOverrideCode(e.target.value)}
                  placeholder="コードを入力"
                  className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#040706] border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-mono-tabular text-red-400">{errorMsg}</p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                最終判断を実行する
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playFlameOut();
                  onTriggerEnding('BAD');
                }}
                className="px-4 py-2.5 text-xs font-semibold border border-amber-700 bg-amber-950/40 text-amber-200 hover:bg-amber-800 hover:text-white transition-colors cursor-pointer"
              >
                治療の継続を許容する
              </button>
            </div>
          </form>
        </section>
      </div>

      <footer className="max-w-5xl w-full mx-auto pt-6 mt-8 border-t border-slate-900">
        <FictionNotice tone="dark" />
      </footer>
    </div>
  );
}
