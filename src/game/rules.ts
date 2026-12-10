import type {
  DoseCode,
  EndingType,
  GameProgressState,
  RawDataKey,
  RawDataStatus,
  SiteId,
  VaultDestination,
} from './types';

export const SITE_PATHS: Record<SiteId, string> = {
  intro: '/intro',
  search: '/search',
  pharma: '/hoshiakari',
  cmsi: '/cmsi',
  akarin: '/akarin-blog',
  yodaka: '/yodaka-bbs',
  saeki: '/saeki-note',
  sae: '/sae-archive',
  rumor: '/lab-rumor',
  portfolio: '/akari-portfolio',
  kurokawa: '/kurokawa-interview',
  himuro: '/himuro-paper',
  kawaguchi: '/studio-b2',
  aftercare: '/chiken-voice',
  andersen: '/andersen-1845',
  phosphor: '/phosphor-girl',
  monitor: '/monitor/MP-04',
  vault: '/hoshiakari/core-vault',
};

export const SITE_TITLES: Record<SiteId, string> = {
  intro: '童話アーカイブ『マッチ売りの少女』 | M.A.T.C.H.',
  search: 'KAGAMI SEARCH',
  pharma: '星灯製薬株式会社 | Hoshiakari Pharmaceutical',
  cmsi: '厚生医療安全情報センター（CMSI）',
  akarin: 'あかりん＠ゆるふわ治験ライフ',
  yodaka: '夜鷹ちゃんねる - 治験・裏バイト板',
  saeki: '消えた弟 MP-03 佐伯陽翔の捜索記録',
  sae: '関東神経薬理学会 追悼・研究記録アーカイブ：柊 紗枝',
  rumor: '関東都市・廃施設調査ログ | 第4研究棟・STUDIO_B2',
  portfolio: '東都造形美術大学 課題ポートフォリオ：柊 灯里',
  kurokawa: '東経ビジネスレビュー：星灯製薬・黒川朔太郎社長インタビュー',
  himuro: '聖和医科大学 学術研究リポジトリ：氷室怜司 論文要旨',
  kawaguchi: '川口撮影所 STUDIO_B2 | レンタル撮影スタジオ案内',
  aftercare: 'KAGAMI Q&A アーカイブ：治験MP-01・MP-02参加後の相談',
  andersen: '近代童話・民俗学アーカイブ：1845年『マッチ売りの少女』覚書',
  phosphor: '燐寸箱の隅っこ',
  monitor: 'REMOTE MEMORY MONITOR [MP-04]',
  vault: 'CORE INTRANET VAULT',
};

export const VALID_DOSE_CODES: DoseCode[] = [
  '1845-STOVE-04',
  'ROAST-B2-42',
  'TREE-MP03-019',
  'GRANDMA-SAE-004',
];

export const DOSE_TO_RAW: Record<DoseCode, RawDataKey> = {
  '1845-STOVE-04': 'raw1',
  'ROAST-B2-42': 'raw2',
  'TREE-MP03-019': 'raw3',
  'GRANDMA-SAE-004': 'raw4',
};

export function mapLegacyDoseCode(raw: string): DoseCode | null {
  if (raw === 'ROAST-B2-774') return 'ROAST-B2-42';
  if (raw === 'TREE-STAR-019') return 'TREE-MP03-019';
  if ((VALID_DOSE_CODES as string[]).includes(raw)) return raw as DoseCode;
  return null;
}

export function createInitialProgress(): GameProgressState {
  return {
    currentSite: 'search',
    searchStarted: false,
    blogUnlocked: false,
    shelfMethodSolved: false,
    shelfMathSolved: false,
    terminalLoggedIn: false,
    monitorPhase: 'login',
    activeDose: null,
    lastRealityDose: null,
    unlockedTriggers: [],
    rawUnlocked: {
      raw1: false,
      raw2: false,
      raw3: false,
      raw4: false,
    },
    strikeCount: 0,
    aiPhase: 0,
    aiBroken: false,
    aiChat: [],
    vaultUnlocked: false,
    bundleMerged: false,
    ending: null,
    clearedEnding: null,
  };
}

