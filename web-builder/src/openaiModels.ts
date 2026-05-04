/**
 * OpenAI API pricing (standard, per 1M tokens) — align with
 * https://openai.com/api/pricing/ and refresh periodically.
 */
export type OpenAiModelOption = {
  id: string;
  label: string;
  inputPerMillionUsd: number;
  outputPerMillionUsd: number;
};

export const OPENAI_MODEL_OPTIONS: OpenAiModelOption[] = [
  {
    id: "gpt-5.5",
    label: "GPT-5.5",
    inputPerMillionUsd: 5,
    outputPerMillionUsd: 30,
  },
  {
    id: "gpt-5.4",
    label: "GPT-5.4",
    inputPerMillionUsd: 2.5,
    outputPerMillionUsd: 15,
  },
  {
    id: "gpt-5.4-mini",
    label: "GPT-5.4 mini",
    inputPerMillionUsd: 0.75,
    outputPerMillionUsd: 4.5,
  },
];

export function formatModelLabel(m: OpenAiModelOption): string {
  return `${m.label} — in $${m.inputPerMillionUsd}/1M · out $${m.outputPerMillionUsd}/1M`;
}
