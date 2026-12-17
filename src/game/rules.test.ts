import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AI_GRANDMA_CHOICES,
  buildArgShareUrl,
  buildXShareIntentUrl,
  countUnlockedRaw,
  createInitialProgress,
  evaluateAiChoice,
  evaluateSearchQuery,
  getSiteUrlHash,
  mapLegacyDoseCode,
  MATCH_THEMES,
  parseDoseTrigger,
  parseSavedProgressJson,
  resolveSiteFromLocation,
  resolveSiteFromPathOrUrl,
  resolveVaultExecution,
  verifyBackdoorKey,
  verifyBlogLock,
  verifyContradiction,
  verifyShelfMathPuzzle,
  verifyShelfMethodPuzzle,
  verifyTerminalLogin,
} from './rules';

test('Initial progress opens directly on the protagonist search start view', () => {
  const initial = createInitialProgress();
  assert.equal(initial.currentSite, 'search');
  assert.equal(initial.searchStarted, false);
});

test('URL path and domain resolution maps each separate page accurately', () => {
  assert.equal(resolveSiteFromPathOrUrl('/'), 'search');
  assert.equal(resolveSiteFromPathOrUrl('/search'), 'search');
  assert.equal(resolveSiteFromPathOrUrl('/hoshiakari'), 'pharma');
  assert.equal(resolveSiteFromPathOrUrl('https://hoshiakari-pharma.jp/'), 'pharma');
  assert.equal(resolveSiteFromPathOrUrl('/cmsi'), 'cmsi');
  assert.equal(resolveSiteFromPathOrUrl('https://cmsi-gov-check.org/approved/apc1845'), 'cmsi');
  assert.equal(resolveSiteFromPathOrUrl('/akarin-blog'), 'akarin');
  assert.equal(resolveSiteFromPathOrUrl('/yodaka-bbs'), 'yodaka');
  assert.equal(resolveSiteFromPathOrUrl('/saeki-note'), 'saeki');
  assert.equal(resolveSiteFromPathOrUrl('/sae-archive'), 'sae');
  assert.equal(resolveSiteFromPathOrUrl('/lab-rumor'), 'rumor');
  assert.equal(resolveSiteFromPathOrUrl('/akari-portfolio'), 'portfolio');
  assert.equal(resolveSiteFromPathOrUrl('/kurokawa-interview'), 'kurokawa');
  assert.equal(resolveSiteFromPathOrUrl('/himuro-paper'), 'himuro');
  assert.equal(resolveSiteFromPathOrUrl('/studio-b2'), 'kawaguchi');
  assert.equal(resolveSiteFromPathOrUrl('/chiken-voice'), 'aftercare');
  assert.equal(resolveSiteFromPathOrUrl('/andersen-1845'), 'andersen');
  assert.equal(resolveSiteFromPathOrUrl('/phosphor-girl'), 'phosphor');
  assert.equal(resolveSiteFromPathOrUrl('https://phosphor-girl.me/matches'), 'phosphor');
  assert.equal(resolveSiteFromPathOrUrl('/monitor/MP-04'), 'monitor');
  assert.equal(resolveSiteFromPathOrUrl('/hoshiakari/core-vault'), 'vault');
  assert.equal(resolveSiteFromPathOrUrl('https://unrelated.example.org'), null);

  assert.equal(getSiteUrlHash('pharma'), '#/hoshiakari');
  assert.equal(resolveSiteFromLocation('#/monitor/MP-04', '/my-repo/'), 'monitor');
  assert.equal(resolveSiteFromLocation('', '/my-repo/'), null);
  assert.equal(resolveSiteFromLocation('', '/phosphor-girl'), 'phosphor');
});

