import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { JOURNEY_STEPS } from '../../core/portfolio.data';
import { TechIconComponent } from '../../shared/tech-icon.component';

@Component({
  selector: 'app-journey-timeline',
  standalone: true,
  imports: [CommonModule, TechIconComponent],
  templateUrl: './journey-timeline.component.html',
  styleUrl: './journey-timeline.component.scss'
})
export class JourneyTimelineComponent {
  readonly i18n = inject(I18nService);
  readonly steps = JOURNEY_STEPS;
}
