import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

interface FaqSectionProps {
  onOpenSandbox: () => void;
  onOpenBooking: (planId?: string) => void;
}

export function FaqSection({ onOpenSandbox, onOpenBooking }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-20 border-t border-white/[0.06] py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#F5B041]">常見問題</p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F5F3EF] sm:text-4xl">
            福委會與活動企劃最常詢問的 5 個問題
          </h2>
        </div>

        <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-amber-500/20 bg-white/[0.03] backdrop-blur-md">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F5B041]"
                >
                  <span className="text-base font-bold text-[#F5F3EF]">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#F5B041] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm leading-7 text-neutral-300">{item.answer}</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Conversion Band */}
        <div className="mt-14 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#1C1216] via-[#121420] to-[#1A150D] p-8 text-center sm:p-10">
          <h3 className="text-2xl font-extrabold text-[#F5F3EF] sm:text-3xl">
            距離下一場爆笑尾牙開局，只需要 5 分鐘
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            立即開啟 15 人免費體驗場實際測試投影與手機連線，或預約正式場次由專人協助名單建置與彩排設定。
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenBooking('standard')}
              className="btn-gold w-full whitespace-nowrap rounded-xl px-6 py-3.5 text-sm font-bold sm:w-auto"
            >
              立即預約開通正式場
            </button>
            <button
              type="button"
              onClick={onOpenSandbox}
              className="w-full whitespace-nowrap rounded-xl border border-amber-500/40 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-[#F5B041] transition-colors hover:border-[#F5B041] hover:bg-amber-500/10 sm:w-auto"
            >
              免費試玩體驗 (15人體驗場)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
