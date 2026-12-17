import { ArrowRight } from 'lucide-react';
import {
  AIMS_ADVANTAGES,
  CONNECTED_CHAIN,
  INDUSTRY_PROFILES,
  WorkflowTabId,
} from '../data/aimsData';

interface IndustriesAndAdvantageSectionProps {
  onSelectIndustryWorkflow: (tab: WorkflowTabId) => void;
  onDiscussAims: () => void;
}

const REPORT_PILLARS = [
  {
    title: 'Sales reports',
    description: 'Review daily sales activity, cashier transaction history, and revenue summaries.',
  },
  {
    title: 'Inventory reports',
    description: 'Inspect stock levels, item movements, and receiving logs without manual counts.',
  },
  {
    title: 'Purchasing reports',
    description: 'Track supplier deliveries, purchase records, and restocking spend over time.',
  },
  {
    title: 'Production insights',
    description: 'Evaluate bakery production costs alongside selling prices and potential margins.',
  },
];

export function IndustriesAndAdvantageSection({
  onSelectIndustryWorkflow,
  onDiscussAims,
}: IndustriesAndAdvantageSectionProps) {
  const handleIndustryClick = (tab: WorkflowTabId) => {
    onSelectIndustryWorkflow(tab);
    const el = document.querySelector('#workflows');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Connected Operations Chain */}
      <section className="border-b border-[#E7E5E4] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#9A5B00]">
                Connected Operations
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#171412] sm:text-4xl">
                Sales, stock, and purchasing belong together.
              </h2>
              <p className="mt-4 text-base leading-7 text-[#57534E]">
                Instead of treating point-of-sale checkout, stock counts, and supplier orders as
                separate tasks, AiMS records them inside one shared business management environment.
              </p>
              <button
                type="button"
                onClick={onDiscussAims}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#FCAF3B] px-5 py-2.5 text-sm font-semibold text-[#171412] transition-colors hover:bg-[#D99520]"
              >
                <span>Ask about AiMS</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#E7E5E4] sm:grid-cols-3 lg:col-span-7">
              {CONNECTED_CHAIN.map((item) => (
                <div key={item.step} className="bg-[#FAFAF9] p-6">
                  <span className="font-mono text-sm font-semibold text-[#9A5B00]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#171412]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#57534E]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who AiMS Is For */}
      <section id="industries" className="scroll-mt-20 bg-[#FAFAF9] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#9A5B00]">Who AiMS Is For</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#171412] sm:text-4xl">
              Built around how real teams operate.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#57534E]">
              Different businesses carry different operational priorities. Select an industry below
              to inspect its dedicated workflow preview.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#E7E5E4] bg-[#E7E5E4] md:grid-cols-2 lg:grid-cols-4">
            {INDUSTRY_PROFILES.map((profile) => (
              <button
                key={profile.title}
                type="button"
                onClick={() => handleIndustryClick(profile.workflowTarget)}
                className="group flex flex-col justify-between bg-white p-7 text-left transition-colors duration-150 hover:bg-[#FFF9ED] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9A5B00]"
              >
                <div>
                  <p className="text-xs font-semibold text-[#9A5B00]">{profile.kicker}</p>
                  <h3 className="mt-2 text-xl font-bold text-[#171412]">{profile.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#57534E]">{profile.description}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#171412] group-hover:text-[#9A5B00]">
                  <span>Preview workflow</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>

          {/* Reporting & The AiMS Advantage */}
          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#E7E5E4] pt-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#9A5B00]">
                Reporting &amp; Insights
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#171412] sm:text-3xl">
                See more than individual transactions.
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#57534E]">
                Make regular operational reviews part of your routine with connected reports across
                sales, inventory, purchasing, and bakery production.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {REPORT_PILLARS.map((rep) => (
                  <div
                    key={rep.title}
                    className="rounded-2xl border border-[#E7E5E4] bg-white p-5"
                  >
                    <h4 className="text-sm font-bold text-[#171412]">{rep.title}</h4>
                    <p className="mt-1.5 text-xs leading-5 text-[#57534E]">{rep.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#9A5B00]">
                The AiMS Advantage
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#171412] sm:text-3xl">
                One platform. A clearer picture of your business.
              </h3>
              <div className="mt-6 space-y-4">
                {AIMS_ADVANTAGES.map((adv) => (
                  <div
                    key={adv.number}
                    className="flex items-start gap-4 rounded-2xl border border-[#E7E5E4] bg-white p-5"
                  >
                    <span className="font-mono text-sm font-semibold text-[#D99520]">
                      {adv.number}
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-[#171412]">{adv.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-[#57534E]">{adv.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
