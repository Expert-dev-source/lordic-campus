export type SqlLab = { id:string; title:string; lesson:string; prompt:string; starter:string; solution:string; hints:string[] };
export const SQL_SCHEMA = "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, department TEXT NOT NULL);\nCREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL, credits INTEGER NOT NULL CHECK(credits > 0));\nCREATE TABLE enrolments (student_id INTEGER REFERENCES students(id), course_id INTEGER REFERENCES courses(id), score INTEGER CHECK(score BETWEEN 0 AND 100), PRIMARY KEY(student_id,course_id));";
export const SQL_SEEDS = ["INSERT INTO students VALUES (1,'Ada','SE'),(2,'Tobi','CS'),(3,'Mina','SE'),(4,'Sam','CS'),(5,'Lee','SE');\nINSERT INTO courses VALUES (10,'Databases',3),(20,'Algorithms',4),(30,'Web',2),(40,'Networks',3);\nINSERT INTO enrolments VALUES (1,10,85),(1,20,72),(2,10,49),(2,30,65),(3,10,50),(3,20,NULL),(4,20,91);","INSERT INTO students VALUES (1,'Nora','CS'),(2,'Ife','SE'),(3,'Ben','SE'),(4,'Rae','IT'),(5,'Jo','CS'),(6,'Ali','SE');\nINSERT INTO courses VALUES (10,'Databases',3),(20,'Algorithms',4),(30,'Web',2),(40,'Networks',3);\nINSERT INTO enrolments VALUES (1,20,50),(1,10,NULL),(2,10,95),(2,20,49),(3,10,50),(3,30,80),(5,30,0),(6,20,50);"];
export const SQL_LABS:SqlLab[] = [
  {
    "id": "select",
    "title": "Selecting columns",
    "lesson": "SELECT chooses the columns to return; FROM names the table. Rows have no guaranteed order without ORDER BY.",
    "prompt": "Return id and name of every student, ordered by id.",
    "starter": "SELECT * FROM students;",
    "solution": "SELECT id, name FROM students ORDER BY id;",
    "hints": [
      "Select only id and name.",
      "Use ORDER BY id to define the order."
    ]
  },
  {
    "id": "filter",
    "title": "Filtering with WHERE",
    "lesson": "WHERE keeps rows when its condition is true. A condition can combine comparisons using AND and OR.",
    "prompt": "Return id and name of students in the SE department, ordered by id.",
    "starter": "SELECT id, name FROM students WHERE department = 'CS' ORDER BY id;",
    "solution": "SELECT id, name FROM students WHERE department = 'SE' ORDER BY id;",
    "hints": [
      "Filter on the department column.",
      "Use a quoted string literal: 'SE'."
    ]
  },
  {
    "id": "rank",
    "title": "Sorting and boundaries",
    "lesson": "ORDER BY can sort descending. Add a tie-breaker for equal values. A score of 50 counts as passing under this exercise's rules.",
    "prompt": "Return student_id, course_id and score for scores >= 50, sorted by score descending, then student_id and course_id ascending.",
    "starter": "SELECT student_id, course_id, score FROM enrolments ORDER BY score DESC, student_id, course_id;",
    "solution": "SELECT student_id, course_id, score FROM enrolments WHERE score >= 50 ORDER BY score DESC, student_id, course_id;",
    "hints": [
      "Apply WHERE before ORDER BY.",
      "Use DESC only for score; default ordering of the remaining columns is ascending."
    ]
  },
  {
    "id": "null",
    "title": "Missing data and NULL",
    "lesson": "NULL represents unknown or missing values. Use IS NULL instead of = NULL; NULL is not zero.",
    "prompt": "Return student_id and course_id for enrolments without a score, ordered by student_id then course_id.",
    "starter": "SELECT student_id, course_id FROM enrolments WHERE score IS NOT NULL ORDER BY student_id, course_id;",
    "solution": "SELECT student_id, course_id FROM enrolments WHERE score IS NULL ORDER BY student_id, course_id;",
    "hints": [
      "Do not compare with = NULL.",
      "Use WHERE score IS NULL."
    ]
  },
  {
    "id": "distinct",
    "title": "Distinct results",
    "lesson": "DISTINCT removes duplicate rows from the result, not from the source table.",
    "prompt": "Return the distinct department names in alphabetical order.",
    "starter": "SELECT department FROM students ORDER BY department;",
    "solution": "SELECT DISTINCT department FROM students ORDER BY department;",
    "hints": [
      "Put DISTINCT immediately after SELECT.",
      "Sort by department."
    ]
  },
  {
    "id": "join",
    "title": "Joining related tables",
    "lesson": "INNER JOIN returns matching pairs of rows. Join using the actual foreign key relationship to avoid unrelated combinations.",
    "prompt": "Return student name, course title and score for every enrolment, ordered by student id then course id.",
    "starter": "SELECT s.name, e.score FROM students s JOIN enrolments e ON s.id = e.student_id ORDER BY s.id, e.course_id;",
    "solution": "SELECT s.name, c.title, e.score FROM enrolments e JOIN students s ON s.id=e.student_id JOIN courses c ON c.id=e.course_id ORDER BY s.id,c.id;",
    "hints": [
      "Start with enrolments, which has both foreign keys.",
      "Join students and courses using their respective ids."
    ]
  },
  {
    "id": "left",
    "title": "Left joins",
    "lesson": "LEFT JOIN retains unmatched rows from the left table. COUNT of a nullable joined identifier counts only matches.",
    "prompt": "Return each student's id, name and number of enrolments, including students with zero enrolments, ordered by id.",
    "starter": "SELECT s.id, e.course_id FROM students s LEFT JOIN enrolments e ON s.id=e.student_id ORDER BY s.id,e.course_id;",
    "solution": "SELECT s.id,s.name,COUNT(e.course_id) FROM students s LEFT JOIN enrolments e ON s.id=e.student_id GROUP BY s.id,s.name ORDER BY s.id;",
    "hints": [
      "Start with students and LEFT JOIN enrolments.",
      "COUNT(e.course_id), not COUNT(*), gives zero for unmatched students."
    ]
  },
  {
    "id": "aggregate",
    "title": "Aggregation",
    "lesson": "GROUP BY creates groups. COUNT(score) ignores NULL; AVG(score) ignores NULL as well. ROUND controls displayed precision.",
    "prompt": "Return course_id, number of recorded scores and average score rounded to 2 decimal places for courses with at least one enrolment, ordered by course_id.",
    "starter": "SELECT course_id,COUNT(*) FROM enrolments GROUP BY course_id ORDER BY course_id;",
    "solution": "SELECT course_id,COUNT(score),ROUND(AVG(score),2) FROM enrolments GROUP BY course_id ORDER BY course_id;",
    "hints": [
      "Use COUNT(score) rather than COUNT(*).",
      "Apply ROUND(AVG(score), 2) and GROUP BY course_id."
    ]
  },
  {
    "id": "having",
    "title": "Filtering groups",
    "lesson": "WHERE filters individual rows before grouping; HAVING filters aggregate groups.",
    "prompt": "Return course_id and enrolment count for courses with at least two enrolments, ordered by course_id.",
    "starter": "SELECT course_id,COUNT(*) FROM enrolments GROUP BY course_id ORDER BY course_id;",
    "solution": "SELECT course_id,COUNT(*) FROM enrolments GROUP BY course_id HAVING COUNT(*) >= 2 ORDER BY course_id;",
    "hints": [
      "Group by course_id.",
      "Use HAVING COUNT(*) >= 2."
    ]
  },
  {
    "id": "subquery",
    "title": "Subqueries",
    "lesson": "A subquery can produce a value or set used by an outer query. EXISTS checks whether any matching row exists, even when selected values are NULL.",
    "prompt": "Return id and name of students who have no enrolments, ordered by id.",
    "starter": "SELECT s.id,s.name FROM students s WHERE EXISTS (SELECT 1 FROM enrolments e WHERE e.student_id=s.id) ORDER BY s.id;",
    "solution": "SELECT s.id,s.name FROM students s WHERE NOT EXISTS (SELECT 1 FROM enrolments e WHERE e.student_id=s.id) ORDER BY s.id;",
    "hints": [
      "Use NOT EXISTS with a correlated subquery.",
      "Match e.student_id to the outer student's id."
    ]
  },
  {
    "id": "cte",
    "title": "Common table expressions",
    "lesson": "WITH gives an intermediate query a name. CTEs help express multi-stage transformations without duplicating logic.",
    "prompt": "Using any valid SQL, return id, name and count of passing scores for each student with at least one passing score, ordered by id.",
    "starter": "WITH passes AS (SELECT student_id,COUNT(*) AS total FROM enrolments WHERE score>=50 GROUP BY student_id) SELECT * FROM passes ORDER BY student_id;",
    "solution": "WITH passes AS (SELECT student_id,COUNT(*) AS total FROM enrolments WHERE score>=50 GROUP BY student_id) SELECT s.id,s.name,p.total FROM students s JOIN passes p ON p.student_id=s.id ORDER BY s.id;",
    "hints": [
      "Compute passing-score counts in a CTE.",
      "Join the intermediate result to students."
    ]
  },
  {
    "id": "capstone",
    "title": "Reporting capstone",
    "lesson": "A report must handle missing and unmatched data explicitly. Conditional aggregation can count only the rows meeting a condition while preserving all groups.",
    "prompt": "Return course id, title, total enrolments and number of passing scores for every course, including courses without enrolments. Order by course id.",
    "starter": "SELECT c.id,c.title,COUNT(e.student_id) FROM courses c LEFT JOIN enrolments e ON c.id=e.course_id GROUP BY c.id,c.title ORDER BY c.id;",
    "solution": "SELECT c.id,c.title,COUNT(e.student_id),SUM(CASE WHEN e.score>=50 THEN 1 ELSE 0 END) FROM courses c LEFT JOIN enrolments e ON c.id=e.course_id GROUP BY c.id,c.title ORDER BY c.id;",
    "hints": [
      "Use LEFT JOIN to preserve courses with no registrations.",
      "COUNT(e.student_id) and SUM(CASE WHEN e.score>=50 THEN 1 ELSE 0 END) count different things."
    ]
  }
];
