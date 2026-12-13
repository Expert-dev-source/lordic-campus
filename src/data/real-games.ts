import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const GAMES_LESSONS: AcademicLesson[] = [
  {
    "id": "game-development-1",
    "courseId": "game-development",
    "module": 1,
    "title": "Design first: the game loop and state",
    "outcome": "Design a small game as states, a loop of update and draw, and clear win and lose rules before writing code.",
    "minutes": 55,
    "lesson": "Every game, from a phone snake game to a big console title, repeats three steps: read input, update the world, draw the result. Around that loop sit states such as menu, playing, paused and game over. Good design names the states, the rules for moving between them, and what the player is trying to do, before any drawing code exists.",
    "example": "A danfo-dodging game for Akure roads: states are menu, playing and over. Each frame the bus moves, traffic moves, a crash ends the run, and passing ten cars wins a level.",
    "task": "On paper, design a tiny game from campus life. List its states, allowed moves between states, the goal, the lose condition, and what changes every frame.",
    "questions": [
      {
        "prompt": "What are the three repeating steps of a game loop?",
        "options": [
          "Draw, save, print",
          "Input, update, draw",
          "Load, compile, deploy",
          "Menu, shop, settings"
        ],
        "answer": 1,
        "why": "The loop reads input, updates the world, then draws the new picture, many times per second."
      },
      {
        "prompt": "Why model menu, playing and game over as states?",
        "options": [
          "It makes graphics prettier",
          "It stops invalid moves, like pausing from the menu",
          "It removes the need for variables",
          "It speeds up the phone"
        ],
        "answer": 1,
        "why": "A state machine only allows sensible transitions, so the game cannot enter impossible situations."
      },
      {
        "prompt": "A player presses pause. What should the loop do?",
        "options": [
          "Keep updating but hide the screen",
          "Delete the score",
          "Stop updating the world but still draw and listen for resume",
          "Restart from level one"
        ],
        "answer": 2,
        "why": "Pausing freezes updates while input still works, so resume continues exactly where play stopped."
      }
    ],
    "terms": [
      "Game loop",
      "State",
      "State machine",
      "Frame",
      "Update",
      "Win condition"
    ]
  },
  {
    "id": "game-development-2",
    "courseId": "game-development",
    "module": 2,
    "title": "Drawing and animating with JavaScript canvas",
    "outcome": "Draw shapes and text on a canvas and animate them smoothly with requestAnimationFrame and delta time.",
    "minutes": 60,
    "lesson": "The canvas element is a blank rectangle you paint with JavaScript: rectangles, circles, lines and text, positioned by x and y coordinates from the top-left corner. Animation means clearing and repainting the scene many times per second, moving objects a little each frame. Delta time keeps speed fair on fast and slow phones alike.",
    "example": "A bouncing ball over a drawn Akure skyline: each frame clear, move the ball by its velocity, bounce off walls, then draw circle, ground and score text.",
    "task": "Build a page with a 360 by 480 canvas. Draw a ground, a sun and a moving ball that bounces off all four walls. Add your name as text.",
    "questions": [
      {
        "prompt": "Where is coordinate (0, 0) on a canvas?",
        "options": [
          "Centre",
          "Bottom-left",
          "Top-left",
          "Top-right"
        ],
        "answer": 2,
        "why": "Canvas x grows right and y grows downward from the top-left corner."
      },
      {
        "prompt": "Why clear the canvas each frame?",
        "options": [
          "To save battery",
          "Old drawings would smear into trails",
          "It is required by HTML",
          "To reset the score"
        ],
        "answer": 1,
        "why": "Without clearing, every previous position stays painted, leaving streaks."
      },
      {
        "prompt": "What does delta time protect against?",
        "options": [
          "Cheating",
          "Different speeds on 60Hz and 120Hz screens",
          "Large file sizes",
          "Touch input"
        ],
        "answer": 1,
        "why": "Moving by speed times elapsed time gives the same real speed on any refresh rate."
      }
    ],
    "terms": [
      "Canvas",
      "Context",
      "Coordinate",
      "Velocity",
      "Delta time",
      "requestAnimationFrame"
    ]
  },
  {
    "id": "game-development-3",
    "courseId": "game-development",
    "module": 3,
    "title": "Input: keyboard, touch and buttons",
    "outcome": "Control a game with arrow keys, WASD, touch swipes and on-screen buttons that work on student phones.",
    "minutes": 55,
    "lesson": "Most Nigerian students will play your game on a phone, so touch is not optional. Good input code records which keys or touches are active and lets the update step read that record each frame. Buttons, swipes and keys should all feed the same simple commands, like left, right and jump.",
    "example": "A campus runner moves with arrow keys on a laptop, swipe left or right on a phone, and big on-screen buttons for players who prefer tapping.",
    "task": "Add keyboard and touch controls to your bouncing ball page: move a paddle left and right both ways, and log each command once.",
    "questions": [
      {
        "prompt": "Why store pressed keys in a set instead of moving inside the key handler?",
        "options": [
          "Handlers are too slow",
          "Holding a key should move smoothly every frame",
          "Sets use less data",
          "Browsers block movement in handlers"
        ],
        "answer": 1,
        "why": "The loop reads the set each frame, so held keys give smooth continuous movement."
      },
      {
        "prompt": "A swipe is best detected by comparing what?",
        "options": [
          "Two taps",
          "Touch start and touch end positions",
          "Screen brightness",
          "Battery level"
        ],
        "answer": 1,
        "why": "The difference between start and end points gives swipe direction and length."
      },
      {
        "prompt": "Why call preventDefault on game touch events?",
        "options": [
          "To save data",
          "To stop the page scrolling while playing",
          "To make colours brighter",
          "To block other players"
        ],
        "answer": 1,
        "why": "Without it, dragging on the canvas scrolls the page instead of moving the player."
      }
    ],
    "terms": [
      "Event listener",
      "Key set",
      "Touch event",
      "Swipe",
      "preventDefault",
      "Pointer events"
    ]
  },
  {
    "id": "game-development-4",
    "courseId": "game-development",
    "module": 4,
    "title": "Collision, score and lives",
    "outcome": "Detect rectangle collisions, award score fairly once per event, and manage lives and game over.",
    "minutes": 60,
    "lesson": "Most 2D games treat objects as rectangles. Two rectangles collide when they overlap on both the x and y axes. On collision, apply the rule once: add score, remove the object, or lose a life. Careful ordering, collecting hits then applying them, prevents double scoring and skipped objects.",
    "example": "In a suya-catching game, the tray rectangle overlaps a falling stick: score rises by one and the stick is removed, exactly once.",
    "task": "Write a hit(a, b) function, test it with overlapping, touching and separated rectangles, then use it in a catch game with score and three lives.",
    "questions": [
      {
        "prompt": "Two rectangles overlap on x but not on y. Is that a collision?",
        "options": [
          "Yes",
          "No, both axes must overlap",
          "Only on phones",
          "Only if score is zero"
        ],
        "answer": 1,
        "why": "Rectangle collision requires overlap on both axes at the same time."
      },
      {
        "prompt": "Rectangles that only touch at an edge, with strict less-than tests, count as:",
        "options": [
          "Colliding",
          "Not colliding",
          "Scoring double",
          "An error"
        ],
        "answer": 1,
        "why": "Strict inequalities mean shared edges have zero overlap area, so no collision."
      },
      {
        "prompt": "Why remove collected items after looping, not during?",
        "options": [
          "It looks neater",
          "Removing during iteration skips the next item",
          "Browsers require it",
          "It saves battery"
        ],
        "answer": 1,
        "why": "Splicing inside a loop shifts indexes and the next element gets skipped."
      }
    ],
    "terms": [
      "AABB collision",
      "Overlap",
      "Hitbox",
      "Score",
      "Lives",
      "Game over"
    ]
  },
  {
    "id": "game-development-5",
    "courseId": "game-development",
    "module": 5,
    "title": "Build a reaction game",
    "outcome": "Build a complete reaction-time game with random waits, false-start detection and best-time tracking.",
    "minutes": 55,
    "lesson": "A reaction game shows a waiting screen, flashes green after a random delay, and measures how fast the player taps. Tapping early is a false start. It teaches timers, timestamps, states and honest measurement, and it is small enough to finish and share with friends the same day.",
    "example": "Two friends in a hostel share one phone: wait for green, tap fast, compare milliseconds, best of five rounds wins bragging rights.",
    "task": "Build the reaction game: waiting, ready and result states, random 1 to 4 second delay, false-start message, and best time saved in a variable.",
    "questions": [
      {
        "prompt": "Why measure with performance.now() timestamps?",
        "options": [
          "It looks advanced",
          "It gives precise elapsed milliseconds",
          "It saves data",
          "It works offline only"
        ],
        "answer": 1,
        "why": "Subtracting timestamps measures real elapsed time accurately, unlike counting frames."
      },
      {
        "prompt": "A tap before the green flash should:",
        "options": [
          "Win instantly",
          "Count as a false start and restart the round",
          "Be ignored silently",
          "Add a life"
        ],
        "answer": 1,
        "why": "False-start rules stop players tapping blindly and keep the game honest."
      },
      {
        "prompt": "Why randomise the waiting delay?",
        "options": [
          "To save battery",
          "So players cannot memorise the timing",
          "Random is always better",
          "To slow the phone"
        ],
        "answer": 1,
        "why": "Unpredictable waits measure reaction, not rhythm memory."
      }
    ],
    "terms": [
      "Timestamp",
      "setTimeout",
      "False start",
      "Reaction time",
      "Best time",
      "Random delay"
    ]
  },
  {
    "id": "game-development-6",
    "courseId": "game-development",
    "module": 6,
    "title": "Build Snake",
    "outcome": "Build a grid-based Snake game with growth, food spawning, self-collision and increasing speed.",
    "minutes": 70,
    "lesson": "Snake is the perfect second game: the world is a grid, the snake is a list of cells, and each step adds a new head and removes the tail unless food was eaten. Direction changes queue up so fast key presses cannot reverse the snake into itself.",
    "example": "A snake crosses a campus-green grid eating oranges. Each orange grows the snake and speeds the game slightly; walls and its own body end the run.",
    "task": "Build Snake on a 20 by 20 grid: arrow and swipe controls, food that never spawns on the snake, score, game over and restart.",
    "questions": [
      {
        "prompt": "How does the snake move each step?",
        "options": [
          "Every segment moves independently",
          "Add a new head, remove the tail",
          "Teleport the whole body",
          "Only the head is drawn"
        ],
        "answer": 1,
        "why": "Prepending a head and popping the tail shifts the whole body along its path."
      },
      {
        "prompt": "When the snake eats, what changes?",
        "options": [
          "Tail is kept, so it grows by one",
          "Head is removed",
          "Grid shrinks",
          "Speed resets"
        ],
        "answer": 0,
        "why": "Skipping the tail removal on eating makes the snake one cell longer."
      },
      {
        "prompt": "Why queue direction changes?",
        "options": [
          "To save memory",
          "Two quick presses could reverse the snake into itself",
          "Queues look professional",
          "Phones require it"
        ],
        "answer": 1,
        "why": "Applying one queued turn per step prevents instant 180-degree reversal deaths."
      }
    ],
    "terms": [
      "Grid",
      "Cell",
      "Queue",
      "Self-collision",
      "Spawn",
      "Tick"
    ]
  },
  {
    "id": "game-development-7",
    "courseId": "game-development",
    "module": 7,
    "title": "Build Breakout",
    "outcome": "Build Breakout with a paddle, ball physics, brick grid, levels and lives.",
    "minutes": 70,
    "lesson": "Breakout combines everything so far: a paddle you control, a ball with velocity, walls that reflect, bricks that break, and lives when the ball falls. The paddle bounce angle depends on where the ball lands, giving the player real control over aim.",
    "example": "Bricks form the colours of a campus gate mural. Clear them all to advance; miss the ball three times and the game ends.",
    "task": "Build Breakout: mouse, touch and keyboard paddle, ball, 5 rows of bricks, score, three lives, level-up when bricks clear.",
    "questions": [
      {
        "prompt": "Ball hits the left wall. What changes?",
        "options": [
          "vy reverses",
          "vx reverses",
          "Both reverse",
          "Ball stops"
        ],
        "answer": 1,
        "why": "Side walls reverse horizontal velocity; top and paddle reverse vertical."
      },
      {
        "prompt": "Why base paddle bounce angle on hit position?",
        "options": [
          "It looks random",
          "Players can aim the ball at chosen bricks",
          "It saves code",
          "Phones need it"
        ],
        "answer": 1,
        "why": "Offset-based angles turn the paddle into an aiming tool, not just a shield."
      },
      {
        "prompt": "Ball falls below the paddle. Correct response?",
        "options": [
          "Add score",
          "Lose a life and reset the ball",
          "Clear all bricks",
          "Reverse gravity"
        ],
        "answer": 1,
        "why": "Missing costs a life; reset the ball above the paddle for the next serve."
      }
    ],
    "terms": [
      "Paddle",
      "Reflection",
      "Brick grid",
      "Serve",
      "Level",
      "Offset"
    ]
  },
  {
    "id": "game-development-8",
    "courseId": "game-development",
    "module": 8,
    "title": "Build a quiz game",
    "outcome": "Build a quiz game with a question bank, shuffled choices, streak scoring, timer and results screen.",
    "minutes": 60,
    "lesson": "A quiz game is data plus flow: a bank of questions, one shown at a time, choices shuffled so position cannot be memorised, instant feedback, and a results screen. Streak bonuses reward consistency. The same engine powers exam practice, trivia and campus orientation games.",
    "example": "A Nigerian states and capitals quiz for new students: ten questions, fifteen seconds each, streak bonus after three correct answers in a row.",
    "task": "Build a quiz with at least ten questions you write yourself, shuffled choices, per-question timer, streak scoring and a results screen with review.",
    "questions": [
      {
        "prompt": "Why shuffle answer choices?",
        "options": [
          "It looks fancy",
          "Players cannot memorise positions instead of facts",
          "Shuffling saves data",
          "Timers require it"
        ],
        "answer": 1,
        "why": "Fixed positions teach pattern guessing; shuffling forces real recall."
      },
      {
        "prompt": "A streak bonus should reward:",
        "options": [
          "Fast tapping",
          "Consecutive correct answers",
          "Skipping questions",
          "Long names"
        ],
        "answer": 1,
        "why": "Streaks reward sustained accuracy and create comeback drama."
      },
      {
        "prompt": "Where should the correct answer be stored?",
        "options": [
          "In the button text only",
          "In question data, checked by index or id",
          "In the score",
          "Nowhere"
        ],
        "answer": 1,
        "why": "Data holds the key; the interface only displays choices."
      }
    ],
    "terms": [
      "Question bank",
      "Shuffle",
      "Streak",
      "Timer",
      "Feedback",
      "Results screen"
    ]
  },
  {
    "id": "game-development-9",
    "courseId": "game-development",
    "module": 9,
    "title": "Python text adventure",
    "outcome": "Write a Python text adventure with rooms, movement, inventory, locked doors and a win condition.",
    "minutes": 65,
    "lesson": "Text adventures are games built from words: rooms connected by directions, items to take, doors that need keys, and a goal. Python dictionaries model rooms cleanly, and a loop reads commands until the player wins or quits. No graphics, pure logic and storytelling.",
    "example": "Escape the hostel before lectures: find your ID card in the room, unlock the gate with the porter's key, and reach the faculty building.",
    "task": "Write a Python adventure with at least five rooms, two items, one locked door, helpful error messages and a win message.",
    "questions": [
      {
        "prompt": "How are rooms best stored in Python?",
        "options": [
          "One long string",
          "A dictionary mapping names to exits and items",
          "Separate files per room",
          "A single list of numbers"
        ],
        "answer": 1,
        "why": "Dictionaries give each room named exits, description and items in one structure."
      },
      {
        "prompt": "Player types a direction with no exit. The game should:",
        "options": [
          "Crash",
          "Say you cannot go that way and continue",
          "Teleport randomly",
          "End the game"
        ],
        "answer": 1,
        "why": "Friendly errors keep players exploring instead of quitting."
      },
      {
        "prompt": "Inventory is best modelled as:",
        "options": [
          "A set or list of item names",
          "A number",
          "The room description",
          "A file"
        ],
        "answer": 0,
        "why": "A collection of names supports take, drop and checking for a key."
      }
    ],
    "terms": [
      "Room graph",
      "Dictionary",
      "Inventory",
      "Parser",
      "Locked door",
      "Win condition"
    ]
  },
  {
    "id": "game-development-10",
    "courseId": "game-development",
    "module": 10,
    "title": "Python guessing and word games with saved scores",
    "outcome": "Write Python number-guessing and word-guessing games, validate input, and save high scores to a JSON file.",
    "minutes": 65,
    "lesson": "Guessing games teach loops, conditionals and input validation. Saving scores to a file teaches persistence: data that survives after the program ends. JSON is the friendly format, and handling a missing or damaged score file gracefully is real-world programming.",
    "example": "Guess the number between 1 and 100 in seven tries; then guess the hidden Nigerian city letter by letter. Best scores save to scores.json.",
    "task": "Write both games in Python with input validation, attempt limits, and a top-five score table saved to and loaded from JSON.",
    "questions": [
      {
        "prompt": "Player types letters where a number is expected. Correct handling?",
        "options": [
          "Crash with ValueError",
          "Catch the error and ask again",
          "Treat it as zero",
          "End the game"
        ],
        "answer": 1,
        "why": "Validation with try and except keeps the game friendly and running."
      },
      {
        "prompt": "Why save scores as JSON?",
        "options": [
          "It is encrypted",
          "It is readable, structured and built into Python",
          "It needs a server",
          "It is faster than memory"
        ],
        "answer": 1,
        "why": "The json module reads and writes lists and dictionaries directly."
      },
      {
        "prompt": "The score file does not exist on first run. The program should:",
        "options": [
          "Crash",
          "Start with an empty score list",
          "Ask the player to create it",
          "Skip saving forever"
        ],
        "answer": 1,
        "why": "Missing files are normal on first run; default to empty and create on save."
      }
    ],
    "terms": [
      "Validation",
      "JSON",
      "Persistence",
      "Attempts",
      "Masked word",
      "High scores"
    ]
  },
  {
    "id": "game-development-11",
    "courseId": "game-development",
    "module": 11,
    "title": "Pygame concepts and honest local setup",
    "outcome": "Explain Pygame's loop, surfaces, events and sprites, set it up locally, and state clearly what browsers cannot do.",
    "minutes": 60,
    "lesson": "Pygame is a Python library for desktop games: a window, drawing surfaces, an event queue, sprites and sound. It runs on your own computer, not inside a web page. The Campus browser IDE cannot run Pygame, so this lesson teaches the concepts here and the setup for your laptop.",
    "example": "The same bouncing ball from canvas, rebuilt in Pygame: window, clock, event loop, circle drawing and sixty frames per second.",
    "task": "Install Python and Pygame locally if you have a computer, run the bouncing ball, and write down each Pygame part beside its canvas equivalent.",
    "questions": [
      {
        "prompt": "Can Pygame run inside the Campus browser IDE?",
        "options": [
          "Yes, always",
          "No, it needs a local Python installation",
          "Only on Fridays",
          "Yes with more data"
        ],
        "answer": 1,
        "why": "Pygame opens a desktop window; browsers cannot run it directly."
      },
      {
        "prompt": "What does pygame.time.Clock control?",
        "options": [
          "The score",
          "Frame rate, so speed is consistent",
          "File saving",
          "Internet access"
        ],
        "answer": 1,
        "why": "Clock.tick(60) caps the loop at sixty frames per second."
      },
      {
        "prompt": "Sprites in Pygame are:",
        "options": [
          "Images only",
          "Objects with image and rectangle, grouped for update and draw",
          "Sound files",
          "Keyboard keys"
        ],
        "answer": 1,
        "why": "Sprite groups update and draw many game objects together."
      }
    ],
    "terms": [
      "Pygame",
      "Surface",
      "Event queue",
      "Sprite",
      "Clock",
      "Local setup"
    ]
  },
  {
    "id": "game-development-12",
    "courseId": "game-development",
    "module": 12,
    "title": "Publish, polish, sound and accessibility",
    "outcome": "Polish a finished game with sound, accessibility options, performance care, and publish it for real players.",
    "minutes": 60,
    "lesson": "Finishing is a skill: menus that explain controls, sound that can be muted, text large enough to read, controls that work without colour vision or fast reflexes, and a published link classmates can open. A small polished game beats a big rough one every time.",
    "example": "Your Snake game gains a start screen, mute button, high-contrast mode, pause on tab switch, and a shareable page that loads fast on slow data.",
    "task": "Polish one earlier game: instructions, mute, pause, accessible colours and text, then publish it and get three classmates to play.",
    "questions": [
      {
        "prompt": "Why must sound start only after a user tap or click?",
        "options": [
          "Speakers need warming",
          "Browsers block autoplay audio",
          "Sound files are large",
          "It saves score"
        ],
        "answer": 1,
        "why": "Browsers require a user gesture before audio, preventing surprise noise."
      },
      {
        "prompt": "Colour-only signals fail which players?",
        "options": [
          "Fast players",
          "Players with colour-vision deficiency",
          "Phone players",
          "New players"
        ],
        "answer": 1,
        "why": "Add text, shape or position cues so meaning never depends on colour alone."
      },
      {
        "prompt": "The best first playtesters are:",
        "options": [
          "Only yourself",
          "Classmates who have never seen the game",
          "Professional developers",
          "Nobody, ship blind"
        ],
        "answer": 1,
        "why": "Fresh players reveal confusing controls and instructions you cannot see yourself."
      }
    ],
    "terms": [
      "Polish",
      "Web Audio",
      "Accessibility",
      "Playtesting",
      "Publishing",
      "Performance"
    ]
  }
];

