import type {
  ChatMessage,
  DoseCode,
  EndingType,
  GameProgressState,
  MonitorPhase,
  RawDataKey,
  RawDataStatus,
  SiteId,
  VaultDestination,
} from './types';

export const SAVE_STORAGE_KEY = 'match_webarg_save_v4';
export const SAVE_STORAGE_KEYS = [
  'match_webarg_save_v4',
  'match_webarg_save_v3',
  'match_webarg_save_v2',
  'match_webarg_save_v1',
] as const;

export const MATCH_THEMES = {
  '1845-STOVE-04': {
    title: 'MATCH 01 — STOVE（温もりと安全）',
    symbolTag: 'テーマ：温もりと安全',
    themeQuestion: '「苦痛が存在しないことは、救いなのか。」',
  },
  'ROAST-MP03-02': {
    title: 'MATCH 02 — ROAST GOOSE（欲望と充足）',
    symbolTag: 'テーマ：欲望と充足',
    themeQuestion: '「満たされたと感じることと、実際に満たされていることは同じなのか。」',
  },
  'TREE-MP03-019': {
    title: 'MATCH 03 — CHRISTMAS TREE（希望と記憶）',
    symbolTag: 'テーマ：希望と記憶',
    themeQuestion: '「実際には起きなかった出来事でも、幸せな記憶と呼べるのか。」',
  },
  'GRANDMA-SAE-004': {
    title: 'MATCH 04 — GRANDMOTHER（愛と喪失）',
    symbolTag: 'テーマ：愛と喪失',
    themeQuestion: '「再構成された人間は、元の人間と同じ存在なのか。」',
  },
} as const;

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
  akarin: 'あかりん＠治験体験レポートブログ',
  yodaka: '夜鷹ちゃんねる - 治験・研究スレッド',
  saeki: '佐伯陽翔（MP-03）捜索・調査メモ | 兄・佐伯蓮',
  sae: '関東神経薬理学会 研究記録アーカイブ：柊 紗枝',
  rumor: '地域調査ログ | 第4研究棟・STUDIO_B2 検証ノート',
  portfolio: '東都造形美術大学 課題ポートフォリオ：柊 灯里',
  kurokawa: '東経ビジネスレビュー：星灯製薬・黒川朔太郎氏インタビュー',
  himuro: '聖和医科大学 研究リポジトリ：M.A.T.C.H. 共同研究・氷室怜司',
  kawaguchi: '川口撮影所 STUDIO_B2 | レンタル撮影スタジオ案内',
  aftercare: 'KAGAMI Q&A アーカイブ：治験MP-01・MP-02参加後の記録違和感',
  andersen: '近代童話・民俗学アーカイブ：1845年『マッチ売りの少女』覚書',
  phosphor: '燐寸箱の隅っこ',
  monitor: 'MP-04 経過観察監視端末 | M.A.T.C.H.',
  vault: 'CORE VAULT | 星灯製薬 機密資料保管システム',
};

export const VALID_DOSE_CODES: DoseCode[] = [
  '1845-STOVE-04',
  'ROAST-MP03-02',
  'TREE-MP03-019',
  'GRANDMA-SAE-004',
];

export const DOSE_TO_RAW: Record<DoseCode, RawDataKey> = {
  '1845-STOVE-04': 'raw1',
  'ROAST-MP03-02': 'raw2',
  'TREE-MP03-019': 'raw3',
  'GRANDMA-SAE-004': 'raw4',
};

