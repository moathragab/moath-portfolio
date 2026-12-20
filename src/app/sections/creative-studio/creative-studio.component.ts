import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { CREATIVE_PILLARS, PORTFOLIO_PROFILE } from '../../core/portfolio.data';
import { TechIconComponent } from '../../shared/tech-icon.component';

@Component({
  selector: 'app-creative-studio',
  standalone: true,
  imports: [CommonModule, TechIconComponent],
  templateUrl: './creative-studio.component.html',
  styleUrl: './creative-studio.component.scss'
})
export class CreativeStudioComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PORTFOLIO_PROFILE;
  readonly pillars = CREATIVE_PILLARS;
}
