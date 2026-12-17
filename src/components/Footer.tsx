export function Footer() {
  return (
    <footer className="border-t border-[#E7E5E4] bg-white py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#171412]"
            >
              AiMS<span className="text-[#EA580C]">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#57534E]">
              Advance Integrated Management System by Awonsa. Practical business software connecting
              sales, inventory, purchasing, kitchen workflows, bakery production, HRMS, and
              multi-branch reporting.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#171412]">AiMS Product</p>
            <ul className="mt-3 space-y-2 text-sm text-[#57534E]">
              <li>
                <a href="#overview" className="hover:text-[#C2410C]">
                  Overview
                </a>
              </li>
              <li>
                <a href="#modules" className="hover:text-[#C2410C]">
                  Core Modules
                </a>
              </li>
              <li>
                <a href="#workflows" className="hover:text-[#C2410C]">
                  Industry Workflows
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#C2410C]">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#171412]">Awonsa Ecosystem</p>
            <p className="mt-3 text-sm leading-6 text-[#57534E]">
              Technology · Digital Growth · Business Support
            </p>
            <p className="mt-3 text-sm text-[#57534E]">
              <a href="mailto:hello@awonsa.com" className="hover:text-[#C2410C]">
                hello@awonsa.com
              </a>
              <span className="mx-2 text-[#A8A29E]" aria-hidden="true">
                ·
              </span>
              <a href="tel:+630866281736" className="font-mono text-xs hover:text-[#C2410C]">
                +63 086 628 1736
              </a>
            </p>
            <p className="mt-2 text-xs text-[#78716C]">Philippines · Serving Worldwide</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E5E4] pt-6 text-xs text-[#78716C]">
          <p>© 2026 Awonsa. All rights reserved.</p>
          <p>AiMS — Advance Integrated Management System</p>
        </div>
      </div>
    </footer>
  );
}
