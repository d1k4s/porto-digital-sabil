# The Art of Documentary - Courses (Clone Notes)

## Overview
- **Source URL**: `https://theartofdocumentary.com/courses`
- **Target Page**: Courses Directory & Filmmaking Curriculum Catalog
- **Clone Deliverables**: `courses.html` (Primary semantic page), `index.html` (Root launcher/entry), `assets/` (Self-hosted fonts, high-res posters, SVGs, scoped stylesheets)
- **Clone Mode**: 忠实复刻 (Faithful 1:1 Reconstruction)
- **Complexity Rating**: L3 (Static Content + Interactive Multi-View Switcher + Fullscreen Overlay Drawer)

---

## Technical Architecture & Fidelity Matrix

| Metric / Dimension | Original Site | Local Clone | Status |
|---|---|---|---|
| **Typography** | Founders Grotesk & Founders Grotesk Mono | 100% Self-hosted WOFF2 via `assets/fonts/fonts.css` | Verified |
| **Color Palette** | Body: `#121212`, Accent: `#FFA200`, Surface: `#0C0C0C`, Muted: `#888888` | Exact match with OKLch / RGB computed tokens | Verified |
| **Course Imagery** | 7 high-res poster artworks from Sanity CDN | 7 localized JPEGs (200KB-330KB) in `assets/images/courses/` | Verified |
| **Typographic Logos**| 7 custom SVG wordmarks | 7 localized SVGs in `assets/images/courses/` | Verified |
| **Brand Vector Mark**| AOD Monogram geometric SVG | Inline vector in nav & drawer header | Verified |
| **View Modes** | Editorial (Vertical Storytelling) + Grid (Card Matrix) | Dynamic JavaScript toggle with `localStorage` persistence | Verified |
| **Navigation** | Sticky blurred top bar + Slide-down menu drawer | Fully functional with ESC / Click outside handlers | Verified |
| **Tracking & Pixels**| Google Tag Manager / Analytics | 100% Stripped | Clean |

---

## Course Catalog Breakdown

1. **Course 01 — Documentary Foundations** (`$529`):
   - Overview: A step-by-step guide to finishing a film. From finding a story to getting into film festivals.
   - Key Inclusions: 60+ Videos, Monthly Industry Calls, Savings on Gear & Software, Exclusive Facebook Group, Access to Private Job Postings.
2. **Course 02 — Advanced Documentary** (`$779`):
   - Overview: Get insider access to making acclaimed films and mastering filmmaking.
   - Key Inclusions: 60+ Videos, Monthly Industry Calls, Savings on Gear & Software, Exclusive Facebook Group, Bi-Weekly Feedback Calls, Access to Private Job Postings.
3. **Course 03 — Create & Earn** (`$679`):
   - Overview: The complete guide to building a profitable and thriving film career.
   - Key Inclusions: 60+ Videos, Monthly Industry Calls, Savings on Gear & Software, Exclusive Facebook Group, Access to Private Job Postings.
4. **Course 04 — The Perfect Cut** (`$679`):
   - Overview: An expert’s guide to fast, flawless, and captivating editing.
   - Key Inclusions: 50+ Videos, Monthly Industry Calls, Savings on Gear & Software, Exclusive Facebook Group, Access to Private Job Postings.
5. **Course 05 — The Cinematic Eye** (`$779`):
   - Overview: The complete guide to crafting stunning visuals and impactful stories.
   - Key Inclusions: 80 Videos, Monthly Industry Calls, Savings on Gear & Software, Exclusive Facebook Group, Access to Private Job Postings.
6. **Course 06 — CinePath Pro** (`$779`, `NEW`):
   - Overview: Your guide to becoming a top-tier, in-demand DP/Cinematographer.
   - Features: Infinite marquee animated ticker (`NEW COURSE •`), 8 Feedback Sessions with Nik Poleki, Cash Prize Contests.
7. **Course 07 — Producing Foundations** (`$679`, `NEW`):
   - Overview: The complete guide to start, fund, manage, and deliver commercial, documentaries and short film projects.
   - Features: Infinite marquee animated ticker (`NEW COURSE •`), 3 Two-Hour Workshops, Cash Prize Contests.

---

## Verification & How to Preview

```bash
# 1. Preview directly by opening courses.html or index.html in any modern browser
# 2. Or start local static server:
node serve-local.mjs
# Navigate to http://127.0.0.1:8099/
```

---

## Pre-Deployment Replacement Checklist (For customized deployment)
- [ ] Replace `The Art of Documentary` logo and copy if applying personal branding.
- [ ] Connect Stripe/LemonSqueezy checkout endpoints to `JOIN NOW` buttons.
- [ ] Connect email newsletter endpoint in footer & discount banner to email provider (e.g. Mailchimp/ConvertKit).
