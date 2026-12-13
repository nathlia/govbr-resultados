# Achados novos por defeito distinto — telas D e F3 (exploratório, 09/12/2026)

Conta posterior, não pré-registrada, pedida pela autora (D-231). Não substitui nenhum desfecho do protocolo.

**O que conta.** Cartões dos três braços que a passada adjudicada classificou como violação sem vínculo a defeito
da referência (D: `passada-adjudicada-20261118T1`, 534 cartões; F3: `passada-adjudicada-20261128T2`, 529 cartões).
`novos.mjs <pasta da passada> <saida.json>` extrai esses cartões (lê a chave da passada para saber o braço).
`novos2.mjs <saida.json> <agrupado.json>` agrupa por defeito distinto com uma lista de expressões regulares sobre o
texto observado do cartão, escrita à mão pelo assistente; cada defeito leva o tipo `a11y` (norma pública: WCAG, e-MAG,
axe) ou `ds` (regra da base do DS: tokens, anatomia, modelo de página). Todos os cartões foram classificados.

**Correção de agrupamento em 13/12/2026.** A expressão para `ArrowRight` passou a ter precedência sobre
`AGUARDANDO_ANALISE`, pois o identificador da aba também aparece nos relatos em que o foco permaneceu
no mesmo elemento. A nova execução sobre as mesmas passadas mudou apenas os cartões `T3-dac0cfaf4d`
e `T3-2567295c22` (D, rodadas 3 e 9) e `T3-d46de3d051` (F3, rodada 5). Nas três rodadas, outros relatos
já registravam o problema de rótulo. A falha das setas aparece em D nas rodadas 3, 6, 7, 8 e 9 e em F3
nas rodadas 5 e 9. As tabelas abaixo incorporam a correção. Os julgamentos originais permanecem iguais.

**Resultado (defeitos distintos por execução, média de 9; permutação exata por troca de sinais, bicaudal).**

| tela | conjunto | sem | ferramentas | com | com − ferramentas | com − sem |
|---|---|---|---|---|---|---|
| D | todos | 14,78 | 15,44 | 19,56 | +4,11 (p 0,0078) | +4,78 (p 0,0039) |
| D | acessibilidade geral | 14,78 | 15,44 | 13,89 | −1,56 (p 0,1250) | −0,89 (p 0,5391) |
| D | regras do DS | 0 | 0 | 5,67 | +5,67 (p 0,0039) | +5,67 (p 0,0039) |
| F3 | todos | 14,11 | 14,89 | 19,67 | +4,78 (p 0,0078) | +5,56 (p 0,0039) |
| F3 | acessibilidade geral | 14,11 | 14,89 | 14,89 | 0,00 (p 1,0000) | +0,78 (p 0,1250) |
| F3 | regras do DS | 0 | 0 | 4,78 | +4,78 (p 0,0039) | +4,78 (p 0,0039) |

Lista dos defeitos e em quantas execuções cada braço os relatou: `novos-d-agrupado.json`, `novos-f3-agrupado.json`.

**Limites.** (1) Posterior aos resultados; agrupamento e tipo feitos por um assistente, sem segundo avaliador.
(2) A validade de cada achado é a da passada (um juiz automático, adjudicado), sem conferência da autora; nenhum
foi verificado na página nesta conta. (3) Cartão que cita regra da base do DS denuncia o braço `com` ao juiz
(resíduo de braço, checagem S4). (4) A origem (página × DS) da maioria está indeterminada. (5) F3 é cópia da D com
defeitos semeados: as duas telas partilham quase todos os achados novos, não são duas amostras independentes de
páginas. (6) Sem correção para múltiplas comparações. (7) A tela E não foi contada.

## Conferência na página dos desvios do DS (09/12/2026, D-232)

Os 10 desvios do DS que só o `com` relatou foram medidos nas páginas congeladas da D (`pnip-d`) e da F3 (`pnip-f3`),
janela 1280×900 (`conferir-ds.mjs`, `conferir-icone.mjs`; saídas `conferencia-ds-d.json`, `conferencia-ds-f3.json`), e
a regra de cada um foi procurada na base literal do DS 3.7.0 pelo servidor (`get_ds_rules`, `get_page_rules`,
`get_design_tokens`; base `3.7.0-literal-2026-10-15+emenda-2`).

