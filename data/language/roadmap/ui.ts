const languages = ["en", "es", "fr", "hi", "gu"] as const;

export const uiContent: Record<string, Record<string, string>> = {};

languages.forEach((lang) => {
    uiContent[lang] = {};
});
