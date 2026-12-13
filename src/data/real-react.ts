import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const REACT_LESSONS: AcademicLesson[] = [
  {
    "id": "react-1",
    "courseId": "react",
    "module": 1,
    "title": "Why components: thinking in pieces of interface",
    "outcome": "Break a page into small reusable components and explain what React does for you.",
    "minutes": 55,
    "lesson": "React builds interfaces from components: small functions that return a description of one piece of screen, such as a course card or a header. You describe what the screen should look like for the current data, and React updates the real page when data changes. This replaces hand-written code that finds elements and edits them one by one.",
    "example": "A timetable page repeats one CourseCard component for each course, passing different data each time, instead of copying the same HTML twelve times.",
    "task": "On paper or in a text file, split a campus noticeboard page into components. Name each one, list the data it needs, and mark which pieces repeat. Note: the Campus IDE previews plain HTML, CSS and JavaScript; it does not compile JSX or install packages, so React itself runs in a local Vite project (lesson 10 sets one up).",
    "questions": [
      {
        "prompt": "What is a React component?",
        "options": [
          "A database table",
          "A function that returns a description of part of the interface",
          "A CSS file",
          "A browser plugin"
        ],
        "answer": 1,
        "why": "A component is a reusable function describing one piece of screen."
      },
      {
        "prompt": "In React you mainly describe...",
        "options": [
          "Every DOM edit step by step",
          "What the screen should look like for the current data",
          "The server hardware",
          "SQL queries"
        ],
        "answer": 1,
        "why": "React is declarative: you describe the result and React works out the page updates."
      },
      {
        "prompt": "Why split a page into components?",
        "options": [
          "To make files longer",
          "So repeated pieces are written once and reused with different data",
          "Because HTML cannot repeat",
          "To avoid JavaScript"
        ],
        "answer": 1,
        "why": "Reuse with different data is the main win, plus each piece is easier to read and test."
      }
    ],
    "terms": [
      "Component",
      "React",
      "Render",
      "Declarative",
      "Reuse",
      "Interface"
    ]
  },
  {
    "id": "react-2",
    "courseId": "react",
    "module": 2,
    "title": "JSX and props: passing data into components",
    "outcome": "Write JSX correctly and pass data into components with props.",
    "minutes": 60,
    "lesson": "JSX lets you write HTML-like markup inside JavaScript. Curly braces drop JavaScript values into the markup. Props are the data a parent passes to a child component, like arguments to a function. Props flow one way, from parent to child, and a child must never change its own props.",
    "example": "A PriceTag component receives amount as a prop: <PriceTag amount={1500} /> renders 1500 naira, and the same component shows any amount.",
    "task": "In a local Vite project, build a StudentBadge component that receives name, course and level as props, then render three badges with different data. If you have no computer access yet, write the code in a text file and trace what each badge shows.",
    "questions": [
      {
        "prompt": "In JSX, which attribute sets a CSS class?",
        "options": [
          "class",
          "className",
          "cssClass",
          "style-class"
        ],
        "answer": 1,
        "why": "class is a reserved word in JavaScript, so JSX uses className."
      },
      {
        "prompt": "How do you show the value of a variable price inside JSX?",
        "options": [
          "$price",
          "{price}",
          "price()",
          "#price"
        ],
        "answer": 1,
        "why": "Curly braces embed a JavaScript expression in JSX."
      },
      {
        "prompt": "A child component receives props. It should...",
        "options": [
          "Change them when needed",
          "Treat them as read-only and ask the parent to change data",
          "Delete them after rendering",
          "Store them in CSS"
        ],
        "answer": 1,
        "why": "Props are read-only for the child; data flows down from the parent."
      }
    ],
    "terms": [
      "JSX",
      "Props",
      "Curly braces",
      "className",
      "Parent",
      "Child"
    ]
  },
  {
    "id": "react-3",
    "courseId": "react",
    "module": 3,
    "title": "State and events: making components respond",
    "outcome": "Use useState and event handlers so clicks and typing update the screen.",
    "minutes": 65,
    "lesson": "State is data a component remembers between renders, such as a count, a typed name or whether a menu is open. useState gives you the value and a setter function. Calling the setter with a new value tells React to re-render with that value. Events such as onClick and onChange connect user actions to those setters.",
    "example": "A like button keeps count in state; each click calls setCount(count + 1) and React redraws the button with the new number.",
    "task": "Build a counter for hostel visitors with plus and minus buttons, never going below zero. Then build a name input that greets the typist live. Run both in your Vite project and test the zero boundary.",
    "questions": [
      {
        "prompt": "What does useState return?",
        "options": [
          "Only the value",
          "The value and a function to update it",
          "A DOM element",
          "A CSS class"
        ],
        "answer": 1,
        "why": "useState returns a pair: current value and its setter."
      },
      {
        "prompt": "To increase count by one on click, you write...",
        "options": [
          "count++ in the JSX",
          "setCount(count + 1) in the handler",
          "count = count + 1 anywhere",
          "this.count += 1"
        ],
        "answer": 1,
        "why": "State changes go through the setter so React knows to re-render."
      },
      {
        "prompt": "onChange on an input fires when...",
        "options": [
          "The page loads",
          "The user types or edits the value",
          "The input is styled",
          "The form is deleted"
        ],
        "answer": 1,
        "why": "onChange runs on every edit, giving you the new value."
      }
    ],
    "terms": [
      "State",
      "useState",
      "Setter",
      "Event handler",
      "onClick",
      "Re-render"
    ]
  },
  {
    "id": "react-4",
    "courseId": "react",
    "module": 4,
    "title": "Lists, keys and forms: rendering collections",
    "outcome": "Render lists with map and stable keys, and handle form submission properly.",
    "minutes": 65,
    "lesson": "Most screens show collections: courses, notices, orders. In React you turn an array into elements with map, giving each element a stable key so React can track identity across renders. Forms gather input into state and handle submission with onSubmit, preventing the browser default page reload.",
    "example": "A course list maps over an array of courses, rendering one row per course with key set to the course code.",
    "task": "Build a notice list from an array of at least five notices, each with an id, title and date. Add a form that appends a new notice to the list without reloading the page, and reject empty titles with a message.",
    "questions": [
      {
        "prompt": "What should a list key be?",
        "options": [
          "The array index always",
          "A stable unique id for that item",
          "A random number each render",
          "The item title length"
        ],
        "answer": 1,
        "why": "Keys must be stable and unique so React tracks items correctly when the list changes."
      },
      {
        "prompt": "In a React form handler, event.preventDefault() stops...",
        "options": [
          "Typing",
          "The browser reloading the page on submit",
          "State updates",
          "CSS loading"
        ],
        "answer": 1,
        "why": "Without it, submission reloads the page and your state is lost."
      },
      {
        "prompt": "To add an item to a state array you should...",
        "options": [
          "push into the array",
          "Create a new array with the item included",
          "Use array.length = 0",
          "Sort the array in place"
        ],
        "answer": 1,
        "why": "A new array reference signals React to re-render with the added item."
      }
    ],
    "terms": [
      "map",
      "Key",
      "List rendering",
      "onSubmit",
      "preventDefault",
      "Validation"
    ]
  },
  {
    "id": "react-5",
    "courseId": "react",
    "module": 5,
    "title": "Effects and fetching data from an API",
    "outcome": "Use useEffect to load data, and handle loading, error and empty states honestly.",
    "minutes": 70,
    "lesson": "Rendering should be pure: given props and state, describe the screen. Side effects such as fetching data, timers or subscriptions belong in useEffect, which runs after rendering. A fetch needs three honest states: loading, error and success, plus cleanup so late responses do not update a screen that has moved on.",
    "example": "A notices page shows Loading, then either the fetched notices or a clear error message with a retry button if the network failed.",
    "task": "Fetch a public list, such as posts from a test API your lecturer approves, in your Vite project. Show loading, error with retry, and the first ten results. Turn off your network once and confirm the error state appears instead of a blank page.",
    "questions": [
      {
        "prompt": "Where does data fetching belong in a component?",
        "options": [
          "Directly in the render body",
          "Inside useEffect",
          "In the CSS file",
          "In a prop"
        ],
        "answer": 1,
        "why": "Fetching is a side effect; useEffect runs it after rendering."
      },
      {
        "prompt": "An empty dependency array [] means the effect runs...",
        "options": [
          "On every render",
          "Once after the first render",
          "Never",
          "Only on click"
        ],
        "answer": 1,
        "why": "With no dependencies, the effect runs once after mounting."
      },
      {
        "prompt": "A good fetch UI shows...",
        "options": [
          "Only the success case",
          "Loading, error and success states",
          "A blank page while waiting",
          "The raw error object"
        ],
        "answer": 1,
        "why": "Users need feedback for waiting and failure, not just success."
      }
    ],
    "terms": [
      "useEffect",
      "Side effect",
      "Dependency array",
      "Fetch",
      "Loading state",
      "Cleanup"
    ]
  },
  {
    "id": "react-6",
    "courseId": "react",
    "module": 6,
    "title": "Routing concepts: many pages in one app",
    "outcome": "Explain client-side routing, links, route parameters and protected pages.",
    "minutes": 55,
    "lesson": "A React app is one HTML page; routing swaps components as the URL changes, without full page reloads. A router library such as React Router maps paths like /courses and /courses/:id to components. Links change the URL, parameters carry ids, and layout components keep shared headers and navigation around changing content.",
    "example": "A campus app has / for home, /courses for the list and /courses/csc-101 for one course, all rendered by React while the header stays put.",
    "task": "Design routes for a hostel finder: list, detail, favourites and login. Write the path, component and any parameter for each. If React Router is available in your project, wire the routes; note that installing packages needs your local Vite project, not the Campus IDE.",
    "questions": [
      {
        "prompt": "Client-side routing means...",
        "options": [
          "The server sends a new HTML page per click",
          "React swaps components as the URL changes, without full reloads",
          "CSS hides pages",
          "The browser has no URL"
        ],
        "answer": 1,
        "why": "The URL changes and React renders the matching component in place."
      },
      {
        "prompt": "In /courses/:id, the :id part is...",
        "options": [
          "A CSS class",
          "A route parameter carrying a value like csc-101",
          "A comment",
          "A query string"
        ],
        "answer": 1,
        "why": "Parameters capture part of the path for the component to use."
      },
      {
        "prompt": "Why use the router Link instead of a plain a href to an internal page?",
        "options": [
          "Link is styled better",
          "A plain anchor reloads the whole page and loses app state",
          "Anchors do not work in React",
          "Link fetches data"
        ],
        "answer": 1,
        "why": "Link changes the route without a reload, preserving state and speed."
      }
    ],
    "terms": [
      "Router",
      "Route",
      "Link",
      "Parameter",
      "Layout",
      "Nested route"
    ]
  },
  {
    "id": "react-7",
    "courseId": "react",
    "module": 7,
    "title": "Styling and responsive components",
    "outcome": "Style components with CSS classes, conditional styles and mobile-first responsive layout.",
    "minutes": 60,
    "lesson": "React does not replace CSS. You style components with className and ordinary stylesheets, or scoped approaches your project chooses. Conditional classes reflect state, such as an active tab. Responsive design starts from the small phone screen most students use, then widens with media queries, flexible layout and touch-friendly targets.",
    "example": "A course grid shows one column on a phone, two on a tablet and three on a desktop, using the same component and CSS grid.",
    "task": "Style your course cards: a responsive grid, a visible focus outline, and an active state toggled by click. Test at a narrow phone width first, then widen. Check text remains readable and buttons are easy to tap.",
    "questions": [
      {
        "prompt": "How do you apply a CSS class in JSX?",
        "options": [
          "class=\"card\"",
          "className=\"card\"",
          "css=\"card\"",
          "style-class=\"card\""
        ],
        "answer": 1,
        "why": "JSX uses className because class is a JavaScript keyword."
      },
      {
        "prompt": "Mobile-first design means...",
        "options": [
          "Design desktop, shrink later",
          "Start with the small screen, add layout as space grows",
          "Only phones matter",
          "Hide content on mobile"
        ],
        "answer": 1,
        "why": "Base styles serve phones; media queries enhance wider screens."
      },
      {
        "prompt": "An active tab style based on state is best done with...",
        "options": [
          "Editing the DOM directly",
          "A conditional className from state",
          "A separate page",
          "Inline styles everywhere"
        ],
        "answer": 1,
        "why": "State decides the class; CSS decides how active looks."
      }
    ],
    "terms": [
      "className",
      "Conditional class",
      "Media query",
      "Flexbox",
      "Grid",
      "Responsive"
    ]
  },
  {
    "id": "react-8",
    "courseId": "react",
    "module": 8,
    "title": "TypeScript in React: typed props and state",
    "outcome": "Add TypeScript types to props, state and events so mistakes fail at build time.",
    "minutes": 65,
    "lesson": "TypeScript adds types to JavaScript and checks them before the code runs. In React, typed props document what a component needs and catch wrong data early: passing text where a number belongs becomes a build error, not a broken screen. Vite offers a react-ts template so new projects start typed.",
    "example": "A CourseCard typed with code string, units number rejects units=\"three\" at build time, before any student sees it.",
    "task": "Convert one component, such as CourseCard or StudentBadge, to TypeScript in a react-ts Vite project. Type its props and one state value, then deliberately pass a wrong type and read the error message before fixing it.",
    "questions": [
      {
        "prompt": "Typed props help because...",
        "options": [
          "They make CSS faster",
          "Wrong data fails at build time instead of breaking the screen",
          "They remove JavaScript",
          "Browsers run types natively"
        ],
        "answer": 1,
        "why": "Type checking catches mismatches before users see them."
      },
      {
        "prompt": "useState<number>(0) means the state...",
        "options": [
          "Is always 0",
          "Holds numbers, starting at 0",
          "Holds text",
          "Cannot change"
        ],
        "answer": 1,
        "why": "The generic declares the state type; the argument is the start value."
      },
      {
        "prompt": "An optional prop is written as...",
        "options": [
          "name?: string",
          "name!: string",
          "name: string?",
          "optional name"
        ],
        "answer": 0,
        "why": "The question mark marks a prop that may be omitted."
      }
    ],
    "terms": [
      "TypeScript",
      "Type",
      "Interface",
      "Typed props",
      "Generics",
      "Build error"
    ]
  },
  {
    "id": "react-9",
    "courseId": "react",
    "module": 9,
    "title": "Testing and debugging React components",
    "outcome": "Debug with developer tools and write component tests that check behaviour, not internals.",
    "minutes": 65,
    "lesson": "Debugging React means inspecting props, state and rendering, not guessing. Browser developer tools show errors and network requests; React DevTools shows the component tree with live props and state. Tests render a component, interact as a user would, and assert what appears, so refactors that keep behaviour keep passing.",
    "example": "A counter test clicks the plus button twice and expects the text Count: 2, checking behaviour rather than internal variable names.",
    "task": "Debug one broken component on purpose: break a prop name, read the error, and fix it using the console and component tree. Then write two tests for a counter or form: one for rendering, one for interaction. Note honestly if your setup lacks a test runner and what you would install locally.",
    "questions": [
      {
        "prompt": "A good component test checks...",
        "options": [
          "Internal variable names",
          "What the user sees and can do",
          "CSS file length",
          "The build folder"
        ],
        "answer": 1,
        "why": "Behaviour tests survive refactors that keep the experience the same."
      },
      {
        "prompt": "React DevTools mainly shows...",
        "options": [
          "Server logs",
          "The component tree with props and state",
          "Database rows",
          "Network cables"
        ],
        "answer": 1,
        "why": "It inspects live components, their props and their state."
      },
      {
        "prompt": "A key warning in the console usually means...",
        "options": [
          "CSS is missing",
          "List items lack stable unique keys",
          "The server is down",
          "Fonts failed"
        ],
        "answer": 1,
        "why": "React warns when list identity is missing or duplicated."
      }
    ],
    "terms": [
      "React DevTools",
      "Console error",
      "Component test",
      "Assertion",
      "User event",
      "Regression"
    ]
  },
  {
    "id": "react-10",
    "courseId": "react",
    "module": 10,
    "title": "Project, deployment and portfolio",
    "outcome": "Plan, build, deploy and present a complete React project honestly.",
    "minutes": 70,
    "lesson": "A portfolio project proves you can finish: a real problem, working features, honest states and a live link. Build small and complete rather than large and broken. Deploy the production build to a static host, verify it on a phone, and write a README that says what it does, how to run it and what its limits are.",
    "example": "A hostel finder with search, detail pages and favourites, deployed live, beats a half-built social network that only runs on your laptop.",
    "task": "Ship your project: run the production build locally, deploy it, open the live link on a phone, and write the README. List known limits plainly. If deployment needs an account you do not have, prepare everything and state exactly which step waits on you.",
    "questions": [
      {
        "prompt": "npm run build produces...",
        "options": [
          "A development server",
          "Optimised static files ready to host",
          "A database",
          "Node modules"
        ],
        "answer": 1,
        "why": "The build compiles and optimises the app into static files for hosting."
      },
      {
        "prompt": "A good portfolio README includes...",
        "options": [
          "Only screenshots",
          "What it does, how to run it, features and known limits",
          "Your passwords",
          "Copied marketing claims"
        ],
        "answer": 1,
        "why": "Honest scope and run instructions help reviewers trust the work."
      },
      {
        "prompt": "Secret API keys in a frontend app are...",
        "options": [
          "Safe if hidden in code",
          "Visible to anyone who inspects the shipped files",
          "Encrypted by React",
          "Stored in CSS"
        ],
        "answer": 1,
        "why": "Anything shipped to the browser can be read; secrets belong on a server."
      }
    ],
    "terms": [
      "Production build",
      "Deploy",
      "README",
      "Portfolio",
      "Environment variable",
      "Static host"
    ]
  }
];

