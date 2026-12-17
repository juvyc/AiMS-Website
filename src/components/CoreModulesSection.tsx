import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CORE_MODULES, WHY_PILLARS } from '../data/aimsData';

interface CoreModulesSectionProps {
  onSelectModuleTopic: (moduleTitle: string) => void;
}

export function CoreModulesSection({ onSelectModuleTopic }: CoreModulesSectionProps) {
  return (
    <>
      {/* Why AiMS Section */}
      <section
        id="overview"
        className="scroll-mt-20 border-t border-[#E7E5E4] bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#C2410C]">Why AiMS</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#171412] sm:text-4xl">
                Your business is connected. Your software should be, too.
              </h2>
              <p className="mt-5 text-base leading-7 text-[#57534E]">
                Running a business involves far more than ringing up sales. Stock must be monitored,
                suppliers need to be tracked, staff attendance must stay organized, and owners need
                dependable numbers on costs and margins.
              </p>
              <p className="mt-4 text-base leading-7 text-[#57534E]">
                AiMS replaces disconnected notebooks and scattered spreadsheets with a shared
                operational environment tailored to how your team works.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#E7E5E4] sm:grid-cols-2 lg:col-span-7">
              {WHY_PILLARS.map((pillar, index) => (
                <div key={pillar.title} className="bg-[#FAFAF9] p-7">
                  <span className="font-mono text-xs font-semibold text-[#C2410C]">
                    0{index + 1}.
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#171412]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#57534E]">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Section — Architectural Hairline Bento Grid */}
      <section
        id="modules"
        className="scroll-mt-20 border-y border-[#E7E5E4] bg-[#FAFAF9] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#C2410C]">Core Modules</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#171412] sm:text-4xl">
                The essential tools to run your business.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#57534E]">
              Explore the six integrated AiMS modules and how they connect daily operations across
              sales, inventory, purchasing, staff, and branches.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#E7E5E4] bg-[#E7E5E4] md:grid-cols-2 xl:grid-cols-3">
            {CORE_MODULES.map((mod) => (
              <article
                key={mod.id}
                className="group flex flex-col justify-between bg-white p-8 transition-colors duration-150 hover:bg-[#FFF7ED]/60"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#E7E5E4] pb-4">
                    <h3 className="text-xl font-bold tracking-tight text-[#171412] group-hover:text-[#C2410C]">
                      {mod.title}
                    </h3>
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#EA580C]">
                      {mod.number}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-[#57534E]">{mod.summary}</p>

                  <ul className="mt-6 space-y-2.5">
                    {mod.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-[#292524]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#E7E5E4] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectModuleTopic(mod.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#C2410C] transition-colors duration-150 hover:text-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                  >
                    <span>Discuss your requirements</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
