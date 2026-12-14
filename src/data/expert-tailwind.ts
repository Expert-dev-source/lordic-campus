import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

/**
 * Tailwind CSS full course, taught against Tailwind 3.4 (the version this
 * platform runs: PostCSS, tailwind.config.ts, content globs over src).
 * Tailwind 4 differences are flagged honestly where they matter: CSS-first
 * @theme config, bg-linear-to-r naming, and the important modifier moving
 * to the end of the class. Utility names and habits taught here carry over.
 */

export const TAILWIND_LESSONS: AcademicLesson[] = [
  {
    "id": "tailwind-1",
    "courseId": "tailwind",
    "module": 1,
    "title": "The utility-first mindset and honest setup: CDN versus a real build",
    "outcome": "Explain utility-first CSS, set Tailwind 3.4 up with Vite or PostCSS, and state exactly when the Play CDN is and is not acceptable.",
    "minutes": 55,
    "lesson": "Tailwind gives you small single-purpose classes such as p-4, bg-emerald-700 and rounded-xl, and you compose a design by combining them in the HTML instead of inventing a new class name for every element. The build tool scans your source files for class names and generates only the CSS those classes need. The Play CDN compiles in the browser and is for quick experiments only, never production. This course teaches Tailwind 3.4, the version this platform itself runs.",
    "example": "class=\"rounded-xl bg-emerald-700 px-4 py-2 font-semibold text-white\" decodes as: rounded corners, deep green background, 1rem horizontal and 0.5rem vertical padding, semibold white text. No custom CSS file was written.",
    "task": "Predict first: write what each class in the example does before running it. Then set up a Vite project with Tailwind 3.4, or use the Play CDN in one throwaway HTML file, and rebuild the button both ways.",
    "questions": [
      {
        "prompt": "What does the Play CDN do, and where does it belong?",
        "options": [
          "It compiles utilities in the visitor browser; experiments only, not production",
          "It is the fastest production option",
          "It downloads the whole framework CSS once",
          "It only works offline"
        ],
        "answer": 0,
        "why": "The Play CDN runs a compiler in the browser on every load. Tailwind documents it for development and prototyping, not production."
      },
      {
        "prompt": "In a Vite plus Tailwind 3.4 setup, which file tells Tailwind where to look for class names?",
        "options": [
          "index.html",
          "tailwind.config.js, in its content array",
          "package.json scripts",
          "vite.config.js only"
        ],
        "answer": 1,
        "why": "The content array in tailwind.config.js lists the files Tailwind scans for class candidates."
      },
      {
        "prompt": "You write class=\"p-2 p-6\" on one element. What decides the padding?",
        "options": [
          "The last class in the HTML attribute",
          "The first class in the HTML attribute",
          "The order of the rules in the generated stylesheet, so never rely on it",
          "The browser adds them together"
        ],
        "answer": 2,
        "why": "Both classes have equal specificity, so generated stylesheet order wins, not attribute order. Remove one instead of guessing."
      }
    ],
    "terms": [
      "Utility-first",
      "Play CDN",
      "PostCSS",
      "content array",
      "Preflight",
      "Generated CSS"
    ]
  },
  {
    "id": "tailwind-2",
    "courseId": "tailwind",
    "module": 2,
    "title": "Spacing and sizing: the 4px scale",
    "outcome": "Use padding, margin, gap, width, height and max-width utilities from the spacing scale, and predict sizes in rem and pixels.",
    "minutes": 55,
    "lesson": "Tailwind spacing follows one scale where each step is 0.25rem, so p-4 is 1rem or 16px at the default root size. Padding pushes inside the box, margin pushes outside, gap spaces flex and grid children, and sizing utilities such as w-full, max-w-md and h-11 control dimensions. The scale has gaps: there is no p-13 or p-15 by default, and inventing steps fails silently.",
    "example": "p-4 equals 16px, px-6 equals 24px left and right, mt-2 equals 8px above, gap-4 puts 16px between children, and max-w-md caps width at 28rem, which is 448px.",
    "task": "Predict every size in pixels first, then build a price card using p-6, mt-4, gap-3 and max-w-sm, and measure it in DevTools against your predictions.",
    "questions": [
      {
        "prompt": "At a 16px root font size, what is p-6?",
        "options": [
          "6px",
          "12px",
          "24px",
          "96px"
        ],
        "answer": 2,
        "why": "Each spacing step is 0.25rem, so 6 steps are 1.5rem, which is 24px."
      },
      {
        "prompt": "Which class does not exist in the default Tailwind 3.4 spacing scale?",
        "options": [
          "p-3.5",
          "p-13",
          "p-14",
          "p-px"
        ],
        "answer": 1,
        "why": "The scale jumps from 12 to 14. p-13 generates nothing unless you extend the theme."
      },
      {
        "prompt": "To centre a block with a set max width horizontally, you use:",
        "options": [
          "text-center",
          "mx-auto with a width or max-w class",
          "items-center alone",
          "m-center"
        ],
        "answer": 1,
        "why": "mx-auto sets auto left and right margins, which split leftover space evenly around a sized block."
      }
    ],
    "terms": [
      "Spacing scale",
      "Padding",
      "Margin",
      "gap",
      "max-w",
      "rem",
      "Arbitrary value"
    ]
  },
  {
    "id": "tailwind-3",
    "courseId": "tailwind",
    "module": 3,
    "title": "Colour and typography utilities",
    "outcome": "Apply the colour palette with opacity modifiers and gradients, and set a readable type scale with size, weight, leading and tracking.",
    "minutes": 55,
    "lesson": "Colour utilities follow the pattern property, colour, shade: bg-emerald-700, text-slate-900, border-slate-200. Shades run 50 to 950, and a slash adds opacity, as in bg-black/50. Typography pairs a size with a built-in line height: text-base is 1rem, text-lg is 1.125rem and text-4xl is 2.25rem, while font-semibold, leading-relaxed and tracking-tight refine weight, line spacing and letter spacing. Contrast still rules: pretty colour that fails 4.5 to 1 is broken colour.",
    "example": "text-slate-900 on bg-white measures about 17.9 to 1, white on bg-emerald-700 about 5.5 to 1 and passes AA, while white on bg-emerald-500 is only about 2.5 to 1 and fails for body text.",
    "task": "Predict pass or fail for three colour pairs before checking, then style a menu with a slate text hierarchy, one emerald accent and a text-3xl heading.",
    "questions": [
      {
        "prompt": "In bg-emerald-700/80, what does /80 mean?",
        "options": [
          "80px",
          "80 percent opacity",
          "Shade 80",
          "80 percent width"
        ],
        "answer": 1,
        "why": "The slash modifier sets the colour opacity, here 80 percent."
      },
      {
        "prompt": "Which class makes text bold?",
        "options": [
          "text-bold",
          "font-bold",
          "bold-text",
          "text-weight-bold"
        ],
        "answer": 1,
        "why": "Weight lives under font-: font-medium, font-semibold, font-bold. text-bold does not exist."
      },
      {
        "prompt": "text-lg sets font size and also:",
        "options": [
          "Colour",
          "A default line height",
          "Letter spacing",
          "Font family"
        ],
        "answer": 1,
        "why": "Each text size utility ships a paired line height, which leading- classes can override."
      }
    ],
    "terms": [
      "Palette shade",
      "Opacity modifier",
      "Gradient",
      "Type scale",
      "leading",
      "tracking",
      "Contrast"
    ]
  },
  {
    "id": "tailwind-4",
    "courseId": "tailwind",
    "module": 4,
    "title": "Flexbox utilities",
    "outcome": "Lay out rows and columns with flex direction, wrapping, alignment, gap and flexible sizing, decoding each utility.",
    "minutes": 60,
    "lesson": "Flex utilities map directly to CSS flexbox: flex turns a container on, flex-col stacks vertically, justify-between spreads items along the main axis, items-center aligns across it, and gap spaces children evenly. Items grow with flex-1, refuse to shrink with shrink-0, and push siblings away with ml-auto. The classic header, nav bar, button row and card footer are all one flex container with three or four classes.",
    "example": "flex items-center justify-between puts a logo left and links right, vertically centred. Add gap-4 for spacing and flex-wrap so items flow onto a second line on a narrow phone.",
    "task": "Predict the layout at 360px before running it, then build a header and a fare row that wrap cleanly, checking your prediction at phone width.",
    "questions": [
      {
        "prompt": "In a flex flex-col container, items-center aligns children:",
        "options": [
          "Vertically",
          "Horizontally",
          "Diagonally",
          "Not at all"
        ],
        "answer": 1,
        "why": "Column direction makes the main axis vertical, so the cross axis, controlled by items-center, is horizontal."
      },
      {
        "prompt": "flex-1 on two siblings makes them:",
        "options": [
          "Each 1px wide",
          "Share leftover space equally",
          "Stack vertically",
          "Fixed width"
        ],
        "answer": 1,
        "why": "flex-1 means grow 1, shrink 1, basis 0 percent, so leftover space splits evenly."
      },
      {
        "prompt": "An avatar keeps getting squashed in a flex row. The fix is:",
        "options": [
          "w-full",
          "shrink-0",
          "flex-wrap",
          "order-first"
        ],
        "answer": 1,
        "why": "shrink-0 forbids shrinking, so the avatar keeps its size and text absorbs the squeeze."
      }
    ],
    "terms": [
      "flex",
      "justify-between",
      "items-center",
      "flex-1",
      "shrink-0",
      "flex-wrap",
      "order"
    ]
  },
  {
    "id": "tailwind-5",
    "courseId": "tailwind",
    "module": 5,
    "title": "Grid utilities",
    "outcome": "Build two-dimensional layouts with grid columns, spans, gaps and auto-fit patterns, and choose grid versus flex deliberately.",
    "minutes": 60,
    "lesson": "Grid controls rows and columns together: grid turns it on, grid-cols-3 makes three equal columns, gap-4 spaces tracks, and col-span-2 stretches an item across two columns. Responsive prefixes change column counts per breakpoint, and an arbitrary auto-fit template makes a card wall that adapts with no media query at all. Flex flows in one direction; grid aligns in two, which is why dashboards and galleries are grid.",
    "example": "grid grid-cols-2 gap-4 md:grid-cols-4 shows two columns on a phone and four from 768px up. Predict the column count at 360px, 800px and 1280px before running it.",
    "task": "Build a six-card campus services wall: one column on phones, two on small screens, three on medium, predicting each breakpoint first.",
    "questions": [
      {
        "prompt": "grid-cols-3 creates:",
        "options": [
          "Three rows",
          "Three equal columns",
          "A 3px gap",
          "Three items maximum"
        ],
        "answer": 1,
        "why": "grid-cols-N sets N equal 1fr column tracks; items flow into further rows automatically."
      },
      {
        "prompt": "In a 12-column grid, a sidebar with col-span-3 beside main content uses main col-span of:",
        "options": [
          "col-span-3",
          "col-span-6",
          "col-span-9",
          "col-span-full"
        ],
        "answer": 2,
        "why": "3 plus 9 equals 12, so the pair fills one row exactly."
      },
      {
        "prompt": "grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gives you:",
        "options": [
          "Fixed 180px columns that overflow",
          "As many at-least-180px columns as fit, stretching to fill",
          "One column always",
          "A syntax error"
        ],
        "answer": 1,
        "why": "auto-fit with minmax creates responsive columns from container width alone. Underscores replace spaces in arbitrary values."
      }
    ],
    "terms": [
      "grid-cols",
      "col-span",
      "grid-rows",
      "place-items-center",
      "auto-fit",
      "minmax",
      "Tracks"
    ]
  },
  {
    "id": "tailwind-6",
    "courseId": "tailwind",
    "module": 6,
    "title": "Responsive design: breakpoints and container",
    "outcome": "Design mobile first with breakpoint prefixes, max-width containers and fluid sizing that works between breakpoints.",
    "minutes": 60,
    "lesson": "Unprefixed utilities apply at every width and form your mobile design. Prefixes add rules from a minimum width upward: sm at 640px, md at 768px, lg at 1024px, xl at 1280px and 2xl at 1536px. So md:grid-cols-3 means three columns from 768px up, not on medium phones. A centred container, mx-auto with max-w-7xl and px-4, keeps content readable on huge screens and off the edges on small ones.",
    "example": "text-3xl md:text-5xl is a 30px heading on phones growing to 48px from 768px. hidden md:flex hides a nav on phones and shows it as flex on wider screens.",
    "task": "Predict a header at 360px, 768px and 1280px in writing, then build it mobile first and score your predictions at each width.",
    "questions": [
      {
        "prompt": "md: utilities apply when the viewport is:",
        "options": [
          "Exactly 768px",
          "768px or wider",
          "768px or narrower",
          "A medium phone only"
        ],
        "answer": 1,
        "why": "Breakpoint prefixes are min-width queries. md: means 768px and up, including desktops."
      },
      {
        "prompt": "The container class alone does not centre content because:",
        "options": [
          "It needs JavaScript",
          "It sets max-width per breakpoint but no auto margins or padding",
          "It only works on desktop",
          "It is deprecated"
        ],
        "answer": 1,
        "why": "container sets breakpoint max-widths. Add mx-auto to centre and px-4 for side padding, or configure it in the theme."
      },
      {
        "prompt": "Mobile-first base styles should target:",
        "options": [
          "The largest monitor",
          "Print",
          "The small phone screen, enhanced upward",
          "Tablets only"
        ],
        "answer": 2,
        "why": "Base utilities serve phones; sm, md and lg prefixes layer on wider layouts."
      }
    ],
    "terms": [
      "Breakpoint",
      "Mobile first",
      "container",
      "max-w-7xl",
      "hidden md:flex",
      "Fluid type"
    ]
  },
  {
    "id": "tailwind-7",
    "courseId": "tailwind",
    "module": 7,
    "title": "States: hover, focus, group and peer",
    "outcome": "Style hover, focus, active and disabled states, and react to parents and siblings with group and peer variants.",
    "minutes": 60,
    "lesson": "Variant prefixes apply utilities under a condition: hover: on mouse over, focus: when focused, focus-visible: for keyboard focus, active: while pressed and disabled: when disabled. group on a parent lets children react with group-hover:, and peer on an input lets following siblings react with peer-checked: or peer-focus:. Stack them with breakpoints, as in md:hover:, reading conditions left to right.",
    "example": "A card with class group and a title with group-hover:text-emerald-700 turns its title green when any part of the card is hovered. A checkbox with class peer and a label after it with peer-checked:font-semibold bolds when ticked.",
    "task": "Predict each state change before touching the mouse or keyboard, then build a hoverable card and a peer-styled checkbox and test with mouse, touch and Tab key.",
    "questions": [
      {
        "prompt": "For group-hover: to work, the group class must be on:",
        "options": [
          "The same element",
          "An ancestor of the styled element",
          "A following sibling",
          "The body only"
        ],
        "answer": 1,
        "why": "group marks an ancestor; descendants with group-hover: react when that ancestor is hovered."
      },
      {
        "prompt": "peer-checked: styles an element when:",
        "options": [
          "Any checkbox on the page is checked",
          "A preceding sibling with class peer is checked",
          "Its parent is checked",
          "It is checked itself"
        ],
        "answer": 1,
        "why": "peer works through the general sibling selector, so the peer input must come before the styled element."
      },
      {
        "prompt": "focus-visible: differs from focus: because it mainly triggers for:",
        "options": [
          "Mouse clicks",
          "Keyboard-style focus",
          "Touch taps",
          "Page load"
        ],
        "answer": 1,
        "why": "Browsers match focus-visible for keyboard focus, so rings appear for Tab users without flashing on mouse clicks."
      }
    ],
    "terms": [
      "hover",
      "focus-visible",
      "group-hover",
      "peer-checked",
      "disabled",
      "Stacked variants"
    ]
  },
  {
    "id": "tailwind-8",
    "courseId": "tailwind",
    "module": 8,
    "title": "Dark mode",
    "outcome": "Add dark: variants with the media or class strategy, toggle themes without a flash, and keep contrast in both modes.",
    "minutes": 55,
    "lesson": "Every colour utility can take a dark: variant, as in bg-white dark:bg-slate-900. By default in Tailwind 3.4, dark: follows the operating system through prefers-color-scheme. Setting darkMode to class in the config instead lets a toggle add a dark class to the html element, which you persist and apply before first paint to avoid a flash. Dark mode is a second design pass: surfaces, borders, muted text and shadows all need dark partners.",
    "example": "class=\"bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100\" is white with near-black text normally, and near-black with near-white text in dark mode. Predict both before toggling.",
    "task": "Convert a card, page background and muted text to paired light and dark classes, toggle your system theme, and check contrast in both modes.",
    "questions": [
      {
        "prompt": "With no config change in Tailwind 3.4, dark: variants follow:",
        "options": [
          "A dark class on html",
          "The operating system colour scheme",
          "The time of day",
          "A cookie"
        ],
        "answer": 1,
        "why": "The default dark mode strategy is media, using prefers-color-scheme."
      },
      {
        "prompt": "To control dark mode with a toggle button in Tailwind 3.4, you set:",
        "options": [
          "darkMode: 'class' in tailwind.config.js",
          "A meta tag only",
          "dark: on the body",
          "Nothing, it is automatic"
        ],
        "answer": 0,
        "why": "The class strategy makes dark: variants respond to a dark class on an ancestor, usually html."
      },
      {
        "prompt": "A common dark mode bug is:",
        "options": [
          "Text too large",
          "Forgetting dark partners for borders and muted text, leaving them glaring or invisible",
          "Too much padding",
          "Images loading"
        ],
        "answer": 1,
        "why": "Surfaces get remembered; borders, secondary text and placeholders get forgotten."
      }
    ],
    "terms": [
      "dark variant",
      "prefers-color-scheme",
      "Class strategy",
      "Theme toggle",
      "Colour scheme"
    ]
  },
  {
    "id": "tailwind-9",
    "courseId": "tailwind",
    "module": 9,
    "title": "Forms, buttons and cards",
    "outcome": "Build accessible form fields, button variants and cards with consistent spacing, states and touch targets.",
    "minutes": 60,
    "lesson": "Real interfaces are mostly forms, buttons and cards. A good field pairs a visible label with an input using rounded-lg, border, px-3, py-2 and a focus ring. Buttons share a base shape with colour variants for primary, secondary and danger, a 44px minimum height and honest disabled states. Cards combine surface, border, radius, padding and shadow, with divide-y for list rows inside. Consistency comes from reusing the same class recipe, not from new inventions per screen.",
    "example": "An input recipe: w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30. Decode it before typing it.",
    "task": "Build a registration form with name, email and password fields, one primary and one secondary button, then Tab through it checking focus visibility.",
    "questions": [
      {
        "prompt": "placeholder:text-slate-400 styles:",
        "options": [
          "The label",
          "The placeholder hint text inside the input",
          "The border",
          "Selected text"
        ],
        "answer": 1,
        "why": "The placeholder: variant targets the placeholder pseudo-element."
      },
      {
        "prompt": "A comfortable minimum button height class is:",
        "options": [
          "h-6",
          "h-8",
          "h-11",
          "h-20"
        ],
        "answer": 2,
        "why": "h-11 is 2.75rem, which is 44px, a reliable touch target."
      },
      {
        "prompt": "Replacing a focus outline safely means:",
        "options": [
          "outline-none alone",
          "outline-none plus a visible ring on focus",
          "Removing tabindex",
          "Hiding the element"
        ],
        "answer": 1,
        "why": "focus:outline-none must be paired with focus:ring-2 or similar so keyboard focus stays visible."
      }
    ],
    "terms": [
      "Label",
      "Focus ring",
      "placeholder variant",
      "accent colour",
      "divide-y",
      "Card",
      "Touch target"
    ]
  },
  {
    "id": "tailwind-10",
    "courseId": "tailwind",
    "module": 10,
    "title": "Transitions, transforms and animation",
    "outcome": "Add purposeful motion with transition, transform and animate utilities while respecting reduced-motion preferences.",
    "minutes": 55,
    "lesson": "transition animates changes between states, duration- and ease- control timing, and transform utilities such as scale-105, rotate-45 and -translate-y-1 move elements without disturbing layout. Built-in animations cover animate-spin for loaders, animate-pulse for skeletons, animate-ping for badges and animate-bounce for hints. Motion must respect users: motion-reduce: variants calm or remove animation for people who request it.",
    "example": "transition hover:-translate-y-1 hover:shadow-md lifts a card smoothly on hover. Predict what happens without transition: the same lift, but snapping instantly.",
    "task": "Add a hover lift to a card, a spinner to a loading button and a pulse skeleton, then enable reduced motion in DevTools and check all three calm down.",
    "questions": [
      {
        "prompt": "Which properties are cheapest to animate?",
        "options": [
          "width and margin",
          "transform and opacity",
          "top and left",
          "padding and border"
        ],
        "answer": 1,
        "why": "Transform and opacity composite without layout recalculation, so they stay smooth."
      },
      {
        "prompt": "animate-pulse is mainly used for:",
        "options": [
          "Error messages",
          "Loading skeleton placeholders",
          "Buttons",
          "Headings"
        ],
        "answer": 1,
        "why": "A gentle opacity pulse signals content is loading in skeleton screens."
      },
      {
        "prompt": "motion-reduce:animate-none applies when:",
        "options": [
          "The battery is low",
          "The user system requests reduced motion",
          "The screen is small",
          "Dark mode is on"
        ],
        "answer": 1,
        "why": "It matches the prefers-reduced-motion setting from the operating system."
      }
    ],
    "terms": [
      "transition",
      "duration",
      "ease",
      "scale",
      "translate",
      "animate-spin",
      "Reduced motion"
    ]
  },
  {
    "id": "tailwind-11",
    "courseId": "tailwind",
    "module": 11,
    "title": "Custom theme: config and CSS variables",
    "outcome": "Extend the Tailwind theme with brand colours, fonts and shadows, and drive them with CSS variables that keep opacity modifiers working.",
    "minutes": 60,
    "lesson": "tailwind.config.js is where a project teaches Tailwind its brand. theme.extend adds colours, fonts, shadows and spacing without deleting the defaults, while writing theme.colors directly replaces the whole palette. This platform extends with ink, gold and paper colours, so classes like bg-ink-900 and text-gold-600 exist here. CSS variables can back theme colours so one value change rethemes the site, using the rgb with alpha-value pattern so opacity modifiers keep working.",
    "example": "extend colors with brand shades makes bg-brand-600, text-brand-700 and ring-brand-600/30 all available. Predict which of those work if you replace theme.colors instead of extending.",
    "task": "Add a brand colour scale and a display font to a project config, rebuild, and use bg-brand-600 with an opacity modifier to prove it compiled.",
    "questions": [
      {
        "prompt": "theme.extend.colors versus theme.colors: the difference is:",
        "options": [
          "No difference",
          "extend adds to the default palette; theme.colors replaces it entirely",
          "extend is for dark mode only",
          "theme.colors is deprecated"
        ],
        "answer": 1,
        "why": "Replacing theme.colors deletes slate, emerald and every default. extend keeps them and adds yours."
      },
      {
        "prompt": "For opacity modifiers like bg-brand-600/50 to work with a CSS variable colour, the variable should hold:",
        "options": [
          "A full hex value only",
          "Raw RGB channels used as rgb(var(--brand) / <alpha-value>)",
          "A colour name",
          "Nothing, variables cannot do opacity"
        ],
        "answer": 1,
        "why": "Storing channels lets Tailwind inject the alpha value where the modifier asks for it."
      },
      {
        "prompt": "After editing tailwind.config.js in a running dev server, you should:",
        "options": [
          "Nothing, it never applies",
          "Expect a rebuild or restart so new utilities generate",
          "Clear the browser cache only",
          "Rename your classes"
        ],
        "answer": 1,
        "why": "Config changes require the build to rerun; most dev servers handle it, some need a restart."
      }
    ],
    "terms": [
      "theme.extend",
      "Brand palette",
      "fontFamily",
      "CSS variables",
      "alpha-value",
      "Design tokens"
    ]
  },
  {
    "id": "tailwind-12",
    "courseId": "tailwind",
    "module": 12,
    "title": "Extracting components and @apply cautions",
    "outcome": "Reuse repeated class recipes through components first, and use @apply in layers only where it genuinely helps.",
    "minutes": 55,
    "lesson": "When the same ten classes repeat, extract something. In React, Vue or templates, extract a component so markup, classes and behaviour live together. In plain HTML or a CMS, @apply inside @layer components can name a recipe such as .btn-primary. @apply is not free: it duplicates CSS per component, hides design decisions from the markup, and fights variants. Tailwind's own guidance is to reach for components before @apply, and to keep utilities in markup as the default.",
    "example": "A Button component with variant props reuses one recipe everywhere. The same recipe as .btn-primary with @apply works in static HTML but cannot take props, slots or logic.",
    "task": "Find a recipe repeated three times in your project. Extract it as a component, or as an @layer components class if you have no components, and justify the choice in one sentence.",
    "questions": [
      {
        "prompt": "The preferred reuse mechanism in a React app is:",
        "options": [
          "@apply everywhere",
          "A component with props",
          "Copy-pasting classes",
          "Inline styles"
        ],
        "answer": 1,
        "why": "Components reuse markup, classes and behaviour together, and accept variants through props."
      },
      {
        "prompt": "@apply belongs inside which layer for a button class?",
        "options": [
          "@layer base",
          "@layer components",
          "@layer utilities only",
          "No layer, anywhere"
        ],
        "answer": 1,
        "why": "Component classes belong in the components layer so utilities can still override them."
      },
      {
        "prompt": "A real cost of heavy @apply use is:",
        "options": [
          "Slower typing",
          "Duplicated generated CSS and design decisions hidden from markup",
          "It breaks dark mode always",
          "It needs JavaScript"
        ],
        "answer": 1,
        "why": "Each @apply copies declarations into the stylesheet, growing CSS and hiding the design from the HTML."
      }
    ],
    "terms": [
      "Component extraction",
      "@apply",
      "@layer",
      "Variants as props",
      "Duplication",
      "Specificity"
    ]
  },
  {
    "id": "tailwind-13",
    "courseId": "tailwind",
    "module": 13,
    "title": "Accessibility, performance and content config",
    "outcome": "Keep interfaces accessible with sr-only, focus and contrast habits, and keep generated CSS small with correct content configuration.",
    "minutes": 55,
    "lesson": "Tailwind makes accessible patterns easy and inaccessible ones equally easy, so habits decide: sr-only for screen-reader text, visible focus-visible rings, 44px targets, measured contrast and motion-reduce respect. Performance comes from the content array: Tailwind generates only classes it finds as complete strings in scanned files, so correct globs and lookup objects keep CSS tiny, while dynamic class construction silently breaks styling. The important modifier and safelist exist for rare, deliberate exceptions.",
    "example": "sr-only hides text visually while screen readers still announce it, perfect for icon button labels. A production Tailwind stylesheet is often under 20KB gzipped because unused utilities never generate.",
    "task": "Audit one page: Tab through it, check target sizes and contrast, then inspect your content globs and search for dynamically built class names.",
    "questions": [
      {
        "prompt": "sr-only does what?",
        "options": [
          "Deletes the element",
          "Hides it visually but keeps it available to screen readers",
          "Shows it only on small screens",
          "Makes it transparent but clickable"
        ],
        "answer": 1,
        "why": "sr-only clips content visually while assistive technology still reads it. not-sr-only reverses it."
      },
      {
        "prompt": "Production CSS stays small mainly because:",
        "options": [
          "Tailwind compresses images",
          "Only utilities found in content files are generated",
          "Browsers cache classes",
          "Utilities are short names"
        ],
        "answer": 1,
        "why": "Content scanning means unused utilities never enter the stylesheet."
      },
      {
        "prompt": "The important modifier in Tailwind 3.4 is written as:",
        "options": [
          "bg-red-500!",
          "!bg-red-500",
          "bg-red-500-important",
          "important:bg-red-500"
        ],
        "answer": 1,
        "why": "In 3.4 the exclamation goes at the front. Tailwind 4 moved it to the end, bg-red-500!."
      }
    ],
    "terms": [
      "sr-only",
      "Focus visible",
      "Content globs",
      "Safelist",
      "Important modifier",
      "Purge"
    ]
  },
  {
    "id": "tailwind-14",
    "courseId": "tailwind",
    "module": 14,
    "title": "Project: landing page plus dashboard, cheat sheet and interview",
    "outcome": "Combine every lesson into a responsive landing page and dashboard, and answer common Tailwind interview questions with evidence.",
    "minutes": 60,
    "lesson": "The capstone builds two screens with one system: a landing page with hero, features grid and pricing, and a dashboard with sidebar, stat cards and a payments list. Both share tokens, recipes and dark pairs, collapse to phones, and pass keyboard checks. The cheat sheet compresses the course into one page, and the interview section turns habits into answers: utility-first reasoning, content scanning, dynamic class traps, dark strategy and @apply judgement.",
    "example": "Landing skeleton: header, hero with text-4xl md:text-6xl, features grid-cols-1 md:grid-cols-3, pricing cards. Dashboard skeleton: lg:grid-cols-12 with col-span-3 sidebar and col-span-9 main.",
    "task": "Build both screens mobile first, predict each breakpoint, toggle dark mode, Tab through everything, then explain three design decisions out loud as interview practice.",
    "questions": [
      {
        "prompt": "An interviewer asks why utilities instead of semantic class names. The strongest answer mentions:",
        "options": [
          "It is trendy",
          "Design decisions stay visible in markup, reuse comes from components and tokens, and CSS stops growing with every new page",
          "Semantic names are illegal",
          "It removes the need for design"
        ],
        "answer": 1,
        "why": "Utility-first trades long class attributes for co-located decisions, component reuse and a bounded stylesheet."
      },
      {
        "prompt": "Production classes vanish but dev looked fine. First suspects:",
        "options": [
          "Browser cache only",
          "Content globs missing files, or dynamically constructed class names",
          "Too many utilities",
          "Dark mode"
        ],
        "answer": 1,
        "why": "The scanner only generates complete class names found in scanned files."
      },
      {
        "prompt": "Your dashboard sidebar should hide on phones and show from lg. Classes:",
        "options": [
          "hidden lg:block",
          "lg:hidden block",
          "invisible lg:visible",
          "sm:block hidden"
        ],
        "answer": 0,
        "why": "hidden is the mobile base; lg:block reveals it from 1024px upward."
      }
    ],
    "terms": [
      "Landing page",
      "Dashboard",
      "Cheat sheet",
      "Interview",
      "Design system",
      "Capstone"
    ]
  }
];

