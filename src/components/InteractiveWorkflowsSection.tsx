import { useState } from 'react';
import {
  Building2,
  ChefHat,
  CreditCard,
  QrCode,
  RefreshCw,
  Utensils,
  Wallet,
} from 'lucide-react';
import { WorkflowTabId } from '../data/aimsData';

interface InteractiveWorkflowsSectionProps {
  activeTab: WorkflowTabId;
  onTabChange: (tab: WorkflowTabId) => void;
  onDiscussWorkflow: (topic: string) => void;
}

type OrderStatus = 'New order' | 'Preparing' | 'Ready';

interface KitchenOrder {
  id: string;
  items: string;
  table: string;
  status: OrderStatus;
}

const INITIAL_ORDERS: KitchenOrder[] = [
  { id: '#104', items: '2 meals · 1 drink', table: 'Table 04', status: 'Preparing' },
  { id: '#105', items: '1 meal · 2 drinks', table: 'Table 09', status: 'New order' },
  { id: '#106', items: '3 meals', table: 'Takeout', status: 'Preparing' },
  { id: '#103', items: '2 pasta · 2 iced tea', table: 'Table 02', status: 'Ready' },
];

const BAKERY_BATCHES = [
  {
    id: 'croissant',
    name: 'Butter Croissant Batch',
    productionCost: 18450,
    otherCosts: 3200,
    outputUnits: 1250,
    revenuePotential: 29800,
  },
  {
    id: 'sourdough',
    name: 'Artisan Sourdough Loaves',
    productionCost: 14200,
    otherCosts: 2650,
    outputUnits: 420,
    revenuePotential: 25200,
  },
  {
    id: 'brioche',
    name: 'Brioche & Sweet Rolls',
    productionCost: 11900,
    otherCosts: 2100,
    outputUnits: 860,
    revenuePotential: 21500,
  },
];

const BRANCH_DATA = [
  {
    id: 'main',
    name: 'Branch A · Flagship Store',
    focus: 'Retail & Counter POS',
    salesVolume: '₱48,920',
    staffOnShift: '8 / 8 checked in',
    stockStatus: 'All core SKUs stocked',
  },
  {
    id: 'north',
    name: 'Branch B · North Avenue',
    focus: 'Full-Service Restaurant',
    salesVolume: '₱64,150',
    staffOnShift: '12 / 12 checked in',
    stockStatus: '2 kitchen ingredients low',
  },
  {
    id: 'south',
    name: 'Branch C · South Market',
    focus: 'Bakery & Café',
    salesVolume: '₱37,480',
    staffOnShift: '6 / 6 checked in',
    stockStatus: 'Morning bake batch active',
  },
  {
    id: 'central',
    name: 'Branch D · Central Kitchen',
    focus: 'Commissary & Purchasing',
    salesVolume: 'Internal supply hub',
    staffOnShift: '9 / 10 checked in',
    stockStatus: '3 supplier deliveries received',
  },
];

const RESTAURANT_IMG = '/src/assets/images/aims_restaurant_kitchen_1797526220999.jpg';
const BAKERY_IMG = '/src/assets/images/aims_bakery_production_1797526219468.jpg';

const WORKFLOW_TABS: { id: WorkflowTabId; label: string }[] = [
  { id: 'restaurant', label: 'Restaurant & Kitchen' },
  { id: 'bakery', label: 'Bakery Production' },
  { id: 'financial', label: 'Financial & QR HRMS' },
  { id: 'multibranch', label: 'Multi-Branch' },
];

