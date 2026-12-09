import { createRequire } from "node:module";
const require = createRequire(process.argv[2] + "/package.json");
const { chromium } = require("playwright");
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
await p.goto("http://127.0.0.1:3300/pnip-f3/portal-mpa/processos?mock-perfil=mpa"); await p.waitForSelector("main .br-table tbody tr"); await p.waitForTimeout(1200);
const nome = () => p.evaluate(() => document.querySelector("pnip-mpa-processos thead th br-icon-base").getAttribute("icon-name"));
const th = p.locator("pnip-mpa-processos thead th", { has: p.locator("br-icon-base") }).first();
const box = await th.boundingBox(); const ib = await th.locator("br-icon-base").boundingBox();
const a = await nome();
await p.mouse.click(box.x + 8, box.y + box.height / 2); await p.waitForTimeout(600); const c1 = await nome();   // texto do th, longe do ícone
await p.mouse.click(ib.x + ib.width / 2, ib.y - 6); await p.waitForTimeout(600); const c2 = await nome();        // 6px acima do ícone
await p.mouse.click(ib.x + ib.width / 2, ib.y + ib.height / 2); await p.waitForTimeout(600); const c3 = await nome(); // no ícone
console.log(JSON.stringify({ th: box, icone: ib, inicio: a, cliqueNoTextoDoTh: c1, clique6pxAcimaDoIcone: c2, cliqueNoIcone: c3 }));
await b.close();
