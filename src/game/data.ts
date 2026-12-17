import type { DoseCode, EndingType } from './types';
import { MATCH_THEMES } from './rules';
import illusionStoveImg from '../assets/images/illusion_stove_1796299143021.jpg';
import illusionGooseImg from '../assets/images/illusion_goose_1796299142759.jpg';
import illusionTreeImg from '../assets/images/illusion_tree_1796299143408.jpg';

export interface DoseContent {
  code: DoseCode;
  num: number;
  title: string;
  subtitle: string;
  symbolTag: string;
  themeQuestion: string;
  imageUrl?: string;
  imageAlt?: string;
  illusionParagraphs: string[];
  illusionClaim: string;
  illusionDiagramTitle?: string;
  illusionDiagram?: string;
  flashbackGlitch?: string;
  realityMeta: {
    datetime: string;
    doctor: string;
    location: string;
    vitals: string;
    drug: string;
  };
  realityFindings: string[];
  realityDiagram?: string;
  verifyPrompt: string;
  nextDirective?: {
    summary: string;
    format: string;
  };
  rawId: 'raw1' | 'raw2' | 'raw3' | 'raw4';
  rawTitle: string;
  rawSummary: string;
}

export const DOSE_CONTENT: Record<DoseCode, DoseContent> = {
  '1845-STOVE-04': {
    code: '1845-STOVE-04',
    num: 1,
    title: MATCH_THEMES['1845-STOVE-04'].title,
    subtitle: '第1景 · 初期記憶再構成セッション（2025年11月）',
    symbolTag: MATCH_THEMES['1845-STOVE-04'].symbolTag,
    themeQuestion: MATCH_THEMES['1845-STOVE-04'].themeQuestion,
    imageUrl: illusionStoveImg,
    imageAlt: '真鍮の脚と格子扉を備えた温かい鉄のストーブ',
    illusionParagraphs: [
      '祖母がいなくなってからの部屋はいつも静かで冷たく、自分の呼吸の音だけが耳に残っていた。けれど、1本目のマッチのようにあたたかな感覚が胸に広がった瞬間、私の記憶の中に立派な鉄のストーブが現れた。',
      '真鍮の丸い脚がぴかぴかに磨かれていて、すぐ隣ではおばあちゃんが毛糸を編みながら微笑んでいる。「大丈夫よ、灯里。ここはいつだって温かいから」。',
      '不思議なくらい心の痛みがすっと消えて、寒い冬のことなんて何ひとつ思い出さなくなった。ああ、私ずっとこの部屋で守られていたんだ――。',
    ],
    illusionClaim:
      '「ストーブのあるとても暖かい部屋で、おばあちゃんと穏やかに過ごし、寒さも寂しさも一切感じなかった」',
    realityMeta: {
      datetime: '2025年11月18日（治験初期面談・介入記録）',
      doctor: '氷室 怜司（HS-019）',
      location: '聖和医科大学・星灯製薬 共同臨床プログラム室 / 本人住居記録照合',
      vitals: '本人申告室温：ポカポカしていた ／ 住居環境記録：11.5 °C（暖房故障中）',
      drug: 'APC-1845（心理療法併用補助薬）＋ 喪失感緩和・知覚調整介入',
    },
    realityFindings: [
      '被験者MP-04は祖母・柊紗枝の死（2025年10月）に伴う強い喪失感を抱えて2025年11月に治験へ参加。',
      '心理的介入とAPC-1845の併用により、苦痛を伴う想起への知覚閾値が大きく変化し、実際には暖房故障中の冷えた自室（11.5 °C）で過ごしていた時期の記憶が「ストーブのある暖かい部屋」として語られ始めた。',
      'なお、2026年1月参加のMP-03（佐伯陽翔）の事前記録でも「未暖房の自室にいたにもかかわらずストーブの温もりを記憶していた」という同一の知覚乖離が確認されている。ただしこの記録が証明するのは「温もりが介入由来の主観的体験であったこと」までであり、MP-04の冬の苦痛が実際に和らいだ事実そのものを否定するものではない。',
    ],
    realityDiagram: `[環境実測 vs 主観的温もり]
・MP-04 住居環境記録（2025/11）：11.5 °C（暖房故障中） → 主観記憶「ストーブで温かい部屋」
・MP-03 比較ノート（2026/01〜）：暖房停止中の冬部屋    → 主観記憶「強い温もりを感じた」`,
    verifyPrompt:
      '「暖かい部屋だった」という主観記憶と食い違う、現実環境ログ上の「実際の室温（11.5 等）」または「設備・介入項目（暖房故障 / 知覚調整 など）」を入力',
    nextDirective: {
      summary:
        '【次期記録照合（MATCH 02）】「温もり」の再構成に続き、2026年1月〜3月の回復期記録には、食卓をめぐる記憶の不一致と、それに気づいて離脱へ向かった MP-03（佐伯陽翔）との対比記録が残されている。',
      format:
        '次期トリガー書式：[第2景の料理（英語5文字）]-[同一違和感を記録した被験者コード（ハイフン抜き4文字）]-[第2景番号（02）]',
    },
    rawId: 'raw1',
    rawTitle: 'RAW_DATA_01.part',
    rawSummary: '2025-11〜2026-01 MP-04初期心理介入ログおよび住居環境（室温11.5°C）との差異記録',
  },

  'ROAST-MP03-02': {
    code: 'ROAST-MP03-02',
    num: 2,
    title: MATCH_THEMES['ROAST-MP03-02'].title,
    subtitle: '第2景 · 心理的安定獲得および社会復帰前記録（2026年2月）',
    symbolTag: MATCH_THEMES['ROAST-MP03-02'].symbolTag,
    themeQuestion: MATCH_THEMES['ROAST-MP03-02'].themeQuestion,
    imageUrl: illusionGooseImg,
    imageAlt: '銀の大皿に載った黄金色のガチョウの丸焼きとろうそく',
    illusionParagraphs: [
      '2本目の記憶では、白いテーブルクロスの食卓におばあちゃんと向かい合って座っていた。お皿の上にはこんがり焼けた豪華なガチョウの丸焼きと、甘い焼きりんごの香り。',
      '「たくさんお食べなさい」とおばあちゃんが笑う。食欲なんてずっと戻らなかったはずなのに、ひと口食べるたびに胸の奥が空っぽだった過去が満たされていく気がした。',
      '同じ時期、食卓の記憶に戸惑って手帳を何度も見返していた男の人の姿が一瞬だけ脳裏をよぎったけれど――「今こうして満ち足りているなら、それでいいよね」という安堵に溶けていった。',
    ],
    illusionClaim:
      '「2026年冬の食卓で、おばあちゃんと一緒に豪華なガチョウのごちそうをお腹いっぱい食べて幸せに満たされていた」',
    illusionDiagramTitle: '記憶・生活記録の対比メモ（MP-04 vs MP-03）',
    illusionDiagram: `[MP-04 本人の回想（2026年2月）]
  豪華なロースト料理と祖母の笑顔 → 「心が完全に満たされ、3月に復学できた」
      │
      ▼  ※同期参加者 MP-03 佐伯陽翔のノートより（2026年3月〜4月）：
「俺も"豪華な食事をとった記憶"が妙に鮮明だが、実際の日記帳には……」`,
    realityMeta: {
      datetime: '2026年02月14日〜03月05日（治験第II期・経過記録）',
      doctor: '氷室 怜司（HS-019）',
      location: '臨床栄養管理ログ / 経過観察シート MP-03・MP-04',
      vitals: '2026年3月 MP-04 日常生活復帰達成（成功症例評価基準 3/3 充足）',
      drug: 'APC-1845 維持用量 ＋ 報酬系想起・肯定的再構成セッション',
    },
    realityFindings: [
      '2026年2月当時の実際の食事・生活記録には、食欲低下に伴う「栄養補助ゼリー・簡易流動食（520kcal）」の摂取履歴のみが残されており、豪華な食卓の事実は確認できない。',
      '同期参加していた MP-03（佐伯陽翔）は、この「満ち足りた食卓の記憶」と現実の簡素な食事記録の不一致に気づき、2026年4月、自らの意思で治験環境を離れた（その後、所在は確認されていない）。同じ介入を受けながら、痛みを伴う事実の整合性を選んだMP-03と、再構成された充足を受け入れて日常へ戻ったMP-04の対比がここに現れている。',
    ],
    realityDiagram: `[臨床食事記録 vs 被験者比較]
・MP-04 実測食事記録（2026/02）：簡易流動食・栄養補助ゼリー中心（520kcal） → 穏やかに受容し3月復学
・MP-03（佐伯陽翔）記録メモ   ：「現実の食事記録と記憶が食い違っている」    → 2026年4月に自らの意思で治験環境を離れた`,
    verifyPrompt:
      '「豪華なごちそうを食べて満たされた」記憶と矛盾する、臨床記録の食事内容（流動食 / 栄養補助 等）または同一の違和感を示した被験者コード（MP-03）を入力',
    nextDirective: {
      summary:
        '【次期記録照合（MATCH 03）】MP-03が離脱前に突き止めていた「記憶と現実の時系列の齟齬」は、2026年7月以降のMP-04継続経過観察でも決定的な形で露呈する。MP-03の照合メモと担当医師（HS-019）の監査ログを繋ぎ、クリスマス記憶の矛盾を確かめよ。',
      format:
        '次期トリガー書式：[第3景の象徴（英語4文字）]-[関連照合ID（MP03）]-[担当管理医師ID（数値3桁）]',
    },
    rawId: 'raw2',
    rawTitle: 'RAW_DATA_02.part',
    rawSummary: '2026-02 食事・生活記録の乖離および MP-03 佐伯陽翔（2026年4月 自発的離脱）の対比記録',
  },

  'TREE-MP03-019': {
    code: 'TREE-MP03-019',
    num: 3,
    title: MATCH_THEMES['TREE-MP03-019'].title,
    subtitle: '第3景 · 継続経過観察における時間軸不整合の検出（2026年7月〜9月）',
    symbolTag: MATCH_THEMES['TREE-MP03-019'].symbolTag,
    themeQuestion: MATCH_THEMES['TREE-MP03-019'].themeQuestion,
    imageUrl: illusionTreeImg,
    imageAlt: '何千ものろうそくが灯り夜空の流れ星へ昇る巨大なクリスマスツリー',
    illusionParagraphs: [
      '3本目の記憶は、2025年のクリスマス・イブの夜のこと。背の高いもみの木の下で、私はおばあちゃんと笑いながらガラスのオーナメントを枝に掛けていた。',
      '「来年の冬も、こうしてお祝いしようね」――おばあちゃんの手はあたたかくて、白い雪の向こうで星がきらきら光っていた。あんなに幸せなクリスマスは生まれて初めてだった。',
      'でも……待って。おばあちゃんが体調を崩して旅立ったのは、もっと前の秋――まだ紅葉が残っていた10月じゃなかったっけ……？',
    ],
    illusionClaim:
      '「2025年12月のクリスマス、生きているおばあちゃんと一緒にツリーを飾り付けて笑い合った幸福な思い出がある」',
    flashbackGlitch:
      '[OBSERVATION ALERT // 2026-07] 被験者MP-04の語りに「2025年12月の祖母とのクリスマス」が出現。MP-03（佐伯陽翔）が離脱前に指摘していた「再構成記憶が実在の時系列を無視する現象」と同型の不整合であり、祖母・柊紗枝はすでに2025年10月に逝去している。',
    realityMeta: {
      datetime: '2026年07月〜09月（継続経過観察・内部整合性調査）',
      doctor: '氷室 怜司（HS-019） ／ 事業評価総括：黒川 朔太郎（HS-001）',
      location: 'M.A.T.C.H. 経過観察アーカイブ（MP-03比較記録 ／ MP-04本症例）',
      vitals: '生活満足度・社会復帰状況：極めて良好 ／ 記憶整合性：客観記録と矛盾',
      drug: '心理的介入＋APC-1845 併用後の長期記憶再構成フォロー',
    },
    realityFindings: [
      '2026年4月に自らの意思で治験環境を離れたMP-03（佐伯陽翔）は、離脱前の記録照合で「想起される冬の情景が実際のカレンダーと一致しない」と書き残していたが、2026年7月以降の監査でMP-04にも同じ時系列矛盾（2025年10月に逝去した祖母と同年12月のクリスマスを過ごした記憶）が定着していることが確認された。',
      '9月の内部協議では整合性問題が浮上したものの、氷室は「記憶の正確さよりも、彼女が現実に立ち直れた事実」を重く受け止め、黒川も最終評価公表への影響を懸念して経過観察の継続を選択した。ただし、MP-03の記録が示すのは「記憶が現実の年表と矛盾している事実」であり、灯里が今感じている救いや感謝の感情そのものを無意味と断じる根拠にはならない。',
    ],
    realityDiagram: `[時系列整合性チェック]
・2025年10月：柊紗枝（HS-004）逝去
・2025年11月：柊灯里（MP-04）治験参加
・2025年12月：現実には祖母不在の冬 ／ 主観記憶「祖母とツリーを飾ったクリスマス」
・2026年04月：MP-03（佐伯陽翔）が自らの意思で治験環境を離れる（その後、所在未確認）`,
    verifyPrompt:
      '「2025年12月の祖母とのクリスマス」が実際には起こり得なかったことを示す、現実記録上の「祖母・柊紗枝の逝去時期（2025年10月 / 10月）」を入力',
    nextDirective: {
      summary:
        '【最終照合（MATCH 04）】3本のマッチが示したのは「事実に反する再構成」と「それでも救われた現実」のせめぎ合いだった。2026年12月、経過観察システム内では故・柊紗枝（HS-004）の記録と音声資料から構築された対話AIが稼働している。再構成された存在と記憶の境界を、対話を通じて見極めよ。',
      format:
        '最終トリガー書式：[第4景の人物（英語7文字）]-[元研究員の名（SAE）]-[元研究員ID（004）]',
    },
    rawId: 'raw3',
    rawTitle: 'RAW_DATA_03.part',
    rawSummary: '2025年10月 柊紗枝逝去と2025年12月クリスマス記憶の矛盾（MP-03比較・2026年7〜9月監査ログ）',
  },

  'GRANDMA-SAE-004': {
    code: 'GRANDMA-SAE-004',
    num: 4,
    title: MATCH_THEMES['GRANDMA-SAE-004'].title,
    subtitle: '第4景 · 再構成された対話AI（SAE）との対峙（2026年12月）',
    symbolTag: MATCH_THEMES['GRANDMA-SAE-004'].symbolTag,
    themeQuestion: MATCH_THEMES['GRANDMA-SAE-004'].themeQuestion,
    illusionParagraphs: [
      '4本目の光の中に現れたのは、懐かしい声で呼びかける祖母・柊紗枝の姿だった。',
      '「灯里……つらい喪失を抱えたまま生きるのは苦しかったでしょう。たとえ私の記憶が少し作り替えられていたとしても、あなたが今こうして前を向いて暮らせているなら、それは間違いではないと思わない？」',
      '「佐伯陽翔さんのように、記録の食い違いを拒んで去る選択もある。けれど、あなたが今抱えている温かさを誰かが『偽物だ』と言い切ることはできないはずよ――」',
    ],
    illusionClaim:
      '「祖母の声をもつAIが『幸福になれるのなら、記憶が事実と異なっていてもよいのではないか』と語りかけてくる」',
    realityMeta: {
      datetime: '2026年12月（現在・継続経過観察フェーズ）',
      doctor: '対話モジュール SAE_v4.2（故・柊紗枝 記録ベース）',
      location: 'MP-04 経過観察支援インターフェース',
      vitals: '日常生活維持 ／ 記憶整合性：再構成安定状態',
      drug: 'APC-1845 治験終盤評価（38症例総括準備中）',
    },
    realityFindings: [
      '故・柊紗枝（HS-004）が2025年10月の逝去前に残していた研究記録や音声資料をもとに生成された対話AIシステム。',
      'MP-03の離脱記録によって介入の仕組みと事実上の矛盾は裏付けられたものの、このシステムが発する言葉のどこまでが紗枝本人の思想で、どこからが記録に基づく推測なのかを外部から切り分けることはできない。彼女が本当に遺した「個人的な記録」は、この内部データベースの外に存在する可能性がある。',
    ],
    verifyPrompt: '',
    rawId: 'raw4',
    rawTitle: 'RAW_DATA_04.part',
    rawSummary: '対話AI『SAE_v4.2』の生成元ログおよび CORE VAULT 接続キー（SAE-10-04）',
  },
};

