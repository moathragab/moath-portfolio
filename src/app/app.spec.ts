import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { I18nService } from './core/i18n.service';
import { PORTFOLIO_PROFILE } from './core/portfolio.data';

describe('Moath Ragab Portfolio App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App]
    }).compileComponents();
  });

  it('creates the portfolio shell, clean header wordmark, and smiling emoji badge', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('Moath Ragab');
    expect(el.querySelector('.brand-monogram')).toBeNull();
    expect(el.querySelector('.brand-meta small')?.textContent).toContain(
      'Full-Stack & UI/UX Engineer'
    );
    expect(el.textContent).toContain('😊');
    const avatar = el.querySelector<HTMLImageElement>('img.portrait-img');
    expect(avatar?.getAttribute('src')).toBe('images/moath-avatar.jpg');
  });

  it('renders all 3 craft pyramid tiers including Illustrator & Design-to-Code and switches active tier on click', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const tierCards = el.querySelectorAll<HTMLElement>('.pyramid-tier');
    expect(tierCards.length).toBe(3);
    expect(tierCards[0].classList.contains('active')).toBe(true);
    expect(tierCards[1].textContent).toContain('Design-to-Code');
    expect(tierCards[2].textContent).toContain('Adobe Illustrator');
    expect(tierCards[2].textContent).toContain('Adobe Photoshop');
    expect(tierCards[2].textContent).toContain('Premiere Pro');

    tierCards[1].click();
    fixture.detectChanges();
    expect(tierCards[1].classList.contains('active')).toBe(true);
  });

  it('renders 4 cohesive ascending journey stages with progression bridges', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const cards = el.querySelectorAll<HTMLElement>('.journey-card');
    expect(cards.length).toBe(4);
    expect(cards[0].textContent).toContain('Adobe Illustrator');
    expect(el.querySelectorAll('.j-bridge').length).toBe(4);
  });

  it('includes all required live project, Figma, and MoraWork links', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const hrefs = Array.from(el.querySelectorAll('a')).map((a) => a.getAttribute('href'));

    expect(hrefs).toContain(PORTFOLIO_PROFILE.clinicFlowWebUrl);
    expect(hrefs).toContain(PORTFOLIO_PROFILE.clinicFlowMobileUrl);
    expect(hrefs).toContain(PORTFOLIO_PROFILE.creativeSiteUrl);
    expect(hrefs.some((h) => h?.startsWith('https://wa.me/201117062034'))).toBe(true);
    expect(el.textContent).toContain('+201117062034');
    expect(
      hrefs.some((h) => h?.includes('figma.com/design/PYsaZ61Sl3e9ex9TkQ1zOJ'))
    ).toBe(true);
    expect(
      hrefs.some((h) => h?.includes('figma.com/design/knj6HGwBHEb3CX3sKQRiJS'))
    ).toBe(true);
  });

  it('toggles cleanly between English LTR and Arabic RTL with updated navbar wording', () => {
    const fixture = TestBed.createComponent(App);
    const i18n = TestBed.inject(I18nService);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const langBtn = el.querySelector<HTMLButtonElement>('[data-testid="lang-toggle"]');
    expect(langBtn).toBeTruthy();

    langBtn!.click();
    fixture.detectChanges();

    expect(i18n.isArabic()).toBe(true);
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.documentElement.lang).toBe('ar');
    expect(el.querySelector('h1')?.textContent).toContain('معاذ رجب');
    const navText = el.querySelector('.nav-links')?.textContent ?? '';
    expect(navText).toContain('المسار التصاعدي');
    expect(navText).not.toContain('المسيرة');
  });
});
