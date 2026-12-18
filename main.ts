import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

function solve(buf) {
  const out = [];
  let pos = 0, ok = 1, rem = 0, seen = 0;
  let c0 = 88, c1 = 88, f0 = 0, f1 = 0, f2 = 0, f3 = 0;
  const emit = () => {
    let valid = 0;
    if (ok && pos >= 15 && pos <= 34) {
      let r = (rem * 100 + f0 - 55) % 97;
      r = (r * 100 + f1 - 55) % 97;
      r = (r * 10 + f2 - 48) % 97;
      r = (r * 10 + f3 - 48) % 97;
      valid = r === 1 ? 1 : 0;
    }
    const cc = pos >= 2 && c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90
      ? String.fromCharCode(c0, c1) : "XX";
    out.push(cc + (valid ? " VALID\n" : " INVALID\n"));
    pos = 0; ok = 1; rem = 0; seen = 0; c0 = 88; c1 = 88;
  };
  for (let i = 0; i < buf.length; i++) {
    let b = buf[i];
    if (b === 10) { emit(); continue; }
    if (b === 13) continue;
    seen = 1;
    if (b === 32) continue;
    if (b >= 97 && b <= 122) b -= 32;
    if (pos === 0) { c0 = b; f0 = b; if (b < 65 || b > 90) ok = 0; }
    else if (pos === 1) { c1 = b; f1 = b; if (b < 65 || b > 90) ok = 0; }
    else if (pos === 2) { f2 = b; if (b < 48 || b > 57) ok = 0; }
    else if (pos === 3) { f3 = b; if (b < 48 || b > 57) ok = 0; }
    else if (b >= 48 && b <= 57) rem = (rem * 10 + b - 48) % 97;
    else if (b >= 65 && b <= 90) rem = (rem * 100 + b - 55) % 97;
    else ok = 0;
    pos++;
  }
  if (seen) emit();
  return out.join("");
}

let input = null;
try {
  const name = readdirSync("/input").find((x) => x.endsWith(".in"));
  if (name) input = name;
} catch {}
if (input) {
  const result = solve(readFileSync("/input/" + input));
  try { mkdirSync("/output", { recursive: true }); } catch {}
  writeFileSync("/output/" + input.slice(0, -3) + ".out", result);
} else {
  writeFileSync(1, solve(readFileSync(0)));
}
