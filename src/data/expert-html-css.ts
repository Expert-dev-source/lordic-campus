import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

// Expert continuation modules. HTML 13 to 18 and CSS 13 to 20 build on the
// 12 module core courses in web-html.ts and web-css.ts.

export const HTML_EXPERT_LESSONS: AcademicLesson[] = [
  {
    "id": "html-13",
    "courseId": "html",
    "module": 13,
    "title": "Semantic depth: landmarks and document regions",
    "outcome": "Choose semantic elements by meaning, label repeated landmarks, and audit a page outline the way assistive technology sees it.",
    "minutes": 70,
    "lesson": "Semantic HTML means choosing elements by what content is, not how it looks. Landmarks are the big regions screen readers can jump between: banner, navigation, main, complementary and contentinfo, created by header, nav, main, aside and footer. Article is a self-contained piece, section is a themed group that needs a heading, and figure pairs media with a caption. When a page has two nav elements, each needs its own aria-label so users can tell them apart.",
    "example": "A Lagos bakery site has a top nav for pages and a footer nav for legal links. Both are nav elements, labelled Primary and Legal, so a screen reader landmark list reads clearly instead of two identical navigation entries.",
    "task": "Take a div-only page you built earlier. Replace region divs with header, nav, main, aside and footer, label any repeated nav, then open DevTools Accessibility pane and list the landmarks you find.",
    "questions": [
      {
        "prompt": "A page has a top menu and a footer menu, both nav elements. What must you add?",
        "options": [
          "A class called menu to both",
          "A distinct aria-label on each nav",
          "role=navigation on both",
          "An id starting with nav"
        ],
        "answer": 1,
        "why": "Repeated landmarks need distinct accessible names. The nav element already supplies the navigation role, so adding it again does nothing."
      },
      {
        "prompt": "Which element fits a blog post that could stand alone in a feed?",
        "options": [
          "section",
          "div",
          "article",
          "aside"
        ],
        "answer": 2,
        "why": "Article marks self-contained content that still makes sense away from the page, like a post, product card or news story."
      },
      {
        "prompt": "How many main elements should a visible page have?",
        "options": [
          "One",
          "One per section",
          "As many as needed",
          "None, use div"
        ],
        "answer": 0,
        "why": "There is exactly one main landmark per page. It holds the unique primary content, so skip links and screen readers can jump straight to it."
      }
    ],
    "terms": [
      "Landmark",
      "Semantic element",
      "Banner",
      "Complementary",
      "Accessible name",
      "Document outline"
    ]
  },
  {
    "id": "html-14",
    "courseId": "html",
    "module": 14,
    "title": "Forms in depth: validation the browser does for you",
    "outcome": "Build forms with the right input types, constraints and autocomplete hints so the browser catches mistakes before submission, and know why the server must check again.",
    "minutes": 75,
    "lesson": "Constraint validation is the browser checking form rules you declare in HTML: required, type, pattern, min, max, minlength and step. The right input type also gives the right mobile keyboard and free formatting, like type=tel for phone numbers. Autocomplete attributes let the browser fill name, email and address correctly. Client validation is for user experience only; anyone can bypass it, so the server must validate every field again before trusting it.",
    "example": "A JAMB coaching centre enrolment form uses type=tel with pattern for Nigerian numbers, type=email, and a number input for age with min and max. Most typos are caught instantly on the student's phone, before any data cost is spent sending the form.",
    "task": "Build an enrolment form with name, Nigerian phone, email, age and course choice. Add constraints and autocomplete, then deliberately enter bad data and read each browser message before fixing it.",
    "questions": [
      {
        "prompt": "Which attribute makes the browser refuse an empty field?",
        "options": [
          "placeholder",
          "required",
          "name",
          "autocomplete"
        ],
        "answer": 1,
        "why": "Required is a constraint the browser enforces on submit. Placeholder is only a hint and disappears while typing."
      },
      {
        "prompt": "Why must the server validate again after browser validation?",
        "options": [
          "Browsers are slow",
          "Anyone can bypass or disable client checks",
          "HTML validation expires",
          "It doubles the data"
        ],
        "answer": 1,
        "why": "Client checks can be removed in DevTools or skipped by sending a request directly. Only server checks protect your data."
      },
      {
        "prompt": "Which type gives a phone keypad without rejecting leading zeros?",
        "options": [
          "type=number",
          "type=tel",
          "type=text with no hints",
          "type=search"
        ],
        "answer": 1,
        "why": "Type=number strips leading zeros and adds spinner arrows. Type=tel keeps the value as text and shows a phone keypad on mobile."
      }
    ],
    "terms": [
      "Constraint validation",
      "Autocomplete",
      "Pattern",
      "Inputmode",
      "Fieldset",
      "Novalidate"
    ]
  },
  {
    "id": "html-15",
    "courseId": "html",
    "module": 15,
    "title": "Accessibility in depth: ARIA and keyboard done right",
    "outcome": "Use native elements first, add ARIA only where HTML has no answer, and make every interactive widget fully keyboard operable with visible focus.",
    "minutes": 80,
    "lesson": "ARIA is a set of attributes that describe roles, states and properties to assistive technology when HTML alone cannot. The first rule of ARIA is: do not use ARIA if a native element does the job, because a button element already has focus, keyboard handling and a role. Keyboard support means everything reachable and operable with Tab, Shift+Tab, Enter, Space, arrow keys and Escape, with a focus outline you can always see. Live regions announce changes, like a saved message, without moving focus.",
    "example": "A campus portal menu built from div elements worked with a mouse but not a keyboard. Rebuilding it with a real button, aria-expanded and aria-controls, plus Escape to close and return focus, made it usable for a student who navigates by keyboard after a hand injury.",
    "task": "Take one widget you built with divs, such as a menu or accordion. Rebuild it with native elements and ARIA states, then unplug your mouse mentally: complete the whole task with keyboard only.",
    "questions": [
      {
        "prompt": "What is the first rule of ARIA?",
        "options": [
          "Add roles to everything",
          "Use native HTML elements before ARIA",
          "ARIA replaces labels",
          "Hide focus outlines"
        ],
        "answer": 1,
        "why": "Native elements come with behaviour built in. ARIA only describes; it adds no keyboard handling by itself."
      },
      {
        "prompt": "Which attribute tells assistive tech a menu button is open?",
        "options": [
          "aria-open",
          "aria-expanded",
          "aria-visible",
          "aria-checked"
        ],
        "answer": 1,
        "why": "Aria-expanded is true when the controlled region is shown and false when hidden. Your script must keep it in sync."
      },
      {
        "prompt": "What does tabindex=-1 do?",
        "options": [
          "Removes the element from the page",
          "Makes it focusable by script but not by Tab",
          "Puts it first in Tab order",
          "Disables the element"
        ],
        "answer": 1,
        "why": "Minus one allows programmatic focus, for example moving focus to a heading or dialog, without adding a Tab stop."
      }
    ],
    "terms": [
      "ARIA",
      "Role",
      "State",
      "Live region",
      "Focus management",
      "Roving tabindex"
    ]
  },
  {
    "id": "html-16",
    "courseId": "html",
    "module": 16,
    "title": "SEO in depth: meta, social cards and structured data",
    "outcome": "Write titles, descriptions, canonical and social tags, and JSON-LD structured data so search engines and chat apps present your page correctly.",
    "minutes": 70,
    "lesson": "Search engines read your head before your body. The title tag is the clickable headline in results, meta description is the summary under it, and canonical declares the one true URL when duplicates exist. Open Graph tags control how links preview in WhatsApp, Facebook and X. Structured data in JSON-LD describes facts like a business address, opening hours or FAQ in machine-readable form, which can earn rich results. None of this replaces good content; it packages honest content so machines present it well.",
    "example": "A suya spot in Abuja shared its menu link on WhatsApp and got a blank grey box. Adding og:title, og:description and og:image turned the same link into a photo card with the shop name, and orders from the status post doubled that weekend.",
    "task": "Write the complete head for a business page: title, description, canonical, Open Graph, Twitter card and LocalBusiness JSON-LD. Validate the JSON-LD by pasting it into a JSON validator mentally or with a script.",
    "questions": [
      {
        "prompt": "Which tag most influences the headline shown in search results?",
        "options": [
          "meta keywords",
          "title",
          "h1 only",
          "og:image"
        ],
        "answer": 1,
        "why": "The title tag is the default result headline. Meta keywords has been ignored by Google for many years."
      },
      {
        "prompt": "What does rel=canonical do?",
        "options": [
          "Blocks indexing",
          "Declares the preferred URL among duplicates",
          "Speeds up loading",
          "Translates the page"
        ],
        "answer": 1,
        "why": "Canonical tells search engines which URL version to index when the same content exists at several addresses."
      },
      {
        "prompt": "Where does JSON-LD structured data live?",
        "options": [
          "In a script tag with type application/ld+json",
          "In a meta tag",
          "In the footer text",
          "In robots.txt"
        ],
        "answer": 0,
        "why": "JSON-LD sits in a script block in head or body. It is data, not executable code, and must be valid JSON."
      }
    ],
    "terms": [
      "Meta description",
      "Canonical URL",
      "Open Graph",
      "Structured data",
      "JSON-LD",
      "Rich result"
    ]
  },
  {
    "id": "html-17",
    "courseId": "html",
    "module": 17,
    "title": "Responsive images and media that respect data",
    "outcome": "Serve the right image size to each screen with srcset and sizes, prevent layout shift, and embed video and audio without punishing users on slow networks.",
    "minutes": 75,
    "lesson": "Responsive images let the browser pick a file sized for the screen and connection instead of forcing a 2MB photo onto a small phone. Srcset lists candidate files with their widths, sizes tells the browser how wide the image will display, and picture adds art direction and modern formats like WebP and AVIF. Width and height attributes reserve space so text does not jump while images load. Loading lazy defers off-screen images, while the hero image should load eagerly with fetchpriority high.",
    "example": "A hostel listing page in Akungba loaded one 2400px photo per room. On student phones with expensive data the page took 20 seconds. Srcset versions at 480, 800 and 1200 pixels cut the phone download by about 80 percent with no visible quality loss.",
    "task": "Take a page with three large images. Create or reference three sizes each, add srcset, sizes, width, height and lazy loading below the fold, then throttle DevTools network to Slow 4G and compare load times.",
    "questions": [
      {
        "prompt": "What does the sizes attribute tell the browser?",
        "options": [
          "The file sizes in kilobytes",
          "How wide the image will display at each viewport",
          "The image alt text",
          "The compression quality"
        ],
        "answer": 1,
        "why": "Sizes describes display width, for example 100vw on phones and 50vw on desktop, so the browser can choose a srcset candidate before layout."
      },
      {
        "prompt": "Which attribute prevents layout shift from images?",
        "options": [
          "loading=lazy",
          "width and height on img",
          "alt text",
          "decoding=async"
        ],
        "answer": 1,
        "why": "Width and height let the browser compute the aspect ratio and reserve the box before the file arrives."
      },
      {
        "prompt": "Which image should get fetchpriority=high and no lazy loading?",
        "options": [
          "Footer logo",
          "The hero image above the fold",
          "Every image",
          "None"
        ],
        "answer": 1,
        "why": "The largest visible image usually decides perceived speed. Prioritise it; lazy-load the rest below the fold."
      }
    ],
    "terms": [
      "Srcset",
      "Sizes",
      "Art direction",
      "Aspect ratio",
      "Layout shift",
      "Lazy loading"
    ]
  },
  {
    "id": "html-18",
    "courseId": "html",
    "module": 18,
    "title": "Canvas, SVG, web components, performance and security project",
    "outcome": "Draw with canvas and SVG accessibly, build a reusable custom element, and ship a fast, safe multi-page site as the HTML capstone.",
    "minutes": 90,
    "lesson": "Canvas is a bitmap drawing surface driven by JavaScript; SVG is vector shapes described in markup that scale without blurring. Web components let you define your own elements, like a price-card, with encapsulated shadow DOM and slots for content. Performance work keeps pages fast on real networks: fewer requests, deferred scripts, preloaded hero assets. Security basics in HTML include rel=noopener on new-tab links, sandbox on untrusted iframes, and never injecting unsanitised user text as HTML. The capstone combines everything into a multi-page site.",
    "example": "A campus events site draws its attendance chart as inline SVG so it stays sharp and screen readers can read its title, uses a custom event-card element on three pages, and loads in under two seconds on a mid-range Android phone.",
    "task": "Build the capstone: a three-page site for a local business or campus group with shared navigation, one SVG graphic, one custom element used at least twice, responsive images, full head metadata and a performance plus security checklist pass.",
    "questions": [
      {
        "prompt": "When is SVG better than canvas?",
        "options": [
          "For thousands of moving particles",
          "For icons and charts that must scale and be readable in markup",
          "For photo editing",
          "Never"
        ],
        "answer": 1,
        "why": "SVG shapes are DOM elements: scalable, styleable and able to carry title text. Canvas suits pixel-level, high-volume drawing like games."
      },
      {
        "prompt": "What does shadow DOM give a custom element?",
        "options": [
          "Faster network",
          "Encapsulated markup and styles that do not leak in or out",
          "Free hosting",
          "SEO ranking"
        ],
        "answer": 1,
        "why": "Shadow DOM scopes the component internals so page CSS does not accidentally break it and its styles do not leak out."
      },
      {
        "prompt": "Why add rel=noopener to target=_blank links?",
        "options": [
          "For SEO",
          "So the new page cannot script-control your page through window.opener",
          "To open faster",
          "For styling"
        ],
        "answer": 1,
        "why": "Without noopener, a malicious opened page can redirect your tab. Modern browsers imply it, but explicit is safe and clear."
      }
    ],
    "terms": [
      "Canvas",
      "SVG",
      "Custom element",
      "Shadow DOM",
      "Slot",
      "Content Security Policy"
    ]
  }
];

