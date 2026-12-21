# 00 – Complete Roadmap: Playwright + TypeScript (Beginner → Enterprise Architect)

> **Goal:** Zero se start karke ek production-ready, enterprise-level Playwright + TypeScript framework design, build, debug aur scale karna — independently.

Legend:
- 🟢 **Core** – har automation engineer ko aana chahiye
- 🟡 **Advanced** – senior SDET level
- 🔵 **Optional / Enterprise integration** – project/company pe depend karta hai

---

## 0. Tool & Version Baseline (Nov 2026)

| Tool | Recommended | Why |
|---|---|---|
| Node.js | **An Active/Maintenance LTS line** (even-numbered: 22, 24, 26) – learner uses v26.13.1 | Playwright supports only currently maintained Node LTS lines. Node 16/18 are end-of-life. |
| npm | Comes with Node | Package manager |
| TypeScript | Latest stable – **7.0.2** on 2026-11-14 (check with `npm view typescript version`) | Language |
| @playwright/test | Latest stable – **1.65.1** on 2026-11-14, requires Node `>=20` (check with `npm view @playwright/test version`) | Test runner + library |
| Git | 2.4x+ | Version control |
| VS Code | Latest + "Playwright Test for VSCode" extension | Editor, test explorer, debugging |

**Always verify before installing:**
```bash
node -v
npm view @playwright/test engines
npm view typescript version
```

> ⚠️ Deprecated / outdated approaches we will avoid: `page.waitForTimeout()` as a sync tool, `page.$()` / `page.$$()` ElementHandles (use Locators), `page.type()` (use `fill()` or `pressSequentially()`), `networkidle` as a default wait, Protractor-style explicit waits, `ts-node` for running tests (Playwright compiles TS itself).

---

## 1. Phase Overview

| # | Phase | Level | Prerequisites | Effort (1–2 hrs/day) | Milestone |
|---|---|---|---|---|---|
| 1A | JavaScript Fundamentals | 🟢 | None | 3–4 weeks | M1: Console apps using async/await + classes |
| 1B | TypeScript Beginner → Advanced | 🟢🟡 | 1A | 3–4 weeks | M2: Typed mini app (Library/Inventory manager) |
| 2 | Playwright Fundamentals | 🟢 | 1A, 1B | 3 weeks | M3: UI suite for a practice app |
| 3 | Playwright Advanced | 🟡 | 2 | 3–4 weeks | M4: Fixtures, auth reuse, API, mocking, projects |
| 4 | Framework Architecture & Design Patterns | 🟡 | 3 | 2–3 weeks | M5: Mini framework with POM + fixtures + config |
| 5 | Enterprise Framework Development | 🟡 | 4 | 4–5 weeks | M6: Multi-app, multi-role, multi-env framework |
| 6 | Advanced Automation Engineering | 🟡 | 5 | 2–3 weeks | M7: Flake-free, optimized, strategy documented |
| 7 | CI/CD & DevOps | 🟡🔵 | 5 | 2–3 weeks | M8: GitHub Actions + Docker + sharding |
| 8 | Database & Backend Integration | 🔵 | 5 | 1–2 weeks | M9: DB validation layer (safe, read-mostly) |
| 9 | AI-Assisted Automation + Jira | 🔵 | 5, 7 | 2–3 weeks | M10: Planner/Generator/Healer/Analyzer agents with human review |
| 10 | Real-World Project: Property Management SaaS | 🟡🔵 | All | 5–6 weeks (ongoing) | M11: Complete portfolio framework |

**Total:** ~6–8 months at 1–2 hrs/day. Faster if you practise more — but don't skip exercises.

---

## 2. Detailed Topic Sequence

