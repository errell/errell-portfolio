import type { CaseStudy } from "@/types/case-study";

/** Card fields only. Safe to import from client components. Full studies stay server-side. */
export type CaseStudyPreview = Pick<
  CaseStudy,
  | "slug"
  | "number"
  | "title"
  | "subtitle"
  | "industry"
  | "timeline"
  | "team"
  | "tags"
  | "heroMetrics"
  | "previewMetrics"
>;

export const digitalOnboardingPreview: CaseStudyPreview = {
  slug: "digital-onboarding",
  number: "01",
  title: "Zero-Queue Digital Account Opening",
  subtitle:
    "A BSP-compliant eKYC onboarding flow that moves account opening from a 90-minute branch visit to under 6 minutes on a budget Android phone.",
  industry: "Retail Banking",
  timeline: "16 Weeks · 4 Sprints",
  team: "1 UX Lead, 2 UX Designers, 1 Researcher, 1 Content Designer",
  tags: ["Banking", "Fintech"],
  heroMetrics: [
    {
      value: "58%",
      label: "Drop-off rate",
      tooltip: "Share of users who start but don’t finish the onboarding flow.",
      baseline: "abandonment reduced",
      direction: "down",
      countTo: 58,
      suffix: "%",
      icon: "trend-down",
    },
    {
      value: "5.8 min",
      label: "Avg. completion",
      tooltip: "Average time from start to a successfully opened digital account.",
      baseline: "vs. 90 min branch",
      countTo: 5.8,
      suffix: " min",
      decimals: 1,
      icon: "clock",
    },
    {
      value: "4.7/5.0",
      label: "CSAT",
      tooltip: "Customer Satisfaction score from post-flow surveys (typically 1–5).",
      baseline: "target 4.5",
      countTo: 4.7,
      suffix: "/5.0",
      decimals: 1,
      icon: "star",
    },
    {
      value: "91%",
      label: "First-attempt ID capture",
      tooltip: "Share of eKYC ID photos accepted on the first try without retakes.",
      baseline: "vs. 34% baseline",
      countTo: 91,
      suffix: "%",
      icon: "check",
    },
  ],
  previewMetrics: [
    {
      value: "58%",
      label: "Drop-off reduction",
      tooltip: "How much abandonment fell after the redesigned flow shipped.",
      direction: "down",
    },
    {
      value: "5.8 min",
      label: "Avg. completion time",
      tooltip: "Average minutes to finish digital account opening end-to-end.",    },
  ],
};

export const uitfInvestmentPreview: CaseStudyPreview = {
  slug: "uitf-investment",
  number: "02",
  title: "Mobile-First UITF Investment Platform",
  subtitle:
    "Turning first-time savers into first-time investors with a guided Risk Profiler, an 8-question Client Suitability Assessment, and fund recommendations they can actually act on.",
  industry: "Wealth & Investments",
  timeline: "20 Weeks · 5 Sprints",
  team: "1 UX Lead, 2 UX Designers, 1 Researcher, 1 Financial Content Specialist",
  tags: ["Banking", "Wealth", "Fintech"],
  heroMetrics: [
    {
      value: "₱854B",
      label: "Trust-arm AUM (2020)",
      tooltip:
        "Firm-level public figure from the bank's 2020 Integrated Report (Note 24) for its standalone trust corporation (up from ₱591B in 2018 and ₱731B in 2019). Reflects firm-wide trust & fund assets, not a single-feature attribution.",
      baseline: "up +16.8% YoY from ₱731B",
      direction: "up",
      countTo: 854,
      prefix: "₱",
      suffix: "B",
      icon: "peso",
    },
    {
      value: "+56%",
      label: "5-year AUM growth",
      tooltip:
        "Firm-level public figure from the bank's 2021 Integrated Report: standalone trust-arm AUM grew 56% from 2016 to 2021 while the client base more than doubled.",
      baseline: "₱882B by end-2021",
      direction: "up",
      countTo: 56,
      prefix: "+",
      suffix: "%",
      icon: "trend-up",
    },
    {
      value: "18%",
      label: "Trust market share",
      tooltip:
        "Firm-level public figure reported for the bank's trust arm as of September 2021 (₱881B AUM; 16% share at end-2022, with 47% share in UITF bond funds).",
      baseline: "as of Sept 2021",
      countTo: 18,
      suffix: "%",
      icon: "check",
    },
    {
      value: "AA",
      label: "WCAG 2.1 accessible",
      tooltip:
        "Design and engineering compliance target for the first-time investor Risk Profiler and UITF application screens (desktop and mobile).",
      baseline: "8-question CSA flow",
      icon: "accessibility",
    },
  ],
  previewMetrics: [
    {
      value: "₱854B",
      label: "Trust-arm AUM (2020)",
      tooltip:
        "Firm-level public figure from the bank's 2020 Integrated Report (Note 24) for its standalone trust corporation. Reflects firm-wide trust & fund assets, not a single-feature attribution.",
      direction: "up",
    },
    {
      value: "+56%",
      label: "5-year AUM growth",
      tooltip:
        "Firm-level public figure from the bank's 2021 Integrated Report: standalone trust-arm AUM grew 56% from 2016 to 2021.",
      direction: "up",
    },
  ],
};

