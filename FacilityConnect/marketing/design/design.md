# Design System Document

## 1. Overview & Creative North Star

### The Creative North Star: "The Digital Architect"

This design system is built on the principle of **The Digital Architect**. We are not merely building interfaces; we are designing structured, high-precision environments. The goal is to move beyond the generic "SaaS template" by embracing a sophisticated, editorial-first approach that balances high-tech precision with human-centric breathing room.

To achieve this, the design system utilizes **intentional asymmetry** and **tonal depth**. Rather than relying on rigid grids and boxy constraints, we use overlapping elements, varying typography scales, and a "layering" philosophy that feels like a physical, premium workspace. We prioritize the "Space between the notes"—using the generous spacing scale to allow content to command authority.

---

## 2. Colors

The color palette is anchored by a deep, intellectual purple and a sophisticated range of architectural grays.

### The Palette

* **Primary (`#3300ca`):** The core of our identity. Use this for high-impact brand moments.
* **Primary Container (`#4C33E1`):** A vibrant, tech-forward variant. Use this for main CTAs and interaction states.
* **Surface Tiers:** Use the `surface_container` range (`lowest` to `highest`) to define hierarchy.

### The "No-Line" Rule

**Explicit Instruction:** Traditional 1px solid borders are strictly prohibited for sectioning. We define boundaries through background color shifts. For example, a section using `surface_container_low` should sit directly against a `surface` background. This creates a "clean-cut" aesthetic that feels modern and expensive.

### Surface Hierarchy & Nesting

Treat the UI as a series of physical layers. Use nesting to imply importance:

1. **Base:** `surface` (#fbf9f8)
2. **Sectioning:** `surface_container_low` (#f5f3f3)
3. **Interactive Elements/Cards:** `surface_container_lowest` (#ffffff)

### The "Glass & Gradient" Rule

To add visual "soul," use **Glassmorphism** for floating elements (e.g., navigation bars or overlays). Apply a semi-transparent `surface` color with a `backdrop-blur` of 20px. For hero backgrounds or primary buttons, utilize a subtle linear gradient from `primary` to `primary_container` at a 135-degree angle to provide a sense of movement and professional polish.

---

## 3. Typography

This system uses a high-contrast pairing: **Manrope** for high-impact display and **Inter** for functional precision.

* **Display & Headlines (Manrope):** These are our "Editorial Voice." Use `display-lg` and `headline-lg` with generous tracking (-0.02em) to create an authoritative, tech-forward look.
* **Titles & Body (Inter):** These are our "Functional Voice." Inter provides maximum legibility for complex technical data.
* **Hierarchy as Identity:** Use `headline-lg` (2rem) in close proximity to `body-md` (0.875rem). This extreme jump in scale creates the high-end editorial feel found in premium journals and luxury tech sites.

---

## 4. Elevation & Depth

We avoid the "floating in a void" look of standard material design. Depth is achieved through **Tonal Layering**.

### The Layering Principle

Depth is created by stacking surface tokens. A `surface_container_highest` element resting on a `surface_container` base provides all the visual separation required.

### Ambient Shadows

If an element *must* float (e.g., a modal or a floating action button), use **Ambient Shadows**.

* **Shadow Specs:** Large blur (32px to 64px), low opacity (4%–8%).
* **Color:** Tint the shadow with `on_surface` (#1b1c1c) rather than using pure black to maintain a soft, natural appearance.

### The "Ghost Border" Fallback

If accessibility requirements demand a border, use a **Ghost Border**. Apply the `outline_variant` token at a 15% opacity. It should be felt, not seen.

---

## 5. Components

### Buttons

* **Primary:** High-pill shape (rounding: `full`). Use the Primary-to-Primary Container gradient. High-contrast `on_primary` (white) text.
* **Secondary:** Ghost style. No background, `outline_variant` (at 20% opacity) border, and `primary` text.
* **Padding:** Use `spacing-3` (1rem) vertical and `spacing-6` (2rem) horizontal for a "weighted" feel.

### Cards

* **Styling:** Use `roundedness-xl` (1.5rem).
* **Separation:** Forbid dividers. Separate content inside cards using `spacing-4` (1.4rem) of vertical whitespace or a subtle background shift to `surface_container_high`.

### Input Fields

* **Style:** Minimalist. No bottom line or heavy border. Use `surface_container_low` as a background fill with `roundedness-md`.
* **Focus State:** Transition the background to `surface_container_highest` and apply a 1px `primary` ghost border (20% opacity).

### Chips

* **Selection Chips:** Use `secondary_container` for the active state and `surface_container_high` for inactive. Rounding: `full`.

### Signature Component: The "Architect Stat"

For data-heavy sections (as seen in the reference), use `display-sm` for the metric and `label-md` for the descriptor. Wrap this in a `surface_container_lowest` card with a 4% `primary` tint to make the data feel premium and "collected."

---

## 6. Do's and Don'ts

### Do:

* **Do** use asymmetrical margins. If a text block is centered, let the accompanying image bleed off the edge of the screen to create a sense of scale.
* **Do** use `spacing-16` (5.5rem) or `spacing-20` (7rem) between major sections to emphasize the professional "breathing room."
* **Do** use the `primary_fixed_dim` token for subtle icons or accents that need to feel "branded" but not distracting.

### Don't:

* **Don't** use 1px dividers to separate list items. Use `spacing-2.5` of whitespace or a slight tonal shift in the background of every other item.
* **Don't** use standard "Drop Shadows." If an element doesn't feel separated enough, increase the contrast between the surface tokens instead.
* **Don't** crowd the corners. With `roundedness-xl` (1.5rem), ensure your internal content padding is at least `spacing-5` (1.7rem) to avoid "visual pinching."
