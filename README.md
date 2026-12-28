# Neumorphism CSS

A pure-CSS, token-driven neumorphic design system. 18 components, no JavaScript required.

**[See the live demo](https://mohammadalijf.github.io/neumorphism-css/)**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![CSS only](https://img.shields.io/badge/CSS%20only-no%20JS-blue)](#)

## Overview

Neumorphism CSS is a modern design system that brings the classic "neumorphism" aesthetic—soft, extruded clay-like surfaces with dual-tone shadows—into your web projects. Built entirely with CSS, it requires **no JavaScript** and **no dependencies**.

### Features

- **Pure CSS**: No JavaScript required for any component
- **Token-driven theming**: Every visual property derives from custom properties
- **Built-in dark mode**: `[data-theme='dark']` preset included
- **18 components**: Buttons, inputs, selects, pickers, checkboxes, radios, toggles, sliders, cards, badges, alerts, tabs, tables, tooltips, progress, sheets, dividers, and more
- **Responsive**: Mobile-first approach
- **Accessibility**: Proper ARIA patterns, keyboard navigation, focus rings
- **Lightweight**: ~68KB total (uncompressed)

## Installation

Download [`neumorphism.css`](https://github.com/mohammadalijf/neumorphism-css/releases/latest/download/neumorphism.css) from the latest release and link it from your page. Older versions are on the [releases page](https://github.com/mohammadalijf/neumorphism-css/releases).

### Build from source

You need [pnpm](https://pnpm.io) and the Node version in `.nvmrc`.

```bash
git clone https://github.com/mohammadalijf/neumorphism-css.git
cd neumorphism-css
pnpm install
pnpm build
```

This writes `neumorphism.css`, and a copy for `demo/index.html`.

## Basic Usage

Include the styles in your page and use the demo HTML as a template.

```html
<link rel="stylesheet" href="neumorphism.css">

<button class="neo-btn">Default</button>
<button class="neo-btn neo-btn--primary">Primary</button>
<input type="text" class="neo-input" placeholder="Type here...">
```

The [demo](https://mohammadalijf.github.io/neumorphism-css/) shows every component with HTML you can copy.

## Theming API

The library exposes a public token system that lets you re-theme the entire design system by overriding individual custom properties.

The page itself needs the clay color too, because the relief only works when components and page match:

```css
body {
  background: var(--neo-bg);
  color: var(--neo-text);
}
```

### Color Tokens

```css
:root {
  --neo-bg: #e4e8ef;       /* The clay. Light, shade and muted text derive from it. */
  --neo-text: #2c3444;
  --neo-primary: #4c57e0;
  --neo-success: #14773c;
  --neo-warning: #f2a93b;
  --neo-danger: #cf2b3a;
}
```

Derived from those, and overridable: `--neo-surface`, `--neo-knob`, `--neo-text-muted`, `--neo-border`, `--neo-focus`, and `--neo-on-primary` / `-success` / `-warning` / `-danger` (black or white, whichever reads better on the tone).

Override tokens on `:root`, or on the element that carries `data-theme`, so the derived values follow. For a dark clay, use the dark preset as the base.

### Light and Depth

The light comes from the top-left. Each component scales these to its own size.

```css
:root {
  --neo-elevation: 6px;   /* Shadow offset */
  --neo-blur: 14px;       /* Shadow blur */

  --neo-shadow-light: color-mix(in oklab, #fff 88%, var(--neo-bg));
  --neo-shadow-dark: color-mix(in oklab, #000 19%, var(--neo-bg));
  --neo-edge: rgb(255 255 255 / 0.65);   /* Thin highlight on raised rims */
  --neo-sheen: linear-gradient(145deg, rgb(255 255 255 / 0.4), rgb(0 0 0 / 0.025));
  --neo-gloss: linear-gradient(145deg, rgb(255 255 255 / 0.11), rgb(0 0 0 / 0.08));   /* Sheen on filled parts */
}
```

### Shape & Motion Tokens

```css
:root {
  --neo-radius: 14px;
  --neo-radius-sm: 8px;
  --neo-radius-lg: 26px;
  --neo-spacing: 1rem;

  --neo-duration: 200ms;
  --neo-easing: cubic-bezier(0.2, 0, 0, 1);
}
```

### Dark Mode Preset

Set `data-theme="dark"` on `<html>`, or on any part of the page (give that part `background: var(--neo-bg); color: var(--neo-text)`).

```html
<html data-theme="dark">
```


## Component Documentation

Each section of the [demo](https://mohammadalijf.github.io/neumorphism-css/) has the markup for its component.

### Components Included

1. **Buttons** (`button.scss`)
   - Variants: default, primary, success, warning, danger, outline, ghost, icon
   - Sizes: small, base, large
   - States: hover, focus, active, disabled

2. **Text Inputs** (`input.scss`)
   - Variants: default, error, success
   - Sizes: small, base, large
   - States: hover, focus, error, success, disabled

3. **Textareas** (`textarea.scss`)
   - Sizes: small, base, large
   - Same styling as input fields

4. **Selects** (`select.scss`)
   - Custom dropdown
   - Raised, with its own arrow
   - Styled option list in Chrome/Edge 135+ and Safari 27+; other browsers and touch devices use the system list
   - Sizes: small, base, large

5. **Pickers** (`picker.scss`)
   - Searchable: `neo-picker` around an `<input list>`; the browser filters while you type
   - Styled: a `<details>` with a list of radio inputs, group headings, a second line per option and a "nothing found" row
   - Sizes: small, base, large
   - The closed field shows the choice in Chrome/Edge 131+, Firefox 143+ and Safari 18.4+; older browsers show it only in the open list
   - The list also works without the `<details>`, with states from `aria-selected`, `aria-disabled` and `data-active`
   - Limits:
     - The dropdown of a `<datalist>` is drawn by the browser. CSS can't restyle it
     - CSS can't filter the styled list by typed text. An app that wants search and styling together brings its own code
     - A `<details>` doesn't close by itself after a choice, a press outside or Escape. Press the field again

6. **Checkboxes** (`checkbox.scss`)
   - Custom state (checked, unchecked, indeterminate)
   - HTML has no attribute for indeterminate: the look is there for apps that set it from their own code
   - Support for group selection

7. **Radio Buttons** (`radio.scss`)
   - Group selection
   - Custom radio buttons

8. **Toggle Switches** (`toggle.scss`)
   - Smooth slide toggle
   - Can be used with forms or labels

9. **Range Sliders** (`slider.scss`)
   - Custom track and thumb
   - Support for disabled state
   - `neo-slider--fill` fills the track up to the knob. Chrome/Edge 115+ and Safari 26+; Firefox always fills it, and older browsers leave the track empty
   - Or set the fill yourself with `--neo-value` (0-100). It does not follow the knob

10. **Cards** (`card.scss`)
    - Header, body, footer sections
    - Optional badge

11. **Badges** (`badge.scss`)
    - Variants: default, primary, success, warning, danger
    - Sizes: small, base, large

12. **Alerts** (`alert.scss`)
    - Variants: primary, success, warning, danger
    - Title and message

13. **Tabs** (`tabs.scss`)
    - Up to 8 panels; markup in the demo
    - Pill style or underline style
    - Driven by radio inputs inside the tab labels (pure CSS)

14. **Tables** (`table.scss`)
    - Flat rows in one raised container that scrolls sideways when narrow
    - Sizes: small, base
    - Optional sticky header, group headings, empty state, numeric columns
    - Rows show as selected from a checked checkbox or `aria-selected="true"`
    - Sort arrows from `aria-sort`; the sorting itself is up to your server
    - `neo-table--stack` turns rows into two-line entries on phones

15. **Tooltips** (`tooltip.scss`)
    - Hover/focus tooltip
    - Can be positioned on top, bottom, left, right

16. **Progress Bars** (`progress.scss`)
    - Native `<progress>`
    - Animated when it has no `value`

17. **Sheets** (`sheet.scss`)
    - Panel that docks to an edge, for editing or reviewing without leaving the page
    - Variants: side (from the right), bottom (phones)
    - The body scrolls, the header and footer stay. These parts also work in a panel of your own
    - As a `<dialog>`, opened with `command="show-modal"`: blocks the page behind it. Chrome 135+, Firefox 144+, Safari 26.2+
    - As an element with `popover`, opened with `popovertarget`: does **not** block the page behind it. Chrome 114+, Firefox 125+, Safari 17+
    - Slides in and out. Firefox and Safari close it at once, without the slide
    - Give it a name with `aria-labelledby`, and a popover also `role="dialog"`
    - To clear the home indicator on phones, the page needs `viewport-fit=cover` in its viewport meta tag

18. **Dividers** (`divider.scss`)
    - A groove pressed into the clay, drawn from the shadow tokens
    - Variants: `neo-divider--vertical` stands up in toolbars and rows; `neo-divider--label` puts a short text such as "or" between two grooves
    - CSS and HTML only. An `<hr>` is announced as a separator; the label variant is a plain `<div>`, so screen readers read its text

## Accessibility

Each component is designed with accessibility in mind:

- ARIA patterns for complex components (Tabs, Toggle, etc.)
- `aria-haspopup`, `role="dialog"`, `aria-checked`, etc.
- In Safari, Tab skips buttons, links and checkboxes unless the visitor turns that on (Settings > Advanced > "Press Tab to highlight each item on a webpage"). Option+Tab always reaches them. This applies to every website
- Screen readers may skip tooltip text: repeat it on the trigger with `aria-description`
- Visual focus rings on `:focus-visible` for keyboard navigation
- Semantic HTML and form controls
- Proper color contrasts

## Browser Support

| Browser | Minimum version |
|---------|----------------|
| Chrome  | 111+           |
| Firefox | 121+          |
| Safari  | 16.2+         |
| Edge    | 111+          |

## License

MIT License - see [LICENSE](LICENSE) file for details.