export const GAMES_DEEP: Record<string, DeepLesson> = {
  "game-development-1": {
    "prerequisites": [
      "You can write variables, if statements and functions in JavaScript.",
      "You have played any simple game and can describe its goal."
    ],
    "sections": [
      {
        "heading": "A game is a loop, not a script",
        "explanation": "A normal script runs top to bottom and finishes. A game must keep responding, so it repeats a loop: read the player's input, update positions and rules, then draw the new scene. This repeats around sixty times per second, and each pass is one frame. Small changes per frame look like smooth motion. If you think in frames, questions become concrete: what moves each frame, by how much, and what ends the game? Write those answers down before coding, because code without a loop plan becomes a tangle of timers and flags that nobody, including you next week, can untangle.",
        "code": "function frame() {\n  readInput();\n  update();\n  draw();\n  requestAnimationFrame(frame);\n}",
        "checkpoint": "In your design, what changes every frame?"
      },
      {
        "heading": "State is everything the game remembers",
        "explanation": "State means all the values that describe the game right now: player position, score, lives, speed, and which screen is showing. Keeping state in one object makes the game easy to inspect, reset and save. A reset button simply builds fresh state. Bugs often come from state scattered across many loose variables that disagree with each other, for example a score on screen that differs from the score used for winning. One state object is the single source of truth. When something looks wrong, print the state and compare it with what the screen shows; the difference points at the bug.",
        "code": "let state = {\n  screen: 'menu', score: 0,\n  lives: 3, x: 40, y: 200\n};",
        "checkpoint": "Which values belong in your state object?"
      },
      {
        "heading": "Screens are states with rules",
        "explanation": "Menu, playing, paused and game over are states, and only some moves between them make sense. From the menu you can start; from playing you can pause or finish; from game over you can return to the menu or play again. Writing the allowed moves as data turns vague ideas into a checkable rule. It also prevents classic bugs, like the game over screen appearing twice or pause working before the game starts. Nigerian players on shared phones tap fast and impatiently, so your game must survive rapid, out-of-order taps without breaking. A transition table is cheap insurance against that chaos.",
        "code": "const moves = {\n  menu: ['playing'],\n  playing: ['paused', 'over'],\n  paused: ['playing', 'menu'],\n  over: ['menu', 'playing']\n};",
        "checkpoint": "Why should menu not jump straight to over?"
      },
      {
        "heading": "Design the goal, the danger and the feedback",
        "explanation": "A playable game needs three design answers. First, the goal: what is the player trying to achieve, stated in one sentence. Second, the danger: what can end the run or cost a life. Third, feedback: how the player knows something happened, through score changes, sound, colour or movement. Without feedback, even correct code feels broken. Keep the first version tiny: one goal, one danger, one screen of action. A small finished game teaches more than a big abandoned one, and it runs well on the modest phones most students actually carry around campus every day.",
        "code": "function canMove(from, to) {\n  return moves[from].includes(to);\n}\ncanMove('playing', 'paused'); // true",
        "checkpoint": "State your goal, danger and feedback in one line each."
      }
    ],
    "workedExamples": [
      {
        "title": "Design a suya-catching game",
        "prompt": "Design states and rules for catching falling suya sticks in a tray.",
        "reasoning": [
          "Goal: catch ten sticks. Danger: miss three.",
          "States: menu, playing, paused, over.",
          "Per frame: sticks fall, tray follows input."
        ],
        "solution": "State holds score, misses, tray x and stick positions. Catch adds one point; third miss moves playing to over.",
        "result": "Design fits on one page.",
        "whyItWorks": "Code becomes a direct translation."
      },
      {
        "title": "Spot the mistake: pause that still moves",
        "prompt": "Pause hides the canvas but update() still runs, so the player dies while paused. Spot and fix it.",
        "reasoning": [
          "Hiding is drawing, not updating.",
          "The world kept changing during pause.",
          "Guard update with the screen state."
        ],
        "solution": "if (state.screen === 'playing') update(); draw(); always runs so the pause screen shows.",
        "result": "The world freezes; resume continues fairly.",
        "whyItWorks": "State decides behaviour, not visibility."
      },
      {
        "title": "Trace three frames",
        "prompt": "A ball at x=10 moves 4 pixels per frame. Where is it after three frames?",
        "reasoning": [
          "Frame 1: 10 + 4 = 14.",
          "Frame 2: 18. Frame 3: 22.",
          "Drawing shows each step."
        ],
        "solution": "x ends at 22 after three updates.",
        "result": "Small steps create motion.",
        "whyItWorks": "The loop turns arithmetic into animation."
      }
    ],
    "guided": [
      {
        "prompt": "Write transitions for quiz screens start, question, result.",
        "hints": [
          "Start can only begin.",
          "Question ends at result.",
          "Result can restart or return."
        ],
        "solution": "start: ['question'], question: ['result'], result: ['start', 'question'].",
        "explanation": "Impossible jumps are forbidden."
      }
    ],
    "misconceptions": [
      "A game is a loop, not one long script.",
      "Hiding the screen is not pausing; updates must stop too.",
      "Features cannot fix a missing goal or feedback."
    ],
    "transfer": "Design a campus-life game, like dodging rain before a lecture. Write its states, transitions, state fields, goal, danger and feedback. Ask a friend to explain the rules back.",
    "recap": [
      "The loop reads input, updates, then draws, every frame.",
      "State is everything the game remembers, kept in one place.",
      "Screens are states; allowed moves prevent impossible situations.",
      "Design goal, danger and feedback before writing code."
    ],
    "practice": [
      {
        "prompt": "List the states of a football penalty game.",
        "solution": "Menu, aiming, kicking, result, over, in that order."
      },
      {
        "prompt": "What belongs in state for a racing game?",
        "solution": "Position, speed, lap, time, score, screen."
      },
      {
        "prompt": "Why reset by rebuilding state?",
        "solution": "No leftover score or lives survive."
      },
      {
        "prompt": "A game updates before reading input. What feels wrong?",
        "solution": "Controls lag one frame, feeling unresponsive."
      },
      {
        "prompt": "Write canMove for menu to playing using the table.",
        "solution": "moves.menu.includes('playing') returns true, so the move is allowed."
      }
    ]
  },
  "game-development-2": {
    "prerequisites": [
      "You understand the game loop and state from lesson 1.",
      "You can create an HTML page and run JavaScript in it."
    ],
    "sections": [
      {
        "heading": "The canvas and its context",
        "explanation": "A canvas element reserves a rectangle on the page, and its 2D context is the toolbox you paint with. You set fillStyle to choose a colour, then call fillRect for rectangles, or begin a path and arc for circles. Coordinates start at the top-left: x grows to the right, y grows downward, which surprises students used to maths graphs. Every shape is just numbers, so a player, a ball and a brick are all positions with widths and heights. No image files are needed, which keeps your game light for students buying data by the megabyte.",
        "code": "const ctx = canvas.getContext('2d');\nctx.fillStyle = '#e07a2f';\nctx.fillRect(20, 30, 50, 50);",
        "checkpoint": "Where does y increase, up or down?"
      },
      {
        "heading": "Clear, update, draw, repeat",
        "explanation": "Animation is repainting. Each frame you clear the whole canvas, update positions, then draw everything at its new place. requestAnimationFrame asks the browser to call your function before the next repaint, matching the screen refresh and pausing automatically when the tab is hidden, which saves battery. Avoid setInterval for games: it drifts, ignores refresh timing and keeps running in background tabs. The order matters. Update first, then draw, so the picture always matches the latest state. If you draw then update, the screen lags one frame behind the truth and collisions look unfair.",
        "code": "function frame(t) {\n  ctx.clearRect(0, 0, 360, 480);\n  update(); draw();\n  requestAnimationFrame(frame);\n}",
        "checkpoint": "Why is requestAnimationFrame kinder to battery?"
      },
      {
        "heading": "Velocity makes motion",
        "explanation": "Velocity is speed with direction, stored as vx and vy: how many pixels x and y change each second or frame. Adding velocity to position each frame moves the object. Gravity is simply vy growing a little every frame, pulling a jumping character back down. Bouncing means reversing the velocity sign when a wall is hit, and clamping the position inside the wall so the ball never sticks outside. These three ideas, position, velocity and gravity, power most 2D games you will build in this course, from a falling suya stick to a full breakout paddle and bricks.",
        "code": "ball.x += ball.vx;\nball.y += ball.vy;\nif (ball.x < 0) ball.vx *= -1;",
        "checkpoint": "What does reversing vx do to the ball?"
      },
      {
        "heading": "Delta time keeps speed honest",
        "explanation": "Screens refresh at different rates: many Nigerian phones run at 60Hz, newer ones at 120Hz. If you move five pixels per frame, the ball travels twice as fast on the faster screen. Delta time fixes this: measure seconds since the last frame and move by speed multiplied by that time. The ball then covers the same distance per real second everywhere. Cap delta time at a small maximum, because returning from a hidden tab or a NEPA power cut restart can produce a huge gap that teleports objects through walls. Fair speed is part of fair gameplay.",
        "code": "const dt = Math.min((t - last) / 1000, 0.05);\nball.x += ball.vx * dt;\nlast = t;",
        "checkpoint": "Why cap dt at 0.05 seconds?"
      }
    ],
    "workedExamples": [
      {
        "title": "Draw a simple scene",
        "prompt": "Draw ground, sun and score text on a 360 by 480 canvas.",
        "reasoning": [
          "Ground: wide rectangle near bottom.",
          "Sun: filled circle with arc.",
          "Text: fillText with a font."
        ],
        "solution": "fillRect(0, 440, 360, 40) for ground; arc(310, 60, 24, 0, 7) then fill; fillText('Score: 0', 12, 24).",
        "result": "Three calls, one scene.",
        "whyItWorks": "Shapes plus text suffice."
      },
      {
        "title": "Spot the mistake: smearing ball",
        "prompt": "A ball leaves a long trail across the screen. Spot and fix it.",
        "reasoning": [
          "Old frames were never erased.",
          "clearRect is missing or too small.",
          "Clear the full canvas first."
        ],
        "solution": "Add ctx.clearRect(0, 0, canvas.width, canvas.height) at the start of every frame.",
        "result": "No trail remains.",
        "whyItWorks": "Erase before drawing."
      },
      {
        "title": "Compute a delta move",
        "prompt": "Speed is 240 pixels per second and dt is 0.25. How far does the ball move?",
        "reasoning": [
          "Distance equals speed times time.",
          "240 times 0.25 is 60.",
          "Add 60 to x."
        ],
        "solution": "The ball moves 60 pixels that frame.",
        "result": "Speed stays constant.",
        "whyItWorks": "Delta time converts per-second speed to per-frame steps."
      }
    ],
    "guided": [
      {
        "prompt": "Make a square slide right at 120 pixels per second and wrap to the left edge after leaving the canvas.",
        "hints": [
          "Store x in state.",
          "Add 120 * dt each frame.",
          "If x passes width, set x to minus square size."
        ],
        "solution": "x += 120 * dt; if (x > 360) x = -40; then fillRect(x, 200, 40, 40).",
        "explanation": "Wrapping reuses one object forever."
      }
    ],
    "misconceptions": [
      "Canvas y grows downward, unlike maths graphs where it grows upward.",
      "You do not move drawings; you erase and repaint them at new positions.",
      "Per-frame movement makes speed depend on the phone, so use delta time."
    ],
    "transfer": "Build an animated scene with no image files: bouncing ball, ground, score label, one campus decoration. Test on a phone-sized screen.",
    "recap": [
      "Canvas coordinates start top-left, y growing downward.",
      "Each frame: clear, update, draw, request the next frame.",
      "Velocity plus position creates motion; gravity grows vy.",
      "Delta time keeps speed equal on every screen."
    ],
    "practice": [
      {
        "prompt": "Draw a red circle at (100, 80) radius 20.",
        "solution": "ctx.fillStyle = 'red'; ctx.beginPath(); ctx.arc(100, 80, 20, 0, Math.PI * 2); ctx.fill();"
      },
      {
        "prompt": "A ball at x=350, vx=5, canvas width 360, radius 10. Next step?",
        "solution": "It reaches the wall, so reverse vx and clamp x."
      },
      {
        "prompt": "Why pause animation in a hidden tab?",
        "solution": "Nobody sees it, and pausing saves battery and data-free CPU cycles."
      },
      {
        "prompt": "Convert 300 pixels per second at dt 0.016 to a step.",
        "solution": "300 times 0.016 is about 4.8 pixels that frame."
      },
      {
        "prompt": "What does fillText need before drawing text?",
        "solution": "Font and fillStyle, then text with x, y."
      }
    ]
  },
  "game-development-3": {
    "prerequisites": [
      "You can animate a shape on canvas with a loop.",
      "You know what an event listener is."
    ],
    "sections": [
      {
        "heading": "Keys are a set, not a moment",
        "explanation": "A keydown event fires once when a key is pressed, then repeats unevenly depending on system settings. Moving inside that handler gives jerky, machine-dependent speed. Instead, keep a set of currently pressed keys: keydown adds the key, keyup removes it. Each frame, update reads the set and moves the player smoothly for as long as the key is held. This is the standard pattern in almost every browser game. Remember to clear the set when the window loses focus, or a key released outside the window stays stuck down and your player runs into a wall forever.",
        "code": "const keys = new Set();\naddEventListener('keydown', e => keys.add(e.key));\naddEventListener('keyup', e => keys.delete(e.key));",
        "checkpoint": "Why clear keys when the window loses focus?"
      },
      {
        "heading": "Touch: taps, drags and swipes",
        "explanation": "Phones have no arrow keys, so design touch first. A tap can jump or shoot. A drag can move a paddle to follow the finger. A swipe, measured from touch start to touch end, can change lanes or direction. Pointer events unify mouse and touch into one API, which halves your code. Always call preventDefault on game touches so the page does not scroll mid-play, and make touch targets big: thumbs are not mouse pointers. Test on a real small phone if you can, because a button that feels fine with a mouse can be unusable with a thumb on a moving bus.",
        "code": "canvas.addEventListener('pointermove', e => {\n  paddle.x = e.offsetX - paddle.w / 2;\n});",
        "checkpoint": "Why are big touch targets important?"
      },
      {
        "heading": "One command layer for every device",
        "explanation": "Keyboard, swipe and buttons should all produce the same small commands: left, right, jump, pause. Your update code reads commands, not devices. This separation means adding a new control never touches game rules, and testing becomes easy because you can fake commands in code. It also helps accessibility later: a player who cannot swipe can use buttons that send identical commands. Think of input as translation: many physical actions, one simple language the game understands. Games that mix device checks into physics code become painful to extend and almost impossible to test properly.",
        "code": "const cmd = {\n  left: keys.has('ArrowLeft') || touchLeft,\n  right: keys.has('ArrowRight') || touchRight\n};",
        "checkpoint": "What commands does your game truly need?"
      },
      {
        "heading": "Feel: buffering and forgiveness",
        "explanation": "Good controls forgive. Input buffering remembers a jump pressed slightly before landing and executes it on landing, so the game feels responsive instead of deaf. Coyote time lets a player jump a split second after running off an edge. These tricks are invisible when they work and infuriating when missing. Start simple: respond within one frame, never require pixel-perfect timing, and playtest with a friend who has never seen the game. If they blame the controls, believe them. On cheap phones with slower screens, generous timing is the difference between fun and frustration for your players.",
        "code": "if (cmd.jump && player.onGround) {\n  player.vy = -420;\n}",
        "checkpoint": "Which forgiving trick fits your game best?"
      }
    ],
    "workedExamples": [
      {
        "title": "Move with held keys",
        "prompt": "Move a player left while ArrowLeft or A is held, at 200 pixels per second.",
        "reasoning": [
          "Check the key set each frame.",
          "Subtract speed times dt.",
          "Clamp inside the canvas."
        ],
        "solution": "if (keys.has('ArrowLeft') || keys.has('a')) x -= 200 * dt; x = Math.max(0, x);",
        "result": "Smooth while held.",
        "whyItWorks": "The loop, not the event, drives motion."
      },
      {
        "title": "Spot the mistake: page scrolls",
        "prompt": "Dragging the paddle scrolls the whole page on a phone. Spot and fix it.",
        "reasoning": [
          "The browser treats drag as scroll.",
          "The handler never prevents default.",
          "Add preventDefault and touch-action none in CSS."
        ],
        "solution": "canvas.style.touchAction = 'none'; and call e.preventDefault() in pointer handlers.",
        "result": "Paddle follows; page stays.",
        "whyItWorks": "You must claim the gesture from the browser."
      },
      {
        "title": "Detect a swipe direction",
        "prompt": "Touch starts at x=200 and ends at x=120. Which swipe is that?",
        "reasoning": [
          "Change is 120 minus 200, equals minus 80.",
          "Negative x change means left.",
          "Length 80 passes a 30 pixel threshold."
        ],
        "solution": "It is a left swipe.",
        "result": "Direction comes from the sign of change.",
        "whyItWorks": "Thresholds ignore tiny accidental movements."
      }
    ],
    "guided": [
      {
        "prompt": "Add on-screen left and right buttons that set touchLeft and touchRight while pressed.",
        "hints": [
          "Use pointerdown to set true.",
          "Use pointerup and pointerleave to set false.",
          "Feed both into the command layer."
        ],
        "solution": "btnL.onpointerdown = () => touchLeft = true; btnL.onpointerup = btnL.onpointerleave = () => touchLeft = false;",
        "explanation": "Buttons reuse key commands."
      }
    ],
    "misconceptions": [
      "Moving inside keydown gives jerky speed; track held keys instead.",
      "Touch is not a smaller mouse; thumbs need bigger targets.",
      "More control schemes do not help if each bypasses the command layer."
    ],
    "transfer": "Control an earlier animation by keyboard, drag and buttons through one command object. Watch a friend play uninstructed; move buttons where fingers go.",
    "recap": [
      "Track held keys in a set; the loop reads it.",
      "Pointer events unify mouse and touch input.",
      "All devices feed one small command layer.",
      "Forgiving timing makes controls feel responsive."
    ],
    "practice": [
      {
        "prompt": "Which keys should pause, and why also add a button?",
        "solution": "P and Escape on keyboard; a visible pause button because phones have no keyboard."
      },
      {
        "prompt": "A player holds right and left together. What should happen?",
        "solution": "They cancel out, or the last pressed wins. Pick one rule and keep it consistent."
      },
      {
        "prompt": "Write the swipe threshold check for a right swipe.",
        "solution": "if (endX - startX > 30) command.right = true; using a threshold ignores jitter."
      },
      {
        "prompt": "Why use e.key values like ArrowLeft?",
        "solution": "They name the key meaning, not its physical position, so layouts behave predictably."
      },
      {
        "prompt": "What bug appears if keyup is missed?",
        "solution": "The key stays in the set and the player keeps moving until focus resets it."
      }
    ]
  },
  "game-development-4": {
    "prerequisites": [
      "You can draw and move rectangles on canvas.",
      "You understand objects with x, y, w and h fields."
    ],
    "sections": [
      {
        "heading": "Rectangles collide on both axes",
        "explanation": "The workhorse test is AABB, axis-aligned bounding box collision. Two rectangles collide when each one's left edge is before the other's right edge, and the same holds vertically. That is four comparisons joined by AND. If any comparison fails, the rectangles are separated on that axis and cannot be touching. This test is fast enough to run hundreds of times per frame on a cheap phone. Drawn sprites may be circles or characters, but their hitboxes are usually rectangles slightly smaller than the artwork, which feels fair: near misses should not punish the player. Fair hitboxes are a design choice, not an accident.",
        "code": "const hit = (a, b) =>\n  a.x < b.x + b.w && a.x + a.w > b.x &&\n  a.y < b.y + b.h && a.y + a.h > b.y;",
        "checkpoint": "Why make hitboxes slightly smaller than artwork?"
      },
      {
        "heading": "Score once, not every frame",
        "explanation": "A collision lasts many frames while objects overlap. If you add score every frame they touch, one catch becomes thirty points. The fix is to make the event consume something: remove the caught item, mark it collected, or move it away, so the same overlap cannot score again. Think in events, not frames: catching is an event that happens once. The same logic applies to damage. Without a brief invincibility window after a hit, one enemy touching the player drains all three lives in three frames. Professional games use cooldowns everywhere; now you know why they exist.",
        "code": "items = items.filter(it => {\n  if (hit(tray, it)) { score++; return false; }\n  return true;\n});",
        "checkpoint": "How does removing the item prevent double scoring?"
      },
      {
        "heading": "Lives, damage and game over",
        "explanation": "Lives turn mistakes into a resource. Losing a life should reset the player to a safe position, clear immediate danger, and grant short invincibility, otherwise the next life ends instantly. When lives reach zero, move to the game over state, stop updates, and show the final score with a play-again option. Keep the rules in one place: a loseLife function that decrements, checks zero, and transitions state. Scattering lives minus one across the code guarantees one path forgets the game over check. Central rules are boring and correct, which is exactly what you want under deadline pressure.",
        "code": "function loseLife() {\n  state.lives--;\n  if (state.lives <= 0) state.screen = 'over';\n}",
        "checkpoint": "Why grant invincibility after losing a life?"
      },
      {
        "heading": "Order of operations in one frame",
        "explanation": "Within a frame, order prevents subtle bugs. First read input, then move everything, then test collisions, then apply consequences like score and removal, then draw. Testing collisions before moving uses last frame's positions and feels laggy. Removing items while looping over them skips elements, so collect or filter instead. Fast objects can tunnel through thin walls between frames; for student games, cap speeds or test the swept path if needed. When a bug appears, print positions before and after each stage. Most collision bugs are ordering bugs wearing a disguise, and stage-by-stage printing unmasks them quickly.",
        "code": "readInput(); moveAll();\ncheckCollisions(); applyRules();\ndraw();",
        "checkpoint": "Which stage must come before collision tests?"
      }
    ],
    "workedExamples": [
      {
        "title": "Test the hit function",
        "prompt": "Does {x:0,y:0,w:10,h:10} hit {x:5,y:5,w:10,h:10}? And {x:10,y:0,w:10,h:10}?",
        "reasoning": [
          "First pair overlaps on both axes.",
          "Second pair only touches at x equals 10.",
          "Strict tests reject touching."
        ],
        "solution": "First returns true; second returns false.",
        "result": "Overlap scores, touching does not.",
        "whyItWorks": "Four comparisons decide everything."
      },
      {
        "title": "Spot the mistake: triple damage",
        "prompt": "One enemy touch removes all three lives instantly. Spot and fix it.",
        "reasoning": [
          "Overlap persists across frames.",
          "Damage applied every frame.",
          "Add invincibility timer after a hit."
        ],
        "solution": "if (hit(player, enemy) && invincible <= 0) { loseLife(); invincible = 1; } and count invincible down by dt.",
        "result": "One touch costs exactly one life.",
        "whyItWorks": "Events need cooldowns, not frame repetition."
      },
      {
        "title": "Catch and count",
        "prompt": "Tray catches 4 sticks and misses 1 with 3 lives. Final score and lives?",
        "reasoning": [
          "Each catch adds one: score 4.",
          "The miss costs one life.",
          "Lives go from 3 to 2."
        ],
        "solution": "Score 4, lives 2, game continues.",
        "result": "Rules applied once per event.",
        "whyItWorks": "Separate counters keep outcomes clear."
      }
    ],
    "guided": [
      {
        "prompt": "Write code that removes every coin touching the player and adds 10 points per coin.",
        "hints": [
          "Filter the coins array.",
          "Inside, test hit(player, coin).",
          "Add score and return false to remove."
        ],
        "solution": "coins = coins.filter(c => { if (hit(player, c)) { score += 10; return false; } return true; });",
        "explanation": "Filter visits every coin once and rebuilds the survivors, avoiding skip bugs."
      }
    ],
    "misconceptions": [
      "Touching edges are not overlap with strict inequality tests.",
      "Collision is an event to consume, not a per-frame score fountain.",
      "Removing items inside a forward loop skips the next item."
    ],
    "transfer": "Build a catch game set at a campus gate: catch falling notebooks, avoid stones. Use one hit function, score once per catch, three lives, invincibility after a stone, and a game over screen with restart. Playtest until near misses feel fair.",
    "recap": [
      "AABB collision needs overlap on both axes.",
      "Consume the event so scoring happens once.",
      "Lives need safe resets and invincibility windows.",
      "Frame order: input, move, collide, apply, draw."
    ],
    "practice": [
      {
        "prompt": "Do {x:0,y:0,w:20,h:20} and {x:25,y:0,w:20,h:20} collide?",
        "solution": "No. The first ends at x 20 and the second starts at 25, so x axes are separated."
      },
      {
        "prompt": "Why filter instead of splice in a loop?",
        "solution": "Filter checks every element exactly once; splice shifts indexes and skips elements."
      },
      {
        "prompt": "A coin is collected but score rises by 30. Likely cause?",
        "solution": "Score added every frame of overlap without removing or marking the coin."
      },
      {
        "prompt": "Write the game over check after losing a life.",
        "solution": "state.lives--; if (state.lives <= 0) state.screen = 'over';"
      },
      {
        "prompt": "How do you stop fast balls tunnelling through paddles?",
        "solution": "Cap speed, use smaller steps, or test the path between old and new positions."
      }
    ]
  },
  "game-development-5": {
    "prerequisites": [
      "You understand states and transitions.",
      "You can handle click or tap events."
    ],
    "sections": [
      {
        "heading": "Three states, one honest measurement",
        "explanation": "The game cycles through waiting, ready and result. In waiting, the screen is red and a timer counts toward the flash. In ready, the screen is green and the clock is running. A tap in ready moves to result and shows the milliseconds. A tap in waiting is a false start: cancel the timer, show a warning, and return to waiting. Naming these states explicitly prevents the classic bug where a late timer fires during the result screen and restarts the game by itself. Every timer you start, you must be able to cancel. That single habit separates finished games from haunted ones.",
        "code": "let screen = 'waiting';\nlet goAt = 0, timer = 0;",
        "checkpoint": "What must happen to the timer on a false start?"
      },
      {
        "heading": "Random waits defeat memorisation",
        "explanation": "If green always appears after two seconds, players tap by rhythm and the game measures counting, not reaction. A random delay between one and four seconds keeps everyone honest. Use Math.random to pick the delay, store the timeout id so you can cancel it, and record the exact moment the screen turns green. Fairness also means the colour change and the timestamp happen together: set goAt in the same function that paints green. A delay between painting and timestamping quietly steals milliseconds from the player, and competitive friends will notice even if they cannot name the cause.",
        "code": "timer = setTimeout(showGreen,\n  1000 + Math.random() * 3000);",
        "checkpoint": "Why set goAt inside showGreen itself?"
      },
      {
        "heading": "Timestamps beat frame counting",
        "explanation": "Counting frames assumes a fixed frame rate, which phones do not guarantee. Instead, record performance.now() when green appears and again when the tap lands; the difference is the reaction time in milliseconds. Typical human reactions are 200 to 300 milliseconds, so a result of 40 means a false start slipped through or the timestamp is wrong. Sanity ranges like this help you debug. Show the result rounded to whole milliseconds, keep the best time across rounds, and show round history so players can see improvement. Measurement you can trust makes competition fun instead of argumentative.",
        "code": "const ms = Math.round(performance.now() - goAt);",
        "checkpoint": "What reaction time would make you suspect a bug?"
      },
      {
        "heading": "Make it playable by everyone",
        "explanation": "Colour alone is a weak signal: some players cannot distinguish red from green. Add text that changes from Wait for it to Tap now, and consider a shape or position change too. Make the whole screen the tap target, because reaction games punish small buttons. Prevent double-taps from skipping the result screen by ignoring taps for a short moment after showing the result. These details cost minutes and decide whether classmates actually enjoy your game on a crowded bus or delete it. Polish is not decoration; polish is respect for the player's time and body.",
        "code": "if (screen === 'ready') showResult();\nelse if (screen === 'waiting') falseStart();",
        "checkpoint": "Why should the whole screen be tappable?"
      }
    ],
    "workedExamples": [
      {
        "title": "Judge a tap",
        "prompt": "Green at 1000ms, tap at 1250ms. Another tap at 900ms. Judge both.",
        "reasoning": [
          "1250 minus 1000 equals 250.",
          "900 is before green.",
          "Early means false start."
        ],
        "solution": "First is a 250ms reaction; second is a false start.",
        "result": "One subtraction, one comparison.",
        "whyItWorks": "Timestamps make judging trivial and fair."
      },
      {
        "title": "Spot the mistake: ghost restart",
        "prompt": "After a false start, green appears anyway two seconds later. Spot and fix it.",
        "reasoning": [
          "The old timeout was never cancelled.",
          "It fires during the new round.",
          "Store and clear the timer id."
        ],
        "solution": "clearTimeout(timer) inside the false-start handler before resetting state.",
        "result": "Only the current round timer can fire.",
        "whyItWorks": "Every started timer needs a cancel path."
      },
      {
        "title": "Track the best time",
        "prompt": "Rounds: 310, 265, 289. What is stored as best?",
        "reasoning": [
          "Best means smallest milliseconds.",
          "265 beats 310 and 289.",
          "Update only when lower."
        ],
        "solution": "Best is 265ms.",
        "result": "Lower is faster in reaction games.",
        "whyItWorks": "Compare before replacing stored records."
      }
    ],
    "guided": [
      {
        "prompt": "Write showGreen: set state, record time, change colour and text together.",
        "hints": [
          "Set screen to ready.",
          "Record goAt with performance.now().",
          "Paint green and set text to Tap now."
        ],
        "solution": "function showGreen() { screen = 'ready'; goAt = performance.now(); paint('green', 'Tap now'); }",
        "explanation": "Doing all four in one function keeps measurement and display in sync."
      }
    ],
    "misconceptions": [
      "setTimeout delay is a minimum, not a guarantee of exact timing.",
      "Counting frames is not measuring time on variable refresh screens.",
      "Red versus green alone excludes some players; add text cues."
    ],
    "transfer": "Extend the game to best-of-five between two players on one phone, alternating rounds, with average and best shown. Then add a sound-free visual countdown option and test with a friend who has colour-vision deficiency if possible, or simulate by checking text alone carries the meaning.",
    "recap": [
      "Waiting, ready and result states structure the game.",
      "Random delays measure reaction, not memory.",
      "Timestamps give honest millisecond results.",
      "Cancel timers on false starts; add text cues."
    ],
    "practice": [
      {
        "prompt": "Green at 5000, tap at 5280. Reaction time?",
        "solution": "280 milliseconds, a believable human reaction."
      },
      {
        "prompt": "Why ignore taps briefly on the result screen?",
        "solution": "The same tap that finished the round could instantly start the next one."
      },
      {
        "prompt": "Write a random delay between 2 and 5 seconds.",
        "solution": "2000 + Math.random() * 3000 gives 2000 to 5000 milliseconds."
      },
      {
        "prompt": "What happens if goAt is set before painting green?",
        "solution": "Players are charged for time before they could see the signal, which is unfair."
      },
      {
        "prompt": "How do you store best time across page reloads?",
        "solution": "Save it in localStorage and read it back on load, handling the first visit."
      }
    ]
  },
  "game-development-6": {
    "prerequisites": [
      "You can use arrays and objects in JavaScript.",
      "You understand collision and game states."
    ],
    "sections": [
      {
        "heading": "The world is a grid of cells",
        "explanation": "Snake lives on a grid, commonly 20 by 20 cells. Positions are cell coordinates, not pixels; drawing multiplies by cell size. Grid thinking simplifies everything: collision means same cell, food occupies one cell, and movement is one cell per tick. The snake is an array of cells, head first. This separation between logical grid and drawn pixels is a lesson for all game development: model the world in the units rules care about, and convert to pixels only when drawing. It also makes the game scale to any phone screen by changing one cell-size number.",
        "code": "const cell = 18, cols = 20;\nlet snake = [{x:10,y:10},{x:9,y:10}];",
        "checkpoint": "Why model cells instead of pixels?"
      },
      {
        "heading": "Move by adding a head, dropping a tail",
        "explanation": "Each tick, compute the new head by adding the direction to the current head. Put it at the front of the array. If the new head lands on food, keep the tail and the snake grows; otherwise remove the last cell so length stays constant. That is the entire movement system, three lines that create the illusion of a slithering body. Check collisions after computing the new head: outside the grid is death, and matching any existing body cell is death, remembering the tail cell vacates unless eating. Edge cases like chasing your own tail separate careful programmers from lucky ones.",
        "code": "const head = {x: snake[0].x + dir.x,\n  y: snake[0].y + dir.y};\nsnake.unshift(head);\nif (!ate) snake.pop();",
        "checkpoint": "When does the tail stay in place?"
      },
      {
        "heading": "Direction queues prevent unfair deaths",
        "explanation": "Players press keys faster than the snake ticks. If two presses apply instantly, up then left while moving right becomes a reversal into the neck, and the player dies feeling cheated. The fix is a small queue: store requested directions, apply at most one per tick, and reject any direction opposite to the last applied one. Swipe input feeds the same queue. This is input buffering from lesson 3 in concrete form. Fair controls are not a luxury; in Snake they are the difference between a game friends replay during lectures breaks and one they abandon after two unfair deaths.",
        "code": "if (queue.length) {\n  const d = queue.shift();\n  if (d.x !== -dir.x || d.y !== -dir.y) dir = d;\n}",
        "checkpoint": "Why apply only one turn per tick?"
      },
      {
        "heading": "Food, speed and score",
        "explanation": "Food must spawn on a free cell, never inside the snake. Pick random cells until one is free, or build the list of free cells when the board is nearly full. Each food adds score and may shorten the tick interval slightly, raising difficulty as the snake grows. Use an accumulator with delta time or a timeout you reschedule, so speed changes apply cleanly. Cap the maximum speed: a game that becomes impossible is not challenging, it is broken. Show score and best score, and on game over offer instant restart, because Snake players always believe the next run will be better.",
        "code": "function spawnFood() {\n  let f;\n  do { f = randCell(); }\n  while (snake.some(s => s.x===f.x && s.y===f.y));\n  return f;\n}",
        "checkpoint": "Why must food avoid the snake body?"
      }
    ],
    "workedExamples": [
      {
        "title": "Step the snake",
        "prompt": "Snake head (5,5), body (4,5), moving right, food at (9,9). Next body?",
        "reasoning": [
          "New head is (6,5).",
          "No food eaten, so tail drops.",
          "Body becomes (6,5), (5,5)."
        ],
        "solution": "Snake is [{6,5},{5,5}], length unchanged.",
        "result": "Movement is head-add plus tail-drop.",
        "whyItWorks": "The array models the body exactly."
      },
      {
        "title": "Spot the mistake: instant reversal",
        "prompt": "Moving right, player presses up then left quickly and dies. Spot and fix it.",
        "reasoning": [
          "Both turns applied in one tick.",
          "Net effect is reversal.",
          "Queue turns, one per tick."
        ],
        "solution": "Store presses in a queue; per tick apply one and reject opposites of current direction.",
        "result": "The snake turns up, then left next tick, safely.",
        "whyItWorks": "Buffering makes fast input fair."
      },
      {
        "title": "Grow on food",
        "prompt": "Head (5,5) moves right onto food at (6,5), length 2. New length?",
        "reasoning": [
          "New head added: length 3.",
          "Eating skips tail removal.",
          "Length stays 3."
        ],
        "solution": "The snake grows to 3 cells.",
        "result": "Growth is just not shrinking.",
        "whyItWorks": "One conditional controls length."
      }
    ],
    "guided": [
      {
        "prompt": "Write the self-collision check for a snake array after moving.",
        "hints": [
          "Compare head with every other segment.",
          "Use slice(1) and some.",
          "Match both x and y."
        ],
        "solution": "const dead = snake.slice(1).some(p => p.x === snake[0].x && p.y === snake[0].y);",
        "explanation": "Same-cell matching is exact on a grid, no rectangle maths needed."
      }
    ],
    "misconceptions": [
      "Snake segments do not each decide movement; head and tail changes move all.",
      "Food spawning anywhere can hide inside the body and stall the game.",
      "Faster is not always better; cap speed so skill still matters."
    ],
    "transfer": "Customise Snake for your campus: oranges or meat pies as food, a grid sized for phones, swipe plus buttons, best score in localStorage, and a pause when the tab hides. Ask three friends to play and record where deaths feel unfair, then fix the top complaint.",
    "recap": [
      "Model Snake in grid cells, draw in pixels.",
      "Move by adding a head and dropping the tail.",
      "Queue turns to prevent reversal deaths.",
      "Spawn food on free cells; cap the speed."
    ],
    "practice": [
      {
        "prompt": "Snake length 5 eats food. New length?",
        "solution": "Six, because the tail is kept on the eating tick."
      },
      {
        "prompt": "Head at (0,7) moving left. What happens?",
        "solution": "New head x is minus 1, outside the grid, so the run ends unless walls wrap."
      },
      {
        "prompt": "Why reject opposite directions in the queue?",
        "solution": "Reversing moves the head into the neck cell, an instant unfair death."
      },
      {
        "prompt": "How often should the tick run at start?",
        "solution": "About every 140 to 180 milliseconds feels fair; shorten gradually as score rises."
      },
      {
        "prompt": "Write the wall check for a 20 by 20 grid.",
        "solution": "head.x < 0 || head.y < 0 || head.x >= 20 || head.y >= 20 means death."
      }
    ]
  },
  "game-development-7": {
    "prerequisites": [
      "You built Snake or an equivalent canvas game.",
      "You understand velocity, delta time and AABB collision."
    ],
    "sections": [
      {
        "heading": "The paddle is an aiming tool",
        "explanation": "In Breakout the paddle does more than block: where the ball strikes decides the rebound angle. Hit near the centre and the ball goes nearly straight up; hit near an edge and it angles sharply sideways. Compute the offset from paddle centre, normalised between minus one and one, then set horizontal velocity from that offset and vertical velocity upward. This one formula creates skill: good players aim at remaining bricks instead of praying. Clamp the angle so the ball never goes almost horizontal and bounces wall to wall forever, boring everyone. Control plus limits equals game feel.",
        "code": "const offset = (ball.x - (p.x + p.w/2)) / (p.w/2);\nball.vx = offset * 260;\nball.vy = -Math.abs(ball.vy);",
        "checkpoint": "Why clamp the maximum bounce angle?"
      },
      {
        "heading": "Walls reflect, the floor punishes",
        "explanation": "Three walls reflect the ball: left and right reverse vx, top reverses vy. After reversing, clamp the ball back inside the boundary so it cannot stick or escape. The bottom is different: crossing it costs a life. Reset the ball to a serve position above the paddle, briefly still or moving slowly, so the player can prepare. Instant full-speed serves after a miss feel like punishment stacking. Small mercies like a one-second serve pause keep players trying. Design is often just deciding where to be kind and where to be strict, then coding both decisions consistently.",
        "code": "if (ball.x < r) { ball.x = r; ball.vx *= -1; }\nif (ball.y > H) loseLife();",
        "checkpoint": "Why pause briefly before each serve?"
      },
      {
        "heading": "Bricks are a grid with health",
        "explanation": "Bricks live in rows and columns, each with position, size, colour and hit points. Loop through living bricks, test AABB collision with the ball treated as a small square, and on hit decide the bounce direction: compare overlap depth on each axis and reverse the shallower one. Remove or weaken the brick, add score, and break out of the loop so one frame cannot destroy two bricks unfairly. When no bricks remain, advance a level: rebuild the grid, maybe add a row or tougher bricks, and reset the ball. Levels give progress a shape players can feel and brag about.",
        "code": "for (const b of bricks) {\n  if (b.alive && hit(ballBox, b)) {\n    b.alive = false; ball.vy *= -1; break;\n  }\n}",
        "checkpoint": "Why break after the first brick hit?"
      },
      {
        "heading": "Speed, fairness and tunnelling",
        "explanation": "As levels rise, ball speed grows, and fast balls can tunnel through thin bricks or the paddle between frames. Prevent this by capping speed relative to brick height, splitting movement into substeps, or testing the swept path. Substeps are simplest: move and collide in two or three smaller steps per frame. Performance is fine for one ball. Also keep the paddle fast enough to cross the screen in time; an unreachable ball is a design bug, not player failure. Playtest on a small phone screen, where distances shrink and thumbs cover the paddle, and adjust sizes until misses feel like your fault.",
        "code": "for (let i = 0; i < 3; i++) {\n  moveBall(dt / 3); collide();\n}",
        "checkpoint": "How do substeps prevent tunnelling?"
      }
    ],
    "workedExamples": [
      {
        "title": "Aim with the paddle",
        "prompt": "Paddle x 25 width 50, ball lands at x 75 moving down. New vx?",
        "reasoning": [
          "Centre is 50; offset is (75-50)/25 = 1.",
          "vx equals offset times 260.",
          "vy flips upward."
        ],
        "solution": "vx is 260, the sharpest rightward angle.",
        "result": "Edge hits aim sideways.",
        "whyItWorks": "Offset converts position into control."
      },
      {
        "title": "Spot the mistake: ball stuck in wall",
        "prompt": "Ball vibrates inside the left wall forever. Spot and fix it.",
        "reasoning": [
          "vx reverses every frame while overlapping.",
          "Position was never clamped out.",
          "Set x to radius when reflecting."
        ],
        "solution": "if (ball.x < r) { ball.x = r; ball.vx = Math.abs(ball.vx); }",
        "result": "The ball leaves the wall cleanly.",
        "whyItWorks": "Reflection plus clamping ends sticking."
      },
      {
        "title": "Clear a level",
        "prompt": "Last brick breaks with 2 lives left. What happens next?",
        "reasoning": [
          "Bricks list has none alive.",
          "Level increments, grid rebuilds.",
          "Ball resets to serve."
        ],
        "solution": "Level 2 begins with lives preserved.",
        "result": "Progress rewards survival.",
        "whyItWorks": "State transitions structure levels."
      }
    ],
    "guided": [
      {
        "prompt": "Write the brick bounce choice: reverse vy for top or bottom hits, vx for side hits, using overlap depths.",
        "hints": [
          "Compute overlap on x and y.",
          "Smaller overlap is the hit side.",
          "Reverse that velocity component."
        ],
        "solution": "if (overlapX < overlapY) ball.vx *= -1; else ball.vy *= -1;",
        "explanation": "The shallowest penetration points back the way the ball came."
      }
    ],
    "misconceptions": [
      "The paddle is not just a shield; it aims every rebound.",
      "Reversing velocity without clamping position causes wall sticking.",
      "One frame should not destroy several bricks through one ball."
    ],
    "transfer": "Theme Breakout for your school: brick patterns forming a gate, faculty colours, or a Nigerian flag arrangement. Add pause, serve delay, level speed cap and best score. Test with thumb control on a phone and confirm the paddle stays visible above your thumb.",
    "recap": [
      "Paddle offset sets rebound angle and aim.",
      "Walls reflect and clamp; the floor costs a life.",
      "Bricks are a grid; break after one hit.",
      "Substeps stop fast balls tunnelling through."
    ],
    "practice": [
      {
        "prompt": "Ball hits paddle centre. Offset and vx?",
        "solution": "Offset 0, so vx 0 and the ball rebounds straight up."
      },
      {
        "prompt": "Why treat the ball as a square for brick tests?",
        "solution": "AABB tests are simple and fast; a small square approximates the circle well."
      },
      {
        "prompt": "Lives reach zero mid-level. State change?",
        "solution": "Move to game over, show score and level reached, offer restart."
      },
      {
        "prompt": "How do tougher bricks work?",
        "solution": "Give bricks hit points; each hit reduces one, colour changes, zero removes it."
      },
      {
        "prompt": "Paddle too slow to reach corner balls. Fix?",
        "solution": "Raise paddle speed or width until every ball is reachable with good play."
      }
    ]
  },
  "game-development-8": {
    "prerequisites": [
      "You can use arrays of objects in JavaScript.",
      "You understand states and simple DOM updates."
    ],
    "sections": [
      {
        "heading": "Questions are data, not pages",
        "explanation": "Store each question as an object: prompt, choices array, correct index, and a short explanation. The engine renders whatever question is current, so adding fifty questions changes data, not code. This separation is how real exam-practice apps work, and it lets a teacher or friend contribute questions without touching your logic. Validate your bank: every question needs exactly one correct answer, plausible wrong choices, and an explanation that teaches. Wrong choices should reflect real misconceptions, like confusing state capitals, not jokes. A quiz is only as good as its questions, so spend half your effort writing them well.",
        "code": "const bank = [{ q: 'Capital of Ondo State?',\n  choices: ['Akure','Ado Ekiti','Osogbo','Ibadan'],\n  answer: 0, why: 'Akure is the capital.' }];",
        "checkpoint": "Why store explanations inside question data?"
      },
      {
        "heading": "Shuffle questions and choices fairly",
        "explanation": "Shuffle the question order each run and shuffle choices within each question, tracking where the correct answer lands. The Fisher-Yates shuffle swaps each item with a random earlier one and gives every order equal probability. Sorting by random numbers looks similar but biases results. When shuffling choices, shuffle indexes or tag the correct choice before shuffling, then find its new position. Forgetting this step is the classic quiz bug where the marked answer is wrong and players rightly riot. Test by playing your own quiz and deliberately answering correctly; your score must be perfect.",
        "code": "function shuffle(a) {\n  for (let i = a.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [a[i], a[j]] = [a[j], a[i]];\n  } return a;\n}",
        "checkpoint": "Why is sort with random biased?"
      },
      {
        "heading": "Scoring, streaks and timers",
        "explanation": "Base points reward correctness; a streak bonus after three in a row rewards consistency; a time bonus can reward speed, but keep it small so careful readers are not punished. A per-question timer adds pressure: on expiry, mark wrong, show the explanation, and move on. Always show feedback before the next question, because the learning happens in that pause. Disable choice buttons after answering so double-taps cannot score twice or skip questions. These small guards, learned from collision scoring, apply everywhere: one event, one consequence. Write scoring as a pure function of answers so you can test it without the interface.",
        "code": "if (correct) { streak++; score += 10;\n  if (streak >= 3) score += 5;\n} else streak = 0;",
        "checkpoint": "Why disable buttons after answering?"
      },
      {
        "heading": "Results that teach",
        "explanation": "The results screen closes the loop: final score, best streak, percentage, and a review list showing each question, your answer, the correct answer and the explanation. Review turns a game into study material, which is exactly what Lordic Campus exists for. Offer play again with a fresh shuffle, and shareable score text friends can paste into WhatsApp without any server. Keep everything client-side so it works offline after loading, vital when data runs out mid-semester. A quiz that teaches, works offline and respects the player's time will be shared in class groups for free.",
        "code": "const pct = Math.round(100 * right / total);",
        "checkpoint": "What makes review more valuable than score alone?"
      }
    ],
    "workedExamples": [
      {
        "title": "Score a run",
        "prompt": "Answers correct, correct, correct, wrong with streak bonus from the third. Total?",
        "reasoning": [
          "First two: 10 each.",
          "Third: 10 plus 5 bonus.",
          "Wrong resets streak, adds 0."
        ],
        "solution": "Total 35 points.",
        "result": "Streaks reward consistency.",
        "whyItWorks": "Pure scoring functions are easy to test."
      },
      {
        "title": "Spot the mistake: wrong key after shuffle",
        "prompt": "Choices shuffled but answer index unchanged, so correct picks mark wrong. Spot and fix it.",
        "reasoning": [
          "Shuffling moved the correct choice.",
          "Stored index points elsewhere.",
          "Track the correct choice through the shuffle."
        ],
        "solution": "Tag choices with ids, shuffle, then find the index whose id matches the answer id.",
        "result": "Marking matches the displayed choices.",
        "whyItWorks": "Identity must survive reordering."
      },
      {
        "title": "Timer expiry",
        "prompt": "Fifteen seconds pass with no answer. What should happen?",
        "reasoning": [
          "Mark the question wrong.",
          "Show correct answer and explanation.",
          "Reset streak, advance."
        ],
        "solution": "Timeout behaves like a wrong answer with feedback.",
        "result": "No silent skips.",
        "whyItWorks": "Consistent rules feel fair."
      }
    ],
    "guided": [
      {
        "prompt": "Write scoreQuiz(answers, key) returning total with 10 points each and 5 bonus from the third streak.",
        "hints": [
          "Loop with index.",
          "Track streak, reset on wrong.",
          "Add bonus when streak reaches 3."
        ],
        "solution": "let s=0,st=0; answers.forEach((a,i)=>{ if(a===key[i]){st++; s+=10+(st>=3?5:0);} else st=0; }); return s;",
        "explanation": "A pure function can be unit-tested with known answer patterns."
      }
    ],
    "misconceptions": [
      "Shuffling choices without tracking the answer breaks marking.",
      "Speed bonuses should not punish careful readers into guessing.",
      "A score without review teaches nothing; feedback is the point."
    ],
    "transfer": "Build a quiz for a real course you are taking, with explanations written in your own words. Share it with classmates, watch where they stumble, and improve the questions. That feedback loop is game design and studying at the same time.",
    "recap": [
      "Questions are data; the engine renders them.",
      "Fisher-Yates shuffles fairly; track the answer.",
      "Streaks and timers shape scoring behaviour.",
      "Results with review turn play into learning."
    ],
    "practice": [
      {
        "prompt": "Score: correct, wrong, correct, correct. Total?",
        "solution": "10 + 0 + 10 + 10 = 30; streak never reaches three."
      },
      {
        "prompt": "Why plausible wrong choices matter?",
        "solution": "They test real understanding and reveal misconceptions in review."
      },
      {
        "prompt": "How do you prevent double-tap scoring?",
        "solution": "Disable choices after the first answer and guard with an answered flag."
      },
      {
        "prompt": "Write the percentage for 7 of 10 correct.",
        "solution": "Math.round(100 * 7 / 10) gives 70 percent."
      },
      {
        "prompt": "What data does each question minimally need?",
        "solution": "Prompt, choices, correct answer identifier and an explanation."
      }
    ]
  },
  "game-development-9": {
    "prerequisites": [
      "You can write Python loops, dictionaries and functions.",
      "You can run Python in the Campus IDE or locally."
    ],
    "sections": [
      {
        "heading": "Rooms form a graph",
        "explanation": "Each room is a node; exits are edges labelled with directions. A dictionary maps room names to their description, exits and items. Movement looks up the current room, checks whether the chosen direction exists, and moves or refuses politely. Drawing the map on paper first prevents one-way traps where you enter a room with no path back, unless that trap is a deliberate puzzle. Campus settings work beautifully: hostel, corridor, gate, library, faculty. Players already know these places, so your descriptions can be short and vivid instead of long and generic. Familiar worlds invite exploration.",
        "code": "rooms = {\n 'gate': {'exits': {'north': 'library'}},\n 'library': {'exits': {'south': 'gate'}}\n}",
        "checkpoint": "Why draw the map before coding rooms?"
      },
      {
        "heading": "The command loop",
        "explanation": "The game loop reads a line, normalises it to lowercase, splits it into verb and noun, and dispatches: go north, take key, use key, look, inventory, quit. Unknown commands get a helpful response listing valid verbs, never a crash. This tiny parser is the same pattern behind chatbots and command-line tools, so the skill transfers far beyond games. Keep verbs few and consistent. Players forgive simple graphics instantly; they do not forgive guessing which exact phrase the programmer wanted. Accept synonyms like n for north and get for take, and your game suddenly feels smart.",
        "code": "cmd = input('> ').strip().lower()\nparts = cmd.split()\nverb = parts[0] if parts else ''",
        "checkpoint": "Why accept synonyms like n and get?"
      },
      {
        "heading": "Items, inventory and locked doors",
        "explanation": "Items sit in rooms until taken into inventory, a set of names. Locked doors check inventory: the gate opens only if the key is carried, otherwise the game explains what is missing. This creates the classic adventure rhythm: explore, find, unlock, progress. Track item locations by removing from the room when taken, so the same key cannot be taken twice. Win conditions check state too: reaching the faculty with your ID card ends the game in victory. Every rule is an if statement over dictionaries and sets, which is why text adventures teach programming so well.",
        "code": "if direction in rooms[room]['exits']:\n    room = rooms[room]['exits'][direction]",
        "checkpoint": "How do you stop taking the same key twice?"
      },
      {
        "heading": "Story through feedback",
        "explanation": "With no graphics, words carry everything. Describe each room in two sentences with one memorable detail: the porter's radio, rain on zinc roofs, suya smoke at the gate. Confirm every action: taken, unlocked, you cannot go that way. Track moves and praise efficient wins. Add a help command and a map hint for stuck players, because frustration ends sessions faster than difficulty. Playtest on a friend without explaining anything; wherever they type something reasonable that your parser rejects, teach the parser. That loop, observe and widen acceptance, is real game design in miniature.",
        "code": "def describe(room):\n    print(rooms[room]['text'])",
        "checkpoint": "What detail makes a room memorable?"
      }
    ],
    "workedExamples": [
      {
        "title": "Move between rooms",
        "prompt": "From gate, go north; then go west where no exit exists. Results?",
        "reasoning": [
          "Gate exits contain north to library.",
          "Library has no west exit.",
          "Refuse politely, stay in library."
        ],
        "solution": "Player ends in library after one move and one refusal.",
        "result": "The graph decides movement.",
        "whyItWorks": "Lookup plus membership test is the whole engine."
      },
      {
        "title": "Spot the mistake: crash on empty input",
        "prompt": "Pressing Enter crashes with IndexError on parts[0]. Spot and fix it.",
        "reasoning": [
          "Empty input splits to empty list.",
          "Index 0 does not exist.",
          "Guard before indexing."
        ],
        "solution": "verb = parts[0] if parts else ''; if not verb: print('Type help.'); continue",
        "result": "Empty input gets a hint, not a crash.",
        "whyItWorks": "Validate input before using it."
      },
      {
        "title": "Unlock the gate",
        "prompt": "Gate needs brass key; player carries it. What does go north do?",
        "reasoning": [
          "Check locked exit requirement.",
          "Key is in inventory set.",
          "Allow move, maybe consume nothing."
        ],
        "solution": "Player passes north to the faculty.",
        "result": "Inventory gates progress.",
        "whyItWorks": "State checks create puzzles."
      }
    ],
    "guided": [
      {
        "prompt": "Write take(item): move an item from the current room into inventory, with messages for both cases.",
        "hints": [
          "Check item in room items.",
          "Remove from room, add to inventory.",
          "Else explain it is not here."
        ],
        "solution": "if item in rooms[room]['items']: rooms[room]['items'].remove(item); inventory.add(item); print('Taken.') else: print('Not here.')",
        "explanation": "Moving, not copying, prevents duplicate items."
      }
    ],
    "misconceptions": [
      "Text games are not lesser games; their logic mirrors graphical ones.",
      "Crashing on unknown input is a bug, not difficulty.",
      "More rooms do not fix a map with accidental one-way traps."
    ],
    "transfer": "Write an adventure set in a place you know well: your street, school or market. Five rooms, two items, one lock, one win. Let a friend play without help and note every rejected command, then teach the parser those words.",
    "recap": [
      "Rooms are a graph stored in dictionaries.",
      "A small parser dispatches verb and noun.",
      "Inventory and locks create puzzle rhythm.",
      "Feedback and synonyms make words feel smart."
    ],
    "practice": [
      {
        "prompt": "Room library exits south to gate. Command go south result?",
        "solution": "Player moves to gate if south is in the exits dictionary."
      },
      {
        "prompt": "Why lowercase player input?",
        "solution": "So North, NORTH and north all match the same exit key."
      },
      {
        "prompt": "How do you list inventory nicely?",
        "solution": "Print sorted names joined by commas, or say your bag is empty."
      },
      {
        "prompt": "What prevents a one-way trap?",
        "solution": "Checking every exit has a return exit on your paper map before coding."
      },
      {
        "prompt": "Write the win check for reaching faculty with ID.",
        "solution": "if room == 'faculty' and 'id card' in inventory: print win and break."
      }
    ]
  },
  "game-development-10": {
    "prerequisites": [
      "You wrote the Python text adventure or similar loop programs.",
      "You can open and read files in Python."
    ],
    "sections": [
      {
        "heading": "The guessing loop with honest feedback",
        "explanation": "Pick a secret number, then loop: read a guess, compare, and answer too low, too high or correct. Count attempts and cap them, so strategy matters: guessing the middle each time, binary search, wins 1 to 100 within seven tries. That discovery, that smart guessing beats random guessing, is an algorithms lesson hiding inside a game. Feedback must be exact and consistent; a wrong hint destroys trust instantly. Keep the comparison in a small function returning a string, separate from input and printing, so you can test it with known values before wiring up the interface.",
        "code": "def feedback(guess, secret):\n    if guess == secret: return 'correct'\n    return 'too low' if guess < secret else 'too high'",
        "checkpoint": "Why does middle-first guessing win within seven tries?"
      },
      {
        "heading": "Validate every input",
        "explanation": "Players type letters, empty lines, negative numbers and jokes. int() raises ValueError on non-numbers, so wrap conversion in try and except and ask again without consuming an attempt, or decide fairly that invalid input costs nothing. Range-check too: a guess of 5000 in a 1 to 100 game deserves a hint, not a wasted turn. Validation is not decoration; it is the difference between a program classmates enjoy and one that crashes in front of them. The same habit protects real software handling money, grades and medical data, where bad input is guaranteed.",
        "code": "try:\n    guess = int(text)\nexcept ValueError:\n    print('Enter a whole number.')",
        "checkpoint": "Should invalid input consume an attempt? Decide and justify."
      },
      {
        "heading": "Word games and masked letters",
        "explanation": "In a word game, show the hidden word as underscores, revealing guessed letters in place: guessing a and e in akure shows a, three blanks, e. Track guessed letters in a set so repeats cost nothing, count wrong guesses against a limit, and win when the mask equals the word. Choose words players know: Nigerian cities, foods, campus items. Difficulty comes from word choice and wrong-guess allowance, not obscure vocabulary. The mask function is pure and testable: given word and guessed set, return the display string. Pure functions plus a thin input loop is a pattern you will reuse everywhere.",
        "code": "def mask(word, guessed):\n    return ''.join(c if c in guessed else '_'\n                   for c in word)",
        "checkpoint": "Why store guessed letters in a set?"
      },
      {
        "heading": "Saving scores with JSON",
        "explanation": "Persistence means scores survive closing the program. Keep a list of name and score dictionaries, sort descending, keep the top five, and write with json.dump. On startup, load with json.load inside try and except, defaulting to an empty list when the file is missing or damaged. Never crash because a score file is corrupt; start fresh and tell the player. Write to a temporary file then rename if you want extra safety against power cuts mid-save, a real concern during NEPA interruptions. Small file, big lesson: data outlives programs, so treat it carefully.",
        "code": "import json\ntry:\n    scores = json.load(open('scores.json'))\nexcept (FileNotFoundError, ValueError):\n    scores = []",
        "checkpoint": "Why default to empty instead of crashing?"
      }
    ],
    "workedExamples": [
      {
        "title": "Judge guesses",
        "prompt": "Secret 42. Guesses 30, 50, 42. Feedback each time?",
        "reasoning": [
          "30 is below 42: too low.",
          "50 is above: too high.",
          "42 matches: correct."
        ],
        "solution": "Too low, too high, correct in three attempts.",
        "result": "Comparison logic is exact.",
        "whyItWorks": "A pure feedback function is trivially testable."
      },
      {
        "title": "Spot the mistake: crash on letters",
        "prompt": "int(input()) crashes when a player types hello. Spot and fix it.",
        "reasoning": [
          "int raises ValueError on text.",
          "Nothing catches it.",
          "Wrap in try and except, ask again."
        ],
        "solution": "Loop until conversion succeeds, printing a friendly hint each failure.",
        "result": "Bad input becomes a retry, not a crash.",
        "whyItWorks": "Validation belongs at every input boundary."
      },
      {
        "title": "Mask a city",
        "prompt": "Word akure, guessed a and e. Display?",
        "reasoning": [
          "a matches first letter.",
          "k, u, r hidden.",
          "e matches last letter."
        ],
        "solution": "Display is a___e.",
        "result": "Revealed letters anchor guessing.",
        "whyItWorks": "The mask derives purely from word and set."
      }
    ],
    "guided": [
      {
        "prompt": "Write save_scores(scores): sort by score descending, keep top five, write JSON.",
        "hints": [
          "Sort with key on score, reverse true.",
          "Slice first five.",
          "json.dump into the file."
        ],
        "solution": "scores.sort(key=lambda s: s['score'], reverse=True); json.dump(scores[:5], open('scores.json','w'))",
        "explanation": "Sorting before slicing keeps the true top five."
      }
    ],
    "misconceptions": [
      "Crashing on bad input is never the player's fault alone.",
      "A missing score file is normal first-run behaviour, not an error.",
      "Random guessing is not strategy; halving the range is."
    ],
    "transfer": "Combine both games into one Python program with a menu, shared score file, and player names. Test it by deleting the score file, corrupting it, and typing nonsense at every prompt. It should survive all three gracefully.",
    "recap": [
      "Feedback functions should be pure and testable.",
      "Validate numbers, ranges and empty input.",
      "Masked words reveal guessed letters from a set.",
      "JSON scores load safely with empty defaults."
    ],
    "practice": [
      {
        "prompt": "Secret 7, guess 9. Feedback?",
        "solution": "Too high, because 9 is greater than 7."
      },
      {
        "prompt": "Word jollof, guessed j, o, l, f. Mask?",
        "solution": "jollof fully revealed, so the player wins."
      },
      {
        "prompt": "Why keep only top five scores?",
        "solution": "A short table stays readable and the file stays tiny."
      },
      {
        "prompt": "What does json.load return for a saved list?",
        "solution": "A Python list of dictionaries, ready to sort and display."
      },
      {
        "prompt": "Attempts cap for 1 to 100 with binary search?",
        "solution": "Seven, because two to the power seven is 128, covering the range."
      }
    ]
  },
  "game-development-11": {
    "prerequisites": [
      "You built canvas games and understand the loop.",
      "You know Python basics; a computer helps but is not required to learn concepts."
    ],
    "sections": [
      {
        "heading": "Same loop, different home",
        "explanation": "Pygame games use the loop you already know: handle events, update, draw, repeat. The difference is where it runs. Canvas games run in any browser and share by link. Pygame runs as a desktop program needing Python and the library installed on that machine. Neither is better in general: browser games reach classmates instantly on phones, while Pygame teaches desktop development and handles larger local projects. Honesty matters here: the Campus IDE runs Python for text programs but cannot open a Pygame window in your browser tab. Anyone promising otherwise is selling confusion.",
        "code": "import pygame\npygame.init()\nscreen = pygame.display.set_mode((360, 480))",
        "checkpoint": "Which home suits sharing with classmates, and why?"
      },
      {
        "heading": "Surfaces, drawing and flipping",
        "explanation": "A surface is a rectangle of pixels you draw on. The screen is the main surface; images load into their own surfaces and are blitted, copied, onto the screen at positions. Drawing happens on a hidden buffer, then pygame.display.flip shows the finished frame at once, preventing flicker. This is the same clear, draw, present rhythm as canvas, with explicit control. Colours are red, green, blue tuples. Rectangles track position and size and provide collision tests, mirroring your AABB function. Once the vocabulary clicks, Pygame code reads like canvas code wearing Python clothes.",
        "code": "screen.fill((20, 24, 40))\npygame.draw.circle(screen, (240,160,60), (x, y), 14)\npygame.display.flip()",
        "checkpoint": "Why draw to a buffer then flip?"
      },
      {
        "heading": "Events and keys",
        "explanation": "Pygame collects window events into a queue: quit clicks, key presses, mouse movement. Each frame you drain the queue, or the window freezes and the operating system calls it unresponsive. For held keys, pygame.key.get_pressed reports current state, exactly like your JavaScript key set. The pattern transfers perfectly: events for moments, state for holding. Forgetting to handle the quit event is the beginner classic, a window that will not close. Handle it first in every program. On shared family computers, a game that closes cleanly and saves scores politely earns permission to run again.",
        "code": "for event in pygame.event.get():\n    if event.type == pygame.QUIT:\n        running = False",
        "checkpoint": "What happens if you never drain the event queue?"
      },
      {
        "heading": "Sprites, groups and local setup",
        "explanation": "Sprites bundle an image, a rectangle and an update method; groups update and draw whole collections, and group collision helpers replace hand-written loops. Setup is honest work: install Python from python.org, then pip install pygame in a terminal, then run your file. On school or cafe computers without permission, use your canvas skills instead and revisit Pygame when you have your own machine. No shame in that order: many professional web game developers never touch desktop libraries. What matters is the transferable model: loop, state, input, collision, feedback, which you already own.",
        "code": "class Ball(pygame.sprite.Sprite):\n    def update(self):\n        self.rect.x += self.vx",
        "checkpoint": "What does a sprite group save you from writing?"
      }
    ],
    "workedExamples": [
      {
        "title": "Map canvas to Pygame",
        "prompt": "Match requestAnimationFrame, key set and clearRect to Pygame equivalents.",
        "reasoning": [
          "Frame pacing: Clock.tick(60).",
          "Held keys: key.get_pressed.",
          "Clearing: screen.fill each frame."
        ],
        "solution": "Clock, get_pressed and fill play the same roles.",
        "result": "Concepts transfer; syntax changes.",
        "whyItWorks": "Learning models beats memorising APIs."
      },
      {
        "title": "Spot the mistake: frozen window",
        "prompt": "A Pygame window will not close and shows not responding. Spot and fix it.",
        "reasoning": [
          "Event queue never drained.",
          "Quit event never handled.",
          "Loop over pygame.event.get each frame."
        ],
        "solution": "Add the event loop with QUIT handling setting running to False.",
        "result": "The window closes cleanly.",
        "whyItWorks": "The operating system expects event handling."
      },
      {
        "title": "Bounce with rects",
        "prompt": "Ball rect right edge passes screen width 360. Response?",
        "reasoning": [
          "Detect rect.right greater than 360.",
          "Clamp rect inside.",
          "Reverse vx."
        ],
        "solution": "Ball reflects off the right wall.",
        "result": "Same clamp-and-reflect as canvas.",
        "whyItWorks": "Rectangles carry the geometry."
      }
    ],
    "guided": [
      {
        "prompt": "Write the Pygame skeleton: init, window, clock, loop with quit handling and fill, flip, tick.",
        "hints": [
          "Initialise and set mode.",
          "While running: events, fill, flip.",
          "Tick the clock at 60."
        ],
        "solution": "pygame.init(); screen=pygame.display.set_mode((360,480)); clock=pygame.time.Clock(); running=True\nwhile running:\n for e in pygame.event.get():\n  if e.type==pygame.QUIT: running=False\n screen.fill((0,0,0)); pygame.display.flip(); clock.tick(60)",
        "explanation": "Every Pygame game grows from this skeleton."
      }
    ],
    "misconceptions": [
      "Pygame does not run in a browser tab or the Campus IDE.",
      "A frozen window usually means events are not being handled.",
      "Desktop is not automatically more serious than browser games."
    ],
    "transfer": "If you have computer access, install Pygame and rebuild your reaction game or bouncing ball locally. If not, write the Pygame version on paper beside the canvas version and label each corresponding part. Either way, you are learning the model, not just a library.",
    "recap": [
      "Pygame runs locally, not in the browser.",
      "Surfaces, blitting and flipping mirror canvas drawing.",
      "Drain events; read held keys as state.",
      "Sprites and groups organise many objects."
    ],
    "practice": [
      {
        "prompt": "Install command for Pygame?",
        "solution": "pip install pygame, after installing Python itself."
      },
      {
        "prompt": "What does Clock.tick(60) do?",
        "solution": "Pauses just enough to cap the loop at sixty frames per second."
      },
      {
        "prompt": "Colour tuple for white?",
        "solution": "(255, 255, 255), full red, green and blue."
      },
      {
        "prompt": "Why handle QUIT first?",
        "solution": "So the window always closes cleanly, even while debugging other code."
      },
      {
        "prompt": "Canvas or Pygame for sharing with phone classmates?",
        "solution": "Canvas, because a link runs instantly with no installation."
      }
    ]
  },
  "game-development-12": {
    "prerequisites": [
      "You have one finished game from earlier lessons.",
      "You can put an HTML file online or share it."
    ],
    "sections": [
      {
        "heading": "Polish is communication",
        "explanation": "Polish tells the player what to do, what happened and what to do next. A title screen with one-line instructions, visible score and lives, a pause button, and a game over screen with restart: these are not decoration, they are the conversation between game and player. Juice, small feedback like a score pop, a brief flash on catch, or a gentle screen shake on damage, makes actions feel consequential. Add juice sparingly; constant shaking and flashing exhaust players and can harm those sensitive to motion. Respect is a design material. Finished-feeling games get shared in class WhatsApp groups, rough ones get deleted.",
        "code": "function flashScore() {\n  scoreEl.classList.add('pop');\n  setTimeout(() => scoreEl.classList.remove('pop'), 150);\n}",
        "checkpoint": "Which feedback does your game still lack?"
      },
      {
        "heading": "Sound without files, mute without mercy",
        "explanation": "The Web Audio API can generate beeps and blips with oscillators, so no audio files are needed and your game stays light for data-conscious players. Short tones for catch, damage and game over add a whole sense of feedback. Two rules: start audio only after a user gesture, because browsers block autoplay, and always provide a visible mute button, because your players are in lectures, buses and shared rooms. Volume should start gentle. Sound that surprises is sound that gets the tab closed. Test with headphones and without, at low volume, the way classmates will actually hear it.",
        "code": "const ctx = new AudioContext();\nfunction beep(freq) {\n  const o = ctx.createOscillator();\n  o.frequency.value = freq;\n  o.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.08);\n}",
        "checkpoint": "Why generate tones instead of loading files?"
      },
      {
        "heading": "Accessibility is more players",
        "explanation": "Accessibility widens your audience: text cues beside colour, large touch targets, readable font sizes, pause options, adjustable speed or difficulty, and controls that do not demand two hands or perfect reflexes. Respect reduced-motion settings where you can. None of this requires a big budget, only deciding early that more people should be able to play. In Nigeria, that includes players on cracked screens, bright sunlight, one hand holding a bus rail, and older relatives curious about your work. Designing for constrained players improves the game for everyone, a lesson professional studios relearn constantly.",
        "code": "@media (prefers-reduced-motion: reduce) {\n  .pop { animation: none; }\n}",
        "checkpoint": "Which option helps a one-handed player most?"
      },
      {
        "heading": "Publish small, learn from players",
        "explanation": "Publish the smallest finished version: one HTML file, no heavy assets, fast on slow connections. Share the link, watch three classmates play without helping, and write down every confusion. Fix the top issue, republish, repeat. This loop, ship, observe, fix, is professional game development at student scale. Keep a tiny changelog so returning players see progress and know their feedback mattered to you. Celebrate finishing: most people who start games never publish one. Your published, polished, accessible game is portfolio evidence for internships and freelance work, proof you can complete software, not just start it.",
        "code": "document.addEventListener('visibilitychange', () => {\n  if (document.hidden) pauseGame();\n});",
        "checkpoint": "What will you watch for in playtests?"
      }
    ],
    "workedExamples": [
      {
        "title": "Add a mute that works",
        "prompt": "Sound plays during lectures and players complain. Fix properly.",
        "reasoning": [
          "Add a visible mute toggle.",
          "Check it before every beep.",
          "Remember the choice in localStorage."
        ],
        "solution": "let muted = localStorage.muted === '1'; function beep(f){ if(!muted) tone(f); }",
        "result": "Players control sound instantly and permanently.",
        "whyItWorks": "Control prevents tab-closing surprise."
      },
      {
        "title": "Spot the mistake: colour-only quiz",
        "prompt": "Correct answers flash green, wrong flash red, nothing else. Spot and fix it.",
        "reasoning": [
          "Colour-blind players see no difference.",
          "Add text and symbols.",
          "Show Correct or Wrong with explanation."
        ],
        "solution": "Display a tick or cross plus words, keeping colour as a bonus cue.",
        "result": "Every player receives the feedback.",
        "whyItWorks": "Meaning must not ride on colour alone."
      },
      {
        "title": "Cut loading weight",
        "prompt": "A game page is 4MB of images and loads slowly on hostel data. Improve it.",
        "reasoning": [
          "Draw shapes with canvas instead.",
          "Generate tones, drop audio files.",
          "Inline small code in one file."
        ],
        "solution": "Page drops to tens of kilobytes and loads instantly.",
        "result": "Light games get played.",
        "whyItWorks": "Performance is accessibility on slow networks."
      }
    ],
    "guided": [
      {
        "prompt": "Write a playtest checklist of five things to observe silently while a classmate plays.",
        "hints": [
          "Do they know how to start?",
          "Where do fingers go first?",
          "When do they look confused?"
        ],
        "solution": "Start clarity, first controls, confusion moments, unfair deaths, and whether they choose to replay.",
        "explanation": "Silent observation reveals truth that polite comments hide."
      }
    ],
    "misconceptions": [
      "Polish is not decoration; it is communication with the player.",
      "Autoplay sound is blocked and unwelcome; gesture plus mute always.",
      "Publishing early with feedback beats polishing alone forever."
    ],
    "transfer": "Take your best game from this course, apply the full polish pass, publish it, and recruit three playtesters. Fix their top complaint and publish again. Write a short post about what you built and learned; that story is part of your portfolio.",
    "recap": [
      "Polish communicates goal, feedback and next steps.",
      "Generated sound plus mute respects players.",
      "Accessibility options widen your audience.",
      "Ship small, observe players, fix, repeat."
    ],
    "practice": [
      {
        "prompt": "Why pause when the tab hides?",
        "solution": "Players return to a fair game instead of a lost one, and battery is saved."
      },
      {
        "prompt": "Name three non-colour feedback cues.",
        "solution": "Text labels, symbols like ticks, position changes, sound and vibration where available."
      },
      {
        "prompt": "What belongs on a game over screen?",
        "solution": "Final score, best score, and clear play-again and menu options."
      },
      {
        "prompt": "How small should a first published game be?",
        "solution": "One file, tens of kilobytes, loading fast on slow data with no heavy assets."
      },
      {
        "prompt": "What is the strongest portfolio evidence here?",
        "solution": "A published game real people played, plus notes on fixes from their feedback."
      }
    ]
  }
};
