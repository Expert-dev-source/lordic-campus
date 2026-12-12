"""Read-only SQL practice on disposable, in-memory SQLite databases."""
import sqlite3
import json
import math

ALLOWED_TABLES = {"students", "courses", "enrolments"}
ALLOWED_FUNCTIONS = {
    "count", "sum", "avg", "min", "max", "total", "round", "abs",
    "coalesce", "ifnull", "nullif", "lower", "upper", "length", "substr",
    "substring", "trim", "ltrim", "rtrim", "replace", "instr", "like",
    "glob", "typeof", "group_concat", "row_number", "rank", "dense_rank",
    "lag", "lead", "first_value", "last_value", "ntile", "percent_rank",
    "cume_dist"
}
MAX_ROWS = 200

def authorize(action, arg1, arg2, database, source):
    if action in (sqlite3.SQLITE_SELECT, sqlite3.SQLITE_RECURSIVE):
        return sqlite3.SQLITE_OK
    if action == sqlite3.SQLITE_READ and arg1 in ALLOWED_TABLES and (database == "main" or (database is None and arg2 == "")):
        # SQLite may report a table-only read without a schema or column.
        return sqlite3.SQLITE_OK
    if action == sqlite3.SQLITE_FUNCTION and (arg2 or "").lower() in ALLOWED_FUNCTIONS:
        return sqlite3.SQLITE_OK
    return sqlite3.SQLITE_DENY

def query(schema, seed, sql):
    if not isinstance(sql, str) or not sql.strip() or len(sql) > 12000:
        raise ValueError("Enter one query of at most 12,000 characters.")
    db = sqlite3.connect(":memory:")
    try:
        db.execute("PRAGMA foreign_keys=ON")
        db.executescript(schema)
        db.executescript(seed)
        db.execute("PRAGMA query_only=ON")
        db.set_authorizer(authorize)
        db.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, 65536)
        db.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, 48000)
        db.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, 32)
        db.setlimit(sqlite3.SQLITE_LIMIT_EXPR_DEPTH, 100)
        steps = 0
        def progress():
            nonlocal steps
            steps += 1000
            return int(steps > 200000)
        db.set_progress_handler(progress, 1000)
        cursor = db.execute(sql)
        if cursor.description is None:
            raise ValueError("Only read-only result queries are supported.")
        rows = cursor.fetchmany(MAX_ROWS + 1)
        if len(rows) > MAX_ROWS:
            raise ValueError("Result exceeds 200 rows. Use a narrower query.")
        def cell(value):
            if isinstance(value, bytes):
                raise ValueError("Binary values are not supported in this lab.")
            if isinstance(value, str) and len(value) > 2000:
                raise ValueError("A result cell exceeds 2,000 characters.")
            if isinstance(value, float) and not math.isfinite(value):
                raise ValueError("Non-finite numbers are not supported.")
            return value
        result = {"columns": [column[0][:200] for column in cursor.description],
                  "rows": [[cell(v) for v in row] for row in rows]}
        if len(json.dumps(result, ensure_ascii=True)) > 100000:
            raise ValueError("Result is too large. Return fewer rows or columns.")
        return result
    finally:
        db.close()

def grade(payload):
    sql = payload["sql"]
    schema = payload["schema"]
    seeds = payload["seeds"]
    solution = payload.get("solution")
    visible = query(schema, seeds[0], sql)
    if not solution:
        return {"table": visible, "cases": []}
    cases = []
    for i, seed in enumerate(seeds):
        expected = query(schema, seed, solution)
        try:
            actual = visible if i == 0 else query(schema, seed, sql)
            # Ordered values and column count matter; aliases do not.
            passed = len(actual["columns"]) == len(expected["columns"]) and actual["rows"] == expected["rows"]
            cases.append({"passed": passed, "error": "" if passed else "The result differs from the expected rows or ordering."})
        except (sqlite3.Error, ValueError):
            cases.append({"passed": False, "error": "The query failed on this dataset."})
    return {"table": visible, "cases": cases, "expected": query(schema, seeds[0], solution)}

def execute_json(raw):
    try:
        return json.dumps(grade(json.loads(raw)), ensure_ascii=True, allow_nan=False)
    except (sqlite3.Error, ValueError, TypeError, KeyError) as e:
        return json.dumps({"error": str(e)[:500]})
