export type WorkflowTabId = 'restaurant' | 'bakery' | 'financial' | 'multibranch';

export interface CoreModule {
  number: string;
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
  accentTone: 'teal' | 'gold';
}

export interface WhyPillar {
  title: string;
  description: string;
}

export interface IndustryProfile {
  kicker: string;
  title: string;
  description: string;
  workflowTarget: WorkflowTabId;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_QUICK_STRIP: {
  label: string;
  detail: string;
  targetSection: string;
  workflowTab?: WorkflowTabId;
}[] = [
  {
    label: 'Point of Sale',
    detail: 'Counter checkout, receipts, returns & cashier logs',
    targetSection: '#modules',
  },
  {
    label: 'Restaurant & Kitchen',
    detail: 'Waiter entry, kitchen display & customer queue',
    targetSection: '#workflows',
    workflowTab: 'restaurant',
  },
  {
    label: 'Bakery Production',
    detail: 'Production cost tracking & product margin insights',
    targetSection: '#workflows',
    workflowTab: 'bakery',
  },
  {
    label: 'Multi-Branch',
    detail: 'Centralized oversight across business locations',
    targetSection: '#workflows',
    workflowTab: 'multibranch',
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    title: 'Connected workflows',
    description:
      'Bring daily sales, stock movements, purchasing, and staff records into one operational environment.',
  },
  {
    title: 'Useful business insights',
    description:
      'Review sales summaries, inventory activity, purchasing records, and production costs in one view.',
  },
  {
    title: 'Industry-focused workflows',
    description:
      'Support the practical daily routines of retail stores, restaurants, and production bakeries.',
  },
  {
    title: 'Multi-branch visibility',
    description:
      'Monitor individual branch activity while maintaining centralized visibility across every location.',
  },
];

export const CORE_MODULES: CoreModule[] = [
  {
    number: '01',
    id: 'pos',
    title: 'Point of Sale',
    summary:
      'Process everyday transactions through a practical checkout workflow designed for busy retail stores and service counters.',
    capabilities: [
      'Sales transaction processing',
      'Payment handling and receipts',
      'Returns and voids',
      'Cashier activity',
      'Transaction history',
    ],
    accentTone: 'gold',
  },
  {
    number: '02',
    id: 'inventory',
    title: 'Inventory Management',
    summary:
      'Keep product information and stock activity connected to sales and purchasing, helping your team maintain a clearer picture of available inventory.',
    capabilities: [
      'Product and item records',
      'Stock monitoring',
      'Inventory movements',
      'Stock receiving',
      'Inventory reporting',
    ],
    accentTone: 'teal',
  },
  {
    number: '03',
    id: 'purchasing',
    title: 'Purchasing & Suppliers',
    summary:
      'Organize purchasing activities and supplier information alongside your inventory and day-to-day business operations.',
    capabilities: [
      'Purchase records',
      'Supplier information',
      'Purchasing transactions',
      'Receiving purchased items',
      'Purchase reports',
    ],
    accentTone: 'gold',
  },
  {
    number: '04',
    id: 'reports',
    title: 'Business Reports',
    summary:
      'Turn recorded business activity into structured reports that help owners and managers review sales, stock, purchasing, and operational performance.',
    capabilities: [
      'Sales summaries',
      'Inventory reports',
      'Purchase reports',
      'Production cost insights',
      'Business performance review',
    ],
    accentTone: 'teal',
  },
  {
    number: '05',
    id: 'hrms',
    title: 'Human Resource Management',
    summary:
      'Keep employee information, QR-based attendance, and essential staff administration within the same environment as your operations.',
    capabilities: [
      'Employee records',
      'Employee management',
      'QR-based attendance',
      'Attendance monitoring',
      'Employee-related records',
    ],
    accentTone: 'gold',
  },
  {
    number: '06',
    id: 'multibranch',
    title: 'Multi-Branch Operations',
    summary:
      'Manage business operations across multiple locations with centralized visibility into the operational information your organization needs.',
    capabilities: [
      'Multiple business locations',
      'Branch-level operations',
      'Centralized business information',
      'Location-based monitoring',
      'Branch reporting',
    ],
    accentTone: 'teal',
  },
];

export const CONNECTED_CHAIN = [
  {
    step: '01',
    title: 'Sales activity',
    description: 'Review recorded counter transactions, sales history, and daily sales summaries.',
  },
  {
    step: '02',
    title: 'Inventory movements',
    description: 'Maintain product and stock records, including automatic deductions and stock receiving.',
  },
  {
    step: '03',
    title: 'Purchasing records',
    description: 'Organize supplier details, purchase orders, and receiving of purchased stock.',
  },
];

export const INDUSTRY_PROFILES: IndustryProfile[] = [
  {
    kicker: 'Sales & stock',
    title: 'Retail',
    description:
      'Manage point-of-sale transactions, item records, inventory movements, supplier purchasing, and daily sales reports.',
    workflowTarget: 'financial',
  },
  {
    kicker: 'Orders & kitchen',
    title: 'Restaurants',
    description:
      'Coordinate waiter order entry, kitchen display preparation tickets, and large-screen customer order queue updates.',
    workflowTarget: 'restaurant',
  },
  {
    kicker: 'Production & costs',
    title: 'Bakeries',
    description:
      'Review ingredient and production batch costs alongside selling prices and profit margins.',
    workflowTarget: 'bakery',
  },
  {
    kicker: 'Centralized oversight',
    title: 'Multi-Branch',
    description:
      'Maintain a connected view of daily sales, inventory, and team activity across multiple business locations.',
    workflowTarget: 'multibranch',
  },
];

export const AIMS_ADVANTAGES = [
  {
    number: '01',
    title: 'Less disconnected work',
    description:
      'Bring essential business functions together instead of relying on separate notebooks, spreadsheets, and disconnected tools.',
  },
  {
    number: '02',
    title: 'More operational visibility',
    description:
      'Review sales, stock, purchasing, cash movements, customer credit, and production insights in one connected environment.',
  },
  {
    number: '03',
    title: 'Support business growth',
    description:
      'Adopt an integrated operational foundation that scales cleanly as your team, product lines, and branch locations expand.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does AiMS stand for?',
    answer:
      'AiMS stands for Advance Integrated Management System. Developed by Awonsa, it brings essential business operations—POS, inventory, purchasing, HR, financial tracking, and reporting—into one connected platform.',
  },
  {
    question: 'What types of businesses can use AiMS?',
    answer:
      'AiMS is built for retail stores, restaurants, bakeries, and growing multi-branch organizations. The specific modules and workflows are configured to match how your business operates day to day.',
  },
  {
    question: 'Does AiMS support restaurant kitchen workflows?',
    answer:
      'Yes. AiMS supports a coordinated restaurant workflow connecting waiter order entry, kitchen preparation displays, and a customer-facing order queue screen.',
  },
  {
    question: 'What is the Production Insights Report?',
    answer:
      'Designed specifically for bakeries and production-based businesses, the Production Insights Report helps operators review production-related costs alongside selling prices and potential profit margins.',
  },
  {
    question: 'Can AiMS help manage customer credit and cash activity?',
    answer:
      'Yes. AiMS includes structured financial activity tracking covering daily cash logs, employee cash advances, customer credit accounts, and repayment tracking.',
  },
  {
    question: 'Can AiMS support multiple branches?',
    answer:
      'Yes. AiMS supports multi-branch business operations, enabling owners and managers to oversee branch-level activity, stock, and reports from a centralized view.',
  },
];
