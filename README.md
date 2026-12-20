# Moath Ragab — Full-Stack & UI/UX Design Engineer Portfolio

Personal portfolio built with **Angular 22** using the **Obsidian Atelier** design system — uniting Full-Stack Software Engineering, Figma UI/UX Architecture, and Visual Identity / Motion Craft in a fast, bilingual (`EN LTR` / `AR RTL`) web application.

---

## Core Highlights

- **Bilingual (`EN` / `العربية`) with Automatic `LTR` / `RTL` Switching:** Powered by Angular signals (`I18nService`) with `localStorage` persistence and Arabic/Latin font pairing (`Cairo`, `IBM Plex Sans Arabic`, `Outfit`, `Syne`, `Plus Jakarta Sans`, `JetBrains Mono`).
- **3-Tier Interactive Craft Pyramid:** Connects Creative Foundation (`Adobe Illustrator`, `Adobe Photoshop`, `Premiere Pro`, `Brand Identity`, `Stickers`) -> UI/UX Architecture (`Figma`, `Design Systems`, `Design-to-Code`) -> Full-Stack Engineering (`Angular 22`, `.NET 10`, `Flutter`, `TypeScript`, `PostgreSQL`, `Redis`, `SignalR`, `Docker`).
- **Custom Inline Brand SVG System:** Dedicated crisp SVG icons (`TechIconComponent`) for every engineering, UI/UX, creative, and communication tool.
- **Featured Engineering Flagship (`ClinicFlow`):** Interactive system architecture diagram and direct live links:
  - [ClinicFlow Web Portal (Angular + .NET 10 on Railway)](https://clinicflow-production-45becd96.up.railway.app/)
  - [ClinicFlow Mobile Web App (Flutter on Cloudflare Workers)](https://clinicflow-mobile.moathragab1234.workers.dev/)
  - [ClinicFlow Source Repository](https://github.com/moathragab/ClinicFlow)
- **UI/UX Design Showcase (Figma):**
  - [K8 — Mobile App Design](https://www.figma.com/design/PYsaZ61Sl3e9ex9TkQ1zOJ/K8---Design--mobile-app-?node-id=0-1&t=KVCTwfLVMrj8BTe5-1)
  - [Full-Stack Storefront (Angular + .NET)](https://www.figma.com/design/knj6HGwBHEb3CX3sKQRiJS/Full-Stack-Storefront--Angular---.NET-?node-id=5-2&t=yCFkTZv5aHI9vrpd-1)
- **Creative & Motion Gallery:** [MoraWork Graphic Design & Video Editing](https://morawork.mystrikingly.com/)
- **Direct Instant Contact:** One-click email copy, `mailto:` action, and pre-filled WhatsApp chat (`+201117062034`).

---

## Project Structure

```text
src/
├── index.html                          # SEO, Open Graph & Google Fonts
├── styles.scss                         # Obsidian Atelier theme tokens & global layout
└── app/
    ├── core/
    │   ├── i18n.service.ts             # EN/AR signal store + dir="ltr"|"rtl" sync
    │   └── portfolio.data.ts           # Typed bilingual portfolio & links data
    ├── shared/
    │   └── tech-icon.component.ts      # Inline SVG brand & tool icons
    └── sections/
        ├── hero/                       # Identity, portrait, smile badge & metrics
        ├── pyramid-stack/              # Interactive 3-tier Craft Pyramid
        ├── engineering-work/           # ClinicFlow case study & live architecture
        ├── uiux-work/                  # Figma UI/UX showcase cards
        ├── creative-studio/            # Illustrator, Photoshop, Premiere & MoraWork
        ├── journey-timeline/           # 4-stage ascending craft path
        └── contact-footer/             # WhatsApp, Email, Quick Links & Footer
```

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run local dev server (http://localhost:4200/)
npm start

# Run Vitest unit tests
npm test -- --watch=false

# Build production bundle (outputs to dist/moath-portfolio/browser)
npm run build
```

---

## Contact

- **Portfolio / Engineering Inquiries:** `moathragab1234@gmail.com`
- **WhatsApp:** [+201117062034](https://wa.me/201117062034)
- **GitHub:** [github.com/moathragab](https://github.com/moathragab)
