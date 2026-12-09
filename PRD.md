# AllMoneyTools — Product Requirements Document

**Version:** 1.0 · **Date:** 10 December 2026 · **Market:** India (₹) · **Platform:** Web (mobile-first)

**Source of truth:** the AllMoneyTools Master Context Document. **Visual benchmark only:** moneyplain.app (design feel, not features).

---

## How to read this document

This PRD has two halves.

- **Part A (Sections 1–6): What we are building and why.** Product, users, design, pages, calculators.
- **Part B (Sections 7–16): How we build it, in order.** Thirteen stages (Stage 0 to Stage 12). Each stage has a goal, exact tasks, what you will have at the end, and a checklist to pass before moving on.

Rule for the whole project: **do not start a stage until the previous stage's checklist is fully ticked.** This is what keeps the build from becoming a mess.

**Notation used:** _Decided_ means it comes from your Master Document. _Recommended_ means it is my suggestion and you can change it. _Open_ means a decision is still needed from you.

---

# PART A — WHAT WE ARE BUILDING

## 1. Product summary

### 1.1 One-line definition

AllMoneyTools is a free, India-first web platform with every everyday financial calculator, side-by-side comparisons, and plain-language explanations in one place.

### 1.2 Tagline and headline (Decided)

- Tagline: **Your Money. Your Tools. One Place.**
- Headline: **Every Financial Calculator. One Platform.**

### 1.3 The problem

People jump between many websites for SIP, EMI, FD, tax and retirement numbers. Most sites show only a final number, with no breakdown, no formula, and no easy comparison.

### 1.4 Our answer

Every calculator page on AllMoneyTools gives the same five things:

1. **Inputs** that are easy to change (slider plus typed number).
2. **Instant results** with a clear breakdown.
3. **A chart** that makes the result visible.
4. **An explanation** of the formula and assumptions.
5. **Next steps** through related calculators and comparisons.

### 1.5 What makes this different from a plain calculator site

| Pillar     | Meaning in practice                                            |
| ---------- | -------------------------------------------------------------- |
| Calculate  | Accurate, tested results                                       |
| Compare    | Side-by-side scenarios (SIP vs lumpsum, old vs new tax regime) |
| Plan       | Goal-based tools (retirement, house, education)                |
| Understand | Formula, assumptions, guides, glossary on every page           |

---

## 2. Goals, non-goals, and success

### 2.1 Goals for version 1 (MVP)

1. Ship **20 accurate calculators** (list in Section 6).
2. Make every calculator work on a phone first, then desktop.
3. Require **no login** for any calculator.
4. Show breakdown, chart, and formula on every calculator.
5. Be discoverable on Google (SEO-ready pages).
6. Look premium, minimal, and trustworthy.

### 2.2 Non-goals for version 1

These are deliberately **not** in the MVP. Building them early would slow you down.

- User accounts, saved calculations, history.
- PDF export and shareable links (share links come in Stage 11).
- Tax calculators, stock and mutual-fund calculators, gold and alternatives (Phase 2).
- AI assistant (Phase 4).
- Ads, affiliate links, premium plans (added after traffic exists).
- Live market data feeds.
- Any personalised investment advice or product sales.

### 2.3 Success criteria for the MVP

| Area          | Target                                                                          |
| ------------- | ------------------------------------------------------------------------------- |
| Accuracy      | 100% of calculators pass independently verified test cases                      |
| Speed         | Mobile Lighthouse Performance 90 or above; Largest Contentful Paint under 2.5 s |
| Accessibility | Lighthouse Accessibility 95 or above; fully keyboard usable                     |
| Coverage      | All 20 calculators live, each with chart, breakdown, formula, FAQ               |
| SEO           | Every page has unique title, description, structured data, sitemap entry        |
| Usability     | A new user completes a SIP calculation in under 30 seconds (test with 5 people) |

---

## 3. Users and key scenarios

### 3.1 Personas (Decided audiences, made concrete)

| Persona             | Example    | What they come to do                             |
| ------------------- | ---------- | ------------------------------------------------ |
| Student             | Riya, 21   | Understand compound interest, education loan EMI |
| Salaried employee   | Arjun, 29  | Home loan EMI, SIP, retirement corpus, PPF       |
| Investor            | Meera, 35  | Step-up SIP, CAGR, SWP, SIP vs lumpsum           |
| Family planner      | Suresh, 42 | Child education goal, retirement, emergency fund |
| Freelancer or owner | Imran, 33  | Business loan EMI, savings planning              |

### 3.2 Core user stories (MVP)

1. As a user, I want to **search** for a calculator by name or alias (for example EMI, home loan) and open it in two taps.
2. As a user, I want to **type or slide** values and see results update immediately.
3. As a user, I want to see **how much I invest versus how much I earn**, in a chart.
4. As a user, I want to see a **year-by-year table** so I can follow the growth.
5. As a user, I want to read **how the number was calculated** and what assumptions were used.
6. As a user, I want to **compare two scenarios** without re-typing everything.
7. As a user, I want the site to be **fast and readable on my phone**.
8. As a user, I want **clear warnings** that results are estimates, not guarantees.

---

## 4. Design direction (original design system)

**What I could and could not see on moneyplain.app:** I could read its page structure and copy, but not its stylesheet. What I can confirm: it uses a very minimal layout, a dark browser theme colour, a live interactive example (sliders with a result card) right on the homepage, card-based tool grids, and a USD/INR toggle. Everything below is therefore an **original** system built to the same _quality bar_, not a copy. Please open the site yourself and tell me anything specific you want matched (for example, how rounded the cards are).

### 4.1 Design principles

