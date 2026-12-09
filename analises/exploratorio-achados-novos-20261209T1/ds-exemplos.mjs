// Lista, por defeito distinto de um tipo (ds | a11y), as variantes de cartão: texto, seletor, passos, regra citada literal, juiz.
// uso: node ds-exemplos.mjs <pasta da passada> <agrupado-cartoes.json> <tipo> [max variantes]
import { readFileSync, readdirSync } from "node:fs";
const [dir, rowsF, tipo, maxS] = process.argv.slice(2);
const max = Number(maxS || 2);
const rows = JSON.parse(readFileSync(rowsF, "utf8"));
const cards = {};
for (const f of readdirSync(dir + "/lotes")) if (/^lote-\d+\.json$/.test(f)) for (const x of JSON.parse(readFileSync(dir + "/lotes/" + f, "utf8")).cartoes) cards[x.id] = x;
const G = {};
for (const r of rows) { if (!r.def || r.tipo !== tipo) continue; (G[r.def] = G[r.def] || []).push(r); }
for (const [k, rs] of Object.entries(G)) {
  console.log("\n## " + k + " — " + rs.length + " cartões, " + new Set(rs.map(r => r.braco + r.trio)).size + " execuções");
  const seen = new Set();
  for (const r of rs) {
    const c = cards[r.id]; const n = c.normaCitada || {};
    const key = String(n.texto || "").slice(0, 60) + "|" + r.sel;
    if (seen.has(key) || seen.size >= max) continue; seen.add(key);
    console.log(" obs: " + r.obs);
    console.log(" esperado: " + c.alegacao.esperado);
    console.log(" seletor: " + r.sel + " | cena: " + r.cena + " | passos: " + JSON.stringify(c.alegacao.estado.passos).slice(0, 220));
    console.log(" regra: " + n.fonte + " | " + n.forcaDeclarada + " | " + String(n.titulo || "").slice(0, 80) + " | " + String(n.texto || "").slice(0, 420));
    console.log(" juiz: " + String(r.just).slice(0, 520));
  }
}
