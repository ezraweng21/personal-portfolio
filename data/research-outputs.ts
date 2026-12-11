import { wbeBenchTitle } from "./research-titles";
export const researchOutputs: { heading: string; entries: { work: string; detail: string; period?: string }[] }[] = [
  { heading: "Papers and manuscripts", entries: [
    { work: wbeBenchTitle, period: "2026", detail: "Ezra Weng and Huanran Yu. Short paper accepted to IEEE BIBM 2026." },
    { work: "Other manuscripts", detail: "[Citation reserved]" },
  ] },
  { heading: "Conference presentations", entries: [
    { work: "IEEE BIBM 2026", period: "2026", detail: "WBE-Bench was accepted for conference presentation." },
    { work: "ASGSR 2026", period: "2026", detail: "Our team was one of three winning teams in the NASA GeneLab capstone. I co-presented our poster at ASGSR 2026 on December 5 with NASA-funded travel." },
  ] },
  { heading: "Patent application", entries: [
    { work: "Application details", detail: "[Details reserved]" },
  ] },
];
