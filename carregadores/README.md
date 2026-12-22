# carregadores

Entradas da extensão que antes eram JavaScript escrito à mão, agora em TypeScript:

- `src/protecao-sessao/`: aviso em abas de sessões anteriores (`../dist/js/protecao-sessao.js`);
- `src/login/`: autopreencher a senha no login e nas telas de assinatura (`../dist/js/init_pwd.js`);
- `src/fundo/`: service worker (`../dist/background.js`).

## Comandos

- `npm install`
- `npm run verificar`: testes (tsx + linkedom), saída `OK n: nome`
- `npm run tipos` e `npm run checar`: TypeScript e biome
- `npm run build`: verifica e gera os três arquivos em `../dist/` (só ASCII; os gerados vão no commit)
