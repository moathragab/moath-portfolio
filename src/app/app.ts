import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { I18nService } from './core/i18n.service';
import { PORTFOLIO_PROFILE } from './core/portfolio.data';
import { ContactFooterComponent } from './sections/contact-footer/contact-footer.component';
import { CreativeStudioComponent } from './sections/creative-studio/creative-studio.component';
import { EngineeringWorkComponent } from './sections/engineering-work/engineering-work.component';
import { HeroComponent } from './sections/hero/hero.component';
import { JourneyTimelineComponent } from './sections/journey-timeline/journey-timeline.component';
import { PyramidStackComponent } from './sections/pyramid-stack/pyramid-stack.component';
import { UiuxWorkComponent } from './sections/uiux-work/uiux-work.component';

interface NavItem {
  href: string;
  en: string;
  ar: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    PyramidStackComponent,
    EngineeringWorkComponent,
    UiuxWorkComponent,
    CreativeStudioComponent,
    JourneyTimelineComponent,
    ContactFooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  readonly i18n = inject(I18nService);
  readonly profile = PORTFOLIO_PROFILE;
  readonly menuOpen = signal(false);

  readonly navItems: NavItem[] = [
    { href: '#overview', en: 'Overview', ar: 'الرئيسية' },
    { href: '#pyramid', en: 'Craft Pyramid', ar: 'هرم المهارات' },
    { href: '#engineering', en: 'Engineering', ar: 'البرمجة' },
    { href: '#uiux', en: 'UI/UX', ar: 'واجهات Figma' },
    { href: '#creative', en: 'Creative', ar: 'الجرافيك والمونتاج' },
    { href: '#journey', en: 'Evolution', ar: 'المسار التصاعدي' }
  ];

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
