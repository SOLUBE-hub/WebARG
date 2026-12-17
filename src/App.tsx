/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { BadEndWarmthSequence } from './components/BadEndWarmthSequence';
import { EndingModal } from './components/EndingModal';
import { FictionNotice } from './components/FictionNotice';
import { NextCaseBlogTeaser } from './components/NextCaseBlogTeaser';
import { PauseModal } from './components/PauseModal';
import { TitleScreen } from './components/TitleScreen';
import { TrueEndFourthMatchSequence } from './components/TrueEndFourthMatchSequence';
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
  parseSavedProgressJson,
  resolveSiteFromLocation,
  SAVE_STORAGE_KEY,
  SAVE_STORAGE_KEYS,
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

function loadSavedProgress(): { progress: GameProgressState; hasSave: boolean } {
  try {
    for (const key of SAVE_STORAGE_KEYS) {
      const raw = localStorage.getItem(key);
      if (raw) {
        return parseSavedProgressJson(raw);
      }
    }
    return { progress: createInitialProgress(), hasSave: false };
  } catch {
    return { progress: createInitialProgress(), hasSave: false };
  }
}

function updateBrowserRoute(site: SiteId | null): void {
  if (typeof window === 'undefined') return;
  const targetHash = site ? getSiteUrlHash(site) : '';
  if (site) {
    if (window.location.hash === targetHash) return;
    try {
      window.history.pushState({ site }, '', targetHash);
    } catch {
      window.location.hash = targetHash;
    }
  } else {
    try {
      window.history.pushState({}, '', window.location.pathname + window.location.search);
    } catch {
      window.location.hash = '';
    }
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

  useEffect(() => {
    const onLocationChange = () => {
      clearTransitionTimers();
      setScreenTransition('none');
      const site = resolveSiteFromLocation(window.location.hash, window.location.pathname);
      if (site) {
        setProgress((prev) => ({
          ...prev,
          currentSite: site,
          searchStarted: prev.searchStarted || site !== 'search',
        }));
        setScreenState((prev) =>
          prev === 'title' ||
          prev === 'paused' ||
          prev === 'gameover' ||
          prev === 'true_sequence' ||
          prev === 'teaser_sequence' ||
          prev === 'bad_sequence'
            ? 'playing'
            : prev,
        );
      } else if (
        !window.location.hash ||
        window.location.hash === '#/' ||
        window.location.hash === '#'
      ) {
        setScreenState('title');
      }
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, [clearTransitionTimers]);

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
      updateBrowserRoute(site);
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
    updateBrowserRoute('search');
    window.scrollTo({ top: 0 });
    setScreenState('playing');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    soundEngine.playClick();
  }, [clearTransitionTimers]);

  const handleContinue = useCallback(() => {
    if (!hasSave) {
      handleStartNew();
      return;
    }
    clearTransitionTimers();
    setScreenTransition('none');
    const targetSite = progress.currentSite || 'search';
    updateBrowserRoute(targetSite);
    window.scrollTo({ top: 0 });
    setScreenState(progress.ending ? 'gameover' : 'playing');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    soundEngine.playClick();
  }, [clearTransitionTimers, handleStartNew, hasSave, progress.currentSite, progress.ending]);

  const handleReturnTitle = useCallback(() => {
    clearTransitionTimers();
    setScreenTransition('none');
    updateBrowserRoute(null);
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
      updateBrowserRoute('intro');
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
        ending === 'TRUE'
          ? 'TRUE'
          : ending === 'NORMAL'
          ? prev.clearedEnding === 'TRUE'
            ? 'TRUE'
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
      ending === 'TRUE' ? 'true_sequence' : ending === 'BAD' ? 'bad_sequence' : 'gameover',
    );
  }, []);

  const handleContinueFromEnding = useCallback(() => {
    const isClear = progress.ending === 'NORMAL' || progress.ending === 'TRUE';
    const targetSite: SiteId = isClear ? 'phosphor' : 'monitor';
    updateBrowserRoute(targetSite);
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
    updateBrowserRoute('vault');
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

  if (screenState === 'true_sequence') {
    return (
      <TrueEndFourthMatchSequence
        onProceedToEnding={() => {
          window.scrollTo({ top: 0 });
          setScreenState('gameover');
        }}
      />
    );
  }

  if (screenState === 'teaser_sequence') {
    return (
      <NextCaseBlogTeaser
        onComplete={() => {
          window.scrollTo({ top: 0 });
          setScreenState('gameover');
        }}
      />
    );
  }

  if (screenState === 'bad_sequence') {
    return (
      <BadEndWarmthSequence
        onProceedToEnding={() => {
          window.scrollTo({ top: 0 });
          setScreenState('gameover');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen">
      {screenTransition === 'ignite' && (
        <div
          data-screen-transition="ignite"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 animate-screen-ignite bg-[radial-gradient(circle_at_50%_46%,rgba(255,251,235,0.98),rgba(251,191,36,0.92)_38%,rgba(217,119,6,0.82)_72%,rgba(120,53,15,0.92)_100%)]"
        />
      )}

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
            <div className="w-full max-w-md border border-emerald-900/70 bg-[#0b1210] p-6 space-y-4">
              <div className="text-xs font-mono-tabular text-emerald-400">
                403 ACCESS DENIED · ROOT AUTH REQUIRED
              </div>
              <h1 className="text-lg font-bold text-white">
                CORE VAULT 認証要求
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
          onReopenSequence={
            progress.ending === 'TRUE'
              ? () => {
                  window.scrollTo({ top: 0 });
                  setScreenState('true_sequence');
                }
              : progress.ending === 'BAD'
              ? () => {
                  window.scrollTo({ top: 0 });
                  setScreenState('bad_sequence');
                }
              : undefined
          }
          onOpenTeaser={
            progress.ending === 'TRUE'
              ? () => {
                  window.scrollTo({ top: 0 });
                  setScreenState('teaser_sequence');
                }
              : undefined
          }
          onRestart={handleStartNew}
        />
      )}
    </div>
  );
}