1. **Calm and credible.** Lots of whitespace, few colours, no clutter.
2. **Numbers are the hero.** Large, tabular, easy-to-scan figures.
3. **Show, do not tell.** The homepage proves the product with a live mini-calculator.
4. **One idea per card.** Cards with soft borders and very light shadows.
5. **Same layout on every calculator** so users learn it once.

### 4.2 Colour tokens (Recommended, adjustable)

| Token            | Light mode | Dark mode | Use                   |
| ---------------- | ---------- | --------- | --------------------- |
| background       | #FAFAF8    | #0B0D12   | Page                  |
| surface          | #FFFFFF    | #12151C   | Cards                 |
| border           | #E5E7EB    | #232833   | Card edges            |
| text-primary     | #0B1220    | #F3F4F6   | Headings, numbers     |
| text-secondary   | #5B6472    | #9AA3B2   | Helper text           |
| brand (navy)     | #12214A    | #8FA8FF   | Links, key UI         |
| positive (green) | #0E9F6E    | #34D399   | Gains, returns        |
| negative (red)   | #D64545    | #F87171   | Losses, interest cost |
| warning (amber)  | #B7791F    | #F6C453   | Assumption notices    |

Light mode is the default (as in your Master Document). Dark mode is a Stage 2 deliverable because tokens make it cheap if done from the start.

### 4.3 Typography (Recommended)

- **UI and body:** Inter.
- **Large headings (optional accent):** a refined serif such as Fraunces, used sparingly.
- **Numbers:** Inter with tabular figures turned on, so digits line up in tables.
- Scale: 12, 14, 16 (body), 20, 24, 32, 40, 56 px. Minimum body size 16 px on mobile.

### 4.4 Shape, spacing, motion

- Spacing on an 8 px grid. Section gaps 64–96 px desktop, 40–56 px mobile.
- Card radius 16 px; input radius 10 px; thin 1 px borders; shadow only on hover or focus.
- Motion: 150–200 ms fades and number count-ups. Respect the _reduced motion_ setting.
- Content width: 1200 px max; calculator page uses two columns (inputs left, results right) on desktop and a single stacked column on mobile.

### 4.5 India-specific formatting (important)

- Use the Indian digit grouping: **₹12,34,567**, not ₹1,234,567.
- Show a **word form** under big numbers: _₹1.25 Crore_, _₹45.6 Lakh_.
- Currency symbol ₹; default locale en-IN.
- Percentages to 1–2 decimals; money rounded to whole rupees in display, full precision in calculation.

### 4.6 Core reusable components

Header with search · Calculator card · Slider-plus-number input · Result summary tiles · Chart card (Recharts) · Year-wise table · Formula panel · Assumption banner · FAQ accordion · Related-calculators strip · Category card · Footer with disclaimer · Theme toggle.

---

## 5. Website structure and page requirements

### 5.1 Sitemap (Decided, from Master Document)

Home · All Calculators · Category pages (Investment, Loans, Inflation, Savings, Retirement, Budget, Goals, Tax, Stocks, Mutual Funds, Gold and Alternatives) · Comparison Tools · Financial Guides · Glossary (Recommended addition) · About · Contact · Privacy Policy · Terms · Financial Disclaimer.

In the MVP, only categories that contain live calculators are shown as active. Other categories show a _Coming soon_ label rather than empty pages.

### 5.2 URL patterns

- Home: `/`
- All calculators: `/calculators`
- Category: `/calculators/investment`, `/calculators/loans`, `/calculators/savings`, `/calculators/inflation`, `/calculators/retirement`, `/calculators/planning`
- Calculator: `/calculators/sip-calculator` and so on
- Guides: `/guides/what-is-sip`
- Legal: `/privacy`, `/terms`, `/disclaimer`

### 5.3 Homepage requirements (order of sections)

1. **Header:** logo, nav (Calculators, Compare, Guides), search, theme toggle.
2. **Hero:** headline, subheading, two buttons (_Explore Calculators_, _Popular Calculators_), and a **live mini SIP calculator** with a growth chart.
3. **Search bar** with suggestions (SIP, EMI, home loan, FD, inflation).
4. **Popular calculators** grid (6–8 cards).
5. **Categories** grid with calculator counts.
6. **Featured comparisons** (SIP vs lumpsum, FD vs RD in MVP).
7. **Why AllMoneyTools:** accuracy, transparency, no login, mobile-friendly.
8. **Learn:** three latest guides.
9. **FAQ** (6 questions).
10. **Footer** with links and the one-line disclaimer.

### 5.4 Calculator page template (used by all 20)

Top to bottom on mobile; two-column on desktop.

1. Breadcrumb · Title · One-line purpose
2. **Inputs card** (sliders plus number fields, Reset button)
3. **Result tiles** (3–4 key numbers)
4. **Chart card**
5. **Breakdown table** (year-wise or month-wise, with _Show more_)
6. **Assumptions banner** (what rate, timing, rounding were used)
7. **How it is calculated:** formula, variable meanings, when to use, limits
8. **Worked example** with real numbers
9. **FAQ** (4–6 questions)
10. **Related calculators**
11. **Disclaimer line**

### 5.5 Input behaviour rules

- Every slider has a matching typed field; they stay in sync.
- Validate on change; show a clear message next to the field, never a silent failure.
- Sensible defaults so the page shows a real result at first load.
- Min and max per field are defined in the calculator spec (Section 6).
- Results update live (debounced about 100 ms). A Calculate button is optional and not needed in MVP.

### 5.6 Search requirements

- Client-side search over a calculator registry (name, slug, aliases, category).
- Aliases: _EMI = loan payment_, _SIP = monthly investment_, _FD = fixed deposit_, _PPF = public provident fund_.
- Keyboard: `/` focuses search; arrows and Enter select.
- Typo tolerance (fuzzy match).

### 5.7 Legal and trust requirements

