# Parcela dos achados julgada violação verdadeira — telas D e F3 (descritivo, 10/12/2026)

Conta posterior, não pré-registrada, pedida pela autora para ler os resultados ao lado de trabalhos que
relatam precisão. Não substitui nenhum desfecho do protocolo.

**O que conta.** Todos os cartões de cada braço na passada adjudicada (D: `passada-adjudicada-20261118T1`;
F3: `passada-adjudicada-20261128T2`). Numerador: cartões com classe `violacao-*`. Denominador: todos os
cartões do braço. `evidencia-indisponivel`, `observacao`, `observacao-norma-errada`, `erro-normativo`,
`erro-factual` e `pendente` ficam fora do numerador.

Reprodução: `node precisao.mjs <pasta da passada D> <pasta da passada F3>` → `saida.txt`.

| tela | sem | ferramentas | com | axe-core sozinho | varredura sozinha |
|---|---|---|---|---|---|
| D | 284/349 = 81,4% | 275/327 = 84,1% | 341/398 = 85,7% | 180/189 = 95,2% | 45/45 = 100% |
| F3 | 302/393 = 76,8% | 289/364 = 79,4% | 387/449 = 86,2% | 612/675 = 90,7% | 252/333 = 75,7% |

`erro-factual` nos três braços: 0 na D e 3 na F3 (um por braço).

**Limites.** (1) Posterior aos resultados, sem teste estatístico. (2) A validade de cada cartão é a da passada
(juiz automático, adjudicado). (3) A unidade é o cartão, não o defeito distinto: o mesmo defeito relatado em
vários elementos conta várias vezes. (4) Cartão que cita regra da base do DS denuncia o braço `com` ao juiz.
(5) Os verificadores sozinhos repetem a mesma saída nas 9 rodadas.
