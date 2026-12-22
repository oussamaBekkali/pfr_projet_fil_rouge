# UI kit — BorrowLoop

> Proposed visual foundation for mockups. Validate colors and components with users before treating them as final.

## Visual direction

A useful, calm interface centered on trust: the catalog should make tools and their condition immediately understandable. Avoid decoration that competes with availability and safety information.

## Proposed colors

| Role | Color | Use |
|---|---|---|
| Primary | `#245B4A` | Main actions and active navigation. |
| Dark primary | `#173F34` | Hover states and emphasized headings. |
| Accent | `#D88A3D` | Non-critical highlights. |
| Background | `#F6F7F4` | General page background. |
| Surface | `#FFFFFF` | Cards, forms, and panels. |
| Text | `#202823` | Body text and headings. |
| Secondary text | `#5D6A62` | Help text and metadata. |
| Success | `#28734D` | Available, approved, resolved. |
| Warning | `#9A5B00` | Pending, due soon, attention. |
| Error | `#A63838` | Declined, validation error, suspended. |

Color must not be the only way to communicate status: include a text label and, when needed, an icon with an accessible name.

## Typography and spacing

- Use a readable sans-serif font with system fonts as fallbacks.
- Hierarchy: page title, section title, card title, body text, metadata.
- Use a consistent spacing scale based on multiples of 4 or 8 pixels.
- Limit long-text line width for comfortable reading.

## Components

- **Tool card:** photo or fallback image, name, category, condition, next availability, and action.
- **Status badge:** readable text for available, pending, approved, overdue, archived, or hidden.
- **Form:** visible label, optional help, field-associated error, and preserved values after validation errors.
- **Destructive confirmation:** explain the impact before permanent deletion.
- **History item:** date, author, and description, clearly distinguishing reports from official maintenance.
- **Navigation:** links to catalog, dashboard, and personal tools; admin actions depend on role.

## Accessibility and responsive design

- Full keyboard navigation and visible focus.
- Contrast aligned with WCAG 2.2 AA recommendations.
- Explicit form labels and meaningful image alternatives.
- Comfortable interactive target sizes.
- Usable on phones, tablets, and desktops.
- No interaction available only on hover.
