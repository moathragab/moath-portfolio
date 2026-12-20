import { Injectable, computed, signal } from '@angular/core';

export type Lang = 'en' | 'ar';

export interface BiText {
  en: string;
  ar: string;
}

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly storageKey = 'moath_portfolio_lang';
  readonly lang = signal<Lang>(this.readInitialLang());
  readonly isArabic = computed(() => this.lang() === 'ar');

  constructor() {
    this.syncDocument(this.lang());
  }

  toggle(): void {
    const next: Lang = this.lang() === 'en' ? 'ar' : 'en';
    this.lang.set(next);
    this.syncDocument(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(this.storageKey, next);
      } catch {
        // Ignore storage errors in private browsing
      }
    }
  }

  pick(text: BiText): string {
    return this.isArabic() ? text.ar : text.en;
  }

  t(en: string, ar: string): string {
    return this.isArabic() ? ar : en;
  }

  private readInitialLang(): Lang {
    if (typeof window === 'undefined') return 'en';
    try {
      const saved = window.localStorage.getItem(this.storageKey);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'en';
  }

  private syncDocument(lang: Lang): void {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
}
