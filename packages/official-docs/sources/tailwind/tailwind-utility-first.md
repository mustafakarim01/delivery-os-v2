---
source_id: tailwind-utility-first
source_url: "https://tailwindcss.com/docs/utility-first"
fetched_at: 2026-07-15T12:04:43.446Z
relevance: "Utility-first styling foundation for prototype and production UI"
title: "tailwind-utility-first"
---
## Fetched public source

# Styling with utility classes - Core concepts - Tailwind CSS

Building complex components from a constrained set of primitive utilities.

v 4.3 ⌘K Ctrl K Docs Blog Showcase Partners Plus Core concepts Styling with utility classes Documentation Components Templates UI Kit Playground Course New Community Getting started Installation Editor setup Compatibility Upgrade guide Core concepts Styling with utility classes Hover, focus, and other states Responsive design Dark mode Theme variables Colors Adding custom styles Detecting classes in source files Functions and directives Base styles Preflight Layout aspect-ratio columns break-after break-before break-inside box-decoration-break box-sizing display float clear isolation object-fit object-position overflow overscroll-behavior position top / right / bottom / left visibility z-index Flexbox &amp; Grid flex-basis flex-direction flex-wrap flex flex-grow flex-shrink order grid-template-columns grid-column grid-template-rows grid-row grid-auto-flow grid-auto-columns grid-auto-rows gap justify-content justify-items justify-self align-content align-items align-self place-content place-items place-self Spacing padding margin Sizing width min-width max-width height min-height max-height inline-size min-inline-size max-inline-size block-size min-block-size max-block-size Typography font-family font-size font-smoothing font-style font-weight font-stretch font-variant-numeric font-feature-settings letter-spacing line-clamp line-height list-style-image list-style-position list-style-type text-align color text-decoration-line text-decoration-color text-decoration-style text-decoration-thickness text-underline-offset text-transform text-overflow text-wrap text-indent tab-size vertical-align white-space word-break overflow-wrap hyphens content Backgrounds background-attachment background-clip background-color background-image background-origin background-position background-repeat background-size Borders border-radius border-width border-color border-style outline-width outline-color outline-style outline-offset Effects box-shadow text-shadow opacity mix-blend-mode background-blend-mode mask-clip mask-composite mask-image mask-mode mask-origin mask-position mask-repeat mask-size mask-type Filters filter blur brightness contrast drop-shadow grayscale hue-rotate invert saturate sepia backdrop-filter blur brightness contrast grayscale hue-rotate invert opacity saturate sepia Tables border-collapse border-spacing table-layout caption-side Transitions &amp; Animation transition-property transition-behavior transition-duration transition-timing-function transition-delay animation Transforms backface-visibility perspective perspective-origin rotate scale skew transform transform-origin transform-style translate zoom Interactivity accent-color appearance caret-color color-scheme cursor field-sizing pointer-events resize scroll-behavior scrollbar-color scrollbar-width scrollbar-gutter scroll-margin scroll-padding scroll-snap-align scroll-snap-stop scroll-snap-type touch-action user-select will-change SVG fill stroke stroke-width Accessibility forced-color-adjust Core concepts

Building complex components from a constrained set of primitive utilities.

You style things with Tailwind by combining many single-purpose presentational classes (utility classes) directly in your markup:

&#x3C; div class = "mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10" > &#x3C; img class = "size-12 shrink-0" src = "/img/logo.svg" alt = "ChitChat Logo" /> &#x3C; div > &#x3C; div class = "text-xl font-medium text-black dark:text-white" > ChitChat &#x3C;/ div > &#x3C; p class = "text-gray-500 dark:text-gray-400" > You have a new message! &#x3C;/ p > &#x3C;/ div > &#x3C;/ div > For example, in the UI above we&#x27;ve used:

Styling things this way contradicts a lot of traditional best practices, but once you try it you&#x27;ll quickly notice some really important benefits:

## Delivery OS interpretation

Utility-first styling foundation for prototype and production UI
