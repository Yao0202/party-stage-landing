import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  GAME_CATEGORIES,
  GAME_MODULES,
  GameCategory,
  GameModule,
  SimulatorTabId,
  STAGE_IMAGES,
} from '../data/content';

interface GamesShowcaseProps {
  onLaunchSimulatorTab: (tab: SimulatorTabId) => void;
  onOpenSandbox: () => void;
}

function StageVisualPreview({ moduleId }: { moduleId: string }) {
  const [cosmosErr, setCosmosErr] = useState(false);

  switch (moduleId) {
    case 'horse':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#141728] via-[#0E111E] to-[#1D0F16] p-4">
          <div className="flex items-center justify-between text-[11px] text-neutral-400">
            <span className="font-semibold text-[#F5B041]">最後 5 秒・氮氣衝刺</span>
            <span className="font-mono-num text-rose-400">00:04.8</span>
          </div>
          <div className="mt-4 space-y-3">
            {[
              { name: '林思妤', pct: 86, color: 'from-[#D92638] to-[#F5B041]', rank: '1st' },
              { name: '陳宇翔', pct: 74, color: 'from-amber-600 to-amber-300', rank: '2nd' },
              { name: '黃筱涵', pct: 62, color: 'from-rose-700 to-rose-400', rank: '3rd' },
            ].map((racer) => (
              <div key={racer.name} className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-neutral-200">
                    <span className="font-mono-num mr-1.5 text-[#F5B041]">{racer.rank}</span>
                    {racer.name}
                  </span>
                  <span className="font-mono-num text-neutral-400">{racer.pct}m</span>
                </div>
                <div className="relative h-2.5 w-full rounded-full bg-white/10">
                  <div
                    style={{ width: `${racer.pct}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${racer.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'money':
      return (
        <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#131826] via-[#0C101B] to-[#1B150B] p-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#F5B041]">現金堆疊即時榜</span>
            <span className="font-mono-num text-neutral-300">NT$ 1,284,000</span>
          </div>
          <div className="flex h-24 items-end justify-around gap-2.5 px-2">
            {[
              { label: '陳宇翔', h: 68, gold: false },
              { label: '林思妤', h: 95, gold: true },
              { label: '張家豪', h: 78, gold: false },
              { label: '許書瑋', h: 52, gold: false },
            ].map((bar) => (
              <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end">
                <div
                  style={{ height: `${bar.h}%` }}
                  className={`w-full max-w-[38px] rounded-t-md ${
                    bar.gold
                      ? 'bg-gradient-to-t from-[#D92638] via-[#E87A24] to-[#F5B041]'
                      : 'bg-white/20'
                  }`}
                />
                <span className="mt-1.5 text-[10px] text-neutral-400">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'muyu':
      return (
        <div className="relative flex h-44 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#18131A] via-[#0D0F18] to-[#1E150B] p-4">
          <span className="absolute left-4 top-4 text-xs font-bold text-[#F5B041]/85">
            準時下班 +1
          </span>
          <span className="absolute right-5 top-8 text-xs font-bold text-amber-200/80">
            年終加倍！
          </span>
          <span className="absolute bottom-4 left-6 text-[11px] font-medium text-rose-300/80">
            Bug 全退散
          </span>
          <svg viewBox="0 0 96 76" className="h-16 w-16" aria-hidden="true">
            <defs>
              <linearGradient id="cardMuyu" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="55%" stopColor="#F5B041" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>
            <path
              d="M14 44 C14 22, 34 10, 56 12 C74 14, 84 26, 84 42 C84 58, 70 66, 48 66 C26 66, 14 58, 14 44 Z"
              fill="url(#cardMuyu)"
            />
            <path d="M52 40 L82 40" stroke="#1F1306" strokeWidth="5" strokeLinecap="round" />
            <circle cx="48" cy="40" r="6" fill="#1F1306" />
          </svg>
          <div className="font-mono-num mt-2 text-lg font-extrabold text-[#F5B041]">
            功德累積 88,640
          </div>
        </div>
      );

    case 'tug':
      return (
        <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-r from-[#260D15] via-[#0E111B] to-[#0D1A2D] p-4">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#FB7185]">紅隊 14,280 N</span>
            <span className="text-[#F5B041]">VS</span>
            <span className="text-sky-400">藍隊 13,640 N</span>
          </div>
          <div className="my-auto">
            <div className="relative flex h-5 items-center rounded-full bg-white/10 p-1">
              <div className="h-full w-[56%] rounded-l-full bg-gradient-to-r from-[#D92638] to-[#F43F5E]" />
              <div className="z-10 -mx-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0B0D14] bg-[#F5B041] text-[10px] font-black text-[#0B0D14] shadow-md">
                拉
              </div>
              <div className="h-full flex-1 rounded-r-full bg-gradient-to-r from-sky-500 to-blue-600" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-neutral-400">
            <span>桌次 1–12 自動編入紅隊</span>
            <span>桌次 13–24 自動編入藍隊</span>
          </div>
        </div>
      );

    case 'balloon':
      return (
        <div className="relative flex h-44 w-full items-center justify-around overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#190F17] via-[#0D101B] to-[#0D1726] p-4">
          <div className="flex flex-col items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#FB7185] via-[#D92638] to-[#881337] shadow-[0_0_24px_rgba(217,38,56,0.4)]">
              <span className="font-mono-num text-sm font-extrabold text-white">92%</span>
            </div>
            <span className="mt-2 text-xs font-semibold text-rose-300">紅隊即將撐爆</span>
          </div>
          <span className="font-mono-num text-xs font-bold text-[#F5B041]">壓力比拼</span>
          <div className="flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 via-blue-500 to-blue-900 shadow-[0_0_18px_rgba(56,189,248,0.3)]">
              <span className="font-mono-num text-xs font-extrabold text-white">76%</span>
            </div>
            <span className="mt-2 text-xs font-semibold text-sky-300">藍隊加速充氣</span>
          </div>
        </div>
      );

    case 'bingo':
      return (
        <div className="relative flex h-44 w-full items-center justify-between gap-4 overflow-hidden rounded-xl border border-white/10 bg-[#0D101B] p-4">
          <div className="grid grid-cols-5 gap-1">
            {[
              12, 24, 31, 48, 62, 7, 19, 39, 51, 68, 3, 27, 0, 55, 71, 14, 21, 35, 49, 66, 9, 18,
              42, 58, 74,
            ].map((num, idx) => {
              const isWinningLine = idx >= 10 && idx <= 14;
              const isMarked = isWinningLine || idx === 0 || idx === 6 || idx === 18 || idx === 24;
              return (
                <div
                  key={idx}
                  className={`font-mono-num flex h-6 w-6 items-center justify-center rounded text-[10px] font-bold ${
                    isWinningLine
                      ? 'bg-[#F5B041] text-[#0B0D14]'
                      : isMarked
                        ? 'bg-[#D92638]/75 text-white'
                        : 'bg-white/[0.06] text-neutral-400'
                  }`}
                >
                  {num === 0 ? '★' : num}
                </div>
              );
            })}
          </div>
          <div className="flex-1 text-right">
            <div className="text-[11px] text-neutral-400">最新開出球號</div>
            <div className="font-mono-num mt-1 text-3xl font-black text-[#F5B041]">55</div>
            <div className="mt-2 text-xs font-semibold text-emerald-300">3 位同仁達成連線</div>
            <div className="text-[11px] text-neutral-400">12 位聽牌中</div>
          </div>
        </div>
      );

    case 'lottery3d':
    default:
      return (
        <div className="relative flex h-52 w-full flex-col justify-between overflow-hidden rounded-xl border border-amber-500/30 bg-[#07080F] p-5 md:h-full md:min-h-[220px]">
          {!cosmosErr ? (
            <img
              src={STAGE_IMAGES.cosmosBackdrop}
              alt="Three.js 3D 星空球體抽獎視覺背景"
              referrerPolicy="no-referrer"
              onError={() => setCosmosErr(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
            />
          ) : (
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,176,65,0.22),transparent_65%)]" />
          )}
          <div className="relative z-10 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#F5B041]">Three.js 斐波那契 3D 星空球體</span>
            <span className="font-mono-num text-neutral-300">單抽特寫 / 10 人連抽</span>
          </div>

          <div className="relative z-10 my-auto flex items-center justify-center py-4">
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-amber-400/35 bg-amber-500/5 shadow-[0_0_50px_rgba(245,176,65,0.22)]">
              <div className="absolute inset-2 rounded-full border border-dashed border-amber-400/35" />
              <div className="grid grid-cols-3 gap-1.5">
                {['思妤', '宇翔', '筱涵', '家豪', '書瑋', '宜庭'].map((name, i) => (
                  <span
                    key={name}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                      i === 1
                        ? 'bg-[#F5B041] text-[#0B0D14]'
                        : 'border border-amber-400/30 bg-[#121526]/90 text-neutral-200'
                    }`}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[11px] text-neutral-300">
            <span>支援 LINE 頭貼與年資條件篩選</span>
            <span>一鍵匯出 Excel 核銷報表</span>
          </div>
        </div>
      );
  }
}

export function GamesShowcase({ onLaunchSimulatorTab, onOpenSandbox }: GamesShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>('all');

  const filteredModules =
    selectedCategory === 'all'
      ? GAME_MODULES
      : GAME_MODULES.filter((m) => m.category === selectedCategory);

  const handleCardAction = (mod: GameModule) => {
    if (mod.simulatorTab) {
      onLaunchSimulatorTab(mod.simulatorTab);
    } else {
      onOpenSandbox();
    }
  };

  return (
    <section id="showcase" className="relative scroll-mt-20 border-t border-white/[0.06] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Category Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F5B041]">6 款互動遊戲與 3D 抽獎功能展示</p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F5F3EF] sm:text-4xl">
              從暖場破冰到壓軸大獎，一站式炒熱全場
            </h2>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="遊戲模組分類篩選"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-amber-500/20 bg-[#0F121D] p-1.5"
          >
            {GAME_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 sm:text-sm ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D92638] to-[#F5B041] text-[#0B0D14] shadow-sm'
                      : 'text-neutral-300 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredModules.map((mod) => {
            const spanWide = Boolean(mod.featured && (selectedCategory === 'all' || selectedCategory === 'lottery'));
            return (
              <article
                key={mod.id}
                className={`glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6 ${
                  spanWide ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className={spanWide ? 'grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center' : ''}>
                  <div className={spanWide ? 'md:col-span-6' : ''}>
                    <StageVisualPreview moduleId={mod.id} />
                  </div>

                  <div className={spanWide ? 'md:col-span-6' : 'mt-5'}>
                    {/* Clean unboxed typographic metadata kicker */}
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <span className="font-mono-num font-bold text-[#F5B041]">{mod.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.playerMode}</span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold text-[#F5F3EF]">{mod.title}</h3>

                    <div className="mt-3.5 space-y-2 text-sm leading-relaxed text-neutral-300">
                      <p>
                        <span className="font-semibold text-neutral-100">手機互動：</span>
                        {mod.interaction}
                      </p>
                      <p>
                        <span className="font-semibold text-neutral-100">大螢幕效果：</span>
                        {mod.stageVisual}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => handleCardAction(mod)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5B041] transition-colors hover:text-[#FDE68A]"
                      >
                        {mod.simulatorTab ? (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                            立即於首屏模擬器試玩
                          </>
                        ) : (
                          <>
                            開啟 15 人體驗場實測
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
