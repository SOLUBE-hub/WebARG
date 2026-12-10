/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { BadEndTracebackSequence } from './components/BadEndTracebackSequence';
import { EndingModal } from './components/EndingModal';
import { FictionNotice } from './components/FictionNotice';
import { NextCaseBlogTeaser } from './components/NextCaseBlogTeaser';
import { PauseModal } from './components/PauseModal';
import { TitleScreen } from './components/TitleScreen';
import { AkarinBlogSite } from './components/sites/AkarinBlogSite';
import { AkariPortfolioSite } from './components/sites/AkariPortfolioSite';
import { AftercareQaSite } from './components/sites/AftercareQaSite';
import { AndersenArchiveSite } from './components/sites/AndersenArchiveSite';
import { CmsiSite } from './components/sites/CmsiSite';
import { HimuroPaperSite } from './components/sites/HimuroPaperSite';
import { IntranetVault } from './components/sites/IntranetVault';
import { IntroStorySite } from './components/sites/IntroStorySite';
import { KurokawaInterviewSite } from './components/sites/KurokawaInterviewSite';
import { LabRumorSite } from './components/sites/LabRumorSite';
import { MonitorTerminal } from './components/sites/MonitorTerminal';
import { PharmaSite } from './components/sites/PharmaSite';
import { PhosphorBlogSite } from './components/sites/PhosphorBlogSite';
import { SaeArchiveSite } from './components/sites/SaeArchiveSite';
import { SaekiSearchSite } from './components/sites/SaekiSearchSite';
import { SearchPortal } from './components/sites/SearchPortal';
import { StudioB2Site } from './components/sites/StudioB2Site';
import { YodakaBbsSite } from './components/sites/YodakaBbsSite';
import {
  countUnlockedRaw,
  createInitialProgress,
  getSiteUrlHash,
  mapLegacyDoseCode,
  resolveSiteFromLocation,
  SITE_PATHS,
  SITE_TITLES,
  verifyBackdoorKey,
} from './game/rules';
import type {
  AppScreenState,
  ChatMessage,
  DoseCode,
  EndingType,
  GameProgressState,
  MonitorPhase,
  SiteId,
} from './game/types';
import { soundEngine } from './utils/sound';

const SAVE_STORAGE_KEY = 'match_webarg_save_v3';