export const CSS_EXPERT_LESSONS: AcademicLesson[] = [
  {
    "id": "css-13",
    "courseId": "css",
    "module": 13,
    "title": "Cascade mastery: layers, specificity and inheritance",
    "outcome": "Predict which declaration wins in any conflict, organise styles with cascade layers, and control inheritance deliberately instead of fighting it.",
    "minutes": 75,
    "lesson": "The cascade is the algorithm browsers use when several declarations target the same element and property. Order of decision: origin and importance first, then cascade layers, then specificity, then source order. Specificity counts ids, classes and types as three columns compared left to right. Inheritance passes properties like color and font down the tree; box properties do not inherit. Keywords inherit, initial, unset and revert let you steer each property precisely, and :where gives zero specificity for easy overrides.",
    "example": "A Lagos fintech dashboard had buttons turning the wrong colour after a library update. Moving library CSS into a lower cascade layer than the app styles fixed every conflict at once, with no specificity arms race and no !important.",
    "task": "Write a page with conflicting rules: type, class, id, inline style, a layer and :where. Predict each winner on paper, then verify in DevTools Styles pane where crossed-out declarations show the losers.",
    "questions": [
      {
        "prompt": "Which selector wins: #nav a or .menu .item .link?",
        "options": [
          "The three classes",
          "The id selector",
          "Whichever comes last",
          "They tie"
        ],
        "answer": 1,
        "why": "Specificity compares columns left to right. One id beats any number of classes, so #nav a wins."
      },
      {
        "prompt": "What specificity does :where(.card) contribute?",
        "options": [
          "One class",
          "Zero",
          "One type",
          "Infinite"
        ],
        "answer": 1,
        "why": ":where and its arguments add zero specificity, making base styles easy to override later."
      },
      {
        "prompt": "A child paragraph is green though no rule targets it. Why?",
        "options": [
          "Specificity",
          "Inheritance of color from its parent",
          "Source order",
          "A browser bug"
        ],
        "answer": 1,
        "why": "Color inherits by default. The paragraph takes its parent computed color unless a rule sets its own."
      }
    ],
    "terms": [
      "Cascade layer",
      "Specificity",
      "Inheritance",
      "Important",
      "Unset",
      "Revert"
    ]
  },
  {
    "id": "css-14",
    "courseId": "css",
    "module": 14,
    "title": "Units and functions: fluid sizes with calc and clamp",
    "outcome": "Choose rem, em, percent, viewport and container units deliberately, and build fluid typography and spacing with calc, min, max and clamp.",
    "minutes": 70,
    "lesson": "Units decide what a size responds to. Rem follows the root font size, respecting user settings. Em follows the local font size, useful inside components. Percent follows the containing block. Viewport units follow the screen, with svh and dvh handling mobile browser chrome correctly. Functions compute values: calc mixes units, min and max pick extremes, and clamp sets a floor, a fluid middle and a ceiling. Colour functions like oklch and color-mix, plus var with fallbacks, complete the modern toolkit.",
    "example": "A news site in Ibadan set headlines with clamp so they grow smoothly from phone to desktop with no media queries, and body text in rem so readers who enlarge fonts in settings are respected.",
    "task": "Rebuild a card component using only rem spacing, clamp for its heading, percent and max-width for its container, and dvh for a full-screen hero. Resize the browser slowly and watch sizes flow without jumps.",
    "questions": [
      {
        "prompt": "Root font size is 16px. How big is 2.5rem?",
        "options": [
          "25px",
          "32px",
          "40px",
          "2.5px"
        ],
        "answer": 2,
        "why": "2.5 times 16 equals 40px. Rem always multiplies the root font size."
      },
      {
        "prompt": "What does clamp(1rem, 2.5vw, 2rem) do?",
        "options": [
          "Always 2.5vw",
          "Scales with viewport but never below 1rem or above 2rem",
          "Picks the largest",
          "Rounds to whole pixels"
        ],
        "answer": 1,
        "why": "Clamp takes minimum, preferred and maximum. The fluid middle is fenced by the floor and ceiling."
      },
      {
        "prompt": "Why prefer dvh over vh for mobile hero sections?",
        "options": [
          "dvh is bigger",
          "dvh accounts for collapsing mobile browser bars",
          "vh is deprecated",
          "dvh works offline"
        ],
        "answer": 1,
        "why": "Mobile vh includes area hidden behind browser chrome, causing jumps. Dvh tracks the actually visible height."
      }
    ],
    "terms": [
      "Rem",
      "Em",
      "Viewport unit",
      "Clamp",
      "Calc",
      "Custom property fallback"
    ]
  },
  {
    "id": "css-15",
    "courseId": "css",
    "module": 15,
    "title": "Flexbox mastery: axes, wrapping and the shrink algorithm",
    "outcome": "Lay out one-dimensional rows and columns confidently, control growing, shrinking and wrapping, and debug overflow like a professional.",
    "minutes": 75,
    "lesson": "Flexbox lays items along one axis at a time. Flex-direction picks the main axis; justify-content distributes along it, align-items aligns across it. Flex-grow shares leftover space, flex-shrink decides who gives space back, and flex-basis sets the starting size before either happens. Gap spaces items without margin hacks. The famous overflow bug comes from min-width auto: items refuse to shrink below content size until you set min-width 0. Mastering these five ideas makes most layout bugs predictable.",
    "example": "A transport app header in Lagos needed logo left, search centre, profile right, collapsing gracefully on small phones. Flex with margin-inline auto on the search and flex-wrap on the nav handled every width without media queries.",
    "task": "Build a toolbar, a card row that wraps, and a holy-grail style header-main-footer column. For each, predict item sizes before running, then check with DevTools flex overlay badges.",
    "questions": [
      {
        "prompt": "In a row flex container, justify-content controls:",
        "options": [
          "Vertical alignment",
          "Distribution along the horizontal main axis",
          "Item order",
          "Wrapping"
        ],
        "answer": 1,
        "why": "Justify works on the main axis. In a row that is horizontal; align-items handles the cross axis."
      },
      {
        "prompt": "Flex: 1 on three items in a 900px row with no gaps gives each:",
        "options": [
          "300px if basis is 0",
          "As wide as content",
          "100px",
          "Depends on order"
        ],
        "answer": 0,
        "why": "Flex 1 means grow 1, shrink 1, basis 0 percent, so leftover space splits equally: 300px each."
      },
      {
        "prompt": "A flex item with long text overflows its card. First fix to try?",
        "options": [
          "overflow hidden on body",
          "min-width: 0 on the item",
          "Bigger font",
          "position absolute"
        ],
        "answer": 1,
        "why": "Items default to min-width auto, refusing to shrink below content. Min-width 0 lets shrink work, then text can wrap or truncate."
      }
    ],
    "terms": [
      "Main axis",
      "Cross axis",
      "Flex basis",
      "Grow",
      "Shrink",
      "Gap"
    ]
  },
  {
    "id": "css-16",
    "courseId": "css",
    "module": 16,
    "title": "Grid mastery: areas, fr, minmax and subgrid",
    "outcome": "Build two-dimensional layouts with named areas and lines, auto-fit responsive tracks, and subgrid alignment across nested components.",
    "minutes": 80,
    "lesson": "CSS grid controls rows and columns together. Grid-template-columns defines tracks; fr shares leftover space like flex-grow for tracks. Minmax sets a floor and ceiling per track, and auto-fit with repeat creates responsive columns that reflow without media queries. Named areas draw the layout as ASCII art in your stylesheet, making page shells readable. Subgrid lets nested items align to parent tracks, solving card internals that line up across a row. Grid is for layout; flex remains for one-dimensional flow inside components.",
    "example": "A university department page uses grid areas for header, sidebar, content and footer on desktop, collapsing to one column on phones by redefining the area map in a media query, with no HTML changes.",
    "task": "Build a page shell with named areas, a responsive gallery with auto-fit and minmax, and a card row using subgrid so titles, text and buttons align. Resize slowly and predict column counts before checking.",
    "questions": [
      {
        "prompt": "In grid-template-columns: 1fr 2fr, the second column gets:",
        "options": [
          "Twice the leftover space of the first",
          "200px",
          "Two columns",
          "Content width"
        ],
        "answer": 0,
        "why": "Fr shares free space by ratio after fixed tracks and gaps. Two fr takes double the share of one fr."
      },
      {
        "prompt": "What does repeat(auto-fit, minmax(16rem, 1fr)) create?",
        "options": [
          "Fixed 16rem columns",
          "As many at-least-16rem columns as fit, stretching to fill",
          "One column",
          "16 columns"
        ],
        "answer": 1,
        "why": "Auto-fit fits the maximum count of tracks at least 16rem wide, then fr stretches them to fill the row."
      },
      {
        "prompt": "Grid areas must form:",
        "options": [
          "Any shape",
          "Rectangles",
          "Circles",
          "Single cells only"
        ],
        "answer": 1,
        "why": "Each named area must be a rectangle. An L-shaped area invalidates the whole template declaration."
      }
    ],
    "terms": [
      "Track",
      "Fr unit",
      "Grid area",
      "Auto-fit",
      "Subgrid",
      "Line names"
    ]
  },
  {
    "id": "css-17",
    "courseId": "css",
    "module": 17,
    "title": "Positioning and stacking contexts without z-index wars",
    "outcome": "Place elements with relative, absolute, fixed and sticky, predict containing blocks, and solve layering with stacking context knowledge instead of huge z-index numbers.",
    "minutes": 75,
    "lesson": "Position decides how an element is placed and what its offsets measure from. Relative nudges from its normal spot and anchors descendants. Absolute removes the element from flow and positions it against its containing block, usually the nearest positioned ancestor. Fixed anchors to the viewport; sticky scrolls until a threshold then sticks. Z-index only competes inside the same stacking context, and properties like transform, opacity and isolation create new contexts, which is why z-index 9999 sometimes loses to z-index 1.",
    "example": "A food delivery app in Abuja had a cart badge hiding behind product photos despite z-index 999. The card created a stacking context with transform on hover, trapping the badge. Removing the transform from the card and using isolation fixed it permanently.",
    "task": "Build a card with a corner badge, a sticky section header, and a modal overlay. Then deliberately break layering with transform on a parent and fix it using stacking context rules, documenting each step.",
    "questions": [
      {
        "prompt": "An absolutely positioned badge sits in the page corner instead of the card corner. Why?",
        "options": [
          "Z-index too low",
          "The card is not positioned, so the containing block is further up",
          "Badge needs float",
          "Card needs overflow hidden"
        ],
        "answer": 1,
        "why": "Absolute positions against the nearest positioned ancestor. Without position relative on the card, it anchors to a distant ancestor or the page."
      },
      {
        "prompt": "Which property creates a stacking context?",
        "options": [
          "color",
          "transform",
          "margin",
          "font-size"
        ],
        "answer": 1,
        "why": "Transform, opacity below 1, filter, isolation and positioned elements with z-index all create stacking contexts."
      },
      {
        "prompt": "Sticky positioning sticks relative to:",
        "options": [
          "The viewport always",
          "Its nearest scrolling ancestor, within its parent bounds",
          "The body only",
          "The previous sibling"
        ],
        "answer": 1,
        "why": "Sticky behaves like relative until its threshold within the scroll container, and it cannot leave its parent box."
      }
    ],
    "terms": [
      "Containing block",
      "Stacking context",
      "Z-index",
      "Sticky",
      "Isolation",
      "Top layer"
    ]
  },
  {
    "id": "css-18",
    "courseId": "css",
    "module": 18,
    "title": "Container queries and modern responsive design",
    "outcome": "Style components by their container size instead of the viewport, combine with fluid design and logical properties, and use :has for parent-aware styling.",
    "minutes": 75,
    "lesson": "Media queries respond to the viewport; container queries respond to the space a component actually gets. Declare a container with container-type inline-size, then @container rules restyle descendants when that box crosses widths. The same card can be horizontal in a wide main column and stacked in a narrow sidebar with zero JavaScript and no page-level breakpoints. Modern responsive design also uses logical properties like margin-inline for direction-aware spacing, fluid clamp sizes, and :has to style parents based on children, such as a form group containing an invalid field.",
    "example": "A course card on a Nigerian e-learning site appears in search results, a sidebar and a dashboard. Container queries make it adapt to each slot, so one component replaces three page-specific versions.",
    "task": "Build a card that is stacked under 24rem container width and horizontal above it. Place it in a wide column and a narrow sidebar on the same page and prove both layouts coexist at one viewport size.",
    "questions": [
      {
        "prompt": "What must you declare before @container rules apply?",
        "options": [
          "A media query",
          "container-type on an ancestor",
          "display grid",
          "A breakpoint variable"
        ],
        "answer": 1,
        "why": "An ancestor becomes a containment context with container-type, usually inline-size. Descendants then query its width."
      },
      {
        "prompt": "Why can a container not query its own size?",
        "options": [
          "Browser bug",
          "Its size would depend on styles that depend on its size, a circular problem",
          "Containers are read-only",
          "It can, with !important"
        ],
        "answer": 1,
        "why": "Self-querying would create layout loops, so queries apply to descendants of the container."
      },
      {
        "prompt": "Margin-inline-start in a left-to-right page equals:",
        "options": [
          "margin-top",
          "margin-left",
          "margin-right",
          "margin-bottom"
        ],
        "answer": 1,
        "why": "Logical properties map to physical sides by writing direction. Inline start is left in LTR and right in RTL."
      }
    ],
    "terms": [
      "Container query",
      "Containment",
      "Logical properties",
      "Has selector",
      "Fluid design",
      "Breakpoint"
    ]
  },
  {
    "id": "css-19",
    "courseId": "css",
    "module": 19,
    "title": "Transforms and animation: motion with purpose",
    "outcome": "Move, scale and rotate with transform, choreograph transitions and keyframe animations, keep them smooth on cheap phones, and respect reduced-motion settings.",
    "minutes": 75,
    "lesson": "Transform moves elements without disturbing layout: translate, scale, rotate and skew, composed in order. Transitions animate between two states when a property changes, like hover. Keyframe animations run multi-step sequences independent of state. Smoothness comes from animating transform and opacity, which the browser can composite on the GPU, instead of width, top or margin, which force layout every frame. Motion must respect prefers-reduced-motion: users who request less movement get instant or faded changes, not sliding screens.",
    "example": "A campus app card lifts slightly on hover using transform translateY, and its loading spinner rotates with keyframes. On a low-end Android phone both stay smooth because only transform and opacity animate.",
    "task": "Build a hover-lift card, a slide-in panel, a spinner and a staggered list entrance. Then enable reduced motion in DevTools rendering emulation and verify every animation calms down.",
    "questions": [
      {
        "prompt": "Which properties are cheapest to animate?",
        "options": [
          "width and height",
          "top and left",
          "transform and opacity",
          "margin and padding"
        ],
        "answer": 2,
        "why": "Transform and opacity can run on the compositor without layout or paint each frame, keeping 60fps on modest phones."
      },
      {
        "prompt": "Transition versus animation: the key difference?",
        "options": [
          "Transitions need hover only",
          "Transitions run between state changes; animations run keyframe sequences on their own timeline",
          "Animations are always faster",
          "Transitions cannot use transform"
        ],
        "answer": 1,
        "why": "A transition reacts to a property change. An animation follows its own keyframes with iterations, direction and fill mode."
      },
      {
        "prompt": "What does animation-fill-mode: both do?",
        "options": [
          "Fills the element colour",
          "Applies first keyframe during delay and keeps last keyframe after ending",
          "Loops forever",
          "Doubles speed"
        ],
        "answer": 1,
        "why": "Fill both covers the delay period and the end state, preventing flashes of unstyled position."
      }
    ],
    "terms": [
      "Transform",
      "Transition",
      "Keyframes",
      "Easing",
      "Compositor",
      "Reduced motion"
    ]
  },
  {
    "id": "css-20",
    "courseId": "css",
    "module": 20,
    "title": "Design systems: variables, BEM, Tailwind bridge, dark and print",
    "outcome": "Architect maintainable CSS with design tokens, BEM naming, cascade layers, dark mode and print styles, and map the same tokens into Tailwind utilities.",
    "minutes": 90,
    "lesson": "A design system turns scattered values into tokens: named custom properties for colour, spacing, radius and type, defined once and referenced everywhere. BEM naming, block element modifier, keeps class purpose obvious and specificity flat. Cascade layers organise the file from reset to utilities. Dark mode redefines tokens under prefers-color-scheme or a data-theme attribute instead of rewriting components. Print styles hide navigation and expand links. Tailwind fits the same system when its theme values come from your tokens, so utilities and components never drift apart.",
    "example": "A hostel booking platform rebranded from blue to green by changing four token values. Dark mode, print receipts and Tailwind utilities all followed because every layer referenced the same tokens.",
    "task": "Capstone: build a small design system for a campus service: tokens, three BEM components, dark mode toggle via data-theme, print stylesheet, and a Tailwind config mapping the tokens. Ship one page using it in light, dark and print preview.",
    "questions": [
      {
        "prompt": "In BEM, .card__title--large means:",
        "options": [
          "A card inside a title",
          "The title element of card block, large modifier",
          "Three nested classes",
          "An id selector"
        ],
        "answer": 1,
        "why": "Block double-underscore element double-hyphen modifier. The name states structure and variant at a glance."
      },
      {
        "prompt": "Best way to add dark mode to a token-based system?",
        "options": [
          "Rewrite every component",
          "Redefine token values under a dark scheme selector",
          "Invert colours with filter",
          "Duplicate the stylesheet"
        ],
        "answer": 1,
        "why": "Components reference tokens, so swapping token values rethemes everything, including contrast-checked pairs."
      },
      {
        "prompt": "What belongs in print styles?",
        "options": [
          "Hide nav and buttons, black text on white, show link URLs",
          "Dark backgrounds",
          "Animations",
          "Fixed headers"
        ],
        "answer": 0,
        "why": "Print is paper: remove interactive chrome, ensure contrast, avoid wasting ink, and reveal link destinations."
      }
    ],
    "terms": [
      "Design token",
      "BEM",
      "Dark mode",
      "Print stylesheet",
      "Utility class",
      "Theme"
    ]
  }
];