export function InteractiveWorkflowsSection({
  activeTab,
  onTabChange,
  onDiscussWorkflow,
}: InteractiveWorkflowsSectionProps) {
  const [orders, setOrders] = useState<KitchenOrder[]>(INITIAL_ORDERS);
  const [selectedBatchId, setSelectedBatchId] = useState<string>(BAKERY_BATCHES[0].id);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(BRANCH_DATA[0].id);
  const [creditBalance, setCreditBalance] = useState<number>(4250);
  const [qrCheckedIn, setQrCheckedIn] = useState<boolean>(false);
  const [restaurantImgErr, setRestaurantImgErr] = useState(false);
  const [bakeryImgErr, setBakeryImgErr] = useState(false);

  const cycleOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const nextStatus: OrderStatus =
          order.status === 'New order'
            ? 'Preparing'
            : order.status === 'Preparing'
              ? 'Ready'
              : 'New order';
        return { ...order, status: nextStatus };
      })
    );
  };

  const resetOrders = () => {
    setOrders(INITIAL_ORDERS);
  };

  const activeBatch =
    BAKERY_BATCHES.find((b) => b.id === selectedBatchId) ?? BAKERY_BATCHES[0];
  const totalBatchCost = activeBatch.productionCost + activeBatch.otherCosts;
  const estMargin = activeBatch.revenuePotential - totalBatchCost;
  const marginPct = Math.round((estMargin / activeBatch.revenuePotential) * 100);
  const costRatioPct = Math.round((totalBatchCost / activeBatch.revenuePotential) * 100);

  const activeBranch = BRANCH_DATA.find((b) => b.id === selectedBranchId) ?? BRANCH_DATA[0];

  const handleRecordPayment = () => {
    setCreditBalance((prev) => (prev >= 500 ? prev - 500 : 4250));
  };

  return (
    <section
      id="workflows"
      className="relative scroll-mt-20 overflow-hidden bg-[#0C0A09] py-20 text-white lg:py-24"
    >
      {/* Subtle ambient #FCAF3B warmth at top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgba(252,175,59,0.12),transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Tab Switcher */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#FCAF3B]">
              Industry Workflows &amp; Operational Modules
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Designed around real day-to-day operations.
            </h2>
            <p className="mt-4 text-base leading-7 text-stone-300">
              Switch between operational views below to preview how AiMS coordinates restaurant
              kitchens, bakery production margins, financial logs, and multiple branches.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="AiMS workflow views"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#171412] p-1.5"
          >
            {WORKFLOW_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onTabChange(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCAF3B] sm:text-sm ${
                    isSelected
                      ? 'bg-[#FCAF3B] text-[#171412]'
                      : 'text-stone-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Restaurant & Kitchen */}
        {activeTab === 'restaurant' && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171412] p-7 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#FCAF3B]">
                  Restaurant Operations
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  From waiter orders to the kitchen queue.
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-300">
                  Restaurant service relies on tight coordination between dining staff taking orders,
                  kitchen teams preparing dishes, and customers watching the pickup queue.
                </p>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div>
                    <p className="font-semibold text-white">01. Waiter order entry</p>
                    <p className="mt-1 text-stone-300">
                      Staff enter customer table and takeout orders directly into the restaurant
                      workflow.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">02. Kitchen order management</p>
                    <p className="mt-1 text-stone-300">
                      Orders appear in real time on the kitchen screen to guide preparation order.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">03. Customer queue display</p>
                    <p className="mt-1 text-stone-300">
                      A large-screen queue display lets waiting guests track when orders are ready.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0C0A09]">
                {!restaurantImgErr ? (
                  <img
                    src={RESTAURANT_IMG}
                    alt="Chef coordinating plated orders beside a kitchen display monitor"
                    referrerPolicy="no-referrer"
                    onError={() => setRestaurantImgErr(true)}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-[#261D0D] p-6 text-center">
                    <div>
                      <Utensils className="mx-auto h-7 w-7 text-[#FCAF3B]" aria-hidden="true" />
                      <p className="mt-2 text-xs text-stone-300">
                        Waiter · Kitchen Display · Customer Queue
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171412] p-7 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Interactive Kitchen &amp; Queue Preview
                    </p>
                    <p className="text-xs text-stone-400">
                      Click any ticket below to advance its preparation status
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetOrders}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3 py-1.5 text-xs font-medium text-stone-200 transition-colors hover:border-[#FCAF3B] hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Sample</span>
                  </button>
                </div>

                {/* Flow Stepper */}
                <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
                  <div className="rounded-xl border border-white/10 bg-[#0C0A09] px-3 py-2.5">
                    <span className="font-semibold text-[#FFD58A]">1. Waiter</span>
                    <p className="mt-0.5 text-stone-400">Order captured</p>
                  </div>
                  <div className="rounded-xl border border-[#FCAF3B]/60 bg-[#FCAF3B]/15 px-3 py-2.5">
                    <span className="font-semibold text-[#FCAF3B]">2. Kitchen</span>
                    <p className="mt-0.5 text-stone-300">Active prep tickets</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0C0A09] px-3 py-2.5">
                    <span className="font-semibold text-white">3. Queue Display</span>
                    <p className="mt-0.5 text-stone-400">Guest pickup board</p>
                  </div>
                </div>

                {/* Interactive Tickets */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {orders.map((order) => {
                    const statusStyle =
                      order.status === 'Ready'
                        ? 'border-[#FCAF3B] bg-[#FCAF3B]/20 text-[#FFD58A]'
                        : order.status === 'Preparing'
                          ? 'border-[#FCAF3B]/40 bg-[#FCAF3B]/10 text-[#FCAF3B]'
                          : 'border-white/20 bg-[#0C0A09] text-stone-200';

                    return (
                      <button
                        key={order.id}
                        type="button"
                        onClick={() => cycleOrderStatus(order.id)}
                        className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#0C0A09] p-4 text-left transition-colors duration-150 hover:border-[#FCAF3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCAF3B]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-base font-semibold tabular-nums text-white">
                            {order.id}
                          </span>
                          <span className={`rounded-md border px-2 py-0.5 text-xs font-medium ${statusStyle}`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-stone-200">{order.items}</p>
                        <div className="mt-3 flex items-center justify-between text-xs text-stone-400">
                          <span>{order.table}</span>
                          <span className="text-[#FCAF3B]">Click to update</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Customer Queue Mirror */}
                <div className="mt-5 rounded-2xl border border-white/10 bg-[#0C0A09] p-4">
                  <p className="text-xs font-semibold text-stone-300">
                    Customer Queue Display Mirror
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-[#FFD58A]">Preparing</p>
                      <p className="mt-1 font-mono text-sm tabular-nums text-white">
                        {orders
                          .filter((o) => o.status === 'Preparing' || o.status === 'New order')
                          .map((o) => o.id)
                          .join('  ·  ') || 'None'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#FCAF3B]">Ready for Pickup</p>
                      <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-white">
                        {orders
                          .filter((o) => o.status === 'Ready')
                          .map((o) => o.id)
                          .join('  ·  ') || 'None'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <p className="text-xs text-stone-400">
                  Illustrative order cards. Actual statuses match your configured kitchen workflow.
                </p>
                <button
                  type="button"
                  onClick={() => onDiscussWorkflow('Restaurant & Kitchen Operations')}
                  className="text-xs font-semibold text-[#FCAF3B] hover:text-[#FFD58A]"
                >
                  Discuss restaurant setup →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Bakery Production */}
        {activeTab === 'bakery' && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171412] p-7 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#FCAF3B]">
                  Bakery Management
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  Understand what it takes to produce and sell.
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-300">
                  In a bakery, daily sales alone do not tell the complete story. Owners need to
                  compare ingredient and production batch costs directly against selling prices.
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-stone-200">
                  <li>
                    <strong className="font-semibold text-white">Production cost visibility:</strong>{' '}
                    Review production-related costs alongside daily bakery activity.
                  </li>
                  <li>
                    <strong className="font-semibold text-white">Profit margin review:</strong>{' '}
                    Assess how batch production costs relate to potential product profitability.
                  </li>
                  <li>
                    <strong className="font-semibold text-white">More informed decisions:</strong>{' '}
                    Adjust pricing, portioning, or batch sizes using clear cost data.
                  </li>
                </ul>
              </div>

              <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0C0A09]">
                {!bakeryImgErr ? (
                  <img
                    src={BAKERY_IMG}
                    alt="Baker inspecting fresh pastries beside scales and production batch records on a tablet"
                    referrerPolicy="no-referrer"
                    onError={() => setBakeryImgErr(true)}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-[#261D0D] p-6 text-center">
                    <div>
                      <ChefHat className="mx-auto h-7 w-7 text-[#FCAF3B]" aria-hidden="true" />
                      <p className="mt-2 text-xs text-stone-300">
                        Production Insights · Cost &amp; Margin Tracking
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171412] p-7 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Production Insights Report Preview
                    </p>
                    <p className="text-xs text-stone-400">
                      Select a sample bakery batch to inspect illustrative cost and margin numbers
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {BAKERY_BATCHES.map((batch) => (
                    <button
                      key={batch.id}
                      type="button"
                      onClick={() => setSelectedBatchId(batch.id)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        selectedBatchId === batch.id
                          ? 'border-[#FCAF3B] bg-[#FCAF3B] text-[#171412]'
                          : 'border-white/15 bg-[#0C0A09] text-stone-300 hover:border-white/35'
                      }`}
                    >
                      {batch.name}
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-2xl border border-white/10 bg-[#0C0A09] p-4">
                    <p className="text-xs text-stone-400">Production cost</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                      ₱{activeBatch.productionCost.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#0C0A09] p-4">
                    <p className="text-xs text-stone-400">Production output</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                      {activeBatch.outputUnits.toLocaleString()} units
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#0C0A09] p-4">
                    <p className="text-xs text-stone-400">Revenue potential</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#FFD58A]">
                      ₱{activeBatch.revenuePotential.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#FCAF3B]/50 bg-[#FCAF3B]/15 p-4">
                    <p className="text-xs text-[#FFD58A]">Estimated margin</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                      {marginPct}%
                    </p>
                  </div>
                </div>

                {/* Illustrative Cost Comparison Bar */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#0C0A09] p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">
                      Product cost review · {activeBatch.name}
                    </span>
                    <span className="font-mono tabular-nums text-stone-300">
                      Est. Margin: ₱{estMargin.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-3 flex h-3 w-full overflow-hidden rounded-md bg-white/10">
                    <div
                      style={{ width: `${costRatioPct}%` }}
                      className="bg-stone-500 transition-all duration-200"
                      title="Production & other costs"
                    />
                    <div
                      style={{ width: `${100 - costRatioPct}%` }}
                      className="bg-[#FCAF3B] transition-all duration-200"
                      title="Estimated margin"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-6 text-xs text-stone-300">
                    <span>
                      Production + other costs: ₱{totalBatchCost.toLocaleString()} ({costRatioPct}%)
                    </span>
                    <span>
                      Margin share: ₱{estMargin.toLocaleString()} ({100 - costRatioPct}%)
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <p className="text-xs text-stone-400">
                  Illustrative report example. Actual calculations depend on your configured AiMS
                  production recipes.
                </p>
                <button
                  type="button"
                  onClick={() => onDiscussWorkflow('Bakery Production Insights')}
                  className="text-xs font-semibold text-[#FCAF3B] hover:text-[#FFD58A]"
                >
                  Discuss bakery setup →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Financial Activity & QR HRMS */}
        {activeTab === 'financial' && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Financial Activity Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171412] p-7 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-wide text-[#FCAF3B]">
                    Financial Activity
                  </p>
                  <Wallet className="h-5 w-5 text-[#FCAF3B]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  Keep cash activity and customer balances organized.
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-300">
                  Replace separate notebooks and spreadsheets with structured financial records built
                  right into your business workflow.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-[#0C0A09] p-4">
                    <p className="text-sm font-semibold text-white">Cash logs</p>
                    <p className="mt-1 text-xs leading-5 text-stone-400">
                      Record and review daily cash movements to keep drawer reconciliations clear.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#0C0A09] p-4">
                    <p className="text-sm font-semibold text-white">Employee cash advances</p>
                    <p className="mt-1 text-xs leading-5 text-stone-400">
                      Maintain employee advance logs for straightforward payroll follow-up.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#0C0A09] p-4">
                    <p className="text-sm font-semibold text-white">Customer credit</p>
                    <p className="mt-1 text-xs leading-5 text-stone-400">
                      Track approved customer credit accounts and outstanding balances.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#0C0A09] p-4">
                    <p className="text-sm font-semibold text-white">Repayment tracking</p>
                    <p className="mt-1 text-xs leading-5 text-stone-400">
                      Log partial or full repayments and update remaining balances automatically.
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Repayment Sample */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#0C0A09] p-4">
                <div>
                  <p className="text-xs text-stone-400">Sample Customer Credit Balance</p>
                  <p className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-[#FFD58A]">
                    ₱{creditBalance.toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRecordPayment}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FCAF3B] px-4 py-2 text-xs font-semibold text-[#171412] transition-colors hover:bg-[#D99520]"
                >
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {creditBalance >= 500 ? 'Simulate ₱500 Repayment' : 'Reset Sample Balance'}
                  </span>
                </button>
              </div>
            </div>

            {/* People & QR Attendance Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171412] p-7 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-wide text-[#FCAF3B]">
                    People &amp; Attendance (HRMS)
                  </p>
                  <QrCode className="h-5 w-5 text-[#FCAF3B]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  Employee records and QR-based attendance.
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-300">
                  Manage staff information and daily shift attendance within the same AiMS platform
                  used by your cashiers, kitchen, and branch managers.
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-stone-200">
                  <li>Employee information, roles, and branch assignments</li>
                  <li>Fast QR-based employee clock-in and clock-out workflow</li>
                  <li>Centralized attendance activity monitoring across shifts</li>
                </ul>
              </div>

              {/* Interactive QR Attendance Simulation */}
              <div className="mt-6 rounded-2xl border border-white/15 bg-[#0C0A09] p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white p-2 text-[#171412]">
                      <QrCode className="h-11 w-11" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        QR Attendance Check-In Preview
                      </p>
                      <p className="mt-1 text-xs text-stone-400">
                        {qrCheckedIn
                          ? 'Checked in · Morning Shift logged at 08:02 AM'
                          : 'Awaiting QR scan for Morning Shift'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQrCheckedIn((prev) => !prev)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      qrCheckedIn
                        ? 'border border-[#FCAF3B]/50 bg-[#FCAF3B]/20 text-[#FFD58A]'
                        : 'bg-[#FCAF3B] text-[#171412] hover:bg-[#D99520]'
                    }`}
                  >
                    {qrCheckedIn ? 'Checked In (Undo)' : 'Simulate QR Scan'}
                  </button>
                </div>
                <p className="mt-3 text-xs text-stone-500">
                  Illustrative QR attendance preview, not a live scannable employee badge.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Multi-Branch Oversight */}
        {activeTab === 'multibranch' && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171412] p-7 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-wide text-[#FCAF3B]">
                    Multi-Branch Management
                  </p>
                  <Building2 className="h-5 w-5 text-[#FCAF3B]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  One connected view across your locations.
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-300">
                  As your organization adds new stores, kitchens, or outlets, AiMS keeps
                  location-level operations organized while giving leadership centralized oversight.
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-stone-200">
                  <li>Manage multiple business locations from one system</li>
                  <li>Maintain branch-level stock, POS, and staff operations</li>
                  <li>Compare branch sales and purchasing activity side by side</li>
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => onDiscussWorkflow('Multi-Branch Operations')}
                  className="text-sm font-semibold text-[#FCAF3B] hover:text-[#FFD58A]"
                >
                  Discuss multi-branch rollout →
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#171412] p-7 lg:col-span-7">
              <p className="text-sm font-semibold text-white">
                Interactive Branch Structure Preview
              </p>
              <p className="mt-1 text-xs text-stone-400">
                Select any illustrative branch below to inspect centralized operational metrics
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BRANCH_DATA.map((branch) => {
                  const active = branch.id === selectedBranchId;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`rounded-2xl border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#FCAF3B] bg-[#FCAF3B]/15'
                          : 'border-white/10 bg-[#0C0A09] hover:border-white/30'
                      }`}
                    >
                      <p className="text-sm font-semibold text-white">{branch.name}</p>
                      <p className="mt-1 text-xs text-stone-400">{branch.focus}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-[#0C0A09] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className="text-sm font-semibold text-white">{activeBranch.name}</span>
                  <span className="text-xs text-[#FCAF3B]">{activeBranch.focus}</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-stone-400">Daily activity</p>
                    <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[#FFD58A]">
                      {activeBranch.salesVolume}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-400">QR attendance</p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {activeBranch.staffOnShift}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-400">Inventory status</p>
                    <p className="mt-1 text-sm font-medium text-stone-200">
                      {activeBranch.stockStatus}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs text-stone-500">
                  Conceptual multi-branch view. Branch names and figures are illustrative examples.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
