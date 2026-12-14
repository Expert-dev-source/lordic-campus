import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const PROBLEM_EXPERT_LESSONS: AcademicLesson[] = [
  {
    id: "problem-solving-13",
    courseId: "problem-solving",
    module: 13,
    title: "Expert: decomposition, patterns and constraints",
    outcome: "Restate any problem as inputs, outputs, rules and edge cases, split it into tiny tested steps, and let the constraints choose the pattern before you code.",
    minutes: 55,
    lesson: "Expert solving starts before code. Restate the problem in your own words, name the input type and size, the exact output, and what must happen for empty, duplicate, negative and invalid data. Then decompose: clean the data, do the core job, format the answer. Each piece gets one job and one small test. Finally read the constraints like a budget: n up to 100 forgives nested loops, n up to 100000 usually demands O(n log n) or O(n). Match signals to patterns: sorted pairs suggest two pointers, repeated lookups suggest a hash map, contiguous chunks suggest a sliding window.",
    example: "Scores [72, '80', 45, 101, 50, -3, 88] with pass mark 50: cleaning keeps [72, 45, 50, 88], so 3 of 4 valid scores pass and the rate is 75.0 percent. The string '80' is rejected, not silently converted.",
    task: "Take one problem you solved before. Write its contract (input, output, invalid data, empty data), split it into three named steps, and state which pattern the constraints allow.",
    questions: [
      {
        prompt: "n can be 200000 and the time limit is tight. Which plan is safest?",
        options: ["Nested loops over all pairs, O(n squared)", "One pass with a hash map, O(n)", "Recursion over every subset, O(2 to the n)"],
        answer: 1,
        why: "All pairs at n = 200000 is about 40 billion checks. One pass is about 200000 steps."
      },
      {
        prompt: "What is the first expert move on a new problem?",
        options: ["Pick a clever pattern immediately", "Restate inputs, outputs, rules and edge cases", "Write the full solution, then test"],
        answer: 1,
        why: "A clear contract prevents solving the wrong problem and exposes hidden cases early."
      },
      {
        prompt: "The input is sorted and you need two numbers that add to a target. First pattern to try?",
        options: ["Two pointers from both ends", "Breadth-first search", "Memoised recursion"],
        answer: 0,
        why: "Sorted order lets each comparison discard one end safely, giving O(n)."
      }
    ],
    terms: ["Decomposition", "Constraint", "Edge case", "Pattern", "Contract"]
  },
  {
    id: "problem-solving-14",
    courseId: "problem-solving",
    module: 14,
    title: "Expert: brute force to optimised, and complexity",
    outcome: "Always write a correct brute force first, count its operations with Big O, then remove repeated work until the constraints fit.",
    minutes: 55,
    lesson: "Brute force is not failure; it is your correct reference and your test oracle. Count how its work grows: one loop over n items is O(n), a loop inside a loop over pairs is O(n squared), halving each step is O(log n), sorting is O(n log n). Then hunt repeated work: recomputed sums, rescanned minimums, repeated lookups. Replace each with remembered state, a pointer, or a hash structure. Optimise only after brute force passes small tests, and keep comparing both answers on random small inputs.",
    example: "Prices [7, 1, 5, 3, 6, 4], best rise buying before selling: brute force checks 15 pairs and finds 5 (buy at 1, sell at 6). One pass tracking the lowest price so far also finds 5 in 5 steps.",
    task: "Pick a nested-loop solution you own. Count its operations for n = 10, 100 and 1000, then rewrite it with remembered state and compare outputs on five small cases.",
    questions: [
      {
        prompt: "A double loop checks every pair in n = 1000 items. About how many checks?",
        options: ["About 1000", "About 500000", "About 1000000000"],
        answer: 1,
        why: "Pairs are n(n-1)/2 = 1000 x 999 / 2 = 499500, roughly half a million."
      },
      {
        prompt: "Why write brute force before optimising?",
        options: ["It is always fast enough", "It gives a correct reference to test the fast version against", "Interviewers dislike fast code"],
        answer: 1,
        why: "A slow correct version is an oracle: any disagreement exposes a bug in the clever version."
      },
      {
        prompt: "Which grows slowest as n becomes huge?",
        options: ["O(n squared)", "O(n log n)", "O(2 to the n)"],
        answer: 1,
        why: "n log n stays close to linear; the other two explode."
      }
    ],
    terms: ["Brute force", "Big O", "Time complexity", "Space complexity", "Oracle"]
  },
  {
    id: "problem-solving-15",
    courseId: "problem-solving",
    module: 15,
    title: "Expert: two pointers and sliding window",
    outcome: "Use two pointers on sorted data and a sliding window on contiguous chunks, tracing every move so no element is skipped or double counted.",
    minutes: 60,
    lesson: "Two pointers works when moving one end predictably changes the answer: on sorted data, if the pair sum is too small, only moving the left pointer up can help; if too big, move the right pointer down. Each pointer moves at most n times, so the scan is O(n). A sliding window keeps a contiguous chunk and updates it by adding the entering value and subtracting the leaving value, instead of resumming the whole chunk. Fixed windows suit 'best k in a row'; variable windows grow and shrink to satisfy a condition such as 'no repeated character'.",
    example: "Sorted [1, 3, 4, 6, 8, 11], target 10: 1+11=12 too big, 1+8=9 too small, 3+8=11 too big, 3+6=9 too small, 4+6=10 found at indexes 2 and 3. Window [2, 1, 5, 1, 3, 2] with k = 3 gives sums 8, 7, 9, 6, so the best is 9.",
    task: "Trace pair search on [2, 5, 6, 9, 13] for target 15 by hand, writing left, right and sum each step, then code it and compare.",
    questions: [
      {
        prompt: "Sorted pair sum is smaller than the target. Which pointer moves?",
        options: ["Right pointer moves down", "Left pointer moves up", "Both move"],
        answer: 1,
        why: "Only a bigger left value can raise the sum; the right value is already the largest available."
      },
      {
        prompt: "A fixed window of size k slides one step. The new sum is:",
        options: ["Old sum plus entering value minus leaving value", "Old sum plus entering value", "Resum everything, always"],
        answer: 0,
        why: "Adding the entrant and removing the leaver keeps the sum exact in O(1) per slide."
      },
      {
        prompt: "Two pointers pair search needs the data to be:",
        options: ["Sorted", "All positive", "Free of duplicates"],
        answer: 0,
        why: "Without sorted order, discarding an end can discard the answer."
      }
    ],
    terms: ["Two pointers", "Sliding window", "Contiguous", "Invariant"]
  },
  {
    id: "problem-solving-16",
    courseId: "problem-solving",
    module: 16,
    title: "Expert: hash maps, sets and frequency counting",
    outcome: "Trade a little memory for O(1) average lookups: count frequencies, remember what you have seen, and answer pair and duplicate questions in one pass.",
    minutes: 55,
    lesson: "A hash map stores key to value pairs and finds a key in O(1) average time; a set stores keys only and answers 'have I seen this' just as fast. That turns rescanning into remembering. Frequency counting is one pass: read a value, add one to its count. Two-sum becomes: for each x, ask whether target minus x was already seen, then store x. Order matters: check before storing, or an element can pair with itself. In Python use dict and set; in JavaScript use Map and Set, not plain objects, so keys keep their type.",
    example: "Two-sum [2, 7, 11, 15], target 9: store 2 at index 0; next x = 7 needs 2, which is seen, so the answer is indexes [0, 1]. Frequency of 'banana' is b:1, a:3, n:2, so the first unique letter is b.",
    task: "Count word frequencies in one sentence with a Python dict and a JavaScript Map. Print both and confirm the counts match.",
    questions: [
      {
        prompt: "In two-sum, why check the map before storing the current value?",
        options: ["To save memory", "So an element cannot pair with itself", "Maps require sorted keys"],
        answer: 1,
        why: "Storing first lets x match its own complement when target equals 2x, using one element twice."
      },
      {
        prompt: "You only need to know whether a value appeared before. Best structure?",
        options: ["Set", "Sorted list rescanned each time", "Nested loop"],
        answer: 0,
        why: "A set answers membership in O(1) average time with no values to maintain."
      },
      {
        prompt: "Python counts.get(ch, 0) + 1 is safer than counts[ch] + 1 because:",
        options: ["It is shorter", "A missing key returns 0 instead of raising KeyError", "It sorts the keys"],
        answer: 1,
        why: "First sight of a key has no entry yet; get with a default handles that case."
      }
    ],
    terms: ["Hash map", "Set", "Frequency", "Complement", "Average O(1)"]
  },
  {
    id: "problem-solving-17",
    courseId: "problem-solving",
    module: 17,
    title: "Expert: stacks, queues, trees and graphs with BFS and DFS",
    outcome: "Pick the right container for the job: stack for last-in-first-out nesting, queue for level order, DFS to go deep, BFS for shortest hops, always marking visited.",
    minutes: 60,
    lesson: "A stack pushes and pops at one end, so the last opened bracket must close first; that is why stacks validate nesting and undo history. A queue takes from the front, so items are processed in arrival order; breadth-first search uses a queue and therefore finds shortest paths in unweighted graphs, level by level. Depth-first search dives along one branch before backtracking, suiting tree traversals and exploring every route. Graphs may contain cycles, so mark each node visited when you enqueue or enter it, never when you finish it, or nodes get queued twice.",
    example: "Graph A: B, C; B: A, D; C: A, D; D: B, C, E; E: D. BFS from A visits A, B, C, D, E level by level. DFS from A visits A, B, D, C, E by diving deep first. Brackets ([{}]) are valid; ([)] is not, because ) tries to close [.",
    task: "Draw a graph of five rooms with doors between them. Write the BFS and DFS visit orders from one room by hand, then code both and compare.",
    questions: [
      {
        prompt: "Shortest path in hops on an unweighted graph calls for:",
        options: ["DFS", "BFS with a queue", "A stack of brackets"],
        answer: 1,
        why: "BFS expands level by level, so the first time it reaches a node is by the fewest hops."
      },
      {
        prompt: "When should a graph node be marked visited in BFS?",
        options: ["When it is removed from the queue", "When it is added to the queue", "Never, cycles are harmless"],
        answer: 1,
        why: "Marking on enqueue stops two neighbours queueing the same node twice."
      },
      {
        prompt: "Validating nested brackets needs a stack because:",
        options: ["Brackets are sorted", "The last opened bracket must close first", "Queues are too slow"],
        answer: 1,
        why: "Nesting is last-in-first-out, which is exactly stack behaviour."
      }
    ],
    terms: ["Stack", "Queue", "BFS", "DFS", "Visited", "Traversal"]
  },
  {
    id: "problem-solving-18",
    courseId: "problem-solving",
    module: 18,
    title: "Expert: dynamic programming intro, debugging method and interview drills",
    outcome: "Spot overlapping subproblems and memoise them, debug by shrinking and hypothesising instead of guessing, and communicate your thinking under time pressure.",
    minutes: 60,
    lesson: "Dynamic programming applies when a problem splits into smaller copies of itself and those copies overlap: naive fib(10) makes 177 calls recomputing the same values, while memoisation stores each answer once and needs only 11. State what dp[x] means in one sentence before coding. Debugging is a method, not luck: reproduce the failure, shrink the input, state one hypothesis, test it with a print or trace, fix the cause, then add a regression test. In interviews, narrate the same loop out loud: restate, clarify, brute force, optimise, code, test edge cases. Timed drills build that narration into habit.",
    example: "Climbing stairs taking 1 or 2 steps: ways(0)=1, ways(1)=1, ways(2)=2, ways(3)=3, ways(4)=5, ways(5)=8, because each total adds the previous two. A buggy average sum(a)/(len(a)-1) gives 30.0 for [10, 20, 30]; the correct divisor len(a) gives 20.0.",
    task: "Run one 25 minute drill: 3 minutes restate and clarify, 5 brute force, 10 code the optimised version, 5 test edge cases, 2 state complexity. Record where time leaked.",
    questions: [
      {
        prompt: "Memoisation helps most when subproblems:",
        options: ["Never repeat", "Overlap and repeat", "Are all different sizes"],
        answer: 1,
        why: "Storing answers only pays when the same subproblem is asked again."
      },
      {
        prompt: "First debugging step when code gives a wrong answer?",
        options: ["Rewrite everything", "Reproduce it on the smallest input that fails", "Add random prints everywhere"],
        answer: 1,
        why: "A tiny failing case makes the cause visible and proves the fix."
      },
      {
        prompt: "In an interview, before coding you should:",
        options: ["Stay silent until finished", "Restate the problem, clarify edge cases, and outline brute force then optimisation", "Jump to the cleverest trick"],
        answer: 1,
        why: "Interviewers score visible reasoning; a stated plan also catches wrong assumptions early."
      }
    ],
    terms: ["Memoisation", "Subproblem", "Regression test", "Hypothesis", "Timed drill"]
  },
];

