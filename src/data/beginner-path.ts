import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const BEGINNER_PATH_LESSONS: AcademicLesson[] = [
  {
    "id": "beginner-onramp-1",
    "courseId": "beginner-onramp",
    "module": 1,
    "title": "Using Campus on a phone or shared laptop",
    "outcome": "Use Campus safely on any device and keep your work without wasting data.",
    "minutes": 25,
    "lesson": "Many students share a laptop or learn mainly on a phone. You can still learn well if you sign out, protect your password, save copies, and plan downloads for Wi-Fi.",
    "example": "Ada finishes a lesson on a cafe laptop, exports her code, signs out, and continues at home on her phone.",
    "task": "Practise signing in, exporting one file, then signing out completely.",
    "questions": [
      {
        "prompt": "What should you do before leaving a shared laptop?",
        "options": [
          "Close tab only",
          "Sign out fully",
          "Minimise window",
          "Clear history only"
        ],
        "answer": 1,
        "why": "Signing out ends account access."
      },
      {
        "prompt": "Browser asks to save password on shared laptop. Choose?",
        "options": [
          "Save",
          "Never",
          "Later always",
          "Share it"
        ],
        "answer": 1,
        "why": "Saved passwords expose your account."
      },
      {
        "prompt": "Why use Wi-Fi for first Python lesson?",
        "options": [
          "Faster typing",
          "About 13MB download",
          "No password needed",
          "Better marks"
        ],
        "answer": 1,
        "why": "It is cached after first download."
      }
    ],
    "terms": [
      "cache: Stored copy reused later.",
      "export: Save a copy outside Campus.",
      "sign out: End account access properly."
    ]
  },
  {
    "id": "beginner-onramp-2",
    "courseId": "beginner-onramp",
    "module": 2,
    "title": "Typing code symbols",
    "outcome": "Type common code symbols accurately on a phone or laptop keyboard.",
    "minutes": 25,
    "lesson": "Code uses symbols you rarely type in chats. Quotes, brackets, colon, underscore, equals, and spaces all have exact jobs. Small typing changes can stop a correct idea from running.",
    "example": "print(\"Hello\") works, but Print(\"Hello\") fails because capital P makes a different name.",
    "task": "Type five short lines slowly, checking every symbol before running.",
    "questions": [
      {
        "prompt": "Which name is valid?",
        "options": [
          "my score",
          "my-score",
          "my_score",
          "my.score"
        ],
        "answer": 2,
        "why": "Underscore joins words in names."
      },
      {
        "prompt": "Why does Print fail in Python?",
        "options": [
          "Too long",
          "Case sensitive",
          "Needs colon",
          "Needs spaces"
        ],
        "answer": 1,
        "why": "print must be lowercase."
      },
      {
        "prompt": "What does indentation show?",
        "options": [
          "Decoration",
          "Line structure",
          "File size",
          "Data use"
        ],
        "answer": 1,
        "why": "Python uses it to group lines."
      }
    ],
    "terms": [
      "case sensitive: Capitals change meaning.",
      "indentation: Spaces showing grouped lines.",
      "variable: Name that stores a value."
    ]
  },
  {
    "id": "beginner-onramp-3",
    "courseId": "beginner-onramp",
    "module": 3,
    "title": "Files folders paths and extensions",
    "outcome": "Name, save, find, and back up your code files without confusion.",
    "minutes": 25,
    "lesson": "A file holds your work, a folder organises files, and a path is the address. The extension after the dot tells the computer what kind of file it is.",
    "example": "Documents/Campus/week1/hello.py is a Python file inside week1, inside Campus, inside Documents.",
    "task": "Create one Campus folder and save a named Python file inside it.",
    "questions": [
      {
        "prompt": "Which is a Python filename?",
        "options": [
          "hello.html",
          "hello.py",
          "hello py",
          "hello.txt.py.html"
        ],
        "answer": 1,
        "why": ".py marks Python files."
      },
      {
        "prompt": "In Documents/Campus/hello.py, what is Campus?",
        "options": [
          "File",
          "Extension",
          "Folder",
          "Program"
        ],
        "answer": 2,
        "why": "Campus contains hello.py."
      },
      {
        "prompt": "Best place for important coursework?",
        "options": [
          "Downloads forever",
          "Named Campus folder",
          "Desktop random",
          "Chat attachments only"
        ],
        "answer": 1,
        "why": "Organised folders are easier to find."
      }
    ],
    "terms": [
      "extension: Ending showing file type.",
      "folder: Container organising files.",
      "path: Address locating a file."
    ]
  },
  {
    "id": "beginner-onramp-4",
    "courseId": "beginner-onramp",
    "module": 4,
    "title": "Reading error messages",
    "outcome": "Read common Python errors calmly and fix the real cause.",
    "minutes": 30,
    "lesson": "Errors are information, not failure. Python usually tells you the line and type of problem. Read the last line first, then inspect that line before changing anything.",
    "example": "NameError: name 'scroe' is not defined points to a spelling mistake, not broken Python.",
    "task": "Break one working line on purpose, read the error, then fix it.",
    "questions": [
      {
        "prompt": "NameError usually means what?",
        "options": [
          "Wrong spacing",
          "Unknown name",
          "Wrong answer",
          "No internet"
        ],
        "answer": 1,
        "why": "Often a misspelt variable name."
      },
      {
        "prompt": "Which error runs but answers wrongly?",
        "options": [
          "Syntax",
          "Logic",
          "Indentation",
          "Name"
        ],
        "answer": 1,
        "why": "Logic errors produce wrong results."
      },
      {
        "prompt": "First step with a long error?",
        "options": [
          "Delete code",
          "Read last line",
          "Restart phone",
          "Change everything"
        ],
        "answer": 1,
        "why": "It names the problem type."
      }
    ],
    "terms": [
      "syntax: Rules for writing code.",
      "runtime: While the program runs.",
      "logic error: Wrong thinking, wrong answer."
    ]
  },
  {
    "id": "leave-browser-1",
    "courseId": "leave-browser",
    "module": 1,
    "title": "Install Python Safely",
    "outcome": "Install Python from the official source and verify it works.",
    "minutes": 30,
    "lesson": "Campus runs Python in your browser. On your own computer you install it once, then run files offline. This lesson covers the safe source, the key Windows checkbox, and honest Android options.",
    "example": "python --version replies with a version line.",
    "task": "Install Python, or confirm python3 works, and note the version reply.",
    "questions": [
      {
        "prompt": "Where should you download Python?",
        "options": [
          "Any site",
          "python.org",
          "A chat link",
          "A file group"
        ],
        "answer": 1,
        "why": "It is the official safe source."
      },
      {
        "prompt": "The PATH checkbox lets the terminal do what?",
        "options": [
          "Run faster",
          "Find Python by name",
          "Install VS Code",
          "Create files"
        ],
        "answer": 1,
        "why": "PATH is the command search list."
      },
      {
        "prompt": "Easiest Python option on Android?",
        "options": [
          "Windows installer",
          "Campus in the browser",
          "No browser",
          "A new phone"
        ],
        "answer": 1,
        "why": "Terminal apps exist but are fiddly."
      }
    ],
    "terms": [
      "PATH: Folders searched when you type a command.",
      "Terminal: Text window for typing commands."
    ]
  },
  {
    "id": "leave-browser-2",
    "courseId": "leave-browser",
    "module": 2,
    "title": "Terminal Basics",
    "outcome": "Navigate folders, create a project folder, and stop programs safely.",
    "minutes": 35,
    "lesson": "The terminal moves you around your computer by typing instead of clicking. A few commands cover most beginner work: where you are, listing files, changing folder, making folders, and stopping stuck programs.",
    "example": "mkdir campus-projects, then cd campus-projects.",
    "task": "Create campus-projects, enter it, list it, return up.",
    "questions": [
      {
        "prompt": "Which command creates a folder?",
        "options": [
          "cd",
          "mkdir",
          "ls",
          "pwd"
        ],
        "answer": 1,
        "why": "mkdir means make directory."
      },
      {
        "prompt": "cd .. does what?",
        "options": [
          "Deletes folder",
          "Moves up one level",
          "Lists files",
          "Stops Python"
        ],
        "answer": 1,
        "why": "Two dots mean the parent folder."
      },
      {
        "prompt": "Stop a running terminal program with?",
        "options": [
          "Space bar",
          "Ctrl+C",
          "Typing delete",
          "Closing laptop"
        ],
        "answer": 1,
        "why": "Ctrl+C interrupts it."
      }
    ],
    "terms": [
      "Prompt: Line waiting for your command.",
      "Path: Address of a file or folder."
    ]
  },
  {
    "id": "leave-browser-3",
    "courseId": "leave-browser",
    "module": 3,
    "title": "Run a .py File",
    "outcome": "Create hello.py, run it, and fix working directory errors.",
    "minutes": 30,
    "lesson": "In Campus you press Run. On your computer you save code in a .py file and ask Python to run it from the terminal. print and input work exactly as before; most early errors are wrong-folder mistakes.",
    "example": "python hello.py asks your name and greets you.",
    "task": "Run hello.py, then run it from the wrong folder and fix it.",
    "questions": [
      {
        "prompt": "Correct Python filename?",
        "options": [
          "hello.txt",
          "hello.py",
          "hello py",
          "hello"
        ],
        "answer": 1,
        "why": "Python files end in .py."
      },
      {
        "prompt": "No such file error: check first?",
        "options": [
          "Internet",
          "Current folder",
          "Keyboard",
          "Battery"
        ],
        "answer": 1,
        "why": "You are probably elsewhere."
      },
      {
        "prompt": "input in the terminal?",
        "options": [
          "Unavailable",
          "Waits for typing, like Campus",
          "Reads minds",
          "Online only"
        ],
        "answer": 1,
        "why": "It behaves as in Campus."
      }
    ],
    "terms": [
      ".py file: Text file containing Python code.",
      "Working directory: Folder your terminal stands in."
    ]
  },
  {
    "id": "leave-browser-4",
    "courseId": "leave-browser",
    "module": 4,
    "title": "VS Code Basics",
    "outcome": "Open a project folder, edit, save, and run Python inside VS Code.",
    "minutes": 35,
    "lesson": "VS Code is a free editor for programming, with coloured code and a built-in terminal. Open your project folder, save before running, choose extensions carefully, and format code for a professional workflow.",
    "example": "Open folder, save hello.py, run below the code.",
    "task": "Open campus-projects in VS Code and run hello.py inside it.",
    "questions": [
      {
        "prompt": "Open what for a project?",
        "options": [
          "One file",
          "Project folder",
          "Recycle bin",
          "Browser tab"
        ],
        "answer": 1,
        "why": "Folder shows whole project, sets paths."
      },
      {
        "prompt": "Why save before running?",
        "options": [
          "Python runs saved file",
          "Saving speeds Python",
          "Terminal demands it",
          "Changes language"
        ],
        "answer": 0,
        "why": "Unsaved edits are invisible."
      },
      {
        "prompt": "Safest extension approach?",
        "options": [
          "Install all",
          "Few, trusted publishers",
          "Random links",
          "None ever"
        ],
        "answer": 1,
        "why": "Extensions run code on your machine."
      }
    ],
    "terms": [
      "Editor: Program for writing code files.",
      "Extension: Add-on giving extra editor features."
    ]
  },
  {
    "id": "leave-browser-5",
    "courseId": "leave-browser",
    "module": 5,
    "title": "Git Init and Commit",
    "outcome": "Initialise a repository, stage, commit, and view history.",
    "minutes": 40,
    "lesson": "Git records snapshots of your project, so you can see changes, undo mistakes, and prove progress. Learn local basics first: init, status, add, commit, history, and never committing secrets. GitHub is optional later.",
    "example": "git add hello.py, then commit, records the program.",
    "task": "Init Git in campus-projects, commit files, view log. GitHub optional next.",
    "questions": [
      {
        "prompt": "git init does what?",
        "options": [
          "Uploads code",
          "Starts tracking folder",
          "Deletes files",
          "Runs Python"
        ],
        "answer": 1,
        "why": "It creates hidden history storage."
      },
      {
        "prompt": "Stage hello.py with?",
        "options": [
          "git log",
          "git add hello.py",
          "git status",
          "git init"
        ],
        "answer": 1,
        "why": "add prepares the commit."
      },
      {
        "prompt": "Never commit what?",
        "options": [
          ".py files",
          "Passwords and API keys",
          "Messages",
          "README"
        ],
        "answer": 1,
        "why": "Leaked secrets must be replaced."
      }
    ],
    "terms": [
      "Repository: Project folder tracked by Git.",
      "Commit: Saved snapshot with a message."
    ]
  }
];