### Phase 1A – JavaScript Fundamentals (🟢) → `01-javascript-fundamentals.md`
| Lesson | Topic |
|---|---|
| 1.1 | Understanding Programming, JavaScript, Node.js and TypeScript |
| 1.2 | Setting up Node.js (nvm), VS Code, terminal basics, npm & package.json |
| 1.3 | Variables: `var`, `let`, `const` (+ hoisting, TDZ) |
| 1.4 | Data types, `typeof`, type conversion & coercion, `==` vs `===` |
| 1.5 | Operators & expressions (incl. `??`, `?.`, logical assignment) |
| 1.6 | Conditionals: `if/else`, `switch`, ternary |
| 1.7 | Loops: `for`, `while`, `do..while`, `for..of`, `for..in`, `break/continue` |
| 1.8 | Functions, parameters, return, arrow functions |
| 1.9 | Scope (global/function/block), closures, `this` basics |
| 1.10 | Arrays & array methods (`map`, `filter`, `reduce`, `find`, `some`, `every`, `sort`) |
| 1.11 | Objects & object methods (`Object.keys/values/entries`, `structuredClone`) |
| 1.12 | Destructuring, spread, rest, template literals, other ES6+ features |
| 1.13 | Modules: CommonJS vs ES Modules, `import` / `export` |
| 1.14 | Error handling: `try/catch/finally`, custom errors, `throw` |
| 1.15 | Callbacks → Promises → async/await |
| 1.16 | Event loop, call stack, microtasks vs macrotasks |
| 1.17 | Map, Set, WeakMap, WeakSet |
| 1.18 | JSON handling, reading/writing files with `fs` |
| 1.19 | Classes, inheritance, `super`, static members, getters/setters |
| 1.20 | OOP pillars: encapsulation (incl. `#private`), abstraction, polymorphism |
| 1.R | **Revision + Mini Project:** CLI Todo/Expense app with async file I/O |

