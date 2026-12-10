import { readFileSync } from "node:fs";
for (const dir of process.argv.slice(2)) {
  const J = p => JSON.parse(readFileSync(dir + "/" + p, "utf8"));
  const j = J("julgamentos.json"), c = J("chave/fila-t3-chave.json");
  const K = {}; for (const i of c.itens) K[i.id] = i;
  const all = []; const walk = x => { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === "object") { if (x.resposta && x.derivado) all.push(x); else for (const k in x) walk(x[k]); } }; walk(j);
  const t = {}, perRun = {};
  for (const x of all) {
    const b = K[x.id]?.braco ?? "?"; const cl = x.derivado.classe;
    (t[b] ??= {})[cl] = (t[b][cl] ?? 0) + 1;
    const trio = (/\|(p\d\d)\//.exec(x.chave) || [])[1];
    const r = ((perRun[b] ??= {})[trio] ??= { n: 0, v: 0 }); r.n++; if (/^violacao/.test(cl)) r.v++;
  }
  console.log("\n" + dir.split("/").slice(-3).join("/"), "cards", all.length);
  for (const b of Object.keys(t)) {
    const n = Object.values(t[b]).reduce((a, x) => a + x, 0);
    const v = Object.entries(t[b]).filter(([k]) => /^violacao/.test(k)).reduce((a, [, x]) => a + x, 0);
    const runs = Object.values(perRun[b]).map(r => r.v / r.n);
    console.log(b.padEnd(14), "n", n, "violacao", v, "=", (100 * v / n).toFixed(1) + "%", "| por execução min", (100 * Math.min(...runs)).toFixed(0), "max", (100 * Math.max(...runs)).toFixed(0), "| runs", runs.length, JSON.stringify(t[b]));
  }
}
