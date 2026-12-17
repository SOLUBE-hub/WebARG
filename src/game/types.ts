export type SiteId =
  | 'intro'
  | 'search'
  | 'pharma'
  | 'cmsi'
  | 'akarin'
  | 'yodaka'
  | 'saeki'
  | 'sae'
  | 'rumor'
  | 'portfolio'
  | 'kurokawa'
  | 'himuro'
  | 'kawaguchi'
  | 'aftercare'
  | 'andersen'
  | 'phosphor'
  | 'monitor'
  | 'vault';

export type AppScreenState =
  | 'title'
  | 'playing'
  | 'paused'
  | 'bad_sequence'
  | 'true_sequence'
  | 'teaser_sequence'
  | 'gameover';

export type MonitorPhase = 'login' | 'reality' | 'illusion' | 'blackout';

export type DoseCode =
  | '1845-STOVE-04'
  | 'ROAST-MP03-02'
  | 'TREE-MP03-019'
  | 'GRANDMA-SAE-004';

export type RawDataKey = 'raw1' | 'raw2' | 'raw3' | 'raw4';

export type EndingType = 'BAD' | 'NORMAL' | 'TRUE';

export type VaultDestination = 'INTERNAL' | 'EXTERNAL';

export interface RawDataStatus {
  raw1: boolean;
  raw2: boolean;
  raw3: boolean;
  raw4: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user' | 'system';
  text: string;
}

export interface GameProgressState {
  currentSite: SiteId;
  searchStarted: boolean;
  blogUnlocked: boolean;
  shelfMethodSolved: boolean;
  shelfMathSolved: boolean;
  terminalLoggedIn: boolean;
  monitorPhase: MonitorPhase;
  activeDose: DoseCode | null;
  lastRealityDose: DoseCode | null;
  unlockedTriggers: DoseCode[];
  rawUnlocked: RawDataStatus;
  strikeCount: number;
  aiPhase: number;
  aiBroken: boolean;
  aiChat: ChatMessage[];
  vaultUnlocked: boolean;
  bundleMerged: boolean;
  ending: EndingType | null;
  clearedEnding: 'NORMAL' | 'TRUE' | null;
}
