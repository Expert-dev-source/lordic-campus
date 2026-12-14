import type { ExpertLab } from "./expert-labs-types";

export const TYPESCRIPT_LABS: ExpertLab[] = [
  {
    id: "ts-annotations-inference",
    track: "typescript",
    title: "01 · Annotations and inference",
    lesson:
      "A type annotation states the type you intend, as in const title: string. When you leave the annotation off a variable with an initial value, TypeScript infers the type from that value, so const passingScore = 50 is already known to be a number. Annotate function parameters and return types so callers and the compiler agree on the contract.",
    prompt:
      "Declare courseTitle as a string holding 'TypeScript Basics' and maxScore as a number holding 100, both with explicit annotations. Declare passingScore holding 50 with no annotation, letting inference work. Write scoreLabel(name, score) returning a string like 'Ada: 80/100', and isPassing(score) returning true when score is at least passingScore. Annotate every parameter and return type.",
    starter: `const courseTitle = "TODO";
const maxScore = 0;
const passingScore = 50;

function scoreLabel(name: string, score: number): string {
  return "";
}

function isPassing(score: number): boolean {
  return false;
}
`,
    solution: `const courseTitle: string = "TypeScript Basics";
const maxScore: number = 100;
const passingScore = 50;

function scoreLabel(name: string, score: number): string {
  return name + ": " + score + "/" + maxScore;
}

function isPassing(score: number): boolean {
  return score >= passingScore;
}
`,
    hints: [
      "Put the annotation after the name and a colon, before the equals sign.",
      "passingScore needs no annotation because 50 already tells TypeScript it is a number.",
    ],
    tests: [
      { name: "course constants hold the right values", hidden: false, script: "equal(courseTitle, 'TypeScript Basics'); equal(maxScore, 100); equal(passingScore, 50);" },
      { name: "scoreLabel formats name and score", hidden: false, script: "equal(scoreLabel('Ada', 80), 'Ada: 80/100');" },
      { name: "isPassing respects the boundary", hidden: true, script: "equal(isPassing(49), false); equal(isPassing(50), true); equal(scoreLabel('Ben', 0), 'Ben: 0/100');" },
    ],
    requires: [
      "const\\s+courseTitle\\s*:\\s*string",
      "const\\s+maxScore\\s*:\\s*number",
      "function\\s+scoreLabel\\s*\\([^)]*:\\s*string[^)]*:\\s*number[^)]*\\)\\s*:\\s*string",
      "function\\s+isPassing\\s*\\([^)]*:\\s*number[^)]*\\)\\s*:\\s*boolean",
    ],
  },
  {
    id: "ts-union-literals",
    track: "typescript",
    title: "02 · Union and literal types",
    lesson:
      "A literal type allows one exact value, and a union joins several allowed values with the pipe character. Direction below can only ever be one of four strings, so a typo like 'nroth' is caught by the compiler instead of failing quietly at runtime. Functions that accept or return a Direction inherit that protection.",
    prompt:
      "Define a type Direction that is the union of the literals 'north', 'south', 'east' and 'west'. Write opposite(direction) returning the Direction facing the other way, and isVertical(direction) returning true only for 'north' and 'south'. Both functions must use Direction in their signatures.",
    starter: `function opposite(direction: string): string {
  return direction;
}

function isVertical(direction: string): boolean {
  return false;
}
`,
    solution: `type Direction = "north" | "south" | "east" | "west";

function opposite(direction: Direction): Direction {
  if (direction === "north") return "south";
  if (direction === "south") return "north";
  if (direction === "east") return "west";
  return "east";
}

function isVertical(direction: Direction): boolean {
  return direction === "north" || direction === "south";
}
`,
    hints: [
      "Join the four string literals with pipe characters to build the union.",
      "Check each direction with === and return the one facing the other way.",
    ],
    tests: [
      { name: "opposite flips north and east", hidden: false, script: "equal(opposite('north'), 'south'); equal(opposite('east'), 'west');" },
      { name: "isVertical knows north from east", hidden: false, script: "equal(isVertical('north'), true); equal(isVertical('east'), false);" },
      { name: "remaining directions behave", hidden: true, script: "equal(opposite('south'), 'north'); equal(opposite('west'), 'east'); equal(isVertical('south'), true); equal(isVertical('west'), false);" },
    ],
    requires: [
      "type\\s+Direction\\s*=",
      "\"north\"\\s*\\|\\s*\"south\"\\s*\\|\\s*\"east\"\\s*\\|\\s*\"west\"",
      "function\\s+opposite\\s*\\(\\s*\\w+\\s*:\\s*Direction\\s*\\)\\s*:\\s*Direction",
      "function\\s+isVertical\\s*\\(\\s*\\w+\\s*:\\s*Direction\\s*\\)\\s*:\\s*boolean",
    ],
  },
  {
    id: "ts-interface",
    track: "typescript",
    title: "03 · Interfaces for object shapes",
    lesson:
      "An interface names the shape of an object: which properties exist and what type each one has. A question mark after a property name makes it optional, so the value may be missing and its type includes undefined. Any object with the right shape satisfies the interface, wherever it was created.",
    prompt:
      "Define an interface User with a numeric id, a string name, an optional string email and a string role. Write displayName(user) returning a string like 'Ada (admin)', and contact(user) returning the email when present and 'no email' when it is missing. Also declare sampleUser as a User with id 1, name 'Ada', email 'ada@example.com' and role 'admin'.",
    starter: `function displayName(user: any): string {
  return "";
}

function contact(user: any): string {
  return "";
}

const sampleUser: any = {};
`,
    solution: `interface User {
  id: number;
  name: string;
  email?: string;
  role: string;
}

function displayName(user: User): string {
  return user.name + " (" + user.role + ")";
}

function contact(user: User): string {
  return user.email ? user.email : "no email";
}

const sampleUser: User = {
  id: 1,
  name: "Ada",
  email: "ada@example.com",
  role: "admin",
};
`,
    hints: [
      "Write email?: string so the property may be absent.",
      "Test user.email in a ternary before returning it, since it can be undefined.",
    ],
    tests: [
      { name: "displayName combines name and role", hidden: false, script: "equal(displayName({ id: 2, name: 'Ben', role: 'member' }), 'Ben (member)');" },
      { name: "contact returns the email when present", hidden: false, script: "equal(contact(sampleUser), 'ada@example.com'); equal(sampleUser.name, 'Ada');" },
      { name: "contact falls back without an email", hidden: true, script: "equal(contact({ id: 3, name: 'Cid', role: 'guest' }), 'no email'); equal(displayName(sampleUser), 'Ada (admin)');" },
    ],
    requires: [
      "interface\\s+User\\s*\\{",
      "email\\?\\s*:\\s*string",
      "function\\s+displayName\\s*\\(\\s*\\w+\\s*:\\s*User\\s*\\)\\s*:\\s*string",
      "const\\s+sampleUser\\s*:\\s*User",
    ],
  },
  {
    id: "ts-type-alias-intersection",
    track: "typescript",
    title: "04 · Type aliases and intersections",
    lesson:
      "A type alias gives a name to any type, including an object shape. An intersection joins two shapes with the ampersand character, producing a type that must satisfy both at once. Employee below is a Person and also carries employment details, so one value holds every property from both sides.",
    prompt:
      "Define a type Person with a string name. Define a type Employee as the intersection of Person with an object holding a numeric employeeId and a string department. Write badge(employee) returning a string like 'Ada #7 (Engineering)', and withDepartment(employee, department) returning a new Employee with the department replaced and the original left unchanged.",
    starter: `function badge(employee: any): string {
  return "";
}

function withDepartment(employee: any, department: string): any {
  return employee;
}
`,
    solution: `type Person = {
  name: string;
};

type Employee = Person & {
  employeeId: number;
  department: string;
};

function badge(employee: Employee): string {
  return employee.name + " #" + employee.employeeId + " (" + employee.department + ")";
}

function withDepartment(employee: Employee, department: string): Employee {
  return { ...employee, department: department };
}
`,
    hints: [
      "Write type Employee = Person & { ... } to combine both shapes.",
      "Spread the employee into a new object and overwrite department after the spread.",
    ],
    tests: [
      { name: "badge formats the employee", hidden: false, script: "equal(badge({ name: 'Ada', employeeId: 7, department: 'Engineering' }), 'Ada #7 (Engineering)');" },
      { name: "withDepartment replaces the department", hidden: false, script: "deepEqual(withDepartment({ name: 'Ada', employeeId: 7, department: 'Engineering' }, 'Design'), { name: 'Ada', employeeId: 7, department: 'Design' });" },
      { name: "withDepartment leaves the original unchanged", hidden: true, script: "const original = { name: 'Ben', employeeId: 9, department: 'Sales' }; const moved = withDepartment(original, 'Support'); equal(original.department, 'Sales'); equal(badge(moved), 'Ben #9 (Support)');" },
    ],
    requires: [
      "type\\s+Person\\s*=",
      "type\\s+Employee\\s*=\\s*Person\\s*&",
      "function\\s+badge\\s*\\(\\s*\\w+\\s*:\\s*Employee\\s*\\)\\s*:\\s*string",
      "function\\s+withDepartment\\s*\\([^)]*:\\s*Employee[^)]*\\)\\s*:\\s*Employee",
    ],
  },
  {
    id: "ts-generics-identity-pair",
    track: "typescript",
    title: "05 · Generics: identity and pair",
    lesson:
      "A generic type parameter, written in angle brackets, lets one function work with many types while remembering exactly which type was passed in. identity returns the same type it receives, so a string stays a string. pair uses two type parameters and returns a tuple, a fixed length array where each position has its own type.",
    prompt:
      "Write a generic function identity<T>(value) that returns its argument unchanged, keeping the type T. Write a generic function pair<A, B>(first, second) that returns the tuple [first, second] typed as [A, B]. Write a generic function firstOf<T>(items) that returns the first element of an array, or undefined when the array is empty.",
    starter: `function identity(value: any): any {
  return null;
}

function pair(first: any, second: any): any {
  return [first, first];
}

function firstOf(items: any[]): any {
  return null;
}
`,
    solution: `function identity<T>(value: T): T {
  return value;
}

function pair<A, B>(first: A, second: B): [A, B] {
  return [first, second];
}

function firstOf<T>(items: T[]): T | undefined {
  return items[0];
}
`,
    hints: [
      "Declare the type parameter right after the function name, as in identity<T>.",
      "The return type [A, B] is a tuple, so each position keeps its own type.",
    ],
    tests: [
      { name: "identity returns numbers and strings unchanged", hidden: false, script: "equal(identity(42), 42); equal(identity('ready'), 'ready');" },
      { name: "pair keeps both values in order", hidden: false, script: "deepEqual(pair(1, 'one'), [1, 'one']);" },
      { name: "firstOf handles empty and mixed pair types", hidden: true, script: "equal(firstOf([10, 20]), 10); equal(firstOf([]), undefined); deepEqual(pair(true, null), [true, null]);" },
    ],
    requires: [
      "function\\s+identity\\s*<T>\\s*\\(\\s*\\w+\\s*:\\s*T\\s*\\)\\s*:\\s*T",
      "function\\s+pair\\s*<A,\\s*B>\\s*\\(",
      "\\)\\s*:\\s*\\[A,\\s*B\\]",
      "function\\s+firstOf\\s*<T>\\s*\\(\\s*\\w+\\s*:\\s*T\\[\\]\\s*\\)\\s*:\\s*T\\s*\\|\\s*undefined",
    ],
  },
  {
    id: "ts-generic-constraint",
    track: "typescript",
    title: "06 · Generic constraints",
    lesson:
      "A constraint limits which types a type parameter may be. Writing T extends HasLength promises that every T has a numeric length, so the function body may safely read value.length while still returning the exact type that was passed in. Strings and arrays both satisfy the constraint, numbers do not.",
    prompt:
      "Define an interface HasLength with a numeric length property. Write longest<T extends HasLength>(a, b) returning whichever argument has the greater length, returning a when lengths are equal. Write labelOf with a type parameter constrained to an object with a string name, returning that name.",
    starter: `function longest(a: any, b: any): any {
  return a;
}

function labelOf(item: any): string {
  return "";
}
`,
    solution: `interface HasLength {
  length: number;
}

function longest<T extends HasLength>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

function labelOf<T extends { name: string }>(item: T): string {
  return item.name;
}
`,
    hints: [
      "Put the constraint inside the angle brackets: <T extends HasLength>.",
      "Use >= so a tie returns the first argument, as specified.",
    ],
    tests: [
      { name: "longest picks the longer string", hidden: false, script: "equal(longest('cat', 'horse'), 'horse');" },
      { name: "longest works on arrays too", hidden: false, script: "deepEqual(longest([1, 2, 3], [1]), [1, 2, 3]);" },
      { name: "ties and labelOf behave", hidden: true, script: "equal(longest('ab', 'cd'), 'ab'); equal(labelOf({ name: 'Ada', age: 20 }), 'Ada');" },
    ],
    requires: [
      "interface\\s+HasLength\\s*\\{",
      "function\\s+longest\\s*<T\\s+extends\\s+HasLength>\\s*\\(",
      "function\\s+labelOf\\s*<T\\s+extends\\s*\\{\\s*name\\s*:\\s*string\\s*\\}>\\s*\\(",
    ],
  },
  {
    id: "ts-utility-types",
    track: "typescript",
    title: "07 · Utility types: Partial, Pick, Record",
    lesson:
      "Utility types build new types from existing ones. Partial makes every property optional, which suits an update patch. Pick keeps only the named properties. Record builds an object type from a key type and a value type. The small teaching library already provides Partial and Record, so this lab defines Pick the same way TypeScript does, as a mapped type over the chosen keys.",
    prompt:
      "Keep the Settings interface from the starter. Define Pick<T, K extends keyof T> as a mapped type that keeps only the keys K. Then define SettingsPatch as Partial<Settings>, ThemeChoice as Pick<Settings, 'theme'> and ScoreBoard as Record<string, number>. Write applyPatch(settings, patch) returning a new Settings with the patch applied, themeOf(choice) returning its theme, and totalScore(board) returning the sum of all scores, which is 0 for an empty board.",
    starter: `interface Settings {
  theme: string;
  fontSize: number;
  notifications: boolean;
}

function applyPatch(settings: Settings, patch: any): Settings {
  return settings;
}

function themeOf(choice: any): string {
  return "";
}

function totalScore(board: any): number {
  return 0;
}
`,
    solution: `interface Settings {
  theme: string;
  fontSize: number;
  notifications: boolean;
}

type Pick<T, K extends keyof T> = { [P in K]: T[P] };

type SettingsPatch = Partial<Settings>;
type ThemeChoice = Pick<Settings, "theme">;
type ScoreBoard = Record<string, number>;

function applyPatch(settings: Settings, patch: SettingsPatch): Settings {
  return { ...settings, ...patch };
}

function themeOf(choice: ThemeChoice): string {
  return choice.theme;
}

function totalScore(board: ScoreBoard): number {
  let total = 0;
  for (const key in board) {
    total += board[key];
  }
  return total;
}
`,
    hints: [
      "Pick maps over the chosen keys: { [P in K]: T[P] }.",
      "Spread settings first and the patch second so patch values win.",
    ],
    tests: [
      { name: "applyPatch overrides only patched fields", hidden: false, script: "deepEqual(applyPatch({ theme: 'dark', fontSize: 14, notifications: true }, { fontSize: 18 }), { theme: 'dark', fontSize: 18, notifications: true });" },
      { name: "themeOf reads the picked property", hidden: false, script: "equal(themeOf({ theme: 'light' }), 'light');" },
      { name: "totalScore sums the board", hidden: true, script: "equal(totalScore({ ada: 10, ben: 15, cid: 5 }), 30); equal(totalScore({}), 0);" },
    ],
    requires: [
      "type\\s+Pick\\s*<T,\\s*K\\s+extends\\s+keyof\\s+T>",
      "Partial<Settings>",
      "Pick<Settings,\\s*\"theme\">",
      "Record<string,\\s*number>",
    ],
  },
  {
    id: "ts-narrowing",
    track: "typescript",
    title: "08 · Narrowing with typeof and in",
    lesson:
      "Narrowing is how TypeScript refines a union type inside a branch. A typeof check narrows a value to the matching primitive type, so number methods become available. The in operator narrows an object union by checking which property exists, so each branch knows exactly which shape it holds.",
    prompt:
      "Define a type Input as string | number. Write formatInput(value) so numbers are formatted with toFixed(2) and strings are trimmed and uppercased. Define types Cat with a meow method returning a string and Dog with a bark method returning a string, then write speak(pet) that uses the in operator to call the right method.",
    starter: `function formatInput(value: any): string {
  return "";
}

function speak(pet: any): string {
  return "";
}
`,
    solution: `type Input = string | number;

function formatInput(value: Input): string {
  if (typeof value === "number") {
    return value.toFixed(2);
  }
  return value.trim().toUpperCase();
}

type Cat = { meow: () => string };
type Dog = { bark: () => string };

function speak(pet: Cat | Dog): string {
  if ("meow" in pet) {
    return pet.meow();
  }
  return pet.bark();
}
`,
    hints: [
      "Check typeof value === \"number\" first, then the else branch is a string.",
      "Write \"meow\" in pet to narrow the union to Cat inside that branch.",
    ],
    tests: [
      { name: "formatInput formats numbers to two decimals", hidden: false, script: "equal(formatInput(3.14159), '3.14'); equal(formatInput(2), '2.00');" },
      { name: "formatInput cleans up strings", hidden: false, script: "equal(formatInput('  ready '), 'READY');" },
      { name: "speak calls the right method", hidden: true, script: "equal(speak({ meow: () => 'meow!' }), 'meow!'); equal(speak({ bark: () => 'woof!' }), 'woof!');" },
    ],
    requires: [
      "type\\s+Input\\s*=\\s*string\\s*\\|\\s*number",
      "typeof\\s+\\w+\\s*===\\s*\"number\"",
      "\"meow\"\\s+in\\s+\\w+",
      "function\\s+speak\\s*\\(\\s*\\w+\\s*:\\s*Cat\\s*\\|\\s*Dog\\s*\\)\\s*:\\s*string",
    ],
  },
  {
    id: "ts-discriminated-union",
    track: "typescript",
    title: "09 · Discriminated unions",
    lesson:
      "A discriminated union gives every member a shared property, here kind, with a different literal value in each member. Switching on that property narrows the value inside each case, so radius exists only in the circle branch. Assigning the leftover value to never in the default case makes the compiler complain if a new member is ever added without handling it.",
    prompt:
      "Define a type Shape as a union of three object shapes: a circle with kind 'circle' and a numeric radius, a square with kind 'square' and a numeric side, and a rectangle with kind 'rectangle' plus numeric width and height. Write area(shape) using a switch on shape.kind: use 3.14 for pi and round the circle area to two decimal places with Math.round(value * 100) / 100. Write describeShape(shape) returning a string like 'A circle'.",
    starter: `function area(shape: any): number {
  return 0;
}

function describeShape(shape: any): string {
  return "";
}
`,
    solution: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.round(3.14 * shape.radius * shape.radius * 100) / 100;
    case "square":
      return shape.side * shape.side;
    case "rectangle":
      return shape.width * shape.height;
    default: {
      const exhaustive: never = shape;
      return exhaustive;
    }
  }
}

