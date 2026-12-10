# Stage 1 explained simply

## What did we build?

Stage 1 created the basic home of AllMoneyTools. Think of it like preparing a new shop before putting products on the shelves:

- The **building** is the Next.js web app.
- The **calculator room** is the engine package.
- The **rules notebook** is the data folder.
- The **security/checklist system** is GitHub Actions and automated tests.
- The **instruction manual** is the README.

The website is only a starting page right now. The real calculators and full homepage come in later stages.

## What can someone see today?

- `/` — a simple AllMoneyTools introduction page.
- `/design` — a living design-system page. In Stage 2 this becomes the place where we check buttons, inputs, cards, colours, themes, and mobile behaviour.

## The most important idea: separate the maths from the screen

A calculator has two parts:

1. **Engine:** receives numbers and calculates the answer.
2. **Website:** displays fields, cards, charts, and explanations.

The engine must not know anything about buttons or web pages. The website must not hide formulas inside visual components. This separation makes the calculations easier to test, reuse, and later move to a backend if the product needs one.

Example:

- A user enters ₹5,000, 12%, and 15 years.
- The website sends those values to `calculateSip`.
- The engine returns invested amount, returns, final value, assumptions, and a year table.
- The website later displays those values in cards and charts.

## Folder map in plain English

| Folder/file | Simple meaning |
| --- | --- |
| `apps/web` | The customer-facing website. |
| `apps/web/app` | Pages and shared website styling. |
| `packages/engine` | Pure financial maths, without UI. |
| `packages/engine/src/validate.ts` | Checks that inputs are sensible. |
| `packages/engine/src/rounding.ts` | Handles display rounding and Indian rupee grouping. |
| `packages/engine/src/series.ts` | Shared growth and loan-schedule helpers. |
| `packages/engine/src/sip.ts` | The first SIP calculation function. |
| `data/assumptions.json` | Rates and rules that can change, with source/date fields. |
| `data/golden` | Independent expected answers for calculator tests. |
| `.github/workflows/ci.yml` | Automatic checks whenever code is submitted. |
| `README.md` | Instructions for a new developer. |
| `PRD.md` | The product plan and stage checklists. |

## What do the technical words mean?

- **Monorepo:** one repository containing the website and shared calculator engine.
- **pnpm:** a tool that installs JavaScript packages and runs project commands.
- **Workspace:** a way for the website and engine to live together and share code.
- **Next.js:** the framework used to build the website.
- **React:** the library used to create reusable screen components.
- **TypeScript:** JavaScript with stronger checks, helping catch mistakes before release.
- **Tailwind CSS:** a styling system using small reusable class names.
- **Vitest:** the test runner that checks the calculation code.
- **Decimal.js:** a precision maths library. It helps avoid tiny decimal errors in money calculations.
- **Lint:** a code-quality check that finds suspicious or inconsistent code.
- **Type check:** checks that values and functions are used correctly.
- **Build:** creates the optimized version that can be hosted online.
- **CI:** Continuous Integration; automatic checks run on every pull request.
- **Deploy:** publish the built website to a hosting service.
- **Route:** a website address such as `/` or `/design`.
- **CSS variable/token:** a named design value such as `--brand`, so the same colour is reused consistently.

## Why did we create a test for SIP already?

A financial website earns trust through accuracy. The SIP test checks a known example and also checks that:

- beginning-of-month investing is greater than end-of-month investing;
- invalid values return a clear error rather than a fake answer;
- Indian rupee formatting works, such as `₹12,34,567`.

The first test caught a formula typo during setup. That is exactly why tests exist: they find mistakes before users do.

## What happens when someone changes the code?

1. They make a change locally.
2. The developer runs type checks, lint, and tests.
3. A pull request is opened.
4. GitHub Actions runs the same checks automatically.
5. Only after checks pass should the change be reviewed and merged.
6. Later, Vercel will create a preview website for review.

## What is complete and what is not?

### Complete in Stage 1

- Monorepo structure.
- Next.js website that builds.
- Shared TypeScript engine package.
- First SIP calculation and basic shared helpers.
- Indian rupee formatting helper.
- Basic assumptions file.
- Automated tests, lint, type checking, and CI workflow.
- README and environment-variable template.

### Not complete yet

- The 20 calculators.
- The real homepage sections.
- Full calculator pages.
- Charts and comparison tools.
- Production domain, Vercel, analytics, Sentry, and Google Search Console.
- Independent formula reviewer sign-off.

## Interview-ready explanation

> “I designed AllMoneyTools as a pnpm monorepo with a Next.js frontend and a separate TypeScript calculation engine. The engine is pure: it accepts validated inputs and returns structured results, so formulas are independent from UI and can later be reused by an API. Stage 1 established the repository, design-token foundation, automated testing, CI, and a first SIP implementation. We use Decimal.js for money precision, Indian digit grouping for display, and golden test cases so every calculator can be checked against an independent reference. The next stage builds the reusable design system before adding all calculator pages.”

## Common interview questions and easy answers

### Why did you separate the engine from the website?

To keep financial formulas testable and reusable. A UI change should not change the maths. The same engine can later support a web page, a comparison view, or a backend API.

### Why run calculations in the browser for MVP?

It gives instant results, costs less, and means user-entered financial values do not need to be uploaded. A backend can be added later for accounts, saved calculations, or centrally managed assumptions.

### Why use TypeScript?

It catches many mistakes while coding, such as passing text where a number is expected. That is valuable for financial calculations.

### Why use Decimal.js?

Normal computer numbers use binary floating-point arithmetic, which can create tiny rounding differences. Decimal.js gives more reliable decimal calculations; we only round for display.

### What is a golden test?

A test containing an input and an independently checked expected answer. For example, a SIP spreadsheet calculation can be compared with the engine output.

### What does CI do?

It automatically checks every proposed code change for type errors, lint issues, and failing tests. This prevents obvious broken code from being merged.

### Is the product ready for launch?

No. Stage 1 is the technical foundation. We still need the design system, all 20 tested calculators, content, accessibility, performance testing, legal review, independent formula review, and deployment setup.

## Stage 2 in one sentence

Stage 2 turns the colour tokens into a reusable visual language: buttons, cards, fields, sliders, themes, accessibility states, and a style guide that keeps every future page consistent.
