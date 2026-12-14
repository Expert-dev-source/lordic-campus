import type { ExpertLab } from "./expert-labs-types";

export const REACT_LABS: ExpertLab[] = [
  {
    id: "react-props",
    track: "react",
    title: "01 · Props and default values",
    lesson:
      "Props are values a parent passes into a component, like arguments passed into a function. The component reads them but does not change them. Destructuring in the parameter list, such as function App({ name }), pulls each prop into its own variable. A default value, such as name = 'Student', is used only when that prop is not supplied.",
    prompt:
      "Build App so it accepts name, role and score props. Render the name inside an element with data-testid='name', the role inside data-testid='role', and the score inside data-testid='score'. When no props are supplied, name must default to Student, role must default to Learner and score must default to 0. Do not hard-code one person's details: the same component must show whatever props it receives.",
    starter: `function App({ name = "Student", role = "Learner", score = 0 }) {
  // TODO: show the props instead of these fixed values.
  return (
    <main>
      <h1 data-testid="name">Student</h1>
      <p data-testid="role">Learner</p>
      <p data-testid="score">Score: 0</p>
    </main>
  );
}`,
    solution: `function App({ name = "Student", role = "Learner", score = 0 }) {
  return (
    <main>
      <h1 data-testid="name">{name}</h1>
      <p data-testid="role">{role}</p>
      <p data-testid="score">Score: {score}</p>
    </main>
  );
}`,
    hints: [
      "Put each prop inside curly braces in the JSX, for example {name}.",
      "The defaults are already in the parameter list. You only need to render the variables.",
    ],
    tests: [
      {
        name: "shows the props it receives",
        hidden: false,
        script: `await mount({ name: "Ada", role: "Engineer", score: 92 });
await tick();
assert(text('[data-testid="name"]').includes("Ada"), "name prop should be shown");
assert(text('[data-testid="role"]').includes("Engineer"), "role prop should be shown");
assert(text('[data-testid="score"]').includes("92"), "score prop should be shown");`,
      },
      {
        name: "uses defaults with no props",
        hidden: false,
        script: `await mount();
await tick();
assert(text('[data-testid="name"]').includes("Student"), "default name should be Student");
assert(text('[data-testid="role"]').includes("Learner"), "default role should be Learner");
assert(text('[data-testid="score"]').includes("0"), "default score should be 0");`,
      },
      {
        name: "shows different props, not hard-coded values",
        hidden: true,
        script: `await mount({ name: "Bola", role: "Designer", score: 47 });
await tick();
assert(text('[data-testid="name"]').includes("Bola"), "name should change with props");
assert(text('[data-testid="role"]').includes("Designer"), "role should change with props");
assert(text('[data-testid="score"]').includes("47"), "score should change with props");`,
      },
    ],
  },
  {
    id: "react-counter-state",
    track: "react",
    title: "02 · State with useState: a counter",
    requires: ["useState", "onClick"],
    lesson:
      "State is data a component remembers between renders. useState returns the current value and a setter function. Calling the setter with a new value tells React to render again with that value. When the next value depends on the old one, pass a function such as setCount((c) => c + 1) so rapid clicks never use a stale value.",
    prompt:
      "Build a counter starting at 0. Show the count in data-testid='count'. A button with data-testid='increment' adds 1, a button with data-testid='decrement' subtracts 1 (the count may go below zero), and a button with data-testid='reset' returns the count to 0. Use useState and functional updates.",
    starter: `const { useState } = React;

function App() {
  const [count, setCount] = useState(0);
  // TODO: wire each button to setCount.
  return (
    <main>
      <p data-testid="count">{count}</p>
      <button type="button" data-testid="increment">Increment</button>
      <button type="button" data-testid="decrement">Decrement</button>
      <button type="button" data-testid="reset">Reset</button>
    </main>
  );
}`,
    solution: `const { useState } = React;

function App() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <p data-testid="count">{count}</p>
      <button type="button" data-testid="increment" onClick={() => setCount((c) => c + 1)}>
        Increment
      </button>
      <button type="button" data-testid="decrement" onClick={() => setCount((c) => c - 1)}>
        Decrement
      </button>
      <button type="button" data-testid="reset" onClick={() => setCount(0)}>
        Reset
      </button>
    </main>
  );
}`,
    hints: [
      "Each button needs an onClick handler that calls setCount.",
      "Use setCount((c) => c + 1) for increment and setCount(0) for reset.",
    ],
    tests: [
      {
        name: "starts at zero and increments",
        hidden: false,
        script: `await mount();
await tick();
equal(text('[data-testid="count"]').trim(), "0");
await click('[data-testid="increment"]');
await tick();
equal(text('[data-testid="count"]').trim(), "1");
await click('[data-testid="increment"]');
await tick();
equal(text('[data-testid="count"]').trim(), "2");`,
      },
      {
        name: "decrements below zero",
        hidden: false,
        script: `await mount();
await tick();
await click('[data-testid="decrement"]');
await tick();
equal(text('[data-testid="count"]').trim(), "-1");`,
      },
      {
        name: "reset returns to zero",
        hidden: true,
        script: `await mount();
await tick();
await click('[data-testid="increment"]');
await click('[data-testid="increment"]');
await click('[data-testid="increment"]');
await tick();
equal(text('[data-testid="count"]').trim(), "3");
await click('[data-testid="reset"]');
await tick();
equal(text('[data-testid="count"]').trim(), "0");`,
      },
    ],
  },
  {
    id: "react-conditional-rendering",
    track: "react",
    title: "03 · Conditional rendering",
    lesson:
      "Conditional rendering means showing different JSX depending on data. A ternary, condition ? a : b, picks one of two branches. The && operator shows something only when the left side is true. Return early with a completely different screen when a whole view changes, such as a signed-out screen.",
    prompt:
      "App receives a user prop, which is either null or an object like { name: 'Ada', admin: true }. When user is null or missing, show data-testid='guest' containing the text Please sign in, and do not show a welcome message. When user exists, show data-testid='welcome' containing Welcome followed by the user's name. Only when user.admin is true, also show data-testid='admin-badge' containing Admin.",
    starter: `function App({ user }) {
  // TODO: branch on user and user.admin.
  return (
    <main>
      <p data-testid="guest">Please sign in</p>
    </main>
  );
}`,
    solution: `function App({ user }) {
  if (!user) {
    return (
      <main>
        <p data-testid="guest">Please sign in</p>
      </main>
    );
  }
  return (
    <main>
      <p data-testid="welcome">Welcome, {user.name}</p>
      {user.admin && <p data-testid="admin-badge">Admin</p>}
    </main>
  );
}`,
    hints: [
      "Check if (!user) first and return the guest screen early.",
      "Use {user.admin && ...} so the badge only appears for admins.",
    ],
    tests: [
      {
        name: "guest sees the sign-in message",
        hidden: false,
        script: `await mount({ user: null });
await tick();
assert(text('[data-testid="guest"]').includes("Please sign in"), "guest message should show");
assert($('[data-testid="welcome"]') === null, "welcome should not show for a guest");`,
      },
      {
        name: "signed-in user sees a welcome and no badge",
        hidden: false,
        script: `await mount({ user: { name: "Ada", admin: false } });
await tick();
assert(text('[data-testid="welcome"]').includes("Welcome"), "welcome should show");
assert(text('[data-testid="welcome"]').includes("Ada"), "welcome should include the name");
assert($('[data-testid="admin-badge"]') === null, "non-admin should not see the badge");`,
      },
      {
        name: "admin sees the badge",
        hidden: true,
        script: `await mount({ user: { name: "Bola", admin: true } });
await tick();
assert(text('[data-testid="welcome"]').includes("Bola"), "welcome should include the admin name");
assert(text('[data-testid="admin-badge"]').includes("Admin"), "admin badge should show");
assert($('[data-testid="guest"]') === null, "guest message should not show for a user");`,
      },
    ],
  },
  {
    id: "react-lists-keys",
    track: "react",
    title: "04 · Rendering lists with keys",
    requires: ["items\\.map", "key=\\{item\\.id\\}"],
    lesson:
      "To render a list, map over an array and return one element per item. Every element in a mapped list needs a key prop with a stable, unique value, usually the item's id. Keys let React tell items apart when the list changes. Never use the array index as a key when items can be added, removed or reordered.",
    prompt:
      "App receives an items prop: an array of objects like { id: 1, name: 'Rice', price: 500 }. Use items.map to render one list item per product with data-testid='item', showing the name and the price, using item.id as the key. Show the sum of all prices in data-testid='total'. When items is empty or missing, show data-testid='empty' containing No items yet and a total of 0.",
    starter: `function App({ items = [] }) {
  // TODO: map over items and compute the total.
  return (
    <main>
      <p data-testid="empty">No items yet</p>
      <p data-testid="total">Total: 0</p>
    </main>
  );
}`,
    solution: `function App({ items = [] }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return (
    <main>
      {items.length === 0 ? (
        <p data-testid="empty">No items yet</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id} data-testid="item">
              {item.name} - {item.price}
            </li>
          ))}
        </ul>
      )}
      <p data-testid="total">Total: {total}</p>
    </main>
  );
}`,
    hints: [
      "items.map((item) => ...) returns one li per item. Give each li key={item.id}.",
      "items.reduce((sum, item) => sum + item.price, 0) adds up the prices.",
    ],
    tests: [
      {
        name: "renders one row per item with name and price",
        hidden: false,
        script: `await mount({ items: [
  { id: 1, name: "Rice", price: 500 },
  { id: 2, name: "Beans", price: 300 },
] });
await tick();
equal($$('[data-testid="item"]').length, 2);
const rows = Array.from($$('[data-testid="item"]')).map((el) => el.textContent);
assert(rows[0].includes("Rice") && rows[0].includes("500"), "first row should show Rice and 500");
assert(rows[1].includes("Beans") && rows[1].includes("300"), "second row should show Beans and 300");`,
      },
      {
        name: "shows the total of all prices",
        hidden: false,
        script: `await mount({ items: [
  { id: 1, name: "Rice", price: 500 },
  { id: 2, name: "Beans", price: 300 },
] });
await tick();
assert(text('[data-testid="total"]').includes("800"), "total should be 800");`,
      },
      {
        name: "empty list shows the empty message and zero total",
        hidden: true,
        script: `await mount({ items: [] });
await tick();
assert(text('[data-testid="empty"]').includes("No items yet"), "empty message should show");
equal($$('[data-testid="item"]').length, 0);
assert(text('[data-testid="total"]').includes("0"), "total should be 0");`,
      },
      {
        name: "handles a different list",
        hidden: true,
        script: `await mount({ items: [
  { id: 7, name: "Yam", price: 1200 },
  { id: 8, name: "Oil", price: 2500 },
  { id: 9, name: "Salt", price: 200 },
] });
await tick();
equal($$('[data-testid="item"]').length, 3);
assert(text('[data-testid="total"]').includes("3900"), "total should be 3900");`,
      },
    ],
  },
  {
    id: "react-controlled-form",
    track: "react",
    title: "05 · Controlled form inputs",
    requires: ["value=\\{name\\}", "onChange"],
    lesson:
      "A controlled input gets its value from state and reports every keystroke through onChange. State is then the single source of truth, so the rest of the UI can react to the typed value instantly. Always connect a label to its input with htmlFor and a matching id so the field has an accessible name.",
    prompt:
      "Build a form with a labelled name input: label text Name, input id='name-input' and data-testid='name-input', controlled by state. Under it, data-testid='preview' must show Hello, followed by the typed name, or Hello, Guest while the input is empty. A Save button with data-testid='save' saves the current name (or Guest when empty) and then data-testid='submitted' shows Saved: followed by that saved name. Before saving, no submitted message is shown.",
    starter: `const { useState } = React;

function App() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");
  // TODO: control the input, update the preview and handle Save.
  return (
    <main>
      <form>
        <label htmlFor="name-input">Name</label>
        <input id="name-input" data-testid="name-input" type="text" />
        <button type="button" data-testid="save">Save</button>
      </form>
      <p data-testid="preview">Hello, Guest</p>
    </main>
  );
}`,
    solution: `const { useState } = React;

function App() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");

  function handleSave(event) {
    event.preventDefault();
    setSubmitted(name.trim() === "" ? "Guest" : name);
  }

  return (
    <main>
      <form onSubmit={handleSave}>
        <label htmlFor="name-input">Name</label>
        <input
          id="name-input"
          data-testid="name-input"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button type="button" data-testid="save" onClick={handleSave}>
          Save
        </button>
      </form>
      <p data-testid="preview">Hello, {name.trim() === "" ? "Guest" : name}</p>
      {submitted !== "" && <p data-testid="submitted">Saved: {submitted}</p>}
    </main>
  );
}`,
    hints: [
      "The input needs value={name} and onChange={(event) => setName(event.target.value)}.",
      "Keep a second state value for the saved name so typing after saving does not change it.",
    ],
    tests: [
      {
        name: "preview updates as the user types",
        hidden: false,
        script: `await mount();
await tick();
assert(text('[data-testid="preview"]').includes("Hello, Guest"), "preview should greet Guest at first");
await type('[data-testid="name-input"]', "Ada");
await tick();
assert(text('[data-testid="preview"]').includes("Hello, Ada"), "preview should greet Ada");
equal($('[data-testid="name-input"]').value, "Ada");`,
      },
      {
        name: "save shows the saved name",
        hidden: false,
        script: `await mount();
await tick();
assert($('[data-testid="submitted"]') === null, "nothing saved before clicking Save");
await type('[data-testid="name-input"]', "Bola");
await tick();
await click('[data-testid="save"]');
await tick();
assert(text('[data-testid="submitted"]').includes("Saved: Bola"), "submitted should show Saved: Bola");`,
      },
      {
        name: "saving an empty name saves Guest",
        hidden: true,
        script: `await mount();
await tick();
await click('[data-testid="save"]');
await tick();
assert(text('[data-testid="submitted"]').includes("Saved: Guest"), "empty name should save as Guest");`,
      },
    ],
  },
  {
    id: "react-useeffect-timer",
    track: "react",
    title: "06 · useEffect and cleanup: a timer",
    requires: ["useEffect", "setInterval", "clearInterval"],
    lesson:
      "useEffect runs code after rendering, for things outside React such as timers. The function you return from the effect is the cleanup: React runs it before re-running the effect and when the component leaves the page. A timer without cleanup keeps running forever and can update a component that no longer exists. The dependency array controls when the effect re-runs.",
    prompt:
      "Build a stopwatch that starts automatically. Show the elapsed count in data-testid='seconds', starting at 0 and increasing by 1 every 100 milliseconds using setInterval inside useEffect. Return a cleanup that clears the interval. A button with data-testid='toggle-timer' pauses and resumes: its text is Pause while running and Resume while paused. While paused the count must not change.",
    starter: `const { useState, useEffect } = React;

function App() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);
  // TODO: start an interval in useEffect and clean it up.
  return (
    <main>
      <p data-testid="seconds">{seconds}</p>
      <button type="button" data-testid="toggle-timer">
        {running ? "Pause" : "Resume"}
      </button>
    </main>
  );
}`,
    solution: `const { useState, useEffect } = React;

function App() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 100);
    return () => clearInterval(id);
  }, [running]);

  return (
    <main>
      <p data-testid="seconds">{seconds}</p>
      <button
        type="button"
        data-testid="toggle-timer"
        onClick={() => setRunning((r) => !r)}
      >
        {running ? "Pause" : "Resume"}
      </button>
    </main>
  );
}`,
    hints: [
      "Inside useEffect, create the interval and return () => clearInterval(id).",
      "Put running in the dependency array so pausing cleans up the old interval.",
    ],
    tests: [
      {
        name: "counts up automatically",
        hidden: false,
        script: `await mount();
await tick();
equal(text('[data-testid="seconds"]').trim(), "0");
await tick(450);
const value = parseInt(text('[data-testid="seconds"]'), 10);
assert(value >= 2, "count should reach at least 2 after about 450ms, got " + value);`,
      },
      {
        name: "pause stops the count",
        hidden: false,
        script: `await mount();
await tick(250);
await click('[data-testid="toggle-timer"]');
await tick();
assert(text('[data-testid="toggle-timer"]').includes("Resume"), "button should offer Resume while paused");
const pausedAt = parseInt(text('[data-testid="seconds"]'), 10);
await tick(350);
equal(parseInt(text('[data-testid="seconds"]'), 10), pausedAt);`,
      },
      {
        name: "resume continues the count",
        hidden: true,
        script: `await mount();
await tick();
await click('[data-testid="toggle-timer"]');
await tick(250);
const pausedAt = parseInt(text('[data-testid="seconds"]'), 10);
await click('[data-testid="toggle-timer"]');
await tick(450);
const resumed = parseInt(text('[data-testid="seconds"]'), 10);
assert(resumed > pausedAt, "count should increase after resuming");`,
      },
    ],
  },
  {
    id: "react-context",
    track: "react",
    title: "07 · Context without prop drilling",
    requires: ["createContext", "useContext", "ThemeContext\\.Provider"],
    lesson:
      "Context shares a value with every component inside a Provider, without passing it through each level as props. Create it once with React.createContext, wrap the tree in ThemeContext.Provider with a value, and read it in any child with useContext. The child does not need the value as a prop at all.",
    prompt:
      "Create a ThemeContext with React.createContext. App holds a theme state starting at light and provides it through ThemeContext.Provider. A separate ThemePanel component must read the theme with useContext (it receives no theme prop) and show Theme: followed by the current theme in data-testid='theme'. A button with data-testid='toggle-theme' switches between light and dark.",
    starter: `const { useState, useContext } = React;
const ThemeContext = React.createContext("light");

function ThemePanel() {
  // TODO: read the theme with useContext(ThemeContext).
  return <p data-testid="theme">Theme: light</p>;
}

function App() {
  const [theme, setTheme] = useState("light");
  // TODO: provide the theme and wire the toggle button.
  return (
    <main>
      <ThemePanel />
      <button type="button" data-testid="toggle-theme">Toggle theme</button>
    </main>
  );
}`,
    solution: `const { useState, useContext } = React;
const ThemeContext = React.createContext("light");

function ThemePanel() {
  const theme = useContext(ThemeContext);
  return <p data-testid="theme">Theme: {theme}</p>;
}

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={theme}>
      <main>
        <ThemePanel />
        <button
          type="button"
          data-testid="toggle-theme"
          onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        >
          Toggle theme
        </button>
      </main>
    </ThemeContext.Provider>
  );
}`,
    hints: [
      "Wrap the JSX in ThemeContext.Provider and pass value={theme}.",
      "In ThemePanel, const theme = useContext(ThemeContext) reads the provided value.",
    ],
    tests: [
      {
        name: "starts in the light theme",
        hidden: false,
        script: `await mount();
await tick();
assert(text('[data-testid="theme"]').includes("Theme: light"), "theme should start as light");`,
      },
      {
        name: "toggle switches to dark through context",
        hidden: false,
        script: `await mount();
await tick();
await click('[data-testid="toggle-theme"]');
await tick();
assert(text('[data-testid="theme"]').includes("Theme: dark"), "theme should switch to dark");`,
      },
      {
        name: "toggling twice returns to light",
        hidden: true,
        script: `await mount();
await tick();
await click('[data-testid="toggle-theme"]');
await tick();
await click('[data-testid="toggle-theme"]');
await tick();
assert(text('[data-testid="theme"]').includes("Theme: light"), "theme should return to light");`,
      },
    ],
  },
  {
    id: "react-reducer",
    track: "react",
    title: "08 · useReducer for state transitions",
    requires: ["useReducer", "dispatch\\("],
    lesson:
      "useReducer manages state through a reducer function: it receives the current state and an action, and returns the next state. Components dispatch actions describing what happened, such as { type: 'increment' }, instead of setting values directly. This keeps every allowed transition in one readable place. Unknown actions must return the state unchanged.",
    prompt:
      "Build a counter with useReducer. State is an object like { count: 0 }, shown in data-testid='count'. Buttons dispatch actions: data-testid='increment' dispatches { type: 'increment' } for +1, data-testid='add-five' dispatches { type: 'add', amount: 5 } for +5, data-testid='decrement' dispatches { type: 'decrement' } for -1, and data-testid='reset' dispatches { type: 'reset' } back to 0. The reducer must return the current state for unknown action types.",
    starter: `const { useReducer } = React;

function reducer(state, action) {
  // TODO: handle increment, add, decrement and reset.
  return state;
}

function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  // TODO: dispatch the right action from each button.
  return (
    <main>
      <p data-testid="count">{state.count}</p>
      <button type="button" data-testid="increment">Increment</button>
      <button type="button" data-testid="add-five">Add five</button>
      <button type="button" data-testid="decrement">Decrement</button>
      <button type="button" data-testid="reset">Reset</button>
    </main>
  );
}`,
    solution: `const { useReducer } = React;

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "add":
      return { count: state.count + action.amount };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <main>
      <p data-testid="count">{state.count}</p>
      <button type="button" data-testid="increment" onClick={() => dispatch({ type: "increment" })}>
        Increment
      </button>
      <button type="button" data-testid="add-five" onClick={() => dispatch({ type: "add", amount: 5 })}>
        Add five
      </button>
      <button type="button" data-testid="decrement" onClick={() => dispatch({ type: "decrement" })}>
        Decrement
      </button>
      <button type="button" data-testid="reset" onClick={() => dispatch({ type: "reset" })}>
        Reset
      </button>
    </main>
  );
}`,
    hints: [
      "Each case returns a new object, for example return { count: state.count + 1 }.",
      "The add case reads the amount from action.amount. The default case returns state.",
    ],
    tests: [
      {
        name: "increment and add-five dispatch correctly",
        hidden: false,
        script: `await mount();
await tick();
equal(text('[data-testid="count"]').trim(), "0");
await click('[data-testid="increment"]');
await tick();
equal(text('[data-testid="count"]').trim(), "1");
await click('[data-testid="add-five"]');
await tick();
equal(text('[data-testid="count"]').trim(), "6");`,
      },
      {
        name: "decrement subtracts one",
        hidden: false,
        script: `await mount();
await tick();
await click('[data-testid="add-five"]');
await tick();
await click('[data-testid="decrement"]');
await tick();
equal(text('[data-testid="count"]').trim(), "4");`,
      },
      {
        name: "reset and unknown actions behave",
        hidden: true,
        script: `await mount();
await tick();
await click('[data-testid="increment"]');
await click('[data-testid="increment"]');
await tick();
await click('[data-testid="reset"]');
await tick();
equal(text('[data-testid="count"]').trim(), "0");
equal(reducer({ count: 9 }, { type: "mystery" }).count, 9);
equal(reducer({ count: 9 }, { type: "add", amount: 3 }).count, 12);`,
      },
    ],
  },
  {
    id: "react-custom-hook",
    track: "react",
    title: "09 · Writing a custom hook",
    requires: ["function useToggle", "useState\\(initial\\)"],
    lesson:
      "A custom hook is a plain function whose name starts with use and which calls other hooks inside. It packages reusable stateful logic so many components can share it. Hooks must be called at the top level of a component or another hook, never inside conditions or loops, so React can match them up on every render.",
    prompt:
      "Write a function declaration named useToggle that takes an initial boolean (default false) and returns a two-item array: the current value and a toggle function that flips it. Then build App using useToggle(false): show On or Off in data-testid='status', and a button with data-testid='toggle' labelled Toggle that flips the value each click.",
    starter: `const { useState } = React;

function useToggle(initial = false) {
  // TODO: hold the value in state and return [value, toggle].
  return [initial, () => {}];
}

function App() {
  const [on, toggle] = useToggle(false);
  return (
    <main>
      <p data-testid="status">{on ? "On" : "Off"}</p>
      <button type="button" data-testid="toggle" onClick={toggle}>
        Toggle
      </button>
    </main>
  );
}`,
    solution: `const { useState } = React;

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  function toggle() {
    setValue((v) => !v);
  }
  return [value, toggle];
}

function App() {
  const [on, toggle] = useToggle(false);
  return (
    <main>
      <p data-testid="status">{on ? "On" : "Off"}</p>
      <button type="button" data-testid="toggle" onClick={toggle}>
        Toggle
      </button>
    </main>
  );
}`,
    hints: [
      "Inside useToggle, const [value, setValue] = useState(initial) holds the boolean.",
      "The toggle function should call setValue((v) => !v) so it always flips the latest value.",
    ],
    tests: [
      {
        name: "starts Off and toggles On",
        hidden: false,
        script: `await mount();
await tick();
equal(text('[data-testid="status"]').trim(), "Off");
await click('[data-testid="toggle"]');
await tick();
equal(text('[data-testid="status"]').trim(), "On");`,
      },
      {
        name: "toggling again turns it Off",
        hidden: false,
        script: `await mount();
await tick();
await click('[data-testid="toggle"]');
await tick();
await click('[data-testid="toggle"]');
await tick();
equal(text('[data-testid="status"]').trim(), "Off");`,
      },
      {
        name: "useToggle is a real hook function",
        hidden: true,
        script: `equal(typeof useToggle, "function");
await mount();
await tick();
await click('[data-testid="toggle"]');
await click('[data-testid="toggle"]');
await click('[data-testid="toggle"]');
await tick();
equal(text('[data-testid="status"]').trim(), "On");`,
      },
    ],
  },
  {
    id: "react-memo",
    track: "react",
    title: "10 · useMemo for expensive work",
    requires: ["useMemo\\("],
    lesson:
      "useMemo caches the result of a calculation and only recomputes it when a value in its dependency array changes. Unrelated state changes still re-render the component, but the cached result is reused. Reach for it when a calculation is genuinely expensive or when a stable value matters, not for every small expression.",
    prompt:
      "App receives items (an array of numbers, default [10, 20, 30]) and computeTotal (a function that takes items and returns a number; default adds the numbers up). Compute the total with useMemo so computeTotal runs again only when items changes. Show the total in data-testid='total'. Also keep an unrelated clicks counter starting at 0, shown in data-testid='clicks', with a button data-testid='bump' that adds 1. Clicking bump must not call computeTotal again.",
    starter: `const { useState, useMemo } = React;

function sumAll(list) {
  return list.reduce((sum, n) => sum + n, 0);
}

function App({ items = [10, 20, 30], computeTotal = sumAll }) {
  const [clicks, setClicks] = useState(0);
  // TODO: wrap this in useMemo with items as the dependency.
  const total = computeTotal(items);
  return (
    <main>
      <p data-testid="total">Total: {total}</p>
      <p data-testid="clicks">{clicks}</p>
      <button type="button" data-testid="bump" onClick={() => setClicks((c) => c + 1)}>
        Bump
      </button>
    </main>
  );
}`,
    solution: `const { useState, useMemo } = React;

function sumAll(list) {
  return list.reduce((sum, n) => sum + n, 0);
}

function App({ items = [10, 20, 30], computeTotal = sumAll }) {
  const [clicks, setClicks] = useState(0);
  const total = useMemo(() => computeTotal(items), [items, computeTotal]);
  return (
    <main>
      <p data-testid="total">Total: {total}</p>
      <p data-testid="clicks">{clicks}</p>
      <button type="button" data-testid="bump" onClick={() => setClicks((c) => c + 1)}>
        Bump
      </button>
    </main>
  );
}`,
    hints: [
      "const total = useMemo(() => computeTotal(items), [items, computeTotal]) caches the result.",
      "The clicks state is unrelated, so changing it should reuse the cached total.",
    ],
    tests: [
      {
        name: "shows the computed total and counts clicks",
        hidden: false,
        script: `await mount();
await tick();
assert(text('[data-testid="total"]').includes("60"), "default total should be 60");
await click('[data-testid="bump"]');
await tick();
equal(text('[data-testid="clicks"]').trim(), "1");`,
      },
      {
        name: "uses the supplied items and computeTotal",
        hidden: false,
        script: `await mount({ items: [2, 3, 5], computeTotal: (list) => list.reduce((a, b) => a + b, 0) });
await tick();
assert(text('[data-testid="total"]').includes("10"), "total should be 10");`,
      },
      {
        name: "unrelated clicks do not recompute the total",
        hidden: true,
        script: `let calls = 0;
const computeTotal = (list) => {
  calls += 1;
  return list.reduce((a, b) => a + b, 0);
};
await mount({ items: [4, 6], computeTotal });
await tick();
assert(text('[data-testid="total"]').includes("10"), "total should be 10");
const callsAfterMount = calls;
assert(callsAfterMount >= 1, "computeTotal should run at least once");
await click('[data-testid="bump"]');
await tick();
await click('[data-testid="bump"]');
await tick();
equal(text('[data-testid="clicks"]').trim(), "2");
equal(calls, callsAfterMount);`,
      },
    ],
  },
  {
    id: "react-lifting-state",
    track: "react",
    title: "11 · Lifting state up",
    requires: ["function QuantityPicker", "function Summary", "onChange\\("],
    lesson:
      "When two sibling components need the same data, the state lives in their closest common parent. The parent passes the value down as a prop and passes a callback so children can ask for changes. Data flows down, events flow up. This is called lifting state up.",
    prompt:
      "App receives a price prop (default 500) and owns a quantity state starting at 1. Write a QuantityPicker component receiving quantity and onChange props: it shows the quantity in data-testid='quantity', with buttons data-testid='decrease' and data-testid='increase' that call onChange with the new quantity. Quantity can never go below 1. Write a Summary component receiving quantity and price props that shows quantity times price in data-testid='total'. App renders both siblings sharing the same state.",
    starter: `const { useState } = React;

function QuantityPicker({ quantity, onChange }) {
  // TODO: show quantity and call onChange from the buttons.
  return (
    <div>
      <button type="button" data-testid="decrease">-</button>
      <span data-testid="quantity">{quantity}</span>
      <button type="button" data-testid="increase">+</button>
    </div>
  );
}

function Summary({ quantity, price }) {
  // TODO: show quantity times price.
  return <p data-testid="total">Total: 0</p>;
}

function App({ price = 500 }) {
  const [quantity, setQuantity] = useState(1);
  // TODO: pass quantity and setQuantity down to both children.
  return (
    <main>
      <QuantityPicker quantity={quantity} onChange={setQuantity} />
      <Summary quantity={quantity} price={price} />
    </main>
  );
}`,
    solution: `const { useState } = React;

function QuantityPicker({ quantity, onChange }) {
  return (
    <div>
      <button
        type="button"
        data-testid="decrease"
        onClick={() => onChange(Math.max(1, quantity - 1))}
      >
        -
      </button>
      <span data-testid="quantity">{quantity}</span>
      <button
        type="button"
        data-testid="increase"
        onClick={() => onChange(quantity + 1)}
      >
        +
      </button>
    </div>
  );
}

function Summary({ quantity, price }) {
  return <p data-testid="total">Total: {quantity * price}</p>;
}

function App({ price = 500 }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <main>
      <QuantityPicker quantity={quantity} onChange={setQuantity} />
      <Summary quantity={quantity} price={price} />
    </main>
  );
}`,
    hints: [
      "The picker never owns the quantity. It reports changes with onChange(quantity + 1).",
      "Math.max(1, quantity - 1) stops the quantity dropping below 1.",
    ],
    tests: [
      {
        name: "increase updates quantity and total together",
        hidden: false,
        script: `await mount();
await tick();
equal(text('[data-testid="quantity"]').trim(), "1");
assert(text('[data-testid="total"]').includes("500"), "total should start at 500");
await click('[data-testid="increase"]');
await tick();
equal(text('[data-testid="quantity"]').trim(), "2");
assert(text('[data-testid="total"]').includes("1000"), "total should become 1000");`,
      },
      {
        name: "decrease works after increasing",
        hidden: false,
        script: `await mount({ price: 200 });
await tick();
await click('[data-testid="increase"]');
await click('[data-testid="increase"]');
await tick();
equal(text('[data-testid="quantity"]').trim(), "3");
assert(text('[data-testid="total"]').includes("600"), "total should be 600");
await click('[data-testid="decrease"]');
await tick();
equal(text('[data-testid="quantity"]').trim(), "2");
assert(text('[data-testid="total"]').includes("400"), "total should be 400");`,
      },
      {
        name: "quantity never drops below one",
        hidden: true,
        script: `equal(typeof QuantityPicker, "function");
equal(typeof Summary, "function");
await mount({ price: 750 });
await tick();
await click('[data-testid="decrease"]');
await tick();
await click('[data-testid="decrease"]');
await tick();
equal(text('[data-testid="quantity"]').trim(), "1");
assert(text('[data-testid="total"]').includes("750"), "total should stay at 750");`,
      },
    ],
  },
  {
    id: "react-password-toggle",
    track: "react",
    title: "12 · Show and hide a password",
    requires: ["onChange", "type=\\{show"],
    lesson:
      "A boolean state value can drive both an attribute and a label at the same time. Here one show value decides the input type, password or text, and the button label, Show or Hide. Deriving the label from the same state keeps the two in sync automatically.",
    prompt:
      "Build a labelled password field: label text Password, input id='password-input' and data-testid='password', controlled by state, starting with type password. A button with data-testid='toggle-password' switches the input between type password and type text, and its own label switches between Show and Hide. Typing must be preserved across toggling. Also show data-testid='strength' containing Strong when the password has at least 8 characters, otherwise Weak.",
    starter: `const { useState } = React;

function App() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  // TODO: control the input, wire the toggle and show the strength.
  return (
    <main>
      <label htmlFor="password-input">Password</label>
      <input id="password-input" data-testid="password" type="password" />
      <button type="button" data-testid="toggle-password">Show</button>
      <p data-testid="strength">Weak</p>
    </main>
  );
}`,
    solution: `const { useState } = React;

function App() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  return (
    <main>
      <label htmlFor="password-input">Password</label>
      <input
        id="password-input"
        data-testid="password"
        type={show ? "text" : "password"}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <button
        type="button"
        data-testid="toggle-password"
        onClick={() => setShow((s) => !s)}
      >
        {show ? "Hide" : "Show"}
      </button>
      <p data-testid="strength">{password.length >= 8 ? "Strong" : "Weak"}</p>
    </main>
  );
}`,
    hints: [
      "type={show ? 'text' : 'password'} derives the input type from state.",
      "Strength is derived too: password.length >= 8 ? 'Strong' : 'Weak'.",
    ],
    tests: [
      {
        name: "starts hidden with a Show button",
        hidden: false,
        script: `await mount();
await tick();
equal($('[data-testid="password"]').type, "password");
assert(text('[data-testid="toggle-password"]').includes("Show"), "button should say Show");
await click('[data-testid="toggle-password"]');
await tick();
equal($('[data-testid="password"]').type, "text");
assert(text('[data-testid="toggle-password"]').includes("Hide"), "button should say Hide");`,
      },
      {
        name: "typed password survives toggling",
        hidden: false,
        script: `await mount();
await tick();
await type('[data-testid="password"]', "secret123");
await tick();
await click('[data-testid="toggle-password"]');
await tick();
equal($('[data-testid="password"]').value, "secret123");
await click('[data-testid="toggle-password"]');
await tick();
equal($('[data-testid="password"]').type, "password");
equal($('[data-testid="password"]').value, "secret123");`,
      },
      {
        name: "strength follows password length",
        hidden: true,
        script: `await mount();
await tick();
assert(text('[data-testid="strength"]').includes("Weak"), "empty password is Weak");
await type('[data-testid="password"]', "short");
await tick();
assert(text('[data-testid="strength"]').includes("Weak"), "5 characters is Weak");
await type('[data-testid="password"]', "longenough");
await tick();
assert(text('[data-testid="strength"]').includes("Strong"), "10 characters is Strong");`,
      },
    ],
  },
  {
    id: "react-filter-search",
    track: "react",
    title: "13 · Filtering a list with search",
    requires: ["\\.filter\\(", "toLowerCase"],
    lesson:
      "Derived data should be computed during render, not stored in state. Keep only the search text in state, then filter the list from it on every render. Lower-casing both sides makes the match case-insensitive, and trimming ignores stray spaces. Storing a second filtered list in state would let the two copies drift apart.",
    prompt:
      "App receives an items prop: an array of unique strings, defaulting to ['Apple', 'Banana', 'Mango', 'Orange']. Render a labelled search input with id='search-input' and data-testid='search', controlled by state. Derive the matches with items.filter during render. Show each matching item in a list item with data-testid='result', keyed by the item string. Matching is case-insensitive and ignores leading and trailing spaces in the query. Show the number of matches in data-testid='count'. When nothing matches, show data-testid='no-results' containing No matches.",
    starter: `const { useState } = React;

function App({ items = ["Apple", "Banana", "Mango", "Orange"] }) {
  const [query, setQuery] = useState("");
  // TODO: control the input and filter items by query.
  return (
    <main>
      <label htmlFor="search-input">Search</label>
      <input id="search-input" data-testid="search" type="text" />
      <p data-testid="count">{items.length}</p>
      <ul>
        {items.map((item) => (
          <li key={item} data-testid="result">{item}</li>
        ))}
      </ul>
    </main>
  );
}`,
    solution: `const { useState } = React;

function App({ items = ["Apple", "Banana", "Mango", "Orange"] }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const matches = items.filter((item) => item.toLowerCase().includes(needle));
  return (
    <main>
      <label htmlFor="search-input">Search</label>
      <input
        id="search-input"
        data-testid="search"
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p data-testid="count">{matches.length}</p>
      {matches.length === 0 ? (
        <p data-testid="no-results">No matches</p>
      ) : (
        <ul>
          {matches.map((item) => (
            <li key={item} data-testid="result">{item}</li>
          ))}
        </ul>
      )}
    </main>
  );
}`,
    hints: [
      "Compute matches during render: items.filter((item) => item.toLowerCase().includes(needle)).",
      "needle is query.trim().toLowerCase(), so spaces and capital letters do not matter.",
    ],
    tests: [
      {
        name: "shows every item before searching",
        hidden: false,
        script: `await mount();
await tick();
equal($$('[data-testid="result"]').length, 4);
equal(text('[data-testid="count"]').trim(), "4");`,
      },
      {
        name: "filters as the user types, ignoring case",
        hidden: false,
        script: `await mount();
await tick();
await type('[data-testid="search"]', "AP");
await tick();
equal($$('[data-testid="result"]').length, 1);
assert(text('[data-testid="result"]').includes("Apple"), "only Apple should match AP");
equal(text('[data-testid="count"]').trim(), "1");
await type('[data-testid="search"]', "");
await tick();
equal($$('[data-testid="result"]').length, 4);`,
      },
      {
        name: "no matches shows the empty message",
        hidden: true,
        script: `await mount({ items: ["React", "Vue", "Angular", "Svelte"] });
await tick();
await type('[data-testid="search"]', "  vue  ");
await tick();
equal($$('[data-testid="result"]').length, 1);
assert(text('[data-testid="result"]').includes("Vue"), "trimmed query should match Vue");
await type('[data-testid="search"]', "python");
await tick();
equal($$('[data-testid="result"]').length, 0);
equal(text('[data-testid="count"]').trim(), "0");
assert(text('[data-testid="no-results"]').includes("No matches"), "empty message should show");`,
      },
    ],
  },
  {
    id: "react-todo",
    track: "react",
    title: "14 · Todo list: add and remove",
    requires: ["\\.\\.\\.", "\\.filter\\("],
    lesson:
      "Updating a list in state means creating a new array, never pushing into the old one, because React compares references to decide whether to re-render. Add with [...todos, newTodo] and remove with todos.filter(...). Each todo needs a stable id for its key; a ref counter gives ids that never repeat, even after removals.",
    prompt:
      "Build a todo list. A labelled input with id='todo-input' and data-testid='todo-input' is controlled by state. A button with data-testid='add-todo' adds the trimmed text as a todo, clears the input, and ignores empty or whitespace-only text. Add with a spread into a new array and remove with filter, never mutating state. Each todo renders in data-testid='todo-item' showing its text plus a Remove button with data-testid='remove-todo' that removes only that todo. While the list is empty, show data-testid='empty' containing No todos yet.",
    starter: `const { useState, useRef } = React;

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const nextId = useRef(1);
  // TODO: control the input, add todos and remove them.
  return (
    <main>
      <label htmlFor="todo-input">New todo</label>
      <input id="todo-input" data-testid="todo-input" type="text" />
      <button type="button" data-testid="add-todo">Add</button>
      <p data-testid="empty">No todos yet</p>
    </main>
  );
}`,
    solution: `const { useState, useRef } = React;

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const nextId = useRef(1);

  function addTodo(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (trimmed === "") return;
    const todo = { id: nextId.current, text: trimmed };
    nextId.current += 1;
    setTodos((list) => [...list, todo]);
    setText("");
  }

  function removeTodo(id) {
    setTodos((list) => list.filter((todo) => todo.id !== id));
  }

  return (
    <main>
      <form onSubmit={addTodo}>
        <label htmlFor="todo-input">New todo</label>
        <input
          id="todo-input"
          data-testid="todo-input"
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="button" data-testid="add-todo" onClick={addTodo}>
          Add
        </button>
      </form>
      {todos.length === 0 ? (
        <p data-testid="empty">No todos yet</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} data-testid="todo-item">
              <span>{todo.text}</span>
              <button
                type="button"
                data-testid="remove-todo"
                onClick={() => removeTodo(todo.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}`,
    hints: [
      "Add with setTodos((list) => [...list, todo]) and clear the input with setText('').",
      "Remove with setTodos((list) => list.filter((todo) => todo.id !== id)).",
    ],
    tests: [
      {
        name: "adds a todo and clears the input",
        hidden: false,
        script: `await mount();
await tick();
assert(text('[data-testid="empty"]').includes("No todos yet"), "empty message should show first");
await type('[data-testid="todo-input"]', "Buy rice");
await tick();
await click('[data-testid="add-todo"]');
await tick();
equal($$('[data-testid="todo-item"]').length, 1);
assert(text('[data-testid="todo-item"]').includes("Buy rice"), "todo text should show");
equal($('[data-testid="todo-input"]').value, "");
assert($('[data-testid="empty"]') === null, "empty message should disappear");`,
      },
      {
        name: "removes only the clicked todo",
        hidden: false,
        script: `await mount();
await tick();
await type('[data-testid="todo-input"]', "First task");
await tick();
await click('[data-testid="add-todo"]');
await tick();
await type('[data-testid="todo-input"]', "Second task");
await tick();
await click('[data-testid="add-todo"]');
await tick();
equal($$('[data-testid="todo-item"]').length, 2);
const removeButtons = Array.from($$('[data-testid="remove-todo"]'));
await click(removeButtons[0]);
await tick();
equal($$('[data-testid="todo-item"]').length, 1);
assert(text('[data-testid="todo-item"]').includes("Second task"), "the second todo should remain");`,
      },
      {
        name: "ignores blank todos and trims text",
        hidden: true,
        script: `await mount();
await tick();
await type('[data-testid="todo-input"]', "   ");
await tick();
await click('[data-testid="add-todo"]');
await tick();
equal($$('[data-testid="todo-item"]').length, 0);
await type('[data-testid="todo-input"]', "  Read chapter 4  ");
await tick();
await click('[data-testid="add-todo"]');
await tick();
equal($$('[data-testid="todo-item"]').length, 1);
assert(text('[data-testid="todo-item"]').includes("Read chapter 4"), "trimmed todo should show");`,
      },
    ],
  },
  {
    id: "react-async-loading",
    track: "react",
    title: "15 · Async data: loading, success and error",
    requires: ["useEffect", "loadUser\\(\\)", "cancelled"],
    lesson:
      "Loading data has three states: loading, success and error. Start the request in useEffect, store the outcome in state, and render one screen per state. A cancelled flag in the cleanup stops a late response from updating a component that has already left the page. Receiving the loader as a prop makes the component testable with a mock instead of a real network call.",
    prompt:
      "App receives a loadUser prop: a function returning a promise for an object like { name: 'Ada Lovelace', email: 'ada@example.com' }. When no prop is supplied, default to a function resolving with that Ada Lovelace object. On mount, call loadUser inside useEffect. While waiting, show data-testid='loading' containing Loading. On success, show the name in data-testid='user-name' and the email in data-testid='user-email'. On failure, show data-testid='error' containing Could not load user. Use a cancelled flag in the effect cleanup so late results are ignored after unmount.",
    starter: `const { useState, useEffect } = React;

function defaultLoadUser() {
  return Promise.resolve({ name: "Ada Lovelace", email: "ada@example.com" });
}

function App({ loadUser = defaultLoadUser }) {
  const [status, setStatus] = useState("loading");
  const [user, setUser] = useState(null);
  // TODO: call loadUser in useEffect and handle success and failure.
  return (
    <main>
      <p data-testid="loading">Loading...</p>
    </main>
  );
}`,
    solution: `const { useState, useEffect } = React;

function defaultLoadUser() {
  return Promise.resolve({ name: "Ada Lovelace", email: "ada@example.com" });
}

function App({ loadUser = defaultLoadUser }) {
  const [status, setStatus] = useState("loading");
  const [user, setUser] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    loadUser()
      .then((loaded) => {
        if (cancelled) return;
        setUser(loaded);
        setStatus("success");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [loadUser]);

  if (status === "loading") {
    return (
      <main>
        <p data-testid="loading">Loading...</p>
      </main>
    );
  }
  if (status === "error") {
    return (
      <main>
        <p data-testid="error">Could not load user</p>
      </main>
    );
  }
  return (
    <main>
      <h1 data-testid="user-name">{user.name}</h1>
      <p data-testid="user-email">{user.email}</p>
    </main>
  );
}`,
    hints: [
      "In useEffect, call loadUser().then(...) for success and .catch(...) for failure.",
      "Set a cancelled flag in the cleanup and check it before calling any setter.",
    ],
    tests: [
      {
        name: "shows loading while the request is pending",
        hidden: false,
        script: `await mount({ loadUser: () => new Promise(() => {}) });
await tick();
assert(text('[data-testid="loading"]').includes("Loading"), "loading message should show");`,
      },
      {
        name: "shows the loaded user on success",
        hidden: false,
        script: `await mount({ loadUser: async () => ({ name: "Bola Ahmed", email: "bola@example.com" }) });
await tick(30);
assert(text('[data-testid="user-name"]').includes("Bola Ahmed"), "user name should show");
assert(text('[data-testid="user-email"]').includes("bola@example.com"), "user email should show");
assert($('[data-testid="loading"]') === null, "loading should disappear after success");`,
      },
      {
        name: "shows an error when loading fails",
        hidden: true,
        script: `await mount({ loadUser: async () => { throw new Error("network down"); } });
await tick(30);
assert(text('[data-testid="error"]').includes("Could not load user"), "error message should show");
assert($('[data-testid="loading"]') === null, "loading should disappear after failure");`,
      },
      {
        name: "default loader resolves with Ada Lovelace",
        hidden: true,
        script: `await mount();
await tick(30);
assert(text('[data-testid="user-name"]').includes("Ada Lovelace"), "default user should show");
assert(text('[data-testid="user-email"]').includes("ada@example.com"), "default email should show");`,
      },
    ],
  },
];