export const PROBLEM_EXPERT_DEEP: Record<string, DeepLesson> = {
  "problem-solving-13": {
    prerequisites: ["You can write a function, a loop and an if statement in Python or JavaScript.", "You know what a list or array index means."],
    sections: [
      {
        heading: "Step 1: write the contract before any code",
        explanation: "Predict first: empty list, duplicate, negative, text where a number belongs: what should happen? Write input, exact output, rules, edge cases. A line you cannot fill is a question to ask, not a guess.",
        code: `Input: scores list, pass mark
Output: valid, passed, pass rate percent
Rules: only numbers 0 to 100 are valid
Edges: empty gives rate 0, never a crash`,
        checkpoint: "Predict: scores = [] and mark = 50. What three values should come back? Check against the edge rule above."
      },
      {
        heading: "Step 2: decompose into one-job pieces",
        explanation: "Split into clean, compute, report; test each alone. Trace the cleaner: 72 kept, '80' rejected as text, 45 kept, 101 rejected, 50 kept, -3 rejected, 88 kept. Test cleaning first: downstream cannot fix it.",
        code: `def clean(scores):
    return [s for s in scores
            if isinstance(s, (int, float)) and 0 <= s <= 100]

def solve(scores, mark=50):
    ok = clean(scores)
    passed = [s for s in ok if s >= mark]
    rate = round(len(passed) / len(ok) * 100, 1) if ok else 0
    return {"valid": len(ok), "passed": len(passed), "rate": rate}

print(solve([72, "80", 45, 101, 50, -3, 88]))
# {'valid': 4, 'passed': 3, 'rate': 75.0}`,
        output: "{'valid': 4, 'passed': 3, 'rate': 75.0}"
      },
      {
        heading: "Step 3: let constraints set your budget",
        explanation: "Constraints are a budget. Estimate operations first: pairs n squared, one pass n, sorting n log n. At n = 200000 pairs mean 40 billion checks and time out; one pass is 200000 steps. Small n forgives brute force.",
        code: `n          pairs n*n        one pass n
100        10000            100
10000      100000000        10000
200000     40000000000      200000`,
        checkpoint: "Predict: n = 5000, pairs or one pass? Pairs are 25 million checks, usually fine; one pass is still safer."
      },
      {
        heading: "Step 4: match signals to patterns",
        explanation: "Patterns are recognised, not invented. Sorted pairs: two pointers. Seen-before: set. Counting: hash map. Contiguous chunk: sliding window. Nesting: stack. Shortest hops: BFS. Repeated smaller copies: memoisation. Name the signal before choosing.",
        code: `function solve(scores, mark = 50) {
  const ok = scores.filter(s => typeof s === "number" && s >= 0 && s <= 100);
  const passed = ok.filter(s => s >= mark);
  const rate = ok.length ? Math.round(passed.length / ok.length * 1000) / 10 : 0;
  return { valid: ok.length, passed: passed.length, rate };
}
console.log(solve([72, "80", 45, 101, 50, -3, 88]));
// { valid: 4, passed: 3, rate: 75 }`,
        output: "{ valid: 4, passed: 3, rate: 75 }"
      }
    ],
    workedExamples: [
      {
        title: "Trace the cleaner value by value",
        prompt: "Clean [72, '80', 45, 101, 50, -3, 88], then find passes at mark 50.",
        reasoning: ["72 keep. '80' is text: reject.", "45 keep, 101 over range reject, 50 keep, -3 reject, 88 keep.", "Clean [72, 45, 50, 88]; passes 72, 50, 88: 3 of 4."],
        solution: "valid 4, passed 3, rate 3/4 x 100 = 75.0 percent.",
        result: "{valid: 4, passed: 3, rate: 75.0}",
        whyItWorks: "Same two tests per value: number, and in range."
      },
      {
        title: "Choose a plan from constraints alone",
        prompt: "Find duplicate IDs among n = 200000 records, quickly.",
        reasoning: ["All pairs: about 40 billion checks, too slow.", "Signal is 'have I seen this ID', which points to a set.", "One pass: in set means duplicate; else add. 200000 steps."],
        solution: "Use a set in one pass, O(n) time and O(n) memory.",
        result: "Fits the budget with room to spare.",
        whyItWorks: "Constraints ruled out pairs before coding."
      },
      {
        title: "Exact errors: Python shouts, JavaScript whispers",
        prompt: "Compare the text '80' with the number 50 in both languages.",
        reasoning: ["Python raises an error naming both types.", "JavaScript converts '80' to 80; comparison is true.", "Explicit type checks catch bad data in both languages."],
        solution: "Python: TypeError: '>' not supported between instances of 'str' and 'int'. JavaScript: '80' > 50 is true.",
        result: "Validate types yourself; never rely on the language to complain.",
        whyItWorks: "Type check first; neither behaviour leaks through."
      }
    ],
    guided: [
      {
        prompt: "Write the contract for: given ages, count adults aged 18 to 100. Then predict the count for [17, 18, 200, 16, 25].",
        hints: ["Decide what text or negative ages mean.", "Test each age against both bounds, 18 and 100.", "Only 18 and 25 pass both tests."],
        solution: "Count 2: sum(1 for a in ages if 18 <= a <= 100), rejecting non-numbers.",
        explanation: "Contract excludes invalid ages, so 200 cannot sneak in."
      }
    ],
    misconceptions: [
      "Pattern before restating solves a problem you invented.",
      "n = 200000 quietly forbids all-pairs loops.",
      "'80' > 50 true in JavaScript means conversion, not valid data."
    ],
    transfer: "Take hostel room allocation: write its contract, three steps with one test each, constraint budget, and pattern signal.",
    recap: [
      "Contract first: input, output, rules, edge cases.",
      "Decompose into clean, compute, report; test each piece alone.",
      "Constraints set the operations budget before you code.",
      "Name the signal, then pick the pattern it points to."
    ],
    practice: [
      { prompt: "n = 200000. Estimate all-pairs checks versus one pass. Which do you choose?", solution: "Pairs about 200000 squared = 40000000000 checks; one pass 200000. Choose one pass with a set or map." },
      { prompt: "Decompose 'library fine calculator' into three one-job steps.", solution: "Clean dates and member; compute days late times rate, capped; report amount and due date." },
      { prompt: "Match signals: sorted pairs, seen-before, contiguous chunk, nesting.", solution: "Two pointers, set, sliding window, stack." },
      { prompt: "List four edge cases for 'largest number in a list'.", solution: "Empty, one element, all negatives, duplicate largest. Decide each first." },
      { prompt: "Python: count valid ages 18 to 100 in [17, 18, 200, 16, 25].", solution: "sum(1 for a in [17, 18, 200, 16, 25] if 18 <= a <= 100) gives 2." },
      { prompt: "JavaScript: count even numbers in [1, 2, 3, 4, 5, 6] with filter.", solution: "[1,2,3,4,5,6].filter(x => x % 2 === 0).length gives 3." }
    ]
  },
  "problem-solving-14": {
    prerequisites: ["You can write nested loops and count how many times the inner body runs.", "Module 13: contracts, decomposition and constraint budgets."],
    sections: [
      {
        heading: "Step 1: brute force is your correct reference",
        explanation: "Write the obvious slow version first; pass tiny hand-checked cases. It becomes an oracle: feed both versions the same inputs and demand identical answers. Without it, clever code has no ground truth.",
        code: `def brute(prices):
    best = 0
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            best = max(best, prices[j] - prices[i])
    return best

print(brute([7, 1, 5, 3, 6, 4]))  # 5, buy at 1 sell at 6`,
        output: "5"
      },
      {
        heading: "Step 2: count operations with Big O",
        explanation: "Big O describes growth, ignoring constants: one loop O(n), pairs O(n squared), halving O(log n), sorting O(n log n), subsets O(2 to the n). Pairs at n = 1000: 499500 checks. Doubling n quadruples pair work.",
        code: `n        pair checks n(n-1)/2
10       45
100      4950
1000     499500
100000   4999950000`,
        checkpoint: "Predict: n grows from 100 to 200. Pair checks go from 4950 to 19900, about four times, not two."
      },
      {
        heading: "Step 3: remove repeated work, keep state",
        explanation: "Ask what the inner loop recomputes: 'lowest price before today'. Remember it: track minimum and best rise. Trace: 7 low 7; 1 low 1; 5 rise 4; 3 rise 2; 6 rise 5; 4 rise 3. Answer 5, one pass.",
        code: `def fast(prices):
    low, best = prices[0], 0
    for x in prices[1:]:
        best = max(best, x - low)   # sell today?
        low = min(low, x)           # cheaper buy for tomorrow?
    return best

print(fast([7, 1, 5, 3, 6, 4]))  # 5
print(fast([9, 7, 4, 1]))        # 0, prices only fell`,
        output: "5 then 0"
      },
      {
        heading: "Step 4: same idea in JavaScript, plus space",
        explanation: "Space counts extra memory: both versions use O(1). A hash set uses O(n) space to buy O(n) time, usually worth it. State time, then space, then why the trade fits.",
        code: `function fast(prices) {
  let low = prices[0], best = 0;
  for (const x of prices.slice(1)) {
    best = Math.max(best, x - low);
    low = Math.min(low, x);
  }
  return best;
}
console.log(fast([7, 1, 5, 3, 6, 4])); // 5
console.log(fast([9, 7, 4, 1]));       // 0`,
        output: "5 then 0"
      }
    ],
    workedExamples: [
      {
        title: "Trace table for the one-pass version",
        prompt: "Trace fast([7, 1, 5, 3, 6, 4]) row by row.",
        reasoning: ["Start low 7, best 0. x=1: rise -6, best stays 0, low becomes 1.", "x=5: rise 4, best 4, low stays 1. x=3: rise 2, best stays 4.", "x=6: rise 5, best 5. x=4: rise 3, best stays 5."],
        solution: "Best rise is 5, matching brute force on the same input.",
        result: "O(n) time, O(1) extra space, same answer as O(n squared) brute force.",
        whyItWorks: "Lowest earlier price maximises today's rise."
      },
      {
        title: "Check the falling-prices edge case",
        prompt: "What should fast([9, 7, 4, 1]) return, and why not a negative number?",
        reasoning: ["Every later price is lower, so every rise is negative.", "Best starts at 0, meaning 'do not trade' is allowed.", "Brute force with best starting at 0 agrees: answer 0."],
        solution: "Return 0. Decide this in the contract, not by accident.",
        result: "0",
        whyItWorks: "Initialising best to 0 encodes the no-trade option explicitly."
      },
      {
        title: "Exact errors: index slips in both languages",
        prompt: "Read index 5 of a two-item list in Python and JavaScript.",
        reasoning: ["Python raises IndexError: list index out of range, stopping the program.", "JavaScript returns undefined, and undefined + 1 is NaN, which poisons later maths silently.", "Guard indexes with length checks, especially in pointer code."],
        solution: "Python shouts, JavaScript whispers. Test boundary indexes in both.",
        result: "IndexError in Python; undefined then NaN in JavaScript.",
        whyItWorks: "Knowing each language's failure style tells you where to add guards."
      }
    ],
    guided: [
      {
        prompt: "A loop runs n times and inside it another loop runs n times, plus a separate single loop of n. State the Big O and the exact count for n = 100.",
        hints: ["Multiply nested loops; add separate loops.", "100 x 100 plus 100.", "Drop the smaller term for Big O."],
        solution: "Exact count 10100 operations; Big O is O(n squared) because the squared term dominates.",
        explanation: "Big O keeps only the fastest-growing term; constants and smaller terms fade as n grows."
      }
    ],
    misconceptions: [
      "Brute force is not a failed attempt; it is the oracle that proves the fast version.",
      "O(n squared) at n = 100 is fine; complexity only bites when constraints say n is large.",
      "Faster time often costs memory; hiding the space cost is an incomplete answer."
    ],
    transfer: "Take nested-loop code you own: count operations at three sizes, name repeated work, replace with remembered state, verify agreement on five inputs.",
    recap: [
      "Brute force first: correct, testable, and your oracle.",
      "Count growth with Big O before running anything.",
      "Optimise by remembering what loops recompute.",
      "Report time and space, and the trade between them."
    ],
    practice: [
      { prompt: "How many pair checks for n = 100? For n = 100000?", solution: "100 x 99 / 2 = 4950. 100000 x 99999 / 2 = 4999950000, about 5 billion: too many." },
      { prompt: "State Big O: single loop, then sorting, then single loop again.", solution: "O(n) + O(n log n) + O(n) simplifies to O(n log n); sorting dominates." },
      { prompt: "A set of n IDs is stored to speed lookups. Time and space?", solution: "O(n) time to build and query, O(n) extra space. Memory buys speed." },
      { prompt: "Trace brute pairs for [2, 4, 1, 7] best rise. Answer?", solution: "Rises include 4-2=2, 7-2=5, 7-4=3, 7-1=6. Best is 6, buy at 1 sell at 7." },
      { prompt: "Python: one-pass maximum of [3, 9, 2, 9, 5] without max().", solution: "best = a[0]; for x in a: best = x if x > best else best. Result 9." },
      { prompt: "JavaScript: one-pass minimum and maximum of [3, 9, 2, 9, 5].", solution: "Track lo and hi in one loop; return [2, 9]. O(n) time, O(1) space." }
    ]
  },
  "problem-solving-15": {
    prerequisites: ["Module 14: Big O and removing repeated work.", "You can index a list from both ends."],
    sections: [
      {
        heading: "Step 1: two pointers on sorted data",
        explanation: "Invariant: any answer lies between left and right. Sum too small: left is too small for every partner, discard it. Sum too big: discard right. One index discarded per step, so O(n). Predict each move first.",
        code: `def pair_sorted(a, target):
    left, right = 0, len(a) - 1
    while left < right:
        s = a[left] + a[right]
        if s == target:
            return [left, right]
        if s < target:
            left += 1
        else:
            right -= 1
    return []

print(pair_sorted([1, 3, 4, 6, 8, 11], 10))  # [2, 3]`,
        output: "[2, 3]"
      },
      {
        heading: "Step 2: trace every pointer move",
        explanation: "Write left, right, values, sum each step; never trace in your head. No index repeats; the gap only shrinks. Left meeting right means no pair: hence left < right, not <=.",
        code: `left right values   sum  decision
0    5     1 + 11   12   too big, right -= 1
0    4     1 + 8    9    too small, left += 1
1    4     3 + 8    11   too big, right -= 1
1    3     3 + 6    9    too small, left += 1
2    3     4 + 6    10   found, return [2, 3]`,
        checkpoint: "Predict the first move for [2, 5, 6, 9, 13], target 15: 2 + 13 = 15, found immediately at [0, 4]."
      },
      {
        heading: "Step 3: fixed sliding window",
        explanation: "Sum the first window once, then slide: add entrant, subtract leaver. Resumming costs O(nk); sliding O(n). Trace [2, 1, 5, 1, 3, 2], k = 3: 8, then 7, 9, 6. Best 9.",
        code: `function maxWindow(a, k) {
  let cur = a.slice(0, k).reduce((x, y) => x + y, 0);
  let best = cur;
  for (let i = k; i < a.length; i++) {
    cur += a[i] - a[i - k];   // entrant minus leaver
    best = Math.max(best, cur);
  }
  return best;
}
console.log(maxWindow([2, 1, 5, 1, 3, 2], 3)); // 9`,
        output: "9"
      },
      {
        heading: "Step 4: variable window that grows and shrinks",
        explanation: "For 'no repeated character', grow right; if the character is already inside, jump left past its previous position. Track best length. 'abcabcbb' reaches 'abc', length 3, never more. Last-seen map makes jumps O(1).",
        code: `def longest_unique(s):
    seen, left, best = {}, 0, 0
    for right, ch in enumerate(s):
        if ch in seen and seen[ch] >= left:
            left = seen[ch] + 1
        seen[ch] = right
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"))  # 3
print(longest_unique("pwwkew"))    # 3, "wke"`,
        output: "3 then 3"
      }
    ],
    workedExamples: [
      {
        title: "Pair search that finds nothing",
        prompt: "Run pair_sorted([1, 2], 9) and explain termination.",
        reasoning: ["left 0, right 1: sum 3, too small, left becomes 1.", "Now left < right is false, loop ends.", "Return the empty list agreed in the contract."],
        solution: "Returns [] after one step; no infinite loop.",
        result: "[]",
        whyItWorks: "Every step moves a pointer inward, so the gap must close."
      },
      {
        title: "Window sums without resumming",
        prompt: "Best 2-in-a-row sum in [4, 2, 7, 1, 8].",
        reasoning: ["First window 4 + 2 = 6, best 6.", "Slide: 6 + 7 - 4 = 9, best 9. Slide: 9 + 1 - 2 = 8.", "Slide: 8 + 8 - 7 = 9, best stays 9."],
        solution: "Best sum is 9, from [2, 7] and again [1, 8].",
        result: "9",
        whyItWorks: "Entrant minus leaver keeps the running sum exact."
      },
      {
        title: "Exact failure: forgetting the leaver",
        prompt: "A window update adds a[i] but never subtracts a[i-k]. What happens on [2, 1, 5, 1, 3, 2], k = 3?",
        reasoning: ["Sum starts 8, then grows 9, 12, 14 as values only accumulate.", "The 'window' quietly becomes a prefix sum, not 3 in a row.", "No error is raised; the answer 14 is simply wrong."],
        solution: "Always pair entrant with leaver: cur += a[i] - a[i-k].",
        result: "Wrong 14 instead of correct 9, with no crash to warn you.",
        whyItWorks: "Trace tables catch silent logic errors that exceptions never will."
      }
    ],
    guided: [
      {
        prompt: "Reverse [1, 2, 3, 4] in place with two pointers. Trace each swap.",
        hints: ["left starts 0, right starts 3; swap, then move both inward.", "After first swap: [4, 2, 3, 1], left 1, right 2.", "Swap again, then left passes right and you stop."],
        solution: "[4, 3, 2, 1] after two swaps. O(n) time, O(1) extra space.",
        explanation: "Meeting in the middle is the stop signal; the middle element of an odd list stays put."
      }
    ],
    misconceptions: [
      "Two pointers pair search on unsorted data discards answers; sort first or use a hash map.",
      "left <= right lets one element pair with itself; pairs need left < right.",
      "A sliding window that never subtracts the leaver is a prefix sum in disguise."
    ],
    transfer: "Longest run of days with rainfall total at most a limit, variable window: state invariant, trace ten days, then code it.",
    recap: [
      "Sorted pairs: discard one end per comparison, O(n).",
      "Fixed window: add entrant, subtract leaver.",
      "Variable window: grow right, shrink left to restore the condition.",
      "Trace pointer moves in a table, never in your head."
    ],
    practice: [
      { prompt: "Trace pair_sorted([1, 3, 4, 6, 8, 11], 10) first two moves.", solution: "1+11=12 too big, right to 4. 1+8=9 too small, left to 1. Continues to [2, 3]." },
      { prompt: "Window sums for [2, 1, 5, 1, 3, 2], k = 3. Best?", solution: "Sums 8, 7, 9, 6. Best 9 from [5, 1, 3]." },
      { prompt: "longest_unique('bbbbb') and why?", solution: "1. Each new b forces left past the previous b, so the window never exceeds one character." },
      { prompt: "Python: reverse [1, 2, 3, 4] with two pointers, no slicing.", solution: "Swap a[left], a[right], move both inward while left < right. Result [4, 3, 2, 1]." },
      { prompt: "JavaScript: maxWindow([4, 2, 7, 1, 8], 2).", solution: "Windows 6, 9, 8, 9. Returns 9." },
      { prompt: "Why is two pointers invalid for pair sum on [8, 1, 6, 3], target 9, unsorted?", solution: "8+3=11 discards 3, yet 6+3=9. Sort or use a map." }
    ]
  },
  "problem-solving-16": {
    prerequisites: ["Module 14: trading memory for speed.", "You know Python dict basics or JavaScript objects."],
    sections: [
      {
        heading: "Step 1: frequency counting in one pass",
        explanation: "Predict the counts for 'banana' before running: b appears once, a three times, n twice. The pattern is always the same: read a value, add one to its count, using a default of 0 for first sight. One pass, O(n) time, O(unique) space. Counting first unlocks anagrams, modes and first-unique questions.",
        code: `from collections import Counter

counts = Counter("banana")
print(counts)          # Counter({'a': 3, 'n': 2, 'b': 1})

manual = {}
for ch in "banana":
    manual[ch] = manual.get(ch, 0) + 1
print(manual)          # {'b': 1, 'a': 3, 'n': 2}`,
        output: "Counter({'a': 3, 'n': 2, 'b': 1})"
      },
      {
        heading: "Step 2: two-sum by remembering complements",
        explanation: "For each x, the partner you need is target minus x. Ask the map first, store second; reversing the order lets x pair with itself. Trace [2, 7, 11, 15], target 9: x=2 needs 7, not seen, store 2 at 0; x=7 needs 2, seen at 0, return [0, 1]. One pass replaces all pairs.",
        code: `def two_sum(a, target):
    seen = {}
    for i, x in enumerate(a):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))       # [1, 2], not [0, 0]`,
        output: "[0, 1] then [1, 2]"
      },
      {
        heading: "Step 3: sets for seen-before questions",
        explanation: "When you only need membership, a set is leaner than a map. Duplicates, intersections and missing values all become one pass. Intersection of [1, 2, 2, 3] and [2, 4] is {2}: build a set from one list, keep values of the other that are present. Duplicates in the input collapse automatically.",
        code: `from collections import Counter

def first_unique(s):
    counts = Counter(s)
    for ch in s:
        if counts[ch] == 1:
            return ch
    return ""

print(first_unique("aabbcdd"))  # c
print(sorted(set([1, 2, 2, 3]) & set([2, 4])))  # [2]`,
        output: "c then [2]"
      },
      {
        heading: "Step 4: JavaScript Map, not plain objects",
        explanation: "Use Map and Set in JavaScript: keys keep their type, and missing keys return undefined, which you convert with ?? 0. Plain objects turn numeric keys into strings and inherit prototype keys like 'constructor', a classic silent bug. Predict: counting 'banana' with a Map gives b 1, a 3, n 2, in first-seen order.",
        code: `function twoSum(a, target) {
  const seen = new Map();
  for (let i = 0; i < a.length; i++) {
    if (seen.has(target - a[i])) return [seen.get(target - a[i]), i];
    seen.set(a[i], i);
  }
  return [];
}
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(new Map().get("x"));        // undefined`,
        output: "[0, 1] then undefined"
      }
    ],
    workedExamples: [
      {
        title: "Anagram check by frequency",
        prompt: "Are 'listen' and 'silent' anagrams?",
        reasoning: ["Count letters in each word.", "Both give e1, i1, l1, n1, s1, t1.", "Equal counts and equal length means same letters rearranged."],
        solution: "Yes. Counter('listen') == Counter('silent') is True.",
        result: "True, in O(n) instead of sorting both words.",
        whyItWorks: "Anagrams are exactly equal frequency maps."
      },
      {
        title: "First unique character",
        prompt: "Find the first non-repeating letter in 'aabbcdd'.",
        reasoning: ["Count first: a2, b2, c1, d2.", "Scan the original order: a repeats, b repeats, c count is 1.", "Return c immediately; later letters do not matter."],
        solution: "c",
        result: "c, using two passes and O(unique) space.",
        whyItWorks: "Counting separates 'how many' from 'which came first'."
      },
      {
        title: "Exact errors: missing keys",
        prompt: "Read a missing key in Python and JavaScript.",
        reasoning: ["Python dict['x'] raises KeyError: 'x' and stops.", "JavaScript Map.get('x') returns undefined; adding 1 gives NaN.", "Defaults prevent both: get(ch, 0) in Python, (map.get(ch) ?? 0) in JavaScript."],
        solution: "Always supply a default when counting.",
        result: "KeyError in Python; undefined then NaN in JavaScript.",
        whyItWorks: "First sight of a key is normal, not an error; code for it."
      }
    ],
    guided: [
      {
        prompt: "Trace two_sum([3, 2, 4], 6). Why is the answer [1, 2] and not [0, 0]?",
        hints: ["x=3 needs 3; map is empty because check happens before store.", "Store 3 at 0. x=2 needs 4, absent; store 2 at 1.", "x=4 needs 2, seen at index 1."],
        solution: "Returns [1, 2]. Checking before storing stops 3 pairing with itself.",
        explanation: "Order of check and store is the whole correctness argument."
      }
    ],
    misconceptions: [
      "Hash lookups are O(1) on average, not guaranteed; say average when presenting.",
      "Storing before checking in two-sum lets one element pair with itself.",
      "Plain JavaScript objects mangle key types; Map and Set are the safe defaults."
    ],
    transfer: "Given a class attendance list with duplicates, produce each student's attendance count and list students who attended exactly once, in Python and JavaScript, and compare outputs.",
    recap: [
      "Count frequencies in one pass with a default of 0.",
      "Two-sum: check complement, then store.",
      "Sets answer seen-before in O(1) average time.",
      "JavaScript: Map and Set, defaults with ?? 0."
    ],
    practice: [
      { prompt: "Frequency map of 'banana'?", solution: "b:1, a:3, n:2." },
      { prompt: "Anagram check for 'listen' and 'silent' in one line of Python.", solution: "Counter('listen') == Counter('silent') gives True." },
      { prompt: "Trace two_sum([2, 7, 11, 15], 9) map after first step.", solution: "x=2 needs 7, absent, store {2: 0}. Next x=7 finds complement 2, returns [0, 1]." },
      { prompt: "First unique letter in 'aabb'?", solution: "None; return empty string per contract. Every count is 2." },
      { prompt: "Python: intersection of [1, 2, 2, 3] and [2, 4].", solution: "sorted(set([1,2,2,3]) & set([2,4])) gives [2]." },
      { prompt: "JavaScript: count words in ['go', 'stop', 'go'] with a Map.", solution: "m.set(w, (m.get(w) ?? 0) + 1) each step gives go:2, stop:1." }
    ]
  },
  "problem-solving-17": {
    prerequisites: ["Module 16: sets for seen-before checks.", "You can read a dictionary of neighbour lists as a graph."],
    sections: [
      {
        heading: "Step 1: stacks and nesting",
        explanation: "Stack is last-in-first-out: push openers; each closer must match the top. ([{}]): push ( [ {, closers match in reverse, empty, valid. ([)]: ) meets [, invalid. Leftover openers mean unclosed nesting.",
        code: `def valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return not stack

print(valid("([{}])"))  # True
print(valid("([)]"))    # False
print(valid("((("))     # False, openers remain`,
        output: "True, False, False"
      },
      {
        heading: "Step 2: queues and breadth-first search",
        explanation: "Queue is first-in-first-out: Ada, Bola, Chidi join; Ada served first. BFS queues neighbours, visiting level by level; first arrival means fewest hops. Mark visited on enqueue. From A: A, then B C, then D, then E.",
        code: `from collections import deque

def bfs(graph, start):
    seen, queue, order = {start}, deque([start]), []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nb in graph[node]:
            if nb not in seen:
                seen.add(nb)
                queue.append(nb)
    return order

g = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"],
     "D": ["B", "C", "E"], "E": ["D"]}
print(bfs(g, "A"))  # ['A', 'B', 'C', 'D', 'E']`,
        output: "['A', 'B', 'C', 'D', 'E']"
      },
      {
        heading: "Step 3: depth-first search and trees",
        explanation: "DFS dives along one branch before backtracking, using recursion or an explicit stack. Same graph from A: dive A, B, D, then C from D, backtrack, then E, giving A, B, D, C, E. On a tree, inorder DFS (left, node, right) visits a binary search tree in sorted order; depth is 1 plus the deeper child.",
        code: `function dfs(graph, start, seen = new Set(), order = []) {
  seen.add(start);
  order.push(start);
  for (const nb of graph[start]) {
    if (!seen.has(nb)) dfs(graph, nb, seen, order);
  }
  return order;
}
const g = { A: ["B", "C"], B: ["A", "D"], C: ["A", "D"],
            D: ["B", "C", "E"], E: ["D"] };
console.log(dfs(g, "A")); // [ 'A', 'B', 'D', 'C', 'E' ]`,
        output: "[ 'A', 'B', 'D', 'C', 'E' ]"
      },
      {
        heading: "Step 4: choose the container by the question",
        explanation: "Ask what order is demanded. Last opened first closed: stack. Levels or shortest hops: BFS. Every route or tree shape: DFS. Both are O(V + E) with visited marking. Predict order before coding; draw the graph.",
        code: `Question                     Tool
nested brackets, undo        stack
shortest hops, level order   queue, BFS
all routes, tree traversal   DFS
have I visited this node     set`,
        checkpoint: "Predict: fewest bus stops between two towns on an unweighted route map. BFS, because levels equal stops."
      }
    ],
    workedExamples: [
      {
        title: "Bracket trace with a mismatch",
        prompt: "Validate '([)]' step by step.",
        reasoning: ["Push (, push [. Stack top is [.", "Next is ): it must close (, but top is [. Mismatch.", "Return False immediately; remaining characters cannot fix it."],
        solution: "Invalid. The last opener [ was not closed first.",
        result: "False",
        whyItWorks: "Nesting order is enforced by always comparing with the top."
      },
      {
        title: "BFS levels give shortest hops",
        prompt: "In the A to E graph, how many hops from A to E?",
        reasoning: ["Level 0: A. Level 1: B, C. Level 2: D.", "E first appears at level 3, reached from D.", "First arrival in BFS is by fewest hops."],
        solution: "3 hops: A, B, D, E (or A, C, D, E).",
        result: "3 hops",
        whyItWorks: "The queue processes every level fully before the next."
      },
      {
        title: "Exact errors: empty pops and deep recursion",
        prompt: "Pop an empty Python list; recurse forever in JavaScript.",
        reasoning: ["Python raises IndexError: pop from empty list.", "JavaScript [].pop() returns undefined silently; endless recursion raises RangeError: Maximum call stack size exceeded.", "Guard pops with a length check; give recursion a base case and visited set."],
        solution: "Check before popping; always mark visited and stop at leaves.",
        result: "IndexError in Python; undefined or RangeError in JavaScript.",
        whyItWorks: "Containers and recursion both need explicit empty and stopping rules."
      }
    ],
    guided: [
      {
        prompt: "A tree has root 4, left child 2 (children 1 and 3), right child 6 (children 5 and 7). Give inorder traversal and depth.",
        hints: ["Inorder is left subtree, node, right subtree.", "Left subtree gives 1, 2, 3; then 4; then 5, 6, 7.", "Depth counts levels: root level plus two more."],
        solution: "Inorder [1, 2, 3, 4, 5, 6, 7], sorted as expected. Depth 3.",
        explanation: "Inorder on a binary search tree always yields sorted values; use it as a self-check."
      }
    ],
    misconceptions: [
      "Marking visited when dequeuing lets neighbours enqueue the same node twice; mark on enqueue.",
      "DFS does not guarantee shortest paths; only BFS levels do, on unweighted graphs.",
      "A queue built with list pop(0) in Python is O(n) per removal; use collections.deque."
    ],
    transfer: "Campus buildings as a graph: BFS for fewest hops, DFS for every reachable building. Trace both by hand first.",
    recap: [
      "Stack: last in, first out; nesting and undo.",
      "Queue and BFS: levels, arrival order, shortest hops.",
      "DFS: dive deep, backtrack; trees and full exploration.",
      "Mark visited on enqueue or entry, never on exit."
    ],
    practice: [
      { prompt: "Validate '([{}])' and '([)]' with a stack trace.", solution: "First: pushes ( [ {, closers match in reverse, empty stack, valid. Second: ) meets top [, invalid." },
      { prompt: "BFS order from A in the lesson graph?", solution: "A, B, C, D, E. Levels: A, then B C, then D, then E." },
      { prompt: "DFS order from A in the lesson graph?", solution: "A, B, D, C, E. Dive A to B to D, take C, backtrack, take E." },
      { prompt: "Queue [Ada, Bola, Chidi]: who is served first, who remains?", solution: "Ada first (first in, first out). Remaining queue [Bola, Chidi]." },
      { prompt: "Inorder and depth of the guided tree (root 4)?", solution: "Inorder [1, 2, 3, 4, 5, 6, 7]; depth 3." },
      { prompt: "Python: reverse 'campus' using a stack.", solution: "Push each letter, pop all: 'supmac'. Last pushed, first popped." }
    ]
  },
  "problem-solving-18": {
    prerequisites: ["Modules 13 to 17: contracts, complexity, pointers, maps, stacks, queues, BFS and DFS.", "You can write a recursive function with a base case."],
    sections: [
      {
        heading: "Step 1: memoisation kills repeated subproblems",
        explanation: "Naive fib(10) makes 177 calls, recomputing fib(6), fib(5) and below many times. Memoisation stores each answer once; later calls look it up. Table: 0, 1, 1, 2, 3, 5 up to fib(10)=55. Exponential becomes O(n).",
        code: `memo = {}
def fib(n):
    if n in memo:
        return memo[n]
    memo[n] = n if n < 2 else fib(n - 1) + fib(n - 2)
    return memo[n]

print(fib(10))  # 55
print(fib(50))  # 12586269025, instant with memo`,
        output: "55 then 12586269025"
      },
      {
        heading: "Step 2: state dp[x] in one sentence",
        explanation: "Say what the stored value means first. ways(n): ways to reach step n taking 1 or 2 steps, so ways(n) = ways(n-1) + ways(n-2). Table n=0 to 5: 1, 1, 2, 3, 5, 8. Two variables replace the table.",
        code: `function climb(n) {
  let a = 1, b = 1;          // ways(0), ways(1)
  for (let i = 0; i < n; i++) {
    [a, b] = [b, a + b];
  }
  return a;
}
console.log(climb(5)); // 8
console.log(climb(6)); // 13`,
        output: "8 then 13"
      },
      {
        heading: "Step 3: debugging is a method, not guessing",
        explanation: "Loop: reproduce, shrink to smallest failing input, one hypothesis, test with print or trace, fix cause, add regression test. Read tracebacks bottom up: last line names the exact error. Change one thing at a time.",
        code: `def avg_bug(a):
    return sum(a) / (len(a) - 1)   # hypothesis: wrong divisor

print(avg_bug([10, 20, 30]))  # 30.0, expected 20.0

def avg(a):
    return sum(a) / len(a) if a else 0

print(avg([10, 20, 30]))  # 20.0
print(avg([]))            # 0, edge case from the contract`,
        output: "30.0, then 20.0, then 0"
      },
      {
        heading: "Step 4: interview talk track and timed drills",
        explanation: "Narrate: restate, clarify, brute force with complexity, name signal and pattern, code in tiny steps, test edge cases, state time and space. Drill timed, 25 minutes: 3 restate, 5 brute, 10 code, 5 test, 2 complexity.",
        code: `Cheat sheet: signal -> pattern -> typical cost
sorted pairs                 two pointers      O(n)
contiguous chunk             sliding window    O(n)
seen before, counting        hash map or set   O(n) average
nesting, undo                stack             O(n)
levels, shortest hops        BFS queue         O(V + E)
explore all, tree shape      DFS               O(V + E)
repeated smaller copies      memoisation       O(states)`,
        checkpoint: "Predict your first sentence for two-sum: restate input, target, output indexes, and ask about duplicates and no-solution cases."
      }
    ],
    workedExamples: [
      {
        title: "Coin change with a dp table",
        prompt: "Fewest coins from [1, 2, 5] to make 11.",
        reasoning: ["dp[x] means fewest coins for amount x; dp[0] = 0.", "Build up: dp[1]=1, dp[2]=1, dp[5]=1, dp[6]=2, dp[10]=2.", "dp[11] = dp[6] + 1 = 3, using 5 + 5 + 1."],
        solution: "3 coins: 5, 5, 1.",
        result: "dp[11] = 3; impossible amounts return -1 by contract.",
        whyItWorks: "Each amount reuses solved smaller amounts instead of retrying combinations."
      },
      {
        title: "Debug the average by shrinking",
        prompt: "avg_bug([10, 20, 30]) returns 30.0, expected 20.0. Find the cause.",
        reasoning: ["Shrink: avg_bug([10, 20]) gives 30.0, expected 15.0. Still wrong.", "Hypothesis: divisor is len(a) - 1 = 2 instead of 3 for the first case.", "Fix divisor to len(a), guard empty input, add both cases as regression tests."],
        solution: "sum(a) / len(a) gives 20.0 and 15.0; empty returns 0.",
        result: "Cause found by shrinking, not by staring.",
        whyItWorks: "One hypothesis, one change, one retest: the loop isolates the fault."
      },
      {
        title: "Exact error: recursion without a base case",
        prompt: "What happens if fib forgets the n < 2 base case?",
        reasoning: ["Calls descend past 0 forever, each adding a stack frame.", "Python raises RecursionError: maximum recursion depth exceeded.", "JavaScript raises RangeError: Maximum call stack size exceeded."],
        solution: "Always write and test the base case first: fib(0)=0, fib(1)=1.",
        result: "RecursionError in Python; RangeError in JavaScript.",
        whyItWorks: "Memoisation cannot save a recursion that never stops."
      }
    ],
    guided: [
      {
        prompt: "Build the climb table for n = 0 to 6 and state ways(6).",
        hints: ["ways(0)=1, ways(1)=1.", "Each next value adds the previous two: 2, 3, 5, 8.", "One more addition: 8 + 5."],
        solution: "Table 1, 1, 2, 3, 5, 8, 13. ways(6) = 13.",
        explanation: "The last step came from step 5 or step 4, so the counts add."
      }
    ],
    misconceptions: [
      "Memoisation without overlapping subproblems adds memory for nothing; check overlap first.",
      "Changing three things while debugging proves nothing about which change fixed it.",
      "Silent coding in interviews hides good reasoning; narrate restate, brute force, optimise, test."
    ],
    transfer: "Run three timed drills this week on unseen problems, one pointer, one hash map, one BFS or DP. Log minutes per phase and the first edge case you missed; fix that phase next drill.",
    recap: [
      "Overlapping subproblems plus storage equals dynamic programming.",
      "State dp[x] in one sentence before coding.",
      "Debug: reproduce, shrink, hypothesise, test, fix, regression test.",
      "Interview: restate, clarify, brute force, optimise, code, test, complexity."
    ],
    practice: [
      { prompt: "Climb stairs ways(5) and ways(6)?", solution: "ways(5) = 8, ways(6) = 13, from table 1, 1, 2, 3, 5, 8, 13." },
      { prompt: "Memoised fib table up to fib(5)?", solution: "0:0, 1:1, 2:1, 3:2, 4:3, 5:5. Each computed once, then looked up." },
      { prompt: "Fewest coins [1, 2, 5] for 11, and for 3 with coins [2]?", solution: "11 needs 3 coins (5+5+1). Amount 3 with only 2-coins is impossible: return -1." },
      { prompt: "Debug: avg_bug([10, 20, 30]) = 30.0. Cause and fix?", solution: "Divisor len(a)-1 = 2 instead of 3. Use sum(a)/len(a), guard empty, add regression test." },
      { prompt: "Write your opening interview script for two-sum in three sentences.", solution: "Restate: given a list and target, return indexes of two values summing to target. Clarify duplicates, no-solution result, input size. Plan: brute force pairs O(n squared), then hash map O(n)." },
      { prompt: "Match signal to pattern: sorted pairs, nesting, shortest hops, repeated subproblems.", solution: "Two pointers, stack, BFS, memoisation. State each cost from the cheat sheet." }
    ]
  },
};
