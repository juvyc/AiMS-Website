import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { HERO_QUICK_STRIP, WorkflowTabId } from '../data/aimsData';

interface HeroSectionProps {
  onSelectWorkflow: (tab: WorkflowTabId) => void;
  onDiscussAims: () => void;
}

const HERO_IMAGE_URL = '/src/assets/images/aims_hero_operations_1797526220241.jpg';

const HERO_SYNC_CHAIN = [
  { step: '01', title: 'Counter Checkout', detail: 'POS sales, receipts, returns & voids' },
  { step: '02', title: 'Live Stock & Kitchen', detail: 'Automatic deductions & order queue' },
  { step: '03', title: 'Costs & Branch Oversight', detail: 'Bakery margins & multi-branch reports' },
];

export function HeroSection({ onSelectWorkflow, onDiscussAims }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const handleStripClick = (targetSection: string, workflowTab?: WorkflowTabId) => {
    if (workflowTab) {
      onSelectWorkflow(workflowTab);
    }
    const target = document.querySelector(targetSection);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0C0A09] pt-14 pb-12 text-white sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20"
    >
      {/* Full-Bleed Background Banner Image */}
      {!imgFailed ? (
        <img
          src={HERO_IMAGE_URL}
          alt="Store team member managing point of sale counter operations in a modern bakery and retail storefront"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[#171412]"
        >
          <Layers className="h-16 w-16 text-[#F97316]/25" />
        </div>
      )}

      {/* Measured Contrast Scrims for High Legibility + Warm Orange Atmospheric Tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C0A09]/95 via-[#0C0A09]/80 to-[#0C0A09]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-transparent to-[#0C0A09]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_18%_25%,rgba(234,88,12,0.16),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Main Hero Content Grid Over Background */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#FB923C]">
              Advance Integrated Management System · By Awonsa
            </p>
            <h1 className="mt-4 max-w-2xl text-[clamp(2.5rem,4.8vw,4.25rem)] font-bold leading-[1.03] tracking-tight text-white">
              One system. <span className="text-[#FB923C]">Your entire business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-stone-200 sm:text-lg sm:leading-8">
              AiMS connects Point of Sale, inventory, purchasing, restaurant kitchen workflows,
              bakery production insights, employee management, and business reporting in one
              integrated platform—giving owners clear visibility from daily counter checkout to
              multi-branch operations.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDiscussAims}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FB923C]/50 bg-[#C2410C] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB923C]"
              >
                <span>Discuss AiMS</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#modules"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-[#171412]/70 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#FB923C] hover:bg-[#171412]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB923C]"
              >
                Explore Features
              </a>
            </div>
          </div>

          {/* Sleek Translucent Operational Flow Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#171412]/80 p-6 backdrop-blur-md sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <p className="text-xs font-semibold tracking-wide text-[#FB923C]">
                  Connected Business Flow
                </p>
                <span className="font-mono text-xs text-stone-300">
                  Retail · Restaurants · Bakeries
                </span>
              </div>
              <div className="mt-4 divide-y divide-white/10">
                {HERO_SYNC_CHAIN.map((node) => (
                  <div key={node.step} className="flex items-start gap-4 py-3.5 first:pt-1 last:pb-0">
                    <span className="font-mono text-xs font-semibold text-[#F97316]">
                      {node.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{node.title}</p>
                      <p className="mt-0.5 text-xs text-stone-300">{node.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modern Translucent Hairline Bento Strip Anchored Over Bottom of Hero */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
          {HERO_QUICK_STRIP.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleStripClick(item.targetSection, item.workflowTab)}
              className="group flex flex-col justify-between bg-[#0C0A09]/75 p-5 text-left transition-colors duration-150 hover:bg-[#EA580C]/20 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FB923C] sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#FB923C]">
                    0{idx + 1}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#FB923C]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 text-base font-bold text-white group-hover:text-[#FDBA74]">
                  {item.label}
                </p>
              </div>
              <p className="mt-1.5 text-xs leading-5 text-stone-300">{item.detail}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