- Footer on every page: _Estimates based on the inputs and assumptions shown. Not financial, tax, or legal advice._
- Any return or rate shown must be labelled an assumption, never a promise.
- Full Financial Disclaimer page; Privacy Policy that states calculations run in the browser and are not stored (true for MVP).
- Affiliate or sponsored content, when added later, must be clearly labelled.

---

## 6. MVP calculator specifications (all 20)

Every calculator is built from the same template (Section 5.4). This section gives, for each one: its **inputs and limits**, **formula**, and **outputs**. Defaults are chosen so the first load shows a realistic example.

> **Accuracy rule.** The formulas below are standard textbook methods. Before launch, every one must be checked against an independent source (a spreadsheet function such as FV, PMT, or XIRR, or a bank published example). Rates and rules that change (PPF rate, tax rules, bank FD conventions) are **never hard-coded from memory**; they live in an editable assumptions file with a source and a date.

### 6.1 Investment (8)

| #   | Calculator            | Inputs (default; range)                                                                           | Formula and method                                                                                                           | Outputs                                                              |
| --- | --------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | **SIP**               | Monthly amount (₹5,000; 100–10,00,000), return % p.a. (12; 1–30), years (15; 1–40), timing toggle | r = annual/12, n = years×12. End of month: FV = P × ((1+r)^n − 1) / r. Start of month: multiply by (1+r). If r = 0: FV = P×n | Invested, returns, final value, year-wise table, chart               |
| 2   | **Lumpsum**           | Amount (₹1,00,000), return %, years                                                               | FV = P × (1+i)^t                                                                                                             | Invested, gain, final value, chart                                   |
| 3   | **Compound interest** | Principal, rate %, years, compounding (yearly, half-yearly, quarterly, monthly)                   | A = P × (1 + r/m)^(m×t)                                                                                                      | Interest earned, maturity, growth chart                              |
| 4   | **Simple interest**   | Principal, rate %, years                                                                          | SI = P × r × t                                                                                                               | Interest, total; compare to compound                                 |
| 5   | **Step-up SIP**       | Starting monthly amount, yearly step-up % (0–50), return %, years                                 | Month-by-month loop: balance = (balance + contribution) growth each month; contribution rises by step-up % every 12 months   | Invested, returns, final value, year-wise table                      |
| 6   | **SIP vs Lumpsum**    | Total amount, return %, years, investing period for SIP                                           | Lumpsum grows for full period; SIP splits the same total into equal monthly parts (same SIP formula)                         | Two scenarios side by side, winner, difference, chart overlay        |
| 7   | **CAGR**              | Start value, end value, years                                                                     | CAGR = (End/Start)^(1/years) − 1                                                                                             | CAGR %, absolute gain                                                |
| 8   | **SWP**               | Starting corpus, monthly withdrawal, return %, years                                              | Monthly loop: balance = balance × (1+r) − W; stop if balance ≤ 0                                                             | Total withdrawn, balance left, month corpus runs out (if any), chart |

### 6.2 Loans (4)

| #   | Calculator            | Inputs                                                         | Formula and method                                                         | Outputs                                                                                     |
| --- | --------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 9   | **Home loan EMI**     | Amount (₹50,00,000), rate % (8.5), tenure years (20, up to 30) | EMI = P·r·(1+r)^n / ((1+r)^n − 1); r = annual/12/100; if rate 0, EMI = P/n | EMI, total interest, total payment, principal-vs-interest chart, full amortisation schedule |
| 10  | **Personal loan EMI** | Same shape; tenure in months or years (1–7)                    | Same                                                                       | Same                                                                                        |
| 11  | **Car loan EMI**      | Price, down payment, rate, tenure                              | Loan = price − down payment; same EMI formula                              | Same plus loan amount shown                                                                 |
| 12  | **Loan prepayment**   | Loan inputs, extra monthly payment or one-time lump            | Re-run amortisation loop with extra payment; compare to baseline           | Interest saved, months saved, new end date, before-and-after chart                          |

All loan pages use a **month-by-month schedule** where each row = opening balance, interest, principal, closing balance. Interest per month = opening balance × r.

### 6.3 Inflation (3)

| #   | Calculator           | Inputs                                              | Formula                   | Outputs                                |
| --- | -------------------- | --------------------------------------------------- | ------------------------- | -------------------------------------- |
| 13  | **Inflation**        | Amount today, inflation % (6), years                | Future cost = P × (1+i)^t | Future price, increase %, chart        |
| 14  | **Future value**     | Amount, rate %, years, direction (grow or discount) | FV = P × (1+r)^t          | Value, chart                           |
| 15  | **Purchasing power** | Amount, inflation %, years                          | Real value = P / (1+i)^t  | What the money will buy, loss in value |

### 6.4 Savings (3)

| #   | Calculator | Inputs                                                                            | Method                                                                                     | Outputs                                       |
| --- | ---------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------- |
| 16  | **FD**     | Deposit, rate %, tenure, compounding (default quarterly, as most Indian banks do) | A = P × (1 + r/m)^(m×t)                                                                    | Maturity, interest, chart                     |
| 17  | **RD**     | Monthly deposit, rate %, months                                                   | Each instalment compounds quarterly from its deposit date to maturity; sum all instalments | Maturity, invested, interest                  |
| 18  | **PPF**    | Yearly deposit (₹500–₹1,50,000 limit), rate %, 15 years, extension option         | Annual compounding on yearly deposits; rate comes from the assumptions file                | Maturity, invested, interest, year-wise table |

PPF note: the real scheme computes interest monthly on the lowest balance between the 5th and month-end, and the government resets the rate every quarter. Version 1 uses a clearly labelled **simplified annual model** with an editable rate. Verify the current rate and limit from the official source at build time.

### 6.5 Planning (2)

