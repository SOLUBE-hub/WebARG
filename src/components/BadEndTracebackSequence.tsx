import { useEffect, useRef, useState } from 'react';
import { Crosshair, MapPin, ShieldAlert, Terminal, Wifi } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { FictionNotice } from './FictionNotice';

interface BadEndTracebackSequenceProps {
  onProceedToEnding: () => void;
}

type SequencePhase = 'breach' | 'tracing' | 'pinpoint' | 'locked' | 'blackout';

interface TraceHop {
  step: number;
  node: string;
  ip: string;
  region: string;
  latencyMs: string;
  mapX: number;
  mapY: number;
}

interface TelemetrySnapshot {
  step: number;
  phase: SequencePhase;
  latText: string;
  lngText: string;
  accuracyText: string;
  resolvedAddress: string;
  peripheralStatus: string;
  dispatchStatus: string;
  zoomScale: number;
  logs: string[];
}

const TRACE_HOPS: TraceHop[] = [
  {
    step: 1,
    node: 'HS-VAULT-GW',
    ip: '10.4.18.254',
    region: '第4研究棟 保安境界ゲートウェイ',
    latencyMs: '1ms',
    mapX: 82,
    mapY: 74,
  },
  {
    step: 2,
    node: 'TYO-IX-CORE07',
    ip: '203.0.113.42',
    region: '関東広域バックボーン IX',
    latencyMs: '6ms',
    mapX: 66,
    mapY: 60,
  },
  {
    step: 3,
    node: 'STM-EDGE-RTR2',
    ip: '198.51.100.118',
    region: '埼玉県南部 光収容局ノード',
    latencyMs: '11ms',
    mapX: 52,
    mapY: 46,
  },
  {
    step: 4,
    node: 'LOCAL-ONU-884A',
    ip: '192.0.2.204',
    region: '集合住宅光回線終端装置（契約者宅）',
    latencyMs: '15ms',
    mapX: 38,
    mapY: 34,
  },
  {
    step: 5,
    node: 'CLIENT-TERMINAL',
    ip: '192.168.11.7',
    region: '操作端末（カメラ / マイク制御権奪取）',
    latencyMs: '17ms',
    mapX: 34,
    mapY: 31,
  },
];