| desvio | medido na página (D e F3) | regra na base | de quem é | situação |
|---|---|---|---|---|
| página sem rodapé | 0 `.br-footer`, `br-footer` ou `footer`, DOM claro e shadow | Template Base, "Área de Rodapé (Obrigatório)" (`govbr-3.7.0-template-global-79cf9ea963ee`) | página | **confirmado** |
| divisor do menu do avatar `#bbbbbb` | `hr.solid { border-top: 2px solid #bbb }` no estilo do componente da página | "Interfaces digitais do governo devem utilizar sempre as cores pré-definidas" (`…foundation-global-21b1a2733f7b`); nenhum token tem `#bbbbbb` | página | **confirmado** |
| ícone de ordenação com área de clique 24×19 | ícone 24×19; clique no texto do `th` e 6 px acima do ícone não ordena, clique no ícone ordena | Iconografia, "Essa área deve ser de no mínimo 24x24px" (`…foundation-global-5f213b4dbcb5`) | página (tornou o ícone interativo) | **confirmado** |
| setas não trocam de aba | foco na 1ª aba, ArrowRight não move o foco nem a aba; Tab move | "Os usuários devem conseguir navegar pelas abas […] por meio das teclas Tab e setas direcionais left e right" (`…accessibility-tab-14789c5ef831`) | indeterminado (abas `br-tab`) | **confirmado na página congelada; o teste não determina se a falha vem do componente ou da forma como ele foi integrado à aplicação** |
| botão da busca com `margin-top: -38px` inline | confere | só a pergunta de lista de verificação "Os tokens foram consumidos de forma correta e otimizada?" (`…development-global-137c50bea6ca`); nenhuma regra de fundamento obriga a escala de espaçamento | página | **fato confirmado, norma fraca** |
| checkbox do cabeçalho com `transform: scale(1.5); margin-left: 5px` inline | confere | idem | página | **fato confirmado, norma fraca** |
| botão "Sair" com raio 20px | `.dropdown-button { border-radius: 20px }` no estilo da página; tokens de raio: 4, 8, 16 px e pílula | idem | página | **fato confirmado, norma fraca** |
| ícone do "Sair" com `margin-bottom: 10px` | confere; 10px não está na escala (4, 8, 12, 16…) | idem | página | **fato confirmado, norma fraca** |
| botão fechar do diálogo com raio 5px (só D, 1 cartão) | não remedido: no diálogo aberto pelo roteiro o botão fechar fica oculto; a conferência de 26/11 mediu 5px no diálogo de assinatura | idem | página (SweetAlert2) | **não reconferido, norma fraca** |
| `.br-table` sem "Header da Tabela" (só F3, 1 cartão) | `.br-table` tem só `<table>`; o `thead` com os títulos das colunas existe | o "Header da Tabela (Obrigatório)" é o que "descreve o tipo de conteúdo exibido em cada coluna", isto é, o cabeçalho das colunas; a barra de título é "Opcional" | — | **não é violação: o cartão e o juiz leram a regra errado** |

Desvios do DS por execução do `com` (os outros dois braços continuam em 0 em todas):

| tela | todos os 10 (D-231) | sem o falso | só com regra explícita (4 confirmados) |
|---|---|---|---|
| D | 5,67 | 5,67 | 2,56 (2 a 3 em toda execução) |
| F3 | 4,78 | 4,67 | 2,11 (1 a 3 em toda execução) |

Tela E (`novos-e.json` não arquivado; `novos.mjs` na passada `passada-adjudicada-20261119T1`): 24 cartões de violação
fora da referência nas 27 execuções, 7 grupos, nenhum padrão por braço (um só de regra do DS, do `com`, em 2 execuções).
A E é uma página construída, quase sem defeito além dos semeados.

## Regra de espaçamento no site oficial (09/12/2026, D-233)

A autora pediu para conferir no site oficial se há regra para margens e raios fora da escala. As páginas
`gov.br/ds/fundamentos-visuais/espacamento` e `…/superficie` foram renderizadas em navegador sem interface e o texto
está em `site-oficial-espacamento-20261209.txt` e `site-oficial-superficie-20261209.txt`.

- **Espaçamento: há regra explícita.** "Existem 2 escalas de espaçamento no Design System que devem ser respeitadas."
  e "Interfaces digitais do governo devem utilizar as escalas de espaçamentos existentes, além de todas as informações
  contidas neste documento, sempre que possível." Escala Layout em incrementos de 8px, escala Ajuste de 4px ("apenas
  textos e ícones podem utilizar a escala Ajuste"). Com isso passam a **confirmados**: botão da busca com −38px,
  checkbox com margem de 5px e ícone do "Sair" com 10px (nenhum é múltiplo de 4).
- **Essas frases não estão na base de regras do servidor** (busca literal por "Espaçamento" nos fundamentos devolve só
  3 unidades de outros assuntos; nenhuma ocorrência de "escalas de espaçamento" nos arquivos da base). Por isso o `com`
  citou a pergunta de consumo de tokens em vez da regra certa. É uma lacuna da base, a declarar.
- **Raio: não há frase de obrigação.** A página lista os tokens (0, 4, 8, 16 px e pílula = altura/2) como "variação dos
  arredondamentos de cantos possíveis para uma superfície neste DS". O botão "Sair" tem 39px de altura e raio de 20px:
  na prática é uma pílula escrita com valor fixo, não uma forma fora do DS. Continua **norma fraca**, como o raio de
  5px do botão fechar.

Desvios do DS confirmados por execução do `com`, com os 7 de regra explícita (os outros braços em 0):
D 4,67 em média (por execução: 4, 4, 5, 4, 3, 5, 6, 5, 6); F3 4,00 em média (4, 4, 3, 4, 5, 6, 4, 1, 5).

## Telas de desenvolvimento (09/12/2026, D-234)

`dev-telas.mjs` conta os achados fora da referência nas 23 campanhas de desenvolvimento arquivadas (telas A
`solicitacao`, A2 `acompanhamento`, B `vistorias`; versões 3.5.0 a 3.7.12 do servidor); saída em `dev-telas-saida.txt`.
Só descrição: o servidor foi ajustado olhando para essas telas, as passadas são de 1ª passada (sem adjudicação), o
agrupamento é automático (regra citada + elementos) e nada foi conferido na página.

- Achados de regra do DS: `sem` 0 e `ferramentas` 0 nas 23 campanhas; `com` acima de 0 em 20 das 23 (as 3 em zero são
  da A2). Na B, a página real grande, o `com` tem de 6 a 38 grupos por campanha.
- Achados de acessibilidade geral: os três braços ficam na mesma faixa; na A e na B o `com` tende a ter um pouco menos.