| #   | Calculator            | Inputs                                                                                                                | Method                                                                                                                                                                       | Outputs                                                                        |
| --- | --------------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 19  | **Emergency fund**    | Monthly essential expenses, EMIs, dependents, job stability level                                                     | Target months (3–12) chosen by a transparent rule, times expenses                                                                                                            | Target amount, months, monthly saving needed to reach it in N months           |
| 20  | **Retirement corpus** | Current age, retirement age, life expectancy, monthly expenses today, inflation %, return before and after retirement | Expenses inflated to retirement age; corpus = present value of inflated expenses over retirement years using the post-retirement real return; also show monthly SIP required | Corpus needed, monthly SIP needed, shortfall if current savings entered, chart |

### 6.6 Comparison tools in the MVP

MVP ships **SIP vs Lumpsum** (calculator 6) and adds **FD vs RD** as a thin comparison page reusing calculators 16 and 17. Other comparisons arrive in Phase 2.

### 6.7 Standard output block (every calculator)

`inputs` (echoed) · `assumptions` (rate, timing, compounding, rounding) · `summary` (3–4 headline numbers) · `series` (data for chart) · `table` (rows for breakdown) · `warnings` (for example, rate above 20%). This one shape is what lets all calculators share the same components.

---

# PART B — HOW WE BUILD IT, STAGE BY STAGE

## 7. Key technical decisions (read before Stage 0)

| Question                                                             | Recommended choice                                                                    | Why                                                                                                                            |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Where do MVP calculations run?                                       | **In the browser**, in a separate TypeScript package                                  | Instant results, no server cost, nothing the user types is uploaded. Your Master Document allows this for simple calculations. |
| When does FastAPI come in?                                           | **Stage 12** (accounts, saved calculations, assumptions admin)                        | The MVP needs no login and no database, so a backend now only adds cost and delay.                                             |
| How do we avoid writing every formula twice (TypeScript and Python)? | One **golden test file** (JSON of inputs and expected outputs) used by both languages | If Python is added later, it must pass the same tests as the TypeScript engine.                                                |
| Money maths                                                          | `decimal.js` inside the engine                                                        | Avoids floating-point drift in loan schedules. Convert to normal numbers only for charts.                                      |
| Repository style                                                     | **Monorepo** using pnpm workspaces                                                    | One repo, shared engine package, simple.                                                                                       |
| Hosting for the website                                              | Vercel (Recommended)                                                                  | Built for Next.js, free tier to start. **Open:** confirm.                                                                      |
| Guides and content                                                   | MDX files in the repo                                                                 | Easy to write, version, and review. No CMS needed in MVP.                                                                      |
| Analytics                                                            | A privacy-friendly tool (Plausible) or GA4                                            | **Open:** your choice. Add a cookie notice only if the tool needs one.                                                         |
| Shareable links                                                      | Store inputs in the URL (for example `?amt=5000&rate=12&yrs=15`)                      | Free to build, needs no database. Delivered in Stage 11.                                                                       |

### 7.1 Repository layout (Recommended)

```text
allmoneytools/
├── apps/
│   ├── web/                  # Next.js website
│   │   ├── app/              # routes (pages)
│   │   ├── components/       # UI components
│   │   ├── calculators/      # one folder per calculator (UI config + page copy)
│   │   ├── content/          # MDX guides, glossary
│   │   └── lib/              # helpers (formatting, search)
│   └── api/                  # FastAPI backend (created in Stage 12)
├── packages/
│   └── engine/               # pure calculation functions + tests (no UI)
├── data/
│   ├── assumptions.json      # rates and rules with source and date
│   └── golden/               # verified test cases shared across languages
├── docs/
└── README.md
```

### 7.2 The one rule that keeps the project healthy

**Calculation code never imports UI code, and UI code never contains formulas.** Each calculator has a pure function: inputs in, a result object out. This is what makes testing, reuse, and a future backend easy.

---

## 8. Stage overview

Time estimates are rough and assume **one full-time developer**. Part-time work multiplies them.

| Stage | Name                                   | You will have at the end                     | Rough time      |
| ----- | -------------------------------------- | -------------------------------------------- | --------------- |
| 0     | Decisions and accounts                 | Names, accounts, domain, scope locked        | 2–3 days        |
| 1     | Project scaffolding                    | Empty site that deploys automatically        | 2–3 days        |
| 2     | Design system                          | Colours, fonts, base components, dark mode   | about 1 week    |
| 3     | Calculation engine                     | All 20 formulas as tested functions          | 1.5–2 weeks     |
| 4     | Calculator page shell                  | Reusable page template with placeholder data | about 1 week    |
| 5     | First complete calculator (SIP)        | One calculator fully working end to end      | 3–4 days        |
| 6     | Homepage, navigation, search           | Real front door to the site                  | about 1 week    |
| 7     | Remaining 19 calculators               | Full MVP set, built in batches               | 3–4 weeks       |
| 8     | Content, SEO, legal pages              | Guides, FAQs, metadata, policies             | about 1.5 weeks |
| 9     | Quality: testing, accessibility, speed | Release-ready build                          | about 1 week    |
| 10    | Launch                                 | Live website                                 | 3–4 days        |
| 11    | Post-launch improvements               | Share links, feedback loop, fixes            | about 2 weeks   |
| 12    | Backend and accounts (Phase 2/3)       | FastAPI, PostgreSQL, saved calculations      | ongoing         |

**Total to a live MVP (Stages 0–10): about 11–14 weeks.**

---

## 9. Stage 0 — Decisions and accounts

**Goal:** remove every blocker so building never stops to wait on a decision.

**Tasks**

