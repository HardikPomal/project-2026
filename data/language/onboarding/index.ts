import { sharedContent } from "./shared";
import { step1Content } from "./step1";
import { step2Content } from "./step2";
import { step3Content } from "./step3";
import { step4Content } from "./step4";
import { step5Content } from "./step5";
import { step6Content } from "./step6";

const languages = ["en", "es", "fr", "hi", "gu"] as const;

export const onboardingContent: Record<string, Record<string, string>> = {};

languages.forEach((lang) => {
    onboardingContent[lang] = {
        ...(sharedContent as any)[lang],
        ...(step1Content as any)[lang],
        ...(step2Content as any)[lang],
        ...(step3Content as any)[lang],
        ...(step4Content as any)[lang],
        ...(step5Content as any)[lang],
        ...(step6Content as any)[lang],
    };
});