const TELEMETRY_STAGES: TelemetrySnapshot[] = [
  {
    step: 0,
    phase: 'breach',
    latText: '35.----° N',
    lngText: '139.----° E',
    accuracyText: '半径 120 km',
    resolvedAddress: '日本国内 / 広域ISPルーティング解析中...',
    peripheralStatus: 'OSシェル強制割り込み中...',
    dispatchStatus: '待機中',
    zoomScale: 1,
    logs: [
      '[ALERT] UNAUTHORIZED INTRUSION DETECTED ON HOSHIAKARI-NET',
      '[COUNTERMEASURE] 逆探知デーモン TRACEBACK_v9.4 強制起動',
      '[SYS] クライアント側ブラウザサンドボックスを貫通 · ルート権限奪取',
    ],
  },
  {
    step: 1,
    phase: 'tracing',
    latText: '35.8---° N',
    lngText: '139.6---° E',
    accuracyText: '半径 24 km',
    resolvedAddress: '関東地方 / 広域基幹回線ホップ逆流中',
    peripheralStatus: 'MACアドレス抽出: 4A:8F:2C:18:45:05',
    dispatchStatus: '保安部アラート発報',
    zoomScale: 1.06,
    logs: [
      '[HOP 01] 10.4.18.254 -> 203.0.113.42 (TYO-IX-CORE07) 1ms',
      '[TRACE] VPN / プロキシ偽装パケットを破棄 · 実IPヘッダ再構築',
    ],
  },
  {
    step: 2,
    phase: 'tracing',
    latText: '35.86--° N',
    lngText: '139.64--° E',
    accuracyText: '半径 3.2 km',
    resolvedAddress: '埼玉県南部エリア / 収容局局舎ノード特定',
    peripheralStatus: '周辺Wi-Fi BSSID三角測量を実行中...',
    dispatchStatus: '車両手配準備（第4研究棟 待機班）',
    zoomScale: 1.14,
    logs: [
      '[HOP 02] 203.0.113.42 -> 198.51.100.118 (STM-EDGE-RTR2) 11ms',
      '[GEO] 基地局および近隣BSSID電波強度からエリアを絞り込み完了',
    ],
  },
  {
    step: 3,
    phase: 'pinpoint',
    latText: '35.861-° N',
    lngText: '139.645-° E',
    accuracyText: '半径 180 m',
    resolvedAddress: '埼玉県南区・住宅街ブロック 204号室系統 ONU',
    peripheralStatus: 'WEBCAM / MIC / LOCAL STORAGE: 強制マウント',
    dispatchStatus: '回収班車両 出発（到着予測 04分12秒）',
    zoomScale: 1.24,
    logs: [
      '[HOP 03] 198.51.100.118 -> 192.0.2.204 (LOCAL-ONU-884A) 15ms',
      '[DEVICE] マイク入力および前面カメラの制御ドライバを遠隔ロック',
      '[VOICE] 「見つけた。……第5枠の回収班を現地へ急行させろ」',
    ],
  },
  {
    step: 4,
    phase: 'pinpoint',
    latText: '35.8617° N',
    lngText: '139.6455° E',
    accuracyText: '誤差 2.4 m',
    resolvedAddress: '埼玉県南部・対象建物 2F 室番特定完了',
    peripheralStatus: 'SMART LOCK / NETWORK: 外部制御へ切替',
    dispatchStatus: '被験者番号 MP-05 確保指令 確定',
    zoomScale: 1.34,
    logs: [
      '[HOP 04] 192.0.2.204 -> 192.168.11.7 (CLIENT-TERMINAL) 17ms',
      '[PINPOINT] 35.8617° N, 139.6455° E // 玄関電子錠の解錠コードを送信',
    ],
  },
  {
    step: 5,
    phase: 'locked',
    latText: '35.8617° N',
    lngText: '139.6455° E',
    accuracyText: 'LOCKED ON',
    resolvedAddress: '現在地特定完了 ― 回収班 建物入口へ到達',
    peripheralStatus: 'ALL LOCAL DEVICES HIJACKED // MP-05',
    dispatchStatus: '回収班 確保指令確定',
    zoomScale: 1.4,
    logs: [
      '[TRACEBACK COMPLETE] 侵入者識別コード仮登録: MP-05',
      '[DOOR] 玄関側からの解錠シグナルを確認。間もなく室内に到達します。',
    ],
  },
];

