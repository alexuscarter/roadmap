# Front-End Roadmap: 46 Projects

One small project a day, hand-coded in HTML, CSS and JavaScript, then TypeScript, React and Next.js. I design each project in Figma first, then build it from scratch to production standards: semantic, accessible, responsive and readable.

**Schedule:** Day 0 to Day 46, Monday to Saturday (Nov 22, 2026 to Jan 16, 2027).

## Phases

| Days | Phase | Focus |
| --- | --- | --- |
| 0–12 | Foundations | Semantic HTML, CSS layout, DOM, events, state |
| 13–18 | Async and data | fetch, async/await, error handling, APIs |
| 19–29 | Git and GSAP motion | Branching workflow, GSAP, ScrollTrigger |
| 30–46 | TypeScript, React, Next.js | Typed components, React state, Next.js apps |

## Projects

| Day | Project | What I practiced | Folder |
| --- | --- | --- | --- |
| 0 | About-me page | Time-based greeting, Clipboard API, `setTimeout`, dynamic footer year | [day-00](day-00) |
| 1 | Profile card with Follow button | Flexbox, design tokens, state + `render()` pattern, `classList.toggle`, `aria-pressed` | [day-01](day-01) |
| 2 | Responsive pricing page | CSS grid, media queries, styled switch, cards rendered from a JS object, monthly/yearly toggle | [day-02](day-02) |
| 3 | Accessible contact form | `FormData`, custom validation messages, `aria-invalid` + `aria-describedby`, `validity`, live character counter, focus on first error | [day-03](day-03) |
| 4 | Tip and bill splitter | `Number()` on input strings, `toFixed(2)`, a divide-by-zero guard inside `calculate()`, tip buttons with `aria-pressed`, custom tip, Reset enabled only when something changed | [day-04](day-04) |
| 5 | Expense list | `map` + template strings to render rows, `filter` for category chips, `reduce` for the overall, shown and per-category totals (an object as a lookup table) | [day-05](day-05) |
| 6 | Theme toggle with saved choice | Dark tokens under `[data-theme]`, `aria-pressed` toggle, `localStorage` + `JSON.stringify`/`parse`, `matchMedia` for the first visit, apply once on load | [day-06](day-06) |
| 8 | Multi-counter | A `makeCounter()` closure (each card keeps its own private count), `card.querySelector` to scope each card, one `render()` per card that sets the count and `disabled` at zero, run once on load | [day-08](day-08) |
| 9 | To-do list | Event delegation: one `click` and one `change` listener on the `<ul>` handle every row, including rows added later (`closest`, `e.target`); `createElement` to build rows; `trim()` + a falsy check on empty input; one `render()` for the open count and the empty state | [day-09](day-09) |

## How each project is built

1. Design it in Figma (desktop 1280, mobile 375) using a shared design system.
2. Build it with CSS custom properties for color, type, spacing and radius.
3. Check it: keyboard and focus states, no horizontal scroll at 375px, no console errors.
4. Commit in small steps and get a code review.

## Run locally

No build step. Open any `day-XX/index.html` in a browser.
