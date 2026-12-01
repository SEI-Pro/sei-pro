# Aviso de processo atribuído (notificação de área de trabalho)

Data: 30/11/2026 · Origem: pedido do Edson no grupo SEI Lab ("um aviso de que recebi uma atribuição de processo").

## Intenção

Avisar o usuário, por notificação de área de trabalho do navegador, quando um processo passa a estar
atribuído a ele no Controle de Processos — para que não fique sem ver que "caiu pra ele". O SEI não
avisa atribuição; hoje o usuário só descobre abrindo o Controle e olhando a coluna de atribuição.

## Objetivos

- Notificar processos **recém-atribuídos ao usuário logado**, por unidade.
- Funcionar com a aba do Controle aberta em segundo plano, por recarga periódica em horário comercial.
- Chrome/Edge (MV3, `background.js`) e Firefox (MV2, relé `ponte-firefox.js`).

## Não objetivos

- Tempo real. O aviso chega na próxima carga do Controle (do usuário ou da recarga periódica).
- Ler páginas da caixa que não estão na tela (página 2 de caixa paginada): entram quando aparecerem.
- Avisar atribuições a outros usuários, retiradas de atribuição ou mudanças de unidade.

## Anti-objetivos (seria fracasso mesmo funcionando)

- **Vir ligada por padrão.** A funcionalidade fica DESLIGADA até o usuário ativá-la nas opções da
  extensão; desligada, o módulo não lê nada, não grava nada e não recarrega nada.
- Consultas ao SEI além da própria recarga da tela do Controle (premissa: usar o DOM; risco de bloqueio).
- Manter a sessão do SEI viva indefinidamente: com o computador ocioso ou bloqueado, não recarrega.
- Duas abas do Controle dobrando as recargas.
- Notificar o que já estava atribuído na primeira vez (ou na primeira carga de uma unidade).
- Expor tipo/especificação de processo sigiloso na notificação.

## Restrições

- Premissa do projeto: sem requisições extras ao SEI; a única "consulta" é o `location.reload()` da
  própria tela, com intervalo longo.
- `notifications` já é permissão **opcional** no manifest do Chrome; `idle` passa a ser opcional também.
  Permissão opcional só se pede com gesto do usuário (clique na opção, na página de opções).
- Content script não chama `notifications` nem `idle`: passa pelo background (Chrome) / relé (Firefox).
- Textos com acento em `dist/js` saem em `\uXXXX` (convenção do build).

## Abordagens consideradas

1. **Só na carga** (sem recarga): zero consulta extra, mas o aviso só sai quando o usuário já está
   olhando a tela — pouco valor como notificação de área de trabalho.
2. **Recarga periódica opcional em horário comercial** — ESCOLHIDA pelo Pedro: aviso quase em tempo
   real, ao custo de uma recarga a cada 30 min (padrão) dentro de uma faixa de até 10 h.
3. Consultar a caixa em segundo plano pelo background (fetch): descartada — requisição extra fora da
   tela, exatamente o que a premissa proíbe.

## Decisões (do Pedro)

- Recarga periódica, intervalo **30 min** por padrão, alternativas **15** e **60**.
- Só em horário comercial; o usuário escolhe a faixa (ex.: 8h–18h, 9h–19h), **nunca mais de 10 h
  seguidas**.
- **Desligada por padrão**; só ativa se o usuário optar nas opções da extensão.
- Notificação de área de trabalho do navegador.

## Decisões minhas (aprovadas no desenho)

- **Dias**: segunda a sexta.
- **Faixa**: início e fim em horas cheias; padrão 8h–18h; a página de opções recusa faixa > 10 h ou
  fim ≤ início (e o content script, por segurança, limita a início + 10 h).
- **Computador em uso**: o background consulta `idle.queryState(15 min)`; só recarrega com `active`.
  Bloqueado ou ocioso → não recarrega, a sessão do SEI expira normalmente.
- **Uma recarga para todas as abas**: grava-se em `storage.local` o instante da última carga do
  Controle (qualquer aba, recarga ou do usuário); uma aba só recarrega se o intervalo já passou desde
  essa marca.
- **Recarga só com a aba em segundo plano** (`document.hidden`) — nunca tira o usuário do que está
  fazendo na tela.
- **Detecção**: lê as linhas da caixa na tela (`lerLinhaCaixa`, coluna de atribuição) e compara com a
  base guardada por órgão (host) + unidade + login. Novo = atribuído a mim agora e ausente da base.
  Primeira leitura da unidade só grava a base.
- **Notificação**: uma só por carga. Um processo: "Processo atribuído a você" / "protocolo – tipo"
  (sigiloso: só o protocolo). Vários: "N processos atribuídos a você" com os primeiros protocolos.
  Clique: foca a aba (e a janela) do Controle que avisou.
- **Opções**: na seção "Controle de Processos" — chave `avisoatribuicao` (padrão desligada) e,
  dependentes dela, `avisoatribuicao_intervalo` (15/30/60), `avisoatribuicao_inicio`,
  `avisoatribuicao_fim`. Ligar a chave pede `notifications` + `idle`; negadas, a chave volta a desligada.
- **Onde**: módulo próprio `aviso-atribuicao/` (content script no Controle), no padrão dos demais
  módulos TS; não mexe na Grade nem nos Monitorados.

## Fica com quem implementar

- Política de limpeza da base quando a caixa é paginada (ausente na tela não quer dizer desatribuído):
  sugerido manter cada id com "visto por último em" e descartar após alguns dias sem aparecer;
  com a caixa inteira na tela, substituir a base.
- Corrida entre duas abas que checam no mesmo minuto (ex.: gravar a marca antes de recarregar e
  conferir de novo após um pequeno atraso aleatório).
- Comportamento com a Grade de Controle ativa (a tabela nativa continua no DOM, escondida — conferir).
- Como o legado/opções expõem `selecao` dependente e a validação cruzada início/fim.