export const REACT_DEEP: Record<string, DeepLesson> = {
  "react-1": {
    "prerequisites": [
      "You can write HTML elements, CSS classes and basic JavaScript functions.",
      "You know what a function argument and a return value are."
    ],
    "sections": [
      {
        "heading": "The problem components solve",
        "explanation": "A hand-written page repeats markup for every course card, notice or product. When the design changes, you edit every copy and miss one. A component writes that piece once. Each use supplies different data, so one definition produces many consistent cards. Fix the component and every card improves.",
        "code": "function CourseCard() {\n  return <article className=\"card\">CSC 101</article>;\n}",
        "output": "One card showing CSC 101.",
        "checkpoint": "Name two repeated pieces on a page you use daily."
      },
      {
        "heading": "Declarative: describe, do not poke",
        "explanation": "With plain JavaScript you often find an element and change its text, class or children yourself, step by step. In React you describe the screen for the current data: if the student is logged in, show a greeting, otherwise show a login button. When data changes, React updates only the parts that differ.",
        "code": "function Greeting({ name }) {\n  return name ? <p>Hello, {name}</p> : <p>Please log in</p>;\n}",
        "output": "Hello, Ada when name is Ada; Please log in when name is empty.",
        "checkpoint": "What should the screen show when the cart is empty? Describe it, do not code the DOM edits."
      },
      {
        "heading": "A component is just a function",
        "explanation": "A React component is a JavaScript function whose name starts with a capital letter and which returns JSX, the HTML-like syntax of the next lesson. Capital letters matter: React treats lowercase tags as built-in HTML elements and capitalised names as your components. Components use other components like building blocks.",
        "code": "function Header() { return <header>Campus</header>; }\nfunction Page() { return <div><Header /><p>Welcome</p></div>; }",
        "output": "A header above a welcome paragraph.",
        "checkpoint": "Why must Header start with a capital H?"
      },
      {
        "heading": "Where React runs, honestly",
        "explanation": "React code needs a build step to turn JSX into plain JavaScript the browser understands. Use Vite on your own computer: install Node.js, create the project, run the dev server. The Campus IDE previews plain HTML, CSS and JavaScript; it does not install packages or compile JSX, so run React locally.",
        "code": "npm create vite@latest campus-app -- --template react\ncd campus-app\nnpm install\nnpm run dev",
        "output": "A local address such as http://localhost:5173 showing the starter page.",
        "checkpoint": "Which tool compiles your JSX: the browser, Vite, or the Campus IDE?"
      }
    ],
    "workedExamples": [
      {
        "title": "Split a noticeboard page",
        "prompt": "A noticeboard shows a header, a search box and many notices. Split it into components.",
        "reasoning": [
          "Find repeating pieces: each notice.",
          "Find pieces with one job: header, search box, notice list.",
          "Name components by job, in PascalCase."
        ],
        "solution": "Header, SearchBox, NoticeList, NoticeCard. NoticeList renders one NoticeCard per notice with its title and date.",
        "result": "Four components, with NoticeCard reused for every notice.",
        "whyItWorks": "Repetition plus single jobs give natural component boundaries."
      },
      {
        "title": "Spot the mistake: lowercase component",
        "prompt": "A student writes function card() { return <p>Hi</p>; } and uses <card />. Nothing from the function appears. Why?",
        "reasoning": [
          "React decides by the first letter of the tag name.",
          "Lowercase means a built-in HTML element, and card is not one.",
          "The function is never called as a component."
        ],
        "solution": "Rename it Card and use <Card />. Capitalised names tell React to call your function.",
        "result": "The greeting renders.",
        "whyItWorks": "The capital letter is the signal React uses, not a style preference."
      },
      {
        "title": "One component, many cards",
        "prompt": "Show three courses without copying markup three times.",
        "reasoning": [
          "Write CourseCard once, taking the course name as data.",
          "Use it three times with different names.",
          "Changing the card design later means editing one place."
        ],
        "solution": "CourseCard takes name and renders it in an article; use it for CSC 101, MTH 101 and GST 101.",
        "result": "Three cards, one definition.",
        "whyItWorks": "Data differs per use; structure is written once."
      }
    ],
    "guided": [
      {
        "prompt": "Split a hostel listing page into components. List each component, the data it needs, and which one repeats.",
        "hints": [
          "Look for repeated shapes first: each hostel listing.",
          "Give the page shell, filters and list their own components.",
          "Write data needs as short lists, such as name, price, distance."
        ],
        "solution": "HostelPage holds Header, FilterBar, HostelList. HostelList renders repeating HostelCard needing name, price, distance, photo.",
        "explanation": "The repeated card carries the data that changes; the shell components organise the page."
      }
    ],
    "misconceptions": [
      "React is not a programming language; it is a JavaScript library, so JavaScript skill still matters.",
      "Components are not pages. One page is usually many small components composed together.",
      "React does not remove HTML and CSS. Components return markup and still need styling."
    ],
    "transfer": "Sketch components of a site you use, mark repeating ones, list data each needs, and name one change that updates the whole page.",
    "recap": [
      "A component is a capitalised function describing one piece of interface.",
      "You describe the screen for current data; React updates the page.",
      "Repeated pieces are written once and reused with different data.",
      "JSX needs a build step such as Vite; the Campus IDE previews plain web files."
    ],
    "practice": [
      {
        "prompt": "Why does React require component names to start with a capital letter?",
        "solution": "So React can tell your components apart from built-in HTML tags, which are lowercase."
      },
      {
        "prompt": "A shop page shows 40 products with the same layout. How many product components do you write, and why?",
        "solution": "One. It is reused 40 times with different data, so design fixes happen in one place."
      },
      {
        "prompt": "Describe, in words, what a login area should show when logged in and when logged out.",
        "solution": "Logged in: greeting with the user name and a logout option. Logged out: a login button or form. React picks based on data."
      },
      {
        "prompt": "What does the Campus IDE not do for React, and what do you use instead?",
        "solution": "It does not compile JSX or install packages. Use a local Vite project with Node.js for real React work."
      },
      {
        "prompt": "Name the components for a music app song list.",
        "solution": "SongList rendering repeated SongRow components, plus a PlayerBar and a SearchBox. SongRow needs title, artist and duration."
      }
    ]
  },
  "react-2": {
    "prerequisites": [
      "You can define and call a JavaScript function with arguments.",
      "You know HTML attributes such as class, src and alt."
    ],
    "sections": [
      {
        "heading": "JSX rules that differ from HTML",
        "explanation": "JSX looks like HTML but follows JavaScript rules. Every tag must close, so an image is written with a trailing slash. The class attribute becomes className and for becomes htmlFor. A component returns one top-level element; wrap siblings in a div or an empty fragment <> </> when you need no extra box on the page.",
        "code": "function Photo() {\n  return <img src=\"/hostel.jpg\" alt=\"Hostel front\" className=\"photo\" />;\n}",
        "output": "An image with the photo class applied.",
        "checkpoint": "Rewrite <br> and <input> as valid JSX."
      },
      {
        "heading": "Curly braces mean JavaScript",
        "explanation": "Inside JSX, curly braces switch back to JavaScript: variables, calculations and function calls all work there. Text outside braces is literal. This is how data reaches the screen. Strings in attributes use quotes; numbers, booleans and variables use braces. Writing amount=\"1500\" passes text, while amount={1500} passes a number you can calculate with.",
        "code": "const fare = 600;\nconst trips = 5;\n<p>Total: {fare * trips} naira</p>",
        "output": "Total: 3000 naira",
        "checkpoint": "What renders for <p>{2 + 3}</p> and for <p>2 + 3</p>?"
      },
      {
        "heading": "Props: arguments for components",
        "explanation": "Props are how a parent gives a child its data. The parent writes attributes on the component tag; the child receives them as one object, usually unpacked in the parameter list. Give props clear names and pass only what the child needs. A child that needs a whole course object can receive it as one prop instead of six separate ones.",
        "code": "function CourseCard({ code, title, units }) {\n  return <article><h3>{code}</h3><p>{title} ({units} units)</p></article>;\n}\n<CourseCard code=\"CSC 101\" title=\"Intro to Computing\" units={3} />",
        "output": "A card: CSC 101, Intro to Computing (3 units).",
        "checkpoint": "Which props does a HostelCard need? Name four."
      },
      {
        "heading": "One-way data flow",
        "explanation": "Data flows down: parents own data and pass it to children as props. Children display it and report events upward later through callback props. A child editing its props directly breaks this: the parent still holds the old value and the screen disagrees with the data. When a child needs different data, the parent changes what it passes.",
        "code": "function Page() {\n  const level = 100;\n  return <Badge level={level} />;\n}",
        "output": "Badge receives level 100 from its parent.",
        "checkpoint": "Who owns the level value here, Page or Badge?"
      }
    ],
    "workedExamples": [
      {
        "title": "A reusable price tag",
        "prompt": "Build a PriceTag that shows any amount in naira.",
        "reasoning": [
          "The amount changes per use, so it arrives as a prop.",
          "Render the amount inside curly braces with the word naira.",
          "Use it twice with different amounts to prove reuse."
        ],
        "solution": "function PriceTag({ amount }) { return <p>{amount} naira</p>; } used as <PriceTag amount={1500} /> and <PriceTag amount={2500} />.",
        "result": "Two tags showing 1500 naira and 2500 naira.",
        "whyItWorks": "The prop carries the changing part; the wording is written once."
      },
      {
        "title": "Spot the mistake: class and unclosed tag",
        "prompt": "A student writes <div class=\"card\"><img src=\"a.jpg\"></div> and the build fails. Find both errors.",
        "reasoning": [
          "JSX is JavaScript, so class must be className.",
          "Every JSX tag must close, including img.",
          "Fix both, not just the first error shown."
        ],
        "solution": "Write <div className=\"card\"><img src=\"a.jpg\" alt=\"\" /></div>. The build then compiles.",
        "result": "The card renders with its image.",
        "whyItWorks": "JSX strictness catches HTML habits early, at build time."
      },
      {
        "title": "Passing an object prop",
        "prompt": "A course has code, title and units. Pass it to CourseCard as one prop.",
        "reasoning": [
          "Group related fields into one object in the parent.",
          "Pass it with braces: course={course}.",
          "Read fields with dots inside the child."
        ],
        "solution": "const course = { code: \"MTH 101\", title: \"Algebra\", units: 3 }; <CourseCard course={course} /> and inside, {course.code} and {course.title}.",
        "result": "The card shows MTH 101 and Algebra.",
        "whyItWorks": "One object prop keeps related data together as it grows."
      }
    ],
    "guided": [
      {
        "prompt": "Write a StudentBadge receiving name, course and level. Render it for two different students.",
        "hints": [
          "Unpack the three props in the parameter list.",
          "Show each value in its own element with braces.",
          "Call the component twice with different attributes."
        ],
        "solution": "function StudentBadge({ name, course, level }) { return <section><h3>{name}</h3><p>{course}, {level} level</p></section>; } then <StudentBadge name=\"Adaeze\" course=\"Software Engineering\" level={100} /> and a second badge for another student.",
        "explanation": "Props make one badge definition serve every student."
      }
    ],
    "misconceptions": [
      "JSX is not HTML pasted into JavaScript; it compiles to JavaScript function calls, hence className and closing tags.",
      "Props are not global variables. A child only sees what its parent passes.",
      "Passing amount=\"1500\" and amount={1500} differ: text versus number."
    ],
    "transfer": "Design props for a bus ticket component and a weather card. For each, list prop names with example values, mark which are numbers, and write one use of each component.",
    "recap": [
      "JSX needs closed tags, className, and one top-level element or fragment.",
      "Curly braces embed JavaScript values and expressions.",
      "Props pass data from parent to child and are read-only in the child.",
      "Quotes pass text; braces pass numbers, booleans and objects."
    ],
    "practice": [
      {
        "prompt": "Fix this JSX: <p class=\"note\">Fees due<br></p>",
        "solution": "<p className=\"note\">Fees due<br /></p>: className replaces class and br must close."
      },
      {
        "prompt": "What does <p>{'CSC ' + 101}</p> render?",
        "solution": "CSC 101, because the braces evaluate the JavaScript expression."
      },
      {
        "prompt": "A child needs to show a new name. Who changes the data?",
        "solution": "The parent. It passes a different name prop; the child never edits its props."
      },
      {
        "prompt": "Write a use of Greeting passing name Adaeze and level 200 as a number.",
        "solution": "<Greeting name=\"Adaeze\" level={200} /> with braces for the number."
      },
      {
        "prompt": "Why wrap two sibling elements in a fragment instead of a div?",
        "solution": "A fragment groups them without adding an extra box that could break layout or CSS."
      }
    ]
  },
  "react-3": {
    "prerequisites": [
      "You can pass props and write JSX with curly braces.",
      "You know arrow functions and how click handlers work in plain JavaScript."
    ],
    "sections": [
      {
        "heading": "Why plain variables fail",
        "explanation": "A normal variable inside a component resets every time the function runs, and changing it does not tell React to redraw. State solves both: React stores the value outside the function run and re-renders when the setter is called. Rule of thumb: if the screen must change when a value changes, that value belongs in state or props.",
        "code": "import { useState } from \"react\";\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <p>Visitors: {count}</p>;\n}",
        "output": "Visitors: 0 at first render.",
        "checkpoint": "Which values on a login page belong in state?"
      },
      {
        "heading": "Events call setters",
        "explanation": "Handlers are functions you pass, not calls you make. onClick={handleClick} passes the function; onClick={handleClick()} would call it during rendering. Inside the handler, call the setter with the next value. When the next value depends on the previous one, use the updater form setCount(prev => prev + 1), which stays correct even if updates batch together.",
        "code": "function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(prev => prev + 1)}>Count: {count}</button>;\n}",
        "output": "Each click raises the shown count by one.",
        "checkpoint": "Why is onClick={handleClick()} wrong?"
      },
      {
        "heading": "Typing into state",
        "explanation": "A controlled input shows a state value and updates it on every keystroke: value={name} with onChange reading event.target.value. The state is the single source of truth, so validation, character counts and live previews read the same value. If you set value without onChange, the input freezes because React keeps resetting it to the state.",
        "code": "const [name, setName] = useState(\"\");\n<input value={name} onChange={e => setName(e.target.value)} />\n<p>Hello, {name}</p>",
        "output": "Typing Ada shows Hello, Ada as you type.",
        "checkpoint": "What breaks if you keep value but remove onChange?"
      },
      {
        "heading": "State lives where it is needed",
        "explanation": "Keep state in the lowest component that needs it, but lift it up when siblings must share. A search box and a results list both need the query, so their parent holds it and passes value down to one and results to the other. State placed too high re-renders more than needed; too low and siblings cannot agree.",
        "code": "function SearchPage() {\n  const [query, setQuery] = useState(\"\");\n  return <div><SearchBox query={query} onQuery={setQuery} /><Results query={query} /></div>;\n}",
        "output": "Typing in SearchBox updates Results through shared parent state.",
        "checkpoint": "Why can Results not own the query alone here?"
      }
    ],
    "workedExamples": [
      {
        "title": "A visitor counter with a floor",
        "prompt": "Plus and minus buttons change a count that must never go below zero.",
        "reasoning": [
          "Hold count in state starting at 0.",
          "Plus uses the updater form.",
          "Minus clamps at zero with Math.max."
        ],
        "solution": "const [count, setCount] = useState(0); plus: setCount(prev => prev + 1); minus: setCount(prev => Math.max(0, prev - 1)); display {count}.",
        "result": "Clicking minus at zero keeps the count at zero.",
        "whyItWorks": "Clamping in the updater enforces the rule in one place."
      },
      {
        "title": "Spot the mistake: mutating state",
        "prompt": "A student keeps a list in state and pushes into it: items.push(newItem); setItems(items); The screen does not update. Why?",
        "reasoning": [
          "push mutates the same array React already holds.",
          "React compares references and sees the same array, so it may skip re-rendering.",
          "Create a new array instead."
        ],
        "solution": "Use setItems(prev => [...prev, newItem]). The new array reference tells React something changed.",
        "result": "The new item appears.",
        "whyItWorks": "State updates need new values, not edits to the old object or array."
      },
      {
        "title": "Show and hide a menu",
        "prompt": "A button toggles whether a menu is visible.",
        "reasoning": [
          "Boolean state open, starting false.",
          "The button flips it with the updater form.",
          "Render the menu only when open is true."
        ],
        "solution": "const [open, setOpen] = useState(false); <button onClick={() => setOpen(prev => !prev)}>Menu</button> {open && <nav>Links</nav>}",
        "result": "Each click shows or hides the menu.",
        "whyItWorks": "Conditional rendering with && shows content only when the condition holds."
      }
    ],
    "guided": [
      {
        "prompt": "Build a data balance widget: start at 3 GB, a Use 0.5 GB button reduces it, never below zero, and a warning shows under 1 GB.",
        "hints": [
          "State holds the balance as a number.",
          "The button subtracts with Math.max clamping.",
          "Render the warning with balance < 1 && ..."
        ],
        "solution": "const [balance, setBalance] = useState(3); button onClick={() => setBalance(prev => Math.max(0, prev - 0.5))}; show {balance} GB and {balance < 1 && <p>Low data</p>}.",
        "explanation": "One state value drives the number, the clamp and the warning together."
      }
    ],
    "misconceptions": [
      "Changing a state variable directly does not update the screen; only the setter triggers a re-render.",
      "State updates are not instant reads: count still holds the old value inside the same handler.",
      "Every component instance has its own state; two counters do not share a count."
    ],
    "transfer": "Build a small fare calculator: state for distance and passengers, buttons or inputs to change them, and a total that updates live. Decide where each state lives and justify it in one sentence each.",
    "recap": [
      "useState returns a value and a setter; the setter triggers re-render.",
      "Pass handlers as functions, never call them during rendering.",
      "Controlled inputs pair value with onChange.",
      "Lift state to the parent when siblings must share it; update arrays and objects by creating new ones."
    ],
    "practice": [
      {
        "prompt": "What does const [open, setOpen] = useState(false) set up?",
        "solution": "A boolean state starting false, with setOpen to change it and re-render."
      },
      {
        "prompt": "Fix: <button onClick={setCount(count + 1)}>Add</button>",
        "solution": "Wrap in a function: onClick={() => setCount(prev => prev + 1)} so it runs on click, not during render."
      },
      {
        "prompt": "Why prefer setCount(prev => prev + 1) over setCount(count + 1)?",
        "solution": "The updater always uses the latest value, so batched updates do not lose increments."
      },
      {
        "prompt": "An input has value={name} but no onChange. What happens when typing?",
        "solution": "Nothing appears; React keeps resetting the input to the unchanged state value."
      },
      {
        "prompt": "Two sibling components need the same query. Where does the state live?",
        "solution": "In their common parent, which passes the value and setter down as props."
      }
    ]
  },
  "react-4": {
    "prerequisites": [
      "You can use array map in JavaScript and render values with curly braces.",
      "You can hold input text in state with a controlled input."
    ],
    "sections": [
      {
        "heading": "Mapping data to elements",
        "explanation": "map transforms each array item into an element. The result is an array of elements, which React renders in order. Keep the mapping in the JSX or just above the return. When the array is empty, show a helpful empty message instead of a blank area, so users know the list loaded and simply has nothing yet.",
        "code": "const courses = [\"CSC 101\", \"MTH 101\", \"GST 101\"];\n<ul>{courses.map(code => <li key={code}>{code}</li>)}</ul>",
        "output": "A bulleted list of the three course codes.",
        "checkpoint": "What should an empty results list display?"
      },
      {
        "heading": "Keys give items identity",
        "explanation": "When a list changes, React uses keys to match old elements to new ones, preserving input focus and component state for the right item. Use a database id or unique code. Index keys break when items are inserted, removed or reordered, because position stops matching identity and state attaches to the wrong row.",
        "code": "{notices.map(n => <li key={n.id}>{n.title}</li>)}",
        "output": "Each notice row tracked by its own id.",
        "checkpoint": "Why is key={index} risky for a deletable list?"
      },
      {
        "heading": "Forms: gather, validate, submit",
        "explanation": "Keep each field in state, or one state object for the form. onSubmit on the form element catches both button clicks and Enter key presses. Call preventDefault first, then validate: required fields, sensible formats. Show errors near the fields, and only proceed when valid. After a successful submit, clear the fields or confirm to the user.",
        "code": "function handleSubmit(e) {\n  e.preventDefault();\n  if (!title.trim()) { setError(\"Title is required\"); return; }\n  addNotice(title); setTitle(\"\");\n}",
        "output": "Empty titles show an error; valid ones are added and the field clears.",
        "checkpoint": "Why handle onSubmit on the form instead of onClick on the button?"
      },
      {
        "heading": "Updating list state safely",
        "explanation": "Add with a new array: setItems(prev => [...prev, item]). Remove with filter, which returns a new array without the item. Update one item with map, returning a copied object for the changed row and the original for others. Never push, splice or edit objects inside state; mutation hides changes from React.",
        "code": "setNotices(prev => prev.filter(n => n.id !== id));",
        "output": "The notice with that id disappears; others stay.",
        "checkpoint": "Which method removes, and which adds, without mutating?"
      }
    ],
    "workedExamples": [
      {
        "title": "Render a course list",
        "prompt": "Show code and units for three courses from an array of objects.",
        "reasoning": [
          "Store courses as objects with id, code and units.",
          "Map each object to a list item.",
          "Key each item by its id."
        ],
        "solution": "{courses.map(c => <li key={c.id}>{c.code}: {c.units} units</li>)} inside a ul.",
        "result": "Three rows, each tracked by course id.",
        "whyItWorks": "Objects carry all fields a row needs; the id doubles as the key."
      },
      {
        "title": "Spot the mistake: index keys on a deletable list",
        "prompt": "A student keys rows by index. Deleting the first row makes the second row show the first row's typed note. Explain.",
        "reasoning": [
          "Index keys tie identity to position, not to the item.",
          "After deletion every row shifts position.",
          "React reuses the old row state for the new item at that position."
        ],
        "solution": "Key by the item id instead: key={item.id}. State then follows the item wherever it moves.",
        "result": "Deleting a row no longer scrambles the others.",
        "whyItWorks": "Identity must come from the data, not from position."
      },
      {
        "title": "Add a notice from a form",
        "prompt": "A form adds its title to the notice list.",
        "reasoning": [
          "Title lives in state as a controlled input.",
          "Submit prevents default and validates non-empty.",
          "Append a new object with a fresh id, then clear the field."
        ],
        "solution": "onSubmit: e.preventDefault(); if (!title.trim()) return setError(\"Enter a title\"); setNotices(prev => [...prev, { id: Date.now(), title }]); setTitle(\"\");",
        "result": "The new notice appears at the end and the input clears.",
        "whyItWorks": "New array plus fresh id keeps rendering and keys correct."
      }
    ],
    "guided": [
      {
        "prompt": "Build a shopping list: an input and button add items, each row has a remove button, and empty input shows an error.",
        "hints": [
          "Items state is an array of objects with id and name.",
          "Add uses spread; remove uses filter by id.",
          "Validate before adding and clear the input after."
        ],
        "solution": "const [items, setItems] = useState([]); add: if (!name.trim()) setError; else setItems(prev => [...prev, { id: Date.now(), name }]); remove: setItems(prev => prev.filter(i => i.id !== id)); rows keyed by i.id.",
        "explanation": "Spread, filter and id keys cover add, remove and identity without mutation."
      }
    ],
    "misconceptions": [
      "Keys are not shown to users and are not props your component can read; they exist for React.",
      "map in JSX is plain JavaScript array mapping, not a React invention.",
      "A form button click handler misses Enter-key submission; onSubmit catches both."
    ],
    "transfer": "Build a reading list for your courses: add books with title and author, mark one as finished with a toggle that updates only that row, and filter to show unfinished books. Use ids as keys throughout.",
    "recap": [
      "map turns arrays into elements; show an empty message when there is nothing.",
      "Keys must be stable unique ids from the data, not indexes for changing lists.",
      "Forms use onSubmit with preventDefault, then validation, then action.",
      "Add with spread, remove with filter, update with map; never mutate state."
    ],
    "practice": [
      {
        "prompt": "Render names [\"Ada\", \"Bola\"] as list items with keys.",
        "solution": "{names.map(name => <li key={name}>{name}</li>)} when names are unique; otherwise key by id."
      },
      {
        "prompt": "What goes wrong if two items share a key?",
        "solution": "React cannot tell them apart, so updates and state can attach to the wrong item, with a console warning."
      },
      {
        "prompt": "Why call e.preventDefault() in onSubmit?",
        "solution": "To stop the browser reloading the page, which would wipe your state."
      },
      {
        "prompt": "Remove the item with id 7 from state list items.",
        "solution": "setItems(prev => prev.filter(i => i.id !== 7))."
      },
      {
        "prompt": "Update only the item with id 3 to done: true.",
        "solution": "setItems(prev => prev.map(i => i.id === 3 ? { ...i, done: true } : i))."
      }
    ]
  },
  "react-5": {
    "prerequisites": [
      "You can use useState and render lists with keys.",
      "You know fetch returns a promise and JSON is a data format."
    ],
    "sections": [
      {
        "heading": "Render pure, effects after",
        "explanation": "React may render a component more than once, so rendering must not fetch, set timers or change outside data. useEffect separates the two: render describes the screen, then the effect runs. The dependency array lists values the effect uses; React re-runs the effect when any of them changes. Missing a dependency means stale data; listing everything blindly means needless refetches.",
        "code": "useEffect(() => {\n  document.title = `Notices (${count})`;\n}, [count]);",
        "output": "The browser tab title updates whenever count changes.",
        "checkpoint": "Why must fetching not happen during rendering?"
      },
      {
        "heading": "The fetch pattern",
        "explanation": "Start in loading state. In the effect, fetch, check response.ok because fetch does not reject on HTTP errors like 404, then parse JSON into state. A catch sets an error message. A finally or explicit branches clear loading. Keep states separate so the screen is exact.",
        "code": "const [state, setState] = useState({ status: \"loading\", items: [] });\nuseEffect(() => {\n  fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })\n    .then(items => setState({ status: \"ready\", items }))\n    .catch(() => setState({ status: \"error\", items: [] }));\n}, []);",
        "output": "Loading first, then items or an error state.",
        "checkpoint": "Why check response.ok when fetch already has catch?"
      },
      {
        "heading": "Cleanup and stale responses",
        "explanation": "If the user leaves the page or the id changes before a fetch returns, the late response must not overwrite newer data. The standard guard is an ignore flag set by the effect cleanup function, or an AbortController passed to fetch. Cleanup also clears timers and subscriptions. Every effect that starts something should stop it.",
        "code": "useEffect(() => {\n  let ignore = false;\n  fetch(url).then(r => r.json()).then(data => { if (!ignore) setData(data); });\n  return () => { ignore = true; };\n}, [url]);",
        "output": "Responses arriving after cleanup are ignored.",
        "checkpoint": "What bug does the ignore flag prevent?"
      },
      {
        "heading": "Honest states, no fake data",
        "explanation": "Never invent results after a failed fetch. Show the error, offer retry, label any cached data with its age. Empty results get their own message. Users act on what the screen claims.",
        "code": "{status === \"loading\" && <p>Loading notices...</p>}\n{status === \"error\" && <p>Could not load. <button onClick={retry}>Retry</button></p>}\n{status === \"ready\" && items.length === 0 && <p>No notices yet.</p>}",
        "output": "Each state gets its own clear message.",
        "checkpoint": "Why is inventing fallback data dangerous?"
      }
    ],
    "workedExamples": [
      {
        "title": "Load notices once",
        "prompt": "Fetch notices when the page first appears.",
        "reasoning": [
          "State starts as loading with an empty list.",
          "Effect with empty dependencies fetches once.",
          "Success stores items; failure stores an error status."
        ],
        "solution": "useEffect(() => { loadNotices(); }, []); where loadNotices sets loading, fetches, checks ok, then sets ready or error. Render branches on status.",
        "result": "One request on mount, then notices or an honest error.",
        "whyItWorks": "Empty dependencies mean run once after first render."
      },
      {
        "title": "Spot the mistake: fetch in the render body",
        "prompt": "A student calls fetch directly in the component body and sets state in then. The network tab shows endless requests. Why?",
        "reasoning": [
          "Setting state triggers a re-render.",
          "The body runs again on re-render and fetches again.",
          "The loop repeats forever."
        ],
        "solution": "Move the fetch into useEffect with a dependency array so it runs after render, only when dependencies change.",
        "result": "One fetch per dependency change.",
        "whyItWorks": "Side effects in render create loops; effects break the cycle."
      },
      {
        "title": "Refetch when the course changes",
        "prompt": "A page shows materials for the selected course id.",
        "reasoning": [
          "The effect depends on courseId.",
          "Changing the selection re-runs the effect.",
          "An ignore flag drops stale responses."
        ],
        "solution": "useEffect(() => { let ignore = false; fetch(`/api/courses/${courseId}`).then(r => r.json()).then(d => { if (!ignore) setData(d); }); return () => { ignore = true; }; }, [courseId]);",
        "result": "Selecting a new course loads its materials; slow old responses cannot overwrite them.",
        "whyItWorks": "Dependencies declare exactly when the effect must re-run."
      }
    ],
    "guided": [
      {
        "prompt": "Add retry to a failing fetch: an error message with a button that runs the load again.",
        "hints": [
          "Keep the load function outside the effect so both can call it.",
          "Retry resets status to loading first.",
          "The effect calls load once on mount."
        ],
        "solution": "const load = () => { setStatus(\"loading\"); fetch(url).then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(d => { setItems(d); setStatus(\"ready\"); }).catch(() => setStatus(\"error\")); }; useEffect(load, []); error branch renders a button onClick={load}.",
        "explanation": "One load function serves mount and retry, keeping states consistent."
      }
    ],
    "misconceptions": [
      "useEffect is not a lifecycle copy of class methods; it synchronises with outside systems based on dependencies.",
      "fetch resolving does not mean success: 404 and 500 still resolve, so check response.ok.",
      "An effect with no dependency array runs after every render, which is rarely what fetching wants."
    ],
    "transfer": "Build a course materials viewer that fetches by selected course, shows loading and error with retry, ignores stale responses, and displays an empty message when a course has no materials. Test it with the network off.",
    "recap": [
      "Rendering stays pure; side effects live in useEffect.",
      "The dependency array controls when effects re-run.",
      "Fetch UIs need loading, error, empty and success states.",
      "Cleanup with an ignore flag or AbortController prevents stale updates; never invent fallback data."
    ],
    "practice": [
      {
        "prompt": "When does useEffect(fn) with no array run?",
        "solution": "After every render, which usually causes repeated work."
      },
      {
        "prompt": "Why does a 404 not trigger fetch catch?",
        "solution": "fetch only rejects on network failure; HTTP error statuses resolve, so check response.ok."
      },
      {
        "prompt": "Write the cleanup for a timer effect.",
        "solution": "Return a function from the effect: return () => clearInterval(id);"
      },
      {
        "prompt": "An effect uses courseId but lists [] as dependencies. What goes wrong?",
        "solution": "It keeps the first courseId forever and shows stale data when the course changes."
      },
      {
        "prompt": "What three states must a fetch screen handle besides success?",
        "solution": "Loading, error with a way to retry, and empty results."
      }
    ]
  },
  "react-6": {
    "prerequisites": [
      "You can compose components and pass props.",
      "You understand URLs, paths and what a page reload costs."
    ],
    "sections": [
      {
        "heading": "One page, many views",
        "explanation": "Traditional sites request a new HTML file per page. A single-page app loads once, then the router watches the URL and renders the matching component tree. Navigation feels instant and shared state survives. The trade-off: the first load carries the app code, and you must handle not-found routes and page titles yourself.",
        "code": "<Routes>\n  <Route path=\"/\" element={<Home />} />\n  <Route path=\"/courses\" element={<CourseList />} />\n  <Route path=\"*\" element={<NotFound />} />\n</Routes>",
        "output": "Home at /, list at /courses, friendly page for anything else.",
        "checkpoint": "What should an unknown URL show in your app?"
      },
      {
        "heading": "Links and parameters",
        "explanation": "Use Link with a to prop for internal navigation; keep plain anchors for external sites. Parameters declared with a colon are read inside the component, typically to fetch that item. Build detail links from data: to={`/courses/${course.id}`}. Query strings, like ?level=100, suit optional filters rather than identity.",
        "code": "function CoursePage() {\n  const { id } = useParams();\n  return <h2>Course {id}</h2>;\n}",
        "output": "Visiting /courses/csc-101 shows Course csc-101.",
        "checkpoint": "When is a query string better than a parameter?"
      },
      {
        "heading": "Layouts and nested routes",
        "explanation": "Shared chrome such as header, sidebar and footer belongs in a layout component that renders an outlet where child routes appear. Nesting keeps URLs and structure aligned: /dashboard/courses renders the dashboard layout with the courses view inside. This avoids repeating the header in every page component.",
        "code": "<Route path=\"/dashboard\" element={<DashboardLayout />}>\n  <Route path=\"courses\" element={<MyCourses />} />\n  <Route path=\"results\" element={<Results />} />\n</Route>",
        "output": "Both child pages share the dashboard layout.",
        "checkpoint": "What belongs in the layout versus the child page?"
      },
      {
        "heading": "Protected routes and honesty",
        "explanation": "Some pages need a logged-in user. A guard component checks auth state and either renders the page or redirects to login, remembering where the user was headed. Client-side guards only shape the interface; the server must still refuse unauthorised data, because anyone can inspect browser code. Never treat a hidden button as security.",
        "code": "function RequireAuth({ user, children }) {\n  return user ? children : <Navigate to=\"/login\" replace />;\n}",
        "output": "Logged-out visitors are sent to login instead of the page.",
        "checkpoint": "Why is hiding a page in React not real security?"
      }
    ],
    "workedExamples": [
      {
        "title": "Plan hostel finder routes",
        "prompt": "Design paths for list, detail, favourites and login.",
        "reasoning": [
          "List is the home of the feature: /hostels.",
          "Detail needs identity: /hostels/:id.",
          "Favourites and login are plain paths."
        ],
        "solution": "Routes: /hostels to HostelList, /hostels/:id to HostelDetail, /favourites to Favourites, /login to Login, plus * to NotFound.",
        "result": "Four clear routes plus a not-found page.",
        "whyItWorks": "Parameters carry identity; plain paths carry sections."
      },
      {
        "title": "Spot the mistake: anchor reloads",
        "prompt": "Navigation uses <a href=\"/courses\"> and the whole app reloads, losing the cart. Fix it.",
        "reasoning": [
          "A plain anchor asks the browser for a new page.",
          "State in memory is wiped by the reload.",
          "Router Link changes the URL without reloading."
        ],
        "solution": "Replace with <Link to=\"/courses\">Courses</Link> from the router library. Keep plain anchors only for external sites.",
        "result": "Navigation is instant and state survives.",
        "whyItWorks": "Internal navigation belongs to the router."
      },
      {
        "title": "Detail page from a parameter",
        "prompt": "Show one course based on the URL.",
        "reasoning": [
          "Read the id with useParams.",
          "Fetch or look up that course in an effect.",
          "Handle unknown ids with a clear message."
        ],
        "solution": "const { id } = useParams(); const course = courses.find(c => c.id === id); if (!course) return <p>Course not found.</p>; return <h2>{course.title}</h2>;",
        "result": "Each course URL shows its own course, or an honest not-found message.",
        "whyItWorks": "The URL becomes shareable state for the page."
      }
    ],
    "guided": [
      {
        "prompt": "Add a layout with header and navigation around home and courses pages, plus a not-found route.",
        "hints": [
          "Layout renders header, nav Links and an outlet.",
          "Nest home and courses under the layout route.",
          "Add path * for unknown URLs."
        ],
        "solution": "Layout component returns header with Links and <Outlet />. Routes nest index Home and courses CourseList inside the layout route, with a final Route path=\"*\" element NotFound.",
        "explanation": "Shared chrome renders once; only the outlet content changes per route."
      }
    ],
    "misconceptions": [
      "Routing does not create real files per page; one HTML file serves the app and React renders views.",
      "A route parameter is a string; convert it before comparing with numeric ids.",
      "Hiding admin pages in the client is not protection; the server must enforce access."
    ],
    "transfer": "Map routes for a small library app: catalogue, book detail, my loans, login and admin. Mark which need login, where parameters appear, and what the layout contains. Justify each parameter versus query choice.",
    "recap": [
      "The router maps URLs to components without full page reloads.",
      "Link handles internal navigation; parameters carry identity like course ids.",
      "Layouts with outlets share chrome across nested routes.",
      "Client guards shape the UI; real security lives on the server."
    ],
    "practice": [
      {
        "prompt": "Write a route for a hostel detail page.",
        "solution": "<Route path=\"/hostels/:id\" element={<HostelDetail />} /> with id read via useParams."
      },
      {
        "prompt": "Why does a plain anchor to /courses hurt a React app?",
        "solution": "It reloads the whole page, losing in-memory state and the speed benefit of routing."
      },
      {
        "prompt": "Where do filters like level=100 belong in the URL?",
        "solution": "In the query string, since they are optional modifiers, not identity."
      },
      {
        "prompt": "What does the * route do?",
        "solution": "It matches any unmatched path so you can show a not-found page."
      },
      {
        "prompt": "A guard hides the admin page. What else must exist?",
        "solution": "Server-side checks refusing unauthorised requests, since browser code can be inspected and bypassed."
      }
    ]
  },
  "react-7": {
    "prerequisites": [
      "You can write CSS selectors, flexbox basics and media queries.",
      "You can toggle boolean state with a button."
    ],
    "sections": [
      {
        "heading": "Classes first, inline styles sparingly",
        "explanation": "Give components semantic class names and keep design in CSS files, where media queries, hover and focus states live naturally. Inline style objects suit truly dynamic values such as a progress bar width computed from data. Mixing all styling inline makes responsive rules and reuse painful, so treat it as the exception.",
        "code": "<article className=\"course-card\">\n  <h3>CSC 101</h3>\n  <div className=\"bar\" style={{ width: `${progress}%` }} />\n</article>",
        "output": "A styled card with a data-driven progress bar.",
        "checkpoint": "Which styles belong in CSS and which inline here?"
      },
      {
        "heading": "State drives appearance",
        "explanation": "Conditional class names connect state to design: className={active ? \"tab active\" : \"tab\"}. The component decides what state it is in; CSS decides how each state looks. This keeps presentation testable and consistent. The same pattern covers disabled buttons, error fields and selected rows.",
        "code": "<button className={open ? \"menu-btn open\" : \"menu-btn\"} onClick={toggle}>Menu</button>",
        "output": "The button gains the open class when the menu is open.",
        "checkpoint": "Name two other states that deserve their own class."
      },
      {
        "heading": "Responsive layout with grid and flex",
        "explanation": "Use CSS grid for card collections: repeat(auto-fit, minmax(220px, 1fr)) flows columns by available width without many breakpoints. Flexbox handles rows such as headers and button groups, with wrapping allowed. Set images to max-width 100 percent so they never overflow small screens, and avoid fixed pixel widths on containers.",
        "code": ".grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }",
        "output": "Cards reflow from one column on phones to several on desktop.",
        "checkpoint": "Why is minmax safer than a fixed three-column rule?"
      },
      {
        "heading": "Touch, focus and readability",
        "explanation": "Many students browse on phones with limited data. Keep tap targets at least about 44 pixels, body text readable without zooming, and contrast strong. Never remove focus outlines without a visible replacement; keyboard and switch users depend on them. Test with the browser device toolbar at a narrow width before admiring the desktop view.",
        "code": ":focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }\nbutton { min-height: 44px; padding: 0.6rem 1rem; }",
        "output": "Clear focus ring and comfortably tappable buttons.",
        "checkpoint": "What breaks when focus outlines are removed?"
      }
    ],
    "workedExamples": [
      {
        "title": "Responsive course grid",
        "prompt": "Lay out course cards for phone and desktop with one rule set.",
        "reasoning": [
          "Grid with auto-fit and minmax chooses column count by width.",
          "Gap keeps spacing even.",
          "Cards themselves need no width rules."
        ],
        "solution": ".grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); } wrapping the mapped CourseCards.",
        "result": "One column on a narrow phone, more as space allows.",
        "whyItWorks": "The layout adapts continuously instead of jumping at breakpoints."
      },
      {
        "title": "Spot the mistake: fixed width overflow",
        "prompt": "A card container is width: 960px and phones scroll sideways. Fix it.",
        "reasoning": [
          "Fixed widths ignore the actual screen.",
          "Sideways scrolling hides content and frustrates users.",
          "Use max-width with fluid width instead."
        ],
        "solution": "Change to width: 100%; max-width: 960px; margin-inline: auto; padding-inline: 1rem. The container shrinks on phones and caps on desktop.",
        "result": "No sideways scrolling at any width.",
        "whyItWorks": "Fluid containers with caps are the responsive default."
      },
      {
        "title": "Active tab styling",
        "prompt": "Tabs highlight the selected one.",
        "reasoning": [
          "State holds the selected tab name.",
          "Each tab compares itself to the selection.",
          "The matching tab gets the active class."
        ],
        "solution": "const [tab, setTab] = useState(\"overview\"); buttons use className={tab === \"overview\" ? \"tab active\" : \"tab\"} and onClick to set the tab.",
        "result": "Exactly one tab looks active at a time.",
        "whyItWorks": "State is the single source of truth for appearance."
      }
    ],
    "guided": [
      {
        "prompt": "Style a notice list that is one column on phones and two on wider screens, with a highlighted pinned notice.",
        "hints": [
          "Base styles first: single column list.",
          "A min-width media query adds two columns.",
          "Pinned notices get an extra class from data."
        ],
        "solution": ".notices { display: grid; gap: 0.75rem; } @media (min-width: 700px) { .notices { grid-template-columns: 1fr 1fr; } } and className={n.pinned ? \"notice pinned\" : \"notice\"}.",
        "explanation": "Mobile-first base plus one enhancement query covers both sizes."
      }
    ],
    "misconceptions": [
      "React has no built-in styling system; CSS skills carry over directly.",
      "Responsive is not shrinking a desktop design; it is designing for small screens first.",
      "Inline styles cannot express media queries or focus states, so they cannot replace CSS."
    ],
    "transfer": "Take a component you built earlier and restyle it mobile-first: fluid container, grid or flex layout, conditional state classes, visible focus and 44 pixel targets. Screenshot or describe it at phone and desktop widths.",
    "recap": [
      "Style with className and CSS; inline styles only for computed values.",
      "Conditional classes let state drive appearance.",
      "Grid auto-fit and fluid containers make layout responsive.",
      "Design phone-first with readable text, strong contrast and visible focus."
    ],
    "practice": [
      {
        "prompt": "Write a conditional class for a selected row.",
        "solution": "className={selected ? \"row selected\" : \"row\"}."
      },
      {
        "prompt": "Why avoid width: 960px on a container?",
        "solution": "Phones narrower than 960px overflow and scroll sideways; use width 100 percent with max-width."
      },
      {
        "prompt": "Which layout tool suits a card collection, grid or flex?",
        "solution": "Grid, especially auto-fit with minmax for flowing columns."
      },
      {
        "prompt": "When is an inline style appropriate?",
        "solution": "For a value computed from data, such as a progress bar width percentage."
      },
      {
        "prompt": "Name two mobile usability checks.",
        "solution": "Tap targets around 44 pixels and readable text without zooming, plus no sideways scrolling."
      }
    ]
  },
  "react-8": {
    "prerequisites": [
      "You can write components with props and state in JavaScript.",
      "You know basic types: string, number, boolean, arrays and objects."
    ],
    "sections": [
      {
        "heading": "Why types earn their keep",
        "explanation": "In plain JavaScript, passing units as text where maths expects a number fails quietly or late. TypeScript checks the contract between parent and child while you write code. Editors autocomplete prop names, renaming is safer, and new teammates read the type as documentation. The cost is some upfront writing, repaid on any project bigger than a demo.",
        "code": "type CourseCardProps = { code: string; title: string; units: number };\nfunction CourseCard({ code, title, units }: CourseCardProps) { ... }",
        "output": "Passing units as text now errors in the editor.",
        "checkpoint": "Which bug would typed props have caught in your earlier work?"
      },
      {
        "heading": "Typing props and children",
        "explanation": "Define a type or interface per component. Mark optional props with a question mark and give defaults when destructuring. Children, the content nested inside a component, use the ReactNode type. For fixed choices, a union type such as \"info\" | \"warning\" | \"error\" restricts values better than plain string.",
        "code": "type AlertProps = { kind: \"info\" | \"warning\"; children: React.ReactNode };\nfunction Alert({ kind, children }: AlertProps) {\n  return <div className={`alert ${kind}`}>{children}</div>;\n}",
        "output": "Only info or warning alerts compile; children render inside.",
        "checkpoint": "Why is a union type better than string for kind?"
      },
      {
        "heading": "Typing state and events",
        "explanation": "useState often infers the type from the starting value: useState(0) is number state. Empty starting values need help: useState<string[]>([]) for a list, or useState<Course | null>(null) for data not yet loaded. Event parameters can be typed, though inline handlers usually infer them. Avoid the any type; it switches checking off exactly where you need it.",
        "code": "const [notices, setNotices] = useState<Notice[]>([]);\nconst [selected, setSelected] = useState<Course | null>(null);",
        "output": "Notice list and maybe-selected course are both checked.",
        "checkpoint": "Why does useState([]) need a type argument?"
      },
      {
        "heading": "Reading type errors calmly",
        "explanation": "Type errors name the expected and received types and point at the line. Read the first error only, fix it, and re-check; later errors often vanish. Common causes: missing prop, text instead of number, possibly-null value used without a check. The null check is a feature: it forces the loading and empty states honest UIs need anyway.",
        "code": "if (!selected) return <p>Select a course.</p>;\nreturn <h2>{selected.title}</h2>;",
        "output": "TypeScript accepts selected.title only after the null check.",
        "checkpoint": "What is the compiler protecting you from here?"
      }
    ],
    "workedExamples": [
      {
        "title": "Type a student badge",
        "prompt": "Add types to StudentBadge props: name, course, level.",
        "reasoning": [
          "Name the prop type after the component.",
          "Level is a number, the rest strings.",
          "Annotate the destructured parameter."
        ],
        "solution": "type StudentBadgeProps = { name: string; course: string; level: number }; function StudentBadge({ name, course, level }: StudentBadgeProps) { ... }",
        "result": "Wrong or missing props now fail at build time.",
        "whyItWorks": "The type is the contract every caller must honour."
      },
      {
        "title": "Spot the mistake: any everywhere",
        "prompt": "A student types every prop as any to silence errors. What is lost?",
        "reasoning": [
          "any disables checking for that value.",
          "Typos and wrong types pass silently again.",
          "The project pays TypeScript cost without the benefit."
        ],
        "solution": "Replace any with real types, using unknown plus checks for truly uncertain data such as API responses you validate.",
        "result": "Checking returns where it matters.",
        "whyItWorks": "Types only help when they describe real shapes."
      },
      {
        "title": "Model loading data",
        "prompt": "Type state for a course that may not have loaded yet.",
        "reasoning": [
          "Start as null: nothing loaded.",
          "Type is Course or null.",
          "Render loading while null, details after."
        ],
        "solution": "const [course, setCourse] = useState<Course | null>(null); if (!course) return <p>Loading...</p>; return <h2>{course.title}</h2>;",
        "result": "The compiler forces the loading branch to exist.",
        "whyItWorks": "Null in the type makes the honest state unavoidable."
      }
    ],
    "guided": [
      {
        "prompt": "Type a PriceTag with amount number and an optional label, defaulting to Total.",
        "hints": [
          "Optional prop uses a question mark.",
          "Default value goes in destructuring.",
          "Render label and amount."
        ],
        "solution": "type PriceTagProps = { amount: number; label?: string }; function PriceTag({ amount, label = \"Total\" }: PriceTagProps) { return <p>{label}: {amount} naira</p>; }",
        "explanation": "Callers may omit label; amount stays required and numeric."
      }
    ],
    "misconceptions": [
      "TypeScript types vanish at runtime; they check code before shipping, they do not validate live API data by themselves.",
      "Typing everything as any is not TypeScript adoption; it removes the safety you installed it for.",
      "You do not need advanced generics to benefit; typed props and state cover most beginner value."
    ],
    "transfer": "Convert a small two-component app to TypeScript: type all props, state and list items, remove every any, and list three errors the compiler caught during conversion with how you fixed each.",
    "recap": [
      "Typed props are contracts checked at build time.",
      "Optional props use ?; fixed choices use union types; children use ReactNode.",
      "Annotate state when the starting value is empty or null.",
      "Read the first type error, fix it, and let null checks force honest states."
    ],
    "practice": [
      {
        "prompt": "Write props type for a HostelCard: name, price number, photo optional.",
        "solution": "type HostelCardProps = { name: string; price: number; photo?: string };"
      },
      {
        "prompt": "Why does useState(null) for a course need a type argument?",
        "solution": "Otherwise the type is only null and a course can never be stored; use useState<Course | null>(null)."
      },
      {
        "prompt": "What does kind: \"info\" | \"error\" allow?",
        "solution": "Only those two exact strings; anything else is a build error."
      },
      {
        "prompt": "A caller passes level=\"100\" to a number prop. What happens?",
        "solution": "A type error at build time pointing at the caller, before the app runs."
      },
      {
        "prompt": "Why avoid any for API data?",
        "solution": "It disables checking; use unknown and validate the shape before trusting it."
      }
    ]
  },
  "react-9": {
    "prerequisites": [
      "You can build components with state, lists and forms.",
      "You know what an assertion is from earlier testing lessons."
    ],
    "sections": [
      {
        "heading": "Read the error first",
        "explanation": "Most React failures announce themselves: a red overlay in development, a console error with a component stack, or a warning about keys or controlled inputs. Read the first error, find the named component and line, and form one hypothesis before changing code. Changing five things at once teaches you nothing about which fix worked.",
        "code": "Warning: Each child in a list should have a unique \"key\" prop.\nCheck the render method of NoticeList.",
        "output": "The warning names the component and the exact problem.",
        "checkpoint": "What is your first step when the screen goes blank?"
      },
      {
        "heading": "Inspect props and state live",
        "explanation": "React DevTools adds a Components panel: select a component to see its current props and state, and watch them change as you interact. When the screen is wrong, ask whether the data is wrong or the rendering of correct data is wrong. That single split halves the search space. Console logs still help, but label them and remove them after.",
        "code": "Select Counter in DevTools: props {}, state count: 2 after two clicks.",
        "output": "State matches the screen, so rendering is fine.",
        "checkpoint": "How do you tell a data bug from a rendering bug?"
      },
      {
        "heading": "Test behaviour like a user",
        "explanation": "Testing Library renders your component into a test DOM. You query by visible text or label, the way a user finds things, fire clicks or typing, then assert on the result. Avoid querying by class names or internal state; those break on harmless refactors. Each test covers one behaviour and reads like a small story.",
        "code": "render(<Counter />);\nfireEvent.click(screen.getByText(\"Add\"));\nexpect(screen.getByText(\"Count: 1\")).toBeInTheDocument();",
        "output": "The test passes when clicking Add shows Count: 1.",
        "checkpoint": "Why query by text instead of by class?"
      },
      {
        "heading": "What to test, honestly",
        "explanation": "Test the behaviours users depend on: form validation messages, list add and remove, loading and error states, navigation guards. Mock network calls so tests are fast and deterministic; never let tests hit a real production API. Coverage numbers alone prove little. A few meaningful tests beat many shallow ones, and untested areas should be named, not hidden.",
        "code": "test(\"shows error when title is empty\", () => {\n  render(<NoticeForm />);\n  fireEvent.click(screen.getByText(\"Add notice\"));\n  expect(screen.getByText(\"Title is required\")).toBeInTheDocument();\n});",
        "output": "Empty submission shows the validation message.",
        "checkpoint": "Which behaviour in your app most deserves a test?"
      }
    ],
    "workedExamples": [
      {
        "title": "Debug a blank list",
        "prompt": "Notices fetch successfully but nothing renders. Find the fault.",
        "reasoning": [
          "Check the network tab: data arrived, so fetching works.",
          "Inspect state in DevTools: items hold the notices.",
          "Read the render code: it maps over a misspelled variable that is empty."
        ],
        "solution": "Fix the variable name so the map uses the state list. The notices render immediately.",
        "result": "Data was fine; rendering read the wrong value.",
        "whyItWorks": "Splitting data bugs from rendering bugs finds faults fast."
      },
      {
        "title": "Spot the mistake: testing internals",
        "prompt": "A test asserts the component state variable equals 2 after clicks, and breaks when state is renamed. Improve it.",
        "reasoning": [
          "The test depends on implementation details.",
          "Users care about the displayed count.",
          "Assert on visible text instead."
        ],
        "solution": "Click Add twice, then expect(screen.getByText(\"Count: 2\")).toBeInTheDocument(). Renaming state no longer breaks the test.",
        "result": "The test checks behaviour and survives refactors.",
        "whyItWorks": "Test what users see, not how you built it."
      },
      {
        "title": "Test the error state",
        "prompt": "A fetch failure must show a retry message.",
        "reasoning": [
          "Mock fetch to reject.",
          "Render the component.",
          "Assert the error text and retry button appear."
        ],
        "solution": "global.fetch = vi.fn(() => Promise.reject(new Error(\"offline\"))); render(<Notices />); expect(await screen.findByText(/could not load/i)).toBeInTheDocument();",
        "result": "The error state is proven without a real network.",
        "whyItWorks": "Mocking makes failure cases testable on demand."
      }
    ],
    "guided": [
      {
        "prompt": "Write a test that a shopping list adds an item typed by the user.",
        "hints": [
          "Render the list component.",
          "Type into the labelled input and click Add.",
          "Assert the item text appears."
        ],
        "solution": "render(<ShoppingList />); fireEvent.change(screen.getByLabelText(\"Item\"), { target: { value: \"Rice\" } }); fireEvent.click(screen.getByText(\"Add\")); expect(screen.getByText(\"Rice\")).toBeInTheDocument();",
        "explanation": "The test follows the user path: type, click, see the item."
      }
    ],
    "misconceptions": [
      "A passing test suite does not prove the app is correct; it proves the tested behaviours held.",
      "Console warnings are not decoration; key and controlled-input warnings predict real bugs.",
      "Testing implementation details makes tests brittle without protecting users."
    ],
    "transfer": "Pick your largest component. List its five most important behaviours, write tests for three, and write one sentence each on why the other two remain untested for now. Run the suite and record the result honestly.",
    "recap": [
      "Read the first error and change one thing at a time.",
      "DevTools splits data bugs from rendering bugs.",
      "Tests query by visible text and assert user-visible results.",
      "Mock the network; test validation, lists and error states; name what is untested."
    ],
    "practice": [
      {
        "prompt": "The screen is blank and the console shows a key warning only. Is that the cause?",
        "solution": "Probably not; key warnings rarely blank a screen. Look for a real error and inspect props and state."
      },
      {
        "prompt": "Write an assertion that a greeting shows Hello, Ada.",
        "solution": "expect(screen.getByText(\"Hello, Ada\")).toBeInTheDocument();"
      },
      {
        "prompt": "Why mock fetch in tests?",
        "solution": "For speed and determinism, and to force error states without a real network or production API."
      },
      {
        "prompt": "A test breaks after renaming a state variable but behaviour is unchanged. What was wrong?",
        "solution": "It tested internals instead of visible behaviour."
      },
      {
        "prompt": "What does React DevTools show that the Elements panel does not?",
        "solution": "The component tree with live props and state for each component."
      }
    ]
  },
  "react-10": {
    "prerequisites": [
      "You can build components with state, lists, forms and fetching.",
      "You have a local Vite project that runs with npm run dev."
    ],
    "sections": [
      {
        "heading": "Choose a finishable project",
        "explanation": "Pick a problem you understand: hostel finder, course materials organiser, noticeboard, fare calculator with saved trips. Scope three to five features you can complete and polish, including loading, error and empty states. A finished small app demonstrates more skill than an abandoned large one, and finishing teaches deployment, the step demos skip.",
        "code": "Features: list hostels, search by area, detail page, save favourites.\nLater, only if time: map view, accounts.",
        "output": "A scope that can actually ship.",
        "checkpoint": "Which feature would you cut first if time ran short?"
      },
      {
        "heading": "Build like production from day one",
        "explanation": "Use typed props where practical, real data shapes, and honest states. Keep components small, name files by job, and commit working steps to Git so you can retreat from a bad change. Check the phone layout weekly, not at the end. If data comes from an API, handle its failure from the first version.",
        "code": "src/components/HostelCard.tsx\nsrc/pages/HostelList.tsx\nsrc/pages/HostelDetail.tsx",
        "output": "Files named by job, easy to navigate.",
        "checkpoint": "What does your folder structure say about the app?"
      },
      {
        "heading": "Deploy the production build",
        "explanation": "npm run build creates a dist folder of static files. Hosts such as Vercel, Netlify or GitHub Pages serve it; connect the repository or upload the build, then verify the live URL, not just the local one. Client routing needs a fallback rule so deep links like /hostels/3 return the app instead of a 404. Environment variables prefixed for the client are public by design.",
        "code": "npm run build\n# deploy the dist folder, then open the live link on a phone",
        "output": "A public URL showing the production app.",
        "checkpoint": "Why can a deep link 404 after deployment, and what fixes it?"
      },
      {
        "heading": "Present it honestly",
        "explanation": "Your README states the problem, features, tech, how to run locally, and known limits: no accounts yet, data is sample data, tested on these browsers. Screenshots should show the real app. In interviews, explain one hard bug and how you found it. Honest limits build more trust than inflated claims, and reviewers check live links.",
        "code": "## Limits\n- Sample hostel data, not live listings.\n- Favourites save on this device only.",
        "output": "Reviewers know exactly what they are looking at.",
        "checkpoint": "Which limit of your project will you state plainly?"
      }
    ],
    "workedExamples": [
      {
        "title": "Scope a noticeboard app",
        "prompt": "Turn a vague idea into a shippable feature list.",
        "reasoning": [
          "Core: list notices, add a notice, search by keyword.",
          "States: loading, error, empty for each screen.",
          "Cut accounts and comments for version one."
        ],
        "solution": "Version one ships list, add and search with honest states, deployed live. Accounts wait until the core proves useful.",
        "result": "A complete small app instead of a broken big one.",
        "whyItWorks": "Scope cuts protect the ship date."
      },
      {
        "title": "Spot the mistake: secret key in frontend code",
        "prompt": "A student puts a private API key in the React code and deploys. What happens?",
        "reasoning": [
          "The build ships the key inside JavaScript files.",
          "Anyone can open dev tools and copy it.",
          "The key can be abused at the owner's cost."
        ],
        "solution": "Move the key to a small server or serverless function that calls the API; the browser talks to that. Rotate the exposed key.",
        "result": "The secret never reaches the browser.",
        "whyItWorks": "Frontend code is public by definition."
      },
      {
        "title": "Verify the live deployment",
        "prompt": "The host says deployed. Prove the app works for visitors.",
        "reasoning": [
          "Open the live URL in a private window, logged out.",
          "Test a deep link directly, such as a detail page.",
          "Check on a phone width and with slow network throttling."
        ],
        "solution": "All three pass, or the failures are fixed before sharing the link. Local success alone proves nothing about deployment.",
        "result": "Visitors get a working app, including deep links.",
        "whyItWorks": "Verify the artifact users actually receive."
      }
    ],
    "guided": [
      {
        "prompt": "Write the README outline for your project: problem, features, run steps, limits.",
        "hints": [
          "One sentence on the problem and who it helps.",
          "Feature list matching what actually works.",
          "Exact commands to run, plus honest limits."
        ],
        "solution": "Problem: students waste time hunting hostel listings. Features: search, detail pages, favourites. Run: npm install, then npm run dev. Limits: sample data, favourites local to the device, no accounts yet.",
        "explanation": "A reviewer can run it and knows its true scope in one minute."
      }
    ],
    "misconceptions": [
      "Deployed does not mean verified; only opening the live link as a visitor proves it.",
      "A bigger feature list is not a better portfolio; finished and honest beats sprawling and broken.",
      "Environment variables in a frontend build are not secret storage."
    ],
    "transfer": "Ship one complete project this week: scoped features, production build, live link verified on a phone, README with limits. Then write a short post or note explaining the problem, one hard bug and what you would build next.",
    "recap": [
      "Choose a small real problem and finish it completely.",
      "Build with honest states, Git commits and phone checks throughout.",
      "Deploy the production build and fix deep-link fallback for routing.",
      "Present with a README that states features, run steps and limits plainly."
    ],
    "practice": [
      {
        "prompt": "What does npm run build output and where?",
        "solution": "Optimised static files, typically in a dist folder, ready for a static host."
      },
      {
        "prompt": "Why do deep links 404 on some static hosts?",
        "solution": "The host looks for a file at that path; a fallback rule must return the app entry page for client routes."
      },
      {
        "prompt": "Where do secret API keys belong?",
        "solution": "On a server or serverless function, never in shipped frontend code."
      },
      {
        "prompt": "Name three README sections that build trust.",
        "solution": "Problem and features, how to run it, and known limits."
      },
      {
        "prompt": "How do you verify a deployment honestly?",
        "solution": "Open the live URL logged out, test a deep link, and check phone width and slow network."
      }
    ]
  }
};
