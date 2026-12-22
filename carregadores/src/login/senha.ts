/*
 * Autopreencher senha (SEI 4 e 5), no login do SIP, no login do usuario externo e nas duas telas de assinatura (a
 * interna e a do usuario externo). O SEI mascara a senha com o MaskedPassword.js: o campo visivel (#pwdSenha) vira um
 * texto sem nome, e o de verdade (type="password", name="pwdSenha", sem id) fica escondido. O gerenciador de senhas do
 * navegador so preenche campo de senha visivel: aqui o verdadeiro aparece (e e ele que vai no formulario) e o valor e
 * copiado para o #pwdSenha, que o SEI valida antes de entrar ou assinar. No SEI 3 o #pwdSenha ja e o campo de senha e
 * nada muda.
 *
 * #104 - nao funcionava porque:
 *  - a opcao era lida do localStorage da pagina (configBasePro), que so o Controle de Processos grava: com o login em
 *    outro endereco (sip.orgao x sei.orgao), o navegador limpo ou o usuario externo (que nunca abre o Controle), nao
 *    ligava. Agora a opcao vem do chrome.storage (isto e content script); o localStorage fica como reserva, e e
 *    a unica fonte na copia do modulo (mundo da pagina, sem chrome.storage);
 *  - so agia no sip/login.php com #divIdentificacaoSistema (a assinatura do SP nao tem; o login externo e o
 *    controlador_externo.php): agora valem as quatro telas, desde que os dois campos existam;
 *  - so copiava no "change": senha posta sem esse evento (preenchimento automatico) dava "Informe a Senha.". Agora copia
 *    no "input" e logo antes do envio (clique, Enter, submit, na fase de captura, antes dos tratadores do SEI).
 */
import { opcaoLegadaMarcada } from "@comum/opcoes/legadas";

export type TelaDeSenha = "login" | "login_externo" | "assinar" | "assinar_externo";

const NOME_OPCAO = "autopreenchersenha";
// Os dois campos do SEI 4+. No SEI 3 o #pwdSenha ja e type="password" e o seletor do mascarado nao o pega.
const SELETOR_MASCARADA = '#pwdSenha:not([type="password"])';
const SELETOR_REAL = 'input[type="password"][name="pwdSenha"]:not(#pwdSenha)';

/** Qual das quatro telas e esta ('' = nenhuma). */
export function telaDeSenha(url: string): "" | TelaDeSenha {
  if (url.indexOf("controlador_externo.php") !== -1) {
    if (url.indexOf("acao=usuario_externo_logar") !== -1) return "login_externo";
    if (url.indexOf("acao=usuario_externo_assinar") !== -1) return "assinar_externo";
    return "";
  }
  if (url.indexOf("login.php") !== -1) return "login";
  if (url.indexOf("acao=documento_assinar") !== -1) return "assinar";
  return "";
}

/** chrome.storage.sync (dataValues) com reserva no localStorage.configBasePro da pagina, nessa ordem. */
function lerOpcao(win: Window, callback: (ligado: boolean) => void): void {
  const porLocalStorage = (): boolean => {
    try {
      return opcaoLegadaMarcada(win.localStorage.getItem("configBasePro"), NOME_OPCAO);
    } catch {
      return false;
    }
  };
  // chrome.* aceita callback no Chrome e no Firefox (o browser.* do Firefox so devolve Promise)
  const api = typeof chrome !== "undefined" && chrome?.storage?.sync ? chrome : null;
  if (!api) {
    callback(porLocalStorage());
    return;
  }
  try {
    api.storage.sync.get({ dataValues: "" }, (items) => {
      let ligado: boolean | null = null;
      try {
        const lista = items?.dataValues ? JSON.parse(items.dataValues as string) : [];
        for (let i = 0; i < lista.length && ligado === null; i++) {
          const geral = lista[i]?.configGeral;
          if (!Array.isArray(geral)) continue;
          for (let j = 0; j < geral.length; j++) {
            if (geral[j] && geral[j].name === NOME_OPCAO) {
              ligado = geral[j].value === true || geral[j].value === "true";
              break;
            }
          }
        }
      } catch {
        /* configuracao ilegivel: vale o localStorage */
      }
      callback(ligado === null ? porLocalStorage() : ligado);
    });
  } catch {
    callback(porLocalStorage());
  }
}

