import { useEffect, useState } from 'react';
import { Calendar, Check, Copy, MessageCircle, Users, X } from 'lucide-react';
import { PRICING_TIERS } from '../data/content';

interface BookingModalProps {
  isOpen: boolean;
  initialPlanId: string;
  onClose: () => void;
}

const BOOKABLE_PLANS = PRICING_TIERS.filter((t) => t.actionType === 'booking');

export function BookingModal({ isOpen, initialPlanId, onClose }: BookingModalProps) {
  const [planId, setPlanId] = useState(initialPlanId || 'standard');
  const [headcount, setHeadcount] = useState('100');
  const [eventDate, setEventDate] = useState('2027-01-22');
  const [contactName, setContactName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const valid = BOOKABLE_PLANS.some((p) => p.id === initialPlanId);
      setPlanId(valid ? initialPlanId : 'standard');
      setSubmitted(false);
      setCopied(false);
      setErrorMsg('');
    }
  }, [isOpen, initialPlanId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedPlan = BOOKABLE_PLANS.find((p) => p.id === planId) ?? BOOKABLE_PLANS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) {
      setErrorMsg('請填寫公司名稱或聯絡人姓名。');
      return;
    }
    if (!contactInfo.trim() || contactInfo.trim().length < 4) {
      setErrorMsg('請填寫有效的 LINE ID 或聯絡電話。');
      return;
    }
    if (!eventDate) {
      setErrorMsg('請選擇預計活動日期。');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const summaryText = [
    '【2026 互動舞台系統・正式場預約申請】',
    `預選方案：${selectedPlan.name} (${selectedPlan.price} ${selectedPlan.unit})`,
    `預計人數：${headcount} 人`,
    `活動日期：${eventDate}`,
    `公司 / 聯絡人：${contactName.trim()}`,
    `LINE ID / 電話：${contactInfo.trim()}`,
    notes.trim() ? `補充需求：${notes.trim()}` : '補充需求：需要報價單 / 三聯式發票',
  ].join('\n');

  const handleCopyAndConnect = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      // Fallback copy via textarea if clipboard permission is restricted
      const ta = document.createElement('textarea');
      ta.value = summaryText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-amber-500/35 bg-[#10131F] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.75)] sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉預約視窗"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-neutral-300 transition-colors hover:border-amber-500/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <div>
              <p className="text-xs font-semibold text-[#F5B041]">2026 互動舞台系統・開通詢問</p>
              <h2 id="booking-modal-title" className="mt-1 text-2xl font-extrabold text-white">
                預約開通正式場
              </h2>
              <p className="mt-1.5 text-sm text-neutral-400">
                填寫活動基本資訊，立即產生專屬預約摘要與報價聯繫單。
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="booking-plan"
                  className="block text-xs font-semibold text-neutral-200"
                >
                  選擇方案
                </label>
                <select
                  id="booking-plan"
                  value={planId}
                  onChange={(e) => setPlanId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0D14] px-3.5 py-2.5 text-sm text-white focus:border-[#F5B041] focus:outline-none"
                >
                  {BOOKABLE_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} — {plan.price} {plan.unit}（{plan.capacity}）
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-headcount"
                    className="flex items-center gap-1.5 text-xs font-semibold text-neutral-200"
                  >
                    <Users className="h-3.5 w-3.5 text-[#F5B041]" aria-hidden="true" />
                    預計參與人數
                  </label>
                  <select
                    id="booking-headcount"
                    value={headcount}
                    onChange={(e) => setHeadcount(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0D14] px-3.5 py-2.5 text-sm text-white focus:border-[#F5B041] focus:outline-none"
                  >
                    <option value="50人以下">50 人以下</option>
                    <option value="100">50～100 人</option>
                    <option value="200">101～200 人</option>
                    <option value="300">201～300 人</option>
                    <option value="500">301～500 人</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="flex items-center gap-1.5 text-xs font-semibold text-neutral-200"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#F5B041]" aria-hidden="true" />
                    預計活動日期
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    required
                    className="font-mono-num mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0D14] px-3.5 py-2.5 text-sm text-white focus:border-[#F5B041] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold text-neutral-200"
                >
                  公司名稱 / 聯絡人姓名 <span className="text-[#D92638]">*</span>
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="例：星曜科技股份有限公司 / 林小姐"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0D14] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#F5B041] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-contact"
                  className="block text-xs font-semibold text-neutral-200"
                >
                  LINE ID 或聯絡電話 <span className="text-[#D92638]">*</span>
                </label>
                <input
                  id="booking-contact"
                  type="text"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="例：0912-345-678 或 LINE ID: @company_hr"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0D14] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#F5B041] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold text-neutral-200"
                >
                  補充需求（選填：如三聯式發票統編、自訂企業主視覺）
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="例：需要正式報價單與三聯式電子發票，想自訂老闆敲木魚頭像"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0D14] px-3.5 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-[#F5B041] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="btn-gold mt-2 w-full rounded-xl px-5 py-3.5 text-sm font-extrabold"
              >
                產生預約摘要與專屬報價單
              </button>
            </form>
          </>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Check className="h-6 w-6" />
              </div>
              <div>
                <h2 id="booking-modal-title" className="text-xl font-extrabold text-white">
                  預約資訊已整理完成
                </h2>
                <p className="text-xs text-neutral-400">
                  請複製下方摘要並貼給 LINE 官方客服，專人將於 15 分鐘內回覆開通與報價。
                </p>
              </div>
            </div>

            <pre className="whitespace-pre-wrap rounded-xl border border-amber-500/25 bg-[#0B0D14] p-4 font-sans text-xs leading-6 text-neutral-200">
              {summaryText}
            </pre>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleCopyAndConnect}
                className="btn-gold flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-extrabold"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    已複製預約資訊！請加入官方 LINE：@490uiegi
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    複製預約資訊並前往 LINE 官方帳號聯繫
                  </>
                )}
              </button>

              {copied && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    派對舞台｜即時互動遊戲（<strong className="font-mono-num">@490uiegi</strong>）
                  </span>
                  <a
                    href={`https://line.me/R/oaMessage/@490uiegi/?${encodeURIComponent(summaryText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-emerald-500/20 px-2.5 py-1 font-semibold text-emerald-100 transition-colors hover:bg-emerald-500/35"
                  >
                    自動帶入訊息並開啟 LINE →
                  </a>
                </div>
              )}

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-neutral-300 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                返回修改預約內容
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
