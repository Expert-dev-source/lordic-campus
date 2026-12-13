import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const COMMUNICATION_GST_LESSONS: AcademicLesson[] = [
  {
    "id": "communication-gs-1",
    "courseId": "communication-gs",
    "module": 1,
    "title": "Academic reading and comprehension",
    "outcome": "Read a handout or passage actively and answer literal, inference and vocabulary questions from evidence.",
    "minutes": 45,
    "lesson": "Academic reading is reading with a question in mind, not moving your eyes over every line at the same speed. Survey headings first, predict what the text will do, then read closely for main ideas, supporting detail and the writer's attitude. In comprehension answers, every claim should point back to words in the passage.",
    "example": "Example passage: 'Although hostel generators help students read at night, noise and fumes disturb those who sleep early.' The main idea is a contrast, not simply that generators are good.",
    "task": "Take one page of a GST handout. Write its main idea in one sentence, list two supporting details, and note one word whose meaning you worked out from context.",
    "questions": [
      {
        "prompt": "Before reading a long handout closely, the best first step is to:",
        "options": [
          "Memorise the first paragraph",
          "Survey headings, bold words and questions",
          "Copy every definition"
        ],
        "answer": 1,
        "why": "Surveying gives a map, so detail has somewhere to attach."
      },
      {
        "prompt": "An inference question asks you to:",
        "options": [
          "Copy a line exactly",
          "Work out what the passage implies",
          "Give your personal opinion only"
        ],
        "answer": 1,
        "why": "Inference goes one careful step beyond what is stated, using evidence."
      },
      {
        "prompt": "In 'The lecture was tedious, so many students struggled to stay awake', tedious most nearly means:",
        "options": [
          "Boring",
          "Difficult to hear",
          "Very short",
          "Well organised"
        ],
        "answer": 0,
        "why": "Struggling to stay awake is the context clue."
      }
    ],
    "terms": [
      "main idea",
      "supporting detail",
      "inference",
      "context clue",
      "skimming",
      "scanning"
    ]
  },
  {
    "id": "communication-gs-2",
    "courseId": "communication-gs",
    "module": 2,
    "title": "Note taking that works",
    "outcome": "Take usable notes in a large lecture and turn them into revision material the same day.",
    "minutes": 40,
    "lesson": "Good notes are not a transcript. In a large 100 level lecture you cannot write every word, so capture structure: headings, definitions, examples the lecturer stresses, and anything written on the board. Leave gaps, mark doubts with a question mark, and review within a day while the lecture is still fresh in memory.",
    "example": "Example: instead of copying a full paragraph on photosynthesis, write 'Photosynthesis: light energy to chemical energy. Inputs: light, water, carbon dioxide. Output: glucose, oxygen.'",
    "task": "At your next lecture, note only headings, definitions and one example per heading. That evening, write a five line summary from memory, then check it against your notes.",
    "questions": [
      {
        "prompt": "The main purpose of lecture notes is to:",
        "options": [
          "Record every word spoken",
          "Support later understanding and revision",
          "Fill the notebook neatly"
        ],
        "answer": 1,
        "why": "Notes are a tool for learning after the lecture ends."
      },
      {
        "prompt": "When you miss a point in a fast lecture, you should:",
        "options": [
          "Stop writing until you catch up",
          "Leave a gap, mark it, and keep listening",
          "Copy a neighbour's page later without checking"
        ],
        "answer": 1,
        "why": "A marked gap can be filled later; stopping loses the next points too."
      },
      {
        "prompt": "The best time for a first review of notes is:",
        "options": [
          "The night before the examination",
          "Within about a day of the lecture",
          "After results are released"
        ],
        "answer": 1,
        "why": "Early review fixes memory and exposes gaps while help is available."
      }
    ],
    "terms": [
      "cue column",
      "summary",
      "abbreviation",
      "mind map",
      "review",
      "gap marker"
    ]
  },
  {
    "id": "communication-gs-3",
    "courseId": "communication-gs",
    "module": 3,
    "title": "Essay structure and planning",
    "outcome": "Plan and write a structured essay with a clear thesis, ordered body paragraphs and a conclusion that answers the question.",
    "minutes": 50,
    "lesson": "An essay is an argument in paragraphs. The introduction states your position, the body develops it point by point with evidence, and the conclusion answers the question directly. Planning for a few minutes before writing prevents the common failure of good ideas in a confusing order. Answer the exact question set, not a nearby topic you prefer.",
    "example": "Example thesis: 'Although social media helps students share materials, its distraction cost makes it harmful during examination periods.' The essay must then discuss both sides and reach that judgement.",
    "task": "Plan an essay on 'Should attendance be compulsory at lectures?' Write a thesis, three body points with one example each, and a concluding judgement.",
    "questions": [
      {
        "prompt": "A thesis statement should:",
        "options": [
          "List everything you know",
          "State the position the essay will defend",
          "Repeat the question word for word"
        ],
        "answer": 1,
        "why": "The thesis is the claim the body paragraphs support."
      },
      {
        "prompt": "The best reason to plan before writing is to:",
        "options": [
          "Use up examination time",
          "Order points and check the question is answered",
          "Avoid writing an introduction"
        ],
        "answer": 1,
        "why": "A short plan prevents repetition and drift."
      },
      {
        "prompt": "A conclusion should mainly:",
        "options": [
          "Introduce a new argument",
          "Restate the judgement and answer the question",
          "Copy the introduction exactly"
        ],
        "answer": 1,
        "why": "New material in the conclusion is undeveloped and confusing."
      }
    ],
    "terms": [
      "thesis",
      "introduction",
      "body paragraph",
      "evidence",
      "counterargument",
      "conclusion"
    ]
  },
  {
    "id": "communication-gs-4",
    "courseId": "communication-gs",
    "module": 4,
    "title": "Paragraphs and coherence",
    "outcome": "Write paragraphs with one controlling idea, clear topic sentences and linking devices that guide the reader.",
    "minutes": 45,
    "lesson": "A paragraph is a group of sentences developing one idea. The topic sentence announces that idea, supporting sentences develop it with detail or examples, and a closing sentence may round it off. Coherence comes from logical order and linking words used accurately, so the reader never has to guess how one sentence follows another.",
    "example": "Example topic sentence: 'Poor drainage affects students in three ways.' The paragraph must then deliver three effects, not drift into the history of the campus.",
    "task": "Write one paragraph beginning 'Living in the hostel teaches independence.' Support it with three details and one linking word used correctly.",
    "questions": [
      {
        "prompt": "A topic sentence mainly:",
        "options": [
          "Ends the paragraph",
          "States the paragraph's controlling idea",
          "Gives an example"
        ],
        "answer": 1,
        "why": "It promises what the paragraph will develop."
      },
      {
        "prompt": "Which linking word shows contrast?",
        "options": [
          "Therefore",
          "However",
          "For example"
        ],
        "answer": 1,
        "why": "However signals opposition between ideas."
      },
      {
        "prompt": "A paragraph loses unity when it:",
        "options": [
          "Has five sentences",
          "Adds an unrelated idea",
          "Uses an example"
        ],
        "answer": 1,
        "why": "Unity means every sentence serves the controlling idea."
      }
    ],
    "terms": [
      "topic sentence",
      "unity",
      "coherence",
      "linking device",
      "supporting sentence",
      "transition"
    ]
  },
  {
    "id": "communication-gs-5",
    "courseId": "communication-gs",
    "module": 5,
    "title": "Summary writing",
    "outcome": "Summarise a passage in your own words, keeping main points, dropping examples and respecting a word limit.",
    "minutes": 50,
    "lesson": "A summary is a shortened version of a text in your own words, keeping only the main points in the original order. Delete examples, repetition and decoration, generalise lists into one phrase, and keep names and figures that carry meaning. Count your words when a limit is given, and never add your own opinion.",
    "example": "Example: 'Students queue for water, queue for buses and queue for food' summarises as 'Students spend much time in queues.'",
    "task": "Summarise this in one sentence: 'The department moved registration online, so students no longer travel to campus to register, although those without data still use the departmental office.'",
    "questions": [
      {
        "prompt": "A summary must not contain:",
        "options": [
          "Main points",
          "Your own opinion",
          "The original order of ideas"
        ],
        "answer": 1,
        "why": "Summary reports the writer's points, not yours."
      },
      {
        "prompt": "Examples in the original should usually be:",
        "options": [
          "Copied fully",
          "Dropped or generalised",
          "Turned into your conclusion"
        ],
        "answer": 1,
        "why": "Examples support points; the points themselves are kept."
      },
      {
        "prompt": "If a word limit is given, you should:",
        "options": [
          "Ignore it if writing well",
          "Count and stay within it",
          "Write half the limit always"
        ],
        "answer": 1,
        "why": "The limit is part of the task; check your institution handbook for how limits are treated."
      }
    ],
    "terms": [
      "summary",
      "main point",
      "paraphrase",
      "generalisation",
      "word limit",
      "omission"
    ]
  },
  {
    "id": "communication-gs-6",
    "courseId": "communication-gs",
    "module": 6,
    "title": "Technical writing for engineers",
    "outcome": "Write clear technical instructions, definitions and descriptions that another engineer can follow without guessing.",
    "minutes": 50,
    "lesson": "Technical writing exists so that someone can act correctly: install, operate, repair or decide. It values accuracy, order and plain words over decoration. Define terms, give quantities with units, put steps in the order they are performed, and warn before the dangerous step, not after it. The reader's task decides what detail is needed.",
    "example": "Example: 'Tighten the four cover screws evenly, in a cross pattern, until snug. Do not overtighten; the plastic casing cracks easily.'",
    "task": "Write instructions for a classmate to submit an assignment through your department's portal or office, in five numbered steps with one warning.",
    "questions": [
      {
        "prompt": "Technical instructions should be ordered:",
        "options": [
          "Alphabetically",
          "In the order steps are performed",
          "By importance only"
        ],
        "answer": 1,
        "why": "The reader follows the text while acting."
      },
      {
        "prompt": "A quantity in technical writing needs:",
        "options": [
          "An adjective",
          "A number and a unit",
          "A comparison"
        ],
        "answer": 1,
        "why": "'Add some water' cannot be repeated; 'add 500 ml' can."
      },
      {
        "prompt": "Warnings should appear:",
        "options": [
          "At the end of the document",
          "Before the step they protect",
          "Only in the introduction"
        ],
        "answer": 1,
        "why": "A warning after the action arrives too late."
      }
    ],
    "terms": [
      "specification",
      "procedure",
      "unit",
      "definition",
      "warning",
      "audience"
    ]
  },
  {
    "id": "communication-gs-7",
    "courseId": "communication-gs",
    "module": 7,
    "title": "Formal letters and professional email",
    "outcome": "Write formal letters and professional emails with correct layout, tone and a clear request.",
    "minutes": 45,
    "lesson": "Formal letters and professional emails persuade busy readers: lecturers, departmental officers, employers. State who you are, what you want and by when, politely and briefly. Layout signals respect before a word is read, and a clear subject line decides whether an email is opened. Keep copies of what you send, with dates.",
    "example": "Example subject: 'Request for permission to submit GST assignment late: [Your name, matriculation number]'. The reader knows the matter before opening it.",
    "task": "Draft an email to a lecturer asking to discuss a marked assignment during office hours. Include a subject line, greeting, two short paragraphs and a polite close.",
    "questions": [
      {
        "prompt": "The best subject line for an email to a lecturer is:",
        "options": [
          "Hello sir",
          "Urgent!!!",
          "Request for office hour meeting: A. Student, 100 level"
        ],
        "answer": 2,
        "why": "It names the matter and the sender; check your institution handbook for preferred formats."
      },
      {
        "prompt": "In a formal letter, the request should appear:",
        "options": [
          "Only at the very end",
          "Early, after a brief introduction",
          "Nowhere; hint at it"
        ],
        "answer": 1,
        "why": "Busy readers should not hunt for what you want."
      },
      {
        "prompt": "A polite close for a formal letter is:",
        "options": [
          "Cheers",
          "Yours faithfully",
          "Bye for now"
        ],
        "answer": 1,
        "why": "Formal closes match formal greetings; conventions vary, so follow local guidance."
      }
    ],
    "terms": [
      "subject line",
      "salutation",
      "complimentary close",
      "reference",
      "enclosure",
      "tone"
    ]
  },
  {
    "id": "communication-gs-8",
    "courseId": "communication-gs",
    "module": 8,
    "title": "Report writing",
    "outcome": "Write a structured report with title, summary, findings, conclusions and recommendations that follow from evidence.",
    "minutes": 55,
    "lesson": "A report presents facts and findings so that a decision can be made. Unlike an essay, it uses headings, a summary up front, and recommendations that grow directly from the evidence presented. SIWES reports, laboratory reports and final year project reports all share this skeleton, though each department sets its own format, so check your institution handbook.",
    "example": "Example recommendation: 'The department should repair the reading room generator' is justified only if the findings section showed failures and their effects.",
    "task": "Outline a short report on water supply in your hostel: title, aim, method, three findings, conclusion and two recommendations.",
    "questions": [
      {
        "prompt": "The summary or abstract of a report should:",
        "options": [
          "Appear only at the end",
          "Give the whole report in brief at the start",
          "List references"
        ],
        "answer": 1,
        "why": "Busy readers decide from the summary whether to read on."
      },
      {
        "prompt": "Recommendations in a report must:",
        "options": [
          "Be your personal wishes",
          "Follow from the findings presented",
          "Repeat the introduction"
        ],
        "answer": 1,
        "why": "Unsupported recommendations carry no weight."
      },
      {
        "prompt": "Headings in a report mainly help by:",
        "options": [
          "Making it longer",
          "Letting readers find sections quickly",
          "Replacing evidence"
        ],
        "answer": 1,
        "why": "Reports are read selectively, unlike stories."
      }
    ],
    "terms": [
      "abstract",
      "findings",
      "methodology",
      "conclusion",
      "recommendation",
      "appendix"
    ]
  },
  {
    "id": "communication-gs-9",
    "courseId": "communication-gs",
    "module": 9,
    "title": "Presentation and public speaking",
    "outcome": "Plan and deliver a clear short presentation with a strong opening, signposted points and controlled delivery.",
    "minutes": 45,
    "lesson": "A presentation is spoken structure. Tell the audience what you will cover, cover it in a few signposted points, then summarise and invite questions. Slides support the talk; they are not the talk. Practise aloud with a timer, because reading silently hides both length and difficult sentences. Eye contact and pace matter more than memorised perfection.",
    "example": "Example opening: 'Every morning, hundreds of us queue for water before lectures. In five minutes I will show why, and one change that would help.'",
    "task": "Prepare a two minute talk on a campus problem: one opening hook, three points, a closing line. Practise aloud twice and time it.",
    "questions": [
      {
        "prompt": "A good presentation opening should:",
        "options": [
          "Apologise for speaking",
          "Gain attention and state the purpose",
          "Read the title slide slowly"
        ],
        "answer": 1,
        "why": "Attention plus purpose orients the audience immediately."
      },
      {
        "prompt": "Slides in a presentation should mainly:",
        "options": [
          "Contain the full script",
          "Support points with key words and visuals",
          "Be read word for word"
        ],
        "answer": 1,
        "why": "Audiences cannot read paragraphs and listen at once."
      },
      {
        "prompt": "Signposting means:",
        "options": [
          "Using a pointer",
          "Announcing structure, for example 'my second point'",
          "Speaking louder"
        ],
        "answer": 1,
        "why": "Signposts help listeners follow without a text."
      }
    ],
    "terms": [
      "hook",
      "signposting",
      "audience",
      "visual aid",
      "pace",
      "question session"
    ]
  },
  {
    "id": "communication-gs-10",
    "courseId": "communication-gs",
    "module": 10,
    "title": "Referencing, plagiarism and academic integrity",
    "outcome": "Acknowledge sources properly, paraphrase honestly and avoid plagiarism and other academic misconduct.",
    "minutes": 50,
    "lesson": "Academic integrity means your work honestly shows what is yours and what came from others. Plagiarism is presenting another person's words, ideas or work as your own without acknowledgement, whether copied from a book, a website or a classmate. Referencing styles vary by department, so learn the style your department requires and check your institution handbook for rules and consequences.",
    "example": "Example: paraphrasing an idea and adding (Author, Year) after it, with full details in the reference list, acknowledges the source. Copying the sentence without quotation marks or credit does not.",
    "task": "Take one paragraph from a handout. Paraphrase it, add an author and year citation in APA style as an example, and write the matching reference list entry pattern.",
    "questions": [
      {
        "prompt": "Plagiarism includes:",
        "options": [
          "Quoting with quotation marks and a citation",
          "Copying a classmate's assignment and submitting it as yours",
          "Listing sources you read"
        ],
        "answer": 1,
        "why": "Submitting another's work as your own is plagiarism, whatever the source."
      },
      {
        "prompt": "A paraphrase still needs a citation because:",
        "options": [
          "The words are yours but the idea is the source's",
          "Citations make work longer",
          "Only quotations need credit"
        ],
        "answer": 0,
        "why": "Ideas, not only exact words, belong to their authors."
      },
      {
        "prompt": "Referencing style for your work should be:",
        "options": [
          "Whatever you prefer",
          "The style your department requires",
          "Always the same everywhere"
        ],
        "answer": 1,
        "why": "Styles vary by department; check your institution handbook."
      }
    ],
    "terms": [
      "plagiarism",
      "citation",
      "reference list",
      "paraphrase",
      "quotation",
      "academic integrity"
    ]
  },
  {
    "id": "communication-gs-11",
    "courseId": "communication-gs",
    "module": 11,
    "title": "Library and research skills",
    "outcome": "Find, evaluate and record sources in the library and online for assignments and projects.",
    "minutes": 45,
    "lesson": "Research is finding trustworthy answers, not collecting the first pages a search returns. The library catalogue, departmental collections and scholarly databases organise material by subject, author and title. Evaluate every source for authority, currency and purpose before using it, and record full details immediately so referencing later is easy.",
    "example": "Example: for an essay on study habits, a peer reviewed journal article and a textbook chapter outrank an anonymous blog post, however readable the blog is.",
    "task": "Choose an assignment topic. List three search terms, name two places you would search, and write how you would judge one source you find.",
    "questions": [
      {
        "prompt": "The library catalogue mainly helps you to:",
        "options": [
          "Write the assignment",
          "Find what the library holds and where",
          "Avoid referencing"
        ],
        "answer": 1,
        "why": "Catalogues locate books and materials by author, title and subject."
      },
      {
        "prompt": "A source is more trustworthy when it:",
        "options": [
          "Has many advertisements",
          "Names an author with relevant expertise",
          "Agrees with your opinion"
        ],
        "answer": 1,
        "why": "Authority is a first test of credibility."
      },
      {
        "prompt": "Recording source details immediately matters because:",
        "options": [
          "It lengthens notes",
          "Referencing later needs exact details",
          "Lecturers check notebooks daily"
        ],
        "answer": 1,
        "why": "Lost details cause incomplete references and accidental plagiarism."
      }
    ],
    "terms": [
      "catalogue",
      "keyword",
      "database",
      "peer review",
      "authority",
      "currency"
    ]
  },
  {
    "id": "communication-gs-12",
    "courseId": "communication-gs",
    "module": 12,
    "title": "Exam technique and study skills",
    "outcome": "Revise actively, plan examination time and answer questions to the marks and instructions given.",
    "minutes": 50,
    "lesson": "Examination success is preparation plus technique. Revise by recall and past questions, not rereading alone, spread sessions over weeks, and sleep properly. In the hall, read instructions, choose questions deliberately, budget time by marks, plan longer answers briefly, and leave minutes to check. Rules on materials and conduct vary, so check your institution handbook.",
    "example": "Example: in a two hour paper with four equal questions, about thirty minutes per question, including planning, keeps one answer from starving the others. Treat figures as an example and follow your paper's instructions.",
    "task": "Make a one week revision plan for two courses: sessions by topic, one past question attempt each, and a self test at the end of each session.",
    "questions": [
      {
        "prompt": "The most effective revision activity is usually:",
        "options": [
          "Rereading notes silently",
          "Testing yourself and answering past questions",
          "Highlighting the handout"
        ],
        "answer": 1,
        "why": "Recall practice exposes gaps and builds examination skill."
      },
      {
        "prompt": "On receiving an examination paper, first:",
        "options": [
          "Start writing immediately",
          "Read instructions and scan all questions",
          "Answer the longest question"
        ],
        "answer": 1,
        "why": "Instructions and choice decide where marks are available."
      },
      {
        "prompt": "Time per question should mainly follow:",
        "options": [
          "How much you like the topic",
          "The marks allocated",
          "Question order"
        ],
        "answer": 1,
        "why": "Marks show where effort is rewarded; follow the paper's instructions."
      }
    ],
    "terms": [
      "active recall",
      "past questions",
      "time budget",
      "instruction",
      "revision plan",
      "checking"
    ]
  }
];

