import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { PORTFOLIO_PROFILE } from '../../core/portfolio.data';
import { TechIconComponent } from '../../shared/tech-icon.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, TechIconComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PORTFOLIO_PROFILE;
}
