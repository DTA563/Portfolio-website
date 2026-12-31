---
name: portfolio-content
description: Source of truth for all factual claims, copy, project descriptions, roles, certifications, and biographical data displayed on davidabe.dev. All content changes must be verified against this document to prevent fabrication.
---

# Portfolio Content — Source of Truth

This skill is the **canonical reference** for all factual content displayed on
davidabe.dev. Any agent modifying copy, descriptions, roles, or technical claims
**MUST** verify against this document.

> **Rule:** Never fabricate statistics, performance figures, user counts, or
> claims like "production-grade", "scalable", or "robust". Private work (Vero,
> Abode, Meridian) must stay private: no repo links, no live links, no real-data
> screenshots, and no mention of pay or equity.
>
> **SEO Sync Rule:** When a project, job or skill is added or changed on the
> site, update `seo/crawl-content.html` and the JSON-LD in `index.html` in the
> same commit.

---

## 1. Owner Bio

| Field | Value |
|---|---|
| Name | David Abe |
| Title | Full-Stack Engineer · Backend-Focused |
| Location | FCT Abuja, Nigeria |
| University | Babcock University, B.Sc Computer Science |
| Graduation | Graduated July 2026 · Second Class Honours (Upper Division) |
| Email | davidabe600@gmail.com |
| GitHub | github.com/DTA563 |
| LinkedIn | linkedin.com/in/abe-david-303175318/ |
| Summary | Full-stack software engineer with a backend focus in JavaScript and TypeScript (Node.js, NestJS, React) on PostgreSQL and MySQL; building NexTech Solutions, co-founding Revertii, and developing apps for Livingstone Insurance Brokers. |

---

## 2. Active Projects (`/projects`)

### SmartBallot (`smart-ballot.ts`)
| Field | Value |
|---|---|
| Date | March 2026 |
| Role | Team Lead · Backend Lead · Database Architect · Project Manager |
| Type | Team Project (public repo: `github.com/DTA563/online-voting-system`) |
| Stack | React.js, TypeScript, Node.js, Express.js, MySQL, Socket.io |
| Key engineering | Anonymized `votes` schema (no `user_id` column), `UNIQUE (user_id, election_id)` + InnoDB transactions, hourly timestamp bucketing, 3-tier RBAC with JWT DB validation, Socket.io live turnout |

### Vero (`vero-lending.ts`) — Private
| Field | Value |
|---|---|
| Date | Sep 2026 – Present |
| Role | Sole developer · IT Support at Livingstone Insurance Brokers |
| Status | `private · in testing` (no public link) |
| Stack | NestJS, Prisma, PostgreSQL, React 19, Tailwind CSS, Playwright |
| Key engineering | 15% interest cap + reducing-balance schedules, idempotent weekly penalty job (`(loan, charge date)` unique constraint), dual-sided payment confirmation with admin dispute flagging, append-only trust-score history, loan terms snapshot, password reset / early payoff / CSV export / notifications / clearance certificate, pluggable Paystack/mock lookup, Playwright E2E tests |

### Abode (`abode-booking.ts`) — Private
| Field | Value |
|---|---|
| Date | Sep – Oct 2026 |
| Role | Sole developer · IT Support at Livingstone Insurance Brokers |
| Status | `private · in testing` (no public link) |
| Stack | NestJS, Prisma, PostgreSQL, React 19, Playwright |
| Key engineering | Three roles (agent, client, admin), admin property verification, transactional overlap checks (do NOT claim concurrency-safe or double-booking-proof), uploaded payment confirmation reviewed by admins, multi-step search fallback, cancellations/disputes/reviews, Playwright E2E tests |

### Revertii (`revertii.ts`) — Live
| Field | Value |
|---|---|
| Date | Jul 2026 – Present |
| Role | Co-founder · Full-Stack Software Engineer (built with co-founder) |
| Status | `live` (`https://revertii.app`) |
| Stack | Next.js, React 19, TypeScript, Supabase, Resend, Playwright |
| David's part | Scheduled renewal reminder & monthly digest emails, browser push notifications, free-trial tracking & renewal calendar, CSV import wizard & duplicate subscription, PWA install flow (iOS/Android), Playwright E2E tests |

