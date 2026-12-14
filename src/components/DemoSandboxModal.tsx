import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Monitor, Play, Smartphone, Users, X } from 'lucide-react';
import { SimulatorTabId } from '../data/content';

interface DemoSandboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToSimulator: (tab: SimulatorTabId) => void;
}

const LINE_OA_ID = '@490uiegi';
const LINE_OA_URL = 'https://line.me/R/ti/p/@490uiegi';

export function DemoSandboxModal({
  isOpen,
  onClose,
  onJumpToSimulator,
}: DemoSandboxModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [checkedInPlayers, setCheckedInPlayers] = useState([
    '林思妤 (產品部)',
    '陳宇翔 (研發部)',
    '黃筱涵 (行銷部)',
  ]);

  useEffect(() => {
    if (!isOpen) return;
    setCopiedLink(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyLineId = async () => {
    try {
      await navigator.clipboard.writeText(LINE_OA_ID);
      setCopiedLink(true);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = LINE_OA_ID;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedLink(true);
    }
  };

  const handleSimulateJoin = () => {
    if (checkedInPlayers.length >= 15) return;
    const pool = [
      '張家豪 (業務部)',
      '許書瑋 (前端部)',
      '蔡宜庭 (人資部)',
      '吳冠廷 (數據部)',
      '鄭雅雯 (財務部)',
      '王柏翰 (資安部)',
      '李佩珊 (客服部)',
      '劉俊宏 (架構部)',
      '楊佳穎 (設計部)',
      '周建宏 (專案部)',
      '謝欣怡 (公關部)',
      '郭承翰 (行動部)',
    ];
    const next = pool[(checkedInPlayers.length - 3) % pool.length];
    setCheckedInPlayers((prev) => [...prev, next]);
  };

  const launchMode = (tab: SimulatorTabId) => {
    onClose();
    onJumpToSimulator(tab);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sandbox-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-amber-500/35 bg-[#10131F] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.75)] sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉試玩視窗"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-neutral-300 transition-colors hover:border-amber-500/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div>
          <p className="text-xs font-semibold text-[#F5B041]">免費體驗場・免註冊即開即玩</p>
          <h2 id="sandbox-modal-title" className="mt-1 text-2xl font-extrabold text-white">
            15 人互動舞台體驗沙盒
          </h2>
          <p className="mt-1.5 text-sm text-neutral-400">
            房號 <span className="font-mono-num font-bold text-[#F5B041]">STAGE-2026</span> 已就緒。您可直接啟動雙螢幕互動模擬器，或模擬同事掃碼報到進場。
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-12">
          {/* QR Code + Copy Link Column */}
          <div className="flex flex-col items-center justify-between rounded-xl border border-white/10 bg-[#0B0D14] p-5 sm:col-span-5">
            {/* Crisp Stylized SVG QR Code */}
            <div className="rounded-xl bg-white p-3 shadow-md">
              <svg
                viewBox="0 0 120 120"
                className="h-32 w-32 text-[#0B0D14]"
                role="img"
                aria-label="體驗場 STAGE-2026 掃碼進場 QR Code"
              >
                <rect width="120" height="120" fill="#FFFFFF" />
                {/* Top-Left Finder */}
                <rect x="8" y="8" width="28" height="28" fill="none" stroke="#0B0D14" strokeWidth="6" />
                <rect x="16" y="16" width="12" height="12" fill="#0B0D14" />
                {/* Top-Right Finder */}
                <rect x="84" y="8" width="28" height="28" fill="none" stroke="#0B0D14" strokeWidth="6" />
                <rect x="92" y="16" width="12" height="12" fill="#0B0D14" />
                {/* Bottom-Left Finder */}
                <rect x="8" y="84" width="28" height="28" fill="none" stroke="#0B0D14" strokeWidth="6" />
                <rect x="16" y="92" width="12" height="12" fill="#0B0D14" />
                {/* Data Modules */}
                <rect x="46" y="10" width="8" height="8" fill="#0B0D14" />
                <rect x="62" y="10" width="8" height="8" fill="#0B0D14" />
                <rect x="54" y="20" width="8" height="8" fill="#0B0D14" />
                <rect x="46" y="30" width="8" height="8" fill="#0B0D14" />
                <rect x="66" y="28" width="8" height="8" fill="#0B0D14" />
                <rect x="10" y="48" width="8" height="8" fill="#0B0D14" />
                <rect x="26" y="48" width="8" height="8" fill="#0B0D14" />
                <rect x="18" y="60" width="8" height="8" fill="#0B0D14" />
                <rect x="34" y="62" width="8" height="8" fill="#0B0D14" />
                <rect x="48" y="48" width="24" height="24" rx="4" fill="#D92638" />
                <text
                  x="60"
                  y="64"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="900"
                  fill="#F5B041"
                >
                  26
                </text>
                <rect x="82" y="48" width="8" height="8" fill="#0B0D14" />
                <rect x="98" y="48" width="12" height="8" fill="#0B0D14" />
                <rect x="82" y="62" width="14" height="8" fill="#0B0D14" />
                <rect x="104" y="64" width="8" height="8" fill="#0B0D14" />
                <rect x="48" y="82" width="8" height="12" fill="#0B0D14" />
                <rect x="62" y="84" width="10" height="8" fill="#0B0D14" />
                <rect x="80" y="82" width="8" height="8" fill="#0B0D14" />
                <rect x="94" y="84" width="16" height="8" fill="#0B0D14" />
                <rect x="48" y="102" width="14" height="8" fill="#0B0D14" />
                <rect x="70" y="98" width="10" height="12" fill="#0B0D14" />
                <rect x="88" y="100" width="8" height="10" fill="#0B0D14" />
                <rect x="102" y="100" width="8" height="10" fill="#0B0D14" />
              </svg>
            </div>

            <div className="mt-4 w-full space-y-2">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-center text-[11px] leading-relaxed text-neutral-300">
                實機 Demo 網址與後台試玩密碼，請聯繫官方 LINE 由專人立即提供
              </div>
              <a
                href={LINE_OA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-extrabold"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                加 LINE 領取 Demo 網址
              </a>
              <button
                type="button"
                onClick={handleCopyLineId}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-[#F5B041] transition-colors hover:bg-amber-500/20"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    已複製 LINE ID：{LINE_OA_ID}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    複製 LINE ID：{LINE_OA_ID}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Live Check-in Roster & Quick Launch Buttons */}
          <div className="flex flex-col justify-between space-y-4 sm:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#0B0D14] p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-200">
                  <Users className="h-3.5 w-3.5 text-[#F5B041]" aria-hidden="true" />
                  體驗房報到清單
                </span>
                <span className="font-mono-num text-xs font-bold text-[#F5B041]">
                  {checkedInPlayers.length} / 15 人
                </span>
              </div>

              <div className="mt-3 flex max-h-24 flex-wrap gap-1.5 overflow-y-auto text-xs text-neutral-300">
                {checkedInPlayers.map((player) => (
                  <span
                    key={player}
                    className="rounded-md bg-white/[0.06] px-2 py-1 text-[11px] text-neutral-200"
                  >
                    {player}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={handleSimulateJoin}
                disabled={checkedInPlayers.length >= 15}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-neutral-200 transition-colors hover:border-amber-500/40 hover:text-[#F5B041] disabled:opacity-45"
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                {checkedInPlayers.length >= 15
                  ? '已達免費體驗場 15 人上限'
                  : '模擬 1 位同事 LINE 掃碼進場'}
              </button>
            </div>

            <div className="rounded-xl border border-amber-500/25 bg-white/[0.03] p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F5B041]">
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                快速啟動雙螢幕舞台試玩
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => launchMode('muyu')}
                  className="btn-gold flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs font-extrabold"
                >
                  <span>啟動「敲木魚積功德」雙螢幕</span>
                  <Play className="h-3.5 w-3.5 fill-current" />
                </button>
                <button
                  type="button"
                  onClick={() => launchMode('money')}
                  className="flex items-center justify-between rounded-lg border border-amber-500/35 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-neutral-100 transition-colors hover:border-[#F5B041] hover:text-[#F5B041]"
                >
                  <span>啟動「瘋狂數鈔票」手速實測</span>
                  <Play className="h-3.5 w-3.5 fill-current" />
                </button>
                <button
                  type="button"
                  onClick={() => launchMode('lottery')}
                  className="flex items-center justify-between rounded-lg border border-amber-500/35 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-neutral-100 transition-colors hover:border-[#F5B041] hover:text-[#F5B041]"
                >
                  <span>啟動「3D 星空球體抽獎」開獎</span>
                  <Play className="h-3.5 w-3.5 fill-current" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
