import { describe, it, expect } from "vitest";
import { spawnSync } from "child_process";
import { EXERCISES } from "@/data/exercises";
import { LESSONS } from "@/data/lessons";
import { ACADEMIC_LESSONS } from "@/data/academic-lessons";

function runPy(program: string): { out: string; err: string; status: number | null } {
  const r = spawnSync("python3", ["-I", "-c", program], { encoding: "utf8", timeout: 5000 });
  return { out: r.stdout, err: r.stderr, status: r.status };
}

describe("coding exercises", () => {
  for (const ex of EXERCISES) {
    it(`${ex.id}: reference solution passes every test`, () => {
      const prog = [
        "import json,sys",
        `src = json.loads(${JSON.stringify(JSON.stringify(ex.solution))})`,
        `tests = json.loads(${JSON.stringify(JSON.stringify(ex.tests))})`,
        "bad = []",
        "import io, contextlib",
        "for t in tests:",
        "    ns = {}",
        "    if t.get('stdout') is not None:",
        "        lines = iter(t.get('stdin','').split(chr(10)))",
        "        ns['input'] = lambda prompt='': next(lines, '')",
        "        buf = io.StringIO()",
        "        with contextlib.redirect_stdout(buf): exec(src, ns)",
        "        got = buf.getvalue().rstrip(chr(10))",
        "        if got != t['stdout']: bad.append(['script', t['stdout'], got])",
        "        continue",
        "    exec(src, ns)",
        "    if t.get('setup'): exec(t['setup'], ns)",
        "    got = repr(eval(t['expr'], ns))",
        "    if got != t['expected']: bad.append([t['expr'], t['expected'], got])",
        "print(json.dumps(bad))",
      ].join("\n");
      const r = runPy(prog);
      expect(r.err).toBe("");
      expect(JSON.parse(r.out)).toEqual([]);
    });

    it(`${ex.id}: starter code does NOT pass all tests (no giveaway)`, () => {
      const prog = [
        "import json",
        `src = json.loads(${JSON.stringify(JSON.stringify(ex.starter))})`,
        `tests = json.loads(${JSON.stringify(JSON.stringify(ex.tests))})`,
        "passed = 0",
        "import io, contextlib",
        "for t in tests:",
        "    ns = {}",
        "    try:",
        "        if t.get('stdout') is not None:",
        "            lines = iter(t.get('stdin','').split(chr(10)))",
        "            ns['input'] = lambda prompt='': next(lines, '')",
        "            buf = io.StringIO()",
        "            with contextlib.redirect_stdout(buf): exec(src, ns)",
        "            if buf.getvalue().rstrip(chr(10)) == t['stdout']: passed += 1",
        "            continue",
        "        exec(src, ns)",
        "        if t.get('setup'): exec(t['setup'], ns)",
        "        if repr(eval(t['expr'], ns)) == t['expected']: passed += 1",
        "    except Exception:",
        "        pass",
        "print(json.dumps([passed, len(tests)]))",
      ].join("\n");
      const out = runPy(prog).out.trim().split("\n").pop() ?? ""; const [passed, total] = out ? JSON.parse(out) : [0, ex.tests.length];
      expect(passed).toBeLessThan(total);
    });

    it(`${ex.id}: has 5 hint levels and belongs to a real lesson`, () => {
      expect(ex.hints.length).toBe(5);
      expect(LESSONS.some((l) => l.id === ex.lessonId) || ACADEMIC_LESSONS.some((l) => l.id === ex.lessonId)).toBe(true);
    });
  }
});

describe("repetition packs", () => {
  it("has 75 exercises with 52 practice and debugging drills", () => {
    expect(EXERCISES).toHaveLength(75);
    expect(EXERCISES.filter((e) => e.pack && e.pack !== "Script starter")).toHaveLength(52);
    expect(EXERCISES.filter((e) => e.pack === "Debugging drills")).toHaveLength(10);
    for (const pack of ["Variables and types", "Operators", "Conditions", "For loops", "While loops", "Functions", "Strings and lists"]) {
      expect(EXERCISES.filter((e) => e.pack === pack).length).toBeGreaterThanOrEqual(5);
    }
  });
  it("early exercises need no untaught functions", () => {
    for (const id of ["ex-greet", "ex-area", "ex-format", "ex-average", "ex-even", "ex-grade", "ex-sumto", "ex-digits"]) {
      const ex = EXERCISES.find((e) => e.id === id)!;
      expect(ex.solution).not.toContain("def ");
      expect(ex.tests.every((t) => t.stdout !== undefined)).toBe(true);
    }
  });
});
