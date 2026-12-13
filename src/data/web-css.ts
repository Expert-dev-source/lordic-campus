import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const CSS_LESSONS: AcademicLesson[] = [
  {
    "id": "css-1",
    "courseId": "css",
    "module": 1,
    "title": "Selectors and the cascade",
    "outcome": "Target elements with type, class, id, descendant and attribute selectors, and predict which rule wins.",
    "minutes": 50,
    "lesson": "A CSS rule pairs a selector with declarations. The cascade decides conflicts by origin, importance, specificity and then source order, while inheritance passes some properties such as colour and font down the tree. Prefer reusable classes over ids so styles stay predictable.",
    "example": ".price { color: #166534; } beats p { color: black; } for <p class=\"price\"> because a class outranks a type selector.",
    "task": "In the IDE preview, style a campus bookshop price list using one type, two class and one descendant selector, then predict each colour before running it.",
    "questions": [
      {
        "prompt": "Which selector has the highest specificity?",
        "options": [
          "p.price",
          "#total",
          ".card p",
          "div .price span"
        ],
        "answer": 1,
        "why": "One id outranks any number of classes and types in the specificity comparison."
      },
      {
        "prompt": "Two rules have equal specificity. Which wins?",
        "options": [
          "The first in the file",
          "The shorter rule",
          "The later rule in source order",
          "The rule with more declarations"
        ],
        "answer": 2,
        "why": "When origin, importance and specificity tie, the cascade uses source order, so the later rule wins."
      },
      {
        "prompt": "Which property is inherited by default?",
        "options": [
          "border",
          "margin",
          "color",
          "padding"
        ],
        "answer": 2,
        "why": "Colour and font properties inherit; box properties such as margin, padding and border do not."
      }
    ],
    "terms": [
      "Selector",
      "Cascade",
      "Specificity",
      "Inheritance",
      "Class",
      "Descendant selector"
    ]
  },
  {
    "id": "css-2",
    "courseId": "css",
    "module": 2,
    "title": "Colours, typography and units",
    "outcome": "Choose accessible colours, readable type and relative units that respect user settings.",
    "minutes": 55,
    "lesson": "Colour can be written as hex, rgb or hsl. Body text needs a contrast ratio of at least 4.5 to 1 against its background. Relative units such as rem scale with the root font size, while px is fixed, so rem suits text and spacing.",
    "example": "color: #111827 on background: #ffffff gives a contrast ratio of 17.74 to 1, far above the 4.5 to 1 minimum for body text.",
    "task": "Pick a palette for a suya stall menu in the IDE preview, check every text pair against 4.5 to 1, and set sizes in rem.",
    "questions": [
      {
        "prompt": "Which pair passes WCAG AA for normal text?",
        "options": [
          "#777777 on #ffffff at 4.48 to 1",
          "#767676 on #ffffff at 4.54 to 1",
          "#fbbf24 on #ffffff at 1.67 to 1",
          "White on #22c55e at 2.28 to 1"
        ],
        "answer": 1,
        "why": "Normal text needs at least 4.5 to 1, and only 4.54 to 1 reaches it."
      },
      {
        "prompt": "If the root font size is 16px, what is 1.5rem?",
        "options": [
          "15px",
          "20px",
          "24px",
          "32px"
        ],
        "answer": 2,
        "why": "1.5 times 16px equals 24px."
      },
      {
        "prompt": "A good line-height for body text is about:",
        "options": [
          "0.9",
          "1.0",
          "3.0",
          "1.5"
        ],
        "answer": 3,
        "why": "A unitless line-height near 1.5 gives lines breathing room without drifting apart."
      }
    ],
    "terms": [
      "Contrast ratio",
      "rem",
      "Hex colour",
      "Line height",
      "Font stack",
      "WCAG AA"
    ]
  },
  {
    "id": "css-3",
    "courseId": "css",
    "module": 3,
    "title": "The box model",
    "outcome": "Predict element sizes with content, padding, border, margin and box-sizing.",
    "minutes": 50,
    "lesson": "Every element is a box: content, then padding, then border, then margin. With the default content-box, width sets only the content, so padding and border add on. Setting box-sizing: border-box makes width include padding and border, which is far easier to reason about.",
    "example": "width: 200px with padding: 20px and border: 5px is 250px wide under content-box, but exactly 200px under border-box.",
    "task": "Build a hostel notice card in the IDE preview and measure it with DevTools before and after adding border-box.",
    "questions": [
      {
        "prompt": "Under content-box, width:100px, padding:10px, border:2px gives a total width of:",
        "options": [
          "100px",
          "112px",
          "120px",
          "124px"
        ],
        "answer": 3,
        "why": "Padding and border apply on both sides: 100 + 20 + 4 = 124px."
      },
      {
        "prompt": "Which declaration makes width include padding and border?",
        "options": [
          "box-sizing: border-box",
          "display: block",
          "margin: auto",
          "overflow: hidden"
        ],
        "answer": 0,
        "why": "border-box counts padding and border inside the declared width."
      },
      {
        "prompt": "Vertical margins between two stacked paragraphs usually:",
        "options": [
          "Add together",
          "Collapse to the larger one",
          "Cancel out",
          "Double"
        ],
        "answer": 1,
        "why": "Adjoining vertical margins collapse, so the gap equals the larger margin, not the sum."
      }
    ],
    "terms": [
      "Box model",
      "Padding",
      "Border",
      "Margin",
      "box-sizing",
      "Margin collapse"
    ]
  },
  {
    "id": "css-4",
    "courseId": "css",
    "module": 4,
    "title": "Display and positioning",
    "outcome": "Use block, inline, inline-block, none and the position values without breaking document flow.",
    "minutes": 55,
    "lesson": "Display decides how a box participates in layout: block takes a full row, inline flows with text, inline-block flows but accepts width and height. Position static is normal flow; relative offsets from itself, absolute positions against the nearest positioned ancestor, fixed against the viewport, and sticky sticks within its container.",
    "example": "A badge with position: absolute; top: 8px; right: 8px sits in the corner of its card when the card has position: relative.",
    "task": "In the frontend labs, add a sticky header and an absolute price badge to a market stall card, then scroll to check both.",
    "questions": [
      {
        "prompt": "An absolutely positioned element is placed relative to:",
        "options": [
          "The page always",
          "Its nearest positioned ancestor",
          "Its parent always",
          "The previous sibling"
        ],
        "answer": 1,
        "why": "Absolute positioning uses the nearest ancestor whose position is not static, or the initial containing block if none exists."
      },
      {
        "prompt": "Which display value accepts width and height but still flows inline?",
        "options": [
          "inline",
          "block",
          "none",
          "inline-block"
        ],
        "answer": 3,
        "why": "inline-block flows with neighbours yet respects width, height and vertical margins."
      },
      {
        "prompt": "position: fixed keeps an element relative to:",
        "options": [
          "Its container",
          "The viewport",
          "The document top",
          "The nearest heading"
        ],
        "answer": 1,
        "why": "Fixed elements stay put against the viewport while the page scrolls."
      }
    ],
    "terms": [
      "Block",
      "Inline",
      "Relative",
      "Absolute",
      "Fixed",
      "Sticky",
      "z-index"
    ]
  },
  {
    "id": "css-5",
    "courseId": "css",
    "module": 5,
    "title": "Flexbox",
    "outcome": "Lay out rows and columns with flex direction, wrapping, alignment, gap and flexible sizing.",
    "minutes": 60,
    "lesson": "Flexbox lays items along one axis. The container controls direction, wrapping, main-axis distribution with justify-content and cross-axis alignment with align-items. Items can grow, shrink and start from a flex-basis, and gap adds even spacing without margin tricks.",
    "example": "display: flex; justify-content: space-between; align-items: center turns a header into logo left, links right, vertically centred.",
    "task": "Rebuild a transport fare row in the IDE preview with flex, then shrink the preview until the items wrap neatly.",
    "questions": [
      {
        "prompt": "In a row flex container, justify-content controls alignment along:",
        "options": [
          "The cross axis",
          "The main axis",
          "The vertical axis always",
          "The z axis"
        ],
        "answer": 1,
        "why": "justify-content distributes space on the main axis, which is horizontal for flex-direction: row."
      },
      {
        "prompt": "flex: 1 on an item means it:",
        "options": [
          "Is 1px wide",
          "Grows to share leftover space",
          "Cannot shrink",
          "Moves first"
        ],
        "answer": 1,
        "why": "flex: 1 sets flex-grow 1 with a zero basis, so items share leftover space equally."
      },
      {
        "prompt": "To let items move onto new lines, use:",
        "options": [
          "align-items: wrap",
          "overflow: wrap",
          "flex-wrap: wrap",
          "flex-flow: lines"
        ],
        "answer": 2,
        "why": "flex-wrap: wrap allows the flex line to break onto additional lines."
      }
    ],
    "terms": [
      "Flex container",
      "Main axis",
      "Cross axis",
      "justify-content",
      "align-items",
      "flex-grow",
      "gap"
    ]
  },
  {
    "id": "css-6",
    "courseId": "css",
    "module": 6,
    "title": "CSS grid",
    "outcome": "Build two-dimensional layouts with grid tracks, fr units, gaps, placement and auto-fit.",
    "minutes": 60,
    "lesson": "Grid controls rows and columns together. grid-template-columns defines tracks, fr shares leftover space, and gap separates tracks. repeat(auto-fit, minmax(180px, 1fr)) creates a responsive card wall with no media query, and grid-column can span an item across tracks.",
    "example": "grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)) fits as many 180px-or-wider columns as the container allows.",
    "task": "In the frontend labs, turn a list of six campus services into a grid that drops from three columns to one as the preview narrows.",
    "questions": [
      {
        "prompt": "In grid-template-columns: 1fr 2fr, the second column gets:",
        "options": [
          "2px",
          "Twice the leftover space of the first",
          "Two columns",
          "Half the container always"
        ],
        "answer": 1,
        "why": "fr units share leftover space in proportion, so 2fr receives twice the share of 1fr."
      },
      {
        "prompt": "repeat(auto-fit, minmax(160px, 1fr)) mainly gives you:",
        "options": [
          "Fixed columns",
          "Centred text",
          "Print layout",
          "Columns that adapt to container width"
        ],
        "answer": 3,
        "why": "auto-fit creates as many columns of at least 160px as fit, stretching them with 1fr."
      },
      {
        "prompt": "grid-column: 1 / -1 makes an item:",
        "options": [
          "Hide",
          "Span from the first line to the last",
          "Move to row 1",
          "Shrink to one cell"
        ],
        "answer": 1,
        "why": "Line -1 is the final grid line, so the item spans every column."
      }
    ],
    "terms": [
      "Grid track",
      "fr unit",
      "minmax",
      "auto-fit",
      "Grid line",
      "Span"
    ]
  },
  {
    "id": "css-7",
    "courseId": "css",
    "module": 7,
    "title": "Responsive design and media queries",
    "outcome": "Design mobile first and adapt layout at breakpoints with fluid sizes and images.",
    "minutes": 60,
    "lesson": "Most Nigerian users browse on phones, often on costly data, so start with the small screen and add complexity with min-width media queries. Fluid widths, max-width containers, flexible images and clamp() type keep layouts working between breakpoints instead of only at them.",
    "example": "@media (min-width: 768px) { .cards { grid-template-columns: repeat(3, 1fr); } } upgrades a one-column phone layout on wider screens.",
    "task": "Take a desktop-only page in the IDE preview, rewrite it mobile first, and test at 360px, 768px and 1200px widths.",
    "questions": [
      {
        "prompt": "Mobile first means your base styles target:",
        "options": [
          "Small screens, enhanced by min-width queries",
          "Printers",
          "Only old phones",
          "Desktop, shrunk later"
        ],
        "answer": 0,
        "why": "Base styles serve the phone; min-width queries layer on wider layouts."
      },
      {
        "prompt": "Which meta tag enables proper mobile scaling?",
        "options": [
          "<meta charset>",
          "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
          "<meta name=\"robots\">",
          "<meta http-equiv>"
        ],
        "answer": 1,
        "why": "The viewport meta tag makes the layout width match the device width."
      },
      {
        "prompt": "clamp(1rem, 2.5vw, 1.5rem) sets a size that:",
        "options": [
          "Is always 1rem",
          "Scales with viewport width between 1rem and 1.5rem",
          "Ignores zoom",
          "Only works in print"
        ],
        "answer": 1,
        "why": "clamp keeps the preferred fluid value between its minimum and maximum."
      }
    ],
    "terms": [
      "Mobile first",
      "Breakpoint",
      "Media query",
      "Viewport",
      "Fluid layout",
      "clamp"
    ]
  },
  {
    "id": "css-8",
    "courseId": "css",
    "module": 8,
    "title": "Forms, buttons and interactive states",
    "outcome": "Style inputs and buttons with clear hover, focus, active and disabled states that stay accessible.",
    "minutes": 55,
    "lesson": "Interactive elements must show their state. Hover helps mouse users, but keyboard users need a visible :focus-visible outline, and touch users need targets at least about 44px tall. Never remove outlines without replacing them, and keep labels visible instead of relying on placeholders.",
    "example": "button:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; } gives keyboard users a clear focus ring.",
    "task": "Style a data-bundle purchase form in the frontend labs, then Tab through it using only the keyboard to check focus order and visibility.",
    "questions": [
      {
        "prompt": "Removing outline: none on focus without a replacement harms:",
        "options": [
          "Print output",
          "Keyboard users who cannot see where they are",
          "Search engines only",
          "Nobody"
        ],
        "answer": 1,
        "why": "The outline is how keyboard users track focus; removing it strands them."
      },
      {
        "prompt": ":focus-visible mainly applies when focus came from:",
        "options": [
          "A mouse click",
          "Page load",
          "A touchscreen tap",
          "The keyboard"
        ],
        "answer": 3,
        "why": "Browsers match focus-visible for keyboard-style focus, keeping mouse clicks ring-free."
      },
      {
        "prompt": "A comfortable minimum touch target height is about:",
        "options": [
          "16px",
          "24px",
          "44px",
          "90px"
        ],
        "answer": 2,
        "why": "Guidelines such as WCAG target size suggest around 44px for reliable tapping."
      }
    ],
    "terms": [
      "Hover",
      "Focus visible",
      "Active state",
      "Disabled",
      "Touch target",
      "Placeholder"
    ]
  },
  {
    "id": "css-9",
    "courseId": "css",
    "module": 9,
    "title": "Transitions, transforms and animation",
    "outcome": "Add purposeful motion with transitions, transforms and keyframes while respecting reduced motion.",
    "minutes": 55,
    "lesson": "Transitions animate a property change between two states; transforms move, scale or rotate without disturbing layout; keyframe animations run multi-step sequences. Animate transform and opacity for smoothness, keep durations short, and honour prefers-reduced-motion for users who need stillness.",
    "example": "transition: transform 200ms ease; with .card:hover { transform: translateY(-4px); } lifts a card gently on hover.",
    "task": "Add a hover lift and a loading spinner to a page in the IDE preview, then add a reduced-motion rule that calms both.",
    "questions": [
      {
        "prompt": "Which properties are cheapest to animate smoothly?",
        "options": [
          "width and height",
          "top and left",
          "transform and opacity",
          "margin and padding"
        ],
        "answer": 2,
        "why": "Transform and opacity can be composited without redoing layout and paint each frame."
      },
      {
        "prompt": "A transition needs:",
        "options": [
          "A keyframes rule",
          "A starting state, an ending state and a duration",
          "JavaScript",
          "A media query"
        ],
        "answer": 1,
        "why": "Transitions interpolate between two states over a duration when a property changes."
      },
      {
        "prompt": "prefers-reduced-motion lets you:",
        "options": [
          "Reduce or remove motion for users who request it",
          "Speed up animation",
          "Block phones",
          "Hide images"
        ],
        "answer": 0,
        "why": "It reflects an operating system setting from users sensitive to motion."
      }
    ],
    "terms": [
      "Transition",
      "Transform",
      "Keyframes",
      "Easing",
      "Reduced motion",
      "Opacity"
    ]
  },
  {
    "id": "css-10",
    "courseId": "css",
    "module": 10,
    "title": "Custom properties and theming",
    "outcome": "Define design tokens with custom properties and build a dark theme that keeps contrast.",
    "minutes": 55,
    "lesson": "Custom properties such as --brand store reusable values and can be redefined per component or theme. Declaring tokens on :root and overriding them under a dark-theme selector, or inside a prefers-color-scheme query, restyles the whole page by changing a few values.",
    "example": ":root { --ink: #111827; --paper: #ffffff; } then body { color: var(--ink); background: var(--paper); } themes from two tokens.",
    "task": "Convert a hard-coded page in the IDE preview to tokens, add a dark theme, and verify both themes pass 4.5 to 1 for body text.",
    "questions": [
      {
        "prompt": "A custom property is declared as:",
        "options": [
          "$brand: green;",
          "@brand green;",
          "--brand: #166534;",
          "var-brand: green;"
        ],
        "answer": 2,
        "why": "Custom properties start with two hyphens and are read with var(--brand)."
      },
      {
        "prompt": "var(--brand, #166534) means:",
        "options": [
          "Two colours blend",
          "Use #166534 if --brand is not set",
          "Brand overrides everything",
          "An error"
        ],
        "answer": 1,
        "why": "The second argument is a fallback used when the property is undefined or invalid."
      },
      {
        "prompt": "prefers-color-scheme: dark matches when:",
        "options": [
          "The room is dark",
          "The user system is set to dark mode",
          "It is night in Nigeria",
          "The battery is low"
        ],
        "answer": 1,
        "why": "It reflects the user operating system or browser theme preference."
      }
    ],
    "terms": [
      "Custom property",
      "Design token",
      "var()",
      "Dark mode",
      "Fallback",
      "prefers-color-scheme"
    ]
  },
  {
    "id": "css-11",
    "courseId": "css",
    "module": 11,
    "title": "Debugging CSS and specificity",
    "outcome": "Use DevTools to find why a rule is not applying and fix it without specificity wars.",
    "minutes": 55,
    "lesson": "When a style does not apply, inspect the element: DevTools shows matched rules, crossed-out losers, computed values and the box model. Check the selector matches, the file loaded, the property is valid, and no stronger rule wins. Fix by simplifying selectors, not by stacking ids and !important.",
    "example": "A crossed-out color in the Styles pane means another rule won; hovering shows which selector beat yours.",
    "task": "Take a broken page in the frontend labs, inspect three wrong styles, and write down the winning rule for each before fixing.",
    "questions": [
      {
        "prompt": "A declaration shown crossed out in DevTools means:",
        "options": [
          "It is a comment",
          "Another rule overrode it",
          "The file failed to load",
          "It only applies in print"
        ],
        "answer": 1,
        "why": "Crossed-out declarations matched but lost the cascade to a stronger or later rule."
      },
      {
        "prompt": "The healthiest fix for a losing rule is usually:",
        "options": [
          "Simplify the competing selector or fix source order",
          "Add three ids",
          "Add !important",
          "Use inline styles everywhere"
        ],
        "answer": 0,
        "why": "Lowering the winner or reordering keeps the cascade understandable; !important starts wars."
      },
      {
        "prompt": "Which check comes first when no styles apply at all?",
        "options": [
          "Rewrite the CSS",
          "Confirm the stylesheet link loaded without a 404",
          "Add more classes",
          "Change colours"
        ],
        "answer": 1,
        "why": "A wrong path or missing file means no rules exist to debug."
      }
    ],
    "terms": [
      "DevTools",
      "Computed style",
      "Specificity war",
      "!important",
      "Inspect element",
      "Cascade layers"
    ]
  },
  {
    "id": "css-12",
    "courseId": "css",
    "module": 12,
    "title": "Project: style a portfolio and landing page",
    "outcome": "Combine layout, type, colour, states and responsive rules into a polished portfolio and product landing page.",
    "minutes": 60,
    "lesson": "A finished page combines everything: tokens for colour and spacing, a type scale, flex headers, grid galleries, mobile-first breakpoints, visible focus states and restrained motion. Build the portfolio for yourself and a landing page for a local business, then audit contrast, overflow and keyboard use.",
    "example": "A hero with clamp() type, a grid of project cards and one clear call-to-action button is a complete landing page skeleton.",
    "task": "Ship both pages from the IDE preview: check 360px width, keyboard focus, dark mode and contrast, then present them in the frontend labs review.",
    "questions": [
      {
        "prompt": "Before calling a page finished, you should check:",
        "options": [
          "Only the desktop view",
          "Small screens, keyboard focus, contrast and overflow",
          "Only colours",
          "Only the homepage"
        ],
        "answer": 1,
        "why": "Real users arrive on phones and keyboards; those checks catch the common failures."
      },
      {
        "prompt": "A landing page hero most needs:",
        "options": [
          "Five competing buttons",
          "Tiny grey text",
          "Autoplaying video",
          "One clear headline and one primary action"
        ],
        "answer": 3,
        "why": "One message and one action guide visitors instead of splitting attention."
      },
      {
        "prompt": "Horizontal scrolling on a phone usually signals:",
        "options": [
          "Good design",
          "A fixed-width element overflowing the viewport",
          "Too much text",
          "A missing favicon"
        ],
        "answer": 1,
        "why": "Something wider than the screen, often a fixed pixel width, forces sideways scrolling."
      }
    ],
    "terms": [
      "Portfolio",
      "Landing page",
      "Hero",
      "Call to action",
      "Design audit",
      "Overflow"
    ]
  }
];

