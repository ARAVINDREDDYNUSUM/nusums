---
name: quantum-labs-web-design
description: Design system, editorial layout guidelines, and frontend engineering principles for Quantum Labs website. Applies RGD and AM Club editorial aesthetics (asymmetric grids, alternating sections, compact eyebrows, side-by-side section headings) and ElevenLabs product storytelling (interactive demonstrations, capability groupings, contextual workflow proof).
---

# Quantum Labs Web Design Skill

This skill defines the official design system, editorial art direction, component architecture, and responsive styling patterns for the **Quantum Labs** website.

---

## 1. Brand Identity & Design Tokens

### Core Color Palette
- **Midnight Navy (`#12172A`)**: Primary dark tone for text, high-contrast headers, deep background sections (Hero accents, CTA, Footer).
- **Electric Blue (`#206FFF`)**: Primary brand accent for active states, interactive buttons, highlight pills, animated workflow pulses, and focus outlines.
- **Electric Blue Muted (`rgba(32, 111, 255, 0.08) - rgba(32, 111, 255, 0.15)`)**: Subtle card fills, tag backgrounds, and hover glows.
- **Cloud Gray (`#F4F6FA`)**: Warm technical background tint for alternating sections and contrasting card modules.
- **Pure White (`#FFFFFF`)**: Crisp base surface for high-clarity cards, hero containers, and readable typography.
- **Slate Gray (`#64748B`)**: Secondary text color for body paragraphs, meta details, and subtitle descriptions.
- **Border Neutral (`rgba(18, 23, 42, 0.08)` / `#E2E8F0`)**: Hairline dividers and editorial card borders.

### Typography
- **Font Family**: `'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` throughout all headings, UI labels, and body text.
- **Font Weights**: 400 (Regular body), 500 (Medium UI labels/buttons), 600 (Semibold card titles), 700 (Bold headings).
- **Heading Line Heights**: Tight editorial leading (`1.08` to `1.2`) for high-impact titles.
- **Body Line Heights**: Balanced reading leading (`1.6` to `1.7`).

---

## 2. Editorial Layout & Grid Structure (Inspired by RGD & AM Club)

### Section Cadence & Alternating Tones
Alternate backgrounds smoothly down the page to establish visual rhythm without jarring transitions:
1. **Hero**: Cloud Gray (`#F4F6FA`) with subtle ambient radial glow and clean architectural framing.
2. **Introduction**: Pure White (`#FFFFFF`) — editorial 2-column split.
3. **Challenges**: Cloud Gray (`#F4F6FA`) — asymmetric 3-card grid with highlighted bottleneck callout.
4. **Solutions**: Pure White (`#FFFFFF`) — interactive capability grouping with deep previews.
5. **AI Agents**: Cloud Gray (`#F4F6FA`) — dual architecture breakdown (Autonomous vs. Human-in-the-Loop).
6. **How It Works**: Pure White (`#FFFFFF`) — sequential 4-stage connected timeline.
7. **Use Cases**: Cloud Gray (`#F4F6FA`) — 6-industry asymmetric matrix with hover reveals.
8. **Before & After**: Pure White (`#FFFFFF`) — interactive workflow comparison slider / toggle.
9. **Value Outcomes**: Cloud Gray (`#F4F6FA`) — benefit-focused metric-free outcome cards.
10. **Why Us & Proof**: Pure White (`#FFFFFF`) — principles-driven editorial layout.
11. **FAQ**: Cloud Gray (`#F4F6FA`) — side-by-side header + streamlined accordion list.
12. **Contact & CTA**: Midnight Navy (`#12172A`) — premium high-conversion dark container.
13. **Footer**: Midnight Navy (`#12172A`) — refined architectural grounding.

### Compact Eyebrow Labels
- All section headers must feature a compact, uppercase pill or text badge:
  - Font size: `11px - 12px`
  - Letter spacing: `0.08em - 0.12em`
  - Font weight: `600`
  - Style: Either Electric Blue text with subtle background tint (`background: rgba(32, 111, 255, 0.08); color: #206FFF; padding: 4px 12px; border-radius: 999px;`) or clean monochrome uppercase text with an accent dot.

### Side-by-Side Section Headings
Whenever introducing a major section, adopt the RGD/AM Club editorial layout:
- **Left Column (~40-45% width)**: Compact eyebrow + Bold, punchy `<h2>` title.
- **Right Column (~55-60% width)**: Refined supporting copy, contextual explanation, and optional action link or secondary filter.
- On mobile devices, smoothly collapse into a single-column stacked layout with tight vertical rhythm.

### Asymmetric Grids & Offset Cards
- Break away from rigid, repetitive identical 3x3 grids.
- Use varied card aspect ratios: featured full-width spans, 2:1 column splits, or staggered offsets.
- Subtle hairline borders (`1px solid rgba(18, 23, 42, 0.08)`) with generous interior padding (`32px - 40px`).

---

## 3. Product Storytelling & Demonstration (Inspired by ElevenLabs)

### Live Workflow Demonstration
- Don't just list features; demonstrate the execution of automation in context.
- Use diagrammatic flows: **Trigger $\rightarrow$ AI Processing $\rightarrow$ Verification Gateway $\rightarrow$ Connected Tools**.
- Include visual status indicators: `Active`, `Processing`, `Synced`, `Human Review Required`.

### Capability Groupings
- Group related features into clear, interactive tabs or segment switches (e.g., Workflow Automation, Document Processing, System Integration, Custom Agent Tools).
- Each capability panel should showcase:
  - Specific business use-case scenario.
  - Live interactive visual or simulated workflow output.
  - Real tool connectors (CRM, ERP, Email, Databases).

### Contextual Proof
- Showcase Before vs. After workflows side-by-side:
  - **Before (Manual)**: Bottlenecks, fragmented communication, lost time, manual data entry.
  - **After (Quantum Labs)**: Automated extraction, intelligent routing, instant validation, synchronized tools.
- Never use fake statistics, fabricated client reviews, or unverified claims. Emphasize process consistency and architectural precision.

---

## 4. Component Standards

### Buttons & Interactive CTAs
- **Primary**: Solid Electric Blue (`#206FFF`) with white text, subtle shadow, and `transform: translateY(-2px)` on hover.
- **Secondary**: Crisp White with hairline border (`1px solid #E2E8F0`), Midnight Navy text (`#12172A`), and subtle border color shift on hover.
- **Dark Mode / Inverse (on #12172A sections)**: Electric Blue button or White button with navy text.

### FAQ Accordion
- Accessible buttons with `aria-expanded` and clean keyboard navigation.
- Smooth height transition with chevron or `+`/`-` morphing icon.
- Bottom border dividers with zero visual clutter.

### Contact Section
- Dual-column layout: Left column features direct consultation guidance, trust factors, and process expectations; Right column features the clean, accessible input form.
- Input fields: Crisp white surfaces, hairline borders, focus ring in Electric Blue (`#206FFF`), clear inline error states, and honest demo submission feedback.

---

## 5. Responsiveness & Accessibility

- Mobile-first responsiveness tested across 375px (mobile), 768px (tablet), 1024px (laptop), and 1440px+ (desktop).
- Touch target sizes minimum 44x44px.
- High contrast compliant typography (WCAG AA).
- `prefers-reduced-motion` media queries respected for smooth motion fallbacks.