function describeShape(shape: Shape): string {
  return "A " + shape.kind;
}
`,
    hints: [
      "Each union member needs its own literal kind value so the switch can narrow.",
      "Inside the circle case, shape is known to have a radius property.",
    ],
    tests: [
      { name: "area of a square and a rectangle", hidden: false, script: "equal(area({ kind: 'square', side: 5 }), 25); equal(area({ kind: 'rectangle', width: 3, height: 4 }), 12);" },
      { name: "area of a circle uses 3.14 rounded", hidden: false, script: "equal(area({ kind: 'circle', radius: 2 }), 12.56);" },
      { name: "describeShape names each kind", hidden: true, script: "equal(describeShape({ kind: 'circle', radius: 1 }), 'A circle'); equal(area({ kind: 'circle', radius: 1 }), 3.14); equal(describeShape({ kind: 'rectangle', width: 2, height: 2 }), 'A rectangle');" },
    ],
    requires: [
      "type\\s+Shape\\s*=",
      "kind\\s*:\\s*\"circle\"",
      "kind\\s*:\\s*\"square\"",
      "kind\\s*:\\s*\"rectangle\"",
      "switch\\s*\\(\\s*\\w+\\.kind\\s*\\)",
      ":\\s*never\\s*=",
    ],
  },
  {
    id: "ts-const-object",
    track: "typescript",
    title: "10 · Const objects instead of enums",
    lesson:
      "A const object with as const gives you named values like an enum while staying plain JavaScript at runtime. The as const assertion makes every property readonly and keeps the literal types, so typeof Status[keyof typeof Status] is exactly the union of the allowed status strings. One declaration drives both the values and the type.",
    prompt:
      "Declare a const object Status with Pending holding 'pending', Approved holding 'approved' and Rejected holding 'rejected', asserted as const. Define a type also named Status as typeof Status[keyof typeof Status]. Write statusLabel(status) returning 'Pending', 'Approved' or 'Rejected' to match, and isFinal(status) returning true unless the status is pending.",
    starter: `const Status = {
  Pending: "pending",
  Approved: "approved",
  Rejected: "rejected",
};

