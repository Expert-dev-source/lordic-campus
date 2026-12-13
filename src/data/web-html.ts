import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const HTML_LESSONS: AcademicLesson[] = [
  {
    "id": "html-1",
    "courseId": "html",
    "module": 1,
    "title": "Document structure and your first page",
    "outcome": "Build a complete, valid HTML page and explain what each part of the document skeleton does.",
    "minutes": 50,
    "lesson": "Every web page starts as an HTML document with the same skeleton: a doctype, an html element, a head for information about the page, and a body for what visitors see. Elements are written with opening and closing tags, and they nest inside one another like boxes inside boxes.",
    "example": "A first page for a departmental notice board needs only the skeleton, a title in the head, and one heading and paragraph in the body.",
    "task": "In the Campus IDE, create index.html with the full skeleton, a title with your name, one heading, and two sentences about what you are studying. Open the preview and check the browser tab shows your title.",
    "questions": [
      {
        "prompt": "What does <!DOCTYPE html> tell the browser?",
        "options": [
          "The page uses the latest HTML standard",
          "The page is written in JavaScript",
          "The page must load from a server",
          "The page has no errors"
        ],
        "answer": 0,
        "why": "The doctype declares the document type so the browser renders the page in standards mode instead of guessing."
      },
      {
        "prompt": "Where does the visible content of a page belong?",
        "options": [
          "Inside the head element",
          "Inside the body element",
          "Inside the title element",
          "After the closing html tag"
        ],
        "answer": 1,
        "why": "The head holds information about the page. Everything visitors read or click goes in the body."
      },
      {
        "prompt": "Which line is correctly nested?",
        "options": [
          "<p><strong>Hello</p></strong>",
          "<p><strong>Hello</strong></p>",
          "<strong><p>Hello</strong></p>",
          "<p>Hello<strong></p>"
        ],
        "answer": 1,
        "why": "Elements must close in the reverse order they opened, like closing the innermost box first."
      }
    ],
    "terms": [
      "Element",
      "Tag",
      "Doctype",
      "Head",
      "Body",
      "Nesting"
    ]
  },
  {
    "id": "html-2",
    "courseId": "html",
    "module": 2,
    "title": "Text: headings, paragraphs and lists",
    "outcome": "Structure written content with headings in order, paragraphs, emphasis, quotations and the three kinds of list.",
    "minutes": 50,
    "lesson": "Headings h1 to h6 form an outline of your page, paragraphs hold blocks of text, and lists group related items. Ordered lists show sequence, unordered lists show a set, and description lists pair terms with explanations. Choosing the right element describes meaning, not just appearance.",
    "example": "A course outline page uses one h1 for the course name, h2 for each topic area, paragraphs for explanations, and an ordered list for the steps of registration.",
    "task": "In the Campus IDE, write a page about your department: one h1, two h2 sections with a paragraph each, an unordered list of courses you take, and an ordered list of steps to register for them.",
    "questions": [
      {
        "prompt": "How many h1 headings should a normal page have?",
        "options": [
          "As many as look good",
          "One, for the main topic",
          "At least three",
          "None, h2 is enough"
        ],
        "answer": 1,
        "why": "One h1 names the page topic. Lower headings divide it into sections, like chapters in a book."
      },
      {
        "prompt": "Which list fits the steps for cooking jollof rice?",
        "options": [
          "Unordered list",
          "Description list",
          "Ordered list",
          "No list, use headings"
        ],
        "answer": 2,
        "why": "Steps happen in sequence, so an ordered list numbers them and keeps the order meaningful."
      },
      {
        "prompt": "What is wrong with jumping from h1 straight to h4?",
        "options": [
          "Nothing, sizes are free",
          "It breaks the document outline for readers and assistive tools",
          "h4 is not a real element",
          "The page will not load"
        ],
        "answer": 1,
        "why": "Heading levels show structure. Skipping levels makes the outline confusing, especially for screen reader users."
      }
    ],
    "terms": [
      "Heading",
      "Paragraph",
      "Ordered list",
      "Unordered list",
      "Description list",
      "Emphasis"
    ]
  },
  {
    "id": "html-3",
    "courseId": "html",
    "module": 3,
    "title": "Links and images",
    "outcome": "Connect pages with descriptive links and add images with correct paths and useful alternative text.",
    "minutes": 55,
    "lesson": "Links use the a element with an href address, and images use the img element with src and alt attributes. Addresses can be absolute, pointing anywhere on the web, or relative, pointing to files near your page. Good link text describes the destination, and alt text describes the image for people who cannot see it.",
    "example": "A class page links to the school portal with the text 'Student portal' and shows a photo of the lecture hall with alt text describing the hall.",
    "task": "In the Campus IDE, build a page linking to three useful sites for students, with descriptive link text, and add one image with alt text. Test every link in the preview.",
    "questions": [
      {
        "prompt": "Which attribute gives a link its destination?",
        "options": [
          "src",
          "href",
          "alt",
          "link"
        ],
        "answer": 1,
        "why": "The a element uses href for the address. src belongs to img and other embedded content."
      },
      {
        "prompt": "What is the best link text for a link to exam results?",
        "options": [
          "Click here",
          "Here",
          "Check your exam results",
          "www.example.com/results"
        ],
        "answer": 2,
        "why": "Descriptive text tells every reader, including screen reader users listing links, where the link goes."
      },
      {
        "prompt": "Why does every meaningful image need alt text?",
        "options": [
          "It makes the image load faster",
          "It describes the image when it cannot be seen or fails to load",
          "It is the image file name",
          "It adds a caption under the image"
        ],
        "answer": 1,
        "why": "Alt text is read by screen readers and shown if the image fails, for example on a slow connection."
      }
    ],
    "terms": [
      "Anchor",
      "href",
      "Relative path",
      "Absolute URL",
      "Alt text",
      "Figure"
    ]
  },
  {
    "id": "html-4",
    "courseId": "html",
    "module": 4,
    "title": "Tables for data",
    "outcome": "Present rows and columns of data with table, caption, header cells and scope, and know when not to use a table.",
    "minutes": 50,
    "lesson": "Tables organise data that belongs in rows and columns, like timetables and fee breakdowns. A caption names the table, th cells label columns and rows, and the scope attribute connects each header to its cells. Tables are for data only, never for laying out a page.",
    "example": "A lecture timetable lists days as rows and times as columns, with header cells so a screen reader can announce which day and time each lecture belongs to.",
    "task": "In the Campus IDE, build a table of your weekly lectures with a caption, column headers for day, course and venue, and at least four rows. Check it in the preview.",
    "questions": [
      {
        "prompt": "What does a th element do that td does not?",
        "options": [
          "Makes text bigger only",
          "Labels a row or column as a header",
          "Merges two cells",
          "Adds a border"
        ],
        "answer": 1,
        "why": "th marks a header cell. Assistive tools use it to announce what each data cell belongs to."
      },
      {
        "prompt": "Which content belongs in a table?",
        "options": [
          "A navigation menu",
          "A photo gallery layout",
          "A fee breakdown with items and amounts",
          "Two paragraphs side by side"
        ],
        "answer": 2,
        "why": "Tables suit data with rows and columns. Layout is a CSS job in the next subject."
      },
      {
        "prompt": "What is the caption element for?",
        "options": [
          "A title describing the table",
          "A footnote under the table",
          "The first data row",
          "Styling the borders"
        ],
        "answer": 0,
        "why": "Caption names the table so readers know what the data shows before reading the cells."
      }
    ],
    "terms": [
      "Table",
      "Row",
      "Header cell",
      "Data cell",
      "Caption",
      "Scope"
    ]
  },
  {
    "id": "html-5",
    "courseId": "html",
    "module": 5,
    "title": "Forms and inputs",
    "outcome": "Collect information with labelled inputs, choices, text areas and buttons, using the right input type for each answer.",
    "minutes": 60,
    "lesson": "Forms let visitors send information: signing up, searching, or contacting you. Each input needs a label connected by id, and the type attribute chooses the control, from email and password to radio buttons and checkboxes. Built-in types give free validation and better phone keyboards.",
    "example": "A departmental contact form asks for name, email, level and a message, each with a visible label, and a submit button that sends the form.",
    "task": "In the Campus IDE, build a club sign-up form with name, email, a level select, interest checkboxes and a submit button. Click each label and confirm it focuses its field.",
    "questions": [
      {
        "prompt": "How is a label connected to its input?",
        "options": [
          "By placing them near each other",
          "The label for attribute matches the input id",
          "By using the same class",
          "Labels connect automatically"
        ],
        "answer": 1,
        "why": "Matching for and id links them, so clicking the label focuses the field and screen readers announce the label."
      },
      {
        "prompt": "Which input type suits choosing exactly one level from 100 to 500?",
        "options": [
          "Checkboxes",
          "Radio buttons with one shared name",
          "A password field",
          "A submit button"
        ],
        "answer": 1,
        "why": "Radio buttons sharing a name allow only one choice, which fits picking a single level."
      },
      {
        "prompt": "What does type=\"email\" give you for free?",
        "options": [
          "A sent email",
          "Basic format checking and an email keyboard on phones",
          "Spam protection",
          "A stored address"
        ],
        "answer": 1,
        "why": "The browser checks the address shape and phones show an email friendly keyboard."
      }
    ],
    "terms": [
      "Form",
      "Label",
      "Input type",
      "Radio button",
      "Checkbox",
      "Select"
    ]
  },
  {
    "id": "html-6",
    "courseId": "html",
    "module": 6,
    "title": "Semantic elements and page regions",
    "outcome": "Divide a page into header, navigation, main, sections, articles, aside and footer so structure carries meaning.",
    "minutes": 50,
    "lesson": "Semantic elements name the regions of a page: header for the introduction, nav for navigation links, main for the unique content, section and article for grouped content, aside for related extras, and footer for closing information. Meaningful regions help screen readers, search engines and other developers.",
    "example": "A department homepage has a header with the department name, a nav of links, a main with news articles and a section on courses, an aside with quick links, and a footer with contact details.",
    "task": "In the Campus IDE, rebuild an earlier page using header, nav, main, section, article, aside and footer. Keep one main and check the heading outline still makes sense.",
    "questions": [
      {
        "prompt": "How many main elements should a page have?",
        "options": [
          "One",
          "One per section",
          "At least two",
          "As many as needed"
        ],
        "answer": 0,
        "why": "Main holds the unique content of the page, so there is exactly one visible main per page."
      },
      {
        "prompt": "What belongs in a nav element?",
        "options": [
          "Every link on the page",
          "Major navigation links",
          "Only footer links",
          "Links inside paragraphs"
        ],
        "answer": 1,
        "why": "Nav is for major navigation blocks, such as the main menu, not every link that appears."
      },
      {
        "prompt": "When is article the right choice?",
        "options": [
          "For any box on the page",
          "For self-contained content like a news post",
          "For the page footer",
          "For styling columns"
        ],
        "answer": 1,
        "why": "An article should make sense on its own if lifted out of the page, like a blog post or news story."
      }
    ],
    "terms": [
      "Semantic",
      "Header",
      "Nav",
      "Main",
      "Section",
      "Article"
    ]
  },
  {
    "id": "html-7",
    "courseId": "html",
    "module": 7,
    "title": "Accessibility: alt text, labels, headings and keyboard",
    "outcome": "Make pages usable by everyone with descriptive text, connected labels, a sound heading outline and full keyboard access.",
    "minutes": 55,
    "lesson": "Accessibility means people using screen readers, keyboards, magnification or slow connections can still use your page. Most of it comes from habits you already know: real headings in order, alt text on images, labels on fields, descriptive links, and controls that work without a mouse.",
    "example": "A registration page passes a keyboard test when pressing Tab moves through every link and field in a sensible order, with a visible focus outline showing where you are.",
    "task": "In the Campus IDE, take an earlier page and test it with the keyboard only: Tab through links and fields, check the focus is visible, then fix alt text, labels and heading order where needed.",
    "questions": [
      {
        "prompt": "What should alt text do for a chart image?",
        "options": [
          "Say 'chart'",
          "Pass on the information the chart shows",
          "Repeat the file name",
          "Stay empty always"
        ],
        "answer": 1,
        "why": "Alt text replaces the image meaning. For a chart, summarise the message or key figures."
      },
      {
        "prompt": "A keyboard user presses Tab and cannot tell where they are. What is missing?",
        "options": [
          "A mouse",
          "A visible focus indicator",
          "More links",
          "A bigger screen"
        ],
        "answer": 1,
        "why": "The focus outline shows the current control. Removing it without a replacement strands keyboard users."
      },
      {
        "prompt": "Which heading order is accessible?",
        "options": [
          "h1, h3, h2, h5",
          "h2, h1, h2",
          "h1, h2, h3, h2",
          "h1, h1, h1"
        ],
        "answer": 2,
        "why": "Levels step down and back up without skipping, forming a clear outline."
      }
    ],
    "terms": [
      "Accessibility",
      "Screen reader",
      "Alt text",
      "Focus",
      "Keyboard",
      "Skip link"
    ]
  },
  {
    "id": "html-8",
    "courseId": "html",
    "module": 8,
    "title": "Media: audio, video and embeds",
    "outcome": "Add audio and video with controls, fallback text and captions, and embed external content safely and sparingly.",
    "minutes": 55,
    "lesson": "The audio and video elements play media directly in the browser with built-in controls. Source elements offer file formats, track elements add captions, and fallback text covers old browsers. Embeds such as maps and videos from other sites use iframe, which needs a title and restraint.",
    "example": "A lecture page embeds a recorded class with controls and captions, plus an audio version for students on low data who only need to listen.",
    "task": "In the Campus IDE, add a video or audio element with controls, a source, fallback text and a captions track placeholder. Check the controls work in the preview.",
    "questions": [
      {
        "prompt": "Which attribute shows play and pause controls?",
        "options": [
          "autoplay",
          "controls",
          "loop",
          "muted"
        ],
        "answer": 1,
        "why": "The controls attribute gives the built-in player controls. Without it, users may have no way to play."
      },
      {
        "prompt": "Why offer an audio version of a lecture video?",
        "options": [
          "Audio is always better",
          "It uses far less data for students who only need to listen",
          "Video cannot have captions",
          "Browsers block video"
        ],
        "answer": 1,
        "why": "Audio files are much smaller, which matters where data is costly or the network is slow."
      },
      {
        "prompt": "What must every iframe embed have for accessibility?",
        "options": [
          "A border",
          "A title describing the embedded content",
          "Autoplay",
          "A fixed height only"
        ],
        "answer": 1,
        "why": "The title tells screen reader users what the frame contains before they enter it."
      }
    ],
    "terms": [
      "Audio",
      "Video",
      "Source",
      "Captions",
      "Track",
      "Iframe"
    ]
  },
  {
    "id": "html-9",
    "courseId": "html",
    "module": 9,
    "title": "Metadata, head, SEO and social sharing",
    "outcome": "Write titles, descriptions and social tags that help search engines and shared links present your page accurately.",
    "minutes": 50,
    "lesson": "The head carries metadata: the title, a description for search results, viewport settings for phones, and Open Graph tags that control how shared links look. Good metadata is honest and specific, describing the actual page in words a student would search for.",
    "example": "A department page titled 'Software Engineering Department' with a clear description appears in search results and WhatsApp shares with the right name, summary and image.",
    "task": "In the Campus IDE, write a full head for your portfolio page: title, charset, viewport, description and Open Graph tags. Check the tab title in the preview.",
    "questions": [
      {
        "prompt": "Where does the meta description usually appear?",
        "options": [
          "On the page under the heading",
          "In search results under the title",
          "In the browser tab",
          "In the page footer"
        ],
        "answer": 1,
        "why": "Search engines often show the description as the summary under your title in results."
      },
      {
        "prompt": "What does the viewport meta tag do?",
        "options": [
          "Zooms the page for desktop",
          "Makes the page fit phone screens properly",
          "Loads images faster",
          "Sets the page language"
        ],
        "answer": 1,
        "why": "Viewport tells mobile browsers to match the device width instead of shrinking a desktop layout."
      },
      {
        "prompt": "Which tags control how a shared link looks on social apps?",
        "options": [
          "Heading tags",
          "Open Graph meta tags",
          "Table tags",
          "Form tags"
        ],
        "answer": 1,
        "why": "og:title, og:description and og:image shape the preview card when a link is shared."
      }
    ],
    "terms": [
      "Metadata",
      "Title",
      "Description",
      "Viewport",
      "Open Graph",
      "Favicon"
    ]
  },
  {
    "id": "html-10",
    "courseId": "html",
    "module": 10,
    "title": "Validation and debugging HTML",
    "outcome": "Find and fix HTML errors with validators, browser tools and a calm, systematic checking routine.",
    "minutes": 50,
    "lesson": "Browsers forgive errors by guessing, which hides mistakes until they break layout or accessibility. Validation checks your code against the HTML standard and lists problems with line numbers. Combined with browser developer tools and careful reading, it turns debugging from guesswork into a routine.",
    "example": "A page where a missing closing tag pulls the footer inside the main section is found by validating, which reports the unclosed element and its line.",
    "task": "In the Campus IDE, deliberately break a page three ways: remove a closing tag, misspell an element, and duplicate an id. Find each error, fix it, and note the symptoms.",
    "questions": [
      {
        "prompt": "Why validate if the page looks fine in your browser?",
        "options": [
          "Validators make pages faster",
          "Browsers guess at errors, and guesses differ across browsers and assistive tools",
          "Validation is required to publish",
          "It adds styling"
        ],
        "answer": 1,
        "why": "A page can look fine while its structure is wrong. Validation exposes errors browsers silently patch over."
      },
      {
        "prompt": "Two elements share id=\"menu\". What is the problem?",
        "options": [
          "Nothing, ids can repeat",
          "Ids must be unique; links and labels may target the wrong element",
          "The page loads twice",
          "CSS stops working"
        ],
        "answer": 1,
        "why": "An id identifies one element. Duplicates break fragment links, labels and scripts that look it up."
      },
      {
        "prompt": "What is the best first step when a page layout breaks after an edit?",
        "options": [
          "Rewrite the whole page",
          "Check the last change and validate the file",
          "Add more div elements",
          "Change the browser"
        ],
        "answer": 1,
        "why": "Recent changes are the usual cause. Validate and inspect before rewriting anything."
      }
    ],
    "terms": [
      "Validation",
      "Validator",
      "Developer tools",
      "Unclosed tag",
      "Duplicate id",
      "Debugging"
    ]
  },
  {
    "id": "html-11",
    "courseId": "html",
    "module": 11,
    "title": "Multi-page sites and navigation",
    "outcome": "Organise several pages into one site with consistent navigation, sensible file names and working relative links.",
    "minutes": 55,
    "lesson": "A website is a set of linked pages sharing navigation, structure and naming habits. An index.html home page, clear file names, relative links between pages, and a repeated header and footer make a site feel like one place instead of loose files.",
    "example": "A department site has index, courses, staff and contact pages. Every page carries the same nav, with the current page marked, and all links are relative so the folder can move as one.",
    "task": "In the Campus IDE, build a three-page site about a club: index, events and contact. Repeat the same header and nav on each page and test every link both ways.",
    "questions": [
      {
        "prompt": "What is index.html?",
        "options": [
          "A list of all files",
          "The default home page of a folder",
          "A search page",
          "A backup file"
        ],
        "answer": 1,
        "why": "Servers and browsers treat index.html as the home page of its folder."
      },
      {
        "prompt": "Why use relative links between your own pages?",
        "options": [
          "They are shorter to type only",
          "They keep working when the site folder moves or is hosted",
          "Absolute links are banned",
          "They load faster"
        ],
        "answer": 1,
        "why": "Relative paths describe where files sit beside each other, so the whole site stays linked anywhere."
      },
      {
        "prompt": "How should the current page appear in the nav?",
        "options": [
          "Removed from the menu",
          "Marked, for example with aria-current, so users know where they are",
          "Made much bigger",
          "Linked twice"
        ],
        "answer": 1,
        "why": "Marking the current page, including aria-current for assistive tools, orients every visitor."
      }
    ],
    "terms": [
      "Site structure",
      "Index page",
      "Relative link",
      "Navigation",
      "Breadcrumb",
      "Sitemap"
    ]
  },
  {
    "id": "html-12",
    "courseId": "html",
    "module": 12,
    "title": "Project: build a student portfolio page",
    "outcome": "Combine structure, text, links, images, tables, forms, semantics, accessibility and metadata into one portfolio page.",
    "minutes": 60,
    "lesson": "The project brings the subject together: a personal portfolio page with a complete head, semantic regions, an about section, a skills list, a projects section with images and links, a small table or form, and a footer. It is the page you will style with CSS and animate with JavaScript in the next subjects.",
    "example": "Emeka portfolio page introduces him, lists his skills, shows two projects with screenshots and links, and ends with a contact form, all validated and keyboard friendly.",
    "task": "Build your portfolio in the Campus IDE using the project checklist in this lesson. Validate it, test it by keyboard, and share the preview with a classmate for feedback.",
    "questions": [
      {
        "prompt": "What should the portfolio h1 contain?",
        "options": [
          "The word Portfolio",
          "Your name and role",
          "A list of skills",
          "The school name only"
        ],
        "answer": 1,
        "why": "Your name and role tell every visitor and search engine whose page this is."
      },
      {
        "prompt": "A project screenshot needs what, besides the image?",
        "options": [
          "A border",
          "Alt text and a link or description of the project",
          "Autoplay",
          "A table around it"
        ],
        "answer": 1,
        "why": "Alt text describes the screenshot, and a link or description explains the work itself."
      },
      {
        "prompt": "Before calling the project done, you should:",
        "options": [
          "Add more animations",
          "Validate the HTML and test by keyboard",
          "Remove the footer",
          "Rename every file"
        ],
        "answer": 1,
        "why": "Validation and a keyboard pass catch the errors browsers hide, completing the subject habits."
      }
    ],
    "terms": [
      "Portfolio",
      "Project",
      "Checklist",
      "Validation",
      "Accessibility",
      "Metadata"
    ]
  }
];

