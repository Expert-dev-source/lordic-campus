import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const TYPESCRIPT_LESSONS: AcademicLesson[] = [
  {
    "id": "typescript-1",
    "courseId": "typescript",
    "module": 1,
    "title": "Why TypeScript: setup and tsconfig without fear",
    "outcome": "Explain what TypeScript adds to JavaScript, create a project, and read the tsconfig options that matter most.",
    "minutes": 55,
    "lesson": "TypeScript is JavaScript plus a type system: labels that describe what kind of value each variable, parameter and return value holds. A compiler, a program that checks and translates your code, reads those labels before the code runs and reports mismatches. The labels are then removed, producing plain JavaScript. That early check catches a whole family of mistakes, such as passing text where a number belongs, while you are still editing instead of after a user clicks.",
    "example": "const score: number = 82;\nconst label: string = score; // Error TS2322: Type 'number' is not assignable to type 'string'.",
    "task": "Create a folder, run npm init -y, install typescript as a dev dependency, run npx tsc --init, then write a typed greeting program, compile it with npx tsc, and run the JavaScript output with Node. Break one type on purpose and read the full error aloud.",
    "questions": [
      {
        "prompt": "What does the TypeScript compiler produce?",
        "options": [
          "A database",
          "Plain JavaScript with types removed",
          "A browser",
          "CSS"
        ],
        "answer": 1,
        "why": "Types exist for checking; the output is ordinary JavaScript."
      },
      {
        "prompt": "When are most type errors reported?",
        "options": [
          "Only after users complain",
          "Before running, while compiling or editing",
          "Never",
          "At database backup time"
        ],
        "answer": 1,
        "why": "Checking happens before execution, which is the point."
      },
      {
        "prompt": "Which tsconfig option turns on the strict family of checks?",
        "options": [
          "strict",
          "outDir",
          "rootDir",
          "sourceMap"
        ],
        "answer": 0,
        "why": "strict enables strictNullChecks, noImplicitAny and friends."
      }
    ],
    "terms": [
      "Type",
      "Compiler",
      "tsconfig",
      "Strict mode",
      "Transpile",
      "Dev dependency"
    ]
  },
  {
    "id": "typescript-2",
    "courseId": "typescript",
    "module": 2,
    "title": "Annotations and inference: label the borders, trust the middle",
    "outcome": "Decide where to write type annotations and where TypeScript infers the type for you.",
    "minutes": 50,
    "lesson": "An annotation is a type label you write yourself, after a colon. Inference is the compiler working the type out from the value you assigned. Good TypeScript annotates the borders of your code, meaning function parameters, return values and shared data shapes, and lets inference handle local variables whose value is right there. Annotating everything adds noise; annotating nothing at the borders leaves callers guessing.",
    "example": "const course = 'CSC 101'; // inferred as string\nfunction units(code: string): number { return code === 'CSC 101' ? 3 : 2; }",
    "task": "Write five variables with no annotations and hover each in your editor to see the inferred type. Then annotate a function fully and remove one annotation at a time, watching which errors appear.",
    "questions": [
      {
        "prompt": "What is inference?",
        "options": [
          "Guessing randomly",
          "The compiler deducing a type from the assigned value",
          "Deleting types",
          "A runtime check"
        ],
        "answer": 1,
        "why": "Inference reads the initial value and assigns its type."
      },
      {
        "prompt": "Where do annotations matter most?",
        "options": [
          "Every local variable",
          "Function parameters and return types",
          "Comments",
          "File names"
        ],
        "answer": 1,
        "why": "Borders are where other code depends on your promises."
      },
      {
        "prompt": "const x = 5; then x = 6; What happens?",
        "options": [
          "Fine, x is number",
          "Error: x is a constant and also has literal type 5",
          "x becomes string",
          "Nothing"
        ],
        "answer": 1,
        "why": "const cannot be reassigned, and its inferred type is the literal 5."
      }
    ],
    "terms": [
      "Annotation",
      "Inference",
      "Literal type",
      "Widening",
      "Parameter",
      "Return type"
    ]
  },
  {
    "id": "typescript-3",
    "courseId": "typescript",
    "module": 3,
    "title": "Primitives, arrays, tuples and enums: the basic shapes",
    "outcome": "Use the primitive types, typed arrays, fixed-shape tuples and enums, and know when a union beats an enum.",
    "minutes": 55,
    "lesson": "Primitives are the simplest values: string for text, number for all numbers including decimals, boolean for true or false, plus null and undefined for deliberate and accidental emptiness. Arrays hold many values of one type. Tuples hold a fixed number of values in fixed positions, each with its own type. Enums name a fixed set of choices. Choosing the narrowest honest shape is what lets the compiler help you.",
    "example": "const scores: number[] = [70, 82, 91];\nconst point: [number, number] = [6.5, 3.4];\nenum Level { L100 = 100, L200 = 200 }",
    "task": "Model a student record using primitives, an array of course codes, a tuple for coordinates or a date, and an enum or union for level. Deliberately put a wrong value in each and record the error codes.",
    "questions": [
      {
        "prompt": "Which type holds 3.14 and 42?",
        "options": [
          "integer",
          "number",
          "float",
          "decimal"
        ],
        "answer": 1,
        "why": "TypeScript has one number type for all numeric values."
      },
      {
        "prompt": "A tuple [string, number] means...",
        "options": [
          "Any number of strings",
          "Exactly a string then a number, in that order",
          "A string or a number",
          "An object"
        ],
        "answer": 1,
        "why": "Tuples fix count, order and per-position types."
      },
      {
        "prompt": "What does scores.push('90') do when scores is number[]?",
        "options": [
          "Adds text",
          "Error TS2345: string is not assignable to number",
          "Converts to 90",
          "Clears the array"
        ],
        "answer": 1,
        "why": "Array element types are checked on every push."
      }
    ],
    "terms": [
      "Primitive",
      "Array",
      "Tuple",
      "Enum",
      "Element type",
      "Literal union"
    ]
  },
  {
    "id": "typescript-4",
    "courseId": "typescript",
    "module": 4,
    "title": "Unions, literals and narrowing: many shapes, handled safely",
    "outcome": "Model values that can be several types and narrow them with checks the compiler understands.",
    "minutes": 55,
    "lesson": "A union type, written with a vertical bar, means a value is one of several types: string | number is text or a number. Literal types narrow further to exact values, so 'pending' | 'paid' allows only those two strings. Before using a union value, you narrow it: run a check, such as typeof, that proves which member you have. Inside that branch the compiler treats the value as the proven type and allows its methods.",
    "example": "type Result = { ok: true; data: string } | { ok: false; error: string };\nfunction show(r: Result): string { return r.ok ? r.data : r.error; }",
    "task": "Write a formatter accepting string | number | null, narrow each case, and return text. Then model a loading, success and error state as a discriminated union and render each state.",
    "questions": [
      {
        "prompt": "What does narrowing do?",
        "options": [
          "Deletes values",
          "Proves which union member a value is, inside a branch",
          "Converts types",
          "Sorts arrays"
        ],
        "answer": 1,
        "why": "Checks like typeof let the compiler refine the type per branch."
      },
      {
        "prompt": "In a discriminated union, the discriminator is...",
        "options": [
          "A shared property with literal values, like ok: true or false",
          "A comment",
          "The file name",
          "A loop"
        ],
        "answer": 0,
        "why": "The shared literal property tells branches apart."
      },
      {
        "prompt": "Why can you not call toFixed on string | number directly?",
        "options": [
          "toFixed is private",
          "The value might be a string, which has no toFixed",
          "Numbers lack methods",
          "It works fine"
        ],
        "answer": 1,
        "why": "Only members common to all union types are directly usable."
      }
    ],
    "terms": [
      "Union",
      "Literal type",
      "Narrowing",
      "Discriminant",
      "typeof guard",
      "Exhaustive"
    ]
  },
  {
    "id": "typescript-5",
    "courseId": "typescript",
    "module": 5,
    "title": "Interfaces and type aliases: naming object shapes",
    "outcome": "Describe object shapes with interfaces and type aliases, including optional, readonly and nested properties.",
    "minutes": 55,
    "lesson": "Objects carry most real data, so naming their shape is central. An interface describes an object shape: property names with their types. A type alias names any type, including unions and primitives, using the type keyword. Optional properties use a question mark and may be absent. Readonly properties can be set once at creation. Both tools produce checked objects; the differences are small and specific, and this lesson names them.",
    "example": "interface Student { id: number; name: string; email?: string; readonly matric: string }\nconst ada: Student = { id: 1, name: 'Ada', matric: 'CSC/2026/001' };",
    "task": "Define interfaces for a course, a lecturer and an enrolment that references both. Create valid objects, then try a missing property, an extra property and a readonly reassignment, recording each error.",
    "questions": [
      {
        "prompt": "What does email?: string mean?",
        "options": [
          "Email is always a string",
          "Email may be absent; if present it is a string",
          "Email is a question",
          "Email must be null"
        ],
        "answer": 1,
        "why": "The question mark marks an optional property."
      },
      {
        "prompt": "A missing required property raises...",
        "options": [
          "TS2741: Property is missing",
          "No error",
          "A runtime warning only",
          "TS7006"
        ],
        "answer": 0,
        "why": "Object literals must supply every required property."
      },
      {
        "prompt": "Type aliases can name...",
        "options": [
          "Only objects",
          "Any type, including unions and tuples",
          "Only classes",
          "Only functions"
        ],
        "answer": 1,
        "why": "Aliases are general; interfaces describe object shapes."
      }
    ],
    "terms": [
      "Interface",
      "Type alias",
      "Optional property",
      "Readonly",
      "Excess property",
      "Structural typing"
    ]
  },
  {
    "id": "typescript-6",
    "courseId": "typescript",
    "module": 6,
    "title": "Functions: signatures, optional and rest parameters, overloads",
    "outcome": "Write precise function signatures, including optional, default and rest parameters, callbacks and overloads.",
    "minutes": 60,
    "lesson": "A function signature is its contract: parameter types in, return type out. Parameters can be optional, have defaults, or collect the rest of the arguments into an array. Functions can also accept other functions as arguments, called callbacks, whose signatures you type too. Overloads give one function several legal call shapes, for cases where the return type depends on the argument type. Precise signatures make wrong calls fail at the call site.",
    "example": "function greet(name: string, title = 'Student'): string { return title + ' ' + name; }\nfunction sum(...values: number[]): number { return values.reduce((a, b) => a + b, 0); }",
    "task": "Write a typed price calculator with a default discount, a rest-parameter average function, and a callback-based filter for scores. Then overload a function that formats a value differently for text and numbers.",
    "questions": [
      {
        "prompt": "A parameter with a default value is...",
        "options": [
          "Required",
          "Optional for callers, with the default used when omitted",
          "Always undefined",
          "A rest parameter"
        ],
        "answer": 1,
        "why": "Defaults make the argument optional and supply the fallback."
      },
      {
        "prompt": "Rest parameters collect arguments into...",
        "options": [
          "An object",
          "An array of the declared element type",
          "A string",
          "Nothing"
        ],
        "answer": 1,
        "why": "...values: number[] gathers numbers into an array."
      },
      {
        "prompt": "Overload signatures describe...",
        "options": [
          "Several legal call shapes for one implementation",
          "Faster code",
          "Private methods",
          "Loops"
        ],
        "answer": 0,
        "why": "Callers see the overload list; one implementation serves them all."
      }
    ],
    "terms": [
      "Signature",
      "Optional parameter",
      "Default parameter",
      "Rest parameter",
      "Callback",
      "Overload"
    ]
  },
  {
    "id": "typescript-7",
    "courseId": "typescript",
    "module": 7,
    "title": "Generics: one function, many types, no any",
    "outcome": "Write generic functions and interfaces that preserve the relationship between input and output types.",
    "minutes": 60,
    "lesson": "A generic is a type placeholder, usually written T, filled in at each use. Instead of writing firstNumber, firstString and firstStudent, you write one first<T> that works for any element type and returns that same type. Generics preserve relationships: what goes in determines what comes out, checked by the compiler. The alternative, any, accepts everything and checks nothing, so generics are how reusable code stays safe.",
    "example": "function first<T>(items: T[]): T | undefined { return items[0]; }\nconst n = first([70, 82]); // number | undefined\nconst s = first(['CSC 101']); // string | undefined",
    "task": "Write generic first, last and pair functions, a generic Box interface, and a constrained function that reads a length property. Call each with two different types and hover the results.",
    "questions": [
      {
        "prompt": "What does T stand for in first<T>?",
        "options": [
          "A specific type named T",
          "A placeholder filled in per use",
          "Text",
          "True"
        ],
        "answer": 1,
        "why": "T is a type parameter inferred or supplied at each call."
      },
      {
        "prompt": "Why not use any instead of a generic?",
        "options": [
          "any is slower",
          "any disables checking and loses the input-output relationship",
          "any is deprecated",
          "Generics run faster"
        ],
        "answer": 1,
        "why": "Generics keep checking; any switches it off."
      },
      {
        "prompt": "A constraint like T extends { length: number } means...",
        "options": [
          "T must have a numeric length property",
          "T is a number",
          "Length is optional",
          "T extends a class only"
        ],
        "answer": 0,
        "why": "Constraints limit T to shapes with the needed members."
      }
    ],
    "terms": [
      "Generic",
      "Type parameter",
      "Constraint",
      "Inference site",
      "keyof",
      "Generic interface"
    ]
  },
  {
    "id": "typescript-8",
    "courseId": "typescript",
    "module": 8,
    "title": "Utility types: transform shapes instead of rewriting them",
    "outcome": "Derive new types from existing ones with Partial, Pick, Omit, Record and friends.",
    "minutes": 55,
    "lesson": "Utility types are built-in generics that transform a type into a related one. Partial makes every property optional, perfect for update payloads. Pick keeps named properties; Omit drops them. Record builds an object type from keys and a value type. Readonly and Required adjust modifiers. Deriving types from one source of truth means a field added to Student flows into forms, updates and summaries without copy-paste drift.",
    "example": "interface Student { id: number; name: string; email: string }\ntype StudentUpdate = Partial<Student>;\ntype StudentCard = Pick<Student, 'id' | 'name'>;",
    "task": "From one Course interface, derive a creation type without id, an update type, a card type with two fields, and a Record mapping level to course lists. Create a valid object of each.",
    "questions": [
      {
        "prompt": "Partial<Student> makes...",
        "options": [
          "All properties optional",
          "All properties readonly",
          "A smaller object at runtime",
          "Properties private"
        ],
        "answer": 0,
        "why": "Partial adds the optional modifier to every property."
      },
      {
        "prompt": "Omit<Student, 'email'> gives...",
        "options": [
          "Only email",
          "Student without email",
          "Student with optional email",
          "An error"
        ],
        "answer": 1,
        "why": "Omit removes the named keys."
      },
      {
        "prompt": "Record<string, number> describes...",
        "options": [
          "An array of numbers",
          "An object with string keys and number values",
          "A tuple",
          "A function"
        ],
        "answer": 1,
        "why": "Record builds dictionary-style object types."
      }
    ],
    "terms": [
      "Utility type",
      "Partial",
      "Pick",
      "Omit",
      "Record",
      "Derived type"
    ]
  },
  {
    "id": "typescript-9",
    "courseId": "typescript",
    "module": 9,
    "title": "Classes: fields, access modifiers and inheritance",
    "outcome": "Build classes with typed fields, private and protected members, readonly, abstract classes and implements.",
    "minutes": 60,
    "lesson": "A class bundles data, called fields, with behaviour, called methods, and creates objects with new. Access modifiers control who may touch each member: public is open, private is class-only, protected is class and subclasses. Readonly fields are set once. A class can implement an interface, promising a shape, and extend another class, inheriting its members. Abstract classes define shared structure that subclasses must complete.",
    "example": "class Counter {\n  private count = 0;\n  increment(): void { this.count += 1; }\n  get value(): number { return this.count; }\n}",
    "task": "Build a BankAccount class with a private balance, deposit and withdraw methods that validate amounts, and a readonly account number. Try touching the private field from outside and read the error.",
    "questions": [
      {
        "prompt": "A private field can be accessed...",
        "options": [
          "Anywhere",
          "Only inside its own class",
          "Only in subclasses",
          "Only at runtime"
        ],
        "answer": 1,
        "why": "private restricts access to the declaring class body."
      },
      {
        "prompt": "implements means the class...",
        "options": [
          "Inherits code",
          "Promises to satisfy an interface shape",
          "Is abstract",
          "Copies methods"
        ],
        "answer": 1,
        "why": "implements is a checked promise, not inheritance."
      },
      {
        "prompt": "An abstract class...",
        "options": [
          "Cannot be instantiated directly; subclasses complete it",
          "Runs faster",
          "Has no methods",
          "Is a type alias"
        ],
        "answer": 0,
        "why": "Abstract classes are templates for subclasses."
      }
    ],
    "terms": [
      "Class",
      "Field",
      "Access modifier",
      "Inheritance",
      "Abstract class",
      "Implements"
    ]
  },
  {
    "id": "typescript-10",
    "courseId": "typescript",
    "module": 10,
    "title": "Modules and declaration files: sharing code safely",
    "outcome": "Split code across files with imports and exports, and describe untyped JavaScript with declaration files.",
    "minutes": 55,
    "lesson": "A module is a file with its own scope: nothing leaks in or out except what it exports and imports. Named exports share several values; a default export shares one main value. Type-only imports, written import type, are erased completely and avoid runtime cycles. Declaration files, ending in .d.ts, describe the types of JavaScript code that has none, so libraries and legacy files become checkable without rewriting them.",
    "example": "// file: fees.ts\nexport function hostelFee(level: number): number { return level === 100 ? 50000 : 45000; }\n// file: main.ts\nimport { hostelFee } from './fees.js';\nconsole.log(hostelFee(100));",
    "task": "Split a small program into three modules: types, calculations and main. Then write a declaration file for an imaginary untyped legacy module and import it with full checking.",
    "questions": [
      {
        "prompt": "import type differs from a normal import because...",
        "options": [
          "It is faster at runtime",
          "It is erased entirely; no runtime dependency",
          "It imports CSS",
          "It skips checking"
        ],
        "answer": 1,
        "why": "Type-only imports exist only for the compiler."
      },
      {
        "prompt": "A .d.ts file contains...",
        "options": [
          "Runtime code",
          "Type declarations describing existing JavaScript",
          "Tests",
          "Styles"
        ],
        "answer": 1,
        "why": "Declaration files describe shapes; they emit no JavaScript."
      },
      {
        "prompt": "Why might imports end in .js in TypeScript source?",
        "options": [
          "A typo",
          "Node ESM requires the real output file extension",
          "Browsers demand it",
          "It disables types"
        ],
        "answer": 1,
        "why": "With NodeNext modules, the specifier names the emitted file."
      }
    ],
    "terms": [
      "Module",
      "Named export",
      "Default export",
      "Declaration file",
      "Ambient",
      "Type-only import"
    ]
  },
  {
    "id": "typescript-11",
    "courseId": "typescript",
    "module": 11,
    "title": "Async TypeScript: Promise types and honest fetch",
    "outcome": "Type asynchronous code with Promise<T>, async and await, Promise.all, and validated fetch responses.",
    "minutes": 60,
    "lesson": "Asynchronous code finishes later: network requests, file reads, timers. A Promise<T> is a value that will eventually produce a T, or fail. An async function always returns a Promise, and await unwraps it inside another async function. Typing the resolved value keeps the rest of the program checked. Data from the network, however, is untrusted: a type assertion does not validate it, so real checks must guard the border.",
    "example": "async function loadName(): Promise<string> { return 'Ada'; }\nconst name: Promise<string> = loadName();",
    "task": "Write an async function fetching a course list, validate the unknown JSON with a type guard, handle failure with a Result type, and run two loads in parallel with Promise.all.",
    "questions": [
      {
        "prompt": "An async function returning a string actually returns...",
        "options": [
          "string",
          "Promise<string>",
          "void",
          "string[]"
        ],
        "answer": 1,
        "why": "Async functions wrap results in a Promise."
      },
      {
        "prompt": "await can be used...",
        "options": [
          "Anywhere",
          "Inside async functions, or at module top level",
          "Only in loops",
          "In interfaces"
        ],
        "answer": 1,
        "why": "Await unwraps a Promise in async contexts."
      },
      {
        "prompt": "fetch JSON typed via assertion is risky because...",
        "options": [
          "JSON is slow",
          "Assertion does not check the real data shape",
          "fetch returns text",
          "Promises expire"
        ],
        "answer": 1,
        "why": "Types are erased; the server may send anything."
      }
    ],
    "terms": [
      "Promise",
      "Async function",
      "Await",
      "Type guard",
      "Unknown",
      "Parallel"
    ]
  },
  {
    "id": "typescript-12",
    "courseId": "typescript",
    "module": 12,
    "title": "DOM types: buttons, inputs, forms and events",
    "outcome": "Select and manipulate page elements with precise DOM types and null-safe checks.",
    "minutes": 55,
    "lesson": "The DOM, Document Object Model, is the browser's live tree of page elements. TypeScript ships types for it: HTMLButtonElement, HTMLInputElement, HTMLFormElement and friends. querySelector can return null when nothing matches, and strict mode forces you to handle that. Events carry typed targets and payloads. Precise DOM types turn misspelled properties and forgotten null checks into compile errors instead of silent page failures.",
    "example": "const button = document.querySelector<HTMLButtonElement>('#save');\nbutton?.addEventListener('click', () => console.log('Saved'));",
    "task": "Build a small page script: select a form, input and list with generic querySelector, handle submit with preventDefault, validate the input value, and append a typed list item. Remove an element and watch the null error appear.",
    "questions": [
      {
        "prompt": "Why can querySelector return null?",
        "options": [
          "It is broken",
          "No element may match the selector",
          "Null means loading",
          "Only in strict mode"
        ],
        "answer": 1,
        "why": "Absence is a real outcome the type must state."
      },
      {
        "prompt": "Which type has a value property for typed text?",
        "options": [
          "HTMLDivElement",
          "HTMLInputElement",
          "HTMLButtonElement",
          "HTMLElement"
        ],
        "answer": 1,
        "why": "Inputs expose value; generic elements do not."
      },
      {
        "prompt": "event.preventDefault() on submit...",
        "options": [
          "Deletes the form",
          "Stops the browser reloading the page",
          "Validates input",
          "Submits twice"
        ],
        "answer": 1,
        "why": "It cancels the default navigation so script can handle data."
      }
    ],
    "terms": [
      "DOM",
      "Element type",
      "Null check",
      "Event",
      "FormData",
      "Dataset"
    ]
  },
  {
    "id": "typescript-13",
    "courseId": "typescript",
    "module": 13,
    "title": "React with TypeScript: props, state and hooks",
    "outcome": "Type React components, props, state, events and refs without fighting the compiler.",
    "minutes": 60,
    "lesson": "React components receive props, data passed from a parent, and hold state, data that changes over time. Typing props with an interface makes wrong or missing props compile errors at the usage site. useState infers its type from the initial value, and accepts a type argument when the initial value is narrower than the real state, such as null before data loads. Events and refs have precise types from React's own definitions.",
    "example": "interface BadgeProps { name: string; level: number }\nfunction Badge({ name, level }: BadgeProps) {\n  return <p>{name} ({level} level)</p>;\n}",
    "task": "In a Vite react-ts project, build a course card with typed props, a counter with typed state, a controlled input with a typed change handler, and a list whose state starts null. Break one prop type and read the error.",
    "questions": [
      {
        "prompt": "Typing props catches...",
        "options": [
          "Slow renders",
          "Missing or wrong-typed props at the usage site",
          "CSS errors",
          "Server downtime"
        ],
        "answer": 1,
        "why": "Prop contracts are checked wherever the component is used."
      },
      {
        "prompt": "useState<Student | null>(null) is needed when...",
        "options": [
          "State is a number",
          "Initial null is narrower than the eventual value",
          "Always",
          "Never"
        ],
        "answer": 1,
        "why": "The type argument widens state beyond the initial value."
      },
      {
        "prompt": "A controlled input handler parameter is typed...",
        "options": [
          "any",
          "React.ChangeEvent<HTMLInputElement>",
          "string",
          "MouseEvent"
        ],
        "answer": 1,
        "why": "ChangeEvent carries the input element as its target."
      }
    ],
    "terms": [
      "Props",
      "State",
      "Hook",
      "Controlled input",
      "ReactNode",
      "Ref"
    ]
  },
  {
    "id": "typescript-14",
    "courseId": "typescript",
    "module": 14,
    "title": "Node and Express with TypeScript: typed servers",
    "outcome": "Build a typed Express API with request and response generics, validated input and a clean project layout.",
    "minutes": 60,
    "lesson": "On the server, TypeScript types your routes, request data and responses. Express provides Request and Response types with generics for route parameters, body and query. The crucial honesty rule from lesson 11 applies double: request bodies arrive as untrusted JSON, so validate before trusting, whatever the type says. A typed server catches handler mistakes at compile time and documents the API in the code itself.",
    "example": "import express from 'express';\nimport type { Request, Response } from 'express';\nconst app = express();\napp.get('/health', (_req: Request, res: Response) => { res.json({ ok: true }); });",
    "task": "Set up an Express TypeScript project with tsx or compiled output, add typed routes for listing and creating courses, validate the create body with a guard, and test with curl including a deliberately bad body.",
    "questions": [
      {
        "prompt": "Request<{ id: string }> types...",
        "options": [
          "The response",
          "Route parameters, so req.params.id is a string",
          "Headers",
          "The database"
        ],
        "answer": 1,
        "why": "The first Request generic describes route params."
      },
      {
        "prompt": "req.body typed as a Course means...",
        "options": [
          "The body is guaranteed valid",
          "Only that you claimed it; runtime validation is still required",
          "Express validated it",
          "JSON parsing is typed"
        ],
        "answer": 1,
        "why": "Types do not inspect incoming JSON."
      },
      {
        "prompt": "Running TypeScript on Node in development commonly uses...",
        "options": [
          "tsx or ts-node, or compiling with tsc",
          "The browser",
          "CSS",
          "No tooling"
        ],
        "answer": 0,
        "why": "A runner transpiles on the fly; production usually compiles."
      }
    ],
    "terms": [
      "Express",
      "Route parameter",
      "Middleware",
      "Request body",
      "Validation",
      "Environment variable"
    ]
  },
  {
    "id": "typescript-15",
    "courseId": "typescript",
    "module": 15,
    "title": "Strict mode, any, unknown and never: the safety dials",
    "outcome": "Understand what strict enables, and use any, unknown, never, assertions and satisfies correctly.",
    "minutes": 60,
    "lesson": "Strict mode is a bundle of checks: null safety, no implicit any, strict function types and more. Three special types sit at its heart. any disables checking entirely. unknown accepts anything but forces checks before use. never represents values that cannot occur. Assertions with as override the compiler, satisfies checks a value against a type while keeping its precise shape. Knowing which dial you are turning is senior-level TypeScript.",
    "example": "let value: unknown = 'CSC 101';\nif (typeof value === 'string') console.log(value.toUpperCase());",
    "task": "Enable strict in a practice project, fix each error it raises, then rewrite one any as unknown with a guard and one assertion as satisfies. Note which fixes changed real behaviour.",
    "questions": [
      {
        "prompt": "unknown differs from any because...",
        "options": [
          "unknown is faster",
          "unknown forces narrowing before use; any allows anything",
          "unknown is for numbers",
          "They are identical"
        ],
        "answer": 1,
        "why": "unknown is the safe top type; any opts out."
      },
      {
        "prompt": "strictNullChecks makes null...",
        "options": [
          "Illegal everywhere",
          "A distinct type that must be handled explicitly",
          "Equal to undefined",
          "A string"
        ],
        "answer": 1,
        "why": "Null and undefined stop sneaking into other types."
      },
      {
        "prompt": "satisfies does what?",
        "options": [
          "Asserts without checking",
          "Checks a value against a type while keeping precise property types",
          "Deletes properties",
          "Converts types"
        ],
        "answer": 1,
        "why": "satisfies validates and preserves precise inference."
      }
    ],
    "terms": [
      "Strict mode",
      "Any",
      "Unknown",
      "Never",
      "Assertion",
      "Satisfies"
    ]
  },
  {
    "id": "typescript-16",
    "courseId": "typescript",
    "module": 16,
    "title": "Migrating JavaScript to TypeScript without a rewrite",
    "outcome": "Convert a JavaScript project incrementally with allowJs, checkJs, JSDoc and file-by-file renaming.",
    "minutes": 55,
    "lesson": "Migration is a dial, not a cliff. TypeScript can check JavaScript files as they are, using inference and JSDoc comments, before any renaming. You then convert file by file, starting with leaf utilities, tightening strictness as errors fall. The runtime behaviour must not change: types are erased, so a careful migration is provably behaviour-preserving, verified by the existing tests after each step.",
    "example": "// @ts-check\n/** @param {number} price @param {number} qty @returns {number} */\nfunction total(price, qty) { return price * qty; }\nconsole.log(total(500, 3));",
    "task": "Take a small JavaScript project: enable allowJs and checkJs, add JSDoc to one file, rename one utility to .ts with annotations, and run tests after each step.",
    "questions": [
      {
        "prompt": "allowJs lets the compiler...",
        "options": [
          "Ignore JavaScript",
          "Include JavaScript files in the program",
          "Convert files automatically",
          "Skip tsconfig"
        ],
        "answer": 1,
        "why": "JavaScript files join the checked program."
      },
      {
        "prompt": "JSDoc types in a .js file...",
        "options": [
          "Are comments only, never checked",
          "Are checked by TypeScript when checkJs is on",
          "Run at runtime",
          "Replace tests"
        ],
        "answer": 1,
        "why": "With checkJs, JSDoc annotations are real types."
      },
      {
        "prompt": "The safest first files to convert are...",
        "options": [
          "The largest files",
          "Leaf utilities with few dependencies",
          "Configuration",
          "Generated files"
        ],
        "answer": 1,
        "why": "Small, depended-upon utilities give checked borders early."
      }
    ],
    "terms": [
      "Migration",
      "allowJs",
      "checkJs",
      "JSDoc",
      "Incremental",
      "Baseline"
    ]
  },
  {
    "id": "typescript-17",
    "courseId": "typescript",
    "module": 17,
    "title": "Testing and tooling: typecheck, lint, format, CI",
    "outcome": "Set up the tooling that keeps TypeScript honest: tsc in CI, ESLint, Prettier, tests and editor settings.",
    "minutes": 55,
    "lesson": "Tools divide the labour. The compiler checks types. A test runner such as Vitest or Jest checks behaviour. ESLint catches suspicious patterns, including explicit any. Prettier formats code so style arguments end. Crucially, bundlers like Vite transpile without typechecking, stripping types for speed, so a separate tsc --noEmit step must run in continuous integration, the automated checks on every push, or type errors ship silently.",
    "example": "import { describe, expect, it } from 'vitest';\nfunction grade(score: number): string { return score >= 40 ? 'Pass' : 'Fail'; }\ndescribe('grade', () => {\n  it('passes at 40', () => { expect(grade(40)).toBe('Pass'); });\n});",
    "task": "Add scripts for typecheck, lint, format and test to a project, write three typed tests including a type-level assertion, and list the CI steps in order.",
    "questions": [
      {
        "prompt": "Why run tsc --noEmit separately from Vite?",
        "options": [
          "Vite is slow",
          "Vite transpiles without typechecking",
          "tsc formats code",
          "NoEmit runs tests"
        ],
        "answer": 1,
        "why": "Transpilers strip types without checking them."
      },
      {
        "prompt": "ESLint with typescript-eslint mainly catches...",
        "options": [
          "Type mismatches",
          "Suspicious patterns like explicit any and floating promises",
          "Slow networks",
          "Missing CSS"
        ],
        "answer": 1,
        "why": "Lint rules police patterns the compiler allows."
      },
      {
        "prompt": "A floating promise is...",
        "options": [
          "A fast promise",
          "A promise neither awaited nor handled, hiding errors",
          "A typed array",
          "A CSS class"
        ],
        "answer": 1,
        "why": "Unhandled promises swallow failures silently."
      }
    ],
    "terms": [
      "Typecheck",
      "Lint",
      "Formatter",
      "CI",
      "Test runner",
      "Transpile"
    ]
  },
  {
    "id": "typescript-18",
    "courseId": "typescript",
    "module": 18,
    "title": "Capstone project, cheat sheet and interview readiness",
    "outcome": "Build a complete typed grade tracker combining the course, and answer interview questions with precision.",
    "minutes": 65,
    "lesson": "The capstone combines everything: interfaces for data, discriminated unions for state, generics for helpers, utility types for views, guards at the border, strict mode throughout. A grade tracker stores students and scores, computes summaries, and loads data asynchronously with honest failure states. The cheat sheet and interview practice then compress the course into recall you can use under pressure, which is when precision matters most.",
    "example": "type Result<T> = { ok: true; data: T } | { ok: false; error: string };\ninterface Student { id: number; name: string; scores: number[] }",
    "task": "Build the grade tracker across modules: types, store, calculations, async loader with guard, and a summary report. Then answer the practice interview questions aloud, timed, without notes.",
    "questions": [
      {
        "prompt": "The strongest reason to prefer unknown over any at borders is...",
        "options": [
          "Speed",
          "It forces validation before use",
          "Shorter code",
          "Interview fashion"
        ],
        "answer": 1,
        "why": "unknown makes untrusted data prove its shape."
      },
      {
        "prompt": "A discriminated union beats boolean flags because...",
        "options": [
          "Fewer characters",
          "Impossible state combinations become unwritable",
          "It runs faster",
          "Flags are deprecated"
        ],
        "answer": 1,
        "why": "State modelling removes whole bug classes."
      },
      {
        "prompt": "Generics beat any in helpers because...",
        "options": [
          "They preserve input-output type relationships with checking",
          "They are newer",
          "They emit less code",
          "any is illegal"
        ],
        "answer": 0,
        "why": "Relationships stay checked across reuse."
      }
    ],
    "terms": [
      "Capstone",
      "Cheat sheet",
      "Interview",
      "Architecture",
      "Refactor",
      "Recall"
    ]
  }
];

