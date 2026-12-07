// Fusionne les messages ntfy dans donnees.enc. Même chiffrement et même règle que sync.js (la date la plus récente gagne).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const s = process.env.FOOT_CLE; if (!s) { console.log("pas de clé"); process.exit(0); }
const RE = /^(u11-\d{4}-\d\d-\d\d|carnet-\d{4}-\d\d-\d\d)$/;
const unb = x => Buffer.from(x.replace(/-/g, "+").replace(/_/g, "/"), "base64"), b64u = b => Buffer.from(b).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const aes = await crypto.subtle.importKey("raw", unb(s), "AES-GCM", false, ["encrypt", "decrypt"]);
const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("foot-u11-sujet:" + s)));
const topic = "fu11-" + [...h.slice(0, 12)].map(x => x.toString(16).padStart(2, "0")).join("");
const dec = async x => { const b = unb(x.trim()); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.subarray(0, 12) }, aes, b.subarray(12)))); };
const enc = async o => { const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, new TextEncoder().encode(JSON.stringify(o)))); const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return b64u(out); };
let base = { v: 1, d: {} };
let lisible = true;
if (existsSync("donnees.enc") && readFileSync("donnees.enc", "utf8").trim()) {
  try { base = await dec(readFileSync("donnees.enc", "utf8")); } catch { lisible = false; console.log("donnees.enc illisible (clé changée) : on repart de zéro"); }
}
let n = 0;
const r = await fetch(`https://ntfy.sh/${topic}/json?poll=1&since=all`);
for (const l of (await r.text()).split("\n")) {
  if (!l.trim()) continue; const j = JSON.parse(l); if (j.event !== "message") continue;
  let x; try { x = await dec(j.message); } catch { continue; }
  for (const [k, e] of Object.entries(x.d || {})) if (RE.test(k) && e && (!base.d[k] || e.t > base.d[k].t)) { base.d[k] = e; n++; }
}
console.log(n, "changement(s),", Object.keys(base.d).length, "clés en tout");
if (n || !lisible || !existsSync("donnees.enc")) writeFileSync("donnees.enc", (await enc(base)) + "\n");
