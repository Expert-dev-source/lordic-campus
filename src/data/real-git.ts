import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const GIT_LESSONS: AcademicLesson[] = [
  {
    "id": "git-github-1",
    "courseId": "git-github",
    "module": 1,
    "title": "Why version control exists",
    "outcome": "Explain what version control records and why teams rely on it instead of renamed copies.",
    "minutes": 50,
    "lesson": "Version control records the history of a project as a series of snapshots, so you can see what changed, who changed it, when and why. Git is the tool that keeps that history on your own computer, even with no internet. GitHub is a website that hosts copies of Git projects so people can share and review them. The two names are related, but they are not the same thing.",
    "example": "A group project folder holding report-final.docx, report-final2.docx and report-USE-THIS.docx has copies but no trustworthy history. One Git repository replaces the pile with dated snapshots and messages.",
    "task": "On your own computer or a school lab machine, list three files you have renamed with final, new or copy in the name. For each, write one question about its past that the name cannot answer. The Campus sandbox cannot run Git for you, so keep this as written tracing until you have a terminal.",
    "questions": [
      {
        "prompt": "What does Git mainly record?",
        "options": [
          "Only the newest file",
          "Snapshots of the project over time",
          "Screenshots of your screen",
          "Your internet history"
        ],
        "answer": 1,
        "why": "Each commit is a snapshot of the tracked files, with a message and an author, so the past stays inspectable."
      },
      {
        "prompt": "What is the difference between Git and GitHub?",
        "options": [
          "They are two names for one website",
          "Git is the tool on your computer, GitHub hosts shared copies online",
          "GitHub works offline, Git needs internet",
          "Git is only for documents"
        ],
        "answer": 1,
        "why": "Git runs locally and records history. GitHub is one of several services that host repositories for sharing."
      },
      {
        "prompt": "Your teammate broke the login page yesterday and nobody knows which change did it. What helps most?",
        "options": [
          "Renaming the folder",
          "A commit history you can search and compare",
          "A bigger hard drive",
          "Deleting old copies"
        ],
        "answer": 1,
        "why": "History lets you compare snapshots, find the breaking change and restore the earlier working state."
      }
    ],
    "terms": [
      "Version control",
      "Repository",
      "Commit",
      "Snapshot",
      "History",
      "GitHub"
    ]
  },
  {
    "id": "git-github-2",
    "courseId": "git-github",
    "module": 2,
    "title": "Init, status, add and commit",
    "outcome": "Start a repository, stage changes deliberately and make clear commits from the terminal.",
    "minutes": 60,
    "lesson": "Four commands carry everyday Git work. git init turns a folder into a repository. git status reports what changed and what is staged. git add chooses which changes go into the next snapshot. git commit saves that snapshot with a message. The staging step between editing and committing is deliberate: it lets one afternoon of work become several clean, separate commits.",
    "example": "You fix a typo and also start a new page. Staging only the typo fix, committing it, then staging the new page gives two honest snapshots instead of one mixed one.",
    "task": "On your own computer or a lab machine, create a folder called campus-notes, run git init, add a README file, and make your first commit. Then edit the file, run git status, and commit the edit separately. The Campus sandbox has no terminal for Git, so do this where Git is installed.",
    "questions": [
      {
        "prompt": "What does git init do?",
        "options": [
          "Uploads the folder to GitHub",
          "Turns a folder into a Git repository",
          "Deletes old files",
          "Installs Git"
        ],
        "answer": 1,
        "why": "git init creates the hidden .git folder that stores history. Nothing is uploaded."
      },
      {
        "prompt": "You edited two files but staged only one, then committed. What is in the snapshot?",
        "options": [
          "Both files",
          "Only the staged file",
          "Neither file",
          "The older versions"
        ],
        "answer": 1,
        "why": "A commit records exactly what was staged. The unstaged edit stays for later."
      },
      {
        "prompt": "What is the safest habit before committing?",
        "options": [
          "Run git status and read it",
          "Commit everything quickly",
          "Rename the folder",
          "Close the terminal"
        ],
        "answer": 0,
        "why": "git status shows staged, unstaged and untracked files, so surprises are caught first."
      }
    ],
    "terms": [
      "git init",
      "git status",
      "Staging area",
      "git add",
      "git commit",
      "Untracked file"
    ]
  },
  {
    "id": "git-github-3",
    "courseId": "git-github",
    "module": 3,
    "title": "History, diff and restore",
    "outcome": "Read commit history, compare snapshots and safely undo changes at three levels.",
    "minutes": 55,
    "lesson": "History is only useful if you can read it. git log lists commits, git diff shows line by line what changed, and git restore brings back earlier states. Undoing has levels: discarding an unstaged edit, unstaging a file, and reverting a whole commit are different operations with different risks. Knowing which level you need prevents panic and data loss.",
    "example": "A page suddenly lost its footer. git log shows yesterday's commit touched the footer, git diff against that commit shows the deleted lines, and restoring that one file brings the footer back without touching today's other work.",
    "task": "In your campus-notes repository, make three commits, then run git log --oneline. Edit a file without staging and read git diff. Finally discard that edit with git restore and confirm with git status that the folder is clean.",
    "questions": [
      {
        "prompt": "What does git diff show by default?",
        "options": [
          "Differences between staged and committed",
          "Unstaged changes in your working files",
          "The whole history",
          "Deleted files only"
        ],
        "answer": 1,
        "why": "Plain git diff compares working files with the staging area."
      },
      {
        "prompt": "You staged a file by mistake but have not committed. Safe fix?",
        "options": [
          "Delete the file",
          "git restore --staged file",
          "git init again",
          "Commit anyway"
        ],
        "answer": 1,
        "why": "Restore with --staged unstages and keeps your edits in the working folder."
      },
      {
        "prompt": "Why is git revert safer than rewriting shared history?",
        "options": [
          "It is faster",
          "It adds a new commit undoing the old one, keeping history honest",
          "It deletes the branch",
          "It hides the mistake"
        ],
        "answer": 1,
        "why": "Revert records the undo as a new snapshot, so teammates stay in sync."
      }
    ],
    "terms": [
      "git log",
      "git diff",
      "git restore",
      "Revert",
      "HEAD",
      "Working tree"
    ]
  },
  {
    "id": "git-github-4",
    "courseId": "git-github",
    "module": 4,
    "title": "Branches for safe experiments",
    "outcome": "Create, switch between and merge branches so experiments never endanger working code.",
    "minutes": 60,
    "lesson": "A branch is a movable label pointing at a commit, letting a line of work grow separately from the main line. You branch to build a feature, fix a bug or try an idea, while main stays working and presentable. When the work is ready, you merge the branch back. Branching in Git is cheap and fast, so small branches are normal, not a big ceremony.",
    "example": "The hostel site works on main. You branch as add-search, build search over two days with several commits, and main still shows the working site. Merging brings search in only when it works.",
    "task": "In a practice repository, create a branch called add-timetable, commit a timetable file on it, switch back to main and confirm the file is not there. Then merge the branch and confirm the file appears. Note each git status along the way.",
    "questions": [
      {
        "prompt": "What is a branch in Git?",
        "options": [
          "A copy of the whole project folder",
          "A movable label on a line of commits",
          "A backup on GitHub",
          "A type of commit message"
        ],
        "answer": 1,
        "why": "A branch points at a commit and moves as you commit, keeping lines separate cheaply."
      },
      {
        "prompt": "You are on branch add-search and commit. What happens to main?",
        "options": [
          "Main moves too",
          "Main stays where it was",
          "Main is deleted",
          "Main merges automatically"
        ],
        "answer": 1,
        "why": "Only the current branch label moves until you merge."
      },
      {
        "prompt": "Why branch for a risky experiment?",
        "options": [
          "Branches run faster",
          "Main stays working while you try things",
          "Git requires it",
          "It saves disk space"
        ],
        "answer": 1,
        "why": "If the experiment fails, delete the branch; main was never touched."
      }
    ],
    "terms": [
      "Branch",
      "main",
      "git switch",
      "git branch",
      "Merge",
      "Feature branch"
    ]
  },
  {
    "id": "git-github-5",
    "courseId": "git-github",
    "module": 5,
    "title": "Merge conflicts without panic",
    "outcome": "Recognise, read and resolve merge conflicts, then verify the result before committing.",
    "minutes": 65,
    "lesson": "A merge conflict happens when two branches changed the same lines in different ways and Git cannot know which version you want. Git stops, marks the disputed region in the file, and waits for a human decision. A conflict is not damage; it is Git asking a question only you can answer. Reading the markers calmly is the whole skill.",
    "example": "You change the hostel fee line to 45000 on your branch while a teammate changes the same line to 47500 on main. Merging produces a conflict, because both edits claim the same line and Git refuses to guess.",
    "task": "In a practice repository, create two branches that edit the same line of one file differently. Merge one into the other, open the conflicted file, resolve it by choosing or combining, then stage and commit. Write down what each marker meant.",
    "questions": [
      {
        "prompt": "When does a merge conflict occur?",
        "options": [
          "Whenever two branches exist",
          "When both branches changed the same lines differently",
          "When the internet fails",
          "When a file is large"
        ],
        "answer": 1,
        "why": "Git merges different regions automatically. Only overlapping different edits need a human."
      },
      {
        "prompt": "In a conflicted file, what do the markers separate?",
        "options": [
          "Old and new files",
          "Your version and the incoming version",
          "Comments and code",
          "Two repositories"
        ],
        "answer": 1,
        "why": "Above the equals line is one version; below it is the other."
      },
      {
        "prompt": "After editing a conflicted file correctly, what next?",
        "options": [
          "Delete the repository",
          "Stage the file and complete the merge commit",
          "Run git init",
          "Push immediately"
        ],
        "answer": 1,
        "why": "Staging tells Git the conflict is resolved; committing completes the merge."
      }
    ],
    "terms": [
      "Merge conflict",
      "Conflict markers",
      "Incoming change",
      "Resolve",
      "Merge commit",
      "git merge --abort"
    ]
  },
  {
    "id": "git-github-6",
    "courseId": "git-github",
    "module": 6,
    "title": "GitHub remotes, push and pull",
    "outcome": "Connect a local repository to GitHub, push and pull safely, and clone existing projects.",
    "minutes": 60,
    "lesson": "A remote is a named address for another copy of your repository, usually on GitHub, and the default name is origin. Pushing sends your commits to the remote; pulling brings remote commits into your branch and merges them. Cloning copies a remote repository, history included, to your machine. Local and remote are peers: neither updates the other until you push or pull.",
    "example": "You commit in the hostel all evening with no data. In the morning you push once, and GitHub holds every snapshot. A teammate pulls and receives the same history, ready to continue.",
    "task": "Create a free GitHub account if needed, make an empty repository there, connect your campus-notes project as origin, and push. Then edit the README on the GitHub website, and pull the change back to your computer.",
    "questions": [
      {
        "prompt": "What is origin?",
        "options": [
          "The first commit",
          "The default name for your main remote",
          "A branch on GitHub",
          "The repository owner"
        ],
        "answer": 1,
        "why": "Origin is the conventional nickname for your main remote."
      },
      {
        "prompt": "You committed locally but a teammate cannot see it on GitHub. Why?",
        "options": [
          "Commits expire",
          "You have not pushed yet",
          "GitHub is read only",
          "The branch is hidden"
        ],
        "answer": 1,
        "why": "Commits live locally until pushed. Pushing is the sharing step."
      },
      {
        "prompt": "What does git pull do?",
        "options": [
          "Deletes local commits",
          "Fetches remote commits and merges them into your branch",
          "Uploads your files",
          "Creates a repository"
        ],
        "answer": 1,
        "why": "Pull is fetch plus merge into your current branch."
      }
    ],
    "terms": [
      "Remote",
      "origin",
      "Push",
      "Pull",
      "Clone",
      "Upstream"
    ]
  },
  {
    "id": "git-github-7",
    "courseId": "git-github",
    "module": 7,
    "title": "Pull requests and code review",
    "outcome": "Open a pull request, respond to review comments and merge through the GitHub workflow.",
    "minutes": 65,
    "lesson": "A pull request, or PR, is a proposal to merge one branch into another, with discussion attached. It shows the diff, lets teammates comment on specific lines, and records approval before merging. Teams protect main by requiring pull requests, so nothing reaches the shared line unreviewed. Review is not criticism of a person; it is a second pair of eyes on a change.",
    "example": "You push add-search and open a pull request into main. A teammate notices search fails on empty input, comments on that line, you push a fix to the same branch, and the PR updates itself. After approval, it merges.",
    "task": "On GitHub, push a small branch to your campus-notes repository and open a pull request. Write a description saying what changed and how you tested it. Ask a classmate to comment, respond, and merge only after addressing the comment.",
    "questions": [
      {
        "prompt": "What does a pull request propose?",
        "options": [
          "Deleting a branch",
          "Merging one branch into another, with review",
          "Downloading the repository",
          "A new GitHub account"
        ],
        "answer": 1,
        "why": "A PR asks the team to review and merge a branch, showing diff and discussion together."
      },
      {
        "prompt": "You push a fix to the branch after opening its PR. What happens?",
        "options": [
          "The PR closes",
          "The PR updates with the new commits",
          "You must open a second PR",
          "Reviewers are removed"
        ],
        "answer": 1,
        "why": "A PR tracks its branch; new commits appear automatically."
      },
      {
        "prompt": "What makes a review comment most useful?",
        "options": [
          "It is long",
          "It points at a specific line and explains the concern",
          "It only says looks good",
          "It is sent privately"
        ],
        "answer": 1,
        "why": "Line-specific comments with a reason are easy to act on and stay recorded."
      }
    ],
    "terms": [
      "Pull request",
      "Code review",
      "Diff view",
      "Approval",
      "Protected branch",
      "Fork"
    ]
  },
  {
    "id": "git-github-8",
    "courseId": "git-github",
    "module": 8,
    "title": "Issues and project boards",
    "outcome": "Track work with GitHub issues, labels, milestones and a simple project board.",
    "minutes": 55,
    "lesson": "Code is only half of collaboration; the other half is agreeing what to build. GitHub issues record bugs, features and questions as trackable items with discussion. Labels categorise them, assignees own them, milestones group them toward a deadline, and project boards show flow from to do, to in progress, to done. Linking commits and pull requests to issues keeps the story connected.",
    "example": "A student reports the fee page shows old prices. An issue captures the report, a label marks it a bug, you assign yourself, fix it on a branch, and the pull request closes the issue when merged. Anyone can trace report to fix.",
    "task": "In your GitHub repository, open three issues: one bug, one feature idea and one question. Label and assign them, create a board with To do, In progress and Done columns, and move one issue as you work on it.",
    "questions": [
      {
        "prompt": "What is a GitHub issue best used for?",
        "options": [
          "Storing passwords",
          "Tracking a bug, feature or question with discussion",
          "Replacing commits",
          "Hosting the website"
        ],
        "answer": 1,
        "why": "Issues are the shared to-do and discussion record, linked to resolving code."
      },
      {
        "prompt": "Writing Fixes #12 in a PR description does what?",
        "options": [
          "Deletes issue 12",
          "Closes issue 12 when the PR merges",
          "Assigns issue 12 to you",
          "Labels the PR"
        ],
        "answer": 1,
        "why": "GitHub recognises closing keywords; merging closes the linked issue."
      },
      {
        "prompt": "What does a project board column show?",
        "options": [
          "File sizes",
          "The stage each piece of work is in",
          "Commit hashes",
          "Branch names"
        ],
        "answer": 1,
        "why": "Boards visualise flow so bottlenecks are visible."
      }
    ],
    "terms": [
      "Issue",
      "Label",
      "Assignee",
      "Milestone",
      "Project board",
      "Closing keyword"
    ]
  },
  {
    "id": "git-github-9",
    "courseId": "git-github",
    "module": 9,
    "title": "Releases, tags and changelogs",
    "outcome": "Mark versions with tags, publish releases and keep a changelog users can trust.",
    "minutes": 55,
    "lesson": "A tag is a permanent label on one commit, used to mark versions such as v1.0.0. A GitHub release builds on a tag with notes and downloadable files. A changelog is the running, human-readable record of what changed in each version. Together they answer the user's question: which version do I have, and what changed since? Version numbers follow a simple promise about compatibility.",
    "example": "Your hostel app reaches a state classmates can use. You tag it v1.0.0, publish a release describing the features, and start a changelog. When a bug fix ships as v1.0.1, users see exactly what changed and decide to update.",
    "task": "In your repository, tag your current main as v0.1.0 and push the tag. On GitHub, create a release from it with three bullet points. Start a CHANGELOG.md file with an Unreleased section and your first version entry.",
    "questions": [
      {
        "prompt": "What is a tag?",
        "options": [
          "A movable branch",
          "A permanent label on one commit, often a version",
          "A type of issue",
          "A GitHub username"
        ],
        "answer": 1,
        "why": "Tags mark fixed points, usually releases, and do not move."
      },
      {
        "prompt": "In version 2.3.1, what does the last number usually signal?",
        "options": [
          "A breaking change",
          "New features",
          "Bug fixes only",
          "A new author"
        ],
        "answer": 2,
        "why": "Semantic versioning: major breaking, minor features, patch fixes."
      },
      {
        "prompt": "Who is a changelog written for?",
        "options": [
          "The compiler",
          "Users deciding whether to update",
          "Git itself",
          "Only the author"
        ],
        "answer": 1,
        "why": "A changelog translates commits into user-visible changes by version."
      }
    ],
    "terms": [
      "Tag",
      "Release",
      "Changelog",
      "Semantic versioning",
      "Annotated tag",
      "Version"
    ]
  },
  {
    "id": "git-github-10",
    "courseId": "git-github",
    "module": 10,
    "title": "Collaboration etiquette and your portfolio",
    "outcome": "Work politely in shared repositories and present GitHub work as a credible portfolio.",
    "minutes": 60,
    "lesson": "Tools are only half of collaboration; habits are the other half. Good collaborators pull before starting, branch for every change, commit small and clearly, review kindly, and never force-push shared history. The same habits make a GitHub profile a portfolio: pinned projects with clear READMEs, steady commits and released versions show employers how you actually work, not just what you claim.",
    "example": "Two students have similar code. One profile shows three pinned projects with screenshots, setup steps and recent commits. The other shows unnamed repositories with messages like update and final. An employer trusts the first student before any interview.",
    "task": "Polish one repository: write a README with what it does, a screenshot or example, how to run it, and what you learned. Pin it on your GitHub profile. Then write your personal collaboration checklist from this lesson and keep it with the project.",
    "questions": [
      {
        "prompt": "Which habit prevents most merge pain?",
        "options": [
          "Committing once a month",
          "Pulling before starting and merging small branches often",
          "Force pushing",
          "Working directly on main"
        ],
        "answer": 1,
        "why": "Fresh starts and small merges keep divergence tiny."
      },
      {
        "prompt": "What does a strong project README contain first?",
        "options": [
          "Your life story",
          "What the project does and how to run it",
          "Every commit message",
          "Only a title"
        ],
        "answer": 1,
        "why": "Visitors decide in seconds; purpose and run steps come first."
      },
      {
        "prompt": "A teammate's PR is wrong in an important way. Best response?",
        "options": [
          "Approve to keep peace",
          "Comment on the line, explain the risk, offer help",
          "Rewrite their branch silently",
          "Ignore the PR"
        ],
        "answer": 1,
        "why": "Honest, specific, kind review protects project and relationship."
      }
    ],
    "terms": [
      "README",
      "Portfolio",
      "Pinned repository",
      "Contribution graph",
      "Etiquette",
      "Open source"
    ]
  }
];

