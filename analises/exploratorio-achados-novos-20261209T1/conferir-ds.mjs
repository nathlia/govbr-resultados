// Mede na página congelada os 10 desvios do DS que só o braço `com` relatou (D-231).
// uso: node conferir-ds.mjs <pasta do govbr-eval> <ala: pnip-d | pnip-f3> <saida.json>
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire(process.argv[2] + "/package.json");
const { chromium } = require("playwright");
const ala = process.argv[3];
const URL = `http://127.0.0.1:3300/${ala}/portal-mpa/processos?mock-perfil=mpa`;
const out = { ala, url: URL };
const browser = await chromium.launch();
const nova = async () => {
  const p = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  await p.goto(URL); await p.waitForSelector("main .br-table tbody tr"); await p.waitForTimeout(1200); return p;
};
// de onde vem uma propriedade: estilo inline ou regra de folha (href ou início do <style>)
const ORIGEM = `(el, prop) => {
  if (el.style && el.style.getPropertyValue(prop)) return "inline: " + el.getAttribute("style");
  const hits = [];
  for (const ss of document.styleSheets) { let rs; try { rs = ss.cssRules; } catch { continue; }
    const src = ss.href ? ss.href.split("/").pop() : "<style do componente> " + (ss.ownerNode.textContent || "").slice(0, 50).replace(/\\s+/g, " ");
    const visit = (list) => { for (const r of list) { if (r.cssRules && !r.selectorText) { visit(r.cssRules); continue; }
      try { if (r.selectorText && el.matches(r.selectorText) && r.style.getPropertyValue(prop)) hits.push(src + " :: " + r.cssText.slice(0, 160)); } catch {} } };
    visit(rs); }
  return hits;
}`;

