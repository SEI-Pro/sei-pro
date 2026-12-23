import { checar } from "../../sei-comum/tests/util";

export * from "../../sei-comum/tests/util";

/** Compara por valor (JSON) e mostra o obtido na falha. */
export function igual(nome: string, obtido: unknown, esperado: unknown): void {
  checar(nome, JSON.stringify(obtido) === JSON.stringify(esperado), { obtido, esperado });
}

/** Grava `qualidadeimagens` (ou nenhuma opcao, com `null`) no perfil `configBasePro` da janela falsa: o que `qualidadeConfigurada` le. */
export function definirQualidadeImagens(win: unknown, valor: number | string | null): void {
  const perfil = valor === null ? "" : JSON.stringify([{ configGeral: [{ name: "qualidadeimagens", value: valor }] }]);
  (win as { localStorage: unknown }).localStorage = { getItem: (k: string) => (k === "configBasePro" && perfil ? perfil : null) };
}

/** `localStorage` da janela falsa com o perfil `configBasePro` (opcoes) e o `optionsPro` do legado. */
export function definirArmazem(win: unknown, opcoes: Record<string, unknown> = {}, optionsPro: Record<string, unknown> = {}): void {
  const geral = Object.entries(opcoes).map(([name, value]) => ({ name, value }));
  const itens: Record<string, string> = {
    ...(geral.length ? { configBasePro: JSON.stringify([{ configGeral: geral }]) } : {}),
    ...(Object.keys(optionsPro).length ? { optionsPro: JSON.stringify(optionsPro) } : {}),
  };
  (win as { localStorage: unknown }).localStorage = { getItem: (k: string) => itens[k] ?? null };
}

/**
 * Conta quantas vezes o Salvar do CK4 foi reabilitado (`reabilitarSalvar` grava `commands.save.state`): poe o `#frmEditor`
 * e o comando `save` em cada instancia. No CK5 (sem `CKEDITOR.instances`) conta sempre 0, como o legado.
 */
export function espiarSalvar(win: unknown, doc: Document, aoReabilitar?: () => void): { vezes(): number } {
  let n = 0;
  if (!doc.querySelector("#frmEditor")) {
    const f = doc.createElement("form");
    f.id = "frmEditor";
    doc.body.append(f);
  }
  const instancias = (win as { CKEDITOR?: { instances?: Record<string, object> } }).CKEDITOR?.instances ?? {};
  for (const inst of Object.values(instancias))
    Object.assign(inst, {
      commands: {
        save: {
          set state(_v: unknown) {
            n += 1;
            aoReabilitar?.();
          },
        },
      },
    });
  return { vezes: () => n };
}

/** `<script>` de pagina que marca (ou nao) o processo como sigiloso; devolve como desfazer. */
export function marcarSigiloso(doc: Document): () => void {
  const s = doc.createElement("script");
  s.textContent = "var u = 'controlador.php?acao=usuario_validar_acesso&acao_destino=procedimento_trabalhar';";
  doc.body.append(s);
  return () => s.remove();
}
