import { Check, Sparkles } from 'lucide-react';
import { PRICING_TIERS } from '../data/content';

interface PricingSectionProps {
  onOpenSandbox: () => void;
  onOpenBooking: (planId: string) => void;
}

export function PricingSection({ onOpenSandbox, onOpenBooking }: PricingSectionProps) {
  return (
    <section id="pricing" className="relative scroll-mt-20 border-t border-white/[0.06] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-[#F5B041]">透明方案與報價</p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F5F3EF] sm:text-4xl">
            依活動規模彈性選擇，無隱藏加價費用
          </h2>
          <p className="mt-4 text-base text-neutral-300">
            全方案皆支援開立台灣合法三聯式電子發票與正式報價單，方便福委會與企業財務快速核銷。
          </p>
        </div>

        {/* 3-Column Pricing Comparison Grid */}
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const isRecommended = Boolean(tier.recommended);
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1 ${
                  isRecommended
                    ? 'border border-[#F5B041]/70 bg-gradient-to-b from-[#1D1712] via-[#131522] to-[#10121E] shadow-[0_18px_44px_-12px_rgba(245,176,65,0.24)]'
                    : 'glass-card'
                }`}
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#F5F3EF]">{tier.name}</h3>
                    {isRecommended && tier.recommendedLabel && (
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-gradient-to-r from-[#D92638] to-[#F5B041] px-2.5 py-1 text-[11px] font-bold text-[#0B0D14]">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {tier.recommendedLabel}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 min-h-[40px] text-xs leading-relaxed text-neutral-400">
                    {tier.subtitle}
                  </p>

                  {/* Price Block */}
                  <div className="mt-5 border-b border-white/10 pb-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono-num text-3xl font-extrabold tracking-tight text-white">
                        {tier.price}
                      </span>
                      <span className="text-sm font-medium text-neutral-400">{tier.unit}</span>
                    </div>
                    <div className="mt-2 text-sm font-semibold text-[#F5B041]">
                      {tier.capacity}
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="mt-5 space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-neutral-200">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isRecommended ? 'text-[#F5B041]' : 'text-amber-400/80'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() =>
                      tier.actionType === 'sandbox' ? onOpenSandbox() : onOpenBooking(tier.id)
                    }
                    className={`w-full whitespace-nowrap rounded-xl px-4 py-3 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B041] ${
                      isRecommended
                        ? 'btn-gold'
                        : 'border border-amber-500/35 bg-white/[0.04] text-[#F5F3EF] hover:border-[#F5B041] hover:bg-amber-500/10 hover:text-[#F5B041]'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-neutral-400">
          ※ 以上為未稅方案價（可配合個人勞務報酬單）；如需開立三聯式發票另計。
        </p>
      </div>
    </section>
  );
}
