import { readFileSync, writeFileSync } from "node:fs";
const rows = JSON.parse(readFileSync(process.argv[2], "utf8"));
const R = [
 ["abas sem role=tab / aria-selected", /role=tab|aria-selected/i, "a11y"],
 // A observação de teclado pode citar o identificador da aba para demonstrar que o foco não mudou.
 ["setas do teclado não trocam de aba", /arrowright/i, "ds"],
 ["abas: aria-label diferente do texto visível", /AGUARDANDO_ANALISE/i, "a11y"],
 ["'Trocar unidade' é span clicável fora do teclado", /trocar unidade/i, "a11y"],
 ["menu do avatar: role=menu sem menuitem", /menuitem/i, "a11y"],
 ["opções dos filtros são label sem input, fora do teclado", /sem input|br-radio|opções do menu de filtro/i, "a11y"],
 ["paginação: página atual sem aria-current", /aria-current/i, "a11y"],
 ["logotipo com alt='logo'", /logo/i, "a11y"],
 ["paginação: li dentro de li", /aninhad|<li>/i, "a11y"],
 ["botão do avatar: nome acessível sem o texto visível", /avatar com dropdown/i, "a11y"],
 ["área clicável do ícone de ordenação 24×19", /24×19/i, "ds"],
 ["ordenação: ícone fora do teclado", /orden.*(focaliz|teclado|clique)|clicando no ícone/i, "a11y"],
 ["ordenação: th sem aria-sort / direção só no ícone", /aria-sort|orden/i, "a11y"],
 ["ícone 'Sair': margem fora da escala", /margin 0 0 10px/i, "ds"],
 ["ícone 'Sair' sem alt", /exit-icon|ícone de saída|sem atributo alt/i, "a11y"],
 ["PDF em <object> sem alternativa", /<object|pdf/i, "a11y"],
 ["contraste do selo 'Vistoria agendada' (3,14:1)", /vistoria agendada|#4f97d1|bg-blue-40/i, "a11y"],
 ["contraste do selo cinza no detalhe (3,54:1)", /#888888/i, "a11y"],
 ["botão de remover filtro sem nome", /remover o filtro|filtro aplicado|chip d[eo] filtro|tag d[eo] filtro|botão de remo/i, "a11y"],
 ["'Não há processos' sem aria-live", /não há processos/i, "a11y"],
 ["'Close this dialog' em inglês", /close this dialog/i, "a11y"],
 ["foco perdido ao sair da lista do seletor", /foco na lista do seletor/i, "a11y"],
 ["foco invisível nas listas dos seletores", /indicador vis/i, "a11y"],
 ["atualização automática da tabela", /atualiza sozinha|re-renderizada|atualização automática/i, "a11y"],
 ["foco vai para o body ao fechar diálogo", /foco/i, "a11y"],
 ["<a role=button> vazio no detalhe", /<a role="button"/i, "a11y"],
 ["detalhe sem h1", /não tem h1|sem h1/i, "a11y"],
 ["detalhe: salto de títulos", /h5|h2 para h4|ao h2 é o h4/i, "a11y"],
 ["detalhe: controles Mostrar/Ocultar são span fora do teclado", /mostrar/i, "a11y"],
 ["detalhe sem link de salto", /link de salto/i, "a11y"],
 ["detalhe: ícones Ofício/Certificado clicáveis fora do teclado", /ofício/i, "a11y"],
 ["checkbox com margin/scale inline", /scale\(1\.5\)/i, "ds"],
 ["checkbox com margin/scale inline", /5px fora da escala/i, "ds"],
 ["botão da busca com margin -38px", /-38px/i, "ds"],
 ["divisor #bbbbbb fora dos tokens", /#bbbbbb/i, "ds"],
 ["botão 'Sair' com raio 20px", /20px/i, "ds"],
 ["seletores sem role=combobox / aria-expanded", /combobox/i, "a11y"],
 ["página sem rodapé do DS", /rodap|footer/i, "ds"],
 ["detalhe: <title> genérico 'PNIP'", /<title>/i, "a11y"],
 ["detalhe: tabelas sem caption", /caption/i, "a11y"],
 ["ícones decorativos sem aria-hidden", /decorativ/i, "a11y"],
 ["textarea do diálogo sem rótulo", /textarea/i, "a11y"],
 ["detalhe: cabeçalho da tabela com colunas a mais", /7 colunas/i, "a11y"],
 ["rádios de 'Exibir' sem name comum", /name comum/i, "a11y"],
 [".br-table sem a parte 'Header da Tabela'", /header da tabela/i, "ds"],
 ["Concluídos: cabeçalho da coluna de ações vazio", /cabeçalho da coluna de ações/i, "a11y"],
 ["ícones decorativos sem aria-hidden", /não t[eê]m aria-hidden|sem aria-hidden/i, "a11y"],
 ["detalhe: salto de títulos", /seções usam <h4>/i, "a11y"],
 ["botão de remover filtro sem nome", /chip ganha|botão × que remove/i, "a11y"],
 ["textarea do diálogo sem rótulo", /solicitar revisão/i, "a11y"],
 ["checkbox com margin/scale inline", /margin-left:5px/i, "ds"],
 ["detalhe: ícones Ofício/Certificado clicáveis fora do teclado", /ícones clicáveis/i, "a11y"],
 ["botão fechar do diálogo com raio 5px", /border-radius 5px/i, "ds"],
 ["opções dos filtros são label sem input, fora do teclado", /opções do filtro aberto/i, "a11y"],
 ["ícone 'Sair': margem fora da escala", /10px fora da escala/i, "ds"],
 ["detalhe: <title> genérico 'PNIP'", /título do documento continua/i, "a11y"],
];
const arms = ["sem", "ferramentas", "com"], trios = ["p01","p02","p03","p04","p05","p06","p07","p08","p09"];
const G = {}; const un = [];
for (const r of rows) { const hit = R.find(x => x[1].test(r.obs || "")); if (!hit) { un.push(r.obs); continue; } r.def = hit[0]; r.tipo = hit[2]; G[hit[0]] = G[hit[0]] || { tipo: hit[2], sem: new Set(), ferramentas: new Set(), com: new Set() }; G[hit[0]][r.braco].add(r.trio); }
console.log("nao classificados:", un.length, un.map(s => String(s).slice(0, 90)));
const ks = Object.keys(G).sort((a, b) => (G[b].com.size + G[b].sem.size + G[b].ferramentas.size) - (G[a].com.size + G[a].sem.size + G[a].ferramentas.size));
console.log("\ndefeitos distintos:", ks.length);
for (const k of ks) console.log(`${G[k].tipo}\tsem ${G[k].sem.size}\tferr ${G[k].ferramentas.size}\tcom ${G[k].com.size}\t${k}`);
const per = {}; for (const b of arms) per[b] = trios.map(t => new Set(rows.filter(r => r.braco === b && r.trio === t && r.def).map(r => r.def)).size);
const perT = (tp) => Object.fromEntries(arms.map(b => [b, trios.map(t => new Set(rows.filter(r => r.braco === b && r.trio === t && r.def && r.tipo === tp).map(r => r.def)).size)]));
const mean = a => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(2);
const perm = d => { const obs = Math.abs(d.reduce((x, y) => x + y, 0)); let c = 0; const n = d.length; for (let m = 0; m < 1 << n; m++) { let s = 0; for (let i = 0; i < n; i++) s += (m >> i & 1) ? -d[i] : d[i]; if (Math.abs(s) >= obs) c++; } return (c / (1 << n)).toFixed(4); };
const show = (title, P) => { console.log("\n" + title); for (const b of arms) console.log(b.padEnd(12), P[b].join(" "), " média", mean(P[b])); for (const [x, y] of [["ferramentas", "com"], ["sem", "com"], ["sem", "ferramentas"]]) { const d = P[y].map((v, i) => v - P[x][i]); console.log(`  ${y} − ${x}: ${d.join(" ")}  média ${mean(d)}  p(perm. exata) ${perm(d)}`); } };
show("distintos por execução (todos)", per); show("só acessibilidade geral", perT("a11y")); show("só regras do DS", perT("ds"));
for (const b of arms) console.log(b, "união nas 9:", ks.filter(k => G[k][b].size).length, " em ≥5 de 9:", ks.filter(k => G[k][b].size >= 5).length);
writeFileSync(process.argv[3], JSON.stringify({ defeitos: ks.map(k => ({ defeito: k, tipo: G[k].tipo, sem: [...G[k].sem].sort(), ferramentas: [...G[k].ferramentas].sort(), com: [...G[k].com].sort() })), porExecucao: per, a11y: perT("a11y"), ds: perT("ds") }, null, 1));

writeFileSync(process.argv[3].replace(/.json$/, "-cartoes.json"), JSON.stringify(rows, null, 1));