export const CSS_DEEP: Record<string, DeepLesson> = {
  "css-1": {
    "prerequisites": [
      "HTML elements, attributes, class and id from the HTML subject.",
      "Linking a stylesheet with a link element."
    ],
    "sections": [
      {
        "heading": "A rule is a selector plus declarations",
        "explanation": "CSS separates presentation from HTML structure. A rule names what to style, then lists property and value pairs inside braces. Adaeze can restyle every price on her bookshop page by editing one class rule instead of touching forty paragraphs. Keep one external stylesheet for the whole site so pages stay consistent and the browser can cache the file, saving data for returning visitors.",
        "code": ".price {\n  color: #166534;\n  font-weight: 700;\n}",
        "checkpoint": "In .price { color: green; }, which part is the selector and which is a declaration?"
      },
      {
        "heading": "Choosing the right selector",
        "explanation": "Type selectors such as p style every matching element. Class selectors such as .price are reusable and are your main tool. Id selectors such as #total match one element and carry heavy specificity, so reserve ids for JavaScript hooks and anchors. Descendant selectors such as .card p narrow scope, child selectors use >, and attribute selectors such as input[type=\"email\"] target form fields precisely.",
        "code": ".card p { margin: 0; }\ninput[type=\"email\"] { border: 1px solid #374151; }",
        "checkpoint": "Why is .price usually a better styling hook than #price-3?"
      },
      {
        "heading": "How the cascade settles conflicts",
        "explanation": "When two declarations fight over one property, the cascade compares origin and importance first, then specificity, then source order. Specificity counts ids, then classes and attributes, then types, compared column by column, so one id beats any pile of classes. Inline styles beat stylesheet rules, and !important beats normal declarations, which is why both should be rare in your own code.",
        "checkpoint": "Between .card .price and p.price, which wins, and why?"
      },
      {
        "heading": "Inheritance saves repetition",
        "explanation": "Some properties flow from parent to child: color, font-family, font-size and line-height inherit, so setting them on body styles most text at once. Box properties such as margin, padding, border and width do not inherit, otherwise every nested element would grow its own frame. You can force behaviour with inherit, initial or unset when a component truly needs it.",
        "checkpoint": "You set color on body but a link stays blue. What is overriding inheritance?"
      }
    ],
    "workedExamples": [
      {
        "title": "Style a bookshop price list",
        "prompt": "Style prices green and bold, and make only the featured book title larger.",
        "reasoning": [
          "Prices repeat, so they share a class.",
          "The featured title is one element, but a class keeps specificity low.",
          "A descendant selector scopes the title rule to the featured card."
        ],
        "solution": "<article class=\"card featured\">\n  <h3>Things Fall Apart</h3>\n  <p class=\"price\">NGN 4,500</p>\n</article>\n\n.price { color: #166534; font-weight: 700; }\n.featured h3 { font-size: 1.5rem; }",
        "result": "Every price is green and bold; only the featured title grows.",
        "whyItWorks": "Reusable classes carry the repeated style, and scope comes from ancestry rather than ids."
      },
      {
        "title": "Spot and fix: the specificity war",
        "prompt": "Tunde writes #shop .card p.price { color: red; } to beat an earlier rule, then needs blue and adds !important. Fix the approach.",
        "reasoning": [
          "Each fix raises specificity, so the next change must shout louder.",
          "The real problem is an over-specific original selector.",
          "Lower the original rule instead of escalating."
        ],
        "solution": "/* Before: #shop .card p.price { color: red; } */\n.price { color: #166534; }\n.price--sale { color: #b91c1c; }",
        "result": "Sale prices turn red through a modifier class, with no ids and no !important.",
        "whyItWorks": "Flat class selectors keep every rule at equal weight, so source order and clear names decide."
      }
    ],
    "guided": [
      {
        "prompt": "Given <ul class=\"menu\"><li class=\"item hot\">Jollof</li><li class=\"item\">Beans</li></ul>, colour all items dark grey and the hot item red.",
        "hints": [
          "One class covers every item.",
          "Combine two classes to target only the hot item.",
          "The combined selector has higher specificity, so order is safe."
        ],
        "solution": ".item { color: #374151; }\n.item.hot { color: #b91c1c; }",
        "explanation": "Two classes outrank one class, so the hot item wins without ids or !important."
      }
    ],
    "misconceptions": [
      "The last rule in the file does not always win; specificity is compared before source order.",
      "Ids are not stronger classes to use everywhere; they make later overrides painful.",
      "Inheritance does not copy margins and borders to children."
    ],
    "transfer": "In the IDE preview, style a class timetable with type, class and descendant selectors. Before running it, write which colour each cell will get, then compare and explain any surprise using specificity.",
    "recap": [
      "Classes are the default styling hook; ids are for unique hooks.",
      "Specificity compares ids, then classes, then types.",
      "Equal specificity falls back to source order.",
      "Text properties inherit; box properties do not."
    ],
    "practice": [
      {
        "prompt": "Write a rule making all h2 elements dark green.",
        "solution": "h2 { color: #166534; }"
      },
      {
        "prompt": "Colour only links inside the footer grey.",
        "solution": "footer a { color: #4b5563; }"
      },
      {
        "prompt": "Which wins for <p class=\"a b\">: .a {color:red} or .b {color:blue} if .b comes later?",
        "solution": "Blue. Specificity is equal at one class each, so the later rule wins."
      },
      {
        "prompt": "Make email inputs full width using an attribute selector.",
        "solution": "input[type=\"email\"] { width: 100%; }"
      },
      {
        "prompt": "Set the page font once so paragraphs inherit it.",
        "solution": "body { font-family: system-ui, sans-serif; }"
      }
    ]
  },
  "css-2": {
    "prerequisites": [
      "Selectors and the cascade from lesson 1.",
      "Basic hex colours from the HTML subject."
    ],
    "sections": [
      {
        "heading": "Writing colour three ways",
        "explanation": "Hex such as #166534 packs red, green and blue pairs. rgb(22 101 52) states the channels directly, and hsl(142 72% 29%) describes hue, saturation and lightness, which makes building tints and shades easier: keep the hue, raise the lightness. Pick one format per project. Named colours like tomato are fine for experiments but too vague for a real palette.",
        "code": ".btn { background: #166534; }\n.btn:hover { background: hsl(142 72% 24%); }",
        "checkpoint": "In hsl, which component do you change to make a colour lighter?"
      },
      {
        "heading": "Contrast is a requirement, not taste",
        "explanation": "Contrast ratio compares the relative luminance of text and background, from 1 to 1 up to 21 to 1. WCAG AA asks 4.5 to 1 for normal text and 3 to 1 for large text. Measured values: #111827 on white is 17.74 to 1, white on #166534 is 7.13 to 1, but #777777 on white is 4.48 to 1 and fails, while #767676 reaches 4.54 to 1 and passes.",
        "checkpoint": "A client loves light grey text at 4.48 to 1. What do you change first?"
      },
      {
        "heading": "Typography that reads well on phones",
        "explanation": "Start with a system font stack so text renders instantly without downloading fonts over costly data. Body text around 1rem, line-height near 1.5, and lines no wider than about 65 characters keep reading comfortable. Headings can use a tighter line-height near 1.2. Avoid justified text on narrow screens, since uneven word gaps make scanning harder for everyone.",
        "code": "body {\n  font-family: system-ui, sans-serif;\n  line-height: 1.5;\n}",
        "checkpoint": "Why does a system font stack help users on slow networks?"
      },
      {
        "heading": "Units: px, rem, em and percentages",
        "explanation": "Pixels are fixed and fine for borders. rem scales with the root font size, so text and spacing respect a user who enlarged their browser font. em scales with the element font size, useful inside components but able to compound when nested. Percentages relate to the parent, and vw and vh relate to the viewport. Default to rem for type and spacing.",
        "checkpoint": "Root is 16px and a heading is 2rem. How many pixels is that?"
      }
    ],
    "workedExamples": [
      {
        "title": "Build a readable menu palette",
        "prompt": "Style a suya stall menu: dark text, green prices, comfortable reading size.",
        "reasoning": [
          "Choose near-black text for maximum contrast.",
          "Check the green against white before using it for prices.",
          "Set size and spacing in rem."
        ],
        "solution": "body { color: #111827; background: #ffffff; font-size: 1rem; line-height: 1.5; }\n.price { color: #166534; font-weight: 700; }\n/* #111827 on white = 17.74:1, #166534 on white = 7.13:1 */",
        "result": "Body text and prices both pass AA with room to spare.",
        "whyItWorks": "Measured contrast replaces guessing, and rem sizing respects user font settings."
      },
      {
        "title": "Spot and fix: pretty but unreadable",
        "prompt": "Fatima sets body text to #fbbf24 amber on white because it looks sunny. The page is unreadable outdoors. Fix it.",
        "reasoning": [
          "Amber on white measures only 1.67 to 1.",
          "Sunlight on a phone screen makes weak contrast worse.",
          "Keep amber as an accent background with dark text instead."
        ],
        "solution": "body { color: #111827; background: #ffffff; }\n.badge { background: #fbbf24; color: #111827; }",
        "result": "Text returns to 17.74 to 1 while amber survives as a badge behind dark text.",
        "whyItWorks": "Bright colours work as backgrounds for dark text, not as text on white."
      }
    ],
    "guided": [
      {
        "prompt": "A button has white text on #22c55e, measured at 2.28 to 1. Fix it while keeping a green identity.",
        "hints": [
          "The ratio must reach at least 4.5 to 1.",
          "Darken the green rather than changing the text.",
          "White on #166534 measures 7.13 to 1."
        ],
        "solution": ".btn { background: #166534; color: #ffffff; }",
        "explanation": "A deeper green keeps the brand feel and passes AA comfortably."
      }
    ],
    "misconceptions": [
      "If text looks fine on your bright laptop, it is not automatically readable on a phone in sunlight.",
      "rem and em are not interchangeable; em compounds through nesting.",
      "Bigger text needs less contrast, but 3 to 1 still applies to large text."
    ],
    "transfer": "In the IDE preview, take any colourful page you like and measure its text pairs with a contrast checker. Record two ratios, then fix the weakest pair and note the new value.",
    "recap": [
      "HSL makes tints and shades easy to derive.",
      "Normal text needs 4.5 to 1 contrast for AA.",
      "System fonts render fast and cost no data.",
      "Use rem for text and spacing, px for hairline borders."
    ],
    "practice": [
      {
        "prompt": "Convert 0.875rem to pixels at a 16px root.",
        "solution": "0.875 times 16 equals 14px."
      },
      {
        "prompt": "Write a heading rule at 2rem with line-height 1.2.",
        "solution": "h1 { font-size: 2rem; line-height: 1.2; }"
      },
      {
        "prompt": "Does #767676 on white pass AA for body text?",
        "solution": "Yes. It measures 4.54 to 1, just above the 4.5 to 1 minimum."
      },
      {
        "prompt": "Limit paragraph width to about 65 characters.",
        "solution": "p { max-width: 65ch; }"
      },
      {
        "prompt": "Make a lighter tint of hsl(142 72% 29%).",
        "solution": "Raise lightness, for example hsl(142 72% 45%)."
      }
    ]
  },
  "css-3": {
    "prerequisites": [
      "Selectors, colours and units from lessons 1 and 2."
    ],
    "sections": [
      {
        "heading": "Four layers around every element",
        "explanation": "Picture a framed photo in a hostel room. The photo is the content, the mount around it is padding, the wooden frame is the border, and the empty wall between frames is margin. Background colour covers content and padding but not margin. Understanding which layer you are adjusting explains most spacing surprises beginners meet in their first layouts.",
        "checkpoint": "Which layers does background colour paint?"
      },
      {
        "heading": "content-box versus border-box",
        "explanation": "By default, width sets the content only, so a 200px card with 20px padding and a 5px border really occupies 250px and breaks neat rows. With box-sizing: border-box, width includes padding and border, so the card is exactly 200px and the content shrinks. Most projects apply border-box to everything at the top of the stylesheet.",
        "code": "*, *::before, *::after {\n  box-sizing: border-box;\n}",
        "checkpoint": "A 300px border-box card has 24px padding. How wide is its content?"
      },
      {
        "heading": "Margin collapse and auto margins",
        "explanation": "Vertical margins of neighbours collapse into the larger one, so a paragraph with 24px bottom margin above a heading with 16px top margin leaves a 24px gap, not 40px. Padding or a border between parent and child stops collapse through the parent. Horizontal auto margins split leftover space evenly, which centres a block with a set width.",
        "code": ".wrap { width: min(70rem, 92%); margin-inline: auto; }",
        "checkpoint": "Why does margin: 0 auto fail to centre an element with no width?"
      },
      {
        "heading": "Shorthand and logical properties",
        "explanation": "margin: 16px sets all sides; two values set vertical then horizontal; four values run clockwise from top. Logical properties such as margin-inline and padding-block follow writing direction, so layouts adapt if the page is ever translated to a right-to-left language. Prefer logical properties for inline spacing and keep physical ones for deliberate top or bottom rules.",
        "checkpoint": "In margin: 8px 16px 24px, which value is the bottom margin?"
      }
    ],
    "workedExamples": [
      {
        "title": "Size a notice card exactly",
        "prompt": "Make a hostel notice card 320px wide including 20px padding and a 2px border.",
        "reasoning": [
          "Use border-box so the declared width is the real width.",
          "Content width becomes 320 minus 40 padding minus 4 border.",
          "Centre it with auto inline margins."
        ],
        "solution": ".notice {\n  box-sizing: border-box;\n  width: 320px;\n  padding: 20px;\n  border: 2px solid #166534;\n  margin-inline: auto;\n}",
        "result": "The card occupies exactly 320px, with 276px of content width.",
        "whyItWorks": "border-box moves padding and border inside the width you declared."
      },
      {
        "title": "Spot and fix: the collapsing gap",
        "prompt": "Emeka sets h2 { margin-top: 40px; } inside a section, but the whole section moves down and the heading touches its top edge. Fix it.",
        "reasoning": [
          "The heading top margin collapses through the section, which has no padding or border.",
          "The margin escapes and pushes the section instead.",
          "Give the section padding, or use padding on the heading."
        ],
        "solution": "section { padding-top: 1px; }\nh2 { margin-top: 40px; }\n/* or: h2 { margin-top: 0; padding-top: 40px; } */",
        "result": "The 40px gap now appears inside the section, above the heading.",
        "whyItWorks": "Padding separates parent and child margins, so they can no longer collapse together."
      }
    ],
    "guided": [
      {
        "prompt": "Two stacked cards each have margin: 24px 0. How big is the gap between them, and how do you make it exactly 24px reliably?",
        "hints": [
          "Adjoining vertical margins collapse to the larger.",
          "Both margins are 24px.",
          "A parent gap or padding avoids relying on collapse."
        ],
        "solution": "The gap is 24px, not 48px. For a predictable stack use a flex or grid parent with gap: 24px and remove card margins.",
        "explanation": "Gap in a layout container never collapses, so spacing stays exactly as declared."
      }
    ],
    "misconceptions": [
      "Width is not the visible width under content-box once padding and border are added.",
      "Margins do not add up vertically; they collapse to the larger value.",
      "Padding is inside the background; margin is transparent space outside it."
    ],
    "transfer": "In the IDE preview, build three product cards in a row, inspect each box in DevTools, and record content, padding, border and margin. Then switch box-sizing off and explain what changed.",
    "recap": [
      "Content, padding, border and margin form every box.",
      "border-box makes declared widths trustworthy.",
      "Vertical margins collapse; container gap does not.",
      "Auto inline margins centre a sized block."
    ],
    "practice": [
      {
        "prompt": "Total width: width 150px, padding 15px, border 5px, content-box.",
        "solution": "150 + 30 + 10 = 190px."
      },
      {
        "prompt": "Apply border-box to all elements.",
        "solution": "*, *::before, *::after { box-sizing: border-box; }"
      },
      {
        "prompt": "Centre a 600px column.",
        "solution": ".col { width: 600px; margin-inline: auto; }"
      },
      {
        "prompt": "Write padding: top 8, sides 16, bottom 24 as shorthand.",
        "solution": "padding: 8px 16px 24px;"
      },
      {
        "prompt": "Paragraph margin-bottom 20px meets heading margin-top 30px. Gap?",
        "solution": "30px, the larger margin after collapse."
      }
    ]
  },
  "css-4": {
    "prerequisites": [
      "The box model from lesson 3.",
      "Semantic HTML landmarks such as header, main and footer."
    ],
    "sections": [
      {
        "heading": "Display decides the flow",
        "explanation": "Block elements such as div, p and section start on a new line and stretch full width. Inline elements such as span and a flow inside text and ignore width, height and vertical margins. inline-block flows like a word but accepts box dimensions, handy for tags and buttons. display: none removes the element from layout and from assistive technology entirely.",
        "checkpoint": "Why does width on a plain span appear to do nothing?"
      },
      {
        "heading": "Relative and absolute positioning",
        "explanation": "position: relative keeps the element in flow but lets you nudge it with top or left, and makes it an anchor for descendants. position: absolute removes the element from flow and places it against the nearest positioned ancestor. That pairing powers badges, dropdowns and overlay captions. Remember the space it vacated closes up, so siblings move.",
        "code": ".card { position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; }",
        "checkpoint": "Your badge jumps to the page corner. What is missing on the card?"
      },
      {
        "heading": "Fixed and sticky",
        "explanation": "Fixed elements anchor to the viewport and stay during scrolling, suiting a mobile bottom bar or a chat button, but they can cover content, so reserve space with body padding. Sticky elements scroll normally until they reach a threshold such as top: 0, then stick within their parent. Sticky table headers and section titles are classic uses.",
        "checkpoint": "When would sticky beat fixed for a page header?"
      },
      {
        "heading": "Stacking and z-index",
        "explanation": "Positioned elements can overlap. z-index orders them, but only within the same stacking context, which properties like transform and opacity can create. Huge z-index values signal confusion; use a small scale such as 1 for badges, 10 for headers and 100 for modals. If z-index seems ignored, check the element is positioned at all.",
        "checkpoint": "Why does z-index: 999 on a static element do nothing?"
      }
    ],
    "workedExamples": [
      {
        "title": "Badge on a market stall card",
        "prompt": "Place a Fresh today badge in the top right corner of a tomato stall card.",
        "reasoning": [
          "The card becomes the positioning anchor.",
          "The badge leaves flow and pins to the corner.",
          "Padding keeps card text clear of the badge."
        ],
        "solution": ".stall { position: relative; padding: 16px; }\n.badge {\n  position: absolute; top: 8px; right: 8px;\n  background: #166534; color: #fff;\n  padding: 4px 10px; border-radius: 999px;\n}",
        "result": "The badge hugs the card corner at any card size.",
        "whyItWorks": "Absolute offsets resolve against the nearest positioned ancestor, the card."
      },
      {
        "title": "Spot and fix: the wandering dropdown",
        "prompt": "Blessing positions a menu absolute with top: 100%, but it appears under the whole page header area far from its button. Fix it.",
        "reasoning": [
          "No ancestor is positioned, so offsets resolve against the initial containing block.",
          "The button wrapper must become the anchor.",
          "top: 100% then means below the wrapper."
        ],
        "solution": ".menu-wrap { position: relative; }\n.menu { position: absolute; top: 100%; left: 0; }",
        "result": "The menu opens directly beneath its button.",
        "whyItWorks": "Adding relative to the wrapper gives the absolute menu the right reference box."
      }
    ],
    "guided": [
      {
        "prompt": "Make a site header stick to the top while scrolling, without covering content at rest.",
        "hints": [
          "Sticky keeps the header in flow.",
          "It needs a threshold such as top: 0.",
          "Give it a background so text does not show through."
        ],
        "solution": "header { position: sticky; top: 0; background: #ffffff; z-index: 10; }",
        "explanation": "In-flow sticky headers reserve their space, so nothing jumps or hides beneath them."
      }
    ],
    "misconceptions": [
      "Absolute positioning is not relative to the parent unless that parent is positioned.",
      "display: none still downloads images in some cases and hides content from screen readers.",
      "z-index is not a global score; stacking contexts limit its reach."
    ],
    "transfer": "In the frontend labs, build a card with a corner badge, a sticky header and a fixed help button. Scroll the preview and describe which elements move, which stick and which never move.",
    "recap": [
      "Block, inline and inline-block control flow behaviour.",
      "Relative anchors; absolute positions against that anchor.",
      "Fixed follows the viewport; sticky sticks within its parent.",
      "z-index works on positioned elements inside a stacking context."
    ],
    "practice": [
      {
        "prompt": "Hide an element completely from layout.",
        "solution": ".hidden { display: none; }"
      },
      {
        "prompt": "Make a tag accept padding and sit inline with text.",
        "solution": ".tag { display: inline-block; padding: 4px 10px; }"
      },
      {
        "prompt": "Pin a help button to the bottom right of the screen.",
        "solution": ".help { position: fixed; right: 16px; bottom: 16px; }"
      },
      {
        "prompt": "Centre an absolute overlay both ways in its card.",
        "solution": ".overlay { position: absolute; inset: 0; display: grid; place-items: center; }"
      },
      {
        "prompt": "Why did siblings move when you made an element absolute?",
        "solution": "Absolute removes it from flow, so siblings close the gap it left."
      }
    ]
  },
  "css-5": {
    "prerequisites": [
      "Display and positioning from lesson 4.",
      "The box model, especially gap-free spacing habits."
    ],
    "sections": [
      {
        "heading": "One axis, two alignments",
        "explanation": "Flexbox arranges items along a main axis set by flex-direction: row runs horizontally, column vertically. justify-content distributes items along that axis, while align-items aligns them across it. Swapping direction swaps what those properties do, which is the single most useful mental model. Most headers, nav bars, button rows and card footers are one flex container.",
        "code": ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}",
        "checkpoint": "In a column container, which property centres items horizontally?"
      },
      {
        "heading": "Wrapping and gap",
        "explanation": "By default items squeeze onto one line and can overflow a phone screen. flex-wrap: wrap lets them flow onto new lines, and gap sets consistent row and column spacing without margins that double up at edges. For a row of transport fare chips in Akure, wrap plus gap gives a tidy cloud at every width with two declarations.",
        "checkpoint": "Why is gap safer than margin-right on every item?"
      },
      {
        "heading": "Grow, shrink and basis",
        "explanation": "flex-grow shares leftover space, flex-shrink decides who gives space back, and flex-basis sets the starting size. The shorthand flex: 1 makes items share space equally from a zero basis. flex: 0 0 200px fixes an item at 200px. Items refuse to shrink below their content size unless you add min-width: 0, a classic overflow fix.",
        "code": ".main { flex: 1; min-width: 0; }\n.side { flex: 0 0 240px; }",
        "checkpoint": "A flex child with a long word overflows. Which declaration helps?"
      },
      {
        "heading": "Ordering and alignment per item",
        "explanation": "align-self overrides cross-axis alignment for one item, and margin-left: auto pushes an item to the far end, perfect for a logout button in a nav. The order property rearranges items visually but not for keyboards or screen readers, so keep source order logical and use order sparingly for genuine visual tweaks only.",
        "checkpoint": "Why can order create a keyboard trap in a nav?"
      }
    ],
    "workedExamples": [
      {
        "title": "Header with logo and links",
        "prompt": "Build a header: logo left, links right, everything vertically centred, wrapping on phones.",
        "reasoning": [
          "Space-between pushes the two groups apart.",
          "Align-items centres them vertically.",
          "Wrap prevents overflow on narrow screens."
        ],
        "solution": "header {\n  display: flex; flex-wrap: wrap;\n  justify-content: space-between; align-items: center;\n  gap: 12px; padding: 12px 20px;\n}\nnav { display: flex; gap: 16px; }",
        "result": "A balanced header that wraps gracefully on a 360px phone.",
        "whyItWorks": "The container owns distribution, so items need no floats or margins."
      },
      {
        "title": "Spot and fix: fixed widths overflow",
        "prompt": "Yusuf builds three fare cards at width: 400px inside a flex row. On his phone the page scrolls sideways. Fix it.",
        "reasoning": [
          "Three 400px cards need 1200px plus gaps.",
          "Fixed widths ignore the viewport.",
          "Let cards flex from a basis and wrap instead."
        ],
        "solution": ".fares { display: flex; flex-wrap: wrap; gap: 16px; }\n.fare { flex: 1 1 220px; }",
        "result": "Cards sit three across on desktop and stack on the phone with no sideways scroll.",
        "whyItWorks": "A flexible basis lets the browser fit as many cards per line as space allows."
      }
    ],
    "guided": [
      {
        "prompt": "Centre a login card horizontally and vertically in the viewport with flex.",
        "hints": [
          "The body or a wrapper becomes the flex container.",
          "justify-content handles the horizontal axis in a row.",
          "min-height: 100dvh gives the container full height."
        ],
        "solution": ".page { display: flex; justify-content: center; align-items: center; min-height: 100dvh; }",
        "explanation": "Two alignment properties replace old margin and transform centring tricks."
      }
    ],
    "misconceptions": [
      "justify-content is not always horizontal; it follows the main axis.",
      "Flex items do not shrink below content size by default.",
      "Floats and clear fixes are unnecessary inside a flex container."
    ],
    "transfer": "In the IDE preview, rebuild a bus fare list and a nav bar with flex. Shrink the preview slowly and note the width where wrapping starts, then adjust the basis so it wraps before squeezing.",
    "recap": [
      "Direction sets the main axis; justify and align follow it.",
      "Wrap plus gap prevents phone overflow.",
      "flex: 1 shares leftover space equally.",
      "min-width: 0 lets items shrink past content size."
    ],
    "practice": [
      {
        "prompt": "Push the last nav item to the far right.",
        "solution": ".nav a:last-child { margin-left: auto; }"
      },
      {
        "prompt": "Make three buttons equal width in a row.",
        "solution": ".row { display: flex; gap: 12px; } .row button { flex: 1; }"
      },
      {
        "prompt": "Stack items vertically with 8px spacing.",
        "solution": ".stack { display: flex; flex-direction: column; gap: 8px; }"
      },
      {
        "prompt": "Align one item to the bottom of a row.",
        "solution": ".item { align-self: flex-end; }"
      },
      {
        "prompt": "Stop a sidebar shrinking below 200px.",
        "solution": ".side { flex: 0 0 200px; }"
      }
    ]
  },
  "css-6": {
    "prerequisites": [
      "Flexbox from lesson 5, especially gap.",
      "The box model and border-box sizing."
    ],
    "sections": [
      {
        "heading": "Tracks, lines and cells",
        "explanation": "Grid divides a container into column and row tracks separated by gap. Items sit in cells and can span several tracks. Lines number the track edges, including negative numbers from the end, so grid-column: 1 / -1 spans everything. Where flexbox flows content along one axis, grid imposes a two-dimensional structure you design first.",
        "code": ".gallery {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}",
        "checkpoint": "How many column lines does a three-column grid have?"
      },
      {
        "heading": "fr, minmax and auto-fit",
        "explanation": "The fr unit shares leftover space after fixed tracks and gaps. minmax(180px, 1fr) sets a floor and a flexible ceiling. Combined as repeat(auto-fit, minmax(180px, 1fr)), the browser fits as many columns as space allows and stretches them, producing a responsive card wall for campus services with zero media queries. auto-fill keeps empty tracks; auto-fit collapses them.",
        "checkpoint": "What happens to auto-fit columns when only two cards exist in a wide row?"
      },
      {
        "heading": "Placing and spanning items",
        "explanation": "Items auto-place in order by default. grid-column: span 2 makes a featured project wider, and explicit line numbers place items precisely for magazine layouts. grid-template-areas names regions in a readable map, excellent for page shells with header, sidebar and main. Keep the area map matching the visual layout so the code explains itself.",
        "code": ".shell {\n  display: grid;\n  grid-template-areas: \"head head\" \"side main\";\n  grid-template-columns: 220px 1fr;\n}",
        "checkpoint": "Why do named areas make maintenance easier than line numbers?"
      },
      {
        "heading": "Grid or flexbox?",
        "explanation": "Choose grid when layout is two-dimensional or items must align across rows, such as galleries, dashboards and page shells. Choose flexbox when content should flow and size itself along one axis, such as navs and button groups. Real pages mix both: grid for the page, flex inside cards. Neither replaces the other, and forcing one everywhere creates awkward code.",
        "checkpoint": "A toolbar of buttons of varying widths: grid or flex, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Responsive services gallery",
        "prompt": "Show six campus services as cards: three across on desktop, one across on a small phone, no media queries.",
        "reasoning": [
          "auto-fit decides the column count from available width.",
          "minmax stops cards getting narrower than 200px.",
          "1fr stretches cards to fill each row."
        ],
        "solution": ".services {\n  display: grid; gap: 16px;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n}",
        "result": "Columns appear and disappear smoothly as the container changes width.",
        "whyItWorks": "The track definition encodes the responsive rule directly."
      },
      {
        "title": "Spot and fix: the rigid three columns",
        "prompt": "Chiamaka sets grid-template-columns: 400px 400px 400px for a portfolio. Phones scroll sideways. Fix it.",
        "reasoning": [
          "Fixed tracks total 1200px before gaps.",
          "Phones near 360px cannot fit even one track comfortably.",
          "Fluid tracks with a sensible minimum solve both ends."
        ],
        "solution": ".work {\n  display: grid; gap: 16px;\n  grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));\n}",
        "result": "Cards flow from one column on phones to several on desktop, never overflowing.",
        "whyItWorks": "min(320px, 100%) caps the minimum at the container width on tiny screens."
      }
    ],
    "guided": [
      {
        "prompt": "Build a page shell: header across the top, 220px sidebar, flexible main, using named areas.",
        "hints": [
          "Draw the area map as quoted rows.",
          "Repeat the header name to span both columns.",
          "Assign each region with grid-area."
        ],
        "solution": ".shell { display: grid; grid-template-columns: 220px 1fr; grid-template-areas: \"head head\" \"side main\"; }\nheader { grid-area: head; } aside { grid-area: side; } main { grid-area: main; }",
        "explanation": "The area map reads like the layout, so changes stay obvious."
      }
    ],
    "misconceptions": [
      "Grid does not replace flexbox; they solve different shapes of problem.",
      "fr shares leftover space, not the whole container, after gaps and fixed tracks.",
      "auto-fit and auto-fill differ when tracks would be empty."
    ],
    "transfer": "In the frontend labs, convert a list of eight study resources into an auto-fit grid. Record the container widths where the column count changes and check a featured card spanning two columns.",
    "recap": [
      "Grid controls rows and columns together.",
      "repeat(auto-fit, minmax(...)) builds responsive walls.",
      "Named areas document page shells clearly.",
      "Use flex inside grid items for one-axis content."
    ],
    "practice": [
      {
        "prompt": "Two columns: sidebar 240px, content flexible.",
        "solution": ".layout { display: grid; grid-template-columns: 240px 1fr; gap: 20px; }"
      },
      {
        "prompt": "Make a card span two columns.",
        "solution": ".featured { grid-column: span 2; }"
      },
      {
        "prompt": "Centre content in a full-height hero with grid.",
        "solution": ".hero { display: grid; place-items: center; min-height: 100dvh; }"
      },
      {
        "prompt": "Four equal columns with 12px gaps.",
        "solution": ".grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }"
      },
      {
        "prompt": "Span a footer across all columns.",
        "solution": "footer { grid-column: 1 / -1; }"
      }
    ]
  },
  "css-7": {
    "prerequisites": [
      "Flexbox and grid from lessons 5 and 6.",
      "The viewport meta tag from the HTML subject."
    ],
    "sections": [
      {
        "heading": "Why mobile first fits Nigeria",
        "explanation": "Most students open pages on Android phones, sometimes on metered data and weak signal. Mobile-first CSS serves a complete, light layout to that phone, then min-width queries add columns and decoration for larger screens. Desktop-first design forces phones to download and undo heavy rules, and usually leaves the small-screen experience as an afterthought.",
        "checkpoint": "What does a phone download under desktop-first design that it never uses?"
      },
      {
        "heading": "Breakpoints where content breaks",
        "explanation": "Choose breakpoints by resizing until the layout looks wrong, not by chasing device names. Common steps near 640px, 768px and 1024px work because content demands them, but a card wall may break at 560px. Use em or rem in media queries so breakpoints respond when users enlarge their font, keeping line lengths sane.",
        "code": ".cards { display: grid; gap: 16px; }\n@media (min-width: 48em) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n}",
        "checkpoint": "Why are em breakpoints kinder than px for low-vision users?"
      },
      {
        "heading": "Fluid between breakpoints",
        "explanation": "Layouts should flex continuously, not snap. Percentage widths with max-width caps, min() and clamp() for type and spacing, and images at max-width: 100% keep pages graceful at every width. A container of width: min(70rem, 92%) is centred, capped and never touches the screen edges on a phone.",
        "code": "img { max-width: 100%; height: auto; }\nh1 { font-size: clamp(1.75rem, 5vw, 3rem); }",
        "checkpoint": "What does clamp stop happening on a very wide monitor?"
      },
      {
        "heading": "Testing like a real user",
        "explanation": "Test at 360px, 768px and 1200px, plus one awkward width between. Check for horizontal scrolling, tap targets, text over images and tables that need a scroll wrapper. The IDE preview resize handle and DevTools device toolbar cover most cases, but one real phone check catches font and touch issues emulators miss.",
        "checkpoint": "Which single symptom tells you something fixed-width is hiding in the page?"
      }
    ],
    "workedExamples": [
      {
        "title": "Mobile-first pricing section",
        "prompt": "Three data-plan cards: stacked on phones, three across from tablet width up.",
        "reasoning": [
          "Base styles stack the cards for the phone.",
          "One min-width query upgrades the layout.",
          "Gap handles spacing at both sizes."
        ],
        "solution": ".plans { display: grid; gap: 16px; }\n@media (min-width: 48em) {\n  .plans { grid-template-columns: repeat(3, 1fr); }\n}",
        "result": "Phones get a readable stack; wider screens get the comparison row.",
        "whyItWorks": "Enhancement layers upward, so the smallest screen is never an afterthought."
      },
      {
        "title": "Spot and fix: the 1200px wrapper",
        "prompt": "A landing page uses .wrap { width: 1200px; margin: auto; }. On phones it zooms out and text is tiny. Fix it.",
        "reasoning": [
          "A fixed 1200px box cannot fit a 360px viewport.",
          "The browser shrinks everything to show it, harming readability.",
          "Cap the width instead of fixing it."
        ],
        "solution": ".wrap { width: min(1200px, 92%); margin-inline: auto; }",
        "result": "The wrapper is 92% of a phone screen and caps at 1200px on desktop.",
        "whyItWorks": "min() picks the smaller value, so the layout is fluid with a ceiling."
      }
    ],
    "guided": [
      {
        "prompt": "Make a nav horizontal only from 40em up; stacked and full width below that.",
        "hints": [
          "Base styles describe the phone stack.",
          "The media query switches direction.",
          "Keep tap targets at least 44px tall."
        ],
        "solution": "nav a { display: block; padding: 12px; }\n@media (min-width: 40em) {\n  nav { display: flex; gap: 8px; }\n}",
        "explanation": "Stacked links are easy to tap; the row appears only when width allows."
      }
    ],
    "misconceptions": [
      "Responsive does not mean a separate mobile site or a mobile app.",
      "Breakpoints named after specific phones age badly; content should decide.",
      "A page that fits at 360px and 1200px can still break at 700px."
    ],
    "transfer": "In the IDE preview, take a desktop-only page from your earlier work and rewrite it mobile first. Screenshot or describe it at 360px, 768px and 1200px, noting each breakpoint you added and why.",
    "recap": [
      "Base styles serve the phone; min-width queries enhance.",
      "Breakpoints follow content, not device names.",
      "clamp, min and max-width keep layouts fluid.",
      "Always test an in-between width and a real phone."
    ],
    "practice": [
      {
        "prompt": "Add the viewport meta tag.",
        "solution": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
      },
      {
        "prompt": "Two columns from 600px up, one below.",
        "solution": ".grid { display: grid; gap: 16px; } @media (min-width: 600px) { .grid { grid-template-columns: 1fr 1fr; } }"
      },
      {
        "prompt": "Make images shrink with their container.",
        "solution": "img { max-width: 100%; height: auto; }"
      },
      {
        "prompt": "Fluid heading between 1.5rem and 2.5rem.",
        "solution": "h1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }"
      },
      {
        "prompt": "Hide a decorative sidebar below 48em, show above.",
        "solution": ".side { display: none; } @media (min-width: 48em) { .side { display: block; } }"
      }
    ]
  },
  "css-8": {
    "prerequisites": [
      "Colours and contrast from lesson 2.",
      "Semantic form HTML with labels from the HTML subject."
    ],
    "sections": [
      {
        "heading": "Inputs people can actually use",
        "explanation": "Give inputs generous padding, a visible border and font-size of at least 16px, which also stops iOS Safari zooming on focus. Keep labels above fields, always visible; placeholders vanish while typing and often fail contrast. Error text should sit beside the field, in words, not colour alone, so a student topping up data knows exactly what to fix.",
        "code": "input {\n  width: 100%; padding: 12px;\n  font-size: 1rem; border: 1px solid #6b7280;\n  border-radius: 8px;\n}",
        "checkpoint": "Why is a placeholder a poor replacement for a label?"
      },
      {
        "heading": "Buttons and their states",
        "explanation": "A primary button needs strong contrast: white on #166534 measures 7.13 to 1. Hover darkens it slightly, active presses it, and disabled greys it while also removing pointer events through the disabled attribute. Keep one primary action per view so users are not choosing between five equal buttons at a payment step.",
        "checkpoint": "Why should disabled be an attribute, not just grey styling?"
      },
      {
        "heading": "Focus you can see",
        "explanation": "Keyboard users move with Tab and need a clear focus indicator. Style :focus-visible with a thick outline and offset so it survives on any background. Never write outline: none without a replacement. Also check focus order follows the visual order, which means keeping source order logical rather than rearranging with flex order.",
        "code": ":focus-visible {\n  outline: 3px solid #1d4ed8;\n  outline-offset: 2px;\n}",
        "checkpoint": "Who is stranded when outlines are removed with no replacement?"
      },
      {
        "heading": "Touch targets and spacing",
        "explanation": "Fingers are less precise than cursors. Aim for targets at least 44px tall with space between neighbours, especially destructive actions beside safe ones. Full-width buttons on phones are easy to reach with a thumb. Test the form one-handed, standing, as a student might while queueing for a bus.",
        "checkpoint": "Where should a Delete button sit relative to Save on a phone form?"
      }
    ],
    "workedExamples": [
      {
        "title": "Style a data top-up form",
        "prompt": "Style a phone-number field and a Buy button with hover and focus states.",
        "reasoning": [
          "Label stays visible above the field.",
          "Button contrast is measured, not guessed.",
          "Focus ring works for keyboard users."
        ],
        "solution": "label { display: block; font-weight: 600; margin-bottom: 6px; }\ninput { width: 100%; padding: 12px; font-size: 1rem; border: 1px solid #6b7280; border-radius: 8px; }\nbutton { background: #166534; color: #fff; padding: 12px 20px; border: 0; border-radius: 8px; min-height: 48px; }\nbutton:hover { background: #14532d; }\n:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }",
        "result": "A form that works by touch, mouse and keyboard, with 7.13 to 1 button contrast.",
        "whyItWorks": "Each input method gets a visible state, and sizes suit thumbs."
      },
      {
        "title": "Spot and fix: the invisible focus",
        "prompt": "A designer adds * { outline: none; } for a cleaner look. Keyboard users can no longer use the site. Fix it properly.",
        "reasoning": [
          "The rule removes the only focus indicator.",
          "Mouse users never needed it, keyboard users depend on it.",
          "Replace it with a designed focus-visible ring."
        ],
        "solution": "/* remove the global outline: none */\n:focus-visible {\n  outline: 3px solid #1d4ed8;\n  outline-offset: 2px;\n}",
        "result": "Mouse clicks stay clean while Tab navigation shows a clear ring.",
        "whyItWorks": "focus-visible targets keyboard-style focus, satisfying both groups."
      }
    ],
    "guided": [
      {
        "prompt": "Style an error state for an email field that does not rely on colour alone.",
        "hints": [
          "Add a thicker border plus an error message.",
          "Use aria-describedby in HTML to link the message.",
          "Red #b91c1c on white measures 6.47 to 1."
        ],
        "solution": "input[aria-invalid=\"true\"] { border: 2px solid #b91c1c; }\n.error { color: #b91c1c; font-size: 0.875rem; }",
        "explanation": "Border weight, text and colour together communicate the error to everyone."
      }
    ],
    "misconceptions": [
      "Hover styles do nothing for touch and keyboard users; every state needs its own cue.",
      "Grey text alone does not disable a button for assistive technology.",
      "Placeholders are hints, not labels, and often fail contrast."
    ],
    "transfer": "In the frontend labs, style a registration form, then complete it using only the keyboard and again with one thumb on a narrow preview. List every point where you lost track of focus or mis-tapped.",
    "recap": [
      "Visible labels, 16px input text, generous padding.",
      "White on #166534 gives 7.13 to 1 button contrast.",
      "Design focus-visible rings; never delete outlines bare.",
      "Targets near 44px tall suit real thumbs."
    ],
    "practice": [
      {
        "prompt": "Make a button at least 48px tall and full width on phones.",
        "solution": "button { width: 100%; min-height: 48px; }"
      },
      {
        "prompt": "Darken a button on hover only where hover exists.",
        "solution": "@media (hover: hover) { button:hover { background: #14532d; } }"
      },
      {
        "prompt": "Style a disabled button.",
        "solution": "button:disabled { background: #e5e7eb; color: #6b7280; cursor: not-allowed; }"
      },
      {
        "prompt": "Highlight a field while it is focused.",
        "solution": "input:focus { border-color: #1d4ed8; }"
      },
      {
        "prompt": "Add a pressed effect to a button.",
        "solution": "button:active { transform: translateY(1px); }"
      }
    ]
  },
  "css-9": {
    "prerequisites": [
      "Interactive states from lesson 8.",
      "Positioning basics for overlays."
    ],
    "sections": [
      {
        "heading": "Transitions between two states",
        "explanation": "A transition animates a property when its value changes, for example on hover or when a class is added. Declare it on the base state so it runs both ways. Durations of 150 to 300 milliseconds feel responsive; longer ones feel like waiting. Ease-out suits entrances, ease-in exits, and linear suits spinners.",
        "code": ".card { transition: transform 200ms ease, box-shadow 200ms ease; }\n.card:hover { transform: translateY(-4px); }",
        "checkpoint": "Why declare the transition on the base state, not only on hover?"
      },
      {
        "heading": "Transforms without disturbing layout",
        "explanation": "translate moves, scale resizes, rotate turns and skew slants, all visually, without pushing neighbours around. That makes transforms ideal for hover lifts, sliding drawers and centred overlays combined with top and left at 50%. transform-origin sets the pivot point, important for rotating icons and growing menus.",
        "checkpoint": "A scaled card overlaps its neighbour. Is that a bug or expected?"
      },
      {
        "heading": "Keyframe animations",
        "explanation": "Keyframes describe steps over time: from, percentages, to. A loading spinner rotates continuously; a skeleton screen pulses while data loads on slow networks, reassuring users something is happening. Keep looping animation subtle and purposeful, and pause decorative motion when it is off screen or the tab is hidden where possible.",
        "code": "@keyframes spin { to { transform: rotate(360deg); } }\n.spinner { animation: spin 800ms linear infinite; }",
        "checkpoint": "Why does a spinner use linear timing instead of ease?"
      },
      {
        "heading": "Performance and reduced motion",
        "explanation": "Animate transform and opacity, which the browser can composite cheaply. Animating width, height, top or margin forces layout work every frame and stutters on low-end phones. Some users get dizzy or ill from motion; the prefers-reduced-motion query lets you remove non-essential animation for them while keeping instant state changes.",
        "code": "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after { animation: none; transition: none; }\n}",
        "checkpoint": "Which two properties should you animate for smoothness?"
      }
    ],
    "workedExamples": [
      {
        "title": "Hover lift for project cards",
        "prompt": "Lift portfolio cards gently on hover with a soft shadow, only on devices that hover.",
        "reasoning": [
          "Transform avoids layout shift.",
          "Shadow sells the lift.",
          "A hover media query prevents sticky states on touch."
        ],
        "solution": ".card { transition: transform 200ms ease, box-shadow 200ms ease; }\n@media (hover: hover) {\n  .card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgb(0 0 0 / 0.15); }\n}",
        "result": "Cards rise smoothly under a mouse and stay calm on touch screens.",
        "whyItWorks": "Compositor-friendly properties keep the motion smooth on modest phones."
      },
      {
        "title": "Spot and fix: animating width",
        "prompt": "A progress bar animates width from 0 to 100% and the whole page jitters on a cheap Android phone. Fix the technique.",
        "reasoning": [
          "Width changes force layout and paint each frame.",
          "ScaleX achieves the same visual growth on the compositor.",
          "Transform origin pins growth to the left edge."
        ],
        "solution": ".bar { transform-origin: left; animation: fill 1.2s ease forwards; }\n@keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }",
        "result": "The bar fills smoothly with no layout thrash.",
        "whyItWorks": "scaleX is a transform, so the browser reuses the painted layer."
      }
    ],
    "guided": [
      {
        "prompt": "Add a fade-in for a welcome banner that respects reduced motion.",
        "hints": [
          "Animate opacity from 0 to 1.",
          "Keep it under half a second.",
          "Wrap removal in the reduced-motion query."
        ],
        "solution": ".banner { animation: fade 400ms ease; }\n@keyframes fade { from { opacity: 0; } }\n@media (prefers-reduced-motion: reduce) { .banner { animation: none; } }",
        "explanation": "The banner appears gently for most users and instantly for those who prefer stillness."
      }
    ],
    "misconceptions": [
      "More animation does not mean more polish; motion must explain a change.",
      "Hover effects on touch screens can stick after a tap.",
      "Animating layout properties is the usual cause of janky motion."
    ],
    "transfer": "In the IDE preview, add one transition, one transform and one keyframe animation to a page. Then enable reduced motion in DevTools emulation and confirm the page still communicates every state change.",
    "recap": [
      "Transitions need two states and a duration.",
      "Transforms move things without disturbing layout.",
      "Keyframes handle multi-step and looping motion.",
      "Animate transform and opacity; honour reduced motion."
    ],
    "practice": [
      {
        "prompt": "Fade a tooltip in on hover.",
        "solution": ".tip { opacity: 0; transition: opacity 150ms ease; } .wrap:hover .tip { opacity: 1; }"
      },
      {
        "prompt": "Rotate an arrow icon 180 degrees when open.",
        "solution": ".open .arrow { transform: rotate(180deg); } .arrow { transition: transform 200ms; }"
      },
      {
        "prompt": "Pulse a skeleton placeholder.",
        "solution": "@keyframes pulse { 50% { opacity: 0.5; } } .skeleton { animation: pulse 1.2s ease-in-out infinite; }"
      },
      {
        "prompt": "Slide a drawer in from the left.",
        "solution": ".drawer { transform: translateX(-100%); transition: transform 250ms ease; } .drawer.open { transform: none; }"
      },
      {
        "prompt": "Remove all animation for reduced-motion users.",
        "solution": "@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }"
      }
    ]
  },
  "css-10": {
    "prerequisites": [
      "Colours, contrast and units from lesson 2.",
      "The cascade and inheritance from lesson 1."
    ],
    "sections": [
      {
        "heading": "Tokens instead of repeated values",
        "explanation": "Custom properties store values under names like --brand and --space-4, declared on :root for global tokens. Components read them with var(--brand). Changing one token restyles the whole site, which is how a campus club can rebrand from green to blue in a minute. Name tokens by purpose, such as --ink and --paper, not by raw colour.",
        "code": ":root {\n  --brand: #166534;\n  --ink: #111827;\n  --paper: #ffffff;\n}",
        "checkpoint": "Why is --ink a better token name than --near-black?"
      },
      {
        "heading": "Scope, inheritance and fallbacks",
        "explanation": "Custom properties inherit and can be redefined on any element, so a card can override --brand for its subtree. var(--brand, #166534) supplies a fallback if the token is missing. They also work inside calc, so spacing scales can derive from one base unit. Invalid values fail quietly at use time, so keep token names consistent.",
        "checkpoint": "A component sets --brand locally. Which elements see the new value?"
      },
      {
        "heading": "Dark mode with a media query",
        "explanation": "prefers-color-scheme reflects the user system theme. Redefine surface and ink tokens inside that query and every component follows. Dark themes need rechecked contrast: #f9fafb text on #111827 measures 16.98 to 1, and muted #9ca3af on the same background is 6.99 to 1, both passing AA. Avoid pure black backgrounds with pure white text if glare is a concern.",
        "code": "@media (prefers-color-scheme: dark) {\n  :root { --ink: #f9fafb; --paper: #111827; }\n}",
        "checkpoint": "Why must muted text be remeasured in dark mode?"
      },
      {
        "heading": "Manual theme toggles",
        "explanation": "Many users want a choice regardless of system setting. A data-theme attribute on the html element, switched by a small script and remembered in local storage, overrides the media query. Define tokens under :root, the media query, and [data-theme=\"dark\"] in that order, and set color-scheme so scrollbars and form controls match the theme.",
        "code": ":root { color-scheme: light; }\n[data-theme=\"dark\"] { color-scheme: dark; --ink: #f9fafb; --paper: #111827; }",
        "checkpoint": "What does color-scheme change besides your own colours?"
      }
    ],
    "workedExamples": [
      {
        "title": "Theme a page from tokens",
        "prompt": "Convert a page to tokens and add automatic dark mode.",
        "reasoning": [
          "Name tokens by purpose.",
          "Components read tokens, never raw colours.",
          "Dark mode only redefines token values."
        ],
        "solution": ":root { --ink: #111827; --paper: #ffffff; --brand: #166534; }\nbody { color: var(--ink); background: var(--paper); }\na { color: var(--brand); }\n@media (prefers-color-scheme: dark) {\n  :root { --ink: #f9fafb; --paper: #111827; --brand: #4ade80; }\n}",
        "result": "The whole page flips theme by redefining three values.",
        "whyItWorks": "Indirection through tokens separates what colours mean from what they are."
      },
      {
        "title": "Spot and fix: dark mode contrast failure",
        "prompt": "A dark theme keeps the light-theme muted grey #6b7280 on #111827 and secondary text nearly vanishes. Fix it with numbers.",
        "reasoning": [
          "Muted greys chosen for white backgrounds fail on dark ones.",
          "Measure candidates against the dark surface.",
          "#9ca3af on #111827 gives 6.99 to 1, passing AA."
        ],
        "solution": "[data-theme=\"dark\"] {\n  --paper: #111827;\n  --muted: #9ca3af; /* 6.99:1 on --paper */\n}",
        "result": "Secondary text becomes readable while staying visually muted.",
        "whyItWorks": "Contrast is a property of a pair, so every theme needs its own measurements."
      }
    ],
    "guided": [
      {
        "prompt": "Create spacing tokens and use one with calc for double spacing.",
        "hints": [
          "Declare --space on :root.",
          "Multiply inside calc.",
          "Reuse the token across components."
        ],
        "solution": ":root { --space: 8px; }\n.card { padding: calc(var(--space) * 2); margin-bottom: calc(var(--space) * 3); }",
        "explanation": "One base unit keeps the whole spacing rhythm consistent."
      }
    ],
    "misconceptions": [
      "Custom properties are not Sass variables; they are live, inherited and changeable at runtime.",
      "Dark mode is not inverting colours; surfaces, shadows and contrast all need thought.",
      "A token named after a colour breaks when the theme changes its meaning."
    ],
    "transfer": "In the IDE preview, tokenise a page you built earlier, add dark mode, and record contrast ratios for body and muted text in both themes. Fix any pair below 4.5 to 1.",
    "recap": [
      "Tokens name purpose, components consume tokens.",
      "Custom properties inherit and can be scoped per component.",
      "prefers-color-scheme follows the system theme.",
      "Measure contrast again in every theme."
    ],
    "practice": [
      {
        "prompt": "Declare a brand token and use it on links.",
        "solution": ":root { --brand: #166534; } a { color: var(--brand); }"
      },
      {
        "prompt": "Use a fallback when a token may be missing.",
        "solution": ".btn { background: var(--brand, #166534); }"
      },
      {
        "prompt": "Override a token inside one card.",
        "solution": ".card--alert { --brand: #b91c1c; }"
      },
      {
        "prompt": "Add dark tokens via media query.",
        "solution": "@media (prefers-color-scheme: dark) { :root { --paper: #111827; --ink: #f9fafb; } }"
      },
      {
        "prompt": "Derive a radius scale from one token.",
        "solution": ":root { --radius: 8px; } .card { border-radius: calc(var(--radius) * 2); }"
      }
    ]
  },
  "css-11": {
    "prerequisites": [
      "Specificity and the cascade from lesson 1.",
      "All layout lessons, since debugging touches everything."
    ],
    "sections": [
      {
        "heading": "Inspect before you guess",
        "explanation": "Right-click the element and choose Inspect. The Styles pane lists matched rules from strongest to weakest, with losers crossed out. The Computed pane shows the final value of every property and which rule supplied it. The box model diagram shows real sizes. Ninety percent of CSS mysteries end here, in two minutes, instead of an hour of random edits.",
        "checkpoint": "A declaration is crossed out. What exactly does that tell you?"
      },
      {
        "heading": "The five usual suspects",
        "explanation": "Work through them in order. One, the stylesheet failed to load, so check the Network pane for a 404. Two, the selector does not match, often a class typo. Three, the declaration is invalid and dropped, such as colour spelled color in a property name mix-up or a missing unit. Four, a stronger rule wins. Five, the property does not do what you think on this display type.",
        "checkpoint": "Your rule works in the IDE preview but not on the live site. Which suspect leads?"
      },
      {
        "heading": "Specificity without wars",
        "explanation": "Count ids, classes and types to see why a rule wins. Healthy code keeps selectors flat: one class, occasionally two. When a framework rule beats yours, match its level or restructure, rather than reaching for !important, which poisons every future override. Cascade layers with @layer can order whole groups of styles, useful once projects grow.",
        "code": "@layer base, components, utilities;\n@layer components { .btn { background: #166534; } }",
        "checkpoint": "Why does !important make the next fix harder?"
      },
      {
        "heading": "Debugging layout overflow",
        "explanation": "Horizontal scrolling means something is wider than the viewport. In DevTools, run a quick check for elements whose scroll width exceeds the document width, or outline everything temporarily. Usual culprits are fixed pixel widths, 100vw with a scrollbar, long unbroken words and negative margins. Fix the cause; overflow-x: hidden on body only hides the evidence.",
        "code": "* { outline: 1px solid red; } /* temporary debug only */",
        "checkpoint": "Why is overflow-x: hidden a mask rather than a fix?"
      }
    ],
    "workedExamples": [
      {
        "title": "Trace a losing colour rule",
        "prompt": "Your .price { color: green; } shows black. DevTools crosses out your declaration. Find and fix the cause.",
        "reasoning": [
          "The crossed-out rule matched but lost.",
          "The winning rule above it is .card p with higher specificity.",
          "Simplify the winner or strengthen yours by one class, not an id."
        ],
        "solution": "/* Winner was: .card p { color: #111827; } */\n.card .price { color: #166534; }",
        "result": "Prices turn green, and specificity stays at two classes.",
        "whyItWorks": "Reading the cascade in DevTools replaces trial and error with evidence."
      },
      {
        "title": "Spot and fix: the !important spiral",
        "prompt": "A stylesheet has .btn { background: blue !important; } and later .btn--danger { background: red; } never applies. Fix the root cause.",
        "reasoning": [
          "!important beats normal declarations regardless of specificity.",
          "Adding another !important starts a spiral.",
          "Remove the first one and let class order work."
        ],
        "solution": ".btn { background: #1d4ed8; }\n.btn--danger { background: #b91c1c; }",
        "result": "The danger variant applies because it comes later at equal specificity.",
        "whyItWorks": "Flat selectors plus source order give predictable overrides."
      }
    ],
    "guided": [
      {
        "prompt": "A margin you set seems doubled between two sections. Diagnose it with the box model diagram.",
        "hints": [
          "Check whether margins collapsed or padding added space.",
          "Inspect both sections and their children.",
          "Look for a child margin escaping through a parent."
        ],
        "solution": "Inspect both sections: if a child heading margin collapses through its parent, add padding to the parent or remove the child margin and use container gap instead.",
        "explanation": "The diagram shows which box owns the space, ending the guessing."
      }
    ],
    "misconceptions": [
      "Refreshing harder does not fix a specificity loss; the cascade is deterministic.",
      "!important is a debugging smell, not a strategy.",
      "If a style works in preview but not live, suspect caching or a failed file load first."
    ],
    "transfer": "In the frontend labs, open a deliberately broken page, inspect three wrong styles, and write the winning selector and reason for each before changing any code. Then fix all three without !important.",
    "recap": [
      "Inspect first: matched rules, losers crossed out, computed values.",
      "Check load failure, selector match, validity, then specificity.",
      "Keep selectors flat to avoid specificity wars.",
      "Overflow has a cause; find the wide element."
    ],
    "practice": [
      {
        "prompt": "Which pane shows the final value of a property?",
        "solution": "The Computed pane in DevTools, with the winning rule beside each value."
      },
      {
        "prompt": "Your class is .prce in CSS but price in HTML. Symptom?",
        "solution": "No rule matches, so the element keeps inherited or default styles."
      },
      {
        "prompt": "Beat .nav a without ids or !important.",
        "solution": ".nav .nav-link { color: #166534; } /* two classes beat one class plus one type */"
      },
      {
        "prompt": "Find what causes horizontal scrolling, first step?",
        "solution": "Inspect for elements wider than the viewport, starting with fixed widths and 100vw."
      },
      {
        "prompt": "A declaration color: #16653 is dropped. Why?",
        "solution": "The hex value has five digits, so it is invalid and the browser discards it."
      }
    ]
  },
  "css-12": {
    "prerequisites": [
      "Every earlier CSS lesson, especially grid, responsive design and theming.",
      "HTML for a portfolio and a business landing page."
    ],
    "sections": [
      {
        "heading": "Plan the system before the pages",
        "explanation": "Start with tokens: ink, paper, brand, muted, spacing and radius. Define a type scale with clamp for headings and 1rem body text. Decide components you will reuse: header, button, card, section shell. A small system makes the portfolio and the landing page feel like one product and keeps the CSS file short enough to maintain.",
        "checkpoint": "Which five tokens would you define before writing any component?"
      },
      {
        "heading": "Portfolio structure",
        "explanation": "Lead with your name, role and one line of value, then selected projects as grid cards with image, title, outcome and link. Add skills, a short about section and a contact call to action. Each project card should state a result, such as a timetable page used by forty classmates, not just list technologies.",
        "code": ".work { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); }",
        "checkpoint": "Why does an outcome line beat a technology list on a project card?"
      },
      {
        "heading": "Landing page structure",
        "explanation": "For a local business, say a laundry in Akure, the hero states the offer and one primary action, such as Book pickup. Follow with benefits, how it works in three steps, prices, a testimonial and a final call to action. Every section earns its place by answering a visitor question; decoration that answers nothing gets cut.",
        "checkpoint": "What single action should the hero of a laundry page push?"
      },
      {
        "heading": "The final audit",
        "explanation": "Check both pages at 360px, 768px and desktop for overflow and wrapping. Tab through with the keyboard for focus visibility and order. Measure body and muted contrast in light and dark themes against 4.5 to 1. Test with images disabled, zoom at 200 percent, and one real phone. Fix, then present in the frontend labs review.",
        "checkpoint": "Why test at 200 percent zoom as well as small widths?"
      }
    ],
    "workedExamples": [
      {
        "title": "Hero section skeleton",
        "prompt": "Build a landing hero: headline, supporting line, primary button, fluid type, centred column.",
        "reasoning": [
          "Clamp scales the headline between phone and desktop.",
          "A max-width keeps lines readable.",
          "One primary button carries the action."
        ],
        "solution": ".hero { padding: clamp(48px, 10vw, 96px) 20px; text-align: center; }\n.hero h1 { font-size: clamp(2rem, 6vw, 3.5rem); line-height: 1.1; }\n.hero p { max-width: 55ch; margin-inline: auto; color: var(--muted); }\n.btn { display: inline-block; background: #166534; color: #fff; padding: 14px 28px; border-radius: 999px; }",
        "result": "A hero that reads well from a small phone to a wide monitor.",
        "whyItWorks": "Fluid type, capped line length and one action do the persuading."
      },
      {
        "title": "Spot and fix: the overflowing gallery",
        "prompt": "A portfolio gallery uses width: 1200px with three 380px cards. Phones scroll sideways and text shrinks. Fix the layout systemically.",
        "reasoning": [
          "Fixed container and card widths ignore the viewport.",
          "The browser zooms out, harming readability.",
          "Fluid container plus auto-fit grid solves every width."
        ],
        "solution": ".wrap { width: min(1200px, 92%); margin-inline: auto; }\n.work { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); }",
        "result": "One column on phones, three on desktop, no sideways scrolling.",
        "whyItWorks": "Caps and flexible tracks replace fixed sizes throughout."
      }
    ],
    "guided": [
      {
        "prompt": "Assemble a project card: image, title, outcome line and link, with hover lift and focus ring.",
        "hints": [
          "Grid or flex column inside the card.",
          "Transition transform on the base state.",
          "The link needs a focus-visible outline."
        ],
        "solution": ".card { display: flex; flex-direction: column; gap: 10px; padding: 16px; border: 1px solid var(--line); border-radius: 16px; transition: transform 200ms ease; }\n@media (hover: hover) { .card:hover { transform: translateY(-4px); } }\n.card a:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }",
        "explanation": "The card combines layout, motion and keyboard access in one component."
      }
    ],
    "misconceptions": [
      "A portfolio is not a screenshot dump; outcomes and decisions persuade employers.",
      "More sections do not make a landing page stronger; each must answer a question.",
      "Finished means audited on phones and keyboards, not just pretty on your laptop."
    ],
    "transfer": "Ship both pages from the IDE preview and present them in the frontend labs review with your audit notes: widths tested, contrast ratios, keyboard check and one thing you removed because it earned nothing.",
    "recap": [
      "Tokens and components first, pages second.",
      "Portfolio cards state outcomes, not just tools.",
      "Landing heroes push one clear action.",
      "Audit width, focus, contrast, zoom and a real phone."
    ],
    "practice": [
      {
        "prompt": "Write the container rule for both pages.",
        "solution": ".wrap { width: min(72rem, 92%); margin-inline: auto; }"
      },
      {
        "prompt": "Make section spacing fluid.",
        "solution": "section { padding-block: clamp(40px, 8vw, 80px); }"
      },
      {
        "prompt": "Style a testimonial blockquote.",
        "solution": "blockquote { font-size: 1.25rem; line-height: 1.6; border-left: 4px solid var(--brand); padding-left: 16px; }"
      },
      {
        "prompt": "Add a footer with three columns collapsing to one.",
        "solution": "footer .cols { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); }"
      },
      {
        "prompt": "Check muted text #4b5563 on white before shipping. Verdict?",
        "solution": "It measures about 7.56 to 1, so it passes AA for normal text."
      }
    ]
  }
};
