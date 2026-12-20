import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { FIGMA_PROJECTS, TechIconId } from '../../core/portfolio.data';
import { TechIconComponent } from '../../shared/tech-icon.component';

@Component({
  selector: 'app-uiux-work',
  standalone: true,
  imports: [CommonModule, TechIconComponent],
  templateUrl: './uiux-work.component.html',
  styleUrl: './uiux-work.component.scss'
})
export class UiuxWorkComponent {
  readonly i18n = inject(I18nService);
  readonly projects = FIGMA_PROJECTS;

  readonly toolLabels: Partial<Record<TechIconId, string>> = {
    figma: 'Figma',
    brand: 'Design System',
    'design-to-code': 'Design-to-Code',
    angular: 'Angular',
    dotnet: '.NET'
  };
}