export const TAILWIND_DEEP: Record<string, DeepLesson> = {
  "tailwind-1": {
    "prerequisites": [
      "HTML elements and the class attribute.",
      "CSS selectors, padding, colour and the box model.",
      "Node basics help for Vite; the CDN experiment needs neither."
    ],
    "sections": [
      {
        "heading": "One class, one job: reading utilities like a sentence",
        "explanation": "In hand-written CSS you invent a name such as .buy-button, then describe it in a stylesheet far away. Tailwind flips this: the description lives on the element as small utilities, each doing exactly one job. Read them left to right like a sentence. rounded-xl rounds the corners, bg-emerald-700 paints the background, px-4 and py-2 pad inside, font-semibold sets weight and text-white sets colour. Predict the result from the names before running anything; that habit drives this course.",
        "code": "<button class=\"rounded-xl bg-emerald-700 px-4 py-2 font-semibold text-white\">\n  Buy data bundle\n</button>",
        "checkpoint": "Predict: which class would you change to make only the corners square, and which to make the text larger?"
      },
      {
        "heading": "Honest setup one: the Play CDN is a toy, and that is fine",
        "explanation": "The Play CDN is one script tag that watches your page, compiles the utilities it finds, and injects CSS at runtime. It suits a five-minute experiment. It is not for production: every visitor downloads a compiler, styles can flash unstyled, and it needs the network. The Play CDN serves the Tailwind 3 line, matching this course.",
        "code": "<script src=\"https://cdn.tailwindcss.com\"></script>\n<h1 class=\"text-3xl font-bold text-emerald-700\">Hostel notice</h1>",
        "checkpoint": "Predict: with the network off, what does a Play CDN page look like, and why?"
      },
      {
        "heading": "Honest setup two: Vite or PostCSS builds real CSS",
        "explanation": "A real project installs Tailwind as a build tool. For Vite: install tailwindcss version 3 with postcss and autoprefixer, run init to create the config files, list source files in the content array, and put the three @tailwind directives in your CSS entry. The build emits one small stylesheet with only the utilities you used. This platform does the same through PostCSS with Tailwind 3.4.19. Tailwind 4 is CSS-first with a Vite plugin; utilities mostly carry over, and differences are flagged where they matter.",
        "code": "npm install -D tailwindcss@3 postcss autoprefixer\nnpx tailwindcss init -p\n\n/* tailwind.config.js */\ncontent: [\"./index.html\", \"./src/**/*.{js,ts,jsx,tsx}\"]\n\n/* src/index.css */\n@tailwind base;\n@tailwind components;\n@tailwind utilities;",
        "checkpoint": "Predict: you add a new page under src but forget the content glob covers it. What happens to its classes?"
      },
      {
        "heading": "Preflight, silent typos and conflicting classes",
        "explanation": "The base directive includes Preflight, a reset removing default margins, making images block-level and setting border-box sizing, so headings look plain until styled: every size you see is one you chose. Two traps follow. A typo such as bg-emerald-650 matches no utility, generates nothing and throws no error. Conflicting classes such as p-2 with p-6 are settled by generated stylesheet order, not attribute order, so delete the loser.",
        "code": "<!-- Both wrong, both silent: no such shade, no such utility -->\n<p class=\"bg-emerald-650 text-bold\">Fees due Friday</p>\n<!-- Correct -->\n<p class=\"bg-emerald-600 font-bold text-white\">Fees due Friday</p>",
        "checkpoint": "Predict: why does the first paragraph show no background and no bold text, yet no error anywhere?"
      }
    ],
    "workedExamples": [
      {
        "title": "Decode a hostel notice card, class by class",
        "prompt": "A notice card uses: max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm. Decode every class, then predict the card on a phone.",
        "reasoning": [
          "max-w-md caps width at 28rem.",
          "rounded-2xl, border-slate-200 and bg-white frame the surface.",
          "p-6 pads 1.5rem inside; shadow-sm adds a soft shadow."
        ],
        "solution": "<article class=\"max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm\">\n  <h2 class=\"text-lg font-semibold text-slate-900\">Water maintenance</h2>\n  <p class=\"mt-2 text-slate-600\">Taps run dry from 9am to noon on Saturday.</p>\n</article>",
        "result": "A white card capped at 28rem, shrinking on narrow phones.",
        "whyItWorks": "Each utility owns one property; nothing hides in a stylesheet."
      },
      {
        "title": "Spot and fix: the production CDN",
        "prompt": "Tunde ships a client landing page using the Play CDN script because it worked on his laptop. Name the problems and fix the setup.",
        "reasoning": [
          "Visitors run a CSS compiler on every load.",
          "Slow networks mean flashing unstyled content, costly on mobile data.",
          "No build step means no cacheable stylesheet."
        ],
        "solution": "Install Tailwind 3.4, set the content array, add the @tailwind directives, ship the generated CSS. Keep the CDN for throwaway demos.",
        "result": "One small cacheable stylesheet, matching what was tested.",
        "whyItWorks": "Compile once at build time, not in every visitor browser."
      }
    ],
    "guided": [
      {
        "prompt": "Your Vite page shows plain unstyled headings and no utility works at all. List the three checks, in order.",
        "hints": [
          "Is the CSS entry file actually imported by your app entry?",
          "Does the content array include the file holding the classes?",
          "Are the three @tailwind directives present in that CSS file?"
        ],
        "solution": "Check the CSS import, content globs, then directives. Plain headings alone are Preflight: style them with text- and font- utilities.",
        "explanation": "Total failure is wiring; plain headings are expected reset behaviour."
      }
    ],
    "misconceptions": [
      "Attribute class order does not decide conflicts; stylesheet order does.",
      "A misspelled utility fails silently. No red error will save you, so check spelling against the scale.",
      "The Play CDN is not a production shortcut; it is a prototyping tool.",
      "Preflight removing heading styles is a feature, not Tailwind breaking your page."
    ],
    "transfer": "Rebuild one card and button from a hand-written CSS page with utilities, predicting each class first. Then state whether CDN or build fits that page, and why.",
    "recap": [
      "Utilities are single-purpose classes composed in the markup.",
      "Build-time Tailwind scans content files and generates only used CSS.",
      "The Play CDN compiles in the browser: demos yes, production no.",
      "Typos fail silently: predict and verify."
    ],
    "practice": [
      {
        "prompt": "Decode: mt-4 text-center text-sm text-slate-500.",
        "solution": "1rem top margin, centred text, 0.875rem font size, medium grey colour."
      },
      {
        "prompt": "Write the three @tailwind directives in order.",
        "solution": "@tailwind base; then @tailwind components; then @tailwind utilities;"
      },
      {
        "prompt": "A class bg-emerald-650 does nothing. Why, and what is a valid neighbour?",
        "solution": "The default palette steps are 50 to 950 in hundreds, so 650 does not exist. Use bg-emerald-600 or bg-emerald-700."
      },
      {
        "prompt": "Which content glob covers React files under src in a Vite app?",
        "solution": "\"./src/**/*.{js,ts,jsx,tsx}\" inside the content array, plus \"./index.html\"."
      },
      {
        "prompt": "Predict: h1 with no classes after installing Tailwind. How does it look and why?",
        "solution": "Plain body-sized text with no margin, because Preflight resets heading size, weight and margins."
      },
      {
        "prompt": "Fix the conflict: class=\"p-2 p-6\" when you want 1.5rem padding.",
        "solution": "Remove p-2 and keep only p-6, which is 1.5rem on all sides."
      }
    ]
  },
  "tailwind-2": {
    "prerequisites": [
      "Lesson 1: utilities, setup and silent typos.",
      "The CSS box model: content, padding, border and margin."
    ],
    "sections": [
      {
        "heading": "One scale to rule every space",
        "explanation": "One step equals 0.25rem, which is 4px at the default root. So p-1 is 4px, p-4 is 16px, p-6 is 24px and p-8 is 32px. Half steps exist early, such as p-0.5 and p-3.5, and p-px is 1px. The scale then stretches: 10, 11, 12, 14, 16, 20, 24, with no 13, 15 or 17. Multiply by 4 for pixels, then verify in DevTools.",
        "code": "<div class=\"p-4\">16px padding</div>\n<div class=\"px-6 py-2\">24px sides, 8px top and bottom</div>\n<div class=\"pt-8\">32px top padding only</div>",
        "checkpoint": "Predict in pixels: p-3, px-5, py-1.5 and mt-10. Then verify one in DevTools."
      },
      {
        "heading": "Padding inside, margin outside, gap between",
        "explanation": "Padding is inside the border, so background covers it. Margin is transparent space outside. Suffixes: x and y for pairs, t, r, b, l for sides, s and e for logical start and end. Negative margins take a dash, as in -mt-2. For spacing children prefer gap on the parent: it never doubles at edges or collapses. Older space-x and space-y still work, but gap is the modern default.",
        "code": "<ul class=\"flex flex-col gap-3\">\n  <li class=\"rounded-lg bg-slate-100 p-3\">Jollof rice</li>\n  <li class=\"rounded-lg bg-slate-100 p-3\">Beans and plantain</li>\n</ul>",
        "checkpoint": "Predict: with gap-3, how much space sits between the two items, and how much above the first?"
      },
      {
        "heading": "Sizing: full, fractions, screens and caps",
        "explanation": "Width and height reuse the scale: w-64 is 16rem, h-11 is 44px, a comfortable touch target. Beyond it: w-full is 100 percent of the parent, w-1/2 is a fraction, w-screen can overflow when a scrollbar exists, and h-dvh tracks visible mobile height better than h-screen. Caps matter most: max-w-md, max-w-2xl and max-w-prose at 65ch stop content stretching across monitors. size-10, new in 3.4, sets width and height together.",
        "code": "<img class=\"size-12 rounded-full object-cover\" src=\"avatar.jpg\" alt=\"Adaeze\">\n<p class=\"max-w-prose\">Long text stays near 65 characters per line.</p>\n<section class=\"min-h-dvh\">Fills the visible phone screen height.</section>",
        "checkpoint": "Predict: an avatar needs to be 48px square. Which single class does it, and what is w-1/3 of a 600px parent?"
      },
      {
        "heading": "Arbitrary values: the labelled escape hatch",
        "explanation": "Square brackets accept one-off values: w-[37px], mt-[13px], max-w-[72ch], with underscores for spaces. Use them sparingly. A layout full of arbitrary values has abandoned the scale, and nobody can tell intent from accident. Reach for the nearest step first; most designs cannot tell 36px from 37px.",
        "code": "<div class=\"w-[37px]\">Exact one-off width</div>\n<div class=\"mt-[13px]\">Exact one-off margin, use rarely</div>",
        "checkpoint": "Predict: which is easier to keep consistent across ten screens, mt-[13px] everywhere or mt-3 everywhere? Why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Build a data-bundle price card by numbers",
        "prompt": "Card: at most 24rem wide, 24px padding, title, then price with 16px above it, then a full-width button 44px tall with 24px above it.",
        "reasoning": [
          "max-w-sm is 24rem; mx-auto centres the card.",
          "p-6 is 24px padding on all sides.",
          "mt-4 is 16px above the price; mt-6 is 24px above the button.",
          "w-full plus h-11 makes a full-width 44px button."
        ],
        "solution": "<article class=\"mx-auto max-w-sm rounded-2xl border border-slate-200 bg-white p-6\">\n  <h3 class=\"font-semibold text-slate-900\">10GB monthly bundle</h3>\n  <p class=\"mt-4 text-3xl font-bold text-slate-900\">NGN 3,500</p>\n  <button class=\"mt-6 h-11 w-full rounded-xl bg-emerald-700 font-semibold text-white\">Buy now</button>\n</article>",
        "result": "A centred 384px-max card with even 24px padding and a thumb-friendly button.",
        "whyItWorks": "Every measurement came from the one scale, so the card matches spacing on every other screen."
      },
      {
        "title": "Spot and fix: invented scale steps",
        "prompt": "Fatima writes p-13, mt-15 and w-30 for a flyer, and the spacing looks broken with no error. Diagnose and fix.",
        "reasoning": [
          "p-13 and mt-15 are not default steps, so they generate nothing.",
          "w-30 also does not exist; the scale goes 28 then 32.",
          "Silent failure means the layout falls back to no padding or margin."
        ],
        "solution": "Use p-12 or p-14, mt-14 or mt-16, and w-28 or w-32. If the design truly needs the exact values, use arbitrary values such as p-[52px] deliberately, or extend the theme once.",
        "result": "Spacing appears exactly as predicted, from real scale steps.",
        "whyItWorks": "Tailwind only generates utilities that exist in the theme; invented numbers are ignored, not approximated."
      }
    ],
    "guided": [
      {
        "prompt": "Centre a notice column, cap it for reading, and give it side padding on phones.",
        "hints": [
          "mx-auto centres a sized block.",
          "max-w-2xl caps at 42rem; max-w-prose caps near 65ch.",
          "px-4 keeps text off the phone edges."
        ],
        "solution": "<main class=\"mx-auto max-w-2xl px-4 py-8\">Notice text</main>",
        "explanation": "Auto margins split leftover space, the cap keeps lines readable, and px-4 guarantees breathing room at 360px wide."
      }
    ],
    "misconceptions": [
      "The number is not pixels: p-4 is 16px, because one step is 4px.",
      "There is no p-13 or mt-15 in the default scale, and Tailwind will not warn you.",
      "w-screen can overflow when a vertical scrollbar takes width; w-full is usually safer.",
      "Margins between children double up and collapse; gap on the parent does neither."
    ],
    "transfer": "Measure a real app screen you like. Write each gap as a Tailwind step, such as 16px equals p-4, then rebuild that screen section using only scale steps and compare side by side.",
    "recap": [
      "One spacing step is 0.25rem, so multiply by 4 for pixels.",
      "Padding inside, margin outside, gap between children.",
      "max-w caps and mx-auto centre readable columns.",
      "Arbitrary values exist, but the scale is the default language."
    ],
    "practice": [
      {
        "prompt": "Convert to pixels: p-5, gap-2, h-12.",
        "solution": "20px, 8px and 48px."
      },
      {
        "prompt": "Write classes for 12px top margin and 20px side padding.",
        "solution": "mt-3 px-5"
      },
      {
        "prompt": "Make an image a 40px square that crops instead of stretching.",
        "solution": "size-10 object-cover"
      },
      {
        "prompt": "Why does class=\"w-30\" do nothing, and what are the nearest real steps?",
        "solution": "30 is not a default spacing step. Use w-28 (7rem) or w-32 (8rem), or w-[7.5rem] as an arbitrary value."
      },
      {
        "prompt": "Centre a card capped at 28rem with 16px page side padding.",
        "solution": "Wrap it in a container with px-4, and give the card mx-auto max-w-md."
      },
      {
        "prompt": "Predict: flex row with gap-4 and three items. Total gap space between items?",
        "solution": "Two gaps of 16px, so 32px, with nothing added at the outer edges."
      }
    ]
  },
  "tailwind-3": {
    "prerequisites": [
      "Lesson 2: the spacing scale.",
      "CSS colour, contrast ratios and rem units from the CSS subject."
    ],
    "sections": [
      {
        "heading": "Reading a colour class: property, family, shade",
        "explanation": "Colour utilities read in three parts: bg-, text-, border-, ring- for the property; the family, such as slate, emerald, amber or red; and the shade from 50, nearly white, to 950, nearly black. Body text is usually slate-900 on white, secondary slate-600, borders slate-200, with one accent family for buttons. Predict the mood from the shade number before looking.",
        "code": "<p class=\"text-slate-900\">Primary text</p>\n<p class=\"text-slate-600\">Secondary text</p>\n<div class=\"border border-slate-200 bg-emerald-50 text-emerald-900\">Soft green panel</div>",
        "checkpoint": "Predict: which shade of slate would you pick for a hairline border, and which for body text? Why the distance?"
      },
      {
        "heading": "Opacity, gradients and currentColor",
        "explanation": "A slash sets opacity without new colours: bg-black/50 is a half-transparent overlay for modals, and text-white/80 softens white text on a photo. Gradients chain three stops: bg-gradient-to-r sets direction, from-emerald-600 starts, via-teal-500 passes through and to-sky-500 ends. In Tailwind 4 the direction utility is renamed bg-linear-to-r, with the old name kept working; in 3.4, bg-gradient-to-r is correct. text-current makes an icon inherit the surrounding text colour, which is how one SVG icon matches any button it sits in.",
        "code": "<div class=\"bg-gradient-to-r from-emerald-600 to-teal-500 text-white\">Gradient banner</div>\n<div class=\"bg-black/50\">Modal overlay</div>",
        "checkpoint": "Predict: a white icon inside a text-emerald-700 button uses fill-current. What colour is the icon, and what changes if the button text turns red?"
      },
      {
        "heading": "The type scale: size, weight, leading, tracking",
        "explanation": "Sizes climb text-xs, sm, base, lg, xl, then 2xl to 9xl, each with a built-in line height. Weight is font-normal, medium, semibold, bold; most interfaces need three. leading-tight suits headings, leading-relaxed long reading. tracking-tight pulls headings together; tracking-wide with uppercase makes labels deliberate. Build hierarchy with size and weight first, colour second.",
        "code": "<h1 class=\"text-4xl font-bold tracking-tight text-slate-900\">Fees and payments</h1>\n<p class=\"mt-3 max-w-prose leading-relaxed text-slate-600\">Pay by transfer or card. Keep your receipt until the portal confirms.</p>\n<span class=\"text-xs font-semibold uppercase tracking-wide text-emerald-700\">New session</span>",
        "checkpoint": "Predict: remove tracking-tight from the heading and uppercase from the label. What exactly changes visually?"
      },
      {
        "heading": "Truncation, wrapping and honest contrast",
        "explanation": "truncate cuts one line with an ellipsis and needs a width constraint, often min-w-0 in flex. line-clamp-3 caps text at three lines. break-words stops long URLs bursting cards; text-balance evens heading lines. None rescues weak contrast: white on emerald-500 is about 2.5 to 1 and fails, white on emerald-700 about 5.5 to 1 and passes AA. Slate-400 on white, near 2.6 to 1, is decoration only.",
        "code": "<p class=\"truncate\">A very long hostel name that must not break the row layout</p>\n<p class=\"line-clamp-3 text-slate-600\">Three lines maximum, then an ellipsis.</p>",
        "checkpoint": "Predict: a button uses bg-amber-400 with white text. Pass or fail for AA, and what text colour fixes it?"
      }
    ],
    "workedExamples": [
      {
        "title": "Style a suya stall menu hierarchy",
        "prompt": "Stall name large and tight, tagline muted, prices green and semibold, one amber badge with dark text.",
        "reasoning": [
          "text-3xl font-bold tracking-tight for the name.",
          "text-slate-600 for the tagline keeps it secondary.",
          "text-emerald-700 font-semibold for prices passes contrast on white.",
          "bg-amber-400 needs text-slate-900, not white."
        ],
        "solution": "<section class=\"mx-auto max-w-md p-6\">\n  <h2 class=\"text-3xl font-bold tracking-tight text-slate-900\">Mama Nkechi Suya</h2>\n  <p class=\"mt-1 text-slate-600\">Pepper as you like it, from 4pm daily.</p>\n  <p class=\"mt-4 font-semibold text-emerald-700\">Beef suya, NGN 1,500</p>\n  <span class=\"mt-3 inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-slate-900\">Student discount</span>\n</section>",
        "result": "Clear hierarchy: name first, prices scannable, badge bright but readable.",
        "whyItWorks": "Size and weight lead, colour supports, and every text pair clears contrast minimums."
      },
      {
        "title": "Spot and fix: pretty but unreadable",
        "prompt": "Emeka styles body text text-slate-400 on white and buttons bg-emerald-400 text-white because it looks fresh. Fix both.",
        "reasoning": [
          "slate-400 on white is roughly 2.6 to 1, far under 4.5 to 1.",
          "White on emerald-400 is roughly 1.9 to 1, worse.",
          "Freshness can stay in backgrounds and accents, not in text pairs."
        ],
        "solution": "Body text becomes text-slate-700 or slate-900, secondary text text-slate-600. The button becomes bg-emerald-700 text-white, about 5.5 to 1, keeping emerald-400 only for decorative highlights.",
        "result": "The page still feels green and fresh, and students can read it in sunlight.",
        "whyItWorks": "Contrast is measured, not vibes: darker shades of the same families pass where light shades fail."
      }
    ],
    "guided": [
      {
        "prompt": "Make a price row: item name left, price right, name truncates instead of pushing the price off screen.",
        "hints": [
          "flex with justify-between separates the pair.",
          "The name needs min-w-0 plus truncate to shrink.",
          "The price needs shrink-0 so it never squashes."
        ],
        "solution": "<div class=\"flex items-center justify-between gap-4\">\n  <span class=\"min-w-0 truncate text-slate-900\">Grilled chicken and chips combo</span>\n  <span class=\"shrink-0 font-semibold text-emerald-700\">NGN 4,000</span>\n</div>",
        "explanation": "min-w-0 lets the flex child shrink below its content size, so truncate can cut it while the price stays whole."
      }
    ],
    "misconceptions": [
      "text-bold does not exist; weight is font-bold. Size, colour and alignment share the text- prefix, weight does not.",
      "Light shades such as emerald-400 look fresh and fail contrast with white text.",
      "truncate alone does nothing without a width limit or min-w-0 in flex.",
      "More colours and weights do not create hierarchy; restraint does."
    ],
    "transfer": "Take a screenshot of any app you use. Name its text hierarchy as Tailwind classes: sizes, weights and shades. Rebuild that header and check every text pair against 4.5 to 1.",
    "recap": [
      "Colour classes read property, family, shade, with slash for opacity.",
      "Type hierarchy comes from size and weight before colour.",
      "leading and tracking refine; they do not rescue weak structure.",
      "Measure contrast: emerald-700 passes with white, emerald-500 does not."
    ],
    "practice": [
      {
        "prompt": "Decode: text-sm font-medium text-slate-600.",
        "solution": "0.875rem size, weight 500, secondary grey text."
      },
      {
        "prompt": "Write a soft red error panel: light red background, dark red text, padding, rounded.",
        "solution": "rounded-xl bg-red-50 p-4 text-red-900"
      },
      {
        "prompt": "Make an overlay that dims the page by half.",
        "solution": "bg-black/50"
      },
      {
        "prompt": "Heading at 2.25rem, bold, tight tracking.",
        "solution": "text-4xl font-bold tracking-tight"
      },
      {
        "prompt": "Cap a description at two lines.",
        "solution": "line-clamp-2"
      },
      {
        "prompt": "Predict pass or fail: text-amber-600 on white for body text, roughly 3.2 to 1.",
        "solution": "Fail for normal text, which needs 4.5 to 1. Darken to amber-700 or reserve it for large headings."
      }
    ]
  },
  "tailwind-4": {
    "prerequisites": [
      "Lesson 2: gap and sizing. Lesson 3: text hierarchy.",
      "CSS flexbox axes from the CSS subject help but are retaught here."
    ],
    "sections": [
      {
        "heading": "Two axes, and the swap that confuses everyone",
        "explanation": "flex makes a row: the main axis runs left to right. justify- distributes along it (start, center, end, between, around, evenly); items- aligns across it (start, center, end, stretch, baseline). Add flex-col and the axes swap: justify controls vertical spacing, items horizontal alignment. Nearly every flex bug is forgetting this swap. Predict: flex flex-col items-center centres children horizontally.",
        "code": "<header class=\"flex items-center justify-between gap-4\">\n  <span class=\"font-bold text-slate-900\">Campus Eats</span>\n  <nav class=\"flex gap-4 text-sm text-slate-600\">\n    <a href=\"#\">Menu</a><a href=\"#\">Orders</a>\n  </nav>\n</header>",
        "checkpoint": "Predict: change the header to flex-col. Where do the logo and nav sit, and what does items-center do now?"
      },
      {
        "heading": "Wrapping, gap and pushing with auto margins",
        "explanation": "flex-wrap lets items flow onto new lines instead of overflowing a phone. gap-4 spaces rows and columns; gap-x-6 gap-y-2 splits them. An auto margin eats leftover space: ml-auto pushes an item far right, separating a logout button from a toolbar. self-start overrides one child. order- reorders visually only; keyboard and screen readers follow HTML order, so reorder with care.",
        "code": "<div class=\"flex flex-wrap items-center gap-3\">\n  <span class=\"rounded-full bg-slate-100 px-3 py-1\">Akure</span>\n  <span class=\"rounded-full bg-slate-100 px-3 py-1\">Ondo</span>\n  <button class=\"ml-auto rounded-lg bg-emerald-700 px-4 py-2 text-white\">Book seat</button>\n</div>",
        "checkpoint": "Predict: at 320px wide, which items wrap, and where does the button land?"
      },
      {
        "heading": "Growing, shrinking and basis",
        "explanation": "flex-1 means grow 1, shrink 1, basis 0 percent: siblings share leftover space equally. flex-auto counts content size first. flex-none freezes natural size. basis-1/3 sets a starting size. Daily pair: shrink-0 on avatars so they never squash, min-w-0 on text so long words truncate instead of bursting the row.",
        "code": "<div class=\"flex items-center gap-3\">\n  <img class=\"size-11 shrink-0 rounded-full object-cover\" src=\"a.jpg\" alt=\"\">\n  <div class=\"min-w-0 flex-1\">\n    <p class=\"truncate font-medium text-slate-900\">A very long student name here</p>\n    <p class=\"truncate text-sm text-slate-500\">Software Engineering, 100 level</p>\n  </div>\n  <span class=\"shrink-0 text-sm text-slate-500\">2m</span>\n</div>",
        "checkpoint": "Predict: remove min-w-0 from the middle div. What breaks first on a narrow screen, and why?"
      },
      {
        "heading": "Centring anything, and equal-height cards",
        "explanation": "flex items-center justify-center centres a child both ways. For cards with aligned footers, make each card flex flex-col, give the body flex-1, and footers align despite differing text. divide-x draws borders between children. Reach for flex when layout flows one direction; rows and columns aligning together is grid, next lesson.",
        "code": "<article class=\"flex flex-col rounded-2xl border border-slate-200 p-5\">\n  <h3 class=\"font-semibold text-slate-900\">Hostel A</h3>\n  <p class=\"mt-2 flex-1 text-slate-600\">Four beds, shared kitchen, near the gate.</p>\n  <button class=\"mt-4 h-11 rounded-xl bg-emerald-700 text-white\">View rooms</button>\n</article>",
        "checkpoint": "Predict: two cards side by side, one with longer text. Without flex-1 on the paragraph, where do the buttons sit?"
      }
    ],
    "workedExamples": [
      {
        "title": "Build a transport fare row that wraps",
        "prompt": "Route name, departure time, seats left and a price button, tidy from desktop down to 320px.",
        "reasoning": [
          "flex flex-wrap with gap-3 lets groups wrap instead of crushing.",
          "items-center keeps text and button on one visual line.",
          "ml-auto pushes the price button to the end.",
          "shrink-0 protects the button label."
        ],
        "solution": "<div class=\"flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 p-4\">\n  <span class=\"font-semibold text-slate-900\">Akure to Ondo</span>\n  <span class=\"text-sm text-slate-500\">7:30am</span>\n  <span class=\"text-sm text-amber-700\">3 seats left</span>\n  <button class=\"ml-auto shrink-0 rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white\">NGN 2,500</button>\n</div>",
        "result": "One row on wide screens; the button wraps below, still right-aligned, on narrow ones.",
        "whyItWorks": "Wrap plus gap plus an auto margin handles every width with no media query."
      },
      {
        "title": "Spot and fix: the squashed avatar and bursting name",
        "prompt": "A chat row squashes the avatar into an oval and the long name pushes the time off screen. The row is flex gap-3 with a size-11 image and two paragraphs.",
        "reasoning": [
          "Flex items shrink by default, so the image gives up width.",
          "Text containers refuse to shrink below content without min-w-0.",
          "truncate cannot work until shrinking is allowed."
        ],
        "solution": "Add shrink-0 to the image and the time, wrap the text in min-w-0 flex-1, and put truncate on both paragraphs, as in the section example.",
        "result": "Avatar stays round, name truncates with an ellipsis, time stays visible.",
        "whyItWorks": "shrink-0 protects fixed items; min-w-0 permits text to shrink so truncation can happen."
      }
    ],
    "guided": [
      {
        "prompt": "Centre a login card in the viewport with a muted page background.",
        "hints": [
          "The parent needs full height: min-h-dvh.",
          "flex items-center justify-center centres both axes.",
          "Padding on the parent keeps the card off phone edges."
        ],
        "solution": "<main class=\"flex min-h-dvh items-center justify-center bg-slate-100 p-4\">\n  <form class=\"w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm\">Login fields</form>\n</main>",
        "explanation": "min-h-dvh fills the visible screen, flex centres the card, and w-full with max-w-sm lets it shrink on phones."
      }
    ],
    "misconceptions": [
      "items-center is not always vertical; in flex-col it centres horizontally.",
      "There is no flex-center class. Centring is flex plus items-center plus justify-center.",
      "order- changes visual order only; keyboard and screen reader order stay as written.",
      "space-x margins can misbehave with wrapping; gap is the safer default."
    ],
    "transfer": "Rebuild the header of an app you use with flex utilities only. Predict its 360px behaviour in writing first, then shrink the preview and score your prediction.",
    "recap": [
      "justify- works on the main axis, items- across it, and flex-col swaps them.",
      "gap spaces children; ml-auto pushes one item away.",
      "flex-1 shares space; shrink-0 and min-w-0 prevent the classic row bugs.",
      "flex flex-col with a flex-1 body aligns card footers."
    ],
    "practice": [
      {
        "prompt": "Write a row: logo left, button right, vertically centred.",
        "solution": "flex items-center justify-between on the parent."
      },
      {
        "prompt": "Two panels share width equally with 16px between them.",
        "solution": "Parent flex gap-4, each panel flex-1."
      },
      {
        "prompt": "Predict: flex flex-col justify-center in a tall box. Children sit where?",
        "solution": "Vertically centred, because in column direction justify- controls the vertical main axis."
      },
      {
        "prompt": "Stop a badge shrinking in a flex row.",
        "solution": "shrink-0 on the badge."
      },
      {
        "prompt": "Push the last toolbar item to the far right.",
        "solution": "ml-auto on that item."
      },
      {
        "prompt": "Fix: class=\"flex flex-center\" does not centre. Correct classes?",
        "solution": "flex items-center justify-center. flex-center is not a Tailwind utility."
      }
    ]
  },
  "tailwind-5": {
    "prerequisites": [
      "Lesson 4: flex, gap and alignment.",
      "Lesson 6 previews: prefixes such as md: mean a minimum width."
    ],
    "sections": [
      {
        "heading": "Tracks, gaps and flowing items",
        "explanation": "grid starts a grid, but declare columns: grid-cols-1 to grid-cols-12 make equal 1fr tracks. gap-4 spaces both directions. Items flow left to right, wrapping to new rows as tall as their tallest item, unless auto-rows-fr equalises heights. Predict the shape: seven items in grid-cols-3 make rows of three, three and one.",
        "code": "<div class=\"grid grid-cols-3 gap-4\">\n  <div class=\"rounded-xl bg-slate-100 p-4\">Library</div>\n  <div class=\"rounded-xl bg-slate-100 p-4\">Clinic</div>\n  <div class=\"rounded-xl bg-slate-100 p-4\">Hostels</div>\n</div>",
        "checkpoint": "Predict: nine items, grid-cols-2, gap-4. How many rows, and what does the last row look like?"
      },
      {
        "heading": "Spanning and placing: the 12-column dashboard",
        "explanation": "col-span-2 stretches an item across two tracks, col-span-full takes the whole row, and row-span-2 does the same vertically. col-start-2 and col-end-5 place an item on exact lines when flow is not enough. The classic dashboard is grid-cols-12: a sidebar col-span-3, main col-span-9, and stat cards col-span-3 each, four across. On phones that collapses to grid-cols-1 first, because twelve columns at 360px is soup. Spans must add up within the column count or items wrap in ways that look random until you count.",
        "code": "<div class=\"grid grid-cols-1 gap-4 lg:grid-cols-12\">\n  <aside class=\"rounded-xl bg-slate-900 p-4 text-white lg:col-span-3\">Menu</aside>\n  <main class=\"rounded-xl bg-white p-4 lg:col-span-9\">Fees overview</main>\n</div>",
        "checkpoint": "Predict: at 1024px the sidebar is what fraction of the width? At 390px, where does the main panel sit?"
      },
      {
        "heading": "Alignment inside the grid",
        "explanation": "place-items-center centres items in their cells both ways, perfect for icon tiles. justify-items- aligns horizontally in cells, items-center vertically, self-end overrides one item. grid-flow-dense backfills holes from spanning items but can scramble reading order, so keep it for photo walls.",
        "code": "<div class=\"grid grid-cols-4 place-items-center gap-4\">\n  <span class=\"size-12 rounded-full bg-emerald-100\"></span>\n  <span class=\"size-12 rounded-full bg-amber-100\"></span>\n  <span class=\"size-12 rounded-full bg-sky-100\"></span>\n  <span class=\"size-12 rounded-full bg-rose-100\"></span>\n</div>",
        "checkpoint": "Predict: remove place-items-center. Where do the circles sit in their cells, and how wide do they stretch?"
      },
      {
        "heading": "Auto-fit card walls and arbitrary templates",
        "explanation": "The most useful grid in production needs no breakpoints: grid-cols-[repeat(auto-fit,minmax(180px,1fr))] fits as many columns of at least 180px as the container allows and stretches them evenly. Underscores become spaces inside the brackets. Smaller minimums suit phone-first cards; 240px suits richer cards. Compare with breakpoint grids: auto-fit reacts to the container, so the same wall works in a sidebar or a full page, while md:grid-cols-3 reacts only to the viewport. Choose container-driven when the component moves, viewport-driven when the page layout itself changes.",
        "code": "<div class=\"grid gap-4 grid-cols-[repeat(auto-fit,minmax(180px,1fr))]\">\n  <article class=\"rounded-xl border border-slate-200 p-4\">Printing</article>\n  <article class=\"rounded-xl border border-slate-200 p-4\">Laundry</article>\n  <article class=\"rounded-xl border border-slate-200 p-4\">Transport</article>\n</div>",
        "checkpoint": "Predict: container 700px wide, gap 16px, minimum 180px. How many columns fit? Show your arithmetic."
      }
    ],
    "workedExamples": [
      {
        "title": "Campus services wall, phone to desktop",
        "prompt": "Six service cards: one column on phones, two from 640px, three from 768px, even gaps, equal heights.",
        "reasoning": [
          "grid-cols-1 is the mobile base.",
          "sm:grid-cols-2 and md:grid-cols-3 layer wider layouts.",
          "gap-4 keeps 16px everywhere.",
          "Cards stretch to row height by default; flex flex-col inside aligns footers."
        ],
        "solution": "<div class=\"grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3\">\n  <article class=\"flex flex-col rounded-2xl border border-slate-200 p-5\">\n    <h3 class=\"font-semibold text-slate-900\">Printing centre</h3>\n    <p class=\"mt-2 flex-1 text-slate-600\">Assignments, projects and banners.</p>\n    <p class=\"mt-4 font-semibold text-emerald-700\">From NGN 100 per page</p>\n  </article>\n  <!-- five more cards -->\n</div>",
        "result": "One, then two, then three columns as width grows, with prices aligned along each row.",
        "whyItWorks": "Mobile-first prefixes add columns only when space exists, so phones never squeeze desktop layouts."
      },
      {
        "title": "Spot and fix: spans that overflow the row",
        "prompt": "A dashboard uses grid-cols-12 with cards col-span-4, col-span-4 and col-span-6, and the third card drops to a new row leaving a gap. Diagnose.",
        "reasoning": [
          "4 plus 4 plus 6 equals 14, more than 12 tracks.",
          "The third card cannot fit the remaining 4 tracks, so it wraps.",
          "Nothing is broken; the arithmetic is."
        ],
        "solution": "Make the cards col-span-4 each for three across, or 3, 3 and 6 if the last card deserves double width. Count spans against the column total before blaming the browser.",
        "result": "Cards fill the row exactly with no orphan gap.",
        "whyItWorks": "Grid placement is arithmetic: spans in a row must sum to the column count."
      }
    ],
    "guided": [
      {
        "prompt": "Build a photo wall that adapts inside any container, minimum tile 140px.",
        "hints": [
          "Auto-fit reacts to container width.",
          "Underscores replace spaces in arbitrary values.",
          "aspect-square keeps tiles even; object-cover crops photos."
        ],
        "solution": "<div class=\"grid gap-3 grid-cols-[repeat(auto-fit,minmax(140px,1fr))]\">\n  <img class=\"aspect-square w-full rounded-xl object-cover\" src=\"a.jpg\" alt=\"Library steps\">\n  <img class=\"aspect-square w-full rounded-xl object-cover\" src=\"b.jpg\" alt=\"Lecture hall\">\n</div>",
        "explanation": "The wall fits as many 140px tiles as space allows, in a sidebar or full width, with no breakpoints."
      }
    ],
    "misconceptions": [
      "grid alone makes one column; you must declare grid-cols-N.",
      "Spans that sum past the column count wrap, leaving gaps that look like bugs.",
      "grid-flow-dense can scramble reading order; keep it for decoration.",
      "Equal columns are 1fr each, so content does not change track widths."
    ],
    "transfer": "Sketch a dashboard on paper as 12 columns. Assign spans to sidebar, header stats and a chart, then build it collapsing to one column on phones. Predict each width before checking.",
    "recap": [
      "grid-cols-N makes equal tracks; gap spaces them.",
      "col-span stretches items; row spans must sum to the total.",
      "place-items-center centres cell contents both ways.",
      "Auto-fit minmax walls adapt to the container without breakpoints."
    ],
    "practice": [
      {
        "prompt": "Four equal stat cards in a row with 16px gaps.",
        "solution": "grid grid-cols-4 gap-4 on the parent."
      },
      {
        "prompt": "A banner spanning every column of a 3-column grid.",
        "solution": "col-span-full"
      },
      {
        "prompt": "Predict: grid-cols-12, items col-span-8 and col-span-4. One row or two?",
        "solution": "One row: 8 plus 4 equals 12."
      },
      {
        "prompt": "Centre a spinner in a tall empty panel.",
        "solution": "grid place-items-center with a height such as min-h-64."
      },
      {
        "prompt": "Card wall, minimum 220px cards, no breakpoints.",
        "solution": "grid gap-4 grid-cols-[repeat(auto-fit,minmax(220px,1fr))]"
      },
      {
        "prompt": "Fix: class=\"grid cols-3\" shows one column. Why?",
        "solution": "cols-3 is not a utility. The correct class is grid-cols-3."
      }
    ]
  },
  "tailwind-6": {
    "prerequisites": [
      "Lessons 4 and 5: flex and grid layouts.",
      "Media queries from the CSS subject, retaught as prefixes."
    ],
    "sections": [
      {
        "heading": "Prefixes are minimum widths, read them literally",
        "explanation": "Read md: as from 768px upward. The scale: sm 640, md 768, lg 1024, xl 1280, 2xl 1536, all minimums. Unprefixed classes are the base every screen gets, so design the phone first. Note sm does not mean small phone: a 390px phone gets no sm styles. For the opposite direction, max-md: applies below 768px.",
        "code": "<h1 class=\"text-3xl font-bold md:text-5xl\">Hostel allocation</h1>\n<p class=\"text-base lg:text-lg\">Results for the new session are out.</p>",
        "checkpoint": "Predict the heading size at 360px, 700px, 800px and 1400px. Which widths change it?"
      },
      {
        "heading": "The container pattern every page needs",
        "explanation": "Left alone, text stretches across a 27-inch monitor in unreadable lines. The fix is a wrapper: mx-auto centres it, max-w-7xl caps it at 80rem, and px-4 or px-6 keeps content off the edges on phones, growing to lg:px-8 on desktop. The built-in container class instead snaps max-width to each breakpoint, but it neither centres nor pads by default, which surprises everyone once. Many teams skip container and standardise on the mx-auto max-w pattern because the cap is explicit. Either way, one wrapper per page section, reused everywhere.",
        "code": "<section class=\"mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8\">\n  <h2 class=\"text-2xl font-bold text-slate-900\">Departments</h2>\n</section>",
        "checkpoint": "Predict: at 1600px wide, how much empty space sits on each side of this section? At 360px, where does px-4 matter?"
      },
      {
        "heading": "Showing, hiding and reordering by width",
        "explanation": "hidden removes an element; md:block or md:flex brings it back from 768px. That pair builds the classic pattern: full nav on desktop, a menu button on phones, with md:hidden on the button. order- utilities can move a visual above text on mobile and beside it on desktop, but remember keyboard and screen reader order follow the HTML, so keep the document order sensible. Stacked variants combine conditions: md:hover:bg-emerald-600 means hover styling only from 768px up, and reading prefixes left to right as conditions keeps them understandable.",
        "code": "<nav class=\"hidden items-center gap-6 md:flex\">\n  <a href=\"#\">Courses</a><a href=\"#\">Fees</a><a href=\"#\">Hostels</a>\n</nav>\n<button class=\"rounded-lg border border-slate-300 px-3 py-2 md:hidden\">Menu</button>",
        "checkpoint": "Predict: at 500px, what navigation does a visitor see? At 900px? What must the Menu button still do for the page to work?"
      },
      {
        "heading": "Fluid between breakpoints, and testing honestly",
        "explanation": "Breakpoints are steps; screens are continuous. Fluid habits fill gaps: w-full with max-w caps, flex-wrap, auto-fit grids, aspect-video media. Test at 360px, 768px, 1280px and one awkward width like 900px. Horizontal phone scrolling means overflow: hunt w-screen, unbroken words needing break-words, or oversized grid minimums.",
        "code": "<img class=\"aspect-video w-full rounded-2xl object-cover\" src=\"campus.jpg\" alt=\"Main gate at dawn\">\n<div class=\"mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3\">Cards</div>",
        "checkpoint": "Predict: which single class here prevents the image distorting, and which prevents it overflowing?"
      }
    ],
    "workedExamples": [
      {
        "title": "Responsive header, predicted at three widths",
        "prompt": "Logo left, links hidden on phones, menu button on phones only, call-to-action always visible.",
        "reasoning": [
          "Base layout is the phone: logo, action, menu button in a flex row.",
          "hidden md:flex reveals links from 768px.",
          "md:hidden removes the menu button from 768px.",
          "The action button has no hiding classes, so it always shows."
        ],
        "solution": "<header class=\"flex items-center justify-between gap-4 px-4 py-3\">\n  <span class=\"font-bold text-slate-900\">Lordic Campus</span>\n  <nav class=\"hidden items-center gap-6 text-sm md:flex\">\n    <a href=\"#\">Courses</a><a href=\"#\">Fees</a><a href=\"#\">Hostels</a>\n  </nav>\n  <div class=\"flex items-center gap-2\">\n    <a class=\"rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white\" href=\"#\">Apply</a>\n    <button class=\"rounded-lg border border-slate-300 px-3 py-2 text-sm md:hidden\">Menu</button>\n  </div>\n</header>",
        "result": "360px: logo, Apply, Menu. 768px and up: logo, links, Apply, no Menu button.",
        "whyItWorks": "Each element declares its own visibility per width, so the header needs no separate mobile markup."
      },
      {
        "title": "Spot and fix: desktop-first thinking",
        "prompt": "Blessing builds a page with grid-cols-4 and text-5xl as base, then adds max-sm: patches everywhere when phones break. Fix the approach.",
        "reasoning": [
          "Base styles hit phones first, so a 4-column base crushes 360px screens.",
          "max-sm patches multiply because the foundation is wrong.",
          "Inverting to mobile base deletes most patches."
        ],
        "solution": "Rewrite as grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 and text-3xl md:text-5xl. Keep max- variants for rare one-off tweaks, not as the system.",
        "result": "Phones get one calm column; wider screens earn more columns.",
        "whyItWorks": "Mobile-first prefixes add complexity with space instead of subtracting it under pressure."
      }
    ],
    "guided": [
      {
        "prompt": "Hero text block: centred on phones, left-aligned from lg, capped width.",
        "hints": [
          "text-center is the base; lg:text-left overrides upward.",
          "mx-auto centres the block; lg:mx-0 releases it.",
          "max-w-2xl keeps lines readable at every width."
        ],
        "solution": "<div class=\"mx-auto max-w-2xl text-center lg:mx-0 lg:text-left\">\n  <h1 class=\"text-4xl font-bold tracking-tight text-slate-900\">Learn software engineering</h1>\n</div>",
        "explanation": "Alignment and centring flip together at lg, while the width cap applies throughout."
      }
    ],
    "misconceptions": [
      "sm: does not target small phones; it starts at 640px, above most phones.",
      "container does not centre or pad itself by default.",
      "Hiding navigation on mobile without a working menu button strands phone users.",
      "Designing desktop as base and patching down creates the mess mobile-first avoids."
    ],
    "transfer": "Take a page you built. Write its layout at 360, 768 and 1280px as predictions, then resize slowly from wide to narrow and note the exact width where anything breaks. Fix that width first.",
    "recap": [
      "Prefixes are minimum widths: sm 640, md 768, lg 1024, xl 1280.",
      "Base utilities are the phone design; prefixes enhance upward.",
      "mx-auto plus max-w plus px is the standard page wrapper.",
      "hidden with md:flex, and md:hidden, swap navigation by width."
    ],
    "practice": [
      {
        "prompt": "Two columns from 640px, four from 1024px, one below.",
        "solution": "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      },
      {
        "prompt": "Predict: p-4 md:p-8 at 700px and at 900px.",
        "solution": "16px at 700px, 32px at 900px."
      },
      {
        "prompt": "Centre content capped at 72rem with phone side padding.",
        "solution": "mx-auto max-w-6xl px-4"
      },
      {
        "prompt": "Show a sidebar only from lg upward.",
        "solution": "hidden lg:block"
      },
      {
        "prompt": "Heading 30px on phones, 36px from md, 48px from lg.",
        "solution": "text-3xl md:text-4xl lg:text-5xl"
      },
      {
        "prompt": "Why does sm:text-lg not affect a 390px phone?",
        "solution": "sm applies from 640px upward, and 390px is below that minimum."
      }
    ]
  },
  "tailwind-7": {
    "prerequisites": [
      "Lesson 6: variant prefixes as conditions.",
      "HTML form inputs, labels and buttons."
    ],
    "sections": [
      {
        "heading": "The everyday states: hover, active, focus",
        "explanation": "hover: restyles under a pointer, active: while pressed, focus: while focused. Pair hover with transition so changes glide. Keyboard users need focus-visible:, applied for Tab navigation: give controls a clear ring, such as focus-visible:outline-none with focus-visible:ring-2. Never remove outlines without replacement. Touch has no real hover, so nothing essential hides behind hover alone.",
        "code": "<button class=\"rounded-xl bg-emerald-700 px-4 py-2 font-semibold text-white transition hover:bg-emerald-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2\">\n  Pay fees\n</button>",
        "checkpoint": "Predict: Tab to this button, then click it with a mouse. When does the ring appear, and why the difference?"
      },
      {
        "heading": "group: children react to a parent",
        "explanation": "Put group on a card and group-hover: on children: hovering anywhere restyles them, titles recolour, arrows slide. group-focus-within: reacts when anything inside holds focus. Named groups, group/card with group-hover/card:, separate nested groups. This replaces JavaScript mouse listeners for pure styling.",
        "code": "<a href=\"#\" class=\"group block rounded-2xl border border-slate-200 p-5 transition hover:border-emerald-300 hover:shadow-md\">\n  <h3 class=\"font-semibold text-slate-900 group-hover:text-emerald-700\">Data structures</h3>\n  <p class=\"mt-1 text-sm text-slate-600\">Trees, graphs and hash tables.</p>\n  <span class=\"mt-3 inline-block text-sm font-medium text-emerald-700 transition group-hover:translate-x-1\">Open course</span>\n</a>",
        "checkpoint": "Predict: hovering the paragraph, not the title, still turns the title green. Why?"
      },
      {
        "heading": "peer: siblings react to an input",
        "explanation": "peer marks an input; following siblings use peer-checked:, peer-focus:, peer-invalid: or peer-disabled: to react. Order is law: the peer must come before the styled element in the HTML, because CSS sibling selectors only look forward. This powers custom checkboxes, floating labels and error text that appears when a field is invalid, all without JavaScript. A common build hides the real checkbox with sr-only, styles a box span with peer-checked:bg-emerald-700, and wraps both in a label so clicking anywhere toggles the input.",
        "code": "<label class=\"flex cursor-pointer items-center gap-3\">\n  <input type=\"checkbox\" class=\"peer sr-only\">\n  <span class=\"size-5 rounded border border-slate-300 peer-checked:border-emerald-700 peer-checked:bg-emerald-700\"></span>\n  <span class=\"text-slate-700 peer-checked:font-semibold peer-checked:text-slate-900\">Email me results</span>\n</label>",
        "checkpoint": "Predict: move the input after the two spans. What still works, and what silently stops?"
      },
      {
        "heading": "More conditions worth knowing",
        "explanation": "disabled: styles truly disabled buttons. first:, last:, odd:, even: style list positions. aria-expanded: and data- variants react to attributes JavaScript toggles. has-[:checked]: styles a parent from a checked child. before: and after: need content-[''] to exist. Stack conditions left to right: dark:md:hover: is dark, from md up, on hover.",
        "code": "<li class=\"border-b border-slate-100 py-3 last:border-b-0\">Course row</li>\n<button class=\"rounded-lg bg-emerald-700 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50\" disabled>Submit</button>",
        "checkpoint": "Predict: remove the disabled attribute but keep the classes. How does the button look, and is that honest UI?"
      }
    ],
    "workedExamples": [
      {
        "title": "Course card with group reactions",
        "prompt": "Whole card lifts on hover, title turns green, arrow slides, keyboard focus shows a ring on the card.",
        "reasoning": [
          "group on the link makes children react.",
          "hover:shadow-md and hover:-translate-y-0.5 lift the card, with transition.",
          "group-hover: handles title and arrow.",
          "focus-visible:ring-2 covers keyboard users."
        ],
        "solution": "<a href=\"#\" class=\"group block rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600\">\n  <h3 class=\"font-semibold text-slate-900 group-hover:text-emerald-700\">Operating systems</h3>\n  <p class=\"mt-1 text-sm text-slate-600\">Processes, memory and file systems.</p>\n  <span class=\"mt-3 inline-block font-medium text-emerald-700 transition group-hover:translate-x-1\">Start lesson</span>\n</a>",
        "result": "Mouse hover animates the card; Tab focus rings it; touch tap simply follows the link.",
        "whyItWorks": "One group ancestor coordinates child reactions, and focus-visible keeps keyboard parity."
      },
      {
        "title": "Spot and fix: the peer that never fires",
        "prompt": "A custom toggle puts the styled track span before the checkbox input with class peer, and peer-checked:bg-emerald-700 never applies. Fix it.",
        "reasoning": [
          "peer variants compile to a general sibling selector.",
          "Sibling selectors only reach elements after the peer.",
          "The track before the input can never match."
        ],
        "solution": "Move the input first inside the label, keep it sr-only, then the track and text spans after it with peer-checked: classes. No JavaScript needed.",
        "result": "Ticking the hidden checkbox now recolours the track and bolds the label.",
        "whyItWorks": "peer is order-sensitive by CSS design: input first, reactions after."
      }
    ],
    "guided": [
      {
        "prompt": "Show an error hint only when an email field is invalid and not empty-looking, using peer.",
        "hints": [
          "The input carries peer and type email with required.",
          "The hint follows it with hidden and peer-invalid:block.",
          "peer-placeholder-shown:hidden keeps it hidden before typing."
        ],
        "solution": "<div>\n  <input type=\"email\" required placeholder=\"you@school.edu\" class=\"peer w-full rounded-lg border border-slate-300 px-3 py-2 invalid:border-red-500\">\n  <p class=\"mt-1 hidden text-sm text-red-600 peer-invalid:block peer-placeholder-shown:hidden\">Enter a valid school email.</p>\n</div>",
        "explanation": "The hint appears only after typing something invalid, because placeholder-shown hides it while the field is empty."
      }
    ],
    "misconceptions": [
      "Hover-only menus exclude touch and keyboard users; every hover action needs another path.",
      "peer reactions must follow the input in the HTML or they never fire.",
      "Removing focus outlines without a ring replacement strands keyboard users.",
      "disabled: classes do nothing until the disabled attribute is set."
    ],
    "transfer": "Build a settings list with three peer toggles and one group-hover card. Test with mouse, touch emulation and Tab only, and write down any state a keyboard user cannot reach or see.",
    "recap": [
      "hover, active and focus-visible cover pointer and keyboard states.",
      "group lets descendants react to an ancestor; peer lets later siblings react to an input.",
      "first, last, odd, even, aria and has variants cover structural states.",
      "Stack variants left to right as conditions."
    ],
    "practice": [
      {
        "prompt": "Button darkens on hover and shrinks slightly when pressed.",
        "solution": "transition hover:bg-emerald-800 active:scale-95 on a bg-emerald-700 button."
      },
      {
        "prompt": "Title turns green when its card is hovered.",
        "solution": "group on the card, group-hover:text-emerald-700 on the title."
      },
      {
        "prompt": "Predict: peer input placed after its label text. peer-checked:font-bold on the text?",
        "solution": "Nothing happens. The styled element must follow the peer input."
      },
      {
        "prompt": "Remove the bottom border from the last list row only.",
        "solution": "last:border-b-0"
      },
      {
        "prompt": "Keyboard-only focus ring on a link.",
        "solution": "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
      },
      {
        "prompt": "Style a disabled submit button honestly.",
        "solution": "Set the disabled attribute, plus disabled:opacity-50 disabled:cursor-not-allowed."
      }
    ]
  },
  "tailwind-8": {
    "prerequisites": [
      "Lesson 3: colour shades and contrast. Lesson 7: variant prefixes.",
      "Basic JavaScript for a toggle button and localStorage."
    ],
    "sections": [
      {
        "heading": "Pair every surface with its dark partner",
        "explanation": "Dark mode is not automatic inversion; declare both designs. Page bg-slate-50 dark:bg-slate-950, card bg-white dark:bg-slate-900, text slate-900 with dark:slate-100, muted slate-600 with dark:slate-400, borders slate-200 with dark:slate-800. Dark surfaces lighten as they come forward. Accent buttons often stay emerald-700 in both modes. Predict the dark card before toggling.",
        "code": "<article class=\"rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900\">\n  <h3 class=\"font-semibold text-slate-900 dark:text-slate-100\">Exam timetable</h3>\n  <p class=\"mt-1 text-slate-600 dark:text-slate-400\">First semester, all departments.</p>\n</article>",
        "checkpoint": "Predict: which class pair controls the border in dark mode, and what happens if you forget it?"
      },
      {
        "heading": "Strategy one: follow the operating system",
        "explanation": "The default media strategy needs zero configuration and zero JavaScript: dark: variants compile inside a prefers-color-scheme media query, so the site matches the visitor system setting. For many content sites this is the right, honest choice. Its limit is control: a user whose phone is dark but who wants your site light has no say. Test it by flipping your operating system or browser theme, or emulating prefers-color-scheme in DevTools rendering settings.",
        "code": "/* No config needed. This compiles to a media query: */\n@media (prefers-color-scheme: dark) {\n  .dark\\:bg-slate-900 { background-color: rgb(15 23 42); }\n}",
        "checkpoint": "Predict: a visitor system is dark, your site uses the media strategy, and they look for a light toggle. What do they find?"
      },
      {
        "heading": "Strategy two: class toggle, persisted, no flash",
        "explanation": "darkMode class in config makes dark: respond to a dark class on html. A toggle flips it and saves to localStorage. The trap is flash: applying the class late shows a white blink. Fix it with a tiny head script reading storage, falling back to system preference, before first paint. Tailwind 4 uses a CSS custom variant instead; the pairing habit is identical.",
        "code": "// tailwind.config.js\ndarkMode: \"class\",\n\n<!-- In head, before CSS paints -->\n<script>\n  if (localStorage.theme === \"dark\" || (!localStorage.theme && matchMedia(\"(prefers-color-scheme: dark)\").matches)) {\n    document.documentElement.classList.add(\"dark\");\n  }\n</script>",
        "checkpoint": "Predict: remove the head script and keep the toggle. What does a returning dark-mode user see on every load?"
      },
      {
        "heading": "Contrast, images and the details people forget",
        "explanation": "Measure both modes: slate-400 on slate-900 is about 6.9 to 1 and passes; slate-500 there is about 3.8 to 1 and fails small text. Borders need dark partners or they glow; shadows vanish on dark, so borders separate. Dim photos with dark:brightness-90. Add color-scheme: dark in CSS so form controls stop rendering bright white.",
        "code": "<img class=\"rounded-xl dark:brightness-90\" src=\"campus.jpg\" alt=\"Campus at dusk\">\n<p class=\"text-slate-600 dark:text-slate-400\">Muted text that passes in both modes.</p>",
        "checkpoint": "Predict: muted text uses dark:text-slate-500 on a slate-900 card. Pass or fail, and what is the fix?"
      }
    ],
    "workedExamples": [
      {
        "title": "Theme a fees dashboard card both ways",
        "prompt": "Card, heading, muted line, amount and button, readable in light and dark.",
        "reasoning": [
          "Surface pair: bg-white with dark:bg-slate-900.",
          "Text pairs: slate-900 with slate-100, slate-600 with slate-400.",
          "Border pair: slate-200 with slate-800.",
          "Button stays emerald-700 with white text in both modes."
        ],
        "solution": "<article class=\"rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900\">\n  <p class=\"text-sm text-slate-600 dark:text-slate-400\">Outstanding balance</p>\n  <p class=\"mt-1 text-3xl font-bold text-slate-900 dark:text-slate-100\">NGN 45,000</p>\n  <button class=\"mt-4 h-11 w-full rounded-xl bg-emerald-700 font-semibold text-white hover:bg-emerald-800\">Pay now</button>\n</article>",
        "result": "The card reads clearly in both themes with no glaring borders or vanishing text.",
        "whyItWorks": "Every colour decision was made twice, once per mode, instead of hoping inversion works."
      },
      {
        "title": "Spot and fix: the toggle that does nothing",
        "prompt": "A student adds a button toggling the dark class on html, but dark: styles never change. The config has no darkMode setting. Diagnose.",
        "reasoning": [
          "Default strategy is media, so dark: listens to the operating system.",
          "The dark class is ignored under the media strategy.",
          "The button code is fine; the config is missing."
        ],
        "solution": "Add darkMode: \"class\" to tailwind.config.js, rebuild, and keep the toggle plus the head script for persistence without flash.",
        "result": "The toggle now switches themes instantly and the choice survives reloads.",
        "whyItWorks": "dark: variants need a strategy that matches how you intend to trigger them."
      }
    ],
    "guided": [
      {
        "prompt": "Add a sun and moon toggle that swaps its own icon in dark mode.",
        "hints": [
          "Two icons, one hidden per mode.",
          "dark:hidden hides the moon in dark mode.",
          "hidden dark:block reveals the sun only in dark mode."
        ],
        "solution": "<button id=\"theme-toggle\" class=\"rounded-lg border border-slate-300 p-2 dark:border-slate-700\" aria-label=\"Toggle theme\">\n  <span class=\"dark:hidden\">Moon icon</span>\n  <span class=\"hidden dark:block\">Sun icon</span>\n</button>",
        "explanation": "Each icon declares its own visibility per mode, so the button always offers the opposite theme."
      }
    ],
    "misconceptions": [
      "Dark mode is not free inversion; unpaired colours stay light and glare.",
      "The class toggle does nothing until darkMode is set to class in config.",
      "Applying the saved theme after page load causes a white flash for dark users.",
      "Muted text that passes on white often fails on dark surfaces; measure both."
    ],
    "transfer": "Take your project page and add dark partners to every colour class. Toggle both ways, screenshot each, and list anything still glaring, invisible or low contrast. Fix the list, not your memory of it.",
    "recap": [
      "dark: pairs declare a second design, surface by surface.",
      "Media strategy follows the system with zero config.",
      "Class strategy plus a head script gives a persisted, flash-free toggle.",
      "Borders, muted text, images and color-scheme need dark attention too."
    ],
    "practice": [
      {
        "prompt": "Page background and text, both modes.",
        "solution": "bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100"
      },
      {
        "prompt": "Which config line enables a class toggle in Tailwind 3.4?",
        "solution": "darkMode: \"class\" in tailwind.config.js."
      },
      {
        "prompt": "Predict: bg-white card, no dark class, system in dark mode with media strategy.",
        "solution": "The card stays white, because no dark: variant was declared for it."
      },
      {
        "prompt": "Muted text pair that passes in both modes.",
        "solution": "text-slate-600 dark:text-slate-400"
      },
      {
        "prompt": "Hide an element only in dark mode.",
        "solution": "dark:hidden"
      },
      {
        "prompt": "Why put the theme script in the head?",
        "solution": "So the dark class is set before first paint, preventing a flash of the wrong theme."
      }
    ]
  },
  "tailwind-9": {
    "prerequisites": [
      "Lesson 7: states, peer and focus-visible. Lesson 8: dark pairs.",
      "HTML form elements, labels and input types."
    ],
    "sections": [
      {
        "heading": "The field recipe: label, input, hint, error",
        "explanation": "Every field is label, input, hint and error slot. The recipe decodes as full width, rounded, slate border, 12px side and 8px vertical padding, muted placeholder, emerald border and soft ring on focus. Labels stay visible because placeholders vanish while typing. In React classes live in className and labels use htmlFor; utilities do not change.",
        "code": "<div>\n  <label for=\"email\" class=\"block text-sm font-medium text-slate-700\">School email</label>\n  <input id=\"email\" type=\"email\" placeholder=\"you@school.edu\" class=\"mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30\">\n  <p class=\"mt-1 text-sm text-slate-500\">We send your receipt here.</p>\n</div>",
        "checkpoint": "Predict: click the label text. What happens to the input, and which attributes cause it?"
      },
      {
        "heading": "Selects, checkboxes, radios and file inputs",
        "explanation": "accent-emerald-600 recolours native checkboxes and radios in one class. appearance-none strips a select for a custom chevron, but then you own every state. file: styles the upload button. Keep native elements where possible: they bring keyboard support, screen reader announcements and mobile pickers custom divs rebuild badly.",
        "code": "<label class=\"flex items-center gap-2 text-sm text-slate-700\">\n  <input type=\"checkbox\" class=\"size-4 rounded accent-emerald-600\">\n  I agree to the hostel rules\n</label>\n<input type=\"file\" class=\"mt-3 block text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:font-medium file:text-emerald-700\">",
        "checkpoint": "Predict: remove accent-emerald-600. What colour is the tick, and who decides?"
      },
      {
        "heading": "Button variants from one base recipe",
        "explanation": "Base recipe: inline-flex items-center justify-center gap-2 rounded-xl px-4 h-11 font-semibold transition. Primary adds bg-emerald-700 text-white hover:bg-emerald-800; secondary a slate border on white; danger bg-red-600. Every variant keeps focus-visible rings and honest disabled states. One primary action per view.",
        "code": "<button class=\"inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50\">Save changes</button>\n<button class=\"inline-flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 font-semibold text-slate-700 transition hover:bg-slate-50\">Cancel</button>",
        "checkpoint": "Predict: which classes do both buttons share, and which single swap turns secondary into danger?"
      },
      {
        "heading": "Cards and list rows that stay consistent",
        "explanation": "Card recipe: rounded-2xl border border-slate-200 bg-white p-5 shadow-sm, plus dark partners. Header rows use flex justify-between; body text slate-600. divide-y divide-slate-100 draws hairlines between stacked rows. ring-1 ring-black/5 gives a softer translucent edge than border.",
        "code": "<section class=\"rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900\">\n  <h3 class=\"font-semibold text-slate-900 dark:text-slate-100\">Recent payments</h3>\n  <ul class=\"mt-2 divide-y divide-slate-100 dark:divide-slate-800\">\n    <li class=\"flex items-center justify-between py-3\"><span>School fees</span><span class=\"font-semibold\">NGN 45,000</span></li>\n    <li class=\"flex items-center justify-between py-3\"><span>Hostel</span><span class=\"font-semibold\">NGN 30,000</span></li>\n  </ul>\n</section>",
        "checkpoint": "Predict: how many hairlines appear between three rows, and why not above the first?"
      }
    ],
    "workedExamples": [
      {
        "title": "Registration form, complete and keyboard-safe",
        "prompt": "Name, email, password, terms checkbox and a primary submit, with focus rings and a disabled state ready.",
        "reasoning": [
          "Each field repeats the label plus input recipe.",
          "type email and type password bring native validation and masking.",
          "accent-emerald-600 brands the checkbox natively.",
          "Submit uses the primary recipe at h-11 full width."
        ],
        "solution": "<form class=\"mx-auto w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6\">\n  <div>\n    <label for=\"name\" class=\"block text-sm font-medium text-slate-700\">Full name</label>\n    <input id=\"name\" class=\"mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30\">\n  </div>\n  <div>\n    <label for=\"mail\" class=\"block text-sm font-medium text-slate-700\">Email</label>\n    <input id=\"mail\" type=\"email\" class=\"mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30\">\n  </div>\n  <label class=\"flex items-center gap-2 text-sm text-slate-700\"><input type=\"checkbox\" class=\"size-4 accent-emerald-600\"> Accept the terms</label>\n  <button class=\"h-11 w-full rounded-xl bg-emerald-700 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600\">Create account</button>\n</form>",
        "result": "A tidy form that Tabs in order with a visible ring on every stop.",
        "whyItWorks": "Repeated recipes keep fields identical; native types and labels keep it accessible for free."
      },
      {
        "title": "Spot and fix: the invisible focus and tiny button",
        "prompt": "A form uses focus:outline-none with nothing else, buttons at h-8 text-xs, and placeholders instead of labels. Name all three failures and fix them.",
        "reasoning": [
          "Outline removed with no ring strands keyboard users.",
          "h-8 is 32px, under the 44px touch guidance, and text-xs is hard to read.",
          "Placeholders vanish while typing and are not labels for screen readers."
        ],
        "solution": "Add focus:ring-2 focus:ring-emerald-600/30 with a border colour change, raise buttons to h-11 with text-sm or base, and add visible labels tied with for and id, keeping placeholders as examples only.",
        "result": "Keyboard focus is visible, thumbs hit buttons first try, and fields stay labelled while typing.",
        "whyItWorks": "Each fix restores information the design had deleted: focus position, target size and field purpose."
      }
    ],
    "guided": [
      {
        "prompt": "Password field with a show toggle button inside the field edge.",
        "hints": [
          "Wrap input and button in a relative container.",
          "The button is absolute right-2, vertically centred.",
          "Give the input pr-16 so text never slides under the button."
        ],
        "solution": "<div class=\"relative\">\n  <input type=\"password\" class=\"w-full rounded-lg border border-slate-300 py-2 pl-3 pr-16 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30\">\n  <button type=\"button\" class=\"absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-sm font-medium text-emerald-700 hover:bg-emerald-50\">Show</button>\n</div>",
        "explanation": "Relative parent anchors the absolute button, and right padding reserves its space inside the input."
      }
    ],
    "misconceptions": [
      "Placeholders are examples, not labels; they vanish and often fail contrast.",
      "focus:outline-none without a ring replacement breaks keyboard use.",
      "Custom div dropdowns rebuild badly what native select gives free.",
      "Five primary buttons on one screen means no primary action."
    ],
    "transfer": "Rebuild a form from an app you use with the field recipe. Tab through it, submit it empty, and check error visibility, focus order and touch target sizes on a 360px preview.",
    "recap": [
      "Fields are label, input, hint and error, in that order.",
      "accent- brands native checkboxes; file: styles uploads.",
      "Buttons share one base recipe with colour variants.",
      "Cards and divide-y rows reuse one surface recipe everywhere."
    ],
    "practice": [
      {
        "prompt": "Style placeholder text muted.",
        "solution": "placeholder:text-slate-400"
      },
      {
        "prompt": "Brand a native checkbox green.",
        "solution": "accent-emerald-600"
      },
      {
        "prompt": "Primary button, 44px, full width, hover darker.",
        "solution": "h-11 w-full rounded-xl bg-emerald-700 font-semibold text-white transition hover:bg-emerald-800"
      },
      {
        "prompt": "Hairlines between list rows.",
        "solution": "divide-y divide-slate-100 on the parent list."
      },
      {
        "prompt": "Predict: input with focus:outline-none only. Keyboard user experience?",
        "solution": "No visible focus indicator, so they cannot tell which field is active."
      },
      {
        "prompt": "Secondary button recipe in one line.",
        "solution": "inline-flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 font-semibold text-slate-700 transition hover:bg-slate-50"
      }
    ]
  },
  "tailwind-10": {
    "prerequisites": [
      "Lesson 7: hover and group states.",
      "CSS transitions and transforms from the CSS subject."
    ],
    "sections": [
      {
        "heading": "Transitions: property, duration, easing",
        "explanation": "transition alone animates common properties over 150ms. Narrow it with transition-colors, transition-transform, transition-shadow or transition-opacity when you know what changes, and widen with transition-all only when you mean it. duration-200, duration-300 and duration-500 set milliseconds; ease-out suits entrances, ease-in exits, ease-in-out both. delay-75 staggers group children. The rule: put transition on the base element, not inside hover:, or the return trip snaps while the arrival glides. Predict both directions before testing.",
        "code": "<button class=\"rounded-xl bg-emerald-700 px-4 py-2 text-white transition-colors duration-200 hover:bg-emerald-800\">Save</button>\n<article class=\"rounded-2xl border border-slate-200 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg\">Card</article>",
        "checkpoint": "Predict: move transition into hover: on the card. Which direction of the lift animates, and which snaps?"
      },
      {
        "heading": "Transforms compose: scale, rotate, translate",
        "explanation": "scale-95 and scale-105 shrink or grow, rotate-45 and -rotate-6 turn, translate-x-1 and -translate-y-2 shift by spacing steps, and origin-top-left changes the pivot. In Tailwind 3.4 these compose through CSS variables, so hover:scale-105 hover:rotate-2 combines instead of overriding. Transforms do not affect layout: neighbours ignore the moved element, which is why lifted cards overlap gracefully instead of pushing content. active:scale-95 gives buttons a pressed feel, and group-hover:rotate-180 flips a dropdown chevron when its parent opens or hovers.",
        "code": "<button class=\"rounded-xl bg-emerald-700 px-4 py-2 text-white transition active:scale-95\">Press me</button>\n<span class=\"inline-block transition group-hover:rotate-180\">Chevron</span>",
        "checkpoint": "Predict: a card scales to 105 percent on hover. Do its neighbours move? What covers what?"
      },
      {
        "heading": "Built-in animations and custom keyframes",
        "explanation": "animate-spin rotates a loader icon, animate-ping expands a notification dot, animate-pulse fades skeletons, and animate-bounce nudges a scroll hint. For custom motion, define keyframes in the theme config under extend with an animation entry, or use an arbitrary animate-[wiggle_1s_ease-in-out_infinite] after defining wiggle keyframes in your CSS. Arbitrary animation without defined keyframes does nothing, silently, like every Tailwind typo. Keep loops rare: constant motion beside text people are reading is a tax on attention, and spinners should stop when loading stops.",
        "code": "<span class=\"inline-block size-5 animate-spin rounded-full border-2 border-slate-300 border-t-emerald-600\"></span>\n<div class=\"animate-pulse space-y-3\">\n  <div class=\"h-4 w-2/3 rounded bg-slate-200\"></div>\n  <div class=\"h-4 w-full rounded bg-slate-200\"></div>\n</div>",
        "checkpoint": "Predict: the spinner is a bordered circle with one green edge. Why does spinning read as loading?"
      },
      {
        "heading": "Reduced motion is a requirement, not a nicety",
        "explanation": "Some users set prefers-reduced-motion because animation causes dizziness or nausea. motion-reduce:animate-none stops loops, motion-reduce:transition-none removes glides, and motion-safe: applies fancy motion only when the user has not opted out. A good default: decorative animation gets motion-safe:, essential feedback like a colour change can stay. Test by emulating reduced motion in DevTools rendering settings. Vestibular disorders are common enough that ignoring this setting is an accessibility bug, not a style choice.",
        "code": "<div class=\"animate-bounce motion-reduce:animate-none\">Scroll hint</div>\n<article class=\"transition motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0\">Card</article>",
        "checkpoint": "Predict: with reduced motion on, what does the card do on hover now, and what feedback remains?"
      }
    ],
    "workedExamples": [
      {
        "title": "Loading button with spinner and honest state",
        "prompt": "Button shows a spinner and Saving text, disabled while saving, layout does not jump.",
        "reasoning": [
          "disabled attribute plus disabled:opacity-70 prevents double submits.",
          "animate-spin on a bordered circle makes the loader.",
          "inline-flex with gap-2 keeps icon and text aligned.",
          "motion-reduce:animate-none calms the spin for sensitive users."
        ],
        "solution": "<button disabled class=\"inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70\">\n  <span class=\"size-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none\"></span>\n  Saving\n</button>",
        "result": "The button communicates progress, blocks repeat clicks and keeps its size.",
        "whyItWorks": "State, motion and disabled behaviour agree, so users trust what the interface says."
      },
      {
        "title": "Spot and fix: animating layout properties",
        "prompt": "A sidebar animates with transition-all and hover:w-64 from w-16, and the whole page judders as text reflows every frame. Fix the approach.",
        "reasoning": [
          "Width changes force layout recalculation each frame.",
          "transition-all also animates unintended properties.",
          "Transform and opacity are the smooth properties."
        ],
        "solution": "Animate transform instead: keep the sidebar fixed width and slide it with -translate-x-full to translate-x-0 using transition-transform, overlaying content, or accept an instant width change with transition-colors only on inner items.",
        "result": "The sidebar glides without reflowing the page.",
        "whyItWorks": "Composited properties move pixels; layout properties rebuild the page sixty times a second."
      }
    ],
    "guided": [
      {
        "prompt": "Skeleton card for a loading course list, calm under reduced motion.",
        "hints": [
          "animate-pulse on the wrapper fades all bars together.",
          "Bars are slate-200 rounded blocks at text heights.",
          "motion-reduce:animate-none respects the setting.",
          "aria-hidden keeps decoration from screen readers; add a status text."
        ],
        "solution": "<div class=\"animate-pulse rounded-2xl border border-slate-200 p-5 motion-reduce:animate-none\" aria-hidden=\"true\">\n  <div class=\"h-5 w-1/2 rounded bg-slate-200\"></div>\n  <div class=\"mt-3 h-4 w-full rounded bg-slate-200\"></div>\n  <div class=\"mt-2 h-4 w-2/3 rounded bg-slate-200\"></div>\n</div>\n<p class=\"sr-only\" role=\"status\">Loading courses</p>",
        "explanation": "Sighted users see a pulsing placeholder; screen readers hear a loading status instead of empty boxes."
      }
    ],
    "misconceptions": [
      "transition inside hover: animates arrival only; the return snaps.",
      "Animating width, margin or top causes layout judder; transform and opacity stay smooth.",
      "Arbitrary animate-[...] needs keyframes defined somewhere or nothing moves.",
      "Ignoring prefers-reduced-motion is an accessibility failure."
    ],
    "transfer": "Audit a page you built for motion. List every animation, its purpose in one phrase, and its reduced-motion behaviour. Delete any animation whose purpose you cannot state.",
    "recap": [
      "transition on the base element, with duration and easing chosen deliberately.",
      "Transforms compose and never disturb layout.",
      "spin, ping, pulse and bounce cover common loading and hint patterns.",
      "motion-reduce and motion-safe respect user settings."
    ],
    "practice": [
      {
        "prompt": "Card lifts 4px with a growing shadow on hover, smoothly.",
        "solution": "transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      },
      {
        "prompt": "Button pressed effect.",
        "solution": "transition active:scale-95"
      },
      {
        "prompt": "Predict: hover:scale-110 without transition. Result?",
        "solution": "The element jumps instantly to 110 percent and back, with no glide."
      },
      {
        "prompt": "Stop a bounce for reduced-motion users.",
        "solution": "animate-bounce motion-reduce:animate-none"
      },
      {
        "prompt": "Chevron flips when its group is hovered.",
        "solution": "transition group-hover:rotate-180 on the chevron inside a group parent."
      },
      {
        "prompt": "Why is transition-all risky?",
        "solution": "It animates every changing property, including layout ones, causing judder and surprises. Name the property instead."
      }
    ]
  },
  "tailwind-11": {
    "prerequisites": [
      "Lesson 3: palette shades. Lesson 1: config and content array.",
      "CSS custom properties from the CSS subject."
    ],
    "sections": [
      {
        "heading": "extend adds, theme replaces: choose on purpose",
        "explanation": "Theme namespaces feed utilities: colors feeds bg- and text-, fontFamily feeds font-, boxShadow feeds shadow-. Under extend they merge with defaults. Directly under theme they replace the namespace, so theme.colors with only your brand deletes slate and emerald silently. This platform extends with ink, gold and paper, keeping defaults beside its brand.",
        "code": "// tailwind.config.js\ntheme: {\n  extend: {\n    colors: {\n      ink: { 900: \"#0f1730\", 950: \"#080d1d\" },\n      gold: { 500: \"#b8902a\", 600: \"#936f20\" },\n      paper: \"#f7f5ef\",\n    },\n  },\n}",
        "checkpoint": "Predict: with this config, do bg-slate-100 and bg-ink-900 both work? What if colors sat directly under theme?"
      },
      {
        "heading": "Fonts, shadows and radii as tokens",
        "explanation": "fontFamily.sans under extend replaces the sans stack, keeping serif and mono. Add font-display for headings. shadow-card and rounded-card turn repeated arbitrary values into tokens. Name tokens by role, not appearance: bg-brand-600 survives a rebrand to purple; a green name lying about purple does not.",
        "code": "extend: {\n  fontFamily: {\n    sans: [\"Inter\", \"system-ui\", \"sans-serif\"],\n    display: [\"Georgia\", \"serif\"],\n  },\n  boxShadow: { card: \"0 1px 3px rgb(15 23 42 / 0.08)\" },\n}",
        "checkpoint": "Predict: which classes exist after this config that did not before? Name three."
      },
      {
        "heading": "CSS variables behind theme colours",
        "explanation": "Backing a colour with a CSS variable lets runtime code, a theme switcher or a tenant brand change values without rebuilding. Store raw channels, such as --brand: 4 120 87, and reference them as rgb(var(--brand) / <alpha-value>). The alpha placeholder is where Tailwind writes opacity from modifiers, so bg-brand-600/50 keeps working. Store a hex in the variable instead and the modifier breaks, because rgb of a hex is invalid. Variables also power per-component theming: set --brand on a section and every brand utility inside follows.",
        "code": ":root { --brand: 4 120 87; }\n\n// config\nextend: { colors: { brand: \"rgb(var(--brand) / <alpha-value>)\" } }\n\n<!-- Then both work, including opacity -->\n<div class=\"bg-brand text-white\">Solid</div>\n<div class=\"bg-brand/50\">Half opacity</div>",
        "checkpoint": "Predict: --brand holds #047857 and config uses var(--brand) directly. Which breaks first, bg-brand or bg-brand/50?"
      },
      {
        "heading": "Arbitrary values versus tokens, and Tailwind 4 honesty",
        "explanation": "One-off values belong in brackets: bg-[#0f1730]. The third repeat earns promotion to a token. Arbitrary properties such as [--brand:4_120_87] set variables inline. Tailwind 4 moves themes into CSS @theme with the same utility names; the token thinking transfers, only the format changes.",
        "code": "<section class=\"[--brand:147_51_234]\">\n  <button class=\"bg-brand px-4 py-2 text-white\">Purple tenant button</button>\n</section>",
        "checkpoint": "Predict: the button uses bg-brand with no shade number. What config shape makes that valid?"
      }
    ],
    "workedExamples": [
      {
        "title": "Brand a project without breaking defaults",
        "prompt": "Add an emerald-like brand scale, a display font and a card shadow, keeping slate utilities alive.",
        "reasoning": [
          "Everything goes under extend so defaults survive.",
          "Brand shades follow the 50 to 950 pattern for predictability.",
          "fontFamily.display creates font-display.",
          "boxShadow.card creates shadow-card."
        ],
        "solution": "extend: {\n  colors: { brand: { 50: \"#ecfdf5\", 100: \"#d1fae5\", 600: \"#059669\", 700: \"#047857\", 900: \"#064e3b\" } },\n  fontFamily: { display: [\"Georgia\", \"serif\"] },\n  boxShadow: { card: \"0 1px 3px rgb(15 23 42 / 0.08), 0 8px 24px rgb(15 23 42 / 0.06)\" },\n}\n\n<h1 class=\"font-display text-brand-900\">Lordic Campus</h1>\n<article class=\"rounded-2xl bg-white p-5 shadow-card\">Fees</article>",
        "result": "bg-brand-700, text-brand-900, font-display and shadow-card all generate, and bg-slate-100 still works.",
        "whyItWorks": "extend merges brand tokens into the default system instead of replacing it."
      },
      {
        "title": "Spot and fix: the vanished palette",
        "prompt": "After adding brand colours, every slate and emerald class across the site stops working. The config has theme: { colors: { brand: {...} } }. Diagnose and fix.",
        "reasoning": [
          "theme.colors replaces the entire palette.",
          "Slate and emerald no longer exist, so their classes generate nothing.",
          "No error appears, matching the silent-failure pattern."
        ],
        "solution": "Move colors under theme.extend so brand merges with defaults. Rebuild and confirm bg-slate-100 and bg-brand-600 both generate.",
        "result": "Brand and default palettes coexist again.",
        "whyItWorks": "extend is additive; direct theme keys are replacement, and the difference is the whole lesson."
      }
    ],
    "guided": [
      {
        "prompt": "Make one section use a different brand colour without new classes.",
        "hints": [
          "Brand colour must be variable-backed in config.",
          "Set the variable on the section with an arbitrary property.",
          "Underscores replace spaces in the channel list."
        ],
        "solution": "<section class=\"[--brand:37_99_235]\">\n  <button class=\"bg-brand px-4 py-2 text-white\">Blue section button</button>\n</section>",
        "explanation": "The variable cascades to descendants, so the same bg-brand class renders blue inside this section only."
      }
    ],
    "misconceptions": [
      "theme.colors replaces the palette; theme.extend.colors adds to it.",
      "Hex-valued variables break opacity modifiers; store RGB channels.",
      "Naming tokens by appearance, like green, lies after a rebrand.",
      "Repeated arbitrary values are unpromoted tokens asking for a name."
    ],
    "transfer": "Audit your project classes for repeated arbitrary values and hard-coded hex colours. Promote the top three to theme tokens, rebuild, and confirm nothing visual changed.",
    "recap": [
      "extend merges brand tokens with defaults; theme keys replace.",
      "Colors, fonts, shadows and radii become named utilities.",
      "Variable-backed colours need RGB channels plus alpha-value.",
      "Tailwind 4 moves tokens into CSS @theme; the thinking transfers."
    ],
    "practice": [
      {
        "prompt": "Add a paper colour #f7f5ef under extend. Which class uses it?",
        "solution": "bg-paper, also text-paper and border-paper."
      },
      {
        "prompt": "Predict: theme.fontFamily with only display set. What happens to font-sans?",
        "solution": "It disappears, because fontFamily was replaced. Put display under extend to keep sans, serif and mono."
      },
      {
        "prompt": "Write the config colour for a variable --ink with opacity support.",
        "solution": "ink: \"rgb(var(--ink) / <alpha-value>)\" with --ink holding channels such as 15 23 48."
      },
      {
        "prompt": "Promote shadow-[0_1px_3px_rgba(0,0,0,0.08)] used nine times.",
        "solution": "Add boxShadow: { card: \"0 1px 3px rgb(0 0 0 / 0.08)\" } under extend and use shadow-card."
      },
      {
        "prompt": "Which class sets a CSS variable on one element?",
        "solution": "An arbitrary property such as [--brand:4_120_87]."
      },
      {
        "prompt": "Name tokens by role: a colour used for prices today, maybe links tomorrow.",
        "solution": "brand or accent, not price-green, so the name survives reuse and rebrands."
      }
    ]
  },
  "tailwind-12": {
    "prerequisites": [
      "Lesson 9: button and card recipes. Lesson 11: theme tokens.",
      "Your framework component basics, if you use one."
    ],
    "sections": [
      {
        "heading": "Repetition is a signal, not a sin",
        "explanation": "Utilities repeat by design. Extract when a recipe repeats with meaning: the primary button on nine screens. Too early builds abstractions for one use; too late means editing forty files per change. Rule: third repetition earns extraction, named from the domain, such as CourseCard, not Box2.",
        "code": "<!-- Repeated three times: extract me -->\n<button class=\"inline-flex h-11 items-center justify-center rounded-xl bg-emerald-700 px-4 font-semibold text-white transition hover:bg-emerald-800\">Pay</button>",
        "checkpoint": "Predict: the brand colour changes. With copy-pasted classes, how many edits? With one component?"
      },
      {
        "heading": "Components first: props carry the variants",
        "explanation": "A Button component holds the base recipe and maps a variant prop to colour classes. Crucially, variant classes must be complete strings in a lookup object so the scanner finds them; dynamically built names never generate. Components reuse structure and behaviour too, which @apply cannot.",
        "code": "const variants = {\n  primary: \"bg-emerald-700 text-white hover:bg-emerald-800\",\n  secondary: \"border border-slate-300 bg-white text-slate-700 hover:bg-slate-50\",\n  danger: \"bg-red-600 text-white hover:bg-red-700\",\n};\n// className={\"inline-flex h-11 items-center justify-center rounded-xl px-4 font-semibold transition \" + variants[variant]}",
        "checkpoint": "Predict: why does the lookup object work while a template string building bg-${colour}-600 fails?"
      },
      {
        "heading": "@apply in layers: the honest use case",
        "explanation": "Without components, @apply inside @layer components names a recipe once, such as .btn-primary. Layer order, base then components then utilities, lets markup utilities override component classes. @apply cannot accept props or slots; it is a naming tool for static contexts, not a component system.",
        "code": "@layer components {\n  .btn-primary {\n    @apply inline-flex h-11 items-center justify-center rounded-xl bg-emerald-700 px-4 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600;\n  }\n  .card {\n    @apply rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900;\n  }\n}",
        "checkpoint": "Predict: markup uses class btn-primary px-8. Which padding wins, and which layer rule decides?"
      },
      {
        "heading": "The cautions, stated plainly",
        "explanation": "Every @apply copies declarations into CSS, so twenty component classes can outweigh the utilities replaced. Design hides in a stylesheet again; markup stops showing what elements look like. A handful of stable recipes in static HTML is sensible. Rebuilding a hand-written framework from @apply and calling it Tailwind is the failure mode.",
        "code": "/* Smell: a whole framework rebuilt with @apply */\n@layer components {\n  .sidebar-link { @apply flex items-center gap-3 rounded-lg px-3 py-2 text-sm; }\n  .sidebar-link-active { @apply bg-emerald-50 font-semibold text-emerald-700; }\n  /* ...forty more, each duplicating CSS... */\n}",
        "checkpoint": "Predict: which grows the shipped CSS more, forty @apply classes or forty elements sharing utilities? Why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Extract a Button component with variants",
        "prompt": "Primary, secondary and danger buttons appear across a fees app with identical shape.",
        "reasoning": [
          "Base recipe holds shape, size and focus behaviour.",
          "Variant lookup holds complete class strings for the scanner.",
          "Callers pass variant and children; extra classes merge last."
        ],
        "solution": "function Button({ variant = \"primary\", className = \"\", ...props }) {\n  const base = \"inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:cursor-not-allowed disabled:opacity-50\";\n  const styles = {\n    primary: \"bg-emerald-700 text-white hover:bg-emerald-800\",\n    secondary: \"border border-slate-300 bg-white text-slate-700 hover:bg-slate-50\",\n    danger: \"bg-red-600 text-white hover:bg-red-700\",\n  };\n  return <button className={base + \" \" + styles[variant] + \" \" + className} {...props} />;\n}",
        "result": "One recipe, three variants, every screen consistent, and a brand change edits one file.",
        "whyItWorks": "Components reuse markup, classes and behaviour together, which is why they beat @apply where they exist."
      },
      {
        "title": "Spot and fix: dynamic class construction",
        "prompt": "A badge builds its colour as bg-${tone}-100 text-${tone}-700 and renders unstyled in production while looking fine in a demo with the CDN. Diagnose.",
        "reasoning": [
          "The build scanner reads source text for complete class names.",
          "bg-${tone}-100 is not a complete class, so nothing generates.",
          "The CDN compiles at runtime in the browser, hiding the bug until production."
        ],
        "solution": "Use a lookup object with complete strings: const tones = { green: \"bg-emerald-100 text-emerald-700\", amber: \"bg-amber-100 text-amber-700\", red: \"bg-red-100 text-red-700\" }; then pick tones[tone].",
        "result": "Every tone generates at build time and the badge is styled in production.",
        "whyItWorks": "Tailwind generates what it can see as whole class names in source files, nothing more."
      }
    ],
    "guided": [
      {
        "prompt": "Static HTML site, no framework: name the card and button recipes once.",
        "hints": [
          "Use @layer components so utilities can override.",
          "Keep the recipe count small and stable.",
          "Dark pairs go inside the @apply list."
        ],
        "solution": "@layer components {\n  .btn-primary { @apply inline-flex h-11 items-center justify-center rounded-xl bg-emerald-700 px-4 font-semibold text-white transition hover:bg-emerald-800; }\n  .card { @apply rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900; }\n}",
        "explanation": "Two named recipes serve the whole static site, and a utility like px-8 in markup still overrides when needed."
      }
    ],
    "misconceptions": [
      "@apply is not the component system; it cannot take props or logic.",
      "Dynamically built class names are invisible to the scanner and generate nothing.",
      "Heavy @apply duplicates CSS and hides design from markup, undoing utility benefits.",
      "Extracting on first use builds abstractions nobody needed."
    ],
    "transfer": "Search your project for its most repeated class recipe. Extract it the right way for your stack, then change its colour in one place and confirm every instance followed.",
    "recap": [
      "Third repetition earns extraction, named by domain meaning.",
      "Components first; @apply for static contexts in @layer components.",
      "Variant classes must be complete strings the scanner can see.",
      "Utilities in markup must remain able to override component classes."
    ],
    "practice": [
      {
        "prompt": "Where does a .btn-primary @apply class belong?",
        "solution": "@layer components in your CSS entry."
      },
      {
        "prompt": "Predict: class=\"btn-primary px-8\" where btn-primary applies px-4. Result?",
        "solution": "px-8 wins, because utilities layer comes after components layer."
      },
      {
        "prompt": "Fix: className={\"bg-\" + colour + \"-600\"}.",
        "solution": "Use a lookup object of complete class strings keyed by colour name."
      },
      {
        "prompt": "When is @apply the right tool?",
        "solution": "Static HTML, CMS or email contexts with a few stable recipes and no components."
      },
      {
        "prompt": "Name an extracted card component well.",
        "solution": "CourseCard or FeeSummary, from the domain, not CardBox2."
      },
      {
        "prompt": "Why can @apply grow shipped CSS?",
        "solution": "Each use copies declarations into the stylesheet, while shared utilities generate once."
      }
    ]
  },
  "tailwind-13": {
    "prerequisites": [
      "Lesson 7: focus states. Lesson 10: reduced motion. Lesson 12: dynamic classes.",
      "WCAG basics: contrast, target size and keyboard access."
    ],
    "sections": [
      {
        "heading": "Accessibility habits Tailwind cannot choose for you",
        "explanation": "Icon buttons need aria-label or sr-only text. Focus must show: focus-visible:ring-2, never outline-none alone. Targets need size-11 hit areas. Colour is never the only signal: errors get text plus red border. Contrast gets measured in both modes. These are class choices on every element.",
        "code": "<button class=\"inline-flex size-11 items-center justify-center rounded-lg hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600\" aria-label=\"Close dialog\">\n  <span aria-hidden=\"true\">X</span>\n</button>\n<a href=\"#\" class=\"sr-only focus:not-sr-only\">Skip to content</a>",
        "checkpoint": "Predict: what does a screen reader announce for this button, and what does a sighted keyboard user see on Tab?"
      },
      {
        "heading": "Content config: the scanner decides your CSS",
        "explanation": "Tailwind reads content files as plain text, extracting complete class names. Globs are correctness, not tidiness: a missing folder means missing styles, silently. Include any file holding class strings, including .ts lookup objects. This platform scans its src tree for ts and tsx. Vanishing production styles: suspect globs and dynamic names first.",
        "code": "// tailwind.config.js\ncontent: [\n  \"./index.html\",\n  \"./src/**/*.{js,ts,jsx,tsx,html}\",\n],",
        "checkpoint": "Predict: classes live in src/data/badges.ts but globs cover only tsx. What happens to badge colours in production?"
      },
      {
        "heading": "Safelist and important: deliberate exceptions",
        "explanation": "Sometimes classes truly arrive from a database or CMS, invisible to the scanner. The safelist config forces generation, by exact name or pattern, at the cost of shipping CSS that may never render. Use it narrowly and comment why. The important modifier, !bg-red-500 in 3.4, beats competing rules for one-off overrides against third-party styles; reaching for it against your own utilities means a specificity or layering problem to fix properly instead. Tailwind 4 writes it at the end, bg-red-500!, one of the small syntax changes to know when reading newer code.",
        "code": "// tailwind.config.js: CMS-driven badge colours only\nsafelist: [\"bg-emerald-100\", \"bg-amber-100\", \"bg-red-100\", \"text-emerald-700\", \"text-amber-700\", \"text-red-700\"],\n\n<!-- Overriding a third-party widget, deliberately -->\n<div class=\"!bg-white\">Widget</div>",
        "checkpoint": "Predict: safelisting the whole palette with a broad pattern does what to CSS size, and why is that a smell?"
      },
      {
        "heading": "Performance honesty: small CSS, real costs elsewhere",
        "explanation": "Production Tailwind CSS is typically tens of kilobytes before gzip, since only used utilities exist. Honest costs sit elsewhere: slightly larger HTML, and images or fonts usually outweigh CSS entirely. Measure your built CSS and optimise where kilobytes actually are.",
        "code": "/* After a production build, check the real number: */\nls -lh dist/assets/*.css\n# Typical result: one stylesheet, tens of KB, smaller after gzip.",
        "checkpoint": "Predict: your CSS is 18KB and your hero image is 2MB. Where does optimisation effort belong?"
      }
    ],
    "workedExamples": [
      {
        "title": "Fix an inaccessible icon toolbar",
        "prompt": "Three icon buttons, no labels, tiny targets, outline-none on focus. Repair all of it.",
        "reasoning": [
          "aria-label names each button for screen readers.",
          "size-11 gives 44px targets.",
          "focus-visible ring replaces the removed outline.",
          "aria-hidden hides decorative glyphs from announcements."
        ],
        "solution": "<div class=\"flex gap-1\">\n  <button aria-label=\"Search\" class=\"inline-flex size-11 items-center justify-center rounded-lg hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600\"><span aria-hidden=\"true\">Search icon</span></button>\n  <button aria-label=\"Notifications\" class=\"inline-flex size-11 items-center justify-center rounded-lg hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600\"><span aria-hidden=\"true\">Bell icon</span></button>\n</div>",
        "result": "Every button has a name, a thumb-sized target and a visible keyboard focus.",
        "whyItWorks": "Accessibility here was three class decisions and one attribute, repeated consistently."
      },
      {
        "title": "Spot and fix: styles vanish in production",
        "prompt": "Badge colours work with the CDN demo but vanish in the built site. Classes are built as bg-${tone}-100 in a ts data file, and content globs cover only tsx. Two bugs, find both.",
        "reasoning": [
          "Dynamic construction hides complete class names from the scanner.",
          "The ts data file is outside the content globs anyway.",
          "The CDN compiled in-browser, masking both problems."
        ],
        "solution": "Replace construction with a lookup of complete strings, and widen globs to src/**/*.{js,ts,jsx,tsx}. Rebuild and confirm badge classes exist in the output CSS.",
        "result": "Badges render in production and the CSS contains exactly the tones used.",
        "whyItWorks": "The scanner generates complete class names found in scanned files; both halves must hold."
      }
    ],
    "guided": [
      {
        "prompt": "Error field that does not rely on colour alone.",
        "hints": [
          "Red border plus visible error text.",
          "aria-invalid and aria-describedby connect the message.",
          "An icon or the word Error makes it non-colour signalling."
        ],
        "solution": "<div>\n  <label for=\"mail\" class=\"block text-sm font-medium text-slate-700\">Email</label>\n  <input id=\"mail\" type=\"email\" aria-invalid=\"true\" aria-describedby=\"mail-error\" class=\"mt-1 w-full rounded-lg border border-red-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/30\">\n  <p id=\"mail-error\" class=\"mt-1 text-sm font-medium text-red-600\">Error: enter a valid school email.</p>\n</div>",
        "explanation": "Sighted users read the message, screen readers announce it through describedby, and colour is only a supporting cue."
      }
    ],
    "misconceptions": [
      "sr-only is not display none; screen readers still announce sr-only text.",
      "Missing content globs delete styles silently in production.",
      "Safelist everything and you have rebuilt the bloat Tailwind removed.",
      "Important modifiers against your own utilities signal a layering problem."
    ],
    "transfer": "Run a one-page audit: keyboard-only navigation, 200 percent zoom, reduced motion on, and a search for dynamically built class names. Write the failures as a fix list with the class change for each.",
    "recap": [
      "Names, focus rings, target size and non-colour signals are class habits.",
      "Content globs plus complete class strings decide generated CSS.",
      "Safelist and important are narrow, commented exceptions.",
      "Measure built CSS before claiming performance wins or losses."
    ],
    "practice": [
      {
        "prompt": "Label an icon-only close button.",
        "solution": "aria-label=\"Close\" on the button, glyph aria-hidden."
      },
      {
        "prompt": "Reveal a skip link on keyboard focus.",
        "solution": "sr-only focus:not-sr-only"
      },
      {
        "prompt": "Predict: content globs miss the templates folder. Symptom?",
        "solution": "Classes used only there generate nothing, so those pages render unstyled in the build."
      },
      {
        "prompt": "Force generation of three CMS badge classes.",
        "solution": "List them exactly in the safelist config array."
      },
      {
        "prompt": "Write the important modifier in 3.4 and in 4.",
        "solution": "3.4: !bg-red-500. Tailwind 4: bg-red-500!."
      },
      {
        "prompt": "Minimum comfortable icon button size class.",
        "solution": "size-11, which is 44px square."
      }
    ]
  },
  "tailwind-14": {
    "prerequisites": [
      "Lessons 1 to 13.",
      "A project with Tailwind 3.4 building correctly."
    ],
    "sections": [
      {
        "heading": "Landing page: one wrapper, stacked sections",
        "explanation": "Sections repeat inside the mx-auto max-w-7xl px-4 wrapper. Hero centres text, text-4xl scaling to md:text-6xl, muted subheading capped at max-w-2xl, one primary and one secondary button. Features use grid-cols-1 md:grid-cols-3. Pricing highlights one plan with ring-2. Pair dark colours while writing, not in a later sweep.",
        "code": "<section class=\"mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8\">\n  <h1 class=\"mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl dark:text-slate-100\">Learn software engineering, properly</h1>\n  <p class=\"mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400\">Deep lessons, real projects and honest feedback.</p>\n  <div class=\"mt-8 flex flex-wrap justify-center gap-3\">\n    <a href=\"#\" class=\"inline-flex h-11 items-center rounded-xl bg-emerald-700 px-5 font-semibold text-white transition hover:bg-emerald-800\">Start learning</a>\n    <a href=\"#\" class=\"inline-flex h-11 items-center rounded-xl border border-slate-300 px-5 font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800\">View courses</a>\n  </div>\n</section>",
        "checkpoint": "Predict the hero at 360px and 1280px: heading size, button arrangement, line length."
      },
      {
        "heading": "Dashboard: twelve columns, collapsing honestly",
        "explanation": "Dashboard: lg:grid-cols-12, sidebar col-span-3, main col-span-9, stats grid-cols-1 sm:grid-cols-2 xl:grid-cols-4. Phones hide the sidebar with hidden lg:block and stack stats. Tables sit in overflow-x-auto wrappers. Sticky headers use sticky top-0 z-10 with a background. Predict 390px, 900px and 1440px layouts first.",
        "code": "<div class=\"mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-12\">\n  <aside class=\"hidden rounded-2xl bg-slate-900 p-5 text-white lg:col-span-3 lg:block\">Menu</aside>\n  <main class=\"space-y-6 lg:col-span-9\">\n    <section class=\"grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4\">Stat cards</section>\n    <section class=\"overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900\">Payments table</section>\n  </main>\n</div>",
        "checkpoint": "Predict: at 900px, is the sidebar visible? How many stat cards per row? Show the breakpoint reasoning."
      },
      {
        "heading": "The cheat sheet: the whole course on one screen",
        "explanation": "Spacing: number times 4 is pixels. Colour: property-family-shade, slash opacity. Flex: justify along, items across, gap spaces, flex-1 shares, shrink-0 protects, min-w-0 truncates. Grid: col-spans sum to the total, auto-fit walls adapt. Responsive minimums: sm 640, md 768, lg 1024. States: hover, focus-visible, group, peer input-first. Dark: pair colours. System: extend tokens, components before @apply, complete class strings.",
        "code": "p-4=16px  gap-4  mx-auto max-w-7xl px-4\nbg-emerald-700 text-white hover:bg-emerald-800\nflex items-center justify-between | grid md:grid-cols-3\nhidden md:flex | dark:bg-slate-900 | focus-visible:ring-2",
        "checkpoint": "Predict from memory: write the classes for a centred card, 24px padding, dark partner included. Then check against the sheet."
      },
      {
        "heading": "Interview answers with evidence, not slogans",
        "explanation": "Why utility-first? Visible decisions, component reuse, bounded CSS; cost is long class lists. Small production CSS? Content scanning of complete class names; dynamic construction breaks, lookups fix. Dark mode? Media default, class toggle with head script. @apply? Static recipes; components first. Every answer names a trade-off.",
        "code": "Q: A class works in dev with the CDN but not in production. Why?\nA: The CDN compiles in the browser. The build scanner needs complete class names in scanned files, so check content globs and dynamic construction first.",
        "checkpoint": "Predict your answer before reading: how do you centre a card in the viewport, and what breaks it on phones?"
      }
    ],
    "workedExamples": [
      {
        "title": "Pricing section with a highlighted plan",
        "prompt": "Three plans, middle highlighted with a ring and badge, stacking on phones.",
        "reasoning": [
          "grid-cols-1 md:grid-cols-3 handles stacking.",
          "ring-2 ring-emerald-600 highlights without layout shift.",
          "Badge is absolute on a relative card.",
          "Buttons reuse primary and secondary recipes."
        ],
        "solution": "<section class=\"mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-3\">\n  <article class=\"rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900\">Basic plan</article>\n  <article class=\"relative rounded-2xl border border-emerald-600 bg-white p-6 ring-2 ring-emerald-600 dark:bg-slate-900\">\n    <span class=\"absolute -top-3 left-6 rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white\">Most popular</span>\n    Pro plan\n  </article>\n  <article class=\"rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900\">Team plan</article>\n</section>",
        "result": "Plans stack on phones, sit three across from 768px, and the middle plan draws the eye without moving layout.",
        "whyItWorks": "Ring highlights outside the border box, so highlighted and plain cards keep identical dimensions."
      },
      {
        "title": "Spot and fix: the dashboard that scrolls sideways",
        "prompt": "On phones the dashboard page scrolls horizontally. It contains a wide table, a w-screen banner and long unbroken reference codes. Fix all three causes.",
        "reasoning": [
          "The table forces page width without a scrolling wrapper.",
          "w-screen includes scrollbar width and overflows.",
          "Unbroken codes need break-all or truncation."
        ],
        "solution": "Wrap the table in overflow-x-auto, change w-screen to w-full, and add break-all to reference codes or truncate with min-w-0 in flex rows. Retest at 360px with no sideways scroll.",
        "result": "The page fits the phone; only the table region scrolls internally.",
        "whyItWorks": "Overflow is contained at the component that causes it instead of leaking to the page."
      }
    ],
    "guided": [
      {
        "prompt": "Assemble the final check: both screens, four passes.",
        "hints": [
          "Widths: 360, 768, 1280, predicting each first.",
          "Theme: light and dark, contrast spot checks.",
          "Keyboard: Tab order and visible focus everywhere.",
          "Motion: reduced-motion emulation calms animation."
        ],
        "solution": "Pass criteria: no horizontal scroll at 360px, sidebar hidden below lg, dark pairs on every surface, visible focus on every control, and no essential action behind hover alone.",
        "explanation": "Four explicit passes catch the failures users actually meet, instead of one desktop glance."
      }
    ],
    "misconceptions": [
      "Shared tokens make a design system; unrelated styles are drift.",
      "Dark partners added later get forgotten; pair colours while writing them.",
      "Interview slogans without trade-offs convince nobody who has shipped.",
      "Horizontal phone scrolling is a bug with a findable cause, never a design choice."
    ],
    "transfer": "Ship both screens, then write a reflection: three decisions, their trade-offs, and what you would extract next. It doubles as interview preparation.",
    "recap": [
      "Landing: wrapper sections, scaling hero, feature and pricing grids.",
      "Dashboard: 12-column grid collapsing to one column.",
      "The cheat sheet compresses the whole system.",
      "Interview answers name trade-offs with evidence."
    ],
    "practice": [
      {
        "prompt": "Hero heading, 36px phone to 60px desktop, tight tracking.",
        "solution": "text-4xl md:text-6xl font-bold tracking-tight"
      },
      {
        "prompt": "Sidebar hidden on phones, visible from lg, spanning 3 of 12.",
        "solution": "hidden lg:block lg:col-span-3 inside an lg:grid-cols-12 parent."
      },
      {
        "prompt": "Interview: why not just write semantic CSS classes?",
        "solution": "Utilities keep decisions visible in markup and bound CSS growth; reuse moves to components and tokens. The cost, long class lists, is managed by extraction."
      },
      {
        "prompt": "Contain a wide table on phones.",
        "solution": "Wrap it in a div with overflow-x-auto."
      },
      {
        "prompt": "Highlight a pricing card without shifting layout.",
        "solution": "ring-2 ring-emerald-600, since ring draws outside the box."
      },
      {
        "prompt": "Interview: explain the dynamic class trap in two sentences.",
        "solution": "The build scanner generates only complete class names found in scanned files. Names built by string concatenation are invisible, so use lookup objects with whole class strings."
      }
    ]
  }
};
