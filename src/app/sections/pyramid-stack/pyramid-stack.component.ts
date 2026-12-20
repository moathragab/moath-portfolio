import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { PYRAMID_TIERS, TierId } from '../../core/portfolio.data';
import { TechIconComponent } from '../../shared/tech-icon.component';

@Component({
  selector: 'app-pyramid-stack',
  standalone: true,
  imports: [CommonModule, TechIconComponent],
  templateUrl: './pyramid-stack.component.html',
  styleUrl: './pyramid-stack.component.scss'
})
export class PyramidStackComponent {
  readonly i18n = inject(I18nService);
  readonly tiers = PYRAMID_TIERS;
  readonly activeTier = signal<TierId>('engineering');

  selectTier(id: TierId): void {
    this.activeTier.set(id);
  }
}