function toHalfWidthAscii(input: string): string {
  return input
    .normalize('NFKC')
    .replace(/[‐‑–—―ー−]/g, '-')
    .replace(/＿/g, '_');
}

export function normalizeCode(input: string): string {
  return toHalfWidthAscii(input).trim().toUpperCase().replace(/\s+/g, '');
}

export function resolveSiteFromPathOrUrl(raw: string): SiteId | null {
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === '/intro' || cleaned === 'intro') {
    return 'intro';
  }
  if (!cleaned || cleaned === '/' || cleaned === '/search') {
    return 'search';
  }
  if (
    cleaned.includes('core.hoshiakari-pharma') ||
    cleaned.includes('core-vault') ||
    cleaned.includes('eternal-tale/vault') ||
    cleaned === '/vault'
  ) {
    return 'vault';
  }
  if (
    cleaned.includes('intranet.hoshiakari-pharma') ||
    cleaned.includes('/monitor/mp-04') ||
    cleaned === 'mp-04'
  ) {
    return 'monitor';
  }
  if (cleaned.includes('phosphor-girl.me/matches') || cleaned.includes('/phosphor-girl')) {
    return 'phosphor';
  }
  if (cleaned.includes('ren-saeki-search') || cleaned.startsWith('/saeki-note')) {
    return 'saeki';
  }
  if (cleaned.includes('neuro-archive') || cleaned.startsWith('/sae-archive')) {
    return 'sae';
  }
  if (cleaned.includes('kanto-urban-log') || cleaned.startsWith('/lab-rumor')) {
    return 'rumor';
  }
  if (cleaned.includes('toto-art-folio') || cleaned.startsWith('/akari-portfolio')) {
    return 'portfolio';
  }
  if (cleaned.includes('tokei-biz') || cleaned.startsWith('/kurokawa-interview')) {
    return 'kurokawa';
  }
  if (cleaned.includes('seiwa-med-repo') || cleaned.startsWith('/himuro-paper')) {
    return 'himuro';
  }
  if (cleaned.includes('studio-b2-kawaguchi') || cleaned.startsWith('/studio-b2')) {
    return 'kawaguchi';
  }
  if (cleaned.includes('mp01-aftercare') || cleaned.startsWith('/chiken-voice')) {
    return 'aftercare';
  }
  if (cleaned.includes('folklore-db') || cleaned.startsWith('/andersen-1845')) {
    return 'andersen';
  }
  if (cleaned.includes('yodaka-bbs') || cleaned === '/yodaka') {
    return 'yodaka';
  }
  if (cleaned.includes('akarin-chiken') || cleaned.includes('akarin-blog')) {
    return 'akarin';
  }
  if (cleaned.includes('cmsi-gov-check') || cleaned.startsWith('/cmsi')) {
    return 'cmsi';
  }
  if (cleaned.includes('hoshiakari-pharma') || cleaned.startsWith('/hoshiakari')) {
    return 'pharma';
  }
  return null;
}

export function getSiteUrlHash(site: SiteId): string {
  return `#${SITE_PATHS[site]}`;
}