export const TYPESCRIPT_DEEP: Record<string, DeepLesson> = {
  "typescript-1": {
    "prerequisites": [
      "You can write basic JavaScript: variables, functions and console.log.",
      "You have Node.js installed and can run commands in a terminal."
    ],
    "sections": [
      {
        "heading": "The problem: JavaScript finds mistakes late",
        "explanation": "JavaScript accepts a call with the wrong kind of value; the mistake surfaces later as NaN or a crash in front of a user. TypeScript moves discovery earlier: add type labels at important places and the compiler checks every call against them. Predict below: one line is fine, one is not, and the compiler names the exact line.",
        "code": "function total(price: number, quantity: number): number {\n  return price * quantity;\n}\nconsole.log(total(500, 3));\nconsole.log(total('500', 3)); // Error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.",
        "output": "1500 prints for the first call. The second call is a compile error, TS2345, so fix it before running.",
        "checkpoint": "Predict: what error appears if you call total(500) with one argument? Check by trying it."
      },
      {
        "heading": "Install and compile, step by step",
        "explanation": "Install TypeScript per project so teammates share one version. A dev dependency is needed while developing, not shipped to users. npx runs a package command without a global install. Running npx tsc with no file names reads tsconfig.json, the settings file, and compiles what it includes into dist, plain JavaScript Node or a browser runs.",
        "code": "npm init -y\nnpm install --save-dev typescript\nnpx tsc --init\nnpx tsc\nnode dist/index.js",
        "output": "A tsconfig.json appears, then dist/index.js, which Node runs.",
        "checkpoint": "Predict: after compiling, does dist/index.js still contain the word number as a type? Check the file."
      },
      {
        "heading": "tsconfig options you will actually touch",
        "explanation": "tsconfig.json holds quoted keys and values. target chooses the JavaScript version to output, module the import style, strict the strict checks (true from day one), outDir where compiled files go, rootDir where sources live, include what to compile. Never copy a giant config you cannot explain.",
        "code": "{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"module\": \"NodeNext\",\n    \"strict\": true,\n    \"outDir\": \"dist\",\n    \"rootDir\": \"src\"\n  },\n  \"include\": [\"src\"]\n}",
        "output": "A strict project compiling src into dist as modern JavaScript.",
        "checkpoint": "Predict: if rootDir is src but a file sits in the project root, what complains? Check the error wording."
      },
      {
        "heading": "Reading a compiler error like a sentence",
        "explanation": "An error has a code such as TS2322, a plain sentence, and the file and line. Not assignable means a value cannot legally be placed where another type is expected. Read it as: this type does not fit that slot. Fix whichever side is truly wrong, and never silence an error before you can say which.",
        "code": "let level: number = 100;\nlevel = '100'; // Error TS2322: Type 'string' is not assignable to type 'number'.",
        "output": "TS2322 on the second line: text does not fit a number slot.",
        "checkpoint": "Predict: does changing the first line to let level = 100 remove the error? Check, and say why."
      }
    ],
    "workedExamples": [
      {
        "title": "Set up a tiny project from nothing",
        "prompt": "You have an empty folder and Node installed. Get a typed program running.",
        "reasoning": [
          "Initialise the package file so dependencies can be recorded.",
          "Install TypeScript as a dev dependency and create tsconfig.",
          "Write src/index.ts, compile, and run the output with Node."
        ],
        "solution": "npm init -y, install typescript, npx tsc --init, set strict true and outDir dist, write the program, npx tsc, node dist/index.js.",
        "result": "The program prints, and the editor underlines type mistakes as you type.",
        "whyItWorks": "Each step has one job: record, install, configure, compile, run."
      },
      {
        "title": "Spot the mistake: editing the output",
        "prompt": "A student fixes a bug inside dist/index.js, recompiles, and the fix vanishes. Why?",
        "reasoning": [
          "dist is generated output, rebuilt from src on every compile.",
          "Any hand edit there is overwritten.",
          "The source of truth is the .ts file."
        ],
        "solution": "Fix src/index.ts and recompile. Add dist to .gitignore.",
        "result": "The fix survives every compile.",
        "whyItWorks": "Generated files are disposable; source files are the truth."
      },
      {
        "title": "Decode TS2345",
        "prompt": "The compiler says: Argument of type 'boolean' is not assignable to parameter of type 'string'. What do you do?",
        "reasoning": [
          "Find the call and the function signature, meaning its parameter list and types.",
          "Decide whether the caller or the signature is wrong.",
          "Change the wrong side, then recompile."
        ],
        "solution": "If the function truly needs text, pass text. If it should accept true or false, change the parameter type to boolean.",
        "result": "The error clears because both sides now agree.",
        "whyItWorks": "The message already contains both types; your job is deciding which is intended."
      }
    ],
    "guided": [
      {
        "prompt": "Create a project whose greeting function takes a name and a level, both typed, and prints a sentence. Then call it with the arguments swapped and read the error.",
        "hints": [
          "Annotate both parameters and the return type.",
          "Swapping a string and a number should produce two TS2345 errors.",
          "Fix the call, not the function."
        ],
        "solution": "function greet(name: string, level: number): string { return name + ' is in ' + level + ' level'; } Calling greet(100, 'Ada') errors on both arguments; greet('Ada', 100) compiles.",
        "explanation": "Parameter order is part of the contract, and types make a swap visible immediately."
      }
    ],
    "misconceptions": [
      "TypeScript does not make JavaScript faster at runtime; it catches mistakes earlier and documents intent.",
      "Types are removed during compilation, so they cannot check data arriving later from users or servers.",
      "Turning strict off to silence errors removes the protection you installed TypeScript for."
    ],
    "transfer": "In a JavaScript file you wrote, list three places a type label would have caught a real mistake, naming the expected error.",
    "recap": [
      "TypeScript is JavaScript plus checked labels, compiled to plain JavaScript.",
      "Install per project, configure with tsconfig.json, keep strict true.",
      "Compile src to dist and never edit generated output.",
      "Read errors as: this type does not fit that slot, at this line."
    ],
    "practice": [
      {
        "prompt": "What command compiles a project using its tsconfig?",
        "solution": "npx tsc with no file arguments."
      },
      {
        "prompt": "Which folder should you never edit by hand, and why?",
        "solution": "dist, because it is regenerated from source on every compile."
      },
      {
        "prompt": "Predict the error: const age: number = '21'.",
        "solution": "TS2322: Type 'string' is not assignable to type 'number'."
      },
      {
        "prompt": "Why install TypeScript as a dev dependency?",
        "solution": "It is a build-time tool; users run the compiled JavaScript, not the compiler."
      },
      {
        "prompt": "What does strict: true give you?",
        "solution": "The strict check family, including null checks and no implicit any, from the start."
      }
    ]
  },
  "typescript-2": {
    "prerequisites": [
      "Lesson 1 setup done: you can compile a file with npx tsc.",
      "You know JavaScript const and let."
    ],
    "sections": [
      {
        "heading": "Inference reads the first value",
        "explanation": "When you declare a variable with an initial value, the compiler infers, meaning deduces, its type from that value. A let variable widens: let score = 82 gives type number, so later assignments of other numbers are fine. A const never changes, so const score = 82 has the narrower literal type 82, meaning only that exact value. Predict each hover type below before checking in your editor.",
        "code": "let score = 82; // number\nscore = 90;\nconst passMark = 40; // 40, a literal type\nconst courseName = 'CSC 101'; // string",
        "output": "Both assignments compile; passMark can only ever be 40.",
        "checkpoint": "Predict: what is the inferred type of let passed = true? Check by hovering."
      },
      {
        "heading": "Annotate parameters, always",
        "explanation": "A parameter has no initial value for the compiler to read, so without an annotation it has no useful type. Under strict mode, an unannotated parameter is an error: TS7006, Parameter implicitly has an 'any' type. Any is the escape hatch type that disables checking, and implicit means it happened without you writing it. Annotating parameters is therefore not style; it is what makes the function checkable at all.",
        "code": "function area(width: number, height: number) {\n  return width * height;\n}\nconsole.log(area(4, 5));",
        "output": "20, and area('4', 5) would be rejected with TS2345.",
        "checkpoint": "Predict: remove the annotation on width. Which error code appears, and on which word?"
      },
      {
        "heading": "Return types: write them at borders",
        "explanation": "The compiler can infer a return type from return statements, and for small local helpers that is fine. For functions other files import, write the return type. It acts as a promise: if you later edit the body and accidentally return text, the error appears inside your function, where the mistake is, instead of in every caller. A function that returns nothing useful gets void, meaning no value.",
        "code": "function gradeLabel(score: number): string {\n  if (score >= 70) return 'A';\n  if (score >= 40) return 'Pass';\n  return 'Fail';\n}\nfunction announce(message: string): void {\n  console.log(message);\n}",
        "output": "gradeLabel(75) is 'A'; announce prints and returns nothing.",
        "checkpoint": "Predict: change one return to return 70. Which error, and on which line?"
      },
      {
        "heading": "When inference needs help: empty and mixed starts",
        "explanation": "An empty array has nothing to infer from. Locally TypeScript uses an evolving array type that adapts to your pushes, but that magic stops at function borders and exports, so annotate it: const names: string[] = []. The same applies when a variable starts as null but later holds an object: annotate the full union, a type allowing several options, such as string | null. Without help the compiler locks onto the first value and rejects the later, correct assignment. The annotation states your intention before the first value can mislead it.",
        "code": "const names: string[] = [];\nnames.push('Ada');\nlet selected: string | null = null;\nselected = 'CSC 101';\nconsole.log(names.length, selected);",
        "output": "1 CSC 101, with no errors.",
        "checkpoint": "Predict: delete the string[] annotation. Does push still compile locally, and why annotate anyway?"
      }
    ],
    "workedExamples": [
      {
        "title": "Clean up an over-annotated file",
        "prompt": "Every local variable has an annotation. Which ones can go?",
        "reasoning": [
          "Keep annotations where the value is not visible nearby.",
          "Remove them where the initial value already says the type.",
          "Keep all parameter and exported return annotations."
        ],
        "solution": "const count: number = items.length becomes const count = items.length. Parameters and public return types stay annotated.",
        "result": "Shorter code, same checking.",
        "whyItWorks": "Inference already knows what the annotation repeats."
      },
      {
        "title": "Spot the mistake: the locked null",
        "prompt": "let user = null; later user = { name: 'Ada' } errors. Why?",
        "reasoning": [
          "Inference saw only null, so the type is null.",
          "An object is not assignable to null: TS2322.",
          "The intention was wider than the first value."
        ],
        "solution": "Annotate the intention: let user: { name: string } | null = null; then the assignment compiles.",
        "result": "Both states, empty and filled, are now legal.",
        "whyItWorks": "Annotate when the first value is narrower than the real plan."
      },
      {
        "title": "Predict the widening",
        "prompt": "What are the types of let a = 'x' and const b = 'x'?",
        "reasoning": [
          "let can change, so it widens to string.",
          "const cannot, so it stays the literal 'x'.",
          "This matters later for union types."
        ],
        "solution": "a is string; b is 'x'. Assigning a = 'y' compiles; b can never be reassigned at all.",
        "result": "Two different types from similar-looking lines.",
        "whyItWorks": "Widening follows whether the value can change."
      }
    ],
    "guided": [
      {
        "prompt": "Write a function that takes a price and a discount percent and returns the final price. Annotate the borders, leave locals inferred, then call it with a string to see the error.",
        "hints": [
          "Parameters and return type get number annotations.",
          "The local saving variable needs no annotation.",
          "A string argument should raise TS2345."
        ],
        "solution": "function finalPrice(price: number, percent: number): number { const saving = price * percent / 100; return price - saving; }",
        "explanation": "Callers are checked, and the body stays clean."
      }
    ],
    "misconceptions": [
      "Annotating every variable is not safer; it repeats inference and hides the annotations that matter.",
      "Inference is not guessing. It follows fixed rules from the values you wrote.",
      "Removing a parameter annotation does not make the function flexible; under strict mode it is an error."
    ],
    "transfer": "Open any TypeScript file from a tutorial. Mark each annotation as border or middle, and predict which deletions would cause errors before testing one.",
    "recap": [
      "Inference deduces types from initial values; let widens, const keeps literals.",
      "Always annotate parameters; strict mode rejects implicit any with TS7006.",
      "Annotate return types on functions other code imports.",
      "Annotate empty arrays and null-first variables with your full intention."
    ],
    "practice": [
      {
        "prompt": "Predict the type: let city = 'Akure'.",
        "solution": "string, because let widens the literal."
      },
      {
        "prompt": "Predict the type: const city = 'Akure'.",
        "solution": "The literal type 'Akure'."
      },
      {
        "prompt": "What error does an unannotated parameter raise under strict mode?",
        "solution": "TS7006: Parameter implicitly has an 'any' type."
      },
      {
        "prompt": "Why annotate an empty array?",
        "solution": "No element exists to infer from; evolving inference helps locally but not across borders, so state the element type."
      },
      {
        "prompt": "When is a void return type correct?",
        "solution": "When the function does a job, like printing, and returns no useful value."
      }
    ]
  },
  "typescript-3": {
    "prerequisites": [
      "You can annotate variables and functions from lesson 2.",
      "You know JavaScript arrays and push."
    ],
    "sections": [
      {
        "heading": "The primitives, honestly",
        "explanation": "string, number and boolean cover most values. Note the lowercase spelling: String with a capital is a wrapper object type you should not use. null means deliberately empty, a value you chose. undefined means not set yet, such as a missing property. bigint holds very large whole numbers and symbol creates unique labels; you will meet them rarely, but recognise the names. Predict which lines below compile.",
        "code": "const name: string = 'Ada';\nconst cgpa: number = 4.62;\nconst enrolled: boolean = true;\nconst nickname: string | null = null;\nconsole.log(name, cgpa, enrolled, nickname);",
        "output": "Ada 4.62 true null",
        "checkpoint": "Predict: is const age: number = '21' an error even though JavaScript would convert it? Check."
      },
      {
        "heading": "Arrays: one element type, checked everywhere",
        "explanation": "number[] means an array whose every element is a number. The alternative spelling Array<number> means the same thing. Because the element type is known, methods are checked too: push rejects text, and reading an element gives you a number you can calculate with. Readonly arrays, written readonly number[], forbid push and index assignment, which protects data you only meant to display.",
        "code": "const scores: number[] = [70, 82, 91];\nscores.push(64);\nconst total = scores.reduce((sum, s) => sum + s, 0);\nconst frozen: readonly string[] = ['CSC 101'];\nconsole.log(total, frozen[0]);",
        "output": "307 CSC 101. frozen.push would be an error: push does not exist on a readonly array.",
        "checkpoint": "Predict: what type does scores[0] have with noUncheckedIndexedAccess on? Check by hovering."
      },
      {
        "heading": "Tuples: fixed positions, fixed meanings",
        "explanation": "A tuple is an array with a contract: exactly this many items, in this order, with these types. Coordinates, a name-and-score pair, and the two values React hooks return are tuples. Labels make tuples readable: [latitude: number, longitude: number]. A tuple is not a general list; adding a third item to a pair is an error, and swapping positions is caught because each position has its own type.",
        "code": "const pair: [name: string, score: number] = ['Ada', 82];\nconst [studentName, studentScore] = pair;\nconsole.log(studentName, studentScore + 1);",
        "output": "Ada 83. Writing [82, 'Ada'] instead would raise TS2322 on both positions.",
        "checkpoint": "Predict: does pair.push('extra') compile? Check, and think about whether it should."
      },
      {
        "heading": "Enums and the union alternative",
        "explanation": "An enum names a fixed set of choices, such as levels or statuses, and generates a real object at runtime. String enums store readable values, which helps in logs and databases. Many modern codebases prefer a union of string literals, such as 'pending' | 'paid', because it needs no generated object and prints plainly. Know both: enums in older and generated code, literal unions in new hand-written code. Either beats a bare string that accepts any typo.",
        "code": "enum Status { Pending = 'PENDING', Paid = 'PAID' }\ntype PaymentState = 'pending' | 'paid';\nconst a: Status = Status.Paid;\nconst b: PaymentState = 'paid';\nconsole.log(a, b);",
        "output": "PAID paid. Assigning 'payed' to b would be TS2322.",
        "checkpoint": "Predict: what does Status.Pending print, and what would a numeric enum print instead?"
      }
    ],
    "workedExamples": [
      {
        "title": "Choose shapes for a course record",
        "prompt": "Model code, units, topics and a start date pair.",
        "reasoning": [
          "Code is text, units is a number: primitives.",
          "Topics are many strings: string[].",
          "A fixed day-and-month pair is a tuple."
        ],
        "solution": "code: string, units: number, topics: string[], starts: [day: number, month: number].",
        "result": "Each field rejects wrong values at compile time.",
        "whyItWorks": "Narrowest honest shape per field."
      },
      {
        "title": "Spot the mistake: the helpful conversion",
        "prompt": "scores.push('90') was expected to convert text to a number. It errors instead.",
        "reasoning": [
          "TypeScript never converts values for you.",
          "The array promises number elements only.",
          "Convert explicitly with Number('90') if text input is expected."
        ],
        "solution": "scores.push(Number('90')) compiles and states the conversion openly.",
        "result": "The value stored is the number 90.",
        "whyItWorks": "Explicit conversion beats silent surprises."
      },
      {
        "title": "Enum or union for order state?",
        "prompt": "A new API returns 'pending', 'shipped' or 'delivered'. Pick a representation.",
        "reasoning": [
          "The values arrive as plain strings from JSON.",
          "A literal union matches them exactly with no runtime object.",
          "An enum would need mapping from string to member."
        ],
        "solution": "type OrderState = 'pending' | 'shipped' | 'delivered';",
        "result": "Typos are caught and values print as themselves.",
        "whyItWorks": "Match the representation to how data actually arrives."
      }
    ],
    "guided": [
      {
        "prompt": "Build a typed shopping list: an array of item names, a tuple for one item with its price, and a union type for payment method. Try one wrong assignment for each.",
        "hints": [
          "Items: string[]. Item and price: [string, number].",
          "Payment: 'cash' | 'transfer' | 'card'.",
          "Each wrong assignment should name the expected type."
        ],
        "solution": "const items: string[] = ['rice']; const priced: [string, number] = ['rice', 1500]; type Pay = 'cash' | 'transfer' | 'card';",
        "explanation": "Three shapes, each checked differently."
      }
    ],
    "misconceptions": [
      "number covers integers and decimals; there is no separate int or float type.",
      "A tuple is not just an array with mixed types; count and order are part of the contract.",
      "Enums are not the only way to model fixed choices, and often not the simplest."
    ],
    "transfer": "Look at a form you use. Classify each field as primitive, array, tuple or fixed choice, and justify the two hardest calls.",
    "recap": [
      "Primitives: string, number, boolean, null, undefined, rarely bigint and symbol.",
      "Arrays check every element; readonly arrays forbid mutation.",
      "Tuples fix count, order and per-position types, with optional labels.",
      "Literal unions usually beat enums for hand-written string choices."
    ],
    "practice": [
      {
        "prompt": "Write the type of a list of course codes.",
        "solution": "string[] (or Array<string>)."
      },
      {
        "prompt": "Predict the error: const p: [number, number] = [1, 2, 3].",
        "solution": "TS2322: source has 3 elements but target allows only 2."
      },
      {
        "prompt": "Why prefer 'paid' | 'pending' over a string enum here?",
        "solution": "No runtime object, values match JSON exactly, typos still caught."
      },
      {
        "prompt": "What does readonly string[] forbid?",
        "solution": "push, pop, index assignment and other mutating methods."
      },
      {
        "prompt": "null versus undefined in one sentence?",
        "solution": "null is deliberately empty; undefined means not set yet."
      }
    ]
  },
  "typescript-4": {
    "prerequisites": [
      "Primitives, arrays and tuples from lesson 3.",
      "You can write if statements and ternary expressions."
    ],
    "sections": [
      {
        "heading": "Unions say: one of these, exactly",
        "explanation": "A union lists every legal shape and forbids the rest. string | null models a possibly absent value: an optional email, a search with no result. The compiler forces you to handle null before using string methods, turning a shipped crash into an editing-time error. Predict the error if the null check below is deleted.",
        "code": "function greet(name: string | null): string {\n  if (name === null) return 'Hello, guest';\n  return 'Hello, ' + name.toUpperCase();\n}\nconsole.log(greet(null), greet('ada'));",
        "output": "Hello, guest Hello, ADA",
        "checkpoint": "Predict: delete the null check. Which error code names the possible null?"
      },
      {
        "heading": "typeof and truthiness narrowing",
        "explanation": "typeof value === 'number' narrows a union to number inside the branch; the else branch keeps the remaining members. Truthiness checks narrow too: if (value) removes null, undefined and empty string, which is sometimes more than you intended, since empty string may be a valid answer. Prefer explicit checks, value !== null, when empty values matter. The in operator narrows objects by property presence, and instanceof narrows class instances.",
        "code": "function describe(value: string | number): string {\n  if (typeof value === 'number') return value.toFixed(2);\n  return value.trim().toUpperCase();\n}\nconsole.log(describe(3.14159), describe('  csc 101 '));",
        "output": "3.14 CSC 101",
        "checkpoint": "Predict: in the else branch, why is value known to be string without another check?"
      },
      {
        "heading": "Discriminated unions model states honestly",
        "explanation": "A discriminated union gives each state its own shape, tied by a shared literal property, the discriminant. Loading has no data, success has data, error has a message. Impossible combinations cannot be written, unlike three boolean flags allowing eight mostly nonsense combinations. Checking the discriminant narrows to one shape.",
        "code": "type LoadState =\n  | { status: 'loading' }\n  | { status: 'ready'; courses: string[] }\n  | { status: 'failed'; message: string };\nfunction render(state: LoadState): string {\n  if (state.status === 'ready') return state.courses.join(', ');\n  if (state.status === 'failed') return 'Error: ' + state.message;\n  return 'Loading...';\n}\nconsole.log(render({ status: 'ready', courses: ['CSC 101'] }));",
        "output": "CSC 101",
        "checkpoint": "Predict: what error appears if you read state.courses before checking status?"
      },
      {
        "heading": "Exhaustiveness: let never catch forgotten cases",
        "explanation": "When every union member is handled, the leftover type is never, the type with no values. Assigning the leftover to a never variable proves completeness: if someone later adds a fourth state, that line errors and points at the switch you must update. This turns a silent runtime surprise into a compile error at the exact place needing attention. Use it in switches over discriminated unions that must stay complete.",
        "code": "type Shape = { kind: 'circle'; radius: number } | { kind: 'square'; side: number };\nfunction area(shape: Shape): number {\n  switch (shape.kind) {\n    case 'circle': return Math.PI * shape.radius ** 2;\n    case 'square': return shape.side ** 2;\n    default: {\n      const exhaustive: never = shape;\n      return exhaustive;\n    }\n  }\n}\nconsole.log(area({ kind: 'square', side: 3 }));",
        "output": "9",
        "checkpoint": "Predict: add a triangle member to Shape. Which line errors first, and why is that good?"
      }
    ],
    "workedExamples": [
      {
        "title": "Format an ID that may be text or number",
        "prompt": "IDs arrive as string or number; display them padded.",
        "reasoning": [
          "Narrow with typeof before using number methods.",
          "Convert numbers to text, then pad.",
          "Return one string type from every branch."
        ],
        "solution": "function formatId(id: string | number): string { const text = typeof id === 'number' ? String(id) : id; return text.padStart(6, '0'); }",
        "result": "formatId(42) gives 000042 and formatId('42') matches.",
        "whyItWorks": "Narrow first, then use the proven type freely."
      },
      {
        "title": "Spot the mistake: flags instead of states",
        "prompt": "isLoading, hasError and data flags allow loading plus error plus data together.",
        "reasoning": [
          "Three booleans give eight combinations.",
          "Only three combinations are real states.",
          "A discriminated union allows exactly those three."
        ],
        "solution": "Replace the flags with a status discriminant: loading, ready with data, failed with message.",
        "result": "Impossible screens become unwritable.",
        "whyItWorks": "Model states so illegal combinations cannot be represented."
      },
      {
        "title": "Narrow with the in operator",
        "prompt": "Two object shapes, only one has a discount property.",
        "reasoning": [
          "Check 'discount' in item to narrow.",
          "Inside the branch the property is known to exist.",
          "Outside it, reading discount would error TS2339."
        ],
        "solution": "function price(item: { price: number } | { price: number; discount: number }): number { return 'discount' in item ? item.price - item.discount : item.price; }",
        "result": "Both shapes price correctly with no assertions.",
        "whyItWorks": "Property presence is a check the compiler understands."
      }
    ],
    "guided": [
      {
        "prompt": "Model a payment as a discriminated union: pending, paid with a receipt number, failed with a reason. Write a function returning a message for each, with a never exhaustiveness check.",
        "hints": [
          "Give each member a status literal.",
          "Only paid carries receipt; only failed carries reason.",
          "End the switch with a never assignment."
        ],
        "solution": "type Payment = { status: 'pending' } | { status: 'paid'; receipt: string } | { status: 'failed'; reason: string };",
        "explanation": "Adding a fourth state later breaks the never line until handled."
      }
    ],
    "misconceptions": [
      "A union does not convert values; string | number stays whichever it was until you convert it.",
      "Checking truthiness also removes empty string and zero, which may be valid values.",
      "Assertions with as do not narrow by proof; they silence the compiler without a check."
    ],
    "transfer": "Redesign three boolean flags from code you know as a discriminated union; list the impossible combinations deleted.",
    "recap": [
      "Unions list every legal shape; literals pin exact values.",
      "Narrow with typeof, equality, in, instanceof or a discriminant check.",
      "Discriminated unions make impossible states unwritable.",
      "A never assignment proves a switch handles every member."
    ],
    "practice": [
      {
        "prompt": "Narrow string | null to string in one line.",
        "solution": "if (value === null) return fallback; after that value is string."
      },
      {
        "prompt": "What is a discriminant?",
        "solution": "A shared property with literal values that identifies each union member."
      },
      {
        "prompt": "Predict the error reading .toFixed on string | number.",
        "solution": "TS2339: Property 'toFixed' does not exist on type 'string | number'."
      },
      {
        "prompt": "Why is a never check useful when a union grows?",
        "solution": "The leftover is no longer never, so that line errors and locates the update."
      },
      {
        "prompt": "When is if (value) a risky narrowing?",
        "solution": "When empty string or zero is a valid value it would wrongly exclude."
      }
    ]
  },
  "typescript-5": {
    "prerequisites": [
      "Unions and narrowing from lesson 4.",
      "You can create and read JavaScript objects."
    ],
    "sections": [
      {
        "heading": "Interfaces describe object contracts",
        "explanation": "An interface is a named contract: any object with these properties satisfies it. This is structural typing: compatibility depends on shape, not origin or class. A function accepting a Student accepts any rightly shaped object, keeping code flexible and testable.",
        "code": "interface Student {\n  id: number;\n  name: string;\n  level: number;\n}\nfunction label(student: Student): string {\n  return student.name + ' (' + student.level + ' level)';\n}\nconsole.log(label({ id: 1, name: 'Ada', level: 100 }));",
        "output": "Ada (100 level)",
        "checkpoint": "Predict: pass { id: 1, name: 'Ada' } without level. Which error code and message?"
      },
      {
        "heading": "Optional and readonly properties",
        "explanation": "An optional property may be absent, so reading it gives string | undefined and you must handle the absent case, often with the ?? operator, which supplies a fallback for null or undefined. Readonly forbids reassignment after creation, protecting identity fields like a matriculation number. Readonly is shallow: it stops replacing a nested object, not editing inside it. Both modifiers state intentions the compiler then enforces everywhere.",
        "code": "interface Profile {\n  readonly matric: string;\n  nickname?: string;\n}\nconst profile: Profile = { matric: 'CSC/2026/001' };\nconsole.log(profile.nickname ?? 'No nickname');",
        "output": "No nickname. Assigning profile.matric a new value would error: it is read-only.",
        "checkpoint": "Predict: what type does profile.nickname have, exactly? Check by hovering."
      },
      {
        "heading": "Type aliases name anything",
        "explanation": "A type alias gives a name to any type: a union, a tuple, a function signature, or an object shape. Use aliases for unions and combinations, interfaces for object shapes you may extend, and stay consistent within a project. Interfaces can be reopened by declaring them again, which libraries use to add properties; aliases cannot. For everyday application code the practical difference is small, and either is checked the same way.",
        "code": "type Id = string | number;\ntype Point = [x: number, y: number];\ntype Formatter = (value: number) => string;\nconst id: Id = 42;\nconst point: Point = [6.5, 3.4];\nconst format: Formatter = (value) => value.toFixed(2);\nconsole.log(id, point[0], format(3.14159));",
        "output": "42 6.5 3.14",
        "checkpoint": "Predict: why does the formatter parameter need no annotation here?"
      },
      {
        "heading": "Extension, intersection and excess properties",
        "explanation": "Interfaces extend other interfaces, inheriting their properties. Intersection types, written with &, combine shapes into one that must satisfy both. One sharp edge: object literals get excess property checks, so a typo like emial in a literal is caught as TS2353, Object literal may only specify known properties. Passing through a variable skips that check, which is why literals are checked more strictly: typos usually happen in literals.",
        "code": "interface Person { name: string }\ninterface Lecturer extends Person { staffId: string }\ntype Named = { name: string };\ntype WithId = Named & { id: number };\nconst lecturer: Lecturer = { name: 'Dr Bello', staffId: 'STF-9' };\nconst course: WithId = { name: 'CSC 101', id: 101 };\nconsole.log(lecturer.name, course.id);",
        "output": "Dr Bello 101",
        "checkpoint": "Predict: add emial: 'a@b.c' to a Student literal. Which error appears?"
      }
    ],
    "workedExamples": [
      {
        "title": "Model a course and its lecturer",
        "prompt": "A course has a code, title, units and a lecturer object.",
        "reasoning": [
          "Define Lecturer first, then Course referencing it.",
          "Nest the interface instead of flattening fields.",
          "Create one valid object to prove the shapes fit."
        ],
        "solution": "interface Lecturer { name: string; staffId: string } interface Course { code: string; title: string; units: number; lecturer: Lecturer }",
        "result": "A course literal missing lecturer.staffId errors at that exact spot.",
        "whyItWorks": "Nested named shapes keep errors precise and reusable."
      },
      {
        "title": "Spot the mistake: optional treated as present",
        "prompt": "profile.nickname.toUpperCase() errors with possibly undefined.",
        "reasoning": [
          "Optional means the value may be absent.",
          "The type is string | undefined, TS18048 when used directly.",
          "Supply a fallback or check first."
        ],
        "solution": "Use (profile.nickname ?? '').toUpperCase() or an if check before the call.",
        "result": "No crash when nickname is absent.",
        "whyItWorks": "The compiler forces the absent case into the open."
      },
      {
        "title": "Interface or alias for a status?",
        "prompt": "Choose for 'pending' | 'paid' and for a User object.",
        "reasoning": [
          "A union of literals is not an object shape.",
          "User is an object shape other code may extend.",
          "Match the tool to the shape."
        ],
        "solution": "type Status = 'pending' | 'paid'; interface User { id: number; name: string }",
        "result": "Both compile and check identically where they overlap.",
        "whyItWorks": "Aliases for combinations, interfaces for object contracts."
      }
    ],
    "guided": [
      {
        "prompt": "Define a Hostel interface with a readonly id, name, price, optional photo, and a rooms array of a Room interface. Create two hostels, one without a photo, and a function that prints a summary handling the missing photo.",
        "hints": [
          "Room needs its own interface with capacity and occupied.",
          "Photo reading needs a ?? fallback.",
          "Try reassigning the readonly id and read the error."
        ],
        "solution": "interface Room { capacity: number; occupied: number } interface Hostel { readonly id: number; name: string; price: number; photo?: string; rooms: Room[] }",
        "explanation": "Summaries print for both hostels; the id cannot be reassigned."
      }
    ],
    "misconceptions": [
      "Interfaces do not exist at runtime; you cannot check instanceof Student.",
      "Optional does not mean nullable: absent and null are different unless you write string | null.",
      "Readonly is compile-time only and shallow; it does not freeze the object."
    ],
    "transfer": "Write interfaces for a JSON response you know, justifying optional and readonly fields.",
    "recap": [
      "Interfaces name object shapes; aliases name any type.",
      "Structural typing: shape decides compatibility, not origin.",
      "Optional reads as T | undefined; handle the absent case.",
      "Excess property checks catch typos in object literals with TS2353."
    ],
    "practice": [
      {
        "prompt": "Predict the error: a Student literal missing name.",
        "solution": "TS2741: Property 'name' is missing in type ... but required in type 'Student'."
      },
      {
        "prompt": "How do you read an optional email safely?",
        "solution": "Use a fallback such as student.email ?? 'No email', or check first."
      },
      {
        "prompt": "Extend Person with a student level.",
        "solution": "interface Student extends Person { level: number }"
      },
      {
        "prompt": "Combine Named and WithId without extends.",
        "solution": "type Both = Named & { id: number }; an intersection."
      },
      {
        "prompt": "Why can you not use instanceof with an interface?",
        "solution": "Interfaces are erased at compile time; nothing exists at runtime to test."
      }
    ]
  },
  "typescript-6": {
    "prerequisites": [
      "Interfaces and aliases from lesson 5.",
      "You can pass a function as an argument in JavaScript."
    ],
    "sections": [
      {
        "heading": "Optional and default parameters",
        "explanation": "An optional parameter, marked with ?, may be omitted and reads as T | undefined inside. A default parameter supplies a value when the argument is omitted or undefined, so inside the function it is always present. Prefer defaults when a sensible fallback exists; the body stays simpler. Required parameters must come before optional ones, because callers fill arguments left to right. Predict both outputs below.",
        "code": "function greet(name: string, title = 'Student'): string {\n  return title + ' ' + name;\n}\nfunction label(name: string, level?: number): string {\n  return level === undefined ? name : name + ' (' + level + ')';\n}\nconsole.log(greet('Ada'), label('Ada'), label('Ada', 100));",
        "output": "Student Ada Ada Ada (100)",
        "checkpoint": "Predict: call greet() with no name. Which error code counts the arguments?"
      },
      {
        "heading": "Rest parameters and array arguments",
        "explanation": "A rest parameter gathers any number of trailing arguments into a typed array. Use it when callers naturally list values, such as sum(1, 2, 3). When callers already hold an array, accept number[] instead and let them pass it directly. Spreading an array into a rest call works with ...scores. The element type is checked either way, so a stray string in the list is caught at the call site.",
        "code": "function average(...values: number[]): number {\n  if (values.length === 0) return 0;\n  return values.reduce((a, b) => a + b, 0) / values.length;\n}\nconst scores = [70, 80, 90];\nconsole.log(average(...scores), average(50, 100));",
        "output": "80 75",
        "checkpoint": "Predict: what does average() return here, and why did we guard the empty case?"
      },
      {
        "heading": "Callbacks: typing functions you receive",
        "explanation": "A callback is a function passed as an argument, to be called later. Its type is written like an arrow: (score: number) => boolean. Typing callbacks means the compiler checks the function you pass and infers its parameter types, so you write short lambdas without annotations. This is how array methods like filter and map know your element type. A callback returning void may still return a value that callers ignore.",
        "code": "function keepPassing(scores: number[], test: (score: number) => boolean): number[] {\n  return scores.filter(test);\n}\nconst passed = keepPassing([35, 55, 80], (score) => score >= 40);\nconsole.log(passed.join(', '));",
        "output": "55, 80",
        "checkpoint": "Predict: pass (score: string) => true as the callback. What complains?"
      },
      {
        "heading": "Overloads: several call shapes, one body",
        "explanation": "Sometimes the return type depends on the input type: format a Date one way and a string another, each returning a known type. Overloads list the legal call shapes first; the implementation signature follows and is not directly callable. Inside, you narrow the union of inputs. Reach for overloads only when a union parameter plus union return would lose precision callers need; otherwise the simpler union wins.",
        "code": "function display(value: string): string;\nfunction display(value: number): string;\nfunction display(value: string | number): string {\n  return typeof value === 'number' ? value.toFixed(2) : value.trim();\n}\nconsole.log(display(3.14159), display('  csc  '));",
        "output": "3.14 csc",
        "checkpoint": "Predict: call display(true). Which error says no overload matches?"
      }
    ],
    "workedExamples": [
      {
        "title": "Price with a default discount",
        "prompt": "Calculate a final price; discount defaults to zero.",
        "reasoning": [
          "Default parameter for the discount.",
          "Return type number, stated once.",
          "Call with one and with two arguments."
        ],
        "solution": "function finalPrice(price: number, discountPercent = 0): number { return price * (1 - discountPercent / 100); }",
        "result": "finalPrice(1000) is 1000; finalPrice(1000, 10) is 900.",
        "whyItWorks": "Defaults keep simple calls simple."
      },
      {
        "title": "Spot the mistake: optional before required",
        "prompt": "function f(level?: number, name: string) fails to compile.",
        "reasoning": [
          "Required parameters cannot follow optional ones: TS1016.",
          "Callers fill left to right, so omission would be ambiguous.",
          "Reorder, or use an options object."
        ],
        "solution": "function f(name: string, level?: number) compiles; for many options, accept one typed object instead.",
        "result": "Calls are unambiguous again.",
        "whyItWorks": "Parameter order is part of the contract."
      },
      {
        "title": "Options object for many settings",
        "prompt": "A report function needs title, format, includeTotals and sort order.",
        "reasoning": [
          "Four positional parameters are easy to swap.",
          "One options object names each setting at the call site.",
          "Optional properties carry the defaults."
        ],
        "solution": "interface ReportOptions { title: string; format?: 'pdf' | 'csv'; includeTotals?: boolean } function report(options: ReportOptions): string { return options.title; }",
        "result": "Calls read like labelled forms and cannot swap booleans silently.",
        "whyItWorks": "Named options beat long positional lists."
      }
    ],
    "guided": [
      {
        "prompt": "Write a function that takes a student name, a rest list of scores, and an optional pass mark defaulting to 40, returning a summary string. Call it three ways.",
        "hints": [
          "Rest parameter must come last.",
          "Default pass mark inside, not optional-plus-check.",
          "Summary includes average and pass or fail."
        ],
        "solution": "function summary(name: string, passMark = 40, ...scores: number[]) cannot work: rest must be last, so put passMark in an options object or before scores with a required value. A clean shape: summary(name: string, scores: number[], passMark = 40).",
        "explanation": "Three calls compile; a string score is rejected."
      }
    ],
    "misconceptions": [
      "Optional parameters are not the same as parameters that accept null; omitted and null differ.",
      "Overloads do not create several runtime functions; there is still one implementation.",
      "A void callback type does not forbid returning a value; it means callers ignore it."
    ],
    "transfer": "Review a function with four or more parameters in code you know. Redesign it with an options object and list which call-site mistakes disappear.",
    "recap": [
      "Defaults beat optional-plus-check when a fallback exists.",
      "Rest parameters gather trailing arguments into a typed array.",
      "Callback types check passed functions and infer their parameters.",
      "Overloads list call shapes; use them only for dependent return types."
    ],
    "practice": [
      {
        "prompt": "Predict the error calling greet() when name is required.",
        "solution": "TS2554: Expected 1-2 arguments, but got 0."
      },
      {
        "prompt": "Write a rest parameter collecting course codes.",
        "solution": "...codes: string[]"
      },
      {
        "prompt": "Type a callback that takes a number and returns text.",
        "solution": "(value: number) => string"
      },
      {
        "prompt": "Why must required parameters come first?",
        "solution": "Arguments fill left to right; a required one after an optional would be ambiguous. TS1016."
      },
      {
        "prompt": "When is an overload worth it?",
        "solution": "When the return type depends on the argument type and callers need that precision."
      }
    ]
  },
  "typescript-7": {
    "prerequisites": [
      "Functions and callbacks from lesson 6.",
      "Arrays and interfaces from lessons 3 and 5."
    ],
    "sections": [
      {
        "heading": "The placeholder idea",
        "explanation": "Read first<T>(items: T[]): T | undefined as: for some type T, given an array of T, return a T or undefined. At a call with numbers, T is number everywhere in that call; with strings, T is string. The compiler infers T from your argument, so you rarely write it. The undefined covers the empty array, honestly. Predict both result types below before hovering.",
        "code": "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\nconst score = first([70, 82]);\nconst code = first(['CSC 101', 'MTH 101']);\nconsole.log(score, code);",
        "output": "70 CSC 101, typed number | undefined and string | undefined.",
        "checkpoint": "Predict: what is first([]) typed as, and why is inference stuck there?"
      },
      {
        "heading": "Constraints: T must have what you use",
        "explanation": "Inside a generic function you may only use properties every T is guaranteed to have. A constraint states that guarantee: T extends { length: number } allows strings, arrays and anything with a numeric length, and forbids plain numbers. The error for a bad call names the constraint, which tells the caller exactly what shape is required. Constraints are how generics stay both flexible and honest.",
        "code": "function longest<T extends { length: number }>(a: T, b: T): T {\n  return a.length >= b.length ? a : b;\n}\nconsole.log(longest('CSC 101', 'MTH'), longest([1, 2, 3], [4]));",
        "output": "CSC 101 and [1, 2, 3]. longest(10, 20) would error: number has no length.",
        "checkpoint": "Predict: does longest('abc', [1, 2]) compile? Think about what T would be."
      },
      {
        "heading": "Generic interfaces and type aliases",
        "explanation": "Data containers are generic too. A Box<T> holds a value of type T; a Result<T> wraps success data or an error message, reusing the discriminated union from lesson 4. Writing the container once means every use is checked with its own T. API responses, caches and queues all follow this pattern: fixed structure, variable payload. Name type parameters meaningfully when there are several, such as TKey and TValue.",
        "code": "type Result<T> = { ok: true; data: T } | { ok: false; error: string };\ninterface Box<T> { value: T }\nconst scoreResult: Result<number> = { ok: true, data: 82 };\nconst nameBox: Box<string> = { value: 'Ada' };\nconsole.log(scoreResult.ok ? scoreResult.data : 'failed', nameBox.value);",
        "output": "82 Ada",
        "checkpoint": "Predict: assign data: '82' to Result<number>. Which error appears?"
      },
      {
        "heading": "keyof and indexed access: safe property picking",
        "explanation": "keyof T is the union of T's property names. Combining it with a second type parameter lets a getProperty function accept only real keys and return the exact property type, instead of any. This is the pattern behind typed configuration readers and form helpers. It looks advanced, but it is only the placeholder idea applied twice: T for the object, K for one of its keys.",
        "code": "function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst student = { name: 'Ada', level: 100 };\nconsole.log(getProperty(student, 'name'), getProperty(student, 'level') + 100);",
        "output": "Ada 200. getProperty(student, 'age') errors: age is not a key of the object.",
        "checkpoint": "Predict: what type does getProperty(student, 'level') return, and how do you know?"
      }
    ],
    "workedExamples": [
      {
        "title": "A generic pair function",
        "prompt": "Return two values as a tuple, preserving both types.",
        "reasoning": [
          "Two type parameters, A and B.",
          "Return type [A, B], a tuple.",
          "Inference fills both from the arguments."
        ],
        "solution": "function pair<A, B>(first: A, second: B): [A, B] { return [first, second]; }",
        "result": "pair('Ada', 82) is [string, number], checked per position.",
        "whyItWorks": "Each placeholder tracks one relationship."
      },
      {
        "title": "Spot the mistake: any in a reusable helper",
        "prompt": "function first(items: any[]): any compiles but callers get no checking.",
        "reasoning": [
          "any accepts everything and returns anything.",
          "A typo downstream, like calling toFixed on a string result, passes silently.",
          "The generic version catches it at the call."
        ],
        "solution": "Rewrite as first<T>(items: T[]): T | undefined and let inference work.",
        "result": "Wrong uses error immediately, with the real types named.",
        "whyItWorks": "Generics are the safe form of reuse."
      },
      {
        "title": "Constrain to identifiable records",
        "prompt": "A findById helper needs items with a numeric id.",
        "reasoning": [
          "Constraint: T extends { id: number }.",
          "Return T | undefined for the not-found case.",
          "Callers keep their full record type."
        ],
        "solution": "function findById<T extends { id: number }>(items: T[], id: number): T | undefined { return items.find((item) => item.id === id); }",
        "result": "Finding a student returns the whole Student type, not a stripped shape.",
        "whyItWorks": "Constraints state the minimum shape and preserve the rest."
      }
    ],
    "guided": [
      {
        "prompt": "Write a generic wrap function returning a Box, a generic mapNames style helper is not needed: instead write last<T> and a constrained shout function for values with a name string property. Test each with two types.",
        "hints": [
          "last mirrors first, returning T | undefined.",
          "shout constrains T extends { name: string } and returns the uppercased name.",
          "A number argument to shout must error."
        ],
        "solution": "function last<T>(items: T[]): T | undefined { return items[items.length - 1]; } function shout<T extends { name: string }>(item: T): string { return item.name.toUpperCase(); }",
        "explanation": "Both helpers check correctly across types."
      }
    ],
    "misconceptions": [
      "Generics do not exist at runtime; T is erased like every other type.",
      "You rarely write the type argument explicitly; inference from arguments is the norm.",
      "A generic with no relationship between input and output is usually just any in disguise."
    ],
    "transfer": "Find a helper in code you know that uses any. Rewrite it generically and list one caller mistake the new version catches.",
    "recap": [
      "T is a placeholder filled per use, usually by inference.",
      "Constraints, written with extends, state what T must provide.",
      "Generic containers like Result<T> fix structure and vary payload.",
      "keyof plus indexed access makes property picking type-safe."
    ],
    "practice": [
      {
        "prompt": "Write the signature of a generic identity function.",
        "solution": "function identity<T>(value: T): T"
      },
      {
        "prompt": "Predict the type of first(['a', 'b']).",
        "solution": "string | undefined"
      },
      {
        "prompt": "Why constrain T extends { length: number }?",
        "solution": "So the body may legally read .length, and bad calls error clearly."
      },
      {
        "prompt": "What does keyof Student produce?",
        "solution": "The union of Student property names as literal types."
      },
      {
        "prompt": "When should you write the type argument explicitly?",
        "solution": "When inference has nothing to read, such as an empty array or a fetch result."
      }
    ]
  },
  "typescript-8": {
    "prerequisites": [
      "Interfaces, aliases and generics from lessons 5 and 7.",
      "You understand optional and readonly modifiers."
    ],
    "sections": [
      {
        "heading": "Partial, Required and Readonly adjust modifiers",
        "explanation": "Partial<T> makes every property optional: the shape of an update where any subset may change. Required<T> removes optionality when a later stage guarantees completeness. Readonly<T> makes every property readonly, for snapshots that must not be edited. These are shallow transforms: nested objects keep their own modifiers. Predict which assignments below compile before checking.",
        "code": "interface Student { id: number; name: string; email?: string }\ntype StudentPatch = Partial<Student>;\nconst patch: StudentPatch = { name: 'Adaeze' };\nconst frozen: Readonly<Student> = { id: 1, name: 'Ada' };\nconsole.log(patch.name, frozen.name);",
        "output": "Adaeze Ada. Assigning frozen.name would error: read-only property.",
        "checkpoint": "Predict: is const empty: StudentPatch = {} legal? What does that tell you?"
      },
      {
        "heading": "Pick and Omit select properties",
        "explanation": "Pick<T, Keys> keeps only the named properties; Omit<T, Keys> keeps everything except the named ones. A public card picks id and name, hiding email. A creation payload omits the server-generated id. Keys are checked against T, so Pick<Student, 'emial'> errors instead of silently producing an empty type. Choosing Pick or Omit is choosing which list stays correct when fields are added later.",
        "code": "interface Student { id: number; name: string; email: string; level: number }\ntype StudentCard = Pick<Student, 'id' | 'name'>;\ntype NewStudent = Omit<Student, 'id'>;\nconst card: StudentCard = { id: 1, name: 'Ada' };\nconst draft: NewStudent = { name: 'Bala', email: 'b@example.com', level: 100 };\nconsole.log(card.name, draft.level);",
        "output": "Ada 100",
        "checkpoint": "Predict: add email to the card literal. Which excess property error appears?"
      },
      {
        "heading": "Record builds dictionaries",
        "explanation": "Record<Keys, Value> creates an object type with the given keys and one value type. With literal keys it demands every key, ideal for lookup tables: a fee per level, a label per status. With string keys it models open dictionaries, and reading a missing key needs care because the value may be absent. A Map is the runtime alternative when keys are not strings; Record is for plain objects.",
        "code": "type Level = 100 | 200 | 300 | 400;\nconst fees: Record<Level, number> = { 100: 50000, 200: 45000, 300: 45000, 400: 40000 };\nconsole.log(fees[200]);",
        "output": "45000. Deleting the 400 entry would error: that key is required.",
        "checkpoint": "Predict: what error appears if you add a 500 key to fees?"
      },
      {
        "heading": "Extract, Exclude, ReturnType and Awaited",
        "explanation": "Exclude<T, U> removes union members; Extract keeps matching ones. ReturnType<typeof fn> captures a function's return type without rewriting it, and Parameters does the same for its arguments. Awaited<T> unwraps a Promise type to the resolved value. These shine when a library's types are complex: derive from the source instead of copying a shape that will drift when the library updates.",
        "code": "function loadScore(): Promise<number> {\n  return Promise.resolve(82);\n}\ntype Score = Awaited<ReturnType<typeof loadScore>>;\ntype State = 'loading' | 'ready' | 'failed';\ntype Settled = Exclude<State, 'loading'>;\nconst score: Score = 82;\nconst state: Settled = 'ready';\nconsole.log(score, state);",
        "output": "82 ready",
        "checkpoint": "Predict: assign 'loading' to a Settled variable. Which error, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Derive a form type from Student",
        "prompt": "An edit form may change name and email, never id or level.",
        "reasoning": [
          "Pick the editable fields first.",
          "Then Partial, because a form may submit one change.",
          "Compose utilities: Partial<Pick<...>>."
        ],
        "solution": "type StudentForm = Partial<Pick<Student, 'name' | 'email'>>;",
        "result": "The form type tracks Student automatically when fields change.",
        "whyItWorks": "Composition derives precise shapes from one source."
      },
      {
        "title": "Spot the mistake: copied shape drifts",
        "prompt": "A hand-copied StudentCard interface missed a renamed field for months.",
        "reasoning": [
          "Two definitions of one shape will diverge.",
          "Deriving with Pick keeps a single source of truth.",
          "Renames then error everywhere they must be updated."
        ],
        "solution": "Replace the copy with Pick<Student, 'id' | 'name'> and let the compiler track changes.",
        "result": "One definition, many derived views.",
        "whyItWorks": "Copy-paste types are tomorrow's inconsistencies."
      },
      {
        "title": "A status label table",
        "prompt": "Every payment status needs a display label, none forgotten.",
        "reasoning": [
          "Record with literal keys demands completeness.",
          "Adding a status to the union breaks the table until labelled.",
          "That break is the feature."
        ],
        "solution": "type Status = 'pending' | 'paid' | 'failed'; const labels: Record<Status, string> = { pending: 'Waiting', paid: 'Paid', failed: 'Failed' };",
        "result": "All three labels present, checked by the compiler.",
        "whyItWorks": "Record turns completeness into a compile error when violated."
      }
    ],
    "guided": [
      {
        "prompt": "From a Course interface with id, code, title, units and lecturer, derive: a creation type, an update type, a summary card, and a Record from level to fees. Instantiate each.",
        "hints": [
          "Creation omits id; update is Partial of the rest.",
          "Card picks code and title.",
          "Record keys are literal levels."
        ],
        "solution": "type NewCourse = Omit<Course, 'id'>; type CourseUpdate = Partial<Omit<Course, 'id'>>; type CourseCard = Pick<Course, 'code' | 'title'>;",
        "explanation": "Four derived types, zero copied fields."
      }
    ],
    "misconceptions": [
      "Utility types transform types only; they never change runtime values.",
      "Partial is shallow: nested objects are not made optional inside.",
      "Omit with a misspelled key does not error the way Pick does, so check key names carefully."
    ],
    "transfer": "Take an API resource you know. Derive its create, update and public-view types, and note which fields each derivation protects.",
    "recap": [
      "Partial, Required and Readonly adjust modifiers.",
      "Pick keeps named keys; Omit drops them; both derive from one source.",
      "Record<Keys, Value> builds checked lookup tables and dictionaries.",
      "Exclude, Extract, ReturnType and Awaited derive from unions and functions."
    ],
    "practice": [
      {
        "prompt": "Make an update type for Student without id.",
        "solution": "Partial<Omit<Student, 'id'>>"
      },
      {
        "prompt": "Predict: Pick<Student, 'emial'>.",
        "solution": "Error: 'emial' is not a key of Student, so the constraint fails."
      },
      {
        "prompt": "When does Record demand every key?",
        "solution": "When keys are a literal union, each member must be present."
      },
      {
        "prompt": "Unwrap Promise<string[]> to its value type.",
        "solution": "Awaited<Promise<string[]>> gives string[]."
      },
      {
        "prompt": "Why derive instead of copying a shape?",
        "solution": "One source of truth: changes propagate and stale copies error."
      }
    ]
  },
  "typescript-9": {
    "prerequisites": [
      "Interfaces and functions from earlier lessons.",
      "You have seen JavaScript classes or object methods."
    ],
    "sections": [
      {
        "heading": "Fields, constructors and parameter properties",
        "explanation": "Fields declare each instance's typed data; the constructor assigns them at creation. Parameter properties shorten this: private balance: number in the constructor declares and assigns in one move. Strict mode checks fields are definitely assigned, catching forgotten initialisation.",
        "code": "class Student {\n  constructor(\n    readonly matric: string,\n    public name: string,\n    private score: number,\n  ) {}\n  grade(): string {\n    return this.score >= 40 ? 'Pass' : 'Fail';\n  }\n}\nconst ada = new Student('CSC/2026/001', 'Ada', 82);\nconsole.log(ada.name, ada.grade());",
        "output": "Ada Pass. ada.score from outside would error TS2341: property is private.",
        "checkpoint": "Predict: which of matric, name and score can outside code read? Check each."
      },
      {
        "heading": "Private, protected and the hash fields",
        "explanation": "private restricts a member to the class body; protected also allows subclasses. Both are compile-time only: the compiled JavaScript property still exists and can be reached by determined code. JavaScript hash fields, written #balance, are truly private at runtime. Use private for everyday design intent, and # fields when runtime secrecy genuinely matters, such as library internals. Neither replaces server-side security.",
        "code": "class Account {\n  #balance = 0;\n  deposit(amount: number): void {\n    if (amount > 0) this.#balance += amount;\n  }\n  get balance(): number {\n    return this.#balance;\n  }\n}\nconst account = new Account();\naccount.deposit(5000);\nconsole.log(account.balance);",
        "output": "5000",
        "checkpoint": "Predict: can outside code read account.#balance? What kind of error is it?"
      },
      {
        "heading": "Inheritance, override and super",
        "explanation": "extends inherits fields and methods from a parent class. A subclass may override a method with its own version; the override keyword, with noImplicitOverride enabled, proves the parent really has that method, catching typos that would otherwise create a new, never-called method. super calls the parent constructor or method. Prefer shallow hierarchies: deep inheritance couples classes tightly, and composition, holding an object instead of extending, is often cleaner.",
        "code": "class Person {\n  constructor(public name: string) {}\n  describe(): string { return this.name; }\n}\nclass Lecturer extends Person {\n  constructor(name: string, private staffId: string) {\n    super(name);\n  }\n  override describe(): string {\n    return this.name + ' (' + this.staffId + ')';\n  }\n}\nconsole.log(new Lecturer('Dr Bello', 'STF-9').describe());",
        "output": "Dr Bello (STF-9)",
        "checkpoint": "Predict: rename describe to descibe in the subclass, keeping override. What errors?"
      },
      {
        "heading": "Abstract classes and implements",
        "explanation": "An abstract class cannot be instantiated; it defines shared fields and methods plus abstract methods each subclass must write. implements checks a class against an interface without inheriting anything, so unrelated classes can share one contract, such as Payable or Serializable. Use abstract when subclasses share real code, implements when they only share a promise. A class may implement several interfaces but extend only one class.",
        "code": "interface Payable { amountDue(): number }\nabstract class Bill implements Payable {\n  constructor(protected base: number) {}\n  abstract amountDue(): number;\n}\nclass HostelBill extends Bill {\n  amountDue(): number { return this.base + 5000; }\n}\nconsole.log(new HostelBill(40000).amountDue());",
        "output": "45000",
        "checkpoint": "Predict: what error appears if you write new Bill(1000) directly?"
      }
    ],
    "workedExamples": [
      {
        "title": "A bank account that protects its balance",
        "prompt": "Deposits and withdrawals must validate amounts.",
        "reasoning": [
          "Private balance, public methods.",
          "Reject non-positive deposits and overdrafts.",
          "Expose balance through a getter only."
        ],
        "solution": "class BankAccount { private balance = 0; deposit(amount: number): void { if (amount > 0) this.balance += amount; } withdraw(amount: number): boolean { if (amount <= 0 || amount > this.balance) return false; this.balance -= amount; return true; } get current(): number { return this.balance; } }",
        "result": "Outside code cannot set the balance directly; rules live in one place.",
        "whyItWorks": "Encapsulation means invariants are enforced by the class."
      },
      {
        "title": "Spot the mistake: private means secure",
        "prompt": "A student stores an API key in a private field of browser code and calls it safe.",
        "reasoning": [
          "private is erased at compile time.",
          "Anyone can read the shipped JavaScript.",
          "Secrets belong on a server, never in client code."
        ],
        "solution": "Move the key to a backend endpoint; the browser calls your server, which holds the secret.",
        "result": "The key no longer ships to users.",
        "whyItWorks": "Access modifiers organise code; they do not create security."
      },
      {
        "title": "Compose instead of deep inheritance",
        "prompt": "Student, Lecturer and Admin all need contact details and notifications.",
        "reasoning": [
          "A shared base class for everything couples unrelated types.",
          "A ContactInfo object held by each class is composition.",
          "Interfaces state the shared promise."
        ],
        "solution": "Give each class a contact: ContactInfo field and implement Notifiable, instead of extending one giant Person tree.",
        "result": "Each class changes independently; shared behaviour lives in ContactInfo.",
        "whyItWorks": "Composition keeps coupling low."
      }
    ],
    "guided": [
      {
        "prompt": "Build a LibraryBook class: readonly isbn, private copies available, borrow and return methods that guard the count, and a getter. Extend it with ReferenceBook that refuses borrowing via override.",
        "hints": [
          "Borrow returns boolean success.",
          "ReferenceBook overrides borrow to return false.",
          "Use override keyword on the subclass method."
        ],
        "solution": "class LibraryBook { constructor(readonly isbn: string, private copies: number) {} borrow(): boolean { if (this.copies === 0) return false; this.copies -= 1; return true; } get available(): number { return this.copies; } }",
        "explanation": "Borrowing stops at zero; reference books never leave."
      }
    ],
    "misconceptions": [
      "private and protected vanish at runtime; only # fields are truly private.",
      "Classes are not required for everything; plain objects and functions often fit better.",
      "implements adds no code; forgetting a method is an error, not a default."
    ],
    "transfer": "Model a campus shuttle class, defending each field modifier in one sentence.",
    "recap": [
      "Parameter properties declare and assign fields in one move.",
      "private is class-only, protected adds subclasses, # is runtime-private.",
      "override proves a parent method exists; super calls the parent.",
      "Abstract classes share code; implements shares only a contract."
    ],
    "practice": [
      {
        "prompt": "Predict the error reading a private field outside.",
        "solution": "TS2341: Property is private and only accessible within the class."
      },
      {
        "prompt": "Declare a readonly id via parameter property.",
        "solution": "constructor(readonly id: number) {}"
      },
      {
        "prompt": "Abstract class versus interface in one line?",
        "solution": "Abstract can share implemented code; an interface is only a shape promise."
      },
      {
        "prompt": "Why enable noImplicitOverride?",
        "solution": "So override typos error instead of silently creating new methods."
      },
      {
        "prompt": "When is composition better than inheritance?",
        "solution": "When classes share a part or behaviour but are not truly kinds of one parent."
      }
    ]
  },
  "typescript-10": {
    "prerequisites": [
      "Interfaces and functions from earlier lessons.",
      "You can create folders and files in a project."
    ],
    "sections": [
      {
        "heading": "Exports and imports: the file boundary",
        "explanation": "Everything in a module file is private unless exported. Named exports are imported by exact name in braces; renaming on import uses as. A default export is the file's main value, imported under any name. Prefer named exports in application code: names stay consistent across the project and editors can rename safely. Predict which import below fails if fees.ts only has a named export.",
        "code": "// file: fees.ts\nexport const HOSTEL_FEE = 50000;\nexport function totalFee(level: number): number {\n  return HOSTEL_FEE + level;\n}\n// file: main.ts\nimport { HOSTEL_FEE, totalFee } from './fees.js';\nconsole.log(HOSTEL_FEE, totalFee(100));",
        "output": "50000 50100",
        "checkpoint": "Predict: import totalfee with a lowercase f. Which error suggests the right name?"
      },
      {
        "heading": "Type-only imports and verbatimModuleSyntax",
        "explanation": "Types have no runtime existence, so importing only a type should produce no JavaScript import at all. import type guarantees that. The tsconfig flag verbatimModuleSyntax enforces the distinction: importing a type without the type keyword becomes an error. This prevents accidental runtime dependencies and circular import surprises, where two files import each other and one sees undefined values at startup.",
        "code": "// file: types.ts\nexport interface Student { id: number; name: string }\n// file: main.ts\nimport type { Student } from './types.js';\nconst ada: Student = { id: 1, name: 'Ada' };\nconsole.log(ada.name);",
        "output": "Ada, and the compiled main.js contains no import of types.js.",
        "checkpoint": "Predict: what does the compiled output look like if Student is imported normally and only used as a type?"
      },
      {
        "heading": "Declaration files describe untyped code",
        "explanation": "A declaration file, .d.ts, lists types without implementations: declare function, interfaces, and module shapes. When a library ships no types, the community publishes them under @types packages; installing @types/node is how Node APIs become known. For your own legacy JavaScript, a small hand-written declaration file buys checking at every import site today, before any rewrite. Keep declarations honest: a wrong declaration is worse than none.",
        "code": "// file: legacy-fees.d.ts\ndeclare module 'legacy-fees' {\n  export function feeFor(level: number): number;\n}\n// file: main.ts\nimport { feeFor } from 'legacy-fees';\nconsole.log(feeFor(100));",
        "output": "Compiles with feeFor checked as (level: number) => number. Runtime needs the real package.",
        "checkpoint": "Predict: call feeFor('100'). Which error proves the declaration is working?"
      },
      {
        "heading": "Module resolution: finding the file",
        "explanation": "Module resolution is how the compiler turns an import path into a file. Relative paths start with ./ and, under NodeNext, name the emitted .js file even though you edit .ts. Bare names like react resolve into node_modules, reading the package's types field. Path aliases, configured in tsconfig paths, shorten deep relative imports but need matching runtime configuration in bundlers. When an import fails with TS2307, cannot find module, check spelling, extension and installation first.",
        "code": "import { readFile } from 'node:fs/promises';\nasync function load(path: string): Promise<string> {\n  return readFile(path, 'utf8');\n}\nconsole.log(typeof load);",
        "output": "function. The node: prefix marks built-in modules clearly.",
        "checkpoint": "Predict: import from './type.js' when the file is types.ts. Which error code?"
      }
    ],
    "workedExamples": [
      {
        "title": "Split a grade program into modules",
        "prompt": "Types, calculations and entry point are tangled in one file.",
        "reasoning": [
          "types.ts exports Student and Result shapes.",
          "grades.ts exports pure calculation functions.",
          "main.ts imports both and runs the program."
        ],
        "solution": "Three files, each importing only what it uses, types via import type.",
        "result": "Each file can be read and tested alone.",
        "whyItWorks": "Module boundaries are design boundaries."
      },
      {
        "title": "Spot the mistake: the barrel cycle",
        "prompt": "An index.ts re-exporting everything causes undefined values at startup.",
        "reasoning": [
          "Barrel files re-export many modules from one entry.",
          "Circular imports through the barrel load files in a bad order.",
          "Direct imports avoid the cycle."
        ],
        "solution": "Import from the specific file instead of the barrel, especially inside the same folder.",
        "result": "Startup order becomes predictable again.",
        "whyItWorks": "Convenience re-exports can hide dependency cycles."
      },
      {
        "title": "Declare types for a legacy helper",
        "prompt": "An old JavaScript file exports formatMoney with no types.",
        "reasoning": [
          "Write format-money.d.ts beside it.",
          "Declare the function signature honestly.",
          "Imports of the helper become checked immediately."
        ],
        "solution": "declare module './format-money.js' { export function formatMoney(amount: number): string; }",
        "result": "Callers passing text now error at compile time.",
        "whyItWorks": "Declarations buy safety before any rewrite."
      }
    ],
    "guided": [
      {
        "prompt": "Create utils.ts exporting a typed clamp function and a LIMIT constant, types.ts exporting a Course interface, and main.ts importing both correctly. Break one import name and record the error.",
        "hints": [
          "Use import type for the interface.",
          "Named imports must match export names exactly.",
          "Note the TS2724 suggestion wording for a mistyped import name."
        ],
        "solution": "import { clamp, LIMIT } from './utils.js'; import type { Course } from './types.js';",
        "explanation": "The program compiles; a renamed import errors with a suggestion."
      }
    ],
    "misconceptions": [
      "Declaration files do not make untyped code safe; they only state what you believe about it.",
      "Default exports are not required; named exports scale better in teams.",
      "A .d.ts file with implementations is wrong: declarations have no bodies."
    ],
    "transfer": "Pick a JavaScript library you use. Check whether it ships types or needs an @types package, and write the install command either way.",
    "recap": [
      "Modules keep scope private; exports are the public surface.",
      "import type is erased and prevents runtime cycles.",
      "Declaration files describe untyped JavaScript for the compiler.",
      "TS2307 means a module was not found: check spelling, extension, install."
    ],
    "practice": [
      {
        "prompt": "Write a type-only import of Student.",
        "solution": "import type { Student } from './types.js';"
      },
      {
        "prompt": "What does TS2307 mean?",
        "solution": "Cannot find module: the import path did not resolve to a file or package."
      },
      {
        "prompt": "Why prefer named exports?",
        "solution": "Consistent names project-wide and safer editor renames."
      },
      {
        "prompt": "Where do Node API types come from?",
        "solution": "The @types/node package, installed as a dev dependency."
      },
      {
        "prompt": "What must a .d.ts file never contain?",
        "solution": "Implementations; it declares shapes only."
      }
    ]
  },
  "typescript-11": {
    "prerequisites": [
      "Discriminated unions and generics from lessons 4 and 7.",
      "You have used fetch or promises in JavaScript."
    ],
    "sections": [
      {
        "heading": "Promise<T> names the future value",
        "explanation": "Read Promise<Student> as: not a Student yet, but a commitment to produce one or fail. An async function's declared return type is that Promise; inside, you return the plain value and the wrapping is automatic. Forgetting await is a classic bug: you hold the Promise and try to read properties of the Student, and the compiler stops you because Promise<Student> has no name property. Predict that error's wording.",
        "code": "interface Student { name: string; level: number }\nasync function loadStudent(): Promise<Student> {\n  return { name: 'Ada', level: 100 };\n}\nasync function main(): Promise<void> {\n  const student = await loadStudent();\n  console.log(student.name);\n}\nvoid main();",
        "output": "Ada",
        "checkpoint": "Predict: remove await. What does student.name complain about?"
      },
      {
        "heading": "Errors: rejection, try and catch, Result",
        "explanation": "A rejected Promise is the async form of throwing. await inside try and catch handles it, but the caught error is unknown under strict settings, because anything can be thrown. Narrow it with instanceof Error before reading message. Alternatively return a Result<T> discriminated union so failure is a value callers must handle, with no hidden throw path. Choose one style per codebase and be consistent.",
        "code": "async function loadFee(fail: boolean): Promise<number> {\n  if (fail) throw new Error('Network down');\n  return 50000;\n}\nasync function main(): Promise<void> {\n  try {\n    console.log(await loadFee(true));\n  } catch (error) {\n    console.log(error instanceof Error ? error.message : 'Unknown failure');\n  }\n}\nvoid main();",
        "output": "Network down",
        "checkpoint": "Predict: why is the caught value unknown rather than Error?"
      },
      {
        "heading": "Parallel work with Promise.all",
        "explanation": "Awaiting one by one serialises independent work: three one-second loads take three seconds. Promise.all starts them together and resolves when all finish, taking about one second. Its type is a tuple of the individual results, so destructuring keeps each type precise. Promise.allSettled waits for every outcome, success or failure, when partial results are useful. Start promises first, then await them together.",
        "code": "async function load(label: string): Promise<string> {\n  return label;\n}\nasync function main(): Promise<void> {\n  const [courses, fees] = await Promise.all([load('courses'), load('fees')]);\n  console.log(courses, fees);\n}\nvoid main();",
        "output": "courses fees, with courses and fees each typed string.",
        "checkpoint": "Predict: what type does Promise.all return for a string and a number load?"
      },
      {
        "heading": "Fetch honestly: unknown in, guard, then trust",
        "explanation": "Response.json() returns Promise<any> in the standard types, which silently disables checking. Treat the result as unknown, the type that forces checks, and run a type guard: a function returning value is Student, which proves the shape at runtime and narrows the type. Assertions with as skip the proof. The guard is small, testable, and the only place trust is earned.",
        "code": "interface Student { name: string; level: number }\nfunction isStudent(value: unknown): value is Student {\n  return typeof value === 'object' && value !== null && 'name' in value && 'level' in value && typeof value.name === 'string' && typeof value.level === 'number';\n}\nasync function loadStudent(url: string): Promise<Student> {\n  const response = await fetch(url);\n  const data: unknown = await response.json();\n  if (!isStudent(data)) throw new Error('Unexpected student shape');\n  return data;\n}\nconsole.log(typeof loadStudent);",
        "output": "function. Bad server data now fails loudly at the border.",
        "checkpoint": "Predict: what does data as Student do at runtime if the server sends an error object?"
      }
    ],
    "workedExamples": [
      {
        "title": "Load two resources in parallel",
        "prompt": "Courses and fees are independent; loading sequentially wastes time.",
        "reasoning": [
          "Start both promises before awaiting either.",
          "Promise.all combines them into a typed tuple.",
          "Destructure with precise types."
        ],
        "solution": "const [courses, fees] = await Promise.all([loadCourses(), loadFees()]);",
        "result": "Total time is the slower load, not the sum.",
        "whyItWorks": "Independence should be expressed in code structure."
      },
      {
        "title": "Spot the mistake: asserted fetch",
        "prompt": "const data = await response.json() as Student[] trusts the server blindly.",
        "reasoning": [
          "The assertion performs no runtime check.",
          "An error payload becomes a fake Student array.",
          "Later code crashes far from the cause."
        ],
        "solution": "Read as unknown, guard with isStudentArray, and throw a clear border error on mismatch.",
        "result": "Bad data fails at arrival with a useful message.",
        "whyItWorks": "Trust is earned by checks, not assertions."
      },
      {
        "title": "Result instead of throw",
        "prompt": "A caller keeps forgetting try and catch around a loader.",
        "reasoning": [
          "Return Result<T> so failure is a typed value.",
          "The discriminant forces handling both branches.",
          "No hidden throw path remains."
        ],
        "solution": "type Result<T> = { ok: true; data: T } | { ok: false; error: string };",
        "result": "Forgetting the failure branch becomes a compile error.",
        "whyItWorks": "Make failure part of the signature."
      }
    ],
    "guided": [
      {
        "prompt": "Write loadCourses returning Promise<Result<string[]>>: fetch, read unknown, guard that it is an array of strings, and return ok or error without throwing.",
        "hints": [
          "Guard: Array.isArray plus every element a string.",
          "Catch network failure into the error branch.",
          "Callers narrow on ok before reading data."
        ],
        "solution": "function isStringArray(v: unknown): v is string[] { return Array.isArray(v) && v.every((x) => typeof x === 'string'); }",
        "explanation": "Both success and failure are typed values."
      }
    ],
    "misconceptions": [
      "async does not make code parallel; sequential awaits still wait one by one.",
      "A Promise type does not guarantee success; rejection must be handled.",
      "Type assertions on network data validate nothing at runtime."
    ],
    "transfer": "Audit one fetch call in code you know. Rewrite its typing with unknown plus a guard, and list what bad payloads it now rejects.",
    "recap": [
      "Promise<T> is a future T; async functions return Promises.",
      "Await unwraps inside async functions; forgetting it errors clearly.",
      "Caught errors are unknown; narrow with instanceof Error.",
      "Validate network data from unknown with type guards."
    ],
    "practice": [
      {
        "prompt": "Type a function that asynchronously returns a Student.",
        "solution": "async function load(): Promise<Student>"
      },
      {
        "prompt": "Predict the error reading .name on Promise<Student>.",
        "solution": "TS2339: Property 'name' does not exist on type 'Promise<Student>'."
      },
      {
        "prompt": "Why is catch error unknown?",
        "solution": "Anything can be thrown, so the compiler cannot promise Error."
      },
      {
        "prompt": "Promise.all versus sequential await?",
        "solution": "all runs independent loads together; sequential awaits add their times."
      },
      {
        "prompt": "What does a type guard return type look like?",
        "solution": "value is Student, a type predicate backed by runtime checks."
      }
    ]
  },
  "typescript-12": {
    "prerequisites": [
      "Narrowing and null handling from lesson 4.",
      "Basic HTML forms and addEventListener in JavaScript."
    ],
    "sections": [
      {
        "heading": "Selecting elements with the right type",
        "explanation": "document.querySelector returns Element | null by default, too vague to use. Passing a type argument, querySelector<HTMLButtonElement>('#save'), states what you expect, and the null half remains: the element may not exist. Handle it with an if check or optional chaining, the ?. operator that skips the call when null. Predict the error when you call addEventListener on the unchecked result.",
        "code": "const button = document.querySelector<HTMLButtonElement>('#save');\nif (button !== null) {\n  button.disabled = false;\n  button.addEventListener('click', () => console.log('Saved'));\n}",
        "output": "Clicking Save prints Saved; a missing button is handled, not crashed on.",
        "checkpoint": "Predict: remove the null check. Which error code mentions possibly null?"
      },
      {
        "heading": "Inputs, values and the generic element trap",
        "explanation": "Only form controls have value. Reading .value from a plain Element errors TS2339, property does not exist, which is the compiler asking: did you select the right element type? HTMLInputElement, HTMLSelectElement and HTMLTextAreaElement each expose value as string, always text, even for number inputs. Convert with Number(...) deliberately and validate, because an empty field converts to 0 and letters to NaN.",
        "code": "const input = document.querySelector<HTMLInputElement>('#score');\nconst raw = input?.value ?? '';\nconst score = Number(raw);\nconsole.log(Number.isNaN(score) ? 'Not a number' : score);",
        "output": "Typing 82 prints 82; typing abc prints Not a number.",
        "checkpoint": "Predict: what does Number('') give, and how should a required field treat it?"
      },
      {
        "heading": "Events are typed payloads",
        "explanation": "addEventListener infers the event type from the event name: click gives MouseEvent, submit gives SubmitEvent, input gives Event with a target you may need to narrow. event.currentTarget is the element the listener sits on, typed when you attach through a typed element. Keyboard events expose key. Typing events means misspelled properties error immediately instead of returning undefined at runtime.",
        "code": "const form = document.querySelector<HTMLFormElement>('#enrol');\nform?.addEventListener('submit', (event) => {\n  event.preventDefault();\n  const data = new FormData(form);\n  console.log(String(data.get('course') ?? ''));\n});",
        "output": "Submitting prints the chosen course without reloading the page.",
        "checkpoint": "Predict: what type is event here, and how does the compiler know?"
      },
      {
        "heading": "Creating elements and dataset",
        "explanation": "document.createElement('li') returns HTMLLIElement, precisely typed, so textContent and className are checked. Prefer textContent over innerHTML for user text: innerHTML parses markup and invites script injection, a security hole where attacker text becomes page code. dataset reads data- attributes as strings or undefined, handy for ids on buttons. Append with appendChild or append, both typed to accept nodes.",
        "code": "const list = document.querySelector<HTMLUListElement>('#courses');\nconst item = document.createElement('li');\nitem.textContent = 'CSC 101';\nitem.dataset.courseId = '101';\nlist?.append(item);\nconsole.log(item.dataset.courseId);",
        "output": "101, and the list gains a safe text item.",
        "checkpoint": "Predict: why is item.innerHTML = userText dangerous while textContent is not?"
      }
    ],
    "workedExamples": [
      {
        "title": "A working enrol form handler",
        "prompt": "Read a course code, validate it, show feedback.",
        "reasoning": [
          "Select form and input with precise types.",
          "preventDefault, then read and trim the value.",
          "Branch on empty input with a message."
        ],
        "solution": "form?.addEventListener('submit', (event) => { event.preventDefault(); const code = input?.value.trim() ?? ''; console.log(code === '' ? 'Enter a code' : 'Enrolled in ' + code); });",
        "result": "Empty submissions warn; valid ones confirm, no reload.",
        "whyItWorks": "Null checks plus validation make the handler honest."
      },
      {
        "title": "Spot the mistake: asserted element",
        "prompt": "const input = document.querySelector('#score') as HTMLInputElement crashes when the id is renamed.",
        "reasoning": [
          "The assertion claims the element exists and is an input.",
          "Reality disagrees after a rename, and null.value throws.",
          "A null check would have handled absence."
        ],
        "solution": "Use querySelector<HTMLInputElement> and branch on null with a clear message or early return.",
        "result": "A renamed id degrades gracefully instead of crashing.",
        "whyItWorks": "Assertions skip the check strict mode was offering."
      },
      {
        "title": "Delegate clicks on a list",
        "prompt": "Many delete buttons, one listener on the parent list.",
        "reasoning": [
          "Listen on the list; inspect event.target.",
          "Narrow target with instanceof HTMLButtonElement.",
          "Read the id from dataset."
        ],
        "solution": "list?.addEventListener('click', (event) => { if (event.target instanceof HTMLButtonElement) console.log(event.target.dataset.id); });",
        "result": "One listener handles current and future buttons.",
        "whyItWorks": "instanceof narrowing makes event targets safe."
      }
    ],
    "guided": [
      {
        "prompt": "Write a script for a todo form: input, button and list. On submit, add a list item with the trimmed text, clear the input, and ignore empty entries. Type every selection.",
        "hints": [
          "Form submit with preventDefault.",
          "createElement('li') and textContent.",
          "Null-check every selection."
        ],
        "solution": "const form = document.querySelector<HTMLFormElement>('#todo'); const input = document.querySelector<HTMLInputElement>('#task'); const list = document.querySelector<HTMLUListElement>('#tasks');",
        "explanation": "Tasks append safely; empty input adds nothing."
      }
    ],
    "misconceptions": [
      "querySelector with a type argument does not verify the element really is that type; your selector must be right.",
      "Input values are always strings, including type=number fields.",
      "innerHTML with user text is an injection risk; textContent is the safe default."
    ],
    "transfer": "Take a page script you wrote in JavaScript. Add DOM types and count how many null checks the compiler demands; each was a possible crash.",
    "recap": [
      "querySelector<T> states the element type; null must still be handled.",
      "Only form controls have value, and it is always a string.",
      "Event types are inferred from the event name.",
      "createElement returns precise types; textContent beats innerHTML for user text."
    ],
    "practice": [
      {
        "prompt": "Select a save button with its type.",
        "solution": "document.querySelector<HTMLButtonElement>('#save')"
      },
      {
        "prompt": "Predict the error using an unchecked possibly-null element.",
        "solution": "TS18047: 'button' is possibly 'null'."
      },
      {
        "prompt": "Why does Element have no value property?",
        "solution": "Only specific element types, like HTMLInputElement, define value."
      },
      {
        "prompt": "Read a data-id attribute safely.",
        "solution": "element.dataset.id, typed string | undefined."
      },
      {
        "prompt": "Stop a form reloading the page.",
        "solution": "Call event.preventDefault() in the submit handler."
      }
    ]
  },
  "typescript-13": {
    "prerequisites": [
      "React components, JSX and useState basics.",
      "Interfaces, unions and DOM types from earlier lessons."
    ],
    "sections": [
      {
        "heading": "Props interfaces: the component contract",
        "explanation": "Declare a props interface beside the component and destructure, meaning unpack, the parameter. Optional props use ?; children, nested content, is ReactNode, covering elements, text and lists. Wrong or missing props error at the usage site, naming the prop.",
        "code": "import type { ReactNode } from 'react';\ninterface CardProps {\n  title: string;\n  units: number;\n  children?: ReactNode;\n}\nfunction CourseCard({ title, units, children }: CardProps) {\n  return (\n    <article>\n      <h3>{title} ({units} units)</h3>\n      {children}\n    </article>\n  );\n}\nconst element = <CourseCard title='CSC 101' units={3}>Intro</CourseCard>;\nconsole.log(typeof element);",
        "output": "object. Omitting units would error: property units is missing.",
        "checkpoint": "Predict: pass units='3' as text. Which error appears at the usage site?"
      },
      {
        "heading": "State: inference and the null start",
        "explanation": "useState(0) infers number state and a setter accepting number or an updater function. When state starts empty, inference locks onto null, the lesson 2 trap, so supply the full type: useState<Student | null>(null). Arrays need the same help: useState<string[]>([]). The setter then rejects wrong values, and reading state forces the null branch, which is exactly the loading UI you must build anyway.",
        "code": "import { useState } from 'react';\ninterface Student { name: string; level: number }\nfunction Profile() {\n  const [student, setStudent] = useState<Student | null>(null);\n  const [tags, setTags] = useState<string[]>([]);\n  if (student === null) return <button onClick={() => setStudent({ name: 'Ada', level: 100 })}>Load</button>;\n  return <p>{student.name} {tags.length}</p>;\n}\nconsole.log(typeof Profile);",
        "output": "function. The null branch renders a load button; the loaded branch reads student safely.",
        "checkpoint": "Predict: remove the type argument from the student state. What does setStudent accept then?"
      },
      {
        "heading": "Events and controlled inputs",
        "explanation": "A controlled input displays state and reports every keystroke through onChange. The handler parameter type is React.ChangeEvent<HTMLInputElement>, giving event.target.value as string. Form submission uses React.FormEvent<HTMLFormElement>. Writing handlers inline lets inference type the event for you; extracting them into named functions needs the annotation. Either way, misspelled properties error instead of silently reading undefined.",
        "code": "import { useState } from 'react';\nimport type { ChangeEvent, FormEvent } from 'react';\nfunction EnrolForm() {\n  const [code, setCode] = useState('');\n  function onCodeChange(event: ChangeEvent<HTMLInputElement>): void {\n    setCode(event.target.value.toUpperCase());\n  }\n  function onSubmit(event: FormEvent<HTMLFormElement>): void {\n    event.preventDefault();\n    console.log(code);\n  }\n  return (\n    <form onSubmit={onSubmit}>\n      <input value={code} onChange={onCodeChange} />\n    </form>\n  );\n}\nconsole.log(typeof EnrolForm);",
        "output": "function. Typing in the input stores uppercased text; submit logs it without reload.",
        "checkpoint": "Predict: what type is event.target in onCodeChange, and why not Element?"
      },
      {
        "heading": "Refs, keys and lists of typed data",
        "explanation": "useRef<HTMLInputElement>(null) gives a ref whose current is the element or null; check before calling focus. Lists map over typed arrays, and the item type flows into the callback, so property typos inside the map error. Keys must be stable ids from the data, not array indexes when items reorder. Typing the data once, at the state or props border, makes the whole render tree checked.",
        "code": "import { useRef } from 'react';\ninterface Course { id: number; code: string }\nfunction CourseList({ courses }: { courses: Course[] }) {\n  const searchRef = useRef<HTMLInputElement>(null);\n  return (\n    <div>\n      <input ref={searchRef} placeholder='Search' />\n      <button onClick={() => searchRef.current?.focus()}>Focus search</button>\n      <ul>{courses.map((course) => <li key={course.id}>{course.code}</li>)}</ul>\n    </div>\n  );\n}\nconsole.log(typeof CourseList);",
        "output": "function. The button focuses the search box; courses render with stable keys.",
        "checkpoint": "Predict: write course.cod inside the map. Which error suggests the right spelling?"
      }
    ],
    "workedExamples": [
      {
        "title": "A typed counter with limits",
        "prompt": "Count cannot go below zero or above ten.",
        "reasoning": [
          "State inferred as number from useState(0).",
          "Setter uses the updater form to clamp.",
          "Buttons disable at the limits."
        ],
        "solution": "const [count, setCount] = useState(0); const inc = () => setCount((c) => Math.min(10, c + 1));",
        "result": "The count stays within bounds and types stay inferred.",
        "whyItWorks": "Inference plus updater functions cover simple state."
      },
      {
        "title": "Spot the mistake: any props",
        "prompt": "function Card(props: any) compiles and checks nothing at any usage.",
        "reasoning": [
          "any disables the prop contract entirely.",
          "Typos like props.titel render empty silently.",
          "An interface restores checking everywhere."
        ],
        "solution": "Declare interface CardProps { title: string } and type the parameter with it.",
        "result": "Wrong props error at the usage site with names.",
        "whyItWorks": "Props are a border; borders get annotations."
      },
      {
        "title": "Discriminated state for loading",
        "prompt": "Boolean flags allow loading plus error plus data in the UI.",
        "reasoning": [
          "Reuse the LoadState union from lesson 4 as state type.",
          "Each branch renders exactly its data.",
          "Impossible screens become unwritable."
        ],
        "solution": "type LoadState = { status: 'loading' } | { status: 'ready'; courses: string[] } | { status: 'failed'; message: string }; const [state, setState] = useState<LoadState>({ status: 'loading' });",
        "result": "Rendering narrows on status with no optional chaining soup.",
        "whyItWorks": "State modelling is type modelling."
      }
    ],
    "guided": [
      {
        "prompt": "Build a StudentCard with props name, level and optional email, plus a parent holding Student | null state and a button that loads a student. Handle the null branch with a loading message.",
        "hints": [
          "Props interface with optional email and a fallback.",
          "State type argument includes null.",
          "Narrow before rendering the card."
        ],
        "solution": "interface StudentCardProps { name: string; level: number; email?: string }",
        "explanation": "The card renders only with real data; email absence shows a fallback."
      }
    ],
    "misconceptions": [
      "React.FC is rarely needed; typing the props parameter directly is clearer.",
      "useState inference from null or [] locks too narrow without a type argument.",
      "Event types come from React, not the DOM lib alone, for synthetic events."
    ],
    "transfer": "Take a React component you wrote. Type its props and state, then count the usage-site errors that appear; each was a latent bug.",
    "recap": [
      "Props interfaces check every usage site.",
      "Widen null-start and empty-array state with a type argument.",
      "ChangeEvent and FormEvent type handlers precisely.",
      "Refs are element-or-null; check before use."
    ],
    "practice": [
      {
        "prompt": "Type children in a props interface.",
        "solution": "children?: ReactNode, imported as a type from react."
      },
      {
        "prompt": "Predict: useState(null) then setStudent({...}).",
        "solution": "Error: the setter only accepts null, because state inferred as null."
      },
      {
        "prompt": "Type a change handler for a select element.",
        "solution": "(event: ChangeEvent<HTMLSelectElement>) => void"
      },
      {
        "prompt": "Why avoid index keys for reorderable lists?",
        "solution": "Identity follows position, so state and DOM reuse attach to the wrong item."
      },
      {
        "prompt": "What does useRef<HTMLInputElement>(null) return?",
        "solution": "A ref object whose current is HTMLInputElement | null."
      }
    ]
  },
  "typescript-14": {
    "prerequisites": [
      "Modules, async and guards from lessons 10 and 11.",
      "Basic Express routes or any HTTP server experience."
    ],
    "sections": [
      {
        "heading": "Project shape and running the server",
        "explanation": "A server project mirrors lesson 1: src for TypeScript, dist for compiled JavaScript, strict tsconfig with Node types. In development, tsx runs TypeScript directly with fast restarts; for production, compile with tsc and run plain Node on dist, so startup needs no transpiler. Environment variables, settings from outside the code such as PORT, arrive as string | undefined and must be handled, never assumed.",
        "code": "const port = Number(process.env.PORT ?? 3000);\nconsole.log('Listening on', port);",
        "output": "Listening on 3000 when PORT is unset.",
        "checkpoint": "Predict: what type is process.env.PORT, and why is Number(...) needed?"
      },
      {
        "heading": "Typed routes: params, query and response",
        "explanation": "Express Request generics describe, in order, route params, response body, request body and query. Typing params makes req.params.id a known string instead of a guess. Response<Course[]> promises the JSON shape you send, catching a handler that returns the wrong structure. Start with params and response; add body and query types where the route uses them. Predict the type of req.query.q below.",
        "code": "import express from 'express';\nimport type { Request, Response } from 'express';\ninterface Course { id: number; code: string }\nconst app = express();\napp.get('/courses/:id', (req: Request<{ id: string }>, res: Response<Course>) => {\n  res.json({ id: Number(req.params.id), code: 'CSC 101' });\n});\nconsole.log(typeof app);",
        "output": "function. The handler must send a Course-shaped body or fail compilation.",
        "checkpoint": "Predict: send res.json({ code: 'CSC 101' }) without id. Which error appears?"
      },
      {
        "heading": "Bodies are untrusted: validate at the border",
        "explanation": "express.json() parses the body, but parsing is not validating: any JSON shape can arrive. Type the body as unknown in your handler logic and run a guard, exactly like fetch responses. Only after the guard passes may code treat it as a NewCourse. Returning 400, the bad-request status, with a clear message is part of the API contract. Libraries like zod automate guards and infer types from schemas when hand-written checks grow.",
        "code": "import express from 'express';\nimport type { Request, Response } from 'express';\ninterface NewCourse { code: string; units: number }\nfunction isNewCourse(value: unknown): value is NewCourse {\n  return typeof value === 'object' && value !== null && 'code' in value && 'units' in value && typeof value.code === 'string' && typeof value.units === 'number';\n}\nconst app = express();\napp.use(express.json());\napp.post('/courses', (req: Request, res: Response) => {\n  const body: unknown = req.body;\n  if (!isNewCourse(body)) {\n    res.status(400).json({ error: 'code and units are required' });\n    return;\n  }\n  res.status(201).json({ id: 1, code: body.code, units: body.units });\n});\nconsole.log(typeof app);",
        "output": "function. Bad bodies get 400; good bodies create a course.",
        "checkpoint": "Predict: post { code: 'CSC 101', units: '3' }. What status returns, and why?"
      },
      {
        "heading": "Middleware and shared types",
        "explanation": "Middleware is a function that runs before handlers: logging, authentication, error handling. Its type is RequestHandler, and attaching data to the request, such as the logged-in user, needs declaration merging, reopening the Express Request interface to add your field. Shared types between client and server, kept in one package, stop the two sides drifting. Keep route files thin: parse and validate at the edge, call typed service functions inside.",
        "code": "import type { NextFunction, Request, Response } from 'express';\nfunction logger(req: Request, _res: Response, next: NextFunction): void {\n  console.log(req.method, req.path);\n  next();\n}\nconsole.log(typeof logger);",
        "output": "function. Every request logs its method and path, then continues.",
        "checkpoint": "Predict: forget to call next(). What does the client experience?"
      }
    ],
    "workedExamples": [
      {
        "title": "A typed health and version API",
        "prompt": "Two simple routes returning known shapes.",
        "reasoning": [
          "Response generics state each body shape.",
          "Handlers must match the promised shape.",
          "Compile errors replace manual response checking."
        ],
        "solution": "app.get('/health', (_req: Request, res: Response<{ ok: boolean }>) => { res.json({ ok: true }); });",
        "result": "Both routes compile only when bodies match their contracts.",
        "whyItWorks": "Response types document and enforce the API."
      },
      {
        "title": "Spot the mistake: trusted body",
        "prompt": "const course = req.body as NewCourse, then course.units.toFixed crashes on text input.",
        "reasoning": [
          "The assertion validated nothing.",
          "Attackers and buggy clients send any shape.",
          "The crash is a 500 where a 400 belonged."
        ],
        "solution": "Read body as unknown, guard it, and return 400 with a message on mismatch.",
        "result": "Bad input is rejected cleanly at the border.",
        "whyItWorks": "Server borders are trust borders."
      },
      {
        "title": "Typed configuration from environment",
        "prompt": "PORT and DATABASE_URL must exist before startup.",
        "reasoning": [
          "Read env vars once into a config object.",
          "Fail fast with a clear message when missing.",
          "Export a typed config the app imports."
        ],
        "solution": "const databaseUrl = process.env.DATABASE_URL; if (databaseUrl === undefined) throw new Error('DATABASE_URL is required');",
        "result": "Misconfiguration fails at boot, not on first request.",
        "whyItWorks": "Validate configuration like any other input."
      }
    ],
    "guided": [
      {
        "prompt": "Build a small API: GET /students returns a typed array, GET /students/:id uses typed params, POST /students validates the body with a guard. Test all three with curl, including one invalid POST.",
        "hints": [
          "Response generics on both GET routes.",
          "Params generic for id, converted with Number.",
          "Guard plus 400 for the POST body."
        ],
        "solution": "app.get('/students', (_req: Request, res: Response<Student[]>) => { res.json(students); });",
        "explanation": "Valid requests succeed; invalid bodies get 400."
      }
    ],
    "misconceptions": [
      "Express types do not validate anything at runtime; guards still required.",
      "Compiling to dist for production beats transpiling on every boot.",
      "Attaching custom fields to req needs declaration merging, not any."
    ],
    "transfer": "Review an API you know. List its routes with param, body and response types, and mark which bodies currently lack validation.",
    "recap": [
      "Request and Response generics type params, body, query and replies.",
      "Bodies are unknown until a guard proves their shape.",
      "Environment variables are string | undefined; validate at boot.",
      "Middleware is typed; declaration merging extends Request."
    ],
    "practice": [
      {
        "prompt": "Type a route with an id param.",
        "solution": "Request<{ id: string }>"
      },
      {
        "prompt": "Predict: res.json with a missing required field under Response<Course>.",
        "solution": "Compile error: the object does not satisfy Course."
      },
      {
        "prompt": "Why return 400 for a bad body?",
        "solution": "The client sent invalid data; 400 says so, unlike a 500 server crash."
      },
      {
        "prompt": "How do you add a user field to Express Request?",
        "solution": "Declaration merging: reopen the Express Request interface in a .d.ts file."
      },
      {
        "prompt": "Development runner versus production?",
        "solution": "tsx for fast dev restarts; tsc to dist plus plain Node in production."
      }
    ]
  },
  "typescript-15": {
    "prerequisites": [
      "Narrowing, unions and guards from earlier lessons.",
      "A tsconfig you are allowed to edit."
    ],
    "sections": [
      {
        "heading": "What strict actually switches on",
        "explanation": "strict is a family flag. strictNullChecks separates null and undefined from other types. noImplicitAny rejects unannotated parameters and evolving anys. strictFunctionTypes checks callback parameters soundly. strictPropertyInitialization requires class fields to be assigned. Turning strict on in an old project surfaces real bugs in a list; fix them in small batches rather than disabling flags one by one until nothing is checked.",
        "code": "function greet(name: string | null): string {\n  if (name === null) return 'Hello, guest';\n  return 'Hello, ' + name.toUpperCase();\n}\nconsole.log(greet(null), greet('ada'));",
        "output": "Hello, guest Hello, ADA. Without the check, strictNullChecks errors TS18047 on name.toUpperCase().",
        "checkpoint": "Predict: which strict flag rejects function f(x) with no annotation?"
      },
      {
        "heading": "any: the off switch, priced honestly",
        "explanation": "any accepts every value and permits every operation, and it spreads: anything derived from any is also any, silently unchecking whole files. Legitimate uses are rare and temporary: migrating, or a genuinely dynamic boundary you immediately guard. Explicit any in reviewed code should carry a comment explaining why. The lint rule no-explicit-any exists because teams learned this the hard way. Predict what the line below does at runtime.",
        "code": "const data: any = 'CSC 101';\nconsole.log(data.toUpperCase());",
        "output": "CSC 101. data.toFixed(2) would also compile, then crash at runtime.",
        "checkpoint": "Predict: does const n: number = data error? What does that tell you about any?"
      },
      {
        "heading": "unknown and never: the two honest extremes",
        "explanation": "unknown is the top type: everything is assignable to it, and nothing is allowed from it without narrowing. It is the correct type for JSON, catch variables and external input. never is the bottom type: no value has it, functions that always throw return it, and exhausted unions narrow to it. Together they let signatures tell the truth about borders and impossible branches, instead of pretending with any.",
        "code": "function fail(message: string): never {\n  throw new Error(message);\n}\nfunction parse(input: unknown): string {\n  if (typeof input === 'string') return input;\n  return fail('Expected text');\n}\nconsole.log(parse('CSC 101'));",
        "output": "CSC 101",
        "checkpoint": "Predict: why can parse return fail(...) where a string is required?"
      },
      {
        "heading": "Assertions, non-null assertion and satisfies",
        "explanation": "as Type tells the compiler to trust you; it performs no check and should be rare, justified and close to a proof. The non-null assertion, value!, claims a value is not null or undefined; overuse recreates the crashes strict mode prevented. satisfies is the modern alternative for configuration objects: it checks the value against a type while keeping each property's precise type, where a plain annotation would widen every property to the declared union. Prefer narrowing, then satisfies, then assertion last.",
        "code": "type Palette = Record<'red' | 'green', string | number[]>;\nconst palette = {\n  red: [255, 0, 0],\n  green: '#00ff00',\n} satisfies Palette;\nconst red: number[] = palette.red;\nconsole.log(red.join(','), palette.green.toUpperCase());",
        "output": "255,0,0 #00FF00. palette.red stays number[] and green stays string; a plain Palette annotation would widen both to string | number[].",
        "checkpoint": "Predict: change green to a number. Which error does satisfies raise?"
      }
    ],
    "workedExamples": [
      {
        "title": "Migrate a function off any",
        "prompt": "A formatter takes any and calls methods blindly.",
        "reasoning": [
          "Change the parameter to unknown.",
          "Narrow each expected type explicitly.",
          "Fail clearly on unexpected input."
        ],
        "solution": "function format(value: unknown): string { if (typeof value === 'number') return value.toFixed(2); if (typeof value === 'string') return value.trim(); throw new Error('Unsupported value'); }",
        "result": "Every branch is proven; bad input fails with a message.",
        "whyItWorks": "unknown plus narrowing replaces blind trust."
      },
      {
        "title": "Spot the mistake: assertion as validation",
        "prompt": "const user = JSON.parse(text) as User, then user.name crashes on an error payload.",
        "reasoning": [
          "JSON.parse returns any; the assertion adds no check.",
          "The payload shape was never verified.",
          "The crash lands far from the border."
        ],
        "solution": "Parse into unknown and guard with isUser before use, throwing a border error on mismatch.",
        "result": "Bad payloads fail at arrival with context.",
        "whyItWorks": "Assertions state beliefs; guards earn them."
      },
      {
        "title": "Config object with satisfies",
        "prompt": "Palette values may be text or number arrays, and each must stay precise.",
        "reasoning": [
          "Annotation widens values to string.",
          "satisfies checks without widening.",
          "Later code keeps exact literal types."
        ],
        "solution": "type Palette = Record<'red' | 'green', string | number[]>; const palette = { red: [255, 0, 0], green: '#00ff00' } satisfies Palette;",
        "result": "palette.red is number[] and palette.green is string, checked and precise.",
        "whyItWorks": "satisfies validates and preserves."
      }
    ],
    "guided": [
      {
        "prompt": "Take a snippet using any, an assertion and a non-null assertion. Rewrite each: unknown with narrowing, a guard, and an explicit null check. Keep behaviour identical for valid input.",
        "hints": [
          "Find every any and ask what it hides.",
          "Replace assertions with proofs where possible.",
          "Replace ! with a branch that handles absence."
        ],
        "solution": "const el = document.querySelector('#save'); if (el === null) throw new Error('Missing save button');",
        "explanation": "Valid paths unchanged; invalid paths now fail clearly."
      }
    ],
    "misconceptions": [
      "Turning strict off to pass a deadline usually reintroduces the bugs it found.",
      "any spreads through expressions, unchecking more than the line you wrote.",
      "The non-null assertion does not check anything; it only silences."
    ],
    "transfer": "Search a codebase you know for any, as and !. Classify each as justified or fixable, and fix the easiest three.",
    "recap": [
      "strict bundles null checks, no implicit any and more.",
      "unknown forces narrowing; any disables checking and spreads.",
      "never marks impossible values and always-throwing functions.",
      "Prefer narrowing and satisfies; assertions are last resorts."
    ],
    "practice": [
      {
        "prompt": "Predict TS18047 in one sentence.",
        "solution": "A possibly-null value was used without a check under strictNullChecks."
      },
      {
        "prompt": "When is any acceptable?",
        "solution": "Rarely and temporarily, with a comment, at a boundary you then guard."
      },
      {
        "prompt": "Type a function that always throws.",
        "solution": "function fail(message: string): never"
      },
      {
        "prompt": "satisfies versus annotation for config?",
        "solution": "satisfies checks while keeping precise property types; annotation widens them."
      },
      {
        "prompt": "What does value! actually do?",
        "solution": "Nothing at runtime; it only tells the compiler to stop warning."
      }
    ]
  },
  "typescript-16": {
    "prerequisites": [
      "tsconfig basics from lesson 1 and strict mode from lesson 15.",
      "An existing JavaScript project or file to practise on."
    ],
    "sections": [
      {
        "heading": "Step zero: check JavaScript as it stands",
        "explanation": "Add allowJs and checkJs to tsconfig and the compiler starts reporting problems in plain JavaScript, using inference alone. Expect noise at first; that list is your map, not a failure. Fix genuine bugs, and use JSDoc comments to state types where inference cannot know, such as function parameters. A single file can opt in with a // @ts-check comment at the top before project-wide settings change.",
        "code": "// @ts-check\nconst scores = [70, 82];\nscores.push('90'); // Error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.",
        "output": "TS2345 in a plain JavaScript file, before any renaming.",
        "checkpoint": "Predict: why does the compiler know scores holds numbers here?"
      },
      {
        "heading": "JSDoc: types in comments",
        "explanation": "JSDoc is a comment format documenting parameters and returns. With checkJs, TypeScript reads @param and @returns as real annotations, and @typedef defines object shapes. Editors autocomplete from them too. JSDoc is the right tool for JavaScript that must stay JavaScript, such as configuration files, and a gentle on-ramp for teams. Its syntax is clumsier than native annotations, which is why converted files drop it.",
        "code": "// @ts-check\n/**\n * @param {string} name\n * @param {number} level\n * @returns {string}\n */\nfunction label(name, level) {\n  return name + ' (' + level + ' level)';\n}\nconsole.log(label('Ada', 100));",
        "output": "Ada (100 level), with label('Ada', '100') rejected by the checker.",
        "checkpoint": "Predict: which JSDoc tag defines a reusable object shape?"
      },
      {
        "heading": "Rename file by file, leaves first",
        "explanation": "Convert leaf modules first: utilities everything imports but which import little themselves. Renaming util.js to util.ts and annotating its borders instantly checks every caller. Work inward toward entry points. Keep the build green after each file: compile, run tests, commit. Temporary any is acceptable at a stubborn border if it is listed and scheduled for removal, not scattered silently.",
        "code": "export function clamp(value: number, min: number, max: number): number {\n  return Math.min(max, Math.max(min, value));\n}\nconsole.log(clamp(120, 0, 100));",
        "output": "100, and every JavaScript caller of clamp is now checked.",
        "checkpoint": "Predict: a caller passes clamp('120', 0, 100). Where does the error point?"
      },
      {
        "heading": "Tighten strictness as the error count falls",
        "explanation": "Start with strict off if the codebase is large, then enable flags one at a time: noImplicitAny first, strictNullChecks when null handling is understood. Each flag is a project with a countable error list. Track the count like a burn-down chart. The finish line is strict true with no suppressions, at which point new code gets full protection and old code has been reviewed by the compiler itself.",
        "code": "function findName(id: number, names: Map<number, string>): string {\n  const name = names.get(id);\n  if (name === undefined) return 'Unknown';\n  return name;\n}\nconsole.log(findName(1, new Map([[1, 'Ada']])));",
        "output": "Ada. The undefined branch is strictNullChecks doing its job.",
        "checkpoint": "Predict: what does names.get return type include, and why?"
      }
    ],
    "workedExamples": [
      {
        "title": "Plan a two-week migration",
        "prompt": "A 40-file JavaScript app needs TypeScript without stopping feature work.",
        "reasoning": [
          "Week one: allowJs, checkJs, fix real bugs, JSDoc the borders.",
          "Convert leaf utilities, then shared modules.",
          "Week two: entry points, then strict flags one by one."
        ],
        "solution": "Each step compiles and passes tests before the next begins; any usage is listed with an owner.",
        "result": "The app ships throughout, safer each day.",
        "whyItWorks": "Incremental steps keep behaviour provably unchanged."
      },
      {
        "title": "Spot the mistake: big-bang rename",
        "prompt": "Renaming every file to .ts in one commit produced 900 errors and a frozen team.",
        "reasoning": [
          "No intermediate green state exists.",
          "Reviewers cannot tell renames from rewrites.",
          "Rollback means losing everything."
        ],
        "solution": "Revert to incremental conversion: one module per commit, tests green each time.",
        "result": "Progress is visible and reversible.",
        "whyItWorks": "Small verified steps beat heroic rewrites."
      },
      {
        "title": "Suppressions with expiry dates",
        "prompt": "A legacy file needs @ts-ignore today but must not keep it forever.",
        "reasoning": [
          "@ts-ignore silences the next line only.",
          "@ts-expect-error errors when the problem is fixed, forcing cleanup.",
          "Prefer expect-error with a comment and ticket."
        ],
        "solution": "// @ts-expect-error legacy shape, ticket MIG-12\nconst value = legacyCall();",
        "result": "When the legacy shape is fixed, the suppression itself errors and gets removed.",
        "whyItWorks": "Suppressions should expire loudly."
      }
    ],
    "guided": [
      {
        "prompt": "Migrate one JavaScript utility you wrote: add @ts-check, JSDoc its parameters, fix what the checker finds, then rename it to .ts with native annotations and compare.",
        "hints": [
          "Inference alone may find the first bug.",
          "JSDoc states parameter types.",
          "Native annotations replace JSDoc after renaming."
        ],
        "solution": "/** @param {number[]} scores @returns {number} */ becomes function average(scores: number[]): number after renaming.",
        "explanation": "Same behaviour, checked borders, cleaner syntax."
      }
    ],
    "misconceptions": [
      "Migration does not change runtime behaviour when done carefully; tests prove it.",
      "allowJs without checkJs includes files but reports little; both flags matter.",
      "@ts-ignore everywhere is just any with extra steps."
    ],
    "transfer": "Estimate a migration for a project you know: file count, leaf modules, likely strict-flag order, and where temporary any would be allowed.",
    "recap": [
      "checkJs plus JSDoc checks JavaScript before renaming.",
      "Convert leaf utilities first; keep the build green per file.",
      "Enable strict flags one at a time, tracking error counts.",
      "Prefer @ts-expect-error so suppressions expire loudly."
    ],
    "practice": [
      {
        "prompt": "What does // @ts-check do?",
        "solution": "Opts one JavaScript file into type checking."
      },
      {
        "prompt": "JSDoc tag for a parameter type?",
        "solution": "@param {type} name"
      },
      {
        "prompt": "Why convert leaf modules first?",
        "solution": "Their checked borders immediately protect every caller."
      },
      {
        "prompt": "allowJs versus checkJs?",
        "solution": "allowJs includes JS files; checkJs reports errors in them."
      },
      {
        "prompt": "Why prefer @ts-expect-error over @ts-ignore?",
        "solution": "It errors once the underlying problem is fixed, forcing removal."
      }
    ]
  },
  "typescript-17": {
    "prerequisites": [
      "Async code and strict mode from lessons 11 and 15.",
      "A project with package.json scripts."
    ],
    "sections": [
      {
        "heading": "Transpile is not typecheck",
        "explanation": "Vite, esbuild, SWC and Babel remove types file by file without checking them, because checking needs the whole program and would slow the dev server. That means npm run build succeeding proves nothing about types. The fix is one script, tsc --noEmit, run locally before pushing and in CI on every change. Predict whether the snippet below passes a Vite build, a typecheck, or both.",
        "code": "const score: number = '82'; // Error TS2322: Type 'string' is not assignable to type 'number'.",
        "output": "Vite builds it happily; tsc --noEmit fails with TS2322. Only the typecheck protects you.",
        "checkpoint": "Predict: which command belongs in CI to catch this, and why is build not enough?"
      },
      {
        "heading": "Tests check behaviour, types check shapes",
        "explanation": "A test runner executes your code and asserts outcomes: given this input, expect that output. TypeScript types the test itself, so calling the function under test with wrong arguments errors while writing the test. Type-level tests go further: expectTypeOf asserts a value's type, catching API regressions that runtime tests cannot see. Both layers matter; neither replaces the other.",
        "code": "import { describe, expect, expectTypeOf, it } from 'vitest';\nfunction first<T>(items: T[]): T | undefined {\n  return items[0];\n}\ndescribe('first', () => {\n  it('returns the first item', () => {\n    expect(first([70, 82])).toBe(70);\n    expectTypeOf(first([70])).toEqualTypeOf<number | undefined>();\n  });\n});",
        "output": "Both assertions pass: behaviour and type contract verified.",
        "checkpoint": "Predict: what breaks if first is changed to return T without undefined?"
      },
      {
        "heading": "Lint rules that earn their keep",
        "explanation": "ESLint with typescript-eslint adds rules the compiler does not enforce. no-explicit-any keeps the off switch rare. no-floating-promises catches async calls nobody awaited, a top source of silent failures. no-unnecessary-condition flags checks that can never fail, revealing stale assumptions. Start from the recommended type-checked rule set, then adjust deliberately, documenting each disabled rule like a design decision.",
        "code": "async function save(): Promise<void> {\n  console.log('saved');\n}\nasync function main(): Promise<void> {\n  await save();\n}\nvoid main();",
        "output": "saved. Removing await would trip no-floating-promises under the lint rule.",
        "checkpoint": "Predict: why does the compiler itself not reject the unawaited call?"
      },
      {
        "heading": "Format, editor and CI wiring",
        "explanation": "Prettier formats code deterministically; run it on save and check it in CI so diffs stay about logic. Editor settings shared in the repo, such as format on save and the workspace TypeScript version, stop each machine behaving differently. CI then runs the full gate in order: install, typecheck, lint, test, build. A red gate blocks merging, which is the point: main stays releasable.",
        "code": "npm run typecheck\nnpm run lint\nnpm test\nnpm run build",
        "output": "Four gates; all must pass before merging.",
        "checkpoint": "Predict: which gate catches a floating promise, and which catches TS2322?"
      }
    ],
    "workedExamples": [
      {
        "title": "Wire the four gates",
        "prompt": "A project builds but type errors keep reaching production.",
        "reasoning": [
          "Add typecheck script: tsc --noEmit.",
          "Add lint and test scripts.",
          "Run all four in CI and block merges on failure."
        ],
        "solution": "Scripts: typecheck, lint, test, build, executed in that order by CI.",
        "result": "Type errors now fail the pipeline, not the user.",
        "whyItWorks": "Each tool checks what the others cannot."
      },
      {
        "title": "Spot the mistake: build equals checked",
        "prompt": "The team trusted vite build and shipped a type error that crashed a page.",
        "reasoning": [
          "Vite transpiles without typechecking.",
          "The error was visible to tsc the whole time.",
          "No CI step ran the compiler."
        ],
        "solution": "Add tsc --noEmit to CI before build, and to the pre-push checklist.",
        "result": "The same error now blocks the merge.",
        "whyItWorks": "Transpilation speed is bought with unchecked types."
      },
      {
        "title": "A type-level regression test",
        "prompt": "A library helper's return type widened silently, breaking callers' inference.",
        "reasoning": [
          "Runtime tests still passed.",
          "expectTypeOf pins the exact type.",
          "The regression fails the test suite immediately."
        ],
        "solution": "expectTypeOf(first([1])).toEqualTypeOf<number | undefined>();",
        "result": "Type contract changes become deliberate, reviewed events.",
        "whyItWorks": "Types are API; test them like API."
      }
    ],
    "guided": [
      {
        "prompt": "Set up scripts and one test file for a grade function: typecheck, lint placeholder, three behaviour tests and one expectTypeOf assertion. Run what you can and record results.",
        "hints": [
          "Scripts live in package.json.",
          "Tests cover pass, fail and boundary 40.",
          "Type assertion pins the return type."
        ],
        "solution": "\"typecheck\": \"tsc --noEmit\", \"test\": \"vitest run\"",
        "explanation": "Behaviour and types both verified by commands."
      }
    ],
    "misconceptions": [
      "A green build from a transpiler proves nothing about types.",
      "Linting is not typechecking; each catches different failures.",
      "Formatting debates end when a formatter owns the style."
    ],
    "transfer": "Audit a project you know: which of typecheck, lint, format and test run in CI today, and which missing gate would have caught a recent bug?",
    "recap": [
      "Transpilers strip types unchecked; run tsc --noEmit in CI.",
      "Tests verify behaviour; expectTypeOf verifies type contracts.",
      "no-explicit-any and no-floating-promises earn their keep.",
      "Prettier plus shared editor settings end style drift."
    ],
    "practice": [
      {
        "prompt": "Write the typecheck script.",
        "solution": "\"typecheck\": \"tsc --noEmit\""
      },
      {
        "prompt": "Why does Vite not typecheck?",
        "solution": "It transpiles per file for speed; checking needs the whole program."
      },
      {
        "prompt": "What does no-floating-promises catch?",
        "solution": "Async calls neither awaited nor handled, hiding failures."
      },
      {
        "prompt": "Name the four CI gates in order.",
        "solution": "Install, typecheck, lint, test, then build."
      },
      {
        "prompt": "When is a type-level test worth writing?",
        "solution": "For library helpers whose inferred types are part of the API."
      }
    ]
  },
  "typescript-18": {
    "prerequisites": [
      "All previous lessons; keep your notes open for the build, closed for interview practice.",
      "A project folder with strict tsconfig and test runner."
    ],
    "sections": [
      {
        "heading": "Design the data model first",
        "explanation": "Start with shapes, not screens. Student has id, name and scores; summaries are derived, never stored, so they cannot disagree. Load state is a discriminated union; updates derive with Partial and Omit. Modelling first exposes questions early: empty scores, who assigns ids, what failure looks like.",
        "code": "interface Student { id: number; name: string; scores: number[] }\ntype StudentUpdate = Partial<Omit<Student, 'id'>>;\ntype LoadState = { status: 'loading' } | { status: 'ready'; students: Student[] } | { status: 'failed'; message: string };\nconst patch: StudentUpdate = { name: 'Adaeze' };\nconst state: LoadState = { status: 'loading' };\nconsole.log(patch.name, state.status);",
        "output": "Adaeze loading",
        "checkpoint": "Predict: why is id excluded from the update type?"
      },
      {
        "heading": "Pure calculations, generically helped",
        "explanation": "Calculations are pure functions: same input, same output, easy to test. Average, grade and ranking take typed arrays and return typed results. A generic bestBy picks the top item by any numeric measure. Edge cases are deliberate, tested decisions: empty scores average to 0 or null, chosen, not discovered in production.",
        "code": "function average(scores: number[]): number {\n  if (scores.length === 0) return 0;\n  return scores.reduce((a, b) => a + b, 0) / scores.length;\n}\nfunction bestBy<T>(items: T[], measure: (item: T) => number): T | undefined {\n  return items.reduce<T | undefined>((best, item) => best === undefined || measure(item) > measure(best) ? item : best, undefined);\n}\nconsole.log(average([70, 82, 91]), bestBy(['a', 'abcd'], (s) => s.length));",
        "output": "81 abcd",
        "checkpoint": "Predict: what does bestBy return for an empty list, and why is that honest?"
      },
      {
        "heading": "Border loading with guards and Result",
        "explanation": "The loader fetches unknown JSON, guards it into Student[], and returns a Result so failure is a handled value. The guard checks the array and every field; anything else is a clear border error. Inside, code trusts Student completely, because trust was earned once, at entry. Unknown plus guard plus Result is the course in miniature.",
        "code": "interface Student { id: number; name: string; scores: number[] }\ntype Result<T> = { ok: true; data: T } | { ok: false; error: string };\nfunction isStudent(value: unknown): value is Student {\n  return typeof value === 'object' && value !== null && 'id' in value && 'name' in value && 'scores' in value && typeof value.id === 'number' && typeof value.name === 'string' && Array.isArray(value.scores) && value.scores.every((s) => typeof s === 'number');\n}\nfunction parseStudents(data: unknown): Result<Student[]> {\n  if (!Array.isArray(data) || !data.every(isStudent)) return { ok: false, error: 'Unexpected student data' };\n  return { ok: true, data };\n}\nconsole.log(parseStudents([{ id: 1, name: 'Ada', scores: [82] }]).ok);",
        "output": "true",
        "checkpoint": "Predict: pass scores as ['82'] text. Which branch returns, and why?"
      },
      {
        "heading": "Cheat sheet and interview answers",
        "explanation": "Compress the course: annotate borders, infer the middle; discriminated state; generics over any; unknown at borders; strict always; transpile is not typecheck. Interviewers probe judgement: when is any acceptable, how do you type fetch, why does Vite not typecheck. Answer trade-off first, concrete example second.",
        "code": "const cheatSheet: Record<string, string> = {\n  borders: 'Annotate parameters, returns and shared shapes',\n  state: 'Discriminated unions, never flag soup',\n  bordersData: 'unknown plus guard, never asserted fetch',\n  tooling: 'tsc --noEmit in CI; transpile is not typecheck',\n};\nconsole.log(Object.keys(cheatSheet).join(', '));",
        "output": "borders, state, bordersData, tooling",
        "checkpoint": "Predict: which cheat-sheet line would have prevented your most recent bug?"
      }
    ],
    "workedExamples": [
      {
        "title": "Assemble the tracker modules",
        "prompt": "Types, calculations, loader and report must compose.",
        "reasoning": [
          "types.ts holds Student, Result and LoadState.",
          "calc.ts holds pure functions with tests.",
          "loader.ts guards the border; main.ts wires it together."
        ],
        "solution": "Four modules, each importing only what it needs, strict mode clean.",
        "result": "A complete typed program, no any, no assertions.",
        "whyItWorks": "Course patterns compose into real architecture."
      },
      {
        "title": "Spot the mistake: stored derived data",
        "prompt": "A stored average field disagreed with scores after an update.",
        "reasoning": [
          "Derived data stored twice will diverge.",
          "Compute summaries from scores on demand.",
          "Types cannot stop stale copies."
        ],
        "solution": "Delete the stored average; derive it with average(student.scores) wherever displayed.",
        "result": "One source of truth; summaries always agree.",
        "whyItWorks": "Derive, do not duplicate."
      },
      {
        "title": "Answer: interface or type alias?",
        "prompt": "An interviewer asks which you use and why.",
        "reasoning": [
          "Aliases name any type, including unions.",
          "Interfaces describe object shapes and can be reopened.",
          "Consistency within a project matters most."
        ],
        "solution": "Aliases for unions and combinations, interfaces for object contracts, one style per codebase.",
        "result": "A precise answer with a decision rule.",
        "whyItWorks": "Judgement plus example beats memorised lists."
      }
    ],
    "guided": [
      {
        "prompt": "Finish the tracker: add a summary report function returning name, average and grade per student, sorted by average descending, with tests for empty scores and ties. Then run typecheck, lint and tests.",
        "hints": [
          "Summary type derives from Student with Pick plus computed fields.",
          "Sort a copy, never mutate the original array.",
          "Tests cover empty and tie cases."
        ],
        "solution": "type Summary = Pick<Student, 'id' | 'name'> & { average: number; grade: string };",
        "explanation": "Report prints ranked summaries; all gates pass."
      }
    ],
    "misconceptions": [
      "Finishing the project with any scattered through it means the patterns were copied, not learned.",
      "Interview answers without examples sound memorised; always attach a concrete case.",
      "A cheat sheet you cannot explain line by line is decoration."
    ],
    "transfer": "Teach one lesson to a friend in ten minutes, with a live error and fix; note where you stumbled.",
    "recap": [
      "Model shapes first; derive views with utility types.",
      "Pure calculations plus generic helpers stay testable.",
      "unknown, guard and Result secure every border.",
      "Cheat sheet: borders annotated, state discriminated, strict always, typecheck in CI."
    ],
    "practice": [
      {
        "prompt": "Interview: why unknown over any for fetch?",
        "solution": "unknown forces a runtime guard; any and assertions trust untrusted data blindly."
      },
      {
        "prompt": "Interview: interface versus type alias?",
        "solution": "Aliases name any type; interfaces describe object shapes and can reopen. Be consistent."
      },
      {
        "prompt": "Interview: why does a Vite build not prove types?",
        "solution": "Vite transpiles per file without checking; run tsc --noEmit in CI."
      },
      {
        "prompt": "Interview: when is any acceptable?",
        "solution": "Rarely, temporarily, at a guarded boundary, with a comment and a removal plan."
      },
      {
        "prompt": "Interview: how do you model loading state?",
        "solution": "A discriminated union: loading, ready with data, failed with message. No flag soup."
      },
      {
        "prompt": "Cheat sheet: the four gates?",
        "solution": "Typecheck, lint, test, build, in CI on every change."
      }
    ]
  }
};
