import pt from './pt.json';
import en from './en.json';
export type Lang = 'pt' | 'en';
export const t = (lang: Lang) => (lang === 'en' ? en : pt);
// Type safety trick: make en.json's type follow pt.json
const _check: typeof pt = en; // compile error if a key is missing