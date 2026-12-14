# govbr-resultados

Este repositório guarda as evidências experimentais do Trabalho de Conclusão de Curso "Um Framework de Validação de Interfaces Baseado em Agentes de IA e Protocolo MCP", de Nathalia Feltrin Fernandes (Curso de Sistemas para Internet, Universidade Federal de Santa Maria, 2026). Aqui estão os registros das auditorias, os julgamentos dos achados e as tabelas de onde saem os números do TCC. Dois repositórios públicos completam o material. O [govbr-ds-validator](https://github.com/nathlia/govbr-ds-validator) contém o servidor MCP avaliado. O [govbr-eval](https://github.com/nathlia/govbr-eval) contém os procedimentos: listas de defeitos conhecidos, planos das campanhas, a bancada que executa as auditorias e os scripts de análise.

O TCC cita este repositório no commit [`37de1f8f`](https://github.com/nathlia/govbr-resultados/tree/37de1f8f6a4fe302437f34ddfbaf15caf0300bf4) (Apêndice A).

## Por onde começar

O estudo comparou três configurações de um mesmo agente (Claude Opus 5.5, servidor MCP na versão 3.7.12) em três páginas. Cada página teve nove rodadas com as três configurações, num total de 81 auditorias. Os achados foram julgados às cegas, sem indicação da configuração que os produziu.

| No TCC | Neste repositório |
|---|---|
| Seção 6.2, página original (Tabela 1) | [analises/nat78-tela-d-01/recalculo-20261126T1/tabela.md](analises/nat78-tela-d-01/recalculo-20261126T1/tabela.md) |
| Seção 6.2, página construída | [analises/nat78-tela-e-01/recalculo-20261126T1/tabela.md](analises/nat78-tela-e-01/recalculo-20261126T1/tabela.md) |
| Seção 6.3, cópia com defeitos inseridos (Tabela 3) | [analises/nat78-tela-f3-01/recalculo-20261209T1/tabela.md](analises/nat78-tela-f3-01/recalculo-20261209T1/tabela.md) |
| Seção 6.4, achados fora das listas (Tabelas 5 e 6) | [analises/exploratorio-achados-novos-20261209T1/](analises/exploratorio-achados-novos-20261209T1/LEIAME.md) |
| Seção 6.4, proporção de achados julgados violação | [analises/precisao-achados-20261210T1/](analises/precisao-achados-20261210T1/LEIAME.md) |
| Seção 6.1, concordância entre os juízes | `relatorio-confiabilidade.md` da [página original](analises/nat78-tela-d-01/revisao-20261118T1/confiabilidade/relatorio-confiabilidade.md) e da [cópia](analises/nat78-tela-f3-01/revisao-20261127T1/confiabilidade/relatorio-confiabilidade.md) |
| Seção 6.5, tempo e custo | `summary.md` e `summary.json` de cada rodada, em `analises/<campanha>/p0N/analisar-<data>/` |
| Apêndice A, formulário construído para o estudo | [sites/204b68f2…/site/](sites/204b68f2c8437ab453d9d2f9096a8273703a0c22d7f2e16e56d9839640fe5651/site) (página `cadastro-pais.html`) |
| Apêndice A, capturas das páginas | pasta `revisao/` da rodada 1 de cada avaliação. Na cópia, a figura usa `scene-4.png` de [analises/nat78-tela-f3-01/p01/analisar-20261127T1/revisao/](analises/nat78-tela-f3-01/p01/analisar-20261127T1/revisao) |

## Nomes usados aqui e no TCC

Os arquivos usam os nomes internos do projeto. A tabela dá a correspondência.

| No TCC | Neste repositório |
|---|---|
| página original | tela D, `processos`, campanha `nat78-tela-d-01` |
| página construída (formulário de cadastro de país) | tela E, `cadastro-pais`, campanha `nat78-tela-e-01` |
| cópia com defeitos inseridos | tela F3, `processos-f3`, campanha `nat78-tela-f3-01` |
| agente com acesso apenas ao navegador ("Navegador" nas tabelas) | braço `sem` |
| agente com ferramentas de medição | braço `ferramentas` |
| agente com o MCP completo | braço `com` |
| rodadas 1 a 9 | `p01` a `p09` (também "trio") |
| achado | cartão (identificadores `T3-…`) |
| defeito da lista de defeitos conhecidos | spec (`D-xx`, `U-xx`, `F3-xx`) da referência, em `ground-truth-*.json` no govbr-eval |
| verificadores automáticos isolados | linha de base: `lb-axe` (axe-core) e `lb-validator` (varredura do servidor) |
| servidor MCP | oráculo, validator |
| Completo − medição, Completo − navegador, medição − navegador | `D_fc`, `D_sc`, `D_sf` |
| regra de crédito principal e regra mais restrita | política do juiz 1.3.0 (seção "principal") e política 1.1.0 |
| julgamento cego dos achados | passada (`primeira-passada-*`, `passada-adjudicada-*`) |

## Como o arquivo está organizado

| Pasta | Conteúdo |
|---|---|
| [`analises/`](analises) | Análises de cada campanha (julgamentos, recálculos, tabelas) e as análises complementares. |
| [`execucoes/`](execucoes) | Uma pasta por auditoria com o modelo: `pacote/` (achados em `findings.json`, `run.json`, `isolation.json`, `tool-events.ndjson`), `despacho.json` e `resumo.md`. O nome segue `<data>__<tela>__<modelo>__<braço>__rep-NN__<id da execução>`. |
| [`ensaios/`](ensaios) | A mesma estrutura, para ensaios sem modelo (dublê ou agente roteirizado). |
| [`linhas-de-base/`](linhas-de-base) | Saída dos verificadores automáticos isolados (`baseline.json` e `bruta.json`). Nas três avaliações do TCC há uma por página, medida antes da primeira rodada. |
| [`coletas/`](coletas) | Manifesto de cada disparo, numa pasta nomeada pelo sha256. |
| [`campanhas/`](campanhas) | Cópia do plano de cada campanha (`campaign.json`) e da agenda das rodadas, por sha256. |
| [`sites/`](sites) | Cópias congeladas das páginas servidas às auditorias, uma pasta por sha256 do `site-manifest.json`. |
| [`snapshots/`](snapshots) | Cópias das listas de referência, planos de estados da página e conjuntos de snapshots de cada execução. |
| [`reparos/`](reparos) | Registro do único reparo de um conjunto de snapshots (campanha `t7-tela-a-01`). |
| [`derivados/`](derivados) | Reanálise retrospectiva e exploratória das campanhas `t7*`. |
| [`indice/`](indice) e [`INDICE.md`](INDICE.md) | Índice de todas as execuções e linhas de base. Há uma entrada JSON por item em `indice/entradas/`. |

### Anatomia da análise de uma campanha

O exemplo é [`analises/nat78-tela-f3-01/`](analises/nat78-tela-f3-01). As outras duas avaliações seguem o mesmo padrão. O sufixo de cada pasta é a data da etapa.

- `p01/` a `p09/`: uma pasta por rodada, com `analisar-<data>/`. Dentro dela, `entradas/` reúne a campanha, a lista de referência, a linha de base e os manifestos das três execuções. `coleta-trio.json` registra a ordem das configurações. `summary.md` resume a rodada, inclusive tempo e custo. `revisao/` é o pacote de revisão cego: `review.md`, as cenas reproduzidas (`scene-N.png` e `scene-N.html`) e `capture.json`, que descreve as cenas.
- `primeira-passada-<data>/`: primeira passada do juiz. `lotes/` contém os achados enviados sem a configuração. `respostas/` contém as respostas. `julgamentos.json` congela o resultado com sha256. `chave/` liga cada achado à configuração e fica fora do que o juiz recebe.
- `revisao-<data>/`: triagem de consistência (`consistencia/`), amostra de 40 achados julgada por mais dois juízes (`confiabilidade/`) e reexame dos casos de discordância (`adjudicacao/`).
- `passada-adjudicada-<data>/`: julgamentos após o reexame. A primeira passada fica em `julgamentos-1a-passada.json`. Os achados contestados ficam em `contestados.json`.
- `origem-<data>/` (na cópia também `origem-adjudicada-*`): medição, sem modelo, de quem escreveu cada elemento julgado como violação, a página ou o *design system*.
- `material-autora-<data>/`: casos sorteados para o julgamento cego da pesquisadora. `respostas-autora-<data>/` guarda as respostas dela.
- `recalculo-<data>/`: a contagem final, em `tabela.md` e `recalculo.json` (este com o sha256 de cada entrada lida).
- `recalculo-por-protocolo-<data>/`: o mesmo cálculo restrito às rodadas em que os registros confirmam o uso previsto das ferramentas (análise de sensibilidade da Seção 4.7.1).
- `deteccao-<data>/` (página original e formulário): defeitos da lista encontrados por configuração em cada rodada, inclusive pelos verificadores isolados.
- `recusas-ingestao-<data>/`: lotes de julgamento recusados na ingestão, com os logs.

Pastas do mesmo tipo com data anterior ou com outro sufixo (`recalculo-cena-*`, `recalculo-antes-respostas-autora-*` e outras) registram etapas intermediárias. Os números do TCC vêm das pastas listadas em "Por onde começar".

Em `tabela.md`, a seção "Política 1.3.0" aplica a regra de crédito principal. Para cada par de configurações há a contagem por rodada, a média, o teste exato de permutação e o intervalo *bootstrap*. Seguem as análises de sensibilidade e a regra mais restrita (seção "Política 1.1.0"). A seção "S4'" retira os créditos contestados que a pesquisadora não confirmou. A seção "Origem medida" mostra a autoria dos elementos. Na cópia, a tabela traz também as contagens por tipo, dificuldade, exigência de interação e origem do defeito. Uma rodada marcada `provisorio` tem achado sem decisão. Um valor `x [≤y]` dá o confirmado e o máximo possível com os pendentes.

## Pacotes de evidências

Cada auditoria gerou um pacote completo. O repositório guarda a parte leve em `execucoes/` ou `ensaios/`. O pacote inteiro, com a pasta `evidence/`, está anexado como `.tar.gz` às [Releases](https://github.com/nathlia/govbr-resultados/releases). A pasta `evidence/` traz o texto da tarefa, a transcrição do agente, as chamadas ao navegador e os logs da bancada. Há 93 releases, uma por campanha: 45 `campanha-<campanha>` e 48 `ensaios-<campanha>`.

Para achar o pacote de uma execução:

1. Em [`INDICE.md`](INDICE.md), a linha da execução dá o caminho da pasta. A coluna "Evidências" mostra os 12 primeiros caracteres do sha256 do anexo.
2. O anexo tem o nome do último segmento do caminho, seguido de `.tar.gz`. Ele está na release `campanha-<campanha>` (ou `ensaios-<campanha>`).
3. O sha256 completo, o nome do anexo e o endereço de download estão em `indice/entradas/<id da execução>.json`, no campo `evidencias`.

Exemplo: a execução `20261118-043403-cadastro-pais-sem-c476` (formulário, braço `sem`, rodada 1) está em `execucoes/nat78-tela-e-01/2026-11-18T04-34-03Z__cadastro-pais__opus__sem__rep-01__20261118-043403-cadastro-pais-sem-c476`. O anexo está na release `campanha-nat78-tela-e-01`, com sha256 iniciado por `3e54f954a1a0`.

A restauração usa um script do govbr-eval. Ele confere o sha256 do anexo contra o índice e cada arquivo contra o `artifact-manifest.json`.

```sh
git clone https://github.com/nathlia/govbr-resultados
gh release download campanha-<campanha> --repo nathlia/govbr-resultados --pattern '<pasta>.tar.gz'
# num clone do govbr-eval:
npx tsx scripts/restaurar-execucao.ts --arquivo <clone do govbr-resultados> --chave <id da execução> --anexo <pasta>.tar.gz --saida <pasta nova>
```

O procedimento está descrito em [`docs/pipeline-isolado.md`](https://github.com/nathlia/govbr-eval/blob/main/docs/pipeline-isolado.md) do govbr-eval. As pastas `anexos/` e `restauracoes/` são caches locais desse processo e ficam fora do Git.

## O que mais há aqui

O arquivo guarda todas as campanhas do projeto. Só as três avaliações do TCC e as análises feitas sobre elas entram nos resultados.

| Campanhas ou pastas | O que são | Dado do TCC? |
|---|---|---|
| `nat78-tela-d-01`, `nat78-tela-e-01`, `nat78-tela-f3-01` | As três avaliações, com 27 auditorias cada. | Sim |
| `exploratorio-achados-novos-*`, `precisao-achados-*`, `sensibilidade-respostas-iniciais-*` (em `analises/`) | Análises complementares e de sensibilidade sobre os julgamentos das três avaliações. | Sim, como análises complementares |
| `portao-ferramentas-f3-01` e `analises/controle-cobertura-f3` | As três auditorias preliminares com as ferramentas de medição e a varredura sem guia na cópia, antes da coleta (Seções 4.4 e 6.6). | Citadas no TCC, fora das 81 auditorias |
| `portao-teto-f-01`, `portao-teto-f2-01`, `ensaio-trio-f-01`, `ensaio-trio-f2-01`, `ensaio-portao-f-02`, `ensaio-portao-f2-01`, `ensaio-portao-ferramentas-f2-01` | Portões e ensaios das duas listas anteriores da cópia (`processos-f`, `processos-f2`), descartadas antes das auditorias. | Não |
| `dev-*` | Rodadas de desenvolvimento do servidor nas páginas de desenvolvimento A (`solicitacao`), A2 (`acompanhamento`) e B (`vistorias`). | Não |
| `ensaio-*` | Ensaios da bancada. Os de `ensaios/` usam dublê ou agente roteirizado, sem modelo. Os `ensaio-trio-real-*`, `ensaio-trio-b-02` e `ensaio-trio-b-03` chamaram o modelo e ficam em `execucoes/`. | Não |
| `piloto-01`, `prova-cliente-01`, `prova-vistorias-01` | Calibração da bancada. | Não |
| `t7-tela-a-01`, `t7-tela-b-01`, `t7b-sonnet-tela-a-01` | Campanhas anteriores com duas configurações (`sem` e `com`), dez pares cada, nas páginas A e B. A `t7b` usou o Claude Sonnet 5.5. | Não |
| `analises/aplicabilidade-origem-tela-d` | Teste do método de medição de origem com elementos escolhidos à mão. | Não |

[`RESULTADOS.md`](RESULTADOS.md) é um quadro gerado pelo painel de resultados em 12 de outubro de 2026. Ele cobre apenas as campanhas `t7*`, `piloto-01`, `prova-cliente-01` e `prova-vistorias-01`. Nenhum número do TCC vem dele. Os números do TCC estão nas tabelas de recálculo listadas em "Por onde começar".

## Limites de reprodução

Em 13 de dezembro de 2026 o histórico deste repositório foi reescrito para retirar das cópias de site uma aplicação de terceiros, que não é distribuída aqui. Com isso, todos os identificadores de commit mudaram. Também não é mais possível refazer, a partir deste repositório, as auditorias da página original, da cópia e da página de desenvolvimento B. Os relatórios, julgamentos, tabelas e capturas dessas páginas continuam aqui. A nota [`NOTA-HISTORICO-REESCRITO.md`](NOTA-HISTORICO-REESCRITO.md) explica o que mudou. O arquivo [`mapa-de-commits-2026-12-13.txt`](mapa-de-commits-2026-12-13.txt) liga cada identificador antigo ao novo.
