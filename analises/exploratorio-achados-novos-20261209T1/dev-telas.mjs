// Achados fora da referência nas telas de desenvolvimento (1 trio por versão do servidor; 1ª passada, sem adjudicação).
// Agrupamento automático: grupo = regra citada + elementos. "ds" = cartão que cita a base de regras do DS; "a11y" = WCAG, e-MAG, axe.
import { readFileSync, readdirSync, existsSync } from "node:fs";
const base = process.argv[2];
const J = p => JSON.parse(readFileSync(p, "utf8"));
const linhas = [];
for (const camp of readdirSync(base).filter(d => /^dev-\d+-(a|a2|b)-01$/.test(d)).sort()) {
  const ps = readdirSync(base + "/" + camp).filter(d => /^primeira-passada-/.test(d)).sort(); const dir = base + "/" + camp + "/" + ps[ps.length - 1];
  if (!existsSync(dir + "/julgamentos.json") || !existsSync(dir + "/chave/fila-t3-chave.json")) { linhas.push({ camp, erro: "sem julgamentos ou chave" }); continue; }
  const j = J(dir + "/julgamentos.json"), c = J(dir + "/chave/fila-t3-chave.json");
  const K = {}; for (const i of c.itens) K[i.id] = i;
  const cards = {}; for (const f of readdirSync(dir + "/lotes")) if (/^lote-\d+\.json$/.test(f)) for (const x of J(dir + "/lotes/" + f).cartoes) cards[x.id] = x;
  const all = []; const walk = x => { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === "object") { if (x.resposta && x.derivado) all.push(x); else for (const k in x) walk(x[k]); } }; walk(j);
  const r = { camp, tela: (cards[all[0].id] || {}).tela, completo: j.completo, julgados: j.julgados };
  for (const b of ["sem", "ferramentas", "com"]) {
    const mine = all.filter(x => K[x.id] && K[x.id].braco === b);
    const nov = mine.filter(x => /^violacao/.test(x.derivado.classe) && !x.derivado.spec);
    const g = { ds: new Set(), a11y: new Set() };
    for (const x of nov) { const cd = cards[x.id]; const n = (cd.normaCitada && cd.normaCitada.id) || "sem-norma"; const fonte = (cd.normaCitada && cd.normaCitada.fonte) || "";
      const suj = (cd.alegacao.sujeitos || []).map(s => s.rotulo.replace(/\s*"[^"]*"/, "")).slice(0, 2).join("+") || cd.alegacao.seletor;
      const ds = /base de regras do DS/i.test(fonte) || /regra citada/.test(n); g[ds ? "ds" : "a11y"].add(n + "||" + suj + (ds ? "||" + String(cd.alegacao.observado).slice(0, 40) : "")); }
    r[b] = { cartoes: mine.length, creditados: mine.filter(x => x.derivado.spec).length, novos: nov.length, ds: g.ds.size, a11y: g.a11y.size };
  }
  linhas.push(r);
}
console.log("campanha | tela | julgados | braço: cartões / com crédito / novos (grupos a11y, grupos ds)");
for (const r of linhas) { if (r.erro) { console.log(r.camp, r.erro); continue; } console.log([r.camp, r.tela, r.julgados + (r.completo ? "" : " (incompleto)"), ...["sem", "ferramentas", "com"].map(b => `${b} ${r[b].cartoes}/${r[b].creditados}/${r[b].novos} (a11y ${r[b].a11y}, ds ${r[b].ds})`)].join(" | ")); }
