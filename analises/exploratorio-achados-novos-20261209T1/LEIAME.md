# Achados novos por defeito distinto — telas D e F3 (exploratório, 09/12/2026)

Conta posterior, não pré-registrada, pedida pela autora (D-231). Não substitui nenhum desfecho do protocolo.

**O que conta.** Cartões dos três braços que a passada adjudicada classificou como violação sem vínculo a defeito
da referência (D: `passada-adjudicada-20261118T1`, 534 cartões; F3: `passada-adjudicada-20261128T2`, 529 cartões).
`novos.mjs <pasta da passada> <saida.json>` extrai esses cartões (lê a chave da passada para saber o braço).
`novos2.mjs <saida.json> <agrupado.json>` agrupa por defeito distinto com uma lista de expressões regulares sobre o
texto observado do cartão, escrita à mão pelo assistente; cada defeito leva o tipo `a11y` (norma pública: WCAG, e-MAG,
axe) ou `ds` (regra da base do DS: tokens, anatomia, modelo de página). Todos os cartões foram classificados.

**Resultado (defeitos distintos por execução, média de 9; permutação exata por troca de sinais, bicaudal).**

| tela | conjunto | sem | ferramentas | com | com − ferramentas | com − sem |
|---|---|---|---|---|---|---|
| D | todos | 14,78 | 15,44 | 19,33 | +3,89 (p 0,0156) | +4,56 (p 0,0078) |
| D | acessibilidade geral | 14,78 | 15,44 | 13,89 | −1,56 (p 0,1250) | −0,89 (p 0,5391) |
| D | regras do DS | 0 | 0 | 5,44 | +5,44 (p 0,0039) | +5,44 (p 0,0039) |
| F3 | todos | 14,11 | 14,89 | 19,56 | +4,67 (p 0,0078) | +5,44 (p 0,0039) |
| F3 | acessibilidade geral | 14,11 | 14,89 | 14,89 | 0,00 (p 1,0000) | +0,78 (p 0,1250) |
| F3 | regras do DS | 0 | 0 | 4,67 | +4,67 (p 0,0039) | +4,67 (p 0,0039) |

Lista dos defeitos e em quantas execuções cada braço os relatou: `novos-d-agrupado.json`, `novos-f3-agrupado.json`.

**Limites.** (1) Posterior aos resultados; agrupamento e tipo feitos por um assistente, sem segundo avaliador.
(2) A validade de cada achado é a da passada (um juiz automático, adjudicado), sem conferência da autora; nenhum
foi verificado na página nesta conta. (3) Cartão que cita regra da base do DS denuncia o braço `com` ao juiz
(resíduo de braço, checagem S4). (4) A origem (página × DS) da maioria está indeterminada. (5) F3 é cópia da D com
defeitos semeados: as duas telas partilham quase todos os achados novos, não são duas amostras independentes de
páginas. (6) Sem correção para múltiplas comparações. (7) A tela E não foi contada.