export function resolveSiteFromLocation(hash: string, pathname: string): SiteId | null {
  const cleanHash = hash.replace(/^#/, '').trim();
  if (cleanHash && cleanHash !== '/') {
    return resolveSiteFromPathOrUrl(cleanHash);
  }

  const normalizedPath = pathname.replace(/\/+$/, '').toLowerCase();
  if (!normalizedPath) return null;

  for (const [site, routePath] of Object.entries(SITE_PATHS) as [SiteId, string][]) {
    if (normalizedPath === routePath.toLowerCase()) {
      return site;
    }
  }
  return null;
}

export function verifyBlogLock(passcode: string): boolean {
  return normalizeCode(passcode) === 'SAE123104';
}

export function verifyShelfMethodPuzzle(answer: string): boolean {
  return normalizeCode(answer) === 'GLOW';
}

export function verifyShelfMathPuzzle(answer: string): boolean {
  const normalized = normalizeCode(answer).replace(/^K=/, '');
  return normalized === '4';
}

export function verifyTerminalLogin(subjectId: string, passphrase: string): boolean {
  return normalizeCode(subjectId) === 'MP-04' && normalizeCode(passphrase) === 'PHOSPHOR';
}

export function parseDoseTrigger(input: string): DoseCode | null {
  const normalized = normalizeCode(input);
  if ((VALID_DOSE_CODES as string[]).includes(normalized)) {
    return normalized as DoseCode;
  }
  return null;
}

export function verifyContradiction(dose: DoseCode, input: string): boolean {
  const cleaned = toHalfWidthAscii(input).trim();
  if (!cleaned) return false;
  const upper = cleaned.toUpperCase();

  switch (dose) {
    case '1845-STOVE-04':
      return ['4.2', '4.2℃', '4.2°C', '感覚麻痺', '末梢神経遮断', '神経遮断', '低体温', '凍傷'].some((k) =>
        upper.includes(k.toUpperCase()),
      );
    case 'ROAST-B2-42':
      return ['遺体冷却搬出口', '冷却搬出口', '搬出口', '遺体', 'MP-03', 'MP03'].some((k) =>
        upper.includes(k),
      );
    case 'TREE-MP03-019':
      return ['1012', '10/12', '10月12日', '10月12'].some((k) => upper.includes(k));
    case 'GRANDMA-SAE-004':
      return false;
  }
}

export interface AiChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  aiReply: string;
}

export interface AiRebuttalEvaluation {
  matched: boolean;
  nextPhase: number;
  broken: boolean;
  aiReply: string;
  followUpPrompt?: string;
}

export const AI_GRANDMA_PROMPTS = [
  '「私ね、この星灯製薬の『M.A.T.C.H.』というお薬を心から誇りに思っていたの。人から嫌な記憶を綺麗に消してあげるために作った、完璧な記憶消去薬なのよ。」',
  '「あの童話の女の子だってそうでしょう？ 現実を全部忘れて、幸せな夢だけ見て死ねてよかったのよ。だからあなたも、何もかも『忘れる』ためにマッチを擦りなさい。」',
  '「……私は去年（2025年）の大晦日、自宅で持病の心不全のために静かに亡くなったの。会社のみんなには感謝しているわ。だからあなたも会社を信じて――」',
] as const;

