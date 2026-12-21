#!/usr/bin/env python3
"""Compile the exact published solutions with GCC/G++ and run saved examples.
No submission to PUOJ; whitespace-separated output comparison only."""
import concurrent.futures
import json
import os
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
text = (ROOT / "puoj-solutions.js").read_text(encoding="utf-8")
solutions = json.loads(text[text.index("{"):].strip().removesuffix(";"))
extras = {
    "min": [("1\n-5", "-5"), ("4\n9 8 7 6", "6")],
    "sort3": [("3 3 -1", "-1 3 3"), ("1 2 3", "1 2 3")],
    "collinear": [("0 0 0 1 0 2", "YES"), ("0 0 1 0 0 1", "NO")],
    "sum": [("2147483647 2147483647\n", "4294967294"), ("-2147483648 -2147483648\n", "-4294967296")],
    "cnt": [("1 7\n7", "1"), ("4 9\n1 2 3 4", "0"), ("4 -2\n-2 -2 -2 -2", "4")],
    "del": [("1 1\n9", ""), ("4 1\n1 2 3 4", "2 3 4"), ("4 4\n1 2 3 4", "1 2 3")],
    "rev": [("1\n8", "8"), ("4\n-2 7 7 1", "1 7 7 -2")],
    "ins": [("1 1 7\n9", "7 9"), ("1 2 7\n9", "9 7")],
    "prime": [("1","NO"), ("2","YES"), ("49","NO"), ("999983","YES")],
    "head": [("0\n", ""), ("1\n-9", "-9")],
    "tail": [("0\n", ""), ("1\n-9", "-9")],
    "dh": [("3 3\n1 2 3", ""), ("3 5\n1 2 3", "")],
    "dt": [("3 3\n1 2 3", ""), ("3 5\n1 2 3", "")],
    "dm": [("3 2\n1 2 3\n3 3", "3"), ("3 1\n1 2 3\n7", "3 2 1")],
    "bi": [("5\n5 3 7 3 5", "5 3 7")],
    "finalbst": [("5\n5 3 7 3 5", "5 3 7")],
    "bd": [("5 5\n5 3 7 6 8", "6 3 7 8"), ("2 5\n5 3","3"), ("1 5\n5",""), ("2 8\n5 3","5 3")],
    "binary": [("1 7\n7","1"), ("4 9\n1 2 3 4","-1")],
    "search": [("5 3\n3 1 3 2 3", "5"), ("1 0\n1","-1")],
    "sort": [("6\n5 1 5 2 2 1", "1 1 2 2 5 5")],
    "merge": [("3\n3 -1 3\n3\n2 -2 3", "-2 -1 2 3 3 3")],
    "height": [("5\n120 110 120 130 110", "2 0 2 4 0")],
}
def check(item):
    name, lang, source, cases = item
    cpp = lang == "cpp"
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder)
        src = path / ("main.cpp" if cpp else "main.c")
        src.write_text(source, encoding="utf-8")
        exe = path / "program"
        cmd = ["g++" if cpp else "gcc", "-std=c++17" if cpp else "-std=c99", "-O2", "-Wall", "-Wextra", str(src), "-o", str(exe)]
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=45)
        if result.returncode:
            return name, lang, 0, ["COMPILE: " + result.stderr[:3000]], []
        fails = []
        for label, inp, expected in cases:
            try:
                result = subprocess.run([str(exe)], input=inp, text=True, capture_output=True, timeout=3)
                if result.returncode or result.stdout.split() != expected.split():
                    fails.append(f"{label}: exit={result.returncode}, input={inp!r}, expected={expected!r}, output={result.stdout!r}, stderr={result.stderr[:500]!r}")
            except subprocess.TimeoutExpired:
                fails.append(f"{label}: timeout, input={inp!r}")
        return name, lang, len(cases) - len(fails), fails, []
jobs = []
for name, v in solutions.items():
    cases = [(f"saved-{i+1}", *t) for i,t in enumerate(v["tests"])] + [(f"edge-{i+1}",*t) for i,t in enumerate(extras.get(name, []))]
    for lang in ("code", "cpp"):
        if v.get(lang):
            jobs.append((name, lang, v[lang], cases))
print(f"Checking {len(jobs)} programs, {sum(len(j[3]) for j in jobs)} executions", flush=True)
for compiler in ("gcc","g++"):
    print(subprocess.check_output([compiler,"--version"], text=True).splitlines()[0], flush=True)
results = []
with concurrent.futures.ThreadPoolExecutor(max_workers=min(4, os.cpu_count() or 2)) as pool:
    for result in pool.map(check, jobs):
        results.append(result)
        name, lang, count, fails, _ = result
        print(f"{'FAIL' if fails else 'PASS'} {name} {lang} {count}", flush=True)
        for fail in fails:
            print(fail, flush=True)
failed = [r for r in results if r[3]]
print(f"SUMMARY: {len(results)-len(failed)}/{len(results)} programs passed; {sum(r[2] for r in results)}/{sum(len(j[3]) for j in jobs)} cases passed.", flush=True)
raise SystemExit(bool(failed))
