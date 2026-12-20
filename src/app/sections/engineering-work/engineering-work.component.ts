import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import {
  CLINICFLOW_HIGHLIGHTS,
  CLINICFLOW_STACK,
  PORTFOLIO_PROFILE,
  TechIconId
} from '../../core/portfolio.data';
import { TechIconComponent } from '../../shared/tech-icon.component';

@Component({
  selector: 'app-engineering-work',
  standalone: true,
  imports: [CommonModule, TechIconComponent],
  templateUrl: './engineering-work.component.html',
  styleUrl: './engineering-work.component.scss'
})
export class EngineeringWorkComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PORTFOLIO_PROFILE;
  readonly highlights = CLINICFLOW_HIGHLIGHTS;
  readonly stack = CLINICFLOW_STACK;

  readonly stackLabels: Record<TechIconId, string> = {
    angular: 'Angular 22',
    dotnet: '.NET 10',
    csharp: 'C#',
    flutter: 'Flutter',
    typescript: 'TypeScript',
    postgresql: 'PostgreSQL',
    redis: 'Redis',
    signalr: 'SignalR',
    docker: 'Docker',
    cloudinary: 'Cloudinary',
    railway: 'Railway',
    cloudflare: 'Cloudflare',
    github: 'GitHub',
    figma: 'Figma',
    'design-to-code': 'Design-to-Code',
    illustrator: 'Illustrator',
    photoshop: 'Photoshop',
    premiere: 'Premiere Pro',
    brand: 'Branding',
    stickers: 'Stickers',
    whatsapp: 'WhatsApp'
  };
}