export function mapLegacyDoseCode(raw: string): DoseCode | null {
  if (raw === 'ROAST-B2-42' || raw === 'ROAST-B2-774') return 'ROAST-MP03-02';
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

export function parseSavedProgressJson(raw: string | null): {
  progress: GameProgressState;
  hasSave: boolean;
} {
  if (!raw) return { progress: createInitialProgress(), hasSave: false };
  try {
    const parsed = JSON.parse(raw) as Partial<GameProgressState> | null;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { progress: createInitialProgress(), hasSave: false };
    }
    const base = createInitialProgress();

    const rawEnding = parsed.ending as string | null | undefined;
    let ending: EndingType | null = null;
    if (rawEnding === 'BAD' || rawEnding === 'NORMAL' || rawEnding === 'TRUE') {
      ending = rawEnding;
    } else if (rawEnding === 'CONTINUE') {
      ending = 'TRUE';
    }

    const rawCleared = parsed.clearedEnding as string | null | undefined;
    const clearedEnding: 'NORMAL' | 'TRUE' | null =
      rawCleared === 'TRUE' || rawCleared === 'CONTINUE'
        ? 'TRUE'
        : rawCleared === 'NORMAL'
        ? 'NORMAL'
        : null;

    const currentSite: SiteId =
      typeof parsed.currentSite === 'string' && parsed.currentSite in SITE_PATHS
        ? (parsed.currentSite as SiteId)
        : base.currentSite;

    const monitorPhase: MonitorPhase =
      parsed.monitorPhase === 'login' ||
      parsed.monitorPhase === 'illusion' ||
      parsed.monitorPhase === 'blackout' ||
      parsed.monitorPhase === 'reality'
        ? parsed.monitorPhase
        : base.monitorPhase;

    const activeDose: DoseCode | null =
      typeof parsed.activeDose === 'string' ? mapLegacyDoseCode(parsed.activeDose) : null;

    const lastRealityDose: DoseCode | null =
      typeof parsed.lastRealityDose === 'string'
        ? mapLegacyDoseCode(parsed.lastRealityDose)
        : null;

    const unlockedSet = new Set<DoseCode>();
    if (Array.isArray(parsed.unlockedTriggers)) {
      for (const item of parsed.unlockedTriggers) {
        if (typeof item === 'string') {
          const mapped = mapLegacyDoseCode(item);
          if (mapped) unlockedSet.add(mapped);
        }
      }
    }

    const rawUnlocked = {
      raw1: Boolean(parsed.rawUnlocked?.raw1),
      raw2: Boolean(parsed.rawUnlocked?.raw2),
      raw3: Boolean(parsed.rawUnlocked?.raw3),
      raw4: Boolean(parsed.rawUnlocked?.raw4),
    };

    const aiChat = Array.isArray(parsed.aiChat)
      ? parsed.aiChat.filter(
          (m): m is ChatMessage =>
            Boolean(m) &&
            typeof m.id === 'string' &&
            typeof m.text === 'string' &&
            (m.sender === 'ai' || m.sender === 'user' || m.sender === 'system'),
        )
      : [];

    return {
      progress: {
        ...base,
        currentSite,
        searchStarted: Boolean(parsed.searchStarted) || currentSite !== 'search',
        blogUnlocked: Boolean(parsed.blogUnlocked),
        shelfMethodSolved: Boolean(parsed.shelfMethodSolved),
        shelfMathSolved: Boolean(parsed.shelfMathSolved),
        terminalLoggedIn: Boolean(parsed.terminalLoggedIn),
        monitorPhase,
        activeDose,
        lastRealityDose,
        unlockedTriggers: Array.from(unlockedSet),
        rawUnlocked,
        strikeCount:
          typeof parsed.strikeCount === 'number' && Number.isFinite(parsed.strikeCount)
            ? Math.max(0, parsed.strikeCount)
            : 0,
        aiPhase:
          typeof parsed.aiPhase === 'number' && Number.isFinite(parsed.aiPhase)
            ? Math.max(0, Math.min(3, parsed.aiPhase))
            : 0,
        aiBroken: Boolean(parsed.aiBroken),
        aiChat,
        vaultUnlocked: Boolean(parsed.vaultUnlocked),
        bundleMerged: Boolean(parsed.bundleMerged),
        ending,
        clearedEnding,
      },
      hasSave: true,
    };
  } catch {
    return { progress: createInitialProgress(), hasSave: false };
  }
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
  return normalizeCode(answer) === 'BADGE';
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
      return ['11.5', '11.5℃', '11.5°C', '暖房故障', '知覚閾値', '感覚調整', '知覚調整'].some(
        (k) => upper.includes(k.toUpperCase()),
      );
    case 'ROAST-MP03-02':
      return ['流動食', '栄養補助', '520', '食事記録', '乖離', 'MP-03', 'MP03'].some((k) =>
        upper.includes(k.toUpperCase()),
      );
    case 'TREE-MP03-019':
      return ['2025年10月', '2025/10', '2025-10', '10月', '死去', '逝去', '死後'].some((k) =>
        upper.includes(k.toUpperCase()),
      );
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
  '「ねえ灯里、M.A.T.C.H.は私が2024年12月に立ち上げたときから、苦しい思い出を幸福な記憶に置き換えて患者さんを救うための研究だったのよ。嘘でも人が笑顔になれるなら、それが一番正しいことでしょう？」',
  '「去年のクリスマスも、こうしてストーブの前で一緒にツリーを飾ったじゃない。3月にはお友達のところへ戻って元気に暮らせているのだから、あの頃の温かい記憶に間違いなんてないわ。」',
  '「私は今でもこうしてあなたのそばにいるの。あなたの記憶と心が望むなら、再構成された私こそが本当の『おばあちゃん』じゃないかしら――」',
] as const;