### Phase 1B – TypeScript (🟢🟡) → `02-typescript-fundamentals.md`
| Lesson | Topic |
|---|---|
| 2.1 | What & why TypeScript, compilation, `tsc`, `tsconfig.json` basics |
| 2.2 | Static typing, type annotations, type inference |
| 2.3 | Primitive & non-primitive types, `any` vs `unknown` vs `never`, `void` |
| 2.4 | Arrays, tuples, objects, optional & readonly properties |
| 2.5 | Interfaces vs type aliases |
| 2.6 | Union & intersection types, literal types |
| 2.7 | Enums vs `as const` objects (and why many teams prefer `as const`) |
| 2.8 | Functions: return types, optional/default params, overloads |
| 2.9 | Classes, access modifiers (`public/private/protected/readonly`), parameter properties |
| 2.10 | Abstract classes, inheritance, polymorphism, `implements` |
| 2.11 | Type narrowing & type guards (`typeof`, `instanceof`, `in`, custom `is` guards, discriminated unions) |
| 2.12 | Generics & generic constraints |
| 2.13 | Utility types: `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `ReturnType`, `Awaited` |
| 2.14 | `keyof`, `typeof`, indexed access types |
| 2.15 | Conditional types, mapped types, template literal types |
| 2.16 | `satisfies` operator, type assertions (`as`) and their dangers |
| 2.17 | Modules, declaration files (`.d.ts`), `@types/*` |
| 2.18 | `tsconfig.json` deep dive, strict mode flags, path aliases |
| 2.19 | Design patterns in TypeScript (preview of Phase 4) |
| 2.R | **Revision + Mini Project:** Typed Inventory Manager (classes + generics + async) |

### Phase 2 – Playwright Fundamentals (🟢) → `03-playwright-basics.md`
| Lesson | Topic |
|---|---|
| 3.1 | What is Playwright, architecture (client ↔ driver ↔ browser over CDP/WebSocket protocols) |
| 3.2 | Playwright vs Selenium vs Cypress |
| 3.3 | Installation (`npm init playwright@latest`), project anatomy, `playwright.config.ts` |
| 3.4 | Browser → BrowserContext → Page; Chromium, Firefox, WebKit; branded Chrome/Edge channels |
| 3.5 | Headless vs headed, UI Mode (`--ui`), VS Code extension |
| 3.6 | Locators: `getByRole`, `getByText`, `getByLabel`, `getByPlaceholder`, `getByAltText`, `getByTitle`, `getByTestId` |
| 3.7 | CSS & XPath (when to use, why last resort), locator chaining, `filter()`, `and()`, `or()`, `nth()` |
| 3.8 | Web-first assertions (`toBeVisible`, `toHaveText`, `toHaveURL`…), soft assertions, `expect.poll`, `toPass` |
| 3.9 | Auto-waiting & actionability checks (visible, stable, enabled, receives events) |
| 3.10 | Navigation & URL handling, `baseURL`, `waitForURL` |
| 3.11 | Actions: `click`, `fill`, `pressSequentially`, `check`, `uncheck`, `selectOption`, `hover` |
| 3.12 | Dropdowns, radio buttons, checkboxes (native & custom) |
| 3.13 | Tables & dynamic tables |
| 3.14 | Alerts & dialogs |
| 3.15 | Frames & iframes (`frameLocator`, `contentFrame`) |
| 3.16 | Multiple tabs/windows, popups |
| 3.17 | File uploads & downloads |
| 3.18 | Keyboard & mouse, drag and drop |
| 3.19 | Screenshots, scrolling |
| 3.20 | Shadow DOM (Playwright pierces open shadow roots automatically) |
| 3.21 | Network basics: `waitForResponse`, `waitForRequest` |
| 3.22 | Dynamic elements & flaky test basics |
| 3.R | **Revision + Practice Suite:** full UI suite against a practice app |

### Phase 3 – Playwright Advanced (🟡) → `04-playwright-advanced.md`
| Lesson | Topic |
|---|---|
| 4.1 | Test Runner architecture: workers, test files, collection, execution |
| 4.2 | `test`, `expect`, `test.describe`, `test.step` |
| 4.3 | Hooks: `beforeAll`, `beforeEach`, `afterEach`, `afterAll` (and worker vs test scope) |
| 4.4 | Built-in fixtures (`page`, `context`, `browser`, `request`, `browserName`, `testInfo`) |
| 4.5 | Custom fixtures, `test.extend`, fixture dependency injection, `mergeTests`, auto fixtures, worker fixtures, fixture options |
| 4.6 | Test isolation & BrowserContext management |
| 4.7 | Storage state, authentication reuse, setup projects, multiple user sessions |
| 4.8 | `APIRequestContext` – API testing basics |
| 4.9 | Network interception, `page.route`, mocking, HAR record/replay |
| 4.10 | Request & response validation, WebSockets (`page.routeWebSocket`) |
| 4.11 | Advanced downloads/uploads |
| 4.12 | Visual comparisons (`toHaveScreenshot`), ARIA snapshots (`toMatchAriaSnapshot`) |
| 4.13 | Accessibility testing (`@axe-core/playwright`) |
| 4.14 | Mobile emulation, devices, geolocation, permissions, locale, timezone, Clock API (`page.clock`) |
| 4.15 | Timeouts (test, expect, action, navigation, global) |
| 4.16 | Retries, annotations (`skip`, `fixme`, `fail`, `slow`), tags & filtering (`--grep`) |
| 4.17 | Projects config, project dependencies, global setup/teardown |
| 4.18 | Parallel execution, workers, shards, `fullyParallel`, serial mode (and why to avoid it) |
| 4.19 | Debugging: `--debug`, Inspector, Trace Viewer, UI Mode, `page.pause()` |
| 4.20 | Codegen (and why recorded code is a starting point, not a final test) |
| 4.21 | Reporters: built-in, custom reporter API, blob reports & merging |
| 4.22 | Component testing (experimental – awareness only) 🔵 |
| 4.23 | Execution optimization |
| 4.R | **Revision + Milestone M4** |

### Phase 4 – Framework Architecture & Design Patterns (🟡) → `05-framework-architecture.md`, `06-design-patterns.md`
POM · Page Factory (and why it doesn't fit Playwright) · Component Object Model · BasePage (and its pitfalls) · Base Test via fixtures · Base API Client · utilities · custom assertions (`expect.extend`) · custom fixtures · data factories & builders · Singleton · Factory · Strategy · Builder · Dependency Injection · SOLID · DRY/KISS/YAGNI · Separation of concerns · Layered architecture · Repository pattern (where appropriate) · Config & environment management · Logging architecture · Exception handling · Scalability, maintainability, extensibility.
**Each pattern: when to use AND when NOT to use.**

### Phase 5 – Enterprise Framework Development (🟡) → `07`–`11`
- **A. Multi-application:** Admin, Customer, Dynamic User portals; roles, permissions, tenants, environments; role-based execution
- **B. Authentication:** UI & API login, auth fixtures, storage state, per-role auth, dynamic sessions, token management, expiry & refresh handling, secure credentials
- **C. Project structure:** every folder explained (see Section 5 below)
- **D. Test data:** static, dynamic, Faker, factories, builders, unique data, dates with fixed baseline (2026-01-01), cleanup, API-generated data, parallel-safe & isolated data
- **E. API automation:** all HTTP verbs, headers, auth, params, payloads, schema validation (Zod/Ajv), API clients & fixtures, CRUD, chaining, hybrid UI+API, token/cookie extraction, negative testing
- **F. Reporting & logging:** HTML, Allure, custom reporters, screenshots/videos/traces, logs, API logs, history, flaky detection, failure categorization, env-wise reports

### Phase 6 – Advanced Automation Engineering (🟡) → `10-enterprise-framework.md` (advanced sections)
Locator strategy · flake prevention · smart waits · why `networkidle` is discouraged · race conditions · async ops · retries & failure analysis · test dependency management · parallel optimization · worker isolation · resource cleanup · memory · performance · cross-browser · responsive · a11y · visual regression · coverage strategy · smoke/sanity/regression/integration · risk-based testing · contract testing (Pact – awareness) · E2E strategy · test pyramid / testing trophy · suite organization.

### Phase 7 – CI/CD & DevOps (🟡🔵) → `12-ci-cd-and-docker.md`
Git fundamentals · branching strategies · PRs · GitHub Actions (primary) · Jenkins · Azure DevOps · pipeline architecture · env vars & secrets · triggers & schedules · parallel + sharding in CI · blob report merging · Docker fundamentals · Dockerfile · Docker Compose · official Playwright Docker images · CI reporting · notifications · artifacts · pipeline debugging · env-specific runs · release validation.

### Phase 8 – Database & Backend (🔵) → `13-database-integration.md`
SQL fundamentals · tables & relations · PK/FK · CRUD SQL · joins · DB validation · FE↔BE↔DB data flow · API vs DB relationship · database-independent automation · safe validation · env data management · **when DB access is appropriate vs API validation preferable.**

### Phase 9 – AI-Assisted Automation + Jira (🔵) → `14-ai-and-jira-integration.md`
AI test generation · requirements → scenarios · NL → Playwright · locator suggestions · failure analysis · self-healing concepts (and risks) · AI test data · execution analysis · AI reporting · Jira REST API · Jira MCP architecture · ticket reading · requirement extraction · test planning · linking tests to issues · execution & failure reporting · **Playwright MCP & Playwright's built-in test agents (planner/generator/healer)** · Agents: Jira Planner, Test Generator, Test Healer, Test Analyzer · MCP, tools, prompts, context, orchestration, security, **human approval gates**.

### Phase 10 – Real-World Project (🟡🔵) → `15-real-world-project.md`
Enterprise Property Management SaaS: Admin Portal, Customer Portal, Property Management, Building Directory, Visitor Management, Work Orders, Asset Management, News, Neighborhood, Inventory, User Management, Role & Permission Management. Built **incrementally**, one module at a time.

### Cross-cutting (throughout)
- `16-interview-preparation.md` – questions added after every lesson
- `17-practice-exercises.md` – exercise index
- `18-common-errors-and-solutions.md` – every real error we hit gets logged here

---

## 3. Milestones (practical checkpoints)

| ID | Milestone | Proof of completion |
|---|---|---|
| M1 | JS console apps | CLI Todo app with classes, async file I/O, error handling |
| M2 | TS mini app | Typed Inventory Manager compiles under `strict: true` with zero `any` |
| M3 | First UI suite | 15+ tests covering forms, tables, frames, tabs, uploads, dialogs |
| M4 | Advanced runner | Custom fixtures, auth via storage state, API tests, route mocking, 3 projects |
| M5 | Mini framework | POM + components + fixtures + env config + data factory |
| M6 | Enterprise framework | Admin + Customer apps, multi-role auth, hybrid UI+API tests |
| M7 | Reliability | Suite passes 10 runs in a row with `--repeat-each` and no retries |
| M8 | CI/CD | GitHub Actions with sharding, Docker, published HTML/Allure report |
| M9 | DB layer | Read-only validation helpers with safe cleanup strategy |
| M10 | AI workflow | Jira ticket → reviewed scenarios → generated test → human-approved PR |
| M11 | Portfolio | Complete Property Management framework + docs on GitHub |

---

## 4. Skills Checklist (self-assessment)

Mark `[x]` only when you can **explain it AND code it without looking**.

**JavaScript**
- [ ] Explain difference between `var`, `let`, `const`
- [ ] Use array methods (`map/filter/reduce`) fluently
- [ ] Explain closures with an example
- [ ] Convert callback code → Promise → async/await
- [ ] Explain the event loop (microtask vs macrotask)
- [ ] Write classes with inheritance and private fields

**TypeScript**
- [ ] Configure `tsconfig.json` with strict mode
- [ ] Choose between `interface` and `type` with reasoning
- [ ] Write generic functions/classes with constraints
- [ ] Use utility types and `keyof`/`typeof`
- [ ] Use narrowing and discriminated unions instead of `as`

**Playwright**
- [ ] Explain Browser vs Context vs Page
- [ ] Write role-based locators by default
- [ ] Explain auto-waiting and actionability
- [ ] Handle frames, tabs, dialogs, uploads, downloads
- [ ] Write custom fixtures (test and worker scope)
- [ ] Reuse auth via storage state for multiple roles
- [ ] Mock network and test APIs with `request`
- [ ] Debug using Trace Viewer and UI Mode

**Architecture**
- [ ] Design POM + Component model for a real app
- [ ] Justify every folder in the framework
- [ ] Apply SOLID without overengineering
- [ ] Build parallel-safe test data factories

**DevOps / Enterprise**
- [ ] Build GitHub Actions pipeline with shards and merged reports
- [ ] Run tests in the official Playwright Docker image
- [ ] Manage secrets safely
- [ ] Explain when to validate via DB vs API
- [ ] Design AI-assisted workflow with human approval gates

---

## 5. Target Enterprise Framework Architecture (what we will eventually build)

### 5.1 Layered view

```
┌──────────────────────────────────────────────────────────────┐
│  TESTS LAYER         tests/admin, tests/customer, tests/api  │  ← What to verify (business intent only)
├──────────────────────────────────────────────────────────────┤
│  FIXTURES LAYER      fixtures/*.ts (test.extend)             │  ← Wiring / DI: gives pages, clients, users, data
├──────────────────────────────────────────────────────────────┤
│  BUSINESS LAYER      pages/, components/, api/clients/       │  ← How to interact (UI & API abstractions)
├──────────────────────────────────────────────────────────────┤
│  DATA LAYER          factories/, builders/, test-data/,      │  ← What data to use
│                      models/ (types)                         │
├──────────────────────────────────────────────────────────────┤
│  CORE / UTILS        config/, utils/, logger, constants      │  ← Cross-cutting infrastructure
├──────────────────────────────────────────────────────────────┤
│  PLATFORM            Playwright Test Runner, Node.js, Docker,│
│                      CI (GitHub Actions), Reporters          │
└──────────────────────────────────────────────────────────────┘
```
**Rule:** Upper layers depend on lower layers, never the reverse. Tests never contain raw selectors; pages never contain assertions about business rules (with minor, agreed exceptions).

### 5.2 Folder structure (target)

```
property-mgmt-automation/
├── playwright.config.ts          # Projects, reporters, timeouts, env-driven baseURLs
├── package.json / tsconfig.json  # Scripts, deps, strict TS, path aliases
├── .env.example                  # Documented env vars (real .env is git-ignored)
├── config/                       # env loading + typed config (dev/qa/staging)
├── constants/                    # Routes, roles, timeouts, tags
├── types/ & models/              # Shared TS types, domain models (Property, WorkOrder…)
├── pages/
│   ├── admin/                    # Admin Portal page objects
│   ├── customer/                 # Customer Portal page objects
│   └── base/                     # Minimal shared base (if justified)
├── components/                   # Reusable UI parts: Table, Modal, Sidebar, DatePicker
├── api/
│   ├── clients/                  # BaseApiClient + PropertyClient, WorkOrderClient…
│   └── schemas/                  # Response schemas (Zod)
├── factories/                    # Faker-based data factories & builders
├── test-data/                    # Static JSON data (non-secret)
├── fixtures/                     # test.extend: pages, api clients, auth, data
├── auth/                         # Auth setup project + storage state files (git-ignored .auth/)
├── setup/ & teardown/            # Global setup/teardown, data seeding/cleanup
├── utils/ & helpers/             # Date utils (baseline 2026-01-01), logger, waits, string helpers
├── reporters/                    # Custom reporter(s)
├── tests/
│   ├── admin/  customer/  api/  hybrid/  smoke/
├── ai/                           # Agent prompts, Jira integration, MCP config
├── docker/ & .github/workflows/  # Containerization & CI
├── docs/                         # Framework documentation
└── test-results/ playwright-report/ allure-results/   # Generated (git-ignored)
```
Each folder will be introduced **only when we need it**, with the reason explained.

### 5.3 Execution flow

```
npx playwright test --project=admin-chromium
        │
        ▼
playwright.config.ts → loads config/env → resolves baseURL, projects
        │
        ▼
"setup" project (dependency) → auth/*.setup.ts → API/UI login per role → .auth/admin.json
        │
        ▼
Workers spawn (parallel) → each test gets fixtures:
   adminPage (storageState) → PropertyListPage → TableComponent
   apiClient (token)        → PropertyClient.create(factory.build())
        │
        ▼
Test: create via API → verify via UI → cleanup via API (fixture teardown)
        │
        ▼
Reporters: HTML + Allure + custom → artifacts (trace/video/screenshot on failure) → CI
```

---

## 6. How each lesson is taught

What → Why → Where → How (internals) → Syntax → Example → Real-world example → Common mistakes → Best practices → Interview questions → Practice task → Solution (on request) → Knowledge check.
