import type { Metric } from "@/types/case-study";

// Homepage "Impact Numbers" bar — scroll-triggered count-up.
export const impactMetrics: Metric[] = [
  {
    value: "5+",
    label: "Agile Squads Led",
    tooltip: "Cross-functional Agile teams led as UX Design Manager across banking products.",
    countTo: 5,
    suffix: "+",
  },
  {
    value: "₱854B",
    label: "Trust-arm AUM (2020)",
    tooltip:
      "Firm-level public figure from the bank's 2020 Integrated Report (Note 24) for its standalone trust corporation (₱854B, up +16.8% YoY from ₱731B). Reflects firm-wide trust & fund assets, not a single-feature attribution.",
    countTo: 854,
    prefix: "₱",
    suffix: "B",
  },
  {
    value: "71%",
    label: "Error Rate Reduction",
    tooltip: "Drop in payment/input errors after redesigning the payments experience.",
    countTo: 71,
    suffix: "%",
    direction: "down",
  },
  {
    value: "15+",
    label: "Years Enterprise UX",
    tooltip: "Years designing and shipping enterprise digital products, mainly banking & fintech.",
    countTo: 15,
    suffix: "+",
  },
  {
    value: "6",
    label: "PH Bank Products Shipped",
    tooltip: "Major Philippine bank digital products taken from research through production.",
    countTo: 6,
  },
];
