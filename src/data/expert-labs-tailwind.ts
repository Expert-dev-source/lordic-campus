import type { ExpertLab } from "./expert-labs-types";

// Graded Tailwind labs. Student code is HTML with utility classes only.
// Tests assert computed styles, so any class order that produces the
// specified result passes. Spacing uses the 4px scale (p-4 is 16px).

export const TAILWIND_LABS: ExpertLab[] = [
  {
    id: "tw-spacing",
    track: "tailwind",
    title: "Spacing scale: padding and margin",
    lesson:
      "Tailwind spacing numbers are multiples of 4px, so p-4 is 16px and mt-6 is 24px. The p utilities set padding inside an element, m utilities set margin outside it, and the x or y suffix limits the change to one axis, as in px-4 or py-2. Keeping every gap on this scale is what makes a layout look deliberate instead of approximate.",
    prompt:
      "Style the notice panel with utilities only. Give #panel the classes p-6, max-w-md, bg-slate-50 and rounded-xl. Give #note mt-4, px-4, py-2, bg-amber-100 and rounded-lg. Give #action mt-6, px-6, py-3, bg-indigo-600, text-white and rounded-lg. Keep the ids and text.",
    starter: `<section id="panel">
  <h1>Study group</h1>
  <p id="note">We meet after the database lecture.</p>
  <button id="action" type="button">Join the group</button>
</section>`,
    solution: `<section id="panel" class="p-6 max-w-md bg-slate-50 rounded-xl">
  <h1>Study group</h1>
  <p id="note" class="mt-4 px-4 py-2 bg-amber-100 rounded-lg">We meet after the database lecture.</p>
  <button id="action" type="button" class="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg">Join the group</button>
</section>`,
    hints: [
      "Read each number as a count of 4px units: p-6 gives 24px of padding on every side.",
      "px sets left and right padding together, py sets top and bottom, and mt sets margin above only.",
    ],
    tests: [
      {
        name: "panel has 24px padding and a slate background",
        hidden: false,
        width: 640,
        script: `
          assert($('#panel'), 'missing #panel');
          assert(style('#panel', 'paddingTop') === '24px', 'panel padding-top should be 24px, got ' + style('#panel', 'paddingTop'));
          assert(style('#panel', 'paddingLeft') === '24px', 'panel padding-left should be 24px, got ' + style('#panel', 'paddingLeft'));
          assert(style('#panel', 'backgroundColor').includes('248, 250, 252'), 'panel background should be slate-50, got ' + style('#panel', 'backgroundColor'));
        `,
      },
      {
        name: "note is offset by margin and padded on both axes",
        hidden: false,
        width: 640,
        script: `
          assert(style('#note', 'marginTop') === '16px', 'note margin-top should be 16px (mt-4), got ' + style('#note', 'marginTop'));
          assert(style('#note', 'paddingLeft') === '16px', 'note padding-left should be 16px (px-4), got ' + style('#note', 'paddingLeft'));
          assert(style('#note', 'paddingTop') === '8px', 'note padding-top should be 8px (py-2), got ' + style('#note', 'paddingTop'));
          assert(style('#note', 'backgroundColor').includes('254, 243, 199'), 'note background should be amber-100, got ' + style('#note', 'backgroundColor'));
        `,
      },
      {
        name: "panel width is capped and the action is roomy",
        hidden: true,
        width: 900,
        script: `
          assert(style('#panel', 'maxWidth') === '448px', 'panel max-width should be 448px (max-w-md), got ' + style('#panel', 'maxWidth'));
          assert(style('#action', 'marginTop') === '24px', 'action margin-top should be 24px (mt-6), got ' + style('#action', 'marginTop'));
          assert(style('#action', 'paddingLeft') === '24px', 'action padding-left should be 24px (px-6), got ' + style('#action', 'paddingLeft'));
          assert(style('#action', 'paddingTop') === '12px', 'action padding-top should be 12px (py-3), got ' + style('#action', 'paddingTop'));
        `,
      },
    ],
  },
  {
    id: "tw-colour-type",
    track: "tailwind",
    title: "Colour and typography",
    lesson:
      "Colour utilities name a property, a palette family and a shade, as in text-slate-600 or bg-indigo-100. Higher shade numbers are darker. Type utilities are separate axes: text-3xl sets size, font-bold sets weight, leading-6 sets line height, and tracking-wide plus uppercase style small labels. Combining them gives a clear hierarchy without any custom CSS.",
    prompt:
      "Build a course heading block. Give #eyebrow text-sm, font-semibold, uppercase, tracking-wide and text-indigo-600. Give #headline mt-2, text-3xl, font-bold and text-slate-900. Give #intro mt-3, text-base, leading-6 and text-slate-600. Give #fineprint mt-4, text-sm, text-slate-500 and opacity-75. Keep the ids and text.",
    starter: `<section>
  <p id="eyebrow">Databases</p>
  <h1 id="headline">Design tables that stay correct</h1>
  <p id="intro">Learn keys, normal forms and the queries that prove your design works on real data.</p>
  <p id="fineprint">No prior SQL needed.</p>
</section>`,
    solution: `<section>
  <p id="eyebrow" class="text-sm font-semibold uppercase tracking-wide text-indigo-600">Databases</p>
  <h1 id="headline" class="mt-2 text-3xl font-bold text-slate-900">Design tables that stay correct</h1>
  <p id="intro" class="mt-3 text-base leading-6 text-slate-600">Learn keys, normal forms and the queries that prove your design works on real data.</p>
  <p id="fineprint" class="mt-4 text-sm text-slate-500 opacity-75">No prior SQL needed.</p>
</section>`,
    hints: [
      "text-3xl is a size (30px) while text-slate-900 is a colour; the suffix tells you which axis you are setting.",
      "uppercase changes the rendered case, so the HTML text itself stays normal.",
    ],
    tests: [
      {
        name: "headline is large, bold and near black",
        hidden: false,
        width: 640,
        script: `
          assert(style('#headline', 'fontSize') === '30px', 'headline font-size should be 30px (text-3xl), got ' + style('#headline', 'fontSize'));
          const weight = style('#headline', 'fontWeight');
          assert(weight === '700' || weight === 'bold', 'headline should be font-bold, got ' + weight);
          assert(style('#headline', 'color').includes('15, 23, 42'), 'headline colour should be slate-900, got ' + style('#headline', 'color'));
        `,
      },
      {
        name: "eyebrow reads as a small indigo label",
        hidden: false,
        width: 640,
        script: `
          assert(style('#eyebrow', 'fontSize') === '14px', 'eyebrow font-size should be 14px (text-sm), got ' + style('#eyebrow', 'fontSize'));
          assert(style('#eyebrow', 'textTransform') === 'uppercase', 'eyebrow should be uppercase, got ' + style('#eyebrow', 'textTransform'));
          assert(style('#eyebrow', 'color').includes('79, 70, 229'), 'eyebrow colour should be indigo-600, got ' + style('#eyebrow', 'color'));
          assert(parseFloat(style('#eyebrow', 'letterSpacing')) > 0, 'eyebrow should have tracking-wide letter spacing, got ' + style('#eyebrow', 'letterSpacing'));
        `,
      },
      {
        name: "body copy is readable and the fine print recedes",
        hidden: true,
        width: 640,
        script: `
          assert(style('#intro', 'fontSize') === '16px', 'intro font-size should be 16px (text-base), got ' + style('#intro', 'fontSize'));
          assert(style('#intro', 'lineHeight') === '24px', 'intro line-height should be 24px (leading-6), got ' + style('#intro', 'lineHeight'));
          assert(style('#intro', 'color').includes('71, 85, 105'), 'intro colour should be slate-600, got ' + style('#intro', 'color'));
          assert(style('#fineprint', 'opacity') === '0.75', 'fine print opacity should be 0.75, got ' + style('#fineprint', 'opacity'));
          assert(style('#fineprint', 'color').includes('100, 116, 139'), 'fine print colour should be slate-500, got ' + style('#fineprint', 'color'));
        `,
      },
    ],
  },
  {
    id: "tw-flex-center",
    track: "tailwind",
    title: "Flex centering and gap",
    lesson:
      "flex turns an element into a row by default. justify-center centres children along that row, items-center centres them across it, and gap-4 puts a consistent 16px between children without margins on each child. flex-col switches the main axis to vertical, which swaps what justify and items control.",
    prompt:
      "Centre three chips in a stage. Give #stage flex, items-center, justify-center, gap-4, h-40, bg-slate-100 and rounded-xl. Give each chip (class chip) px-4, py-2, bg-white, rounded-lg and shadow. Below it, give #stack mt-4, flex, flex-col and gap-2, with its two rows padded px-4 py-2 and bg-indigo-100 rounded-lg. Keep the ids and text.",
    starter: `<div id="stage">
  <span class="chip">HTML</span>
  <span class="chip">CSS</span>
  <span class="chip">JavaScript</span>
</div>
<div id="stack">
  <p>First row</p>
  <p>Second row</p>
</div>`,
    solution: `<div id="stage" class="flex items-center justify-center gap-4 h-40 bg-slate-100 rounded-xl">
  <span class="chip px-4 py-2 bg-white rounded-lg shadow">HTML</span>
  <span class="chip px-4 py-2 bg-white rounded-lg shadow">CSS</span>
  <span class="chip px-4 py-2 bg-white rounded-lg shadow">JavaScript</span>
</div>
<div id="stack" class="mt-4 flex flex-col gap-2">
  <p class="px-4 py-2 bg-indigo-100 rounded-lg">First row</p>
  <p class="px-4 py-2 bg-indigo-100 rounded-lg">Second row</p>
</div>`,
    hints: [
      "Centering needs both axes: justify-center for the row direction and items-center for the cross direction.",
      "gap spaces the children for you, so the chips need no margins of their own.",
    ],
    tests: [
      {
        name: "stage is a centred flex row with a 16px gap",
        hidden: false,
        width: 640,
        script: `
          assert(style('#stage', 'display') === 'flex', 'stage should be display flex, got ' + style('#stage', 'display'));
          assert(style('#stage', 'justifyContent') === 'center', 'stage should justify-center, got ' + style('#stage', 'justifyContent'));
          assert(style('#stage', 'alignItems') === 'center', 'stage should items-center, got ' + style('#stage', 'alignItems'));
          assert(style('#stage', 'columnGap') === '16px', 'stage gap should be 16px (gap-4), got ' + style('#stage', 'columnGap'));
        `,
      },
      {
        name: "chips sit in one row, spaced apart",
        hidden: false,
        width: 640,
        script: `
          const chips = $$('.chip');
          assert(chips.length === 3, 'expected three chips, found ' + chips.length);
          const a = chips[0].getBoundingClientRect();
          const b = chips[1].getBoundingClientRect();
          const c = chips[2].getBoundingClientRect();
          assert(Math.abs(a.top - b.top) < 2 && Math.abs(b.top - c.top) < 2, 'chips should share one row');
          assert(b.left - a.right > 12 && b.left - a.right < 20, 'gap between chips should be about 16px, got ' + (b.left - a.right));
          assert(style('.chip', 'backgroundColor').includes('255, 255, 255'), 'chips should be bg-white, got ' + style('.chip', 'backgroundColor'));
        `,
      },
      {
        name: "chips are vertically centred and the stack is a column",
        hidden: true,
        width: 640,
        script: `
          const stage = rect('#stage');
          const chip = rect('.chip');
          const stageMid = stage.top + stage.height / 2;
          const chipMid = chip.top + chip.height / 2;
          assert(Math.abs(stageMid - chipMid) < 3, 'chips should be vertically centred in the stage');
          assert(stage.height >= 160, 'stage should be at least h-40 (160px) tall, got ' + stage.height);
          assert(style('#stack', 'flexDirection') === 'column', 'stack should be flex-col, got ' + style('#stack', 'flexDirection'));
          assert(style('#stack', 'rowGap') === '8px', 'stack gap should be 8px (gap-2), got ' + style('#stack', 'rowGap'));
        `,
      },
    ],
  },
  {
    id: "tw-grid-cols",
    track: "tailwind",
    title: "Grid columns and spans",
    lesson:
      "grid with grid-cols-3 creates three equal columns, and gap keeps the gutters even in both directions. A child with col-span-2 occupies two of those columns, which is how feature tiles sit beside smaller ones. The spans in a row should add up to the column count or the grid wraps to a new row.",
    prompt:
      "Build a course tile grid. Give #tiles grid, grid-cols-3 and gap-4. Give the first tile (id feature) col-span-2, and give every tile p-4, bg-slate-100 and rounded-lg. Give #feature bg-indigo-600 and text-white instead of the slate background. Keep the ids, the tile class and the text.",
    starter: `<div id="tiles">
  <article id="feature" class="tile">Featured: Web Development</article>
  <article class="tile">Python</article>
  <article class="tile">SQL</article>
  <article class="tile">Git</article>
  <article class="tile">Testing</article>
</div>`,
    solution: `<div id="tiles" class="grid grid-cols-3 gap-4">
  <article id="feature" class="tile col-span-2 p-4 bg-indigo-600 text-white rounded-lg">Featured: Web Development</article>
  <article class="tile p-4 bg-slate-100 rounded-lg">Python</article>
  <article class="tile p-4 bg-slate-100 rounded-lg">SQL</article>
  <article class="tile p-4 bg-slate-100 rounded-lg">Git</article>
  <article class="tile p-4 bg-slate-100 rounded-lg">Testing</article>
</div>`,
    hints: [
      "grid-cols-3 sets the column count on the parent; col-span-2 is set on the child that should stretch.",
      "The feature tile spans two columns and Python takes the third, so the first row adds up to three.",
    ],
    tests: [
      {
        name: "tiles form a three column grid with even gutters",
        hidden: false,
        width: 720,
        script: `
          assert(style('#tiles', 'display') === 'grid', 'tiles should be display grid, got ' + style('#tiles', 'display'));
          const cols = style('#tiles', 'gridTemplateColumns').split(' ').filter(Boolean);
          assert(cols.length === 3, 'expected 3 grid columns, got ' + style('#tiles', 'gridTemplateColumns'));
          assert(style('#tiles', 'columnGap') === '16px', 'grid gap should be 16px (gap-4), got ' + style('#tiles', 'columnGap'));
          assert(style('#tiles', 'rowGap') === '16px', 'grid row gap should be 16px (gap-4), got ' + style('#tiles', 'rowGap'));
        `,
      },
      {
        name: "feature tile spans two columns and stands out",
        hidden: false,
        width: 720,
        script: `
          assert(hasClass('#feature', 'col-span-2'), 'feature tile should carry col-span-2');
          assert(style('#feature', 'backgroundColor').includes('79, 70, 229'), 'feature background should be indigo-600, got ' + style('#feature', 'backgroundColor'));
          assert(style('#feature', 'color').includes('255, 255, 255'), 'feature text should be white, got ' + style('#feature', 'color'));
          const tiles = $$('.tile');
          const feature = tiles[0].getBoundingClientRect();
          const python = tiles[1].getBoundingClientRect();
          assert(feature.width > python.width * 1.7, 'feature tile should be roughly twice as wide as a single tile');
          assert(Math.abs(feature.top - python.top) < 2, 'feature and Python should share the first row');
        `,
      },
      {
        name: "remaining tiles wrap to a second row",
        hidden: true,
        width: 720,
        script: `
          const tiles = $$('.tile');
          assert(tiles.length === 5, 'expected five tiles, found ' + tiles.length);
          const first = tiles[0].getBoundingClientRect();
          const third = tiles[2].getBoundingClientRect();
          const fifth = tiles[4].getBoundingClientRect();
          assert(third.top > first.bottom, 'third tile should start a new row below the first');
          assert(Math.abs(third.top - fifth.top) < 2, 'tiles three to five should share the second row');
          assert(style('.tile', 'paddingTop') === '16px', 'tiles should be p-4 (16px), got ' + style('.tile', 'paddingTop'));
        `,
      },
    ],
  },
  {
    id: "tw-responsive",
    track: "tailwind",
    title: "Responsive prefixes: sm and md",
    lesson:
      "Tailwind is mobile first: unprefixed classes apply at every width, sm: classes apply from 640px up, and md: classes from 768px up. So grid-cols-1 sm:grid-cols-2 md:grid-cols-3 describes one column on a phone, two on a small tablet and three on a desktop. You write the small layout first and layer wider layouts on top.",
    prompt:
      "Make the course list responsive. Give #courses grid, grid-cols-1, sm:grid-cols-2, md:grid-cols-3 and gap-4. Give each course card p-4, bg-slate-100 and rounded-lg. Give #banner p-4, bg-indigo-100, rounded-lg, text-base and md:text-xl. Keep the ids and text. The tests render your page at phone, tablet and desktop widths.",
    starter: `<p id="banner">New courses every term</p>
<div id="courses">
  <article>HTML and CSS</article>
  <article>JavaScript</article>
  <article>Python</article>
  <article>Databases</article>
  <article>Git and GitHub</article>
  <article>Testing</article>
</div>`,
    solution: `<p id="banner" class="p-4 bg-indigo-100 rounded-lg text-base md:text-xl">New courses every term</p>
<div id="courses" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
  <article class="p-4 bg-slate-100 rounded-lg">HTML and CSS</article>
  <article class="p-4 bg-slate-100 rounded-lg">JavaScript</article>
  <article class="p-4 bg-slate-100 rounded-lg">Python</article>
  <article class="p-4 bg-slate-100 rounded-lg">Databases</article>
  <article class="p-4 bg-slate-100 rounded-lg">Git and GitHub</article>
  <article class="p-4 bg-slate-100 rounded-lg">Testing</article>
</div>`,
    hints: [
      "The unprefixed grid-cols-1 is the phone layout; each prefixed class overrides it from its breakpoint upward.",
      "sm starts at 640px and md at 768px, so a 700px screen uses the sm layout, not the md one.",
    ],
    tests: [
      {
        name: "phone width stacks courses in one column",
        hidden: false,
        width: 480,
        script: `
          const cols = style('#courses', 'gridTemplateColumns').split(' ').filter(Boolean);
          assert(cols.length === 1, 'at 480px expected 1 column, got ' + style('#courses', 'gridTemplateColumns'));
          assert(style('#banner', 'fontSize') === '16px', 'banner should be text-base on a phone, got ' + style('#banner', 'fontSize'));
        `,
      },
      {
        name: "small tablet width shows two columns",
        hidden: false,
        width: 700,
        script: `
          const cols = style('#courses', 'gridTemplateColumns').split(' ').filter(Boolean);
          assert(cols.length === 2, 'at 700px expected 2 columns (sm:grid-cols-2), got ' + style('#courses', 'gridTemplateColumns'));
          assert(style('#courses', 'columnGap') === '16px', 'gap should stay 16px at every width, got ' + style('#courses', 'columnGap'));
        `,
      },
      {
        name: "desktop width shows three columns and larger banner text",
        hidden: true,
        width: 960,
        script: `
          const cols = style('#courses', 'gridTemplateColumns').split(' ').filter(Boolean);
          assert(cols.length === 3, 'at 960px expected 3 columns (md:grid-cols-3), got ' + style('#courses', 'gridTemplateColumns'));
          assert(style('#banner', 'fontSize') === '20px', 'banner should be md:text-xl (20px) on desktop, got ' + style('#banner', 'fontSize'));
          const cards = $$('#courses article');
          assert(cards.length === 6, 'expected six course cards, found ' + cards.length);
          const first = cards[0].getBoundingClientRect();
          const third = cards[2].getBoundingClientRect();
          assert(Math.abs(first.top - third.top) < 2, 'first three cards should share a row on desktop');
        `,
      },
    ],
  },
  {
    id: "tw-card",
    track: "tailwind",
    title: "Card: shadow, rounded corners, border",
    lesson:
      "A card is a stack of quiet utilities: bg-white for the surface, rounded-xl for 12px corners, border with a light slate colour for definition, shadow-lg to lift it off the page, and p-6 so the content never touches the edges. Each utility does one job, so swapping shadow-lg for shadow-sm changes only the elevation.",
    prompt:
      "Style the pricing card. Give #card max-w-sm, bg-white, rounded-xl, shadow-lg, border, border-slate-200 and p-6. Give #plan text-sm, font-semibold, uppercase, tracking-wide and text-emerald-600. Give #price mt-2, text-2xl, font-bold and text-slate-900. Give #blurb mt-2 and text-slate-600. Give #buy mt-4, block, px-4, py-2, bg-emerald-600, text-white, font-semibold, rounded-lg and hover:bg-emerald-700. Keep the ids and text.",
    starter: `<article id="card">
  <p id="plan">Pro</p>
  <p id="price">$29 per month</p>
  <p id="blurb">Unlimited widgets, lead rescue alerts and priority support.</p>
  <a id="buy" href="#buy">Start Pro</a>
</article>`,
    solution: `<article id="card" class="max-w-sm bg-white rounded-xl shadow-lg border border-slate-200 p-6">
  <p id="plan" class="text-sm font-semibold uppercase tracking-wide text-emerald-600">Pro</p>
  <p id="price" class="mt-2 text-2xl font-bold text-slate-900">$29 per month</p>
  <p id="blurb" class="mt-2 text-slate-600">Unlimited widgets, lead rescue alerts and priority support.</p>
  <a id="buy" href="#buy" class="mt-4 block px-4 py-2 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700">Start Pro</a>
</article>`,
    hints: [
      "rounded-xl is 12px of corner radius; rounded-lg on the button is 8px, slightly tighter than the card.",
      "border alone sets the width; border-slate-200 sets the colour, so a card usually needs both.",
    ],
    tests: [
      {
        name: "card surface has padding, rounded corners and a shadow",
        hidden: false,
        width: 640,
        script: `
          assert(style('#card', 'paddingTop') === '24px', 'card padding should be 24px (p-6), got ' + style('#card', 'paddingTop'));
          assert(style('#card', 'borderTopLeftRadius') === '12px', 'card radius should be 12px (rounded-xl), got ' + style('#card', 'borderTopLeftRadius'));
          assert(style('#card', 'backgroundColor').includes('255, 255, 255'), 'card background should be white, got ' + style('#card', 'backgroundColor'));
          const shadow = style('#card', 'boxShadow');
          assert(shadow && shadow !== 'none', 'card should cast a shadow (shadow-lg), got ' + shadow);
        `,
      },
      {
        name: "card border and width cap are set",
        hidden: false,
        width: 900,
        script: `
          assert(style('#card', 'borderTopWidth') === '1px', 'card border should be 1px, got ' + style('#card', 'borderTopWidth'));
          assert(style('#card', 'borderTopColor').includes('226, 232, 240'), 'card border colour should be slate-200, got ' + style('#card', 'borderTopColor'));
          assert(style('#card', 'maxWidth') === '384px', 'card max-width should be 384px (max-w-sm), got ' + style('#card', 'maxWidth'));
        `,
      },
      {
        name: "price and buy button carry the hierarchy",
        hidden: true,
        width: 640,
        script: `
          assert(style('#price', 'fontSize') === '24px', 'price should be text-2xl (24px), got ' + style('#price', 'fontSize'));
          assert(style('#plan', 'color').includes('5, 150, 105'), 'plan label should be emerald-600, got ' + style('#plan', 'color'));
          assert(style('#buy', 'display') === 'block', 'buy link should be block so it fills the card width, got ' + style('#buy', 'display'));
          assert(style('#buy', 'backgroundColor').includes('5, 150, 105'), 'buy background should be emerald-600, got ' + style('#buy', 'backgroundColor'));
          assert(hasClass('#buy', 'hover:bg-emerald-700'), 'buy should darken on hover with hover:bg-emerald-700');
        `,
      },
    ],
  },
  {
    id: "tw-button-states",
    track: "tailwind",
    title: "Button hover and focus states",
    lesson:
      "State variants prefix a utility with the condition that triggers it: hover:bg-indigo-700 darkens the button under the pointer, and focus: utilities apply while the button holds keyboard focus. A visible focus ring is an accessibility requirement, so pair focus:outline-none with focus:ring-2 and a ring colour instead of removing the outline alone.",
    prompt:
      "Style the submit button and its quiet partner. Give #save px-6, py-3, bg-indigo-600, text-white, font-semibold, rounded-lg, cursor-pointer, hover:bg-indigo-700, focus:outline-none, focus:ring-2 and focus:ring-indigo-500. Give #cancel ml-3, px-6, py-3, bg-white, text-slate-700, font-semibold, rounded-lg, border, border-slate-300, cursor-pointer and hover:bg-slate-100. Keep the ids and text.",
    starter: `<div>
  <button id="save" type="submit">Save changes</button>
  <button id="cancel" type="button">Cancel</button>
</div>`,
    solution: `<div>
  <button id="save" type="submit" class="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg cursor-pointer hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">Save changes</button>
  <button id="cancel" type="button" class="ml-3 px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg border border-slate-300 cursor-pointer hover:bg-slate-100">Cancel</button>
</div>`,
    hints: [
      "The variant comes first and the utility second: hover:bg-indigo-700 means bg-indigo-700 only while hovering.",
      "Never remove the focus outline without replacing it; focus:ring-2 is the replacement keyboard users rely on.",
    ],
    tests: [
      {
        name: "primary button resting style is indigo and roomy",
        hidden: false,
        width: 640,
        script: `
          assert(style('#save', 'backgroundColor').includes('79, 70, 229'), 'save background should be indigo-600, got ' + style('#save', 'backgroundColor'));
          assert(style('#save', 'color').includes('255, 255, 255'), 'save text should be white, got ' + style('#save', 'color'));
          assert(style('#save', 'paddingLeft') === '24px', 'save padding-left should be 24px (px-6), got ' + style('#save', 'paddingLeft'));
          assert(style('#save', 'paddingTop') === '12px', 'save padding-top should be 12px (py-3), got ' + style('#save', 'paddingTop'));
          assert(style('#save', 'borderTopLeftRadius') === '8px', 'save radius should be 8px (rounded-lg), got ' + style('#save', 'borderTopLeftRadius'));
        `,
      },
      {
        name: "hover and focus variants are wired up",
        hidden: false,
        width: 640,
        script: `
          assert(hasClass('#save', 'hover:bg-indigo-700'), 'save should carry hover:bg-indigo-700');
          assert(hasClass('#save', 'focus:ring-2'), 'save should carry focus:ring-2');
          assert(hasClass('#save', 'focus:ring-indigo-500'), 'save should carry focus:ring-indigo-500');
          assert(hasClass('#save', 'focus:outline-none'), 'save should carry focus:outline-none alongside the ring');
          assert(cssText().includes('hover'), 'generated CSS should contain a hover rule');
          assert(cssText().includes('focus'), 'generated CSS should contain a focus rule');
        `,
      },
      {
        name: "secondary button is quiet but still interactive",
        hidden: true,
        width: 640,
        script: `
          assert(style('#save', 'cursor') === 'pointer', 'save should show a pointer cursor, got ' + style('#save', 'cursor'));
          assert(style('#cancel', 'cursor') === 'pointer', 'cancel should show a pointer cursor, got ' + style('#cancel', 'cursor'));
          assert(style('#cancel', 'backgroundColor').includes('255, 255, 255'), 'cancel background should be white, got ' + style('#cancel', 'backgroundColor'));
          assert(style('#cancel', 'color').includes('51, 65, 85'), 'cancel text should be slate-700, got ' + style('#cancel', 'color'));
          assert(style('#cancel', 'marginLeft') === '12px', 'cancel margin-left should be 12px (ml-3), got ' + style('#cancel', 'marginLeft'));
          assert(hasClass('#cancel', 'hover:bg-slate-100'), 'cancel should carry hover:bg-slate-100');
        `,
      },
    ],
  },
  {
    id: "tw-form",
    track: "tailwind",
    title: "Form inputs that line up",
    lesson:
      "Form controls do not inherit much styling, so each input needs its own width, padding, border and radius utilities. w-full makes inputs fill their column, block labels sit above their field, and focus:border-indigo-500 with focus:ring-2 shows exactly which field is active. Consistent px-3 py-2 padding keeps every field the same height.",
    prompt:
      "Style the signup form. Give #signup max-w-md, bg-white, p-6, rounded-xl, shadow and border border-slate-200. Give each label block, text-sm, font-medium and text-slate-700. Give #name and #email mt-1, block, w-full, px-3, py-2, border, border-slate-300, rounded-lg, focus:outline-none, focus:border-indigo-500 and focus:ring-2. Wrap the email field group with mt-4, and give #join mt-6, w-full, px-4, py-2, bg-indigo-600, text-white, font-semibold, rounded-lg and hover:bg-indigo-700. Keep ids, label for attributes and input types.",
    starter: `<form id="signup">
  <div>
    <label for="name">Full name</label>
    <input id="name" type="text" required>
  </div>
  <div>
    <label for="email">School email</label>
    <input id="email" type="email" required>
  </div>
  <button id="join" type="submit">Create account</button>
</form>`,
    solution: `<form id="signup" class="max-w-md bg-white p-6 rounded-xl shadow border border-slate-200">
  <div>
    <label for="name" class="block text-sm font-medium text-slate-700">Full name</label>
    <input id="name" type="text" required class="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2">
  </div>
  <div class="mt-4">
    <label for="email" class="block text-sm font-medium text-slate-700">School email</label>
    <input id="email" type="email" required class="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2">
  </div>
  <button id="join" type="submit" class="mt-6 w-full px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700">Create account</button>
</form>`,
    hints: [
      "w-full plus block makes an input fill its column; without block, inline sizing leaves stray gaps.",
      "Labels stay tied to inputs through matching for and id attributes, styling never replaces that link.",
    ],
    tests: [
      {
        name: "inputs share padding, border and radius",
        hidden: false,
        width: 640,
        script: `
          assert(style('#email', 'paddingLeft') === '12px', 'email padding-left should be 12px (px-3), got ' + style('#email', 'paddingLeft'));
          assert(style('#email', 'paddingTop') === '8px', 'email padding-top should be 8px (py-2), got ' + style('#email', 'paddingTop'));
          assert(style('#email', 'borderTopWidth') === '1px', 'email border should be 1px, got ' + style('#email', 'borderTopWidth'));
          assert(style('#email', 'borderTopColor').includes('203, 213, 225'), 'email border colour should be slate-300, got ' + style('#email', 'borderTopColor'));
          assert(style('#email', 'borderTopLeftRadius') === '8px', 'email radius should be 8px (rounded-lg), got ' + style('#email', 'borderTopLeftRadius'));
          assert(style('#name', 'paddingLeft') === style('#email', 'paddingLeft'), 'both inputs should use the same horizontal padding');
        `,
      },
      {
        name: "labels sit above full width fields",
        hidden: false,
        width: 640,
        script: `
          const label = $('label[for="email"]');
          assert(label, 'missing label for the email field');
          assert(style('label[for="email"]', 'display') === 'block', 'labels should be block, got ' + style('label[for="email"]', 'display'));
          assert(style('label[for="email"]', 'fontSize') === '14px', 'labels should be text-sm (14px), got ' + style('label[for="email"]', 'fontSize'));
          const form = rect('#signup');
          const email = rect('#email');
          assert(email.width > form.width * 0.7, 'email input should stretch across the form (w-full)');
          assert(email.top > label.getBoundingClientRect().bottom - 1, 'email input should sit below its label');
        `,
      },
      {
        name: "focus state and field semantics are intact",
        hidden: true,
        width: 640,
        script: `
          assert(hasClass('#email', 'focus:ring-2'), 'email should carry focus:ring-2');
          assert(hasClass('#email', 'focus:border-indigo-500'), 'email should carry focus:border-indigo-500');
          assert(hasClass('#name', 'focus:ring-2'), 'name should carry focus:ring-2');
          assert($('#email').type === 'email', 'email field should keep type email');
          assert($('#email').required === true, 'email field should stay required');
          assert(style('#join', 'backgroundColor').includes('79, 70, 229'), 'join button should be indigo-600, got ' + style('#join', 'backgroundColor'));
          assert(style('#signup', 'maxWidth') === '448px', 'form max-width should be 448px (max-w-md), got ' + style('#signup', 'maxWidth'));
        `,
      },
    ],
  },
  {
    id: "tw-dark-mode",
    track: "tailwind",
    title: "Dark mode pairs",
    lesson:
      "The dark: variant applies only when a dark class sits on an ancestor, which is how a theme toggle restyles the whole page. Every surface and text colour needs a dark partner: bg-white pairs with dark:bg-slate-900, and text-slate-600 pairs with dark:text-slate-300 so contrast survives the switch. The tests render your panel with and without the dark class.",
    prompt:
      "Give the profile panel a dark theme. Give #panel bg-white, dark:bg-slate-900, p-6, rounded-xl, border, border-slate-200 and dark:border-slate-700. Give #name text-xl, font-bold, text-slate-900 and dark:text-white. Give #bio mt-2, text-slate-600 and dark:text-slate-300. Give #follow mt-4, px-4, py-2, bg-indigo-600, dark:bg-indigo-500, text-white, font-semibold and rounded-lg. Keep the ids and text.",
    starter: `<section id="panel">
  <h2 id="name">Ada Lovelace</h2>
  <p id="bio">Software engineering student building study tools for her class.</p>
  <button id="follow" type="button">Follow</button>
</section>`,
    solution: `<section id="panel" class="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
  <h2 id="name" class="text-xl font-bold text-slate-900 dark:text-white">Ada Lovelace</h2>
  <p id="bio" class="mt-2 text-slate-600 dark:text-slate-300">Software engineering student building study tools for her class.</p>
  <button id="follow" type="button" class="mt-4 px-4 py-2 bg-indigo-600 dark:bg-indigo-500 text-white font-semibold rounded-lg">Follow</button>
</section>`,
    hints: [
      "Write the light colour unprefixed and the dark colour with dark: on the same element.",
      "Check text colours as well as backgrounds, slate-600 text on slate-900 would be unreadable.",
    ],
    tests: [
      {
        name: "light mode keeps the white panel and dark text",
        hidden: false,
        width: 640,
        script: `
          assert(style('#panel', 'backgroundColor').includes('255, 255, 255'), 'panel should be white in light mode, got ' + style('#panel', 'backgroundColor'));
          assert(style('#name', 'color').includes('15, 23, 42'), 'name should be slate-900 in light mode, got ' + style('#name', 'color'));
          assert(style('#bio', 'color').includes('71, 85, 105'), 'bio should be slate-600 in light mode, got ' + style('#bio', 'color'));
        `,
      },
      {
        name: "dark mode flips panel, heading and bio",
        hidden: false,
        width: 640,
        dark: true,
        script: `
          assert(style('#panel', 'backgroundColor').includes('15, 23, 42'), 'panel should be slate-900 in dark mode, got ' + style('#panel', 'backgroundColor'));
          assert(style('#name', 'color').includes('255, 255, 255'), 'name should be white in dark mode, got ' + style('#name', 'color'));
          assert(style('#bio', 'color').includes('203, 213, 225'), 'bio should be slate-300 in dark mode, got ' + style('#bio', 'color'));
        `,
      },
      {
        name: "dark mode also lifts the border and button",
        hidden: true,
        width: 640,
        dark: true,
        script: `
          assert(style('#panel', 'borderTopColor').includes('51, 65, 85'), 'panel border should be slate-700 in dark mode, got ' + style('#panel', 'borderTopColor'));
          assert(style('#follow', 'backgroundColor').includes('99, 102, 241'), 'follow button should be indigo-500 in dark mode, got ' + style('#follow', 'backgroundColor'));
          assert(hasClass('#panel', 'dark:bg-slate-900'), 'panel should carry dark:bg-slate-900');
          assert(cssText().includes('dark'), 'generated CSS should contain dark variant rules');
        `,
      },
    ],
  },
  {
    id: "tw-position-badge",
    track: "tailwind",
    title: "Positioning a badge",
    lesson:
      "absolute positions an element against its nearest positioned ancestor, so the card needs relative and the badge needs absolute with offsets like top-2 and right-2. The badge then leaves the normal flow and pins to the card corner, 8px from each edge, no matter how the card content changes. rounded-full turns a small label into a pill.",
    prompt:
      "Pin a status badge to the course card. Give #card relative, h-40, bg-slate-100, rounded-xl and p-6. Give #badge absolute, top-2, right-2, bg-rose-500, text-white, text-xs, font-bold, px-2, py-1 and rounded-full. Give #title text-lg, font-bold and text-slate-900. Give #meta mt-2 and text-slate-600. Keep the ids and text.",
    starter: `<article id="card">
  <span id="badge">Live</span>
  <h2 id="title">Algorithms workshop</h2>
  <p id="meta">Saturday, 10am, Lab 3</p>
</article>`,
    solution: `<article id="card" class="relative h-40 bg-slate-100 rounded-xl p-6">
  <span id="badge" class="absolute top-2 right-2 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full">Live</span>
  <h2 id="title" class="text-lg font-bold text-slate-900">Algorithms workshop</h2>
  <p id="meta" class="mt-2 text-slate-600">Saturday, 10am, Lab 3</p>
</article>`,
    hints: [
      "relative on the card is what the badge measures top-2 and right-2 from; without it the badge pins to the page.",
      "top-2 and right-2 are 8px offsets on the same 4px spacing scale.",
    ],
    tests: [
      {
        name: "card is the positioning context and badge is absolute",
        hidden: false,
        width: 640,
        script: `
          assert(style('#card', 'position') === 'relative', 'card should be relative, got ' + style('#card', 'position'));
          assert(style('#badge', 'position') === 'absolute', 'badge should be absolute, got ' + style('#badge', 'position'));
          assert(style('#badge', 'top') === '8px', 'badge top should be 8px (top-2), got ' + style('#badge', 'top'));
          assert(style('#badge', 'right') === '8px', 'badge right should be 8px (right-2), got ' + style('#badge', 'right'));
        `,
      },
      {
        name: "badge renders as a rose pill",
        hidden: false,
        width: 640,
        script: `
          assert(style('#badge', 'backgroundColor').includes('244, 63, 94'), 'badge background should be rose-500, got ' + style('#badge', 'backgroundColor'));
          assert(style('#badge', 'color').includes('255, 255, 255'), 'badge text should be white, got ' + style('#badge', 'color'));
          assert(style('#badge', 'fontSize') === '12px', 'badge text should be text-xs (12px), got ' + style('#badge', 'fontSize'));
          assert(parseFloat(style('#badge', 'borderTopLeftRadius')) >= 100, 'badge should be rounded-full, got radius ' + style('#badge', 'borderTopLeftRadius'));
        `,
      },
      {
        name: "badge hugs the top right corner of the card",
        hidden: true,
        width: 640,
        script: `
          const card = rect('#card');
          const badge = rect('#badge');
          assert(Math.abs(badge.top - card.top - 8) < 2, 'badge should sit 8px below the card top edge');
          assert(Math.abs(card.right - badge.right - 8) < 2, 'badge should sit 8px from the card right edge');
          assert(card.height >= 160, 'card should be at least h-40 (160px) tall, got ' + card.height);
          assert(style('#title', 'fontSize') === '18px', 'title should be text-lg (18px), got ' + style('#title', 'fontSize'));
        `,
      },
    ],
  },
  {
    id: "tw-overflow",
    track: "tailwind",
    title: "Overflow and truncate",
    lesson:
      "truncate bundles three properties: overflow hidden, text-overflow ellipsis and white-space nowrap, so a long title ends with an ellipsis instead of breaking the layout. It only works when the element has a bounded width. overflow-auto does the opposite job, keeping all content reachable by scrolling inside a fixed height box.",
    prompt:
      "Contain long content three ways. Give #wrap w-48, p-4, bg-slate-100 and rounded-lg, and give #headline truncate, font-bold and text-slate-900. Give #scroll mt-4, h-24, overflow-auto, border, border-slate-300, rounded-lg and p-4. Give #clipped mt-4, h-16, overflow-hidden, bg-amber-100, rounded-lg and p-4. Keep the ids and text.",
    starter: `<div id="wrap">
  <p id="headline">Introduction to distributed systems and consensus protocols</p>
</div>
<div id="scroll">
  <p>Week 1: HTML</p>
  <p>Week 2: CSS</p>
  <p>Week 3: JavaScript</p>
  <p>Week 4: React</p>
  <p>Week 5: Node</p>
  <p>Week 6: Databases</p>
  <p>Week 7: Testing</p>
  <p>Week 8: Deployment</p>
</div>
<div id="clipped">
  <p>This announcement is longer than its box, so the extra lines are clipped away instead of pushing the rest of the page down.</p>
</div>`,
    solution: `<div id="wrap" class="w-48 p-4 bg-slate-100 rounded-lg">
  <p id="headline" class="truncate font-bold text-slate-900">Introduction to distributed systems and consensus protocols</p>
</div>
<div id="scroll" class="mt-4 h-24 overflow-auto border border-slate-300 rounded-lg p-4">
  <p>Week 1: HTML</p>
  <p>Week 2: CSS</p>
  <p>Week 3: JavaScript</p>
  <p>Week 4: React</p>
  <p>Week 5: Node</p>
  <p>Week 6: Databases</p>
  <p>Week 7: Testing</p>
  <p>Week 8: Deployment</p>
</div>
<div id="clipped" class="mt-4 h-16 overflow-hidden bg-amber-100 rounded-lg p-4">
  <p>This announcement is longer than its box, so the extra lines are clipped away instead of pushing the rest of the page down.</p>
</div>`,
    hints: [
      "truncate needs a bounded width from its parent, which is what w-48 on the wrapper provides.",
      "overflow-auto scrolls, overflow-hidden clips; pick based on whether the hidden content must stay reachable.",
    ],
    tests: [
      {
        name: "headline truncates with an ellipsis",
        hidden: false,
        width: 640,
        script: `
          assert(style('#headline', 'overflow') === 'hidden', 'headline overflow should be hidden (truncate), got ' + style('#headline', 'overflow'));
          assert(style('#headline', 'textOverflow') === 'ellipsis', 'headline should use an ellipsis, got ' + style('#headline', 'textOverflow'));
          assert(style('#headline', 'whiteSpace') === 'nowrap', 'headline should not wrap, got ' + style('#headline', 'whiteSpace'));
          const el = $('#headline');
          assert(el.scrollWidth > el.clientWidth, 'headline text should be wider than its box so truncation actually happens');
        `,
      },
      {
        name: "schedule box scrolls inside a fixed height",
        hidden: false,
        width: 640,
        script: `
          assert(style('#scroll', 'overflow') === 'auto', 'scroll box overflow should be auto, got ' + style('#scroll', 'overflow'));
          assert(style('#scroll', 'height') === '96px', 'scroll box height should be 96px (h-24), got ' + style('#scroll', 'height'));
          const el = $('#scroll');
          assert(el.scrollHeight > el.clientHeight, 'scroll box content should overflow so it can scroll');
        `,
      },
      {
        name: "announcement box clips instead of growing",
        hidden: true,
        width: 640,
        script: `
          assert(style('#clipped', 'overflow') === 'hidden', 'clipped box overflow should be hidden, got ' + style('#clipped', 'overflow'));
          assert(style('#clipped', 'height') === '64px', 'clipped box height should be 64px (h-16), got ' + style('#clipped', 'height'));
          assert(style('#clipped', 'backgroundColor').includes('254, 243, 199'), 'clipped box should be amber-100, got ' + style('#clipped', 'backgroundColor'));
          assert(style('#wrap', 'width') === '192px', 'wrapper width should be 192px (w-48), got ' + style('#wrap', 'width'));
        `,
      },
    ],
  },
  {
    id: "tw-dashboard",
    track: "tailwind",
    title: "Dashboard layout capstone",
    lesson:
      "A dashboard combines the earlier utilities: a flex header with justify-between pushes the title and status badge to opposite ends, and a responsive grid reflows stat cards from one column on a phone to three on desktop. A wide card with md:col-span-2 anchors the grid. Nothing here is new, which is the point: real layouts are small utilities composed carefully.",
    prompt:
      "Assemble the study dashboard. Give #dash max-w-xl, bg-slate-50, p-4 and sm:p-6. Give #topbar flex, items-center, justify-between and gap-4. Give #heading text-2xl, font-bold and text-slate-900. Give #status bg-emerald-100, text-emerald-700, text-sm, font-semibold, px-3, py-1 and rounded-full. Give #stats mt-6, grid, grid-cols-1, sm:grid-cols-2, md:grid-cols-3 and gap-4. Give the first stat card id wide plus md:col-span-2, and give every stat card bg-white, p-4, rounded-xl, shadow and border border-slate-200. Keep the ids and text.",
    starter: `<main id="dash">
  <header id="topbar">
    <h1 id="heading">Study dashboard</h1>
    <span id="status">On track</span>
  </header>
  <section id="stats">
    <article id="wide" class="stat">This week: 6 lessons finished, 2 to go</article>
    <article class="stat">Streak: 9 days</article>
    <article class="stat">Labs passed: 14</article>
    <article class="stat">Next: Databases</article>
  </section>
</main>`,
    solution: `<main id="dash" class="max-w-xl bg-slate-50 p-4 sm:p-6">
  <header id="topbar" class="flex items-center justify-between gap-4">
    <h1 id="heading" class="text-2xl font-bold text-slate-900">Study dashboard</h1>
    <span id="status" class="bg-emerald-100 text-emerald-700 text-sm font-semibold px-3 py-1 rounded-full">On track</span>
  </header>
  <section id="stats" class="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
    <article id="wide" class="stat md:col-span-2 bg-white p-4 rounded-xl shadow border border-slate-200">This week: 6 lessons finished, 2 to go</article>
    <article class="stat bg-white p-4 rounded-xl shadow border border-slate-200">Streak: 9 days</article>
    <article class="stat bg-white p-4 rounded-xl shadow border border-slate-200">Labs passed: 14</article>
    <article class="stat bg-white p-4 rounded-xl shadow border border-slate-200">Next: Databases</article>
  </section>
</main>`,
    hints: [
      "justify-between puts the first child at the start and the last at the end, with the gap in the middle.",
      "The wide card only spans two columns from md up, so on a phone every card is full width.",
    ],
    tests: [
      {
        name: "header spreads title and status to opposite ends",
        hidden: false,
        width: 900,
        script: `
          assert(style('#topbar', 'display') === 'flex', 'topbar should be flex, got ' + style('#topbar', 'display'));
          assert(style('#topbar', 'justifyContent') === 'space-between', 'topbar should justify-between, got ' + style('#topbar', 'justifyContent'));
          assert(style('#topbar', 'alignItems') === 'center', 'topbar should items-center, got ' + style('#topbar', 'alignItems'));
          const dash = rect('#dash');
          const status = rect('#status');
          assert(dash.right - status.right < 40, 'status badge should sit near the right edge of the dashboard');
          assert(style('#status', 'backgroundColor').includes('209, 250, 229'), 'status background should be emerald-100, got ' + style('#status', 'backgroundColor'));
          assert(style('#status', 'color').includes('4, 120, 87'), 'status text should be emerald-700, got ' + style('#status', 'color'));
        `,
      },
      {
        name: "phone width stacks the stat cards",
        hidden: false,
        width: 480,
        script: `
          const cols = style('#stats', 'gridTemplateColumns').split(' ').filter(Boolean);
          assert(cols.length === 1, 'at 480px expected 1 column, got ' + style('#stats', 'gridTemplateColumns'));
          assert(style('#dash', 'paddingTop') === '16px', 'dashboard padding should be p-4 (16px) on a phone, got ' + style('#dash', 'paddingTop'));
          const cards = $$('.stat');
          assert(cards.length === 4, 'expected four stat cards, found ' + cards.length);
          assert(cards[1].getBoundingClientRect().top > cards[0].getBoundingClientRect().bottom - 1, 'stat cards should stack on a phone');
        `,
      },
      {
        name: "tablet width pairs the stat cards",
        hidden: false,
        width: 700,
        script: `
          const cols = style('#stats', 'gridTemplateColumns').split(' ').filter(Boolean);
          assert(cols.length === 2, 'at 700px expected 2 columns (sm:grid-cols-2), got ' + style('#stats', 'gridTemplateColumns'));
          assert(style('#dash', 'paddingTop') === '24px', 'dashboard padding should grow to sm:p-6 (24px), got ' + style('#dash', 'paddingTop'));
        `,
      },
      {
        name: "desktop width uses three columns with a wide lead card",
        hidden: true,
        width: 960,
        script: `
          const cols = style('#stats', 'gridTemplateColumns').split(' ').filter(Boolean);
          assert(cols.length === 3, 'at 960px expected 3 columns (md:grid-cols-3), got ' + style('#stats', 'gridTemplateColumns'));
          assert(hasClass('#wide', 'md:col-span-2'), 'wide card should carry md:col-span-2');
          const cards = $$('.stat');
          const wide = cards[0].getBoundingClientRect();
          const streak = cards[1].getBoundingClientRect();
          assert(wide.width > streak.width * 1.7, 'wide card should span roughly two columns on desktop');
          assert(Math.abs(wide.top - streak.top) < 2, 'wide card and streak card should share the first row');
          assert(style('#dash', 'maxWidth') === '576px', 'dashboard max-width should be 576px (max-w-xl), got ' + style('#dash', 'maxWidth'));
          assert(style('#heading', 'fontSize') === '24px', 'heading should be text-2xl (24px), got ' + style('#heading', 'fontSize'));
        `,
      },
    ],
  },
];