export const COMMUNICATION_GST_DEEP: Record<string, DeepLesson> = {
  "communication-gs-1": {
    "prerequisites": [
      "Reading ordinary English sentences and paragraphs.",
      "Knowing what a heading and a topic sentence do."
    ],
    "sections": [
      {
        "heading": "Read with a purpose",
        "explanation": "A 100 level student rarely reads for pleasure alone. You read a handout to pass a test, a notice board to find a venue, and a textbook to solve a problem. State your purpose before you start, because purpose decides speed. Skim for the general shape, scan for a name, date or definition, and read slowly only where the argument turns or evidence appears.",
        "code": "Purpose first: What must I find or understand?\nSkim: headings and first lines.\nScan: names, dates, definitions.\nClose read: claims, evidence, conclusions."
      },
      {
        "heading": "Main idea and supporting detail",
        "explanation": "The main idea is what a paragraph is mostly about, often carried by a topic sentence but sometimes built across several sentences. Supporting details explain, illustrate or prove it. Test it: every sentence should fit under your main idea.",
        "checkpoint": "A paragraph lists three effects of poor drainage. Is its main idea drainage, or the effects of poor drainage?"
      },
      {
        "heading": "Literal, inference and attitude",
        "explanation": "Comprehension questions work at levels. Literal questions ask what the writer stated. Inference questions ask what follows from the evidence, such as why a character acted or what will probably happen. Attitude questions ask how the writer feels, shown by word choice. Answer in your own words, keeping names and figures exact."
      },
      {
        "heading": "Vocabulary from context",
        "explanation": "Do not stop at every hard word in a large lecture handout. Read the whole sentence, look for definitions, examples, contrasts or causes around the word, then substitute your guess and check that the sentence still makes sense. Mark repeated key words for later dictionary checking."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: a comprehension answer",
        "prompt": "Passage: 'The library extended its hours during examinations, yet seats still filled by 8 a.m.' Question: Why did the library extend its hours? Rewrite the weak answer.",
        "reasoning": [
          "Weak answer: 'Because students like the library.' It guesses a motive not in the passage.",
          "Find the stated link: examinations create demand for seats.",
          "Answer briefly and tie it to the evidence."
        ],
        "solution": "Before: 'Because students like the library.' After: 'It extended its hours because examination period brought heavy demand, shown by seats filling by 8 a.m. despite the longer hours.'",
        "result": "The after answer uses passage evidence instead of a guess.",
        "whyItWorks": "Markers can reward evidence they can see; unsupported guesses earn little."
      },
      {
        "title": "Finding the main idea",
        "prompt": "A paragraph says hostel queues for water delay morning lectures, force students to wake earlier, and leave less time for revision. State the main idea.",
        "reasoning": [
          "List what the sentences share: water queues and their costs.",
          "Remove examples and keep the shared claim."
        ],
        "solution": "Main idea: Queues for water in the hostel cost students time and harm their study and attendance.",
        "result": "One sentence covers all three effects.",
        "whyItWorks": "A good main idea is wide enough for every detail, narrow enough to exclude other topics."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student answers an inference question by copying the longest sentence in the passage word for word. Spot and fix the error.",
        "reasoning": [
          "Copying shows location, not understanding.",
          "Inference needs the implied point, stated briefly in your own words."
        ],
        "solution": "Fix: state the implied point in one sentence, then add a short phrase from the passage as support, for example 'The writer implies demand exceeded supply, since seats filled early.'",
        "result": "Own words plus evidence replaces copying.",
        "whyItWorks": "Comprehension rewards understood meaning, not transcription."
      }
    ],
    "guided": [
      {
        "prompt": "Passage: 'Although the new timetable reduced clashes, it placed two long lectures back to back, leaving students tired by noon.' What is the writer's attitude to the timetable?",
        "hints": [
          "Find the contrast word although.",
          "Weigh the benefit against the cost.",
          "Decide whether the tone is fully pleased or mixed."
        ],
        "solution": "The attitude is mixed: the writer welcomes fewer clashes but criticises the tiring arrangement of long lectures.",
        "explanation": "Contrast words often signal that the second half qualifies the first."
      }
    ],
    "misconceptions": [
      "Reading faster is not always reading better; speed should follow purpose.",
      "The first sentence is not always the main idea, especially after a contrast word.",
      "Inference is not free opinion; it must be supported by the passage."
    ],
    "transfer": "Read a departmental notice and a handout page. For each, write purpose, main point, and two supporting details.",
    "recap": [
      "State a purpose before reading.",
      "Skim for shape, scan for facts, read closely for argument.",
      "Separate main idea from supporting detail.",
      "Support inferences with passage evidence."
    ],
    "practice": [
      {
        "prompt": "What is the difference between skimming and scanning?",
        "solution": "Model answer: Skimming reads quickly for the general idea; scanning searches for one specific item such as a date, name or definition."
      },
      {
        "prompt": "Passage: 'Fees rose, yet enrolment grew, suggesting families still valued the programme.' What can be inferred?",
        "solution": "Model answer: Demand stayed strong despite higher fees, because enrolment still grew."
      },
      {
        "prompt": "Give the meaning of 'reluctant' from context: 'Reluctant to speak in the large hall, she wrote her question down.'",
        "solution": "Model answer: Unwilling or hesitant; writing instead of speaking is the clue."
      },
      {
        "prompt": "A paragraph gives three causes of flooding on campus. Write a suitable topic sentence.",
        "solution": "Model answer: Flooding on campus has three main causes. Rubric: one sentence, covers all causes, adds no new detail."
      },
      {
        "prompt": "Why should you read comprehension questions before a second reading?",
        "solution": "Model answer: They tell you what to look for, so you can mark evidence and avoid rereading everything blindly."
      },
      {
        "prompt": "Rewrite as your own words: 'Students must submit the assignment before Friday.'",
        "solution": "Model answer: The assignment is due before Friday. Key facts, assignment and Friday, stay exact."
      }
    ]
  },
  "communication-gs-2": {
    "prerequisites": [
      "Writing short phrases quickly.",
      "Knowing the topic of the lecture from the timetable or handout."
    ],
    "sections": [
      {
        "heading": "Prepare before the lecture",
        "explanation": "Read the handout headings or last week's notes for five minutes before class. Preparation tells your ear what is new, what is repeated for emphasis, and where today's lecture fits. Write the date, course and topic at the top of a fresh page, and leave a wide margin. In a crowded hall, sit where you can hear and see the board.",
        "code": "Top of page: date, course, topic.\nMargin: questions and cues.\nMain space: points and examples.\nFoot of page: same day summary."
      },
      {
        "heading": "Capture structure, not sentences",
        "explanation": "Lecturers signal structure with phrases such as 'three reasons', 'in contrast' and 'for example'. Write those signals down. Use short phrases, arrows and your own abbreviations, but keep definitions and formulas exact. Number lists as the lecturer numbers them. If an example is long, note what it illustrates rather than every detail of the story.",
        "checkpoint": "Why is 'causes: cost, distance, time' better in notes than a full copied sentence?"
      },
      {
        "heading": "Make gaps visible",
        "explanation": "Everyone misses points when a lecturer speeds up or the hall is noisy. Leave a blank line, write a question mark, and keep going. Afterwards, fill gaps from the handout, a classmate's notes or the lecturer's office hour, and mark what you added later. A visible gap is useful information; a silent gap becomes a surprise in the examination hall."
      },
      {
        "heading": "Review the same day",
        "explanation": "Within a day, spend ten minutes in the hostel turning notes into learning. Cover the main space and answer your margin cues aloud, write a short summary at the foot of the page, and list what still confuses you. This recall practice, not rereading alone, is what moves material into memory for tests weeks later."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: shrinking a paragraph",
        "prompt": "Rewrite these dictated words as notes: 'There are three main reasons why students miss morning lectures, namely transport problems, late night reading, and long queues for water in the hostel.'",
        "reasoning": [
          "Find the signal: three main reasons.",
          "Keep only the three items, in short phrases."
        ],
        "solution": "Before: the full sentence copied word for word. After: 'Missed morning lectures: 1 transport, 2 late night reading, 3 water queues.'",
        "result": "Twelve words replace twenty four, with nothing important lost.",
        "whyItWorks": "Phrases are faster to write and faster to revise than sentences."
      },
      {
        "title": "Building margin cues",
        "prompt": "Your notes say: 'Summary writing: own words, main points only, no examples.' Write two cue questions for revision.",
        "reasoning": [
          "Turn each point into a question you can answer from memory.",
          "Keep cues short enough to scan."
        ],
        "solution": "Cues: 'What must a summary keep?' and 'What must a summary drop?' Answering both from memory tests the whole note.",
        "result": "Two cues cover the note without rereading it first.",
        "whyItWorks": "Questions force recall, which rereading does not."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student brings forty pages of copied handout text to revision and reads them silently all night. Spot and fix the problem.",
        "reasoning": [
          "Copying is not selecting; nothing shows what matters.",
          "Silent rereading feels familiar but tests nothing."
        ],
        "solution": "Fix: select headings and definitions, write margin cues, cover the page, answer aloud, then check. Keep the handout for filling gaps only.",
        "result": "Active recall replaces passive rereading.",
        "whyItWorks": "Familiarity while reading is a poor guide to recall under examination conditions."
      }
    ],
    "guided": [
      {
        "prompt": "A lecturer says: 'Note this definition. A summary is a shortened version of a text, in your own words, keeping only main points.' Write the note and one margin cue.",
        "hints": [
          "Definitions are written exactly, then shortened around the key terms.",
          "The cue should ask for the definition from memory.",
          "Keep the note to one line."
        ],
        "solution": "Note: 'Summary = shortened text, own words, main points only.' Cue: 'Define summary in three parts.'",
        "explanation": "Exact key terms plus a recall cue make the note testable later."
      }
    ],
    "misconceptions": [
      "Neat notes are not the same as useful notes; selection matters more.",
      "Recording a lecture does not remove the need to select and review, and recording rules vary, so check your institution handbook.",
      "Highlighting everything highlights nothing; mark only signals and doubts."
    ],
    "transfer": "Use this method for one week of lectures. At the weekend, test yourself from margin cues only and note which subjects need gap filling first.",
    "recap": [
      "Prepare from headings before class.",
      "Write phrases and signals, not full sentences.",
      "Mark gaps and fill them deliberately.",
      "Review by recall within a day."
    ],
    "practice": [
      {
        "prompt": "Write notes for: 'Plagiarism means presenting another person's words or ideas as your own without acknowledgement.'",
        "solution": "Model answer: 'Plagiarism: others' words or ideas presented as mine, no acknowledgement.'"
      },
      {
        "prompt": "Give two signals a lecturer uses to show structure.",
        "solution": "Model answer: Any two, for example 'first, second, finally' for order, and 'in contrast' for opposition."
      },
      {
        "prompt": "Why leave a margin in your notebook?",
        "solution": "Model answer: For cue questions, corrections and later additions without crowding the main notes."
      },
      {
        "prompt": "Turn this note into a cue: 'Essay: introduction, body, conclusion.'",
        "solution": "Model answer: 'Name the three main parts of an essay in order.'"
      },
      {
        "prompt": "Your notes have a gap marked with a question mark. Give two ways to fill it.",
        "solution": "Model answer: Check the handout or textbook, compare a classmate's notes, or ask the lecturer. Any two sensible routes."
      },
      {
        "prompt": "Write a two line summary of this lesson from memory.",
        "solution": "Rubric: mentions selecting structure during the lecture and reviewing by recall soon after; two lines only."
      }
    ]
  },
  "communication-gs-3": {
    "prerequisites": [
      "Writing a paragraph with a topic sentence.",
      "Reading a question and underlining its key words."
    ],
    "sections": [
      {
        "heading": "Read the question like a contract",
        "explanation": "Underline the task word, such as discuss, compare or argue, and the topic limits, such as 'in Nigerian universities' or 'during examinations'. Many weak essays are well written answers to a question nobody set. Restate the task in your own words at the top of your plan. If the question has two parts, your plan must visibly contain both parts.",
        "code": "Task word: discuss, compare, argue.\nTopic limits: who, where, when.\nMy restatement: one sentence.\nParts to cover: list them."
      },
      {
        "heading": "Thesis and plan together",
        "explanation": "A thesis is a judgement, not a topic announcement. 'This essay is about social media' promises nothing; 'Social media helps learning but harms revision' can be argued. Build the plan as three or four body points that each support part of the thesis, with one example or piece of evidence under each. Order points from strongest or most logical, not random.",
        "checkpoint": "Which is a thesis: 'Hostel life has advantages' or 'Hostel life builds independence but weakens study discipline'?"
      },
      {
        "heading": "Introduction and conclusion",
        "explanation": "A short introduction moves from context to thesis: two or three sentences are enough in most student essays. Avoid dictionary definitions unless the question asks for one. The conclusion mirrors the thesis in fresh words, sums the main reasons, and ends with a judgement or recommendation. It must not smuggle in a new point that the body never developed."
      },
      {
        "heading": "Body paragraphs carry the marks",
        "explanation": "Each body paragraph makes one point, supports it with evidence or an example, and explains how that evidence supports the thesis. That explanation step is where analysis lives; examples alone do not argue. Link paragraphs with signposts such as 'however' and 'a second reason'. Keep one idea per paragraph so the reader can follow your order."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: sharpening a thesis",
        "prompt": "Rewrite this weak opening line for an essay on compulsory attendance: 'Attendance is a very important topic in universities today.'",
        "reasoning": [
          "The line announces a topic but takes no position.",
          "Add a judgement and the reasons the body will use."
        ],
        "solution": "Before: 'Attendance is a very important topic in universities today.' After: 'Attendance should be encouraged but not compulsory, because compulsion fills halls without guaranteeing attention, while flexible access helps working students.'",
        "result": "The after line can be argued paragraph by paragraph.",
        "whyItWorks": "A thesis that names reasons doubles as a plan."
      },
      {
        "title": "Planning a compare question",
        "prompt": "Plan: 'Compare hostel and off campus accommodation for a 100 level student.'",
        "reasoning": [
          "Compare means similarities and differences on shared criteria.",
          "Choose criteria first: cost, distance, study conditions."
        ],
        "solution": "Plan: introduction with judgement; cost compared; distance and transport compared; study conditions compared; conclusion recommending by student circumstance.",
        "result": "Criteria based paragraphs compare; separate blocks only describe.",
        "whyItWorks": "Shared criteria force genuine comparison instead of two lists."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student writes four paragraphs on the benefits of reading, but the question asked for causes of poor reading habits. Spot and fix the error.",
        "reasoning": [
          "The content is relevant to reading but not to the task word causes.",
          "Benefits and causes are different essays."
        ],
        "solution": "Fix: keep only material that explains why habits are poor, such as distraction, weak foundations and lack of materials, and state each cause as a paragraph point.",
        "result": "The plan now matches the question set.",
        "whyItWorks": "Relevance to the exact task is judged before style."
      }
    ],
    "guided": [
      {
        "prompt": "Write a thesis and three body points for: 'Should group assignments be used in 100 level courses?'",
        "hints": [
          "Take a position, possibly qualified.",
          "Each point should be one reason with room for an example.",
          "End with a judgement, not a summary of both sides."
        ],
        "solution": "Example thesis: 'Group assignments should be used, but with individual marks, because they teach teamwork yet invite free riding.' Points: teamwork skills; shared resources; free riding and the need for individual accountability.",
        "explanation": "A qualified thesis lets you discuss both sides and still judge."
      }
    ],
    "misconceptions": [
      "Longer is not better; padded essays repeat instead of develop.",
      "A plan is not wasted time; it is where order and relevance are decided.",
      "Quoting the question in the introduction is not a thesis."
    ],
    "transfer": "Take a past GST style question from your handout, plan it in five minutes, and check that every planned point answers the task word before you write.",
    "recap": [
      "Underline task word and topic limits.",
      "Write a thesis that takes a position.",
      "One point, evidence and explanation per paragraph.",
      "Conclude with a judgement, not new material."
    ],
    "practice": [
      {
        "prompt": "Write a thesis for: 'Is online learning suitable for 100 level students?'",
        "solution": "Model answer: 'Online learning suits some 100 level study, but poor connectivity and weak self discipline make it risky as the only method.' Rubric: position plus reasons."
      },
      {
        "prompt": "A question asks you to 'discuss'. What must the essay contain?",
        "solution": "Model answer: Arguments on more than one side, weighed, ending in a judgement."
      },
      {
        "prompt": "Give a plan of three points for an essay on causes of examination malpractice.",
        "solution": "Model answer: Any three causes, for example poor preparation, pressure for grades, weak supervision, each with an example noted."
      },
      {
        "prompt": "Why is 'This essay will discuss...' a weak opening?",
        "solution": "Model answer: It announces a topic without a position, so the reader cannot see the argument."
      },
      {
        "prompt": "Write a concluding sentence for an essay arguing that libraries need longer hours.",
        "solution": "Model answer: 'Longer library hours would therefore give serious students the quiet space that crowded hostels cannot.'"
      },
      {
        "prompt": "Spot the drift: question on effects of noise; paragraph on history of generators. What is wrong?",
        "solution": "Model answer: The paragraph is about generators, not effects of noise, so it does not answer the task."
      }
    ]
  },
  "communication-gs-4": {
    "prerequisites": [
      "Writing complete sentences with correct punctuation.",
      "Recognising a main idea in a paragraph."
    ],
    "sections": [
      {
        "heading": "One paragraph, one controlling idea",
        "explanation": "Unity is the first test. If your topic sentence promises causes, every sentence must give or explain a cause. A sentence about effects, however true, breaks the promise and confuses the reader. When a new idea needs real space, start a new paragraph. In examinations, visible paragraph breaks also help a marker follow your structure quickly.",
        "code": "Topic sentence: the promise.\nSupport: detail, example, explanation.\nCheck: does every sentence serve the promise?"
      },
      {
        "heading": "Topic sentences that work",
        "explanation": "A strong topic sentence is specific enough to limit the paragraph and general enough to need support. 'Transport is a problem' is too wide; 'The 7 a.m. bus queue makes many off campus students late for first lectures' can be developed. Place it first in most student writing, so the reader knows the direction before meeting the evidence.",
        "checkpoint": "Narrow this topic sentence: 'Social media affects students.'"
      },
      {
        "heading": "Order inside the paragraph",
        "explanation": "Coherence is logical order. Causes before effects, general statement before example, and time order for processes all help the reader. Repeat key words or use pronouns clearly, so 'this problem' points to something named. If you must reread your own sentence to know what 'it' means, the reader will struggle more."
      },
      {
        "heading": "Linking words with honest jobs",
        "explanation": "Linking devices label relationships: addition (also, moreover), contrast (however, although), cause (because, therefore), example (for instance) and sequence (first, finally). Use them only where the relationship truly exists. Sprinkling 'moreover' between unrelated sentences does not create coherence; it advertises its absence. One accurate linker beats three decorative ones."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: repairing a paragraph",
        "prompt": "Rewrite: 'Hostel life is good. My roommate is from Kano. Lectures start at 8. The food in the cafeteria is cheap sometimes. I like football.'",
        "reasoning": [
          "The sentences share no controlling idea.",
          "Choose one idea, independence, and keep only supporting detail."
        ],
        "solution": "Before: five unrelated sentences. After: 'Hostel life teaches independence. Students budget their feeding money, wash their own clothes, and decide when to read without parental reminders. These daily choices build self discipline.'",
        "result": "Every after sentence serves the topic sentence.",
        "whyItWorks": "Unity is created by selection, not by adding linking words."
      },
      {
        "title": "Choosing the linker",
        "prompt": "Join with the correct linker: 'The hall was full. ___ , latecomers stood at the back.'",
        "reasoning": [
          "Decide the relationship: result, not contrast.",
          "Therefore labels a result."
        ],
        "solution": "Solution: 'The hall was full; therefore, latecomers stood at the back.'",
        "result": "Therefore is correct because standing follows from fullness.",
        "whyItWorks": "Name the relationship first, then pick the word."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student begins every sentence with 'Furthermore' for a whole page. Spot and fix the error.",
        "reasoning": [
          "Furthermore means addition; not every sentence adds the same kind of point.",
          "Repeated linkers hide the real relationships."
        ],
        "solution": "Fix: use furthermore only for genuine addition, however for contrast, for example for illustration, and no linker where order already makes the link clear.",
        "result": "Varied, accurate linkers replace mechanical repetition.",
        "whyItWorks": "Markers read linkers as claims about logic; false claims weaken trust."
      }
    ],
    "guided": [
      {
        "prompt": "Write a topic sentence and two supporting sentences on late coming to lectures.",
        "hints": [
          "Topic sentence: one controlling idea, specific.",
          "Supports: causes or effects, matching the promise.",
          "Check every sentence serves the topic sentence."
        ],
        "solution": "Example: 'Transport problems are a major cause of late coming. Students off campus queue for buses at peak hour, and one breakdown can delay a whole route.'",
        "explanation": "The supports explain the exact cause the topic sentence named."
      }
    ],
    "misconceptions": [
      "A paragraph is not defined by length; a short paragraph can be complete.",
      "Linking words cannot rescue unrelated sentences.",
      "Starting a new paragraph is not an error; it signals a new point."
    ],
    "transfer": "Take a page of your own writing, underline each topic sentence, and cross out any sentence that does not serve its paragraph's promise.",
    "recap": [
      "One controlling idea per paragraph.",
      "Specific topic sentence first.",
      "Order sentences logically.",
      "Use linkers only for real relationships."
    ],
    "practice": [
      {
        "prompt": "Write a topic sentence for a paragraph on benefits of the library.",
        "solution": "Model answer: 'The library gives students quiet space, books and past questions in one place.' Rubric: specific, developable, one idea."
      },
      {
        "prompt": "Choose the linker: 'He read all night. ___ , he was tired in class.'",
        "solution": "Model answer: Therefore, or As a result, because tiredness is the result."
      },
      {
        "prompt": "Which sentence breaks unity in a paragraph on causes of flooding: 'Blocked drains worsen flooding.' or 'Floods damage books.'?",
        "solution": "Model answer: The second, because it gives an effect, not a cause."
      },
      {
        "prompt": "Rewrite with a clear pronoun: 'The lecturer gave the handout to the class rep and told him to share it.' Who shares?",
        "solution": "Model answer: 'The lecturer told the class rep to share the handout with the class.' Names replace unclear pronouns."
      },
      {
        "prompt": "Give two linking words for giving examples.",
        "solution": "Model answer: For example and for instance."
      },
      {
        "prompt": "Write a closing sentence for a paragraph on water queues in the hostel.",
        "solution": "Model answer: 'Until water supply improves, queues will keep stealing time from morning preparation.'"
      }
    ]
  },
  "communication-gs-5": {
    "prerequisites": [
      "Finding main ideas in paragraphs.",
      "Paraphrasing a sentence without changing meaning."
    ],
    "sections": [
      {
        "heading": "Read, mark, then write",
        "explanation": "Read the whole passage first for its overall point, then reread paragraph by paragraph marking main points. Number the points in the margin. Only then write, with the passage covered if you can, so your wording stays your own. Check names, figures and negations against the original at the end, because small words like 'not' and 'only' change meaning.",
        "code": "Read whole: overall point.\nMark: numbered main points.\nWrite: own words, same order.\nCheck: names, figures, not, only."
      },
      {
        "heading": "Delete, generalise, substitute",
        "explanation": "Three moves shorten a text. Delete examples, repetition and side remarks. Generalise a list: 'rice, beans, yam and garri' becomes 'staple foods'. Substitute a phrase for a clause: 'students who live off campus' becomes 'off campus students'. Apply the moves point by point rather than deleting whole sentences at random, which can remove a main point by accident.",
        "checkpoint": "Generalise: 'buses, taxis, motorcycles and tricycles were all delayed.'"
      },
      {
        "heading": "Own words, same meaning",
        "explanation": "Paraphrase changes structure as well as vocabulary. Change active to passive, combine short sentences, or start at a different point, while keeping technical terms exact. Copying phrases from the passage shows you have not processed it. Equally, do not improve the writer's argument: if the passage is one sided, your summary is one sided too."
      },
      {
        "heading": "Length and presentation",
        "explanation": "A summary is much shorter than the original; when a word limit or number of sentences is set, obey it and count. Write in continuous prose unless points are requested, keep the original order, and use linking words sparingly. A title is needed only if asked. Read your summary alone: it should make sense without the passage beside it."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: compressing a passage",
        "prompt": "Passage: 'Because the generator failed, the reading room closed early. Students who had planned to revise there went back to noisy rooms, and many stopped reading for the night.' Summarise in one sentence.",
        "reasoning": [
          "Main points: generator failure, early closure, revision lost.",
          "Drop detail about noisy rooms or compress it."
        ],
        "solution": "Before: three sentences with repeated detail. After: 'Generator failure closed the reading room early and ended many students' revision for the night.'",
        "result": "One sentence keeps cause and effect.",
        "whyItWorks": "Compression keeps the chain of main points and drops decoration."
      },
      {
        "title": "Generalising a list",
        "prompt": "Summarise: 'She bought pens, notebooks, a ruler, a calculator and files for the new semester.'",
        "reasoning": [
          "The list is one category: study materials.",
          "Keep the purpose, drop the items."
        ],
        "solution": "Summary: 'She bought study materials for the new semester.'",
        "result": "Five items become one general phrase.",
        "whyItWorks": "Lists in summaries are usually examples of a category."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student's summary ends: 'In my opinion, the writer is wrong about hostel life.' Spot and fix the error.",
        "reasoning": [
          "Opinion has no place in a summary.",
          "The task is to report the writer's points faithfully."
        ],
        "solution": "Fix: delete the opinion sentence and end with the writer's final main point, in your own words.",
        "result": "The summary now reports rather than argues.",
        "whyItWorks": "Mixing summary with commentary fails the task even when well written."
      }
    ],
    "guided": [
      {
        "prompt": "Summarise in about 20 words: 'The faculty library now opens on Saturdays. This helps students who attend lectures all week, although staffing costs have risen and some sections remain closed.'",
        "hints": [
          "Points: Saturday opening, benefit, cost and limits.",
          "Keep all three points, drop repetition.",
          "Count your words before finishing."
        ],
        "solution": "Example summary: 'Saturday opening helps weekday lecture students use the library, despite higher staffing costs and some closed sections.' That is 17 words.",
        "explanation": "All main points survive inside the limit."
      }
    ],
    "misconceptions": [
      "Shortening by deleting every second sentence is not summarising.",
      "A summary is not a review; do not praise or attack the writer.",
      "Changing every word is unnecessary; technical terms stay exact."
    ],
    "transfer": "Take one page of a handout, number its main points, and write a summary of about one third the length. Check it against your numbered points.",
    "recap": [
      "Mark main points before writing.",
      "Delete examples, generalise lists.",
      "Paraphrase structure and words.",
      "Obey the word limit and add no opinion."
    ],
    "practice": [
      {
        "prompt": "Summarise in one sentence: 'Rain flooded the road, buses stopped running, and many students missed the 8 a.m. test.'",
        "solution": "Model answer: 'Flooding stopped buses and made many students miss the morning test.'"
      },
      {
        "prompt": "Which should a summary keep: a main cause or an example of it?",
        "solution": "Model answer: The main cause; the example is dropped or generalised."
      },
      {
        "prompt": "Paraphrase: 'Students must register before lectures begin.'",
        "solution": "Model answer: 'Registration must be completed before lectures start.'"
      },
      {
        "prompt": "A passage has 300 words and the limit is 100. What do you do before submitting?",
        "solution": "Model answer: Count the words and cut examples or repetition until the summary fits the limit."
      },
      {
        "prompt": "Summarise: 'He reads newspapers, journals, novels and textbooks every week.'",
        "solution": "Model answer: 'He reads widely every week.' Rubric: list generalised, meaning kept."
      },
      {
        "prompt": "Why keep the original order of points?",
        "solution": "Model answer: Order often shows logic, such as cause before effect; changing it can distort meaning."
      }
    ]
  },
  "communication-gs-6": {
    "prerequisites": [
      "Writing clear sentences and numbered steps.",
      "Knowing basic units such as metres, seconds and volts."
    ],
    "sections": [
      {
        "heading": "Write for the reader's task",
        "explanation": "Before writing, name the reader and the job: a technician repairing a pump, a SIWES supervisor reading your logbook later, or a classmate running your program. Each needs different detail. Experts need values and tolerances; beginners need definitions and pictures described in words. Writing for everyone usually serves no one, so decide first.",
        "code": "Reader: who acts?\nTask: what must they do?\nDetail: what can they be assumed to know?"
      },
      {
        "heading": "Precision: terms, numbers, units",
        "explanation": "Define a term the first time you use it if the reader may not know it. Give numbers with units and sensible precision: 'about 2 m' and '2.00 m' make different promises. Avoid vague words such as 'soon', 'big' and 'properly' where a value or test exists. If a value is an example, label it as an example.",
        "checkpoint": "Rewrite precisely: 'Heat the water for a while until it is hot.'"
      },
      {
        "heading": "Procedures step by step",
        "explanation": "Number steps, start each with an action verb, and put one action in each step. State tools and materials before step one. Put conditions before actions: 'If the light is red, switch off the supply' is safer than the reverse. End with a check that tells the reader the job worked, such as a reading, a sound or a test result."
      },
      {
        "heading": "Descriptions and definitions",
        "explanation": "A technical description moves from whole to parts, or outside to inside, in a fixed order the reader can map. A definition names the class and the difference: 'A transducer is a device that converts one form of energy into another.' Keep sentences short, prefer active voice for actions, and label every figure or table you mention."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: a vague instruction",
        "prompt": "Rewrite: 'Connect the wires properly and turn it on carefully so it does not spoil.'",
        "reasoning": [
          "Properly and carefully give no testable instruction.",
          "Name colours, order, and the check."
        ],
        "solution": "Before: 'Connect the wires properly and turn it on carefully.' After: 'Connect red to positive and black to negative. Switch on. If the green light does not show within five seconds, switch off and recheck the connections.'",
        "result": "The after version can be followed and checked.",
        "whyItWorks": "Precision turns advice into a repeatable procedure."
      },
      {
        "title": "Defining a term",
        "prompt": "Define 'bandwidth' for a 100 level reader in one sentence.",
        "reasoning": [
          "Name the class: a measure.",
          "Give the difference: range of frequencies, or data rate in computing; choose one context."
        ],
        "solution": "Example definition: 'In computing, bandwidth is the maximum rate at which data can pass through a connection, often measured in megabits per second.'",
        "result": "Class, difference and unit are all present.",
        "whyItWorks": "A definition that fits other terms too is too wide."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student writes a SIWES style procedure with the warning 'Do not open while running' as the final line. Spot and fix the error.",
        "reasoning": [
          "The reader may open the machine before reaching the warning.",
          "Warnings belong before the step they protect."
        ],
        "solution": "Fix: move the warning before the opening step, in its own line: 'Warning: switch off and wait for the blade to stop before opening the cover.'",
        "result": "The warning now arrives before the danger.",
        "whyItWorks": "Order in technical writing is a safety feature, not a style choice."
      }
    ],
    "guided": [
      {
        "prompt": "Write three steps for checking whether a hostel room socket is supplying power, safely.",
        "hints": [
          "Start with a safe test device, not bare wire.",
          "One action per step, with a final check.",
          "Never test with bare wires."
        ],
        "solution": "Example: '1. Plug in a phone charger with an indicator light. 2. Switch the socket on. 3. If the light shows, power is present; if not, test the charger on another socket before reporting a fault.'",
        "explanation": "The steps are ordered, safe and end with a check."
      }
    ],
    "misconceptions": [
      "Technical writing is not showing big vocabulary; plain exact words win.",
      "Passive voice everywhere hides who must act; use active for instructions.",
      "A diagram does not replace labels and a caption."
    ],
    "transfer": "Take instructions you wrote for a project or practical. Give them to a classmate, watch silently where they hesitate, and rewrite those steps.",
    "recap": [
      "Name reader and task first.",
      "Numbers carry units; terms get definitions.",
      "One action per numbered step.",
      "Warnings before the dangerous step."
    ],
    "practice": [
      {
        "prompt": "Rewrite precisely: 'Add a little acid to the water.'",
        "solution": "Model answer: Example: 'Add 10 ml of the acid slowly to 500 ml of water, stirring gently.' Values labelled as an example where invented."
      },
      {
        "prompt": "Write a definition of 'algorithm' in one sentence.",
        "solution": "Model answer: 'An algorithm is a finite set of clear steps for solving a problem or completing a task.'"
      },
      {
        "prompt": "Order these: switch on, connect cables, check the light.",
        "solution": "Model answer: Connect cables, switch on, check the light."
      },
      {
        "prompt": "Why start instruction steps with verbs?",
        "solution": "Model answer: The verb tells the reader the action immediately, for example 'Connect', 'Measure', 'Record'."
      },
      {
        "prompt": "Rewrite actively: 'The switch should be turned off by the operator.'",
        "solution": "Model answer: 'Turn off the switch.'"
      },
      {
        "prompt": "Give one check step after installing software.",
        "solution": "Model answer: Example: 'Open the program and confirm the version number shown matches the one installed.'"
      }
    ]
  },
  "communication-gs-7": {
    "prerequisites": [
      "Writing polite complete sentences.",
      "Knowing your full name, department and level as used officially."
    ],
    "sections": [
      {
        "heading": "Layout that signals respect",
        "explanation": "A formal letter typically carries your address, the date, the recipient's address or title, a salutation, a subject heading, body paragraphs, a complimentary close and your signature with printed name. Exact layout varies by institution, so check your institution handbook or departmental notice board for the house style. Email keeps the same logic in shorter form: subject, greeting, body, close, full name and details.",
        "code": "Letter: addresses, date, salutation, subject, body, close, signature.\nEmail: subject, greeting, body, close, name and details."
      },
      {
        "heading": "Say what you want, early",
        "explanation": "Open by identifying yourself and your matter in two sentences: name, level, department, and the request. Then give only the facts the reader needs, in order, with dates. End by stating the action you hope for and thanking the reader. Burying the request under a long story is the commonest reason official letters fail.",
        "checkpoint": "Rewrite as an opening: 'I am writing this letter because of many problems I have been facing since resumption.'"
      },
      {
        "heading": "Tone: firm, polite, brief",
        "explanation": "Formal tone avoids slang, jokes, threats and excessive pleading. Be specific instead of emotional: dates, course titles and what you have already tried carry more weight than 'please sir, I am suffering'. One page is usually enough for a student request. Read aloud before sending; anything that sounds rude aloud will read worse in print."
      },
      {
        "heading": "Email as a professional record",
        "explanation": "Use an address that carries your name where possible, a subject line that names the matter, and short paragraphs with white space. Attach files with clear names and mention them in the body. Proofread names and titles carefully. Remember email is a record: write nothing you would not want forwarded to the head of department."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: an email opening",
        "prompt": "Rewrite: 'Good day sir, I want to see you about my result, it is very urgent please reply.'",
        "reasoning": [
          "No identity, no course, no specific request.",
          "Add name, level, course and a proposed time."
        ],
        "solution": "Before: 'Good day sir, I want to see you about my result.' After: 'Good afternoon, Dr [Name]. I am [Full name], a 100 level student in your [course title] class. Please may I discuss my marked assignment during your office hours this week?'",
        "result": "The after version identifies sender, matter and request.",
        "whyItWorks": "Specifics let a busy lecturer say yes quickly."
      },
      {
        "title": "Structuring a request letter",
        "prompt": "Outline a letter asking permission to be absent from a test for a family emergency.",
        "reasoning": [
          "Introduction: identity and request.",
          "Facts: dates and evidence available. Close: thanks and contact."
        ],
        "solution": "Outline: salutation and subject; paragraph 1 identity and request; paragraph 2 facts and supporting document offered; paragraph 3 thanks, phone number, close and signature.",
        "result": "Three paragraphs carry the whole request.",
        "whyItWorks": "A visible structure keeps emotion from swallowing facts."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student ends a formal letter 'Yours in struggle' and signs only a nickname. Spot and fix the errors.",
        "reasoning": [
          "The close is informal and political, wrong for an official request.",
          "A nickname cannot be matched to student records."
        ],
        "solution": "Fix: use a formal close such as 'Yours faithfully', then sign and print the full name with department, level and matriculation number where the house style requires it.",
        "result": "Close and signature now match the occasion.",
        "whyItWorks": "Officials act on letters they can file and trace."
      }
    ],
    "guided": [
      {
        "prompt": "Write a subject line and first sentence for an email asking a departmental officer about a missing name on a class list.",
        "hints": [
          "Subject: matter plus identity.",
          "First sentence: who you are and what is wrong.",
          "End by asking for the next step."
        ],
        "solution": "Example subject: 'Name missing from 100 level class list: [Full name]'. First sentence: 'Good morning. I am [Full name], a 100 level student in this department, and my name does not appear on the class list posted this week.'",
        "explanation": "Matter and identity are clear within seconds."
      }
    ],
    "misconceptions": [
      "Capital letters and many exclamation marks do not create urgency; they create doubt.",
      "'Dear Sir/Ma' guessing is weaker than finding the correct name and title.",
      "Long letters are not more respectful; clear short ones are."
    ],
    "transfer": "Save a personal template for lecturer emails with your correct name, department and level, then adapt the subject and request each time.",
    "recap": [
      "Correct layout follows local house style.",
      "Identity and request come early.",
      "Polite, specific, brief tone.",
      "Email is a permanent record."
    ],
    "practice": [
      {
        "prompt": "Write a subject line for requesting a reference letter from a lecturer.",
        "solution": "Model answer: 'Request for reference letter: [Full name], 100 level [department]'."
      },
      {
        "prompt": "Give a formal salutation and close for a letter to a head of department whose name you know.",
        "solution": "Model answer: Example: 'Dear Professor [Name],' and 'Yours sincerely,'. Conventions vary; follow departmental guidance."
      },
      {
        "prompt": "Rewrite politely: 'Send me the handout now.'",
        "solution": "Model answer: 'Please could you share the handout when you have a moment? Thank you.'"
      },
      {
        "prompt": "What four details should an email signature carry for a student?",
        "solution": "Model answer: Full name, department, level, and phone number or matriculation number as appropriate."
      },
      {
        "prompt": "Spot the fault: an email with no subject and one 300 word paragraph.",
        "solution": "Model answer: No subject hides the matter, and the block paragraph hides the request; add both subject and paragraph breaks."
      },
      {
        "prompt": "Write the closing two sentences of a request letter.",
        "solution": "Model answer: 'I would be grateful for your kind consideration. Thank you for your time.'"
      }
    ]
  },
  "communication-gs-8": {
    "prerequisites": [
      "Writing paragraphs under headings.",
      "Collecting simple observations or survey answers."
    ],
    "sections": [
      {
        "heading": "The report skeleton",
        "explanation": "Most reports share a skeleton: title page or heading, summary, introduction stating aim and scope, method, findings, discussion, conclusions, recommendations and references, with bulky material in appendices. Order may vary by department. Each section has one job, and mixing jobs, such as recommending inside findings, weakens the whole. Learn the skeleton once and reuse it from GST to final year project.",
        "code": "Summary: whole report in brief.\nAim and method: what and how.\nFindings: what was seen.\nConclusions and recommendations: so what, now what."
      },
      {
        "heading": "Findings before opinions",
        "explanation": "Findings state what you observed, measured or were told, with numbers where you have them. Keep interpretation for the discussion. 'Eighteen of twenty students interviewed queued over thirty minutes' is a finding; 'the situation is terrible' is an opinion. Label example figures as examples in practice work, and never invent data in a real report.",
        "checkpoint": "Which is a finding: 'Most students hate the queue' or 'Fourteen of twenty students waited over twenty minutes'?"
      },
      {
        "heading": "Conclusions and recommendations",
        "explanation": "Conclusions answer the aim: what the findings mean, briefly, without new evidence. Recommendations then propose actions, each traceable to a conclusion, ideally naming who should act. 'Something should be done' recommends nothing. A recommendation a reader could assign, cost or schedule is a real recommendation."
      },
      {
        "heading": "Presentation that respects the reader",
        "explanation": "Number pages and sections where the format requires, label tables and figures, and refer to each in the text. Keep sentences factual and past tense for what was done. Proofread figures twice; a wrong number in a summary undermines trust in every other page. Submit in the format and by the date your department specifies."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: a findings sentence",
        "prompt": "Rewrite: 'The library situation is very bad and students are suffering a lot because of it.'",
        "reasoning": [
          "Bad and suffering are opinions without evidence.",
          "Replace with an observation and a number, labelled as an example."
        ],
        "solution": "Before: 'The library situation is very bad.' After: 'In this example survey, 32 of 40 students said they could not find a seat during examination week.'",
        "result": "The after sentence can be checked and quoted.",
        "whyItWorks": "Evidence persuades committees; adjectives do not."
      },
      {
        "title": "From finding to recommendation",
        "prompt": "Finding: the reading room generator failed on four of seven evenings in an example log. Write a conclusion and recommendation.",
        "reasoning": [
          "Conclusion: what the failure means for readers.",
          "Recommendation: an action with an owner."
        ],
        "solution": "Conclusion: evening reading is unreliable. Recommendation: the hostel management should service the generator and publish a weekly test run, so failures are found before reading hours.",
        "result": "Recommendation follows directly from the finding.",
        "whyItWorks": "Traceability from evidence to action is the report's backbone."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student's report recommends buying new computers, but the findings discussed only library seating. Spot and fix the error.",
        "reasoning": [
          "The recommendation has no supporting finding.",
          "Either gather evidence or remove the recommendation."
        ],
        "solution": "Fix: recommend only on seating, for example extending hours or adding seats, unless computer evidence is collected and presented in findings first.",
        "result": "Every recommendation now traces to evidence.",
        "whyItWorks": "Markers check the chain from findings to recommendations."
      }
    ],
    "guided": [
      {
        "prompt": "Write an aim and a method sentence for a report on late coming to 8 a.m. lectures.",
        "hints": [
          "Aim: what the report will find out.",
          "Method: how evidence will be gathered.",
          "Label any practice figures as examples."
        ],
        "solution": "Example aim: 'To find the main causes of late coming to 8 a.m. lectures among 100 level students.' Method: 'Twenty students were interviewed and arrival times were recorded for one week.' Label figures as examples in practice.",
        "explanation": "Aim and method let a reader judge the findings that follow."
      }
    ],
    "misconceptions": [
      "A report is not an essay with headings; evidence and recommendations are required.",
      "The summary is written last but placed first.",
      "Invented figures are academic misconduct, not presentation."
    ],
    "transfer": "Use the skeleton for your next laboratory or group report. Before submitting, draw a line from each recommendation back to a finding.",
    "recap": [
      "Summary first, written last.",
      "Findings are evidence, not opinion.",
      "Conclusions answer the aim.",
      "Recommendations trace to findings."
    ],
    "practice": [
      {
        "prompt": "Write a title and aim for a report on hostel water supply.",
        "solution": "Model answer: Title: 'Water Supply in [Hostel Name]: A Short Report'. Aim: 'To examine availability of water and its effects on students.'"
      },
      {
        "prompt": "Which section states how data was collected?",
        "solution": "Model answer: The methodology or method section."
      },
      {
        "prompt": "Turn into a finding: 'Transport is a big problem.'",
        "solution": "Model answer: Example: 'In an example count, 25 of 40 off campus students arrived after 8 a.m. on Monday.'"
      },
      {
        "prompt": "Write a recommendation with an owner for noisy reading rooms.",
        "solution": "Model answer: 'The hostel porter should enforce quiet hours in the reading room after 9 p.m.'"
      },
      {
        "prompt": "Where do long questionnaires belong in a report?",
        "solution": "Model answer: In an appendix, referred to from the method section."
      },
      {
        "prompt": "Why proofread figures in the summary twice?",
        "solution": "Model answer: Readers quote the summary; a wrong figure there damages trust in the whole report."
      }
    ]
  },
  "communication-gs-9": {
    "prerequisites": [
      "Organising an essay into introduction, body and conclusion.",
      "Speaking in complete sentences to a small group."
    ],
    "sections": [
      {
        "heading": "Structure the audience can hear",
        "explanation": "Listeners cannot reread, so structure must be audible. Open with a hook and purpose, preview your points, develop each point with one example, signpost every move, and close by summarising and stating your message again. Three points in five minutes beat seven points rushed. This skeleton serves GST presentations now and project defence later.",
        "code": "Open: hook and purpose.\nPreview: my points are...\nBody: point, example, signpost.\nClose: summary and message."
      },
      {
        "heading": "Slides that support, not replace",
        "explanation": "Put key words, one clear figure or one image on a slide, in large type. If a slide needs a paragraph, the paragraph belongs in your notes or handout. Face the audience, not the screen, and explain the visual instead of reading it. Check equipment and file formats early where possible, and carry a backup copy."
      },
      {
        "heading": "Delivery: voice, pace, body",
        "explanation": "Speak slower than conversation, pause between points, and let sentences end before starting new ones. Look at sections of the audience in turn rather than one friendly face or the floor. Stand still enough to seem calm; small movements are natural. Nervousness is normal and usually invisible if pace and structure hold.",
        "checkpoint": "Why does practising aloud reveal problems silent reading hides?"
      },
      {
        "heading": "Questions and difficult moments",
        "explanation": "Listen to the whole question, repeat or rephrase it if the hall may not have heard, answer briefly, and admit honestly when you do not know, offering to find out. If you lose your place, pause, glance at your signpost notes, and summarise where you are. Recovery handled calmly impresses more than flawless speed."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: an opening",
        "prompt": "Rewrite: 'Good morning everyone, my name is X and I want to talk about water supply in the hostel which is a topic...'",
        "reasoning": [
          "The opening drifts and states no purpose or preview.",
          "Add a hook, purpose and number of points."
        ],
        "solution": "Before: a long self introduction with no direction. After: 'Good morning. By 6 a.m., the queue for water already decides who reaches lectures on time. I will show the causes, the effects, and one practical remedy.'",
        "result": "Hook, purpose and preview land in three sentences.",
        "whyItWorks": "Audiences decide in the first minute whether to keep listening."
      },
      {
        "title": "Cutting a slide",
        "prompt": "A slide contains 90 words explaining survey results. Reduce it for presentation.",
        "reasoning": [
          "Keep the headline result and one figure.",
          "Move explanation to spoken words."
        ],
        "solution": "Slide becomes: 'Seats run out by 8 a.m.' with one bar chart, labelled as example data in practice. The speaker explains how the count was done.",
        "result": "The audience sees the point while hearing the detail.",
        "whyItWorks": "Eyes and ears should receive different, complementary information."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student memorises a script, speaks very fast to finish, and reads slides with back to the class. Spot and fix the errors.",
        "reasoning": [
          "Memorised scripts collapse at the first forgotten word.",
          "Speed and reading slides lose the audience."
        ],
        "solution": "Fix: learn points and signposts instead of sentences, practise aloud with a timer, keep slides to key words, and face the audience while speaking.",
        "result": "Structure and pace replace fragile memorisation.",
        "whyItWorks": "Listeners judge clarity, not word perfect recall."
      }
    ],
    "guided": [
      {
        "prompt": "Write an opening and preview for a three minute talk on examination preparation.",
        "hints": [
          "Hook: a recognisable scene or question.",
          "Preview: name three points.",
          "Keep the opening under thirty seconds."
        ],
        "solution": "Example: 'The night before an examination, many of us are meeting topics for the first time. I will cover planning revision, practising past questions, and sleeping well, in that order.'",
        "explanation": "The audience now holds a map for the whole talk."
      }
    ],
    "misconceptions": [
      "Reading slides is not presenting; the audience can read faster than you.",
      "More points do not mean more marks if none is developed.",
      "Saying 'I do not know' honestly beats inventing an answer."
    ],
    "transfer": "Record yourself on a phone giving a two minute talk. Listen once for pace and signposts, fix one weakness, and record again.",
    "recap": [
      "Hook, purpose and preview open the talk.",
      "Signpost every move between points.",
      "Slides carry key words, not scripts.",
      "Practise aloud with a timer."
    ],
    "practice": [
      {
        "prompt": "Write a closing line for a talk on hostel water queues.",
        "solution": "Model answer: 'Shorter queues mean earlier lectures and better revision, so fixing water supply is fixing learning too.'"
      },
      {
        "prompt": "Give two signpost phrases.",
        "solution": "Model answer: 'My second point is...' and 'That brings me to the effects.'"
      },
      {
        "prompt": "A slide has 12 bullet points. What is wrong and what is the fix?",
        "solution": "Model answer: Too much to read while listening; cut to key words or split across slides with one point each."
      },
      {
        "prompt": "How should you answer a question you cannot answer?",
        "solution": "Model answer: Admit it honestly, note the question, and offer to find out and report back."
      },
      {
        "prompt": "Why pause between points?",
        "solution": "Model answer: Pauses let listeners absorb the point and hear the structure change."
      },
      {
        "prompt": "Write a hook for a talk on social media and study.",
        "solution": "Model answer: Example: 'The phone that shares lecture notes at noon is the same phone that steals revision at midnight.'"
      }
    ]
  },
  "communication-gs-10": {
    "prerequisites": [
      "Paraphrasing a sentence in your own words.",
      "Knowing author, year and title of a source you used."
    ],
    "sections": [
      {
        "heading": "What counts as plagiarism",
        "explanation": "Plagiarism covers copying words without quotation marks and credit, paraphrasing ideas without a citation, submitting a classmate's or a purchased assignment, and reusing your own submitted work where rules forbid it. Intent matters less than students expect: careless notes that lose track of sources still produce plagiarised text. Keep source details from the first day of reading.",
        "code": "Words copied: quote and cite.\nIdeas borrowed: paraphrase and cite.\nOthers' work submitted: never.\nUnsure: ask before submitting."
      },
      {
        "heading": "Citations inside the text",
        "explanation": "In APA style, taught here as a common example, an in text citation gives author surname and year, such as (Okafor, 2022) as an invented example, or Okafor (2022) argued that... for a narrative citation. Direct quotations also need page numbers where the style requires. Every citation must match an entry in the reference list, and every list entry should be cited.",
        "checkpoint": "Why does a paraphrase need a citation even in your own words?"
      },
      {
        "heading": "The reference list",
        "explanation": "A reference list gives full details so a reader can find each source: author, year, title, and publisher or journal, arranged alphabetically in APA style. Websites need the address and, where required, access details. Formats differ between books, journals and websites, and between styles, so use your department's guide rather than memory or guesswork."
      },
      {
        "heading": "Honest habits that protect you",
        "explanation": "Take notes in your own words with the source written beside each point. Draft with sources closed where possible, then add citations. Acknowledge help and tools where your institution requires it, and never sign work you did not do. If a rule is unclear, ask your lecturer before submission, not after. Check your institution handbook for definitions and penalties; they are not stated here."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: honest paraphrase",
        "prompt": "Source sentence, invented example: 'Regular revision in short sessions improves recall more than one long session before examinations (Example Author, 2021).' Rewrite a plagiarised student sentence.",
        "reasoning": [
          "Before copies the wording with two words changed and no credit.",
          "After restructures, keeps meaning, adds citation."
        ],
        "solution": "Before: 'Regular revision in short sessions improves memory more than one long session before exams.' After: 'Spreading revision over several short sessions aids recall better than a single long session (Example Author, 2021).'",
        "result": "Own structure plus citation replaces disguised copying.",
        "whyItWorks": "Changing a few words is still copying; restructuring plus credit is scholarship."
      },
      {
        "title": "Building a reference entry",
        "prompt": "Show the pattern of an APA style book reference using invented example details.",
        "reasoning": [
          "Order: author, year, title, publisher.",
          "Label invented details as an example."
        ],
        "solution": "Example pattern: Surname, Initial. (Year). Title of book in sentence case. Publisher. For instance, with invented details: Adeyemi, T. (2020). Study skills for new students. Example Press.",
        "result": "A reader could locate the source from these details.",
        "whyItWorks": "Reference entries exist for retrieval, not decoration."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student writes a long reference list of books never opened, to look serious. Spot and fix the error.",
        "reasoning": [
          "Listing unread sources misrepresents the work done.",
          "Only sources actually used and cited belong in the list."
        ],
        "solution": "Fix: remove unread entries, cite every listed source in the text, and add any used source that is missing. Follow your department's style guide for exact format.",
        "result": "List and citations now match honestly.",
        "whyItWorks": "Integrity covers the bibliography as much as the body."
      }
    ],
    "guided": [
      {
        "prompt": "You use an idea from a website with no named author in an assignment. What should you do?",
        "hints": [
          "Check the style guide for no author sources.",
          "Record title, site, date and address when you read it.",
          "Never invent an author or date."
        ],
        "solution": "Example approach: cite by a shortened title and year as your style guide directs, and give full website details in the reference list. When in doubt, ask your lecturer which style and format to use.",
        "explanation": "Recording details at reading time prevents last minute invention."
      }
    ],
    "misconceptions": [
      "Citing a source does not weaken your work; it shows scholarship.",
      "Common knowledge needs no citation, but course specific claims usually do.",
      "Group work rules differ by task; check what collaboration is allowed."
    ],
    "transfer": "Audit your last assignment: highlight every borrowed idea, check each has a citation, and confirm the reference list matches.",
    "recap": [
      "Borrowed words and ideas both need credit.",
      "In text citations match the reference list.",
      "Styles vary; follow your department.",
      "Keep source notes from day one."
    ],
    "practice": [
      {
        "prompt": "Define plagiarism in one sentence.",
        "solution": "Model answer: 'Plagiarism is presenting another person's words, ideas or work as your own without acknowledgement.'"
      },
      {
        "prompt": "Write an APA style in text citation for an invented example author Bello, year 2023.",
        "solution": "Model answer: (Bello, 2023), labelled as an example; narrative form: Bello (2023)."
      },
      {
        "prompt": "Why must citations and reference list entries match?",
        "solution": "Model answer: Readers must be able to find every cited source, and listed sources must actually be used."
      },
      {
        "prompt": "A friend offers last year's assignment to copy. What is the honest action?",
        "solution": "Model answer: Refuse to submit it; use your own work and seek help from the lecturer if stuck. Rules and penalties are in your institution handbook."
      },
      {
        "prompt": "Give two details a website reference usually needs.",
        "solution": "Model answer: Any two: author or organisation, year, page title, site name, web address."
      },
      {
        "prompt": "Paraphrase with citation pattern: 'Sleep helps memory consolidate.' Source: invented Example, 2022.",
        "solution": "Model answer: 'Memory is strengthened during sleep (Example, 2022).'"
      }
    ]
  },
  "communication-gs-11": {
    "prerequisites": [
      "Using a search engine with keywords.",
      "Knowing your assignment topic and deadline."
    ],
    "sections": [
      {
        "heading": "Start from the question",
        "explanation": "Turn your topic into search terms: key concepts, synonyms and narrower terms. 'Student stress' expands to examination anxiety, workload and coping. Combine terms to narrow results and remove terms to widen them. A few minutes on vocabulary saves hours of scrolling. Note the exact question your sources must help answer, so reading stays directed.",
        "code": "Concepts: list them.\nSynonyms: add alternatives.\nNarrow: add a term. Widen: remove one."
      },
      {
        "heading": "Where to search",
        "explanation": "Use the library catalogue for books and past projects, subject databases or journal collections for articles, and the open web with caution. Ask library staff; helping students search is their work, and they know local collections, opening arrangements and borrowing rules, which vary, so check your institution handbook and library notices. Departmental notice boards and lecturers often point to set texts.",
        "checkpoint": "Why search the catalogue before the open web for a textbook?"
      },
      {
        "heading": "Evaluate before you trust",
        "explanation": "Ask who wrote it, with what expertise, when, and for what purpose. Peer reviewed articles have been checked by other specialists. News reports events quickly but may lack depth. Commercial and campaign pages persuade. Currency matters in fast moving fields and less for classic theory. Two independent sources agreeing raise confidence."
      },
      {
        "heading": "Record and organise",
        "explanation": "For each useful source, record author, year, title, publisher or journal, and page numbers for quotations, plus one line on how you will use it. Keep notes in your own words with citations attached. Organise by assignment section, not by order found. This habit feeds directly into referencing and protects academic integrity."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: a search",
        "prompt": "Rewrite a weak search for an essay on causes of examination malpractice.",
        "reasoning": [
          "Before: one vague phrase returns mixed results.",
          "After: concepts plus synonyms, combined."
        ],
        "solution": "Before: typing the whole essay title into a search engine. After: searching 'examination malpractice' with causes, then 'academic dishonesty' with 'Nigerian universities', and checking the library catalogue under education.",
        "result": "Targeted terms return usable sources faster.",
        "whyItWorks": "Search quality is decided by terms chosen before searching."
      },
      {
        "title": "Judging two sources",
        "prompt": "Source A: anonymous blog, no date. Source B: journal article, named authors, 2023, references listed. Which supports an assignment better, and why?",
        "reasoning": [
          "Test authority, currency and evidence.",
          "Blog may give ideas but weak support."
        ],
        "solution": "Source B is stronger: named expert authors, recent date and references that can be checked. Source A could suggest search terms but should not carry a main claim.",
        "result": "Authority and checkability decide.",
        "whyItWorks": "Readable is not the same as reliable."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student copies paragraphs from the first three websites found, without authors or dates, into an assignment. Spot and fix the errors.",
        "reasoning": [
          "Copying without credit is plagiarism.",
          "Unevaluated sources may be wrong or biased."
        ],
        "solution": "Fix: evaluate each source, note in your own words with full details and citations, and prefer library and scholarly sources for main claims.",
        "result": "Selected, credited sources replace copied text.",
        "whyItWorks": "Research marks reward judgement, not volume of material."
      }
    ],
    "guided": [
      {
        "prompt": "Build search terms for: 'Effects of part time work on student performance.'",
        "hints": [
          "Concepts: part time work, performance.",
          "Synonyms: employment, academic achievement.",
          "Narrow with university students if results flood in."
        ],
        "solution": "Example terms: 'part time work' OR employment, combined with 'academic performance' OR grades, narrowed by 'university students'.",
        "explanation": "Synonyms catch sources that use different wording."
      }
    ],
    "misconceptions": [
      "The first search result is ranked for many reasons, not only quality.",
      "Old sources are not automatically useless; classic works endure.",
      "A source agreeing with you still needs evaluation."
    ],
    "transfer": "For your next assignment, keep a source log with full details and one line of evaluation per source, started on the first day.",
    "recap": [
      "Turn topics into search terms.",
      "Catalogue and databases before open web.",
      "Evaluate authority, currency and purpose.",
      "Record details immediately."
    ],
    "practice": [
      {
        "prompt": "Give three search terms for an essay on online learning challenges.",
        "solution": "Model answer: Example: 'online learning', 'internet access', 'university students', plus synonyms such as 'e-learning'."
      },
      {
        "prompt": "What does peer review mean?",
        "solution": "Model answer: Specialists in the field check the work before publication, improving reliability."
      },
      {
        "prompt": "Name two things to record for a journal article.",
        "solution": "Model answer: Any two: authors, year, article title, journal name, volume or pages."
      },
      {
        "prompt": "Why ask library staff for help?",
        "solution": "Model answer: They know the catalogue, collections and local rules, and can suggest subject sources."
      },
      {
        "prompt": "A website sells essay writing. Evaluate it as a source.",
        "solution": "Model answer: Commercial purpose and no scholarly authority; unsuitable as evidence, and buying work breaches integrity rules in your institution handbook."
      },
      {
        "prompt": "How do you widen a search returning too few results?",
        "solution": "Model answer: Remove a term, use synonyms, or search a broader concept."
      }
    ]
  },
  "communication-gs-12": {
    "prerequisites": [
      "Notes and handouts organised by topic.",
      "Knowing examination dates from official notices."
    ],
    "sections": [
      {
        "heading": "Revise by recall, spread out",
        "explanation": "Short regular sessions in the hostel beat one all night cram, because memory strengthens between sessions and sleep. Cover notes and recall aloud, answer past questions under time, and mark honestly against model points where available. Rotate topics so weak areas return often. Keep a list of errors and revisit it; repeated mistakes are the highest value revision target.",
        "code": "Session: recall, past question, mark, fix errors.\nSpread: little and often.\nSleep: part of revision, not its enemy."
      },
      {
        "heading": "Plan the paper before writing",
        "explanation": "Read instructions twice: how many questions, compulsory sections, marks per question. Scan all questions, mark those you can answer well, and order them, often strongest first for confidence. Budget minutes by marks and note finishing times. A two minute plan for an essay question prevents drift and repetition that cost more time later.",
        "checkpoint": "A question carries double the marks of another. How should time follow?"
      },
      {
        "heading": "Answer the question set",
        "explanation": "Underline task words and limits, then match your answer to them: discuss needs sides and judgement, list needs points, explain needs reasons. Write legibly, number answers clearly, and start each major answer as instructed. If stuck, move on and return; one hard part should not consume time owed to three easier ones."
      },
      {
        "heading": "Check and conduct",
        "explanation": "Reserve final minutes to check names, figures, question numbers and unfinished sentences, and to add a missing conclusion. Follow all instructions on materials, phones and movement; examination rules and penalties are set by your institution, so check your institution handbook and departmental notice board rather than relying on rumour. Calm checking recovers marks that panic loses."
      }
    ],
    "workedExamples": [
      {
        "title": "Before and after: a revision session",
        "prompt": "Rewrite: 'I will read all my GST notes from 9 p.m. until morning before the test.'",
        "reasoning": [
          "All night rereading gives familiarity, not recall, and destroys sleep.",
          "Replace with timed recall and past questions."
        ],
        "solution": "Before: one all night reread. After: 'Three 40 minute sessions across the week: recall from cues, one past question timed, mark and fix errors, then sleep at the usual time.' Times are an example plan.",
        "result": "Active, spaced sessions replace cramming.",
        "whyItWorks": "Recall under mild pressure is what examinations demand."
      },
      {
        "title": "Budgeting examination time",
        "prompt": "Example paper: two hours, four questions of equal marks. Budget the time.",
        "reasoning": [
          "Reserve checking time first, for example ten minutes.",
          "Divide the rest equally, including planning."
        ],
        "solution": "Example budget: about 27 minutes per question including a short plan, plus roughly ten minutes checking at the end. Adjust to your paper's marks and instructions.",
        "result": "Every question receives protected time.",
        "whyItWorks": "Time follows marks, not enthusiasm for one topic."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student writes three pages on question one, then discovers questions two to four are compulsory and time is nearly gone. Spot and fix the error.",
        "reasoning": [
          "Instructions were not read before writing.",
          "Compulsory questions and marks decide allocation."
        ],
        "solution": "Fix: read instructions and scan the whole paper first, note compulsory questions and marks, budget minutes, and move on when a question's time ends.",
        "result": "Planning the paper prevents starved compulsory answers.",
        "whyItWorks": "Technique protects knowledge you already have."
      }
    ],
    "guided": [
      {
        "prompt": "Plan revision for a test in five days covering four topics, one hour a day as an example.",
        "hints": [
          "Weakest topic gets earliest and repeated slots.",
          "Each session ends with recall or a past question.",
          "Protect sleep on the final night."
        ],
        "solution": "Example plan: day 1 weakest topic plus past question; day 2 second topic; day 3 third and fourth; day 4 mixed past questions timed; day 5 error list review and early sleep.",
        "explanation": "Spacing and self testing cover all topics without cramming."
      }
    ],
    "misconceptions": [
      "Feeling familiar with notes is not the same as recalling under pressure.",
      "Writing more on one question cannot replace missing compulsory answers.",
      "All night reading before a morning paper usually costs more than it gains."
    ],
    "transfer": "Build your revision timetable from official examination dates, work backwards, and protect sleep and meals in the plan as firmly as study sessions.",
    "recap": [
      "Recall and past questions beat rereading.",
      "Read instructions and scan the paper.",
      "Budget time by marks.",
      "Reserve minutes to check."
    ],
    "practice": [
      {
        "prompt": "Give two active revision methods.",
        "solution": "Model answer: Self testing from cues and answering past questions under time. Any two recall based methods."
      },
      {
        "prompt": "Example: 90 minute paper, three equal questions. Budget time with checking.",
        "solution": "Model answer: Example: about 27 minutes per question and roughly 9 minutes checking; follow actual instructions."
      },
      {
        "prompt": "A question says 'list four causes'. How should you answer?",
        "solution": "Model answer: Four clear points, briefly stated, without essay padding."
      },
      {
        "prompt": "Why start with a strong question?",
        "solution": "Model answer: It builds confidence and banks marks, provided compulsory order rules allow choice."
      },
      {
        "prompt": "What three things do you check in final minutes?",
        "solution": "Model answer: Example: question numbers, names and figures, and unfinished conclusions."
      },
      {
        "prompt": "Where do you confirm examination rules on phones and materials?",
        "solution": "Model answer: Your institution handbook and official departmental notices, not rumour."
      }
    ]
  }
};