function statusLabel(status: string): string {
  return "";
}

function isFinal(status: string): boolean {
  return false;
}
`,
    solution: `const Status = {
  Pending: "pending",
  Approved: "approved",
  Rejected: "rejected",
} as const;

type Status = typeof Status[keyof typeof Status];

function statusLabel(status: Status): string {
  if (status === Status.Pending) return "Pending";
  if (status === Status.Approved) return "Approved";
  return "Rejected";
}

function isFinal(status: Status): boolean {
  return status !== Status.Pending;
}
`,
    hints: [
      "Add as const after the closing brace of the object literal.",
      "keyof typeof Status lists the keys, and indexing with it gives the value union.",
    ],
    tests: [
      { name: "Status holds the expected values", hidden: false, script: "equal(Status.Pending, 'pending'); equal(Status.Approved, 'approved'); equal(Status.Rejected, 'rejected');" },
      { name: "statusLabel names each status", hidden: false, script: "equal(statusLabel(Status.Approved), 'Approved'); equal(statusLabel(Status.Pending), 'Pending');" },
      { name: "isFinal is false only while pending", hidden: true, script: "equal(isFinal(Status.Pending), false); equal(isFinal(Status.Rejected), true); equal(statusLabel(Status.Rejected), 'Rejected');" },
    ],
    requires: [
      "const\\s+Status\\s*=",
      "as\\s+const",
      "type\\s+Status\\s*=\\s*typeof\\s+Status\\[keyof\\s+typeof\\s+Status\\]",
      "function\\s+statusLabel\\s*\\(\\s*\\w+\\s*:\\s*Status\\s*\\)\\s*:\\s*string",
    ],
  },
  {
    id: "ts-async-promise",
    track: "typescript",
    title: "11 · Async functions and Promise types",
    lesson:
      "An async function always returns a Promise, and the type argument says what the promise resolves to: Promise<string> resolves to a string. Inside another async function, await unwraps that promise back to the plain value. Typing the promise precisely means a caller who forgets to await is caught by the compiler.",
    prompt:
      "Write an async function fetchGreeting(name) returning Promise<string> that resolves to a greeting like 'Hello, Ada'. Write delayedScore(score) returning Promise<number> using Promise.resolve with double the score. Write an async function greetingLength(name) returning Promise<number> that awaits fetchGreeting and returns the length of the greeting.",
    starter: `async function fetchGreeting(name: string): Promise<string> {
  return "";
}