const campos = (doc: Document, seletor: string) => Array.from(doc.querySelectorAll<HTMLInputElement>(seletor));

// O MaskedPassword roda no $(document).ready da pagina, que pode vir depois deste script: espera os dois campos (ate 3 s).
function aguardarCampos(doc: Document, win: Window, callback: () => void, tentativas = 0): void {
  if (doc.querySelector(SELETOR_MASCARADA) && doc.querySelector(SELETOR_REAL)) {
    callback();
    return;
  }
  if (tentativas >= 30) return;
  win.setTimeout(() => aguardarCampos(doc, win, callback, tentativas + 1), 100);
}

export function corrigirCampoSenha(doc: Document, tela: TelaDeSenha): void {
  const ehLogin = tela === "login" || tela === "login_externo";
  const mascarados = campos(doc, SELETOR_MASCARADA);
  const reais = campos(doc, SELETOR_REAL);
  let ultimo: string | null = null;
  const copiar = () => {
    const valor = reais[0].value;
    if (valor === ultimo) return;
    ultimo = valor;
    for (const mascarado of mascarados) {
      mascarado.value = valor;
      mascarado.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };
  for (const mascarado of mascarados) mascarado.style.display = "none";
  // o campo verdadeiro nasce sem o "Senha" do mascarado
  const dica = mascarados[0].getAttribute("placeholder");
  const semDica = !reais[0].getAttribute("placeholder") && !!dica;
  for (const real of reais) {
    if (real.style.display === "none") real.style.display = "";
    // escondido por folha de estilo
    if (doc.defaultView?.getComputedStyle?.(real).display === "none") real.style.display = "inline-block";
    real.setAttribute("autocomplete", "current-password");
    if (semDica) real.setAttribute("placeholder", dica);
    if (ehLogin) {
      real.style.borderTopLeftRadius = "0";
      real.style.borderBottomLeftRadius = "0";
      real.classList.add("form-control", "masked");
    } else {
      if (tela === "assinar") real.style.width = "25%";
      else {
        real.style.width = "140px";
        real.style.marginTop = "4px";
      }
      real.classList.add("infraText", "masked");
      // Nas assinaturas o SEI trata o Enter so no campo mascarado (tratarSenha): no verdadeiro, faz o mesmo que o botao.
      real.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.which !== 13) return;
        e.preventDefault();
        copiar();
        doc.querySelector<HTMLElement>("#btnAssinar")?.click();
      });
    }
    real.addEventListener("input", copiar);
    real.addEventListener("change", copiar);
  }
  // o usuario da credencial salva: login do SIP (#txtUsuario) ou e-mail do usuario externo (#txtEmail)
  if (ehLogin) for (const usuario of campos(doc, "#txtUsuario, #txtEmail")) usuario.setAttribute("autocomplete", "username");
  // Antes do envio: o valor preenchido pelo navegador pode so ficar legivel depois de um gesto do usuario, sem evento.
  // As assinaturas enviam por form.submit(), que nao dispara "submit": o clique no botao cobre.
  doc.addEventListener("click", copiar, true);
  doc.addEventListener("submit", copiar, true);
  doc.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Enter") copiar();
    },
    true,
  );
  // No login externo o foco fica onde o SEI o pos (no e-mail, se vazio).
  if (tela !== "login_externo") reais[0].focus();
  console.log("loadRepairPwdNewSei");
}

export function autopreencherSenha(doc: Document, win: Window): void {
  const tela = telaDeSenha(win.location.href);
  if (!tela) return;
  lerOpcao(win, (ligado) => {
    if (ligado) aguardarCampos(doc, win, () => corrigirCampoSenha(doc, tela));
  });
}
