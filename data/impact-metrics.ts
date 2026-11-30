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
