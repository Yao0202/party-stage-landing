import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  Banknote,
  Monitor,
  RotateCcw,
  Smartphone,
  Sparkles,
  Trophy,
  UserX,
} from 'lucide-react';
import {
  MERIT_DANMAKU,
  MOCK_EMPLOYEES,
  MockEmployee,
  SimulatorTabId,
  STAGE_IMAGES,
} from '../data/content';

interface HeroSimulatorProps {
  activeTab: SimulatorTabId;
  onChangeTab: (tab: SimulatorTabId) => void;
}

interface FloatingMerit {
  id: number;
  text: string;
  leftPct: number;
  topPct: number;
}

interface ConfettiPiece {
  id: number;
  color: string;
  tx: string;
  ty: string;
  rot: string;
  size: number;
}

const TABS: { id: SimulatorTabId; label: string }[] = [
  { id: 'muyu', label: '敲木魚積功德' },
  { id: 'money', label: '瘋狂數鈔票' },
  { id: 'lottery', label: '3D 星空抽獎預覽' },
];

const SPHERE_RADIUS = 88;

export function HeroSimulator({ activeTab, onChangeTab }: HeroSimulatorProps) {
  // --- Muyu State ---
  const [meritCount, setMeritCount] = useState(1288);
  const [myMerits, setMyMerits] = useState(12);
  const [fishBouncing, setFishBouncing] = useState(false);
  const [floatingMerits, setFloatingMerits] = useState<FloatingMerit[]>([]);
  const meritSeqRef = useRef(0);

  // --- Money Counting State ---
  const [myCash, setMyCash] = useState(18000);
  const [flyingBills, setFlyingBills] = useState<number[]>([]);
  const billSeqRef = useRef(0);
  const swipeStartYRef = useRef<number | null>(null);

  // --- 3D Lottery State ---
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<MockEmployee | null>(null);
  const [voidedIds, setVoidedIds] = useState<string[]>([]);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [lotteryImageError, setLotteryImageError] = useState(false);
  const spinTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current !== null) {
        window.clearTimeout(spinTimerRef.current);
      }
    };
  }, []);

  // Precompute Fibonacci sphere positions for 18 employee avatar cards
  const sphereNodes = useMemo(() => {
    const total = MOCK_EMPLOYEES.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return MOCK_EMPLOYEES.map((emp, idx) => {
      const y = 1 - (idx / (total - 1)) * 2; // 1 to -1
      const latRad = Math.asin(y);
      const lonRad = goldenAngle * idx;
      const rotY = (lonRad * 180) / Math.PI;
      const rotX = (latRad * 180) / Math.PI;
      return { emp, rotY, rotX };
    });
  }, []);

  // --- Handlers: Muyu ---
  const handleTapMuyu = () => {
    meritSeqRef.current += 1;
    const id = meritSeqRef.current;
    const phrase = MERIT_DANMAKU[id % MERIT_DANMAKU.length];

    setMeritCount((c) => c + 1);
    setMyMerits((c) => c + 1);
    setFishBouncing(false);
    window.requestAnimationFrame(() => setFishBouncing(true));

    const item: FloatingMerit = {
      id,
      text: phrase,
      leftPct: 16 + ((id * 29) % 66),
      topPct: 32 + ((id * 17) % 34),
    };
    setFloatingMerits((prev) => [...prev.slice(-8), item]);
    window.setTimeout(() => {
      setFloatingMerits((prev) => prev.filter((f) => f.id !== id));
    }, 1350);
  };

  // --- Handlers: Money ---
  const handleSwipeMoney = () => {
    billSeqRef.current += 1;
    const id = billSeqRef.current;
    setMyCash((c) => c + 1000);
    setFlyingBills((prev) => [...prev.slice(-6), id]);
    window.setTimeout(() => {
      setFlyingBills((prev) => prev.filter((b) => b !== id));
    }, 430);
  };

  const handleBillPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    swipeStartYRef.current = e.clientY;
  };

  const handleBillPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (swipeStartYRef.current === null) return;
    const deltaY = swipeStartYRef.current - e.clientY;
    swipeStartYRef.current = null;
    // Trigger on upward swipe OR regular click
    if (deltaY >= -12) {
      handleSwipeMoney();
    }
  };

  // --- Handlers: 3D Lottery ---
  const triggerConfetti = () => {
    const colors = ['#F5B041', '#D92638', '#FDE68A', '#FB7185', '#FFFFFF'];
    const pieces: ConfettiPiece[] = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.2;
      const dist = 55 + (i % 5) * 24;
      return {
        id: Date.now() + i,
        color: colors[i % colors.length],
        tx: `${Math.round(Math.cos(angle) * dist)}px`,
        ty: `${Math.round(Math.sin(angle) * dist - 14)}px`,
        rot: `${(i % 2 === 0 ? 1 : -1) * (140 + i * 18)}deg`,
        size: i % 3 === 0 ? 7 : 5,
      };
    });
    setConfetti(pieces);
    window.setTimeout(() => setConfetti([]), 1200);
  };

  const runLotteryDraw = (excludeId?: string) => {
    if (isSpinning) return;

    const updatedVoided = excludeId ? [...voidedIds, excludeId] : voidedIds;
    if (excludeId) {
      setVoidedIds(updatedVoided);
    }

    const eligible = MOCK_EMPLOYEES.filter(
      (e) => !updatedVoided.includes(e.id) && e.id !== winner?.id
    );
    const pool = eligible.length > 0 ? eligible : MOCK_EMPLOYEES;

    setWinner(null);
    setIsSpinning(true);

    if (spinTimerRef.current !== null) {
      window.clearTimeout(spinTimerRef.current);
    }

    spinTimerRef.current = window.setTimeout(() => {
      const picked = pool[Math.floor(Math.random() * pool.length)];
      setIsSpinning(false);
      setWinner(picked);
      triggerConfetti();
    }, 1350);
  };

  const resetCurrentDemo = () => {
    if (activeTab === 'muyu') {
      setMeritCount(1288);
      setMyMerits(12);
      setFloatingMerits([]);
    } else if (activeTab === 'money') {
      setMyCash(18000);
      setFlyingBills([]);
    } else {
      setIsSpinning(false);
      setWinner(null);
      setVoidedIds([]);
      setConfetti([]);
    }
  };

  const cashLeaderboard = useMemo(() => {
    const players = [
      { name: '陳宇翔', amount: 26000, isYou: false },
      { name: '林思妤', amount: 22000, isYou: false },
      { name: '你 (體驗者)', amount: myCash, isYou: true },
      { name: '張家豪', amount: 15000, isYou: false },
    ];
    const maxVal = Math.max(30000, ...players.map((p) => p.amount));
    return players
      .sort((a, b) => b.amount - a.amount)
      .map((p) => ({
        ...p,
        heightPct: Math.max(18, Math.round((p.amount / maxVal) * 100)),
      }));
  }, [myCash]);

  return (
    <div id="live-simulator" className="glass-card relative rounded-2xl p-4 sm:p-5">
      {/* Simulator Top Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div
          role="tablist"
          aria-label="互動舞台即時模擬模式"
          className="flex items-center gap-1 rounded-xl bg-[#07090F] p-1"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onChangeTab(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all duration-150 sm:px-3 ${
                  active
                    ? 'bg-gradient-to-r from-[#D92638] to-[#F5B041] text-[#0B0D14] shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={resetCurrentDemo}
          aria-label="重置模擬狀態"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-amber-500/40 hover:text-[#F5B041]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          重置
        </button>
      </div>

      {/* Dual-Screen Stage + Smartphone Layout */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-stretch">
        {/* LEFT: Mini Stage Projector Screen (7 cols on md+) */}
        <div className="flex flex-col md:col-span-7">
          <div className="mb-2 flex items-center justify-between text-xs text-neutral-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-neutral-200">
              <Monitor className="h-3.5 w-3.5 text-[#F5B041]" aria-hidden="true" />
              舞台投影大螢幕
            </span>
            <span className="font-mono-num text-[11px] text-neutral-400">16:9 同步預覽</span>
          </div>

          <div className="relative flex min-h-[280px] flex-1 flex-col justify-between overflow-hidden rounded-xl border border-amber-500/25 bg-[#07080E] p-4 shadow-inner">
            {/* Ambient Stage Background */}
            {activeTab === 'lottery' && !lotteryImageError ? (
              <img
                src={STAGE_IMAGES.cosmosBackdrop}
                alt="3D 星空抽獎背景"
                referrerPolicy="no-referrer"
                onError={() => setLotteryImageError(true)}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
              />
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(245,176,65,0.16),transparent_62%),radial-gradient(circle_at_85%_85%,rgba(217,38,56,0.16),transparent_55%)]"
              />
            )}

            {/* === STAGE MODE 1: MUYU === */}
            {activeTab === 'muyu' && (
              <>
                <div className="relative z-10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F5B041]">全場功德總池</span>
                  <span className="font-mono-num text-neutral-300">在線 248 人</span>
                </div>

                {/* Floating Merit Danmaku Layer */}
                <div
                  aria-live="polite"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                >
                  {floatingMerits.map((item) => (
                    <span
                      key={item.id}
                      style={{ left: `${item.leftPct}%`, top: `${item.topPct}%` }}
                      className="animate-float-merit absolute whitespace-nowrap text-sm font-bold text-[#F5B041] drop-shadow-[0_2px_10px_rgba(245,176,65,0.55)]"
                    >
                      {item.text}
                    </span>
                  ))}
                </div>

                <div className="relative z-10 my-auto flex flex-col items-center py-3 text-center">
                  <div className="text-[11px] font-medium text-neutral-400">全場累積功德值</div>
                  <div className="font-mono-num mt-1 bg-gradient-to-b from-[#FFF3D1] via-[#F5B041] to-[#D97706] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent">
                    {meritCount.toLocaleString()}
                  </div>
                  <div className="mt-2 text-xs text-neutral-300">
                    請點擊右側手機木魚，觸發舞台金光彈幕
                  </div>
                </div>

                <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-white/10 pt-2.5 text-center text-[11px]">
                  <div className="rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <div className="truncate text-neutral-400">1. 林思妤</div>
                    <div className="font-mono-num font-bold text-[#F5B041]">168 次</div>
                  </div>
                  <div className="rounded-lg bg-amber-500/15 px-2 py-1.5 ring-1 ring-amber-500/35">
                    <div className="truncate font-semibold text-white">你 (體驗者)</div>
                    <div className="font-mono-num font-bold text-[#F5B041]">{myMerits} 次</div>
                  </div>
                  <div className="rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <div className="truncate text-neutral-400">3. 陳宇翔</div>
                    <div className="font-mono-num font-bold text-neutral-200">142 次</div>
                  </div>
                </div>
              </>
            )}

            {/* === STAGE MODE 2: MONEY === */}
            {activeTab === 'money' && (
              <>
                <div className="relative z-10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F5B041]">瘋狂數鈔票・即時排行</span>
                  <span className="font-mono-num text-[#F5B041]">
                    你累計 NT$ {myCash.toLocaleString()}
                  </span>
                </div>

                <div className="relative z-10 mt-4 flex h-44 items-end justify-around gap-3 px-2 pt-4">
                  {cashLeaderboard.map((player) => (
                    <div
                      key={player.name}
                      className="flex h-full flex-1 flex-col items-center justify-end"
                    >
                      <span
                        className={`font-mono-num mb-1.5 text-[11px] font-bold ${
                          player.isYou ? 'text-[#F5B041]' : 'text-neutral-300'
                        }`}
                      >
                        ${(player.amount / 1000).toFixed(0)}k
                      </span>
                      <div className="flex w-full max-w-[46px] flex-1 items-end">
                        <div
                          style={{ height: `${player.heightPct}%` }}
                          className={`w-full rounded-t-md transition-all duration-200 ${
                            player.isYou
                              ? 'bg-gradient-to-t from-[#D92638] via-[#E87A24] to-[#F5B041] shadow-[0_0_18px_rgba(245,176,65,0.45)]'
                              : 'bg-gradient-to-t from-white/10 to-white/30'
                          }`}
                        />
                      </div>
                      <span
                        className={`mt-2 max-w-full truncate text-[11px] ${
                          player.isYou ? 'font-bold text-white' : 'text-neutral-400'
                        }`}
                      >
                        {player.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="relative z-10 mt-2 border-t border-white/10 pt-2 text-center text-[11px] text-neutral-400">
                  在右側手機上滑或點擊大鈔，大螢幕現金柱狀圖即時竄升
                </div>
              </>
            )}

            {/* === STAGE MODE 3: 3D LOTTERY === */}
            {activeTab === 'lottery' && (
              <>
                <div className="relative z-10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F5B041]">3D 星空球體抽獎・頭獎</span>
                  <span className="font-mono-num text-neutral-300">
                    抽獎池 {MOCK_EMPLOYEES.length - voidedIds.length} 人
                  </span>
                </div>

                {/* 3D CSS Rotating Fibonacci Sphere */}
                <div className="sphere-scene relative z-10 flex flex-1 items-center justify-center py-2">
                  <div
                    className={`sphere-rotator relative h-[185px] w-[185px] ${
                      isSpinning ? 'spinning-fast' : ''
                    }`}
                  >
                    {sphereNodes.map(({ emp, rotY, rotX }) => {
                      const isVoided = voidedIds.includes(emp.id);
                      return (
                        <div
                          key={emp.id}
                          style={{
                            transform: `rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(${SPHERE_RADIUS}px)`,
                          }}
                          className={`absolute left-1/2 top-1/2 -ml-6 -mt-4 flex h-8 w-12 flex-col items-center justify-center rounded border text-center shadow-sm ${
                            isVoided
                              ? 'border-white/10 bg-neutral-900/70 opacity-30'
                              : 'border-amber-400/50 bg-[#141726]/90'
                          }`}
                        >
                          <span className="text-[10px] font-bold leading-none text-[#F5F3EF]">
                            {emp.initials}
                          </span>
                          <span className="mt-0.5 text-[7px] leading-none text-amber-300/80">
                            {emp.id}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Confetti Burst Layer */}
                  {confetti.length > 0 && (
                    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
                      {confetti.map((piece) => (
                        <span
                          key={piece.id}
                          style={
                            {
                              backgroundColor: piece.color,
                              width: `${piece.size}px`,
                              height: `${piece.size}px`,
                              '--tx': piece.tx,
                              '--ty': piece.ty,
                              '--rot': piece.rot,
                            } as React.CSSProperties
                          }
                          className="animate-confetti absolute rounded-[1px]"
                        />
                      ))}
                    </div>
                  )}

                  {/* Winner Spotlight Overlay */}
                  {winner && !isSpinning && (
                    <div className="animate-winner-reveal absolute inset-x-3 z-20 rounded-xl border border-[#F5B041]/70 bg-[#111320]/95 p-3.5 text-center shadow-[0_12px_36px_rgba(217,38,56,0.35)] backdrop-blur-md">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F5B041]">
                        <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                        頭獎得主・iPhone 17 Pro 256GB
                      </div>
                      <div className="mt-2 flex items-center justify-center gap-3">
                        <div
                          style={{ backgroundColor: winner.accent }}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-black text-[#0B0D14] ring-2 ring-[#F5B041]"
                        >
                          {winner.initials}
                        </div>
                        <div className="text-left">
                          <div className="text-lg font-extrabold leading-tight text-white">
                            {winner.name}
                          </div>
                          <div className="text-xs text-neutral-300">
                            {winner.dept} · 年資 {winner.tenure}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => runLotteryDraw(winner.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 text-[11px] font-semibold text-rose-200 transition-colors hover:bg-rose-500/25"
                        >
                          <UserX className="h-3 w-3" aria-hidden="true" />
                          未到場作廢補抽
                        </button>
                        <button
                          type="button"
                          onClick={() => runLotteryDraw()}
                          className="rounded-md bg-[#F5B041] px-2.5 py-1 text-[11px] font-bold text-[#0B0D14] transition-colors hover:bg-[#f7be60]"
                        >
                          再抽一位
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-neutral-400">
                  <span>{isSpinning ? '星軌高速鎖定幸運兒中...' : '斐波那契 3D 球面即時運算'}</span>
                  <span className="font-mono-num text-[#F5B041]">60 FPS</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* RIGHT: Mini Smartphone Controller Frame (5 cols on md+) */}
        <div className="flex flex-col md:col-span-5">
          <div className="mb-2 flex items-center justify-between text-xs text-neutral-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-neutral-200">
              <Smartphone className="h-3.5 w-3.5 text-[#F5B041]" aria-hidden="true" />
              員工手機端操作
            </span>
            <span className="text-[11px] text-[#F5B041]">點此互動試玩</span>
          </div>

          <div className="relative mx-auto flex min-h-[280px] w-full max-w-[260px] flex-1 flex-col justify-between rounded-[24px] border-2 border-amber-500/35 bg-gradient-to-b from-[#171A29] to-[#0D0F19] p-3.5 shadow-[0_14px_32px_rgba(0,0,0,0.45)] md:max-w-none">
            {/* Phone Notch */}
            <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-white/15" aria-hidden="true" />

            {/* === PHONE MODE 1: MUYU === */}
            {activeTab === 'muyu' && (
              <div className="flex flex-1 flex-col items-center justify-between py-1 text-center">
                <div className="text-xs text-neutral-300">
                  個人功德：<span className="font-mono-num font-bold text-[#F5B041]">{myMerits}</span>
                </div>

                <button
                  type="button"
                  onClick={handleTapMuyu}
                  className={`group relative my-2 flex h-32 w-32 select-none flex-col items-center justify-center rounded-full border border-amber-400/40 bg-gradient-to-b from-amber-500/20 to-[#D92638]/20 shadow-[0_0_24px_rgba(245,176,65,0.2)] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B041] ${
                    fishBouncing ? 'animate-fish-hit' : ''
                  }`}
                >
                  {/* Stylized Golden Wooden Fish SVG */}
                  <svg
                    viewBox="0 0 96 76"
                    className="h-20 w-20 drop-shadow-[0_4px_10px_rgba(245,176,65,0.4)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="muyuGold" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FDE68A" />
                        <stop offset="55%" stopColor="#F5B041" />
                        <stop offset="100%" stopColor="#B45309" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M14 44 C14 22, 34 10, 56 12 C74 14, 84 26, 84 42 C84 58, 70 66, 48 66 C26 66, 14 58, 14 44 Z"
                      fill="url(#muyuGold)"
                    />
                    <path
                      d="M52 40 L82 40"
                      stroke="#1F1306"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <circle cx="48" cy="40" r="6" fill="#1F1306" />
                    <path
                      d="M28 28 Q42 20 56 26"
                      stroke="#FFFBEB"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.7"
                    />
                  </svg>
                  <span className="mt-0.5 text-[11px] font-bold text-[#FDE68A]">點我敲木魚</span>
                </button>

                <div className="text-[11px] text-neutral-400">連點加速累積全場功德</div>
              </div>
            )}

            {/* === PHONE MODE 2: MONEY === */}
            {activeTab === 'money' && (
              <div className="flex flex-1 flex-col items-center justify-between py-1 text-center">
                <div className="text-xs text-neutral-300">
                  我的戰果：<span className="font-mono-num font-bold text-[#F5B041]">NT$ {myCash.toLocaleString()}</span>
                </div>

                <div className="relative my-2 flex h-36 w-full items-center justify-center overflow-hidden">
                  {/* Flying banknotes */}
                  {flyingBills.map((id) => (
                    <div
                      key={id}
                      className="animate-bill-fly pointer-events-none absolute z-20 flex h-16 w-28 items-center justify-between rounded-md border border-sky-200/60 bg-gradient-to-r from-[#2D5F8B] via-[#3A7CA5] to-[#234C70] px-2.5 text-white shadow-lg"
                    >
                      <span className="font-mono-num text-xs font-extrabold">1000</span>
                      <span className="text-[10px] font-bold text-amber-200">壹仟圓</span>
                    </div>
                  ))}

                  <button
                    type="button"
                    onPointerDown={handleBillPointerDown}
                    onPointerUp={handleBillPointerUp}
                    className="group relative z-10 flex h-24 w-36 cursor-grab select-none flex-col justify-between rounded-lg border border-sky-300/50 bg-gradient-to-br from-[#2B587E] via-[#3B78A8] to-[#1D3E5C] p-3 text-left shadow-[0_8px_20px_rgba(0,0,0,0.45)] transition-transform active:scale-95 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B041]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-sm font-extrabold text-white">1000</span>
                      <Banknote className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-medium text-sky-100/90">中華民國</span>
                      <span className="text-xs font-bold tracking-widest text-amber-200">壹仟圓</span>
                    </div>
                  </button>
                </div>

                <div className="inline-flex items-center gap-1 text-[11px] font-medium text-[#F5B041]">
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  向上滑動或點擊瘋狂數鈔
                </div>
              </div>
            )}

            {/* === PHONE MODE 3: LOTTERY REMOTE === */}
            {activeTab === 'lottery' && (
              <div className="flex flex-1 flex-col items-center justify-between py-1 text-center">
                <div className="text-xs text-neutral-300">主持人平板 / 手機遙控</div>

                <div className="my-2 w-full space-y-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="text-[11px] text-neutral-400">目前開獎項目</div>
                  <div className="text-sm font-bold text-[#F5F3EF]">頭獎・iPhone 17 Pro</div>
                  <button
                    type="button"
                    disabled={isSpinning}
                    onClick={() => runLotteryDraw()}
                    className="btn-gold flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-extrabold disabled:opacity-60"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    {isSpinning ? '星軌鎖定中...' : '模擬開獎'}
                  </button>
                </div>

                <div className="text-[11px] text-neutral-400">
                  支援單抽特寫與 10 人連抽排版
                </div>
              </div>
            )}

            {/* Home indicator */}
            <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-white/15" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
