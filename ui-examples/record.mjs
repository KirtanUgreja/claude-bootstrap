// Records a UI walkthrough in headless Chrome: real mouse clicks, timed frames, then ffmpeg -> GIF + still PNGs.
// usage: node ui-examples/record.mjs <soham|obsidian> <outdir>   (Mac: uses Google Chrome; needs ffmpeg)
// Serve the look first: soham-ui -> `python3 -m http.server 3333` in its assets/; obsidian-dashboard -> its example app on port 3322.
// New UI skill: copy one branch below, change the URL and the clicks.
import { spawn, execFileSync } from "node:child_process";
import { writeFileSync, rmSync, mkdirSync } from "node:fs";
const [which, out] = process.argv.slice(2);
const tmp = `${out}/frames-${which}`; rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true });
const prof = `${out}/prof-rec-${which}`; rmSync(prof, { recursive: true, force: true });
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--remote-debugging-port=9340", "--user-data-dir=" + prof, "--hide-scrollbars", "about:blank"]);
const wait = ms => new Promise(r => setTimeout(r, ms));
await wait(1500);
const [tab] = (await (await fetch("http://127.0.0.1:9340/json")).json()).filter(t => t.type === "page");
const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}; const errors = [];
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) pend[m.id]?.(m.result ?? m.error);
  if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description?.slice(0, 160)); };
const send = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const ev = async x => (await send("Runtime.evaluate", { expression: x, returnByValue: true })).result?.value;
await send("Runtime.enable"); await send("Page.enable");
const size = (w, h, mobile = false) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile });

const frames = []; let last = Date.now();
async function film(ms) { // capture frames for ms, each frame's on-screen time measured
  const end = Date.now() + ms;
  do {
    const data = (await send("Page.captureScreenshot", { format: "jpeg", quality: 85 })).data;
    const now = Date.now(); if (frames.length) frames[frames.length - 1].d = (now - last) / 1000; last = now;
    const f = `${tmp}/${String(frames.length).padStart(4, "0")}.jpg`; writeFileSync(f, Buffer.from(data, "base64")); frames.push({ f, d: 0.1 });
    await wait(60);
  } while (Date.now() < end);
}
const center = sel => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })()`);
async function click(sel, hold = 1200) {
  const p = await center(sel); if (!p) { console.log("MISSING", sel); return; }
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...p });
  await film(250);
  await send("Input.dispatchMouseEvent", { type: "mousePressed", ...p, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", ...p, button: "left", clickCount: 1 });
  await film(hold);
}
async function hover(sel, hold = 900) { const p = await center(sel); if (!p) return console.log("MISSING", sel); await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...p }); await film(hold); }
const key = async (k, code, mods = 0) => { for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key: k, code, modifiers: mods, windowsVirtualKeyCode: k === "Escape" ? 27 : 0 }); };
const type = async s => { for (const c of s) { await send("Input.insertText", { text: c }); await film(110); } };
const still = async name => writeFileSync(`${out}/${name}.png`, Buffer.from((await send("Page.captureScreenshot")).data, "base64"));
const go = async (url, settle) => { await send("Page.navigate", { url }); await wait(settle); };

await size(1280, 800);
if (which === "soham") {
  const base = "http://localhost:3333/shell.html";
  await go(base, 800); await ev(`localStorage.clear()`); await go(base, 1200);
  await still("desktop-light");
  await film(1600);
  await click(".fn-item.menu > button", 700);
  await hover("#m1 .dept > button", 1500);
  await key("Escape", "Escape"); await film(300);
  await click(".goto", 600); await type("sales"); await film(1300);
  await key("Escape", "Escape"); await film(300);
  await click('[data-theme-set="dark"]', 1500); await still("desktop-dark");
  await click('[data-theme-set="night"]', 1500); await still("desktop-night");
  await click('[data-theme-set="light"]', 900);
  await size(390, 844, true); await go(base, 1200); await still("phone");
} else {
  const base = "http://localhost:3322";
  await go(base + "/", 800); await ev(`localStorage.clear()`);
  await send("Page.navigate", { url: base + "/" }); await wait(150);
  await film(3200); // the entrance: rolling numbers and charts growing
  await hover(".rail-list li:nth-child(2) a", 700);
  await click(".rail-list li:nth-child(2) a", 1500);
  await click(".btn-details", 1800);
  await click(".rail-account", 1000);
  await click('[role="switch"]', 1000);
  await send("Page.navigate", { url: base + "/" }); await wait(150); await film(3000);
}
console.log(which, frames.length, "frames", errors.length ? errors : "no errors");
writeFileSync(`${tmp}/list.txt`, frames.map(x => `file '${x.f}'\nduration ${Math.max(0.04, x.d).toFixed(3)}`).join("\n") + `\nfile '${frames.at(-1).f}'\n`);
ws.close(); chrome.kill();
// Two passes: one palette for the whole clip keeps the file small and colours true.
const vf = "fps=12,scale=960:-1:flags=lanczos";
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", `${tmp}/list.txt`, "-vf", `${vf},palettegen=stats_mode=diff`, `${tmp}/pal.png`]);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", `${tmp}/list.txt`, "-i", `${tmp}/pal.png`, "-lavfi", `${vf}[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=5`, `${out}/${which}.gif`]);