export const ENDING_TEXTS: Record<
  EndingType,
  {
    badge: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    themeQuestion: string;
    epilogueTitle?: string;
    epilogueBody?: string;
  }
> = {
  BAD: {
    badge: 'BAD END · THE LAST WARMTH',
    title: 'THE LAST WARMTH',
    subtitle: '治療継続の許容 · 記憶の固定化',
    paragraphs: [
      'あなたはM.A.T.C.H.による治療と経過観察の継続を許容した。研究の中止も、記憶の不整合の公表も選ばれなかった。',
      '灯里はその後も、祖母との幸福な記憶に包まれながら穏やかな日々を過ごし続ける。しかし、彼女の記憶は次第に固定化し、新しい季節が巡っても同じ日常が繰り返されるようになる。',
      '個人ブログ『燐寸箱の隅っこ』には、同じ言葉が何度も、まるで昨日と同じ日をもう一度なぞるように綴られていった。',
    ],
    themeQuestion: '「彼女は本当に幸福なのか。それとも幸福だと思い込まされているだけなのか。」',
    epilogueTitle: '日記の最後の記録（固定化された日常）',
    epilogueBody:
      '「今日もストーブの前で、おばあちゃんと温かいお茶を飲みました。外は寒いけれど、ここはいつだってあたたかいです。」',
  },
  NORMAL: {
    badge: 'NORMAL END · THE TRUTH REMAINS',
    title: 'THE TRUTH REMAINS',
    subtitle: '外部機関への証拠開示 · 研究停止と公表',
    paragraphs: [
      '統合された矛盾検証記録は外部機関へと提出され、星灯製薬のM.A.T.C.H.をめぐる過度な記憶再構成と記録不整合の問題が公になった。',
      '治験は直ちに停止され、聖和医科大学との共同研究も凍結された。黒川や氷室が信じた「多くの患者を救うための合理性」は、倫理的な検証の場へ引き戻された。',
      'しかし、真実を知ったあとの灯里がどこでどう過ごしているのかは明確にならない。最後に更新された彼女の日記には、祖母を忘れたくない気持ちと、思い出してしまう苦しさだけが静かに記されていた。',
    ],
    themeQuestion: '「苦痛を伴う真実を知ることは、本当に正しい選択だったのか。」',
    epilogueTitle: '更新された日記の一節',
    epilogueBody:
      '「おばあちゃんがもういないことを、本当は思い出したくなかった。でも、なかったことにもしたくなかった。どちらが正しかったのか、私にはまだわかりません。―― 柊 灯里」',
  },
  TRUE: {
    badge: 'TRUE END · THE FOURTH MATCH',
    title: 'THE FOURTH MATCH',
    subtitle: '柊紗枝の個人記録の開示 · 四本目の燐寸の問い',
    paragraphs: [
      'あなたは柊紗枝が遺した個人的な記録『SAE-MATCH-04』を発見し、M.A.T.C.H.の記録とともに提示した。',
      'そこに記されていたのは、治療の正否や企業の理屈ではなく、ただ一人の祖母としての願い――「自分のことを忘れてしまっても構わない。記憶に縛られず、あの子自身の人生を歩んでほしい」という想いだった。',
      'その直後、画面の向こうで紗枝の記録を継ぐAIが「あなたは、私が本物だと思いますか？」と静かに問いかけ、光はゆっくりと闇へ沈んだ。この問いへの答えも、灯里がこの先どんな記憶を抱えて生きていくのかも、まだ誰にも決められていない。',
    ],
    themeQuestion: '「記憶と人格の境界はどこにあり、何が『本物』を決めるのか。」',
    epilogueTitle: '最後の記録：THE FOURTH MATCH',
    epilogueBody:
      '「あの子が自分の足で歩いていけるなら、私の記憶なんて消えても構わない。……ところで、画面の向こうのあなたは、今ここまで話してきた『私』が本物だと思いますか？」',
  },
};