### NexTech Solutions (`nextech-portal.ts`) — Live
| Field | Value |
|---|---|
| Date | Oct 2026 – Present |
| Role | Full-Stack Developer (backend and admin portal) |
| Status | `live` (`https://nextech.net.ng`) |
| Stack | Node.js, Express 5, MongoDB, React 19, Sanity CMS, Vitest |
| Key engineering | Express 5 + MongoDB backend (lead capture, admin 2FA, RBAC, audit logs + retention job, email retries), honeypot + Cloudflare Turnstile + rate limiting, React `/portal` admin UI, Sanity CMS integration for published articles/case studies/products, Vitest + Supertest API tests |

### Meridian (`meridian-engine.ts`) — Private
| Field | Value |
|---|---|
| Date | 2026 |
| Role | Co-builder (with Revertii co-founder) |
| Status | `private · in development` (no public link) |
| Stack | Python, MetaTrader 5 |
| Key engineering | Rule-based strategies (multi-timeframe trend following, cointegrated pairs with Kalman-filter hedge ratio, breakouts, carry), one-change ablation backtests, in-sample/out-of-sample 3-fold splits + bootstrap CIs, plain verdicts (mostly inconclusive so far), logged deviations from research plan, cached features (~90 variants), UTC broker-time fix. **Never** publish profit, win-rate, return figures, thresholds, or entry/exit rules. |

---

## 3. Open Source (`/open-source`)

No stars, downloads, ratings, user counts, competitor comparisons, code-signing claims, or AI-built claims. Demos are scripted illustrations only.

### faultline (`faultline.rs`) — Open source
| Field | Value |
|---|---|
| Date | Dec 2026 |
| Role | Sole developer · Rust proxy, fault injectors, terminal UI and packaging |
| Status | `open source` (`github.com/DTA563/faultline`, `crates.io/crates/faultline-proxy`, MIT or Apache-2.0) |
| Stack | Rust, hyper, rustls, ratatui, Docker, Prometheus |
| Key engineering | HTTP/1.1, HTTPS, HTTP/2 without TLS (gRPC trailers) & WebSockets; six fault types; seeded ChaCha8 replay (`--seed`); method/path/header/query/JSON body matching; control API & hot reload; TUI; Prometheus metrics & JSON events; Docker/crates.io/Homebrew/prebuilt installs |

### Tattle (`tattle.rs`) — Open source
| Field | Value |
|---|---|
| Date | Dec 2026 |
| Role | Sole developer · Rust tracing engine, per-system hooks, CLI and release pipeline |
| Status | `open source` (`github.com/DTA563/Tattle`, `github.com/DTA563/Tattle/releases`, MIT) |
| Stack | Rust, ptrace, seccomp-bpf, SARIF, GitHub Actions |
| Key engineering | File/network/write/process tracing with strict mode; process ancestry attribution; per-OS tracers (Linux ptrace + seccomp-bpf, Windows import-table hook DLL, macOS interpose library); DNS/TLS hostname mapping; npm/pip/uv/Cargo presets, baseline & interactive mode; JSON/SARIF & GitHub Action; no telemetry (checksums, SBOM, attestations); Homebrew & Scoop |

### Benchpress (`benchpress.py`) — Open source
| Field | Value |
|---|---|
| Date | Dec 2026 |
| Role | Sole developer · Python CLI, providers, cache, assertions and packaging |
| Status | `open source` (`github.com/DTA563/Benchpress`, `pypi.org/project/benchpress-ai/`, MIT) |
| Stack | Python, Typer, httpx, SQLite, GitHub Actions |
| Key engineering | YAML/TOML suites (`init`/`run`); 11 check types; local SQLite response cache; Git-tracked golden baselines & diffs; parallel multi-model runs; direct HTTP for OpenAI, Anthropic, Gemini, Ollama & OpenAI-compatible APIs; JSON output & GitHub Actions summaries; PyPI (`pip`/`uv`) |