export const HTML_EXPERT_DEEP: Record<string, DeepLesson> = {
  "html-13": {
    "prerequisites": [
      "You finished html-6 on semantic elements and page regions.",
      "You can open DevTools with F12 or Ctrl+Shift+I."
    ],
    "sections": [
      {
        "heading": "Landmarks are signposts, not decoration",
        "explanation": "A landmark is a named page region assistive technology lists in a menu, like signposts in a big market. Page-level header becomes banner, nav becomes navigation, main is main, aside is complementary, page-level footer is contentinfo. Screen reader users jump between landmarks with one key instead of listening to every link. Predict first: a div-only page shows how many landmarks in the DevTools Accessibility pane? Zero. Every div appears as generic, which is your exact clue.",
        "code": "<header>\n  <p>Ada Bakery, Ikeja</p>\n  <nav aria-label=\"Primary\"><a href=\"/menu.html\">Menu</a></nav>\n</header>\n<main id=\"main\"><h1>Fresh bread daily</h1></main>\n<footer><nav aria-label=\"Legal\"><a href=\"/privacy.html\">Privacy</a></nav></footer>",
        "checkpoint": "Checkpoint: predict the landmark list: banner, navigation Primary, main, contentinfo, navigation Legal. Labels separate the two navs."
      },
      {
        "heading": "Article, section and aside: pick by meaning",
        "explanation": "Ask per block: could this stand alone elsewhere? A news story, product card or comment can, so it is article. A themed group like Pricing is section, and it needs a heading naming the theme; without one it is usually a div in disguise. Related but removable extras, like opening hours, are aside. Tiny steps: read the block aloud, ask the stand-alone question, choose. In the Accessibility tree, a labelled section becomes a region landmark; unlabelled, it may vanish from the list.",
        "code": "<main>\n  <article><h2>How we bake agege bread</h2><p>Our bakers start at 4am...</p></article>\n  <section aria-labelledby=\"prices-h\">\n    <h2 id=\"prices-h\">Prices</h2><p>Family loaf: 1,200 naira.</p>\n  </section>\n</main>\n<aside aria-label=\"Opening hours\"><p>Open 6am to 9pm.</p></aside>",
        "checkpoint": "Checkpoint: predict the landmarks: main, region Prices, complementary. Article is not a landmark by default."
      },
      {
        "heading": "Headings, figure, time and address carry meaning too",
        "explanation": "Headings form the outline screen reader users skim: one h1, no skipped levels for size; use CSS for size. Figure pairs media with figcaption so the caption is announced with it. Time with datetime gives machines the exact date while humans read friendly text. Address is only for contact details of the page or article owner. DevTools clue: Lighthouse accessibility audit flags heading-order problems and names the exact element.",
        "code": "<figure>\n  <img src=\"oven.jpg\" alt=\"Baker sliding loaves into a clay oven\">\n  <figcaption>Our clay oven in Ikeja.</figcaption>\n</figure>\n<p>Class: <time datetime=\"2026-12-20T10:00\">Saturday 20 December, 10am</time>.</p>\n<address>14 Allen Avenue, Ikeja. <a href=\"tel:+2348064190488\">0806 419 0488</a></address>",
        "checkpoint": "Checkpoint: predict what breaks if datetime is wrong but text is right. Humans see truth; machines read the wrong date."
      },
      {
        "heading": "Skip links and the landmark audit routine",
        "explanation": "Keyboard users tab through every header link on every page unless you add a skip link: first focusable element, hidden until focused, jumping to main. Audit in tiny steps: read landmarks in the Accessibility pane; Tab from the top and confirm the skip link appears first; activate it and confirm focus lands in main; check exactly one main and one h1. If it does nothing, suspect a typo: href=\"#main\" but id=\"content\".",
        "code": "<a class=\"skip-link\" href=\"#main\">Skip to main content</a>\n<header><!-- brand and nav --></header>\n<main id=\"main\" tabindex=\"-1\"><h1>Menu</h1></main>",
        "checkpoint": "Checkpoint: predict focus after Enter on the skip link. Tabindex -1 moves focus into main, so next Tab hits its first control."
      }
    ],
    "workedExamples": [
      {
        "title": "Mark up a church notice page",
        "prompt": "A page has a site title with menu, the Sunday service details, a sidebar with choir rehearsal times, and a footer. Assign elements.",
        "reasoning": [
          "Title plus menu at page top: header with labelled nav.",
          "Service details are unique primary content: main, article if shareable alone.",
          "Choir times are removable extras: aside. Footer closes."
        ],
        "solution": "<header><p>Grace Chapel</p><nav aria-label=\"Primary\"><a href=\"/about.html\">About</a></nav></header>\n<main id=\"main\"><article><h1>Sunday service</h1><p>Starts 9am.</p></article></main>\n<aside aria-label=\"Choir\"><p>Rehearsal Wednesday 6pm.</p></aside>\n<footer><p>Grace Chapel, Akure.</p></footer>",
        "result": "Landmarks: banner, navigation Primary, main, complementary Choir, contentinfo.",
        "whyItWorks": "Elements match meaning, so assistive tools read the structure humans see."
      },
      {
        "title": "Spot and fix: div soup with fake landmarks",
        "prompt": "A student writes div class=header, div class=nav twice with no labels, and two main elements. Find every mistake.",
        "reasoning": [
          "Class names give no semantics; tree shows generic boxes.",
          "Unlabelled navs are indistinguishable in the landmark list.",
          "Two mains break the one-main rule; tools guess which is primary."
        ],
        "solution": "<header><nav aria-label=\"Primary\"><a href=\"/\">Home</a></nav></header>\n<main id=\"main\"><h1>Hostel listings</h1></main>\n<footer><nav aria-label=\"Footer\"><a href=\"/rules.html\">Rules</a></nav></footer>",
        "result": "One banner, two named navigations, one main, one contentinfo.",
        "whyItWorks": "Real elements create landmarks; labels separate repeats."
      },
      {
        "title": "Label a section so it becomes a region",
        "prompt": "A pricing section should appear in the landmark list. The student used section with an h2 but it does not appear. Fix it.",
        "reasoning": [
          "Unlabelled section is not exposed as a region in most browsers.",
          "Give the heading an id; point aria-labelledby at it.",
          "Verify in the Accessibility pane."
        ],
        "solution": "<section aria-labelledby=\"pricing-h\">\n  <h2 id=\"pricing-h\">Pricing</h2>\n  <p>Small loaf 600 naira, family loaf 1,200 naira.</p>\n</section>",
        "result": "Landmark list now includes region Pricing.",
        "whyItWorks": "Aria-labelledby borrows the visible heading as the accessible name."
      }
    ],
    "guided": [
      {
        "prompt": "Convert divs to semantic HTML: top div with shop name and links, middle div with heading and product story, side div with delivery info. Add a skip link.",
        "hints": [
          "Top becomes header plus nav, middle main, side aside.",
          "Product story stands alone: article. Skip link first, pointing at main id."
        ],
        "solution": "<a class=\"skip-link\" href=\"#main\">Skip to main content</a>\n<header><p>Bala Phone Accessories, Kano</p>\n  <nav aria-label=\"Primary\"><a href=\"/phones.html\">Phones</a></nav></header>\n<main id=\"main\" tabindex=\"-1\">\n  <article><h1>New chargers in stock</h1><p>Fast chargers from 4,500 naira.</p></article>\n</main>\n<aside aria-label=\"Delivery\"><p>Same-day delivery within Kano.</p></aside>",
        "explanation": "Each div became the element matching its job, with named nav and aside and a keyboard shortcut past the header."
      }
    ],
    "misconceptions": [
      "Semantic elements are not about looks. A styled div can look identical and still be invisible to the landmark list.",
      "Section is not a generic wrapper. Without a heading or label it adds nothing; use div for pure styling hooks.",
      "Adding role=navigation to nav is redundant. The element already has that role; spend effort on labels instead."
    ],
    "transfer": "Open any Nigerian university or bank homepage, inspect it in DevTools, and write down its landmarks. Then rebuild just the region skeleton with correct elements and labels, and compare landmark lists.",
    "recap": [
      "Cheat sheet: header=banner, nav=navigation, main=main (one only), aside=complementary, footer=contentinfo.",
      "Repeated landmarks each need a distinct aria-label or aria-labelledby.",
      "Article stands alone, section is a headed theme, aside is removable extras.",
      "First Tab stop is a skip link to #main; verify in the Accessibility pane."
    ],
    "practice": [
      {
        "prompt": "Write header, labelled nav, main, aside and footer for a tailoring shop.",
        "solution": "<header><nav aria-label=\"Primary\"><a href=\"/styles.html\">Styles</a></nav></header>\n<main id=\"main\"><h1>Ankara styles</h1></main>\n<aside aria-label=\"Measurements\"><p>Visit the shop to measure.</p></aside>\n<footer><p>Funmi Tailoring, Ibadan.</p></footer>"
      },
      {
        "prompt": "Three unlabelled navs: what does the landmark list show, and the fix?",
        "solution": "Navigation three times, indistinguishable. Add distinct aria-labels: Primary, Breadcrumb, Footer."
      },
      {
        "prompt": "Mark up an event date: machines read 2026-12-25, humans read Christmas Day.",
        "solution": "<time datetime=\"2026-12-25\">Christmas Day</time>"
      },
      {
        "prompt": "Why is a section with only a class not a landmark?",
        "solution": "Section becomes a region only with an accessible name from aria-label or aria-labelledby. Class is styling only."
      },
      {
        "prompt": "Interview question: what is semantic HTML and why does it matter beyond SEO?",
        "solution": "Choosing elements by meaning. It gives landmarks and an outline to assistive technology, readable code, and clearer search indexing. Give one example, like labelled navs for repeated menus."
      }
    ]
  },
  "html-14": {
    "prerequisites": [
      "You finished html-5 on forms and inputs, including labels.",
      "You can submit a form in the Campus IDE preview."
    ],
    "sections": [
      {
        "heading": "Choose the type before adding rules",
        "explanation": "Type is your first validation rule and keyboard picker. Email checks for an at sign, url for a scheme, date opens a calendar, tel shows a phone keypad and keeps leading zeros, vital for Nigerian numbers like 0806. Number is for quantities you calculate with, never phone or account numbers: it drops leading zeros and accepts e notation. Predict first: submit a phone number from type=number and the first zero vanishes, the exact bug students report.",
        "code": "<label for=\"phone\">Phone (WhatsApp)</label>\n<input id=\"phone\" name=\"phone\" type=\"tel\" autocomplete=\"tel\"\n       inputmode=\"tel\" placeholder=\"0806 419 0488\" required>\n<label for=\"seats\">Seats</label>\n<input id=\"seats\" name=\"seats\" type=\"number\" min=\"1\" max=\"10\" value=\"1\">",
        "checkpoint": "Checkpoint: predict each phone keyboard. Tel shows digits and symbols; number may add a decimal point."
      },
      {
        "heading": "Constraints: required, pattern, min, max, length",
        "explanation": "Constraints are rules declared in attributes. Required means not empty. Pattern is a regular expression the whole value must match; the browser anchors it automatically, so a Nigerian mobile pattern is 0[789][01][0-9]{8}. Min, max and step bound numbers and dates; minlength and maxlength bound text. On failure, submission stops, the field focuses, and the browser shows its message, like Please match the requested format. DevTools clue: run checkValidity() on the input in Console; the validity object names the failed rule, like patternMismatch.",
        "code": "<label for=\"phone\">Phone number</label>\n<input id=\"phone\" name=\"phone\" type=\"tel\" required\n       pattern=\"0[789][01][0-9]{8}\" title=\"11 digits: 070, 080, 081, 090 or 091\">\n<label for=\"age\">Age</label>\n<input id=\"age\" name=\"age\" type=\"number\" min=\"10\" max=\"100\" required>",
        "checkpoint": "Checkpoint: predict whether 0806419048 passes. Ten digits, so patternMismatch stops submission."
      },
      {
        "heading": "Autocomplete and inputmode: help honest users",
        "explanation": "Autocomplete tells the browser what data a field holds so it can fill saved details: name, email, tel, street-address, one-time-code for OTP boxes. Faster and more accurate than typing on small phones. Inputmode hints the keyboard without changing validation: numeric for PINs, decimal for money. Never set autocomplete=off on login or address fields; it only punishes users and password managers. Exact clue: if Chrome fills the wrong field, your token spelling is wrong; check it in Elements.",
        "code": "<label for=\"fullname\">Full name</label>\n<input id=\"fullname\" name=\"fullname\" autocomplete=\"name\" required>\n<label for=\"otp\">One-time code from SMS</label>\n<input id=\"otp\" name=\"otp\" autocomplete=\"one-time-code\"\n       inputmode=\"numeric\" pattern=\"[0-9]{6}\" required>",
        "checkpoint": "Checkpoint: predict what happens when the SMS arrives on Android Chrome. The browser offers to fill the code automatically."
      },
      {
        "heading": "Grouping, hints, errors and the server rule",
        "explanation": "Fieldset groups related controls; legend names the group, so payment radios are announced together. Link hints and errors with aria-describedby so they are read with the field. Style errors with :user-invalid, which waits for interaction, not :invalid, which paints a fresh form red. Novalidate switches browser checks off; only use it when script replaces them fully. Final rule: browser validation is courtesy, server validation is security, because requests can be forged.",
        "code": "<fieldset><legend>Payment method</legend>\n  <label><input type=\"radio\" name=\"pay\" value=\"transfer\" required> Bank transfer</label>\n  <label><input type=\"radio\" name=\"pay\" value=\"card\"> Card</label>\n</fieldset>\n<label for=\"email\">Email</label>\n<input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" aria-describedby=\"email-hint\" required>\n<p id=\"email-hint\">We send your receipt here.</p>",
        "checkpoint": "Checkpoint: predict when :user-invalid reddens the email border. After wrong input plus leaving the field or submitting, not on load."
      }
    ],
    "workedExamples": [
      {
        "title": "Build a coaching centre enrolment form",
        "prompt": "Collect name, phone, email, age and payment method with browser validation.",
        "reasoning": [
          "Types first: text, tel, email, number, radio group.",
          "Required everywhere, Nigerian phone pattern, age 10 to 100.",
          "Autocomplete tokens; fieldset and legend for payment."
        ],
        "solution": "<form action=\"/enrol\" method=\"post\">\n  <label for=\"n\">Full name</label><input id=\"n\" name=\"name\" autocomplete=\"name\" required minlength=\"3\">\n  <label for=\"p\">Phone</label><input id=\"p\" name=\"phone\" type=\"tel\" autocomplete=\"tel\" required pattern=\"0[789][01][0-9]{8}\">\n  <label for=\"e\">Email</label><input id=\"e\" name=\"email\" type=\"email\" autocomplete=\"email\" required>\n  <label for=\"a\">Age</label><input id=\"a\" name=\"age\" type=\"number\" min=\"10\" max=\"100\" required>\n  <fieldset><legend>Payment</legend>\n    <label><input type=\"radio\" name=\"pay\" value=\"transfer\" required> Transfer</label>\n    <label><input type=\"radio\" name=\"pay\" value=\"cash\"> Cash</label></fieldset>\n  <button type=\"submit\">Enrol</button>\n</form>",
        "result": "Bad data stops submission, field focused, message shown.",
        "whyItWorks": "Constraints declared once in HTML; browser enforces instantly, no script, no data cost."
      },
      {
        "title": "Spot and fix: phone stored as number, placeholder as label",
        "prompt": "A form uses type=number for phone, placeholder instead of label, and no required. Students lose their leading zero and submit empty forms. Fix it.",
        "reasoning": [
          "Type=number drops the zero; switch to tel.",
          "Placeholder vanishes and is not a label; add a real label.",
          "Add required and the Nigerian pattern."
        ],
        "solution": "<label for=\"phone\">Phone number</label>\n<input id=\"phone\" name=\"phone\" type=\"tel\" autocomplete=\"tel\" inputmode=\"tel\"\n       required pattern=\"0[789][01][0-9]{8}\" placeholder=\"0806 419 0488\">",
        "result": "Zero survives, label stays, empty submission blocked.",
        "whyItWorks": "Type matches data meaning; label names the field; constraints catch mistakes early."
      },
      {
        "title": "Read the validity object like a detective",
        "prompt": "A student says the form will not submit but shows no obvious problem. Use DevTools to find the failing constraint.",
        "reasoning": [
          "Select the input in Console or with the element picker.",
          "Run checkValidity(); if false, read validity flags.",
          "The true flag names the broken rule, like rangeOverflow."
        ],
        "solution": "<!-- Console, age input selected as $0:\n     $0.checkValidity() -> false\n     $0.validity.rangeOverflow -> true (age 150 over max 100) -->",
        "result": "You learn the exact failed rule instead of guessing.",
        "whyItWorks": "The validity object is the browser explaining itself; each flag maps to one attribute."
      }
    ],
    "guided": [
      {
        "prompt": "Write hostel booking fields: check-in date with min, nights 1 to 30, and a datalist of hostel names students can pick or type over.",
        "hints": [
          "Date bounds use yyyy-mm-dd. Nights is a true quantity: type=number fits.",
          "Datalist needs an id; input points at it with list."
        ],
        "solution": "<label for=\"checkin\">Check-in date</label>\n<input id=\"checkin\" name=\"checkin\" type=\"date\" min=\"2026-12-14\" required>\n<label for=\"nights\">Nights</label>\n<input id=\"nights\" name=\"nights\" type=\"number\" min=\"1\" max=\"30\" required>\n<label for=\"hostel\">Hostel</label>\n<input id=\"hostel\" name=\"hostel\" list=\"hostels\" required>\n<datalist id=\"hostels\"><option value=\"Moremi Hall\"></option><option value=\"Awo Hall\"></option></datalist>",
        "explanation": "Bounds block bad dates and stays; datalist suggests hostels, free text allowed."
      }
    ],
    "misconceptions": [
      "Browser validation is not security. It improves experience; the server must recheck everything.",
      "Type=number is not for phone numbers, account numbers or OTP codes. Those are text with a numeric keyboard hint.",
      "Placeholder is not a label and not a hint that survives typing. Use label plus aria-describedby hints."
    ],
    "transfer": "Find a real Nigerian signup form, inspect its inputs in DevTools, and list each type, constraint and autocomplete token. Note one field you would improve and the exact attribute you would change.",
    "recap": [
      "Cheat sheet: type picks keyboard and basic check; required, pattern, min, max, step, minlength add rules.",
      "Nigerian mobile pattern: 0[789][01][0-9]{8} with type=tel, never type=number.",
      "Autocomplete tokens: name, email, tel, one-time-code; inputmode only hints the keyboard.",
      "Fieldset plus legend groups radios; :user-invalid styles errors after interaction; server revalidates all."
    ],
    "practice": [
      {
        "prompt": "Write an email field with label, autocomplete and required.",
        "solution": "<label for=\"email\">Email</label>\n<input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" required>"
      },
      {
        "prompt": "Quantity accepting 2, 4, 6 up to 20 only. Write it.",
        "solution": "<input name=\"qty\" type=\"number\" min=\"2\" max=\"20\" step=\"2\" required>"
      },
      {
        "prompt": "Why does pattern need no ^ and $ anchors?",
        "solution": "The browser anchors pattern to the whole value automatically, as if wrapped in ^(?:pattern)$."
      },
      {
        "prompt": "Write an OTP field for a 6 digit SMS code.",
        "solution": "<label for=\"otp\">Code</label>\n<input id=\"otp\" name=\"otp\" autocomplete=\"one-time-code\" inputmode=\"numeric\" pattern=\"[0-9]{6}\" required>"
      },
      {
        "prompt": "Interview question: client or server validation, which do you trust?",
        "solution": "Only the server. Client checks give fast feedback but can be bypassed in DevTools or by direct request, so the server repeats every check before saving or charging."
      }
    ]
  },
  "html-15": {
    "prerequisites": [
      "You finished html-7 on accessibility basics and html-13 landmarks.",
      "You know labels, alt text and heading order."
    ],
    "sections": [
      {
        "heading": "Native first: the element is the behaviour",
        "explanation": "A button is focusable, activates with Enter and Space, and announces itself as a button. A div with role=button only announces the role; you hand-write tabindex, key handlers and disabled logic, and someone forgets one. Same for links, checkboxes, select and details. Predict first: Tab through a div-button page and focus skips the div, the exact DevTools clue; it never gets a focus ring. Rule: before any role, ask which native element already means this.",
        "code": "<button type=\"button\" onclick=\"save()\">Save</button>\n<details>\n  <summary>Course outline</summary>\n  <p>Week 1: HTML. Week 2: CSS.</p>\n</details>",
        "checkpoint": "Checkpoint: predict keyboard behaviour of details. Summary is focusable and toggles with Enter or Space, free."
      },
      {
        "heading": "States and relationships: expanded, controls, labelledby",
        "explanation": "ARIA states describe what is true now and must change with the UI. Aria-expanded flips on a menu button; aria-controls names the region it opens; aria-labelledby names an element by another element text; aria-describedby adds hints or errors; aria-current=page marks the active nav link. Classic bug: menu opens visually but aria-expanded stays false, so screen readers hear collapsed forever. DevTools clue: inspect the button in the Accessibility pane before and after clicking; expanded must change.",
        "code": "<button type=\"button\" aria-expanded=\"false\" aria-controls=\"menu\">Menu</button>\n<ul id=\"menu\" hidden>\n  <li><a href=\"/courses.html\">Courses</a></li>\n  <li><a href=\"/fees.html\">Fees</a></li>\n</ul>\n<nav aria-label=\"Primary\"><a href=\"/\" aria-current=\"page\">Home</a></nav>",
        "checkpoint": "Checkpoint: predict the announcement when script sets aria-expanded=true and removes hidden. Expanded, and links become reachable."
      },
      {
        "heading": "Keyboard patterns: focus order, roving tabindex, Escape",
        "explanation": "Tab order follows DOM order, so write HTML in travel order; positive tabindex scrambles it and is banned professionally. Composite widgets like tab lists use roving tabindex: one item tabindex=0, rest -1, arrow keys move inside, so Tab enters once. Dialogs trap focus, close on Escape, return focus to the opener; native dialog with showModal does most of this. Never delete the focus outline; style :focus-visible instead. Exact test: keyboard only, always know where you are.",
        "code": "<div role=\"tablist\" aria-label=\"Course weeks\">\n  <button role=\"tab\" aria-selected=\"true\" tabindex=\"0\">Week 1</button>\n  <button role=\"tab\" aria-selected=\"false\" tabindex=\"-1\">Week 2</button>\n  <button role=\"tab\" aria-selected=\"false\" tabindex=\"-1\">Week 3</button>\n</div>\n<dialog id=\"confirm\"><p>Submit your assignment?</p><button>Yes, submit</button></dialog>",
        "checkpoint": "Checkpoint: predict Tab stops for the tab list. One. Arrows move inside, Tab moves on."
      },
      {
        "heading": "Live regions, names and hiding things correctly",
        "explanation": "A live region announces changes without moving focus: aria-live=polite waits for a pause, assertive interrupts for urgent errors. Use it for Saved or 3 results found. Every control needs an accessible name: visible text, label, aria-label or aria-labelledby, in that preference order. Hiding flavours: hidden removes from display and assistive tech; aria-hidden hides from assistive tech only and must never wrap focusable elements; visually-hidden CSS keeps it announced. DevTools clue: Accessibility pane shows the computed name; empty means announced as just button.",
        "code": "<p id=\"status\" aria-live=\"polite\"></p>\n<button type=\"button\" aria-label=\"Close dialog\">×</button>\n<span class=\"visually-hidden\">(opens in a new tab)</span>",
        "checkpoint": "Checkpoint: predict the announcement when status text becomes Assignment saved. Polite announcement, focus unmoved."
      }
    ],
    "workedExamples": [
      {
        "title": "Build an accessible disclosure menu",
        "prompt": "A Menu button must open a link list for mouse, keyboard and screen reader users.",
        "reasoning": [
          "Real button: focus and keys free.",
          "Wire aria-expanded and aria-controls; toggle hidden in script.",
          "Escape closes and returns focus to the button."
        ],
        "solution": "<button type=\"button\" id=\"menu-btn\" aria-expanded=\"false\" aria-controls=\"site-menu\">Menu</button>\n<ul id=\"site-menu\" hidden>\n  <li><a href=\"/admissions.html\">Admissions</a></li>\n  <li><a href=\"/bursary.html\">Bursary</a></li>\n</ul>\n<!-- Script toggles hidden + aria-expanded; Escape closes, refocuses button. -->",
        "result": "Tab to Menu, Enter opens, Tab through links, Escape closes, focus returns.",
        "whyItWorks": "Native button gives behaviour, ARIA describes state, focus management completes it."
      },
      {
        "title": "Spot and fix: clickable div card with no name",
        "prompt": "A div with onclick opens a course page. It is not focusable, has no role, and its icon button has no name. Fix both.",
        "reasoning": [
          "Navigation is a link job: a element with href.",
          "Icon-only buttons need aria-label naming the action.",
          "Verify computed names in the Accessibility pane."
        ],
        "solution": "<a href=\"/courses/html.html\">HTML course, 12 lessons</a>\n<button type=\"button\" aria-label=\"Delete draft\">🗑</button>",
        "result": "Link focusable with destination text; button announces Delete draft.",
        "whyItWorks": "Correct elements plus names replace hand-written keyboard code."
      },
      {
        "title": "Announce search results without stealing focus",
        "prompt": "Filtering a hostel list updates results. Screen reader users hear nothing. Add announcements.",
        "reasoning": [
          "Live region must exist in the page from the start.",
          "Update its text with the result count after filtering.",
          "Keep focus in the search box."
        ],
        "solution": "<label for=\"q\">Search hostels</label>\n<input id=\"q\" type=\"search\">\n<p id=\"count\" aria-live=\"polite\"></p>\n<!-- After filtering: count.textContent = '4 hostels found'; -->",
        "result": "Each filter announces the new count; focus stays put.",
        "whyItWorks": "Live regions separate announcement from focus, exactly what dynamic updates need."
      }
    ],
    "guided": [
      {
        "prompt": "Write an FAQ accordion item with native HTML, then state the ARIA a custom button-plus-region version would need.",
        "hints": [
          "Details and summary toggle with keyboard and announce state free.",
          "Custom needs aria-expanded, aria-controls, labelled region; never aria-hidden over focusable links."
        ],
        "solution": "<details>\n  <summary>How do I pay school fees?</summary>\n  <p>Pay through the student portal, then print your receipt.</p>\n</details>\n<!-- Custom: button aria-expanded + aria-controls, region aria-labelledby, hidden toggled. -->",
        "explanation": "Native details gives the full pattern free; custom must mirror state and labelling manually, which is why native wins."
      }
    ],
    "misconceptions": [
      "ARIA does not add behaviour. Role=button without tabindex and key handlers is still a dead div.",
      "Aria-label overrides visible text, so mismatched labels break voice control users who speak the visible words.",
      "Removing outlines for beauty strands keyboard users. Style :focus-visible instead of deleting focus."
    ],
    "transfer": "Pick a Nigerian bank or university site, navigate it with keyboard only for two minutes, and log every place focus vanishes or a control cannot be reached. Write the element or attribute that would fix each.",
    "recap": [
      "Cheat sheet: native element first; ARIA only for patterns HTML lacks.",
      "States must sync: aria-expanded, aria-selected, aria-current, aria-checked.",
      "Tab order equals DOM order; roving tabindex for tabs and toolbars; Escape closes and returns focus.",
      "Live regions announce; every control needs a computed accessible name; check both in DevTools."
    ],
    "practice": [
      {
        "prompt": "Give an icon-only search button an accessible name.",
        "solution": "<button type=\"button\" aria-label=\"Search\">🔍</button>"
      },
      {
        "prompt": "Toggle button controlling panel id=panel, currently closed. Write it.",
        "solution": "<button type=\"button\" aria-expanded=\"false\" aria-controls=\"panel\">Details</button>"
      },
      {
        "prompt": "Why is tabindex=5 harmful?",
        "solution": "Positive tabindex jumps ahead of DOM order, making keyboard travel unpredictable. Use 0 or -1 only."
      },
      {
        "prompt": "Write a polite live region for cart updates.",
        "solution": "<p id=\"cart-status\" aria-live=\"polite\"></p> Script sets text like: 2 items in cart."
      },
      {
        "prompt": "Interview question: how do you make a custom dropdown accessible?",
        "solution": "Prefer native select. If custom, implement the ARIA listbox pattern: aria-haspopup and aria-expanded, arrow keys, Escape, focus return, tested with keyboard and screen reader. Name the pattern, not just attributes."
      }
    ]
  },
  "html-16": {
    "prerequisites": [
      "You finished html-9 on metadata, head, SEO and social sharing.",
      "You can write valid JSON with quotes and commas."
    ],
    "sections": [
      {
        "heading": "Title and description: your search result advert",
        "explanation": "The title is the clickable headline in search results: specific topic first, brand last, near 50 to 60 characters, unique per page. Meta description, near 150 to 160 characters, is advert copy: what the page offers and why to click, written for humans since engines may rewrite mismatches. Predict first: two pages both titled Home are indistinguishable in results. DevTools clue: view source and search title; duplicates also surface in Search Console.",
        "code": "<title>Suya Menu and Prices in Abuja | Musa Suya Spot</title>\n<meta name=\"description\" content=\"Fresh beef and chicken suya in Wuse, Abuja. Prices, hours, WhatsApp ordering.\">",
        "checkpoint": "Checkpoint: predict which title wins in Abuja: Home, or the specific one? Specific wins."
      },
      {
        "heading": "Canonical, robots and honest indexing",
        "explanation": "One page often lives at several URLs: tracking parameters, slash variants, http and https. Canonical picks the master copy so ranking signals combine. Meta robots noindex keeps thank-you and admin pages out of results. Robots.txt controls crawling, not indexing; a blocked page can still appear as a bare URL, so use noindex to truly remove it. Exact clue: a page that will not index usually has accidental noindex or canonical pointing elsewhere. Check those first.",
        "code": "<link rel=\"canonical\" href=\"https://musasuya.example/menu.html\">\n<meta name=\"robots\" content=\"index, follow\">\n<!-- Thank-you page instead: meta robots noindex -->",
        "checkpoint": "Checkpoint: predict canonical pointing to the homepage from every page. Only the homepage indexes; the menu vanishes."
      },
      {
        "heading": "Open Graph: how your link looks in WhatsApp",
        "explanation": "Pasted into WhatsApp, Facebook or X, your link preview is built from Open Graph tags. Core four: og:title, og:description, og:image, og:url, plus og:type. Image at least 1200 by 630 pixels with an absolute URL; relative paths often fail in scrapers. Twitter uses twitter:card summary_large_image with the same title and image. Predict first: no og tags means the app guesses, grabbing your logo or a random banner. Test in a chat to yourself first.",
        "code": "<meta property=\"og:title\" content=\"Musa Suya Spot, Wuse Abuja\">\n<meta property=\"og:description\" content=\"Fresh suya from 5pm daily. Order on WhatsApp.\">\n<meta property=\"og:image\" content=\"https://musasuya.example/images/suya-card.jpg\">\n<meta property=\"og:url\" content=\"https://musasuya.example/\">\n<meta property=\"og:type\" content=\"website\">\n<meta name=\"twitter:card\" content=\"summary_large_image\">",
        "checkpoint": "Checkpoint: predict a relative og:image in WhatsApp. Often no image at all. Absolute URLs are the safe rule."
      },
      {
        "heading": "Structured data: facts machines can trust",
        "explanation": "JSON-LD describes entities in schema.org vocabulary: LocalBusiness with address and hours, FAQPage, Article. Engines may show rich results, but only when the same facts are visible on the page; fake reviews or hidden FAQ text risk penalties. Syntax discipline: double quotes, commas between items, no trailing comma. Exact clue: one missing comma invalidates the whole block silently. Validate with a JSON parser or the Rich Results Test before shipping.",
        "code": "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"LocalBusiness\",\n  \"name\": \"Musa Suya Spot\",\n  \"telephone\": \"+2348064190488\",\n  \"address\": {\"@type\": \"PostalAddress\", \"streetAddress\": \"14 Aminu Kano Crescent\", \"addressLocality\": \"Abuja\", \"addressCountry\": \"NG\"},\n  \"openingHours\": \"Mo-Sa 17:00-23:00\"\n}\n</script>",
        "checkpoint": "Checkpoint: predict a trailing comma after openingHours. Parsing fails, block ignored, no rich result."
      }
    ],
    "workedExamples": [
      {
        "title": "Write the head for a tailoring shop page",
        "prompt": "Funmi Tailoring in Ibadan needs search and WhatsApp presentation for her styles page.",
        "reasoning": [
          "Title: topic, city, brand. Description: offer plus action.",
          "Canonical clean URL; Open Graph with absolute image.",
          "LocalBusiness JSON-LD mirroring visible address and hours."
        ],
        "solution": "<title>Ankara Styles and Prices in Ibadan | Funmi Tailoring</title>\n<meta name=\"description\" content=\"Ankara styles and prices in Ibadan. Book on WhatsApp.\">\n<link rel=\"canonical\" href=\"https://funmitailoring.example/styles.html\">\n<meta property=\"og:title\" content=\"Ankara Styles | Funmi Tailoring\">\n<meta property=\"og:description\" content=\"Current styles and prices, Ibadan.\">\n<meta property=\"og:image\" content=\"https://funmitailoring.example/images/styles-card.jpg\">\n<meta property=\"og:url\" content=\"https://funmitailoring.example/styles.html\">",
        "result": "Specific search headline and summary; WhatsApp shares show a photo card.",
        "whyItWorks": "Each tag has one job: headline, summary, duplicates, chat preview."
      },
      {
        "title": "Spot and fix: keyword stuffing and a broken JSON-LD",
        "prompt": "A page title repeats suya twenty times, meta keywords is stuffed, and JSON-LD has single quotes and a trailing comma. Fix the approach.",
        "reasoning": [
          "Stuffed titles read as spam; write for humans.",
          "Meta keywords is ignored; delete it.",
          "JSON needs double quotes, no trailing comma."
        ],
        "solution": "<title>Beef Suya in Lagos | Bala Grill</title>\n<meta name=\"description\" content=\"Charcoal beef suya in Surulere, Lagos. Prices, hours, WhatsApp ordering.\">\n<script type=\"application/ld+json\">\n{\"@context\": \"https://schema.org\", \"@type\": \"LocalBusiness\", \"name\": \"Bala Grill\", \"addressLocality\": \"Lagos\"}\n</script>",
        "result": "Readable title, honest description, parseable structured data.",
        "whyItWorks": "Engines reward clarity and valid data; stuffing and broken JSON earn nothing."
      },
      {
        "title": "Add FAQ structured data that mirrors the page",
        "prompt": "A coaching centre page visibly answers two questions. Mark them up.",
        "reasoning": [
          "Copy visible questions and answers exactly into FAQPage JSON-LD.",
          "Keep answers short and factual.",
          "Validate JSON before publishing."
        ],
        "solution": "<script type=\"application/ld+json\">\n{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [\n {\"@type\": \"Question\", \"name\": \"When do JAMB classes start?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"First Monday of every month.\"}},\n {\"@type\": \"Question\", \"name\": \"Can I pay in instalments?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes, two instalments accepted.\"}}]}\n</script>",
        "result": "Eligible for expandable FAQ rich results.",
        "whyItWorks": "Structured data mirrors visible content, the rule keeping it penalty-safe."
      }
    ],
    "guided": [
      {
        "prompt": "Write title, description, canonical and Open Graph for a hostel page in Akungba. State image size and URL form.",
        "hints": [
          "Topic plus place plus brand, under about 60 characters.",
          "Description sells the click. Og:image absolute, 1200 by 630."
        ],
        "solution": "<title>Student Hostels in Akungba | CampusStay</title>\n<meta name=\"description\" content=\"Compare hostels near Adekunle Ajasin University: prices, water, light, distance to gate.\">\n<link rel=\"canonical\" href=\"https://campusstay.example/hostels/akungba.html\">\n<meta property=\"og:title\" content=\"Student Hostels in Akungba\">\n<meta property=\"og:description\" content=\"Prices, water and light, distance to gate.\">\n<meta property=\"og:image\" content=\"https://campusstay.example/images/akungba-card.jpg\">\n<meta property=\"og:url\" content=\"https://campusstay.example/hostels/akungba.html\">",
        "explanation": "Search and chat previews match, with a full-size absolute image."
      }
    ],
    "misconceptions": [
      "Meta keywords does not rank your page. Google has ignored it for years; spend the effort on title and content.",
      "Structured data does not guarantee rich results. It makes the page eligible; the engine decides.",
      "Robots.txt does not remove pages from the index. Noindex does; robots.txt only guides crawling."
    ],
    "transfer": "Inspect the head of a Nigerian business site you admire. List its title, description, canonical and Open Graph tags, then write improved versions for one page and explain each change.",
    "recap": [
      "Cheat sheet: title topic-city-brand near 60 chars; description near 160 chars, written for humans.",
      "Canonical picks the master URL; noindex removes from results; robots.txt only guides crawling.",
      "Open Graph core four: title, description, image 1200x630 absolute, url.",
      "JSON-LD mirrors visible facts, double quotes, no trailing comma, validate before shipping."
    ],
    "practice": [
      {
        "prompt": "Title and description for a phone repair shop in Kano.",
        "solution": "<title>Phone Repair in Kano | Bala Fix</title>\n<meta name=\"description\" content=\"Screen and battery repairs in Kano, same-day. WhatsApp booking.\">"
      },
      {
        "prompt": "Page reachable with ?ref=whatsapp and without. Which canonical?",
        "solution": "The clean URL without parameters, consolidating ranking on one address."
      },
      {
        "prompt": "Four core Open Graph tags for a bakery homepage.",
        "solution": "<meta property=\"og:title\" content=\"Ada Bakery, Ikeja\">\n<meta property=\"og:description\" content=\"Fresh agege bread daily.\">\n<meta property=\"og:image\" content=\"https://adabakery.example/card.jpg\">\n<meta property=\"og:url\" content=\"https://adabakery.example/\">"
      },
      {
        "prompt": "Why must og:image be absolute?",
        "solution": "Chat scrapers may not resolve relative paths, so previews lose the image. Absolute always resolves."
      },
      {
        "prompt": "Interview question: how do you make a page rank and preview well?",
        "solution": "Honest content, then packaging: unique title and description, canonical, Open Graph, JSON-LD mirroring visible facts, semantic HTML, fast loading, validated structured data."
      }
    ]
  },
  "html-17": {
    "prerequisites": [
      "You finished html-3 links and images and html-8 media.",
      "You can throttle the network in DevTools."
    ],
    "sections": [
      {
        "heading": "Srcset and sizes: let the browser choose",
        "explanation": "Srcset lists one image at several widths; w descriptors state each file width in pixels. Sizes states display width before CSS loads: full width on phones, half on desktop. The browser multiplies display width by pixel density and picks the smallest file that stays sharp. Predict first: a 390px phone at density 2, full width, needs about 780px, so it picks 800w, not 480w. DevTools clue: Network tab shows the downloaded file; 1600w on a phone means sizes is lying.",
        "code": "<img src=\"room-800.jpg\"\n     srcset=\"room-480.jpg 480w, room-800.jpg 800w, room-1200.jpg 1200w\"\n     sizes=\"(max-width: 600px) 100vw, 50vw\" width=\"1200\" height=\"800\"\n     alt=\"Self-contained hostel room with bed, desk and window\">",
        "checkpoint": "Checkpoint: predict the download at 1400px desktop, image at 50vw, density 1. Display 700px, so 800w."
      },
      {
        "heading": "Picture: art direction and modern formats",
        "explanation": "Picture solves two problems. Art direction: different crops per screen, wide campus shot on desktop, tight gate crop on phones. Format switching: AVIF or WebP first, JPEG fallback; browser uses the first supported source, so order matters. The inner img is mandatory; it carries alt, dimensions and fallback src. Exact clue: if every browser downloads JPEG, check source type spelling and paths in the Network tab response.",
        "code": "<picture>\n  <source media=\"(max-width: 600px)\" srcset=\"gate-close.webp\" type=\"image/webp\">\n  <source srcset=\"campus-wide.avif\" type=\"image/avif\">\n  <source srcset=\"campus-wide.webp\" type=\"image/webp\">\n  <img src=\"campus-wide.jpg\" width=\"1600\" height=\"900\" alt=\"University gate at sunrise\">\n</picture>",
        "checkpoint": "Checkpoint: predict the file on a modern phone. Media source matches first: close-crop WebP."
      },
      {
        "heading": "Stop the jump: dimensions, lazy and priority",
        "explanation": "Layout shift is text jumping as images arrive. Width and height reserve the aspect-ratio box and prevent it. Loading=lazy defers off-screen images until near scroll, saving data. The hero is opposite: eager by default plus fetchpriority=high to jump the queue. Decoding=async decodes off the main thread. Predict first: lazy-loading the hero delays the biggest paint; Lighthouse flags it by name as the LCP element being lazy loaded.",
        "code": "<img src=\"hero-1200.jpg\" width=\"1200\" height=\"675\" fetchpriority=\"high\"\n     alt=\"Students walking to morning lectures\">\n<img src=\"library-800.jpg\" width=\"800\" height=\"600\" loading=\"lazy\"\n     decoding=\"async\" alt=\"Reading room with long tables\">",
        "checkpoint": "Checkpoint: predict the LCP element Lighthouse names. The hero, largest content painted first."
      },
      {
        "heading": "Video, audio and embeds without the data punishment",
        "explanation": "Video needs controls, a poster, preload=metadata so only duration downloads first, and never autoplay with sound. Captions come from a track element with a WebVTT file; without them, deaf students and anyone in a noisy bus park lose content. Source elements offer format fallbacks. Iframes need a title and loading=lazy so embeds do not block your page. Exact clue: video downloading fully before play means preload=auto or missing; check Network size column.",
        "code": "<video controls preload=\"metadata\" poster=\"lecture-poster.jpg\" width=\"960\" height=\"540\">\n  <source src=\"lecture.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"lecture-en.vtt\" srclang=\"en\" label=\"English\" default>\n  <a href=\"lecture.mp4\">Download the lecture</a>\n</video>\n<iframe title=\"Map to the faculty building\" loading=\"lazy\" src=\"https://maps.example/embed/faculty\"></iframe>",
        "checkpoint": "Checkpoint: predict downloads before play with preload=metadata. Poster and metadata, not the whole file."
      }
    ],
    "workedExamples": [
      {
        "title": "Make a hostel gallery data-friendly",
        "prompt": "Six room photos at 2400px each must load fast on student phones.",
        "reasoning": [
          "Export 480, 800, 1200 widths per photo.",
          "Srcset plus sizes matching the grid: full width phones, third width desktop.",
          "Dimensions everywhere; lazy below the first row."
        ],
        "solution": "<img src=\"room1-800.jpg\" srcset=\"room1-480.jpg 480w, room1-800.jpg 800w, room1-1200.jpg 1200w\"\n     sizes=\"(max-width: 600px) 100vw, 33vw\" width=\"1200\" height=\"800\" loading=\"lazy\"\n     alt=\"Room with wardrobe, reading table and ceiling fan\">",
        "result": "Phones download 480 or 800 files, not 2400px originals; grid never jumps.",
        "whyItWorks": "Honest sizes let each device pay only for pixels it can display."
      },
      {
        "title": "Spot and fix: one giant image, no dimensions, lazy hero",
        "prompt": "A landing page hero is a 3MB PNG, has no width or height, and loading=lazy. Text jumps and the hero appears last. Fix it.",
        "reasoning": [
          "Convert photo to WebP or JPEG with srcset widths; PNG suits flat graphics.",
          "Add width and height to reserve the box.",
          "Remove lazy from hero; add fetchpriority=high."
        ],
        "solution": "<img src=\"hero-800.webp\" srcset=\"hero-480.webp 480w, hero-800.webp 800w, hero-1400.webp 1400w\"\n     sizes=\"100vw\" width=\"1400\" height=\"800\" fetchpriority=\"high\"\n     alt=\"Graduating students outside the senate building\">",
        "result": "Hero paints early, screen-sized, no layout jump.",
        "whyItWorks": "Format, size choice, reserved space, priority: all four levers were wrong."
      },
      {
        "title": "Add captions to a recorded lecture",
        "prompt": "A lecturer posts a video with no captions and autoplay. Make it respectful and accessible.",
        "reasoning": [
          "Remove autoplay; add controls and poster.",
          "Preload=metadata saves student data.",
          "Captions track plus download fallback."
        ],
        "solution": "<video controls preload=\"metadata\" poster=\"week3.jpg\" width=\"960\" height=\"540\">\n  <source src=\"week3.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"week3-en.vtt\" srclang=\"en\" label=\"English\" default>\n  <a href=\"week3.mp4\">Download week 3 lecture</a>\n</video>",
        "result": "Students choose when to spend data; captions serve deaf students and noisy places.",
        "whyItWorks": "Controls, captions, metadata preload: the minimum respectful video pattern."
      }
    ],
    "guided": [
      {
        "prompt": "Product image for a phone shop: three widths, sizes for two-column desktop, dimensions, lazy, useful alt.",
        "hints": [
          "Widths 400, 800, 1200 with w descriptors.",
          "Sizes 100vw under 600px, else 50vw. Alt names product and colour."
        ],
        "solution": "<img src=\"phone-800.jpg\" srcset=\"phone-400.jpg 400w, phone-800.jpg 800w, phone-1200.jpg 1200w\"\n     sizes=\"(max-width: 600px) 100vw, 50vw\" width=\"1200\" height=\"900\" loading=\"lazy\"\n     alt=\"Black Android phone showing its rear camera module\">",
        "explanation": "Each screen downloads a fitting file, space reserved, alt describes the product."
      }
    ],
    "misconceptions": [
      "Srcset without sizes defaults to 100vw, so grid images download far bigger than displayed.",
      "Lazy loading everything is wrong. The hero image should be eager and prioritised.",
      "Alt text is not a keyword slot. Describe the image content or use empty alt for decoration."
    ],
    "transfer": "Open a Nigerian news or shopping site on Slow 4G throttling, watch the Network tab, and identify the largest image download. Write the srcset and sizes that would fix it.",
    "recap": [
      "Cheat sheet: srcset lists widths, sizes states display width, browser picks by density.",
      "Picture for art direction and AVIF/WebP with JPEG fallback; img inside is mandatory.",
      "Width plus height reserves space and kills layout shift.",
      "Hero eager with fetchpriority=high; below-fold lazy; video controls, poster, captions, preload=metadata."
    ],
    "practice": [
      {
        "prompt": "Srcset for banners 600, 1000, 1600, full width.",
        "solution": "<img src=\"banner-1000.jpg\" srcset=\"banner-600.jpg 600w, banner-1000.jpg 1000w, banner-1600.jpg 1600w\" sizes=\"100vw\" width=\"1600\" height=\"600\" alt=\"Faculty week banner\">"
      },
      {
        "prompt": "400px phone, density 3, image at 100vw. Width needed?",
        "solution": "About 1200px: 400 times 3. Browser picks the smallest candidate at or above that."
      },
      {
        "prompt": "WebP with JPEG fallback for a product photo.",
        "solution": "<picture><source srcset=\"shoe.webp\" type=\"image/webp\"><img src=\"shoe.jpg\" width=\"800\" height=\"600\" alt=\"Red running shoe, side view\"></picture>"
      },
      {
        "prompt": "Why do dimensionless images make text jump?",
        "solution": "Browser cannot know height until load, so content below gets pushed down. Width and height reserve the ratio."
      },
      {
        "prompt": "Interview question: optimising images for slow networks?",
        "solution": "Right-size with srcset and sizes, modern formats with fallbacks, compress, reserve dimensions, lazy below fold, prioritise hero, verify throttled in Network tab."
      }
    ]
  },
  "html-18": {
    "prerequisites": [
      "You finished html-13 to html-17 and basic JavaScript DOM work.",
      "You can link multiple pages with relative URLs."
    ],
    "sections": [
      {
        "heading": "Canvas for pixels, SVG for shapes",
        "explanation": "Canvas is a bitmap driven by JavaScript: fillRect, arc, lineTo. Perfect for games and dense drawing, but the result is pixels, so provide fallback text and an aria-label. SVG describes shapes as elements, circle, rect, path, scaling without blur, accepting CSS, carrying a title for screen readers. Icons should be SVG, often a sprite of symbol elements referenced with use. Predict first: zoom an SVG logo to 400 percent; it stays sharp because vectors are maths, not pixels.",
        "code": "<svg role=\"img\" aria-labelledby=\"chart-title\" width=\"320\" height=\"180\" viewBox=\"0 0 320 180\">\n  <title id=\"chart-title\">Attendance rose from 40 to 90 over four weeks</title>\n  <rect x=\"20\" y=\"110\" width=\"50\" height=\"50\" fill=\"#166534\"></rect>\n  <rect x=\"180\" y=\"30\" width=\"50\" height=\"130\" fill=\"#166534\"></rect>\n</svg>\n<canvas id=\"game\" width=\"480\" height=\"320\" role=\"img\" aria-label=\"Snake game board\">Canvas unsupported.</canvas>",
        "checkpoint": "Checkpoint: predict the screen reader announcement for the SVG. Its title, via role=img and aria-labelledby."
      },
      {
        "heading": "Web components: your own elements with slots",
        "explanation": "Custom element names must contain a hyphen, like price-card, avoiding collisions with future standard elements. A class extends HTMLElement, attaches shadow DOM for encapsulated markup and styles, and slot elements receive page content. Attributes configure it; observedAttributes reacts to changes. Payoff: one definition, consistent cards everywhere. Exact clue: element rendering as an unstyled unknown box means the definition script failed or never ran; check Console for the first red error and confirm customElements.define executed.",
        "code": "<price-card name=\"Family loaf\" price=\"1200\">\n  <p slot=\"note\">Baked fresh at 6am and 4pm.</p>\n</price-card>\n<template id=\"price-card-template\">\n  <style>:host{display:block;border:1px solid #ddd;padding:1rem}</style>\n  <h3 id=\"name\"></h3><p id=\"price\"></p><slot name=\"note\"></slot>\n</template>",
        "checkpoint": "Checkpoint: predict where the note renders. In the shadow tree at the named slot, owned by page DOM."
      },
      {
        "heading": "Performance and security habits in plain HTML",
        "explanation": "Performance: CSS in head, scripts with defer, preload only the hero asset blocking first paint, honest page weight for data-paying users. Security: rel=noopener noreferrer on target=_blank, sandbox on untrusted iframes, correct autocomplete on payment fields, Content Security Policy restricting script sources. Golden XSS rule: user text is data, never markup; insert with textContent, not innerHTML. DevTools clue: Network waterfall long bars before first paint are your targets.",
        "code": "<link rel=\"preload\" as=\"image\" href=\"hero-800.webp\" fetchpriority=\"high\">\n<script src=\"app.js\" defer></script>\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Partner site</a>\n<iframe title=\"Embedded form\" sandbox=\"allow-forms\" src=\"https://forms.example/embed\"></iframe>",
        "checkpoint": "Checkpoint: predict defer effect. Script downloads in parallel, runs after parsing, never blocks first paint."
      },
      {
        "heading": "Capstone blueprint: a multi-page site that holds together",
        "explanation": "Plan first: pages, shared regions, one reusable custom element. Every page shares header, nav with aria-current on the active link, skip link, unique title and description, footer. Relative links keep the site portable. Build in tiny steps: skeletons, content, component, media, then audit: landmarks, keyboard, headings, alt, meta, Network weight. Predict first: renaming a page after linking breaks links silently, so fix lowercase hyphenated filenames on day one.",
        "code": "<header>\n  <p>Ada Bakery</p>\n  <nav aria-label=\"Primary\">\n    <a href=\"index.html\">Home</a>\n    <a href=\"menu.html\" aria-current=\"page\">Menu</a>\n    <a href=\"order.html\">Order</a>\n  </nav>\n</header>",
        "checkpoint": "Checkpoint: predict the Menu link announcement. Menu, current page, thanks to aria-current."
      }
    ],
    "workedExamples": [
      {
        "title": "Build a reusable event-card element",
        "prompt": "Three pages list campus events with the same card design. Define it once.",
        "reasoning": [
          "Hyphenated name: event-card.",
          "Shadow DOM holds structure and styles; slots receive title and details.",
          "Attributes carry date and venue; test on two pages."
        ],
        "solution": "<event-card date=\"2026-12-20\" venue=\"LT1\">\n  <span slot=\"title\">Hackathon finals</span>\n  <p>Teams demo from 10am. Bring your laptop.</p>\n</event-card>\n<!-- Definition registers event-card: shadow DOM, title slot, default slot. -->",
        "result": "Identical cards everywhere; one change updates all pages.",
        "whyItWorks": "Encapsulation plus slots separate reusable shell from per-event content."
      },
      {
        "title": "Spot and fix: XSS through innerHTML and unsafe links",
        "prompt": "A comment feature inserts user text with innerHTML, and external links use target=_blank with no rel. Fix both.",
        "reasoning": [
          "User text via innerHTML lets comments inject script: XSS.",
          "Insert with textContent so markup renders as harmless text.",
          "Add rel=noopener noreferrer to new-tab links."
        ],
        "solution": "<!-- Script: commentEl.textContent = userText; never innerHTML -->\n<a href=\"https://partner.example\" target=\"_blank\" rel=\"noopener noreferrer\">Partner</a>",
        "result": "A script tag in a comment displays as text instead of running.",
        "whyItWorks": "Treating input as data, not code, removes the injection path."
      },
      {
        "title": "Run the pre-launch audit on the capstone",
        "prompt": "Before sharing the site, verify quality with a fixed checklist.",
        "reasoning": [
          "Accessibility: landmarks, one h1, keyboard walk, alt, visible focus.",
          "Performance: Network weight, hero prioritised, below-fold lazy.",
          "Security and meta: noopener, unique titles, Open Graph, valid JSON-LD."
        ],
        "solution": "<!-- Audit: landmarks ok. Hero 82KB webp. Page total 310KB.\n     Fix: menu title duplicated home; corrected. -->",
        "result": "A written audit with numbers, not vibes.",
        "whyItWorks": "Checklists catch what memory misses; numbers prove improvement."
      }
    ],
    "guided": [
      {
        "prompt": "Design the capstone plan: three pages, shared regions, one custom element, one SVG, audit steps. Write the shared header with aria-current on the middle page.",
        "hints": [
          "Filenames lowercase, hyphenated, decided first.",
          "Header identical per page; aria-current moves. Component and SVG named upfront."
        ],
        "solution": "<!-- Files: index.html, menu.html, order.html, styles.css, app.js -->\n<!-- Component: price-card. Graphic: inline SVG logo. -->\n<header><p>Ada Bakery</p>\n  <nav aria-label=\"Primary\">\n    <a href=\"index.html\">Home</a>\n    <a href=\"menu.html\" aria-current=\"page\">Menu</a>\n    <a href=\"order.html\">Order</a>\n  </nav></header>",
        "explanation": "Structure locked before detail, so pages stay consistent and links never break from renaming."
      }
    ],
    "misconceptions": [
      "Canvas is not accessible by default. Pixels need fallback text and a label describing the scene.",
      "Shadow DOM is encapsulation, not security. Page script can still reach in; do not hide secrets there.",
      "More preloads is not more speed. Preloading everything delays the one asset that matters."
    ],
    "transfer": "Take your capstone to a real user on a phone, watch them complete one task, and fix the first thing that confuses them. Then re-run the audit checklist and record what changed.",
    "recap": [
      "Cheat sheet: SVG for scalable shapes and icons, canvas for pixel drawing with fallback text.",
      "Custom elements need a hyphen, shadow DOM for encapsulation, slots for content.",
      "Defer scripts, preload only the hero, keep page weight honest for data users.",
      "User text via textContent never innerHTML; noopener on new-tab links; sandbox untrusted iframes."
    ],
    "practice": [
      {
        "prompt": "Inline SVG circle icon with screen reader title.",
        "solution": "<svg role=\"img\" aria-labelledby=\"t\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><title id=\"t\">Open now</title><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#166534\"></circle></svg>"
      },
      {
        "prompt": "Why must custom element names contain a hyphen?",
        "solution": "Guarantees no collision with current or future standard elements, which never contain hyphens."
      },
      {
        "prompt": "Safe external link in a new tab.",
        "solution": "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Example</a>"
      },
      {
        "prompt": "Canvas chart with no text alternative. Add what?",
        "solution": "Role=img with aria-label summarising data, fallback text inside canvas, ideally the data as a nearby table."
      },
      {
        "prompt": "Interview question: fast, safe multi-page site with plain HTML?",
        "solution": "Semantic shared structure, responsive images, deferred scripts, minimal preloads, unique meta per page, noopener and sandbox, user text as text, then keyboard, landmark and Network audit."
      }
    ]
  }
};

