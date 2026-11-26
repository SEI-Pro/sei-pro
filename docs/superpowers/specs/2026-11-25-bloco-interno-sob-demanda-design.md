# Bloco Interno sob demanda: nome do bloco e menos consultas

Data: 25/11/2026. Tamanho: mudança pequena, no módulo `processo/` e no `sei-nucleo/`.

## Por quê

Pedido de um usuário (TRE/MT): os blocos internos funcionam como arquivo por assunto e ano ("CERTIDÕES 2026"), e antes de concluir um processo é preciso saber se ele já está em um bloco, e em qual.

O painel **Bloco Interno** da árvore já tem o botão **Carregar do histórico**, mas:

- mostra só o texto do andamento ("Processo inserido no bloco 148"), sem o nome do bloco;
- lê o histórico completo até o fim (100 andamentos por página);
- guarda o resultado por 30 minutos, sem como atualizar;
- uma retirada de qualquer bloco apaga inserções anteriores em outros (`blocoInternoDoHistorico`).

## Premissa

Nenhuma consulta ao SEI sem clique do usuário, e o mínimo de consultas por clique. Usar o que já está no DOM.

## O que muda

```
Bloco Interno
148 · CERTIDÕES 2026
bloco mais recente · consultado às 14:32
Atualizar · Ver todos
```

1. **Parar quando achar.** A coleta percorre do andamento mais recente para o mais antigo e para na primeira página em que houver um bloco em que o processo continua. Sem nenhum, lê até o fim e mostra "Nenhum bloco localizado".
2. **Regra por número de bloco.** Na ordem do SEI (mais recente primeiro), o primeiro evento de cada número decide: "inserido" quer dizer que o processo está nele; "retirado" descarta só aquele número. Continuam valendo apenas os andamentos da unidade atual. A ordem da lista desempata eventos no mesmo minuto.
3. **Nome do bloco.**
   - Sem consulta: quando o usuário abre a lista de blocos internos, o SEI Pro lê da tela os pares número e descrição e guarda em `chrome.storage.local`, por servidor e unidade. Não sincroniza.
   - Se o número encontrado não for conhecido, o mesmo clique faz **uma** consulta à lista de blocos internos e guarda os pares.
   - Se ainda assim não aparecer (bloco concluído fica fora do filtro padrão, ou está em outra página da lista), mostra só o número. Sem mudar o filtro e sem paginar.
   - Falha nessa consulta não é erro do painel: mostra só o número.
4. **Atualizar.** Refaz a consulta mesmo com resultado ainda válido. Com histórico completo em cache, a atualização incremental já existente lê só a primeira página.
5. **Ver todos.** Lê o histórico completo (o comportamento de hoje) e lista todos os blocos em que o processo está, cada um com número e nome.

## Bloco de reunião (acrescentado após o teste ao vivo, opção A aprovada)

O histórico escreve a mesma frase para bloco interno e bloco de reunião. **Só é tratado como bloco interno o número que está na lista de blocos internos**, ou que o SEI Pro já viu nela (o cofre guarda todo número visto, com ou sem descrição).

- A leitura só para num bloco confirmado. Diante de número desconhecido, consulta a lista **uma** vez por clique, no meio da coleta; o bloco de reunião não para a leitura.
- Não confirmados aparecem à parte, sob um texto só: "Também consta no bloco N, não confirmado como bloco interno: pode ser de reunião, concluído ou estar fora do filtro da lista." Sem confirmado: "Nenhum bloco interno confirmado."
- **Nunca** se afirma que o número não está na lista nem que não há bloco interno aberto: o SEI guarda o filtro da lista na sessão (no teste, só "Gerado" e "Retornado" marcados), a tela tem filtro de texto, grupo e unidade, e pagina. A primeira versão desta regra fazia essa afirmação; a revisão derrubou.
- A capa mostra só os confirmados.
- Se a lista falhar, a leitura segue até o fim e não há erro no painel.
- Não se abre a lista com todos os estados marcados: seriam mais duas requisições, mudando o filtro guardado na sessão.
- Consultas: nenhuma lista a mais; pode haver mais páginas de histórico. Limite: bloco interno concluído nunca visto, ou só na segunda página da lista, fica como não confirmado.

Alternativas descartadas: parar no primeiro bloco e só avisar (o interno ficaria escondido atrás do de reunião); consultar também a lista de reunião (mais uma consulta só para melhorar o texto).

## Consultas por clique

| Situação | Histórico | Lista de blocos |
|---|---|---|
| Bloco na primeira página do histórico | cerca de 4 | 0 ou 1 |
| Bloco na página N | cerca de N + 3 | 0 ou 1 |
| Nenhum bloco, ou **Ver todos** | cerca de (total de páginas + 3) | 0 ou 1 |
| Resultado ou histórico completo ainda válido no cache | 0 | 0 ou 1 (só no clique) |

Ao abrir o processo, resultado válido aparece do cache sem nenhuma consulta; nome desconhecido fica só como número.

## Cuidados para quem construir

- Leitura interrompida **não** é histórico completo: não pode ser gravada como `HistoricoGuardado` nem servir ao Gantt, aos cards ou à atualização incremental.
- `coletarHistorico` compartilha uma coleta por processo. Uma coleta com parada antecipada não pode ser entregue a quem pediu o histórico completo.
- A restauração do tipo e da página do histórico na sessão do SEI continua obrigatória na parada antecipada.
- Coleta completa feita por outro motivo (Gantt) segue alimentando o painel.
- A capa e os outros lugares que leem o Bloco Interno não podem passar a mostrar menos do que mostram hoje.

## Não objetivos

- Etiqueta no Controle de Processos.
- Aviso ao concluir processo.
- Qualquer varredura de blocos ou consulta automática.
- Concluir processo pela tela do bloco (sugestão #1134).

Anti-objetivo: afirmar "nenhum bloco" sem ter lido o histórico inteiro.

Continuam como hoje: o painel é opcional (desligado de fábrica) e não aparece em processo sigiloso.

## Abordagens consideradas

| Abordagem | Troca | Decisão |
|---|---|---|
| Etiqueta lida ao vivo dos blocos | Muitas consultas só para montar a tela | Descartada pela premissa |
| Registro local aprendido das telas abertas | Zero consultas, mas incompleto e desatualizado | Descartada; sobrou só para os nomes |
| Botão sob demanda, parando no primeiro bloco | Poucas consultas; mostra o mais recente, com **Ver todos** | **Escolhida** |
| Botão sob demanda, histórico inteiro | Mostra tudo; custo cresce com o processo | Vira o **Ver todos** |

## A validar em SEI real (4.1.5 e 5)

- Texto dos andamentos de inclusão e retirada, e se bloco de reunião gera o mesmo texto.
- O número do andamento é o mesmo número da lista de blocos internos.
- Contagem de requisições da tabela acima.

## Entrega

Atualizar `pages/INFOARVORE.md`, `processo/README.md` e, no release, `pages/HISTORICO.md`.

## Fica com quem construir

Estrutura do código, nomes, formato do que se guarda e em que módulo entra a leitura passiva da lista de blocos.