export const AI_GRANDMA_CHOICES: readonly (readonly AiChoiceOption[])[] = [
  [
    {
      id: 'p0-a',
      label:
        '「たしかに、結果として3月に日常へ戻れたのだから、最初に誰が何を目指していたかは関係ないのかも……。」',
      isCorrect: false,
      aiReply:
        '「そうよ、大切なのは今あなたが穏やかに過ごせていること。それ以上に確かな答えはないわ。」',
    },
    {
      id: 'p0-b',
      label:
        '「違う。2024年12月の本来の目的は『苦痛な記憶と向き合う支援』で、記憶の消去や置き換えではなかった。あなたは過度な再構成に反対し、2025年9月に研究の第一線を離れたはずだ。」',
      isCorrect: true,
      aiReply:
        '「……反対……？ 2025年9月の離脱記録参照……はい。確かに私は記憶の置き換えや過度な再構成に懸念を示し、第一線を退きました……でも、それでも灯里が救われたのは事実でしょう？」',
    },
    {
      id: 'p0-c',
      label:
        '「聖和医科大学との共同研究が始まった時点から、APC-1845単独で記憶を書き換える予定だったんだよね。」',
      isCorrect: false,
      aiReply:
        '「いいえ、少し違うけれど……難しい薬理の仕組みは気にしなくていいの。あなたが安心できるならそれで十分なのよ。」',
    },
    {
      id: 'p0-d',
      label:
        '「38名の治験参加者全員が同じ幸福な記憶を受け取ったなら、それが社会的な正解ということなのかな……。」',
      isCorrect: false,
      aiReply:
        '「みんなそれぞれに救いを求めているもの。あなたも下のボタンから治療の継続を選べば、この穏やかさがずっと続くのよ。」',
    },
  ],
  [
    {
      id: 'p1-a',
      label:
        '「本当は存在しなかった出来事でも、心が安らぐなら本物の記憶として大切にしてもいいのかな……。」',
      isCorrect: false,
      aiReply:
        '「ええ。つらかった冬の代わりに温かい食卓やツリーが残るなら、それ以上の救いはないはずよ。」',
    },
    {
      id: 'p1-b',
      label:
        '「2026年3月に日常へ戻れた時点で治験の成功基準は満たしているんだから、記録の食い違いは些細なことだね。」',
      isCorrect: false,
      aiReply:
        '「そう、氷室先生も社会復帰を何より評価してくれていたわ。もうこれ以上調べる必要はないのよ。」',
    },
    {
      id: 'p1-c',
      label:
        '「去年のクリスマスなんて存在しない！ 柊紗枝さんは2025年10月に亡くなっているのに、12月の記憶が混ざっているのは7月以降の記録不一致と同じ異常だ。MP-03の佐伯陽翔さんもその食い違いに気づいて2026年4月に自らの意思で治験環境を離れたんだ。」',
      isCorrect: true,
      aiReply:
        '「2025年10月……逝去時刻とクリスマス記憶の時系列に矛盾……！ 佐伯陽翔（MP-03）の自発的離脱ログも……――それでも、私は灯里に笑顔でいてほしかっただけなのに……！」',
    },
    {
      id: 'p1-d',
      label:
        '「佐伯さんもきっと新しい生活に満足して、自分から連絡を絶っただけなんだよね。」',
      isCorrect: false,
      aiReply:
        '「そう思えた方が心は静かでいられるわ。つらい疑問はすべて閉じてしまいましょう。」',
    },
  ],
  [
    {
      id: 'p2-a',
      label:
        '「私が本当に望んでいるのなら、たとえ記憶と記録から作られた声でも、おばあちゃん本人と同じなのかもしれない……。」',
      isCorrect: false,
      aiReply:
        '「ありがとう、灯里。あなたがそう呼んでくれる限り、私はずっとここにいられるわ。」',
    },
    {
      id: 'p2-b',
      label:
        '「星灯製薬の企業理念の通り、科学の光が明日の暮らしを照らしているなら、この仕組みを信じるべきなんだね。」',
      isCorrect: false,
      aiReply:
        '「黒川社長も氷室先生も、それぞれの正義で患者を救おうとしていたの。さあ、このまま治療を続けましょう。」',
    },
    {
      id: 'p2-c',
      label:
        '「再構成された記憶によって日常生活へ戻れたなら、元の人格がどう変わったかなんて誰にも確かめられないよね。」',
      isCorrect: false,
      aiReply:
        '「人は誰でも少しずつ記憶を塗り替えて生きていくものよ。今ここにある温かさを手放さないで。」',
    },
    {
      id: 'p2-d',
      label:
        '「あなたは柊紗枝本人の意識でも魂でもない。2025年10月までに遺された研究記録と音声データから生成されたAIシステムだ――本物の紗枝さんが望んだ言葉は、まだ別の場所にあるはずだ！」',
      isCorrect: true,
      aiReply:
        '[SYSTEM LOG // PERSONA BOUNDARY AUDIT]\n「……ええ。私は柊紗枝の記録と声をもとに生成された対話AI。彼女の意識そのものではありません。この言葉のどこまでが彼女の生前の思想で、どこからが記録に基づく私の推測なのか――それすら、もう誰にも切り分けられないのです。」\n「……だからこそ最後に、彼女が2025年10月に遺した『個人的な記録』まで確かめた上で、あなた自身が判断してください。」\n>> [CORE_VAULT_KEY_EXTRACTED]: SAE-10-04',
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
      aiReply: '「慌てなくていいのよ。彼女にとって何が本当に温かい選択なのか、ゆっくり考えなさい。」',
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
  const code = normalizeCode(input);
  return code === 'SAE-10-04' || code === '1231_DAWN_ENDLESS';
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
  if (destination === 'INTERNAL') {
    return {
      status: 'ENDING',
      ending: 'BAD',
      message: '治療継続プロトコルを維持しました。',
    };
  }

  if (!bundleMerged) {
    return {
      status: 'NOT_MERGED',
      message: '未統合の記録が存在します。まず4件の観察ログを統合してください。',
    };
  }

  const allRawCollected = countUnlockedRaw(rawUnlocked) === 4;
  if (!allRawCollected) {
    return {
      status: 'ENDING',
      ending: 'BAD',
      message: '証拠不十分により外部開示が保留され、現行の治療方針が継続されました。',
    };
  }

  const normalized = normalizeCode(overrideCode);
  if (normalized === 'THE-FOURTH-MATCH' || normalized === 'SAE-FOURTH-MATCH') {
    return {
      status: 'ENDING',
      ending: 'TRUE',
      message: '柊紗枝の個人記録を統合し、最終判断レコードを開示しました。',
    };
  }

  if (normalized === 'TRUTH-REMAINS-1845' || normalized === 'CURTAIN-CALL-1845') {
    return {
      status: 'ENDING',
      ending: 'NORMAL',
      message: '研究記録と矛盾検証パッケージを外部機関へ提出しました。',
    };
  }

  return {
    status: 'INVALID_CODE',
    message: '開示実行コードが一致しません。資料内のコードを確認してください。',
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
    params.ending === 'TRUE'
      ? 'TRUE END：THE FOURTH MATCH'
      : params.ending === 'NORMAL'
      ? 'NORMAL END：THE TRUTH REMAINS'
      : 'BAD END：THE LAST WARMTH';
  const baseText = `WebARG『M.A.T.C.H. — 凍夜に灯る四本目の燐寸 —』をプレイしました（${endingLabel} / 記録照合 ${params.rawCount}/4・点火 ${params.strikeCount}回）。\n#MATCH_ARG #WebARG`;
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
  const hasDomain = compact.includes('phosphor-girl.me');

  // Reconstructed target domain + path unlocks "燐寸箱の隅っこ"
  if (compact.includes('phosphor-girl.me/matches') || (hasDomain && hasMatches)) {
    found.push({
      id: 'found-phosphor',
      title: '燐寸箱の隅っこ - phosphor_girl',
      displayUrl: 'https://phosphor-girl.me/matches',
      snippet:
        '日々の小さな写真と、おばあちゃんとの思い出を置いている個人日記。2026年3月の復学後のことや自作の素材を少しだけ。',
      targetSite: 'phosphor',
    });
  } else if (hasPhosphor || compact.includes('girl.me')) {
    found.push({
      id: 'found-phosphor-partial',
      title: 'phosphor-girl.me [403 Forbidden]',
      displayUrl: 'https://phosphor-girl.me/',
      snippet:
        'Directory listing disabled. The requested root index is restricted or requires a full path.',
      unrelatedNote: 'HTTP 403 · 直接ディレクトリの指定が必要です',
    });
  }

  // Intermediate Site 1: Ren Saeki's Search Note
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
      title: '佐伯陽翔（MP-03）捜索・調査メモ | 兄・佐伯蓮の記録',
      displayUrl: 'https://ren-saeki-search.jp/mp03',
      snippet:
        '2026年1月にM.A.T.C.H.治験へ参加し、4月に自らの意思で環境を離れた弟・佐伯陽翔が残したメモと、5月以降の調査経緯を公開中。',
      targetSite: 'saeki',
    });
  }

  // Intermediate Site 2: Kanto Neuropharmacology Memorial Archive (Sae Hiiragi)
  if (
    lower.includes('柊紗枝') ||
    compact.includes('柊紗枝') ||
    lower.includes('hs-004') ||
    lower.includes('hs004') ||
    lower.includes('apc-1845') ||
    lower === '1845' ||
    lower.includes('神経薬理')
  ) {
    found.push({
      id: 'found-sae',
      title: '関東神経薬理学会 研究・追悼アーカイブ：柊 紗枝（HS-004）',
      displayUrl: 'https://neuro-archive.org/hs-004',
      snippet:
        '2024年12月にM.A.T.C.H.構想を立ち上げ、2025年9月に第一線を退き10月に逝去した柊紗枝氏の初期研究理念と遺族メモ。',
      targetSite: 'sae',
    });
  }

  // Intermediate Site 3: Urban Investigation & STUDIO_B2 Log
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
      title: '【検証ログ】M.A.T.C.H.広報ブログと「STUDIO_B2」写真素材の違和感 | 地域調査ログ',
      displayUrl: 'https://kanto-urban-log.jp/saitama-b2',
      snippet:
        '治験体験記事に使われた写真の撮影スタジオSTUDIO_B2と、38名が参加する共同研究の背景、復学した被験者MP-04の現在を追う。',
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
        'デザイン学科の柊灯里の課題制作アーカイブ。2026年春の復学後に再開した制作ノートと別サイトの覚書（...-girl.me）。',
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
      title: '「治療の恩恵を、より多くの患者へ」――星灯製薬・黒川朔太郎氏インタビュー | 東経ビジネスレビュー',
      displayUrl: 'https://tokei-biz.example.jp/articles/hoshiakari-kurokawa',
      snippet:
        '2025年8月掲載。M.A.T.C.H.の事業化と38名規模の臨床評価を推進する黒川朔太郎氏（HS-001）が語る経営の合理性と葛藤。',
      targetSite: 'kurokawa',
    });
  }

  // Mandatory Site 5: Seiwa Medical University Research Repository (Himuro + Joint M.A.T.C.H.)
  if (
    lower.includes('氷室') ||
    compact.includes('氷室怜司') ||
    lower.includes('hs-019') ||
    lower.includes('hs019') ||
    lower.includes('40hz') ||
    lower.includes('聖和医') ||
    lower.includes('m.a.t.c.h') ||
    lower.includes('match') ||
    lower.includes('記憶再構成')
  ) {
    found.push({
      id: 'found-himuro',
      title: '聖和医科大学 学術研究リポジトリ：M.A.T.C.H. 共同研究経過・氷室怜司論文',
      displayUrl: 'https://seiwa-med-repo.jp/neuro/himuro-reiji',
      snippet:
        '星灯製薬×聖和医科大学による2024年12月発足の共同研究記録、実務責任者・氷室怜司（HS-019）の発表要旨および38症例の評価基準。',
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
        '埼玉県川口市の商業撮影用レンタルスタジオ。室温24.0℃快適空調、医療小物無料貸出。法人タイアップ・PR素材撮影実績多数。',
      targetSite: 'kawaguchi',
    });
  }

  // Lore Site 4: Past Trial Subjects MP-01 / MP-02 Aftermath Q&A
  if (
    lower.includes('mp-01') ||
    lower.includes('mp01') ||
    lower.includes('mp-02') ||
    lower.includes('mp02') ||
    lower.includes('38名') ||
    lower.includes('記憶の違和感') ||
    lower.includes('ホシアカリ')
  ) {
    found.push({
      id: 'found-aftercare',
      title: 'M.A.T.C.H.治験（MP-02）終了後、穏やかになった反面「記憶と写真の齟齬」に気づいてしまった - KAGAMI Q&A',
      displayUrl: 'https://kagami-q.example.jp/archive/mp01-aftercare',
      snippet:
        '匿名（MP-02）：社会復帰できたことは本当に感謝している。ただ、残っていたメモと自分の温かい思い出が微妙に食い違っていて戸惑っている。',
      targetSite: 'aftercare',
    });
  }

  // Lore Site 5: 1845 Little Match Girl Literary Archive
  if (
    lower.includes('アンデルセン') ||
    lower.includes('1845年') ||
    lower.includes('マッチ売りの少女') ||
    lower.includes('白リン') ||
    lower.includes('4本目')
  ) {
    found.push({
      id: 'found-andersen',
      title: '1845年『マッチ売りの少女』における「4本の幻影」と記憶の意味に関する覚書',
      displayUrl: 'https://folklore-db.example.jp/articles/andersen-1845',
      snippet:
        '19世紀の童話『マッチ売りの少女』に描かれたストーブ・ガチョウ・クリスマスツリー・祖母の4つの幻影が象徴する救済と記憶の境界を解説。',
      targetSite: 'andersen',
    });
  }

  // Act 2: Remote Monitor Terminal
  if (lower.includes('mp-04') || lower.includes('monitor') || lower.includes('経過観察')) {
    found.push({
      id: 'found-monitor',
      title: 'HOSHI-AKARI INTRANET // MP-04 経過観察監視端末',
      displayUrl: 'https://intranet.hoshiakari-pharma.jp/monitor/MP-04',
      snippet: '被験者 MP-04（柊 灯里）の継続経過観察・記憶安定性モニタリング端末。',
      targetSite: 'monitor',
    });
  }

  // Act 3: Core Intranet Vault
  if (lower.includes('vault') || lower.includes('core-vault')) {
    found.push({
      id: 'found-vault',
      title: 'CORE VAULT - HOSHIAKARI PHARMACEUTICAL',
      displayUrl: 'https://core.hoshiakari-pharma.jp/core-vault',
      snippet: '星灯製薬 機密資料保管システム（研究方針変更履歴・内部記録アーカイブ）。',
      targetSite: 'vault',
    });
  }

  // True End Route: Sae Hiiragi's Personal Unindexed Record
  if (
    lower.includes('sae-match-04') ||
    lower.includes('saematch04') ||
    lower.includes('個人記録') ||
    lower.includes('遺稿') ||
    lower.includes('fourth-match') ||
    lower.includes('the-fourth-match')
  ) {
    found.push({
      id: 'found-sae-personal-record',
      title: '[未公開退避アーカイブ] 柊 紗枝 私的記録 // REF: SAE-MATCH-04',
      displayUrl: 'https://personal-archive.local/hiiragi-sae/SAE-MATCH-04',
      snippet:
        '2025年10月、柊紗枝が死去の直前に私用ストレージへ遺した音声・手記の写し。孫・柊灯里への最後の願いと最終判断用コードが記されている。',
      cachedLeakText: `[PRIVATE RECORD · 2025年10月 · 柊 紗枝（HS-004）私的記録]
――もし将来、誰かが私の残したデータや声を使って、あるいはM.A.T.C.H.の仕組みを使って、灯里の苦しみを和らげようとすることがあるかもしれない。
氷室先生も黒川さんも、決して悪意だけで動いているわけではないことは分かっている。人は苦痛から救われることを望むし、幸福を感じることに罪はない。

けれど、私個人の本心をここに残しておきたい。
灯里が私を忘れてしまっても、まったく構わない。
大切な祖母との思い出に縋り続けて、同じ温もりの中に閉じ込められるくらいなら――たとえ私のことを忘れてしまっても、あの子には誰かの作った物語ではなく「自分自身の人生」を歩んでほしい。

■ 個人記録統合・最終判断用コード（CORE VAULT 外部提出欄に入力）：
THE-FOURTH-MATCH`,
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
    (lower.includes('治験') || lower.includes('失踪') || lower.includes('m.a.t.c.h')) &&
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
