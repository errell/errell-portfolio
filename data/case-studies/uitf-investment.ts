import type { CaseStudy } from "@/types/case-study";
import { uitfInvestmentPreview } from "./previews";

export const uitfInvestment: CaseStudy = {
  ...uitfInvestmentPreview,
  sections: {
    overview: {
      problem:
        "First-time retail investors faced dense paper and branch suitability forms and jargon-heavy fund tables, even as the bank's standalone trust arm was scaling rapidly — from ₱591B in assets under management in 2018 to ₱854B in 2020. The money and the appetite existed — the digital interface was the barrier standing between savers and their goals.",
      currentState: {
        title: "Current State",
        points: [
          "14 funds listed with jargon-heavy names",
          "A long, jargon-heavy Client Suitability Assessment up front",
          "Abstract percentage-based projections",
          "'UITF' as the entry point — meaningless to savers",
          "Freeze at the first sign of risk language",
        ],
      },
      targetState: {
        title: "Target State",
        points: [
          "Start from a goal, not a product",
          "An 8-question Risk Profiler with a visible score and a 100% allocation mix",
          "Peso-denominated projections and a returns calculator",
          "1–3 suitable funds matched to the profile, with a clear compare path",
          "A guided application that ends in a calm branch handoff",
        ],
      },
      objectives: [
        "Build a mobile-first investment platform that uses progressive disclosure to defeat overwhelm.",
        "Reimagine the BSP Client Suitability Assessment as an 8-question Risk Profiler with a clear result, not a wall of a form.",
        "Convert the bank's large base of savers into first-time investors.",
        "Grow UITF AUM in line with market growth while meeting WCAG 2.1 AA.",
      ],
    },
    research: {
      intro:
        "We studied how ordinary Filipinos actually think about money over time — not how banks assume they do — using longitudinal and simulation methods.",
      methods: [
        {
          method: "Financial Diaries",
          detail: "4-week money journaling via WhatsApp",
          sample: "n=18",
        },
        {
          method: "Investment Simulations",
          detail: "Think-aloud runs through mock investing tasks",
          sample: "n=24",
        },
        {
          method: "Mental Model Interviews",
          detail: "How people conceptualize saving vs. investing",
          sample: "n=20",
        },
        {
          method: "Competitor Benchmark",
          detail: "Six local & regional investing platforms",
          sample: "6 platforms",
        },
        {
          method: "Concept Testing",
          detail: "Validation with practicing financial advisors",
          sample: "n=8",
        },
      ],
      findings: [
        {
          title: "Analysis paralysis was the #1 failure mode",
          detail:
            "Faced with 14 funds and dense comparisons, users simply stopped — more choice produced fewer decisions, not better ones.",
        },
        {
          title: "The word 'UITF' was itself a barrier",
          detail:
            "The acronym signaled 'not for people like me.' Users couldn't map it to anything they wanted or understood.",
        },
        {
          title: "Loss aversion was extreme",
          detail:
            "Any mention of possible loss triggered an immediate freeze; the fear of losing dwarfed the appeal of gains.",
        },
        {
          title: "Their mental model was 'savings that earns more'",
          detail:
            "Users understood investing as 'savings that earns more if you don't touch it' — a frame the product never spoke to.",
        },
        {
          title: "The BSP CSA read as a tedious form",
          detail:
            "Every competitor treated the mandatory Client Suitability Assessment as a compliance hurdle, killing momentum right at the start.",
        },
      ],
      personas: [
        {
          name: "Pia",
          role: "BPO Team Lead",
          location: "Quezon City",
          quote:
            "I have ₱80K just sitting in savings. I know it should be doing more — I just don't know where to start without feeling dumb.",
          goals: [
            "Grow money for a house down payment",
            "Start investing without needing a finance degree",
            "Be able to pull money out if an emergency hits",
          ],
          frustrations: [
            "Too many funds, no idea how to choose",
            "Jargon makes her feel unqualified",
            "Terrified of losing her hard-earned savings",
          ],
        },
      ],
    },
    define: {
      hmw: [
        "How might we start from what someone is saving for instead of which fund they should pick?",
        "How might we turn the mandatory Client Suitability Assessment into a Risk Profiler that builds confidence rather than a wall?",
        "How might we make possible outcomes concrete and reassuring instead of abstract and scary?",
        "How might we shrink choice to the few funds that actually fit a person's risk profile?",
      ],
      journey: [
        {
          stage: "Motivation",
          action: "Wants to grow idle savings",
          emotion: "positive",
          thought: "My money should be doing more.",
        },
        {
          stage: "Entry",
          action: "Sees 'UITF' and 14 funds",
          emotion: "negative",
          thought: "This isn't for someone like me.",
        },
        {
          stage: "Suitability",
          action: "Hits a long compliance form",
          emotion: "negative",
          thought: "Ugh, a test. Maybe later.",
        },
        {
          stage: "Goal-first (new)",
          action: "Picks 'house down payment'",
          emotion: "positive",
          thought: "Oh — it's about my goal.",
        },
        {
          stage: "Invest",
          action: "Funds a matched fund",
          emotion: "positive",
          thought: "That felt safe and simple.",
        },
      ],
      affinity: [
        "Goals are the language; funds are the implementation detail.",
        "A Risk Profiler can be an experience, not a toll gate.",
        "Concreteness (pesos, timelines) defuses loss aversion.",
        "Liquidity reassurance unlocks the first commitment.",
      ],
    },
    design: {
      decisions: [
        {
          title: "Goal-first navigation",
          detail:
            "The platform opens with 'What are you saving for?' — house, emergency fund, travel, retirement — so investing starts from intent, not product.",
        },
        {
          title: "Risk Profiler as an 8-question CSA",
          detail:
            "The inherited Client Suitability Assessment became a focused 8-question Risk Profiler — Investment Needs, Knowledge & Experience, and Risk Tolerance — with visible progress and one answer per question.",
        },
        {
          title: "A score, a 100% mix, and 1–3 suitable funds",
          detail:
            "Results open on a clear risk score and a Moderately Conservative (or other) profile, with an allocation mix that always sums to 100% and a short list of suitable funds — decision, not a 14-fund research project.",
        },
        {
          title: "Fund comparison and a peso returns calculator",
          detail:
            "Side-by-side fund facts and a calculator that turns annualized returns into an estimated peso value — concrete enough to act on, with a plain-language 'not a guarantee' disclaimer.",
        },
        {
          title: "Guided application and a calm branch handoff",
          detail:
            "Account selection, consent, and a submitted state with a reference number, a password-encrypted PDF summary, and a nearby branch card — so the first-time investor knows exactly what to do next.",
        },
      ],
      wireframe: {
        title: "Goal-First Entry",
        screen: "goal-first",
        caption:
          "An early concept asked about the person's life, not the bank's product catalog — a principle that carried into the shipped application and Risk Profiler.",
        rows: [
          "  Ano ang pinapon mo? / What are you saving for?",
          "┌───────────────┐  ┌───────────────┐",
          "│  🏠  House     │  │  🛟  Emergency │",
          "│  down payment │  │  fund         │",
          "└───────────────┘  └───────────────┘",
          "┌───────────────┐  ┌───────────────┐",
          "│  ✈️  Travel    │  │  🌴  Retirement│",
          "└───────────────┘  └───────────────┘",
          "  ────────────────────────────────",
          "  ✓ You can withdraw anytime",
          "[  Ipagpatuloy / Continue  ]",
        ],
      },
      iterations: [
        {
          round: "Round 1",
          focus: "Fund-list redesign",
          outcome: "Cleaner, but users still froze at choice",
        },
        {
          round: "Round 2",
          focus: "Goal-first entry point",
          outcome: "Task starts climbed — intent framing clicked",
        },
        {
          round: "Round 3",
          focus: "Risk Profiler as an 8-question CSA",
          outcome: "Suitability drop-off nearly eliminated",
        },
        {
          round: "Round 4",
          focus: "Results, fund compare, and peso calculator",
          outcome: "Loss-aversion hesitation fell; conversions rose",
        },
        {
          round: "Round 5",
          focus: "Accessibility & polish",
          outcome: "WCAG 2.1 AA verified across the 8-question CSA and application screens",
        },
      ],
    },
    outcomes: {
      intro:
        "The Risk Profiler, matched funds, and a guided application were designed to bring first-time investors into a trust business that was already scaling: the bank's standalone trust arm grew from ₱591B in 2018 to ₱854B in 2020 (+16.8% YoY), and to ₱882B by end-2021.",
      metrics: [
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
    },
  },
  prototypes: [
    {
      id: "uitf-01",
      src: "/images/case-studies/uitf-investment/01-account-eligibility.jpg",
      title: "Investment Fund Application",
      caption:
        "Step 1 of 4: Account Selection. A deposit account is required; the investor chooses the Bank or Family Savings Bank, agrees to data privacy and sharing, and continues with a visible progress bar.",
      decision: "Guided application",
      layout: "desktop",
      width: 1440,
      height: 1024,
    },
    {
      id: "uitf-02",
      src: "/images/case-studies/uitf-investment/02-risk-profiler-csa.jpg",
      title: "Risk Profiler — 8-Question CSA",
      caption:
        "The Client Suitability Assessment, rewritten as a focused Risk Profiler: Investment Needs, Knowledge & Experience, and Risk Tolerance, with one answer per question and clear progress.",
      decision: "8-question Risk Profiler",
      layout: "desktop",
      width: 1440,
      height: 1024,
    },
    {
      id: "uitf-03",
      src: "/images/case-studies/uitf-investment/03-risk-profile-results.jpg",
      title: "Results and Asset Allocation",
      caption:
        "Score 150 · Moderately Conservative. A Growth donut and a 55% / 25% / 20% mix that sums to 100%, plus three suitable funds and an Invest Now path.",
      decision: "Profile results + 100% mix",
      layout: "mobile",
      width: 720,
      height: 1600,
    },
    {
      id: "uitf-04",
      src: "/images/case-studies/uitf-investment/04-fund-detail.jpg",
      title: "Fund Detail and Performance",
      caption:
        "Short Term Fund at NAVPU 154.70, with fund facts (PHP, ₱10,000 minimum, 0.50% p.a. trust fee) and a Graph / Table view of illustrative performance.",
      decision: "Curated fund detail",
      layout: "desktop",
      width: 1440,
      height: 1024,
    },
    {
      id: "uitf-05",
      src: "/images/case-studies/uitf-investment/05-compare-returns.jpg",
      title: "Compare Funds and Returns Calculator",
      caption:
        "Side-by-side comparison of three suitable funds, a YTD / 1Y / 3Y / 5Y chart, and a calculator that turns ₱50,000 over 3 years into an estimated ₱55,919 — with a plain-language disclaimer.",
      decision: "Compare + peso calculator",
      layout: "desktop",
      width: 1440,
      height: 1024,
    },
    {
      id: "uitf-06",
      src: "/images/case-studies/uitf-investment/06-application-submitted.jpg",
      title: "Application Submitted and Branch Handoff",
      caption:
        "Reference INV-2026-084291, a password-encrypted PDF summary, and a nearby branch card so the first-time investor knows exactly how to finish account opening.",
      decision: "Calm branch handoff",
      layout: "mobile",
      width: 720,
      height: 1600,
    },
  ],

  keyLearnings: [
    "People invest in goals, not products. Leading with 'what are you saving for?' unlocked an audience the fund list had turned away.",
    "Compliance is an experience you design, not a form you inherit. The 8-question Risk Profiler drove momentum instead of killing it.",
    "Concreteness beats accuracy for motivation. A peso returns calculator and a 100% allocation mix moved people that raw percentages never could.",
    "A calm handoff is conversion. A reference number, an encrypted summary, and a nearby branch made the last step feel safe instead of unfinished.",
  ],
};
