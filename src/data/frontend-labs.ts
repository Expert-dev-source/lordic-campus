export type FrontendLab={id:string;title:string;lesson:string;html:string;css:string;task:string;criteria:string[]};
export const FRONTEND_LABS:FrontendLab[]=[
  {
    "id": "semantic",
    "title": "Semantic HTML",
    "lesson": "Build a student profile page with meaningful landmarks, headings and links. Use HTML to communicate structure before styling it.",
    "html": "<main>\n  <h1>Student profile</h1>\n  <p>I am learning software engineering.</p>\n</main>",
    "css": "body { font-family: system-ui; padding: 24px; }",
    "task": "Use a header, main and footer; add a descriptive heading and a list of skills.",
    "criteria": [
      "One descriptive h1 and appropriate subheadings",
      "Landmarks describe the page structure",
      "Links have meaningful text"
    ]
  },
  {
    "id": "box",
    "title": "Box model and layout",
    "lesson": "Padding separates content from its border; margin separates elements. border-box includes padding and border in declared dimensions.",
    "html": "<main class=\"card\">\n  <h1>Course card</h1>\n  <p>Database fundamentals</p>\n</main>",
    "css": "* { box-sizing: border-box; }\nbody { font-family: system-ui; padding: 16px; }\n.card { border: 1px solid #ddd; padding: 20px; max-width: 440px; margin: auto; }",
    "task": "Create two visually consistent course cards with predictable spacing.",
    "criteria": [
      "Cards use consistent padding",
      "No horizontal overflow on narrow screens",
      "Text remains legible"
    ]
  },
  {
    "id": "flex",
    "title": "Flexbox navigation",
    "lesson": "Flexbox distributes space along one axis. flex-wrap allows elements to move to a new line when needed.",
    "html": "<nav aria-label=\"Main\">\n  <a href=\"#home\">Home</a>\n  <a href=\"#courses\">Courses</a>\n  <a href=\"#profile\">Profile</a>\n</nav>",
    "css": "body { font-family: system-ui; }\nnav { display: flex; gap: 12px; flex-wrap: wrap; padding: 16px; }\na { color: #174a80; }",
    "task": "Build a flexible navigation bar with a clear keyboard focus indicator.",
    "criteria": [
      "Items wrap at narrow widths",
      "Navigation has an accessible label",
      "Keyboard focus is visible"
    ]
  },
  {
    "id": "grid",
    "title": "Responsive CSS grid",
    "lesson": "Grid arranges two-dimensional content. repeat(auto-fit, minmax(...)) can create responsive columns without device-specific widths.",
    "html": "<main>\n  <h1>My courses</h1>\n  <div class=\"grid\">\n    <article>Python</article>\n    <article>SQL</article>\n    <article>Web</article>\n  </div>\n</main>",
    "css": "body { font-family: system-ui; margin: 16px; }\n.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr)); gap: 12px; }\narticle { padding: 20px; border: 1px solid #ddd; border-radius: 12px; }",
    "task": "Create six course cards and test the layout at phone, tablet and desktop widths.",
    "criteria": [
      "Cards adapt to all three widths",
      "No clipped or overlapping content",
      "Content order remains meaningful"
    ]
  },
  {
    "id": "forms",
    "title": "Accessible forms",
    "lesson": "Associate every input with a label. Use appropriate input types, fieldsets and legends where needed. The preview does not submit forms to any server.",
    "html": "<main>\n  <h1>Join a study group</h1>\n  <form>\n    <label for=\"email\">Email</label>\n    <input id=\"email\" type=\"email\" required>\n    <button>Join</button>\n  </form>\n</main>",
    "css": "body { font-family: system-ui; padding: 16px; }\nform { display: grid; gap: 10px; max-width: 360px; }\ninput, button { font: inherit; padding: 10px; }\n:focus-visible { outline: 3px solid #225ea8; }",
    "task": "Add a name field and a labelled course selector. Check keyboard navigation and native validation visually.",
    "criteria": [
      "All fields have explicit labels",
      "Input types match their purpose",
      "Focus indicators are clear"
    ]
  },
  {
    "id": "responsive",
    "title": "Responsive dashboard",
    "lesson": "Design mobile-first. Enhance the layout for larger viewports using media queries. Avoid setting a fixed page width.",
    "html": "<main>\n  <h1>Study dashboard</h1>\n  <div class=\"layout\"><section><h2>Next lesson</h2><p>HTML basics</p></section><aside><h2>Today</h2><p>30 minutes</p></aside></div>\n</main>",
    "css": "body { font-family: system-ui; margin: 16px; }\n.layout { display: grid; gap: 16px; }\nsection, aside { padding: 16px; background: #eef2f6; border-radius: 12px; }\n@media (min-width: 640px) { .layout { grid-template-columns: 2fr 1fr; } }",
    "task": "Build a study dashboard with three summary cards and a lesson area that adapts to screen size.",
    "criteria": [
      "Single-column phone layout",
      "Larger screens use space effectively",
      "Text and controls do not overflow"
    ]
  },
  {
    "id": "capstone",
    "title": "Frontend portfolio capstone",
    "lesson": "Combine semantic structure, responsive layout, accessible controls and a coherent visual hierarchy. Document your design decisions and limitations.",
    "html": "<main>\n  <h1>My engineering portfolio</h1>\n  <section><h2>Projects</h2><p>Describe a project and its outcome.</p></section>\n</main>",
    "css": "body { font-family: system-ui; max-width: 960px; margin: auto; padding: 20px; line-height: 1.6; }\nsection { border-top: 1px solid #ddd; }",
    "task": "Build a portfolio with an introduction, three project cards, skills and contact information using fictional data. Use the JavaScript lab to practise interactive logic separately.",
    "criteria": [
      "Semantic structure and keyboard navigation",
      "Responsive layout at all preview sizes",
      "Projects explain problem, solution and evidence"
    ]
  }
];