function loadSavedProgress(): { progress: GameProgressState; hasSave: boolean } {
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return { progress: createInitialProgress(), hasSave: false };
    const parsed = JSON.parse(raw) as Partial<GameProgressState> & {
      trueEndCleared?: boolean;
    };
    const base = createInitialProgress();

    const rawEnding = parsed.ending as string | null | undefined;
    let ending: EndingType | null = null;
    if (rawEnding === 'BAD' || rawEnding === 'NORMAL' || rawEnding === 'CONTINUE') {
      ending = rawEnding;
    } else if (rawEnding === 'TRUE') {
      ending = 'NORMAL';
    } else if (rawEnding === 'BAD_A' || rawEnding === 'BAD_B') {
      ending = 'BAD';
    }

    const clearedEnding: 'NORMAL' | 'CONTINUE' | null =
      parsed.clearedEnding === 'CONTINUE' || parsed.clearedEnding === 'NORMAL'
        ? parsed.clearedEnding
        : parsed.trueEndCleared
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

    const unlockedTriggers = Array.isArray(parsed.unlockedTriggers)
      ? parsed.unlockedTriggers
          .map((c) => (typeof c === 'string' ? mapLegacyDoseCode(c) : null))
          .filter((c): c is DoseCode => c !== null)
      : [];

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
        unlockedTriggers,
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

export default function App() {
  const [initial] = useState(() => loadSavedProgress());
  const [hasSave, setHasSave] = useState(initial.hasSave);
  const [progress, setProgress] = useState<GameProgressState>(() => {
    if (typeof window !== 'undefined') {
      const locSite = resolveSiteFromLocation(window.location.hash, window.location.pathname);
      if (locSite) {
        return {
          ...initial.progress,
          currentSite: locSite,
          searchStarted: initial.progress.searchStarted || locSite !== 'search',
        };
      }
    }
    return initial.progress;
  });

  const [screenState, setScreenState] = useState<AppScreenState>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const locSite = resolveSiteFromLocation(window.location.hash, window.location.pathname);
      if (params.get('autostart') === '1' || locSite !== null) {
        return 'playing';
      }
    }
    return 'title';
  });

  const [, setMuted] = useState(false);
  const [vaultGateKey, setVaultGateKey] = useState('');
  const [vaultGateError, setVaultGateError] = useState('');
  const [screenTransition, setScreenTransition] = useState<'none' | 'ignite' | 'ash-clear'>('none');
  const transitionTimersRef = useRef<number[]>([]);
  const currentSiteRef = useRef<SiteId>(progress.currentSite);

  useEffect(() => {
    currentSiteRef.current = progress.currentSite;
  }, [progress.currentSite]);

  const clearTransitionTimers = useCallback(() => {
    transitionTimersRef.current.forEach((id) => window.clearTimeout(id));
    transitionTimersRef.current = [];
  }, []);

  useEffect(() => {
    return clearTransitionTimers;
  }, [clearTransitionTimers]);

  useEffect(() => {
    document.body.dataset.state = screenState;
  }, [screenState]);

  useEffect(() => {
    if (screenState === 'playing') {
      document.title = SITE_TITLES[progress.currentSite];
    } else {
      document.title = 'M.A.T.C.H. — 凍夜に灯る四本目の燐寸 —';
    }
  }, [screenState, progress.currentSite]);

  useEffect(() => {
    if (screenState === 'title' && !hasSave) return;
    try {
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(progress));
      setHasSave(true);
    } catch {
      // Ignore storage quota errors
    }
  }, [progress, screenState, hasSave]);

  // Real browser history (back/forward) support across separate site pages
  useEffect(() => {
    const onLocationChange = () => {
      const site = resolveSiteFromLocation(window.location.hash, window.location.pathname);
      if (site) {
        setProgress((prev) => ({
          ...prev,
          currentSite: site,
          searchStarted: prev.searchStarted || site !== 'search',
        }));
        setScreenState((prev) =>
          prev === 'title' ||
          prev === 'gameover' ||
          prev === 'next_teaser' ||
          prev === 'bad_sequence'
            ? 'playing'
            : prev,
        );
      } else if (!window.location.hash) {
        setScreenState('title');
      }
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if (e.key === 'Escape') {
        if (screenState === 'playing') {
          setScreenState('paused');
        } else if (screenState === 'paused') {
          setScreenState('playing');
        }
        return;
      }

      if (isTyping) return;

      if ((e.key === 'p' || e.key === 'P') && screenState === 'playing') {
        setScreenState('paused');
      } else if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screenState, toggleMute]);

  const navigateToSite = useCallback(
    (site: SiteId, options?: { skipClickSound?: boolean }) => {
      if (!options?.skipClickSound) {
        soundEngine.playClick();
      }
      const fromIntroToSearch = currentSiteRef.current === 'intro' && site === 'search';
      if (fromIntroToSearch) {
        clearTransitionTimers();
        setScreenTransition('ash-clear');
        const t = window.setTimeout(() => {
          setScreenTransition('none');
        }, 680);
        transitionTimersRef.current = [t];
      }
      const nextHash = getSiteUrlHash(site);
      if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
        window.history.pushState({ site }, '', nextHash);
      }
      window.scrollTo({ top: 0 });
      setProgress((prev) => ({
        ...prev,
        currentSite: site,
        searchStarted: prev.searchStarted || site !== 'search',
      }));
    },
    [clearTransitionTimers],
  );

  const handleStartNew = useCallback(() => {
    clearTransitionTimers();
    setScreenTransition('none');
    const fresh = createInitialProgress();
    setProgress(fresh);
    setHasSave(true);
    const searchHash = getSiteUrlHash('search');
    if (typeof window !== 'undefined' && window.location.hash !== searchHash) {
      window.history.pushState({ site: 'search' }, '', searchHash);
    }
    window.scrollTo({ top: 0 });
    setScreenState('playing');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    soundEngine.playClick();
  }, [clearTransitionTimers]);

  const handleContinue = useCallback(() => {
    clearTransitionTimers();
    setScreenTransition('none');
    const targetHash = getSiteUrlHash(progress.currentSite);
    if (typeof window !== 'undefined' && window.location.hash !== targetHash) {
      window.history.pushState({ site: progress.currentSite }, '', targetHash);
    }
    window.scrollTo({ top: 0 });
    setScreenState(progress.ending ? 'gameover' : 'playing');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    soundEngine.playClick();
  }, [clearTransitionTimers, progress.currentSite, progress.ending]);

  const handleReturnTitle = useCallback(() => {
    clearTransitionTimers();
    setScreenTransition('none');
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0 });
    setScreenState('title');
  }, [clearTransitionTimers]);

  const handleTriggerOpeningSearch = useCallback(() => {
    clearTransitionTimers();
    soundEngine.playMatchStrike();
    setScreenTransition('ignite');

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const switchDelay = prefersReducedMotion ? 160 : 440;
    const endDelay = prefersReducedMotion ? 480 : 1220;

    const t1 = window.setTimeout(() => {
      const introHash = getSiteUrlHash('intro');
      if (typeof window !== 'undefined' && window.location.hash !== introHash) {
        window.history.pushState({ site: 'intro' }, '', introHash);
      }
      window.scrollTo({ top: 0 });
      setProgress((prev) => ({
        ...prev,
        currentSite: 'intro',
        searchStarted: true,
      }));
    }, switchDelay);

    const t2 = window.setTimeout(() => {
      setScreenTransition('none');
    }, endDelay);

    transitionTimersRef.current = [t1, t2];
  }, [clearTransitionTimers]);

  const handleStartSearch = useCallback(() => {
    setProgress((prev) => (prev.searchStarted ? prev : { ...prev, searchStarted: true }));
  }, []);

  const handleTriggerEnding = useCallback((ending: EndingType) => {
    setProgress((prev) => {
      const nextCleared =
        ending === 'CONTINUE'
          ? 'CONTINUE'
          : ending === 'NORMAL'
          ? prev.clearedEnding === 'CONTINUE'
            ? 'CONTINUE'
            : 'NORMAL'
          : prev.clearedEnding;
      return {
        ...prev,
        ending,
        clearedEnding: nextCleared,
        monitorPhase: prev.monitorPhase === 'illusion' ? 'reality' : prev.monitorPhase,
      };
    });
    window.scrollTo({ top: 0 });
    setScreenState(
      ending === 'CONTINUE' ? 'next_teaser' : ending === 'BAD' ? 'bad_sequence' : 'gameover',
    );
  }, []);

  const handleContinueFromEnding = useCallback(() => {
    const isClear = progress.ending === 'NORMAL' || progress.ending === 'CONTINUE';
    const targetSite: SiteId = isClear ? 'phosphor' : 'monitor';
    if (typeof window !== 'undefined') {
      window.history.pushState({ site: targetSite }, '', getSiteUrlHash(targetSite));
    }
    window.scrollTo({ top: 0 });
    setProgress((prev) => ({
      ...prev,
      ending: null,
      currentSite: targetSite,
      monitorPhase: prev.terminalLoggedIn ? 'reality' : 'login',
    }));
    setScreenState('playing');
  }, [progress.ending]);

  const handleLoginSuccess = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      terminalLoggedIn: true,
      monitorPhase: 'reality',
    }));
  }, []);

  const handleStrikeMatch = useCallback((dose: DoseCode) => {
    setProgress((prev) => ({
      ...prev,
      monitorPhase: 'illusion',
      activeDose: dose,
      lastRealityDose: dose,
      strikeCount: prev.strikeCount + 1,
      unlockedTriggers: prev.unlockedTriggers.includes(dose)
        ? prev.unlockedTriggers
        : [...prev.unlockedTriggers, dose],
    }));
  }, []);

  const handleSetMonitorPhase = useCallback((phase: MonitorPhase) => {
    setProgress((prev) => ({ ...prev, monitorPhase: phase }));
  }, []);

  const handleUnlockRaw = useCallback((rawKey: 'raw1' | 'raw2' | 'raw3' | 'raw4') => {
    setProgress((prev) => ({
      ...prev,
      rawUnlocked: { ...prev.rawUnlocked, [rawKey]: true },
    }));
  }, []);

  const handleUpdateAiState = useCallback(
    (aiPhase: number, aiBroken: boolean, aiChat: ChatMessage[], unlockRaw4: boolean) => {
      setProgress((prev) => ({
        ...prev,
        aiPhase,
        aiBroken,
        aiChat,
        rawUnlocked: unlockRaw4
          ? { ...prev.rawUnlocked, raw4: true }
          : prev.rawUnlocked,
      }));
    },
    [],
  );

  const handleUnlockVault = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState({ site: 'vault' }, '', getSiteUrlHash('vault'));
    }
    window.scrollTo({ top: 0 });
    setProgress((prev) => ({
      ...prev,
      vaultUnlocked: true,
      currentSite: 'vault',
    }));
  }, []);

  const handleMergeBundle = useCallback(() => {
    setProgress((prev) => ({ ...prev, bundleMerged: true }));
  }, []);

  const handleUnlockBlog = useCallback(() => {
    soundEngine.playSuccess();
    setProgress((prev) => ({
      ...prev,
      blogUnlocked: true,
      shelfMethodSolved: true,
      shelfMathSolved: true,
    }));
  }, []);

  const handleSolveShelfMethod = useCallback(() => {
    soundEngine.playSuccess();
    setProgress((prev) => ({ ...prev, shelfMethodSolved: true }));
  }, []);

  const handleSolveShelfMath = useCallback(() => {
    soundEngine.playSuccess();
    setProgress((prev) => ({ ...prev, shelfMathSolved: true }));
  }, []);

  if (screenState === 'title') {
    return (
      <TitleScreen
        hasSavedProgress={hasSave}
        onStartNew={handleStartNew}
        onContinue={handleContinue}
      />
    );
  }

  if (screenState === 'next_teaser') {
    return (
      <NextCaseBlogTeaser
        onProceedToClear={() => {
          window.scrollTo({ top: 0 });
          setScreenState('gameover');
        }}
      />
    );
  }

  if (screenState === 'bad_sequence') {
    return (
      <BadEndTracebackSequence
        onProceedToEnding={() => {
          window.scrollTo({ top: 0 });
          setScreenState('gameover');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen">
      {/* Full-Screen Warm Matchlight Ignition ("画面全体に灯がともる演出") */}
      {screenTransition === 'ignite' && (
        <div
          data-screen-transition="ignite"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 animate-screen-ignite bg-[radial-gradient(circle_at_50%_46%,rgba(255,251,235,0.98),rgba(251,191,36,0.92)_38%,rgba(217,119,6,0.82)_72%,rgba(120,53,15,0.92)_100%)]"
        />
      )}

      {/* Charred Ash Clear Transition after 4th Match Burns Down into Search Results */}
      {screenTransition === 'ash-clear' && (
        <div
          data-screen-transition="ash-clear"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 animate-ash-clear bg-[#060404]"
        />
      )}

      {progress.currentSite === 'intro' && <IntroStorySite onNavigate={navigateToSite} />}

      {progress.currentSite === 'search' && (
        <SearchPortal
          searchStarted={progress.searchStarted}
          onTriggerOpeningSearch={handleTriggerOpeningSearch}
          onStartSearch={handleStartSearch}
          onNavigate={navigateToSite}
        />
      )}

      {progress.currentSite === 'pharma' && <PharmaSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'cmsi' && <CmsiSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'akarin' && <AkarinBlogSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'yodaka' && <YodakaBbsSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'saeki' && <SaekiSearchSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'sae' && <SaeArchiveSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'rumor' && <LabRumorSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'portfolio' && <AkariPortfolioSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'kurokawa' && <KurokawaInterviewSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'himuro' && <HimuroPaperSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'kawaguchi' && <StudioB2Site onNavigate={navigateToSite} />}

      {progress.currentSite === 'aftercare' && <AftercareQaSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'andersen' && <AndersenArchiveSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'phosphor' && (
        <PhosphorBlogSite
          blogUnlocked={progress.blogUnlocked}
          shelfMethodSolved={progress.shelfMethodSolved}
          shelfMathSolved={progress.shelfMathSolved}
          clearedEnding={progress.clearedEnding}
          strikeCount={progress.strikeCount}
          onSolveShelfMethod={handleSolveShelfMethod}
          onSolveShelfMath={handleSolveShelfMath}
          onUnlockBlog={handleUnlockBlog}
          onNavigate={navigateToSite}
        />
      )}

      {progress.currentSite === 'monitor' && (
        <MonitorTerminal
          progress={progress}
          onLoginSuccess={handleLoginSuccess}
          onStrikeMatch={handleStrikeMatch}
          onSetMonitorPhase={handleSetMonitorPhase}
          onUnlockRaw={handleUnlockRaw}
          onUpdateAiState={handleUpdateAiState}
          onTriggerEnding={handleTriggerEnding}
          onUnlockVault={handleUnlockVault}
          onNavigate={navigateToSite}
        />
      )}

      {progress.currentSite === 'vault' &&
        (progress.vaultUnlocked ? (
          <IntranetVault
            progress={progress}
            onMergeBundle={handleMergeBundle}
            onTriggerEnding={handleTriggerEnding}
            onNavigate={navigateToSite}
          />
        ) : (
          <div className="min-h-screen bg-[#040907] text-slate-200 px-4 py-16 flex flex-col items-center justify-center">
            <div className="w-full max-w-md border border-red-900/70 bg-[#0b1210] p-6 space-y-4">
              <div className="text-xs font-mono-tabular text-red-400">
                403 ACCESS DENIED · ROOT AUTH REQUIRED
              </div>
              <h1 className="text-lg font-bold text-white">
                社内イントラネットVault 認証要求
              </h1>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (verifyBackdoorKey(vaultGateKey)) {
                    setVaultGateError('');
                    soundEngine.playSuccess();
                    setProgress((prev) => ({ ...prev, vaultUnlocked: true }));
                  } else {
                    soundEngine.playError();
                    setVaultGateError('認証キーが一致しません。');
                  }
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  value={vaultGateKey}
                  onChange={(e) => setVaultGateKey(e.target.value)}
                  placeholder="認証キー"
                  className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#040706] border border-slate-700 text-white"
                />
                {vaultGateError && (
                  <p className="text-xs text-red-400 font-mono-tabular">{vaultGateError}</p>
                )}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
                  >
                    解除
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToSite('search')}
                    className="px-3 py-2 text-xs border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                  >
                    戻る
                  </button>
                </div>
              </form>
            </div>
            <footer className="w-full max-w-md mt-6 text-center">
              <FictionNotice tone="dark" />
            </footer>
          </div>
        ))}

      {screenState === 'paused' && (
        <PauseModal
          onResume={() => setScreenState('playing')}
          onRestart={handleStartNew}
          onReturnTitle={handleReturnTitle}
        />
      )}

      {screenState === 'gameover' && progress.ending && (
        <EndingModal
          ending={progress.ending}
          strikeCount={progress.strikeCount}
          rawCount={countUnlockedRaw(progress.rawUnlocked)}
          onContinueExplore={handleContinueFromEnding}
          onReopenTeaser={() => {
            window.scrollTo({ top: 0 });
            setScreenState('next_teaser');
          }}
          onRestart={handleStartNew}
        />
      )}
    </div>
  );
}