1. **Verify the name.** Search for existing businesses called AllMoneyTools; check trademark search for India (the official IP India public search) and consider speaking to a lawyer. Your Master Document says domain and trademark are not yet checked.
2. **Check domains:** allmoneytools.com, .in, .co, .app. Buy the main one plus the .in if available.
3. **Reserve social handles** (X, LinkedIn, Instagram, YouTube).
4. **Create accounts:** GitHub (organisation), Vercel, a domain registrar, analytics tool, error monitoring (Sentry), a business email.
5. **Lock the MVP list** of 20 calculators (Section 6). Anything not on the list waits.
6. **Write down the five open decisions** (Section 15) and answer them.
7. **Decide your accuracy reviewer:** who will independently check the formulas (a finance-trained friend, a CA, or you with a spreadsheet)?

**Deliverables:** a one-page decisions sheet; purchased domain; accounts created.

**Done when**

- [ ] Domain bought and pointing nowhere yet (that is fine)
- [ ] All accounts exist and credentials are in a password manager
- [ ] Open decisions answered
- [ ] A named person will verify formulas

---

## 10. Stage 1 — Project scaffolding

**Goal:** an empty but real website that updates itself whenever you save code.

**Tasks**

1. Create the GitHub repository and the folder layout in Section 7.1.
2. Install: Node.js (current LTS), pnpm, Git.
3. Create the Next.js app (App Router, TypeScript, Tailwind) in `apps/web`.
4. Add shadcn/ui and set up the component folder.
5. Create `packages/engine` as a TypeScript package with Vitest for tests.
6. Add ESLint and Prettier; add a pre-commit check so broken code cannot be committed.
7. Connect the repository to Vercel so every push creates a preview website and the main branch deploys to production.
8. Add a **GitHub Actions** workflow that runs lint, type check, and unit tests on every pull request.
9. Write a README that explains how to run the project on a new computer in five commands.
10. Add environment variable handling (`.env.example` committed, real `.env` ignored by Git).

**Deliverables:** a deployed page that says AllMoneyTools; a green automated check on GitHub.

**Done when**

- [ ] A teammate can clone the repo and run it using only the README
- [ ] A pull request shows a preview URL and passing checks
- [ ] Engine package can run one trivial test

---

## 11. Stage 2 — Design system

**Goal:** every colour, font, and spacing decision made once, so later pages look consistent without effort.

**Tasks**

1. Put the colour tokens from Section 4.2 into Tailwind configuration as CSS variables, so light and dark mode switch by changing variables.
2. Load Inter (and the optional heading font) with `next/font` so there is no layout jump.
3. Define the type scale and spacing scale.
4. Build and style these base components (using shadcn/ui as the starting point, restyled to our look): Button, Card, Input, Slider, Select, Tabs, Toggle, Tooltip, Accordion, Badge, Table, Dialog.
5. Build **NumberField** (typed input that formats in Indian grouping as you type), and **SliderField** (slider plus NumberField kept in sync, with min, max, step, unit label, and error message).
6. Build **AmountInWords** (shows Lakh, Crore under a number).
7. Build a theme toggle (light, dark, follow system).
8. Create a private page `/design` that shows every component in every state. This is your **living style guide**.
9. Create the logo (simple wordmark first; a symbol can follow) and a favicon.
10. Check colour contrast for every text and background pair (target WCAG AA).

**Deliverables:** `/design` page; theme toggle; logo files.

**Done when**

- [ ] Every component works with keyboard only
- [ ] Light and dark mode both look correct on `/design`
- [ ] ₹12,34,567 style grouping works in NumberField, including on mobile keyboards
- [ ] You have looked at the style guide on your phone and approve the feel

---

## 12. Stage 3 — Calculation engine

**Goal:** all 20 calculators exist as correct, tested functions, with **no user interface yet**. This is the most important stage for trust.

**Why before the UI:** if a formula is wrong, you want to find out while there is nothing else to untangle.

**For each calculator, in this order**

1. Write the **specification** in `packages/engine/specs/<name>.md`: inputs, limits, formula, edge cases (copy from Section 6).
2. Write **test cases first** with expected answers from an independent source (spreadsheet FV, PMT, RATE, XIRR; a published bank example). Save them in `data/golden/<name>.json`.
3. Write the function: `calculateSip(input): SipResult`.
4. Run the tests until they pass.
5. Add edge-case tests: zero rate, zero years, maximum values, negative or empty inputs (must return a clear error, not a wrong number).
6. Add a **property test** where sensible (for example, a higher rate never gives a lower final value; EMI × months always equals principal plus total interest).

**Shared building blocks to write first**

- `validate()` helpers returning structured errors.
- `rounding` rules: calculate at full precision; round only for display; document the rule.
- `schedule` builder for month-by-month and year-by-year tables.
- `amortise()` used by all four loan calculators and prepayment.
- `growthSeries()` used by all investment calculators.

**Order of building (easiest to hardest)**

1. Simple interest, Compound interest, Lumpsum, Future value, Inflation, Purchasing power, CAGR
2. FD, SIP, Step-up SIP
3. EMI (one function; three pages reuse it), Amortisation schedule
4. Loan prepayment, SWP, SIP vs Lumpsum
5. RD, PPF, Emergency fund
6. Retirement corpus (last: it combines several earlier ideas)

**Deliverables:** engine package with all 20 functions; golden test files; coverage report.

**Done when**

- [ ] Every function has at least 8 tests, including edge cases
- [ ] Every golden case was checked by someone other than the person who wrote the function
- [ ] Tests run in under 10 seconds and run automatically on every pull request
- [ ] Assumptions (compounding, timing, rounding) are written inside each result object

---

## 13. Stage 4 — Calculator page shell

**Goal:** one reusable page layout that any calculator plugs into by supplying a small configuration.

**Tasks**