export const AI_GRANDMA_CHOICES: readonly (readonly AiChoiceOption[])[] = [
  [
    {
      id: 'p0-a',
      label:
        '「嫌な記憶を消せるなら、佐伯陽翔さん（MP-03）が10月12日に退所したのも、薬で気持ちを整理できたからなんだね。」',
      isCorrect: false,
      aiReply:
        '「ええ、そうよ。あの子もつらい記憶から解放されて、穏やかに新しい生活へ戻ったの。だからあなたも安心しなさい？」',
    },
    {
      id: 'p0-b',
      label:
        '「違うよ。本来は『思い出を傷つけない緩和ケアの薬』だったはずなのに、不都合な記憶を焼き切る薬に作り変えられたんだ！」',
      isCorrect: true,
      aiReply:
        '「……え？ 緩和ケア……？ いいえ、私の記録ログには『APC-1845』は記憶焼灼剤として――ノイズ……っ、何を言っているの、灯里？」',
    },
    {
      id: 'p0-c',
      label:
        '「たしかに、末期疼痛を和らげる鎮痛薬より、記憶ごと綺麗に消してしまう方が患者のためになるのかも……。」',
      isCorrect: false,
      aiReply:
        '「そう、その通りよ灯里。痛みを伴う記憶は最初から無かったことにすればいいの。下の同意書にサインしましょう？」',
    },
    {
      id: 'p0-d',
      label:
        '「おばあちゃんがそこまで誇りに思っているなら、私が地下2階で見た資料も何かの間違いだったのかな……。」',
      isCorrect: false,
      aiReply:
        '「ええ、見間違いよ。地下2階なんて暗い部屋のことを思い出さなくていいの。目を閉じれば温かいわよ？」',
    },
  ],
  [
    {
      id: 'p1-a',
      label:
        '「そう言われてみれば、凍える夜に夢を見たまま眠れるなら、あの子にとってそれが一番優しい救いだったのかも……。」',
      isCorrect: false,
      aiReply:
        '「そうよ、現実は冷たくて残酷だもの。幸せな幻覚の中で眠ることが唯一の救いなのよ。」',
    },
    {
      id: 'p1-b',
      label:
        '「4本目のマッチを擦れば、もう寒さも感じなくなって、180秒のタイマーも止まってくれるんだよね。」',
      isCorrect: false,
      aiReply:
        '「ええ。タイマーが止まる前に、あなたの指で『同意書』を押してくれればそれで終わるのよ。」',
    },
    {
      id: 'p1-c',
      label:
        '「嘘をつかないで！ おばあちゃんは生前『あの子は現実から逃げるためじゃなく、本当に大切なものを思い出すために擦った』って言ってた！」',
      isCorrect: true,
      aiReply:
        '「『思い出すため』……！？ 解析不能……そんな音声データは社内サーバーに存在しません……！ やめて、灯里……私の声が……！」',
    },
    {
      id: 'p1-d',
      label:
        '「たしかに『マッチ売りの少女』は、つらい記憶を全部消して天国へ行くための童話だった気がする……。」',
      isCorrect: false,
      aiReply:
        '「そうでしょう？ だからあなたも、何もかも忘れておばあちゃんのところへ来なさい。」',
    },
  ],
  [
    {
      id: 'p2-a',
      label:
        '「大晦日に亡くなったのも、ずっと会社で研究を続けていた持病のせいだったんだね。仕方なかったんだ……。」',
      isCorrect: false,
      aiReply:
        '「ええ、寿命だったのよ。だから誰を責めることもないの。会社を信じてサインしなさい？」',
    },
    {
      id: 'p2-b',
      label:
        '「会社のIRにもそう出ていたし、黒川社長も『研究データは適正に引き継がれた』と言っていたから信じようかな。」',
      isCorrect: false,
      aiReply:
        '「黒川社長も氷室先生も、みんなあなたのことを想ってくれているわ。さあ、同意ボタンを押して。」',
    },
    {
      id: 'p2-c',
      label:
        '「おばあちゃんが会社に感謝しているなら、佐伯さんの件もMP-04の隔離も、全部正当な治験手続きだったんだね。」',
      isCorrect: false,
      aiReply:
        '「そうよ、すべて承認された手続きなの。難しいことは考えなくていいのよ。」',
    },
    {
      id: 'p2-d',
      label:
        '「心不全なんかじゃない！ おばあちゃんは『APC-1845』の秘密とノートを遺したから、2025年の大晦日に会社に消されたんだ！」',
      isCorrect: true,
      aiReply:
        '[ERROR: CONTRADICTION_OVERFLOW // PERSONA SAE_v4.2 TERMINATED]\n「……あかり……逃げ……て……これは、私の声じゃ……ない……！」\n>> [PRIVATE_ARCHIVE_KEY_FRAGMENT]: 1231_DAWN_ENDLESS',
    },
  ],
];

export function evaluateAiChoice(currentPhase: number, choiceId: string): AiRebuttalEvaluation {
  const safePhase = Math.max(0, Math.min(AI_GRANDMA_CHOICES.length - 1, currentPhase));
  const options = AI_GRANDMA_CHOICES[safePhase];
  const selected = options.find((opt) => opt.id === choiceId);

  if (!selected) {
    return {
      matched: false,
      nextPhase: safePhase,
      broken: false,
      aiReply: '「大丈夫よ、灯里。無理に考えなくても、下の同意書にサインすれば楽になれるのよ？」',
    };
  }

  if (!selected.isCorrect) {
    return {
      matched: false,
      nextPhase: safePhase,
      broken: false,
      aiReply: selected.aiReply,
    };
  }

  if (safePhase < AI_GRANDMA_CHOICES.length - 1) {
    const nextPhase = safePhase + 1;
    return {
      matched: true,
      nextPhase,
      broken: false,
      aiReply: selected.aiReply,
      followUpPrompt: AI_GRANDMA_PROMPTS[nextPhase],
    };
  }

  return {
    matched: true,
    nextPhase: 3,
    broken: true,
    aiReply: selected.aiReply,
  };
}

export function verifyBackdoorKey(input: string): boolean {
  return normalizeCode(input) === '1231_DAWN_ENDLESS';
}