export const paymentsHubPreview: CaseStudyPreview = {
  slug: "payments-hub",
  number: "03",
  title: "Unified Payments & Transfer Hub",
  subtitle:
    "Collapsing seven tangled payment paths into one confident flow — built around 'who am I paying?' instead of 'which rail?' — ahead of the QR Ph v2.0 launch.",
  industry: "Payments",
  timeline: "14 Weeks · 3.5 Sprints",
  team: "1 UX Lead, 3 UX Designers, 1 Content Designer, 1 Accessibility Specialist",
  tags: ["Payments", "Banking", "Fintech"],
  heroMetrics: [
    {
      value: "71%",
      label: "Payment error rate",
      tooltip: "Share of payment attempts that failed due to user or input mistakes.",
      baseline: "19% → 5.5%",
      direction: "down",
      countTo: 71,
      suffix: "%",
      icon: "trend-down",
    },
    {
      value: "68%",
      label: "Fewer support calls",
      tooltip: "Reduction in hotline volume about failed or confusing payments.",
      baseline: "45K → 14.4K/mo",
      direction: "down",
      countTo: 68,
      suffix: "%",
      icon: "trend-down",
    },
    {
      value: "₱12.2M",
      label: "Monthly savings",
      tooltip: "Estimated monthly support-cost savings from fewer payment-related calls.",
      baseline: "support cost",
      countTo: 12.2,
      prefix: "₱",
      suffix: "M",
      decimals: 1,
      icon: "peso",
    },
    {
      value: "3×",
      label: "QR Ph adoption",
      tooltip: "Share of users paying via QR Ph, the Philippines’ national QR payment standard.",
      baseline: "8% → 24%",
      direction: "up",
      countTo: 3,
      suffix: "×",
      icon: "trend-up",
    },
  ],
  previewMetrics: [
    {
      value: "71%",
      label: "Error rate reduction",
      tooltip: "How much the payment error rate fell after the unified hub shipped.",
      direction: "down",
    },
    {
      value: "₱12.2M",
      label: "Monthly support savings",
      tooltip: "Estimated monthly support-cost savings from fewer payment-related calls.",    },
  ],
};

export const benchCvExporterPreview: CaseStudyPreview = {
  slug: "bench-cv-exporter",
  number: "04",
  title: "Bench CV Exporter",
  subtitle:
    "An enterprise M365 web portal where bench resources enter their profile and experience once at roll-in, then export a brand-compliant CV in one click, with AI-assisted, keyword-optimized bullet suggestions.",
  industry: "Enterprise · Internal Tools",
  timeline: "Sprint 17 · Oct 19–30, 2026",
  team: "10 FTEs · UI/UX",
  tags: ["Enterprise", "M365", "AI-assisted"],
  heroMetrics: [
    { value: "10", label: "FTEs" },
    { value: "400", label: "Project hours" },
    { value: "7", label: "Key features" },
    { value: "Sprint 17", label: "Oct 19–30, 2026" },
  ],
  previewMetrics: [
    { value: "10", label: "FTEs" },
    { value: "400", label: "Project hours" },
  ],
};

/** Home page shows the three core studies. */
export const caseStudyPreviews: CaseStudyPreview[] = [
  digitalOnboardingPreview,
  uitfInvestmentPreview,
  paymentsHubPreview,
];

/** /work index and sitemap list every study, including showcase work. */
export const workPreviews: CaseStudyPreview[] = [
  ...caseStudyPreviews,
  benchCvExporterPreview,
];