1. Create the **calculator registry**: a single typed list where each entry has `slug`, `name`, `category`, `shortDescription`, `aliases`, `relatedSlugs`, `inputs` (field definitions), `calculate` (engine function), `resultTiles`, `chartType`, `tableColumns`, `formulaContent`, `faqs`, `seo`.
2. Build the template sections from Section 5.4 as components: CalculatorHeader, InputsPanel, ResultTiles, ChartCard, BreakdownTable, AssumptionsBanner, FormulaPanel, WorkedExample, FAQ, RelatedStrip, DisclaimerLine.
3. Build `/calculators/[slug]` as **one dynamic route** that reads the registry. Add one fake calculator to prove it works.
4. Build chart wrappers on Recharts: StackedBarChart (invested vs returns), AreaChart (growth), DonutChart (principal vs interest), LineCompareChart (two scenarios). All with axis labels, units, legend, tooltip, and Indian number formatting; add a text summary for screen readers.
5. Build **ScenarioCompare**: lets a user pin the current result as Scenario A and change inputs to see Scenario B beside it. Needed for your comparison pillar.
6. Handle loading, empty, error, and warning states (for example, a rate above 20% shows an amber notice).
7. Make the layout responsive: single column on mobile with sticky result summary; two columns on desktop.

**Deliverables:** `/calculators/demo` working with placeholder maths; registry type definitions.

**Done when**

- [ ] Adding a calculator needs a registry entry plus an engine function, with no new page code
- [ ] The layout is comfortable at 360 px width
- [ ] Charts are readable in light and dark mode

---

## 14. Stage 5 — First complete calculator (SIP)

**Goal:** prove the whole pipeline with one real calculator before cloning it 19 times.

**Tasks**

1. Add the SIP entry to the registry using the engine function from Stage 3.
2. Write the full page content: intro (about 150 words), formula explanation, worked example (₹5,000, 12%, 15 years), 5 FAQs, related calculators (Lumpsum, Step-up SIP, CAGR, SWP, Retirement).
3. Add the timing toggle (start or end of month) and show the assumption clearly.
4. Add unit tests in the web app (Vitest plus Testing Library) that type values and check the displayed result.
5. Add one **Playwright** end-to-end test: open page, change monthly amount, assert the result changed and matches the golden value.
6. Review the page on a real phone. Time how long a first-time user takes to understand it (ask two or three friends).
7. Fix everything you learn here **now**; every later calculator inherits it.

**Done when**

- [ ] The SIP page is something you would be proud to show an investor
- [ ] The displayed number matches the spreadsheet to the rupee (given the stated rounding)
- [ ] Feedback from three outside people has been acted on

---

## 15. Stage 6 — Homepage, navigation, and search

**Goal:** a front door that makes visitors understand the product in five seconds and reach any calculator in two taps.

**Tasks**

1. Build the header (logo, links, search, theme toggle) and mobile menu.
2. Build the **mega menu** by category on desktop; accordion menu on mobile.
3. Build the homepage sections in the order of Section 5.3. The hero contains the **live mini SIP calculator** reusing the same components and engine as the SIP page.
4. Build `/calculators` (all calculators with category filter chips and a search box).
5. Build category pages from the registry.
6. Build search: index the registry with a small fuzzy library (for example Fuse.js), include aliases, keyboard shortcut `/`.
7. Build the footer: links, disclaimer line, copyright.
8. Build 404 page with search.
9. Add the **Coming soon** pattern for categories planned in Phase 2.

**Done when**

- [ ] Typing emi shows all four loan calculators first
- [ ] Homepage loads fast on a mid-range phone on a 4G connection
- [ ] Every link goes somewhere real (no dead ends)

---

## 15A. Open decisions (answer these in Stage 0)

1. Final domain and spelling of the brand (AllMoneyTools vs All Money Tools in text).
2. Hosting provider (Vercel recommended).
3. Analytics tool (Plausible vs GA4).
4. Light mode only at launch, or light and dark (dark recommended, cheap if done in Stage 2).
5. Who verifies the formulas, and by which independent method.
6. Will English be the only language at launch? (Hindi can follow; plan for it by keeping all text in files, not hard-coded.)

---

## 16. Stage 7 — Remaining 19 calculators

**Goal:** the full MVP set live, built in small batches so each batch can be reviewed and released.

**Method for every calculator (the same checklist each time)**

1. Add registry entry (inputs, limits, defaults, tiles, chart, table).
2. Write page content: intro, formula section, worked example, 4–6 FAQs, related links.
3. Add a component test and a golden-value check on the screen.
4. Review on phone and desktop, light and dark.
5. Mark the calculator as **active** only after all of the above pass.

**Batches**

| Batch | Calculators                                        | Notes                                                                                                                                          |
| ----- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| A     | Lumpsum, Compound interest, Simple interest, CAGR  | Simple; builds speed. Compound interest page includes a simple-vs-compound comparison.                                                         |
| B     | Home loan EMI, Personal loan EMI, Car loan EMI     | One EMI engine, three pages with different defaults, limits, and copy. Add the amortisation table with year grouping and a month-level expand. |
| C     | Inflation, Future value, Purchasing power          | Add a clear message about what inflation rate is assumed and that it is editable.                                                              |
| D     | FD, RD, PPF                                        | Add the assumptions file entries and show their source and date on the page.                                                                   |
| E     | Step-up SIP, SWP, SIP vs Lumpsum                   | Uses ScenarioCompare. SWP page must clearly warn when the corpus runs out.                                                                     |
| F     | Loan prepayment, Emergency fund, Retirement corpus | The most complex three; retirement page shows each assumption in a plain sentence.                                                             |
| G     | FD vs RD comparison page                           | Thin page reusing two engines.                                                                                                                 |

**Rules during this stage**

- Do not start a new batch until the previous batch is reviewed.
- If you find a bug in a shared component, fix it in the component and add a test, not in one page.
- Keep a changelog of every formula decision (for example, why RD uses quarterly compounding).

