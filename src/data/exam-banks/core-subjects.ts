import type { ExamItem } from "../exam-practice-types";

export const CORE_SUBJECT_EXAM_ITEMS: ExamItem[] = [
 {
  "id": "discrete-exam-1",
  "courseId": "discrete",
  "topic": "Propositional logic",
  "kind": "mcq",
  "marks": 1,
  "prompt": "p implies q is false exactly when:",
  "modelAnswer": "Implication fails only with true hypothesis and false conclusion.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-1",
  "options": [
   "p true and q true",
   "p false and q true",
   "p true and q false",
   "p false and q false"
  ],
  "answer": 2
 },
 {
  "id": "discrete-exam-2",
  "courseId": "discrete",
  "topic": "Truth tables",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A statement with 5 simple propositions needs how many truth table rows?",
  "modelAnswer": "2 to the power 5 equals 32. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-2",
  "options": [
   "10",
   "25",
   "32",
   "64"
  ],
  "answer": 2
 },
 {
  "id": "discrete-exam-3",
  "courseId": "discrete",
  "topic": "Predicate logic",
  "kind": "mcq",
  "marks": 1,
  "prompt": "The negation of: Every student submitted the form, is:",
  "modelAnswer": "Negating for all gives there exists a counterexample.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-3",
  "options": [
   "No student submitted the form",
   "At least one student did not submit the form",
   "Every student did not submit the form",
   "Some student submitted the form"
  ],
  "answer": 1
 },
 {
  "id": "discrete-exam-4",
  "courseId": "discrete",
  "topic": "Sets",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A set with 6 elements has how many subsets?",
  "modelAnswer": "2 to the power 6 equals 64. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-4",
  "options": [
   "12",
   "36",
   "64",
   "720"
  ],
  "answer": 2
 },
 {
  "id": "discrete-exam-5",
  "courseId": "discrete",
  "topic": "Relations",
  "kind": "mcq",
  "marks": 1,
  "prompt": "An equivalence relation is reflexive, symmetric, and:",
  "modelAnswer": "Equivalence requires reflexivity, symmetry, transitivity.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-5",
  "options": [
   "antisymmetric",
   "transitive",
   "irreflexive",
   "total"
  ],
  "answer": 1
 },
 {
  "id": "discrete-exam-6",
  "courseId": "discrete",
  "topic": "Functions",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Which function from reals to reals is injective?",
  "modelAnswer": "2x plus 1 has no collisions; the others collide at opposite inputs.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-6",
  "options": [
   "x squared",
   "absolute value of x",
   "2x plus 1",
   "x squared plus 1"
  ],
  "answer": 2
 },
 {
  "id": "discrete-exam-7",
  "courseId": "discrete",
  "topic": "Counting",
  "kind": "mcq",
  "marks": 1,
  "prompt": "C of 9,3 equals:",
  "modelAnswer": "9 times 8 times 7 divided by 6 equals 84.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-7",
  "options": [
   "27",
   "72",
   "84",
   "504"
  ],
  "answer": 2
 },
 {
  "id": "discrete-exam-8",
  "courseId": "discrete",
  "topic": "Pigeonhole principle",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Among 40 students, at least how many share a birth month?",
  "modelAnswer": "Ceiling of 40 over 12 equals 4. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-8",
  "options": [
   "3",
   "4",
   "5",
   "12"
  ],
  "answer": 1
 },
 {
  "id": "discrete-exam-9",
  "courseId": "discrete",
  "topic": "Induction",
  "kind": "mcq",
  "marks": 1,
  "prompt": "In an induction proof, after the base case the inductive step proves:",
  "modelAnswer": "The step is the conditional chain link. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-9",
  "options": [
   "P of 1 again",
   "P of k implies P of k plus 1 for arbitrary k",
   "P of 100 by calculator",
   "the converse"
  ],
  "answer": 1
 },
 {
  "id": "discrete-exam-10",
  "courseId": "discrete",
  "topic": "Proof techniques",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A counterexample to every prime is odd is:",
  "modelAnswer": "2 is prime and even. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-10",
  "options": [
   "3",
   "5",
   "2",
   "9"
  ],
  "answer": 2
 },
 {
  "id": "discrete-exam-11",
  "courseId": "discrete",
  "topic": "Graphs and trees",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A tree with 18 vertices has how many edges?",
  "modelAnswer": "Edges equal vertices minus 1, so 17. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-11",
  "options": [
   "16",
   "17",
   "18",
   "36"
  ],
  "answer": 1
 },
 {
  "id": "discrete-exam-12",
  "courseId": "discrete",
  "topic": "Recurrences",
  "kind": "mcq",
  "marks": 1,
  "prompt": "a sub n equals 3 a sub n minus 1 and a sub 0 equals 2. Then a sub 3 equals:",
  "modelAnswer": "2 times 3 cubed equals 54. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-12",
  "options": [
   "18",
   "27",
   "54",
   "81"
  ],
  "answer": 2
 },
 {
  "id": "discrete-exam-13",
  "courseId": "discrete",
  "topic": "Boolean logic",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A AND bracket A OR B simplifies to:",
  "modelAnswer": "Absorption law gives A. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-1",
  "options": [
   "B",
   "A",
   "A OR B",
   "0"
  ],
  "answer": 1
 },
 {
  "id": "discrete-exam-14",
  "courseId": "discrete",
  "topic": "Relations",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Divides on positive integers is best described as:",
  "modelAnswer": "Divides is reflexive, antisymmetric, transitive.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-2",
  "options": [
   "equivalence relation",
   "partial order",
   "symmetric only",
   "not transitive"
  ],
  "answer": 1
 },
 {
  "id": "discrete-exam-15",
  "courseId": "discrete",
  "topic": "Sets and Venn diagrams",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A has 30 elements, B has 25, and A intersect B has 10. Size of A union B is:",
  "modelAnswer": "30 plus 25 minus 10 equals 45. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option selected."
  ],
  "lessonId": "discrete-3",
  "options": [
   "55",
   "45",
   "65",
   "35"
  ],
  "answer": 1
 },
 {
  "id": "discrete-exam-16",
  "courseId": "discrete",
  "topic": "Proof by contrapositive",
  "kind": "written",
  "marks": 4,
  "prompt": "Prove: if n squared is even, then n is even, for integer n.",
  "modelAnswer": "Use the contrapositive: if n is odd, then n squared is odd. Write n equals 2k plus 1 for integer k. Then n squared equals 4k squared plus 4k plus 1, which equals 2 times bracket 2k squared plus 2k plus 1, so n squared is odd. Since the contrapositive is equivalent to the original, the original statement is proved.",
  "markingPoints": [
   "States the contrapositive correctly.",
   "Writes odd n as 2k plus 1.",
   "Expands n squared and shows it is odd.",
   "Concludes equivalence gives the original statement."
  ],
  "lessonId": "discrete-4"
 },
 {
  "id": "discrete-exam-17",
  "courseId": "discrete",
  "topic": "Predicate logic",
  "kind": "written",
  "marks": 5,
  "prompt": "Domain is students and courses. E of s,c means student s is enrolled in course c. Symbolise: Every student is enrolled in at least one course. Then negate it in symbols and in English.",
  "modelAnswer": "Every student enrolled in at least one course is: for all s there exists c, E of s,c. Negation swaps quantifiers and negates the predicate: there exists s for all c, not E of s,c. In English: there is a student who is enrolled in no course. The course in the original may depend on the student, which is why for all s comes before there exists c.",
  "markingPoints": [
   "Defines quantifier order with for all s first.",
   "Uses there exists c for at least one course.",
   "Negation swaps both quantifiers.",
   "Negates E correctly inside.",
   "English negation says some student has no course."
  ],
  "lessonId": "discrete-5"
 },
 {
  "id": "discrete-exam-18",
  "courseId": "discrete",
  "topic": "Equivalence relations",
  "kind": "written",
  "marks": 6,
  "prompt": "On integers, define a related to b when a minus b is divisible by 4. Prove it is an equivalence relation and list its equivalence classes.",
  "modelAnswer": "Reflexive: a minus a equals 0, divisible by 4. Symmetric: if a minus b equals 4k, then b minus a equals negative 4k, divisible by 4. Transitive: if a minus b equals 4k and b minus c equals 4m, adding gives a minus c equals 4 times k plus m, divisible by 4. Hence it is an equivalence relation. Classes are integers congruent to 0, 1, 2, and 3 modulo 4, that is numbers of form 4k, 4k plus 1, 4k plus 2, 4k plus 3.",
  "markingPoints": [
   "Reflexivity proved using difference 0.",
   "Symmetry proved by negating the multiple of 4.",
   "Transitivity proved by adding differences.",
   "Concludes equivalence relation from three properties.",
   "Lists four residue classes modulo 4.",
   "Describes classes in a clear general form."
  ],
  "lessonId": "discrete-6"
 },
 {
  "id": "discrete-exam-19",
  "courseId": "discrete",
  "topic": "Functions",
  "kind": "written",
  "marks": 5,
  "prompt": "Let f from reals to reals be f of x equals 5x minus 7. Prove f is bijective and find its inverse.",
  "modelAnswer": "Injective: if 5a minus 7 equals 5b minus 7, then 5a equals 5b, so a equals b. Surjective: for any real y, choose x equals y plus 7 over 5; then f of x equals 5 times y plus 7 over 5 minus 7 equals y. Hence f is bijective. Inverse is f inverse of x equals x plus 7 over 5.",
  "markingPoints": [
   "Injectivity assumed equal outputs.",
   "Derives a equals b correctly.",
   "Surjectivity solves f of x equals y for x.",
   "Verifies the chosen x maps to y.",
   "States inverse formula correctly."
  ],
  "lessonId": "discrete-7"
 },
 {
  "id": "discrete-exam-20",
  "courseId": "discrete",
  "topic": "Induction",
  "kind": "written",
  "marks": 6,
  "prompt": "Prove by induction that 1 plus 3 plus 5 up to 2n minus 1 equals n squared for all n at least 1.",
  "modelAnswer": "Let P of n be the stated equality. Base n equals 1: left side 1, right side 1 squared equals 1. Inductive step: assume P of k, so sum of first k odd numbers equals k squared. The next odd number is 2k plus 1. Adding it gives k squared plus 2k plus 1, which equals k plus 1 squared. Thus P of k implies P of k plus 1. By induction, P of n holds for all n at least 1.",
  "markingPoints": [
   "States P of n or the claim clearly.",
   "Base case n equals 1 verified.",
   "Inductive hypothesis stated for k.",
   "Identifies next term as 2k plus 1.",
   "Algebra gives k plus 1 squared.",
   "Conclusion invokes induction for all n at least 1."
  ],
  "lessonId": "discrete-8"
 },
 {
  "id": "discrete-exam-21",
  "courseId": "discrete",
  "topic": "Proof by contradiction",
  "kind": "written",
  "marks": 4,
  "prompt": "Prove there is no smallest positive rational number.",
  "modelAnswer": "Suppose, for contradiction, r is the smallest positive rational number. Then r over 2 is rational and positive. Also r over 2 is less than r. This contradicts the choice of r as smallest. Therefore no smallest positive rational number exists.",
  "markingPoints": [
   "Assumes a smallest positive rational r exists.",
   "Considers r over 2.",
   "Shows r over 2 is positive rational and smaller.",
   "States the contradiction and conclusion."
  ],
  "lessonId": "discrete-9"
 },
 {
  "id": "discrete-exam-22",
  "courseId": "discrete",
  "topic": "Graph theory",
  "kind": "written",
  "marks": 5,
  "prompt": "Prove that in any graph, the number of vertices with odd degree is even.",
  "modelAnswer": "By the handshaking lemma, sum of all degrees equals twice the number of edges, hence the degree sum is even. Split the sum into even degree vertices and odd degree vertices. Even degrees sum to an even number. Therefore odd degrees must also sum to an even number. A sum of odd numbers is even only when there are evenly many of them. Hence the number of odd degree vertices is even.",
  "markingPoints": [
   "Cites or proves degree sum equals twice edges.",
   "Notes degree sum is even.",
   "Separates even and odd degree contributions.",
   "Argues odd degrees sum to an even total.",
   "Concludes odd degree vertices are even in number."
  ],
  "lessonId": "discrete-10"
 },
 {
  "id": "discrete-exam-23",
  "courseId": "discrete",
  "topic": "Boolean logic",
  "kind": "written",
  "marks": 4,
  "prompt": "Simplify A AND bracket NOT A OR B, justifying each law used, and interpret the result.",
  "modelAnswer": "Distribute AND over OR: bracket A AND NOT A OR bracket A AND B. Complement law gives A AND NOT A equals 0. Identity law gives 0 OR bracket A AND B equals A AND B. So the expression simplifies to A AND B, meaning output is 1 exactly when both A and B are 1.",
  "markingPoints": [
   "Distributes AND over OR correctly.",
   "Applies complement law A AND NOT A equals 0.",
   "Applies identity law to remove 0.",
   "Interprets final expression correctly."
  ],
  "lessonId": "discrete-11"
 },
 {
  "id": "discrete-exam-24",
  "courseId": "discrete",
  "topic": "Truth tables and equivalence",
  "kind": "worked",
  "marks": 5,
  "prompt": "Show not bracket p implies q is equivalent to p and not q, using a truth table or equivalence laws with full justification.",
  "modelAnswer": "Truth table rows p,q: true true gives p implies q true, negation false; p and not q false. True false gives implication false, negation true; p and not q true. False true gives implication true, negation false; p and not q false. False false gives implication true, negation false; p and not q false. Final columns match in all four rows, so the statements are equivalent.",
  "markingPoints": [
   "Lists all four assignments for p and q.",
   "Computes p implies q correctly in each row.",
   "Negates implication correctly.",
   "Computes p and not q correctly.",
   "Concludes equivalence from identical final columns."
  ],
  "lessonId": "discrete-12"
 },
 {
  "id": "discrete-exam-25",
  "courseId": "discrete",
  "topic": "Sets and Venn diagrams",
  "kind": "worked",
  "marks": 6,
  "prompt": "In a class of 90 students, 50 study Mathematics, 42 study Physics, 35 study Chemistry, 20 study Mathematics and Physics, 16 Mathematics and Chemistry, 14 Physics and Chemistry, and 7 study all three. Find how many study at least one, exactly one, and none.",
  "modelAnswer": "At least one by inclusion-exclusion: 50 plus 42 plus 35 minus 20 minus 16 minus 14 plus 7 equals 84. Exactly two equals pairwise sum minus 3 times triple: 50 minus 21 equals 29, since pairwise sum is 20 plus 16 plus 14 equals 50. Exactly one equals at least one minus exactly two minus all three: 84 minus 29 minus 7 equals 48. None equals 90 minus 84 equals 6. Check: 48 plus 29 plus 7 plus 6 equals 90.",
  "markingPoints": [
   "Applies inclusion-exclusion with correct signs.",
   "Computes at least one as 84.",
   "Computes exactly two as 29 with reasoning.",
   "Computes exactly one as 48.",
   "Computes none as 6.",
   "Checks region total equals 90."
  ],
  "lessonId": "discrete-1"
 },
 {
  "id": "discrete-exam-26",
  "courseId": "discrete",
  "topic": "Counting committees",
  "kind": "worked",
  "marks": 6,
  "prompt": "From 7 lecturers and 9 students, form a committee of 2 lecturers and 3 students. Then count committees of 5 from all 16 people with at least one lecturer.",
  "modelAnswer": "Quota committee: C of 7,2 equals 21 and C of 9,3 equals 84, product 1764. Committees of 5 from 16 with at least one lecturer: total C of 16,5 equals 4368 minus committees with no lecturer, C of 9,5 equals 126, giving 4242.",
  "markingPoints": [
   "Lecturer choices C of 7,2 equals 21.",
   "Student choices C of 9,3 equals 84.",
   "Multiplies to get 1764.",
   "Total committees C of 16,5 equals 4368.",
   "No lecturer committees C of 9,5 equals 126.",
   "Subtracts to get 4242."
  ],
  "lessonId": "discrete-2"
 },
 {
  "id": "discrete-exam-27",
  "courseId": "discrete",
  "topic": "Inclusion-exclusion and pigeonhole",
  "kind": "worked",
  "marks": 5,
  "prompt": "Among 200 integers, how many are divisible by 3 or 5? Also prove that among any 6 integers, two have difference divisible by 5.",
  "modelAnswer": "Divisible by 3: floor of 200 over 3 equals 66. Divisible by 5: 40. Divisible by both, that is by 15: floor of 200 over 15 equals 13. By inclusion-exclusion, 66 plus 40 minus 13 equals 93. For the second part, remainders modulo 5 give 5 boxes. Six integers force two into the same remainder box by pigeonhole. Equal remainders imply their difference is divisible by 5.",
  "markingPoints": [
   "Counts multiples of 3 as 66.",
   "Counts multiples of 5 as 40 and multiples of 15 as 13.",
   "Applies inclusion-exclusion to get 93.",
   "Uses 5 remainder boxes for 6 integers.",
   "Concludes equal remainders give difference divisible by 5."
  ],
  "lessonId": "discrete-3"
 },
 {
  "id": "discrete-exam-28",
  "courseId": "discrete",
  "topic": "Recurrence relations",
  "kind": "worked",
  "marks": 7,
  "prompt": "Solve a sub n equals 5 a sub n minus 1 minus 6 a sub n minus 2 with a sub 0 equals 1 and a sub 1 equals 5. Find a sub 4 from both recurrence and closed form.",
  "modelAnswer": "Characteristic equation r squared minus 5r plus 6 equals 0, roots 2 and 3. General solution a sub n equals A 2 to the power n plus B 3 to the power n. Initial conditions: A plus B equals 1 and 2A plus 3B equals 5, giving B equals 3 and A equals negative 2. Closed form a sub n equals 3 times 3 to the power n minus 2 times 2 to the power n, equivalently 3 to the power n plus 1 minus 2 to the power n plus 1. Recurrence terms: a2 equals 25 minus 6 equals 19, a3 equals 95 minus 30 equals 65, a4 equals 325 minus 114 equals 211. Closed form at n equals 4: 3 to the power 5 minus 2 to the power 5 equals 243 minus 32 equals 211. They agree.",
  "markingPoints": [
   "Writes characteristic equation correctly.",
   "Finds roots 2 and 3.",
   "Writes general solution with A and B.",
   "Uses a sub 0 to get A plus B equals 1.",
   "Uses a sub 1 and solves A equals negative 2, B equals 3.",
   "Computes a sub 4 by recurrence as 211.",
   "Verifies closed form gives 211."
  ],
  "lessonId": "discrete-4"
 },
 {
  "id": "discrete-exam-29",
  "courseId": "discrete",
  "topic": "Graphs and trees",
  "kind": "worked",
  "marks": 6,
  "prompt": "A graph has degree sequence 3,3,2,2,2,2,1,1. How many edges? If the graph is connected, is it a tree? A connected graph on 12 vertices has 15 edges. How many edges must be removed to obtain a spanning tree, and why?",
  "modelAnswer": "Degree sum equals 16, so edges equal 8. Vertices equal 8. A tree on 8 vertices has 7 edges, so with 8 edges a connected graph has exactly one cycle and is not a tree. For 12 vertices, a spanning tree has 11 edges. Starting from 15 edges, remove 4 edges, choosing cycle edges so connectedness is preserved until no cycles remain.",
  "markingPoints": [
   "Adds degree sequence to 16.",
   "Divides by 2 to get 8 edges.",
   "Compares with tree edge count 7 for 8 vertices.",
   "Concludes connected graph is not a tree and has a cycle.",
   "Spanning tree on 12 vertices has 11 edges.",
   "Removes 4 edges while preserving connectedness."
  ],
  "lessonId": "discrete-5"
 },
 {
  "id": "discrete-exam-30",
  "courseId": "discrete",
  "topic": "Counting codes and arrangements",
  "kind": "worked",
  "marks": 8,
  "prompt": "Count: (a) 4 digit PINs with repetition allowed; (b) 4 digit PINs with all digits distinct; (c) arrangements of the letters in LETTER; (d) ways to choose an ordered president and secretary from 12 people; (e) ways to choose an unordered pair from 12 people.",
  "modelAnswer": "(a) Each of 4 positions has 10 choices: 10 to the power 4 equals 10000. (b) Distinct digits: 10 times 9 times 8 times 7 equals 5040. (c) LETTER has 6 letters with T repeated twice and E repeated twice: 6 factorial divided by 2 factorial 2 factorial equals 720 divided by 4 equals 180. (d) Ordered roles: P of 12,2 equals 12 times 11 equals 132. (e) Unordered pair: C of 12,2 equals 66.",
  "markingPoints": [
   "Part a uses product rule with repetition.",
   "Part a result 10000.",
   "Part b uses decreasing choices 10,9,8,7.",
   "Part b result 5040.",
   "Part c identifies repeated T and E.",
   "Part c result 180.",
   "Part d ordered count 132.",
   "Part e unordered count 66."
  ],
  "lessonId": "discrete-6"
 },
 {
  "id": "digital-logic-exam-1",
  "courseId": "digital-logic",
  "topic": "binary",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Binary 110101 equals decimal what?",
  "modelAnswer": "32 plus 16 plus 4 plus 1 equals 53. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct value 53."
  ],
  "lessonId": "digital-logic-1",
  "options": [
   "51",
   "53",
   "55",
   "45"
  ],
  "answer": 1
 },
 {
  "id": "digital-logic-exam-2",
  "courseId": "digital-logic",
  "topic": "hex",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Hexadecimal 3A equals decimal what?",
  "modelAnswer": "3 times 16 plus 10 equals 58. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct value 58."
  ],
  "lessonId": "digital-logic-2",
  "options": [
   "52",
   "58",
   "62",
   "42"
  ],
  "answer": 1
 },
 {
  "id": "digital-logic-exam-3",
  "courseId": "digital-logic",
  "topic": "boolean",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Not (A plus B) equals what?",
  "modelAnswer": "De Morgan: not (A plus B) equals Abar Bbar.",
  "markingPoints": [
   "Correct De Morgan form."
  ],
  "lessonId": "digital-logic-3",
  "options": [
   "Abar plus Bbar",
   "Abar Bbar",
   "A B",
   "A plus Bbar"
  ],
  "answer": 1
 },
 {
  "id": "digital-logic-exam-4",
  "courseId": "digital-logic",
  "topic": "gates",
  "kind": "mcq",
  "marks": 1,
  "prompt": "NAND gate inputs 1 and 1 give output what?",
  "modelAnswer": "AND gives 1, inverted to 0. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Output 0."
  ],
  "lessonId": "digital-logic-4",
  "options": [
   "1",
   "0",
   "XOR",
   "Floating"
  ],
  "answer": 1
 },
 {
  "id": "digital-logic-exam-5",
  "courseId": "digital-logic",
  "topic": "gates",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Full adder sum bit is which function?",
  "modelAnswer": "Sum is 1 for odd number of ones, XOR of three inputs.",
  "markingPoints": [
   "XOR of three inputs."
  ],
  "lessonId": "digital-logic-5",
  "options": [
   "Majority",
   "AND of inputs",
   "XOR of A, B and carry in",
   "OR of inputs"
  ],
  "answer": 2
 },
 {
  "id": "digital-logic-exam-6",
  "courseId": "digital-logic",
  "topic": "truth tables",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Minterm for A 1, B 0, C 1 is what?",
  "modelAnswer": "Plain for 1, complemented for 0: A Bbar C.",
  "markingPoints": [
   "Correct minterm."
  ],
  "lessonId": "digital-logic-6",
  "options": [
   "Abar B C",
   "A B C",
   "A plus Bbar plus C",
   "A Bbar C"
  ],
  "answer": 3
 },
 {
  "id": "digital-logic-exam-7",
  "courseId": "digital-logic",
  "topic": "kmap",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Group of 4 ones in a 4 variable K map eliminates how many variables?",
  "modelAnswer": "Four equals 2 squared, so two variables drop out.",
  "markingPoints": [
   "Two variables eliminated."
  ],
  "lessonId": "digital-logic-7",
  "options": [
   "1",
   "3",
   "2",
   "0"
  ],
  "answer": 2
 },
 {
  "id": "digital-logic-exam-8",
  "courseId": "digital-logic",
  "topic": "adder",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Full adder A 1, B 1, carry in 1: sum and carry out?",
  "modelAnswer": "Total 3 is binary 11. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Sum 1 carry 1."
  ],
  "lessonId": "digital-logic-8",
  "options": [
   "0 and 1",
   "1 and 1",
   "1 and 0",
   "0 and 0"
  ],
  "answer": 1
 },
 {
  "id": "digital-logic-exam-9",
  "courseId": "digital-logic",
  "topic": "mux",
  "kind": "mcq",
  "marks": 1,
  "prompt": "4 to 1 mux, select S1 S0 equals 10, chooses which input?",
  "modelAnswer": "Select code 10 is binary 2, choosing I2. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Chooses I2."
  ],
  "lessonId": "digital-logic-9",
  "options": [
   "I0",
   "I1",
   "I3",
   "I2"
  ],
  "answer": 3
 },
 {
  "id": "digital-logic-exam-10",
  "courseId": "digital-logic",
  "topic": "decoder",
  "kind": "mcq",
  "marks": 1,
  "prompt": "2 to 4 decoder input 10 activates which output?",
  "modelAnswer": "10 is binary 2, so Y2. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Y2 active."
  ],
  "lessonId": "digital-logic-10",
  "options": [
   "Y1",
   "Y2",
   "Y3",
   "Y0"
  ],
  "answer": 1
 },
 {
  "id": "digital-logic-exam-11",
  "courseId": "digital-logic",
  "topic": "comparator",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A 0110 compared with B 0111 gives what?",
  "modelAnswer": "First difference at lowest bit: A 0, B 1, so A less.",
  "markingPoints": [
   "A less than B."
  ],
  "lessonId": "digital-logic-11",
  "options": [
   "A greater",
   "Equal",
   "A less",
   "Invalid"
  ],
  "answer": 2
 },
 {
  "id": "digital-logic-exam-12",
  "courseId": "digital-logic",
  "topic": "flip-flop",
  "kind": "mcq",
  "marks": 1,
  "prompt": "D flip flop Qnext equals what at active edge?",
  "modelAnswer": "D flip flop copies D to Q at the edge. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Qnext equals D."
  ],
  "lessonId": "digital-logic-12",
  "options": [
   "Qbar",
   "D",
   "0 always",
   "Dbar"
  ],
  "answer": 1
 },
 {
  "id": "digital-logic-exam-13",
  "courseId": "digital-logic",
  "topic": "register",
  "kind": "mcq",
  "marks": 1,
  "prompt": "4 bit register 0110 shifted left, 0 entering, becomes what?",
  "modelAnswer": "Bits move left: 1100. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Result 1100."
  ],
  "lessonId": "digital-logic-1",
  "options": [
   "1100",
   "0011",
   "1010",
   "0111"
  ],
  "answer": 0
 },
 {
  "id": "digital-logic-exam-14",
  "courseId": "digital-logic",
  "topic": "counter",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Mod 6 counter needs at least how many flip flops?",
  "modelAnswer": "Two give 4 states, three give 8, so three needed.",
  "markingPoints": [
   "Three flip flops."
  ],
  "lessonId": "digital-logic-2",
  "options": [
   "2",
   "6",
   "3",
   "4"
  ],
  "answer": 2
 },
 {
  "id": "digital-logic-exam-15",
  "courseId": "digital-logic",
  "topic": "timing",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Setup time is the time data must be stable when?",
  "modelAnswer": "Setup time is stability required before the active edge.",
  "markingPoints": [
   "Stable before edge."
  ],
  "lessonId": "digital-logic-3",
  "options": [
   "After clock edge",
   "Before clock edge",
   "During reset",
   "Between outputs"
  ],
  "answer": 1
 },
 {
  "id": "digital-logic-exam-16",
  "courseId": "digital-logic",
  "topic": "boolean simplification",
  "kind": "written",
  "marks": 4,
  "prompt": "Explain absorption and consensus theorems, giving one example of each and why removing terms is safe.",
  "modelAnswer": "Absorption: A plus A B equals A, because if A is 1 output is 1 and if A is 0 both terms are 0; example X plus X Y equals X. Consensus: A B plus Abar C plus B C equals A B plus Abar C, because when B and C are 1, either A or Abar makes a remaining term 1; example with variables P Q R similarly. Removing covered terms does not change any truth table row, and reduces gates and literals.",
  "markingPoints": [
   "Absorption statement correct",
   "Absorption example or justification",
   "Consensus statement correct",
   "Consensus justification by cases"
  ],
  "lessonId": "digital-logic-4"
 },
 {
  "id": "digital-logic-exam-17",
  "courseId": "digital-logic",
  "topic": "moore vs mealy",
  "kind": "written",
  "marks": 5,
  "prompt": "Compare Moore and Mealy machines: output dependence, state count tendency, reaction timing, glitch risk, and one suitable use each.",
  "modelAnswer": "Moore output depends only on present state, changes after clock edge, tends to need more states, has cleaner outputs, suits control signals and lamps. Mealy output depends on state and present input, can react in same cycle and often needs fewer states, but input changes can glitch output mid cycle, suits sequence detection sampled synchronously. Both need complete transitions and safe unused states.",
  "markingPoints": [
   "Moore output depends on state only",
   "Mealy output depends on state and input",
   "State count or reaction timing comparison",
   "Glitch risk comparison",
   "Suitable use for each or completeness point"
  ],
  "lessonId": "digital-logic-5"
 },
 {
  "id": "digital-logic-exam-18",
  "courseId": "digital-logic",
  "topic": "latch vs flip-flop",
  "kind": "written",
  "marks": 4,
  "prompt": "Distinguish latch and flip flop, explain SR forbidden state, and state how JK solves it.",
  "modelAnswer": "A latch is level sensitive and transparent while enabled; a flip flop is edge triggered and samples at the clock edge. SR latch with S and R both 1 forces Q and Qbar to same value and races on release, so forbidden. JK interprets J and K both 1 as toggle, giving defined behaviour for all input combinations.",
  "markingPoints": [
   "Latch level sensitive or transparent",
   "Flip flop edge triggered",
   "SR both 1 forbidden with race reason",
   "JK both 1 toggles"
  ],
  "lessonId": "digital-logic-6"
 },
 {
  "id": "digital-logic-exam-19",
  "courseId": "digital-logic",
  "topic": "ripple vs synchronous",
  "kind": "written",
  "marks": 5,
  "prompt": "Compare ripple and synchronous counters for clocking, delay, glitches, gate cost and typical use.",
  "modelAnswer": "Ripple stages are clocked by previous output, delays accumulate across stages, decoded outputs glitch, gate cost is low, suitable for simple frequency division. Synchronous stages share one clock, toggle logic is combinational, all bits change together after one clock to Q delay, cost is more gates, suitable for general counting and decoded outputs. Maximum frequency is higher and timing analysis simpler for synchronous design.",
  "markingPoints": [
   "Ripple clocking described",
   "Ripple delay accumulation",
   "Glitch behaviour",
   "Synchronous shared clock and toggle logic",
   "Cost or typical use comparison"
  ],
  "lessonId": "digital-logic-7"
 },
 {
  "id": "digital-logic-exam-20",
  "courseId": "digital-logic",
  "topic": "hazards",
  "kind": "written",
  "marks": 6,
  "prompt": "Explain static 1 hazard using F equals A B plus Abar C, when it occurs, why delay causes it, and how consensus term fixes it. State when hazards matter most.",
  "modelAnswer": "With B and C both 1, F should stay 1 for A 0 or 1. When A falls, A B turns off before Abar rises through the NOT gate to turn on Abar C, so F briefly dips to 0: static 1 hazard. Adding consensus term B C, which remains 1 throughout because B and C are 1, covers the transition: F equals A B plus Abar C plus B C. Hazards matter most when output drives asynchronous reset, clock, enable or latch inputs; synchronous sampling after settling usually ignores brief glitches.",
  "markingPoints": [
   "Condition B and C both 1 identified",
   "Expected output stays 1",
   "Delay race explanation",
   "Brief dip named static 1 hazard",
   "Consensus term B C added",
   "When hazards matter stated"
  ],
  "lessonId": "digital-logic-8"
 },
 {
  "id": "digital-logic-exam-21",
  "courseId": "digital-logic",
  "topic": "priority encoder",
  "kind": "written",
  "marks": 4,
  "prompt": "Explain why plain encoders fail with multiple active inputs and no active input, and how priority encoder plus valid output solve both.",
  "modelAnswer": "Plain encoder assumes one hot input; multiple active inputs blend codes and may indicate a wrong line, and no active input gives code 00 identical to input 0 active. Priority encoder reports highest priority active input, masking lower ones deterministically. Valid output is OR of inputs, distinguishing none active, valid 0, from input 0 active, valid 1 with code 00.",
  "markingPoints": [
   "Multiple input blending problem",
   "No input versus I0 ambiguity",
   "Priority masking solution",
   "Valid output solution"
  ],
  "lessonId": "digital-logic-9"
 },
 {
  "id": "digital-logic-exam-22",
  "courseId": "digital-logic",
  "topic": "setup hold metastability",
  "kind": "written",
  "marks": 5,
  "prompt": "Define setup time, hold time and metastability, and describe synchronising an asynchronous button input.",
  "modelAnswer": "Setup time: data stable before active clock edge. Hold time: data stable after edge. Violating either may cause metastability, output hovering between levels then settling unpredictably, possibly late. Asynchronous button should pass through two flip flops clocked by system clock, first may go metastable and settles before second samples, and only synchronised signal enters logic, ideally with debounce for mechanical contacts.",
  "markingPoints": [
   "Setup definition",
   "Hold definition",
   "Metastability definition",
   "Two flip flop synchroniser described",
   "Only synchronised signal used, or debounce noted"
  ],
  "lessonId": "digital-logic-10"
 },
 {
  "id": "digital-logic-exam-23",
  "courseId": "digital-logic",
  "topic": "kmap rules",
  "kind": "written",
  "marks": 4,
  "prompt": "State K map grouping rules: label order, group sizes, adjacency including wrap, and reading a term from a group.",
  "modelAnswer": "Labels use Gray order 00, 01, 11, 10 so neighbours differ in one variable. Groups are rectangles of 1, 2, 4, 8 or 16 ones, as large as possible, may overlap and wrap around edges, diagonals do not count. Term keeps variables constant in group, plain if constant 1, complemented if constant 0, absent if changing. Every one must be covered, no zero included, do not cares may enlarge groups.",
  "markingPoints": [
   "Gray order labels",
   "Power of two group sizes",
   "Adjacency, overlap and wrap rules",
   "Reading constant variables into term"
  ],
  "lessonId": "digital-logic-11"
 },
 {
  "id": "digital-logic-exam-24",
  "courseId": "digital-logic",
  "topic": "binary hex signed",
  "kind": "worked",
  "marks": 6,
  "prompt": "Convert binary 10111100 to hex and unsigned decimal. Then interpret it as 8 bit two complement signed value. Show working.",
  "modelAnswer": "Group in fours: 1011 1100 equals B C, so hex BC. Unsigned: 128 plus 32 plus 16 plus 8 plus 4 equals 188. Signed: top bit weight -128, plus 32 plus 16 plus 8 plus 4 equals -68. Check: 188 minus 256 equals -68.",
  "markingPoints": [
   "Correct grouping 1011 1100",
   "Hex BC",
   "Unsigned weights or sum",
   "Unsigned 188",
   "Signed method negative top weight or subtract 256",
   "Signed -68"
  ],
  "lessonId": "digital-logic-12"
 },
 {
  "id": "digital-logic-exam-25",
  "courseId": "digital-logic",
  "topic": "kmap simplification",
  "kind": "worked",
  "marks": 7,
  "prompt": "Simplify F equals sum of m(0,1,2,5,6,7) for variables A B C using K map reasoning. Give minimal SOP and verify two rows.",
  "modelAnswer": "Ones are 000, 001, 010, 101, 110, 111. Valid pair groups include Abar Bbar covering 000 and 001, B Cbar covering 010 and 110, and A C covering 101 and 111. Together these three groups cover all six ones and no zero, so a minimal SOP is F equals Abar Bbar plus B Cbar plus A C. Check row 010: B Cbar is 1, so F is 1. Check row 011: all three terms are 0, so F is 0, as required. Other three term covers are acceptable if they cover exactly the ones.",
  "markingPoints": [
   "Ones listed or map filled correctly",
   "Valid groups of two identified",
   "No zero included in groups",
   "All ones covered",
   "Minimal three term SOP given",
   "Verification row correct",
   "Second verification or zero row check"
  ],
  "lessonId": "digital-logic-1"
 },
 {
  "id": "digital-logic-exam-26",
  "courseId": "digital-logic",
  "topic": "adder mux",
  "kind": "worked",
  "marks": 6,
  "prompt": "Add 0111 and 0101 using full adder reasoning column by column. State the result and carry out. Then give the output of a 2 to 1 mux that selects the sum when S is 1 and 0000 when S is 0, with S equals 0.",
  "modelAnswer": "Bit0: 1+1 sum0 carry1. Bit1: 1+0+carry1 sum0 carry1. Bit2: 1+1+carry1 sum1 carry1. Bit3: 0+0+carry1 sum1 carry0. Result 1100 decimal 12, carry out 0. Mux S 0 selects 0000 input, output 0000, even though adder result is 1100.",
  "markingPoints": [
   "Bit0 correct",
   "Bit1 with carry correct",
   "Bit2 with carry correct",
   "Bit3 and result 1100",
   "Carry out 0 or decimal 12",
   "Mux output 0000 for S 0"
  ],
  "lessonId": "digital-logic-2"
 },
 {
  "id": "digital-logic-exam-27",
  "courseId": "digital-logic",
  "topic": "decoder comparator",
  "kind": "worked",
  "marks": 5,
  "prompt": "A 3 to 8 decoder input is 101. Which output is active in active high and active low forms? Compare A 1010 with B 1001 and justify.",
  "modelAnswer": "101 is binary 5, so Y5 active. Active high: Y5 equals 1, others 0. Active low: Y5 equals 0, others 1. Compare A 1010 and B 1001 from MSB: bits 1 equal, 0 equal, then A bit 1 versus B bit 0, first difference, so A greater than B.",
  "markingPoints": [
   "101 equals 5",
   "Active high Y5 equals 1",
   "Active low Y5 equals 0",
   "Comparison scan from MSB",
   "A greater than B conclusion"
  ],
  "lessonId": "digital-logic-3"
 },
 {
  "id": "digital-logic-exam-28",
  "courseId": "digital-logic",
  "topic": "counter design",
  "kind": "worked",
  "marks": 8,
  "prompt": "Design synchronous mod 6 up counter states 0 to 5 using T flip flops. Give state sequence, toggle conditions, equations, and unused state handling.",
  "modelAnswer": "States Q2 Q1 Q0: 000,001,010,011,100,101, back to 000. Toggles per transition: bit0 toggles every transition including 101 to 000, so T0 equals 1. Bit1 toggles on 001 to 010 and 011 to 100, condition Q0 and not Q2, so T1 equals Q0 Q2bar. Bit2 toggles on 011 to 100 and 101 to 000, condition Q0 and (Q1 or Q2), so T2 equals Q0(Q1 plus Q2). Check 101: T2 T1 T0 equals 1 0 1, next 000. Unused states 110 and 111: with these equations 110 has T 000, would lock, so add reset or modify logic to force unused states to 000; a complete design must state self recovery, for example synchronous clear when Q2 Q1 is 1.",
  "markingPoints": [
   "State sequence 0 to 5 correct",
   "Return 5 to 0",
   "T0 equals 1 justified",
   "T1 condition correct",
   "T1 equation correct",
   "T2 condition correct",
   "T2 equation correct",
   "Unused states 6 and 7 handled or identified"
  ],
  "lessonId": "digital-logic-4"
 },
 {
  "id": "digital-logic-exam-29",
  "courseId": "digital-logic",
  "topic": "fsm detector",
  "kind": "worked",
  "marks": 7,
  "prompt": "Design Moore detector for sequence 101 with overlap. Give states meaning, transitions for both inputs, output state, and encoding suggestion.",
  "modelAnswer": "States: S0 seen nothing, S1 seen 1, S2 seen 10, S3 seen 101 output 1. Transitions: S0 on 0 stay S0, on 1 to S1. S1 on 0 to S2, on 1 stay S1. S2 on 0 to S0, on 1 to S3. S3 on 0 to S2 because suffix 10, on 1 to S1 because suffix 1, handling overlap. Output 1 only in S3. Encoding example S0 00, S1 01, S2 10, S3 11, output equals Q1 Q0, D inputs from next state table simplified by K maps.",
  "markingPoints": [
   "State meanings as suffix memory",
   "S0 transitions correct",
   "S1 transitions correct",
   "S2 transitions correct",
   "S3 overlap transitions correct",
   "Output only in detected state",
   "Encoding or output equation given"
  ],
  "lessonId": "digital-logic-5"
 },
 {
  "id": "digital-logic-exam-30",
  "courseId": "digital-logic",
  "topic": "timing slack",
  "kind": "worked",
  "marks": 5,
  "prompt": "Clock period 16 ns. Register clock to Q 2 ns, combinational logic 10 ns, setup 1 ns, skew penalty 1 ns. Calculate slack, verdict, and one fix if it failed. Also state minimum period.",
  "modelAnswer": "Required time equals 2 plus 10 plus 1 plus 1 equals 14 ns. Slack equals 16 minus 14 equals 2 ns, positive, so timing passes. Minimum period is just over 14 ns, maximum frequency about 71 MHz. If slack were negative, fixes include simplifying logic, pipelining with a register, slowing clock, or faster gates.",
  "markingPoints": [
   "Required time sum 14 ns",
   "Slack calculation 2 ns",
   "Positive slack verdict",
   "Minimum period or max frequency",
   "Valid fix named"
  ],
  "lessonId": "digital-logic-6"
 },
 {
  "id": "hci-exam-1",
  "courseId": "hci",
  "topic": "HCI fundamentals",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Usability is best judged by:",
  "modelAnswer": "Usability is effectiveness, efficiency and satisfaction for specified users, goals and context.",
  "markingPoints": [
   "Usability is effectiveness, efficiency and satisfaction for specified users, goals and context."
  ],
  "lessonId": "hci-1",
  "options": [
   "Designer preference",
   "Specified users reaching specified goals in a context",
   "Number of colours",
   "Code length"
  ],
  "answer": 1
 },
 {
  "id": "hci-exam-2",
  "courseId": "hci",
  "topic": "User research",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Which method best shows actual behaviour?",
  "modelAnswer": "Observation reveals actions and workarounds.",
  "markingPoints": [
   "Observation reveals actions and workarounds."
  ],
  "lessonId": "hci-2",
  "options": [
   "Observation of a real task",
   "Opinion poll",
   "Logo vote",
   "Brainstorm"
  ],
  "answer": 0
 },
 {
  "id": "hci-exam-3",
  "courseId": "hci",
  "topic": "Personas",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A persona must be:",
  "modelAnswer": "Personas summarise research patterns. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Personas summarise research patterns."
  ],
  "lessonId": "hci-3",
  "options": [
   "Evidence based pattern of users",
   "A stereotype",
   "The client",
   "A celebrity profile"
  ],
  "answer": 0
 },
 {
  "id": "hci-exam-4",
  "courseId": "hci",
  "topic": "Usability principles",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Recognition rather than recall means:",
  "modelAnswer": "Visible options reduce memory load. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Visible options reduce memory load."
  ],
  "lessonId": "hci-4",
  "options": [
   "Hide options",
   "Show options users can recognise",
   "Force memorised codes",
   "Remove labels"
  ],
  "answer": 1
 },
 {
  "id": "hci-exam-5",
  "courseId": "hci",
  "topic": "Accessibility",
  "kind": "mcq",
  "marks": 1,
  "prompt": "WCAG AA normal text contrast is at least:",
  "modelAnswer": "AA normal text requires 4.5 to 1. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "AA normal text requires 4.5 to 1."
  ],
  "lessonId": "hci-5",
  "options": [
   "2 to 1",
   "3 to 1",
   "4.5 to 1",
   "20 to 1"
  ],
  "answer": 2
 },
 {
  "id": "hci-exam-6",
  "courseId": "hci",
  "topic": "Information architecture",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Card sorting reveals:",
  "modelAnswer": "Users group and label cards. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Users group and label cards."
  ],
  "lessonId": "hci-6",
  "options": [
   "Grouping mental models",
   "Battery life",
   "Server cost",
   "Font rendering"
  ],
  "answer": 0
 },
 {
  "id": "hci-exam-7",
  "courseId": "hci",
  "topic": "Interaction design",
  "kind": "mcq",
  "marks": 1,
  "prompt": "After payment success, users need:",
  "modelAnswer": "Proof and next step build trust. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Proof and next step build trust."
  ],
  "lessonId": "hci-7",
  "options": [
   "Blank screen",
   "Confirmation with reference",
   "Only animation",
   "A new advert"
  ],
  "answer": 1
 },
 {
  "id": "hci-exam-8",
  "courseId": "hci",
  "topic": "Wireframes",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Low fidelity wireframes help teams:",
  "modelAnswer": "Rough sketches invite structural criticism.",
  "markingPoints": [
   "Rough sketches invite structural criticism."
  ],
  "lessonId": "hci-8",
  "options": [
   "Test structure cheaply",
   "Choose final brand colours",
   "Avoid users",
   "Write database code"
  ],
  "answer": 0
 },
 {
  "id": "hci-exam-9",
  "courseId": "hci",
  "topic": "Prototypes",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Wizard of Oz prototyping means:",
  "modelAnswer": "It tests intelligent behaviour before building.",
  "markingPoints": [
   "It tests intelligent behaviour before building."
  ],
  "lessonId": "hci-9",
  "options": [
   "Human simulates system response",
   "Magic code",
   "Automatic design",
   "No testing"
  ],
  "answer": 0
 },
 {
  "id": "hci-exam-10",
  "courseId": "hci",
  "topic": "Usability testing",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A good task scenario avoids:",
  "modelAnswer": "It should test findability, not obedience.",
  "markingPoints": [
   "It should test findability, not obedience."
  ],
  "lessonId": "hci-10",
  "options": [
   "Context",
   "Goal",
   "Exact click instructions",
   "Starting point"
  ],
  "answer": 2
 },
 {
  "id": "hci-exam-11",
  "courseId": "hci",
  "topic": "Evaluation",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A funnel conversion rate is:",
  "modelAnswer": "Conversion is proportion completing. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Conversion is proportion completing."
  ],
  "lessonId": "hci-11",
  "options": [
   "Completions divided by starters",
   "Errors divided by colours",
   "Clicks divided by fonts",
   "Time divided by price"
  ],
  "answer": 0
 },
 {
  "id": "hci-exam-12",
  "courseId": "hci",
  "topic": "Iteration",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Regression testing checks:",
  "modelAnswer": "It protects working paths. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "It protects working paths."
  ],
  "lessonId": "hci-12",
  "options": [
   "Fixes did not break existing tasks",
   "Colours are fashionable",
   "Users never complain",
   "Code is longer"
  ],
  "answer": 0
 },
 {
  "id": "hci-exam-13",
  "courseId": "hci",
  "topic": "Accessibility",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Decorative images should have:",
  "modelAnswer": "Screen readers should skip decoration. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Screen readers should skip decoration."
  ],
  "lessonId": "hci-1",
  "options": [
   "Long alt text",
   "Empty alt text",
   "File name alt",
   "No heading"
  ],
  "answer": 1
 },
 {
  "id": "hci-exam-14",
  "courseId": "hci",
  "topic": "User research",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A leading question creates:",
  "modelAnswer": "It pushes respondents toward an answer. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "It pushes respondents toward an answer."
  ],
  "lessonId": "hci-2",
  "options": [
   "Bias",
   "Consent",
   "Sampling",
   "Accessibility"
  ],
  "answer": 0
 },
 {
  "id": "hci-exam-15",
  "courseId": "hci",
  "topic": "Heuristics",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Error recovery heuristic is violated when:",
  "modelAnswer": "Clearing data harms recovery. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Clearing data harms recovery."
  ],
  "lessonId": "hci-3",
  "options": [
   "Data is preserved",
   "One error clears a long form",
   "Labels are clear",
   "Undo exists"
  ],
  "answer": 1
 },
 {
  "id": "hci-exam-16",
  "courseId": "hci",
  "topic": "User research",
  "kind": "written",
  "marks": 5,
  "prompt": "Design an ethical user research plan to learn why students abandon online fee payment. Include question, methods, participants, consent and analysis.",
  "modelAnswer": "The plan asks why students abandon payment and which step breaks trust. Interviews with students who completed, abandoned and paid offline explore reasons; observation of a simulated payment reveals behaviour; a later survey estimates frequency. Participants vary by level, device and payment experience. Consent covers purpose, recording, privacy, withdrawal and no collection of bank details. Analysis separates quotes from interpretation, themes problems, counts patterns cautiously and links each finding to a design decision.",
  "markingPoints": [
   "Clear research question tied to a decision",
   "Interviews and observation matched to why and behaviour",
   "Survey used only to estimate frequency after discovery",
   "Representative participants across relevant differences",
   "Consent, privacy and no sensitive financial data"
  ],
  "lessonId": "hci-4"
 },
 {
  "id": "hci-exam-17",
  "courseId": "hci",
  "topic": "Personas and scenarios",
  "kind": "written",
  "marks": 4,
  "prompt": "Create a persona and scenario for a campus clinic booking service and explain how they change design decisions.",
  "modelAnswer": "Persona: Aisha, 200 level, uses a low cost Android phone, has limited data, and needs urgent care without missing lectures. Scenario: at night in the hostel with fever and weak network, she must book the earliest morning slot and keep proof offline. Decisions follow: urgent slot first, few form fields, SMS or downloadable proof, clear cancellation, and language that avoids medical jargon.",
  "markingPoints": [
   "Evidence based persona with goals and constraints",
   "Concrete scenario with context, obstacle and success",
   "Design decisions traced to persona needs",
   "Offline proof and low data needs addressed"
  ],
  "lessonId": "hci-5"
 },
 {
  "id": "hci-exam-18",
  "courseId": "hci",
  "topic": "Usability principles",
  "kind": "written",
  "marks": 6,
  "prompt": "Redesign a scholarship application form that clears all data after one error. Apply at least five usability principles.",
  "modelAnswer": "Group fields into sections with progress, use student language, mark required fields, show format examples, validate inline after leaving a field, preserve all entries, place specific error messages beside fields, provide save draft, review before submission, confirmation with reference, and accessible labels and focus. Principles include error prevention, error recovery, recognition rather than recall, visibility of status, consistency and user control.",
  "markingPoints": [
   "Grouping, progress and clear required fields",
   "Familiar labels and format examples",
   "Inline validation without nagging",
   "Data preserved with specific error messages",
   "Save draft, review and confirmation reference",
   "Accessibility of labels, focus and errors"
  ],
  "lessonId": "hci-6"
 },
 {
  "id": "hci-exam-19",
  "courseId": "hci",
  "topic": "Accessibility",
  "kind": "written",
  "marks": 5,
  "prompt": "Audit a timetable page delivered as an image. List accessibility problems and fixes under WCAG principles.",
  "modelAnswer": "Perceivable: image text is unavailable to screen readers and zoom, so use a real table with headings and sufficient contrast. Operable: ensure keyboard navigation, visible focus and no time limit. Understandable: use clear day and venue labels and predictable layout. Robust: semantic table markup, heading order and alt text for any meaningful map. Test with keyboard, zoom and screen reader.",
  "markingPoints": [
   "Perceivable problems and text table fix",
   "Contrast and not colour alone",
   "Operable keyboard and visible focus",
   "Understandable labels and predictable structure",
   "Robust semantic markup and testing method"
  ],
  "lessonId": "hci-7"
 },
 {
  "id": "hci-exam-20",
  "courseId": "hci",
  "topic": "Information architecture",
  "kind": "written",
  "marks": 4,
  "prompt": "Reorganise a university website where students cannot find results, transcripts and fee receipts. Justify labels and test the structure.",
  "modelAnswer": "Group by student tasks: Results and transcripts, Pay fees and receipts, Register courses, Hostel, Clinic. Use task labels with office names as secondary text, cross link transcript fee steps, keep frequent tasks shallow, and support search synonyms. Test with card sorting for grouping and tree testing for findability, measuring success and first click.",
  "markingPoints": [
   "Task based grouping rather than offices",
   "Clear mutually exclusive labels",
   "Cross links for multi step tasks",
   "Card sorting and tree testing with measures"
  ],
  "lessonId": "hci-8"
 },
 {
  "id": "hci-exam-21",
  "courseId": "hci",
  "topic": "Prototypes",
  "kind": "written",
  "marks": 6,
  "prompt": "Choose prototype types to test a new admissions chatbot and a course enrolment flow. Justify fidelity, tasks, data and limits.",
  "modelAnswer": "For the chatbot, Wizard of Oz with approved answers tests real questions, fallback and trust before AI is built; log unanswered questions. For enrolment, a clickable prototype with realistic courses, clashes, full classes and confirmation tests navigation and language. Paper could test labels earlier. State limits: neither proves performance, security, real data accuracy or accessibility fully, so later tests are planned.",
  "markingPoints": [
   "Wizard of Oz chosen for chatbot questions and fallback",
   "Clickable prototype for enrolment flow",
   "Fidelity matched to each question",
   "Realistic data including clashes and full classes",
   "Tasks that can fail and reveal confusion",
   "Limits and next tests stated"
  ],
  "lessonId": "hci-9"
 },
 {
  "id": "hci-exam-22",
  "courseId": "hci",
  "topic": "Usability testing",
  "kind": "written",
  "marks": 5,
  "prompt": "Write a usability test plan for downloading a fee receipt, including tasks, moderation and severity analysis.",
  "modelAnswer": "Recruit five to eight representative students, obtain consent, start at portal home, task: find proof of fee payment for departmental clearance and download it. Success is unaided download of correct receipt. Moderator uses think aloud and neutral probes, does not teach, records path, errors, time and quotes. Findings are grouped, severity rated by frequency, impact and persistence, and fixes are prioritised with evidence.",
  "markingPoints": [
   "Representative participants and consent",
   "Realistic task without click instructions",
   "Success criteria defined before testing",
   "Neutral moderation and think aloud",
   "Recording of path, errors, time and quotes"
  ],
  "lessonId": "hci-10"
 },
 {
  "id": "hci-exam-23",
  "courseId": "hci",
  "topic": "Iteration capstone",
  "kind": "written",
  "marks": 4,
  "prompt": "Explain how you would prioritise and validate fixes after a usability test found a payment blocker, colour complaints and slow search.",
  "modelAnswer": "Fix the payment blocker first because impact and trust loss are highest, then slow search if it affects many students, then colour unless contrast fails accessibility. Retest the same payment and search tasks with comparable users, run regression checks on previously successful paths, monitor analytics and complaints after release, and report before and after evidence with limits.",
  "markingPoints": [
   "Priority by impact, frequency, effort and risk",
   "Accessibility exception for colour contrast",
   "Retest same tasks with comparable users",
   "Regression checks and post release monitoring"
  ],
  "lessonId": "hci-11"
 },
 {
  "id": "hci-exam-24",
  "courseId": "hci",
  "topic": "Usability testing",
  "kind": "worked",
  "marks": 6,
  "prompt": "In a receipt download test, 18 of 24 participants succeeded unaided, 4 succeeded with a hint, and 2 failed. Calculate unaided success rate, assisted success rate, failure rate, and state the design implication.",
  "modelAnswer": "Unaided success equals 18/24 = 75 percent. Assisted success equals 4/24 = 16.7 percent. Failure equals 2/24 = 8.3 percent. Total eventual success is 22/24 = 91.7 percent, but unaided success is the headline usability measure. Inspect the six who needed help or failed for a common blocker, fix it, and retest the same task.",
  "markingPoints": [
   "Unaided success 18/24 = 75 percent",
   "Assisted success 4/24 = 16.7 percent",
   "Failure 2/24 = 8.3 percent",
   "Eventual success 22/24 = 91.7 percent",
   "Unaided rate used as headline measure",
   "Inspect non unaided paths, fix and retest"
  ],
  "lessonId": "hci-12"
 },
 {
  "id": "hci-exam-25",
  "courseId": "hci",
  "topic": "Efficiency",
  "kind": "worked",
  "marks": 5,
  "prompt": "Average task time falls from 96 seconds to 64 seconds after redesign. Calculate absolute saving, percentage reduction, and time saved for 300 students.",
  "modelAnswer": "Absolute saving equals 96 - 64 = 32 seconds per student. Percentage reduction equals 32/96 x 100 = 33.3 percent. For 300 students, saving equals 32 x 300 = 9,600 seconds, which is 160 minutes or 2 hours 40 minutes, assuming similar users and tasks.",
  "markingPoints": [
   "Absolute saving 32 seconds",
   "Percentage reduction 32/96 x 100",
   "Result 33.3 percent",
   "300 students save 9,600 seconds",
   "Equals 160 minutes, with assumption stated"
  ],
  "lessonId": "hci-1"
 },
 {
  "id": "hci-exam-26",
  "courseId": "hci",
  "topic": "SUS evaluation",
  "kind": "worked",
  "marks": 8,
  "prompt": "A System Usability Scale questionnaire has responses 4,2,5,1,4,2,5,1,4,2 for items 1 to 10. Calculate the SUS score and interpret it.",
  "modelAnswer": "Odd items 1,3,5,7,9 contribute response minus 1: 3+4+3+4+3 = 17. Even items 2,4,6,8,10 contribute 5 minus response: 3+4+3+4+3 = 17. Total equals 34. SUS score equals 34 x 2.5 = 85. This is well above the common average near 68 and suggests excellent perceived usability, but it is one respondent, so it must not be generalised alone.",
  "markingPoints": [
   "Odd item rule response minus 1",
   "Odd contribution 17",
   "Even item rule 5 minus response",
   "Even contribution 17",
   "Total 34",
   "Multiply by 2.5",
   "SUS score 85",
   "Interpretation with single respondent caution"
  ],
  "lessonId": "hci-2"
 },
 {
  "id": "hci-exam-27",
  "courseId": "hci",
  "topic": "Funnel analytics",
  "kind": "worked",
  "marks": 6,
  "prompt": "A registration funnel has 2,000 starters, 1,500 search for courses, 900 select courses and 450 pay. Calculate each step conversion, overall conversion and the largest absolute drop.",
  "modelAnswer": "Start to search equals 1,500/2,000 = 75 percent. Search to select equals 900/1,500 = 60 percent. Select to pay equals 450/900 = 50 percent. Overall equals 450/2,000 = 22.5 percent. Absolute drops are 500, 600 and 450, so search to select is largest at 600 users and should be investigated first, while payment has the lowest step conversion.",
  "markingPoints": [
   "Start to search 75 percent",
   "Search to select 60 percent",
   "Select to pay 50 percent",
   "Overall conversion 22.5 percent",
   "Absolute drops 500, 600 and 450",
   "Largest drop and payment caution identified"
  ],
  "lessonId": "hci-3"
 },
 {
  "id": "hci-exam-28",
  "courseId": "hci",
  "topic": "Error rate",
  "kind": "worked",
  "marks": 5,
  "prompt": "Fifteen participants make 42 errors across 300 recorded actions. Calculate errors per participant and error rate per action, then give one design response.",
  "modelAnswer": "Errors per participant equals 42/15 = 2.8. Error rate per action equals 42/300 = 0.14, or 14 percent. This is high for a routine task. Classify errors by type and location, fix the most frequent and severe cause first, preserve user data, and retest with the same tasks.",
  "markingPoints": [
   "Errors per participant 42/15",
   "Result 2.8",
   "Error rate 42/300",
   "Result 14 percent",
   "Classify, fix severe cause and retest"
  ],
  "lessonId": "hci-4"
 },
 {
  "id": "hci-exam-29",
  "courseId": "hci",
  "topic": "Accessibility contrast",
  "kind": "worked",
  "marks": 6,
  "prompt": "Text luminance is 0.05 and background luminance is 0.85. Calculate contrast ratio and judge WCAG AA and AAA for normal text.",
  "modelAnswer": "Contrast ratio equals (lighter luminance + 0.05) divided by (darker luminance + 0.05) = (0.85+0.05)/(0.05+0.05) = 0.90/0.10 = 9.0 to 1. Normal text AA requires at least 4.5 to 1, so it passes AA. AAA normal text requires at least 7 to 1, so it also passes AAA. Contrast alone does not prove full accessibility.",
  "markingPoints": [
   "Correct contrast formula",
   "Numerator 0.90",
   "Denominator 0.10",
   "Ratio 9.0 to 1",
   "Passes AA normal text 4.5 to 1",
   "Passes AAA normal text 7 to 1, with caveat"
  ],
  "lessonId": "hci-5"
 },
 {
  "id": "hci-exam-30",
  "courseId": "hci",
  "topic": "A/B testing",
  "kind": "worked",
  "marks": 7,
  "prompt": "Variant A converts 120 of 2,000 users. Variant B converts 150 of 2,000 users. Calculate both conversion rates, absolute difference, relative lift, and state two checks before shipping B.",
  "modelAnswer": "A conversion equals 120/2,000 = 6 percent. B conversion equals 150/2,000 = 7.5 percent. Absolute difference equals 1.5 percentage points. Relative lift equals 1.5/6 x 100 = 25 percent. Before shipping, check statistical significance and test duration or sample adequacy, and check guardrails such as errors, complaints, accessibility and effects on subgroups.",
  "markingPoints": [
   "A conversion 6 percent",
   "B conversion 7.5 percent",
   "Absolute difference 1.5 percentage points",
   "Relative lift calculation",
   "Relative lift 25 percent",
   "Significance and duration check",
   "Guardrail and subgroup check"
  ],
  "lessonId": "hci-6"
 },
 {
  "id": "sad-exam-1",
  "courseId": "sad",
  "topic": "problem identification",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Which statement is a problem, not a solution?",
  "modelAnswer": "8 percent of forms are lost each term. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: 8 percent of forms are lost each term"
  ],
  "lessonId": "sad-1",
  "options": [
   "Buy laptops",
   "8 percent of forms are lost each term",
   "Build an app",
   "Hire staff"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-2",
  "courseId": "sad",
  "topic": "feasibility",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Payback for 1,200,000 naira cost and 400,000 naira yearly net saving is?",
  "modelAnswer": "3 years. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: 3 years"
  ],
  "lessonId": "sad-2",
  "options": [
   "2 years",
   "3 years",
   "4 years",
   "12 years"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-3",
  "courseId": "sad",
  "topic": "requirements gathering",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Observation is valuable because it shows what?",
  "modelAnswer": "What people really do, including workarounds",
  "markingPoints": [
   "Correct option: What people really do, including workarounds"
  ],
  "lessonId": "sad-3",
  "options": [
   "Official policy only",
   "What people really do, including workarounds",
   "Screen colours",
   "Future budgets"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-4",
  "courseId": "sad",
  "topic": "functional requirements",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Which requirement is testable?",
  "modelAnswer": "Reject duplicate receipt numbers. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: Reject duplicate receipt numbers"
  ],
  "lessonId": "sad-4",
  "options": [
   "Be user friendly",
   "Reject duplicate receipt numbers",
   "Be fast",
   "Handle etcetera"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-5",
  "courseId": "sad",
  "topic": "nonfunctional requirements",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Availability of 99 percent mainly concerns what?",
  "modelAnswer": "Share of time system is usable. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: Share of time system is usable"
  ],
  "lessonId": "sad-5",
  "options": [
   "Colour",
   "Share of time system is usable",
   "Number of tables",
   "Font size"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-6",
  "courseId": "sad",
  "topic": "use cases",
  "kind": "mcq",
  "marks": 1,
  "prompt": "In a use case, the system itself is what?",
  "modelAnswer": "Not an actor in its own diagram. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: Not an actor in its own diagram"
  ],
  "lessonId": "sad-6",
  "options": [
   "An actor",
   "Not an actor in its own diagram",
   "A precondition",
   "A flow"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-7",
  "courseId": "sad",
  "topic": "DFD",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A data store that is never read is a sign of what?",
  "modelAnswer": "A modelling error to investigate. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: A modelling error to investigate"
  ],
  "lessonId": "sad-7",
  "options": [
   "Good design",
   "A modelling error to investigate",
   "Balancing",
   "Levelling"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-8",
  "courseId": "sad",
  "topic": "ERD",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Many-to-many relationships in relational design are resolved by what?",
  "modelAnswer": "A linking entity. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: A linking entity"
  ],
  "lessonId": "sad-8",
  "options": [
   "Deleting a table",
   "A linking entity",
   "A longer name",
   "A bigger key"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-9",
  "courseId": "sad",
  "topic": "UML",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Which diagram shows workflow with decisions and swimlanes?",
  "modelAnswer": "Activity. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: Activity"
  ],
  "lessonId": "sad-9",
  "options": [
   "Activity",
   "Class",
   "ERD",
   "Context"
  ],
  "answer": 0
 },
 {
  "id": "sad-exam-10",
  "courseId": "sad",
  "topic": "architecture",
  "kind": "mcq",
  "marks": 1,
  "prompt": "An API should not expose what directly to the internet?",
  "modelAnswer": "Database tables. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: Database tables"
  ],
  "lessonId": "sad-10",
  "options": [
   "Task operations",
   "Database tables",
   "Error messages",
   "Version numbers"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-11",
  "courseId": "sad",
  "topic": "testing",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Expected results in a test case should be written when?",
  "modelAnswer": "Before running, from the requirement. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: Before running, from the requirement"
  ],
  "lessonId": "sad-11",
  "options": [
   "After running",
   "Before running, from the requirement",
   "Never",
   "By the user later"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-12",
  "courseId": "sad",
  "topic": "documentation",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Operations documentation covers what?",
  "modelAnswer": "Backups, accounts and failure actions. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: Backups, accounts and failure actions"
  ],
  "lessonId": "sad-12",
  "options": [
   "User tasks",
   "Backups, accounts and failure actions",
   "Exam tips",
   "Marketing"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-13",
  "courseId": "sad",
  "topic": "feasibility",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Operational feasibility fails when what happens?",
  "modelAnswer": "Staff will not use the system in real work",
  "markingPoints": [
   "Correct option: Staff will not use the system in real work"
  ],
  "lessonId": "sad-1",
  "options": [
   "Code compiles",
   "Staff will not use the system in real work",
   "Budget exists",
   "Server is fast"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-14",
  "courseId": "sad",
  "topic": "ERD",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Third normal form removes dependency on what?",
  "modelAnswer": "Non-key facts depending on other non-key facts",
  "markingPoints": [
   "Correct option: Non-key facts depending on other non-key facts"
  ],
  "lessonId": "sad-2",
  "options": [
   "The key",
   "Non-key facts depending on other non-key facts",
   "Tables",
   "Rows"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-15",
  "courseId": "sad",
  "topic": "testing",
  "kind": "mcq",
  "marks": 1,
  "prompt": "User acceptance testing is performed mainly by whom?",
  "modelAnswer": "Real users doing real work. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: Real users doing real work"
  ],
  "lessonId": "sad-3",
  "options": [
   "Developers only",
   "Real users doing real work",
   "Examiners",
   "Suppliers"
  ],
  "answer": 1
 },
 {
  "id": "sad-exam-16",
  "courseId": "sad",
  "topic": "problem identification",
  "kind": "written",
  "marks": 5,
  "prompt": "A department says: we need an app because queues are long. Write a proper problem statement approach: what evidence you would gather, how you would find root cause, scope, and a success measure.",
  "modelAnswer": "Evidence: count forms, wait times, losses over sample weeks. Root cause: repeated why questions and fishbone grouping. Scope: in and out boundaries with constraints. Success measure: numeric target such as lost forms under 1 percent and median wait halved. No solution prescribed in the statement.",
  "markingPoints": [
   "Evidence: count forms, wait times, losses over sample weeks.",
   "Root cause: repeated why questions and fishbone grouping.",
   "Scope: in and out boundaries with constraints.",
   "Success measure: numeric target such as lost forms under 1 percent and median wait halved.",
   "No solution prescribed in the statement.."
  ],
  "lessonId": "sad-4"
 },
 {
  "id": "sad-exam-17",
  "courseId": "sad",
  "topic": "feasibility",
  "kind": "written",
  "marks": 5,
  "prompt": "Explain the five feasibility lenses for a clinic booking system with poor internet, and state a recommendation format.",
  "modelAnswer": "Technical: network, power, devices. Economic: costs versus benefits including running costs. Operational: staff and patient use. Legal/ethical: consent and data protection. Schedule: delivery time. Recommendation: proceed, reduced scope, or stop, with conditions and risks.",
  "markingPoints": [
   "Technical: network, power, devices.",
   "Economic: costs versus benefits including running costs.",
   "Operational: staff and patient use.",
   "Legal/ethical: consent and data protection.",
   "Schedule: delivery time."
  ],
  "lessonId": "sad-5"
 },
 {
  "id": "sad-exam-18",
  "courseId": "sad",
  "topic": "requirements gathering",
  "kind": "written",
  "marks": 4,
  "prompt": "Compare interviews, observation and questionnaires, and say how you would validate findings.",
  "modelAnswer": "Interviews give depth, observation shows real work and workarounds, questionnaires reach many cheaply. Validate by playing findings back, prototyping tasks, and prioritising with MoSCoW.",
  "markingPoints": [
   "Interviews give depth, observation shows real work and workarounds, questionnaires reach many cheaply.",
   "Validate by playing findings back, prototyping tasks, and prioritising with MoSCoW..",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly.",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly."
  ],
  "lessonId": "sad-6"
 },
 {
  "id": "sad-exam-19",
  "courseId": "sad",
  "topic": "functional and nonfunctional requirements",
  "kind": "written",
  "marks": 6,
  "prompt": "Distinguish functional from nonfunctional requirements with two testable examples of each for a results portal.",
  "modelAnswer": "Functional: record, calculate, approve behaviours with rules and exceptions. Nonfunctional: measurable qualities with target and condition, such as load time on 3G at peak, availability, least-privilege security, accessibility. Each example must be checkable.",
  "markingPoints": [
   "Functional: record, calculate, approve behaviours with rules and exceptions.",
   "Nonfunctional: measurable qualities with target and condition, such as load time on 3G at peak, availability, least-privilege security, accessibility.",
   "Each example must be checkable..",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly.",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly.",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly."
  ],
  "lessonId": "sad-7"
 },
 {
  "id": "sad-exam-20",
  "courseId": "sad",
  "topic": "use cases and user stories",
  "kind": "written",
  "marks": 5,
  "prompt": "Write the structure of a use case and a user story with acceptance criteria for hostel bed-space application.",
  "modelAnswer": "Use case: actor, goal, preconditions, main flow, alternate and exception flows, postcondition. Story: As a student, I want, so that, plus Given When Then criteria. Both traced to need.",
  "markingPoints": [
   "Use case: actor, goal, preconditions, main flow, alternate and exception flows, postcondition.",
   "Story: As a student, I want, so that, plus Given When Then criteria.",
   "Both traced to need..",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly.",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly."
  ],
  "lessonId": "sad-8"
 },
 {
  "id": "sad-exam-21",
  "courseId": "sad",
  "topic": "DFD and ERD",
  "kind": "written",
  "marks": 6,
  "prompt": "Explain DFD balancing and ERD cardinality, and how each model checks the other.",
  "modelAnswer": "Balancing: child net flows match parent. Cardinality: one-to-many etc, foreign key on many side, linking entity for many-to-many. Cross-check: every DFD store appears in ERD, every flow data item has a home.",
  "markingPoints": [
   "Balancing: child net flows match parent.",
   "Cardinality: one-to-many etc, foreign key on many side, linking entity for many-to-many.",
   "Cross-check: every DFD store appears in ERD, every flow data item has a home..",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly.",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly.",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly."
  ],
  "lessonId": "sad-9"
 },
 {
  "id": "sad-exam-22",
  "courseId": "sad",
  "topic": "architecture",
  "kind": "written",
  "marks": 4,
  "prompt": "Justify a layered monolith versus microservices for a small polytechnic learning platform.",
  "modelAnswer": "Team size, operational skill, scaling needs, failure handling, cost. Layered monolith simpler to build and run; microservices only with measured scaling or team boundaries. Tie choice to quality requirements.",
  "markingPoints": [
   "Team size, operational skill, scaling needs, failure handling, cost.",
   "Layered monolith simpler to build and run; microservices only with measured scaling or team boundaries.",
   "Tie choice to quality requirements..",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly."
  ],
  "lessonId": "sad-10"
 },
 {
  "id": "sad-exam-23",
  "courseId": "sad",
  "topic": "testing and acceptance",
  "kind": "written",
  "marks": 5,
  "prompt": "Distinguish verification and validation and outline UAT and evaluation against success measures.",
  "modelAnswer": "Verification: built right against specification. Validation: right system for need. UAT: real users, real tasks, defect logging. Evaluation: compare time, errors, satisfaction and cost with original measures; conditional acceptance with punch list.",
  "markingPoints": [
   "Verification: built right against specification.",
   "Validation: right system for need.",
   "UAT: real users, real tasks, defect logging.",
   "Evaluation: compare time, errors, satisfaction and cost with original measures; conditional acceptance with punch list..",
   "Clear structure, precise terms defined, and a Nigerian organisational example used correctly."
  ],
  "lessonId": "sad-11"
 },
 {
  "id": "sad-exam-24",
  "courseId": "sad",
  "topic": "feasibility calculation",
  "kind": "worked",
  "marks": 6,
  "prompt": "A system costs 1,800,000 naira to set up. It saves 650,000 naira a year but costs 200,000 naira a year to run. Calculate payback and comment if savings fall by half.",
  "modelAnswer": "Net yearly saving = 650,000 - 200,000 = 450,000 naira. Payback = 1,800,000 / 450,000 = 4 years. If gross saving halves to 325,000, net = 125,000, payback = 14.4 years, so the case is sensitive and scope or cost must change.",
  "markingPoints": [
   "Net yearly saving = 650,000 - 200,000 = 450,000 naira.",
   "Payback = 1,800,000 / 450,000 = 4 years.",
   "If gross saving halves to 325,000, net = 125,000, payback = 14.4 years, so the case is sensitive and scope or cost must change..",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result."
  ],
  "lessonId": "sad-12"
 },
 {
  "id": "sad-exam-25",
  "courseId": "sad",
  "topic": "requirements specification",
  "kind": "worked",
  "marks": 6,
  "prompt": "Write two functional requirements with exceptions and one nonfunctional requirement for fee payment recording.",
  "modelAnswer": "FR1 record payment with matriculation number, amount, date, unique receipt; reject duplicates and missing ID. FR2 flag outstanding balance; part payment allowed, overpayment held as credit with officer override logged. NFR: receipt generated within 2 seconds for 50 concurrent officers on campus network.",
  "markingPoints": [
   "FR1 record payment with matriculation number, amount, date, unique receipt; reject duplicates and missing ID.",
   "FR2 flag outstanding balance; part payment allowed, overpayment held as credit with officer override logged.",
   "NFR: receipt generated within 2 seconds for 50 concurrent officers on campus network..",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result."
  ],
  "lessonId": "sad-1"
 },
 {
  "id": "sad-exam-26",
  "courseId": "sad",
  "topic": "DFD construction",
  "kind": "worked",
  "marks": 7,
  "prompt": "Describe a context diagram and level 1 DFD for a pharmacy prescription and stock system, naming entities, processes, stores and flows, and show balancing.",
  "modelAnswer": "Context: Patient, Pharmacist, Supplier, Management around one system process. Level 1: Receive Prescription, Dispense Medicine, Manage Stock, Reorder, Produce Reports; stores Prescriptions, Stock, Suppliers. Net external flows match context flows.",
  "markingPoints": [
   "Context: Patient, Pharmacist, Supplier, Management around one system process.",
   "Level 1: Receive Prescription, Dispense Medicine, Manage Stock, Reorder, Produce Reports; stores Prescriptions, Stock, Suppliers.",
   "Net external flows match context flows..",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result."
  ],
  "lessonId": "sad-2"
 },
 {
  "id": "sad-exam-27",
  "courseId": "sad",
  "topic": "ERD construction",
  "kind": "worked",
  "marks": 7,
  "prompt": "Design tables for Passenger, Trip, Bus and Booking with keys and cardinality for a transport booking system.",
  "modelAnswer": "Passenger(passenger_id PK, name, phone), Bus(bus_id PK, plate, seats), Trip(trip_id PK, bus_id FK, route, departure), Booking(booking_id PK, passenger_id FK, trip_id FK, seat_no, status). One trip many bookings; unique seat per trip constraint.",
  "markingPoints": [
   "Passenger(passenger_id PK, name, phone), Bus(bus_id PK, plate, seats), Trip(trip_id PK, bus_id FK, route, departure), Booking(booking_id PK, passenger_id FK, trip_id FK, seat_no, status).",
   "One trip many bookings; unique seat per trip constraint..",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result."
  ],
  "lessonId": "sad-3"
 },
 {
  "id": "sad-exam-28",
  "courseId": "sad",
  "topic": "UML modelling",
  "kind": "worked",
  "marks": 6,
  "prompt": "Give a sequence of messages for Borrow Book and the states of a Book with transitions.",
  "modelAnswer": "Librarian request, check member, check availability, create loan, return due date; failures for suspended member and unavailable book. States: Available to On Loan on borrow, On Loan to Overdue after due date, Overdue or On Loan to Available on return, Available to Reserved on reservation.",
  "markingPoints": [
   "Librarian request, check member, check availability, create loan, return due date; failures for suspended member and unavailable book.",
   "States: Available to On Loan on borrow, On Loan to Overdue after due date, Overdue or On Loan to Available on return, Available to Reserved on reservation..",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result."
  ],
  "lessonId": "sad-4"
 },
 {
  "id": "sad-exam-29",
  "courseId": "sad",
  "topic": "test design",
  "kind": "worked",
  "marks": 6,
  "prompt": "Design four test cases for a payroll deduction rule with a threshold, including boundary and invalid data.",
  "modelAnswer": "Below threshold, exactly at threshold, above threshold, invalid negative salary. Each with precondition, data, expected result from rule written before execution, and requirement link.",
  "markingPoints": [
   "Below threshold, exactly at threshold, above threshold, invalid negative salary.",
   "Each with precondition, data, expected result from rule written before execution, and requirement link..",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result."
  ],
  "lessonId": "sad-5"
 },
 {
  "id": "sad-exam-30",
  "courseId": "sad",
  "topic": "capstone handover",
  "kind": "worked",
  "marks": 5,
  "prompt": "Produce a handover checklist for a records system capstone and state how you prove the client can run it without you.",
  "modelAnswer": "Accounts via secure route, source, data, backups, licences, manuals, known issues, training and champion. Proof: client restores backup and deploys or restarts system unaided while observed.",
  "markingPoints": [
   "Accounts via secure route, source, data, backups, licences, manuals, known issues, training and champion.",
   "Proof: client restores backup and deploys or restarts system unaided while observed..",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result.",
   "Working shown step by step with correct terms and a checked result."
  ],
  "lessonId": "sad-6"
 },
 {
  "id": "architecture-exam-1",
  "courseId": "architecture",
  "topic": "CPU components",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Which unit performs comparisons and sets flags?",
  "modelAnswer": "ALU. The ALU computes and sets zero, negative, carry, and overflow flags.",
  "markingPoints": [
   "The ALU computes and sets zero, negative, carry, and overflow flags."
  ],
  "lessonId": "architecture-1",
  "options": [
   "Control unit",
   "ALU",
   "Bus",
   "Storage"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-2",
  "courseId": "architecture",
  "topic": "Instruction cycle",
  "kind": "mcq",
  "marks": 1,
  "prompt": "During fetch, the instruction is copied into which register?",
  "modelAnswer": "Instruction register. Fetch ends with the instruction in the instruction register.",
  "markingPoints": [
   "Fetch ends with the instruction in the instruction register."
  ],
  "lessonId": "architecture-2",
  "options": [
   "MAR",
   "MDR only",
   "Instruction register",
   "Stack pointer"
  ],
  "answer": 2
 },
 {
  "id": "architecture-exam-3",
  "courseId": "architecture",
  "topic": "Addressing",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Base 4000, index 6, element size 4: effective address?",
  "modelAnswer": "4024. 4000 + 6x4 = 4024. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "4000 + 6x4 = 4024."
  ],
  "lessonId": "architecture-3",
  "options": [
   "4010",
   "4024",
   "4006",
   "24000"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-4",
  "courseId": "architecture",
  "topic": "ALU flags",
  "kind": "mcq",
  "marks": 1,
  "prompt": "In 4 bit signed arithmetic, 7 + 2 gives overflow because:",
  "modelAnswer": "9 exceeds maximum 7. The signed maximum in 4 bits is 7.",
  "markingPoints": [
   "The signed maximum in 4 bits is 7."
  ],
  "lessonId": "architecture-4",
  "options": [
   "Carry is zero",
   "9 exceeds maximum 7",
   "Result is zero",
   "Sign bits differ"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-5",
  "courseId": "architecture",
  "topic": "Cache",
  "kind": "mcq",
  "marks": 1,
  "prompt": "AMAT: hit 2 ns, miss rate 4%, penalty 100 ns.",
  "modelAnswer": "6 ns. 2 + 0.04x100 = 6 ns. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "2 + 0.04x100 = 6 ns."
  ],
  "lessonId": "architecture-5",
  "options": [
   "2.04 ns",
   "6 ns",
   "4 ns",
   "102 ns"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-6",
  "courseId": "architecture",
  "topic": "Virtual memory",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Page size 4096, address 9000: page and offset?",
  "modelAnswer": "Page 2, offset 808. 2x4096=8192 and 9000-8192=808.",
  "markingPoints": [
   "2x4096=8192 and 9000-8192=808."
  ],
  "lessonId": "architecture-6",
  "options": [
   "Page 2, offset 808",
   "Page 1, offset 4904",
   "Page 2, offset 1808",
   "Page 3, offset 0"
  ],
  "answer": 0
 },
 {
  "id": "architecture-exam-7",
  "courseId": "architecture",
  "topic": "IO",
  "kind": "mcq",
  "marks": 1,
  "prompt": "DMA is most useful for:",
  "modelAnswer": "Large block transfers. It moves blocks without per byte CPU work.",
  "markingPoints": [
   "It moves blocks without per byte CPU work."
  ],
  "lessonId": "architecture-7",
  "options": [
   "Single keystrokes",
   "Large block transfers",
   "Clock generation",
   "Branch prediction"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-8",
  "courseId": "architecture",
  "topic": "Pipelining",
  "kind": "mcq",
  "marks": 1,
  "prompt": "60 instructions, 5 stages, ideal cycles:",
  "modelAnswer": "64. 5 + 60 - 1 = 64. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "5 + 60 - 1 = 64."
  ],
  "lessonId": "architecture-8",
  "options": [
   "60",
   "64",
   "300",
   "65"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-9",
  "courseId": "architecture",
  "topic": "Performance",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Time falls from 12 s to 3 s. Speedup is:",
  "modelAnswer": "4. 12/3 = 4. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "12/3 = 4."
  ],
  "lessonId": "architecture-9",
  "options": [
   "0.25",
   "4",
   "9",
   "36"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-10",
  "courseId": "architecture",
  "topic": "Amdahl",
  "kind": "mcq",
  "marks": 1,
  "prompt": "75% parallel, maximum speedup is:",
  "modelAnswer": "4. 1/0.25 = 4. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "1/0.25 = 4."
  ],
  "lessonId": "architecture-10",
  "options": [
   "1.33",
   "3",
   "4",
   "75"
  ],
  "answer": 2
 },
 {
  "id": "architecture-exam-11",
  "courseId": "architecture",
  "topic": "Multicore",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A race condition is prevented by:",
  "modelAnswer": "Synchronisation around shared data. Locks or atomics coordinate shared access.",
  "markingPoints": [
   "Locks or atomics coordinate shared access."
  ],
  "lessonId": "architecture-11",
  "options": [
   "More cache",
   "Synchronisation around shared data",
   "Higher clock",
   "Larger pages"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-12",
  "courseId": "architecture",
  "topic": "GPU",
  "kind": "mcq",
  "marks": 1,
  "prompt": "GPUs gain speed mainly from:",
  "modelAnswer": "Many cores doing data parallel work. Thousands of threads process data in parallel.",
  "markingPoints": [
   "Thousands of threads process data in parallel."
  ],
  "lessonId": "architecture-12",
  "options": [
   "One very fast core",
   "Many cores doing data parallel work",
   "Larger disks",
   "Serial execution"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-13",
  "courseId": "architecture",
  "topic": "Embedded",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Real time systems must primarily:",
  "modelAnswer": "Meet deadlines. Late results can be incorrect results.",
  "markingPoints": [
   "Late results can be incorrect results."
  ],
  "lessonId": "architecture-1",
  "options": [
   "Maximise benchmark score",
   "Meet deadlines",
   "Use many cores",
   "Avoid IO"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-14",
  "courseId": "architecture",
  "topic": "Storage",
  "kind": "mcq",
  "marks": 1,
  "prompt": "SSDs outperform hard disks most clearly in:",
  "modelAnswer": "Random access latency. No seek time means low random latency.",
  "markingPoints": [
   "No seek time means low random latency."
  ],
  "lessonId": "architecture-2",
  "options": [
   "Cheap capacity",
   "Random access latency",
   "Physical size only",
   "Sequential archival cost"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-15",
  "courseId": "architecture",
  "topic": "Tradeoffs",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Total cost of ownership includes:",
  "modelAnswer": "Power, maintenance, and downtime too. Running costs count alongside purchase.",
  "markingPoints": [
   "Running costs count alongside purchase."
  ],
  "lessonId": "architecture-3",
  "options": [
   "Purchase price only",
   "Power, maintenance, and downtime too",
   "Clock speed",
   "Cache associativity"
  ],
  "answer": 1
 },
 {
  "id": "architecture-exam-16",
  "courseId": "architecture",
  "topic": "CPU components",
  "kind": "written",
  "marks": 5,
  "prompt": "Explain how the control unit, ALU, registers, and buses cooperate to execute ADD R3, R1, R2.",
  "modelAnswer": "The control unit fetches and decodes the instruction, then sends control signals selecting R1 and R2 as ALU inputs and add as the operation. Register values travel over the datapath buses to the ALU, which computes the sum and sets flags. The result travels back and is written into R3 when the register write enable is asserted. Buses carry data and control signals between components throughout.",
  "markingPoints": [
   "Control unit fetches and decodes",
   "Control signals select operands and operation",
   "R1 and R2 values reach the ALU",
   "ALU adds and sets flags",
   "Result written back to R3"
  ],
  "lessonId": "architecture-4"
 },
 {
  "id": "architecture-exam-17",
  "courseId": "architecture",
  "topic": "Cache",
  "kind": "written",
  "marks": 5,
  "prompt": "Explain temporal and spatial locality, and how direct mapped and set associative caches differ.",
  "modelAnswer": "Temporal locality means recently used data is likely reused, so keeping it in cache gives hits. Spatial locality means nearby data is likely used soon, so fetching a whole block serves several accesses. In direct mapped cache each memory block maps to exactly one set, simple but prone to conflict misses. Set associative cache lets a block occupy any of a few ways in its set, reducing conflicts at extra hardware cost.",
  "markingPoints": [
   "Temporal locality defined with reuse",
   "Spatial locality defined with neighbours",
   "Block fetch exploits spatial locality",
   "Direct mapped has one possible set",
   "Set associative reduces conflict misses"
  ],
  "lessonId": "architecture-5"
 },
 {
  "id": "architecture-exam-18",
  "courseId": "architecture",
  "topic": "Virtual memory",
  "kind": "written",
  "marks": 4,
  "prompt": "Explain how virtual memory provides isolation and protection between processes.",
  "modelAnswer": "Each process has its own page table controlled by the operating system, mapping its virtual pages to physical frames. A process cannot reference frames its table does not map, so it cannot read or write another process memory unless sharing is deliberately set up. Permission bits in entries enforce read, write, and execute rights, so code pages can be read only and data pages non executable. Violations raise faults handled by the operating system.",
  "markingPoints": [
   "Separate page table per process",
   "Unmapped frames unreachable",
   "Permission bits enforce access rights",
   "Violations fault to the operating system"
  ],
  "lessonId": "architecture-6"
 },
 {
  "id": "architecture-exam-19",
  "courseId": "architecture",
  "topic": "IO",
  "kind": "written",
  "marks": 6,
  "prompt": "Compare polling, interrupts, and DMA for device IO, giving a suitable use for each.",
  "modelAnswer": "Polling repeatedly checks a status flag; it is simple and predictable but wastes CPU during long waits, suiting short waits in embedded controllers. Interrupts let the device signal readiness while the CPU does other work, at the cost of handler overhead and complexity, suiting keyboards and network events. DMA transfers whole blocks between device and memory without per byte CPU involvement, interrupting on completion, suiting disks and network interfaces moving large data. Choice depends on wait length, data volume, and CPU availability.",
  "markingPoints": [
   "Polling defined",
   "Polling cost and suitable use",
   "Interrupts defined",
   "Interrupt cost and suitable use",
   "DMA defined",
   "DMA suitable use for blocks"
  ],
  "lessonId": "architecture-7"
 },
 {
  "id": "architecture-exam-20",
  "courseId": "architecture",
  "topic": "Pipelining hazards",
  "kind": "written",
  "marks": 5,
  "prompt": "Describe data and control hazards and one remedy for each.",
  "modelAnswer": "A data hazard occurs when an instruction needs a result a previous instruction has not yet written back, such as an add followed by use of its result. Forwarding sends the ALU result directly to the waiting instruction, and stalls insert bubbles when forwarding cannot help, as after loads. A control hazard occurs when a branch outcome is unknown at fetch time. Branch prediction guesses the outcome from history, and wrong guesses flush wrong path instructions.",
  "markingPoints": [
   "Data hazard defined with dependency",
   "Forwarding as remedy",
   "Stall when forwarding insufficient",
   "Control hazard defined at branches",
   "Prediction and flush described"
  ],
  "lessonId": "architecture-8"
 },
 {
  "id": "architecture-exam-21",
  "courseId": "architecture",
  "topic": "Multicore",
  "kind": "written",
  "marks": 4,
  "prompt": "Explain race conditions and cache coherence in multicore systems.",
  "modelAnswer": "A race condition occurs when threads access shared data without coordination and the result depends on timing, such as two increments both reading the same value and one update being lost. Locks or atomic operations serialise critical sections. Cache coherence keeps private cached copies of the same address consistent, typically by invalidating or updating other copies when one core writes, so no core reads stale data.",
  "markingPoints": [
   "Race condition defined",
   "Lost update example",
   "Locks or atomics as remedy",
   "Coherence keeps copies consistent"
  ],
  "lessonId": "architecture-9"
 },
 {
  "id": "architecture-exam-22",
  "courseId": "architecture",
  "topic": "Embedded and SoC",
  "kind": "written",
  "marks": 6,
  "prompt": "Explain why a phone uses an SoC and what limits its sustained performance.",
  "modelAnswer": "An SoC integrates CPU, GPU, memory controller, image and video units, and IO on one chip, reducing size, board cost, and energy spent moving data between chips. Heterogeneous blocks let each task run on suitable hardware. Sustained performance is limited by shared memory bandwidth, a common power budget, and heat: under long loads the chip throttles clock speeds to stay within thermal limits, so peak benchmark speed exceeds sustained speed. Battery energy also caps how long high power states can last.",
  "markingPoints": [
   "Integration of components stated",
   "Size, cost, or energy benefit",
   "Heterogeneous task placement",
   "Shared memory bandwidth limit",
   "Thermal throttling under sustained load",
   "Power or battery limit"
  ],
  "lessonId": "architecture-10"
 },
 {
  "id": "architecture-exam-23",
  "courseId": "architecture",
  "topic": "Tradeoffs",
  "kind": "written",
  "marks": 5,
  "prompt": "A school must choose lab computers. Explain how workload, bottleneck, and total cost should guide the choice.",
  "modelAnswer": "First define the workload: subjects taught, software, class size, and acceptable boot and load times. Measure or estimate where time goes; if storage and memory dominate, SSDs and adequate RAM matter more than peak CPU speed. Compare total cost including purchase, electricity, maintenance, failure rates, and downtime during lessons, not sticker price alone. Choose the balance that removes the real bottleneck with headroom for growth, and verify after deployment against the original workload.",
  "markingPoints": [
   "Workload defined first",
   "Bottleneck identified from evidence",
   "Spending matched to bottleneck",
   "Total cost beyond purchase",
   "Headroom and post deployment verification"
  ],
  "lessonId": "architecture-11"
 },
 {
  "id": "architecture-exam-24",
  "courseId": "architecture",
  "topic": "CPU performance",
  "kind": "worked",
  "marks": 6,
  "prompt": "A program runs 3 billion instructions. Design A: CPI 1.8 at 3 GHz. Design B: CPI 1.2 at 4 GHz. Compute each time and the speedup of B over A.",
  "modelAnswer": "Time A = 3e9 x 1.8 / 3e9 = 1.8 s. Time B = 3e9 x 1.2 / 4e9 = 0.9 s. Speedup = old time / new time = 1.8 / 0.9 = 2. B is twice as fast.",
  "markingPoints": [
   "CPU time formula stated",
   "A cycles or substitution correct",
   "A time 1.8 s",
   "B substitution correct",
   "B time 0.9 s",
   "Speedup 2 with direction stated"
  ],
  "lessonId": "architecture-12"
 },
 {
  "id": "architecture-exam-25",
  "courseId": "architecture",
  "topic": "Cache AMAT",
  "kind": "worked",
  "marks": 6,
  "prompt": "Cache hit time is 2 ns, miss rate 4%, miss penalty 120 ns. Compute AMAT. Then miss rate falls to 2%: compute new AMAT and improvement factor.",
  "modelAnswer": "AMAT = 2 + 0.04 x 120 = 2 + 4.8 = 6.8 ns. New AMAT = 2 + 0.02 x 120 = 2 + 2.4 = 4.4 ns. Improvement factor = 6.8 / 4.4 = 1.55, so average access is about 1.55 times faster.",
  "markingPoints": [
   "AMAT formula stated",
   "Miss contribution 4.8 ns",
   "AMAT 6.8 ns",
   "New miss contribution 2.4 ns",
   "New AMAT 4.4 ns",
   "Improvement about 1.55"
  ],
  "lessonId": "architecture-1"
 },
 {
  "id": "architecture-exam-26",
  "courseId": "architecture",
  "topic": "Virtual memory",
  "kind": "worked",
  "marks": 5,
  "prompt": "Page size is 4096 bytes. Split virtual address 123456 into page and offset. If that page maps to frame 40, compute the physical address.",
  "modelAnswer": "123456 / 4096 = 30 remainder 576, since 30 x 4096 = 122880 and 123456 - 122880 = 576. Page 30, offset 576. Physical address = 40 x 4096 + 576 = 163840 + 576 = 164416.",
  "markingPoints": [
   "Division by page size",
   "Page number 30",
   "Offset 576",
   "Frame base 163840",
   "Physical address 164416"
  ],
  "lessonId": "architecture-2"
 },
 {
  "id": "architecture-exam-27",
  "courseId": "architecture",
  "topic": "Pipelining",
  "kind": "worked",
  "marks": 7,
  "prompt": "200 instructions run on a 5 stage pipeline with 20 stall cycles. Compute total cycles, compare with 5 cycles per instruction non pipelined, and give speedup. Also state cycles if stalls are removed.",
  "modelAnswer": "Ideal pipelined cycles = 5 + 200 - 1 = 204. With stalls, 204 + 20 = 224 cycles. Non pipelined = 200 x 5 = 1000 cycles. Speedup = 1000 / 224 = 4.46. Without stalls it would be 204 cycles, speedup 1000 / 204 = 4.90.",
  "markingPoints": [
   "Ideal formula used",
   "Ideal cycles 204",
   "Stalls added to get 224",
   "Non pipelined 1000 cycles",
   "Speedup division set up",
   "Speedup about 4.46",
   "No stall case 204 cycles or 4.90 speedup"
  ],
  "lessonId": "architecture-3"
 },
 {
  "id": "architecture-exam-28",
  "courseId": "architecture",
  "topic": "Amdahl and multicore",
  "kind": "worked",
  "marks": 6,
  "prompt": "90% of a program is parallel. Compute speedup on 10 cores, the maximum possible speedup, and efficiency on 10 cores.",
  "modelAnswer": "Speedup = 1 / (0.1 + 0.9/10) = 1 / (0.1 + 0.09) = 1 / 0.19 = 5.26. Maximum speedup with infinite cores = 1 / 0.1 = 10. Efficiency = 5.26 / 10 = 52.6 percent.",
  "markingPoints": [
   "Serial fraction 0.1 identified",
   "Parallel term 0.09",
   "Denominator 0.19",
   "Speedup about 5.26",
   "Maximum speedup 10",
   "Efficiency about 52.6 percent"
  ],
  "lessonId": "architecture-4"
 },
 {
  "id": "architecture-exam-29",
  "courseId": "architecture",
  "topic": "DMA and interrupts",
  "kind": "worked",
  "marks": 8,
  "prompt": "800 MB is transferred from disk at 500 MB/s using DMA blocks of 64 KB, one interrupt per block, handler time 2 microseconds. Using decimal units, compute transfer time, interrupt count, total handler time, and handler time as a percentage of transfer time.",
  "modelAnswer": "Transfer time = 800 / 500 = 1.6 s. 800 MB = 800,000 KB, so blocks = 800,000 / 64 = 12,500 interrupts. Handler total = 12,500 x 2 microseconds = 25,000 microseconds = 25 ms = 0.025 s. Percentage = 0.025 / 1.6 x 100 = 1.56 percent of transfer time.",
  "markingPoints": [
   "Transfer time formula",
   "Transfer time 1.6 s",
   "Decimal conversion to KB",
   "Block count 12,500",
   "Interrupt count equals blocks",
   "Handler total 25 ms",
   "Conversion to 0.025 s",
   "Percentage about 1.56 percent"
  ],
  "lessonId": "architecture-5"
 },
 {
  "id": "architecture-exam-30",
  "courseId": "architecture",
  "topic": "GPU energy",
  "kind": "worked",
  "marks": 5,
  "prompt": "System A delivers 120 GFLOPS at 30 W. System B delivers 180 GFLOPS at 60 W. For 360 GFLOP of work, compute time and energy for each and state which suits a battery device.",
  "modelAnswer": "A time = 360 / 120 = 3 s, energy = 30 x 3 = 90 J. B time = 360 / 180 = 2 s, energy = 60 x 2 = 120 J. B is faster, but A uses less energy, so A suits a battery device where energy per task matters most.",
  "markingPoints": [
   "A time 3 s",
   "A energy 90 J",
   "B time 2 s",
   "B energy 120 J",
   "Battery choice A justified by energy"
  ],
  "lessonId": "architecture-6"
 },
 {
  "id": "ooad-exam-1",
  "courseId": "ooad",
  "topic": "objects and classes",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A class is best described as:",
  "modelAnswer": "A blueprint defining shared attributes and methods for its instances.",
  "markingPoints": [
   "Blueprint definition"
  ],
  "lessonId": "ooad-1",
  "options": [
   "One object in memory",
   "A blueprint for creating objects",
   "A database row",
   "A method call"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-2",
  "courseId": "ooad",
  "topic": "encapsulation",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Making balance private and providing deposit and withdraw mainly protects:",
  "modelAnswer": "It forces changes through rule-checking methods, protecting invariants.",
  "markingPoints": [
   "Invariant protection"
  ],
  "lessonId": "ooad-2",
  "options": [
   "File size",
   "The invariant that balance stays valid",
   "Class naming",
   "Inheritance"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-3",
  "courseId": "ooad",
  "topic": "inheritance and composition",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Which is composition?",
  "modelAnswer": "Order has OrderLines is a has-a part relationship.",
  "markingPoints": [
   "Has-a identified"
  ],
  "lessonId": "ooad-3",
  "options": [
   "Lecturer is Staff",
   "Order has OrderLines",
   "SavingsAccount is BankAccount",
   "Dog is Animal"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-4",
  "courseId": "ooad",
  "topic": "polymorphism",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Calling area() on different Shape objects with different results is:",
  "modelAnswer": "One call, object-specific behaviour through dynamic dispatch.",
  "markingPoints": [
   "Polymorphism named"
  ],
  "lessonId": "ooad-4",
  "options": [
   "Encapsulation",
   "Polymorphism",
   "Aggregation",
   "Refactoring"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-5",
  "courseId": "ooad",
  "topic": "UML class diagrams",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A filled diamond in a class diagram indicates:",
  "modelAnswer": "Filled diamond is composition, parts bound to the whole.",
  "markingPoints": [
   "Composition identified"
  ],
  "lessonId": "ooad-5",
  "options": [
   "Aggregation",
   "Composition",
   "Inheritance",
   "Dependency"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-6",
  "courseId": "ooad",
  "topic": "UML multiplicity",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Multiplicity 1..star means:",
  "modelAnswer": "At least one, with no upper limit. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "One or more"
  ],
  "lessonId": "ooad-6",
  "options": [
   "Zero or one",
   "Exactly one",
   "One or more",
   "Zero or more"
  ],
  "answer": 2
 },
 {
  "id": "ooad-exam-7",
  "courseId": "ooad",
  "topic": "sequence diagrams",
  "kind": "mcq",
  "marks": 1,
  "prompt": "In a sequence diagram, time flows:",
  "modelAnswer": "Messages are ordered top to bottom along lifelines.",
  "markingPoints": [
   "Top to bottom"
  ],
  "lessonId": "ooad-7",
  "options": [
   "Left to right",
   "Bottom to top",
   "Top to bottom",
   "In circles"
  ],
  "answer": 2
 },
 {
  "id": "ooad-exam-8",
  "courseId": "ooad",
  "topic": "state diagrams",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A guard condition on a transition is:",
  "modelAnswer": "The transition fires only when the guard is true.",
  "markingPoints": [
   "Guard meaning"
  ],
  "lessonId": "ooad-8",
  "options": [
   "A class name",
   "A condition that must hold for the transition",
   "A database key",
   "A comment"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-9",
  "courseId": "ooad",
  "topic": "GRASP",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Information Expert assigns work to:",
  "modelAnswer": "The class holding the information needed for the responsibility.",
  "markingPoints": [
   "Data owner"
  ],
  "lessonId": "ooad-9",
  "options": [
   "The interface",
   "The class with the needed data",
   "The biggest class",
   "A utility class always"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-10",
  "courseId": "ooad",
  "topic": "SOLID",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Open-Closed principle means:",
  "modelAnswer": "New behaviour arrives as new classes behind stable abstractions.",
  "markingPoints": [
   "Extension without modification"
  ],
  "lessonId": "ooad-10",
  "options": [
   "Edit working code for each feature",
   "Extend by adding code, not modifying working code",
   "All classes public",
   "No interfaces"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-11",
  "courseId": "ooad",
  "topic": "SOLID",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A subclass that cannot be used where its parent is expected violates:",
  "modelAnswer": "Liskov Substitution requires subtypes to honour the parent contract.",
  "markingPoints": [
   "Liskov named"
  ],
  "lessonId": "ooad-11",
  "options": [
   "Single Responsibility",
   "Liskov Substitution",
   "Interface Segregation",
   "Dependency Inversion"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-12",
  "courseId": "ooad",
  "topic": "creational patterns",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Builder is chosen mainly when:",
  "modelAnswer": "Builder assembles complex objects step by step safely.",
  "markingPoints": [
   "Complex construction"
  ],
  "lessonId": "ooad-12",
  "options": [
   "One instance only",
   "Many optional construction parts need validation",
   "Interfaces mismatch",
   "Listeners must be notified"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-13",
  "courseId": "ooad",
  "topic": "structural patterns",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Adapter pattern purpose is to:",
  "modelAnswer": "Adapter translates an incompatible interface into the expected one.",
  "markingPoints": [
   "Interface conversion"
  ],
  "lessonId": "ooad-1",
  "options": [
   "Add behaviour in layers",
   "Convert one interface into another",
   "Ensure one instance",
   "Queue requests"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-14",
  "courseId": "ooad",
  "topic": "behavioural patterns",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Notifying many listeners when results are published fits:",
  "modelAnswer": "Observer decouples a subject from its listeners.",
  "markingPoints": [
   "Observer named"
  ],
  "lessonId": "ooad-2",
  "options": [
   "Strategy",
   "Observer",
   "Builder",
   "Facade"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-15",
  "courseId": "ooad",
  "topic": "refactoring and testing",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Refactoring is safe mainly when:",
  "modelAnswer": "Tests prove behaviour is preserved through small structural steps.",
  "markingPoints": [
   "Tests plus small steps"
  ],
  "lessonId": "ooad-3",
  "options": [
   "Code is rewritten fully",
   "Tests pin behaviour before small steps",
   "Comments are added",
   "Classes are renamed only"
  ],
  "answer": 1
 },
 {
  "id": "ooad-exam-16",
  "courseId": "ooad",
  "topic": "encapsulation",
  "kind": "written",
  "marks": 5,
  "prompt": "Explain encapsulation and abstraction using a Nigerian student wallet. State two invariants and how the design protects them.",
  "modelAnswer": "Encapsulation bundles balance with deposit and withdraw and makes balance private, so all changes pass checks. Abstraction exposes pay, deposit and balance in naira while hiding kobo storage, transaction records and provider details. Invariants: balance never negative; deposits and withdrawals are positive and recorded. Deposit rejects non-positive amounts, withdraw rejects amounts above balance, and no public setter exists, so no caller can force invalid state. Internal storage can change without breaking callers.",
  "markingPoints": [
   "Encapsulation defined with private state",
   "Abstraction defined as hiding how",
   "Two valid invariants stated",
   "Methods enforce each invariant",
   "Benefit of internal change without caller breakage"
  ],
  "lessonId": "ooad-4"
 },
 {
  "id": "ooad-exam-17",
  "courseId": "ooad",
  "topic": "inheritance versus composition",
  "kind": "written",
  "marks": 5,
  "prompt": "A design makes Student inherit from Course because students take courses, and Checkout inherit from CardPayment. Criticise both and redesign.",
  "modelAnswer": "Student is not a kind of Course; taking a course is an association, modelled with Registration linking student and course with semester and grade. Checkout is not a kind of payment; it has a payment method. Compose a PaymentMethod interface into Checkout with card, transfer and USSD implementations. Inheritance requires is-a and substitutability; has-a and uses relationships need composition or association. The redesign removes false hierarchies and lets payment methods swap without checkout subclasses.",
  "markingPoints": [
   "Student-Course is association not is-a",
   "Registration link class proposed",
   "Checkout has payment, not is payment",
   "PaymentMethod interface composed",
   "Substitutability criterion stated"
  ],
  "lessonId": "ooad-5"
 },
 {
  "id": "ooad-exam-18",
  "courseId": "ooad",
  "topic": "UML diagrams",
  "kind": "written",
  "marks": 6,
  "prompt": "Describe a class diagram for a hostel system with Student, Room, Block and Allocation. Include multiplicities, one composition and reading each multiplicity as a sentence.",
  "modelAnswer": "Block composes Rooms: Block filled diamond to Room, 1 to 1..star, each room belongs to exactly one block and a block has at least one room. Student 1 to star Allocation: a student may have many allocations over time, each allocation belongs to one student. Room 1 to star Allocation over time, with at most one active allocation enforced by status and dates. Allocation holds semester, status and bed space. Student attributes matricNumber and level private, operations enrol and applyForHostel. Room holds capacity and number, operation isAvailable. Composition justified because rooms do not exist outside their block in the model.",
  "markingPoints": [
   "Block-Room composition with filled diamond",
   "Correct multiplicities on composition",
   "Student-Allocation multiplicity read as sentence",
   "Room-Allocation multiplicity with active constraint",
   "Allocation attributes for semester and status",
   "Visibility or operations shown sensibly"
  ],
  "lessonId": "ooad-6"
 },
 {
  "id": "ooad-exam-19",
  "courseId": "ooad",
  "topic": "GRASP",
  "kind": "written",
  "marks": 5,
  "prompt": "Assign responsibilities for course registration: prerequisite check, fee computation, saving, notification and receiving the web request. Name the GRASP pattern for each.",
  "modelAnswer": "RegistrationController receives the web event and coordinates, by Controller. Prerequisite check sits in a RegistrationService using student history and course requirements, balancing Information Expert across both. Fee computation belongs to FeePolicy holding rate tables, by Information Expert and Protected Variations since rates change. Saving belongs to RegistrationRepository, a Pure Fabrication keeping persistence out of domain classes. Notification goes through a Notifier interface, Protected Variations against provider change. Coupling stays low and each class remains cohesive.",
  "markingPoints": [
   "Controller receives and coordinates",
   "Prerequisite assignment justified",
   "FeePolicy as information expert",
   "Repository as pure fabrication",
   "Notifier as protected variation"
  ],
  "lessonId": "ooad-7"
 },
 {
  "id": "ooad-exam-20",
  "courseId": "ooad",
  "topic": "SOLID",
  "kind": "written",
  "marks": 6,
  "prompt": "A Report class calculates grades, renders PDF, saves to database and emails parents. Analyse against SOLID and redesign.",
  "modelAnswer": "Single Responsibility is violated: academics, design, ICT and communications are separate reasons to change. Split into GradeCalculator, ReportRenderer, ReportRepository and ReportMailer with a Report data object between them. Open-Closed: new formats arrive as new Renderer implementations behind an interface. Interface Segregation: clients depend only on calculate, render or send as needed. Dependency Inversion: a ReportService depends on renderer, repository and mailer abstractions injected through its constructor, enabling fakes in tests. Liskov applies to renderer subtypes honouring the render contract.",
  "markingPoints": [
   "SRP violation with actors named",
   "Sensible split into focused classes",
   "Open-Closed via renderer interface",
   "Interface Segregation applied",
   "Dependency Inversion with injection",
   "Liskov contract for subtypes"
  ],
  "lessonId": "ooad-8"
 },
 {
  "id": "ooad-exam-21",
  "courseId": "ooad",
  "topic": "patterns",
  "kind": "written",
  "marks": 5,
  "prompt": "Compare Adapter, Decorator and Facade with one Nigerian software example each.",
  "modelAnswer": "Adapter converts an incompatible interface: wrapping a bank makePayment API as internal charge with currency and error translation. Decorator keeps the same interface and adds behaviour in layers: logging and retry wrappers around an SMS notifier. Facade simplifies a subsystem: HostelFacade.allocate orchestrates eligibility, payment, room assignment and notification behind one call. Adapter changes interface, decorator adds behaviour, facade reduces subsystem complexity for callers. All use composition and wrapping but with different intent.",
  "markingPoints": [
   "Adapter intent and example",
   "Decorator intent and example",
   "Facade intent and example",
   "Interface change versus same interface contrast",
   "Intent distinguishes similar structures"
  ],
  "lessonId": "ooad-9"
 },
 {
  "id": "ooad-exam-22",
  "courseId": "ooad",
  "topic": "behavioural patterns",
  "kind": "written",
  "marks": 4,
  "prompt": "Distinguish Strategy and State patterns using delivery pricing and order lifecycle examples.",
  "modelAnswer": "Strategy encapsulates interchangeable algorithms chosen by client or configuration: pickup, within-city and intercity pricing selected for a booking. State encapsulates lifecycle behaviour where transitions are driven by events inside the object: an order moves pending to paid to shipped, and each state class decides allowed actions. Structure is similar, an interface with implementations, but intent and who controls switching differ.",
  "markingPoints": [
   "Strategy as chosen algorithm",
   "Pricing example correct",
   "State as lifecycle behaviour",
   "Control of switching distinguished"
  ],
  "lessonId": "ooad-10"
 },
 {
  "id": "ooad-exam-23",
  "courseId": "ooad",
  "topic": "refactoring",
  "kind": "written",
  "marks": 5,
  "prompt": "Explain how you would safely refactor a 300-line admission method with no existing tests.",
  "modelAnswer": "First write characterisation tests or capture golden outputs for representative applicants, including edge cases, pinning current behaviour. Commit. Then apply small refactorings one at a time: extract validation, fee check and notification methods with intent names, rename unclear variables, introduce parameter objects where lists are long. Run tests after each step and commit each green step. Keep behaviour changes separate from refactoring. Stop when the area about to change is clean, rather than rewriting the whole system.",
  "markingPoints": [
   "Characterisation tests before changes",
   "Small named refactoring steps",
   "Tests run after each step",
   "Behaviour changes kept separate",
   "Sensible stopping scope"
  ],
  "lessonId": "ooad-11"
 },
 {
  "id": "ooad-exam-24",
  "courseId": "ooad",
  "topic": "objects and invariants",
  "kind": "worked",
  "marks": 6,
  "prompt": "Design a Wallet class in pseudocode: private balance in kobo, deposit and withdraw in naira, balance enquiry. Show a trace: deposit 5000, withdraw 1500, withdraw 4000. State final balance and which call fails.",
  "modelAnswer": "Class Wallet with private balanceKobo starting 0. deposit(naira) rejects naira at or below 0, else adds naira times 100. withdraw(naira) rejects naira at or below 0 or above balance, else subtracts naira times 100. getBalance returns balanceKobo divided by 100. Trace: deposit 5000 gives 500000 kobo, balance 5000. Withdraw 1500 gives 350000 kobo, balance 3500. Withdraw 4000 exceeds 3500 and is rejected, balance unchanged at 3500 naira.",
  "markingPoints": [
   "Private kobo balance",
   "Deposit validation and conversion",
   "Withdraw validation including funds check",
   "Trace deposit correct",
   "Trace first withdrawal correct",
   "Second withdrawal rejected, final 3500"
  ],
  "lessonId": "ooad-12"
 },
 {
  "id": "ooad-exam-25",
  "courseId": "ooad",
  "topic": "UML to code",
  "kind": "worked",
  "marks": 6,
  "prompt": "A diagram shows Department 1 to 1..star Lecturer, Order filled-diamond 1 to 1..star OrderLine, and Registration linking Student and Course. Write class skeletons with fields matching the diagram and justify each field type.",
  "modelAnswer": "Department holds List of Lecturer because one department has many lecturers; Lecturer holds a Department reference because each lecturer belongs to exactly one. Order holds a private List of OrderLine created and owned by Order, composition, at least one line enforced in constructor or addLine before checkout. OrderLine holds product, quantity and unit price. Registration holds Student, Course, semester, status and grade, replacing many-to-many with two one-to-many links. Student and Course each hold lists of Registration if navigation both ways is needed, kept consistent by the registration service.",
  "markingPoints": [
   "Department list field justified",
   "Lecturer single reference justified",
   "Order owns private line list",
   "At least one line enforced",
   "Registration fields complete",
   "Many-to-many resolution explained"
  ],
  "lessonId": "ooad-1"
 },
 {
  "id": "ooad-exam-26",
  "courseId": "ooad",
  "topic": "state diagram",
  "kind": "worked",
  "marks": 7,
  "prompt": "Design states and transitions for a bank transfer with initiated, pending, successful, failed and reversed. List legal transitions with events and guards, and three illegal transitions code must reject.",
  "modelAnswer": "Initiated to pending on submit with valid details. Pending to successful on bank confirmation. Pending to failed on bank rejection or timeout after reconciliation check. Successful to reversed on approved reversal with authorisation guard. Failed and reversed are final. Illegal: failed to successful, because a failed transfer must be retried as a new transfer; reversed to successful; initiated directly to successful without pending confirmation. Code checks current state in each operation or uses state classes so illegal events are rejected with state unchanged.",
  "markingPoints": [
   "Initiated to pending with guard",
   "Pending to successful event",
   "Pending to failed events",
   "Successful to reversed with authorisation",
   "Final states identified",
   "Three illegal transitions listed",
   "Enforcement mechanism stated"
  ],
  "lessonId": "ooad-2"
 },
 {
  "id": "ooad-exam-27",
  "courseId": "ooad",
  "topic": "polymorphism calculation",
  "kind": "worked",
  "marks": 6,
  "prompt": "Fee items: Tuition flat 50000, Hostel depends on room type: single 80000, shared 40000, Library flat 5000, DevelopmentLevy 2 percent of tuition. A student in a shared room: compute total using polymorphic design. Show classes and arithmetic.",
  "modelAnswer": "FeeItem interface with amount method. Tuition returns 50000. HostelFee holds room type and returns 80000 for single, 40000 for shared. LibraryFee returns 5000. DevelopmentLevy holds tuition reference or base and returns 2 percent of 50000, which is 1000. Total loop sums amount calls: 50000 plus 40000 plus 5000 plus 1000 equals 96000 naira. Adding a new fee is a new FeeItem class, total code unchanged.",
  "markingPoints": [
   "FeeItem interface defined",
   "Tuition and library amounts",
   "Hostel shared amount 40000",
   "Levy computed as 1000",
   "Total 96000 naira",
   "Extension without editing total"
  ],
  "lessonId": "ooad-3"
 },
 {
  "id": "ooad-exam-28",
  "courseId": "ooad",
  "topic": "patterns in design",
  "kind": "worked",
  "marks": 7,
  "prompt": "Design checkout supporting card, transfer and USSD, with logging and retry on payment, and a provider whose API is incompatible. Name patterns used and show structure.",
  "modelAnswer": "PaymentMethod interface with pay(amount, reference) is Strategy: CardPayment, TransferPayment and UssdPayment are interchangeable strategies composed into Checkout. The incompatible provider is wrapped by an Adapter implementing PaymentMethod, translating parameters, currency units and errors. Logging and retry are Decorators wrapping any PaymentMethod, stacking as RetryPayment around LoggingPayment around the chosen strategy. Checkout depends only on PaymentMethod, injected through constructor, satisfying Dependency Inversion. New methods are new classes, Open-Closed. Idempotency by reference prevents double charge on retry.",
  "markingPoints": [
   "Strategy for payment methods",
   "Interface and three implementations",
   "Adapter for incompatible provider",
   "Decorator for logging",
   "Decorator for retry with stacking order",
   "Checkout depends on abstraction",
   "Idempotency or Open-Closed point"
  ],
  "lessonId": "ooad-4"
 },
 {
  "id": "ooad-exam-29",
  "courseId": "ooad",
  "topic": "testing",
  "kind": "worked",
  "marks": 6,
  "prompt": "Write test cases for a Library Loan: borrow, double borrow, return on time, overdue fine at 100 naira per day for 5 days late, renewal limit 2. Give arrange, act and assert for each.",
  "modelAnswer": "Borrow: arrange available book and member, act borrow, assert loan active and due date 14 days ahead. Double borrow: arrange active loan, act borrow same copy, assert rejection and original loan unchanged. Return on time: arrange loan due tomorrow, act return today, assert returned and fine 0. Overdue: arrange loan due 5 days ago, act return, assert fine 5 times 100 equals 500 naira. Renewal: arrange loan renewed twice, act renew again, assert rejection. Each test independent with its own objects.",
  "markingPoints": [
   "Borrow test with due date assert",
   "Double borrow rejection",
   "On-time return fine zero",
   "Overdue fine arithmetic 500",
   "Renewal limit rejection",
   "Independent arrange act assert structure"
  ],
  "lessonId": "ooad-5"
 },
 {
  "id": "ooad-exam-30",
  "courseId": "ooad",
  "topic": "capstone design",
  "kind": "worked",
  "marks": 8,
  "prompt": "Design a cooperative savings app: members save monthly, request loans, officers approve, repayments tracked. Give key classes, one state lifecycle, GRASP assignments, one pattern and how a new mobile money payment channel is added.",
  "modelAnswer": "Classes: Member, SavingsAccount, Contribution, LoanApplication, Loan, Repayment, Officer, CooperativeService, PaymentGateway interface with bank and cash implementations, Notifier interface, repositories as pure fabrications. LoanApplication lifecycle: submitted to underReview to approved or rejected; approved to disbursed to repaying to settled, with defaulted from repaying on missed payments guard. GRASP: CooperativeService as Controller coordinating; Loan computes outstanding balance as Information Expert; LoanRepository as Pure Fabrication; PaymentGateway and Notifier as Protected Variations. Strategy pattern for payment channels. Adding mobile money means a new MobileMoneyPayment implementing PaymentGateway plus configuration, no service edits, with tests for the new class and a fake gateway in service tests.",
  "markingPoints": [
   "Key domain classes listed",
   "Loan lifecycle states",
   "Legal transitions with guard",
   "Controller assignment",
   "Information Expert assignment",
   "Pure Fabrication repository",
   "Protected Variations or Strategy for payments",
   "New channel added without service edits"
  ],
  "lessonId": "ooad-6"
 },
 {
  "id": "ai-exam-1",
  "courseId": "ai",
  "topic": "Agents",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A sensor differs from an actuator because a sensor:",
  "modelAnswer": "perceives the environment. Sensors perceive; actuators act.",
  "markingPoints": [
   "Correct option: perceives the environment"
  ],
  "lessonId": "ai-1",
  "options": [
   "changes the environment",
   "perceives the environment",
   "sets the performance measure",
   "stores the goal"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-2",
  "courseId": "ai",
  "topic": "Environments",
  "kind": "mcq",
  "marks": 1,
  "prompt": "An environment where the agent cannot see the full relevant state is:",
  "modelAnswer": "partially observable. Hidden state means partial observability.",
  "markingPoints": [
   "Correct option: partially observable"
  ],
  "lessonId": "ai-2",
  "options": [
   "fully observable",
   "deterministic",
   "partially observable",
   "episodic"
  ],
  "answer": 2
 },
 {
  "id": "ai-exam-3",
  "courseId": "ai",
  "topic": "State space",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Branching factor 2, depth 3. Maximum number of nodes in the full tree including the root?",
  "modelAnswer": "15. 1+2+4+8 = 15 nodes. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: 15"
  ],
  "lessonId": "ai-3",
  "options": [
   "7",
   "8",
   "15",
   "16"
  ],
  "answer": 2
 },
 {
  "id": "ai-exam-4",
  "courseId": "ai",
  "topic": "BFS",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Breadth first search is optimal when:",
  "modelAnswer": "every step has equal cost. Equal step costs make shallowest goal cheapest.",
  "markingPoints": [
   "Correct option: every step has equal cost"
  ],
  "lessonId": "ai-4",
  "options": [
   "step costs vary widely",
   "every step has equal cost",
   "memory is unlimited",
   "the goal is deep"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-5",
  "courseId": "ai",
  "topic": "DFS",
  "kind": "mcq",
  "marks": 1,
  "prompt": "The main strength of depth first search is:",
  "modelAnswer": "low memory use. It stores roughly one path plus siblings.",
  "markingPoints": [
   "Correct option: low memory use"
  ],
  "lessonId": "ai-5",
  "options": [
   "optimality",
   "low memory use",
   "completeness in infinite spaces",
   "handling unequal costs"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-6",
  "courseId": "ai",
  "topic": "UCS",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Uniform cost search expands the frontier node with:",
  "modelAnswer": "smallest g. UCS orders by path cost from the start.",
  "markingPoints": [
   "Correct option: smallest g"
  ],
  "lessonId": "ai-6",
  "options": [
   "smallest depth",
   "largest g",
   "smallest g",
   "smallest h"
  ],
  "answer": 2
 },
 {
  "id": "ai-exam-7",
  "courseId": "ai",
  "topic": "A star",
  "kind": "mcq",
  "marks": 1,
  "prompt": "A node has g = 5 and h = 3. Its f value is:",
  "modelAnswer": "8. f = g + h = 8. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: 8"
  ],
  "lessonId": "ai-7",
  "options": [
   "2",
   "8",
   "15",
   "5"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-8",
  "courseId": "ai",
  "topic": "Heuristics",
  "kind": "mcq",
  "marks": 1,
  "prompt": "An admissible heuristic must never:",
  "modelAnswer": "overestimate remaining cost. Overestimation breaks the optimality guarantee.",
  "markingPoints": [
   "Correct option: overestimate remaining cost"
  ],
  "lessonId": "ai-8",
  "options": [
   "be zero",
   "overestimate remaining cost",
   "underestimate remaining cost",
   "equal true cost"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-9",
  "courseId": "ai",
  "topic": "Local search",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Hill climbing stops at a local optimum when:",
  "modelAnswer": "no neighbour scores better. No improving neighbour means a local optimum.",
  "markingPoints": [
   "Correct option: no neighbour scores better"
  ],
  "lessonId": "ai-9",
  "options": [
   "the goal is reached",
   "no neighbour scores better",
   "temperature is high",
   "the population converges"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-10",
  "courseId": "ai",
  "topic": "CSP",
  "kind": "mcq",
  "marks": 1,
  "prompt": "In a CSP, forward checking removes:",
  "modelAnswer": "values from unassigned neighbours that conflict with the assignment. It prunes domains after each assignment.",
  "markingPoints": [
   "Correct option: values from unassigned neighbours that conflict with the assignment"
  ],
  "lessonId": "ai-10",
  "options": [
   "variables",
   "values from unassigned neighbours that conflict with the assignment",
   "constraints",
   "the goal"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-11",
  "courseId": "ai",
  "topic": "Logic",
  "kind": "mcq",
  "marks": 1,
  "prompt": "P implies Q is false exactly when:",
  "modelAnswer": "P true and Q false. True premise, false conclusion.",
  "markingPoints": [
   "Correct option: P true and Q false"
  ],
  "lessonId": "ai-11",
  "options": [
   "P false and Q true",
   "P true and Q false",
   "both false",
   "both true"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-12",
  "courseId": "ai",
  "topic": "Inference",
  "kind": "mcq",
  "marks": 1,
  "prompt": "From P and P implies Q, the valid conclusion by modus ponens is:",
  "modelAnswer": "Q. Modus ponens derives Q. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: Q"
  ],
  "lessonId": "ai-12",
  "options": [
   "NOT P",
   "Q",
   "NOT Q",
   "P implies NOT Q"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-13",
  "courseId": "ai",
  "topic": "Planning",
  "kind": "mcq",
  "marks": 1,
  "prompt": "In STRIPS, delete effects list facts that:",
  "modelAnswer": "become false after the action. Delete effects become false.",
  "markingPoints": [
   "Correct option: become false after the action"
  ],
  "lessonId": "ai-1",
  "options": [
   "must hold before the action",
   "become false after the action",
   "are goals",
   "never change"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-14",
  "courseId": "ai",
  "topic": "Bayes",
  "kind": "mcq",
  "marks": 1,
  "prompt": "Prior P(D) = 0.1, P(positive given D) = 0.9, P(positive given not D) = 0.1. P(D given positive) equals:",
  "modelAnswer": "0.5. 0.09 divided by (0.09 + 0.09) = 0.5.",
  "markingPoints": [
   "Correct option: 0.5"
  ],
  "lessonId": "ai-2",
  "options": [
   "0.9",
   "0.5",
   "0.1",
   "0.09"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-15",
  "courseId": "ai",
  "topic": "Evaluation",
  "kind": "mcq",
  "marks": 1,
  "prompt": "TP = 40 and FP = 10. Precision equals:",
  "modelAnswer": "80 percent. 40 divided by 50 = 0.8. This is the complete credited answer; award the mark only for this result, not a nearby value.",
  "markingPoints": [
   "Correct option: 80 percent"
  ],
  "lessonId": "ai-3",
  "options": [
   "40 percent",
   "80 percent",
   "90 percent",
   "50 percent"
  ],
  "answer": 1
 },
 {
  "id": "ai-exam-16",
  "courseId": "ai",
  "topic": "Agents and PEAS",
  "kind": "written",
  "marks": 5,
  "prompt": "Write a PEAS description for an agent that dispatches campus shuttles, and name one way its performance measure could be gamed with a guard against it.",
  "modelAnswer": "Performance: average waiting time, completed trips, safety incidents and energy use. Environment: campus roads, stops, passengers, weather and traffic. Actuators: dispatch instructions, route assignment and door control signals. Sensors: GPS, passenger counts, trip requests and battery level. Gaming: dispatching only short trips to cut waiting time while abandoning distant stops; guard by including worst stop waiting time and completed trip coverage in the measure.",
  "markingPoints": [
   "Performance measure with safety and waiting time",
   "Environment listed",
   "Actuators listed",
   "Sensors listed",
   "Gaming risk with a concrete guard"
  ],
  "lessonId": "ai-4"
 },
 {
  "id": "ai-exam-17",
  "courseId": "ai",
  "topic": "Problem formulation",
  "kind": "written",
  "marks": 5,
  "prompt": "Formulate finding the cheapest route from a hostel to a faculty building as a search problem. Give state, initial state, actions, transition model, goal test and path cost.",
  "modelAnswer": "State: current junction, plus money remaining if fares matter. Initial state: hostel junction with starting money. Actions: take each road or bus leg leaving the junction that the student can afford. Transition model: the junction reached and money reduced by any fare. Goal test: current junction is the faculty building. Path cost: sum of fares plus a time penalty per minute, so cheapest means best trade off, stated explicitly.",
  "markingPoints": [
   "State representation justified",
   "Initial state and actions",
   "Transition model",
   "Goal test",
   "Path cost capturing fare and time"
  ],
  "lessonId": "ai-5"
 },
 {
  "id": "ai-exam-18",
  "courseId": "ai",
  "topic": "Uninformed search",
  "kind": "written",
  "marks": 6,
  "prompt": "Compare BFS, DFS and UCS on completeness, optimality and memory. State one situation suited to each.",
  "modelAnswer": "BFS is complete with finite branching, optimal for equal step costs, but memory grows as b to the power d. DFS uses memory about b times d, is not optimal, and is incomplete in infinite or cyclic spaces without visited checks or depth limits. UCS is complete and optimal for positive step costs, expanding by lowest g, with memory like BFS in the worst case. BFS suits nearest facility with equal steps; DFS suits deep puzzle spaces with many solutions; UCS suits routes with unequal fares.",
  "markingPoints": [
   "BFS completeness and optimality condition",
   "BFS memory cost",
   "DFS memory strength",
   "DFS optimality and completeness limits",
   "UCS optimality with positive costs",
   "One suited situation for each"
  ],
  "lessonId": "ai-6"
 },
 {
  "id": "ai-exam-19",
  "courseId": "ai",
  "topic": "Heuristics",
  "kind": "written",
  "marks": 5,
  "prompt": "Define admissible and consistent heuristics. Explain why A star with an admissible heuristic returns an optimal path, and what changes if the heuristic overestimates.",
  "modelAnswer": "Admissible: h(n) never exceeds true cheapest remaining cost, with h(goal) = 0. Consistent: h(n) is at most step cost plus h(successor) for every edge. With admissible h, some node on an optimal path in the frontier has f at most the optimal cost, so A star cannot expand a dearer goal first. If h overestimates, that argument fails; A star may return a suboptimal path, though often faster, and optimality must no longer be claimed.",
  "markingPoints": [
   "Admissible defined",
   "Consistent defined with edge inequality",
   "Optimal path frontier argument",
   "Role of f ordering",
   "Effect of overestimation stated"
  ],
  "lessonId": "ai-7"
 },
 {
  "id": "ai-exam-20",
  "courseId": "ai",
  "topic": "CSP modelling",
  "kind": "written",
  "marks": 6,
  "prompt": "Model timetabling four courses into three slots with two halls as a CSP, including a clash constraint for shared students. Name two search improvements and why they help.",
  "modelAnswer": "Variables: the four courses. Domains: pairs of slot and hall, six values each, reduced by any course specific bans. Constraints: courses sharing students cannot share a slot; two courses cannot share the same slot and hall; any unary bans such as no Friday slot. Improvements: minimum remaining values picks the most constrained course first to fail fast; forward checking deletes conflicting slot hall pairs from neighbours so dead ends appear early. Arc consistency or least constraining value also acceptable with justification.",
  "markingPoints": [
   "Variables and domains as slot hall pairs",
   "Shared student clash constraint",
   "Hall capacity constraint",
   "Unary constraint example",
   "First improvement with reason",
   "Second improvement with reason"
  ],
  "lessonId": "ai-8"
 },
 {
  "id": "ai-exam-21",
  "courseId": "ai",
  "topic": "Knowledge representation",
  "kind": "written",
  "marks": 5,
  "prompt": "Compare propositional logic, first order logic and rules with frames for representing hostel allocation knowledge. Give one strength and one weakness of logic based representation.",
  "modelAnswer": "Propositional logic handles fixed facts and rules but needs a sentence per student and room. First order logic uses quantifiers to state general rules once, such as every student gets at most one room, at the cost of harder inference. Frames or objects store room records with defaults conveniently, and rules express eligibility. Logic strength: precise semantics and sound inference with explanations. Weakness: uncertainty and defaults are awkward, and expressive fragments can make inference expensive or undecidable.",
  "markingPoints": [
   "Propositional limitation identified",
   "First order quantifier advantage",
   "Frames or objects role",
   "Logic strength",
   "Logic weakness"
  ],
  "lessonId": "ai-9"
 },
 {
  "id": "ai-exam-22",
  "courseId": "ai",
  "topic": "Planning versus search",
  "kind": "written",
  "marks": 4,
  "prompt": "Explain how planning differs from plain state space search, using preconditions and effects, and give one advantage of partial order planning.",
  "modelAnswer": "Plain search treats actions as black box transitions between states. Planning exposes action structure: preconditions that must hold, add effects and delete effects, so relevance to goals can be judged and regression is possible. Partial order planning delays ordering independent actions until forced, reducing backtracking and allowing parallel execution.",
  "markingPoints": [
   "Black box transitions in plain search",
   "Preconditions and effects exposed in planning",
   "Relevance or regression advantage",
   "Least commitment advantage of partial order plans"
  ],
  "lessonId": "ai-10"
 },
 {
  "id": "ai-exam-23",
  "courseId": "ai",
  "topic": "Responsible AI",
  "kind": "written",
  "marks": 6,
  "prompt": "Audit a proposed system that shortlists students for bursaries from past award data. Cover bias, privacy, human oversight and appeal, with one mitigation each.",
  "modelAnswer": "Bias: past awards may encode historical unfairness and underrepresent some faculties; measure shortlist and error rates by group and reconsider labels. Privacy: collect only financial and academic data needed, state purpose and retention, secure records under Nigeria Data Protection Act duties. Oversight: staff review borderline and all rejections before final decisions, with override power. Appeal: plain language reasons, logged inputs and model version, and a timed human appeal that can change outcomes.",
  "markingPoints": [
   "Historical or representation bias identified",
   "Disaggregated measurement mitigation",
   "Privacy minimisation and retention",
   "Security or legal duty mentioned",
   "Human oversight with override",
   "Appeal with reasons and logs"
  ],
  "lessonId": "ai-11"
 },
 {
  "id": "ai-exam-24",
  "courseId": "ai",
  "topic": "A star trace",
  "kind": "worked",
  "marks": 8,
  "prompt": "Graph: S-A 2, S-B 5, A-C 2, A-D 6, B-D 1, C-G 5, D-G 2. Heuristics h(S)=6, h(A)=4, h(B)=3, h(C)=4, h(D)=2, h(G)=0. Trace A star with alphabetical tie breaking, give expansion order, optimal path and cost, and check admissibility.",
  "modelAnswer": "Expand S (f 6). Frontier A g2 f6, B g5 f8. Expand A: C g4 f8, D g8 f10 join B f8. Tie B and C, expand B: D improves to g6 f8. Frontier C f8, D f8. Expand C: G enters g9 f9. Expand D: G improves to g8 f8. Expand G. Order S, A, B, C, D, G. Optimal path S, B, D, G cost 5+1+2 = 8. True remaining costs are S 8, A 6, B 3, C 5, D 2, G 0, and every h is at most the true cost, so h is admissible.",
  "markingPoints": [
   "S expanded, A f6 and B f8 computed",
   "A expanded, C f8 and D f10 computed",
   "B expanded on tie, D improved to g6 f8",
   "C expanded, G entered at g9",
   "D expanded, G improved to g8",
   "G expanded, order S A B C D G",
   "Optimal path S B D G with cost 8",
   "Admissibility checked against true costs"
  ],
  "lessonId": "ai-12"
 },
 {
  "id": "ai-exam-25",
  "courseId": "ai",
  "topic": "UCS trace",
  "kind": "worked",
  "marks": 6,
  "prompt": "Graph: S-A 1, S-B 4, A-B 2, A-C 5, B-C 1, C-G 3, B-G 6. Trace uniform cost search, give expansion order, cheapest path and cost.",
  "modelAnswer": "Expand S (0): A 1, B 4. Expand A (1): B improves to 3, C enters 6. Expand B (3): C improves to 4, G enters 9. Expand C (4): G improves to 7. Expand G (7). Order S, A, B, C, G. Cheapest path S, A, B, C, G costing 1+2+1+3 = 7.",
  "markingPoints": [
   "S and A expansions with frontier costs",
   "B improved to 3 via A",
   "B expanded, C improved to 4",
   "C expanded, G improved to 7",
   "Expansion order correct",
   "Path and total cost 7"
  ],
  "lessonId": "ai-1"
 },
 {
  "id": "ai-exam-26",
  "courseId": "ai",
  "topic": "Bayes calculation",
  "kind": "worked",
  "marks": 7,
  "prompt": "A condition affects 2 percent of students. A test detects it with probability 0.95 and gives false positives with probability 0.05. A student tests positive. Compute the probability the student has the condition, showing every step, and explain the result in one sentence.",
  "modelAnswer": "P(D)=0.02, P(positive given D)=0.95, P(positive given not D)=0.05. Numerator 0.02 times 0.95 = 0.019. Denominator 0.019 plus 0.98 times 0.05 = 0.019 plus 0.049 = 0.068. Posterior 0.019/0.068 is about 0.279, roughly 28 percent. Explanation: the condition is rare, so false positives from the healthy majority outnumber true positives despite a good test.",
  "markingPoints": [
   "Prior and likelihoods stated",
   "Numerator 0.019",
   "False positive term 0.049",
   "Denominator 0.068",
   "Division performed",
   "Posterior about 0.28 or 28 percent",
   "Base rate explanation"
  ],
  "lessonId": "ai-2"
 },
 {
  "id": "ai-exam-27",
  "courseId": "ai",
  "topic": "Expected utility",
  "kind": "worked",
  "marks": 6,
  "prompt": "Option A gives utility 60 surely. Option B gives utility 100 with probability 0.7 and utility minus 20 with probability 0.3. Option C gives utility 90 with probability 0.5 and utility 10 with probability 0.5. Compute expected utilities and choose, noting one reason a real student might choose differently.",
  "modelAnswer": "EU(A)=60. EU(B)=0.7 times 100 plus 0.3 times minus 20 = 70 minus 6 = 64. EU(C)=0.5 times 90 plus 0.5 times 10 = 45 plus 5 = 50. Maximum expected utility chooses B at 64. A risk averse student whose utilities differ, for example dreading the minus 20 outcome more than the numbers state, could rationally choose A; utilities must capture real preferences.",
  "markingPoints": [
   "EU(A) = 60",
   "EU(B) terms 70 and minus 6",
   "EU(B) = 64",
   "EU(C) = 50",
   "B chosen by maximum expected utility",
   "Risk attitude or utility caveat"
  ],
  "lessonId": "ai-3"
 },
 {
  "id": "ai-exam-28",
  "courseId": "ai",
  "topic": "CSP solving",
  "kind": "worked",
  "marks": 7,
  "prompt": "Variables A, B, C take slots 1, 2, 3, all different. Domains: A in {1,2}, B in {1,2,3}, C in {2,3}. Solve with backtracking and forward checking, showing domain changes, and state whether the solution is unique.",
  "modelAnswer": "Minimum remaining values picks A or C (domain size 2); take A first. Try A=1: forward checking gives B {2,3}, C {2,3}. Try B=2: forward checking gives C {3}. Assign C=3: all different satisfied, solution A1 B2 C3. Uniqueness check: A=1, B=3 gives C=2, also valid, so the solution is not unique. Other branches need not be explored once non uniqueness is shown.",
  "markingPoints": [
   "Variable ordering justified",
   "A=1 assigned",
   "Forward checking domains for B and C",
   "B=2 assigned",
   "C forced to 3",
   "Valid solution stated",
   "Second solution shown, not unique"
  ],
  "lessonId": "ai-4"
 },
 {
  "id": "ai-exam-29",
  "courseId": "ai",
  "topic": "Logic inference",
  "kind": "worked",
  "marks": 6,
  "prompt": "Knowledge base: P implies Q, Q implies R, R implies S, and P. Prove S by modus ponens steps, then prove S again by resolution refutation with clauses listed.",
  "modelAnswer": "Modus ponens: P with P implies Q gives Q; Q with Q implies R gives R; R with R implies S gives S. Refutation: clauses (NOT P OR Q), (NOT Q OR R), (NOT R OR S), (P), and negated goal (NOT S). Resolve (P) with first clause to get (Q); with second to get (R); with third to get (S); resolve (S) with (NOT S) to get the empty clause, proving S.",
  "markingPoints": [
   "Q derived by modus ponens",
   "R derived",
   "S derived",
   "Clauses including NOT S listed",
   "Resolution chain to S",
   "Empty clause and conclusion"
  ],
  "lessonId": "ai-5"
 },
 {
  "id": "ai-exam-30",
  "courseId": "ai",
  "topic": "Confusion matrix",
  "kind": "worked",
  "marks": 8,
  "prompt": "A classifier gives TP 45, FP 5, FN 15, TN 35. Compute accuracy, precision, recall and F1, showing formulas, and state which error type the model makes more often and one cost based reason to prefer higher recall.",
  "modelAnswer": "Total 100. Accuracy (45+35)/100 = 0.80. Precision 45/(45+5) = 45/50 = 0.90. Recall 45/(45+15) = 45/60 = 0.75. F1 = 2 times 0.90 times 0.75 divided by (0.90+0.75) = 1.35/1.65, about 0.818. False negatives (15) exceed false positives (5), so missed cases dominate. Higher recall is preferred when missing a true case costs more than a false alarm, for example missing a student who needs support.",
  "markingPoints": [
   "Total and accuracy formula",
   "Accuracy 0.80",
   "Precision formula and 0.90",
   "Recall formula and 0.75",
   "F1 formula substituted",
   "F1 about 0.818",
   "False negatives dominate, 15 against 5",
   "Cost based reason for recall"
  ],
  "lessonId": "ai-6"
 }
];