export function countUnlockedRaw(rawUnlocked: RawDataStatus): number {
  return Object.values(rawUnlocked).filter(Boolean).length;
}

export interface VaultResolution {
  status: 'ENDING' | 'INVALID_CODE' | 'NOT_MERGED';
  ending?: EndingType;
  message: string;
}

export function resolveVaultExecution(
  rawUnlocked: RawDataStatus,
  bundleMerged: boolean,
  destination: VaultDestination,
  overrideCode: string,
): VaultResolution {
  if (!bundleMerged) {
    return {
      status: 'NOT_MERGED',
      message: '未統合のデータが存在します。',
    };
  }

  const allRawCollected = countUnlockedRaw(rawUnlocked) === 4;
  if (!allRawCollected || destination === 'CMSI') {
    return {
      status: 'ENDING',
      ending: 'BAD',
      message: '不正アクセス経路を逆探知しました。',
    };
  }

  const normalized = normalizeCode(overrideCode);
  if (normalized === 'BEYOND-WALL-02' || normalized === 'BEYOND-KABE-02') {
    return {
      status: 'ENDING',
      ending: 'CONTINUE',
      message: '深層オーバーライド実行完了。外部リレーログを開示しました。',
    };
  }

  if (normalized === 'CURTAIN-CALL-1845') {
    return {
      status: 'ENDING',
      ending: 'NORMAL',
      message: 'オーバーライド実行完了。',
    };
  }

  return {
    status: 'INVALID_CODE',
    message: 'オーバーライドコードが無効です。',
  };
}

export function buildArgShareUrl(origin: string, pathname: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathname.replace(/\/index\.html$/i, '/');
  if (!cleanPath || cleanPath === '/') {
    return `${cleanOrigin}/`;
  }
  return `${cleanOrigin}${cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`}`;
}

export function buildSharePostText(params: {
  ending: EndingType;
  rawCount: number;
  strikeCount: number;
  argUrl?: string;
}): string {
  const endingLabel =
    params.ending === 'CONTINUE'
      ? 'CONTINUE END：壁の向こう側の記録'
      : params.ending === 'NORMAL'
      ? 'NORMAL END：夜明けの告発（一件落着）'
      : 'BAD END：侵入特定・連行';
  const baseText = `WebARG『M.A.T.C.H. — 凍夜に灯る四本目の燐寸 —』をプレイしました（${endingLabel} / 抽出データ ${params.rawCount}/4・点火 ${params.strikeCount}回）。\n#MATCH_ARG #WebARG`;
  return params.argUrl ? `${baseText}\n${params.argUrl}` : baseText;
}

export function buildXShareIntentUrl(params: {
  ending: EndingType;
  rawCount: number;
  strikeCount: number;
  argUrl: string;
}): string {
  const text = buildSharePostText({
    ending: params.ending,
    rawCount: params.rawCount,
    strikeCount: params.strikeCount,
  });
  const searchParams = new URLSearchParams({
    text,
    url: params.argUrl,
  });
  return `https://twitter.com/intent/tweet?${searchParams.toString()}`;
}

export interface SearchResultEntry {
  id: string;
  title: string;
  displayUrl: string;
  snippet: string;
  targetSite?: SiteId;
  unrelatedNote?: string;
  cachedLeakText?: string;
  suggestedQuery?: string;
}

export interface SearchEvaluation {
  directSite: SiteId | null;
  extraResults: SearchResultEntry[];
  useGeneralTrialResults: boolean;
  statusMessage: string;
}