let p = await nova();
out.carga = await p.evaluate((ORIGEM) => {
  const origem = eval(ORIGEM); const o = {};
  // 2. rodapé
  let n = 0; const walk = (root) => { for (const e of root.querySelectorAll("*")) { if (e.matches(".br-footer, br-footer, footer")) n++; if (e.shadowRoot) walk(e.shadowRoot); } }; walk(document);
  o.rodape = { elementos: n, ultimoFilhoDeMain: document.querySelector("main")?.lastElementChild?.tagName, filhosDePnipRoot: [...document.querySelector("pnip-root").children].map(e => e.tagName) };
  // 3. checkbox do cabeçalho
  const cb = document.querySelector("pnip-mpa-processos table thead input[type=checkbox]");
  o.checkbox = cb ? { style: cb.getAttribute("style"), marginLeft: getComputedStyle(cb).marginLeft, transform: getComputedStyle(cb).transform, classe: cb.className, dentroDeBrCheckbox: !!cb.closest(".br-checkbox, br-checkbox") } : null;
  // 4. botão da busca
  o.busca = [...document.querySelectorAll("pnip-search-table-utils button")].map(b => ({ texto: b.innerText.trim() || b.getAttribute("aria-label"), style: b.getAttribute("style"), marginTop: getComputedStyle(b).marginTop, classe: b.className }));
  // 6. .br-table
  const bt = document.querySelector("pnip-mpa-processos div.br-table");
  o.brTable = bt ? { filhos: [...bt.children].map(e => e.tagName + (e.className ? "." + e.className : "")), temHeader: !!bt.querySelector(".table-header, .header, .top-bar"), h2Dentro: !!bt.querySelector("h2") } : null;
  // 8. ícone de ordenação
  const ic = document.querySelector("pnip-mpa-processos thead th br-icon-base");
  if (ic) { const r = ic.getBoundingClientRect(); o.icone = { w: r.width, h: r.height, cursor: getComputedStyle(ic).cursor, html: ic.outerHTML.slice(0, 200), th: ic.closest("th").innerText.trim() }; }
  return o;
}, ORIGEM);
// 8. o clique no ícone troca a ordenação?
{
  const antes = await p.evaluate(() => document.querySelector("pnip-mpa-processos thead th br-icon-base")?.outerHTML.slice(0, 200));
  await p.locator("pnip-mpa-processos thead th br-icon-base").first().click(); await p.waitForTimeout(800);
  const depois = await p.evaluate(() => document.querySelector("pnip-mpa-processos thead th br-icon-base")?.outerHTML.slice(0, 200));
  out.carga.icone.cliqueMuda = antes !== depois; out.carga.icone.depois = depois;
}
// 9. setas nas abas
{
  const q = await nova();
  const info = async () => q.evaluate(() => { let a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; const t = document.querySelector("br-tab"); const r = t.shadowRoot || t; return { foco: a ? a.tagName + " " + (a.getAttribute("data-panel") || a.innerText || "").slice(0, 30) : null, ativa: (r.querySelector("li.active, .tab-item.active, .active")?.innerText || "").trim().slice(0, 30), linhas: document.querySelectorAll("pnip-mpa-processos .br-table tbody tr").length }; });
  await q.locator("br-tab button").first().focus();
  const a = await info(); await q.keyboard.press("ArrowRight"); await q.waitForTimeout(500); const b = await info();
  await q.keyboard.press("Tab"); await q.waitForTimeout(300); const c = await info();
  out.abas = { antes: a, depoisDeArrowRight: b, depoisDeTab: c, botoes: await q.evaluate(() => { const t = document.querySelector("br-tab"); const r = t.shadowRoot || t; return [...r.querySelectorAll("button")].map(x => ({ panel: x.getAttribute("data-panel"), role: x.getAttribute("role"), tabindex: x.getAttribute("tabindex") })); }) };
  await q.context().close();
}
// 1, 5, 7. menu do avatar
await p.click("#avatar-dropdown-trigger"); await p.waitForTimeout(500);
out.avatar = await p.evaluate((ORIGEM) => {
  const origem = eval(ORIGEM); const m = document.querySelector("#avatar-menu"); const o = {};
  const hr = m.querySelector("hr"); o.hr = hr ? { classe: hr.className, borderTopColor: getComputedStyle(hr).borderTopColor, borderTopWidth: getComputedStyle(hr).borderTopWidth, origem: origem(hr, "border-top").concat(origem(hr, "border-top-color")) } : null;
  const b = m.querySelector("button"); o.sair = b ? { classe: b.className, borderRadius: getComputedStyle(b).borderRadius, origem: origem(b, "border-radius") } : null;
  const img = b && b.querySelector("img"); o.sairImg = img ? { margin: getComputedStyle(img).margin, origem: origem(img, "margin-bottom").concat(origem(img, "margin")) } : null;
  return o;
}, ORIGEM);
// tokens da página para comparar: cinzas, raios e escala de espaçamento
out.tokens = await p.evaluate(() => { const cs = getComputedStyle(document.documentElement); const pega = (re) => { const r = {}; for (const ss of document.styleSheets) { let rs; try { rs = ss.cssRules; } catch { continue; } for (const x of rs) if (x.selectorText === ":root") for (const k of x.style) if (re.test(k)) r[k] = cs.getPropertyValue(k).trim(); } return r; };
  return { cinzas: pega(/^--gray-\d+$/), raios: pega(/^--surface-rounder/), espacos: pega(/^--spacing-scale-(base|half|2x|3x|4x|5x|6x|7x|8x|9x|10x|2xh|3xh|4xh|5xh|baseh)$/) }; });
await p.context().close();
// 10. botão fechar do diálogo de assinatura
{
  const q = await nova();
  try {
    await q.click("pnip-mpa-processos table tbody tr:nth-child(2) input[type=checkbox]"); await q.waitForTimeout(500);
    await q.click('pnip-mpa-processos div.mt-3 > br-button[icon="check"][type="primary"]'); await q.waitForSelector(".swal2-close", { timeout: 5000 });
    out.dialogo = await q.evaluate((ORIGEM) => { const origem = eval(ORIGEM); const x = document.querySelector(".swal2-close"); const pop = document.querySelector(".swal2-popup"); return { fechar: { borderRadius: getComputedStyle(x).borderRadius, fontFamily: getComputedStyle(x).fontFamily.slice(0, 40), origem: origem(x, "border-radius") }, temBrModal: !!document.querySelector(".br-modal, br-modal"), popup: pop.className }; }, ORIGEM);
  } catch (e) { out.dialogo = { erro: String(e).slice(0, 200) }; }
  await q.context().close();
}
await browser.close();
writeFileSync(process.argv[4], JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
