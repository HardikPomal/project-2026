import { blueprintContent } from "./blueprints";
import { nodesContent } from "./nodes";
import { uiContent } from "./ui";

const languages = ["en", "es", "fr", "hi", "gu"] as const;

export const roadmapContent: Record<string, Record<string, string>> = {};

languages.forEach((lang) => {
    roadmapContent[lang] = {
        ...(blueprintContent as any)[lang],
        ...(nodesContent as any)[lang],
        ...(uiContent as any)[lang],
    };
});