### Tidemark (`tidemark.rs`) — Live on Microsoft Store
| Field | Value |
|---|---|
| Date | Dec 2026 |
| Role | Sole developer · Rust backend, React UI and Store packaging |
| Status | `live on Microsoft Store` (`apps.microsoft.com/detail/9plldzl4zlj3`), `open source` (`github.com/DTA563/Tidemark`) |
| Stack | Rust, Tauri, React 19, TypeScript, SQLite, Playwright |
| Key engineering | Private commit memory sampler in Rust with Theil–Sen trend detection, tray-only runtime (React window created on open and destroyed on close), noise filtering (foreground work, GC spikes, indexing, sleep/resume), multi-process grouping, quiet-hours/fullscreen pause & snooze, local-only SQLite (1–90 days retention, CSV export, wipe), standard-user execution, screen-reader chart summaries & reduced-motion support, Rust unit / Vitest / Playwright tests, CI & MSIX packaging |

### Ligature (`ligature.rs`) — Live on Microsoft Store
| Field | Value |
|---|---|
| Date | Dec 2026 |
| Role | Sole developer · Rust input engine, React UI and Store packaging |
| Status | `live on Microsoft Store` (`apps.microsoft.com/detail/9p03099j79qc`), `open source` (`github.com/DTA563/Ligature`) |
| Stack | Rust, Tauri, React 19, TypeScript, Windows API, SQLite |
| Key engineering | Fail-open out-of-process Windows keyboard hook + `SendInput` corrections, RAM-only 32-character buffer (no disk/log persistence, no network activity), auto-pause in password fields/admin windows/terminals/IDEs/password managers/RDP/fullscreen/IMEs, Backspace undo with word learning + `Ctrl+Alt+P` pause, Nigerian English & Pidgin word lists, standard-user execution, privacy audit test & dependency checks, Rust unit/property tests, CI & MSIX packaging |

---

## 4. Archived Projects (`/archive`)

- **SIWES Portal (`siwes-portal.ts`):** June 2025 · Sole Developer (`github.com/DTA563/SiwesRepo3`) — HTML/CSS, JavaScript, Node.js, MySQL.
- **LandScale Backend (`landscale-api.ts`):** Nov 2025 – Jan 2026 · Backend Developer Intern (private codebase) — NestJS, TypeScript, PostgreSQL, 15+ unit tests.

---

## 5. Technical Skills

| Category | Skills |
|---|---|
| Backend & Infrastructure | Node.js / Express, NestJS (modules, guards, DI), REST APIs, JWT and role-based access, HTTP/2, WebSockets & Socket.io |
| Databases | PostgreSQL / Prisma, MySQL (InnoDB) / SQLite / MongoDB, Schema design |
| Languages & Frontend | TypeScript / JavaScript, React / Next.js / Tailwind CSS, Rust · Python · Java · SQL, Desktop & Systems: Tauri · Win32 API · MSIX · ptrace / seccomp-bpf |
| Tools & Deployment | Git / GitHub / GitHub Actions, Docker / Prometheus / SARIF, Playwright / Vitest, Supabase · Sanity CMS · Vercel · Render |

---

## 6. Certifications (ordered as displayed)

| Name | Platform | Status |
|---|---|---|
| Graduate Member (GMCPN) | Computer Professionals Registration Council of Nigeria | Completed |
| SQL Fundamentals | New Horizons | Completed |
| Database Administration | New Horizons | Completed |
| Hands-On Java Training | New Horizons | Completed |
| IT Systems Fundamentals | New Horizons | Completed |
| Responsive Web Design | freeCodeCamp | Completed |

---

## 7. Education

| Field | Value |
|---|---|
| Institution | Babcock University · Ogun, Nigeria |
| Degree | B.Sc Computer Science |
| Graduated | July 2026 · Second Class Honours (Upper Division) |
| Key coursework | Database Management Systems, Principles of Software Engineering, Web Design & Development |

---

## 8. Terminal Commands & Easter Eggs

Supported commands:
`help`, `about`, `projects`, `skills`, `experience`, `education`, `contact`,
`settings`, `email`, `open <file>`, `ls`, `whoami`, `theme <name>`, `clear`

Easter eggs:
- `sudo rm -rf /` → fake system crash + restore animation
- `matrix` → Matrix-style binary output
- `theme <name>` → live theme switching via CLI
