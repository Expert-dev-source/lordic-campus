/* Module worker. Sandboxed Python runner for Lordic Campus.
 * Runs Pyodide (CPython compiled to WebAssembly) inside a Web Worker, so submitted code
 * never touches the server and never blocks the page. The main thread terminates this
 * worker if a run exceeds its time limit (infinite loops). */
let pyReady = null;
async function getPy() {
  if (!pyReady) {
    const { loadPyodide } = await import("/pyodide/pyodide.mjs");
    pyReady = loadPyodide({ indexURL: "/pyodide/" });
  }
  return pyReady;
}

function fmtErr(e) {
  const m = String((e && e.message) || e);
  // Keep only the useful tail of a Python traceback.
  const lines = m.trim().split("\n");
  return lines.slice(-6).join("\n");
}

self.onmessage = async (ev) => {
  const { id, code, stdin, tests } = ev.data;
  try {
    const py = await getPy();
    self.postMessage({ type: "started", id });
    const dict = py.globals.get("dict");
    function runOnce(input) {
      let captured = "";
      const add = (text) => { if (captured.length < 20000) captured += text + "\n"; };
      py.setStdout({ batched: add });
      py.setStderr({ batched: add });
      const lines = String(input || "").split("\n");
      let i = 0;
      py.setStdin({ stdin: () => (i < lines.length ? lines[i++] : undefined) });
      const ns = dict();
      let runError = null;
      try { py.runPython(code, { globals: ns }); } catch (e) { runError = fmtErr(e); }
      return { ns, stdout: captured, error: runError };
    }
    const main = runOnce(stdin);
    const out = main.stdout;
    const error = main.error;
    main.ns.destroy();

    let results = null;
    if (Array.isArray(tests)) {
      results = [];
      for (const t of tests) {
        const isScript = t.stdout !== undefined;
        const r = { expr: isScript ? "script output" : t.expr, expected: isScript ? t.stdout : t.expected, hidden: !!t.hidden, got: null, pass: false, error: null };
        if (isScript) {
          const run = runOnce(t.stdin ?? "");
          const norm = (value) => String(value).split("\n").map((x) => x.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");
          r.got = norm(run.stdout);
          r.error = run.error;
          r.pass = !run.error && norm(run.stdout) === norm(t.stdout);
          run.ns.destroy();
        } else {
          const tns = dict();
          try {
            py.runPython(code, { globals: tns });
            if (t.setup) py.runPython(t.setup, { globals: tns });
            const got = py.runPython("repr(" + t.expr + ")", { globals: tns });
            r.got = String(got);
            r.pass = r.got === t.expected;
          } catch (e) { r.error = fmtErr(e); }
          tns.destroy();
        }
        results.push(r);
      }
    }
    dict.destroy();
    self.postMessage({ type: "result", id, stdout: out, error, results });
  } catch (e) {
    self.postMessage({ type: "result", id, stdout: "", error: "Could not start Python: " + fmtErr(e), results: null });
  }
};
