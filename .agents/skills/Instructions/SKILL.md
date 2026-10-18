---
name: Instructions
description: Operational standards, Git/GitHub commit protocol, and project-wide mandates for the davidabe.dev portfolio. Every agent and workflow MUST follow these rules.
---

# Owner Instructions & Operational Standards

This skill documents every explicit instruction, Git standard, and workflow directive
mandated by the project owner (`David Abe`) for the **davidabe.dev** portfolio codebase.

Any AI agent, developer, or automation working on this repository **MUST** adhere to these rules.

---

## 1. Git & Version Control Protocol

### 1.1 Individual & Descriptive Commits Per Task
* **Never** create a single monolithic commit with `git add .`.
* Every distinct unit of work — bug fix, feature, refactor, copy change — gets its
  own isolated, descriptive commit.
* Group only tightly related files (e.g. a new component + its import in another file).

### 1.2 Semantic Commit Messages
Use standard semantic prefixes:
| Prefix | When |
|---|---|
| `feat(...)` | New features, views, components, or user-facing capabilities |
| `fix(...)` | Bug fixes, layout corrections, logic fixes |
| `refactor(...)` | Code restructuring without changing behavior |
| `chore(...)` | Dependency updates, tooling, config, cleanup |
| `build(...)` | Build system, `.gitignore`, bundling |
| `docs(...)` | Documentation, README, comments |
| `style(...)` | Visual/CSS-only changes |

Message must summarize **what was done** and **what changed**:
* ✅ `fix(contact): update stale Resend comment to reflect verified domain`
* ✅ `refactor(ui): extract SettingsIcon into shared component`
* ❌ `update files`

### 1.3 Verification Before Push
1. `git status` — verify clean working directory.
2. `git log -n <count> --oneline` — inspect commit history.
3. `git push origin main` — push only once all commits are cleanly staged.

### 1.4 Deploy After Push
After pushing, **always** run `npx vercel --prod --yes` to deploy to production.
Wait for the build to complete and verify the production URL.

---

## 2. Gitignore Rules

### Strictly Ignored
* `node_modules/` — dependencies (install via `npm install`)
* `.env`, `.env.*` — secrets and API keys
* `/dist` — build output
* `.vercel/` — Vercel CLI state
* `/coverage` — test coverage reports

### Explicitly Tracked
* `.agents/` — agent skills and instructions. **MUST** be committed to version control.
* `api/` — Vercel serverless functions.
* `public/` — static assets (favicons, CV, OG image, robots.txt, sitemap.xml).

---

## 3. Project Identity

| Key | Value |
|---|---|
| **Domain** | `www.davidabe.dev` |
| **Owner** | David Abe |
| **Email** | `davidabe600@gmail.com` |
| **GitHub** | `DTA563` |
| **Hosting** | Vercel |
| **Domain registrar** | Name.com |
| **Email service** | Resend (`hello@davidabe.dev`, verified domain) |

---

## 4. Summary Checklist for Every Operation

Before delivering any work, ensure:

- [ ] Are commits broken down individually per task with tailored semantic messages?
- [ ] Are secret files (`.env`) excluded from Git?
- [ ] Are `.agents/` customizations preserved in Git?
- [ ] Was the work pushed to GitHub?
- [ ] Was `npx vercel --prod --yes` run to deploy after push?
