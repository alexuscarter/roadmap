# Day 8 · Multi-counter: HTML/CSS checklist

Figma: roadmap file → page "Day 8 · Multi-counter". Tokens: copy `template/style.css` (every size below is a token name).
Tick each box as you go: `[ ]` → `[x]`.

✅ = you · [x] = finished by Claude on Nov 28 (cards, states, phone, plus fixes to the first card). Only the commit is left.

## 1 · HTML

- [✅ ] Start from the template (`index.html`, `style.css`, `script.js`), title "Day 8 · Multi-counter"
- [✅ ] `<header>`: brand "Daily tally" + the date "Mon, Nov 30"
- [✅ ] `<main>` with an intro: eyebrow "Multi-counter", `<h1>` "Small things, counted", the lede paragraph
- [✅ ] A wrapper for the three cards
- [x] One card first (Water). Copy it only when it looks right:
  - [✅ ] the name ("Water") and unit ("glasses")
  - [✅ ] the count ("3") with `aria-live="polite"`
  - [✅ ] a Subtract `<button>` with `aria-label="Subtract one water"`
  - [✅ ] an Add `<button>` with `aria-label="Add one water"`
  - [ ✅] a Reset `<button>`
  - [✅ ] the − and + icons are inline SVGs (or text) with `aria-hidden="true"`
- [x] Copy to three cards: Water 3 · Pages read 12 · Breaks 0
- [x] On Breaks (count 0): Subtract and Reset have the `disabled` attribute
- [x] Give each card something the JS can find later (a class or a `data-` attribute)

## 2 · Page layout

- [✅ ] `body`: `--color-bg` background, `--color-text`, `--font-sans`
- [✅ ] Header: padding `--space-20` / `--page-padding`, brand on the left, date on the right
- [✅ ] Header brand `--text-heading-20` · date `--text-body-14`, `--color-text-muted`
- [✅ ] Header bottom border: `--border-width` solid `--color-border`
- [✅ ] Main: max-width 1040, centered · padding-top `--space-64`, padding-bottom `--space-96`
- [✅ ] Gap between the intro and the cards: `--space-48`

## 3 · Intro

- [x ] Eyebrow: `--text-caption`, uppercase, `--tracking-caption`, `--color-accent`
- [ x] h1: `--text-display` / `--leading-display`
- [x ] Lede: `--text-body-18`, `--color-text-muted`, max-width 640

## 4 · Cards

- [x] Wrapper: grid, 3 columns, gap `--space-24`
- [x] Card: `--color-surface` background, `--border-width` solid `--color-border`, `--radius-lg`
- [x] Card: padding `--space-32`, gap `--space-24` between the label, count and controls
- [x] Name `--text-heading-20` · unit `--text-body-14`, `--color-text-muted`
- [x] Count `--text-display` / `--leading-display`
- [x] Controls row: −/+ pair on the left, Reset pushed to the right
- [x] − and + are `--space-48` square, `--radius-pill`, gap `--space-12`, icon centered
- [x] Add: `--color-accent` background, `--color-on-accent` icon, no border
- [x] Subtract: `--color-surface` background, `--border-width` solid `--color-border`
- [x] Reset: padding `--space-8` / `--space-16`, `--radius-pill`, `--text-body-14` semibold, no border, transparent background
- [x] Buttons get `cursor: pointer`, `font: inherit`, `color: inherit` where needed

## 5 · States

- [x] Hover: Subtract and Reset get `--color-surface-muted` · Add gets opacity 0.9
- [x] `:focus-visible`: outline `--focus-ring`, outline-offset `--focus-offset` (check it with Tab)
- [x] `:disabled`: opacity 0.6, `cursor: not-allowed`, and no hover change
- [x] Hover isn't stuck on disabled buttons (test on the Breaks card)

## 6 · Phone (375)

- [x] Header and main side padding: `--page-padding-mobile`
- [x] Main: padding-top `--space-32`, gap `--space-32`
- [x] h1: `--text-heading-32`
- [x] Cards: 1 column, gap `--space-16`
- [x] No horizontal scroll at 375

## 7 · Check before the JS

- [x] Matches Figma at 1280 and 375
- [x] Tab reaches every button in order, and the focus ring shows
- [x] No sizes in px except max-widths (1040, 640) and the 0.6 / 0.9 opacities
- [x] No console errors
- [ ] Commit the markup + styles, then say "ready for the JS"
