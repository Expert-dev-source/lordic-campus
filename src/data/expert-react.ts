import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const REACT_EXPERT_LESSONS: AcademicLesson[] = [
  {
    "id": "react-11",
    "courseId": "react",
    "module": 11,
    "title": "Expert: component design and composition",
    "outcome": "Design components with one job, compose them with children and slots, and lift state only as high as needed.",
    "minutes": 80,
    "lesson": "Expert component design is about boundaries. A component should own one job: fetch, decide, or display, rarely all three. Composition passes ready-made pieces in as children or named props instead of growing a prop for every variation. State lives in the lowest component that every user of that state shares, no higher, so unrelated parts of the screen do not re-render when it changes.",
    "example": "A Modal that accepts children renders a delete confirmation today and a payment form tomorrow, with no new boolean props, because the caller supplies the inside.",
    "task": "Take one page from your lesson 10 project. Draw its component tree, mark which components fetch, decide or display, and refactor one prop-heavy component to accept children. Count its props before and after.",
    "questions": [
      {
        "prompt": "A Card needs a header, body and footer that vary per use. The cleanest design is...",
        "options": [
          "Twelve boolean props such as showFooter and footerIsRed",
          "Named props or children so callers compose the inside",
          "Copy the Card into twelve components",
          "Store the variations in global state"
        ],
        "answer": 1,
        "why": "Composition lets callers supply pieces; boolean prop piles explode into combinations nobody tested."
      },
      {
        "prompt": "Where should a piece of state live?",
        "options": [
          "Always in the root App component",
          "In the lowest component that all its users share",
          "In every component that displays it, copied",
          "In a CSS variable"
        ],
        "answer": 1,
        "why": "Lowest shared owner keeps updates local and avoids copying state that then disagrees."
      },
      {
        "prompt": "A component both fetches data, filters it, and renders a table. The expert move is...",
        "options": [
          "Add more features to it",
          "Split container logic from the presentational table",
          "Rename it with a longer name",
          "Move it into one bigger file"
        ],
        "answer": 1,
        "why": "Separate deciding from displaying so each piece is testable and reusable alone."
      }
    ],
    "terms": ["Composition", "Children", "Slot", "Lift state up", "Container", "Presentational"]
  },
  {
    "id": "react-12",
    "courseId": "react",
    "module": 12,
    "title": "Expert: useState in depth and immutable updates",
    "outcome": "Predict re-renders from the snapshot model, batch updates, and update objects and arrays immutably every time.",
    "minutes": 85,
    "lesson": "State is a snapshot: during one render, every state variable is frozen at the value it had when that render started. Calling a setter does not change the variable in your hand; it queues a new render with a new snapshot. React compares old and new state by identity, so mutating an object and passing the same object back looks like no change. Always build a new object or array for changed data, and use the updater form when the next value depends on the previous one.",
    "example": "setCount(count + 1) called three times in one handler adds one, because count is the same snapshot each time. setCount(c => c + 1) three times adds three, because each updater receives the latest queued value.",
    "task": "Build a cart with add, remove and quantity change. Implement every update immutably with spread, map and filter, then deliberately mutate once and observe the screen not updating. Write down why.",
    "questions": [
      {
        "prompt": "In one handler you call setCount(count + 1) three times. Starting at 0, the result is...",
        "options": ["3", "1", "0", "An error"],
        "answer": 1,
        "why": "count is one frozen snapshot for this render, so all three calls queue the value 1."
      },
      {
        "prompt": "Why does items.push(newItem); setItems(items) often fail to update the screen?",
        "options": [
          "push is too slow",
          "The array identity is unchanged, so React sees no difference",
          "Arrays cannot be state",
          "setItems only accepts numbers"
        ],
        "answer": 1,
        "why": "React compares by reference. Same object means same state, so it may skip the re-render."
      },
      {
        "prompt": "To update one field of a user object in state, you write...",
        "options": [
          "user.name = 'Ada'; setUser(user)",
          "setUser({ ...user, name: 'Ada' })",
          "setUser(user.name = 'Ada')",
          "delete user.name"
        ],
        "answer": 1,
        "why": "Spread copies the object, overrides one field, and gives React a new identity to compare."
      }
    ],
    "terms": ["Snapshot", "Batching", "Updater function", "Immutability", "Reference equality", "Queue"]
  },
  {
    "id": "react-13",
    "courseId": "react",
    "module": 13,
    "title": "Expert: useEffect, cleanup and the dependency array",
    "outcome": "Use effects only to synchronise with outside systems, write correct cleanups, and read dependency arrays without fear.",
    "minutes": 90,
    "lesson": "An effect is not a lifecycle hook; it synchronises your component with something outside React: a subscription, a timer, the document title, a network request. The dependency array lists every reactive value the effect reads, and React re-runs the effect when any of them changes, running your cleanup first. If an effect only transforms data for rendering, it should not be an effect at all; calculate during render instead.",
    "example": "A chat component subscribes to a room in an effect with [roomId] as dependencies and unsubscribes in the cleanup. Switching rooms runs cleanup for the old room, then subscribes to the new one.",
    "task": "Build a component that shows the window width and updates on resize, with the listener removed in cleanup. Then remove the cleanup, mount and unmount it several times, and observe duplicate listeners in the console.",
    "questions": [
      {
        "prompt": "Your effect reads props.roomId but the dependency array is empty. What happens?",
        "options": [
          "React adds the dependency for you",
          "The effect keeps using the first roomId forever: a stale closure",
          "The component crashes",
          "The effect runs on every render"
        ],
        "answer": 1,
        "why": "An empty array means run once, so the effect closes over the first render values."
      },
      {
        "prompt": "When does the cleanup function run?",
        "options": [
          "Only when the page closes",
          "Before the effect re-runs and when the component unmounts",
          "After every render",
          "Never, it is documentation"
        ],
        "answer": 1,
        "why": "Cleanup undoes the previous synchronisation before the next one or at unmount."
      },
      {
        "prompt": "You filter a list into state inside an effect whenever the search text changes. Better is...",
        "options": [
          "Add more effects",
          "Calculate the filtered list during render from props and state",
          "Store it in a ref",
          "Fetch it from the server"
        ],
        "answer": 1,
        "why": "Derived data belongs in render. Effect plus state causes an extra render and stale copies."
      }
    ],
    "terms": ["Effect", "Cleanup", "Dependency array", "Stale closure", "Synchronise", "Unmount"]
  },
  {
    "id": "react-14",
    "courseId": "react",
    "module": 14,
    "title": "Expert: useRef, useMemo and useCallback without superstition",
    "outcome": "Use refs for values that must not trigger renders, and memoise only where identity or cost actually matters.",
    "minutes": 85,
    "lesson": "A ref is a box React keeps for you across renders; changing ref.current never triggers a render, which makes it right for DOM nodes, timer ids and previous values, and wrong for anything the screen shows. useMemo caches a calculated value and useCallback caches a function, both keyed by dependencies. They pay off when a child is wrapped in memo, when a value feeds another hook dependency, or when the calculation is genuinely expensive. Everywhere else they are decoration.",
    "example": "Focusing an input uses a ref: inputRef.current.focus(). No state changes, no render needed, the browser does the work.",
    "task": "Add a stopwatch using a ref for the interval id and state for the displayed seconds. Then profile a list page with and without useMemo on an expensive sort, and keep only the version the profiler justifies.",
    "questions": [
      {
        "prompt": "Changing ref.current does what to rendering?",
        "options": [
          "Triggers a re-render",
          "Nothing: refs never schedule renders",
          "Unmounts the component",
          "Runs all effects"
        ],
        "answer": 1,
        "why": "That silence is the point of refs, and why screen data must live in state instead."
      },
      {
        "prompt": "useCallback helps most when...",
        "options": [
          "Every function in every component",
          "The function is a dependency of an effect or prop of a memoised child",
          "The function is long",
          "The component has no props"
        ],
        "answer": 1,
        "why": "Stable identity only matters where something compares identity."
      },
      {
        "prompt": "Where must you not read or write refs?",
        "options": [
          "In event handlers",
          "During rendering",
          "In effects",
          "In cleanup functions"
        ],
        "answer": 1,
        "why": "Render must stay a pure calculation. Refs belong in handlers and effects, after commit."
      }
    ],
    "terms": ["Ref", "Memoisation", "Stable identity", "DOM node", "Profiler", "Pure render"]
  },
  {
    "id": "react-15",
    "courseId": "react",
    "module": 15,
    "title": "Expert: useContext, useReducer, custom hooks and state libraries",
    "outcome": "Choose between prop drilling, context, reducer and a state library by how often data changes and who reads it.",
    "minutes": 90,
    "lesson": "Context is a delivery pipe, not a state manager: it passes a value to any descendant without prop drilling, but every consumer re-renders when that value changes. useReducer suits state with many related transitions, because all changes become named actions handled in one pure function. Custom hooks package reusable stateful logic. Reach for a library such as Zustand or Redux Toolkit when many components read and write shared client state at high frequency and context re-renders measurably hurt.",
    "example": "Theme and current user suit context because they change rarely. A live cart count read by the header, drawer and checkout, updated constantly, suits a small store with selectors so only readers of the count re-render.",
    "task": "Convert a useState-heavy form or cart to useReducer with named actions. Then move one rarely changing value into context, and write a short note on why the fast-changing value stayed out.",
    "questions": [
      {
        "prompt": "When the context value changes, who re-renders?",
        "options": [
          "Nobody",
          "Every component consuming that context",
          "Only the provider",
          "Only class components"
        ],
        "answer": 1,
        "why": "Context has no selectors; all consumers update, which is why fast-changing values hurt there."
      },
      {
        "prompt": "useReducer beats several useState calls when...",
        "options": [
          "State is one boolean",
          "Many fields change together through named transitions",
          "You dislike functions",
          "The component is small"
        ],
        "answer": 1,
        "why": "One reducer keeps related transitions consistent and testable as pure logic."
      },
      {
        "prompt": "A custom hook is...",
        "options": [
          "A component without JSX",
          "A function starting with use that calls other hooks to share stateful logic",
          "A CSS class",
          "A React plugin you install"
        ],
        "answer": 1,
        "why": "Custom hooks reuse logic, not markup. Each caller still gets its own state."
      }
    ],
    "terms": ["Context", "Reducer", "Action", "Custom hook", "Selector", "Prop drilling"]
  },
  {
    "id": "react-16",
    "courseId": "react",
    "module": 16,
    "title": "Expert: controlled forms and validation that respects users",
    "outcome": "Build controlled forms with touched and dirty tracking, accessible errors, and validation on the right moments.",
    "minutes": 85,
    "lesson": "A controlled input takes its value from state and reports every keystroke through onChange, so React is the single source of truth. Expert forms track more than values: which fields were touched, whether the form is dirty, and whether a submit is in flight. Validate on blur and on submit, clear errors as the user fixes them, connect each error to its input for screen readers, and never trust client validation alone because the server must check again.",
    "example": "A registration form shows the email error only after the field loses focus or the user submits, then clears it live as they correct the address, instead of shouting at the first keystroke.",
    "task": "Build a registration form with name, email and password. Add touched tracking, per-field errors linked with aria-describedby, a disabled submitting state, and a fake server check that rejects one taken email.",
    "questions": [
      {
        "prompt": "React warns: A component is changing an uncontrolled input to be controlled. The cause is usually...",
        "options": [
          "The value started as undefined and later became a string",
          "The input is too wide",
          "onChange is missing a semicolon",
          "The form has too many fields"
        ],
        "answer": 0,
        "why": "Initialise state to an empty string, not undefined, so the input is controlled from the start."
      },
      {
        "prompt": "The friendliest moment to first show a field error is...",
        "options": [
          "On the first keystroke",
          "After blur or a submit attempt, then clear it live while fixing",
          "Only after a successful submit",
          "Never"
        ],
        "answer": 1,
        "why": "Do not punish typing. Flag finished mistakes, then reward correction immediately."
      },
      {
        "prompt": "Client-side validation exists to...",
        "options": [
          "Replace server checks",
          "Give fast feedback; the server still validates everything",
          "Encrypt the form",
          "Speed up the database"
        ],
        "answer": 1,
        "why": "Anyone can bypass the browser. Client checks are for experience, server checks for truth."
      }
    ],
    "terms": ["Controlled input", "Touched", "Dirty", "Validation", "aria-describedby", "Submit state"]
  },
  {
    "id": "react-17",
    "courseId": "react",
    "module": 17,
    "title": "Expert: routing with nested layouts and protected routes",
    "outcome": "Structure nested routes with shared layouts, read URL parameters, and guard private pages without leaking them.",
    "minutes": 85,
    "lesson": "In a single-page app the router maps the URL to a component tree. Nested routes render child pages inside a shared layout through an outlet, so the sidebar and header mount once while the inner page swaps. URL parameters and search parameters are state that survives refresh and sharing, so filters and selected ids often belong there, not in useState. A protected route checks authentication before rendering private content and redirects to login, remembering where the user was headed.",
    "example": "A dashboard layout wraps /dashboard/courses and /dashboard/settings. Navigating between them keeps the sidebar mounted and only swaps the outlet content.",
    "task": "Build a small app with a public home page, a nested dashboard layout with two child routes, a course detail route reading an id parameter, and a guard that redirects logged-out users to login and back after signing in.",
    "questions": [
      {
        "prompt": "In nested routing, the outlet is...",
        "options": [
          "A power socket component",
          "The placeholder where the matched child route renders inside the layout",
          "The 404 page",
          "A redirect"
        ],
        "answer": 1,
        "why": "Layouts render around the outlet; child routes fill it."
      },
      {
        "prompt": "A product filter that users should share by link belongs in...",
        "options": [
          "useState only",
          "The URL search parameters",
          "A ref",
          "localStorage only"
        ],
        "answer": 1,
        "why": "URL state survives refresh, back button and sharing. Component state does none of those."
      },
      {
        "prompt": "A protected route component should...",
        "options": [
          "Render private content, then hide it with CSS",
          "Check auth first, render children or redirect to login with a return path",
          "Trust a hidden link",
          "Store the password in the URL"
        ],
        "answer": 1,
        "why": "Never mount private content for logged-out users. Redirect, and remember the destination."
      }
    ],
    "terms": ["Nested route", "Layout", "Outlet", "URL parameter", "Search parameters", "Protected route"]
  },
  {
    "id": "react-18",
    "courseId": "react",
    "module": 18,
    "title": "Expert: data fetching, caching, loading and error states",
    "outcome": "Model server state properly: cache, stale data, race conditions, retries and honest loading and error screens.",
    "minutes": 90,
    "lesson": "Server data is not ordinary state. It is a cached copy of something owned elsewhere, so it can be loading, stale, refetching or failed, and two requests can race. Hand-rolled fetching in effects must cancel or ignore outdated responses, check response.ok because fetch does not throw on a 404, and show loading, empty and error states distinctly. Libraries such as TanStack Query or SWR provide caching, deduplication, background refetch and retries, which is why professionals rarely hand-roll this.",
    "example": "Searching courses quickly fires requests for a, ad and ada. Without cancellation the slow a response can arrive last and overwrite the correct ada results. An AbortController in the effect cleanup prevents that.",
    "task": "Build a search page that fetches with an AbortController, distinguishes loading, empty, error and success, and retries once on failure. Then rebuild it with a query library if available and list what code disappeared.",
    "questions": [
      {
        "prompt": "fetch receives a 404 response. What happens?",
        "options": [
          "It throws automatically",
          "It resolves normally; you must check response.ok yourself",
          "The browser redirects",
          "React shows an error boundary"
        ],
        "answer": 1,
        "why": "fetch only rejects on network failure. HTTP error statuses resolve, so check ok."
      },
      {
        "prompt": "The classic race condition in search fetching is fixed by...",
        "options": [
          "Typing slower",
          "Aborting or ignoring responses that are no longer the latest request",
          "Adding more state",
          "Removing the dependency array"
        ],
        "answer": 1,
        "why": "Cleanup aborts the previous request, so stale responses cannot overwrite fresh ones."
      },
      {
        "prompt": "Why do query libraries beat useEffect plus useState for server data?",
        "options": [
          "They make the network faster",
          "Caching, deduplication, background refetch and retry come built in",
          "They remove the need for an API",
          "They render HTML on the server"
        ],
        "answer": 1,
        "why": "Server state has cache semantics. The library models them; hand-rolled code relearns each bug."
      }
    ],
    "terms": ["Server state", "Cache", "Stale", "AbortController", "Race condition", "Retry"]
  },
  {
    "id": "react-19",
    "courseId": "react",
    "module": 19,
    "title": "Expert: performance, memo, virtualisation and testing",
    "outcome": "Measure before optimising, memoise with intent, virtualise long lists, and test behaviour the way users see it.",
    "minutes": 95,
    "lesson": "Performance work starts with measurement: the React Profiler shows which components render, how often and why. memo skips re-rendering a component whose props are unchanged by identity, which only helps if the parent passes stable props. Virtualisation renders only the visible rows of a huge list, turning ten thousand DOM nodes into thirty. Testing completes the picture: test what the user sees and does, query by role and label, and mock the network boundary, not your own components.",
    "example": "A 10,000-row results list scrolls badly because every row is a DOM node. Virtualising renders the visible window plus a small overscan, and scrolling becomes smooth without changing the data.",
    "task": "Profile a page with a long list and a typing input. Fix the worst re-render with state placement or memo plus stable props, virtualise or paginate the list, and write three behaviour tests for the page.",
    "questions": [
      {
        "prompt": "Wrapping a component in memo does nothing when...",
        "options": [
          "The component is small",
          "The parent passes a brand new object or function prop every render",
          "The component uses hooks",
          "It renders text"
        ],
        "answer": 1,
        "why": "memo compares props by identity. New objects each render always look changed."
      },
      {
        "prompt": "Virtualisation improves long lists by...",
        "options": [
          "Deleting data",
          "Rendering only visible rows plus overscan instead of every row",
          "Compressing images",
          "Using fewer colours"
        ],
        "answer": 1,
        "why": "DOM node count is the bottleneck. Render the window, fake the scroll height."
      },
      {
        "prompt": "The best query in a component test is usually...",
        "options": [
          "By CSS class name",
          "By role and accessible label, as a user or screen reader finds it",
          "By component internal state",
          "By file name"
        ],
        "answer": 1,
        "why": "Role queries test the real interface and survive refactors that keep behaviour."
      }
    ],
    "terms": ["Profiler", "memo", "Virtualisation", "Overscan", "Role query", "Behaviour test"]
  },
  {
    "id": "react-20",
    "courseId": "react",
    "module": 20,
    "title": "Expert: TypeScript, the Next.js bridge, capstone and interview cheat sheet",
    "outcome": "Type props, state and events precisely, explain server and client components, and ship a full app you can defend in interviews.",
    "minutes": 100,
    "lesson": "TypeScript in React means typing the contracts: props as object types, state with explicit generics when the initial value is null or empty, events with React types, and discriminated unions instead of loose optional fields. Next.js builds on React by rendering components on the server by default, sending less JavaScript to the browser, and letting client components opt in where interactivity needs the browser. The capstone joins everything: routing, forms, fetching, state choices, tests and deployment, explained clearly enough to defend in an interview.",
    "example": "A status type of idle, loading, success with data, or error with message makes impossible screens unrepresentable: TypeScript refuses to let you read data in the loading branch.",
    "task": "Build and deploy a full app: nested routes, one protected page, a validated form, cached fetching with error states, typed props throughout and at least five behaviour tests. Write a one-page cheat sheet of decisions you can explain aloud.",
    "questions": [
      {
        "prompt": "useState with an initial null for a user needs...",
        "options": [
          "No type, TypeScript guesses user",
          "An explicit generic such as useState<User | null>(null)",
          "The any type",
          "A CSS type"
        ],
        "answer": 1,
        "why": "From null alone TypeScript infers null forever. The generic states the real contract."
      },
      {
        "prompt": "In Next.js, a server component cannot...",
        "options": [
          "Fetch data directly",
          "Use useState or onClick, because it never runs in the browser",
          "Render other components",
          "Read environment variables on the server"
        ],
        "answer": 1,
        "why": "Interactivity needs the browser. Mark those pieces as client components."
      },
      {
        "prompt": "A discriminated union for request state gives you...",
        "options": [
          "More optional fields",
          "Impossible combinations removed, with narrowing in each branch",
          "Faster network",
          "Automatic retries"
        ],
        "answer": 1,
        "why": "Each status carries exactly its own data, and TypeScript enforces the branch you are in."
      }
    ],
    "terms": ["Discriminated union", "Generic", "Server component", "Client component", "Hydration", "Capstone"]
  }
];

