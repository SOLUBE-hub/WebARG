import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Search } from 'lucide-react';
import { evaluateSearchQuery, type SearchResultEntry } from '../../game/rules';
import type { SiteId } from '../../game/types';
import { soundEngine } from '../../utils/sound';
import { FictionNotice } from '../FictionNotice';

interface SearchPortalProps {
  searchStarted: boolean;
  onTriggerOpeningSearch: () => void;
  onStartSearch: () => void;
  onNavigate: (site: SiteId) => void;
}

const INTRO_TARGET_QUERY = '星灯製薬 治験';
const INTRO_TYPING_STEPS = [
  '星',
  '星灯',
  '星灯製',
  '星灯製薬',
  '星灯製薬 ',
  '星灯製薬 治',
  '星灯製薬 治験',
];

const GENERAL_TRIAL_RESULTS: SearchResultEntry[] = [
  {
    id: 'res-general-compare',
    title: '【2026年最新】関東圏の治験バイトおすすめ比較・報酬相場まとめ',
    displayUrl: 'https://chiken-hikaku.example.jp/kanto/2026',
    snippet:
      '通院タイプ（1〜3万円）から入院タイプ（3泊4日で8〜12万円前後）まで、一般的な健康食品・ジェネリック医薬品モニターの協力費相場と参加条件を解説。',
    unrelatedNote: '※外部アーカイブページのため現在閲覧できません（410 Gone）',
  },
  {
    id: 'res-rumor-hoshiakari',
    title: '【噂】星灯製薬の特別治験だけ報酬が桁違い（35万〜50万円）って本当？',
    displayUrl: 'https://kagami-q.example.jp/question/184509',
    snippet:
      '普通の治験は1週間で10万円前後なのに、埼玉にある星灯製薬の第4研究棟とかいう所の治験だけやたら高額らしい。詳細が気になる人は「星灯製薬 治験」で調べてみて。',
    suggestedQuery: '星灯製薬 治験',
  },
];

const PUBLIC_RESULTS: SearchResultEntry[] = [
  {
    id: 'res-pharma',
    title: '星灯製薬株式会社 | 公式サイト - 緩和医療と未来の創薬',
    displayUrl: 'https://hoshiakari-pharma.jp/',
    snippet:
      '難治性疼痛および緩和ケア領域に特化した創薬ベンチャー。新薬APC-1845の開発状況、IR情報、2027年度新卒採用情報を掲載しています。',
    targetSite: 'pharma',
  },
  {
    id: 'res-cmsi',
    title: '令和8年度 承認治験機関一覧 - 厚生医療安全情報センター（CMSI）',
    displayUrl: 'https://cmsi-gov-check.org/approved/apc1845',
    snippet:
      '公的第三者審査データベース。星灯製薬株式会社（APC-1845）、青葉ヘルスケア、大東京製薬など指定臨床試験の安全性報告書を公開中。',
    targetSite: 'cmsi',
  },
  {
    id: 'res-filler-1',
    title: '【2026年最新】関東圏の治験バイトおすすめ比較・報酬相場まとめ',
    displayUrl: 'https://chiken-hikaku.example.jp/kanto/2026',
    snippet:
      '通院タイプから入院タイプまで、ジェネリック医薬品や健康食品モニターの協力費相場・参加条件（BMI・喫煙歴）をわかりやすく解説。',
    unrelatedNote: '※外部アーカイブページのため現在閲覧できません（410 Gone）',
  },
  {
    id: 'res-akarin',
    title: 'あかりん＠ゆるふわ治験ライフ | 【神バイト】泊まるだけで35万円!?',
    displayUrl: 'https://akarin-chiken.blog.jp/',
    snippet:
      '前から噂になってた星灯製薬さんの特別治験モニター（APC-1845）行ってきた♡ お部屋はホテルみたいで快適すぎた話！',
    targetSite: 'akarin',
  },
  {
    id: 'res-filler-2',
    title: '星灯製薬株式会社の評判・口コミ・年収（転職会議アーカイブ）',
    displayUrl: 'https://tenshoku-kuchikomi.example.jp/company/88412',
    snippet:
      '品川区東品川の本社は比較的穏やかな社風。ただし第4研究棟の配属スタッフは守秘義務契約が厳しく、社内でも立ち入りが制限されているとの声も。',
    unrelatedNote: '※会員登録が必要なスレッドです（閲覧権限なし）',
  },
  {
    id: 'res-yodaka',
    title: '【高額・闇】星灯製薬 第4研究棟『APC-1845』って実際どうなの？ Part.4',
    displayUrl: 'https://yodaka-bbs.net/thread/1845',
    snippet:
      '09: Matchbox_03 2026/10/18(日) 03:45:11 騙されるな。工作員が沸いてる。俺の弟（佐伯 陽翔、登録番号 MP-03）が10月10日から星灯製薬の第4研究棟に入ったきり帰ってこない。',
    targetSite: 'yodaka',
  },
];

