import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TechIconId } from '../core/portfolio.data';

@Component({
  selector: 'app-tech-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span
      class="ti-wrap"
      [class.ti-angular]="icon === 'angular'"
      [style.width.px]="size"
      [style.height.px]="size"
      aria-hidden="true"
    >
      @switch (icon) {
        @case ('angular') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 3.2L3.8 6.1l1.25 10.9L12 21.8l6.95-4.8L20.2 6.1 12 3.2z" fill="#DD0031"/>
            <path d="M12 3.2v18.6l6.95-4.8L20.2 6.1 12 3.2z" fill="#C3002F"/>
            <path d="M12 6.2L7.35 16.5h1.85l.95-2.35h3.7l.95 2.35h1.85L12 6.2zm0 3.35l1.25 3.1h-2.5L12 9.55z" fill="#FFFFFF"/>
          </svg>
        }
        @case ('dotnet') {
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="5" fill="#512BD4"/>
            <text x="12" y="15.5" text-anchor="middle" fill="#FFF" font-family="Outfit, sans-serif" font-size="8.2" font-weight="800">.NET</text>
          </svg>
        }
        @case ('csharp') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z" fill="#68217A"/>
            <text x="12" y="15.2" text-anchor="middle" fill="#FFF" font-family="Outfit, sans-serif" font-size="9" font-weight="800">C#</text>
          </svg>
        }
        @case ('flutter') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M13.6 2L4.2 11.4l2.9 2.9L19.4 2h-5.8z" fill="#54C5F8"/>
            <path d="M13.6 10.7L8.6 15.7l2.9 2.9 7.9-7.9h-5.8z" fill="#29B6F6"/>
            <path d="M11.5 18.6l2.1 2.1h5.8l-5-5-2.9 2.9z" fill="#01579B"/>
          </svg>
        }
        @case ('typescript') {
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6"/>
            <text x="12.5" y="16.5" text-anchor="middle" fill="#FFF" font-family="Outfit, sans-serif" font-size="10" font-weight="800">TS</text>
          </svg>
        }
        @case ('postgresql') {
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="#336791"/>
            <ellipse cx="12" cy="8.5" rx="5.5" ry="2.4" stroke="#FFF" stroke-width="1.6"/>
            <path d="M6.5 8.5v7c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4v-7" stroke="#FFF" stroke-width="1.6"/>
            <path d="M6.5 12c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4" stroke="#93C5FD" stroke-width="1.4"/>
          </svg>
        }
        @case ('redis') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 4l9 3.6-9 3.6-9-3.6L12 4z" fill="#EF4444"/>
            <path d="M3 12l9 3.6 9-3.6" stroke="#F87171" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M3 16.2l9 3.6 9-3.6" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        }
        @case ('signalr') {
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="2.6" fill="#2DD4BF"/>
            <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4" stroke="#2DD4BF" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M4.8 4.8a10.2 10.2 0 0 0 0 14.4M19.2 4.8a10.2 10.2 0 0 1 0 14.4" stroke="#38BDF8" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.75"/>
          </svg>
        }
        @case ('docker') {
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="5" y="10" width="3" height="2.6" rx="0.5" fill="#2496ED"/>
            <rect x="8.8" y="10" width="3" height="2.6" rx="0.5" fill="#2496ED"/>
            <rect x="12.6" y="10" width="3" height="2.6" rx="0.5" fill="#2496ED"/>
            <rect x="8.8" y="6.6" width="3" height="2.6" rx="0.5" fill="#38BDF8"/>
            <rect x="12.6" y="6.6" width="3" height="2.6" rx="0.5" fill="#38BDF8"/>
            <path d="M2.5 13.8h16.6c1.4 0 2.4-.7 2.8-1.8-.9-.6-2.1-.6-2.9-.2.2-1-.2-2-1-2.6-.7.8-.9 2-.5 3H2.5c0 4.2 3.3 7.3 8.5 7.3 5.4 0 9.6-2.8 10.6-7.7" fill="#0EA5E9"/>
          </svg>
        }
        @case ('cloudinary') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M7.2 18h10.2a4.1 4.1 0 0 0 .7-8.1A5.6 5.6 0 0 0 7.2 8.2 4.5 4.5 0 0 0 7.2 18z" fill="#3448C5"/>
            <path d="M12 15.2V10m0 0l-2.2 2.2M12 10l2.2 2.2" stroke="#FCD34D" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        }
        @case ('railway') {
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9.5" fill="#18181B" stroke="#E4E4E7" stroke-width="1.4"/>
            <path d="M6.5 14.2h11M7.8 11.2h8.4c0-2.1-1.9-3.6-4.2-3.6-1.8 0-3.3.9-4 2.2" stroke="#FFF" stroke-width="1.7" stroke-linecap="round"/>
          </svg>
        }
        @case ('cloudflare') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M6.5 17.5h11.6a3.4 3.4 0 0 0 .5-6.7 5 5 0 0 0-9.6-1.3 3.7 3.7 0 0 0-2.5 8z" fill="#F38020"/>
            <path d="M16.8 17.5h2.2a2.2 2.2 0 0 0 .2-4.4 2.8 2.8 0 0 0-2.4 4.4z" fill="#FAAE40"/>
          </svg>
        }
        @case ('github') {
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>
          </svg>
        }
        @case ('figma') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M8.5 22a3.25 3.25 0 0 0 3.25-3.25V15.5H8.5a3.25 3.25 0 0 0 0 6.5z" fill="#0ACF83"/>
            <path d="M5.25 12.25A3.25 3.25 0 0 1 8.5 9h3.25v6.5H8.5a3.25 3.25 0 0 1-3.25-3.25z" fill="#A259FF"/>
            <path d="M5.25 5.75A3.25 3.25 0 0 1 8.5 2.5h3.25V9H8.5a3.25 3.25 0 0 1-3.25-3.25z" fill="#F24E1E"/>
            <path d="M11.75 2.5H15a3.25 3.25 0 0 1 0 6.5h-3.25V2.5z" fill="#FF7262"/>
            <circle cx="15" cy="12.25" r="3.25" fill="#1ABCFE"/>
          </svg>
        }
        @case ('design-to-code') {
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="2" y="3" width="20" height="18" rx="4.5" fill="#162028" stroke="#F07B5A" stroke-width="1.35"/>
            <path d="M2.6 7.4h18.8" stroke="#F07B5A" stroke-opacity="0.5" stroke-width="1.2"/>
            <path d="M9.4 11.4L6.6 14.2l2.8 2.8" stroke="#2DD4BF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M14.6 11.4l2.8 2.8-2.8 2.8" stroke="#2DD4BF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12.9 10.7l-1.8 7" stroke="#EAB354" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        }
        @case ('illustrator') {
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#330000" stroke="#FF9A00" stroke-width="1.3"/>
            <text x="12" y="15.8" text-anchor="middle" fill="#FF9A00" font-family="Outfit, sans-serif" font-size="10.5" font-weight="800">Ai</text>
          </svg>
        }
        @case ('photoshop') {
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#001E36" stroke="#31A8FF" stroke-width="1.3"/>
            <text x="12" y="15.8" text-anchor="middle" fill="#31A8FF" font-family="Outfit, sans-serif" font-size="10.5" font-weight="800">Ps</text>
          </svg>
        }
        @case ('premiere') {
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#00005B" stroke="#9999FF" stroke-width="1.3"/>
            <text x="12" y="15.8" text-anchor="middle" fill="#9999FF" font-family="Outfit, sans-serif" font-size="10.5" font-weight="800">Pr</text>
          </svg>
        }
        @case ('brand') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 3l7 8.5-3.2 4.5H8.2L5 11.5 12 3z" fill="#EAB354" fill-opacity="0.22" stroke="#EAB354" stroke-width="1.7" stroke-linejoin="round"/>
            <circle cx="12" cy="11.2" r="1.8" fill="#EAB354"/>
            <path d="M8.5 19.5h7" stroke="#F07B5A" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        }
        @case ('stickers') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 3l2.2 5.4L20 10.5l-4.5 3.7 1.4 5.8L12 16.9 7.1 20l1.4-5.8L4 10.5l5.8-2.1L12 3z" fill="#EAB354" fill-opacity="0.24" stroke="#EAB354" stroke-width="1.6" stroke-linejoin="round"/>
          </svg>
        }
        @case ('whatsapp') {
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 2.4a9.6 9.6 0 0 0-8.33 14.37L2.6 21.4l4.77-1.05A9.6 9.6 0 1 0 12 2.4z" fill="#25D366"/>
            <path d="M16.45 14.42c-.23-.12-1.36-.67-1.57-.75-.21-.08-.36-.12-.52.12-.15.23-.6.75-.73.9-.13.15-.27.17-.5.06-.23-.12-.97-.36-1.85-1.14-.68-.61-1.15-1.36-1.28-1.59-.13-.23-.01-.36.1-.47.1-.1.23-.27.35-.4.11-.14.15-.23.23-.39.08-.15.04-.29-.02-.4-.06-.12-.52-1.25-.71-1.71-.19-.45-.38-.39-.52-.4h-.44c-.15 0-.4.06-.61.29-.21.23-.8.78-.8 1.9 0 1.12.82 2.2.93 2.35.12.15 1.61 2.46 3.9 3.45.54.23.97.37 1.3.48.55.17 1.05.15 1.44.09.44-.07 1.36-.56 1.55-1.09.19-.54.19-1 .13-1.1-.05-.09-.21-.15-.44-.27z" fill="#FFFFFF"/>
          </svg>
        }
      }
    </span>
  `,
  styles: `
    .ti-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      vertical-align: middle;
    }
    .ti-angular {
      transform: translateY(1px);
    }
    svg {
      width: 100%;
      height: 100%;
      display: block;
    }
  `
})
export class TechIconComponent {
  @Input({ required: true }) icon!: TechIconId;
  @Input() size = 18;
}