export const CSS_EXPERT_DEEP: Record<string, DeepLesson> = {
  "css-13": {
    "prerequisites": [
      "You finished css-1 on selectors and the cascade basics.",
      "You can read the DevTools Styles pane and crossed-out rules."
    ],
    "sections": [
      {
        "heading": "The decision order, step by step",
        "explanation": "Conflicts are decided in order. One: origin and importance; author !important beats normal styles and inline style. Two: cascade layers; later-declared layers beat earlier for normal styles. Three: specificity. Four: source order. Most confusion comes from jumping to specificity while a layer already decided. Predict first: class rule in a later layer versus id rule in an earlier layer. The class wins; layers precede specificity. DevTools clue: Styles pane groups rules by layer and crosses out losers.",
        "code": "@layer base, components, utilities;\n@layer base { #hero-title { color: navy; } }\n@layer components { .title { color: #166534; } }\n/* .title wins: later layer beats higher specificity. */",
        "checkpoint": "Checkpoint: predict both rules in one layer. Specificity decides; the id wins."
      },
      {
        "heading": "Specificity counting without tears",
        "explanation": "Count three columns: ids; classes, attributes, pseudo-classes; types and pseudo-elements. Compare left to right; first difference decides; columns never carry over, so eleven classes lose to one id. Functional pseudo-classes count their strongest argument: :is(.a, #b) counts as an id, :not(.a) as a class, :where as nothing. Inline style beats selectors, loses to !important. Tiny step: write the three numbers before guessing. DevTools shows winners uncrossed.",
        "code": ".card p { color: #111827; }        /* (0,1,1) */\n.card .price { color: #166534; }   /* (0,2,0) wins */\n:where(.card) p { line-height: 1.6; } /* (0,0,0) */",
        "checkpoint": "Checkpoint: predict :is(#total, .sum) versus .a .b .c. The id argument wins."
      },
      {
        "heading": "Inheritance and the four keywords",
        "explanation": "Text properties like color, font and line-height inherit; margin, padding, border, background do not. Keywords steer any property: inherit forces the parent value, initial resets to specification default, unset means inherit if the property inherits else initial, revert rolls back to browser or user styles. Classic use: nav links with color inherit take surrounding text colour. Predict first: border on a parent does not border children, but border inherit on a child copies it deliberately.",
        "code": ".nav { color: #ffffff; background: #14532d; }\n.nav a { color: inherit; text-decoration: none; }\n.reset-box { margin: initial; padding: unset; }",
        "checkpoint": "Checkpoint: predict nav link colour. White, inherited, not default blue."
      },
      {
        "heading": "Layers as architecture, !important as last resort",
        "explanation": "Declare layer order once: reset, base, components, utilities. Utilities last, so single-purpose classes override components without specificity games. Unlayered author styles beat layered ones, usually what you want against a layered library. Reserve !important for true must-win utilities like hidden; note important reverses layer order. DevTools clue: a utility mysteriously losing usually sits in an earlier layer than the component rule it should override.",
        "code": "@layer reset, base, components, utilities;\n@layer utilities { .hidden { display: none !important; } }\n@layer components { .modal { display: flex; } }",
        "checkpoint": "Checkpoint: predict unlayered versus layered at equal specificity. Unlayered wins for normal declarations."
      }
    ],
    "workedExamples": [
      {
        "title": "Predict three conflicts before running",
        "prompt": "Rules target one price paragraph: p, .price, #total, plus a later .price. Name each winner stage by stage.",
        "reasoning": [
          "Specificity: type (0,0,1), class (0,1,0), id (1,0,0).",
          "Id wins regardless of order.",
          "Without id, two class rules tie; later wins."
        ],
        "solution": "p { color: black; }\n.price { color: green; }\n#total { color: red; }\n.price { color: blue; }",
        "result": "Red with all rules; blue without the id rule.",
        "whyItWorks": "Specificity first; source order only breaks exact ties."
      },
      {
        "title": "Spot and fix: the !important spiral",
        "prompt": "A stylesheet has 40 !important flags and buttons still clash. Refactor with layers.",
        "reasoning": [
          "Most importants fight library styles; find each reason.",
          "Library in low layer, components above, utilities last.",
          "Delete importants one by one, verifying in DevTools."
        ],
        "solution": "@layer vendor, base, components, utilities;\n@import url(\"library.css\") layer(vendor);\n@layer components { .btn-primary { background: #166534; color: #ffffff; } }",
        "result": "App buttons beat the library by layer order, no important.",
        "whyItWorks": "Layers solve the real problem: origin ordering, not strength."
      },
      {
        "title": "Make a whole card clickable-coloured via inheritance",
        "prompt": "Card text, heading and link should share one colour that changes on hover.",
        "reasoning": [
          "Set color once on the card; text inherits.",
          "Browser link colour blocks inheritance; add color inherit.",
          "Hover changes card colour; everything follows."
        ],
        "solution": ".card { color: #1f2937; }\n.card a { color: inherit; }\n.card:hover { color: #166534; }",
        "result": "Heading, paragraph and link shift together on hover.",
        "whyItWorks": "Inheritance propagates one decision instead of repeated rules."
      }
    ],
    "guided": [
      {
        "prompt": "Organise a stylesheet into reset, base, components, utilities: margin reset, body typography, card component, text-center utility.",
        "hints": [
          "Declare layer order in one line first.",
          "Utilities last so they override components."
        ],
        "solution": "@layer reset, base, components, utilities;\n@layer reset { * { margin: 0; box-sizing: border-box; } }\n@layer base { body { font-family: system-ui; line-height: 1.6; } }\n@layer components { .card { padding: 1rem; border: 1px solid #e5e7eb; } }\n@layer utilities { .text-center { text-align: center; } }",
        "explanation": "Each rule at the right strength; no specificity tricks needed."
      }
    ],
    "misconceptions": [
      "Specificity is not a single number to sum. Columns compare left to right with no carry-over.",
      "Later in the file only wins ties. A weaker later rule still loses to a stronger earlier one in the same layer.",
      "!important is not a fix; it is a debt. Layers and :where solve most conflicts cleanly."
    ],
    "transfer": "Open DevTools on a site you built, pick an element with crossed-out declarations, and write the full decision chain: origin, layer, specificity numbers, source order. Confirm the winner matches your prediction.",
    "recap": [
      "Cheat sheet order: importance, layers, specificity (id, class, type), source order.",
      ":where adds zero; :is and :not count their strongest argument.",
      "Text properties inherit; box properties do not. inherit, initial, unset, revert steer each one.",
      "Declare @layer reset, base, components, utilities once; unlayered beats layered."
    ],
    "practice": [
      {
        "prompt": "Specificity of nav .menu a:hover?",
        "solution": "Ids 0; .menu and :hover make 2; nav and a make 2. Total (0,2,2)."
      },
      {
        "prompt": "Which wins: .a .b .c or #x? One line.",
        "solution": "#x: one id beats any number of classes, columns compare left to right."
      },
      {
        "prompt": "Base link style with :where for easy override.",
        "solution": ":where(a) { color: #166534; } /* zero specificity */"
      },
      {
        "prompt": "Force a button to inherit parent font.",
        "solution": "button { font: inherit; } Buttons skip font inheritance by default; standard reset line."
      },
      {
        "prompt": "Interview question: explain the cascade to a junior.",
        "solution": "Importance, then layers, then specificity as id-class-type columns, then source order; inheritance separately passes text properties down. Give one example per step."
      }
    ]
  },
  "css-14": {
    "prerequisites": [
      "You finished css-2 on colours, typography and units.",
      "You know media queries from css-8 or similar."
    ],
    "sections": [
      {
        "heading": "Rem for respect, em for local scaling",
        "explanation": "Rem anchors to the html font size, which users can enlarge in settings; text and spacing in rem honour that choice, px ignores it. Em anchors to the element own font size, so button padding in em scales with its label. Trap: nested em font sizes compound and balloon. Predict first: html 16px, card 1.25rem is 20px; heading inside at 1.5em is 30px, at 1.5rem is 24px. DevTools Computed pane shows final pixels; verify there.",
        "code": "html { font-size: 100%; }\n.card { font-size: 1.25rem; padding: 1em; }\n.card h2 { font-size: 1.5em; } /* 30px */\n.btn { font-size: 1rem; padding: 0.6em 1.2em; }",
        "checkpoint": "Checkpoint: predict button padding if font grows to 1.25rem. Em padding grows proportionally, shape preserved."
      },
      {
        "heading": "Percent, viewport and container units",
        "explanation": "Percent widths resolve against the containing block; percent heights need a parent with definite height or collapse to auto, the classic broken height bug. Viewport units: svh with browser bars shown, dvh updating as bars hide, lvh large. Use dvh for full-height sections. Container units like cqw size against the nearest container, mastered in css-18. Ch measures the zero character width; 65ch caps readable line length. Exact clue: percent height computing to zero means indefinite parent.",
        "code": ".hero { min-height: 100dvh; display: grid; place-items: center; }\n.prose { max-width: 65ch; margin-inline: auto; }\n.sidebar { width: 30%; }",
        "checkpoint": "Checkpoint: predict hero height as the mobile URL bar hides. Dvh adjusts instead of jumping or gapping."
      },
      {
        "heading": "Calc, min, max and clamp: arithmetic in CSS",
        "explanation": "Calc mixes units: width calc(100% - 2rem). Spaces around minus are required; without them the declaration is invalid and silently dropped. Min picks the smaller: width min(92%, 72rem) never touches screen edges. Max picks the larger, like minimum touch targets. Clamp fences a fluid middle between floor and ceiling, removing breakpoint jumps. Predict first: clamp(1.75rem, 4vw, 3rem) on a 400px phone: 4vw is 16px, below floor, so 1.75rem wins. DevTools flags invalid calc with a warning triangle.",
        "code": ".wrap { width: min(92%, 72rem); margin-inline: auto; }\nh1 { font-size: clamp(1.75rem, 4vw + 1rem, 3rem); }\n.layout { width: calc(100% - 2rem); }\n.tap { min-height: max(2.75rem, 44px); }",
        "checkpoint": "Checkpoint: predict h1 at 1200px desktop. 4vw plus 1rem is 64px, above the 3rem ceiling, so 48px."
      },
      {
        "heading": "Var fallbacks, color-mix and env",
        "explanation": "Custom properties take fallbacks: var(--brand, #166534) protects components dropped into other pages. Color-mix blends colours, deriving hover tints from one brand value. Oklch gives perceptually even palette steps. Env exposes safe-area-inset-bottom so fixed bars clear the phone home indicator. Predict first: --brand set on :root means the fallback is ignored everywhere. DevTools clue: undefined variable without fallback makes the property invalid at computed time, falling back to inherited or initial.",
        "code": ":root { --brand: #166534; }\n.btn { background: var(--brand, #14532d); }\n.btn:hover { background: color-mix(in oklch, var(--brand) 85%, black); }\n.bottom-bar { padding-bottom: env(safe-area-inset-bottom); }",
        "checkpoint": "Checkpoint: predict hover direction. Mixing 85 percent brand with black darkens evenly, no second shade needed."
      }
    ],
    "workedExamples": [
      {
        "title": "Fluid headline with no media queries",
        "prompt": "A headline should be 28px on phones, grow with screen, cap at 56px.",
        "reasoning": [
          "Floor 1.75rem equals 28px at default root.",
          "Middle 5vw plus rem base for smooth growth.",
          "Ceiling 3.5rem equals 56px."
        ],
        "solution": "h1 { font-size: clamp(1.75rem, 5vw + 0.5rem, 3.5rem); line-height: 1.1; }",
        "result": "Headline scales continuously, respecting user settings at both ends.",
        "whyItWorks": "Clamp fences viewport sizing between accessible rem bounds."
      },
      {
        "title": "Spot and fix: invalid calc and compounding ems",
        "prompt": "Width calc(100%-2rem) does nothing, and nested menu text keeps growing. Fix both.",
        "reasoning": [
          "Calc needs spaces around minus, else invalid and dropped.",
          "Nested em font sizes multiply each level.",
          "Anchor menu sizes in rem instead."
        ],
        "solution": ".panel { width: calc(100% - 2rem); }\n.menu li { font-size: 1rem; }\n.menu li li { font-size: 0.95rem; }",
        "result": "Panel width applies; menu text stable at every depth.",
        "whyItWorks": "Correct calc syntax plus rem anchoring removes both silent failures."
      },
      {
        "title": "Readable article column on any screen",
        "prompt": "Article text should cap at a comfortable line length with side breathing room on phones.",
        "reasoning": [
          "Max-width in ch caps lines near 65 characters.",
          "Width min(92%, 65ch) keeps phone margins.",
          "Auto inline margins centre the column."
        ],
        "solution": ".article { width: min(92%, 65ch); margin-inline: auto; line-height: 1.7; }",
        "result": "Readable lines on desktop, never touching phone edges.",
        "whyItWorks": "Ch measures real character width; min combines fluid and capped in one line."
      }
    ],
    "guided": [
      {
        "prompt": "Pricing card: width min(92%, 24rem), heading clamp 1.25rem to 1.75rem, rem padding, em price, color-mix hover.",
        "hints": [
          "Card font-size in rem anchors the em price.",
          "Clamp floor, fluid middle, ceiling. Tint from one brand colour."
        ],
        "solution": ".price-card { width: min(92%, 24rem); font-size: 1rem; padding: 1.5rem; }\n.price-card h3 { font-size: clamp(1.25rem, 3vw + 0.75rem, 1.75rem); }\n.price-card .amount { font-size: 2em; font-weight: 700; }\n.price-card:hover { background: color-mix(in oklch, #166534 8%, white); }",
        "explanation": "Fluid yet bounded card; price scales with it; hover tint derives from brand."
      }
    ],
    "misconceptions": [
      "Px is not forbidden, but text in px ignores user font settings. Rem is the respectful default.",
      "Percent height is not broken; it needs a parent with definite height.",
      "Vw-only font sizes can become unreadably small or huge. Always fence with clamp."
    ],
    "transfer": "Audit a page you built: list every px font size, convert to rem, replace one breakpoint jump with clamp, and verify computed values in DevTools at phone and desktop widths.",
    "recap": [
      "Cheat sheet: rem root, em local, percent container, dvh visible viewport, ch line length.",
      "Calc needs spaces around + and -; invalid declarations drop silently.",
      "Clamp floor, fluid, ceiling replaces many media query jumps.",
      "Var fallbacks protect components; color-mix derives tints; env handles safe areas."
    ],
    "practice": [
      {
        "prompt": "Convert 24px, 18px, 12px to rem at 16px root.",
        "solution": "1.5rem, 1.125rem, 0.75rem."
      },
      {
        "prompt": "Fluid section padding between 1rem and 4rem.",
        "solution": "padding: clamp(1rem, 6vw, 4rem);"
      },
      {
        "prompt": "Why does height 100% sometimes compute to auto?",
        "solution": "Percent heights need a definite parent height; indefinite parent means the percentage cannot resolve."
      },
      {
        "prompt": "Container 90 percent wide, never over 60rem.",
        "solution": "width: min(90%, 60rem); margin-inline: auto;"
      },
      {
        "prompt": "Interview question: rem versus em versus px?",
        "solution": "Rem for text and spacing respecting user settings, em for component-local scaling like button padding, px for hairline borders and shadows."
      }
    ]
  },
  "css-15": {
    "prerequisites": [
      "You finished the earlier flexbox introduction in css-4 or similar.",
      "You can toggle DevTools flex overlays."
    ],
    "sections": [
      {
        "heading": "Axes first: direction decides everything",
        "explanation": "Every flex container has a main axis and cross axis. Row makes main horizontal; column flips it. Justify-content works on main, align-items on cross, align-self overrides one item, align-content distributes wrapped lines. Memorising justify equals horizontal breaks on column layouts. Tiny step: say the direction, point along main, then choose. Predict first: in column, justify-content center centres vertically. DevTools clue: the flex badge overlay draws both axes with arrows.",
        "code": ".toolbar { display: flex; align-items: center; gap: 1rem; }\n.page { display: flex; flex-direction: column; min-height: 100dvh; }\n.page main { flex: 1; }",
        "checkpoint": "Checkpoint: predict footer position on a short page. Flex 1 main eats leftover height, pinning footer down."
      },
      {
        "heading": "Grow, shrink, basis: the sizing algorithm",
        "explanation": "Sizing runs in steps. Items start at flex-basis, or content size if basis is auto. Leftover space splits by grow ratios: grow 2 gets twice grow 1 extra. Shortage is removed by shrink weighted by factor times basis. Shorthand flex 1 means grow 1, shrink 1, basis 0 percent, hence equal columns. Flex none is rigid. Predict first: basis 200px items, grow 1 and 3, 1000px row. Leftover 600 splits 150 and 450: finals 350 and 650.",
        "code": ".row { display: flex; gap: 1rem; }\n.main-col { flex: 3 1 0; }\n.side-col { flex: 1 1 0; }\n.fixed { flex: none; width: 3rem; }",
        "checkpoint": "Checkpoint: predict columns in a 1200px row ignoring gap. About 900 and 300."
      },
      {
        "heading": "Wrap, gap and alignment that survives real content",
        "explanation": "Flex-wrap wrap plus basis like 16rem makes responsive card rows with no media queries: cards per line adapt to width. Gap spaces items and lines without edge margins. Align-items stretch, the default, gives equal-height cards free. Order rearranges visually but not tab order, so never use it to fix meaning. Predict first: basis 16rem cards in 70rem fit four per line with gaps. Clue: last-line cards stretching full width means grow is on; cap with max-width.",
        "code": ".cards { display: flex; flex-wrap: wrap; gap: 1rem; }\n.card { flex: 1 1 16rem; max-width: 24rem; }\n.card .actions { margin-top: auto; }",
        "checkpoint": "Checkpoint: predict card heights in a line. Stretch equalises them; margin-top auto aligns buttons."
      },
      {
        "heading": "Overflow debugging: min-width auto and friends",
        "explanation": "Top flex bug: long words or URLs force layout wider than screen. Cause: items default min-width auto, never shrinking below content. Fix min-width 0, then wrap, ellipsis truncation, or break-all for URLs. Same vertically: min-height 0 in column scroll areas. Margin auto absorbs free space, pushing one item to the far end. DevTools routine: select the overflowing item, check computed min-width, toggle min-width 0 and watch it heal before committing.",
        "code": ".item { min-width: 0; }\n.item .title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.nav .spacer { margin-inline-start: auto; }",
        "checkpoint": "Checkpoint: predict the title in a narrow card. One line with ellipsis, not a burst layout."
      }
    ],
    "workedExamples": [
      {
        "title": "Header with logo, nav and profile",
        "prompt": "Logo left, links centre-left, profile pushed right, all vertically centred, wrapping on phones.",
        "reasoning": [
          "Row flex, align-items center, gap.",
          "Margin-inline-start auto on profile absorbs free space.",
          "Wrap lets nav drop below on narrow screens."
        ],
        "solution": ".site-header { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; padding: 1rem; }\n.site-header .profile { margin-inline-start: auto; }",
        "result": "One line on desktop, graceful wrap on phones, profile at the end.",
        "whyItWorks": "Auto margins in flex consume exactly the leftover space."
      },
      {
        "title": "Spot and fix: equal columns that are not equal",
        "prompt": "Three columns with flex-grow 1 render different widths because content lengths differ. Fix it.",
        "reasoning": [
          "Grow shares leftover only; basis auto starts from content, so widths differ.",
          "Flex 1 shorthand sets basis 0, removing content from sizing.",
          "Min-width 0 stops long content forcing overflow."
        ],
        "solution": ".cols { display: flex; gap: 1rem; }\n.col { flex: 1; min-width: 0; }",
        "result": "Three exactly equal columns regardless of content.",
        "whyItWorks": "Basis zero makes grow split the whole row evenly."
      },
      {
        "title": "Sticky footer with column flex",
        "prompt": "Short pages show the footer floating mid-screen. Pin it to the bottom.",
        "reasoning": [
          "Wrapper column flex, min-height 100dvh.",
          "Main flex 1 fills leftover height.",
          "Footer sits naturally last."
        ],
        "solution": "body { display: flex; flex-direction: column; min-height: 100dvh; }\nmain { flex: 1; }",
        "result": "Footer at viewport bottom on short pages, after content on long ones.",
        "whyItWorks": "Grow on main converts leftover height into space above the footer."
      }
    ],
    "guided": [
      {
        "prompt": "Comment row: avatar fixed 3rem, flexible truncation-safe text, timestamp right and top-aligned.",
        "hints": [
          "Avatar flex none. Text flex 1 with min-width 0.",
          "Timestamp margin-inline-start auto; row align-items start."
        ],
        "solution": ".comment { display: flex; align-items: start; gap: 0.75rem; }\n.comment img { flex: none; width: 3rem; height: 3rem; border-radius: 50%; }\n.comment .body { flex: 1; min-width: 0; }\n.comment time { margin-inline-start: auto; }",
        "explanation": "Avatar keeps size, text shrinks safely, time hugs the right edge."
      }
    ],
    "misconceptions": [
      "Justify-content is not always horizontal. It follows the main axis, which column direction flips.",
      "Flex-grow does not set final size; it shares leftover after basis. Equal columns need basis 0.",
      "Order does not change tab order. Visual reordering that fights DOM order harms keyboard users."
    ],
    "transfer": "Rebuild one navigation bar from a site you use with flex only. Predict sizes at 360px and 1200px widths, then verify with device toolbar and the flex overlay.",
    "recap": [
      "Cheat sheet: direction sets main axis; justify main, align cross, gap for spacing.",
      "Flex 1 equals grow 1 shrink 1 basis 0: equal shares of free space.",
      "Wrap plus basis 16rem makes responsive card rows without media queries.",
      "Overflow first aid: min-width 0, then wrap or ellipsis; margin auto pushes items apart."
    ],
    "practice": [
      {
        "prompt": "Centre a box both ways with flex.",
        "solution": ".parent { display: flex; justify-content: center; align-items: center; min-height: 100dvh; }"
      },
      {
        "prompt": "Basis 100px items, grow 1 and 2, container 700px. Finals?",
        "solution": "Leftover 500 splits 1 to 2: about 167 and 333 extra, finals roughly 267px and 433px."
      },
      {
        "prompt": "Wrapping tag list with even spacing.",
        "solution": ".tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }"
      },
      {
        "prompt": "Why equal-height cards by default in flex rows?",
        "solution": "Align-items stretch is default; items stretch to line height unless cross size is fixed."
      },
      {
        "prompt": "Interview question: flexbox versus grid?",
        "solution": "Flex for one-dimensional flow: navs, toolbars, card rows. Grid when rows and columns must align together: page shells, galleries."
      }
    ]
  },
  "css-16": {
    "prerequisites": [
      "You finished css-15 flexbox mastery and earlier grid basics.",
      "You can enable the grid overlay in DevTools."
    ],
    "sections": [
      {
        "heading": "Tracks and fr: sizing columns like a budget",
        "explanation": "Grid-template-columns lists track sizes: fixed, percent, fr shares, minmax ranges. Fr distributes leftover after fixed tracks and gaps, like flex-grow for tracks. Sidebar 16rem plus 1fr content is the classic shell. Implicit rows size via grid-auto-rows. Predict first: 200px 1fr 2fr in 1100px, no gap, leaves 900 split 300 and 600. DevTools clue: click the grid badge in Elements to overlay track lines and sizes on the page.",
        "code": ".shell { display: grid; grid-template-columns: 16rem 1fr; gap: 1.5rem; }\n.split { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; }",
        "checkpoint": "Checkpoint: predict split columns at 960px with 1rem gap. Free 944, about 315 and 629."
      },
      {
        "heading": "Auto-fit and minmax: responsive without breakpoints",
        "explanation": "Repeat auto-fit minmax is the responsive workhorse: repeat(auto-fit, minmax(16rem, 1fr)) fits as many at-least-16rem columns as possible, stretching equally. Auto-fill keeps empty tracks; auto-fit collapses them so items stretch. Guard the floor with min(100%, 16rem) so narrow phones never overflow. Predict first: 70rem container, 1rem gaps, 16rem floor fits four columns. Exact clue: horizontal scrollbar at 320px usually means a floor wider than the screen.",
        "code": ".gallery { display: grid; gap: 1rem;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); }",
        "checkpoint": "Checkpoint: predict columns at 40rem width. Two, about 19.5rem each after gap."
      },
      {
        "heading": "Named areas: draw the layout in CSS",
        "explanation": "Grid-template-areas draws the page as text: each word a cell, dots empty, repeated names span. Items claim regions with grid-area. A media query redraws the map for phones while HTML order stays logical for keyboards. Areas must be rectangles; one L-shape invalidates the whole declaration, the silent failure to check first when layout collapses. Predict first: swapping regions in the map moves them visually, but tab order still follows HTML.",
        "code": ".page { display: grid; gap: 1rem; grid-template-columns: 14rem 1fr;\n  grid-template-areas: \"head head\" \"side main\" \"foot foot\"; }\nheader { grid-area: head; } aside { grid-area: side; }\nmain { grid-area: main; } footer { grid-area: foot; }\n@media (max-width: 700px) {\n  .page { grid-template-columns: 1fr; grid-template-areas: \"head\" \"main\" \"side\" \"foot\"; }\n}",
        "checkpoint": "Checkpoint: predict phone visual order. Header, main, sidebar, footer; screen readers follow HTML order."
      },
      {
        "heading": "Subgrid and alignment: details that line up",
        "explanation": "Cards in a row need titles, text and buttons aligned across cards. Subgrid inherits parent row tracks: parent defines rows, each card spans them with grid-template-rows subgrid, internals align. Support is broad now; flex column with margin-top auto is the fallback. Place-items shorthand aligns items in cells; dense auto-flow backfills gallery holes. Predict first: without subgrid, a two-line title pushes one button lower; with subgrid, buttons share a track.",
        "code": ".cards { display: grid; gap: 1rem;\n  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));\n  grid-template-rows: auto auto 1fr auto; }\n.card { display: grid; grid-row: span 4; grid-template-rows: subgrid; }",
        "checkpoint": "Checkpoint: predict what aligns across cards. Titles, text, buttons each share a track; buttons form a line."
      }
    ],
    "workedExamples": [
      {
        "title": "Responsive product gallery, zero media queries",
        "prompt": "Product cards at least 15rem wide, as many per row as fit, equal heights.",
        "reasoning": [
          "Auto-fit minmax floor 15rem, ceiling 1fr.",
          "Min(100%, 15rem) guards tiny screens; gap spaces.",
          "Stretch default gives equal row heights."
        ],
        "solution": ".products { display: grid; gap: 1rem;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); }",
        "result": "One column small phones, two large phones, four-plus desktop, automatically.",
        "whyItWorks": "The track algorithm replaces breakpoint arithmetic with one rule."
      },
      {
        "title": "Spot and fix: L-shaped area kills the layout",
        "prompt": "A template area map has sidebar spanning an L shape and the whole layout falls back to one column. Diagnose.",
        "reasoning": [
          "Areas must be rectangles; one bad area drops the declaration.",
          "Check Styles pane for the invalid declaration warning.",
          "Redraw rectangular regions or split the sidebar."
        ],
        "solution": ".page { display: grid;\n  grid-template-areas: \"head head\" \"side main\" \"side foot\"; }",
        "result": "Layout applies once every area is rectangular.",
        "whyItWorks": "Area validation is all-or-nothing; one shape error removes the map."
      },
      {
        "title": "Holy grail page shell with areas",
        "prompt": "Header, nav sidebar, main and footer, stacking on phones.",
        "reasoning": [
          "Desktop map: header across, sidebar plus main, footer across.",
          "Phone query: single column in reading order.",
          "HTML order stays header, nav, main, footer."
        ],
        "solution": ".shell { display: grid; min-height: 100dvh; gap: 1rem;\n  grid-template-rows: auto 1fr auto; grid-template-columns: 14rem 1fr;\n  grid-template-areas: \"head head\" \"nav main\" \"foot foot\"; }",
        "result": "Full-height shell, growing main, sidebar stacking on phones.",
        "whyItWorks": "Areas show structure in code; 1fr row absorbs leftover height."
      }
    ],
    "guided": [
      {
        "prompt": "Dashboard: sidebar 15rem, fluid main, stat cards auto-fit inside, chart spanning two columns on wide screens.",
        "hints": [
          "Outer grid two columns; inner auto-fit minmax.",
          "Chart span 2, reset to span 1 under 600px so it cannot overflow."
        ],
        "solution": ".dash { display: grid; grid-template-columns: 15rem 1fr; gap: 1rem; }\n.stats { display: grid; gap: 1rem;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); }\n.chart { grid-column: span 2; }\n@media (max-width: 600px) { .chart { grid-column: span 1; } }",
        "explanation": "Shell and stat cards adapt independently; chart span fenced for narrow screens."
      }
    ],
    "misconceptions": [
      "Grid is not a replacement for flex everywhere. One-dimensional flow inside components stays flex.",
      "Auto-fit and auto-fill are not identical; auto-fit collapses empty tracks so items stretch.",
      "Fr is not percent. It shares leftover after fixed tracks and gaps, avoiding overflow maths."
    ],
    "transfer": "Rebuild a page layout you previously made with floats or absolute positioning using grid areas. Compare line counts and test both at phone width, noting which survives content changes better.",
    "recap": [
      "Cheat sheet: fr shares leftover; minmax floors and caps tracks; gap spaces everything.",
      "Repeat auto-fit minmax is the responsive gallery one-liner; guard floors with min(100%, size).",
      "Named areas draw the layout; areas must be rectangles; media queries redraw the map.",
      "Subgrid aligns card internals across a row; flex column is the fallback."
    ],
    "practice": [
      {
        "prompt": "Columns: 12rem sidebar, fluid main, 20rem rail.",
        "solution": "grid-template-columns: 12rem 1fr 20rem;"
      },
      {
        "prompt": "Container 64rem, gap 1rem, floor 15rem. Columns?",
        "solution": "Four: 4 times 15 plus 3 gaps is 63rem. Five needs 79rem."
      },
      {
        "prompt": "Centre one item in a grid cell both ways.",
        "solution": ".parent { display: grid; place-items: center; }"
      },
      {
        "prompt": "Why does an invalid area map remove the layout?",
        "solution": "The declaration fails validation as a unit and is dropped; items auto-place instead."
      },
      {
        "prompt": "Interview question: responsive card grid without media queries?",
        "solution": "Repeat(auto-fit, minmax(min(100%, 16rem), 1fr)) with gap. Explain auto-fit collapsing empty tracks and the min guard."
      }
    ]
  },
  "css-17": {
    "prerequisites": [
      "You finished css-5 box model and positioning basics.",
      "You can inspect computed styles in DevTools."
    ],
    "sections": [
      {
        "heading": "The five positions and their anchors",
        "explanation": "Static is normal flow; offsets do nothing. Relative keeps its space, offsets visually, anchors absolute descendants. Absolute leaves flow; offsets measure from the containing block. Fixed anchors to the viewport, except transformed, filtered or will-change ancestors capture it, the classic modal bug. Sticky stays in flow, scrolls, then sticks at its threshold inside its parent. Predict first: fixed header inside a transformed wrapper scrolls away with the wrapper. DevTools clue: check ancestors for transform.",
        "code": ".card { position: relative; }\n.card .badge { position: absolute; top: 0.5rem; right: 0.5rem; }\n.site-header { position: sticky; top: 0; }\n.toast { position: fixed; bottom: 1rem; right: 1rem; }",
        "checkpoint": "Checkpoint: predict the badge anchor without relative on the card. Nearest positioned ancestor, possibly page corner."
      },
      {
        "heading": "Containing block rules you can recite",
        "explanation": "For absolute elements, the containing block is the padding box of the nearest ancestor that is positioned, transformed, filtered or will-change. None means the initial containing block near the page start. Percentage offsets resolve against containing block size: top against height, left against width. Inset shorthands all four offsets; inset 0 with margin auto centres a sized box. Debugging step: hover ancestors in Elements; badge coordinates only make sense against the right highlighted box.",
        "code": ".overlay { position: absolute; inset: 0; background: rgb(0 0 0 / 0.5); }\n.modal { position: absolute; inset: 0; margin: auto;\n  width: min(92%, 28rem); height: fit-content; }",
        "checkpoint": "Checkpoint: predict overlay coverage. Inset 0 stretches to containing block edges, so parent must be the intended region."
      },
      {
        "heading": "Stacking contexts: why 9999 loses",
        "explanation": "A stacking context is a sealed layering group. Children order by z-index inside, but the group competes as one unit in its parent. Badge z-index 999 inside a transformed card still paints below a sibling header z-index 50, because groups compare first. Creators: positioned with z-index, opacity below 1, transform, filter, isolation, flex or grid children with z-index. Professional fix: modest global scale for regions, isolation on components, never escalate numbers.",
        "code": ".card { isolation: isolate; }\n.card .badge { position: absolute; z-index: 2; }\n.site-header { position: sticky; top: 0; z-index: 50; }\n.modal-backdrop { position: fixed; inset: 0; z-index: 100; }",
        "checkpoint": "Checkpoint: predict badge 999 versus header 50. Badge loses; it is sealed inside the card context."
      },
      {
        "heading": "Sticky patterns and the top layer",
        "explanation": "Sticky headers, table heads and sidebars use position sticky with top offset matching any fixed header. Sticky fails silently when an ancestor has overflow hidden, auto or scroll wrongly placed, becoming the scroll container: the number one sticky bug. The top layer escapes all contexts: dialog showModal and popover elements paint above everything, with ::backdrop styling the dim layer. Predict first: modal inside a transformed card still covers the screen via showModal.",
        "code": ".section-head { position: sticky; top: 4rem; background: white; }\ndialog::backdrop { background: rgb(0 0 0 / 0.55); }",
        "checkpoint": "Checkpoint: predict the fix when overflow-x hidden on body breaks sticky. Use overflow-x clip, which preserves sticky."
      }
    ],
    "workedExamples": [
      {
        "title": "Badge on a product card",
        "prompt": "A Sale badge must sit at the card top-right, above the photo, below the sticky header when scrolling.",
        "reasoning": [
          "Card relative plus isolation seals internals.",
          "Badge absolute, z-index 2 inside the card.",
          "Header z-index 50 on the page scale passes over cards."
        ],
        "solution": ".product { position: relative; isolation: isolate; }\n.product .badge { position: absolute; top: 0.75rem; inset-inline-end: 0.75rem; z-index: 2; }\nheader { position: sticky; top: 0; z-index: 50; }",
        "result": "Badge pinned to card; header slides over cards cleanly.",
        "whyItWorks": "Local layering in components, global scale for regions, no wars."
      },
      {
        "title": "Spot and fix: modal trapped under a sidebar",
        "prompt": "A modal with z-index 9999 renders under a sidebar with z-index 10. Find the trap.",
        "reasoning": [
          "Inspect modal ancestors for transform, opacity, filter.",
          "Ancestor context competes with sidebar and loses first.",
          "Move modal to body level or use dialog showModal."
        ],
        "solution": "<dialog id=\"confirm\"><p>Delete this item?</p></dialog>\n<!-- Script: confirm.showModal(); paints in top layer. -->",
        "result": "Modal covers everything, including the sidebar.",
        "whyItWorks": "Top layer escapes stacking contexts by design; bigger numbers never would."
      },
      {
        "title": "Sticky table header in a scrolling panel",
        "prompt": "A long results table scrolls inside a panel; the header row must stay visible.",
        "reasoning": [
          "Panel overflow auto, max-height: the scroll container.",
          "Header cells sticky top 0, solid background.",
          "Small z-index so rows slide beneath."
        ],
        "solution": ".table-wrap { overflow: auto; max-height: 24rem; }\nthead th { position: sticky; top: 0; background: #f0fdf4; z-index: 1; }",
        "result": "Headings stay visible while rows scroll under them.",
        "whyItWorks": "Sticky inside a defined scroll container; background blocks show-through."
      }
    ],
    "guided": [
      {
        "prompt": "Dropdown under a nav button: wrapper relative, panel absolute below, isolation sealed. State the escape if nav sits in a transformed hero.",
        "hints": [
          "Wrapper relative anchors panel; top calc(100% + 0.5rem).",
          "Escape via popover top layer or moving markup, not bigger z-index."
        ],
        "solution": ".menu-wrap { position: relative; isolation: isolate; }\n.menu-panel { position: absolute; top: calc(100% + 0.5rem);\n  inset-inline-start: 0; z-index: 20; min-width: 12rem; }",
        "explanation": "Panel anchors to its button, layers locally, popover is the documented escape."
      }
    ],
    "misconceptions": [
      "Z-index is not a global score. It only orders elements within the same stacking context.",
      "Fixed is not always viewport-anchored. Transformed ancestors capture fixed descendants.",
      "Sticky is not broken when it stops at parent end. It is bounded by its parent by design."
    ],
    "transfer": "Find a layering bug pattern in any site you built: identify the stacking contexts involved by inspecting ancestors, and write the fix using isolation or top layer instead of raising z-index.",
    "recap": [
      "Cheat sheet: relative anchors, absolute leaves flow, fixed viewport, sticky threshold in parent.",
      "Containing block is the nearest positioned or transformed ancestor padding box.",
      "Transform, opacity, filter and isolation create stacking contexts that seal z-index inside.",
      "Dialog showModal and popover use the top layer; overflow hidden ancestors break sticky, clip preserves it."
    ],
    "practice": [
      {
        "prompt": "Pin a close button to a dialog top-right.",
        "solution": "dialog { position: relative; } .close { position: absolute; top: 0.5rem; inset-inline-end: 0.5rem; }"
      },
      {
        "prompt": "Why does z-index do nothing on static elements?",
        "solution": "Z-index applies to positioned elements and flex or grid children. Static paints in flow order."
      },
      {
        "prompt": "Sidebar sticking below a 4rem sticky header.",
        "solution": ".sidebar { position: sticky; top: 5rem; } One rem breathing room included."
      },
      {
        "prompt": "Opacity 0.99 traps child layering. Why?",
        "solution": "Opacity below 1 creates a stacking context, sealing children into one compared unit."
      },
      {
        "prompt": "Interview question: explain stacking contexts with an example.",
        "solution": "Descendant z-index competes only inside its context. Badge 999 in a transformed card loses to header 50 because groups compare first. Fix with isolation, modest scale, top layer for modals."
      }
    ]
  },
  "css-18": {
    "prerequisites": [
      "You finished css-16 grid and css-14 units and functions.",
      "You know media queries and clamp."
    ],
    "sections": [
      {
        "heading": "Declare a container, query its width",
        "explanation": "Two steps: mark an ancestor container-type inline-size, optionally named; then @container rules style descendants when its width matches, same syntax as media queries. The component responds to its slot: stacked in a narrow sidebar, horizontal in wide main, same viewport. Predict first: shrink only the sidebar; the card restacks while the header does nothing, proving locality. DevTools clue: Elements shows a container badge; Styles lists @container conditions.",
        "code": ".slot { container-type: inline-size; container-name: card-slot; }\n.card { display: grid; gap: 1rem; }\n@container card-slot (min-width: 28rem) {\n  .card { grid-template-columns: 10rem 1fr; }\n}",
        "checkpoint": "Checkpoint: predict layout in a 20rem sidebar. Single column, whatever the viewport."
      },
      {
        "heading": "Container units and fluid components",
        "explanation": "Container units size against the container: cqw is one percent of its width, so a 6cqw heading grows with its card, not the screen. Fence with clamp. Use cqw for component fluid type, rem for page text, vw only for page heroes. Style queries on custom property values are emerging; treat as enhancement. Exact clue: cqw behaving like vw means no container ancestor; it falls back to small viewport units. Check the container badge.",
        "code": ".card h3 { font-size: clamp(1.1rem, 6cqw, 1.6rem); }\n.card .thumb { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }",
        "checkpoint": "Checkpoint: predict heading as card widens 20rem to 40rem. Grows smoothly to the 1.6rem ceiling."
      },
      {
        "heading": "Logical properties and direction-aware layout",
        "explanation": "Physical margin-left assumes left-to-right text. Logical properties describe flow: margin-inline-start, padding-block, inset-inline-end. In English they map left and top; in Arabic they flip automatically, one stylesheet both directions. Flex and grid already follow direction; logical spacing completes it. Predict first: badge at inset-inline-end sits right in English, left in Arabic, no extra CSS. Verify by setting dir=rtl in DevTools.",
        "code": ".badge { position: absolute; inset-block-start: 0.5rem; inset-inline-end: 0.5rem; }\n.prose { margin-inline: auto; padding-inline: 1rem; text-align: start; }",
        "checkpoint": "Checkpoint: predict text-align start in RTL. Aligns right, the line start in that direction."
      },
      {
        "heading": ":has, media features and the responsive toolkit",
        "explanation": ":has styles an element by its descendants: form group containing an invalid input gets a red border; option containing a checked radio highlights; card containing an image adjusts padding. It is the parent selector, now broadly supported. Combine media features beyond width: prefers-reduced-motion, prefers-color-scheme, hover hover for real pointers, pointer coarse for touch targets. Modern responsive is intrinsic: fluid sizes, auto-fit grids, container queries, media queries only for page shifts.",
        "code": ".field:has(input:user-invalid) { border-color: #b91c1c; }\n.option:has(input:checked) { background: #f0fdf4; }\n@media (hover: hover) { .card:hover { translate: 0 -2px; } }\n@media (pointer: coarse) { .tap { min-height: 2.75rem; } }",
        "checkpoint": "Checkpoint: predict the option row when its radio checks. Light green via :has, instantly, no script."
      }
    ],
    "workedExamples": [
      {
        "title": "One card, three slots",
        "prompt": "A course card must work in search results, sidebar and dashboard.",
        "reasoning": [
          "Wrap each placement in a container slot.",
          "Base stacked; query above 28rem goes horizontal.",
          "Heading in cqw fenced by clamp."
        ],
        "solution": ".slot { container-type: inline-size; }\n.course-card { display: grid; gap: 0.75rem; }\n@container (min-width: 28rem) {\n  .course-card { grid-template-columns: 9rem 1fr; align-items: center; }\n}",
        "result": "Same markup adapts per slot at one viewport width.",
        "whyItWorks": "Responsiveness moves into the component, where reuse happens."
      },
      {
        "title": "Spot and fix: querying the container itself",
        "prompt": "A developer puts @container rules styling the container element and nothing changes. Explain and fix.",
        "reasoning": [
          "Queries style descendants, never the container itself; self-sizing is circular.",
          "Move container-type to the parent or style an inner wrapper.",
          "Verify with the container badge."
        ],
        "solution": ".slot { container-type: inline-size; }\n@container (min-width: 30rem) { .inner-card { display: flex; gap: 1rem; } }",
        "result": "Inner card restyles as the slot widens.",
        "whyItWorks": "Parent measured, child styled: the containment split."
      },
      {
        "title": "Form errors that style the whole group",
        "prompt": "When an input is invalid after interaction, its label and hint should turn red too.",
        "reasoning": [
          "Group label, input, hint in a field wrapper.",
          "Has plus user-invalid keeps fresh forms calm.",
          "Keep aria-describedby wiring from html-14."
        ],
        "solution": ".field:has(input:user-invalid) label { color: #b91c1c; }\n.field:has(input:user-invalid) input { border-color: #b91c1c; }",
        "result": "Whole group signals error together, only after interaction.",
        "whyItWorks": ":has lifts control state to the group without script classes."
      }
    ],
    "guided": [
      {
        "prompt": "Profile header: stacked centred in narrow containers, row with avatar left in wide ones, logical spacing.",
        "hints": [
          "Slot declares container-type. Base grid, centred.",
          "Query min-width 26rem: flex row, text-align start."
        ],
        "solution": ".slot { container-type: inline-size; }\n.profile { display: grid; justify-items: center; text-align: center; gap: 0.75rem; padding-inline: 1rem; }\n@container (min-width: 26rem) {\n  .profile { display: flex; align-items: center; text-align: start; }\n}",
        "explanation": "Profile adapts to its slot; logical padding stays correct in both directions."
      }
    ],
    "misconceptions": [
      "Container queries do not replace media queries entirely. Page-level layout still uses viewport queries.",
      "A container cannot style itself from its own query. Parent is measured, descendants respond.",
      "Breakpoints should follow content breaking points, not specific device widths."
    ],
    "transfer": "Take a component you styled with three media queries and refactor it to container queries. Place it in two slots on one page and document which rules disappeared.",
    "recap": [
      "Cheat sheet: container-type inline-size on parent, @container rules on descendants.",
      "Cqw sizes relative to container; clamp fences fluid component type.",
      "Logical properties: inline and block, start and end, flip automatically for RTL.",
      ":has styles parents by children; hover and pointer media features target input types."
    ],
    "practice": [
      {
        "prompt": "Named container plus min-width query for its child.",
        "solution": ".slot { container-type: inline-size; container-name: slot; }\n@container slot (min-width: 24rem) { .child { display: flex; } }"
      },
      {
        "prompt": "Convert margin-left and text-align left to logical.",
        "solution": "margin-inline-start: 1rem; text-align: start;"
      },
      {
        "prompt": "Style a list item containing a checked checkbox.",
        "solution": "li:has(input:checked) { background: #f0fdf4; }"
      },
      {
        "prompt": "Why does cqw sometimes fall back to viewport units?",
        "solution": "No container ancestor means container units resolve against small viewport size."
      },
      {
        "prompt": "Interview question: container versus media queries?",
        "solution": "Media queries respond to viewport for page layout; container queries to the component slot. A card in sidebar and main adapts independently only with containers."
      }
    ]
  },
  "css-19": {
    "prerequisites": [
      "You finished css-9 transitions and animation basics or similar.",
      "You can emulate prefers-reduced-motion in DevTools."
    ],
    "sections": [
      {
        "heading": "Transform functions and their order",
        "explanation": "Transform functions apply left to right; order changes results: translate then rotate differs from rotate then translate. Translate percentages use the element own size, so translateY(-50%) centres overlays exactly. Scale grows from transform-origin, default centre; set a corner origin for menus growing from their button. Separate translate, rotate, scale properties now compose with transform. Predict first: scale(2) never pushes neighbours; transforms are visual only, layout ignores them.",
        "code": ".card { transition: transform 200ms ease, box-shadow 200ms ease; }\n.card:hover { transform: translateY(-4px); }\n.menu { transform-origin: top right; }\n.centered { position: absolute; top: 50%; left: 50%; translate: -50% -50%; }",
        "checkpoint": "Checkpoint: predict hover effect on neighbours. Nothing moves; card paints 4px higher."
      },
      {
        "heading": "Transitions: state changes with easing",
        "explanation": "Transitions need property, duration, timing, optional delay. Ease-out suits entrances, ease-in exits, linear spinners. UI feedback: 150 to 250ms; longer feels sluggish per tap. Name properties; transition all animates surprises like width on resize. Per-item delay via custom property creates stagger. Predict first: un-hovering reverses from the current point, transitions are interruptible. Exact clue: instant snap-back means transition declared on :hover instead of the base rule.",
        "code": ".btn { background: #166534; transition: background-color 180ms ease, transform 180ms ease; }\n.btn:active { transform: scale(0.97); }\n.list li { transition: opacity 300ms ease, translate 300ms ease;\n  transition-delay: calc(var(--i) * 60ms); }",
        "checkpoint": "Checkpoint: predict the press feel. Quick 3 percent shrink, smooth return: physical feedback."
      },
      {
        "heading": "Keyframes: sequences, iterations and fill",
        "explanation": "Keyframes name percentage stops; animation applies duration, iterations, direction, fill mode. Infinite suits spinners; alternate ping-pongs; fill both holds start and end states so delayed entrances never flash. Pause on hover with animation-play-state for content users must read. Keep animated properties to transform and opacity. Predict first: delayed entrance without fill backwards shows the element, then jumps to frame one. That flash is what fill both prevents; scrub it in the DevTools Animations panel.",
        "code": "@keyframes spin { to { rotate: 360deg; } }\n.spinner { animation: spin 800ms linear infinite; }\n@keyframes rise { from { opacity: 0; translate: 0 12px; } to { opacity: 1; translate: 0 0; } }\n.rise { animation: rise 400ms ease-out both; }",
        "checkpoint": "Checkpoint: predict spinner timing function. Linear; easing makes rotation pulse."
      },
      {
        "heading": "Performance and reduced motion are not optional",
        "explanation": "Animating width, height, top or margin forces layout and repaint every frame, janking on cheap phones. Transform and opacity composite on the GPU. Will-change prepares a layer; use sparingly, layers cost memory. Prefers-reduced-motion comes from users with vestibular disorders: remove large movement, keep fades or instant changes. Test in DevTools Rendering emulation. Predict first: sliding page transitions under reduced motion become fades or cuts, content still fully reachable.",
        "code": "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n    scroll-behavior: auto !important;\n  }\n}",
        "checkpoint": "Checkpoint: predict the spinner under this reset. It stops; pair with a text loading label."
      }
    ],
    "workedExamples": [
      {
        "title": "Slide-in mobile nav panel",
        "prompt": "A panel slides from the right when opened, smoothly and reversibly.",
        "reasoning": [
          "Panel fixed right, translated 100 percent off-canvas.",
          "Open class translate 0; transition animates both ways.",
          "Visibility keeps closed panel out of tab order; add focus management."
        ],
        "solution": ".panel { position: fixed; inset-block: 0; inset-inline-end: 0;\n  width: min(85vw, 20rem); translate: 100% 0;\n  transition: translate 280ms ease; visibility: hidden; }\n.panel.open { translate: 0 0; visibility: visible; }",
        "result": "Panel glides in and out, compositor-only.",
        "whyItWorks": "Translate percent uses panel width, so 100 percent exactly hides it."
      },
      {
        "title": "Spot and fix: janky accordion animating height",
        "prompt": "An accordion animates height from 0 to auto with stutter on phones. Improve it.",
        "reasoning": [
          "Height animation forces layout; auto is not directly animatable.",
          "Grid rows 0fr to 1fr animates intrinsic size smoothly.",
          "Duration near 250ms, ease-out."
        ],
        "solution": ".acc-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 260ms ease; }\n.acc.open .acc-body { grid-template-rows: 1fr; }\n.acc-body > div { overflow: hidden; }",
        "result": "Accordion opens smoothly, no script height measuring.",
        "whyItWorks": "Fr row trick gives animatable intrinsic sizing height auto never allowed."
      },
      {
        "title": "Staggered list entrance with custom property index",
        "prompt": "Search results fade up one after another.",
        "reasoning": [
          "Each item carries --i index from markup or script.",
          "Rise animation, delay calc(var(--i) * 60ms), fill both.",
          "Cap stagger so long lists never keep users waiting."
        ],
        "solution": ".result { animation: rise 360ms ease-out both; animation-delay: calc(var(--i, 0) * 60ms); }\n@keyframes rise { from { opacity: 0; translate: 0 10px; } }",
        "result": "Results cascade in, each offset 60ms.",
        "whyItWorks": "One definition plus a variable replaces generated classes."
      }
    ],
    "guided": [
      {
        "prompt": "Toast that slides up, fades in, holds, fades out: one keyframe animation, reduced-motion safe.",
        "hints": [
          "Stops: hidden below, visible 10 to 90 percent, faded at 100.",
          "4s, fill both, once. Reduced motion: static, readable, dismissible."
        ],
        "solution": "@keyframes toast {\n  0% { opacity: 0; translate: 0 16px; }\n  10%, 90% { opacity: 1; translate: 0 0; }\n  100% { opacity: 0; }\n}\n.toast { animation: toast 4s ease both; }\n@media (prefers-reduced-motion: reduce) { .toast { animation: none; opacity: 1; } }",
        "explanation": "One timeline: enter, hold, exit. Reduced-motion users get a static toast."
      }
    ],
    "misconceptions": [
      "Transform does not affect layout. Scaled elements overlap neighbours instead of pushing them.",
      "Transition all is a bug farm. Name the properties you intend to animate.",
      "Reduced motion does not mean remove feedback. Replace movement with fades or instant state changes."
    ],
    "transfer": "Audit animations on a page you built: list every animated property, convert layout animations to transform or opacity, and test with reduced motion emulated and CPU throttling at 4x slowdown.",
    "recap": [
      "Cheat sheet: animate transform and opacity only; layout properties jank.",
      "Transitions react to state; keyframes run sequences with fill, direction, iterations.",
      "UI timing 150 to 280ms; ease-out in, ease-in out, linear for spinners.",
      "Prefers-reduced-motion removes large movement; test it in DevTools every time."
    ],
    "practice": [
      {
        "prompt": "Lift a card 6px on hover, smoothly.",
        "solution": ".card { transition: transform 200ms ease; } .card:hover { transform: translateY(-6px); }"
      },
      {
        "prompt": "Pulsing dot scaling 1 to 1.4.",
        "solution": "@keyframes pulse { 50% { scale: 1.4; } }\n.dot { animation: pulse 1.2s ease-in-out infinite; }"
      },
      {
        "prompt": "Why does transition only on :hover snap back?",
        "solution": "Transition exists only while hovering; mouse-leave removes it, so the return has nothing to animate with."
      },
      {
        "prompt": "Centre an absolute box with translate.",
        "solution": "top: 50%; left: 50%; translate: -50% -50%; Percentages use the element own size."
      },
      {
        "prompt": "Interview question: 60fps animation on cheap phones?",
        "solution": "Transform and opacity only, short durations, sparing will-change, CPU throttling tests, reduced-motion support."
      }
    ]
  },
  "css-20": {
    "prerequisites": [
      "You finished css-13 layers and css-14 variables and functions.",
      "You have seen Tailwind utility classes at least briefly."
    ],
    "sections": [
      {
        "heading": "Tokens first: one source of truth",
        "explanation": "Tokens live on :root in layers: primitives like --green-700, then semantic tokens like --color-brand and --color-surface that components use. Semantic names survive rebrands. Spacing, radius, shadow and font tokens follow suit. Registered @property custom properties gain types and transitions as enhancement. Predict first: change --color-brand once and buttons, links, badges, focus rings update together, if nothing hard-coded the hex. DevTools clue: search stylesheets for hex outside the token block; each hit is drift.",
        "code": "@layer tokens {\n  :root {\n    --green-700: #15803d;\n    --color-brand: var(--green-700);\n    --color-surface: #ffffff; --color-text: #111827;\n    --space-4: 1rem; --radius: 0.75rem;\n  }\n}",
        "checkpoint": "Checkpoint: predict rebrand effort with semantic tokens. Edit one mapping; components untouched."
      },
      {
        "heading": "BEM and layers: names that explain themselves",
        "explanation": "BEM reads block, element, modifier: .price-card, .price-card__amount, .price-card--featured. Specificity stays one class; overrides stay predictable. Layers organise the file: reset, tokens, base, components, utilities. Utilities do one job and sit last, winning ties. Predict first: modifier class without its block class gives variant styles without base layout, a visible bug; always pair them. Exact clue: selectors four levels deep in DevTools signal naming that failed to carry structure.",
        "code": "@layer components {\n  .price-card { padding: var(--space-4); border-radius: var(--radius);\n    background: var(--color-surface); color: var(--color-text); }\n  .price-card__amount { font-size: 2rem; font-weight: 700; }\n  .price-card--featured { outline: 2px solid var(--color-brand); }\n}",
        "checkpoint": "Checkpoint: predict modifier specificity. One class, same as block; layer order decides."
      },
      {
        "heading": "Dark mode and print: same components, new tokens",
        "explanation": "Dark mode redefines semantic tokens under prefers-color-scheme, with data-theme on html for manual override. Color-scheme light dark matches scrollbars and form controls. Check contrast in both themes; brand colours often need lightening on dark. Print rules hide nav and buttons, force black on white, expand link URLs, avoid splitting cards, set @page margins. Predict first: dark hero backgrounds print as ink blocks unless print resets them; browsers strip backgrounds unless print-color-adjust exact.",
        "code": "@media (prefers-color-scheme: dark) {\n  :root { --color-surface: #111827; --color-text: #f9fafb; --color-brand: #4ade80; color-scheme: dark; }\n}\n:root[data-theme=\"dark\"] { --color-surface: #111827; --color-text: #f9fafb; }\n@media print {\n  nav, .no-print { display: none; }\n  body { background: white; color: black; }\n  a[href^=\"http\"]::after { content: \" (\" attr(href) \")\"; }\n}",
        "checkpoint": "Checkpoint: predict manual toggle versus system. Later data-theme rules win; user choice beats system."
      },
      {
        "heading": "Tailwind bridge: utilities fed by the same tokens",
        "explanation": "Tailwind generates utilities from theme config. Map theme colours and spacing to token values, or reference CSS variables directly, so bg-brand markup and var(--color-brand) components are the same colour. Utilities compose layout in templates; components hold repeated patterns like buttons. Extracting everything defeats utilities; extracting nothing makes unreadable markup. Bridge rule: tokens are truth, Tailwind is delivery, BEM components are patterns. Predict first: divergent values make screens clash by build method; one mapping prevents it.",
        "code": "/* Tailwind theme: colors { brand: \"var(--color-brand)\",\n   surface: \"var(--color-surface)\" }, radius { card: \"var(--radius)\" } */\n.btn { background: var(--color-brand); color: white;\n  padding: 0.6em 1.2em; border-radius: var(--radius); }",
        "checkpoint": "Checkpoint: predict dark mode for variable-based utilities. They retheme automatically when variables swap."
      }
    ],
    "workedExamples": [
      {
        "title": "Theme a button component end to end",
        "prompt": "One button must work in light, dark, print and Tailwind-built pages.",
        "reasoning": [
          "Component references semantic tokens only.",
          "Dark selectors redefine tokens; button CSS unchanged.",
          "Print hides button; Tailwind bg-brand matches via variables."
        ],
        "solution": ".btn { background: var(--color-brand); color: #ffffff;\n  padding: var(--space-4); border-radius: var(--radius); }\n@media print { .btn { display: none; } }",
        "result": "Four contexts, one definition, zero colour duplication.",
        "whyItWorks": "Tokens separate what a colour means from what it currently is."
      },
      {
        "title": "Spot and fix: specificity war in a growing stylesheet",
        "prompt": "Selectors like body .page .sidebar .card .title fight utilities and everything needs !important. Refactor.",
        "reasoning": [
          "Rename BEM: component classes stand alone, one-class specificity.",
          "Layers: components below utilities.",
          "Replace hard-coded values with tokens as you touch rules."
        ],
        "solution": "@layer components { .card__title { font-size: 1.25rem; color: var(--color-text); } }\n@layer utilities { .u-text-brand { color: var(--color-brand); } }",
        "result": "Utilities override by layer; no important, no chains.",
        "whyItWorks": "Flat naming plus layers remove both causes of escalation."
      },
      {
        "title": "Print receipt for a hostel booking",
        "prompt": "The booking confirmation page must print as a clean receipt.",
        "reasoning": [
          "Print hides nav, buttons, banners.",
          "Receipt avoids page breaks; links show URLs.",
          "Black on white; @page margins."
        ],
        "solution": "@page { margin: 1.5cm; }\n@media print {\n  header, nav, .actions { display: none; }\n  .receipt { break-inside: avoid; border: 1px solid #000; }\n}",
        "result": "One-page receipt, booking details, no screen chrome.",
        "whyItWorks": "Print is another medium with its own layout, planned like mobile."
      }
    ],
    "guided": [
      {
        "prompt": "Tokens plus BEM alert with success and error modifiers, dark-ready, Tailwind mapping as a comment.",
        "hints": [
          "Semantic tokens: surface, text, success, error.",
          "Alert block, title element, modifiers tinting via color-mix."
        ],
        "solution": ":root { --color-surface: #ffffff; --color-text: #111827;\n  --color-success: #15803d; --color-error: #b91c1c; }\n.alert { padding: 1rem; border-inline-start: 4px solid var(--color-success);\n  background: color-mix(in oklch, var(--color-success) 8%, var(--color-surface)); color: var(--color-text); }\n.alert__title { font-weight: 700; }\n.alert--error { border-inline-start-color: var(--color-error);\n  background: color-mix(in oklch, var(--color-error) 8%, var(--color-surface)); }\n/* Tailwind colors: success/error map to the same variables. */",
        "explanation": "One component, two states, dark by token swap, Tailwind sharing identical values."
      }
    ],
    "misconceptions": [
      "Dark mode is not filter invert. It is a deliberate token palette with checked contrast.",
      "BEM is not about long names for their own sake. It buys flat specificity and readable structure.",
      "Tailwind versus components is a false war. Tokens unify them; utilities compose, components repeat."
    ],
    "transfer": "Take your capstone page, extract every repeated colour and spacing into tokens, rename two components to BEM, add dark tokens and a print block, then verify light, dark and print preview screenshots.",
    "recap": [
      "Cheat sheet: primitives feed semantic tokens; components use semantic names only.",
      "BEM block__element--modifier keeps specificity at one class; layers order the file.",
      "Dark mode swaps token values; color-scheme matches native controls; check contrast twice.",
      "Print hides chrome, black on white, shows URLs; Tailwind theme maps to the same variables."
    ],
    "practice": [
      {
        "prompt": "BEM classes: menu block, item element, active modifier.",
        "solution": ".menu, .menu__item, .menu__item--active. Modifier pairs with the element class in markup."
      },
      {
        "prompt": "Light and dark surface and text tokens.",
        "solution": "Light surface #ffffff, text #111827. Dark media query: surface #111827, text #f9fafb."
      },
      {
        "prompt": "Print rules hiding nav, showing link URLs.",
        "solution": "@media print { nav { display: none; } a[href^=\"http\"]::after { content: \" (\" attr(href) \")\"; } }"
      },
      {
        "prompt": "Why semantic tokens over primitive names in components?",
        "solution": "Components state purpose, like brand or surface, so rebrands and dark mode change one mapping, not every hex."
      },
      {
        "prompt": "Interview question: architecting CSS for a growing product?",
        "solution": "Tokens as truth, cascade layers, flat BEM naming, container queries, dark and print layers, Tailwind fed from the same tokens."
      }
    ]
  }
};