**Done when**

- [ ] 20 calculators plus the FD vs RD page are live in a preview deployment
- [ ] Every calculator has chart, table, formula section, FAQ, related links, disclaimer
- [ ] Search finds every calculator by name and by two or more aliases

---

## 17. Stage 8 — Content, SEO, and legal pages

**Goal:** make the site findable, trustworthy, and legally sound.

### 17.1 SEO tasks

1. Unique **title** and **meta description** for every page (written by a person, not generated in bulk).
2. Clean URLs (Section 5.2) and canonical tags.
3. Automatic `sitemap.xml` and `robots.txt`.
4. **Structured data** where it applies: `WebApplication` or `SoftwareApplication` for calculators, `FAQPage` for FAQs, `BreadcrumbList` for navigation. Only mark up content that is actually visible on the page.
5. Open Graph and Twitter preview images (a generic branded image to start; per-calculator images later).
6. Internal links: each calculator links to 4–5 related pages; guides link to calculators.
7. Register the site with Google Search Console and Bing Webmaster Tools.
8. Keep pages **server-rendered** so search engines see the text and the default example result.

### 17.2 Content tasks

- **10 launch guides** (from your Master Document): What is SIP; What is compound interest; How EMI works; What is CAGR; What is inflation; FD vs RD; How to calculate retirement corpus; How to start budgeting; Simple vs compound interest; What is an emergency fund. (XIRR and old-vs-new tax regime guides wait for their calculators.)
- **Glossary** of 40–60 terms, each explained in one or two plain sentences.
- Each guide: 600–1,200 words, original, with one worked example and a link to the matching calculator.
- Every number or rule that can change gets a **last reviewed** date.

### 17.3 Legal and trust pages

- Privacy Policy, Terms and Conditions, Financial Disclaimer (use a lawyer to review them), About, Contact (a simple email address first).
- **Disclaimer wording rule:** results are estimates based on the inputs and assumptions shown; not advice; actual returns, rates, and taxes differ.
- Do not publish any statement such as best, guaranteed, or higher returns.

**Done when**

- [ ] Google rich-results test passes for sample pages
- [ ] Every page has a unique title and description
- [ ] Legal pages reviewed by a qualified person
- [ ] 10 guides and the glossary are published

---

## 18. Stage 9 — Quality: testing, accessibility, and speed

**Goal:** a build you can release without fear.

### 18.1 Testing layers

| Layer            | Tool                                                      | What it checks                                                                           |
| ---------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Formula tests    | Vitest in the engine                                      | Every calculator against golden values and edge cases                                    |
| Component tests  | Vitest and Testing Library                                | Inputs, validation messages, number formatting                                           |
| End-to-end tests | Playwright                                                | For each of the 20 calculators: open, change an input, check the result and chart appear |
| Visual checks    | Playwright screenshots at 360, 768, and 1280 px           | Layout breaks                                                                            |
| Accessibility    | axe-core inside Playwright plus manual screen-reader pass | Labels, contrast, focus order                                                            |
| Performance      | Lighthouse CI                                             | Speed budgets on every pull request                                                      |

### 18.2 Accessibility checklist

- Every field has a visible label and an error message linked to it.
- Sliders can be used with arrow keys and have value text.
- Charts have a text or table alternative.
- Colour is never the only way to show meaning (add icons or labels for gains and losses).
- Focus is visible; tab order is logical; no keyboard traps.
- Page works at 200% zoom and respects reduced motion.

### 18.3 Performance budget

- Mobile Performance score 90 or above; LCP under 2.5 s; Cumulative Layout Shift under 0.1.
- Load each calculator's code only on its own page; charts load after the main content.
- Fonts preloaded; images optimised; no unneeded libraries.

### 18.4 Real-user testing

Watch five people from your target groups use three calculators each, without helping them. Write down where they hesitate. Fix the top five problems.

**Done when**

- [ ] All automated tests pass in CI
- [ ] Zero critical accessibility errors
- [ ] Performance targets met on a real mid-range Android phone
- [ ] Independent reviewer has signed off every formula
- [ ] Top five usability issues fixed

---

## 19. Stage 10 — Launch

**Goal:** go live safely and know quickly if something breaks.

**Tasks**

