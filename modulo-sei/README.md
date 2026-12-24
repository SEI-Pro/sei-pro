# Modulo SEI Pro (PHP) - desenvolvimento

Modulo do SEI que injeta, no servidor, o JS/CSS do SEI Pro nas paginas do SEI (3.0+), no lugar da extensao, e
repassa o Agente de IA ao provedor do orgao (SEI 5.0+).

**Documentacao para administradores do SEI** (instalacao, configuracao, Agente de IA, servidor web, seguranca,
solucao de problemas) e **pacotes publicados**: [SEI-Pro/modulo-seipro](https://github.com/SEI-Pro/modulo-seipro).
Este README cobre so o desenvolvimento: o codigo do modulo fica aqui, junto da extensao, porque o pacote leva o
`dist/` do mesmo commit e as mudancas costumam atravessar os dois.

## Estrutura

| Caminho | O que e |
|---|---|
| `php/MdSeiProIntegracao.php` | Classe registrada no `ConfiguracaoSEI.php` (`SeiIntegracao`): liga o injetor em `controlador.php` |
| `php/MdSeiProInjetor.php` | Injetor (callback de `ob_start`): filtro de resposta e insercao das tags; sem dependencias do SEI |
| `php/MdSeiProIA.php` | Regras puras do repasse de IA (configuracao, lista branca, redacao de segredos, registro de uso) |
| `php/ia.php` | Repasse de IA (`?op=chat|models`) |
| `src/tabela/` | Gera `injecao.php` a partir dos `content_scripts` do manifesto |
| `src/shim/` | `compat/chrome-shim.js`: `chrome.*` falso, armazenamento, ponte entre quadros/abas, gaveta, Agente |
| `build.mjs` | Monta `saida/seipro/` e `saida/mod-sei-pro-<versao>.zip` |
| `tests/` | Unidade (tsx), PHP (`tests/php`) e ponta a ponta (`tests/e2e`, Playwright) |

A arquitetura em detalhe esta em [docs/11-arquitetura.md](https://github.com/SEI-Pro/modulo-seipro/blob/main/docs/11-arquitetura.md)
do repositorio do modulo. Os desenhos e relatorios das fases ficam em `docs/superpowers/{specs,plans,retomada}/*modulo-sei*`.

O lado da extensao (ceder ao modulo, servico "orgao" do Agente) fica nos pacotes dela: `sei-comum/src/pagina/moduloSei.ts`
(`extensaoDeveCeder`/`aguardarDecisaoModulo`, chamados pelos content scripts dos pacotes) e
`agente-ia/src/motor/provedor.ts`.

## Empacotar

    cd modulo-sei
    npm install                         # nao ha package-lock.json versionado
    npm run build                       # = tsx build.mjs --manifesto ../dist/manifest.json --saida saida

- A versao vem do manifesto. O pacote leva so os arquivos do `dist/` **versionados no git** (o build recusa um
  `dist/` fora de repositorio), mas com o **conteudo da copia de trabalho**: monte a partir de uma arvore limpa.
- Fica de fora: `background.js`, `manifest_*.json`, `*.map`, dotfiles, PHP, `.htaccess`, `jsconfig.json`.
- `saida/seipro/` e esvaziada sem ser recriada (o bind mount do Docker do sei5-local segue o inode da pasta).
- Duas montagens do mesmo commit dao arvores identicas (`diff -r`); o zip difere so nas datas.

## Testes

    npm run verificar     # unidade (shim, tabela, pacote, ponte, gaveta, IA) + PHP (injetor, IA, integracao)
    npm run tipos         # tsc --noEmit
    npm run checar        # biome

Ponta a ponta (Playwright) no SEI 5 local (`sei5-local`, `http://localhost:8800/sei`, `teste`/`teste`), com o
`saida/seipro` montado no container:

    npm run build && npx playwright test -c tests/e2e

- Fase 3 (Agente): `SEIPRO_E2E_CONFIG_SEI=<sei5-local>/config/ConfiguracaoSEI.php`. O teste liga e desliga a IA
  nesse arquivo (copia byte a byte, mesmo inode, espera do opcache) e o devolve identico.
- `SEIPRO_E2E_IA=1`: a rodada inteira com IA configurada (`ia-global.ts`).
- Provedor real (opcional, custa tokens): `SEIPRO_E2E_REAL_CHAVE=<chave>` (+ `SEIPRO_E2E_REAL_URL`, `_MODELO`,
  `_AUXILIAR`); ver `tests/e2e/provedor-real.spec.ts`. A chave so vai ao `ConfiguracaoSEI.php` provisorio.
- `tests/e2e/pedidos-extensao.json` (referencia "extensao sozinha"): `npx tsx tests/e2e/gerar-pedidos-extensao.ts`
  com o modulo desligado pelo interruptor.

## Convencoes

- **PHP do modulo em ASCII puro** (o SEI roda em ISO-8859-1); mensagens em portugues com escapes `"\xC3\xA3"`. O
  `verificar` confere.
- **PHP 5.6+** (o SEI 3 roda no 5.6): nada so do PHP 7 ou 8 fora do repasse de IA (que so roda no SEI 5); cada
  `catch (Throwable $e)` tem um `catch (Exception $e)` com o mesmo corpo, porque no PHP 5 nao existe `Throwable`. Os
  testes PHP passam no PHP 5.6 do sei3-local (`docker cp` de `php/` e `tests/php/` para o container).
- **Shim em ASCII** (`charset: "ascii"` no esbuild; o build falha se sobrar byte > 0x7F).
- Nada de pedidos extras ao SEI nem a servidores externos (premissa do projeto).
- Mudou algo que o administrador ve (chave de configuracao, mensagem, requisito, limite)? Atualize a documentacao em
  [SEI-Pro/modulo-seipro](https://github.com/SEI-Pro/modulo-seipro) no mesmo ciclo.

## Publicar uma versao

O pacote e publicado no repositorio do modulo, nao neste:

    cd modulo-sei
    git status --short ..               # arvore limpa
    npm install && npm run verificar && npm run build
    shasum -a 256 saida/mod-sei-pro-<versao>.zip
    gh release create v<versao> saida/mod-sei-pro-<versao>.zip \
      --repo SEI-Pro/modulo-seipro --title "Modulo SEI Pro <versao>" --notes-file <notas.md>

As notas trazem: o commit deste repositorio (`git rev-parse HEAD`), o SHA-256 do zip, a versao minima do SEI, o que
mudou para o administrador (configuracao, requisitos, limites) e, se houver, a nota de seguranca.
