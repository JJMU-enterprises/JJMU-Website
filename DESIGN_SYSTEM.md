---
name: "JJMU Editorial Production"
description: "Warm alabaster, deep petrol teal, and brass-ochre editorial design system for JJMU Advisory Group's production enterprise AI consultancy site."
---

## Overview

**JJMU Editorial Production** is an authoritative, calm, light-mode editorial design system built for enterprise technology leaders, CIOs, CTOs, and engineering directors. It pairs the tactile warmth of archival alabaster paper with deep petrol-teal technical precision, subtle warm brass accents, and crisp 1px architectural hairlines.

## Colors

The palette is anchored in warm alabaster (`#FAF9F6`), deep charcoal ink (`#141413`), and deep petrol teal (`#1D4B59`), enriched with warm brass-ochre (`#7E562E`) for editorial distinction and forest green (`#1F5E3B`) exclusively for live CI/production status indicators.

- **Primary (`#1D4B59`)**: Deep Petrol Teal for primary links, section eyebrows, active architectural accents, and focal CTAs.
- **Secondary (`#7E562E`)**: Warm Brass-Ochre for editorial pull-quotes, series badges, and secondary visual warmth.
- **Canvas & Surfaces (`#FAF9F6`, `#FFFFFF`, `#F4F2EC`)**: Warm alabaster page canvas, crisp white elevated cards, and soft parchment tint strips.
- **CI / Live (`#1F5E3B`)**: Forest green reserved strictly for passing CI and live release status badges.

```yaml
colors:
  primary: "#1D4B59"
  on-primary: "#FFFFFF"
  primary-hover: "#143742"
  primary-container: "#E4EFF3"
  on-primary-container: "#001F28"
  secondary: "#7E562E"
  on-secondary: "#FFFFFF"
  secondary-container: "#F7EDE2"
  on-secondary-container: "#2D1600"
  canvas: "#FAF9F6"
  surface: "#FFFFFF"
  on-surface: "#141413"
  on-surface-variant: "#575550"
  tint: "#F4F2EC"
  hairline: "#E4E1D8"
  ink: "#141413"
  on-ink: "#FAF9F6"
  ci: "#1F5E3B"
  on-ci: "#FFFFFF"
  ci-container: "#E8F4ED"
  on-ci-container: "#0F3821"
```

## Typography

A disciplined three-voice typographic hierarchy: **Newsreader** (optical-size editorial serif) for display headlines and pull-quotes, **Inter** for clean body copy and UI controls, and **JetBrains Mono** for section indices, dates, repository trees, and Rego code blocks.

```yaml
typography:
  display-lg:
    fontFamily: "Newsreader"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Newsreader"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 42px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Newsreader"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 35px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Newsreader"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 29px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 26px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  label-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.6px
```

## Layout & Spacing

A **Fixed-Max-Width Grid** (`max-w-6xl`, 1152px) with generous vertical section rhythm and a 68ch reading column for canonical essays. Spacing follows an 8px baseline grid.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
```

## Elevation & Depth

Tonal layering and crisp 1px architectural hairlines (`#E4E1D8`) define hierarchy without heavy drop shadows. Primary surfaces sit on `#FAF9F6` canvas; elevated cards and tables use `#FFFFFF` surface; recessed callouts and table headers use `#F4F2EC` tint.

## Shapes

Sharp architectural corners (`2px`–`4px`) for cards, tables, code blocks, and repo trees, paired with `full` (`9999px`) pill buttons for primary CTAs and topic filter pills.

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp, quiet, and deliberate. Color and opacity transitions settle in 150ms; view switches fade smoothly in 180ms. Nothing bounces or loops.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Direct, vendor-neutral, and technically grounded. Sentence case for headings and buttons, monospace uppercase for section indices (`01 / PRACTICE`), and concrete, measurable engineering language throughout.

## Do's and Don'ts

- **Do**: Preserve the warm alabaster (`#FAF9F6`), deep petrol teal (`#1D4B59`), and warm brass (`#7E562E`) palette with crisp 1px hairlines.
- **Do**: Use `Newsreader` for editorial headlines and quotes, `Inter` for body copy, and `JetBrains Mono` for technical metadata and code.
- **Don't**: Use dark mode, neon gradients, heavy drop shadows, or backdrop-blur glassmorphism on cards.
