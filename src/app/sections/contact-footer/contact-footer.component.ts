import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { PORTFOLIO_PROFILE } from '../../core/portfolio.data';
import { TechIconComponent } from '../../shared/tech-icon.component';

@Component({
  selector: 'app-contact-footer',
  standalone: true,
  imports: [CommonModule, TechIconComponent],
  templateUrl: './contact-footer.component.html',
  styleUrl: './contact-footer.component.scss'
})
export class ContactFooterComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PORTFOLIO_PROFILE;
  readonly copied = signal(false);
  readonly year = new Date().getFullYear();

  whatsappHref(): string {
    const message = this.i18n.t(
      'Hello Moath, I viewed your portfolio and would like to discuss a project or opportunity.',
      'أهلاً معاذ، اطلعت على موقعك الشخصي وأود التواصل معك بخصوص مشروع أو فرصة عمل.'
    );
    return `${this.profile.whatsappUrl}?text=${encodeURIComponent(message)}`;
  }

  async copyEmail(): Promise<void> {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(this.profile.email);
      }
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2200);
    } catch {
      this.copied.set(false);
    }
  }
}
