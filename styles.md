# Design & Style Guide (`styles.md`) — Nepal Tech Policy Guide

## 1. Core Color Palette
The entire visual identity is anchored in the three colors of the Nepali flag, extended only with neutral tonal tints for surface layering and high-contrast accessibility.

| Token | Hex | Role |
|---|---|---|
| `--color-crimson` | `#DC143C` | Primary accent, active indicators, urgent/cyber alerts, Nepal identity bar |
| `--color-crimson-soft` | `#FDF2F4` | Tonal surface for policy highlights, alerts, and active tags |
| `--color-blue` | `#003893` | Primary brand, headings, primary action buttons, links |
| `--color-blue-deep` | `#002664` | Hover/active state for blue actions & deep hero surfaces |
| `--color-blue-soft` | `#F0F4FA` | Tonal surface for cards, navigation pills, and section alternation |
| `--color-white` | `#FFFFFF` | Primary page canvas & text on dark/blue/crimson surfaces |
| `--color-surface` | `#F7F9FC` | Secondary page/section background for border-less separation |
| `--color-ink` | `#0F172A` | Primary body copy (WCAG AAA contrast on `#FFFFFF`) |
| `--color-ink-muted` | `#475569` | Secondary metadata (WCAG AA+ contrast on `#FFFFFF`) |

## 2. Border-less & Shadow-less Rule
- **Zero Borders**: Never use `border`, `border-width`, `border-color`, or `divide-*` utilities on cards, inputs, tables, or containers.
- **Zero Shadows**: Never use `box-shadow`, `drop-shadow`, or elevation shadows.
- **How Hierarchy Works**:
  1. **Tonal Surface Layering**: Place `#F7F9FC` or `#F0F4FA` cards on `#FFFFFF` canvases (or `#FFFFFF` cards on `#F7F9FC` sections).
  2. **Generous Whitespace**: Minimum `24px`–`32px` internal card padding and `48px`–`72px` section spacing.
  3. **Typographic Scale**: Bold weight contrasts (`700`–`800` headings in `#003893` vs `400` body in `#0F172A`).
  4. **Accent Bars (Solid Fills, Not Borders)**: Optional solid `4px` left/top accent blocks using `#DC143C` or `#003893` pseudo-elements or flex blocks where needed—never CSS `border`.
  5. **Keyboard Focus Exception**: For WCAG 2.1 AA+ keyboard accessibility, `:focus-visible` uses `outline: 3px solid #DC143C; outline-offset: 3px;` (outline is not a layout border and only appears on keyboard focus).

## 3. Typography
- **Primary Font**: **Poppins** (`next/font/google`, weights `400`, `500`, `600`, `700`, self-hosted at build time for zero runtime external requests and strict CSP compliance).
- **Base Scale**: `16px` (`1rem`), line-height `1.65`.
- **Accessibility Scaling**:
  - `data-text-size="normal"`: `100%`
  - `data-text-size="large"`: `115%`
  - `data-text-size="xlarge"`: `130%`

## 4. Accessibility Modes & On-Demand Modal
- **Floating Trigger**: Bottom-right fixed button (`54px × 54px`, `#003893` with `#DC143C` hover/focus). Accessibility options are hidden by default.
- **Modal Layout**: Opens on click with `role="dialog"` and `aria-modal="true"`, placing all interactive controls neatly at the bottom of the modal.
- **High Contrast (`data-contrast="high"`)**: Deepens `#FFFFFF` / `#000000` / `#002664` / `#B00E2F` contrast ratios to exceed 7:1 (WCAG AAA).
- **Clear Spacing (`data-spacing="wide"`)**: Increases `letter-spacing: 0.03em`, `word-spacing: 0.08em`, and `line-height: 1.85` for readability.
- **Reduced Motion (`data-motion="reduced"`)**: Disables all CSS transitions and smooth scrolling.