function delayedScore(score: number): Promise<number> {
  return Promise.resolve(0);
}

async function greetingLength(name: string): Promise<number> {
  return 0;
}
`,
    solution: `async function fetchGreeting(name: string): Promise<string> {
  return "Hello, " + name;
}

function delayedScore(score: number): Promise<number> {
  return Promise.resolve(score * 2);
}

async function greetingLength(name: string): Promise<number> {
  const greeting: string = await fetchGreeting(name);
  return greeting.length;
}
`,
    hints: [
      "The return annotation of an async function wraps the value type in Promise<...>.",
      "Await fetchGreeting(name) inside greetingLength, then read the string length.",
    ],
    tests: [
      { name: "fetchGreeting resolves to the greeting", hidden: false, script: "equal(await fetchGreeting('Ada'), 'Hello, Ada');" },
      { name: "delayedScore resolves to double", hidden: false, script: "equal(await delayedScore(21), 42);" },
      { name: "greetingLength measures the awaited greeting", hidden: true, script: "equal(await greetingLength('Ada'), 10); equal(await fetchGreeting('Ben'), 'Hello, Ben');" },
    ],
    requires: [
      "async\\s+function\\s+fetchGreeting\\s*\\([^)]*:\\s*string[^)]*\\)\\s*:\\s*Promise<string>",
      "function\\s+delayedScore\\s*\\([^)]*:\\s*number[^)]*\\)\\s*:\\s*Promise<number>",
      "Promise\\.resolve",
      "await\\s+fetchGreeting\\s*\\(",
    ],
  },
  {
    id: "ts-class-implements",
    track: "typescript",
    title: "12 · Classes that implement interfaces",
    lesson:
      "The implements clause makes a class promise to satisfy an interface, and the compiler checks that promise: every property and method must exist with matching types. Code written against the interface, like introduce below, then works with any class that keeps the promise, without knowing which class it received.",
    prompt:
      "Define an interface Greeter with a string name property and a greet method returning a string. Write a class FriendlyGreeter that implements Greeter, takes the name in its constructor, and greets with 'Hello, I am ' plus the name. Write a class FormalGreeter that also implements Greeter and greets with 'Good day, I am ' plus the name plus a full stop. Write introduce(greeter) accepting a Greeter and returning its greeting.",
    starter: `class FriendlyGreeter {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  greet(): string {
    return "";
  }
}