export const GIT_DEEP: Record<string, DeepLesson> = {
  "git-github-1": {
    "prerequisites": [
      "You can create folders and files on a computer.",
      "You have seen a project change over several days."
    ],
    "sections": [
      {
        "heading": "The problem with copies",
        "explanation": "Saving copies feels safe, but copies do not explain themselves. After a week nobody remembers whether final2 or final-USE-THIS is newer, what changed inside either, or whether a good paragraph was deleted by accident. When several people edit at once, copies multiply and merging by hand becomes guesswork. Version control removes that guessing.",
        "code": "report.docx\nreport-final.docx\nreport-final2.docx\nreport-USE-THIS.docx",
        "output": "Four files, and no record of which change was deliberate.",
        "checkpoint": "Which question about these files can their names not answer?"
      },
      {
        "heading": "A repository is a project plus its history",
        "explanation": "A repository, often shortened to repo, is a project folder Git is watching. Inside it, a hidden .git folder stores every snapshot and the links between them. Your visible files are the current state; the hidden folder is the memory. Deleting .git deletes the history, while deleting a working file can usually be undone from history.",
        "code": "my-project/\n  index.html\n  style.css\n  .git/   (hidden history)",
        "output": "One folder holds both the work and its past.",
        "checkpoint": "What do you lose if you delete the .git folder?"
      },
      {
        "heading": "Commits are labelled snapshots",
        "explanation": "A commit saves the state of tracked files at one moment, with a message, author and time. Good messages say why the change was made, not just that files changed. Because snapshots are linked in order, you can walk backwards, compare any two moments and restore an older state without destroying the newer one.",
        "code": "a1b2c3  Add hostel list page\n9f8e7d  Fix broken timetable link\n44aa10  Start project with home page",
        "output": "Three snapshots, newest first, each with a reason.",
        "checkpoint": "Why is the message part of the snapshot, not decoration?"
      },
      {
        "heading": "Git works offline, sharing comes later",
        "explanation": "Git records history on your own machine, so a student in a hostel with no data can still commit all evening. Sharing is separate: pushing sends snapshots to a host such as GitHub, and pulling brings in snapshots from teammates. Keeping the local record separate from the shared copy makes Git fast and safe to experiment with.",
        "code": "commit, commit, commit   (offline, on your laptop)\npush                     (when you have internet)",
        "output": "Local history first, sharing when you choose.",
        "checkpoint": "Why is offline history useful before a deadline?"
      }
    ],
    "workedExamples": [
      {
        "title": "Tracing a broken page",
        "prompt": "The course page worked on Monday and broke on Wednesday. How does history help?",
        "reasoning": [
          "List snapshots between Monday and Wednesday.",
          "Compare each with the one before it.",
          "Find the change that removed the table."
        ],
        "solution": "Run git log, then git diff between the last good commit and the next one to see the exact lines removed.",
        "result": "The breaking change is identified, with its author and message.",
        "whyItWorks": "Snapshots turn guessing into evidence you can read."
      },
      {
        "title": "Spot the mistake: GitHub as the only backup",
        "prompt": "A student commits nothing all week, planning to upload to GitHub on Friday. The laptop fails Thursday. Spot the mistake.",
        "reasoning": [
          "GitHub only receives what is pushed.",
          "Uncommitted work exists only on the laptop.",
          "A week of work had no snapshots anywhere."
        ],
        "solution": "Commit small pieces daily and push when online, so history exists in two places before trouble arrives.",
        "result": "Daily commits would have saved all but the last few hours.",
        "whyItWorks": "Version control protects only what you record and share."
      },
      {
        "title": "Choosing snapshot points",
        "prompt": "You build a hostel finder: home page, then search, then details. Where do commits belong?",
        "reasoning": [
          "One commit per finished, working piece.",
          "Each message names the piece added.",
          "Never wait for the whole project."
        ],
        "solution": "Commit after the home page works, again after search, and again after the details page, with clear messages.",
        "result": "Three snapshots mark three working stages.",
        "whyItWorks": "Small snapshots are easy to review, compare and restore."
      }
    ],
    "guided": [
      {
        "prompt": "Your group keeps five copies of a presentation and trusts none. How would a repository have prevented this?",
        "hints": [
          "Think one folder, not many copies.",
          "Think labelled snapshots.",
          "Think who changed what."
        ],
        "solution": "Keep one repository, commit each finished change with a why message, and work from the same history instead of private copies.",
        "explanation": "One shared history replaces five competing copies."
      }
    ],
    "misconceptions": [
      "Git and GitHub differ: Git is the local tool, GitHub is a hosting service.",
      "A commit is a snapshot of the tracked project, not a backup of one file.",
      "Version control does not stop mistakes; it makes them findable and reversible."
    ],
    "transfer": "Pick a real project on your computer, even study notes. Write the commit messages you would have used for its last five changes, each saying why. Notice which changes you can no longer explain; that gap is what Git would have filled.",
    "recap": [
      "Copies without history create guessing.",
      "A repository is files plus hidden history.",
      "Commits are labelled, comparable snapshots.",
      "Git records locally; GitHub shares the record."
    ],
    "practice": [
      {
        "prompt": "What does a commit contain besides file contents?",
        "solution": "A why message, author and time, linked to the previous snapshot."
      },
      {
        "prompt": "Why can Git work with no internet?",
        "solution": "Full history lives in the local .git folder; only sharing needs a network."
      },
      {
        "prompt": "Name two questions history answers that copies cannot.",
        "solution": "What changed between two days, and who made a change and why."
      },
      {
        "prompt": "What happens if the .git folder is deleted?",
        "solution": "History is gone; visible files remain without snapshots or messages."
      },
      {
        "prompt": "Write a good message for fixing a broken signup button.",
        "solution": "Fix signup button so the form submits on mobile."
      },
      {
        "prompt": "Why are small commits safer than one huge commit?",
        "solution": "Each is easy to review, compare and undo without losing unrelated work."
      }
    ]
  },
  "git-github-2": {
    "prerequisites": [
      "You know what a repository and a commit are.",
      "You can open a terminal on your own or a lab computer."
    ],
    "sections": [
      {
        "heading": "Start once with git init",
        "explanation": "Run git init inside the project folder, once. Git creates a hidden .git folder and begins watching. Running it again there is harmless, but running it in your home folder makes Git watch everything, a classic beginner trap. Always check which folder you are in before you initialise.",
        "code": "mkdir campus-notes\ncd campus-notes\ngit init",
        "output": "Initialized empty Git repository in campus-notes/.git/",
        "checkpoint": "Why should you not run git init in your home folder?"
      },
      {
        "heading": "git status is your dashboard",
        "explanation": "git status answers three questions: which files changed, which changes are staged for the next commit, and which files Git has never seen. Read it before adding and before committing, every time. Most Git confusion disappears when status is read slowly. The output even suggests the command for each situation.",
        "code": "git status",
        "output": "Changes not staged for commit:\n  modified:   README.md\nUntracked files:\n  timetable.txt",
        "checkpoint": "What is the difference between modified and untracked?"
      },
      {
        "heading": "Staging is choosing, not saving",
        "explanation": "git add copies the current state of a file into the staging area, the waiting room for the next commit. Staging does not save history, and editing after staging means the newer edit is not staged. This two-step design lets you commit the finished fix now and leave the half-written experiment for later.",
        "code": "git add README.md\ngit status",
        "output": "Changes to be committed:\n  modified:   README.md",
        "checkpoint": "You stage a file, then edit it again. Which version commits?"
      },
      {
        "heading": "Commit with a message that explains why",
        "explanation": "git commit saves the staged snapshot with your message. Write it as a short instruction: Add hostel search, Fix broken fee table. Future readers need the reason, not a list of files, because Git already records the files. One commit should hold one logical change.",
        "code": "git commit -m \"Add course list to README\"",
        "output": "[main 3f2a1b] Add course list to README\n 1 file changed, 6 insertions(+)",
        "checkpoint": "Rewrite the message update stuff so it explains why."
      }
    ],
    "workedExamples": [
      {
        "title": "First repository, step by step",
        "prompt": "Create a repository for lecture notes and commit a README.",
        "reasoning": [
          "Make the folder and enter it.",
          "Initialise, then create the file.",
          "Stage, check status, commit."
        ],
        "solution": "mkdir notes, cd notes, git init, create README.md, git add README.md, git status, then git commit -m \"Start lecture notes\".",
        "result": "One snapshot and a clean status.",
        "whyItWorks": "Each command has one job; status confirms state between steps."
      },
      {
        "title": "Spot the mistake: committing the secret",
        "prompt": "A student runs git add . in a folder containing a .env file with a password, then commits. Spot the mistake.",
        "reasoning": [
          "git add . stages everything, including secrets.",
          "Once pushed, the secret sits in history.",
          "Deleting later does not erase old snapshots."
        ],
        "solution": "Stage files by name, read git status, and list .env in .gitignore so Git never stages it.",
        "result": "The password never enters history.",
        "whyItWorks": "Choosing everything unread is how secrets leak."
      },
      {
        "title": "Splitting one afternoon into two commits",
        "prompt": "You fixed a fee calculation and redesigned the header. Commit separately.",
        "reasoning": [
          "Stage only the fee file, commit the fix.",
          "Then stage the header files.",
          "Give each commit its own message."
        ],
        "solution": "git add fees.js and commit \"Fix fee total rounding\"; then git add header.css and commit \"Redesign page header\".",
        "result": "Two clear changes, separately reviewable and undoable.",
        "whyItWorks": "The staging area exists to allow this split."
      }
    ],
    "guided": [
      {
        "prompt": "You edited README.md and created draft.txt. Commit only the README change.",
        "hints": [
          "Stage by name, not with a dot.",
          "Check status: draft.txt must not be staged.",
          "Commit with a clear message."
        ],
        "solution": "git add README.md, git status shows draft.txt untracked, then git commit -m \"Update README with course list\".",
        "explanation": "Only the README change enters history."
      }
    ],
    "misconceptions": [
      "git add does not save history; it stages changes for the next commit.",
      "git init is run once per project, not before every commit.",
      "Messages explain why, because Git already lists changed files."
    ],
    "transfer": "On a real machine, make a small repository for anything you study. Make three commits in one session, each one logical change with a why message, running git status before every commit. Read the messages aloud: they should tell the story of the session.",
    "recap": [
      "git init starts history in one folder.",
      "git status shows staged, modified, untracked.",
      "git add chooses the next snapshot's contents.",
      "Commit one logical change with a why message."
    ],
    "practice": [
      {
        "prompt": "What command shows what will be in the next commit?",
        "solution": "git status, under Changes to be committed."
      },
      {
        "prompt": "You staged a file then edited it. How do you include the new edit?",
        "solution": "Run git add on the file again."
      },
      {
        "prompt": "Why is git add . risky in a new folder?",
        "solution": "It stages everything, including secrets and junk files."
      },
      {
        "prompt": "Write a message for adding a timetable page.",
        "solution": "Add timetable page with lecture times for 100 level."
      },
      {
        "prompt": "What does untracked mean?",
        "solution": "Git sees the file but has never recorded it."
      },
      {
        "prompt": "How do you commit only one of three changed files?",
        "solution": "Stage it by name, check status, then commit."
      }
    ]
  },
  "git-github-3": {
    "prerequisites": [
      "You can init, stage and commit.",
      "Your repository has at least two commits."
    ],
    "sections": [
      {
        "heading": "Reading history with git log",
        "explanation": "git log lists commits newest first, with author, date and message. The --oneline flag compresses each commit to one line, ideal for scanning. Each commit has a short hash, a unique label for that exact snapshot in other commands. HEAD is Git's name for the commit you are currently standing on.",
        "code": "git log --oneline",
        "output": "3f2a1b (HEAD -> main) Add course list to README\n9c81de Start lecture notes",
        "checkpoint": "What does HEAD point to in this output?"
      },
      {
        "heading": "Diffs show the actual lines",
        "explanation": "A diff shows removed lines with a minus sign and added lines with a plus sign, with context around them. Plain git diff shows unstaged edits; git diff --staged shows what is about to be committed. Reading the staged diff before committing is the cheapest code review you will ever do, and it catches stray debug lines.",
        "code": "git diff",
        "output": "-Fee total: 45000\n+Fee total: 47500",
        "checkpoint": "Which line is old and which is new?"
      },
      {
        "heading": "Undo levels one and two: restore",
        "explanation": "git restore file discards unstaged edits and returns the file to its staged or committed state; those edits are gone, so read the diff first. git restore --staged file only unstages, keeping edits safe. Confusing these is common: one destroys work, the other merely changes your mind about the next snapshot.",
        "code": "git restore --staged README.md\ngit status",
        "output": "Changes not staged for commit:\n  modified:   README.md",
        "checkpoint": "Which restore form keeps your edits?"
      },
      {
        "heading": "Undo level three: revert a commit",
        "explanation": "When a bad change is already committed, especially if teammates have it, git revert creates a new commit applying the opposite change. History shows the mistake and its correction honestly. Rewriting shared commits forces everyone else into conflict, so revert is the polite, safe undo for shared work.",
        "code": "git revert 3f2a1b",
        "output": "Revert \"Add course list to README\" committed as a new snapshot.",
        "checkpoint": "Why not simply delete the bad commit?"
      }
    ],
    "workedExamples": [
      {
        "title": "Finding when the footer vanished",
        "prompt": "The footer disappeared sometime this week. Find the responsible commit.",
        "reasoning": [
          "List commits with git log --oneline.",
          "Diff the suspect against its parent.",
          "Read the removed lines."
        ],
        "solution": "git log --oneline shows \"Simplify page layout\" on Tuesday; diffing its parent against it shows the footer lines removed.",
        "result": "The Tuesday commit removed the footer, probably by accident.",
        "whyItWorks": "History plus diff turns mystery into a named change."
      },
      {
        "title": "Spot the mistake: restore as first resort",
        "prompt": "A student with an hour of unstaged edits panics over one wrong line and runs git restore. Spot the mistake.",
        "reasoning": [
          "Restore discards all unstaged edits in that file.",
          "The good hour is lost with the bad line.",
          "git diff first would have shown the scope."
        ],
        "solution": "Read git diff, fix the one line by hand, or copy the file aside before restoring anything.",
        "result": "Only the wrong line changes; the hour survives.",
        "whyItWorks": "Restore is destructive, so it comes after inspection."
      },
      {
        "title": "Bringing back one file from last week",
        "prompt": "Today's work is good, but notes.md was better in Monday's commit. Restore just that file.",
        "reasoning": [
          "Find Monday's hash in git log --oneline.",
          "Restore the single file from that commit.",
          "Stage and commit with a reason."
        ],
        "solution": "git restore --source=9c81de notes.md, check git diff, then commit \"Restore Monday notes lost in cleanup\".",
        "result": "Old notes return; today's other files stay untouched.",
        "whyItWorks": "Git restores one file from any snapshot without rewinding all."
      }
    ],
    "guided": [
      {
        "prompt": "You staged timetable.txt by mistake and want to discard an unstaged edit in fees.txt. Fix both.",
        "hints": [
          "Unstaging keeps edits; discarding removes them.",
          "Use --staged for the first file.",
          "Read the diff before discarding the second."
        ],
        "solution": "git restore --staged timetable.txt keeps its contents; git diff fees.txt then git restore fees.txt discards that edit.",
        "explanation": "One file unstaged safely, the unwanted edit gone."
      }
    ],
    "misconceptions": [
      "Plain git diff hides staged changes; use git diff --staged for those.",
      "Restoring discards unstaged edits permanently; Git cannot undo that.",
      "Revert adds a correcting commit; it does not erase the bad one."
    ],
    "transfer": "In a practice repository, deliberately break a file, commit the breakage, then fix it with git revert. Run git log --oneline and explain the three-commit story aloud: good, broken, reverted. That story is what a teammate would read.",
    "recap": [
      "git log --oneline scans history quickly.",
      "Diffs show removed and added lines.",
      "Restore --staged keeps edits; restore discards.",
      "Revert undoes shared commits honestly."
    ],
    "practice": [
      {
        "prompt": "Which command lists commits one per line?",
        "solution": "git log --oneline."
      },
      {
        "prompt": "What do minus and plus mean in a diff?",
        "solution": "Minus lines were removed, plus lines were added."
      },
      {
        "prompt": "How do you unstage without losing edits?",
        "solution": "git restore --staged plus the file name."
      },
      {
        "prompt": "When should you read git diff --staged?",
        "solution": "Before committing, to confirm the snapshot's contents."
      },
      {
        "prompt": "Why is revert preferred for shared mistakes?",
        "solution": "It adds a correction instead of rewriting shared history."
      },
      {
        "prompt": "What is HEAD?",
        "solution": "The commit you are currently standing on."
      }
    ]
  },
  "git-github-4": {
    "prerequisites": [
      "You can commit and read git log.",
      "You understand HEAD as your current commit."
    ],
    "sections": [
      {
        "heading": "A branch is a label, not a copy",
        "explanation": "Beginners imagine a branch copies the whole project. Instead Git stores commits once and branches are labels pointing at them. Creating a branch is instant because nothing is copied. As you commit on a branch, its label moves forward; other labels stay put. This is why Git encourages branching often, unlike older heavy tools.",
        "code": "git branch add-search\ngit branch",
        "output": "  add-search\n* main",
        "checkpoint": "The star marks the branch you are on."
      },
      {
        "heading": "Switching changes your working files",
        "explanation": "git switch add-search moves HEAD to that branch and updates files to match its snapshot. Files created on the branch appear; files only on main disappear. Uncommitted edits can block switching if they would be overwritten, and Git warns instead of destroying work. Commit or set aside edits before switching when Git complains.",
        "code": "git switch add-search\ngit status",
        "output": "Switched to branch 'add-search'\nnothing to commit, working tree clean",
        "checkpoint": "What happens to a file that exists only on main when you switch away?"
      },
      {
        "heading": "Work on the branch, keep main presentable",
        "explanation": "While you build on a branch, main remains the version you could show a lecturer or deploy. Commit on the branch in small steps as usual. If the idea fails, delete the branch and nothing is lost from main. If it succeeds, branch history shows exactly how the feature was built, which reviewers appreciate.",
        "code": "git switch -c fix-fee-total\ngit commit -m \"Fix fee total rounding\"",
        "output": "New branch created and switched to in one command.",
        "checkpoint": "When is deleting a branch the right outcome?"
      },
      {
        "heading": "Merging brings the work home",
        "explanation": "To merge, switch to the branch receiving the work, usually main, then git merge add-search. If main has not moved since branching, Git slides main forward, a fast-forward. If both lines changed, Git combines them into a merge commit. After merging, delete the finished branch to keep the list tidy.",
        "code": "git switch main\ngit merge add-search",
        "output": "Fast-forward\n timetable.txt | 12 ++++++++++++",
        "checkpoint": "Which branch do you stand on when merging into main?"
      }
    ],
    "workedExamples": [
      {
        "title": "Feature branch from start to finish",
        "prompt": "Add a search page without disturbing main.",
        "reasoning": [
          "Branch from main and switch to it.",
          "Commit the search work in steps.",
          "Switch to main and merge."
        ],
        "solution": "git switch -c add-search, build and commit twice, then git switch main and git merge add-search.",
        "result": "Search joins main only after it works, history intact.",
        "whyItWorks": "Main stayed presentable during the experiment."
      },
      {
        "title": "Spot the mistake: committing on main by accident",
        "prompt": "A student meant to branch but committed the experiment onto main, breaking the site. Spot the mistake and recovery.",
        "reasoning": [
          "git branch shows where you are; check first.",
          "The experiment sits on the presentable line.",
          "Save it on a branch, then revert main."
        ],
        "solution": "Branch at the experimental commit to save it, then revert the bad commit on main so the site works again.",
        "result": "Experiment survives on its branch; main is healthy.",
        "whyItWorks": "Checking the current branch takes one second."
      },
      {
        "title": "Two branches, two features",
        "prompt": "Ada builds search while Bola fixes fees, both from the same main.",
        "reasoning": [
          "Each creates a separate branch.",
          "Their commits do not interfere.",
          "Both merge into main when ready."
        ],
        "solution": "Ada merges add-search on Tuesday; Bola merges fix-fees on Wednesday, and main gains both in order.",
        "result": "Parallel work without either person blocking the other.",
        "whyItWorks": "Branches turn teamwork from taking turns into working at once."
      }
    ],
    "guided": [
      {
        "prompt": "Create branch docs-update, add a line to README on it, then merge into main.",
        "hints": [
          "Create and switch with -c.",
          "Commit on the branch.",
          "Stand on main to merge."
        ],
        "solution": "git switch -c docs-update, edit and commit README, git switch main, git merge docs-update.",
        "explanation": "Main contains the update; the branch can be deleted."
      }
    ],
    "misconceptions": [
      "A branch is not a folder copy; it is a label on commits.",
      "Committing moves only the branch you are on.",
      "Merging does not delete the branch; you delete it when finished."
    ],
    "transfer": "Take any small project and build its next improvement on a branch, even working alone. Keep main runnable, merge only when the improvement works, and delete the branch. Notice how safe experimenting feels when main cannot be harmed.",
    "recap": [
      "Branches are cheap labels on commits.",
      "Switching updates files to that line.",
      "Main stays presentable during experiments.",
      "Merge from the receiving branch, then tidy."
    ],
    "practice": [
      {
        "prompt": "Which command creates and switches in one step?",
        "solution": "git switch -c plus the branch name."
      },
      {
        "prompt": "How do you see your current branch?",
        "solution": "git branch stars it; git status also names it."
      },
      {
        "prompt": "What is a fast-forward merge?",
        "solution": "Main had not moved, so Git slides it to the branch tip."
      },
      {
        "prompt": "Why delete merged branches?",
        "solution": "To keep the list readable; commits remain in main."
      },
      {
        "prompt": "Switch blocked by uncommitted edits: options?",
        "solution": "Commit them or set them aside, then switch."
      },
      {
        "prompt": "Two reasons to branch when working alone?",
        "solution": "Main stays working, and failed ideas delete cleanly."
      }
    ]
  },
  "git-github-5": {
    "prerequisites": [
      "You can create branches and merge.",
      "You can read a diff."
    ],
    "sections": [
      {
        "heading": "Why Git sometimes cannot merge",
        "explanation": "Git merges by comparing both branches with their common ancestor. If only one side changed a region, that change wins automatically. If both sides changed the same lines differently, there is no safe automatic answer: picking either side could silently delete work. Git stops and asks. Small, frequent merges conflict least.",
        "code": "git merge fix-fees",
        "output": "CONFLICT (content): Merge conflict in fees.txt\nAutomatic merge failed; fix conflicts and then commit.",
        "checkpoint": "Is a conflict a sign someone made a mistake?"
      },
      {
        "heading": "Reading the markers",
        "explanation": "Inside the file, Git writes both versions between marker lines. After the opening marker is your current branch's version; after the row of equals signs comes the incoming version; the closing marker names its branch. Replace the whole marked region, markers included, with correct final content, which may combine both sides.",
        "code": "<<<<<<< HEAD\nFee: 45000\n=======\nFee: 47500\n>>>>>>> fix-fees",
        "output": "Two claims on one line, awaiting your decision.",
        "checkpoint": "Which fee is on your current branch here?"
      },
      {
        "heading": "Resolving is editing plus staging",
        "explanation": "Open the file, decide the correct content, delete every marker line, and save. Run the program or read the file to verify it makes sense. Stage with git add to tell Git the conflict is resolved, check git status, and commit to finish the merge. Leftover marker lines are the most common resolution bug.",
        "code": "git add fees.txt\ngit status\ngit commit",
        "output": "All conflicts fixed but you are still merging.",
        "checkpoint": "Why does staging matter after editing?"
      },
      {
        "heading": "Aborting is allowed",
        "explanation": "If a merge is bigger or stranger than expected, git merge --abort returns the project to exactly how it was before the merge. Nothing is lost. Aborting to think, ask a teammate, or merge a smaller piece first is professional, not failure. Panic-committing a half-understood resolution is the real danger.",
        "code": "git merge --abort\ngit status",
        "output": "nothing to commit, working tree clean",
        "checkpoint": "When is aborting the smartest move?"
      }
    ],
    "workedExamples": [
      {
        "title": "Resolving the fee conflict",
        "prompt": "Your branch says Fee: 45000; incoming fix-fees says Fee: 47500, the approved fee. Resolve it.",
        "reasoning": [
          "The approved fee is the incoming value.",
          "Replace the marked region with one line.",
          "Remove markers, stage, commit."
        ],
        "solution": "Edit fees.txt to contain only Fee: 47500 with no markers, git add fees.txt, verify status, then commit the merge.",
        "result": "The approved fee stands and history records the merge.",
        "whyItWorks": "Resolution is a decision recorded cleanly."
      },
      {
        "title": "Spot the mistake: deleting the other side unread",
        "prompt": "A student resolves every conflict by deleting the incoming version unread. Spot the mistake.",
        "reasoning": [
          "The incoming side may hold a real fix.",
          "Deleting unread silently loses teammate work.",
          "Tests may pass while a feature vanishes."
        ],
        "solution": "Read both sides, ask what each change intended, and combine or choose deliberately, checking with the author when unsure.",
        "result": "Both intentions survive, or the choice is informed.",
        "whyItWorks": "Conflicts are communication moments in tool clothing."
      },
      {
        "title": "Combining both changes",
        "prompt": "Your side added a phone line; incoming corrected the address on the next line, but they overlapped. Resolve.",
        "reasoning": [
          "Both changes are wanted.",
          "Final region holds both lines.",
          "All markers must go."
        ],
        "solution": "Rewrite the region with corrected address and new phone line together, stage, and commit.",
        "result": "Both improvements present, no markers.",
        "whyItWorks": "The right answer is often a combination, not a winner."
      }
    ],
    "guided": [
      {
        "prompt": "A conflict shows your heading Welcome and incoming Welcome to Campus Hostels, which is approved. Resolve it.",
        "hints": [
          "Keep the approved text.",
          "Delete markers and the losing line.",
          "Stage and commit."
        ],
        "solution": "Edit the file to keep only the longer heading, git add it, check status, and commit the merge.",
        "explanation": "One clean heading remains; the merge completes."
      }
    ],
    "misconceptions": [
      "A conflict does not mean damage; Git awaits a decision.",
      "Deleting marker lines is part of resolving.",
      "Always choosing your side silently deletes teammates' work."
    ],
    "transfer": "Deliberately create a conflict with a partner or on two branches alone, then resolve it slowly, reading both sides aloud before editing. Afterwards explain each marker to someone else. Teaching it once removes the fear permanently.",
    "recap": [
      "Conflicts mean both sides edited the same lines.",
      "Markers separate your version from incoming.",
      "Edit, remove markers, stage, commit.",
      "git merge --abort safely cancels a merge."
    ],
    "practice": [
      {
        "prompt": "What command cancels a conflicted merge?",
        "solution": "git merge --abort."
      },
      {
        "prompt": "Which marker separates the two versions?",
        "solution": "The row of equals signs."
      },
      {
        "prompt": "Why do small, frequent merges conflict less?",
        "solution": "Branches diverge less, so overlapping edits are rarer."
      },
      {
        "prompt": "How does Git know resolution is done?",
        "solution": "You stage the resolved file, then commit."
      },
      {
        "prompt": "Most common resolution bug?",
        "solution": "Leaving a conflict marker line in the file."
      },
      {
        "prompt": "When ask the other author during a conflict?",
        "solution": "When you cannot tell what their change intended."
      }
    ]
  },
  "git-github-6": {
    "prerequisites": [
      "You can branch and merge locally.",
      "You have, or can create, a GitHub account."
    ],
    "sections": [
      {
        "heading": "Remotes are addresses with nicknames",
        "explanation": "git remote add origin plus a URL tells Git where the shared copy lives. The nickname origin saves typing and is what everyone expects. A repository can have several remotes, such as your fork and the original project, each with its own nickname. Adding a remote moves no commits; it only records the address.",
        "code": "git remote add origin https://github.com/you/campus-notes.git\ngit remote -v",
        "output": "origin  https://github.com/you/campus-notes.git (fetch)\norigin  https://github.com/you/campus-notes.git (push)",
        "checkpoint": "Does adding a remote upload anything?"
      },
      {
        "heading": "Pushing shares your commits",
        "explanation": "git push origin main sends commits the remote lacks. The first push often uses -u to link your local branch with the remote branch, after which plain git push works. Git refuses a push that would overwrite remote commits you do not have, protecting teammates; the fix is to pull first, resolve, then push.",
        "code": "git push -u origin main",
        "output": "Branch 'main' set up to track remote branch 'main' from 'origin'.",
        "checkpoint": "Why might Git refuse your push?"
      },
      {
        "heading": "Pulling brings in teammates' work",
        "explanation": "git pull fetches new remote commits and merges them into your current branch. Pull before starting work and before pushing, so you build on the latest shared state. If both you and a teammate changed the same lines, the pull can conflict, which you now know how to resolve calmly.",
        "code": "git pull",
        "output": "Updating 3f2a1b..9c81de\nFast-forward\n README.md | 2 ++",
        "checkpoint": "When in your day should you pull?"
      },
      {
        "heading": "Cloning starts from an existing project",
        "explanation": "git clone plus a URL downloads a repository with full history and sets origin automatically. This is how you join a team project or study open source. A clone is a complete repository, not a snapshot: log, branch and commit offline immediately, then push when you have permission and connection.",
        "code": "git clone https://github.com/you/campus-notes.git\ncd campus-notes\ngit log --oneline",
        "output": "Full history is present from the first minute.",
        "checkpoint": "How is cloning different from downloading a zip?"
      }
    ],
    "workedExamples": [
      {
        "title": "Publishing campus-notes",
        "prompt": "Your local notes repository should appear on GitHub.",
        "reasoning": [
          "Create an empty GitHub repository, no README.",
          "Add it as origin locally.",
          "Push with -u the first time."
        ],
        "solution": "git remote add origin with the GitHub URL, then git push -u origin main; refresh GitHub to see files and history.",
        "result": "The project is shared; future pushes are one command.",
        "whyItWorks": "An empty remote avoids unrelated-history clashes."
      },
      {
        "title": "Spot the mistake: force pushing over a teammate",
        "prompt": "Your push is rejected because a teammate pushed first. Someone suggests git push --force. Spot the mistake.",
        "reasoning": [
          "Rejection means the remote has commits you lack.",
          "Force overwrites those commits for everyone.",
          "Teammate work could vanish from shared history."
        ],
        "solution": "Pull first, resolve any conflict, test, then push normally so both lines of work survive.",
        "result": "Both sets of commits end up in shared history.",
        "whyItWorks": "A rejected push protects the team; do not smash it."
      },
      {
        "title": "Joining a team project",
        "prompt": "You are given the class project repository URL. Get a working copy.",
        "reasoning": [
          "Clone the URL.",
          "Enter the folder; check status and log.",
          "Pull to confirm you are current."
        ],
        "solution": "git clone the URL, cd into it, git status shows a clean tree on main, git log --oneline shows team history.",
        "result": "Full project and history, ready to branch.",
        "whyItWorks": "Cloning gives everything Git knows, not just today's files."
      }
    ],
    "guided": [
      {
        "prompt": "Your push is rejected: the remote contains work you do not have. Recover properly.",
        "hints": [
          "Pull to receive remote commits.",
          "Resolve conflicts and test.",
          "Push again normally."
        ],
        "solution": "git pull, fix conflicts if any, run the project, then git push; it succeeds because histories are joined.",
        "explanation": "Your work and your teammate's coexist on GitHub."
      }
    ],
    "misconceptions": [
      "Committing shares nothing; only pushing sends commits to GitHub.",
      "Origin is a nickname, not a special server or branch.",
      "Force pushing shared branches can erase teammates' commits."
    ],
    "transfer": "Publish one real project to GitHub and send the link to a friend. Ask them to clone it and tell you the latest commit message. If they can, your sharing workflow works end to end, the foundation of every team job.",
    "recap": [
      "A remote is a nicknamed address; origin is standard.",
      "Push shares commits; pull receives and merges.",
      "Clone copies full history and sets origin.",
      "Rejected pushes mean pull first, never force."
    ],
    "practice": [
      {
        "prompt": "What does -u do on first push?",
        "solution": "Links local and remote branches so later pushes need no arguments."
      },
      {
        "prompt": "Why pull before starting work?",
        "solution": "To build on the latest shared state and avoid conflicts."
      },
      {
        "prompt": "How do you list remotes and URLs?",
        "solution": "git remote -v."
      },
      {
        "prompt": "A teammate pushed while you worked offline. Your push?",
        "solution": "Rejected until you pull and merge their commits."
      },
      {
        "prompt": "What does a clone contain that a zip does not?",
        "solution": "Full commit history and a configured origin."
      },
      {
        "prompt": "Is GitHub the only possible remote host?",
        "solution": "No; GitLab, Bitbucket and self-hosted servers work alike."
      }
    ]
  },
  "git-github-7": {
    "prerequisites": [
      "You can push branches to GitHub.",
      "You can read a diff and resolve conflicts."
    ],
    "sections": [
      {
        "heading": "Branch, push, then propose",
        "explanation": "The workflow starts locally: branch from main, commit small steps, push the branch. GitHub then offers a pull request comparing your branch with main. The PR page shows every commit and the full diff, so reviewers see exactly what would change. Small PRs get reviewed faster and more carefully than giant ones.",
        "code": "git switch -c add-search\ngit push -u origin add-search",
        "output": "GitHub replies with a link to open a pull request.",
        "checkpoint": "Why do small pull requests get better reviews?"
      },
      {
        "heading": "Write a description reviewers can use",
        "explanation": "A good PR description answers three questions: what changed, why, and how it was tested. Link the issue it fixes. Screenshots help for visual changes. Reviewers should not guess intent from the diff alone, and future readers use the description to understand why the code looks this way.",
        "code": "Title: Add hostel search by name\nWhy: students asked to find hostels quickly\nTested: three names searched, empty input shows a hint",
        "output": "A reviewer can start in seconds.",
        "checkpoint": "Which of the three questions do beginners skip most?"
      },
      {
        "heading": "Review comments are a conversation",
        "explanation": "Reviewers comment on lines, suggest changes, or approve. Reply to each comment: fix it, or explain respectfully why the approach stands. Push fixes to the same branch and the PR updates. Discuss the code, assume good intent, and thank reviewers. Never take comments personally and never write them personally.",
        "code": "Comment on line 12: What happens when the search box is empty?\nReply: Good catch, added a hint and a test.",
        "output": "Concern, fix and thanks are all recorded.",
        "checkpoint": "How do you respond to a comment you disagree with?"
      },
      {
        "heading": "Merge, then clean up",
        "explanation": "Once approved and checks pass, merge the PR on GitHub. Delete the branch locally and on GitHub, and pull the updated main. If main moved while you worked and conflicts appear, update your branch by merging main into it, resolve, and push again before merging.",
        "code": "git switch main\ngit pull\ngit branch -d add-search",
        "output": "Local main matches GitHub; branch list is tidy.",
        "checkpoint": "Why pull main after merging your own PR?"
      }
    ],
    "workedExamples": [
      {
        "title": "A complete small PR",
        "prompt": "Add a timetable page through the full review workflow.",
        "reasoning": [
          "Branch, commit, push.",
          "Open PR with what, why, testing.",
          "Address comments, approval, merge, tidy."
        ],
        "solution": "Push add-timetable, open the PR describing the page and your manual test, fix the comment about a wrong time, then merge and delete the branch.",
        "result": "The feature lands with a reviewed, explained history.",
        "whyItWorks": "Each step leaves evidence the team can trust."
      },
      {
        "title": "Spot the mistake: the giant silent PR",
        "prompt": "One PR holds 40 files, no description, titled updates. Spot the mistake.",
        "reasoning": [
          "Reviewers cannot understand 40 files at once.",
          "No description means intent must be guessed.",
          "Bugs hide easily in huge diffs."
        ],
        "solution": "Split into small PRs, each with title, why and testing notes, so reviewers can actually check them.",
        "result": "Each small PR gets a real review within a day.",
        "whyItWorks": "Review quality depends on PR size."
      },
      {
        "title": "Reviewing kindly and firmly",
        "prompt": "A teammate's PR stores passwords in plain text. Write the review.",
        "reasoning": [
          "Comment on the exact line.",
          "Explain the risk plainly.",
          "Suggest the safer approach."
        ],
        "solution": "Comment: This saves passwords as plain text, so anyone reading the database sees them. Please store a hash instead; I can pair on it if useful.",
        "result": "Risk clear, fix named, help offered.",
        "whyItWorks": "Firm about code, kind to the person."
      }
    ],
    "guided": [
      {
        "prompt": "A PR comment asks why 20 results per page. You tested 10 and 20; 20 felt faster. Respond and finish.",
        "hints": [
          "Reply with reasoning and test.",
          "No code change if the choice stands.",
          "Wait for approval before merging."
        ],
        "solution": "Reply explaining the comparison, thank the reviewer, and merge once they approve; the reasoning is recorded for future readers.",
        "explanation": "The PR merges with its decision documented."
      }
    ],
    "misconceptions": [
      "A pull request proposes a merge; it is not a download request.",
      "Pushing more commits updates the open PR; do not open a second.",
      "Approval judges the change's safety, not the author's popularity."
    ],
    "transfer": "Review a classmate's pull request this week, even on a tiny project. Leave one specific, kind, useful comment, and ask them to review yours. That exchange, repeated, is how professional teams keep quality high.",
    "recap": [
      "Branch, push, propose, review, merge, tidy.",
      "Descriptions state what, why and testing.",
      "Comments target lines and explain concerns.",
      "Fixes pushed to the branch update the PR."
    ],
    "practice": [
      {
        "prompt": "What three things belong in a PR description?",
        "solution": "What changed, why, and how it was tested."
      },
      {
        "prompt": "How do you update an open PR after feedback?",
        "solution": "Push new commits to the same branch."
      },
      {
        "prompt": "Why protect main with required reviews?",
        "solution": "Nothing reaches the shared line without a second pair of eyes."
      },
      {
        "prompt": "After merging your PR, what next?",
        "solution": "Delete the branch and pull updated main."
      },
      {
        "prompt": "Write a kind, firm comment about a missing error check.",
        "solution": "If input is empty this crashes; please add a check, happy to help test."
      },
      {
        "prompt": "Why are small PRs reviewed better?",
        "solution": "Reviewers can hold the whole change in mind."
      }
    ]
  },
  "git-github-8": {
    "prerequisites": [
      "You can open pull requests.",
      "You have a repository on GitHub."
    ],
    "sections": [
      {
        "heading": "An issue is a work item with a conversation",
        "explanation": "Open an issue per bug, feature or question. A good bug report states what you expected, what happened, and steps to reproduce, with screenshots if visual. A good feature issue states the problem first, not only the solution. Discussion stays on the issue, attached to the work instead of scattering across chats.",
        "code": "Title: Fee page shows 2025 prices\nExpected: 2026 fees\nActual: old table\nSteps: open Fees, read first row",
        "output": "A teammate can reproduce the bug in a minute.",
        "checkpoint": "Why do reproduction steps matter so much?"
      },
      {
        "heading": "Labels, assignees and milestones organise",
        "explanation": "Labels such as bug, enhancement and good first issue let anyone filter the list. An assignee says who owns the work, preventing two people silently doing the same task. Milestones group issues toward a goal with a date, like Demo day, showing progress as issues close. Keep the label set small or nobody uses it consistently.",
        "code": "Labels: bug, enhancement, documentation\nMilestone: Demo day, 6 issues, 4 closed",
        "output": "Anyone can see what remains before the demo.",
        "checkpoint": "What problem does an assignee prevent?"
      },
      {
        "heading": "Boards show flow, not just lists",
        "explanation": "A project board places issues as cards in columns such as To do, In progress, In review and Done. Moving a card publicly signals state, so meetings become short. Limiting cards in progress exposes stuck work early. Boards suit teams; a solo student still benefits from seeing the week at a glance.",
        "code": "To do: 5   In progress: 2   In review: 1   Done: 9",
        "output": "Work in progress is small and visible.",
        "checkpoint": "Why limit cards in progress?"
      },
      {
        "heading": "Link code to issues",
        "explanation": "Reference issue numbers in commits and pull requests, and use closing keywords such as Fixes #12 so merging closes the issue. Issue and PR then link to each other, forming a trail from report to fix. Months later, when someone asks why code changed, the trail answers without archaeology.",
        "code": "PR description: Fixes #12 by loading the 2026 fee table.",
        "output": "Issue 12 closes itself when the PR merges.",
        "checkpoint": "What trail does linking create?"
      }
    ],
    "workedExamples": [
      {
        "title": "From bug report to closed issue",
        "prompt": "The fee page shows old prices. Carry it through the full flow.",
        "reasoning": [
          "Open an issue with reproduction steps.",
          "Label bug, assign yourself, branch.",
          "PR says Fixes the number and merges."
        ],
        "solution": "Issue #12 is opened and labelled, branch fix-fees carries the change, the PR includes Fixes #12, and merging closes the issue.",
        "result": "Report, discussion, fix and closure form one trail.",
        "whyItWorks": "The system remembers so people do not have to."
      },
      {
        "title": "Spot the mistake: the chat-only bug",
        "prompt": "A bug is reported in a WhatsApp group, fixed by someone, never written elsewhere. Spot the mistake.",
        "reasoning": [
          "Chat scrolls away, unsearchable for the team.",
          "Nobody knows if it was fixed, or by whom.",
          "The same bug returns next month."
        ],
        "solution": "Open an issue from the chat report, then link the fixing PR so the record lives with the code.",
        "result": "The bug gains a permanent, findable record.",
        "whyItWorks": "Work tracked only in chat is work the project forgets."
      },
      {
        "title": "Planning demo day with a milestone",
        "prompt": "Your team demos in two weeks with eight features wanted. Organise the work.",
        "reasoning": [
          "Open an issue per feature.",
          "Group them in a Demo day milestone.",
          "Watch the closed count as progress."
        ],
        "solution": "Eight issues enter the milestone; by week two six are closed, so the team cuts the last two calmly instead of panicking.",
        "result": "The milestone makes scope decisions evidence-based.",
        "whyItWorks": "Visible progress turns deadline fear into planning."
      }
    ],
    "guided": [
      {
        "prompt": "Turn this vague report into a good issue: the app is broken sometimes.",
        "hints": [
          "Name the page and behaviour.",
          "Add expected versus actual.",
          "Add reproduction steps."
        ],
        "solution": "Title: Search crashes on empty input. Expected: a hint message. Actual: blank page. Steps: open Search, press Go with an empty box.",
        "explanation": "A teammate can reproduce and fix it unaided."
      }
    ],
    "misconceptions": [
      "Issues track work; never store secrets or private data in them.",
      "A board shows state; it does not replace discussion.",
      "Closing keywords work when the PR merges into the default branch."
    ],
    "transfer": "Move one real project's to-do list into GitHub issues with labels and a small board, even working alone. Work from the board for a week and notice how much clearer your next step becomes when written as an issue.",
    "recap": [
      "Issues track bugs, features and questions.",
      "Labels, assignees and milestones organise work.",
      "Boards visualise flow across stages.",
      "Fixes #n links merges to issues."
    ],
    "practice": [
      {
        "prompt": "What three parts make a good bug report?",
        "solution": "Expected behaviour, actual behaviour, reproduction steps."
      },
      {
        "prompt": "What is a milestone for?",
        "solution": "Grouping issues toward a goal and showing progress."
      },
      {
        "prompt": "Which keyword closes an issue from a PR?",
        "solution": "Fixes, Closes or Resolves plus the number."
      },
      {
        "prompt": "Why keep the label set small?",
        "solution": "Consistent use beats a long list applied unevenly."
      },
      {
        "prompt": "What does moving a board card communicate?",
        "solution": "The work changed stage, visible to the team."
      },
      {
        "prompt": "Why not track bugs only in chat?",
        "solution": "Chat is unsearchable and disconnected from fixing code."
      }
    ]
  },
  "git-github-9": {
    "prerequisites": [
      "You can push to GitHub.",
      "You understand commits and branches."
    ],
    "sections": [
      {
        "heading": "Tags mark versions permanently",
        "explanation": "Unlike branches, tags do not move. git tag v1.0.0 labels the current commit; annotated tags also store a message, author and date, and are preferred for releases. Tags are local until pushed, so push them explicitly. Deleting or moving a published tag breaks trust, because users may already have that version.",
        "code": "git tag -a v1.0.0 -m \"First usable release\"\ngit push origin v1.0.0",
        "output": "The version point is named and shared.",
        "checkpoint": "How does a tag differ from a branch?"
      },
      {
        "heading": "Version numbers make a promise",
        "explanation": "Semantic versioning writes versions as major.minor.patch. Raise major when changes break existing users, minor when features are added compatibly, and patch for bug fixes. Users judge update risk from the number alone. Starting below 1.0.0 signals rapid change, which is honest for student projects.",
        "code": "v1.0.0 first stable\nv1.1.0 adds search\nv1.1.1 fixes search crash\nv2.0.0 redesign breaks old data",
        "output": "Each number tells users what to expect.",
        "checkpoint": "Which number rises for a bug fix?"
      },
      {
        "heading": "Releases package the moment",
        "explanation": "A GitHub release attaches notes and optional downloadable files to a tag, giving users one page per version. Write release notes for users: highlights first, then fixes, then thanks to contributors. Link included issues and pull requests. A release page is often the first thing a new user or employer reads.",
        "code": "Release v1.1.0: Hostel search is here\n- Search by name or area\n- Fixed fee table prices",
        "output": "Users see value before detail.",
        "checkpoint": "Why put highlights before fixes in release notes?"
      },
      {
        "heading": "Changelogs keep the long memory",
        "explanation": "A CHANGELOG.md lists versions newest first, grouped into Added, Changed and Fixed. Keep an Unreleased section at the top and add entries as you merge work, so release day is assembly, not archaeology. Write entries for users, not raw commit messages: Fixed fee table showing old prices beats fix stuff.",
        "code": "## Unreleased\n### Fixed\n- Fee table now shows 2026 prices",
        "output": "The next release notes are already drafted.",
        "checkpoint": "Why maintain an Unreleased section?"
      }
    ],
    "workedExamples": [
      {
        "title": "Shipping version 1.0.0",
        "prompt": "The hostel app is ready for classmates. Release it properly.",
        "reasoning": [
          "Confirm main is tested and green.",
          "Tag annotated and push the tag.",
          "Publish notes; update the changelog."
        ],
        "solution": "git tag -a v1.0.0, push the tag, write GitHub release notes with highlights, and move Unreleased entries under a v1.0.0 heading.",
        "result": "Users have a named, described version to trust.",
        "whyItWorks": "A release is communication, not just a label."
      },
      {
        "title": "Spot the mistake: moving a published tag",
        "prompt": "A bug is found in v1.0.0, so a student re-tags the fixed commit as v1.0.0. Spot the mistake.",
        "reasoning": [
          "Two code states now share one version name.",
          "Users cannot tell which v1.0.0 they have.",
          "Bug reports become uninterpretable."
        ],
        "solution": "Leave v1.0.0 alone, fix on main, and release v1.0.1 with a changelog entry explaining the fix.",
        "result": "Every version name means exactly one code state.",
        "whyItWorks": "Version names are promises; never reuse them."
      },
      {
        "title": "Choosing the next version number",
        "prompt": "Since v1.2.3 you added search and fixed a crash, no breaking changes. Pick the version.",
        "reasoning": [
          "Features added means minor rises.",
          "Patch resets to zero.",
          "Major stays without breaking changes."
        ],
        "solution": "The next release is v1.3.0, notes listing the search feature and the crash fix.",
        "result": "Users know updating is safe and worthwhile.",
        "whyItWorks": "The number itself communicates risk and value."
      }
    ],
    "guided": [
      {
        "prompt": "Your Unreleased section has two fixes and one feature. Prepare the v0.2.0 release steps.",
        "hints": [
          "Feature means minor rises from 0.1.0.",
          "Tag main and push the tag.",
          "Move entries under the new heading."
        ],
        "solution": "Tag v0.2.0 annotated, push it, publish release notes from the entries, and date the changelog section.",
        "explanation": "Version 0.2.0 is named, described and recorded."
      }
    ],
    "misconceptions": [
      "Tags do not move like branches; they mark fixed points.",
      "A changelog is written for users, not copied from commits.",
      "Reusing a version number for different code destroys trust."
    ],
    "transfer": "Release one project properly: tag it, write user-focused notes, and start its changelog. Share the release page instead of a zip file next time someone asks for your work, and notice how much more professional the same code looks.",
    "recap": [
      "Tags permanently label version commits.",
      "Major, minor, patch signal change risk.",
      "Releases package notes for users.",
      "Changelogs record Added, Changed, Fixed."
    ],
    "practice": [
      {
        "prompt": "Which tag type stores a message and author?",
        "solution": "An annotated tag, created with git tag -a."
      },
      {
        "prompt": "From v2.0.0, a compatible feature release becomes what?",
        "solution": "v2.1.0; minor rises, patch resets."
      },
      {
        "prompt": "Why push tags explicitly?",
        "solution": "Tags stay local until pushed."
      },
      {
        "prompt": "What three groups organise changelog entries?",
        "solution": "Added, Changed and Fixed."
      },
      {
        "prompt": "A breaking redesign after v1.4.2 becomes which version?",
        "solution": "v2.0.0; major rises for breaking changes."
      },
      {
        "prompt": "Why write release notes for users?",
        "solution": "Users decide updates from visible value and risk."
      }
    ]
  },
  "git-github-10": {
    "prerequisites": [
      "You have used branches, PRs and issues.",
      "You have at least one project on GitHub."
    ],
    "sections": [
      {
        "heading": "The daily habits of a good collaborator",
        "explanation": "Pull before you start, branch for each change, commit small with why messages, push and open a PR early, and respond to reviews promptly. Never commit secrets, never force-push shared branches, and never merge your own PR without required review. These habits are boring, and that is the point: predictable teammates are trusted teammates.",
        "code": "pull, branch, commit, push, PR, review, merge, tidy",
        "output": "The same rhythm, every change, every teammate.",
        "checkpoint": "Which habit would have prevented your last Git problem?"
      },
      {
        "heading": "README files are your shop window",
        "explanation": "A README opens with what the project does and who it helps, shows a screenshot or example output, gives exact setup and run steps, and notes what you learned or what comes next. Test the setup steps as a stranger. Employers judge the README before the code, because it proves you can communicate.",
        "code": "# Hostel Finder\nFind student hostels near campus by price and area.\n## Run it\nOpen index.html, or visit the live link.",
        "output": "A stranger understands the project in ten seconds.",
        "checkpoint": "What would a stranger need that your README lacks?"
      },
      {
        "heading": "A profile that shows real work",
        "explanation": "Pin your best three to six repositories, keep commit messages meaningful, release versions, and contribute visibly: issues, reviews and small fixes to other projects count. A steady graph of small honest commits beats a frantic burst before an application. Never fake activity; employers read the actual repositories, and empty noise is obvious.",
        "code": "Pinned: hostel-finder, campus-notes, fee-calculator\nEach with README, screenshot and a release",
        "output": "The profile tells a story of growing skill.",
        "checkpoint": "Which project deserves pinning first, and why?"
      },
      {
        "heading": "Joining other people's projects",
        "explanation": "Open source contribution starts with reading the README and contribution guide, picking a good first issue, and commenting before coding so maintainers can guide you. Fork, branch, make the smallest useful change, and open a PR linking the issue. Accept review gracefully; maintainers are volunteers. One merged small fix teaches more than ten solo tutorials.",
        "code": "Comment on issue: May I take this? I plan to fix the empty search case.",
        "output": "Permission and plan come before code.",
        "checkpoint": "Why comment before coding on someone else's project?"
      }
    ],
    "workedExamples": [
      {
        "title": "Polishing a project for employers",
        "prompt": "Your fee calculator works but its repository is bare. Make it portfolio-ready.",
        "reasoning": [
          "Write README: purpose, example, run steps.",
          "Add a screenshot and tag v1.0.0.",
          "Pin it on your profile."
        ],
        "solution": "The repository gains a clear README, a release and a pinned place; an employer can run it in two minutes and see your process.",
        "result": "The same code now proves communication and care.",
        "whyItWorks": "Presentation is part of engineering, not decoration."
      },
      {
        "title": "Spot the mistake: the silent rewrite",
        "prompt": "A student fixes a teammate's branch by force-pushing a rewrite without telling them. Spot the mistake.",
        "reasoning": [
          "The teammate's commits vanished from the branch.",
          "Their local copy now conflicts with the remote.",
          "Trust is damaged even if code improved."
        ],
        "solution": "Comment on the PR with the concern, suggest the fix, and let the author push it, or pair openly.",
        "result": "The fix lands with authorship and trust intact.",
        "whyItWorks": "How a change lands matters as much as the change."
      },
      {
        "title": "First open source contribution",
        "prompt": "You found a typo in a documentation project you use. Contribute the fix.",
        "reasoning": [
          "Read the contribution guide.",
          "Fork, branch, fix the typo.",
          "Open a PR describing the issue."
        ],
        "solution": "The one-line PR is reviewed and merged, and your profile shows a real contribution to a real project.",
        "result": "Small, correct and polite beats ambitious and messy.",
        "whyItWorks": "Maintainers remember contributors who follow process."
      }
    ],
    "guided": [
      {
        "prompt": "Write the opening of a README for a timetable app for 100 level students.",
        "hints": [
          "First line: what it does, for whom.",
          "Then how to run or open it.",
          "Then one example of what it shows."
        ],
        "solution": "Timetable App shows 100 level lecture times by day, with room numbers. Open index.html in a browser; no install needed. Example: Monday shows Mathematics at 8am in LT2.",
        "explanation": "Purpose, audience and first step are instant."
      }
    ],
    "misconceptions": [
      "A green graph with empty repositories impresses nobody who clicks.",
      "Force-pushing shared branches is a trust issue, not just technical.",
      "Review comments criticise code to protect people, including future you."
    ],
    "transfer": "Choose your best project and spend one hour making it portfolio-ready: README, screenshot, release, pinned. Send the profile link to a friend and ask what they think you are good at. Their answer is your current professional story; adjust until it matches the truth.",
    "recap": [
      "Pull, branch, small commits, PR, kind review.",
      "READMEs open with purpose and run steps.",
      "Pin real projects with releases and screenshots.",
      "Contribute small, politely, by the guide."
    ],
    "practice": [
      {
        "prompt": "Name the daily collaboration rhythm in order.",
        "solution": "Pull, branch, commit, push, pull request, review, merge, tidy."
      },
      {
        "prompt": "What four things belong in a strong README?",
        "solution": "Purpose, example or screenshot, run steps, lessons or next steps."
      },
      {
        "prompt": "Why never fake contribution activity?",
        "solution": "Employers open repositories; empty noise is obvious."
      },
      {
        "prompt": "First step before coding on an open source issue?",
        "solution": "Read the guide and comment to claim and discuss it."
      },
      {
        "prompt": "How many repositories should you pin?",
        "solution": "Your best three to six, each polished."
      },
      {
        "prompt": "What makes a teammate predictable and trusted?",
        "solution": "Small clear commits, early PRs, prompt kind reviews."
      }
    ]
  }
};