test('Act 1 keyword search surfaces Ver.1.2 intermediate, lore, and TRUE record sites cleanly', () => {
  const saekiRes = evaluateSearchQuery('佐伯陽翔');
  assert.ok(saekiRes.extraResults.some((r) => r.targetSite === 'saeki'));

  const saeRes = evaluateSearchQuery('柊紗枝');
  assert.ok(saeRes.extraResults.some((r) => r.targetSite === 'sae'));

  const rumorRes = evaluateSearchQuery('STUDIO_B2');
  assert.ok(rumorRes.extraResults.some((r) => r.targetSite === 'rumor'));
  assert.ok(rumorRes.extraResults.some((r) => r.targetSite === 'kawaguchi'));

  const folioRes = evaluateSearchQuery('柊灯里');
  assert.ok(folioRes.extraResults.some((r) => r.targetSite === 'portfolio'));
  assert.equal(folioRes.extraResults.some((r) => r.targetSite === 'phosphor'), false);

  // Lore & mandatory Ver.1.2 research sites
  assert.ok(evaluateSearchQuery('黒川朔太郎').extraResults.some((r) => r.targetSite === 'kurokawa'));
  assert.ok(evaluateSearchQuery('HS-001').extraResults.some((r) => r.targetSite === 'kurokawa'));
  assert.ok(evaluateSearchQuery('氷室怜司').extraResults.some((r) => r.targetSite === 'himuro'));
  assert.ok(evaluateSearchQuery('聖和医科大学').extraResults.some((r) => r.targetSite === 'himuro'));
  assert.ok(evaluateSearchQuery('40Hz').extraResults.some((r) => r.targetSite === 'himuro'));
  assert.ok(evaluateSearchQuery('川口').extraResults.some((r) => r.targetSite === 'kawaguchi'));
  assert.ok(evaluateSearchQuery('MP-02').extraResults.some((r) => r.targetSite === 'aftercare'));
  assert.ok(evaluateSearchQuery('38名').extraResults.some((r) => r.targetSite === 'aftercare'));
  assert.ok(evaluateSearchQuery('アンデルセン').extraResults.some((r) => r.targetSite === 'andersen'));
  assert.ok(evaluateSearchQuery('白リン').extraResults.some((r) => r.targetSite === 'andersen'));

  // Default opening query should not clutter with lore extras
  const defaultQueryRes = evaluateSearchQuery('星灯製薬 治験');
  assert.equal(defaultQueryRes.extraResults.length, 0);

  // Phosphor domain + path gating
  const partialRes = evaluateSearchQuery('phosphor');
  assert.equal(partialRes.extraResults.some((r) => r.targetSite === 'phosphor'), false);
  assert.ok(partialRes.extraResults.some((r) => r.id === 'found-phosphor-partial'));

  const noDomainRes = evaluateSearchQuery('phosphor matches');
  assert.equal(noDomainRes.extraResults.some((r) => r.targetSite === 'phosphor'), false);

  const titleRes = evaluateSearchQuery('燐寸箱の隅っこ');
  assert.equal(titleRes.extraResults.some((r) => r.targetSite === 'phosphor'), false);

  const domainOnlyRes = evaluateSearchQuery('phosphor-girl.me');
  assert.equal(domainOnlyRes.extraResults.some((r) => r.targetSite === 'phosphor'), false);
  assert.ok(domainOnlyRes.extraResults.some((r) => r.id === 'found-phosphor-partial'));

  const fullUrlRes = evaluateSearchQuery('phosphor-girl.me/matches');
  assert.equal(fullUrlRes.directSite, 'phosphor');

  const domainAndPathRes = evaluateSearchQuery('phosphor-girl.me matches');
  assert.ok(domainAndPathRes.extraResults.some((r) => r.targetSite === 'phosphor'));

  // True End unindexed personal record search
  const personalByRef = evaluateSearchQuery('SAE-MATCH-04');
  const saePersonalHit = personalByRef.extraResults.find((r) => r.id === 'found-sae-personal-record');
  assert.ok(saePersonalHit);
  assert.ok((saePersonalHit?.cachedLeakText ?? '').includes('THE-FOURTH-MATCH'));

  const personalByWord = evaluateSearchQuery('個人記録');
  assert.ok(personalByWord.extraResults.some((r) => r.id === 'found-sae-personal-record'));
});

test('Act 1 blog lock, shelf pre-puzzles, and Act 2 terminal login validate exact credentials', () => {
  assert.equal(verifyShelfMethodPuzzle('BADGE'), true);
  assert.equal(verifyShelfMethodPuzzle('ｂａｄｇｅ'), true);
  assert.equal(verifyShelfMethodPuzzle('GLOW'), false);

  assert.equal(verifyShelfMathPuzzle('4'), true);
  assert.equal(verifyShelfMathPuzzle('４'), true);
  assert.equal(verifyShelfMathPuzzle('k = 4'), true);
  assert.equal(verifyShelfMathPuzzle('6'), false);

  assert.equal(verifyBlogLock('SAE123104'), true);
  assert.equal(verifyBlogLock('ｓａｅ１２３１０４'), true);
  assert.equal(verifyBlogLock('123104'), false);
  assert.equal(verifyBlogLock('WEI567548'), false);

  assert.equal(verifyTerminalLogin('MP-04', 'PHOSPHOR'), true);
  assert.equal(verifyTerminalLogin('ＭＰー０４', 'ｐｈｏｓｐｈｏｒ'), true);
  assert.equal(verifyTerminalLogin('MP-03', 'PHOSPHOR'), false);
});