class FormalGreeter {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  greet(): string {
    return "";
  }
}

function introduce(greeter: any): string {
  return "";
}
`,
    solution: `interface Greeter {
  name: string;
  greet(): string;
}

class FriendlyGreeter implements Greeter {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  greet(): string {
    return "Hello, I am " + this.name;
  }
}

class FormalGreeter implements Greeter {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  greet(): string {
    return "Good day, I am " + this.name + ".";
  }
}

function introduce(greeter: Greeter): string {
  return greeter.greet();
}
`,
    hints: [
      "Write class FriendlyGreeter implements Greeter so the compiler checks the shape.",
      "introduce only needs the Greeter interface, not either concrete class.",
    ],
    tests: [
      { name: "FriendlyGreeter greets by name", hidden: false, script: "equal(new FriendlyGreeter('Ada').greet(), 'Hello, I am Ada');" },
      { name: "FormalGreeter greets formally", hidden: false, script: "equal(new FormalGreeter('Ada').greet(), 'Good day, I am Ada.');" },
      { name: "introduce works through the interface", hidden: true, script: "equal(introduce(new FriendlyGreeter('Ben')), 'Hello, I am Ben'); equal(introduce(new FormalGreeter('Ben')), 'Good day, I am Ben.'); equal(new FriendlyGreeter('Cid').name, 'Cid');" },
    ],
    requires: [
      "interface\\s+Greeter\\s*\\{",
      "class\\s+FriendlyGreeter\\s+implements\\s+Greeter",
      "class\\s+FormalGreeter\\s+implements\\s+Greeter",
      "function\\s+introduce\\s*\\(\\s*\\w+\\s*:\\s*Greeter\\s*\\)\\s*:\\s*string",
    ],
  },
];
