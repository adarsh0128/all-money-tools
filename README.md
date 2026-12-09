# AllMoneyTools

> Your Money. Your Tools. One Place.

Free, India-first web platform for everyday financial calculators — with
breakdowns, charts, formulas, and plain-language explanations. No login.

See [PRD.md](./PRD.md) for the full product spec and stage plan.

## Layout (monorepo, pnpm workspaces)

```
allmoneytools/
├── apps/
│   └── web/                  # Next.js website (App Router, TS, Tailwind)
├── packages/
│   └── engine/               # Pure calculation functions + tests (no UI)
├── data/
│   ├── assumptions.json      # Rates/rules with source + date (edit, don't hard-code)
│   └── golden/               # Verified test cases shared across languages
├── docs/
└── PRD.md
```

**The one rule (PRD §7.2):** calculation code never imports UI code, and UI
code never contains formulas. Each calculator is a pure function: inputs in,
a result object out.

## Run locally (5 commands)

```bash
# 1. Install dependencies
pnpm install

# 2. (Optional) copy env template
cp .env.example .env.local

# 3. Run the web app (http://localhost:3000)
pnpm dev

# 4. Run all checks (typecheck + lint + test)
pnpm verify

# 5. Run the engine tests only
pnpm --filter @allmoneytools/engine test
```

Requirements: Node.js 22+ (LTS), pnpm 10.

## Key commands

| Task                   | Command                                    |
| ---------------------- | ------------------------------------------ |
| Develop web app        | `pnpm dev`                                 |
| Production build       | `pnpm build`                               |
| All checks (CI mirror) | `pnpm verify`                              |
| Engine tests           | `pnpm --filter @allmoneytools/engine test` |
| Web tests              | `pnpm --filter @allmoneytools/web test`    |

## CI

Every pull request runs `.github/workflows/ci.yml`: type check, lint, and
unit tests. A Vercel preview is created on each PR; `main` deploys to
production.

## Stage status

- [x] **Stage 1** — scaffolding (this repo)
- [ ] **Stage 0** — decisions and accounts (owner actions: domain, accounts, open decisions in PRD §15A)
- [ ] **Stage 2** — design system
- [ ] **Stage 3** — calculation engine (20 calculators, golden tests)
