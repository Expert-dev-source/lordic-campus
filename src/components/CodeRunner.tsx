"use client";
import { useRef, useState } from "react";
import { runPython, type RunResult } from "@/lib/pyrunner";

export const SYMBOLS = ["    ", "<", ">", "{", "}", "(", ")", "[", "]", "\"", "'", ":", ";", ",", ".", "_", "=", "+", "-", "*", "/", "%", "#", "$", "&", "|", "!"];
export function SymbolToolbar({ onInsert }: { onInsert: (text: string) => void }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex items-center gap-1 border-t border-ink-800 bg-ink-900 py-1 pl-1.5 pr-1" aria-label="Code symbol toolbar">
      <button type="button" aria-expanded={open} aria-label={open ? "Hide symbol toolbar" : "Show symbol toolbar"} title={open ? "Hide symbols" : "Show symbols"} className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-[13px] text-gold-300" onMouseDown={(e) => e.preventDefault()} onClick={() => setOpen((v) => !v)}>
        {open ? "⌄" : "⌨"}
      </button>
      {open ? (
        <div className="flex min-w-0 flex-1 flex-nowrap gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SYMBOLS.map((symbol) => (
            <button key={symbol} type="button" className="h-8 min-w-8 shrink-0 rounded-md bg-ink-800 px-1.5 font-mono text-[13px] leading-none text-white active:bg-ink-700" aria-label={symbol === "    " ? "Insert four spaces" : `Insert ${symbol}`} onMouseDown={(e) => e.preventDefault()} onClick={() => onInsert(symbol)}>
              {symbol === "    " ? "⇥" : symbol}
            </button>
          ))}
        </div>
      ) : (
        <span className="text-[11px] text-ink-300">Symbols hidden</span>
      )}
    </div>
  );
}

export function PythonDataNotice() {
  return <p className="mt-2 rounded-lg bg-amber-50 p-2 text-xs leading-5 text-amber-900">First Python run downloads about 13 MB of runtime files, then your browser caches them for later runs. On metered data, use Wi-Fi for the first run if you can. Reading lessons and writing code before pressing Run uses far less data.</p>;
}

export function Editor({ value, onChange, rows = 12, label = "Code editor", readOnly = false }: { value: string; onChange: (v: string) => void; rows?: number; label?: string; readOnly?: boolean }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const insert = (text: string) => {
    const t = ref.current;
    if (!t || readOnly) return;
    const start = t.selectionStart;
    onChange(value.slice(0, start) + text + value.slice(t.selectionEnd));
    requestAnimationFrame(() => { t.focus(); t.selectionStart = t.selectionEnd = start + text.length; });
  };
  return (
    <div>
    <textarea
      ref={ref}
      className="editor rounded-t-xl"
      aria-label={label}
      value={value}
      rows={rows}
      readOnly={readOnly}
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      autoComplete="off"
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          insert("    ");
        }
      }}
    />
    {!readOnly && <SymbolToolbar onInsert={insert} />}
    </div>
  );
}

export function OutputPanel({ res, running }: { res: RunResult | null; running: boolean }) {
  if (running) return <pre className="out" aria-live="polite">Running… (the first run loads the Python runtime and can take a few seconds)</pre>;
  if (!res) return <pre className="out text-ink-300">Output appears here. Press Run.</pre>;
  return (
    <pre className="out" aria-live="polite">
      {res.stdout}
      {res.error && <span className="text-red-300">{res.stdout ? "\n" : ""}{res.error}</span>}
      {!res.stdout && !res.error && <span className="text-ink-300">(The program ran and printed nothing.)</span>}
    </pre>
  );
}

/** A self-contained "write, run, see output" panel used in lessons and the playground. */
export default function CodeRunner({ initial, stdin: stdin0, rows = 10 }: { initial: string; stdin?: string; rows?: number }) {
  const [code, setCode] = useState(initial);
  const [stdin, setStdin] = useState(stdin0 ?? "");
  const [res, setRes] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const run = async () => {
    setRunning(true);
    setRes(await runPython(code, { stdin }));
    setRunning(false);
  };
  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-ink-800">
        <Editor value={code} onChange={setCode} rows={rows} />
        <OutputPanel res={res} running={running} />
      </div>
      <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_auto]">
        <div>
          <label className="label" htmlFor="stdin">Input (one line per input() call)</label>
          <textarea id="stdin" className="input font-mono" rows={2} value={stdin} onChange={(e) => setStdin(e.target.value)} />
        </div>
        <div className="flex items-end gap-2">
          <button className="btn btn-primary" onClick={run} disabled={running}>▶ Run</button>
          <button className="btn" onClick={() => { setCode(initial); setRes(null); }}>Reset</button>
        </div>
      </div>
      <PythonDataNotice />
    </div>
  );
}