export const BEGINNER_PATH_DEEP: Record<string, DeepLesson> = {
  "beginner-onramp-1": {
    "prerequisites": [
      "None. This is the starting point."
    ],
    "sections": [
      {
        "heading": "Sign out every time",
        "explanation": "On a shared laptop, closing the tab is not enough. Another person may reopen Campus and see your account. Always use Sign out, then check that the login page appears before you leave.",
        "checkpoint": "Can you find Sign out without help?"
      },
      {
        "heading": "Never save the password",
        "explanation": "If the browser asks to save your password on a shared device, choose Never or Not now. Saved passwords let the next user enter your account. On your own phone, a lock screen still matters.",
        "checkpoint": "What will you tap when asked to save?"
      },
      {
        "heading": "Save and export your work",
        "explanation": "Do not trust one device. Export or download important code, then keep a copy in your phone files, email, or cloud storage if you use one. Cloud backup is optional, but a second copy is wise.",
        "checkpoint": "Where is your second copy kept?"
      },
      {
        "heading": "Protect your data",
        "explanation": "The first Python download is about 13MB, then it is cached on that device for later lessons. Download it on school or home Wi-Fi when possible. Avoid clearing browser data, or it may download again.",
        "checkpoint": "When will you do the first download?"
      }
    ],
    "workedExamples": [
      {
        "title": "Leaving a shared laptop",
        "prompt": "You finished practising and your friend needs the laptop.",
        "reasoning": [
          "Export your code first.",
          "Sign out of Campus.",
          "Confirm the login page shows."
        ],
        "solution": "Export, sign out, close the tab.",
        "result": "Your account and work stay private.",
        "whyItWorks": "Signing out ends access for the next user."
      },
      {
        "title": "Saving data on first use",
        "prompt": "You have little mobile data and Python has not loaded yet.",
        "reasoning": [
          "Wait for campus Wi-Fi.",
          "Open a Python lesson once.",
          "Let the download finish fully."
        ],
        "solution": "Load Python once on Wi-Fi.",
        "result": "Later lessons reuse the cached copy.",
        "whyItWorks": "Caching avoids repeated large downloads."
      }
    ],
    "guided": [
      {
        "explanation": "This order protects both your files and account.",
        "hints": [
          "Start with saving work.",
          "Include the password choice.",
          "End by checking sign out."
        ],
        "prompt": "Write your safe routine for a shared laptop in four steps.",
        "solution": "Export code, refuse password saving, sign out, confirm login page."
      }
    ],
    "misconceptions": [
      "Closing a tab signs me out automatically.",
      "Saving passwords is safe if I trust people.",
      "Python downloads 13MB every lesson."
    ],
    "transfer": "Teach a classmate the sign out routine and watch them repeat it.",
    "recap": [
      "Export before leaving.",
      "Never save shared passwords.",
      "Always sign out fully.",
      "Use Wi-Fi for first download."
    ]
  },
  "beginner-onramp-2": {
    "prerequisites": [
      "Using Campus on a phone or shared laptop."
    ],
    "sections": [
      {
        "heading": "Quotes and brackets",
        "explanation": "Text needs matching quotes, like \"Ada\". Brackets must come in pairs: parentheses (), square brackets [], and curly braces {}. On a phone, long press keys or open the symbols page to find them.",
        "code": "print(\"Ada\")",
        "checkpoint": "Are both quotes and brackets paired?"
      },
      {
        "heading": "Colon underscore and equals",
        "explanation": "A colon starts a block after if or for. Underscore joins words in names, like my_score. Equals stores a value, so score = 10 means score now holds 10, not a maths question.",
        "code": "my_score = 10",
        "checkpoint": "Can you type underscore without spaces?"
      },
      {
        "heading": "Indentation means structure",
        "explanation": "Spaces at the start of a line show which lines belong together. Use four spaces consistently, or use the editor indent key. Do not mix random spaces, because Python reads indentation as instructions.",
        "code": "if score > 5:\n    print(\"Pass\")",
        "checkpoint": "Which line is indented, and why?"
      },
      {
        "heading": "Turn off helpful typing",
        "explanation": "Autocapitalise and autocorrect help chats but harm code. They may change print to Print or straight quotes to curly quotes. Turn them off for coding, or check every word. Code is case sensitive.",
        "checkpoint": "Is autocapitalise off in your editor?"
      }
    ],
    "workedExamples": [
      {
        "title": "Fixing capital letters",
        "prompt": "Print(\"Hello\") gives an error. Why?",
        "reasoning": [
          "Read the name carefully.",
          "Notice capital P.",
          "Python names are case sensitive."
        ],
        "solution": "print(\"Hello\")",
        "result": "Hello",
        "whyItWorks": "Only lowercase print is the known command."
      },
      {
        "title": "Naming a variable",
        "prompt": "Store a student score using a clear name.",
        "reasoning": [
          "Join words with underscore.",
          "Use equals to store.",
          "Keep letters lowercase."
        ],
        "solution": "student_score = 18",
        "result": "student_score holds 18.",
        "whyItWorks": "Underscore is allowed, spaces are not."
      }
    ],
    "guided": [
      {
        "explanation": "Quotes mark text, no quotes means use the variable.",
        "hints": [
          "Use my_name as the name.",
          "Put text in quotes.",
          "Print the name without quotes."
        ],
        "prompt": "Type code that stores your name and prints it.",
        "solution": "my_name = \"Ada\"\nprint(my_name)"
      }
    ],
    "misconceptions": [
      "Capital and small letters mean the same.",
      "Curly phone quotes work like straight quotes.",
      "Indentation is only for neatness."
    ],
    "transfer": "Find colon, underscore, and both brackets on your keyboard without searching.",
    "recap": [
      "Pair quotes and brackets.",
      "Underscore joins name words.",
      "Indentation shows structure.",
      "Turn off autocorrect for code."
    ]
  },
  "beginner-onramp-3": {
    "prerequisites": [
      "Typing code symbols accurately."
    ],
    "sections": [
      {
        "heading": "Name files clearly",
        "explanation": "Use short lowercase names with underscores, like week1_hello.py. Avoid spaces and vague names like final2 or newfile. A clear name tells future you what is inside without opening it.",
        "checkpoint": "Does your filename explain itself?"
      },
      {
        "heading": "Extensions show file type",
        "explanation": "The part after the final dot is the extension. Use .py for Python and .html for web pages. Changing hello.py to hello.html does not convert code, it only confuses programs opening it.",
        "code": "hello.py\nindex.html",
        "checkpoint": "Which extension fits Python code?"
      },
      {
        "heading": "Read a path backwards",
        "explanation": "A path lists folders from outside to inside, separated by slashes. Read the last part first to see the file, then move left to see where it lives. This helps when two files share one name.",
        "code": "Documents/Campus/hello.py",
        "checkpoint": "Which folder directly holds hello.py?"
      },
      {
        "heading": "Escape Downloads chaos",
        "explanation": "Downloads fills with exports named file, file1, and file2. Move important work into your Campus folder at once, rename it, and keep a backup copy elsewhere. Exporting again should replace confusion, not add to it.",
        "checkpoint": "Is your latest work outside Downloads?"
      }
    ],
    "workedExamples": [
      {
        "title": "Choosing a good name",
        "prompt": "Rename a Python exercise about student scores.",
        "reasoning": [
          "Say what it contains.",
          "Join words with underscores.",
          "End with .py extension."
        ],
        "solution": "student_scores.py",
        "result": "The purpose is clear immediately.",
        "whyItWorks": "Clear names prevent opening wrong files."
      },
      {
        "title": "Finding the right copy",
        "prompt": "Two files are both named hello.py. Which is yours?",
        "reasoning": [
          "Compare their full paths.",
          "Check the parent folder.",
          "Open the Campus folder copy."
        ],
        "solution": "Documents/Campus/hello.py",
        "result": "You edit the intended file.",
        "whyItWorks": "Paths distinguish identical filenames."
      }
    ],
    "guided": [
      {
        "explanation": "Folders come before the file they contain.",
        "hints": [
          "Start with Documents.",
          "Add Campus folder next.",
          "End with the filename."
        ],
        "prompt": "Write a path for a web page called about.html in Campus.",
        "solution": "Documents/Campus/about.html"
      }
    ],
    "misconceptions": [
      "Renaming extension converts the file type.",
      "Downloads is a safe long term folder.",
      "Same filename always means same file."
    ],
    "transfer": "Rename three messy downloads and move them into proper folders.",
    "recap": [
      "Name files clearly.",
      "Extension shows file type.",
      "Path is the address.",
      "Back up outside Downloads."
    ]
  },
  "beginner-onramp-4": {
    "prerequisites": [
      "Typing code symbols accurately."
    ],
    "sections": [
      {
        "heading": "Three kinds of errors",
        "explanation": "Syntax errors break language rules, so code will not start. Runtime errors happen while code runs. Logic errors run but give wrong answers, like adding instead of multiplying, so no message appears.",
        "checkpoint": "Which kind gives no message?"
      },
      {
        "heading": "Read last line first",
        "explanation": "Long error text ends with the key message, such as SyntaxError or NameError. Read that first, note the line number, then look at that exact line. Earlier lines mostly show where Python was working.",
        "checkpoint": "What two facts do you note first?"
      },
      {
        "heading": "Know common error names",
        "explanation": "SyntaxError means invalid code form. NameError means an unknown or misspelt name. TypeError means wrong kind of value, like adding text to a number. IndentationError means spacing structure is wrong.",
        "code": "score = \"10\" + 5",
        "checkpoint": "Which error would that code cause?"
      },
      {
        "heading": "Predict run compare",
        "explanation": "Before running, predict the result. Run once, compare actual with predicted, then change one thing only. Changing many lines at once hides which fix worked and often creates new errors.",
        "checkpoint": "What will you change first, only one thing?"
      }
    ],
    "workedExamples": [
      {
        "title": "Fixing a NameError",
        "prompt": "print(scroe) fails after score = 10.",
        "reasoning": [
          "Read last line first.",
          "Compare spellings carefully.",
          "scroe differs from score."
        ],
        "solution": "print(score)",
        "result": "10",
        "whyItWorks": "Names must match exactly."
      },
      {
        "title": "Fixing a TypeError",
        "prompt": "total = \"10\" + 5 fails. Why?",
        "reasoning": [
          "Quotes make text.",
          "5 is a number.",
          "Text plus number is invalid."
        ],
        "solution": "total = 10 + 5",
        "result": "total holds 15.",
        "whyItWorks": "Both values must be numbers."
      }
    ],
    "guided": [
      {
        "explanation": "Colon starts the block, indentation groups it.",
        "hints": [
          "Look for missing colon.",
          "Indent the print line.",
          "Use four spaces."
        ],
        "prompt": "Fix this code: if score > 5 print(\"Pass\")",
        "solution": "if score > 5:\n    print(\"Pass\")"
      }
    ],
    "misconceptions": [
      "Errors mean I cannot code.",
      "The first error line matters most.",
      "Wrong answer means Python is broken."
    ],
    "transfer": "Keep a small error diary: message, cause, and fix for one week.",
    "recap": [
      "Read last line first.",
      "Note the line number.",
      "Change one thing only.",
      "Predict before running."
    ]
  },
  "leave-browser-1": {
    "prerequisites": [
      "Computer Programming I, or equivalent Python basics."
    ],
    "sections": [
      {
        "heading": "Get Python from python.org",
        "explanation": "Always download Python from python.org, the official home of the language. Avoid random download sites, which may bundle unwanted software or old copies. Choose the download for your system: Windows, macOS, or Linux. If a school or cafe computer blocks installing software, do not fight it. Keep using Campus there and install Python on a machine where you have permission. A normal install needs no payment and no account. Take your time with this step.",
        "checkpoint": "Which website should you download Python from?"
      },
      {
        "heading": "Windows: tick Add to PATH",
        "explanation": "Run the installer you downloaded. On the first screen, before clicking Install, tick the checkbox labelled Add python.exe to PATH. PATH is the list of places Windows searches when you type a command. Without that tick, Python may be installed but the terminal still says python is not recognised, which confuses many beginners. If you already installed without it, run the installer again and tick the box this time. This small habit prevents bigger confusion.",
        "checkpoint": "What must you tick on the first installer screen?"
      },
      {
        "heading": "macOS and Linux may already have it",
        "explanation": "Many macOS and Linux computers already include Python, usually under the name python3 instead of python. That is normal, not a fault. Open the Terminal app and try the version command below before downloading anything. If it answers with a version, you are ready and can skip installing. If it reports the command is not found, download from python.org or use your system package manager, then test again. You will use this again soon.",
        "code": "python3 --version",
        "checkpoint": "Which command name do you try first on Linux?"
      },
      {
        "heading": "Verify, and Android honestly",
        "explanation": "After installing, open a fresh terminal or Command Prompt window and ask Python for its version. A reply naming Python means the install works and the terminal can find it. On Android there is no official python.org installer like on Windows. Terminal apps exist and can run Python, but setup is fiddly and typing code on a small screen is slow. For phone-only study, Campus in the browser remains easiest. Practise it once before moving on.",
        "code": "python --version",
        "checkpoint": "What reply proves the install worked?"
      }
    ],
    "workedExamples": [
      {
        "title": "Windows install done right",
        "prompt": "Ada installs Python on Windows.",
        "reasoning": [
          "Download only from python.org.",
          "Tick Add python.exe to PATH.",
          "Open a fresh Command Prompt."
        ],
        "solution": "python --version",
        "result": "A line naming Python and its version appears.",
        "whyItWorks": "PATH lets Windows find Python by name."
      },
      {
        "title": "Check first on Linux",
        "prompt": "Tunde is unsure if his Linux laptop has Python.",
        "reasoning": [
          "Open Terminal before downloading.",
          "Try the python3 name.",
          "A version reply means no install needed."
        ],
        "solution": "python3 --version",
        "result": "Python is confirmed ready.",
        "whyItWorks": "Checking first avoids a needless install."
      }
    ],
    "guided": [
      {
        "explanation": "Without PATH, installed Python stays invisible to the terminal.",
        "hints": [
          "Think of the first installer screen.",
          "It is a finding problem, not broken Python.",
          "Reinstalling is safe."
        ],
        "prompt": "A friend installed Python on Windows, but the terminal says python is not recognised. Give the likely cause and fix.",
        "solution": "PATH was not ticked. Reinstall, tick Add python.exe to PATH, open a fresh terminal, test again."
      }
    ],
    "misconceptions": [
      "Python costs money. It is free from python.org.",
      "Not recognised means Python is broken. It usually means PATH.",
      "Android has the same official installer. It does not."
    ],
    "transfer": "Use the same habit for any tool: official source, then verify.",
    "recap": [
      "Download only from python.org.",
      "Tick Add python.exe to PATH.",
      "macOS and Linux often use python3.",
      "Verify with a version command."
    ]
  },
  "leave-browser-2": {
    "prerequisites": [
      "Install Python safely."
    ],
    "sections": [
      {
        "heading": "The prompt and where you are",
        "explanation": "When you open a terminal, the line waiting for your typing is called the prompt. It often shows your current folder, the place your commands act on. Two commands answer basic questions. pwd prints the full path of the current folder on macOS and Linux. On Windows Command Prompt, typing cd with nothing after it shows the current folder. Knowing where you are prevents most file not found confusion later on. That is the whole idea here.",
        "code": "pwd",
        "checkpoint": "Which command shows your folder on Linux?"
      },
      {
        "heading": "List and move: ls, dir, cd",
        "explanation": "To see what is inside the current folder, use ls on macOS and Linux, or dir on Windows. To move into a folder, type cd followed by its name. cd .. moves up one level to the parent folder. On macOS and Linux, cd ~ returns toward your home folder. Move in small steps and list files often, so you always know exactly where you stand before running anything. Take your time with this step.",
        "code": "ls\ncd projects\ncd ..",
        "checkpoint": "How do you move up one level?"
      },
      {
        "heading": "Make folders and paths",
        "explanation": "mkdir creates a new folder, so mkdir campus-projects makes one inside your current folder. A path is an address for a file or folder. A short path like projects/hello.py is relative, meaning it starts from where you are now. A full path starts from the root of the drive or system and works from anywhere. Most beginner errors come from using a relative path while standing in the wrong folder. This small habit prevents bigger confusion.",
        "code": "mkdir campus-projects",
        "checkpoint": "What does a relative path start from?"
      },
      {
        "heading": "Quotes and Ctrl+C",
        "explanation": "Folder names with spaces confuse the terminal, because a space usually separates parts of a command. Wrap such names in quotes, for example cd \"My Projects\", so the terminal treats the whole name as one item. If a program runs forever or you started the wrong thing, press Ctrl+C to interrupt it and return to the prompt. Ctrl+C stops the program; it does not delete your files or harm the computer. You will use this again soon.",
        "code": "cd \"My Projects\"",
        "checkpoint": "How do you enter a folder with a space in its name?"
      }
    ],
    "workedExamples": [
      {
        "title": "Create a project folder",
        "prompt": "Make a clean folder for practice files.",
        "reasoning": [
          "Check where you are.",
          "Create it with mkdir.",
          "Enter and list it."
        ],
        "solution": "pwd\nmkdir campus-projects\ncd campus-projects\nls",
        "result": "You are inside a new empty folder.",
        "whyItWorks": "Checking first avoids creating it in the wrong place."
      },
      {
        "title": "Folder with a space",
        "prompt": "cd My Projects fails.",
        "reasoning": [
          "The space splits the name.",
          "Quotes keep it together.",
          "List files to confirm arrival."
        ],
        "solution": "cd \"My Projects\"\ndir",
        "result": "You enter My Projects successfully.",
        "whyItWorks": "Quotes make the name one item."
      }
    ],
    "guided": [
      {
        "explanation": "One job per command: create, enter, inspect, leave.",
        "hints": [
          "mkdir creates, cd moves.",
          "List with ls or dir.",
          "Up is cd .."
        ],
        "prompt": "Create a folder called practice, enter it, list it, then move back up.",
        "solution": "mkdir practice\ncd practice\nls\ncd .."
      }
    ],
    "misconceptions": [
      "Opening the terminal damages files. It only runs typed commands.",
      "cd .. deletes a folder. It only moves up.",
      "Ctrl+C copies text here. It interrupts programs."
    ],
    "transfer": "These commands work unchanged in VS Code and on servers.",
    "recap": [
      "pwd or cd shows where you are.",
      "ls or dir lists; cd moves.",
      "mkdir creates; paths are addresses.",
      "Quote spaces; Ctrl+C stops programs."
    ]
  },
  "leave-browser-3": {
    "prerequisites": [
      "Terminal basics."
    ],
    "sections": [
      {
        "heading": "Create hello.py",
        "explanation": "Open a plain text editor, type a short program, and save it as hello.py inside your campus-projects folder. The .py ending tells the computer this is a Python file. Avoid saving it as hello.py.txt, which can happen when your editor hides file endings. Keep the name lowercase with no spaces. Simple names make terminal commands easier and avoid the quote problems you met in the previous lesson. Practise it once before moving on.",
        "code": "name = input(\"Your name: \")\nprint(\"Hello,\", name)",
        "checkpoint": "What ending must a Python file have?"
      },
      {
        "heading": "Run it from the terminal",
        "explanation": "Open a terminal, move into the folder holding hello.py with cd, then run python hello.py on Windows or python3 hello.py on many macOS and Linux systems. Python reads the file from top to bottom and runs it. Output appears in the terminal, and input pauses there waiting for you to type and press Enter, exactly like Campus. When the program ends, the prompt returns for your next command. That is the whole idea here.",
        "code": "cd campus-projects\npython hello.py",
        "checkpoint": "Which command runs hello.py on Windows?"
      },
      {
        "heading": "Working directory mistakes",
        "explanation": "If the terminal says it cannot open hello.py or that no such file exists, Python is usually fine; you are standing in the wrong folder. The terminal only finds hello.py if it sits in your current folder, unless you give a longer path. Fix it by checking where you are, listing files to confirm hello.py is present, and using cd to reach the right folder before running again. Take your time with this step.",
        "code": "pwd\nls",
        "checkpoint": "First check when a file is not found?"
      },
      {
        "heading": "Same Python as Campus",
        "explanation": "Nothing about the language changes outside the browser. Variables, loops, functions, print, and input behave the same, and error messages point to line numbers in your file. The differences are practical: you choose where files live, you can keep many files, and programs run offline. Edit the file, save it, and run the command again to see each change. That edit, save, run loop is everyday programming. This small habit prevents bigger confusion.",
        "checkpoint": "Which three steps repeat as you improve code?"
      }
    ],
    "workedExamples": [
      {
        "title": "First successful run",
        "prompt": "hello.py is in campus-projects; you are at home.",
        "reasoning": [
          "Move into its folder.",
          "List files to confirm it.",
          "Run and answer input."
        ],
        "solution": "cd campus-projects\nls\npython hello.py",
        "result": "Terminal asks your name, prints greeting.",
        "whyItWorks": "Python finds files in your current folder."
      },
      {
        "title": "Fix file not found",
        "prompt": "python hello.py reports no such file.",
        "reasoning": [
          "Check current folder.",
          "List files; it is absent.",
          "Move to campus-projects, rerun."
        ],
        "solution": "pwd\nls\ncd campus-projects\npython hello.py",
        "result": "Program runs normally.",
        "whyItWorks": "The error was location, not code."
      }
    ],
    "guided": [
      {
        "explanation": "Run python greet.py from its folder; input and print match Campus.",
        "hints": [
          "input asks, print replies.",
          "Save in campus-projects as .py.",
          "Run from inside that folder."
        ],
        "prompt": "Create greet.py asking for a city and printing a welcome, then run it.",
        "solution": "city = input(\"Your city: \")\nprint(\"Welcome from\", city)"
      }
    ],
    "misconceptions": [
      "Double-clicking is the normal run method. Terminal shows errors clearly.",
      "File not found means broken Python. Usually wrong folder.",
      "Local Python is a different language. It is identical."
    ],
    "transfer": "Every later project starts with folder, file, run command.",
    "recap": [
      "Save code ending in .py.",
      "Run python or python3 plus filename.",
      "Run from the file's folder.",
      "Repeat edit, save, run."
    ]
  },
  "leave-browser-4": {
    "prerequisites": [
      "Run a .py file."
    ],
    "sections": [
      {
        "heading": "Open the folder, not just the file",
        "explanation": "In VS Code, choose File, then Open Folder, and select campus-projects. The sidebar then shows every file in the project, and search and the terminal start in the right place. Opening only one file hides the rest of the project and causes path confusion later. Think of the folder as the project and files as pages inside it. One folder per project keeps school work and experiments tidy and easy to find.",
        "checkpoint": "What should you open for a project?"
      },
      {
        "heading": "The integrated terminal",
        "explanation": "VS Code includes a terminal panel, opened from the Terminal menu. It behaves like the terminal from earlier lessons, with one advantage: it usually starts inside your open folder, so python hello.py finds the file immediately. You can keep code above and output below, fix an error, and run again without switching windows. All your commands, cd, ls or dir, and Ctrl+C, work here completely unchanged. You will use this again soon.",
        "code": "python hello.py",
        "checkpoint": "Why does this terminal find your file easily?"
      },
      {
        "heading": "Save before you run",
        "explanation": "Python runs the saved file on disk, not the unsaved text on your screen. If you edit code and run without saving, you test the old version and may chase a bug you already fixed. A dot on the file tab means unsaved changes. Press Ctrl+S on Windows and Linux, or Cmd+S on macOS, before every run. Many programmers also enable autosave in settings so this step happens automatically each time. Practise it once before moving on.",
        "checkpoint": "What does a dot on the tab mean?"
      },
      {
        "heading": "Extensions and formatting",
        "explanation": "Extensions add features, and the official Python extension from Microsoft is the useful one to start with. Install few extensions, only from publishers you trust, because each one runs code on your computer and too many slow the editor. Formatting keeps indentation and spacing consistent; use Format Document from the Command Palette and let the editor fix layout while you focus on logic. Clean layout makes errors far easier to spot. That is the whole idea here.",
        "checkpoint": "Why install extensions carefully?"
      }
    ],
    "workedExamples": [
      {
        "title": "Edit and run in one window",
        "prompt": "Change hello.py greeting and test it.",
        "reasoning": [
          "Open campus-projects folder.",
          "Edit, then save.",
          "Run in integrated terminal."
        ],
        "solution": "python hello.py",
        "result": "New greeting appears below the code.",
        "whyItWorks": "Saving ensures Python reads latest code."
      },
      {
        "title": "Bug already fixed, still failing",
        "prompt": "You fixed a typo but error remains.",
        "reasoning": [
          "Notice dot on tab.",
          "Fix was never saved.",
          "Save and rerun."
        ],
        "solution": "Ctrl+S, then python hello.py",
        "result": "Error disappears.",
        "whyItWorks": "Python cannot run unsaved screen text."
      }
    ],
    "guided": [
      {
        "explanation": "Working inside the open folder keeps paths simple.",
        "hints": [
          "Use Open Folder.",
          "Create file from sidebar.",
          "Save before running."
        ],
        "prompt": "Open campus-projects, create notes.py printing your study goal, save, run it in the integrated terminal.",
        "solution": "print(\"My goal: finish Programming I\")"
      }
    ],
    "misconceptions": [
      "VS Code is Python. It is only an editor.",
      "More extensions always help. They can slow and risk.",
      "Running tests screen text. It tests saved file."
    ],
    "transfer": "This folder, save, terminal workflow matches professional teams.",
    "recap": [
      "Open the project folder.",
      "Run from integrated terminal.",
      "Save before every run.",
      "Few trusted extensions; format code."
    ]
  },
  "leave-browser-5": {
    "prerequisites": [
      "VS Code basics."
    ],
    "sections": [
      {
        "heading": "What a repository is",
        "explanation": "A repository, or repo, is a project folder that Git watches. Running git init inside campus-projects creates a hidden .git folder where Git stores history. Your files stay where they are; Git simply begins tracking changes. Initialise once per project, inside the project folder itself, not your home folder. If Git is not installed, download it from git-scm.com, then return to the terminal and try the command again. Take your time with this step.",
        "code": "cd campus-projects\ngit init",
        "checkpoint": "What does git init create?"
      },
      {
        "heading": "Status and staging",
        "explanation": "git status is your dashboard. It lists new files, changed files, and what is ready to commit. Before committing, stage the files for the next snapshot using git add, for example git add hello.py, or git add . for everything in the folder. Staging lets you choose exactly what belongs in each snapshot instead of saving random half-finished work by accident. Run status again to confirm your choices. This small habit prevents bigger confusion.",
        "code": "git status\ngit add hello.py",
        "checkpoint": "What does staging mean?"
      },
      {
        "heading": "Commit and history",
        "explanation": "git commit saves the staged snapshot into history with a message explaining why. Write short, honest messages like Add greeting program or Fix input prompt, so future you understands the change. Afterwards, git log shows your history, newest first; press q to leave that view. Small, frequent commits with clear messages are far more useful than one giant commit saved at the very end of a project. You will use this again soon.",
        "code": "git commit -m \"Add greeting program\"\ngit log",
        "checkpoint": "What makes a good commit message?"
      },
      {
        "heading": "What not to commit",
        "explanation": "Never commit secrets: passwords, API keys, private tokens, or files containing them. Once committed and shared, a secret is hard to take back, so treat any leaked key as compromised and replace it. Also avoid huge generated files and personal documents unrelated to the project. A .gitignore file lists patterns Git should skip. When unsure, run git status and read the file list carefully before adding everything. Practise it once before moving on.",
        "checkpoint": "Name two things never to commit."
      }
    ],
    "workedExamples": [
      {
        "title": "First commit",
        "prompt": "hello.py works; save it in history.",
        "reasoning": [
          "Initialise Git in project folder.",
          "Check status, stage hello.py.",
          "Commit clearly, view log."
        ],
        "solution": "git init\ngit add hello.py\ngit commit -m \"Add greeting program\"\ngit log",
        "result": "Log shows your first commit.",
        "whyItWorks": "Status, add, commit records history."
      },
      {
        "title": "Second snapshot",
        "prompt": "You improved the greeting.",
        "reasoning": [
          "Status shows modified file.",
          "Stage the change.",
          "Commit describing improvement."
        ],
        "solution": "git status\ngit add hello.py\ngit commit -m \"Improve greeting message\"",
        "result": "History holds two snapshots.",
        "whyItWorks": "Each commit is one understandable step."
      }
    ],
    "guided": [
      {
        "explanation": "Status confirms, add stages, commit saves history.",
        "hints": [
          "Check status first.",
          "Stage only about.py.",
          "Message says what you added."
        ],
        "prompt": "Create about.py printing your name and course, then commit it.",
        "solution": "git status\ngit add about.py\ngit commit -m \"Add about program\""
      }
    ],
    "misconceptions": [
      "Git equals GitHub. Git is local; GitHub optional online.",
      "git add saves history. Commit saves snapshot.",
      "Deleting secrets later erases history. Old commits keep them."
    ],
    "transfer": "Coursework and jobs expect Git history as proof of work.",
    "recap": [
      "git init starts a repository.",
      "status shows; add stages.",
      "commit saves with clear message.",
      "Never commit secrets."
    ]
  }
};
