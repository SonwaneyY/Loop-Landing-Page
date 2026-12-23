# Loop — Landing Page

Marketing landing page for **Loop**, an AI-powered CRM that manages the candidate rejection journey for recruiting teams. Built as part of a capstone project at Parsons School of Design, The New School (MS Strategic Design & Management, 2026).

---

## What Loop Is

Loop integrates with ATS platforms as an intelligence layer — not a replacement — handling all post-rejection candidate communication autonomously after the first human decision.

**North Star:** *Automate the administrative, not the evaluative.*

Loop never makes hiring decisions. It handles what happens after one is made.

---

## The Page

A single-page marketing site designed to validate the business model through waitlist signups.

**Live:** [loophiring.com](https://loophiring.com) *(coming soon)*

### Folds

Each fold has one job and one visual focus.

| Fold | Focus |
|------|-------|
| Hero | A blank page ("Day 21, still no reply") that becomes the letter Loop writes. Toggle between *Without Loop* and *With Loop*. |
| The cost of silence | 61%, drawn as a loop that never closes, with two supporting figures |
| Voices | One research quote at a time |
| How it works | Four steps on a single stage: setup, scorecard, reply, thread. Plays through on its own, or pick a step. |
| Compliance by design | "Humans decide. Loop handles what comes after." plus the handoff line and four guarantees |
| Pricing | Three plans. Choosing one pre-fills the waitlist form. |
| Waitlist | The loop closes. Form posts to Formspree. |

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React 18 + Vite |
| Styles | Tailwind CSS v4, design tokens in `src/styles/index.css` |
| Motion | `motion` (respects `prefers-reduced-motion`) |
| Type | Newsreader (display, letters), Geist (interface), Geist Mono (labels), self-hosted via Fontsource |
| Form | Formspree |

### Where things live

| Path | What |
|------|------|
| `src/app/content.ts` | Every word on the page, plus the Formspree endpoint. Edit copy here. |
| `src/styles/index.css` | Colour, type and motion tokens |
| `src/app/components/` | One file per fold, plus shared primitives |
| `public/` | Favicon and social share image |
| `src/imports/` | Research, content strategy and reference notes |

---

## Running Locally

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```
