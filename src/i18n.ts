import { defineI18n } from "@tau/plugins";
import type { TranslationValues } from "@tau/plugins";
import zhCN from "./locales/zh-CN.json";
import zhTW from "./locales/zh-TW.json";
import enUS from "./locales/en-US.json";

export const messages = defineI18n({
  fallbackLocale: "zh-CN",
  resources: { "zh-CN": zhCN, "zh-TW": zhTW, "en-US": enUS },
});

export type MessageKey = Parameters<typeof messages.ref>[0];

let hostTranslate: ((key: MessageKey, values?: TranslationValues) => string) | null = null;

export function captureTranslator(
  translate: (key: MessageKey, values?: TranslationValues) => string,
): void {
  hostTranslate = translate;
}

const fallbackDictionary = zhCN as Record<string, string>;

export function t(key: MessageKey, values?: TranslationValues): string {
  const fallback = () => fallbackDictionary[key] ?? key;
  if (!hostTranslate) return fallback();
  try {
    return hostTranslate(key, values);
  } catch {
    return fallback();
  }
}
