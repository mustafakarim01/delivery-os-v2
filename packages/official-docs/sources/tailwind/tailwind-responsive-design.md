---
source_id: tailwind-responsive-design
source_url: "https://tailwindcss.com/docs/responsive-design"
fetched_at: 2026-07-15T12:05:09.867Z
fetch_method: http
relevance: "Breakpoint and responsive layout standards for desktop/mobile review"
---

## Fetched public source

# Responsive design

Using responsive utility variants to build adaptive user interfaces.

v 4.3 ⌘K Ctrl K Docs Blog Showcase Partners Plus Core concepts Responsive design Documentation Components Templates UI Kit Playground Course New Community Getting started Installation Editor setup Compatibility Upgrade guide Core concepts Styling with utility classes Hover, focus, and other states Responsive design Dark mode Theme variables Colors Adding custom styles Detecting classes in source files Functions and directives Base styles Preflight Layout aspect-ratio columns break-after break-before break-inside box-decoration-break box-sizing display float clear isolation object-fit object-position overflow overscroll-behavior position top / right / bottom / left visibility z-index Flexbox & Grid flex-basis flex-direction flex-wrap flex flex-grow flex-shrink order grid-template-columns grid-column grid-template-rows grid-row grid-auto-flow grid-auto-columns grid-auto-rows gap justify-content justify-items justify-self align-content align-items align-self place-content place-items place-self Spacing padding margin Sizing width min-width max-width height min-height max-height inline-size min-inline-size max-inline-size block-size min-block-size max-block-size Typography font-family font-size font-smoothing font-style font-weight font-stretch font-variant-numeric font-feature-settings letter-spacing line-clamp line-height list-style-image list-style-position list-style-type text-align color text-decoration-line text-decoration-color text-decoration-style text-decoration-thickness text-underline-offset text-transform text-overflow text-wrap text-indent tab-size vertical-align white-space word-break overflow-wrap hyphens content Backgrounds background-attachment background-clip background-color background-image background-origin background-position background-repeat background-size Borders border-radius border-width border-color border-style outline-width outline-color outline-style outline-offset Effects box-shadow text-shadow opacity mix-blend-mode background-blend-mode mask-clip mask-composite mask-image mask-mode mask-origin mask-position mask-repeat mask-size mask-type Filters filter blur brightness contrast drop-shadow grayscale hue-rotate invert saturate sepia backdrop-filter blur brightness contrast grayscale hue-rotate invert opacity saturate sepia Tables border-collapse border-spacing table-layout caption-side Transitions & Animation transition-property transition-behavior transition-duration transition-timing-function transition-delay animation Transforms backface-visibility perspective perspective-origin rotate scale skew transform transform-origin transform-style translate zoom Interactivity accent-color appearance caret-color color-scheme cursor field-sizing pointer-events resize scroll-behavior scrollbar-color scrollbar-width scrollbar-gutter scroll-margin scroll-padding scroll-snap-align scroll-snap-stop scroll-snap-type touch-action user-select will-change SVG fill stroke stroke-width Accessibility forced-color-adjust Core concepts

Every utility class in Tailwind can be applied conditionally at different breakpoints, which makes it a piece of cake to build complex responsive interfaces without ever leaving your HTML.

&#x3C; meta name = "viewport" content = "width=device-width, initial-scale=1.0" /> Then to add a utility but only have it take effect at a certain breakpoint, all you need to do is prefix the utility with the breakpoint name, followed by the : character:

&#x3C;!-- Width of 16 by default, 32 on medium screens, and 48 on large screens --> &#x3C; img class = "w-16 md:w-32 lg:w-48 " src = "..." /> There are five breakpoints by default, inspired by common device resolutions:

## Delivery OS interpretation

Phase 06 `tailwind_responsive` requires responsive layout per Tailwind docs when the stack uses Tailwind.
