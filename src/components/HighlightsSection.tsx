import { useState } from 'react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { HIGHLIGHTS, STAGE_IMAGES } from '../data/content';

export function HighlightsSection() {
  const [stageImgError, setStageImgError] = useState(false);

  return (
    <section id="highlights" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#F5B041]">為什麼選擇我們？</p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F5F3EF] sm:text-4xl">
            專為百人宴會現場打造的企業級穩定引擎
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-300">
            告別傳統摸彩箱的冷場與手機連不上線的尷尬。我們針對台灣飯店網路環境、iOS 感應器權限與百人高併發場景深度優化，讓主持人只需專注帶動全場氣氛。
          </p>
        </div>

        {/* Visual Proof Banner: Real Banquet Stage Atmosphere + Hard Engineering Metrics */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-amber-500/20 bg-[#101320]">
          {!stageImgError ? (
            <img
              src={STAGE_IMAGES.galaBackdrop}
              alt="企業尾牙與春酒大型互動舞台現場氛圍"
              referrerPolicy="no-referrer"
              onError={() => setStageImgError(true)}
              className="h-56 w-full object-cover object-center sm:h-64"
            />
          ) : (
            <div className="h-56 w-full bg-gradient-to-r from-[#1A0D14] via-[#121524] to-[#1F160C] sm:h-64" />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0D14] via-[#0B0D14]/65 to-transparent"
          />
          <div className="relative z-10 -mt-24 grid grid-cols-1 gap-4 px-6 pb-6 sm:grid-cols-3 sm:px-8">
            <div className="rounded-xl border border-white/10 bg-[#0B0D14]/80 p-4 backdrop-blur-md">
              <div className="font-mono-num text-2xl font-extrabold text-[#F5B041]">150ms</div>
              <div className="mt-1 text-sm font-semibold text-white">雙螢幕即時低延遲同步</div>
              <div className="mt-0.5 text-xs text-neutral-400">
                單次點擊封包 &lt; 120 Bytes，4G/5G 即可順玩
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B0D14]/80 p-4 backdrop-blur-md">
              <div className="font-mono-num text-2xl font-extrabold text-[#F5B041]">65ms</div>
              <div className="mt-1 text-sm font-semibold text-white">後端智慧防連點作弊濾波</div>
              <div className="mt-0.5 text-xs text-neutral-400">
                自動阻擋物理連點器與腳本封包，賽果零爭議
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B0D14]/80 p-4 backdrop-blur-md">
              <div className="font-mono-num text-2xl font-extrabold text-[#F5B041]">500 人</div>
              <div className="mt-1 text-sm font-semibold text-white">高併發壓測同場競技支援</div>
              <div className="mt-0.5 text-xs text-neutral-400">
                斷線重連自動復原分數與電子賓果卡片
              </div>
            </div>
          </div>
        </div>

        {/* 4-Card Pain-Point vs Enterprise Solution Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {HIGHLIGHTS.map((item) => (
            <article
              key={item.number}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono-num text-sm font-bold text-[#F5B041]">
                    {item.number}.
                  </span>
                  <span className="font-mono-num text-xs font-medium text-neutral-400">
                    {item.metric}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold text-[#F5F3EF]">{item.title}</h3>

                {/* Pain Point vs Solution Comparison */}
                <div className="mt-5 space-y-3.5 border-t border-white/10 pt-5">
                  <div className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-400">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D92638]"
                      aria-hidden="true"
                    />
                    <p>
                      <span className="font-semibold text-neutral-300">傳統痛點：</span>
                      {item.painPoint}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B041]"
                      aria-hidden="true"
                    />
                    <p>
                      <span className="font-semibold text-[#F5B041]">系統解法：</span>
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
