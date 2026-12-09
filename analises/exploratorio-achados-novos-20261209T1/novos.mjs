import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const dir = process.argv[2], out = process.argv[3];
const J = p => JSON.parse(readFileSync(dir + "/" + p, "utf8"));
const j = J("julgamentos.json"), c = J("chave/fila-t3-chave.json");
const K = {}; for (const i of c.itens) K[i.id] = i;
const cards = {}; for (const f of readdirSync(dir + "/lotes")) if (/^lote-\d+\.json$/.test(f)) for (const x of J("lotes/" + f).cartoes) cards[x.id] = x;
const all = []; const walk = x => { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === "object") { if (x.resposta && x.derivado) all.push(x); else for (const k in x) walk(x[k]); } }; walk(j);
const arms = ["sem", "ferramentas", "com"];
const rows = [];
for (const x of all) {
  const b = K[x.id].braco; if (!arms.includes(b)) continue;
  if (!/^violacao/.test(x.derivado.classe) || x.derivado.spec) continue;
  const cd = cards[x.id]; const a = cd.alegacao;
  const trio = (/\|(p\d\d)\//.exec(x.chave) || [])[1];
  const suj = (a.sujeitos || []).map(s => s.rotulo.replace(/\s*"[^"]*"/, "").replace(/\s*\[shadow\]/, "")).slice(0, 3).join(" + ");
  rows.push({ id: x.id, braco: b, trio, classe: x.derivado.classe, norma: (cd.normaCitada && cd.normaCitada.id) || "sem-norma", forca: x.resposta.norma && x.resposta.norma.forca, sel: a.seletor, suj, nsuj: (a.sujeitos || []).length, cena: a.cena, obs: a.observado, just: x.resposta.justificativa });
}
writeFileSync(out, JSON.stringify(rows, null, 1));
const g = {};
for (const r of rows) { const k = r.norma + " || " + (r.suj || r.sel); g[k] = g[k] || { sem: new Set(), ferramentas: new Set(), com: new Set(), n: 0, ex: r.obs }; g[k][r.braco].add(r.trio); g[k].n++; }
const ks = Object.keys(g).sort((a, b) => g[b].n - g[a].n);
console.log("cartoes", rows.length, "grupos", ks.length);
for (const k of ks.slice(0, 70)) console.log(`${g[k].n}\tsem ${g[k].sem.size} ferr ${g[k].ferramentas.size} com ${g[k].com.size}\t${k.slice(0, 150)}\t:: ${String(g[k].ex).slice(0, 110)}`);