export function BadEndTracebackSequence({ onProceedToEnding }: BadEndTracebackSequenceProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const [phase, setPhase] = useState<SequencePhase>('breach');
  const proceedRef = useRef(onProceedToEnding);
  proceedRef.current = onProceedToEnding;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    soundEngine.playHackIntrusion();
    const timers: number[] = [];

    if (prefersReducedMotion) {
      setStageIndex(5);
      setPhase('locked');
      timers.push(
        window.setTimeout(() => {
          soundEngine.playTargetLocked();
          setPhase('blackout');
        }, 2200),
      );
      timers.push(
        window.setTimeout(() => {
          proceedRef.current();
        }, 2700),
      );
      return () => timers.forEach((id) => window.clearTimeout(id));
    }

    const schedule: Array<{ delay: number; stage: number; sound: 'ping' | 'lock' | 'none' }> = [
      { delay: 900, stage: 1, sound: 'ping' },
      { delay: 1900, stage: 2, sound: 'ping' },
      { delay: 3000, stage: 3, sound: 'ping' },
      { delay: 4200, stage: 4, sound: 'ping' },
      { delay: 5200, stage: 5, sound: 'lock' },
    ];

    schedule.forEach(({ delay, stage, sound }) => {
      timers.push(
        window.setTimeout(() => {
          setStageIndex(stage);
          setPhase(TELEMETRY_STAGES[stage].phase);
          if (sound === 'ping') {
            soundEngine.playTracePing(stage);
          } else if (sound === 'lock') {
            soundEngine.playTargetLocked();
          }
        }, delay),
      );
    });

    timers.push(
      window.setTimeout(() => {
        setPhase('blackout');
      }, 6500),
    );

    timers.push(
      window.setTimeout(() => {
        proceedRef.current();
      }, 7200),
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const currentStage = TELEMETRY_STAGES[stageIndex];
  const visibleLogs = TELEMETRY_STAGES.slice(0, stageIndex + 1).flatMap((s) => s.logs);
  const completedHops = TRACE_HOPS.filter((h) => h.step <= stageIndex);
  const activeTarget = TRACE_HOPS[Math.min(Math.max(stageIndex - 1, 0), TRACE_HOPS.length - 1)];

  return (
    <div
      data-phase={phase}
      data-trace-stage={stageIndex}
      className={`relative min-h-screen bg-[#070204] text-red-100 flex flex-col overflow-hidden select-none ${
        stageIndex === 0 ? 'animate-hack-shake' : ''
      }`}
    >
      {/* Subtle CRT Scanline & Crimson Vignette Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(127,29,29,0.42)_100%)]"
      />

      {/* Brief Horizontal Glitch Interference Bands during initial takeover */}
      {phase === 'breach' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-1/3 h-6 z-20 bg-red-500/20 border-y border-red-400/50 animate-hack-glitch"
        />
      )}

      {/* Hijacked OS Top Bar */}
      <header className="relative z-20 border-b border-red-900/80 bg-[#120408]/95">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <ShieldAlert className="w-5 h-5 text-red-500 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-[11px] sm:text-xs font-mono-tabular font-bold tracking-wider text-red-400 truncate">
                HOSHI-AKARI SECURITY COUNTERMEASURE · KERNEL OVERRIDE ACTIVE
              </div>
              <div className="text-xs sm:text-sm font-semibold text-white truncate">
                端末制御権喪失 ― 接続元位置情報 逆探知プロセス実行中
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onProceedToEnding}
            className="px-3.5 py-1.5 text-xs font-mono-tabular font-semibold border border-red-700 bg-red-950/70 text-red-100 hover:bg-red-800 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            スキップ
          </button>
        </div>
      </header>

      {/* Main Hijacked Desktop Console */}
      <main className="relative z-20 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">
        {/* Urgent Telemetry Strip (Zero-pill tabular layout) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono-tabular text-xs">
          <div className="border border-red-900/80 bg-[#110509] px-3.5 py-2.5">
            <div className="text-[11px] text-red-400/85">逆探知ステータス</div>
            <div className="mt-1 text-sm font-bold text-white">
              {phase === 'locked' || phase === 'blackout' ? 'LOCATED · 座標特定完了' : 'TRACING · 経路逆流中'}
            </div>
          </div>
          <div className="border border-red-900/80 bg-[#110509] px-3.5 py-2.5">
            <div className="text-[11px] text-red-400/85">緯度 / 経度</div>
            <div className="mt-1 text-sm font-bold text-amber-300">
              {currentStage.latText} / {currentStage.lngText}
            </div>
          </div>
          <div className="border border-red-900/80 bg-[#110509] px-3.5 py-2.5">
            <div className="text-[11px] text-red-400/85">測位精度</div>
            <div className="mt-1 text-sm font-bold text-red-300">{currentStage.accuracyText}</div>
          </div>
          <div className="border border-red-900/80 bg-[#110509] px-3.5 py-2.5">
            <div className="text-[11px] text-red-400/85">対応指令</div>
            <div className="mt-1 text-sm font-bold text-white truncate">{currentStage.dispatchStatus}</div>
          </div>
        </div>

        {/* Split Console: Radar First on Mobile so Location Trace is Visible Above the Fold */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
          {/* Left on Desktop / Second on Mobile: Intrusion Shell + Packet Hop Table */}
          <section
            aria-label="逆探知ターミナルログ"
            className="order-2 lg:order-1 lg:col-span-6 border border-red-900/80 bg-[#0c0306] flex flex-col justify-between"
          >
            <div className="px-4 py-2.5 border-b border-red-900/70 bg-[#18060b] flex items-center justify-between gap-2 text-xs font-mono-tabular">
              <span className="flex items-center gap-2 text-red-300 font-semibold min-w-0 truncate">
                <Terminal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">root@hoshiakari-sec:~# ./trace_intruder --lock</span>
              </span>
              <span className="text-red-400 whitespace-nowrap shrink-0">STEP {stageIndex} / 5</span>
            </div>

            <div className="p-4 space-y-4 flex-1 flex flex-col justify-between font-mono-tabular text-xs">
              {/* Progressive Packet Trace Log */}
              <div className="space-y-1.5 leading-relaxed">
                {visibleLogs.map((line, i) => {
                  const isAlert = line.startsWith('[ALERT]') || line.startsWith('[TRACEBACK') || line.startsWith('[DOOR]');
                  const isVoice = line.startsWith('[VOICE]');
                  return (
                    <div
                      key={i}
                      className={
                        isVoice
                          ? 'text-amber-300 font-semibold'
                          : isAlert
                          ? 'text-red-400 font-bold'
                          : 'text-red-100/90'
                      }
                    >
                      {line}
                    </div>
                  );
                })}
              </div>

              {/* Network Route Hops */}
              <div className="border-t border-red-950 pt-3 space-y-2">
                <div className="text-[11px] text-red-400 flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>逆流経路ノード ({completedHops.length} / {TRACE_HOPS.length})</span>
                </div>
                <div className="space-y-1.5">
                  {TRACE_HOPS.map((hop) => {
                    const reached = hop.step <= stageIndex;
                    const isCurrent = hop.step === stageIndex;
                    return (
                      <div
                        key={hop.step}
                        className={`px-2.5 py-1.5 border text-[11px] flex items-center justify-between gap-2 transition-colors ${
                          isCurrent
                            ? 'border-red-500 bg-red-950/60 text-white'
                            : reached
                            ? 'border-red-900/60 bg-[#140509] text-red-200'
                            : 'border-red-950/50 bg-[#090204] text-red-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-bold shrink-0">0{hop.step}</span>
                          <span className="truncate font-semibold">{reached ? hop.node : '--------'}</span>
                          <span className="hidden sm:inline text-red-300/80 truncate">
                            {reached ? `· ${hop.region}` : ''}
                          </span>
                        </div>
                        <span className="shrink-0">
                          {reached ? `${hop.ip} (${hop.latencyMs})` : 'PENDING'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Right on Desktop / First on Mobile: Geolocation Radar & Pinpoint Convergence Map */}
          <section
            aria-label="位置情報特定レーダー"
            className="order-1 lg:order-2 lg:col-span-6 border border-red-900/80 bg-[#0b0306] flex flex-col"
          >
            <div className="px-4 py-2.5 border-b border-red-900/70 bg-[#18060b] flex items-center justify-between text-xs font-mono-tabular">
              <span className="flex items-center gap-2 text-red-300 font-semibold">
                <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                GEO_TRIANGULATION // REALTIME_MAP
              </span>
              <span className={stageIndex >= 5 ? 'text-red-400 font-bold' : 'text-amber-300'}>
                {stageIndex >= 5 ? 'TARGET LOCKED' : 'CONVERGING...'}
              </span>
            </div>

            {/* Vector Tactical Radar Surface */}
            <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] bg-[#060103] overflow-hidden">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full block transition-transform duration-700 ease-out"
                style={{
                  transform: `scale(${currentStage.zoomScale})`,
                  transformOrigin: `${activeTarget.mapX}% ${activeTarget.mapY}%`,
                }}
                aria-hidden="true"
              >
                {/* Tactical Coordinate Grid */}
                <defs>
                  <pattern id="traceGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="rgba(220, 38, 38, 0.16)"
                      strokeWidth="0.35"
                    />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#traceGrid)" />

                {/* Stylized Kanto / Saitama Sector Contours */}
                <path
                  d="M0,78 Q22,68 42,74 T78,62 T100,56"
                  fill="none"
                  stroke="rgba(248, 113, 113, 0.22)"
                  strokeWidth="0.5"
                />
                <path
                  d="M12,18 L34,15 L56,28 L72,22 L88,40 L84,72 L58,86 L24,82 L10,54 Z"
                  fill="rgba(127, 29, 29, 0.12)"
                  stroke="rgba(248, 113, 113, 0.28)"
                  strokeWidth="0.45"
                  strokeDasharray="1.5 1.2"
                />
                {/* Arterial Road Mesh */}
                <path
                  d="M5,42 L95,28 M28,5 L46,95 M16,66 L88,52"
                  fill="none"
                  stroke="rgba(220, 38, 38, 0.18)"
                  strokeWidth="0.35"
                />

                {/* Connected Trace Route Path */}
                {completedHops.length >= 2 && (
                  <polyline
                    points={completedHops.map((h) => `${h.mapX},${h.mapY}`).join(' ')}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="0.7"
                    strokeDasharray="1.6 1"
                  />
                )}

                {/* Reached Intermediate Nodes */}
                {completedHops.map((hop) => (
                  <g key={hop.step}>
                    <circle
                      cx={hop.mapX}
                      cy={hop.mapY}
                      r={hop.step === stageIndex ? 1.8 : 1.1}
                      fill={hop.step === stageIndex ? '#fbbf24' : '#ef4444'}
                    />
                  </g>
                ))}

                {/* Converging Radar Rings around current locked coordinate */}
                {stageIndex >= 1 && (
                  <g>
                    <circle
                      cx={activeTarget.mapX}
                      cy={activeTarget.mapY}
                      r={Math.max(4, 20 - stageIndex * 3.2)}
                      fill="rgba(220, 38, 38, 0.08)"
                      stroke="#ef4444"
                      strokeWidth="0.45"
                    />
                    <circle
                      cx={activeTarget.mapX}
                      cy={activeTarget.mapY}
                      r={Math.max(2.2, 10 - stageIndex * 1.5)}
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="0.35"
                      strokeDasharray="1.2 0.9"
                    />
                    {/* Crosshair lines */}
                    <line
                      x1={activeTarget.mapX}
                      y1={0}
                      x2={activeTarget.mapX}
                      y2={100}
                      stroke="rgba(239, 68, 68, 0.38)"
                      strokeWidth="0.3"
                    />
                    <line
                      x1={0}
                      y1={activeTarget.mapY}
                      x2={100}
                      y2={activeTarget.mapY}
                      stroke="rgba(239, 68, 68, 0.38)"
                      strokeWidth="0.3"
                    />
                  </g>
                )}
              </svg>

              {/* Rotating Radar Sweep Overlay centered over target */}
              {stageIndex >= 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-36 h-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/35 animate-radar-pulse"
                  style={{
                    left: `${activeTarget.mapX}%`,
                    top: `${activeTarget.mapY}%`,
                  }}
                />
              )}

              {/* Target Lock Overlay Badge inside Map */}
              <div className="absolute bottom-3 left-3 right-3 border border-red-800/90 bg-[#0d0306]/92 px-3.5 py-2.5 font-mono-tabular text-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-red-300 font-bold">
                    <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" aria-hidden="true" />
                    推定現在地
                  </span>
                  <span className="text-amber-300 font-bold">{currentStage.accuracyText}</span>
                </div>
                <div className="text-sm font-sans font-semibold text-white">
                  {currentStage.resolvedAddress}
                </div>
                <div className="text-[11px] text-red-300/85">
                  {currentStage.peripheralStatus}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Locked-On Final Warning Banner before screen blackout */}
        {stageIndex >= 5 && (
          <div
            role="status"
            className="border border-red-500 bg-red-950/85 px-4 py-3 flex flex-wrap items-center justify-between gap-3 font-mono-tabular text-xs sm:text-sm text-white"
          >
            <span className="font-bold tracking-wide">
              [SYSTEM LOCK] 被験者 MP-05 座標確定 ― 玄関電子錠の遠隔解錠を実行
            </span>
            <span className="text-red-200">35.8617° N, 139.6455° E</span>
          </div>
        )}
      </main>

      <footer className="relative z-20 border-t border-red-950 bg-[#080203] px-4 py-3 text-center">
        <FictionNotice tone="dark" />
      </footer>

      {/* Sudden Power-Off Blackout Transition */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-40 bg-[#030101] transition-opacity duration-500 ${
          phase === 'blackout' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
