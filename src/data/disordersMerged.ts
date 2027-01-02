import { DISORDER_CATEGORIES, DisorderCategoryData } from "./disordersData";
import {
  EXTRA_DISORDERS_FOR_EXISTING_CATEGORIES,
  NEW_DISORDER_CATEGORIES,
} from "./disordersExtraData";

// Unified DSM-5-TR / ICD-11 directory preserving all 6 original categories
// & 16 original disorders while expanding to 10 categories & 35 topics.
export const ALL_DISORDER_CATEGORIES: DisorderCategoryData[] = [
  ...DISORDER_CATEGORIES.map((cat) => {
    const extras = EXTRA_DISORDERS_FOR_EXISTING_CATEGORIES[cat.id] || [];
    const combined = [...cat.disorders, ...extras];
    return {
      ...cat,
      count: combined.length,
      disorders: combined,
    };
  }),
  ...NEW_DISORDER_CATEGORIES,
];

export const TOTAL_DISORDER_COUNT = ALL_DISORDER_CATEGORIES.reduce(
  (sum, c) => sum + c.disorders.length,
  0
);

// Quick mapping from disorder ID to its matching validated screening scale
export const DISORDER_TO_SCALE: Record<string, string> = {
  generalized_anxiety: "GAD-7",
  panic_disorder: "GAD-7",
  social_anxiety: "GAD-7",
  agoraphobia: "GAD-7",
  major_depression: "PHQ-9",
  dysthymia: "PHQ-9",
  seasonal_depression: "PHQ-9",
  ptsd: "PC-PTSD-5",
  acute_stress: "PC-PTSD-5",
  adhd: "ASRS-6",
  insomnia_disorder: "ISI-7",
  circadian_rhythm: "ISI-7",
};