export const REACT_EXPERT_DEEP: Record<string, DeepLesson> = {
  "react-11": {
    "prerequisites": ["You can build components with props and state (react-1 to react-4).", "You have a Vite React project from react-10 to refactor."],
    "sections": [
      {
        "heading": "The render cycle you must picture",
        "explanation": "Every React update follows three steps. Trigger: a state setter, a parent re-render, or a context change. Render: React calls your component functions to calculate what the screen should look like; this must be pure maths on props and state, with no fetching, no DOM poking, no setters. Commit: React applies the differences to the real DOM, then runs effects. Most expert mistakes are right code in the wrong step.",
        "code": "function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>Count {n}</button>;\n}",
        "output": "Click: trigger, render with n = 1, commit updates the button text.",
        "checkpoint": "Fetching data belongs in which step: render, commit, or an effect after commit?"
      },
      {
        "heading": "One job per component",
        "explanation": "Name the job before writing code: this component fetches, this one decides, this one displays. A display component receives data and callbacks and renders the same output for the same props. A container owns fetching and state. Doing all three in one component makes reuse mean copying the fetching logic too.",
        "code": "function CourseList({ courses, onPick }) {\n  return <ul>{courses.map(c =>\n    <li key={c.id}><button onClick={() => onPick(c)}>{c.title}</button></li>)}</ul>;\n}",
        "output": "A pure display list: same courses in, same list out, clicks reported upward.",
        "checkpoint": "Your component fetches, filters and renders. Which two jobs would you split out first?"
      },
      {
        "heading": "Composition beats configuration",
        "explanation": "When a component grows boolean props such as showHeader, headerIsLarge and footerHasButton, stop and compose instead. Accept children for the main inside, and named props such as header and footer for slots. The caller assembles the pieces, so new variations need no changes inside the shell: a Modal knows overlay and closing, nothing about its contents.",
        "code": "function Modal({ title, children, footer }) {\n  return <div className=\"overlay\"><section role=\"dialog\" aria-label={title}>\n    <h2>{title}</h2>{children}{footer}</section></div>;\n}",
        "output": "One shell renders a delete prompt or a payment form, depending on children.",
        "checkpoint": "Rewrite a Card with six boolean props as a shell with header, children and footer slots."
      },
      {
        "heading": "State placement is a design decision",
        "explanation": "Put state in the lowest component that every reader and writer shares. A search box and its results share a parent, so the query lives there. Lifting state to the root re-renders the whole tree on each keystroke. Copying state into siblings creates two truths that drift apart. One owner, props down, callbacks up: that is the whole pattern.",
        "code": "function SearchPage() {\n  const [query, setQuery] = useState(\"\");\n  return <><SearchBox value={query} onChange={setQuery} />\n    <Results query={query} /></>;\n}",
        "output": "Typing re-renders SearchPage and its children, not the whole app.",
        "checkpoint": "Two siblings need the same value. Where does it live, and how do they change it?"
      }
    ],
    "workedExamples": [
      {
        "title": "Refactor a prop explosion",
        "prompt": "Panel has props showTitle, titleText, showFooter, footerText, isWarning and isCompact. Refactor it.",
        "reasoning": ["Booleans multiply combinations: 2 to the power 6 layouts, most untested.", "The shell only needs structure and styling variants.", "Callers can supply title and footer content directly."],
        "solution": "Panel accepts variant plus header, children and footer slots; Panel owns layout.",
        "result": "Six props become a shell any page can fill without editing Panel.",
        "whyItWorks": "Composition moves variation to the caller, where the context lives."
      },
      {
        "title": "Spot the wrong step",
        "prompt": "A component calls setName during rendering to fix an empty name. React errors: Cannot update a component while rendering a different component, or Too many re-renders. Why?",
        "reasoning": ["Render must be a pure calculation of the screen.", "A setter during render queues another render immediately.", "If the condition stays true, renders loop forever."],
        "solution": "Derive the display value during render: const shown = name || \"Guest\". Use state only for values that change over time.",
        "result": "No loop, no error, and the fallback is always correct.",
        "whyItWorks": "Derived values are calculated, not stored and synchronised."
      },
      {
        "title": "Split container from display",
        "prompt": "HostelPage fetches hostels, filters by price and renders cards. Split it.",
        "reasoning": ["Fetching and filter state are the container job.", "Cards only need data and a click callback.", "A pure list can be tested with fake data, no network."],
        "solution": "HostelPage owns fetch and filter state; HostelList receives filtered hostels; HostelCard receives one hostel.",
        "result": "The list and card are reusable on a favourites page with different data.",
        "whyItWorks": "Boundaries follow jobs, so reuse copies display, not data plumbing."
      }
    ],
    "guided": [
      {
        "prompt": "Design components for a noticeboard with search, category filter and notice cards. State owners included.",
        "hints": ["Find the lowest shared owner of query and category.", "Cards display; the page decides.", "Compose the page shell with slots if header and footer vary."],
        "solution": "NoticePage owns query, category and notices. SearchBox and FilterBar get value plus onChange; NoticeList renders NoticeCard per filtered notice.",
        "explanation": "One owner for shared state, display components below, callbacks reporting up."
      }
    ],
    "misconceptions": [
      "Smaller components are not automatically better. Split by job and reuse, not by line count.",
      "Composition is not only children. Named slot props are composition too.",
      "Lifting state to the root is not cleaner; it widens every re-render and couples unrelated screens."
    ],
    "transfer": "Refactor one page: label fetch, decide or display, convert one boolean-prop component to slots, move one state to its lowest shared owner.",
    "recap": [
      "Trigger, render, commit: right code in the wrong step is the classic expert bug.",
      "One job per component: fetch, decide, or display.",
      "Composition with children and slots beats boolean prop piles.",
      "State lives in the lowest shared owner, never copied into siblings."
    ],
    "practice": [
      { "prompt": "What are the three steps of a React update?", "solution": "Trigger, render (pure calculation), commit (DOM updates, then effects)." },
      { "prompt": "Why must rendering be pure?", "solution": "React may render extra times or discard a render; side effects would fire unpredictably." },
      { "prompt": "A Button needs icon, label and optional badge. Props or composition?", "solution": "Slot props or children. Avoid showIcon style booleans." },
      { "prompt": "Where should one dropdown open state live?", "solution": "Inside the dropdown, unless siblings must react to it." },
      { "prompt": "Name the error when you call a setter unconditionally during render.", "solution": "Too many re-renders. React limits the number of renders to prevent an infinite loop." }
    ]
  },
  "react-12": {
    "prerequisites": ["You use useState and event handlers confidently (react-3).", "You know spread syntax for objects and arrays."],
    "sections": [
      {
        "heading": "State is a snapshot, not a variable",
        "explanation": "Picture each render as a photograph. State values in that photograph never change, no matter how many setters you call. A setter books the next photograph with new values. This explains stale values in timeouts and why reading state right after setting it shows the old value. The next render creates fresh variables and handlers.",
        "code": "function Like() {\n  const [likes, setLikes] = useState(0);\n  function handle() { setLikes(likes + 1); console.log(likes); }\n  return <button onClick={handle}>Likes {likes}</button>;\n}",
        "output": "First click logs 0, then the screen shows 1. The log read the old snapshot.",
        "checkpoint": "After setLikes(5), what does likes read on the next line of the same handler?"
      },
      {
        "heading": "Batching and the updater form",
        "explanation": "React batches setters in one event into one re-render. setCount(count + 1) three times queues the same value, so count rises by one. The updater form queues instructions run in order against the latest result, so three updaters add three. Rule: next value depends on previous value, use the updater form.",
        "code": "function addThree(setCount) {\n  setCount(c => c + 1);\n  setCount(c => c + 1);\n  setCount(c => c + 1);\n}",
        "output": "Count rises by three in a single re-render.",
        "checkpoint": "Toggle a boolean twice in one handler. Which form guarantees it ends unchanged?"
      },
      {
        "heading": "Immutable updates: new identity, new render",
        "explanation": "React decides whether state changed by comparing identities with Object.is, not by deep inspection. Mutate an object and pass it back and React sees the same identity, so it may bail out and the screen lies. Build new containers along the changed path: spread, map, filter, slice. Untouched branches keep identity, letting memo skip work. Mutation also corrupts snapshots closures still rely on.",
        "code": "function rename(setUser, name) {\n  setUser(u => ({ ...u, name }));\n}\nfunction addItem(setItems, item) {\n  setItems(items => [...items, item]);\n}",
        "output": "New object and new array identities, so React re-renders with fresh data.",
        "checkpoint": "Why is items.sort() before setItems(items) a bug even if the screen updates once?"
      },
      {
        "heading": "Choosing state shape",
        "explanation": "Store the minimum truth and derive the rest during render. Storing a filtered list beside the full list invites them to disagree; calculate the filter each render instead, it is cheap. Group fields that change together; split independent ones. One status field beats contradictory isLoading, isError and isSuccess booleans. Expensive initial values use useState(() => build()).",
        "code": "function Totals({ items }) {\n  const total = items.reduce((sum, i) => sum + i.price, 0);\n  return <p>Total: {total}</p>;\n}",
        "output": "Total is always correct because it is derived, never stored and synchronised.",
        "checkpoint": "You store firstName, lastName and fullName in state. Which one should be derived?"
      }
    ],
    "workedExamples": [
      {
        "title": "The counter that adds one",
        "prompt": "A handler calls setCount(count + 1) three times and the count rises by one. Fix it and explain.",
        "reasoning": ["count is frozen for this render, say 0.", "All three calls compute 0 + 1 and queue the value 1.", "Batching applies the queue once."],
        "solution": "Use updaters: setCount(c => c + 1) three times. Each receives the previous queued result: 1, 2, 3.",
        "result": "One re-render, count up by three.",
        "whyItWorks": "Updaters queue instructions evaluated against the latest value, not a stale snapshot."
      },
      {
        "title": "Nested update without mutation",
        "prompt": "State holds user with address.city. Change only the city immutably.",
        "reasoning": ["Copy every container on the path to the changed leaf.", "user is copied, address is copied, other fields keep identity.", "The new user object has a new identity, so React re-renders."],
        "solution": "setUser(u => ({ ...u, address: { ...u.address, city: \"Akure\" } })).",
        "result": "City updates; name and other fields are untouched and shared by reference.",
        "whyItWorks": "Structural sharing: new containers on the changed path, old ones elsewhere."
      },
      {
        "title": "Stale value in a timeout",
        "prompt": "A timer logs count three seconds after a click and always shows the old value. Why, and what are two fixes?",
        "reasoning": ["The timeout closure captured count from the render that scheduled it.", "Later renders create new count variables; the closure keeps its photograph.", "This is correct JavaScript closure behaviour, not a React bug."],
        "solution": "Use the updater form, or a ref mirror if you must read the latest value in callbacks.",
        "result": "The timer acts on current data instead of a frozen snapshot.",
        "whyItWorks": "You either avoid reading the snapshot or read from a box that always holds the latest."
      }
    ],
    "guided": [
      {
        "prompt": "Implement cart operations immutably: add item, remove by id, increase quantity by id.",
        "hints": ["Add: spread into a new array.", "Remove: filter out the id.", "Quantity: map, copying only the matching item."],
        "solution": "setCart(c => [...c, item]); setCart(c => c.filter(i => i.id !== id)); setCart(c => c.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i)).",
        "explanation": "Each operation returns a new array; unchanged items keep identity for memo."
      }
    ],
    "misconceptions": [
      "setState queues a render; the current snapshot simply does not change.",
      "Mutating state sometimes appears to work when another update forces a render. It is still a bug.",
      "Every stored copy is a chance to disagree with the truth."
    ],
    "transfer": "Audit one component: list every state variable, mark derived values to calculate instead, convert dependent updates to updater form, and hunt one mutation to replace with spread, map or filter.",
    "recap": [
      "Each render is a snapshot; setters book the next photograph.",
      "Dependent updates use the updater form; batching merges one event into one render.",
      "New identity signals change: spread, map, filter, never mutate.",
      "Store minimum truth, derive the rest, prefer one status over contradictory booleans."
    ],
    "practice": [
      { "prompt": "Starting at 10, one handler runs setN(n + 5) then setN(n + 1). Result?", "solution": "11. Both read the snapshot n = 10; the last queued value wins." },
      { "prompt": "Write the immutable removal of todo id 3.", "solution": "setTodos(t => t.filter(todo => todo.id !== 3))." },
      { "prompt": "Why can React bail out after setUser(user)?", "solution": "Object.is sees the identical object, so state is considered unchanged." },
      { "prompt": "When do you pass a function to useState itself?", "solution": "For expensive initial values: useState(() => buildIndex()) runs once, not every render." },
      { "prompt": "Replace isLoading, isError, isDone booleans with what?", "solution": "One status field: idle, loading, error or done, so contradictions are impossible." }
    ]
  },
  "react-13": {
    "prerequisites": ["You have fetched data in an effect (react-5).", "You understand closures capturing render values (react-12)."],
    "sections": [
      {
        "heading": "Effects synchronise, they do not run steps",
        "explanation": "Forget lifecycle thinking: mount, update, unmount is the wrong model. An effect declares a synchronisation: while this component shows roomId, stay subscribed to that room. React starts the synchronisation after commit, stops it with your cleanup when dependencies change, and restarts it with fresh values. Ask: what outside system am I synchronising with, and how do I stop? No outside system, delete the effect.",
        "code": "useEffect(() => {\n  const conn = connect(roomId);\n  conn.on(\"message\", onMessage);\n  return () => conn.disconnect();\n}, [roomId]);",
        "output": "Subscribed to the current room; switching rooms disconnects the old one first.",
        "checkpoint": "Is setting document.title an effect? What outside system is involved?"
      },
      {
        "heading": "The dependency array is a promise",
        "explanation": "List every reactive value the effect reads: props, state, and values derived from them. React compares dependencies by identity after each render; changed dependency, cleanup then re-run. Omitting a value does not stop re-runs politely; it freezes the first snapshot inside the effect, the stale closure bug. An empty array means synchronise once with first-render values. Trust the exhaustive-deps lint rule; when it complains, your mental model is wrong.",
        "code": "useEffect(() => {\n  document.title = count + \" new messages\";\n}, [count]);",
        "output": "Title updates whenever count changes, and only then.",
        "checkpoint": "An effect reads props.userId and state.page but lists only userId. What bug follows?"
      },
      {
        "heading": "Cleanup is half the effect",
        "explanation": "Whatever the effect starts, cleanup stops: unsubscribe, clearInterval, removeEventListener, abort fetch. Cleanup runs before re-run and at unmount, tearing down the old synchronisation. Missing cleanup leaks listeners firing into unmounted components. StrictMode double-invokes effects in development to expose this early; that is a gift, not a bug.",
        "code": "useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);",
        "output": "One interval while mounted, none after unmount, even under StrictMode checks.",
        "checkpoint": "Your resize listener effect has no cleanup. What accumulates across mounts?"
      },
      {
        "heading": "Effects you should delete",
        "explanation": "Three patterns signal a deletable effect. Transforming props into state: calculate during render. Chaining effects that set state to trigger each other: compute the chain in one handler or one derivation. Handling a user action: use the event handler, not an effect watching a flag. Each deleted effect removes a render and a stale-copy risk. The error Maximum update depth exceeded usually means an effect sets state it also depends on, looping forever.",
        "code": "function FullName({ first, last }) {\n  const full = first + \" \" + last;\n  return <p>{full}</p>;\n}",
        "output": "Always correct, zero effects, zero extra renders.",
        "checkpoint": "An effect copies props.items into state on every change. What replaces it?"
      }
    ],
    "workedExamples": [
      {
        "title": "Diagnose the stale room",
        "prompt": "Chat stays subscribed to the first room after switching. The effect has an empty dependency array. Fix it.",
        "reasoning": ["Empty array means run once with first-render roomId.", "The closure froze that roomId forever.", "roomId is reactive and read by the effect, so it belongs in dependencies."],
        "solution": "Depend on [roomId] and disconnect in cleanup. Switching runs cleanup for the old room, then subscribes to the new one.",
        "result": "Messages always come from the room on screen.",
        "whyItWorks": "Dependencies declare when the synchronisation must restart."
      },
      {
        "title": "Fetch without the race",
        "prompt": "An effect fetches by query and sometimes shows results for an older query. Fix it.",
        "reasoning": ["Requests finish out of order; slow old responses overwrite fresh ones.", "Cleanup runs when query changes, before the next effect.", "Aborting in cleanup cancels the outdated request."],
        "solution": "Create an AbortController in the effect, pass its signal to fetch, abort in cleanup, and ignore AbortError in the catch.",
        "result": "Only the latest query can write results.",
        "whyItWorks": "Cleanup is the cancellation point React guarantees on dependency change."
      },
      {
        "title": "Delete the effect chain",
        "prompt": "Effect one sets filtered list from search text; effect two sets count from filtered list. Simplify.",
        "reasoning": ["Both values are pure derivations of props and state.", "Each effect adds a render with stale intermediate values.", "Render can calculate both in one pass."],
        "solution": "const filtered = items.filter(matches); const count = filtered.length; calculated during render, no state, no effects.",
        "result": "One render, always consistent numbers.",
        "whyItWorks": "Derived data belongs in render, the step designed for calculation."
      }
    ],
    "guided": [
      {
        "prompt": "Write an effect that tracks online status with window online and offline events, cleaned up correctly.",
        "hints": ["Initialise state from navigator.onLine.", "One handler reads navigator.onLine and sets state.", "Remove both listeners in cleanup."],
        "solution": "useEffect(() => { const update = () => setOnline(navigator.onLine); window.addEventListener(\"online\", update); window.addEventListener(\"offline\", update); return () => { window.removeEventListener(\"online\", update); window.removeEventListener(\"offline\", update); }; }, []);",
        "explanation": "The outside system is the browser connection state; cleanup detaches both listeners."
      }
    ],
    "misconceptions": [
      "An empty dependency array does not mean run on mount only in spirit; it means synchronise once with first-render values.",
      "Effects are not for responding to clicks. Handlers know the cause; effects only know values changed.",
      "StrictMode double effects in development expose missing cleanup. Production does not double-invoke."
    ],
    "transfer": "Audit every effect in a project: name the outside system, verify cleanup undoes setup, check dependencies list everything read, and delete one effect that only derives data.",
    "recap": [
      "Effects synchronise with outside systems; no outside system, no effect.",
      "Dependencies list everything reactive the effect reads, or you get stale closures.",
      "Cleanup stops the old synchronisation before re-run and at unmount.",
      "Derive during render, act in handlers, reserve effects for the outside world."
    ],
    "practice": [
      { "prompt": "What runs first when a dependency changes: cleanup or the new effect?", "solution": "Cleanup of the previous effect, then the new effect with fresh values." },
      { "prompt": "An effect sets state listed in its own dependencies unconditionally. Error?", "solution": "Maximum update depth exceeded, from the render and effect loop." },
      { "prompt": "Why does the exhaustive-deps lint rule exist?", "solution": "To catch stale closures: values read but not listed, frozen at first render." },
      { "prompt": "Where does analytics for a button click belong?", "solution": "In the click handler, which knows the cause. An effect watching a flag loses context." },
      { "prompt": "Name three things cleanup commonly undoes.", "solution": "Subscriptions, timers or intervals, event listeners, and in-flight fetches via abort." }
    ]
  },
  "react-14": {
    "prerequisites": ["You understand snapshots, batching and effects (react-12, react-13).", "You can open the React DevTools Profiler."],
    "sections": [
      {
        "heading": "Refs: the box that does not render",
        "explanation": "useRef returns one stable object, { current: initial }, kept across every render. Writing current never schedules a render, so refs hold things the screen does not show: DOM nodes, timer ids, previous values, in-flight flags. If changing it must change the screen, it is state; if not, it may be a ref. Touch refs in handlers and effects after commit, never during render.",
        "code": "function SearchBox() {\n  const inputRef = useRef(null);\n  return <><input ref={inputRef} />\n    <button onClick={() => inputRef.current.focus()}>Focus</button></>;\n}",
        "output": "Clicking Focus moves the cursor into the input. No re-render involved.",
        "checkpoint": "A stopwatch shows elapsed seconds. Which part is state and which is a ref?"
      },
      {
        "heading": "useMemo caches a calculation",
        "explanation": "useMemo(fn, deps) runs fn during render and reuses the result until a dependency changes by identity. It earns its keep when the calculation is measurably expensive, or the result identity feeds a memoised child or hook dependency. Memo is a hint, not a guarantee: React may discard the cache, so never put correctness inside useMemo.",
        "code": "const visible = useMemo(\n  () => courses.filter(c => c.level === level),\n  [courses, level]\n);",
        "output": "Filtering reruns only when courses or level identity changes.",
        "checkpoint": "Which is the better useMemo candidate: sorting 5,000 rows, or adding two numbers?"
      },
      {
        "heading": "useCallback caches a function identity",
        "explanation": "Every render creates new function objects, so a handler passed to a memoised child looks changed every time and defeats memo. useCallback(fn, deps) returns the same function identity until dependencies change. It matters only where identity is compared: memo children, effect dependencies, context values. Memoise at that boundary, and prove benefit with the Profiler, not feelings.",
        "code": "const handlePick = useCallback(\n  (id) => setSelected(id),\n  []\n);",
        "output": "handlePick keeps one identity, so a memoised list can skip re-rendering.",
        "checkpoint": "A handler is used only by a plain button in the same component. Does useCallback help?"
      },
      {
        "heading": "Hooks rules and their exact errors",
        "explanation": "Hooks rely on call order: React matches each hook to its stored slot by position. Call hooks only at the top level, never in conditions, loops or plain functions. Break order: Rendered more hooks than during the previous render. Call outside a component: Invalid hook call. Hooks can only be called inside of the body of a function component.",
        "code": "function Profile({ user }) {\n  const [tab, setTab] = useState(\"posts\");\n  if (!user) return <p>Log in</p>;\n  return <p>{user.name}: {tab}</p>;\n}",
        "output": "Hooks run before the early return, so order is identical every render.",
        "checkpoint": "Why is useState inside an if block forbidden, in one sentence about order?"
      }
    ],
    "workedExamples": [
      {
        "title": "Previous value with a ref",
        "prompt": "Show whether a price went up or down since the last render.",
        "reasoning": ["The previous price is not screen state by itself; it is memory.", "An effect after commit can store the current price into a ref.", "Render compares price with ref from the previous commit."],
        "solution": "Keep prevRef updated in an effect after commit; render compares price with prevRef.current for up, down or same.",
        "result": "Direction renders correctly and the ref updates after commit.",
        "whyItWorks": "Refs remember across renders without causing renders."
      },
      {
        "title": "Memo that actually pays",
        "prompt": "Typing in a search box re-renders a 2,000-row table. The table is memoised but still renders. Diagnose.",
        "reasoning": ["memo compares props by identity.", "The parent passes a freshly filtered array and a fresh handler each render.", "New identities look like changed props, so memo never skips."],
        "solution": "Wrap the filter in useMemo on [rows, query] and the handler in useCallback, or move the search state down so the table parent does not re-render on typing.",
        "result": "The table re-renders only when its real inputs change.",
        "whyItWorks": "Stable identities are the currency memo trades in."
      },
      {
        "title": "Fix the conditional hook",
        "prompt": "if (isAdmin) { const [x, setX] = useState(0); } crashes when isAdmin flips. Fix it.",
        "reasoning": ["Hook slots are matched by call order.", "Flipping the condition changes the number of hooks between renders.", "React throws: Rendered more hooks than during the previous render."],
        "solution": "Call useState unconditionally at the top; use isAdmin only to decide rendering or behaviour.",
        "result": "Same hooks, same order, every render.",
        "whyItWorks": "Order is identity for hooks; conditions must never change it."
      }
    ],
    "guided": [
      {
        "prompt": "Build a stopwatch: state for seconds shown, ref for interval id, start and stop buttons, cleanup on unmount.",
        "hints": ["Interval id never appears on screen, so it is a ref.", "Guard against starting twice.", "Clear the interval in an effect cleanup."],
        "solution": "const [seconds, setSeconds] = useState(0); const idRef = useRef(null); start sets idRef.current = setInterval(() => setSeconds(s => s + 1), 1000) if not already set; stop clears and nulls it; useEffect returns cleanup clearing idRef.current.",
        "explanation": "Display data in state, machinery in refs, teardown in cleanup."
      }
    ],
    "misconceptions": [
      "useMemo and useCallback trade complexity for skipped work that must actually exist.",
      "A ref is not a loophole for state. If the screen must show it, changing a ref will not update the screen.",
      "Memoisation is not a correctness tool. React may discard caches; logic must work without them."
    ],
    "transfer": "Profile one page. Find a re-render that matters, fix it with state placement first and memoisation second, and remove one useMemo or useCallback that the Profiler cannot justify.",
    "recap": [
      "Refs hold non-rendering memory: DOM nodes, timers, previous values.",
      "useMemo caches values, useCallback caches function identity, both keyed by dependencies.",
      "Memoise only where identity is compared or cost is measured.",
      "Hooks: top level, same order, every render, or exact errors follow."
    ],
    "practice": [
      { "prompt": "Why does changing ref.current not update the screen?", "solution": "Refs never schedule renders. Screen data belongs in state." },
      { "prompt": "Name the two cases where useMemo earns its keep.", "solution": "Measurably expensive calculation, or stable identity feeding memo children or hook dependencies." },
      { "prompt": "Quote the error for a hook called in a plain function.", "solution": "Invalid hook call. Hooks can only be called inside of the body of a function component." },
      { "prompt": "A memoised child still re-renders. First suspects?", "solution": "Inline object, array or function props creating new identities every parent render." },
      { "prompt": "Where may you read a DOM ref safely?", "solution": "In event handlers and effects after commit, not during render." }
    ]
  },
  "react-15": {
    "prerequisites": ["You can lift state and pass callbacks (react-11).", "You update state immutably (react-12)."],
    "sections": [
      {
        "heading": "Context is a pipe, not a store",
        "explanation": "Context delivers a value from a provider to any descendant that asks, skipping intermediate props. It does not manage updates cleverly: when the provider value identity changes, every consumer re-renders, whether it uses the changed part or not. So context suits rare, widely read values: theme, locale, current user. Split contexts by change frequency, memoise the provider value, and guard missing providers with a custom hook that throws clearly.",
        "code": "const ThemeContext = createContext(\"light\");\nfunction Badge() {\n  const theme = useContext(ThemeContext);\n  return <span className={theme}>New</span>;\n}",
        "output": "Badge reads the nearest provider theme without prop drilling.",
        "checkpoint": "Why is a mouse position a terrible context value?"
      },
      {
        "heading": "useReducer: named transitions",
        "explanation": "When several fields change together, scattered setters produce impossible combinations. useReducer centralises change: you dispatch an action describing what happened, and a pure reducer computes the next state. Actions read like events, item-added, checkout-started. The reducer must be pure and immutable, and is trivially testable without rendering.",
        "code": "function cartReducer(state, action) {\n  switch (action.type) {\n    case \"added\": return [...state, action.item];\n    case \"removed\": return state.filter(i => i.id !== action.id);\n    default: return state;\n  }\n}",
        "output": "Dispatching added or removed produces a new cart; unknown actions change nothing.",
        "checkpoint": "Why must a reducer never fetch data or mutate its state argument?"
      },
      {
        "heading": "Custom hooks share logic, not state",
        "explanation": "A custom hook is a function whose name starts with use and which calls other hooks. It packages stateful logic such as useLocalStorage, useDebouncedValue or useOnlineStatus so components stay readable. Each caller gets its own independent state; two components calling useCounter do not share a count. Hooks rules still apply inside: top level, same order. Keep the hook focused on one concern, like a component with one job.",
        "code": "function useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  const toggle = useCallback(() => setOn(v => !v), []);\n  return [on, toggle];\n}",
        "output": "Any component gets a boolean and a stable toggle in one line.",
        "checkpoint": "Two components call useToggle. Does toggling one affect the other? Why?"
      },
      {
        "heading": "Choosing: props, context, reducer, library",
        "explanation": "Decide by frequency and reach. Local state for one component. Lifted state plus props for a small subtree. Context for rare, wide values. Reducer when transitions multiply, wherever the state lives. A store library such as Zustand or Redux Toolkit when many distant components share fast-changing client state and selectors must limit re-renders. Server data is react-18 territory, not a global store.",
        "code": "const useCartStore = create((set) => ({\n  count: 0,\n  add: () => set(s => ({ count: s.count + 1 })),\n}));",
        "output": "A tiny store; components select only count and re-render only when it changes.",
        "checkpoint": "Theme, cart count at high frequency, and fetched courses: which tool for each?"
      }
    ],
    "workedExamples": [
      {
        "title": "Split the context",
        "prompt": "One AppContext holds user, theme and a ticking timer. Everything re-renders every second. Fix it.",
        "reasoning": ["One value identity changes each tick.", "All consumers re-render, even theme-only ones.", "Change frequency differs wildly between fields."],
        "solution": "Split into UserContext and ThemeContext for rare values; keep the timer local to the clock component or in a selector store.",
        "result": "Only the clock re-renders per second.",
        "whyItWorks": "Context granularity controls re-render blast radius."
      },
      {
        "title": "Reducer for checkout",
        "prompt": "Checkout has step, address, payment and error fields changed by five handlers. Model it.",
        "reasoning": ["Fields change together in named transitions.", "Scattered setters allow step 3 with no address.", "A reducer can guard transitions in one place."],
        "solution": "Actions: address-submitted, payment-started, payment-failed, reset. The reducer advances step only when required data exists, and stores the error with the failed step.",
        "result": "Impossible states are unreachable; the flow reads as a story of actions.",
        "whyItWorks": "One pure function owns every transition and its rules."
      },
      {
        "title": "Guard the context hook",
        "prompt": "useUser returns null far from the provider and crashes with Cannot read properties of null. Improve it.",
        "reasoning": ["The default value hides the missing provider.", "The crash site is far from the real mistake.", "A wrapper hook can fail loudly at the right place."],
        "solution": "function useUser() { const ctx = useContext(UserContext); if (!ctx) throw new Error(\"useUser must be used within UserProvider\"); return ctx; }",
        "result": "The error names the actual problem and its fix.",
        "whyItWorks": "Fail fast with a message written for the developer who made the mistake."
      }
    ],
    "guided": [
      {
        "prompt": "Write useLocalStorage(key, initial) that reads once, writes on change, and survives JSON values.",
        "hints": ["Lazy useState initializer reads localStorage.", "Setter updates state and storage together.", "Guard JSON.parse with try and catch."],
        "solution": "Lazy useState reads and JSON-parses storage with try and catch; the setter updates state and writes storage together.",
        "explanation": "State stays the screen truth; storage is a side copy written in the setter, not an effect chain."
      }
    ],
    "misconceptions": [
      "Context does not prevent re-renders; it causes them in all consumers when the value changes.",
      "Redux or Zustand for fetched server data duplicates the cache problem that query libraries already solve.",
      "A custom hook does not share state between callers. It shares the recipe, not the meal."
    ],
    "transfer": "Map your app state into four buckets: local, lifted, context, store or server cache. Move one value to a better bucket and justify the move by change frequency and reader count.",
    "recap": [
      "Context pipes rare, wide values; every consumer re-renders on change.",
      "Reducers turn scattered setters into named, testable transitions.",
      "Custom hooks package logic; each caller owns separate state.",
      "Libraries earn their place with measured re-render pain and selector needs."
    ],
    "practice": [
      { "prompt": "Why memoise a context provider value?", "solution": "A new object identity each render re-renders all consumers even when nothing changed." },
      { "prompt": "What must a reducer return for an unknown action?", "solution": "The current state unchanged, same identity." },
      { "prompt": "Two components call useCounter. Shared count?", "solution": "No. Each call creates independent state; only the logic is shared." },
      { "prompt": "When does a store library beat context?", "solution": "Many distant readers and writers of fast-changing state, where selectors limit re-renders." },
      { "prompt": "Where does fetched course data belong?", "solution": "A server-state cache such as TanStack Query, not context or a client store." }
    ]
  },
  "react-16": {
    "prerequisites": ["You handle lists and basic forms (react-4).", "You update object state immutably (react-12)."],
    "sections": [
      {
        "heading": "Controlled means React owns the value",
        "explanation": "A controlled input displays state and reports keystrokes: value from state, onChange writes state, render shows the new value. Initialise with an empty string, never undefined, or React warns: A component is changing an uncontrolled input to be controlled. Checkboxes use checked, selects use value on the select element. One form object plus a generic handler using the input name keeps large forms manageable.",
        "code": "function handleChange(e) {\n  const { name, value } = e.target;\n  setForm(f => ({ ...f, [name]: value }));\n}",
        "output": "One handler serves every text field, keyed by its name attribute.",
        "checkpoint": "Why must value never switch between undefined and a string?"
      },
      {
        "heading": "Touched, dirty and submitted",
        "explanation": "Values are only part of form state. Touched records fields the user has visited and left, dirty records whether anything differs from initial values, and a submit attempt reveals all errors at once. Show errors when touched or after submit; clear live while fixing. Disable submit while submitting to prevent double orders; re-enable on failure with the error visible.",
        "code": "const showError = (field) =>\n  (touched[field] || submitted) && errors[field];",
        "output": "Errors appear after blur or submit, never while first typing.",
        "checkpoint": "A user tabs through an empty required field. When should its error appear?"
      },
      {
        "heading": "Validation layers",
        "explanation": "Validate in layers. Field rules check format: required, email shape, minimum length. Cross-field rules check relationships: password confirmation matches, end date after start date. Server rules check truth only the server knows: email already taken, course full. Client validation is user experience; the server repeats every check because requests can bypass your form entirely. Write errors as instructions, Enter a valid email address, not verdicts. React Hook Form with Zod formalises this when forms grow.",
        "code": "function validate(form) {\n  const errors: Record<string, string> = {};\n  if (!form.email.includes(\"@\")) errors.email = \"Enter a valid email address\";\n  if (form.password.length < 8) errors.password = \"Use at least 8 characters\";\n  return errors;\n}",
        "output": "An errors object keyed by field, empty when the form is valid.",
        "checkpoint": "Which checks must the server repeat even if the client already passed them?"
      },
      {
        "heading": "Accessible errors and focus",
        "explanation": "Every input needs a real label linked with htmlFor and id. Connect error text with aria-describedby and set aria-invalid on the field so screen readers announce the problem. After a failed submit, move focus to the first invalid field or an error summary; keyboard users should not hunt. Submit handler: preventDefault, validate, set submitting, call the API, map server errors onto fields. Never clear the form on failure.",
        "code": "<label htmlFor=\"email\">Email</label>\n<input id=\"email\" name=\"email\" value={form.email}\n  onChange={handleChange} aria-invalid={!!errors.email}\n  aria-describedby={errors.email ? \"email-error\" : undefined} />\n{errors.email && <p id=\"email-error\">{errors.email}</p>}",
        "output": "Label, input and error are programmatically linked for assistive technology.",
        "checkpoint": "After failed submit, where should keyboard focus go and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Fix the uncontrolled warning",
        "prompt": "Console warns about changing an uncontrolled input to be controlled. State starts as useState(). Fix it.",
        "reasoning": ["useState() gives undefined, so the input starts uncontrolled.", "First keystroke sets a string, flipping it to controlled.", "React forbids switching modes mid-life."],
        "solution": "Initialise useState(\"\") for text fields, and keep value always a string, using value ?? \"\" if data may be null.",
        "result": "Controlled from first render; warning gone.",
        "whyItWorks": "One mode for the input whole life is the contract."
      },
      {
        "title": "Server error onto the field",
        "prompt": "Registration passes client checks but the server replies email taken. Show it well.",
        "reasoning": ["This is a field error, not a generic failure.", "The user must keep their other typed data.", "Focus should move to the email field."],
        "solution": "Set errors.email to That email is already registered, mark submitted, focus the email input, and leave all values intact.",
        "result": "The user fixes one field instead of retyping the form.",
        "whyItWorks": "Errors belong where the fix happens."
      },
      {
        "title": "Prevent the double submit",
        "prompt": "Impatient users double-click Pay and get charged twice. Fix the form side.",
        "reasoning": ["The handler runs twice before the first request finishes.", "A submitting flag can disable the button and guard the handler.", "The server should also use idempotency, but the form must not invite duplicates."],
        "solution": "Set submitting true before the request, disable the button with a Processing label, guard re-entry in the handler, reset in finally.",
        "result": "One request per intentional submit.",
        "whyItWorks": "State models the in-flight period, and the UI reflects it."
      }
    ],
    "guided": [
      {
        "prompt": "Build a password change form: current, new, confirm. Validate length and match, with touched timing.",
        "hints": ["Cross-field rule: new equals confirm.", "Show match error only after confirm is touched or submit.", "Clear errors live while correcting."],
        "solution": "One form object, touched per field, validate includes confirm mismatch, submit focuses first error and never clears on failure.",
        "explanation": "Field rules, cross-field rules and timing make a helpful form."
      }
    ],
    "misconceptions": [
      "HTML required and type=email help, but they do not replace your validation messages or server checks.",
      "Validating on every keystroke from the start is hostile. Timing is a feature.",
      "Clearing a failed form punishes the user for your server error. Keep their data."
    ],
    "transfer": "Take a real form and add touched tracking, linked accessible errors, focus management on failed submit, a submitting state, and one server field error mapped back to its input.",
    "recap": [
      "Controlled inputs: value from state, always the same type, never undefined.",
      "Touched, dirty and submitted control when errors appear and clear.",
      "Field, cross-field and server validation layers; server always rechecks.",
      "Labels, aria-describedby, aria-invalid and focus make errors usable by everyone."
    ],
    "practice": [
      { "prompt": "Quote the warning when value flips from undefined to a string.", "solution": "Warning: A component is changing an uncontrolled input to be controlled." },
      { "prompt": "How does one handler update many fields?", "solution": "Read name and value from the event target and set state with a computed key immutably." },
      { "prompt": "When should an error first appear for a field?", "solution": "After blur or a submit attempt; then clear live while the user fixes it." },
      { "prompt": "Why disable submit while submitting?", "solution": "To prevent duplicate requests such as double payment from double clicks." },
      { "prompt": "Name two attributes linking an error to its input.", "solution": "aria-describedby pointing to the error id, and aria-invalid on the input." }
    ]
  },
  "react-17": {
    "prerequisites": ["You know routing concepts from react-6.", "You can read props and use context (react-15)."],
    "sections": [
      {
        "heading": "The URL is state",
        "explanation": "Routing maps the URL to a component tree, and the URL is the one state that survives refresh, back button and sharing. Path parameters identify a resource, /courses/csc101. Search parameters hold view state, ?level=100 and sort=title, that users may bookmark. Component state is for the ephemeral: open menus, hover. Filters in useState only are lost on refresh and sharing.",
        "code": "const [params, setParams] = useSearchParams();\nconst level = params.get(\"level\") ?? \"all\";",
        "output": "Level filter read from the URL, shareable and refresh-proof.",
        "checkpoint": "Which belongs in the URL: selected course id, dropdown open state, search filter?"
      },
      {
        "heading": "Nested routes and layouts",
        "explanation": "Nested routes mirror nested UI. A dashboard layout route renders the sidebar and header once, with an outlet where child routes appear. Navigating between children swaps only the outlet, preserving layout state such as a collapsed sidebar or scroll position. Index routes define the default child; a catch-all renders your 404. No routes matched location means no route and no catch-all caught the path.",
        "code": "<Routes>\n  <Route path=\"/dashboard\" element={<DashboardLayout />}>\n    <Route index element={<Overview />} />\n    <Route path=\"courses\" element={<Courses />} />\n    <Route path=\"courses/:id\" element={<CourseDetail />} />\n  </Route>\n  <Route path=\"*\" element={<NotFound />} />\n</Routes>",
        "output": "Dashboard shell persists; overview, courses and detail swap inside the outlet.",
        "checkpoint": "What renders at /dashboard exactly, and which route provides it?"
      },
      {
        "heading": "Protected routes without leaks",
        "explanation": "A guard component checks authentication before rendering children. While auth is still loading, show a spinner, not a flash of login or private content. If logged out, redirect to login carrying the intended destination, then return there after sign-in. Never render private content and hide it with CSS; it is already in the DOM and the data already fetched. Remember the guard is user experience, not security: the API must reject unauthorised requests regardless of what the router shows.",
        "code": "function RequireAuth({ children }) {\n  const { user, loading } = useAuth();\n  const location = useLocation();\n  if (loading) return <p>Loading...</p>;\n  if (!user) return <Navigate to=\"/login\" state={{ from: location }} replace />;\n  return children;\n}",
        "output": "Logged-out users land on login and return to their destination after signing in.",
        "checkpoint": "Why is hiding private content with CSS not protection?"
      },
      {
        "heading": "Navigation details that matter",
        "explanation": "Use Link for navigation so the app does not reload; a plain anchor to an internal path throws away state and refetches everything. Programmatic navigation after actions, such as redirecting after creating a course, uses the navigate function, with replace when the current page should not stay in history, for example after login. Scroll restoration, focus to the new heading, and document.title make it feel like real pages to keyboard and screen reader users.",
        "code": "const navigate = useNavigate();\nasync function onCreate(data) {\n  const course = await createCourse(data);\n  navigate(\"/dashboard/courses/\" + course.id);\n}",
        "output": "After creation the user lands on the new course page, no reload.",
        "checkpoint": "After login redirect, why use replace instead of a normal navigation?"
      }
    ],
    "workedExamples": [
      {
        "title": "Filters that survive sharing",
        "prompt": "Users share a filtered course link but recipients see the unfiltered list. Fix it.",
        "reasoning": ["Filter lived in useState, invisible to the URL.", "Shared links carry only the path.", "Search parameters travel with the link."],
        "solution": "Store level and sort in search parameters, read them with useSearchParams, update them on change, and derive the filtered list during render.",
        "result": "Shared and refreshed links show the same filtered view.",
        "whyItWorks": "The URL is the shareable state container."
      },
      {
        "title": "Login return path",
        "prompt": "A logged-out user opens /dashboard/settings, logs in, and lands on home instead of settings. Fix it.",
        "reasoning": ["The guard redirected without remembering the destination.", "Location state can carry the intended path through login.", "After sign-in, navigate back with replace."],
        "solution": "Guard passes state={{ from: location }}; login reads location.state.from and navigates there, defaulting to /dashboard.",
        "result": "Users continue where they were headed.",
        "whyItWorks": "Redirects should preserve intent, not discard it."
      },
      {
        "title": "The blank page route",
        "prompt": "Visiting /dashbord shows a blank screen and a console warning. Diagnose and fix.",
        "reasoning": ["No route matches the misspelled path.", "Without a catch-all, the router renders nothing.", "The warning reads: No routes matched location."],
        "solution": "Add a path=\"*\" route rendering a NotFound page with a link home, nested inside layouts where appropriate.",
        "result": "Unknown URLs get a helpful page instead of a void.",
        "whyItWorks": "Every URL should match something, even if that something says not found."
      }
    ],
    "guided": [
      {
        "prompt": "Design routes for a hostel app: public list, detail, protected bookings with nested upcoming and past, login, 404.",
        "hints": ["Layout for bookings with an outlet.", "Detail uses a path parameter.", "Guard wraps the bookings subtree once."],
        "solution": "/ and /hostels/:id public; /login; /bookings guarded with layout, index redirect to upcoming, children upcoming and past; * for NotFound.",
        "explanation": "Nesting mirrors UI, one guard protects the whole private subtree."
      }
    ],
    "misconceptions": [
      "A protected route is not security. The API enforces access; the router only shapes experience.",
      "useState is not the place for shareable view state. If a link should reproduce the screen, it belongs in the URL.",
      "Plain anchors for internal links reload the whole app and discard state."
    ],
    "transfer": "Convert one filter or tab from component state to search parameters, add a catch-all route, and make one private area guarded with a return path after login.",
    "recap": [
      "URL is shareable state: parameters for identity, search parameters for view.",
      "Nested layouts render once; children swap in the outlet; catch-all handles the rest.",
      "Guards check auth before rendering, preserve destination, never hide with CSS.",
      "Link, navigate with replace where history demands, and manage scroll and focus."
    ],
    "practice": [
      { "prompt": "What does an index route render?", "solution": "The default child when the parent path matches exactly." },
      { "prompt": "Where do shareable filters belong?", "solution": "In URL search parameters, so refresh, back button and shared links preserve them." },
      { "prompt": "What should a guard show while auth loads?", "solution": "A loading state, not private content and not a flash of the login page." },
      { "prompt": "Quote the console warning for an unmatched path.", "solution": "No routes matched location, followed by the path." },
      { "prompt": "Why Link instead of an anchor for internal pages?", "solution": "Link navigates client-side without reload, preserving state and speed." }
    ]
  },
  "react-18": {
    "prerequisites": ["You fetch in effects with cleanup (react-13).", "You model status without contradictory booleans (react-12)."],
    "sections": [
      {
        "heading": "Server state is a cache, not state",
        "explanation": "Data from an API is owned by the server; your copy is a cache that can be fresh, stale, refetching or failed. Treating it as ordinary state forces you to reinvent caching, deduplication when two components ask for the same thing, background refresh, retries and invalidation after mutations. Model states honestly: loading, success possibly stale, error, and empty success, which is not an error.",
        "code": "const { data, isPending, isError, error } = useQuery({\n  queryKey: [\"courses\", level],\n  queryFn: () => fetchCourses(level),\n});",
        "output": "Cached courses per level, with pending and error states handled by the library.",
        "checkpoint": "Why is an empty course list not an error state?"
      },
      {
        "heading": "fetch does not throw on HTTP errors",
        "explanation": "fetch rejects only on network failure. A 404 or 500 resolves normally with response.ok false, so code that skips the ok check tries to parse an error page as data and crashes somewhere confusing, often Unexpected token in JSON. Always check ok and throw with the status. Distinguish retryable errors, network and 500, from permanent ones such as 404.",
        "code": "async function fetchCourses(level) {\n  const res = await fetch(\"/api/courses?level=\" + level);\n  if (!res.ok) throw new Error(\"Request failed: \" + res.status);\n  return res.json();\n}",
        "output": "HTTP failures become real errors with status attached, ready for error UI.",
        "checkpoint": "Your fetch shows data undefined on a 500. Which check is missing?"
      },
      {
        "heading": "Races, cancellation and keys",
        "explanation": "Fast typing fires overlapping requests and networks answer out of order; the last response to arrive wins unless you prevent it. Hand-rolled effects abort the previous request in cleanup and ignore AbortError. Query libraries solve it structurally: the key includes every input, so only the current key renders. A key missing a variable is the library version of a missing dependency.",
        "code": "useEffect(() => {\n  const controller = new AbortController();\n  fetch(\"/api/search?q=\" + query, { signal: controller.signal })\n    .then(r => r.json()).then(setResults)\n    .catch(e => { if (e.name !== \"AbortError\") setError(e); });\n  return () => controller.abort();\n}, [query]);",
        "output": "Only the latest query can set results; aborted requests fail silently by design.",
        "checkpoint": "A query key omits the level variable the fetch uses. What stale bug follows?"
      },
      {
        "heading": "Mutations and honest screens",
        "explanation": "Writing data needs the same care: disable repeat submits, show progress, and after success invalidate or update the affected cache so lists reflect reality without a manual refresh. Optimistic updates roll back on failure; use them for likes, not payments. Skeletons prevent layout jumps, errors offer retry, and stale data beats blanking the screen on refetch.",
        "code": "const mutation = useMutation({\n  mutationFn: createCourse,\n  onSuccess: () => queryClient.invalidateQueries({ queryKey: [\"courses\"] }),\n});",
        "output": "After creating a course, course lists refetch and show it without manual reload.",
        "checkpoint": "Name one action suited to optimistic update and one that is not. Why?"
      }
    ],
    "workedExamples": [
      {
        "title": "The search that answers backwards",
        "prompt": "Typing ada quickly shows results for a. Diagnose and fix.",
        "reasoning": ["Three requests raced; the slowest, oldest arrived last.", "Nothing cancelled or ignored outdated responses.", "Last arrival overwrote the correct results."],
        "solution": "Abort previous requests in effect cleanup, or use a query library with the search text in the query key.",
        "result": "Displayed results always match the current input.",
        "whyItWorks": "Cancellation or keying ensures only the latest request can win."
      },
      {
        "title": "Duplicate fetching",
        "prompt": "Header, sidebar and page each fetch the current user on mount. Fix it.",
        "reasoning": ["Three components, three identical requests, three copies to disagree.", "A cache keyed by user deduplicates to one request.", "All readers share one source and one refresh."],
        "solution": "Fetch once through a query with key [\"currentUser\"] everywhere, or lift to a provider that fetches once. Prefer the query cache.",
        "result": "One request, consistent user data across the screen.",
        "whyItWorks": "Deduplication is a cache feature hand-rolled state lacks."
      },
      {
        "title": "Error, empty, loading confusion",
        "prompt": "A page shows No courses found while loading and on network failure. Fix the states.",
        "reasoning": ["Loading, error and empty success are three different screens.", "One message for all three misleads users and support.", "Status must be modelled explicitly."],
        "solution": "Pending shows skeletons, error shows message plus retry, success with zero items shows the empty message with a helpful next action.",
        "result": "Users know whether to wait, retry, or create the first course.",
        "whyItWorks": "Honest states turn dead ends into guidance."
      }
    ],
    "guided": [
      {
        "prompt": "Design fetching for a course detail page: key, states, not-found handling, and what happens on refetch.",
        "hints": ["Key includes the course id.", "404 is a distinct screen from network error.", "Keep previous data visible while refetching."],
        "solution": "Query key [\"course\", id]; pending skeleton; 404 shows Course not found with a link back; other errors show retry; background refetch keeps data with a subtle indicator.",
        "explanation": "Keying by identity plus explicit states covers the full life of server data."
      }
    ],
    "misconceptions": [
      "Putting fetched data in Redux or context does not create a cache; it creates copies with manual invalidation.",
      "A loading spinner for every refetch is worse than showing slightly stale data while refreshing.",
      "Retrying a 404 forever helps nobody. Retry transient failures, surface permanent ones."
    ],
    "transfer": "Replace one hand-rolled fetch with a query library or a disciplined abort pattern, add distinct loading, empty and error screens, and invalidate the right cache after one mutation.",
    "recap": [
      "Server data is a cache: fresh, stale, refetching, failed, or empty.",
      "fetch resolves on HTTP errors; check response.ok and throw with status.",
      "Abort or key by inputs so stale responses cannot overwrite fresh ones.",
      "Mutations invalidate caches; optimistic updates only where rollback is safe."
    ],
    "practice": [
      { "prompt": "When does fetch reject?", "solution": "On network failure or abort, not on HTTP error statuses. Check response.ok." },
      { "prompt": "What must a query key contain?", "solution": "Every variable the fetch depends on, so different inputs cache separately." },
      { "prompt": "Why ignore AbortError in catch blocks?", "solution": "Aborting outdated requests is intentional cleanup, not a user-facing failure." },
      { "prompt": "After a successful create mutation, what keeps lists correct?", "solution": "Invalidating or updating the affected query cache so it refetches." },
      { "prompt": "Empty success versus error: user guidance difference?", "solution": "Empty invites creating or adjusting filters; error invites retry or reporting." }
    ]
  },
  "react-19": {
    "prerequisites": ["You know memo, useMemo and useCallback (react-14).", "You have tested components at a basic level (react-9)."],
    "sections": [
      {
        "heading": "Measure first, optimise second",
        "explanation": "Slow React apps are usually re-rendering too much, rendering too many DOM nodes, or shipping too much JavaScript, in that order. The Profiler records a session and shows which components rendered, how long they took, and why: props changed, state changed, parent rendered. Fix the biggest measured cost, then measure again. Cheap wins first: move state down, split components, then memoise boundaries.",
        "code": "npm run build\nnpx vite-bundle-visualizer",
        "output": "Bundle report showing which dependencies dominate download size.",
        "checkpoint": "Typing re-renders the whole page. Which Profiler clue confirms state sits too high?"
      },
      {
        "heading": "memo and stable props, together",
        "explanation": "memo wraps a component so React skips rendering when props are identical by Object.is comparison. It fails silently when parents pass inline objects, arrays or functions, which are new identities every render. Pair memo with useMemo for object props and useCallback for handlers, or pass primitives and ids instead of whole objects. JSX children are new elements each render, so memoised wrappers receiving children usually re-render anyway.",
        "code": "const Row = memo(function Row({ course, onPick }: { course: { id: string; title: string }; onPick: (id: string) => void }) {\n  return <li><button onClick={() => onPick(course.id)}>{course.title}</button></li>;\n});",
        "output": "Rows skip rendering when their course object and handler identities are stable.",
        "checkpoint": "Why does passing style={{ color: \"red\" }} defeat memo every render?"
      },
      {
        "heading": "Virtualise long lists",
        "explanation": "Browsers struggle with tens of thousands of DOM nodes: layout, paint and memory all suffer. Virtualisation renders only the rows in the visible window plus a small overscan above and below, inside a spacer that fakes the full scroll height. TanStack Virtual handles the maths. Keys remain the item id, never the index, because recycled rows would attach state to the wrong item.",
        "code": "const virtualizer = useVirtualizer({\n  count: rows.length,\n  getScrollElement: () => parentRef.current,\n  estimateSize: () => 48,\n});",
        "output": "Only visible rows exist in the DOM; scrolling stays smooth at any list size.",
        "checkpoint": "Why are index keys especially dangerous in a virtualised list?"
      },
      {
        "heading": "Test behaviour, not implementation",
        "explanation": "Good component tests render the component, interact as a user, and assert what a user sees. Query by role and label first, getByRole(\"button\", { name: \"Save\" }), because those queries mirror assistive technology and survive refactors. Mock at the network boundary, not your own components. Cover loading, error, empty, success and one full interaction. A test breaking on a state rename tests implementation.",
        "code": "test(\"shows an error when login fails\", async () => {\n  render(<LoginForm />);\n  await userEvent.type(screen.getByLabelText(\"Email\"), \"a@b.com\");\n  await userEvent.click(screen.getByRole(\"button\", { name: \"Log in\" }));\n  expect(await screen.findByText(\"Invalid credentials\")).toBeVisible();\n});",
        "output": "The test passes only if a user would actually see the failure message.",
        "checkpoint": "Rewrite a query by CSS class into a role query. What extra does it verify?"
      }
    ],
    "workedExamples": [
      {
        "title": "Typing lag, three fixes ranked",
        "prompt": "Each keystroke in search re-renders a heavy results table. Rank fixes.",
        "reasoning": ["State at the page root re-renders everything below.", "Moving input state down or splitting components cuts the blast radius.", "memo plus stable props helps only after structure is sane."],
        "solution": "Split typing state near the input, debounce, then memoise the table with stable props. Verify in the Profiler.",
        "result": "Keystrokes feel instant; table renders when results actually change.",
        "whyItWorks": "Structure before memoisation: the cheapest render is the one that never happens."
      },
      {
        "title": "The memo that never skips",
        "prompt": "A memoised Card still renders every parent render. Props: course object built inline, onPick arrow inline. Fix.",
        "reasoning": ["Inline object and arrow are new identities each render.", "memo compares identities, sees changes, re-renders.", "The contract is broken on the parent side."],
        "solution": "Pass the stable course object from data, and wrap onPick in useCallback, or pass course id and a stable handler.",
        "result": "Card skips renders when its real inputs are unchanged.",
        "whyItWorks": "Stable identities are what memo compares."
      },
      {
        "title": "From brittle test to behaviour test",
        "prompt": "A test asserts component state count equals 1 after click and breaks on refactor. Rewrite it.",
        "reasoning": ["State shape is implementation detail.", "Users see the count text and the button.", "Role queries find what users find."],
        "solution": "Render, click getByRole button named Increment, expect screen text Count: 1 to be visible.",
        "result": "Refactors that keep behaviour keep the test green.",
        "whyItWorks": "Tests should fail when users would notice, not when internals move."
      }
    ],
    "guided": [
      {
        "prompt": "Write a test plan for a course list page: loading, error with retry, empty, success, and picking a course.",
        "hints": ["Mock the network boundary, not components.", "Query by role and label.", "Retry test clicks the retry button and then sees data."],
        "solution": "Five tests: skeleton while pending; error message and retry recovers; empty message with no courses; course titles listed on success; clicking a course calls navigation or selection with its id.",
        "explanation": "Each user-visible state gets one behaviour test, mirroring react-18 state modelling."
      }
    ],
    "misconceptions": [
      "Re-rendering is not automatically slow. Rendering is calculation; only measured expensive renders matter.",
      "memo everywhere is not a performance strategy. It is a contract that costs comparisons and complexity.",
      "High test coverage of implementation details is low protection. Behaviour coverage is the goal."
    ],
    "transfer": "Profile one slow interaction, apply the cheapest structural fix, virtualise or paginate one long list, and add behaviour tests for its loading, error, empty and success states.",
    "recap": [
      "Measure with the Profiler; fix the biggest cost; measure again.",
      "memo needs stable props from the parent, or it never skips.",
      "Virtualisation renders the visible window, not ten thousand DOM nodes.",
      "Test by role and label at the network boundary, covering every user state."
    ],
    "practice": [
      { "prompt": "What three questions does the Profiler answer?", "solution": "Which components rendered, how long they took, and why they rendered." },
      { "prompt": "Why do inline object props defeat memo?", "solution": "They are new identities every render, so prop comparison always sees change." },
      { "prompt": "What does overscan mean in virtualisation?", "solution": "Extra rows rendered just outside the visible window so fast scrolling has no blank gaps." },
      { "prompt": "Best first query for a submit button in tests?", "solution": "getByRole(\"button\", { name: \"Submit\" }), matching how users and assistive tech find it." },
      { "prompt": "Where should mocks live in component tests?", "solution": "At boundaries such as the network, so real component logic runs." }
    ]
  },
  "react-20": {
    "prerequisites": ["You can explain react-11 to react-19 aloud.", "Your capstone has users, data and a form."],
    "sections": [
      {
        "heading": "TypeScript contracts for components",
        "explanation": "Type the boundaries: props, children as ReactNode, callback signatures. State needs an explicit generic when the initial value is narrower than the real type: useState<User | null>(null), or setUser errors: Argument of type User is not assignable to parameter of type null. Avoid any; unknown plus narrowing is the honest escape hatch for untrusted API data.",
        "code": "type CourseCardProps = {\n  course: Course;\n  onPick: (id: string) => void;\n};\nfunction CourseCard({ course, onPick }: CourseCardProps) {\n  return <button onClick={() => onPick(course.id)}>{course.title}</button>;\n}",
        "output": "Wrong props fail at compile time with messages naming the expected type.",
        "checkpoint": "Why does useState(null) break when you later set a user object?"
      },
      {
        "heading": "Discriminated unions remove impossible screens",
        "explanation": "Model request state as a union where each variant carries only its own data: idle, loading, success with data, error with message. TypeScript narrows by the status field, so reading data in the loading branch is a compile error, not a runtime crash like Cannot read properties of undefined. The same pattern types reducer actions. Wrong code becomes unrepresentable instead of a production crash.",
        "code": "type RequestState =\n  | { status: \"loading\" }\n  | { status: \"success\"; data: Course[] }\n  | { status: \"error\"; message: string };",
        "output": "Each branch exposes exactly its fields; impossible combinations cannot be built.",
        "checkpoint": "Rewrite isLoading, isError, data optionals as a union. What bugs disappear?"
      },
      {
        "heading": "The Next.js bridge: server and client",
        "explanation": "Server components fetch data directly, keep secrets off the browser, and ship no JavaScript for themselves, but cannot use state, effects or handlers. Client components, marked use client, own interactivity. Compose them: server page fetches, client list handles selection. Hydration attaches interactivity to server HTML; mismatched first markup throws Hydration failed because the server rendered HTML did not match the client, usually from dates or random values in render.",
        "code": "export default async function CoursesPage() {\n  const courses = await getCourses();\n  return <CourseList courses={courses} />;\n}",
        "output": "Server fetches and renders; the client list inside handles clicks and state.",
        "checkpoint": "A component needs onClick and database access. How do you split it?"
      },
      {
        "heading": "Capstone and interview cheat sheet",
        "explanation": "Ship one complete app: protected routes, validated forms, cached fetching, typed contracts, behaviour tests, deployed URL. Cheat sheet: trigger, render, commit; state is a snapshot, update immutably; effects synchronise outside systems with cleanup; context pipes rare values, reducers name transitions, query libraries cache server state; memo needs stable props, test by role. Interviewers probe why, not syntax.",
        "code": "npm run build\nnpm test\nnpm run start",
        "output": "Production build passes, tests pass, app serves. Deploy only from this green state.",
        "checkpoint": "Explain aloud, in one minute, where each kind of state lives in your capstone."
      }
    ],
    "workedExamples": [
      {
        "title": "Fix the null state type",
        "prompt": "const [user, setUser] = useState(null); setUser(fetchedUser) errors. Fix and explain.",
        "reasoning": ["TypeScript infers the state type from the initial value null.", "The setter then accepts only null.", "The real contract is User or null."],
        "solution": "const [user, setUser] = useState<User | null>(null); and narrow with if (user) before reading fields.",
        "result": "Setting and reading the user type-check, with null handled explicitly.",
        "whyItWorks": "Generics state the real contract."
      },
      {
        "title": "Split server and client",
        "prompt": "A page must query the database and handle filter clicks. One component cannot do both in Next.js. Split it.",
        "reasoning": ["Database access and secrets belong on the server.", "Clicks and filter state belong in the browser.", "Props crossing the boundary must be serialisable data."],
        "solution": "Server page fetches courses; client CourseExplorer receives them as props and owns filter state.",
        "result": "Secrets stay server-side, interactivity intact.",
        "whyItWorks": "Composition across the boundary: server supplies data, client supplies behaviour."
      },
      {
        "title": "Diagnose the hydration mismatch",
        "prompt": "Console: Hydration failed because the server rendered HTML did not match the client. The page shows the current time. Fix it.",
        "reasoning": ["Server rendered one time, client first render produced another.", "Hydration expects identical first markup.", "Time, random values and window access during render all cause this."],
        "solution": "Render a stable placeholder first, then set the time in an effect after mount, or format a server-provided timestamp identically on both sides.",
        "result": "Server and client agree; the clock updates after hydration.",
        "whyItWorks": "First client render must match server HTML; browser-only values arrive after mount."
      }
    ],
    "guided": [
      {
        "prompt": "Plan your capstone on one page: routes, state buckets, data fetching, forms, tests, deployment, and three decisions to defend.",
        "hints": ["Map each state kind to its tool from react-15 and react-18.", "List loading, empty and error screens per page.", "Write the why for each decision, interview style."],
        "solution": "Layout and guard routes; local UI state, context for user, query cache for server data; validated form; behaviour tests; deployed URL.",
        "explanation": "A capstone is an argument: every choice has a reason you can say aloud."
      }
    ],
    "misconceptions": [
      "TypeScript does not validate API data at runtime. Types describe promises; parse or validate untrusted responses.",
      "use client does not mean client-only rendering; client components are still server-rendered first, then hydrated.",
      "A bigger capstone is not a better capstone. Complete, tested and explainable beats sprawling and fragile."
    ],
    "transfer": "Deploy the capstone, then answer five cheat-sheet questions aloud: render cycle, snapshots, cleanup, state placement, server versus client.",
    "recap": [
      "Type contracts: props, generics for nullable state, discriminated unions for status.",
      "Server components fetch and stay secret; client components interact; hydration must match.",
      "Cheat sheet: snapshot state, immutable updates, effect cleanup, cache server data, test by role.",
      "Ship complete and explainable; interviews probe why, not syntax."
    ],
    "practice": [
      { "prompt": "Type state that starts empty and later holds a Course array or null.", "solution": "useState<Course[] | null>(null), narrowing before use." },
      { "prompt": "What can a server component never use?", "solution": "State, effects, refs to DOM, and event handlers, because it never runs in the browser." },
      { "prompt": "Name two hydration mismatch causes.", "solution": "Current time or random values in render; browser-only APIs during first render." },
      { "prompt": "Why avoid any for API responses?", "solution": "any disables checking. Use unknown and validate or narrow into a typed shape." },
      { "prompt": "In one sentence each: context, reducer, query cache.", "solution": "Context pipes rare wide values; reducer names state transitions; query cache manages server data freshness." },
      { "prompt": "What makes a capstone interview-ready?", "solution": "Deployed, tested, complete flows, and decisions you can justify aloud by trade-offs." }
    ]
  }
};