export function SearchPortal({
  searchStarted,
  onTriggerOpeningSearch,
  onStartSearch,
  onNavigate,
}: SearchPortalProps) {
  const [query, setQuery] = useState(searchStarted ? INTRO_TARGET_QUERY : '');
  const [introPhase, setIntroPhase] = useState<'typing' | 'submitting' | 'manual'>('typing');
  const [statusMessage, setStatusMessage] = useState('');
  const [extraResults, setExtraResults] = useState<SearchResultEntry[]>([]);
  const [baseResults, setBaseResults] = useState<SearchResultEntry[]>(PUBLIC_RESULTS);
  const [expandedLeakId, setExpandedLeakId] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);
  const onTriggerOpeningSearchRef = useRef(onTriggerOpeningSearch);

  useEffect(() => {
    onTriggerOpeningSearchRef.current = onTriggerOpeningSearch;
  }, [onTriggerOpeningSearch]);

  const clearIntroTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (searchStarted) {
      clearIntroTimers();
      setQuery((prev) => prev || INTRO_TARGET_QUERY);
      return;
    }

    clearIntroTimers();
    setExtraResults([]);
    setBaseResults(PUBLIC_RESULTS);
    setStatusMessage('');
    setExpandedLeakId(null);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setQuery(INTRO_TARGET_QUERY);
      setIntroPhase('submitting');
      const doneTimer = window.setTimeout(() => {
        onTriggerOpeningSearchRef.current();
      }, 450);
      timersRef.current = [doneTimer];
      return clearIntroTimers;
    }

    setQuery('');
    setIntroPhase('typing');

    const stepDelays = [260, 400, 540, 680, 850, 1000, 1150];
    const scheduled: number[] = [];

    INTRO_TYPING_STEPS.forEach((stepText, idx) => {
      const id = window.setTimeout(() => {
        setQuery(stepText);
        soundEngine.playKeyTap(idx);
      }, stepDelays[idx]);
      scheduled.push(id);
    });

    const submitId = window.setTimeout(() => {
      setIntroPhase('submitting');
      onTriggerOpeningSearchRef.current();
    }, 1450);
    scheduled.push(submitId);

    timersRef.current = scheduled;
    return clearIntroTimers;
  }, [searchStarted]);

  const runSearchQuery = (rawInput: string) => {
    const raw = rawInput.trim();
    if (!raw) return;

    clearIntroTimers();

    const evaluation = evaluateSearchQuery(raw);

    // Direct URL or path match navigates straight to that separate page
    if (evaluation.directSite && evaluation.directSite !== 'search') {
      soundEngine.playClick();
      onStartSearch();
      setStatusMessage('');
      onNavigate(evaluation.directSite);
      return;
    }

    // Initial search moment triggers the full-screen matchlight ignition + Match Girl intro
    if (!searchStarted) {
      setIntroPhase('submitting');
      onTriggerOpeningSearchRef.current();
      return;
    }

    soundEngine.playClick();
    onStartSearch();

    setExtraResults(evaluation.extraResults);
    setBaseResults(
      evaluation.useGeneralTrialResults
        ? [
            ...GENERAL_TRIAL_RESULTS,
            ...PUBLIC_RESULTS.filter((r) => r.id !== 'res-filler-1'),
          ]
        : PUBLIC_RESULTS,
    );
    setExpandedLeakId(null);
    setStatusMessage(evaluation.statusMessage);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    runSearchQuery(query);
  };

  const handleSkipIntro = () => {
    clearIntroTimers();
    setQuery(INTRO_TARGET_QUERY);
    setIntroPhase('submitting');
    onTriggerOpeningSearchRef.current();
  };

  /* 1. OPENING SEARCH SEQUENCE: Protagonist types "星灯製薬 治験" and submits */
  if (!searchStarted) {
    return (
      <div
        data-search-intro={introPhase}
        className="min-h-screen bg-white text-slate-900 flex flex-col"
      >
        <header className="border-b border-slate-200 bg-slate-50/70">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
            <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
              KAGAMI SEARCH
            </span>
            <span className="text-xs font-mono-tabular text-slate-500 whitespace-nowrap">
              2026年12月31日 · Esc 一時停止
            </span>
          </div>
        </header>

        <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 py-16 flex flex-col justify-center items-center text-center space-y-8">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              KAGAMI SEARCH
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {introPhase === 'submitting'
                ? '「星灯製薬 治験」で検索しています……'
                : introPhase === 'manual'
                ? '調べたいキーワードを入力して検索してください。'
                : '友人から聞いた高額治験の噂を確かめるため、検索欄にキーワードを打ち込む――'}
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
          >
            <label htmlFor="kagami-search-input" className="sr-only">
              検索キーワードまたはURLを入力
            </label>
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="kagami-search-input"
                type="text"
                value={query}
                onFocus={() => {
                  if (introPhase === 'typing') {
                    clearIntroTimers();
                    setIntroPhase('manual');
                  }
                }}
                onChange={(e) => {
                  clearIntroTimers();
                  setIntroPhase('manual');
                  setQuery(e.target.value);
                }}
                placeholder="キーワードを入力"
                className={`w-full pl-10 pr-4 py-3 text-sm sm:text-base bg-white border rounded-full text-slate-900 focus:outline-none transition-colors ${
                  introPhase === 'typing' || introPhase === 'submitting'
                    ? 'border-blue-700 ring-2 ring-blue-100'
                    : 'border-slate-300 focus:border-blue-700'
                }`}
              />
            </div>
            <button
              type="submit"
              className={`px-6 py-3 text-sm font-semibold rounded-full whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                introPhase === 'submitting'
                  ? 'bg-blue-700 text-white scale-[0.98]'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              検索
            </button>
          </form>

          <div>
            <button
              type="button"
              onClick={handleSkipIntro}
              className="text-xs text-slate-500 hover:text-slate-900 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              今すぐ検索を実行
            </button>
          </div>
        </main>

        <footer className="border-t border-slate-200 bg-slate-50/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 space-y-2">
            <div className="text-xs text-slate-500 flex flex-wrap gap-4">
              <span>日本 · 東京</span>
              <span>プライバシー</span>
              <span>利用規約</span>
            </div>
            <FictionNotice tone="light" />
          </div>
        </footer>
      </div>
    );
  }

  /* 2. SEARCH RESULTS VIEW */
  const displayList =
    extraResults.length > 0 ? [...extraResults, ...baseResults] : baseResults;

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Realistic Minimalist Search Header */}
      <header className="border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              setExtraResults([]);
              setBaseResults(PUBLIC_RESULTS);
              setStatusMessage('');
              setQuery('星灯製薬 治験');
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            KAGAMI SEARCH
          </a>

          <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
            <label htmlFor="kagami-search-input" className="sr-only">
              検索キーワードまたはURLを入力
            </label>
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="kagami-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="キーワードまたはURLを入力"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-full text-slate-900 focus:outline-none focus:border-blue-700"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium bg-slate-900 text-white rounded-full hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              検索
            </button>
          </form>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">

        <div className="text-xs text-slate-500 font-mono-tabular">
          {statusMessage || '約 1,420 件の検索結果（0.28 秒）'}
        </div>

        <div className="space-y-7">
          {displayList.map((item) => (
            <article key={item.id} className="max-w-2xl space-y-1">
              <div className="text-xs text-slate-500 font-mono-tabular truncate">
                {item.displayUrl}
              </div>
              {item.targetSite ? (
                <h2>
                  <a
                    href={item.displayUrl}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.targetSite!);
                    }}
                    className="text-lg font-medium text-blue-800 hover:underline cursor-pointer"
                  >
                    {item.title}
                  </a>
                </h2>
              ) : item.suggestedQuery ? (
                <h2>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery(item.suggestedQuery!);
                      runSearchQuery(item.suggestedQuery!);
                    }}
                    className="text-left text-lg font-medium text-blue-800 hover:underline cursor-pointer"
                  >
                    {item.title}
                  </button>
                </h2>
              ) : item.cachedLeakText ? (
                <h2>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedLeakId((prev) => (prev === item.id ? null : item.id))
                    }
                    className="text-left text-lg font-medium text-cyan-800 hover:underline cursor-pointer"
                  >
                    {item.title}
                  </button>
                </h2>
              ) : (
                <h2 className="text-lg font-medium text-slate-700">{item.title}</h2>
              )}
              <p className="text-sm text-slate-600 leading-relaxed">{item.snippet}</p>
              {item.unrelatedNote && (
                <p className="text-xs text-slate-400">{item.unrelatedNote}</p>
              )}
              {item.cachedLeakText && expandedLeakId === item.id && (
                <pre className="mt-3 p-4 bg-slate-950 border border-cyan-800 text-cyan-100 text-xs font-mono-tabular whitespace-pre-wrap leading-relaxed">
                  {item.cachedLeakText}
                </pre>
              )}
            </article>
          ))}
        </div>

        {/* Unrelated Footer Noise */}
        <footer className="border-t border-slate-200 pt-6 mt-12 space-y-2">
          <div className="text-xs text-slate-500 flex flex-wrap gap-4">
            <span>日本 · 東京</span>
            <span>プライバシー</span>
            <span>利用規約</span>
            <span>広告掲載について</span>
          </div>
          <FictionNotice tone="light" />
        </footer>
      </main>
    </div>
  );
}