test('Act 2 dose triggers, legacy mapping, and reality contradiction checks unlock data parts', () => {
  assert.equal(parseDoseTrigger('1845-stove-04'), '1845-STOVE-04');
  assert.equal(parseDoseTrigger('１８４５ーｓｔｏｖｅー０４'), '1845-STOVE-04');
  assert.equal(parseDoseTrigger('ROAST-MP03-02'), 'ROAST-MP03-02');
  assert.equal(parseDoseTrigger('TREE-MP03-019'), 'TREE-MP03-019');
  assert.equal(parseDoseTrigger('GRANDMA-SAE-004'), 'GRANDMA-SAE-004');
  assert.equal(parseDoseTrigger('INVALID'), null);

  assert.equal(mapLegacyDoseCode('ROAST-B2-42'), 'ROAST-MP03-02');
  assert.equal(mapLegacyDoseCode('TREE-STAR-019'), 'TREE-MP03-019');

  assert.equal(verifyContradiction('1845-STOVE-04', '11.5'), true);
  assert.equal(verifyContradiction('1845-STOVE-04', '１１．５℃'), true);
  assert.equal(verifyContradiction('1845-STOVE-04', '暖房故障'), true);

  assert.equal(verifyContradiction('ROAST-MP03-02', '流動食'), true);
  assert.equal(verifyContradiction('ROAST-MP03-02', 'MP-03'), true);

  assert.equal(verifyContradiction('TREE-MP03-019', '2025年10月'), true);
  assert.equal(verifyContradiction('TREE-MP03-019', '10月'), true);
  assert.equal(verifyContradiction('TREE-MP03-019', 'MP-03'), false);
});

test('Act 2 Dose-04 AI Grandma 3-phase choice rebuttal breaks AI and reveals Act 3 Vault key', () => {
  const wrong0 = evaluateAiChoice(0, 'p0-a');
  assert.equal(wrong0.matched, false);
  assert.equal(wrong0.nextPhase, 0);

  const p0 = evaluateAiChoice(0, 'p0-b');
  assert.equal(p0.matched, true);
  assert.equal(p0.nextPhase, 1);

  const p1 = evaluateAiChoice(p0.nextPhase, 'p1-c');
  assert.equal(p1.matched, true);
  assert.equal(p1.nextPhase, 2);

  const p2 = evaluateAiChoice(p1.nextPhase, 'p2-d');
  assert.equal(p2.broken, true);
  assert.ok(p2.aiReply.includes('SAE-10-04'));
  assert.equal(verifyBackdoorKey('SAE-10-04'), true);
  assert.equal(verifyBackdoorKey('ｓａｅー１０ー０４'), true);
  assert.equal(verifyBackdoorKey('1231_DAWN_ENDLESS'), true);
});

test('Act 3 Vault execution resolves NOT_MERGED, BAD, NORMAL, and TRUE endings accurately', () => {
  const fullRaw = { raw1: true, raw2: true, raw3: true, raw4: true };
  assert.equal(countUnlockedRaw(fullRaw), 4);

  assert.equal(
    resolveVaultExecution(fullRaw, false, 'EXTERNAL', 'TRUTH-REMAINS-1845').status,
    'NOT_MERGED',
  );
  assert.equal(
    resolveVaultExecution(fullRaw, true, 'INTERNAL', 'TRUTH-REMAINS-1845').ending,
    'BAD',
  );
  assert.equal(
    resolveVaultExecution({ ...fullRaw, raw4: false }, true, 'EXTERNAL', 'TRUTH-REMAINS-1845').ending,
    'BAD',
  );
  assert.equal(
    resolveVaultExecution(fullRaw, true, 'EXTERNAL', 'TRUTH-REMAINS-1845').ending,
    'NORMAL',
  );
  assert.equal(
    resolveVaultExecution(fullRaw, true, 'EXTERNAL', 'THE-FOURTH-MATCH').ending,
    'TRUE',
  );
  assert.equal(
    resolveVaultExecution(fullRaw, true, 'EXTERNAL', 'WRONG-CODE').status,
    'INVALID_CODE',
  );
});