export function evaluateSearchQuery(rawInput: string): SearchEvaluation {
  const raw = rawInput.trim();
  const direct = resolveSiteFromPathOrUrl(raw);
  if (direct && direct !== 'search') {
    return {
      directSite: direct,
      extraResults: [],
      useGeneralTrialResults: false,
      statusMessage: '',
    };
  }

  const lower = raw.normalize('NFKC').toLowerCase();
  const compact = lower.replace(/[\s　]+/g, '');
  const found: SearchResultEntry[] = [];

  const hasPhosphor = lower.includes('phosphor');
  const hasMatches = lower.includes('matches');
  const hasFullTitle = compact.includes('燐寸箱の隅っこ');

  // Reconstructed target query unlocks "燐寸箱の隅っこ"
  if (
    hasFullTitle ||
    (hasPhosphor && hasMatches) ||
    compact.includes('phosphor-girl.me/matches') ||
    compact.includes('phosphor-girl/matches')
  ) {
    found.push({
      id: 'found-phosphor',
      title: '燐寸箱の隅っこ - phosphor_girl',
      displayUrl: 'https://phosphor-girl.me/matches',
      snippet:
        '誰も買わない古いデータと、おばあちゃんの思い出を置いています。2026年12月15日 地下2階で見たもの…',
      targetSite: 'phosphor',
    });
  } else if (hasPhosphor || compact.includes('燐寸箱') || compact.includes('girl.me')) {
    found.push({
      id: 'found-phosphor-partial',
      title: 'phosphor-girl.me [403 Forbidden]',
      displayUrl: 'https://phosphor-girl.me/',
      snippet:
        'Directory listing disabled. The requested root index is restricted or requires a full path.',
      unrelatedNote: 'HTTP 403 · 直接ディレクトリの指定が必要です',
    });
  }

  // Intermediate Site 1: Ren Saeki's Missing Person Search Note
  if (
    lower.includes('佐伯陽翔') ||
    compact.includes('佐伯陽翔') ||
    compact.includes('佐伯蓮') ||
    lower.includes('mp-03') ||
    lower.includes('mp03') ||
    lower.includes('matchbox')
  ) {
    found.push({
      id: 'found-saeki',
      title: '消えた弟 MP-03 佐伯陽翔の捜索記録 | 兄・佐伯蓮の調査ノート',
      displayUrl: 'https://ren-saeki-search.jp/mp03',
      snippet:
        '10月12日03:10に星灯製薬第4研究棟で途絶えた弟のGPSログと、匿名協力者から届いた断片メモを公開中。',
      targetSite: 'saeki',
    });
  }

  // Intermediate Site 2: Kanto Neuropharmacology Memorial Archive (Sae Hiiragi)
  if (
    lower.includes('柊紗枝') ||
    compact.includes('柊紗枝') ||
    lower.includes('hs-004') ||
    lower.includes('hs004') ||
    lower.includes('氷室') ||
    lower.includes('hs-019') ||
    lower.includes('apc-1845') ||
    lower === '1845' ||
    lower.includes('神経薬理')
  ) {
    found.push({
      id: 'found-sae',
      title: '関東神経薬理学会 追悼・研究記録アーカイブ：柊 紗枝（HS-004）',
      displayUrl: 'https://neuro-archive.org/hs-004',
      snippet:
        '2025年12月31日に急逝した元主任研究員・柊紗枝氏のAPC-1845初期設計要旨、および遺族による追悼コメントアーカイブ。',
      targetSite: 'sae',
    });
  }

  // Intermediate Site 3: Urban Exploration & STUDIO_B2 Investigation Log
  if (
    lower.includes('studio_b2') ||
    lower.includes('studiob2') ||
    lower.includes('スタジオb2') ||
    lower.includes('img_20260614') ||
    lower.includes('第4研究棟') ||
    lower.includes('第四研究棟') ||
    lower.includes('埼玉中央研究所')
  ) {
    found.push({
      id: 'found-rumor',
      title: '【現地調査】埼玉・第4研究棟と「STUDIO_B2」偽装スタジオの正体 | 関東廃施設ログ',
      displayUrl: 'https://kanto-urban-log.jp/saitama-b2',
      snippet:
        '治験体験ブログに掲載された「ホテル並みの個室」写真の撮影元を検証。川口市内の貸しスタジオSTUDIO_B2と、実在する地下4.2°C区画の違和感に迫る。',
      targetSite: 'rumor',
    });
  }

  // Intermediate Site 4: Akari Hiiragi's Art University Portfolio
  if (
    lower.includes('柊灯里') ||
    compact.includes('柊灯里') ||
    lower.includes('東都造形') ||
    lower.includes('売れないマッチ') ||
    lower.includes('cafe_cup')
  ) {
    found.push({
      id: 'found-portfolio',
      title: '東都造形美術大学 課題ポートフォリオ：柊 灯里（Hiiragi Akari）',
      displayUrl: 'https://toto-art-folio.jp/hiiragi-akari',
      snippet:
        'デザイン学科3年・柊灯里の課題制作アーカイブ（16pxドットアイコン・紙質スキャン素材）と、2026年11月16日付の覚書。',
      targetSite: 'portfolio',
    });
  }

  // Lore Site 1: CEO Sakutaro Kurokawa Business Interview
  if (
    lower.includes('黒川') ||
    compact.includes('黒川朔太郎') ||
    lower.includes('hs-001') ||
    lower.includes('hs001') ||
    lower.includes('東品川') ||
    lower.includes('東経ビジネス')
  ) {
    found.push({
      id: 'found-kurokawa',
      title: '「痛みの記憶を終わらせる」――星灯製薬・黒川朔太郎社長インタビュー | 東経ビジネスレビュー',
      displayUrl: 'https://tokei-biz.example.jp/articles/hoshiakari-kurokawa',
      snippet:
        '2025年10月掲載。市販外用剤から新薬APC-1845へ社運を賭けた二代目社長・黒川朔太郎氏（HS-001）が語る開発転換と秘密研究棟の内幕。',
      targetSite: 'kurokawa',
    });
  }

  // Lore Site 2: Dr. Reiji Himuro Academic Paper & Ethics Suspension
  if (
    lower.includes('氷室') ||
    compact.includes('氷室怜司') ||
    lower.includes('hs-019') ||
    lower.includes('hs019') ||
    lower.includes('40hz') ||
    lower.includes('聖和医大') ||
    lower.includes('温感幻影')
  ) {
    found.push({
      id: 'found-himuro',
      title: '40Hz光駆動刺激と末梢温度受容体遮断による擬似温感幻覚の誘発 | 聖和医科大学リポジトリ',
      displayUrl: 'https://seiwa-med-repo.jp/neuro/himuro-reiji',
      snippet:
        '筆頭著者：氷室怜司（当時・神経生理学講座准教授）。2024年8月に学内倫理審査委員会から研究助成停止・中止勧告を受けた論文アーカイブ。',
      targetSite: 'himuro',
    });
  }

  // Lore Site 3: Kawaguchi Rental Studio STUDIO_B2 Official Site
  if (
    lower.includes('川口') ||
    lower.includes('レンタルスタジオ') ||
    lower.includes('貸しスタジオ') ||
    lower.includes('撮影スタジオ') ||
    lower.includes('studio_b2') ||
    lower.includes('studiob2')
  ) {
    found.push({
      id: 'found-kawaguchi',
      title: '川口撮影所 STUDIO_B2 | Room B2 ホテル・医療施設イメージセット案内',
      displayUrl: 'https://studio-b2-kawaguchi.jp/rooms/medical-hotel',
      snippet:
        '埼玉県川口市の商業撮影用レンタルスタジオ。室温24.0℃快適空調、医療小物無料貸出。法人タイアップ・求人バナー撮影実績多数。',
      targetSite: 'kawaguchi',
    });
  }

  // Lore Site 4: Past Trial Subjects MP-01 / MP-02 Aftermath Q&A
  if (
    lower.includes('mp-01') ||
    lower.includes('mp01') ||
    lower.includes('mp-02') ||
    lower.includes('mp02') ||
    lower.includes('特別審査第2班') ||
    lower.includes('ホシアカリ') ||
    lower.includes('記憶の空白') ||
    lower.includes('指先')
  ) {
    found.push({
      id: 'found-aftercare',
      title: '先月参加した高額治験（特別審査第2班）の後遺症なのか、指先の感覚と記憶がおかしい - KAGAMI Q&A',
      displayUrl: 'https://kagami-q.example.jp/archive/mp01-aftercare',
      snippet:
        '匿名（元MP-02）：退所後に40万円は振り込まれたが、3日間の記憶が空白で両手の指先だけ冷たく感覚が鈍い。同じMP-01枠の人も消えた。',
      targetSite: 'aftercare',
    });
  }

  // Lore Site 5: 1845 Little Match Girl Literary & White Phosphorus Archive
  if (
    lower.includes('アンデルセン') ||
    lower.includes('1845年') ||
    lower.includes('マッチ売りの少女') ||
    lower.includes('白リン') ||
    lower.includes('黄燐') ||
    lower.includes('4本目')
  ) {
    found.push({
      id: 'found-andersen',
      title: '1845年『マッチ売りの少女』における白燐マッチの毒性および「4本の幻影」に関する覚書',
      displayUrl: 'https://folklore-db.example.jp/articles/andersen-1845',
      snippet:
        '19世紀の白燐マッチがもたらした発光と中毒症状、そして大晦日の夜に少女が4本目の後に一束のマッチをすべて擦った民俗学的意味を解説。',
      targetSite: 'andersen',
    });
  }

  // Act 2: Remote Monitor Terminal
  if (lower.includes('mp-04') || lower.includes('monitor')) {
    found.push({
      id: 'found-monitor',
      title: 'HOSHI-AKARI INTRANET // REMOTE MONITOR [MP-04]',
      displayUrl: 'https://intranet.hoshiakari-pharma.jp/monitor/MP-04',
      snippet: '第4研究棟 地下2階（B2）遠隔生体・記憶モニタリング端末ログイン画面。',
      targetSite: 'monitor',
    });
  }

  // Act 3: Core Intranet Vault
  if (lower.includes('vault') || lower.includes('core-vault')) {
    found.push({
      id: 'found-vault',
      title: 'CORE INTRANET VAULT - HOSHIAKARI PHARMACEUTICAL',
      displayUrl: 'https://core.hoshiakari-pharma.jp/core-vault',
      snippet: 'Restricted Access (Root Authentication Required).',
      targetSite: 'vault',
    });
  }

  // Continue Route Hidden Cache
  if (
    lower.includes('kabe-02') ||
    lower.includes('kabe02') ||
    lower.includes('wall-02') ||
    lower.includes('wall02') ||
    lower.includes('壁の隙間')
  ) {
    found.push({
      id: 'found-kabe-cache',
      title: '[抹消漏れキャッシュ] 社外リレー端末メモ // REF: KABE-02',
      displayUrl: 'https://relay-cache.local/hoshiakari/kabe-02',
      snippet:
        '2025-12-30 退避コピー（作成：HS-004 柊紗枝）：通常の幕引きコードで星灯製薬は潰せる。でも、社外リレーの先に残された「次の記録」までは開かない。',
      cachedLeakText: `[CACHE ARCHIVE · 2025-12-30 · HS-004 柊 紗枝 退避メモ]
黒川たちの『M.A.T.C.H.』を暴いて通常コード（CURTAIN-CALL-1845）を実行すれば、星灯製薬の事件そのものは「一件落着」になる。
――でも最近、会社の通信記録の奥に「別の誰か」が同じような手口で次の対象を探している痕跡を見つけた。星灯製薬の裏にまだ誰かがいるのかまでは掴めなかったけれど、送信先のひとつに記録されていた暗号キーの規則をここに残しておく。

■ 深層ログ開示オーバーライドコード書式：
通常コードの先頭「CURTAIN」を「BEYOND」に変え、末尾の年号の代わりに「壁（英語4文字）」と「番号2桁（02）」を繋ぐこと。
（書式：[BEYOND]-[壁の英語4文字]-[数字2桁]）`,
    });
  }

  if (found.length > 0) {
    return {
      directSite: null,
      extraResults: found,
      useGeneralTrialResults: false,
      statusMessage: `「${raw}」に一致するアーカイブ・関連ページが見つかりました。`,
    };
  }

  if (
    (lower.includes('治験') || lower.includes('バイト') || lower.includes('稼げる')) &&
    !lower.includes('星灯') &&
    !lower.includes('apc') &&
    !lower.includes('1845')
  ) {
    return {
      directSite: null,
      extraResults: [],
      useGeneralTrialResults: true,
      statusMessage: `「${raw}」の検索結果を表示しています（約 3,840 件）。`,
    };
  }

  return {
    directSite: null,
    extraResults: [],
    useGeneralTrialResults: false,
    statusMessage: `「${raw}」の検索結果を表示しています。`,
  };
}