export const HTML_DEEP: Record<string, DeepLesson> = {
  "html-1": {
    "prerequisites": [
      "You can open the Campus IDE and type in a file.",
      "No earlier web knowledge is needed."
    ],
    "sections": [
      {
        "heading": "What HTML actually is",
        "explanation": "HTML, short for HyperText Markup Language, describes page structure and meaning: this is a heading, that is a paragraph, this is a link. It is not a programming language, so it has no calculations. Browsers build the page from it. CSS styles it and JavaScript adds behaviour, in the next two subjects.",
        "checkpoint": "A classmate says HTML makes a page beautiful. What is HTML responsible for, and which subject handles beauty?"
      },
      {
        "heading": "The document skeleton",
        "explanation": "Every page starts with the same skeleton. The doctype comes first, then html wraps everything. Inside, head holds information about the page, such as its title, and body holds everything visitors see. The lang attribute names the page language.",
        "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Adaeze - Software Engineering</title>\n</head>\n<body>\n  <h1>Hello, I am Adaeze</h1>\n  <p>I study Software Engineering.</p>\n</body>\n</html>",
        "output": "The browser tab shows 'Adaeze - Software Engineering'. The page shows one large heading and one sentence below it."
      },
      {
        "heading": "Tags, elements and nesting",
        "explanation": "Most elements have an opening tag, content, and a closing tag with a slash: <p>text</p>. Void elements like meta and br have no closing tag. Elements nest inside other elements and must close in reverse order, innermost first, or the browser has to guess.",
        "checkpoint": "In <p>Welcome <strong>home</strong></p>, which element nests inside which, and why does strong close first?"
      },
      {
        "heading": "Attributes add information",
        "explanation": "Attributes sit inside the opening tag and add extra information as name and value pairs, such as lang=\"en\" or charset=\"utf-8\". The charset declaration matters in Nigeria: utf-8 lets the page show characters like the naira sign and accented names correctly instead of strange symbols. Always quote attribute values with double quotes so the browser reads them exactly.",
        "code": "<meta charset=\"utf-8\">\n<p lang=\"en\">Course fee: ₦50,000 per session.</p>"
      }
    ],
    "workedExamples": [
      {
        "title": "Build a first page for a hostel notice",
        "prompt": "Create a complete page announcing that water will be off in the hostel on Saturday morning.",
        "reasoning": [
          "Start from the skeleton so nothing essential is missing.",
          "Put a clear title in the head.",
          "Put the heading and details in the body."
        ],
        "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Hostel Water Notice</title>\n</head>\n<body>\n  <h1>Water Supply Notice</h1>\n  <p>Water will be off on Saturday from 6am to 10am for tank cleaning. Please store water on Friday night.</p>\n</body>\n</html>",
        "result": "A complete page with the notice visible and a meaningful tab title.",
        "whyItWorks": "The skeleton gives the browser the standard, encoding, title and visible content."
      },
      {
        "title": "Spot and fix: a broken skeleton",
        "prompt": "A student page has its heading in the head and no title. Find the mistakes and fix them.",
        "reasoning": [
          "Check the order: doctype, html, head, then body.",
          "Visible content belongs in body, not head.",
          "Title and charset are missing, and p is never closed."
        ],
        "solution": "<!-- Broken version had h1 inside head, no title, unclosed p -->\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Class Timetable</title>\n</head>\n<body>\n  <h1>Class Timetable</h1>\n  <p>Lectures start at 8am on Monday.</p>\n</body>\n</html>",
        "result": "The heading displays, the tab shows 'Class Timetable', and all elements close.",
        "whyItWorks": "Browsers recover from errors by guessing. Correct structure removes the guessing."
      }
    ],
    "guided": [
      {
        "prompt": "Write a complete page for a suya stand: title 'Musa Suya Spot', heading 'Fresh Suya Every Evening', and a paragraph with location and opening time.",
        "hints": [
          "Copy the skeleton first, then fill in each part.",
          "The title goes in head, the heading and paragraph go in body.",
          "Close every element you open, innermost first."
        ],
        "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Musa Suya Spot</title>\n</head>\n<body>\n  <h1>Fresh Suya Every Evening</h1>\n  <p>Find us opposite the main gate. We open from 5pm to 11pm daily.</p>\n</body>\n</html>",
        "explanation": "The page follows the skeleton: doctype, html with lang, head with charset and title, body with heading and paragraph."
      }
    ],
    "misconceptions": [
      "HTML is not a programming language. It describes structure; CSS handles appearance, JavaScript behaviour.",
      "The title is not a page heading. It names the document for tabs, bookmarks and search results.",
      "A broken page displaying does not mean the code is correct. The browser is guessing."
    ],
    "transfer": "Open the Campus IDE frontend labs starter file. Name each part of the skeleton, then change the title and heading to your name and course.",
    "recap": [
      "Every page starts with <!DOCTYPE html> and an html element with a lang attribute.",
      "Head holds page information; body holds what visitors see.",
      "Elements nest like boxes and close in reverse order.",
      "Charset utf-8 keeps characters like ₦ correct."
    ],
    "practice": [
      {
        "prompt": "Write the skeleton of a page titled 'My Portfolio' with an empty body.",
        "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>My Portfolio</title>\n</head>\n<body>\n</body>\n</html>"
      },
      {
        "prompt": "Fix the nesting: a paragraph contains em around the word hard, but the paragraph closes before em does, in the sentence Study hard tonight.",
        "solution": "<p>Study <em>hard</em> tonight.</p> The em opened inside p, so it closes before p."
      },
      {
        "prompt": "Add a paragraph to a page saying your department and level.",
        "solution": "<p>I am in Software Engineering, 100 level.</p>"
      },
      {
        "prompt": "Why does charset belong early in the head?",
        "solution": "The browser needs it before reading content: <meta charset=\"utf-8\">."
      },
      {
        "prompt": "Write a page with a heading 'Exam Week' and a paragraph with one exam tip.",
        "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Exam Week</title>\n</head>\n<body>\n  <h1>Exam Week</h1>\n  <p>Revise a little every day instead of cramming overnight.</p>\n</body>\n</html>"
      }
    ]
  },
  "html-2": {
    "prerequisites": [
      "You can build the document skeleton from lesson 1.",
      "You know elements nest and close in reverse order."
    ],
    "sections": [
      {
        "heading": "Headings form an outline",
        "explanation": "Headings run from h1, the main topic, to h6. Use them like a contents list: one h1, h2 for major sections, h3 inside those. Never pick a level for its size. Size is a CSS job in the next subject; the level must describe structure.",
        "code": "<h1>Software Engineering</h1>\n<h2>100 Level Courses</h2>\n<h3>First Semester</h3>\n<p>Programming, mathematics and communication skills.</p>\n<h3>Second Semester</h3>\n<p>More programming and an introduction to databases.</p>",
        "checkpoint": "A page has h1 'Library', then h3 'Opening Hours'. What level should it be, and why?"
      },
      {
        "heading": "Paragraphs and inline meaning",
        "explanation": "Each block of text gets its own p element; blank lines in code create nothing. Inside text, strong marks importance and em marks emphasis. Use them for meaning, not decoration, because screen readers can announce them. The br element forces a line break, mainly for addresses.",
        "code": "<p>Registration closes on <strong>Friday</strong>.\nLate registration attracts a fee, so please\n<em>register early</em>.</p>\n<p>Department of Software Engineering<br>\nFaculty of Computing</p>"
      },
      {
        "heading": "Ordered and unordered lists",
        "explanation": "Use ul when order does not matter, such as courses, and ol when sequence matters, such as registration steps. Every item is an li, and lists can nest inside an li. The browser adds bullets or numbers, so never type your own.",
        "code": "<h2>Registration Steps</h2>\n<ol>\n  <li>Pay school fees on the portal.</li>\n  <li>Select your courses for the semester.</li>\n  <li>Print and sign the course form.</li>\n</ol>",
        "output": "A numbered list: 1. Pay school fees... 2. Select your courses... 3. Print and sign..."
      },
      {
        "heading": "Description lists and quotations",
        "explanation": "A description list, dl, pairs terms (dt) with descriptions (dd), suiting glossaries and course codes. For quotations, blockquote holds a longer quote and q a short inline one. These elements say what text is, not only how it looks.",
        "code": "<dl>\n  <dt>CSC 101</dt>\n  <dd>Introduction to Computer Science</dd>\n  <dt>MTH 101</dt>\n  <dd>Elementary Mathematics I</dd>\n</dl>\n<blockquote>\n  <p>Education is the most powerful weapon.</p>\n</blockquote>"
      }
    ],
    "workedExamples": [
      {
        "title": "Structure a department welcome page",
        "prompt": "Write body content welcoming new students, with courses and first-week steps.",
        "reasoning": [
          "One h1 names the page; h2 headings divide the sections.",
          "Courses have no sequence, so they go in a ul.",
          "First-week steps happen in order, so they go in an ol."
        ],
        "solution": "<h1>Welcome to Software Engineering</h1>\n<p>Congratulations on your admission. This page helps you settle in.</p>\n<h2>Your First Semester Courses</h2>\n<ul>\n  <li>Introduction to Programming</li>\n  <li>Elementary Mathematics</li>\n  <li>Use of English</li>\n</ul>\n<h2>Your First Week</h2>\n<ol>\n  <li>Collect your admission letter.</li>\n  <li>Pay acceptance and school fees.</li>\n  <li>Register your courses on the portal.</li>\n</ol>",
        "result": "One main heading, two sections, and the right list type for each group.",
        "whyItWorks": "Each element matches the content meaning, so it reads well visually and by screen reader."
      },
      {
        "title": "Spot and fix: fake headings and typed numbers",
        "prompt": "A student fakes a heading with strong and types list numbers. Rewrite it properly.",
        "reasoning": [
          "Big bold text is not a heading; use h2 so the outline is real.",
          "Typed numbers break when items change; ol numbers itself.",
          "Each item needs its own li element."
        ],
        "solution": "<!-- Before: <p><strong>Exam Rules</strong></p>\n     <p>1. Come early 2. Bring your ID card</p> -->\n<h2>Exam Rules</h2>\n<ol>\n  <li>Come early.</li>\n  <li>Bring your ID card.</li>\n  <li>Switch off your phone.</li>\n</ol>",
        "result": "A real heading and a list that renumbers itself when rules change.",
        "whyItWorks": "Semantic elements carry structure plain text cannot, so tools can navigate reliably."
      }
    ],
    "guided": [
      {
        "prompt": "Write a reading list page: h1 'My Reading List', a paragraph on why you read, and a list of three books, one title emphasised.",
        "hints": [
          "Start with the h1, then the paragraph, then the list.",
          "Each book is one li inside a single ul.",
          "Wrap the emphasised title in em inside its li."
        ],
        "solution": "<h1>My Reading List</h1>\n<p>Reading a little every day keeps my mind sharp for lectures.</p>\n<ul>\n  <li><em>Things Fall Apart</em> by Chinua Achebe</li>\n  <li>Introduction to Programming notes</li>\n  <li>A book on personal finance</li>\n</ul>",
        "explanation": "The heading names the page, and the unordered list groups books whose order does not matter."
      }
    ],
    "misconceptions": [
      "Headings are not chosen by size. Pick the outline level; CSS controls size.",
      "Pressing Enter in code starts no new paragraph. Only a new p element does.",
      "strong and em mark importance and emphasis, not just bold and italic."
    ],
    "transfer": "Read only the headings of a Campus IDE page, in order. If they summarise it like a contents list, the structure is right. Try the frontend labs text exercises too.",
    "recap": [
      "One h1 per page; h2 and h3 divide it in order.",
      "Each block of text gets its own p element.",
      "ul for sets, ol for sequences, dl for term pairs.",
      "strong and em mark meaning, not decoration."
    ],
    "practice": [
      {
        "prompt": "Write an h1 'Hostel Rules' and an unordered list of two rules.",
        "solution": "<h1>Hostel Rules</h1>\n<ul>\n  <li>Keep the corridor clean.</li>\n  <li>No loud music after 10pm.</li>\n</ul>"
      },
      {
        "prompt": "Mark the deadline as important in: Submit the assignment on Monday.",
        "solution": "<p>Submit the assignment on <strong>Monday</strong>.</p>"
      },
      {
        "prompt": "Write a description list pairing 'SIWES' with its meaning.",
        "solution": "<dl>\n  <dt>SIWES</dt>\n  <dd>Students Industrial Work Experience Scheme</dd>\n</dl>"
      },
      {
        "prompt": "Fix the outline: h1 'Library', h4 'Borrowing', h2 'Fines'.",
        "solution": "<h1>Library</h1>\n<h2>Borrowing</h2>\n<h2>Fines</h2>\nBoth are main sections, so both take h2."
      },
      {
        "prompt": "Nest a list: 'Fruits' with mango and orange inside a shopping list.",
        "solution": "<ul>\n  <li>Fruits\n    <ul>\n      <li>Mango</li>\n      <li>Orange</li>\n    </ul>\n  </li>\n  <li>Rice</li>\n</ul>"
      },
      {
        "prompt": "Write a short quotation with q inside a sentence.",
        "solution": "<p>Our lecturer always says <q>practice makes progress</q> before every test.</p>"
      }
    ]
  },
  "html-3": {
    "prerequisites": [
      "You can structure text with headings, paragraphs and lists.",
      "You know what attributes are."
    ],
    "sections": [
      {
        "heading": "The anchor element",
        "explanation": "A link is an a element: href holds the destination and the content is the clickable text. Links can point to other websites, your own pages, a section of the same page using a fragment like #timetable, or start an email with mailto:. Link text should describe the destination.",
        "code": "<p>Check your results on the\n<a href=\"https://portal.example.edu.ng\">student portal</a>.</p>\n<p>Questions? <a href=\"mailto:dept@example.edu.ng\">Email the department</a>.</p>\n<p><a href=\"#timetable\">Jump to the timetable</a></p>",
        "checkpoint": "Why is 'click here' poor link text, and what would you write for a link to a course outline PDF?"
      },
      {
        "heading": "Absolute and relative addresses",
        "explanation": "An absolute URL is a full address starting with https://, for other websites. A relative path points from the current file: about.html sits beside it, images/hall.jpg is in the images folder, ../index.html goes up one folder. Relative paths keep working when the site moves.",
        "code": "<a href=\"about.html\">About our department</a>\n<a href=\"courses/csc101.html\">CSC 101 outline</a>\n<a href=\"../index.html\">Back to home</a>"
      },
      {
        "heading": "Images with img and alt",
        "explanation": "The img element is a void element: it has no closing tag and no content. Its src attribute gives the image address and alt gives alternative text. Write alt that passes on the image meaning, such as 'Students writing an exam in the main hall', not 'image' or the file name. If an image is purely decorative, use empty alt=\"\" so screen readers skip it.",
        "code": "<img src=\"images/lecture-hall.jpg\"\n     alt=\"Students seated in the main lecture hall during a morning class\">",
        "output": "The photo appears on the page. If it fails to load on a slow network, the alt text shows in its place."
      },
      {
        "heading": "Figures, captions and image size",
        "explanation": "For a visible caption, wrap the image in figure with figcaption. Width and height tell the browser the image shape before loading, so the page does not jump on slow connections. Keep image files small: a huge phone photo slows everyone down.",
        "code": "<figure>\n  <img src=\"images/robotics-club.jpg\" width=\"640\" height=\"420\"\n       alt=\"Robotics club members testing a small line-following robot\">\n  <figcaption>The robotics club at the faculty exhibition.</figcaption>\n</figure>"
      }
    ],
    "workedExamples": [
      {
        "title": "Link a class resources page",
        "prompt": "Build a short list of links: the student portal, the library catalogue, and a page in the same folder called timetable.html.",
        "reasoning": [
          "External sites need absolute URLs starting with https://.",
          "Your own page uses a relative path, just the file name.",
          "Each link text names its destination clearly."
        ],
        "solution": "<h2>Student Resources</h2>\n<ul>\n  <li><a href=\"https://portal.example.edu.ng\">Student portal</a></li>\n  <li><a href=\"https://library.example.edu.ng\">Library catalogue</a></li>\n  <li><a href=\"timetable.html\">This semester timetable</a></li>\n</ul>",
        "result": "Three working links whose text alone tells a reader exactly where each one goes.",
        "whyItWorks": "Absolute addresses reach other sites, relative paths reach nearby files, and descriptive text serves every reader."
      },
      {
        "title": "Spot and fix: broken image and vague link",
        "prompt": "A page shows a broken image icon and a 'click here' link. The photo file is images/class-photo.jpg. Fix both.",
        "reasoning": [
          "The src path is missing the images folder, so the browser cannot find the file.",
          "The alt text 'pic' says nothing; describe the scene.",
          "Replace 'click here' with text naming the destination."
        ],
        "solution": "<!-- Before: <img src=\"class-photo.jpg\" alt=\"pic\">\n     <a href=\"results.html\">click here</a> -->\n<img src=\"images/class-photo.jpg\"\n     alt=\"100 level Software Engineering class group photo\">\n<p><a href=\"results.html\">See semester results</a></p>",
        "result": "The image loads from the correct folder, its alt describes it, and the link text names the results page.",
        "whyItWorks": "Most broken images are path mistakes. Checking the folder and file name fixes them faster than guessing."
      }
    ],
    "guided": [
      {
        "prompt": "Add a photo of your faculty building (images/faculty.jpg) with a caption, and a link to your department page (department.html) with descriptive text.",
        "hints": [
          "Wrap the img and figcaption together in figure.",
          "Alt text describes the building scene, the caption adds context.",
          "The department page is a relative path."
        ],
        "solution": "<figure>\n  <img src=\"images/faculty.jpg\"\n       alt=\"The Faculty of Computing building with students at the entrance\">\n  <figcaption>Faculty of Computing, main campus.</figcaption>\n</figure>\n<p>Learn more on the <a href=\"department.html\">department page</a>.</p>",
        "explanation": "The figure groups image and caption, the alt serves readers who cannot see the photo, and the link text describes its destination."
      }
    ],
    "misconceptions": [
      "Alt text is not a caption and not a file name. It replaces the image for people who cannot see it.",
      "A link does not need the full address as its text. Short descriptive words are clearer and easier to scan.",
      "Images are not stored inside the HTML file. The img element only points to the image file, so the path must be right."
    ],
    "transfer": "In the Campus IDE frontend labs, break one image src path on purpose. Notice what the alt text does, then repair it. You will use links and images in the lesson 12 portfolio.",
    "recap": [
      "Links use a with href; link text must describe the destination.",
      "Absolute URLs for other sites, relative paths for your own files.",
      "img needs src and meaningful alt; decorative images get empty alt.",
      "figure and figcaption pair an image with a visible caption."
    ],
    "practice": [
      {
        "prompt": "Write a link to https://www.google.com with good link text.",
        "solution": "<a href=\"https://www.google.com\">Search on Google</a>"
      },
      {
        "prompt": "Link to a file called fees.html in the same folder.",
        "solution": "<a href=\"fees.html\">School fees breakdown</a>"
      },
      {
        "prompt": "Add an image images/hostel.jpg with alt text.",
        "solution": "<img src=\"images/hostel.jpg\" alt=\"The front of the students hostel at sunset\">"
      },
      {
        "prompt": "Make an image clickable so it links to home.html.",
        "solution": "<a href=\"home.html\">\n  <img src=\"images/logo.png\" alt=\"Department home\">\n</a>"
      },
      {
        "prompt": "Write a mailto link for support@example.edu.ng.",
        "solution": "<a href=\"mailto:support@example.edu.ng\">Email student support</a>"
      }
    ]
  },
  "html-4": {
    "prerequisites": [
      "You can structure text and add links and images.",
      "You understand nesting elements inside elements."
    ],
    "sections": [
      {
        "heading": "Rows and cells",
        "explanation": "A table is built row by row. The table element wraps everything, each tr is one row, th cells are headers, and td cells hold data. Every row should have the same number of cells, or the columns will not line up. Think of a school register: each row is one student, each column is one fact about that student.",
        "code": "<table>\n  <tr>\n    <th>Course</th>\n    <th>Units</th>\n    <th>Lecturer</th>\n  </tr>\n  <tr>\n    <td>Introduction to Programming</td>\n    <td>3</td>\n    <td>Dr Bello</td>\n  </tr>\n  <tr>\n    <td>Elementary Mathematics</td>\n    <td>3</td>\n    <td>Prof Adeyemi</td>\n  </tr>\n</table>",
        "checkpoint": "In the example, how many rows and columns does the table have, and which row is the header row?"
      },
      {
        "heading": "Caption and scope",
        "explanation": "The caption element goes first inside the table and titles the data, like 'First semester courses'. The scope attribute on th says whether the header labels its column (scope=\"col\") or its row (scope=\"row\"). With scope, a screen reader can announce 'Units: 3' instead of reading a bare number with no meaning.",
        "code": "<table>\n  <caption>First semester courses and units</caption>\n  <tr>\n    <th scope=\"col\">Course</th>\n    <th scope=\"col\">Units</th>\n  </tr>\n  <tr>\n    <th scope=\"row\">Programming</th>\n    <td>3</td>\n  </tr>\n</table>"
      },
      {
        "heading": "Grouping with thead, tbody and tfoot",
        "explanation": "Longer tables group rows into thead for the header rows, tbody for the main data, and tfoot for totals or summaries. Grouping helps browsers repeat headers when printing long tables and helps CSS style each part later. A fee table, for example, lists charges in tbody and the total in tfoot.",
        "code": "<table>\n  <caption>School fees breakdown</caption>\n  <thead>\n    <tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Tuition</td><td>₦80,000</td></tr>\n    <tr><td>Library</td><td>₦5,000</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><th scope=\"row\">Total</th><td>₦85,000</td></tr>\n  </tfoot>\n</table>",
        "output": "A fees table with a header row, two charge rows, and a total row separated at the bottom."
      },
      {
        "heading": "Spanning cells and table limits",
        "explanation": "Sometimes one cell must cover several columns or rows: colspan and rowspan stretch a cell across them, such as a 'Break' row across a whole timetable. Use spans sparingly, because complex tables are hard to follow. If your data needs many spans, consider whether a list or separate tables would be clearer. Never use tables to arrange page layout.",
        "code": "<tr>\n  <td colspan=\"3\">Lunch break: 1pm to 2pm</td>\n</tr>",
        "checkpoint": "Why is using a table to place a sidebar beside your text a bad idea, even if it looks fine?"
      }
    ],
    "workedExamples": [
      {
        "title": "Build a lecture timetable",
        "prompt": "Create a timetable with columns for day, course and venue, and two lecture rows.",
        "reasoning": [
          "Caption first, so readers know what the table shows.",
          "Header row uses th with scope=\"col\".",
          "Each lecture is one tr with three td cells."
        ],
        "solution": "<table>\n  <caption>Weekly lecture timetable</caption>\n  <tr>\n    <th scope=\"col\">Day</th>\n    <th scope=\"col\">Course</th>\n    <th scope=\"col\">Venue</th>\n  </tr>\n  <tr>\n    <td>Monday</td>\n    <td>Introduction to Programming</td>\n    <td>LT 1</td>\n  </tr>\n  <tr>\n    <td>Tuesday</td>\n    <td>Elementary Mathematics</td>\n    <td>LT 2</td>\n  </tr>\n</table>",
        "result": "A readable timetable where every cell sits under a labelled column.",
        "whyItWorks": "Caption, headers and scope give the data meaning that plain aligned text cannot."
      },
      {
        "title": "Spot and fix: headers written as data",
        "prompt": "A student builds a results table but uses td for the header row and forgets the caption. Fix it.",
        "reasoning": [
          "Header cells should be th, not bold td.",
          "Add scope=\"col\" so each header labels its column.",
          "Add a caption naming the table."
        ],
        "solution": "<!-- Before: <tr><td><strong>Course</strong></td>\n     <td><strong>Grade</strong></td></tr> -->\n<table>\n  <caption>First semester results</caption>\n  <tr>\n    <th scope=\"col\">Course</th>\n    <th scope=\"col\">Grade</th>\n  </tr>\n  <tr>\n    <td>Programming</td>\n    <td>A</td>\n  </tr>\n</table>",
        "result": "The header row is now real headers with scope, and the table has a title.",
        "whyItWorks": "Bold text only looks like a header. th and scope make the relationship machine readable for assistive tools."
      }
    ],
    "guided": [
      {
        "prompt": "Build a small table of three data plans with columns for plan name, data size and price, including a caption and scoped headers.",
        "hints": [
          "Caption describes the plans table.",
          "Three th cells with scope=\"col\" form the header row.",
          "Each plan is a row of three td cells."
        ],
        "solution": "<table>\n  <caption>Monthly data plans</caption>\n  <tr>\n    <th scope=\"col\">Plan</th>\n    <th scope=\"col\">Data</th>\n    <th scope=\"col\">Price</th>\n  </tr>\n  <tr><td>Student</td><td>5 GB</td><td>₦1,500</td></tr>\n  <tr><td>Standard</td><td>15 GB</td><td>₦3,500</td></tr>\n  <tr><td>Heavy</td><td>40 GB</td><td>₦8,000</td></tr>\n</table>",
        "explanation": "Caption, scoped headers and even rows make the comparison easy to scan and to hear through a screen reader."
      }
    ],
    "misconceptions": [
      "Tables are for data, not page layout. Layout belongs to CSS, which you will learn in the next subject.",
      "Bold td cells are not headers. Use th with scope so the structure is real.",
      "A table without a caption forces readers to guess what the numbers mean. Always title your data."
    ],
    "transfer": "Find a table on your school portal, such as fees or results, and sketch its rows and columns on paper. Then rebuild a small version in the Campus IDE with caption and scope. Notice how much clearer labelled data feels.",
    "recap": [
      "table wraps rows; tr is a row; th is a header; td is data.",
      "Caption titles the table; scope links headers to cells.",
      "thead, tbody and tfoot group long tables.",
      "colspan and rowspan stretch cells; use them sparingly."
    ],
    "practice": [
      {
        "prompt": "Write a two-column table: name and score, with one student row.",
        "solution": "<table>\n  <caption>Test scores</caption>\n  <tr><th scope=\"col\">Name</th><th scope=\"col\">Score</th></tr>\n  <tr><td>Fatima</td><td>18</td></tr>\n</table>"
      },
      {
        "prompt": "Make a cell span two columns with the text 'Public holiday'.",
        "solution": "<tr><td colspan=\"2\">Public holiday: no lectures</td></tr>"
      },
      {
        "prompt": "Add a total row to a fees table using tfoot.",
        "solution": "<tfoot>\n  <tr><th scope=\"row\">Total</th><td>₦85,000</td></tr>\n</tfoot>"
      },
      {
        "prompt": "Why should every row have the same number of cells?",
        "solution": "So columns line up and each value sits under its header. A short row shifts meaning: <tr><td>Monday</td><td>Programming</td><td>LT 1</td></tr> has three cells like the header."
      },
      {
        "prompt": "Write a row header for 'Hostel' with a fee of ₦30,000.",
        "solution": "<tr><th scope=\"row\">Hostel</th><td>₦30,000</td></tr>"
      }
    ]
  },
  "html-5": {
    "prerequisites": [
      "You can structure a page and add links, images and tables.",
      "You know attributes such as id and href."
    ],
    "sections": [
      {
        "heading": "The form element and labels",
        "explanation": "A form wraps the fields and the sending button. action is the address receiving the data; method says how it is sent. Every field needs a label whose for matches the input id. Labels are easier to tap on phones and tell screen reader users what to type.",
        "code": "<form action=\"/signup\" method=\"post\">\n  <label for=\"fullname\">Full name</label>\n  <input id=\"fullname\" name=\"fullname\" type=\"text\" required>\n  <button type=\"submit\">Sign up</button>\n</form>",
        "checkpoint": "What happens when a user clicks the words 'Full name' in this example, and why?"
      },
      {
        "heading": "Choosing the right input type",
        "explanation": "The type attribute changes the control and checking: email for addresses, tel for phone numbers, password to hide typing, date for a calendar picker. name is the key sent with the value, so name every field clearly. required makes a field compulsory; placeholder is a hint, never a label.",
        "code": "<label for=\"email\">Email address</label>\n<input id=\"email\" name=\"email\" type=\"email\" required>\n<label for=\"phone\">Phone number</label>\n<input id=\"phone\" name=\"phone\" type=\"tel\" placeholder=\"0803 000 0000\">\n<label for=\"dob\">Date of birth</label>\n<input id=\"dob\" name=\"dob\" type=\"date\">"
      },
      {
        "heading": "Choices: radio, checkbox and select",
        "explanation": "Radio buttons sharing one name allow one choice, such as your level. Checkboxes allow many, such as club interests. A select gives a drop-down of option elements, good for long lists like states. Group choices with fieldset and legend so the question is labelled.",
        "code": "<fieldset>\n  <legend>Your level</legend>\n  <label><input type=\"radio\" name=\"level\" value=\"100\"> 100 level</label>\n  <label><input type=\"radio\" name=\"level\" value=\"200\"> 200 level</label>\n</fieldset>\n<label for=\"state\">State of origin</label>\n<select id=\"state\" name=\"state\">\n  <option value=\"ondo\">Ondo</option>\n  <option value=\"lagos\">Lagos</option>\n  <option value=\"kano\">Kano</option>\n</select>",
        "output": "Two round radio options under the question 'Your level', then a drop-down of states."
      },
      {
        "heading": "Text areas and buttons",
        "explanation": "For longer answers, textarea gives a multi-line box; rows sets its height. Buttons come in kinds: type=\"submit\" sends the form, type=\"reset\" clears it, and type=\"button\" does nothing until JavaScript gives it a job in a later subject. Always write the type, because a button inside a form submits by default, which surprises many beginners.",
        "code": "<label for=\"message\">Your message</label>\n<textarea id=\"message\" name=\"message\" rows=\"5\" required></textarea>\n<button type=\"submit\">Send message</button>\n<button type=\"reset\">Clear form</button>",
        "checkpoint": "Why can a plain button inside a form cause an accidental submission?"
      }
    ],
    "workedExamples": [
      {
        "title": "Build a club sign-up form",
        "prompt": "Create a form for full name, email, level by radio, and a submit button.",
        "reasoning": [
          "Wrap everything in form with an action and method.",
          "Each text field gets a label matched by for and id.",
          "Radio buttons share name=\"level\" so only one can be chosen."
        ],
        "solution": "<form action=\"/club-signup\" method=\"post\">\n  <label for=\"name\">Full name</label>\n  <input id=\"name\" name=\"name\" type=\"text\" required>\n  <label for=\"mail\">Email address</label>\n  <input id=\"mail\" name=\"mail\" type=\"email\" required>\n  <fieldset>\n    <legend>Your level</legend>\n    <label><input type=\"radio\" name=\"level\" value=\"100\"> 100</label>\n    <label><input type=\"radio\" name=\"level\" value=\"200\"> 200</label>\n    <label><input type=\"radio\" name=\"level\" value=\"300\"> 300</label>\n  </fieldset>\n  <button type=\"submit\">Join the club</button>\n</form>",
        "result": "Every field is labelled and only one level can be selected.",
        "whyItWorks": "Labels, types and grouped radios serve mouse, touch, keyboard and screen reader."
      },
      {
        "title": "Spot and fix: placeholder pretending to be a label",
        "prompt": "A form uses placeholders, no labels, and email as type text. Fix it.",
        "reasoning": [
          "Placeholders vanish while typing; add real labels.",
          "Use type=\"email\" for checking and the right keyboard.",
          "Add name attributes so values are actually sent."
        ],
        "solution": "<!-- Before: <input type=\"text\" placeholder=\"Email\"> -->\n<form action=\"/contact\" method=\"post\">\n  <label for=\"contact-email\">Email address</label>\n  <input id=\"contact-email\" name=\"email\" type=\"email\" required>\n  <label for=\"contact-msg\">Message</label>\n  <textarea id=\"contact-msg\" name=\"message\" rows=\"4\"></textarea>\n  <button type=\"submit\">Send</button>\n</form>",
        "result": "Both fields have lasting labels, checked email, and names to send.",
        "whyItWorks": "A label is interface, not decoration. It stays visible and connects to its field."
      }
    ],
    "guided": [
      {
        "prompt": "Build a hostel complaint form: room number, category select (Water, Power, Cleaning), details textarea, submit button.",
        "hints": [
          "Each field needs a label with matching for and id.",
          "The select holds three option elements with values.",
          "Textarea suits the longer details answer."
        ],
        "solution": "<form action=\"/hostel-complaint\" method=\"post\">\n  <label for=\"room\">Room number</label>\n  <input id=\"room\" name=\"room\" type=\"text\" required>\n  <label for=\"category\">Category</label>\n  <select id=\"category\" name=\"category\">\n    <option value=\"water\">Water</option>\n    <option value=\"power\">Power</option>\n    <option value=\"cleaning\">Cleaning</option>\n  </select>\n  <label for=\"details\">Details</label>\n  <textarea id=\"details\" name=\"details\" rows=\"4\" required></textarea>\n  <button type=\"submit\">Submit complaint</button>\n</form>",
        "explanation": "Each field is labelled with the right control, so complaints arrive complete."
      }
    ],
    "misconceptions": [
      "Placeholder text is not a label. It disappears while typing.",
      "Radio buttons act as one choice only when they share a name.",
      "Forms collect and send data; a server or service must receive it."
    ],
    "transfer": "In the Campus IDE frontend labs, submit a form with an invalid email to see browser checking. Note fields you would add for a departmental form, and why each type fits.",
    "recap": [
      "Every field needs a label whose for matches the input id.",
      "Input types give free checking and better phone keyboards.",
      "Radio for one choice, checkboxes for many, select for long lists.",
      "Write button types explicitly; submit sends the form."
    ],
    "practice": [
      {
        "prompt": "Write a labelled password field.",
        "solution": "<label for=\"pw\">Password</label>\n<input id=\"pw\" name=\"password\" type=\"password\" required>"
      },
      {
        "prompt": "Write two checkboxes for interests: Music and Sports.",
        "solution": "<label><input type=\"checkbox\" name=\"interest\" value=\"music\"> Music</label>\n<label><input type=\"checkbox\" name=\"interest\" value=\"sports\"> Sports</label>"
      },
      {
        "prompt": "Write a select for semester with First and Second options.",
        "solution": "<label for=\"sem\">Semester</label>\n<select id=\"sem\" name=\"semester\">\n  <option value=\"first\">First</option>\n  <option value=\"second\">Second</option>\n</select>"
      },
      {
        "prompt": "Make a required number field for age with min 15 and max 80.",
        "solution": "<label for=\"age\">Age</label>\n<input id=\"age\" name=\"age\" type=\"number\" min=\"15\" max=\"80\" required>"
      },
      {
        "prompt": "Group three radio buttons for gender under a legend.",
        "solution": "<fieldset>\n  <legend>Gender</legend>\n  <label><input type=\"radio\" name=\"gender\" value=\"female\"> Female</label>\n  <label><input type=\"radio\" name=\"gender\" value=\"male\"> Male</label>\n  <label><input type=\"radio\" name=\"gender\" value=\"prefer-not\"> Prefer not to say</label>\n</fieldset>"
      }
    ]
  },
  "html-6": {
    "prerequisites": [
      "You can build pages with text, links, images, tables and forms.",
      "You understand heading order."
    ],
    "sections": [
      {
        "heading": "Why meaning matters",
        "explanation": "A div is a plain box saying nothing about its content. Semantic elements say what a region is for. Screen reader users can jump to main or nav, search engines understand the page, and other developers read the layout at a glance. Use div only when nothing semantic fits.",
        "checkpoint": "A page is built from twenty div elements. What problems might a screen reader user face?"
      },
      {
        "heading": "Header, nav and footer",
        "explanation": "Header introduces a page or section, often with the site name and main heading. Nav wraps major navigation links, usually a list. Footer closes a page or section with contact details and small links. Articles can have their own header and footer too.",
        "code": "<header>\n  <h1>Department of Software Engineering</h1>\n  <nav>\n    <ul>\n      <li><a href=\"index.html\">Home</a></li>\n      <li><a href=\"courses.html\">Courses</a></li>\n      <li><a href=\"staff.html\">Staff</a></li>\n    </ul>\n  </nav>\n</header>\n<footer>\n  <p>Contact: dept@example.edu.ng</p>\n</footer>"
      },
      {
        "heading": "Main, section and article",
        "explanation": "Main holds content unique to this page, once per page, excluding repeated menus and footers. Section groups related content under a heading. Article is self-contained, like a news post, with its own heading. Sections and articles can contain each other.",
        "code": "<main>\n  <section>\n    <h2>Latest News</h2>\n    <article>\n      <h3>Robotics Club Wins Faculty Prize</h3>\n      <p>The club beat six teams at the exhibition on Friday.</p>\n    </article>\n    <article>\n      <h3>SIWES Briefing on Thursday</h3>\n      <p>All 300 level students should attend by 10am.</p>\n    </article>\n  </section>\n</main>",
        "output": "The main region contains a news section with two standalone stories, each with its own heading."
      },
      {
        "heading": "Aside, address and time",
        "explanation": "Aside holds related but non-essential content, such as quick links or a pull quote. Address marks contact information. The time element marks dates, with datetime in machine readable form so tools can sort events or add them to calendars.",
        "code": "<aside>\n  <h2>Quick Links</h2>\n  <ul>\n    <li><a href=\"portal.html\">Student portal</a></li>\n    <li><a href=\"library.html\">Library</a></li>\n  </ul>\n</aside>\n<p>Exam starts <time datetime=\"2026-12-20T09:00\">20 December, 9am</time>.</p>\n<address>Faculty of Computing, Main Campus</address>"
      }
    ],
    "workedExamples": [
      {
        "title": "Mark up a department homepage",
        "prompt": "Structure a homepage: header and nav, main with welcome section and news article, footer.",
        "reasoning": [
          "Header carries the name and navigation.",
          "Main holds only this page unique content, once.",
          "The news story is an article because it stands alone."
        ],
        "solution": "<header>\n  <h1>Software Engineering Department</h1>\n  <nav>\n    <ul>\n      <li><a href=\"index.html\">Home</a></li>\n      <li><a href=\"courses.html\">Courses</a></li>\n      <li><a href=\"contact.html\">Contact</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <section>\n    <h2>Welcome</h2>\n    <p>We train students to design and build dependable software.</p>\n  </section>\n  <article>\n    <h2>New Computer Laboratory Opens</h2>\n    <p>The faculty opened a 120-seat laboratory on Monday.</p>\n  </article>\n</main>\n<footer>\n  <p>Department of Software Engineering</p>\n</footer>",
        "result": "Regions are named clearly for people, screen readers and search engines.",
        "whyItWorks": "Semantic regions let tools navigate without seeing the visual layout."
      },
      {
        "title": "Spot and fix: div soup",
        "prompt": "A page uses div elements with class names like header, menu and content. Rewrite it semantically.",
        "reasoning": [
          "Class names help only the author; elements carry the meaning.",
          "Map each div to header, nav, main or footer.",
          "Keep the same content and links."
        ],
        "solution": "<!-- Before: <div class=\"header\">...</div>\n     <div class=\"menu\">...</div>\n     <div class=\"content\">...</div> -->\n<header>\n  <h1>Library</h1>\n</header>\n<nav>\n  <ul>\n    <li><a href=\"catalogue.html\">Catalogue</a></li>\n    <li><a href=\"hours.html\">Opening hours</a></li>\n  </ul>\n</nav>\n<main>\n  <p>Welcome to the university library.</p>\n</main>",
        "result": "The same page, with regions assistive tools can jump between.",
        "whyItWorks": "Meaning in elements beats class names, because tools understand elements."
      }
    ],
    "guided": [
      {
        "prompt": "Mark up a blog post page: header with blog name, main with one article containing a heading, date using time, and two paragraphs, then a footer.",
        "hints": [
          "The article is the self-contained post inside main.",
          "Use time with a datetime attribute for the date.",
          "Footer closes the page with the author name."
        ],
        "solution": "<header>\n  <h1>Chidi Learns to Code</h1>\n</header>\n<main>\n  <article>\n    <h2>My First Web Page</h2>\n    <p>Posted <time datetime=\"2026-12-13\">13 December 2026</time></p>\n    <p>Today I built my first page with headings and lists.</p>\n    <p>Next I will learn links, images and forms.</p>\n  </article>\n</main>\n<footer>\n  <p>Written by Chidi, 100 level.</p>\n</footer>",
        "explanation": "Header, main, article and footer name each region, and time makes the date machine readable."
      }
    ],
    "misconceptions": [
      "Semantic elements are not about looks. Header is not just 'the top box'; it introduces the page or section.",
      "Section is not a generic container. If the content has no heading or theme, a div may be the honest choice.",
      "Using semantic elements does not remove the need for good headings. Regions and headings work together."
    ],
    "transfer": "Imagine the regions of a news site, then rebuild a Campus IDE page with header, nav, main and footer. The frontend labs have semantic layout exercises.",
    "recap": [
      "Header introduces, nav navigates, main holds unique content once.",
      "Section groups themed content; article stands alone.",
      "Aside is related but not essential; footer closes the page.",
      "Use div only when no semantic element fits."
    ],
    "practice": [
      {
        "prompt": "Wrap a menu of Home and About links in nav.",
        "solution": "<nav>\n  <ul>\n    <li><a href=\"index.html\">Home</a></li>\n    <li><a href=\"about.html\">About</a></li>\n  </ul>\n</nav>"
      },
      {
        "prompt": "Write a footer with a contact email link.",
        "solution": "<footer>\n  <p>Contact us: <a href=\"mailto:dept@example.edu.ng\">dept@example.edu.ng</a></p>\n</footer>"
      },
      {
        "prompt": "Mark a date with time and datetime.",
        "solution": "<p>Resumption: <time datetime=\"2027-01-12\">12 January 2027</time></p>"
      },
      {
        "prompt": "Write an aside with two quick links.",
        "solution": "<aside>\n  <h2>Quick Links</h2>\n  <ul>\n    <li><a href=\"results.html\">Results</a></li>\n    <li><a href=\"fees.html\">Fees</a></li>\n  </ul>\n</aside>"
      },
      {
        "prompt": "Structure a section 'Our Courses' with a paragraph inside main.",
        "solution": "<main>\n  <section>\n    <h2>Our Courses</h2>\n    <p>We offer programming, databases and web development.</p>\n  </section>\n</main>"
      }
    ]
  },
  "html-7": {
    "prerequisites": [
      "You know headings, links, images, forms and semantic regions.",
      "You can test a page in the Campus IDE preview."
    ],
    "sections": [
      {
        "heading": "Who accessibility serves",
        "explanation": "People browse many ways: screen readers speaking the page, keyboards instead of a mouse, magnification, captions, and slow networks dropping images. Accessibility is correctness, not charity. Real headings, labels and links do most of the work, because browsers expose that structure to assistive tools.",
        "checkpoint": "Name three different ways a student might browse your department page without a mouse and a large screen."
      },
      {
        "heading": "Text alternatives: alt, labels and link text",
        "explanation": "Meaningful images need alt text passing on their information; decorative ones get empty alt. Fields need connected labels, and links need destination text, because screen reader users list links and headings to skim. Avoid 'click here' standing alone.",
        "code": "<img src=\"images/results-chart.png\"\n     alt=\"Bar chart: 78 percent of students passed Programming\">\n<label for=\"matric\">Matric number</label>\n<input id=\"matric\" name=\"matric\" type=\"text\">\n<a href=\"results.html\">See first semester results</a>"
      },
      {
        "heading": "Headings and landmarks as navigation",
        "explanation": "Screen reader users navigate by headings and landmarks. One h1, h2 sections, h3 subsections, no skipped levels: a reliable map. Header, nav, main and footer are signposts to jump between. A skip link first lets keyboard users jump past repeated menus.",
        "code": "<body>\n  <a href=\"#main\">Skip to main content</a>\n  <header>\n    <nav><!-- menu links --></nav>\n  </header>\n  <main id=\"main\">\n    <h1>Course Registration</h1>\n  </main>\n</body>",
        "checkpoint": "Why does a skip link matter more on a site with a long menu on every page?"
      },
      {
        "heading": "Keyboard access and focus",
        "explanation": "Everything clickable must work by keyboard: Tab forward, Shift and Tab back, Enter activates. Real links and buttons are keyboard ready for free; a clickable div is not. Keep the focus outline visible. Test pages by tabbing with the mouse aside.",
        "code": "<!-- Keyboard ready: real link and button -->\n<a href=\"fees.html\">School fees</a>\n<button type=\"submit\">Register</button>\n<!-- Not keyboard ready: a clickable div -->\n<div>Register</div>",
        "output": "Tab reaches the link and the button with a visible outline. The div is skipped entirely."
      }
    ],
    "workedExamples": [
      {
        "title": "Repair an inaccessible sign-up block",
        "prompt": "Fix a block with an unlabelled input, a vague link and an image with no alt.",
        "reasoning": [
          "Connect a label to the input with for and id.",
          "Give the image alt text that carries its meaning.",
          "Rewrite the link text to name the destination."
        ],
        "solution": "<!-- Before: <img src=\"team.jpg\">\n     <input type=\"email\" placeholder=\"Email\">\n     <a href=\"join.html\">click here</a> -->\n<img src=\"team.jpg\" alt=\"The coding club team at the hackathon\">\n<label for=\"join-email\">Email address</label>\n<input id=\"join-email\" name=\"email\" type=\"email\" required>\n<a href=\"join.html\">Join the coding club</a>",
        "result": "The image is described, the field is labelled, and the link explains itself out of context.",
        "whyItWorks": "Each fix uses plain HTML meaning, so every tool, not only browsers, understands the page."
      },
      {
        "title": "Spot and fix: heading jumps and mouse-only button",
        "prompt": "A page jumps from h1 to h4 for size, and its only action is a clickable div. Fix both.",
        "reasoning": [
          "Choose heading levels by outline, not size; CSS handles size later.",
          "Replace the div with a real button so keyboards can reach and press it.",
          "Keep the visible text the same."
        ],
        "solution": "<!-- Before: <h1>Library</h1><h4>Opening Hours</h4>\n     <div>Renew a book</div> -->\n<h1>Library</h1>\n<h2>Opening Hours</h2>\n<p>Monday to Friday, 8am to 6pm.</p>\n<button type=\"button\">Renew a book</button>",
        "result": "The outline steps h1 to h2, and the action is a real button reachable by Tab and Enter.",
        "whyItWorks": "Native elements bring keyboard behaviour and announcements with them; imitations bring neither."
      }
    ],
    "guided": [
      {
        "prompt": "Make a small event block accessible: an image of the venue with alt, a heading structure with h1 and h2, and a real link to register.",
        "hints": [
          "One h1 for the event name, h2 for details.",
          "Alt text describes the venue photo meaning.",
          "Link text names the registration page."
        ],
        "solution": "<main>\n  <h1>Tech Talk: Building for the Web</h1>\n  <img src=\"images/hall.jpg\" alt=\"The faculty lecture theatre set up for the tech talk\">\n  <h2>Details</h2>\n  <p>Friday, 2pm, Faculty Lecture Theatre.</p>\n  <a href=\"register.html\">Register for the tech talk</a>\n</main>",
        "explanation": "Headings outline the block, the image is described, and the link is meaningful and keyboard reachable."
      }
    ],
    "misconceptions": [
      "Accessibility is not a separate version of the site. One well built page serves everyone.",
      "Empty alt is correct for decorative images, but wrong for informative ones. Decide by meaning, not habit.",
      "Removing the focus outline for looks breaks keyboard navigation. Style it instead, in the CSS subject."
    ],
    "transfer": "Test a Campus IDE frontend labs page by keyboard only, list where you got stuck, and fix one issue. These habits carry into CSS and JavaScript.",
    "recap": [
      "Real headings, labels, links and buttons do most accessibility work.",
      "Alt text passes on image meaning; decorative images get empty alt.",
      "Heading levels never skip; landmarks and skip links aid navigation.",
      "Everything clickable must work by keyboard with visible focus."
    ],
    "practice": [
      {
        "prompt": "Write alt text for a photo of students receiving awards.",
        "solution": "<img src=\"images/awards.jpg\" alt=\"Students holding certificates at the departmental awards ceremony\">"
      },
      {
        "prompt": "Connect a label to a phone input.",
        "solution": "<label for=\"phone\">Phone number</label>\n<input id=\"phone\" name=\"phone\" type=\"tel\">"
      },
      {
        "prompt": "Rewrite 'click here' for a link to the timetable.",
        "solution": "<a href=\"timetable.html\">View the lecture timetable</a>"
      },
      {
        "prompt": "Add a skip link before a header, targeting main id=\"content\".",
        "solution": "<a href=\"#content\">Skip to main content</a>\n<header><!-- site header --></header>\n<main id=\"content\"><!-- page content --></main>"
      },
      {
        "prompt": "Replace a clickable div 'Submit' with an accessible control.",
        "solution": "<button type=\"submit\">Submit</button>"
      }
    ]
  },
  "html-8": {
    "prerequisites": [
      "You can build semantic pages with links and images.",
      "You understand alt text and why text alternatives matter."
    ],
    "sections": [
      {
        "heading": "Audio and video elements",
        "explanation": "The audio and video elements play media natively, with no plugin. Add controls so users can play, pause and adjust volume. Avoid autoplay, especially with sound: it startles people and burns data. The poster attribute shows an image before a video plays, and preload=\"none\" stops the browser downloading media until the user asks, saving data.",
        "code": "<video controls width=\"640\" poster=\"images/lecture-poster.jpg\" preload=\"none\">\n  <source src=\"media/programming-intro.mp4\" type=\"video/mp4\">\n  Your browser does not support video.\n  <a href=\"media/programming-intro.mp4\">Download the lecture</a>.\n</video>",
        "checkpoint": "Why is preload=\"none\" kind to students on limited data plans?"
      },
      {
        "heading": "Sources and fallback content",
        "explanation": "Inside audio or video, source elements list the same media in different formats; the browser picks the first it can play. Content after the sources is fallback for browsers without media support, usually a download link. Keep files compressed and short where possible: a ten minute phone video can be hundreds of megabytes, far too heavy for a class page.",
        "code": "<audio controls preload=\"none\">\n  <source src=\"media/lecture-1.mp3\" type=\"audio/mpeg\">\n  <source src=\"media/lecture-1.ogg\" type=\"audio/ogg\">\n  <a href=\"media/lecture-1.mp3\">Download the audio lecture</a>\n</audio>",
        "output": "An audio player with play, progress and volume controls, loading nothing until pressed."
      },
      {
        "heading": "Captions and transcripts",
        "explanation": "Captions help deaf students, anyone in a noisy hostel, and students reviewing at double speed. The track element points to a captions file, usually WebVTT, with kind=\"captions\" and a language. A written transcript below the player helps everyone search and skim the content, and it still works when the network cannot stream at all.",
        "code": "<video controls width=\"640\">\n  <source src=\"media/orientation.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"media/orientation-en.vtt\"\n         srclang=\"en\" label=\"English\" default>\n</video>\n<p><a href=\"orientation-transcript.html\">Read the orientation transcript</a></p>"
      },
      {
        "heading": "Embedding with iframe",
        "explanation": "An iframe embeds another page inside yours: a map, a video from a hosting site, or a form. Give it a title describing the content, and loading=\"lazy\" so it loads only when scrolled near. Embeds bring other people's scripts and tracking, and they can slow your page, so embed only what earns its place and prefer a plain link when it does not.",
        "code": "<iframe src=\"https://maps.example.com/embed?place=library\"\n        title=\"Map showing the university library location\"\n        width=\"600\" height=\"400\" loading=\"lazy\"></iframe>",
        "checkpoint": "When is a simple link better than an embedded video player?"
      }
    ],
    "workedExamples": [
      {
        "title": "Publish a recorded lecture kindly",
        "prompt": "Add a lecture video with poster, controls, captions and a transcript link, without wasting data.",
        "reasoning": [
          "controls gives the player; preload none waits for the user.",
          "poster shows what the video is before loading.",
          "track adds captions; a transcript link backs it up."
        ],
        "solution": "<h2>Lecture 1: What Is Programming?</h2>\n<video controls width=\"640\" preload=\"none\"\n       poster=\"images/lecture-1-poster.jpg\">\n  <source src=\"media/lecture-1.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"media/lecture-1-en.vtt\"\n         srclang=\"en\" label=\"English\" default>\n  <a href=\"media/lecture-1.mp4\">Download Lecture 1 video</a>\n</video>\n<p><a href=\"lecture-1-transcript.html\">Read the Lecture 1 transcript</a></p>",
        "result": "Students choose when to spend data, can follow captions, and can read instead of watching.",
        "whyItWorks": "Controls, captions and transcripts turn one recording into material every student can use."
      },
      {
        "title": "Spot and fix: autoplaying video with no controls",
        "prompt": "A page autoplays a loud video with no way to pause and no captions. Fix it.",
        "reasoning": [
          "Remove autoplay so nothing plays uninvited.",
          "Add controls so users can pause and seek.",
          "Add a captions track and fallback download link."
        ],
        "solution": "<!-- Before: <video autoplay src=\"media/welcome.mp4\"></video> -->\n<video controls preload=\"none\" poster=\"images/welcome-poster.jpg\">\n  <source src=\"media/welcome.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"media/welcome-en.vtt\"\n         srclang=\"en\" label=\"English\" default>\n  <a href=\"media/welcome.mp4\">Download the welcome video</a>\n</video>",
        "result": "The video now waits for the user, can be paused, and is understandable without sound.",
        "whyItWorks": "Media should start by the user's choice, with captions for those who need or prefer text."
      }
    ],
    "guided": [
      {
        "prompt": "Add an audio announcement with controls and a download fallback, plus a short written summary under it.",
        "hints": [
          "Use audio with controls and preload none.",
          "Source gives the mp3 file and its type.",
          "Fallback link and summary cover no-support and no-data cases."
        ],
        "solution": "<h2>Resumption Announcement</h2>\n<audio controls preload=\"none\">\n  <source src=\"media/resumption.mp3\" type=\"audio/mpeg\">\n  <a href=\"media/resumption.mp3\">Download the announcement</a>\n</audio>\n<p>Summary: lectures resume on Monday 12 January. Hostels open on Sunday.</p>",
        "explanation": "Listeners can play or download the audio, and the summary gives the facts even without playing anything."
      }
    ],
    "misconceptions": [
      "Autoplay with sound is hostile and wasteful. Let the user press play.",
      "Captions are not only for deaf users. They help in noise, in silence, and for revision.",
      "An embed is someone else's page inside yours. It can track visitors and slow loading, so use few."
    ],
    "transfer": "In the Campus IDE frontend labs, add media to a practice page and test it with the network throttled if you can. Notice what preload and poster do. For your portfolio project later, one short captioned video will beat five heavy embeds.",
    "recap": [
      "audio and video play natively; always add controls.",
      "preload=\"none\" and poster respect limited data.",
      "track adds captions; transcripts back up every recording.",
      "iframe embeds need a title, lazy loading and restraint."
    ],
    "practice": [
      {
        "prompt": "Write an audio player for media/song.mp3 with controls.",
        "solution": "<audio controls>\n  <source src=\"media/song.mp3\" type=\"audio/mpeg\">\n  <a href=\"media/song.mp3\">Download the song</a>\n</audio>"
      },
      {
        "prompt": "Add a poster and preload none to a video element.",
        "solution": "<video controls preload=\"none\" poster=\"images/cover.jpg\">\n  <source src=\"media/clip.mp4\" type=\"video/mp4\">\n</video>"
      },
      {
        "prompt": "Add English captions to a video.",
        "solution": "<video controls>\n  <source src=\"media/talk.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"media/talk-en.vtt\" srclang=\"en\" label=\"English\" default>\n</video>"
      },
      {
        "prompt": "Embed a map iframe with a title and lazy loading.",
        "solution": "<iframe src=\"https://maps.example.com/embed\" title=\"Map of the main campus\" loading=\"lazy\" width=\"600\" height=\"400\"></iframe>"
      },
      {
        "prompt": "Why avoid autoplay on a class page? Answer with a fixed snippet.",
        "solution": "Autoplay spends data and startles users. Use controls instead:\n<video controls preload=\"none\">\n  <source src=\"media/intro.mp4\" type=\"video/mp4\">\n</video>"
      }
    ]
  },
  "html-9": {
    "prerequisites": [
      "You know the document skeleton and the head element.",
      "You can write semantic, accessible pages."
    ],
    "sections": [
      {
        "heading": "The title element",
        "explanation": "The title names the tab, bookmarks and the headline in search results. Write a unique, descriptive title per page, important words first, such as 'CSC 101 Course Outline - Software Engineering'. Avoid vague titles like 'Home', which tell searchers nothing.",
        "code": "<title>CSC 101 Course Outline - Software Engineering</title>",
        "checkpoint": "Rewrite the title 'Welcome' for a page listing hostel fees so a searcher understands it."
      },
      {
        "heading": "Description and viewport",
        "explanation": "The meta description summarises the page in about 150 characters for search results: what it offers and for whom. The viewport meta makes pages fit phone screens, where most Nigerian students will open your site. Without it, phones shrink the page and text turns tiny.",
        "code": "<meta name=\"description\"\n      content=\"CSC 101 outline: topics, textbooks, assessment and lecture times for 100 level Software Engineering students.\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
      },
      {
        "heading": "Open Graph and social cards",
        "explanation": "When a link is shared on WhatsApp or Facebook, the app builds a preview card from Open Graph tags: og:title, og:description, og:image, og:type. Without them it guesses, often badly. Use an absolute og:image address so other sites can fetch it.",
        "code": "<meta property=\"og:title\" content=\"Software Engineering Department\">\n<meta property=\"og:description\" content=\"Courses, staff and news from the department.\">\n<meta property=\"og:image\" content=\"https://example.edu.ng/images/dept.jpg\">\n<meta property=\"og:type\" content=\"website\">",
        "output": "Sharing the link shows a card with the department name, summary and photo instead of a bare address."
      },
      {
        "heading": "Favicons, language and honest SEO",
        "explanation": "A favicon is the small tab icon, added with a link element. The lang attribute and clear headings also help search engines and assistive tools. Honest SEO is mostly good content: descriptive titles, real headings, alt text. Keyword stuffing is spam that search engines punish.",
        "code": "<link rel=\"icon\" href=\"images/favicon.png\" type=\"image/png\">",
        "checkpoint": "Why is repeating 'cheap data cheap data cheap data' in a description a bad idea?"
      }
    ],
    "workedExamples": [
      {
        "title": "Write a complete head for a course page",
        "prompt": "Create the head for a CSC 101 outline page with title, charset, viewport, description and social tags.",
        "reasoning": [
          "Charset first so text decodes correctly.",
          "Title and description describe this exact page.",
          "Open Graph tags mirror them for shared links, with an absolute image address."
        ],
        "solution": "<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>CSC 101 Course Outline - Software Engineering</title>\n  <meta name=\"description\"\n        content=\"CSC 101 topics, textbooks, assessment breakdown and lecture times for 100 level students.\">\n  <meta property=\"og:title\" content=\"CSC 101 Course Outline\">\n  <meta property=\"og:description\" content=\"Topics, textbooks and assessment for CSC 101.\">\n  <meta property=\"og:image\" content=\"https://example.edu.ng/images/csc101.jpg\">\n  <meta property=\"og:type\" content=\"website\">\n  <link rel=\"icon\" href=\"images/favicon.png\" type=\"image/png\">\n</head>",
        "result": "Search results, tabs and shared links all present the page accurately and attractively.",
        "whyItWorks": "Metadata describes the page to machines that present it elsewhere: search engines, tabs and social apps."
      },
      {
        "title": "Spot and fix: vague title and missing viewport",
        "prompt": "A page titled 'Home' looks tiny on phones and shares with no preview. Fix the head.",
        "reasoning": [
          "Give the page a descriptive, unique title.",
          "Add the viewport meta so phones lay it out at device width.",
          "Add description and Open Graph tags for search and sharing."
        ],
        "solution": "<!-- Before: <head><title>Home</title></head> -->\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Hostel Fees and Payment Guide - Student Affairs</title>\n  <meta name=\"description\"\n        content=\"Hostel fees by hall, payment steps and deadlines for returning students.\">\n  <meta property=\"og:title\" content=\"Hostel Fees and Payment Guide\">\n  <meta property=\"og:description\" content=\"Fees by hall, payment steps and deadlines.\">\n  <meta property=\"og:type\" content=\"website\">\n</head>",
        "result": "The page now fits phones, names itself in tabs and results, and shares with a proper preview.",
        "whyItWorks": "Most metadata problems are missing basics. Title, viewport and description fix the majority."
      }
    ],
    "guided": [
      {
        "prompt": "Write the head for a student portfolio page for Blessing, a 200 level student who builds websites, including social tags.",
        "hints": [
          "Title combines name and role.",
          "Description summarises skills in one sentence.",
          "og:image uses an absolute address."
        ],
        "solution": "<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Blessing Ade - Student Web Developer</title>\n  <meta name=\"description\"\n        content=\"Portfolio of Blessing Ade, 200 level Software Engineering student building accessible websites.\">\n  <meta property=\"og:title\" content=\"Blessing Ade - Student Web Developer\">\n  <meta property=\"og:description\" content=\"Projects and skills in HTML, CSS and JavaScript.\">\n  <meta property=\"og:image\" content=\"https://blessing.example.com/images/portrait.jpg\">\n  <meta property=\"og:type\" content=\"website\">\n</head>",
        "explanation": "The head names the person, summarises the page for search, and prepares a clean card for shared links."
      }
    ],
    "misconceptions": [
      "Metadata does not replace content. A great description cannot save an empty or misleading page.",
      "Every page needs its own title and description. Copying the same ones everywhere confuses searchers.",
      "SEO tricks like hidden keywords backfire. Clear structure and honest words are the durable method."
    ],
    "transfer": "Inspect a favourite site head in the frontend labs and note which tags shape its shared preview. You will write this head again for the lesson 12 portfolio.",
    "recap": [
      "Unique descriptive title on every page.",
      "Meta description summarises honestly for search results.",
      "Viewport meta makes pages fit phone screens.",
      "Open Graph tags control shared link previews."
    ],
    "practice": [
      {
        "prompt": "Write a title for a page about SIWES placement guidelines.",
        "solution": "<title>SIWES Placement Guidelines - Software Engineering</title>"
      },
      {
        "prompt": "Add the viewport meta tag.",
        "solution": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
      },
      {
        "prompt": "Write a meta description for a library opening hours page.",
        "solution": "<meta name=\"description\" content=\"University library opening hours, borrowing rules and holiday schedule for students and staff.\">"
      },
      {
        "prompt": "Add og:title and og:type for a news article page.",
        "solution": "<meta property=\"og:title\" content=\"Robotics Club Wins Faculty Prize\">\n<meta property=\"og:type\" content=\"article\">"
      },
      {
        "prompt": "Add a favicon link pointing to images/icon.png.",
        "solution": "<link rel=\"icon\" href=\"images/icon.png\" type=\"image/png\">"
      }
    ]
  },
  "html-10": {
    "prerequisites": [
      "You can write full pages with forms, media and metadata.",
      "You know elements must nest and close correctly."
    ],
    "sections": [
      {
        "heading": "Why browsers hide your errors",
        "explanation": "HTML parsers are designed to recover: an unclosed paragraph gets closed for you, a stray tag is ignored, misnested elements are rearranged. That keeps the web working, but it means your page structure may not be what you wrote. Screen readers, search engines and future CSS or JavaScript then meet a different document than you intended.",
        "checkpoint": "A footer appears inside the main section styling. What kind of error likely caused it?"
      },
      {
        "heading": "Using a validator",
        "explanation": "A validator, such as the W3C Markup Validation Service, reads your file or address and reports errors and warnings with line numbers. Work from the first error down: one unclosed element can cause a cascade of later complaints that vanish once it is fixed. Read each message fully; it usually names the element and what was expected.",
        "code": "<!-- Validator report example:\nError: End tag \"section\" seen, but there were open elements.\nFrom line 24: <div class=\"news\">\nError: Duplicate ID \"menu\".\nFrom line 40: <nav id=\"menu\">\n-->",
        "output": "Two real problems named with lines: an unclosed div and a repeated id. Fix the first, then revalidate."
      },
      {
        "heading": "Browser developer tools",
        "explanation": "Every browser has developer tools, usually opened with F12 or right-click and Inspect. The Elements panel shows the document as the browser built it, which reveals where recovery moved things. The Console reports errors from scripts and failed resources, such as an image that returned 404 because its path was wrong. Compare the built tree with your source.",
        "code": "<!-- In the Elements panel you might see:\n<main>\n  <section>...</section>\n  <footer>...</footer>  <- footer pulled inside main\n</main>\nThat shape points to a missing </main> or </section> in your source. -->"
      },
      {
        "heading": "A calm debugging routine",
        "explanation": "When something breaks, change one thing at a time. First, note what changed last. Second, validate. Third, inspect the built document and console. Fourth, shrink the problem: comment out or remove sections until the fault disappears, then add back. Keep indentation honest, because aligned code makes missing closing tags visible at a glance.",
        "code": "<main>\n  <section>\n    <h2>News</h2>\n    <p>...</p>\n  </section>\n</main>\n<footer>\n  <p>Contact</p>\n</footer>",
        "checkpoint": "Why does fixing errors from the top of the validator list beat fixing them in any order?"
      }
    ],
    "workedExamples": [
      {
        "title": "Hunt an unclosed section",
        "prompt": "A page footer renders inside the main area. The source below is the suspect. Find and fix the error.",
        "reasoning": [
          "Count opening and closing tags for main and section.",
          "Section opens but never closes before main closes.",
          "Add the missing closing tag in the right place."
        ],
        "solution": "<!-- Before: section never closed -->\n<main>\n  <section>\n    <h2>Announcements</h2>\n    <p>Registration closes Friday.</p>\n  </section>\n</main>\n<footer>\n  <p>Department of Software Engineering</p>\n</footer>",
        "result": "The footer sits outside main again, and the document tree matches the source.",
        "whyItWorks": "Browsers repaired the missing tag by nesting later content inside, which moved the footer."
      },
      {
        "title": "Spot and fix: duplicate ids and a misspelt element",
        "prompt": "A validator reports duplicate id menu and an unknown element. Fix the snippet.",
        "reasoning": [
          "Ids must be unique; rename the second menu or use a class.",
          "The element name is misspelt; correct it to a real element.",
          "Revalidate after fixing to confirm both errors clear."
        ],
        "solution": "<!-- Before: <nav id=\"menu\">...</nav>\n     <div id=\"menu\">...</div>\n     <sectoin><h2>News</h2></sectoin> -->\n<nav id=\"main-menu\">\n  <ul>\n    <li><a href=\"index.html\">Home</a></li>\n  </ul>\n</nav>\n<div class=\"side-menu\">\n  <p>Quick links</p>\n</div>\n<section>\n  <h2>News</h2>\n</section>",
        "result": "Unique ids, a real section element, and a clean validation report.",
        "whyItWorks": "Validators catch exactly the errors browsers hide: duplicates, unknown elements and broken nesting."
      }
    ],
    "guided": [
      {
        "prompt": "A student page has an image that does not show and a link that goes nowhere. The files are images/team.jpg and about.html. Fix the snippet.",
        "hints": [
          "Check the image path folder by folder.",
          "Check the link href spelling against the file name.",
          "Confirm alt text is present once the image loads."
        ],
        "solution": "<!-- Before: <img src=\"team.jpg\" alt=\"Team\">\n     <a href=\"abotu.html\">About us</a> -->\n<img src=\"images/team.jpg\" alt=\"The project team in the laboratory\">\n<a href=\"about.html\">About us</a>",
        "explanation": "The image loads from its folder and the link reaches the about page. Most broken resources are path or spelling mistakes, and the console 404 message points straight at them."
      }
    ],
    "misconceptions": [
      "If it looks right, it is not automatically right. Structure errors hide behind browser recovery.",
      "Validator warnings are not all equal. Fix errors first; then judge warnings with understanding.",
      "Rewriting the whole page is rarely needed. Small, located fixes beat hopeful rewrites."
    ],
    "transfer": "Run one of your Campus IDE pages through a validator or the frontend labs checks and fix every error it reports. Keep a short list of your common mistakes; that personal checklist will serve you through CSS and JavaScript too.",
    "recap": [
      "Browsers recover from errors by guessing; validation exposes the truth.",
      "Fix validator errors from the first one down, then revalidate.",
      "Developer tools show the built document and failed resources.",
      "Debug by changing one thing at a time, starting from the last edit."
    ],
    "practice": [
      {
        "prompt": "Write a ul with two li items, One and Two, closing every element properly.",
        "solution": "<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>"
      },
      {
        "prompt": "Two inputs share id=\"email\". Make them unique with labels.",
        "solution": "<label for=\"email-home\">Home email</label>\n<input id=\"email-home\" name=\"email-home\" type=\"email\">\n<label for=\"email-school\">School email</label>\n<input id=\"email-school\" name=\"email-school\" type=\"email\">"
      },
      {
        "prompt": "Correct the misspelt element: <articel><h2>News</h2></articel>.",
        "solution": "<article>\n  <h2>News</h2>\n</article>"
      },
      {
        "prompt": "An image 404s. The file is images/logo.png but src says logo.png. Fix it.",
        "solution": "<img src=\"images/logo.png\" alt=\"Department logo\">"
      },
      {
        "prompt": "Write main containing a section with h2 Fees and a paragraph saying Pay early, closing every element.",
        "solution": "<main>\n  <section>\n    <h2>Fees</h2>\n    <p>Pay early.</p>\n  </section>\n</main>"
      }
    ]
  },
  "html-11": {
    "prerequisites": [
      "You can build and validate single pages.",
      "You understand relative paths from lesson 3."
    ],
    "sections": [
      {
        "heading": "Planning a small site",
        "explanation": "Before writing code, list the pages and what each one is for. A club site might need home, events, gallery and contact. Keep file names short, lowercase, with hyphens instead of spaces, such as past-events.html, because spaces and capitals cause broken links on some servers. One folder per site, images in an images folder, keeps paths predictable.",
        "code": "club-site/\n  index.html\n  events.html\n  gallery.html\n  contact.html\n  images/\n    team.jpg\n    logo.png",
        "checkpoint": "Why is 'About Us.html' a risky file name compared with 'about-us.html'?"
      },
      {
        "heading": "Shared header, nav and footer",
        "explanation": "Repeat the same header, navigation and footer on every page so visitors always know where they are and how to move. In plain HTML you copy the block into each file and adjust only the title, main content, and which nav link is current. Mark the current link with aria-current=\"page\" so assistive tools announce it.",
        "code": "<header>\n  <h1>Coding Club</h1>\n  <nav>\n    <ul>\n      <li><a href=\"index.html\">Home</a></li>\n      <li><a href=\"events.html\" aria-current=\"page\">Events</a></li>\n      <li><a href=\"contact.html\">Contact</a></li>\n    </ul>\n  </nav>\n</header>"
      },
      {
        "heading": "Linking between pages and folders",
        "explanation": "Pages in the same folder link by file name. Pages in subfolders need folder paths, and linking back up uses ../. Draw the folder tree when paths confuse you, and test every link after moving any file. Fragment links can jump to a section on another page, such as events.html#hackathon, when that section has a matching id.",
        "code": "<a href=\"events.html\">All events</a>\n<a href=\"events.html#hackathon\">The hackathon</a>\n<a href=\"../index.html\">Back to home</a>\n<img src=\"../images/team.jpg\" alt=\"Club members at the hackathon\">",
        "output": "Links reach the events page, jump to its hackathon section, return home, and load the team photo."
      },
      {
        "heading": "Helping visitors stay oriented",
        "explanation": "Consistent navigation, descriptive page titles and a clear h1 on each page tell visitors where they are. Larger sites add breadcrumbs, a trail like Home / Courses / CSC 101, built as a nav with an ordered list. A simple sitemap page listing every page helps visitors and search engines find everything, and a friendly custom error page rescues mistyped addresses.",
        "code": "<nav aria-label=\"Breadcrumb\">\n  <ol>\n    <li><a href=\"index.html\">Home</a></li>\n    <li><a href=\"courses.html\">Courses</a></li>\n    <li aria-current=\"page\">CSC 101</li>\n  </ol>\n</nav>"
      }
    ],
    "workedExamples": [
      {
        "title": "Build the shared nav for a club site",
        "prompt": "Write the header and nav used on every page of a three-page club site, marking Events as current.",
        "reasoning": [
          "Same links, same order, on every page.",
          "Relative file names keep the site portable.",
          "aria-current marks the page the visitor is on."
        ],
        "solution": "<header>\n  <h1>Robotics Club</h1>\n  <nav>\n    <ul>\n      <li><a href=\"index.html\">Home</a></li>\n      <li><a href=\"events.html\" aria-current=\"page\">Events</a></li>\n      <li><a href=\"contact.html\">Contact</a></li>\n    </ul>\n  </nav>\n</header>",
        "result": "A consistent menu where the current page is announced to assistive tools.",
        "whyItWorks": "Repeated structure is a feature: visitors learn the site once and reuse that knowledge everywhere."
      },
      {
        "title": "Spot and fix: links broken by a folder move",
        "prompt": "The events page moved into a pages folder, and its home link and image broke. Fix the paths.",
        "reasoning": [
          "From inside pages/, home is one level up: ../index.html.",
          "Images stayed at the top level, so the path is ../images/team.jpg.",
          "Test both after the change."
        ],
        "solution": "<!-- Before, from pages/events.html:\n     <a href=\"index.html\">Home</a>\n     <img src=\"images/team.jpg\" alt=\"Team\"> -->\n<a href=\"../index.html\">Home</a>\n<img src=\"../images/team.jpg\" alt=\"Club members testing their robot\">",
        "result": "Both resources resolve from the new location, and the site works again.",
        "whyItWorks": "Relative paths are directions from the current file. Moving a file changes the directions."
      }
    ],
    "guided": [
      {
        "prompt": "Plan a four-page site for a small bakery and write the nav block for the menu page, marking Menu as current.",
        "hints": [
          "Pages: home, menu, about, contact with lowercase file names.",
          "Nav lists all four in the same order everywhere.",
          "aria-current marks the menu link."
        ],
        "solution": "<!-- Files: index.html, menu.html, about.html, contact.html -->\n<header>\n  <h1>Sunrise Bakery</h1>\n  <nav>\n    <ul>\n      <li><a href=\"index.html\">Home</a></li>\n      <li><a href=\"menu.html\" aria-current=\"page\">Menu</a></li>\n      <li><a href=\"about.html\">About</a></li>\n      <li><a href=\"contact.html\">Contact</a></li>\n    </ul>\n  </nav>\n</header>",
        "explanation": "A planned file set and a shared nav keep the bakery site coherent as pages are added."
      }
    ],
    "misconceptions": [
      "Copying the header into each page is normal in plain HTML. Templates come later with other tools.",
      "A link that works on your computer can break when hosted if capitals or spaces creep into file names.",
      "More pages do not make a better site. Each page needs a clear job and a way back."
    ],
    "transfer": "In the Campus IDE, grow a frontend labs page into two linked pages with shared navigation, then move one into a subfolder and repair its paths. This is the exact structure your portfolio project will use next.",
    "recap": [
      "Plan pages and file names before coding; lowercase with hyphens.",
      "Repeat header, nav and footer; mark the current page.",
      "Relative links keep the site portable; ../ goes up a folder.",
      "Titles, headings and breadcrumbs keep visitors oriented."
    ],
    "practice": [
      {
        "prompt": "Write a nav linking index, about and contact pages.",
        "solution": "<nav>\n  <ul>\n    <li><a href=\"index.html\">Home</a></li>\n    <li><a href=\"about.html\">About</a></li>\n    <li><a href=\"contact.html\">Contact</a></li>\n  </ul>\n</nav>"
      },
      {
        "prompt": "From pages/staff.html, link back to index.html at the top level.",
        "solution": "<a href=\"../index.html\">Home</a>"
      },
      {
        "prompt": "Mark the About link as the current page.",
        "solution": "<a href=\"about.html\" aria-current=\"page\">About</a>"
      },
      {
        "prompt": "Link to the fees section on admissions.html.",
        "solution": "<a href=\"admissions.html#fees\">Admission fees</a>"
      },
      {
        "prompt": "Write a breadcrumb: Home, Events, Hackathon.",
        "solution": "<nav aria-label=\"Breadcrumb\">\n  <ol>\n    <li><a href=\"index.html\">Home</a></li>\n    <li><a href=\"events.html\">Events</a></li>\n    <li aria-current=\"page\">Hackathon</li>\n  </ol>\n</nav>"
      },
      {
        "prompt": "Rename 'My Gallery Page.html' to a safe file name and link to it.",
        "solution": "<!-- File name: my-gallery-page.html -->\n<a href=\"my-gallery-page.html\">Gallery</a>"
      }
    ]
  },
  "html-12": {
    "prerequisites": [
      "All previous lessons in this subject.",
      "You can validate a page and test it by keyboard."
    ],
    "sections": [
      {
        "heading": "Plan the page before coding",
        "explanation": "A portfolio answers three questions fast: who are you, what can you do, how can someone reach you? Sketch sections first: header, about, skills, projects, contact, footer. Gather a photo, screenshots and honest descriptions. Two finished projects beat six vague ones.",
        "checkpoint": "Write the three questions your portfolio must answer, in your own words."
      },
      {
        "heading": "Head and header",
        "explanation": "Write the full head from lesson 9: charset, viewport, title with name and role, description, and Open Graph tags so the link shares well with employers. The header carries your h1 name, a role line, and nav links to sections.",
        "code": "<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Emeka Obi - Student Web Developer</title>\n  <meta name=\"description\"\n        content=\"Portfolio of Emeka Obi, Software Engineering student building accessible websites with HTML, CSS and JavaScript.\">\n  <meta property=\"og:title\" content=\"Emeka Obi - Student Web Developer\">\n  <meta property=\"og:description\" content=\"Projects, skills and contact details.\">\n  <meta property=\"og:type\" content=\"website\">\n</head>"
      },
      {
        "heading": "About, skills and projects",
        "explanation": "About introduces you in a few honest sentences with a photo and alt text. Skills fit an unordered list. Each project is an article: heading, screenshot in a figure, what it does, what you learned, and a link. A table can show courses and confidence.",
        "code": "<section id=\"projects\">\n  <h2>Projects</h2>\n  <article>\n    <h3>Department Notice Board</h3>\n    <figure>\n      <img src=\"images/notice-board.jpg\"\n           alt=\"Screenshot of the notice board page listing three announcements\">\n      <figcaption>Built with semantic HTML in the Campus IDE.</figcaption>\n    </figure>\n    <p>A page where class reps post announcements.\n    I learned headings, lists and accessibility checks.</p>\n    <a href=\"notice-board.html\">View the notice board project</a>\n  </article>\n</section>",
        "output": "A project card in plain HTML: heading, described screenshot, summary and a working link."
      },
      {
        "heading": "Contact, footer and final checks",
        "explanation": "End with contact: an email link and a labelled form. The footer repeats your name. Then run the checklist: validate, tab by keyboard, check links and images, read the heading outline, view at phone width. Fix, then share.",
        "code": "<section id=\"contact\">\n  <h2>Contact</h2>\n  <form action=\"/contact\" method=\"post\">\n    <label for=\"c-name\">Your name</label>\n    <input id=\"c-name\" name=\"name\" type=\"text\" required>\n    <label for=\"c-email\">Email address</label>\n    <input id=\"c-email\" name=\"email\" type=\"email\" required>\n    <label for=\"c-msg\">Message</label>\n    <textarea id=\"c-msg\" name=\"message\" rows=\"4\" required></textarea>\n    <button type=\"submit\">Send message</button>\n  </form>\n</section>\n<footer>\n  <p>Emeka Obi, Software Engineering student.</p>\n</footer>",
        "checkpoint": "Which three checks will you run before sharing your portfolio link, and what does each one catch?"
      }
    ],
    "workedExamples": [
      {
        "title": "Assemble the portfolio skeleton",
        "prompt": "Write the full page structure, ready to fill in.",
        "reasoning": [
          "Skeleton and head first.",
          "Header with h1 and nav, main with sections.",
          "Footer closes the page."
        ],
        "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Emeka Obi - Student Web Developer</title>\n  <meta name=\"description\" content=\"Portfolio of Emeka Obi, Software Engineering student.\">\n</head>\n<body>\n  <header>\n    <h1>Emeka Obi</h1>\n    <p>Student web developer</p>\n    <nav>\n      <ul>\n        <li><a href=\"#about\">About</a></li>\n        <li><a href=\"#skills\">Skills</a></li>\n        <li><a href=\"#projects\">Projects</a></li>\n        <li><a href=\"#contact\">Contact</a></li>\n      </ul>\n    </nav>\n  </header>\n  <main>\n    <section id=\"about\"><h2>About</h2></section>\n    <section id=\"skills\"><h2>Skills</h2></section>\n    <section id=\"projects\"><h2>Projects</h2></section>\n    <section id=\"contact\"><h2>Contact</h2></section>\n  </main>\n  <footer><p>Emeka Obi</p></footer>\n</body>\n</html>",
        "result": "A valid frame whose nav jumps to each section.",
        "whyItWorks": "Structure first keeps the page coherent as content fills each region."
      },
      {
        "title": "Spot and fix: portfolio mistakes",
        "prompt": "A draft has h1 'Welcome', a photo with no alt, 'click here' links, and no viewport. Fix it.",
        "reasoning": [
          "The h1 should carry name and role.",
          "Add alt text describing the photo.",
          "Rewrite link text and add the viewport meta."
        ],
        "solution": "<!-- Before: <title>Welcome</title> no viewport\n     <h1>Welcome</h1> <img src=\"me.jpg\">\n     <a href=\"project.html\">click here</a> -->\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Emeka Obi - Student Web Developer</title>\n</head>\n<body>\n  <header><h1>Emeka Obi, Student Web Developer</h1></header>\n  <main>\n    <img src=\"images/emeka.jpg\" alt=\"Portrait of Emeka Obi smiling in the computer laboratory\">\n    <p><a href=\"notice-board.html\">View the notice board project</a></p>\n  </main>\n</body>",
        "result": "The page names its owner, fits phones, and describes photo and link.",
        "whyItWorks": "Employers judge details. The checklist catches them first."
      }
    ],
    "guided": [
      {
        "prompt": "Write your skills section: heading, intro sentence, four skills, strongest marked with strong.",
        "hints": [
          "Section with id skills and an h2.",
          "Unordered list, since order is not a sequence.",
          "strong marks the strongest skill by meaning."
        ],
        "solution": "<section id=\"skills\">\n  <h2>Skills</h2>\n  <p>Tools and languages I use in my coursework and projects:</p>\n  <ul>\n    <li><strong>HTML</strong>: semantic, accessible pages</li>\n    <li>CSS: layouts and responsive design</li>\n    <li>JavaScript: interactive pages</li>\n    <li>Git: version control for class projects</li>\n  </ul>\n</section>",
        "explanation": "A themed section; strong highlights the lead skill."
      }
    ],
    "misconceptions": [
      "A portfolio is not a diary. Show finished work and what you learned.",
      "Plain HTML is the correct first version. CSS styles this page next.",
      "Do not claim skills you cannot show. Link claims to projects."
    ],
    "transfer": "Keep this portfolio in the Campus IDE. CSS will style this same page, JavaScript will make it interactive. Add frontend labs projects each semester.",
    "recap": [
      "Plan sections: about, skills, projects, contact.",
      "Full head with title, description, viewport and social tags.",
      "Semantic regions, described images, descriptive links.",
      "Validate and keyboard test before sharing."
    ],
    "practice": [
      {
        "prompt": "Write the about section with a photo and two sentences.",
        "solution": "<section id=\"about\">\n  <h2>About</h2>\n  <img src=\"images/portrait.jpg\" alt=\"Portrait of Adaeze in the faculty library\">\n  <p>I am Adaeze, a 100 level Software Engineering student.</p>\n  <p>I enjoy building pages that work for everyone.</p>\n</section>"
      },
      {
        "prompt": "Write a projects article with heading, description and link.",
        "solution": "<article>\n  <h3>Class Timetable Page</h3>\n  <p>A timetable built with an accessible table.</p>\n  <a href=\"timetable.html\">View the timetable project</a>\n</article>"
      },
      {
        "prompt": "Add a table of two courses and your confidence level.",
        "solution": "<table>\n  <caption>Courses and confidence</caption>\n  <tr><th scope=\"col\">Course</th><th scope=\"col\">Confidence</th></tr>\n  <tr><td>HTML</td><td>Confident</td></tr>\n  <tr><td>CSS</td><td>Learning</td></tr>\n</table>"
      },
      {
        "prompt": "Write the footer with your name and an email link.",
        "solution": "<footer>\n  <p>Adaeze Okafor - <a href=\"mailto:adaeze@example.com\">adaeze@example.com</a></p>\n</footer>"
      },
      {
        "prompt": "Add nav links to about, projects and contact sections.",
        "solution": "<nav>\n  <ul>\n    <li><a href=\"#about\">About</a></li>\n    <li><a href=\"#projects\">Projects</a></li>\n    <li><a href=\"#contact\">Contact</a></li>\n  </ul>\n</nav>"
      }
    ]
  }
};