test('Intro route and X share helpers generate valid GitHub Pages URLs and tweet intents', () => {
  assert.equal(resolveSiteFromPathOrUrl('/intro'), 'intro');
  assert.equal(resolveSiteFromLocation('#/intro', '/match-arg/'), 'intro');
  assert.equal(getSiteUrlHash('intro'), '#/intro');

  const ghUrl = buildArgShareUrl('https://example.github.io', '/match-arg/');
  assert.equal(ghUrl, 'https://example.github.io/match-arg/');

  const badIntent = buildXShareIntentUrl({
    ending: 'BAD',
    rawCount: 4,
    strikeCount: 4,
    argUrl: ghUrl,
  });
  const parsedBad = new URL(badIntent);
  assert.ok((parsedBad.searchParams.get('text') ?? '').includes('BAD END：THE LAST WARMTH'));

  const normalIntent = buildXShareIntentUrl({
    ending: 'NORMAL',
    rawCount: 4,
    strikeCount: 4,
    argUrl: ghUrl,
  });
  assert.ok(normalIntent.startsWith('https://twitter.com/intent/tweet?'));
  const parsedNormal = new URL(normalIntent);
  assert.equal(parsedNormal.searchParams.get('url'), ghUrl);
  assert.ok((parsedNormal.searchParams.get('text') ?? '').includes('NORMAL END：THE TRUTH REMAINS'));

  const trueIntent = buildXShareIntentUrl({
    ending: 'TRUE',
    rawCount: 4,
    strikeCount: 4,
    argUrl: ghUrl,
  });
  const parsedTrue = new URL(trueIntent);
  assert.ok((parsedTrue.searchParams.get('text') ?? '').includes('TRUE END：THE FOURTH MATCH'));
});

test('Legacy save migration normalizes CONTINUE ending and legacy dose trigger codes', () => {
  const empty = parseSavedProgressJson(null);
  assert.equal(empty.hasSave, false);

  const corrupt = parseSavedProgressJson('{not-json');
  assert.equal(corrupt.hasSave, false);

  assert.equal(parseSavedProgressJson('null').hasSave, false);
  assert.equal(parseSavedProgressJson('[]').hasSave, false);
  assert.equal(resolveSiteFromLocation('#/', '/'), null);
  assert.equal(resolveSiteFromLocation('', '/index.html'), null);

  const legacy = parseSavedProgressJson(
    JSON.stringify({
      currentSite: 'phosphor',
      ending: 'CONTINUE',
      clearedEnding: 'CONTINUE',
      activeDose: 'ROAST-B2-42',
      lastRealityDose: 'TREE-STAR-019',
      unlockedTriggers: ['1845-STOVE-04', 'ROAST-B2-42', 'ROAST-B2-774', 'TREE-STAR-019'],
      rawUnlocked: { raw1: true, raw2: true, raw3: false, raw4: false },
      strikeCount: 3,
      aiPhase: 2,
    }),
  );
  assert.equal(legacy.hasSave, true);
  assert.equal(legacy.progress.ending, 'TRUE');
  assert.equal(legacy.progress.clearedEnding, 'TRUE');
  assert.equal(legacy.progress.activeDose, 'ROAST-MP03-02');
  assert.equal(legacy.progress.lastRealityDose, 'TREE-MP03-019');
  assert.deepEqual(legacy.progress.unlockedTriggers, [
    '1845-STOVE-04',
    'ROAST-MP03-02',
    'TREE-MP03-019',
  ]);
});

test('Canonical §7 match themes/questions and §4 Sae AI boundary ambiguity match finalized spec', () => {
  assert.equal(MATCH_THEMES['1845-STOVE-04'].symbolTag, 'テーマ：温もりと安全');
  assert.equal(
    MATCH_THEMES['1845-STOVE-04'].themeQuestion,
    '「苦痛が存在しないことは、救いなのか。」',
  );
  assert.equal(MATCH_THEMES['ROAST-MP03-02'].symbolTag, 'テーマ：欲望と充足');
  assert.equal(
    MATCH_THEMES['ROAST-MP03-02'].themeQuestion,
    '「満たされたと感じることと、実際に満たされていることは同じなのか。」',
  );
  assert.equal(MATCH_THEMES['TREE-MP03-019'].symbolTag, 'テーマ：希望と記憶');
  assert.equal(
    MATCH_THEMES['TREE-MP03-019'].themeQuestion,
    '「実際には起きなかった出来事でも、幸せな記憶と呼べるのか。」',
  );
  assert.equal(MATCH_THEMES['GRANDMA-SAE-004'].symbolTag, 'テーマ：愛と喪失');
  assert.equal(
    MATCH_THEMES['GRANDMA-SAE-004'].themeQuestion,
    '「再構成された人間は、元の人間と同じ存在なのか。」',
  );

  const p2 = evaluateAiChoice(2, 'p2-d');
  assert.equal(p2.broken, true);
  assert.ok(p2.aiReply.includes('意識そのものではありません'));
  assert.ok(p2.aiReply.includes('誰にも切り分けられない'));

  const flattenedChoices = AI_GRANDMA_CHOICES.flat().map((c) => c.label).join('\n');
  assert.equal(/2025年0?[57]月|逃亡|連れ去|強制連行/.test(flattenedChoices), false);
  assert.ok(flattenedChoices.includes('自らの意思で治験環境を離れた'));
});