1. Connect the domain to the production deployment; confirm HTTPS and www to non-www redirect.
2. Turn on **Sentry** for error tracking and set up an alert to your email.
3. Turn on analytics with named events: `calculator_viewed`, `calculation_changed`, `related_clicked`, `search_used`, `guide_read`.
4. Add an uptime monitor.
5. Add a small, visible **Report an issue** link on each calculator (a form or an email link).
6. Submit the sitemap to Google Search Console.
7. Run a **soft launch** to 20–50 friendly users first; wait 3–5 days; fix issues.
8. Public launch: share on LinkedIn, X, relevant communities and forums (read each community's rules; do not spam).
9. Prepare a rollback plan: Vercel lets you re-promote the previous deployment in one click.

**Done when**

- [ ] Production site is live on your domain
- [ ] Errors and traffic are visible in dashboards
- [ ] You have a written plan for who fixes a wrong formula and how fast (target: same day)

---

## 20. Stage 11 — Post-launch improvements (first 2–4 weeks)

1. **Shareable URLs:** put inputs into the URL so a calculation can be copied and shared.
2. **Copy result** button; **Print-friendly styles** for the breakdown.
3. Review analytics: which calculators are used, where users leave, which searches fail. Add aliases for failed searches.
4. Review Search Console: which queries show impressions. Improve titles and intros on those pages.
5. Collect feedback (issue link, short survey) and fix the top items.
6. Publish 2 new guides per week for the first month if capacity allows.
7. Decide the **next 10 calculators** from data, not guesses (candidates: Old vs New Tax Regime, Income Tax, Salary, HRA, Gratuity, XIRR, Goal-based SIP, Net Worth, Savings Rate, Brokerage).

**Note on tax calculators:** they are high-demand but high-risk. Each needs the financial year shown, rules and slabs stored in a dated, sourced rules file, and a reviewer such as a Chartered Accountant before release.

---

## 21. Stage 12 — Backend, accounts, and saved calculations (Phase 2/3)

Start this stage **only when** there is real usage and a reason such as user demand for saving, or a need to manage rates centrally.

### 21.1 Order of work

1. **FastAPI skeleton** in `apps/api`: health endpoint, settings, Docker setup, tests with Pytest.
2. **PostgreSQL** with migrations (Alembic). Start with only these tables: `users`, `calculators`, `saved_calculations`, `financial_assumptions`.
3. **Assumptions service:** move rates (PPF and others) from `assumptions.json` into the database with `effective_from`, `effective_to`, and `source`; a small admin screen to update them; the website reads them with caching.
4. **Authentication:** use a proven provider or library (email login plus Google sign-in); hash passwords with Argon2 or bcrypt; never write your own cryptography.
5. **Saved calculations:** Save, list, rename, delete. Store only inputs and results the user chose to save.
6. **Calculation history** (optional and opt-in) after saved calculations work.
7. **Python engine:** port a calculator to Python only if the server really needs it; it must pass the same golden test files.
8. Add `calculation_history`, `tax_rules`, and `educational_content` tables only when a feature needs them.

### 21.2 API conventions

- Prefix `/api/v1`; JSON; consistent error shape `{ code, message, fields }`.
- Endpoints listed in your Master Document are the target set: `GET /calculators`, `GET /categories`, `GET /calculators/{slug}`, `POST /calculators/{name}`, `GET /health`.
- Every response contains `assumptions` and `currency`.
- Rate limiting, input validation (Pydantic), CORS limited to your own domain.

### 21.3 Data and privacy rules

- Collect the minimum: name and email only.
- Let users **export and delete** their data.
- No selling or sharing of personal financial data.
- Encrypted backups; secrets only in environment variables; no financial inputs in logs.

---

## 22. Beyond the MVP — roadmap

| Phase | Focus                            | Examples                                                                                                                                                         |
| ----- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2     | More calculators and comparisons | Tax (old vs new regime, income tax, HRA, gratuity, capital gains), stock tools, mutual fund tools, XIRR, FIRE, goal planners, rent vs buy, PPF vs FD, PDF export |
| 3     | Personalisation                  | Accounts, saved calculations, financial goals, multi-scenario dashboard                                                                                          |
| 4     | Advanced platform                | Portfolio tracking, embeddable widgets, calculator API for businesses, AI assistant                                                                              |
| 5     | Expansion                        | Other currencies and countries, localised tax and savings schemes                                                                                                |

### 22.1 AI assistant rule (when you reach Phase 4)

The AI may **understand a question, pick the right calculator, fill the inputs, and explain the result**. It must **never produce the numbers itself**; numbers come only from the tested engine. It must not give personalised investment advice.

### 22.2 Monetisation timing

| Stage                        | What to turn on                                                                              |
| ---------------------------- | -------------------------------------------------------------------------------------------- |
| Launch to about 3 months     | Nothing; focus on trust and traffic                                                          |
| After steady organic traffic | A small number of non-intrusive ads on guides first, calculator pages last                   |
| Later                        | Affiliate links (clearly labelled), premium reports and saved scenarios, B2B widgets and API |

Before any affiliate, product-distribution, or recommendation feature, get **legal advice on SEBI, RBI, tax, advertising, and consumer-protection rules** (Master Document, Section 18). A disclaimer alone does not make a regulated activity permitted.

---

## 23. Risks and how we handle them

| Risk                                         | Impact                            | Mitigation                                                                             |
| -------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------- |
| Wrong formula or wrong default               | Loss of trust, possible user harm | Golden tests, independent reviewer, visible assumptions, fast-fix process              |
| Rates or tax rules go out of date            | Wrong results                     | Dated and sourced assumptions file; last-reviewed dates; quarterly review calendar     |
| Doing too much too early                     | Missed launch                     | Stage gates; MVP list locked; Phase 2 list kept separate                               |
| Design copied too closely from the reference | Brand and legal risk              | Original tokens, layout, copy, and imagery; review against the reference before launch |
| Regulatory exposure                          | Legal trouble                     | Informational only; legal review before any recommendation or sales feature            |
| Weak SEO                                     | Low traffic                       | Server-rendered pages, strong content, internal links, Search Console                  |
| Performance on low-end phones                | Users leave                       | Performance budget and testing on a real mid-range device                              |
| Brand or domain conflict                     | Rebrand cost                      | Stage 0 checks before building                                                         |

---

## 24. Definition of Done (applies to every calculator, every time)

- [ ] Spec written (inputs, limits, formula, edge cases)
- [ ] Golden tests pass; independent check done
- [ ] Input validation with clear messages
- [ ] Result tiles, chart, and table present
- [ ] Assumptions and rounding shown
- [ ] Formula section, worked example, FAQs, related links
- [ ] Works at 360 px, keyboard-only, and in dark mode
- [ ] SEO metadata and structured data present
- [ ] Disclaimer line present; no guarantee language
- [ ] End-to-end test added

---

## 25. Your next three actions

1. **Do Stage 0 this week:** check the name and domain, create accounts, and answer the open decisions in Section 15A.
2. **Open moneyplain.app yourself** and tell me two or three specific visual qualities you want matched (card roundness, density, hero style). I could only read its text and structure.
3. **Ask me to start Stage 1.** I can then give you exact commands and complete files for the repository setup, one stage at a time, so you can follow along clearly.
