import { useState } from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { BookingModal } from './components/BookingModal';
import { DemoSandboxModal } from './components/DemoSandboxModal';
import { FaqSection } from './components/FaqSection';
import { GamesShowcase } from './components/GamesShowcase';
import { HeroSimulator } from './components/HeroSimulator';
import { HighlightsSection } from './components/HighlightsSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { NAV_LINKS, SimulatorTabId } from './data/content';

export default function App() {
  const [simulatorTab, setSimulatorTab] = useState<SimulatorTabId>('muyu');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPlanId, setBookingPlanId] = useState('standard');
  const [sandboxOpen, setSandboxOpen] = useState(false);

  const handleOpenBooking = (planId = 'standard') => {
    setBookingPlanId(planId);
    setBookingOpen(true);
  };

  const handleJumpToSimulator = (tab: SimulatorTabId) => {
    setSimulatorTab(tab);
    const el = document.getElementById('live-simulator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="cyber-festive-bg min-h-screen text-[#F5F3EF]">
      {/* Sticky Glassmorphic Header */}
      <Navbar
        onOpenSandbox={() => setSandboxOpen(true)}
        onOpenBooking={handleOpenBooking}
      />

      <main>
        {/* A. Hero Section: Value Proposition + Working Dual-Screen Mini-Simulator */}
        <section className="relative overflow-hidden pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Value Proposition */}
              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#F5B041] sm:text-sm">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>2026–2027 企業尾牙・春酒・婚禮首選互動引擎</span>
                </p>

                <h1 className="mt-4 text-[clamp(2.1rem,3.8vw,3.35rem)] font-black leading-[1.18] tracking-tight text-[#F5F3EF]">
                  免下載 App！掃 QR Code 就能玩的{' '}
                  <span className="bg-gradient-to-r from-[#FDE68A] via-[#F5B041] to-[#D92638] bg-clip-text text-transparent">
                    3D 星空抽獎
                  </span>
                  與百人舞台互動系統
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                  支援 100～500 人零延遲同場競技，整合 LINE 頭貼報到、6 款爆笑手速與團隊遊戲，5 分鐘完成開局設定。
                </p>

                {/* Primary CTAs */}
                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking('standard')}
                    className="btn-gold inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3.5 text-sm font-extrabold sm:text-base"
                  >
                    <span>立即預約開通正式場</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSandboxOpen(true)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-amber-500/40 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-[#F5B041] transition-colors hover:border-[#F5B041] hover:bg-amber-500/10 sm:text-base"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>免費試玩體驗 (15人體驗場)</span>
                  </button>
                </div>

                {/* Clean Unboxed Trust Metrics Row */}
                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium text-neutral-300 sm:text-sm">
                  <span className="font-mono-num text-[#F5F3EF]">150ms 超低延遲同步</span>
                  <span className="text-amber-500/50" aria-hidden="true">
                    ·
                  </span>
                  <span>100% 支援 iOS 搖一搖授權</span>
                  <span className="text-amber-500/50" aria-hidden="true">
                    ·
                  </span>
                  <span>免安裝純網頁即開即玩</span>
                </div>
              </div>

              {/* Right Column: Interactive Live Mini-Simulator */}
              <div className="lg:col-span-6">
                <HeroSimulator activeTab={simulatorTab} onChangeTab={setSimulatorTab} />
              </div>
            </div>
          </div>
        </section>

        {/* B. Pain-Point Comparison & Technical Highlights */}
        <HighlightsSection />

        {/* C. 6 Games & 3D Lottery Showcase */}
        <GamesShowcase
          onLaunchSimulatorTab={handleJumpToSimulator}
          onOpenSandbox={() => setSandboxOpen(true)}
        />

        {/* D. Four-Tier Pricing Table */}
        <PricingSection
          onOpenSandbox={() => setSandboxOpen(true)}
          onOpenBooking={handleOpenBooking}
        />

        {/* E. FAQ & Bottom Conversion Band */}
        <FaqSection
          onOpenSandbox={() => setSandboxOpen(true)}
          onOpenBooking={handleOpenBooking}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#080A10] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-sm text-neutral-400 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <span className="font-bold text-[#F5F3EF]">派對舞台｜即時互動系統</span>
            <span className="text-xs text-neutral-500">
              可配合個人勞報單（發票另計）・官方 LINE：
              <a
                href="https://line.me/R/ti/p/@490uiegi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 underline decoration-amber-500/40 underline-offset-2 transition-colors hover:text-[#F5B041]"
              >
                @490uiegi
              </a>
            </span>
          </div>

          <nav aria-label="頁尾導覽" className="flex flex-wrap items-center justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs transition-colors hover:text-[#F5B041]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-neutral-500">
            © 2026 派對舞台｜即時互動系統. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Interactive Modals */}
      <BookingModal
        isOpen={bookingOpen}
        initialPlanId={bookingPlanId}
        onClose={() => setBookingOpen(false)}
      />

      <DemoSandboxModal
        isOpen={sandboxOpen}
        onClose={() => setSandboxOpen(false)}
        onJumpToSimulator={handleJumpToSimulator}
      />
    </div>
  );
}
