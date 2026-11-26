---
name: portfolio-design-system
description: Enforce the GitHub Dark IDE design language, color tokens, typography, responsive patterns, and accessibility standards for davidabe.dev.
---

# Portfolio Design System — GitHub Dark IDE

This skill defines the visual language, color tokens, typography, and accessibility
rules for the davidabe.dev portfolio. The site mimics a VS Code IDE with a GitHub Dark
color scheme.

---

## 1. Color Tokens (GitHub Dark Base)

These are the core colors used across all components. Always reference these
rather than inventing new hex values.

### Backgrounds
| Token | Hex | Usage |
|---|---|---|
| `bg-page` | `#010409` | Deepest background (code blocks, terminal) |
| `bg-app` | `#0d1117` | Main app background, body |
| `bg-surface` | `#161b22` | Cards, panels, summary boxes |
| `bg-elevated` | `#21262d` | Buttons, hover states, inputs |

### Text
| Token | Hex | Usage |
|---|---|---|
| `text-primary` | `#e6edf3` | Headings, primary content |
| `text-secondary` | `#c9d1d9` | Body text, descriptions |
| `text-muted` | `#8b949e` | Metadata, timestamps, subtitles |
| `text-faint` | `#6e7681` | Section headers, line numbers, labels |
| `text-dimmest` | `#484f58` | Placeholders, disabled text |

### Borders
| Token | Hex | Usage |
|---|---|---|
| `border-default` | `#30363d` | Card borders, dividers, inputs |
| `border-accent-blue` | `#1f6feb` | Active tab, focused input |
| `border-accent-blue-muted` | `#1f6feb/40` | Focus ring, muted accent border |

### Accent Colors (for syntax highlighting / semantic meaning)
| Token | Hex | Usage |
|---|---|---|
| `accent-blue` | `#58a6ff` | Links, active states, info |
| `accent-green` | `#3fb950` | Success, terminal prompt, `const` keyword |
| `accent-orange` | `#ffa657` | Warnings, highlights, settings icon |
| `accent-purple` | `#bc8cff` | Purple accents, SIWES project |
| `accent-red` | `#ff7b72` | Errors, destructive actions |

### Chip Variants (defined in `Chip.jsx`)
| Variant | Background | Border | Text |
|---|---|---|---|
| `default` | `#21262d` | `#30363d` | `#8b949e` |
| `blue` | `#1f3a5f` | `#1f6feb` | `#58a6ff` |
| `green` | `#1b3a2d` | `#2ea043` | `#3fb950` |
| `purple` | `#2d1f5e` | `#8b5cf6` | `#bc8cff` |
| `orange` | `#3d2712` | `#d29922` | `#ffa657` |

---

## 2. Typography

| Element | Font | Size | Weight |
|---|---|---|---|
| Headings | System `font-bold` | `text-2xl` / `md:text-3xl` | 700 |
| Body | System | `text-sm` (14px) | 400 |
| Monospace | `font-mono` | Varies | 400–600 |
| Section labels | `font-mono uppercase tracking-widest` | `11px` | 400 |
| Status bar | `font-mono` | `9px` | 400 |
| Metadata | `font-mono` | `10–11px` | 400 |

- All monospace text uses Tailwind's `font-mono` stack.
- Section headers follow the pattern: `## SECTION_NAME` in muted mono text.
- Tab labels use file extensions (`.md`, `.ts`, `.json`) to reinforce the IDE metaphor.

---

## 3. Spacing & Layout

| Pattern | Value |
|---|---|
| View vertical rhythm | `space-y-7` or `space-y-8` |
| Card padding | `p-5` |
| Card border radius | `rounded-lg` (8px) |
| Content max width | `max-w-2xl mx-auto` |
| Content padding | `p-4 sm:p-6 md:p-8 lg:p-10` |
| Chip gap | `gap-2` |
| Bullet point spacing | `space-y-3` inside card |

---

## 4. Accessibility Rules

### Color is never the only differentiator
- Status feedback uses icon + text + color (e.g. `CheckCircle` + "Message sent!" + green).
- Error states use `AlertCircle` icon + red text + descriptive message.

### Focus & keyboard
- All inputs have visible `focus:border-[#1f6feb] focus:ring-1` states.
- Sidebar, mobile drawer, tab bar, and action buttons have visible `focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]` states; collapsible folders declare `aria-expanded`.
- `TabBar` uses `role="tablist"`, `role="tab"`, and separate sibling close buttons (plus middle-click close) with no nested interactive controls.
- `MobileDrawer` and the profile photo lightbox declare `role="dialog"` / `aria-modal="true"` and close on `Escape`.
- Contact form inputs link `<label htmlFor>` to matching `id`s and include a one-click email copy button.
- Terminal accepts keyboard input (`ArrowUp`/`ArrowDown` history, `Tab` autocomplete, `Ctrl+\`` toggle); Ctrl+Enter submits the contact form.

### Screen readers
- Honeypot field has `aria-hidden="true"` and `tabIndex="-1"`.
- VoteDiagram SVG has `role="img"` and `aria-label`.
- All images have descriptive `alt` text.

### Motion
- `useTypingAnimation.js` and `index.css` respect `prefers-reduced-motion: reduce`.

---

## 5. Anti-Patterns — DO NOT

- ❌ Use colors not in the token table above without explicit approval.
- ❌ Duplicate SVG components across files (use shared `src/ui/` imports).
- ❌ Use `TypeScript` in labels — the project uses JavaScript (`.jsx`).
- ❌ Add inline `style` objects when Tailwind classes exist for the property.
- ❌ Use `sleep()` or arbitrary timeouts in animations — use CSS transitions.
- ❌ Break the IDE metaphor with non-code-editor visual patterns.
