/* GERADO por editor/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function Ee(e,o){let t=e.defaultView?.DOMParser??globalThis.DOMParser,r=new t().parseFromString(`<!doctype html><html><body>${o}</body></html>`,"text/html");return Array.from(r.body.childNodes).map(n=>e.importNode(n,!0))}function yo(e,o){if(!e||typeof o!="function")return;let t=e,r=t.__seiProCtxBuilders;if(!r){let n=[];r=t.__seiProCtxBuilders=n,e.addEventListener("contextmenu",a=>{let s=a;if(s.shiftKey)return;let d=[];for(let i of n)try{d=d.concat(i(s.target)||[])}catch{}d.length&&(s.preventDefault(),hi(e.ownerDocument,d,s.clientX,s.clientY))})}r.includes(o)||r.push(o)}function hi(e,o,t,r){e.getElementById("seiProCtxMenu")?.remove();let n=e.createElement("div");n.id="seiProCtxMenu",n.style.cssText="position:fixed;z-index:2147483647;background:#fff;border:1px solid #ccc;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:4px;padding:4px 0;min-width:160px;font:13px sans-serif;",n.style.left=`${t}px`,n.style.top=`${r}px`;for(let s of o){let d=e.createElement("div");d.textContent=s.label,d.style.cssText="padding:6px 14px;cursor:pointer;white-space:nowrap;",d.addEventListener("mouseenter",()=>{d.style.background="#eef"}),d.addEventListener("mouseleave",()=>{d.style.background=""}),d.addEventListener("click",()=>{n.remove(),s.action()}),n.append(d)}n.addEventListener("mousedown",s=>s.preventDefault()),e.body.append(n);let a=s=>{n.contains(s.target)||(n.remove(),e.removeEventListener("mousedown",a))};setTimeout(()=>e.addEventListener("mousedown",a),0)}function Gt(e,o,t){if(typeof t!="function")return;let r=e.__seiProCtx;if(!r){let n={acoes:{},construtores:[]};r=e.__seiProCtx=n;try{e.addMenuGroup("seiProGroup",5)}catch{}e.contextMenu.addListener(a=>{let s=a?.$??null,d=null;for(let i of n.construtores){let c=[];try{c=i(s)||[]}catch{c=[]}for(let l of c){let m=`seiPro_${String(l.label).replace(/[^A-Za-z0-9]/g,"_")}`;n.acoes[m]=l.action,e.getCommand(m)||e.addCommand(m,{exec:()=>(n.acoes[m]?.(),!0)}),e.getMenuItem(m)||e.addMenuItem(m,{label:l.label,command:m,group:"seiProGroup"}),d=d??{},d[m]=o}}return d})}r.construtores.includes(t)||r.construtores.push(t)}var ve=e=>e;function Wt(e,o={}){let t=()=>e.CKEDITOR,r=i=>!!i?.name&&t()?.instances[i.name]===i,n=i=>r(i)&&!i.readOnly,a=i=>ve(i).document?.getBody()?.$??null,s=(i,c)=>{if(!i)return;let l=ve(i);if(l.readOnly){o.fn?.();return}c(l)},d={versao:4,getInstance(i){let c=t();if(!c?.instances)return null;if(r(c.currentInstance))return c.currentInstance;let l=i?.closest?.("div.cke"),m=l?c.instances[l.id.replace("cke_","")]:void 0;if(n(m))return m;if(n(e.oEditor))return e.oEditor;let x=Object.values(c.instances);return x.find(v=>n(v))??x[0]??null},getAllInstances:()=>Object.values(t()?.instances??{}),focus:i=>ve(i).focus(),saveSnapshot:i=>ve(i).fire("saveSnapshot"),withEdit(i,c){let l=ve(i);l.focus(),l.fire("saveSnapshot"),l.fire("lockSnapshot",{dontUpdate:!0});try{c()}finally{l.fire("unlockSnapshot"),l.fire("saveSnapshot")}},insertHtml:(i,c)=>s(i,l=>l.insertHtml(c)),insertText:(i,c)=>s(i,l=>l.insertText(c)),getSelectionElement:i=>ve(i).getSelection()?.getStartElement()?.$??null,getSelectionParagraph(i){return d.getSelectionElement(i)?.closest("p")??null},insertHtmlBefore(i,c,l){s(i,()=>c.before(...Ee(c.ownerDocument,l)))},reordenarLinhas(i,c){d.withEdit(i,()=>{for(let l of c)l.parentElement?.appendChild(l)})},duplicarTabela(i,c,l){d.withEdit(i,()=>c.after(...Ee(c.ownerDocument,l),c.cloneNode(!0)))},getToolbarContainer:i=>ve(i).container?.$.querySelector("span.cke_toolbox")??null,getBodyContainer:i=>a(i),findInBody(i,c){let l=a(i);return l?Array.from(l.querySelectorAll(c)):[]},appendToBody(i,c){s(i,l=>{let m=a(l);m&&m.append(...Ee(m.ownerDocument,c))})},transformBodyHtml(i,c){s(i,l=>{let m=a(l);if(!m)return;let x=m.innerHTML,v=c(x);typeof v=="string"&&v!==x&&m.replaceChildren(...Ee(m.ownerDocument,v))})},execCommand:(i,c,l)=>ve(i).execCommand(c,l),applyStyle(i,c){let l=t()?.style;l&&ve(i).applyStyle(new l(c))},getData:i=>ve(i).getData(),setData:(i,c)=>s(i,l=>l.setData(c)),insertElement(i,c){s(i,l=>{let m=t()?.dom?.element.createFromHtml;m&&l.insertElement?l.insertElement(m(c,l.document)):l.insertHtml(c)})},saveSelection:i=>ve(i).getSelection()?.createBookmarks(!0)??null,restoreSelection(i,c){let l=ve(i).getSelection();l&&c&&l.selectBookmarks(c)},getSelectedText:i=>ve(i).getSelection()?.getSelectedText()??"",getSelectedHtml(i){return ve(i).getSelectedHtml?.()?.getHtml?.()??""},on:(i,c,l)=>ve(i).on(c,l),off:(i,c,l)=>ve(i).removeListener(c,l),fire:(i,c,l)=>ve(i).fire(c,l),addContextMenu(i,c){let l=ve(i),m=t();if(m&&l.contextMenu&&typeof l.addMenuItem=="function"){Gt(l,m.TRISTATE_OFF,c);return}yo(a(i),c)},waitReady(i){return new Promise((c,l)=>{let m=Date.now(),x=()=>{let v=Object.values(t()?.instances??{}).find(b=>b.status==="ready");if(v)return c(v);if(Date.now()-m>i)return l(new Error("Timeout aguardando CKEditor 4"));setTimeout(x,100)};x()})},somenteLeitura:i=>!!ve(i).readOnly,aoRecusarEscrita(i){o.fn=i},recusarEscrita(){o.fn?.()}};return d}var me=e=>e,vi={strike:"strikethrough",strikethrough:"strikethrough"},xi={strong:"bold",b:"bold",em:"italic",i:"italic",u:"underline",s:"strikethrough",strike:"strikethrough"},yi=0;function Kt(e,o={}){let t=e.document,r=b=>Array.from(b.model.document.roots??[]).filter(u=>u.isAttached()&&u.rootName!=="$graveyard"),n=b=>e.INFRA_EDITOR_CONFIG?.rootsAttributes?.[b],a=(b,u)=>{let f=b.editing.view.document.getRoot(u);return f?b.editing.view.domConverter.mapViewToDom(f):null},s=b=>{for(let w of r(b))if(n(w.rootName)?.principal){let E=a(b,w.rootName);if(E)return E}let u=t.querySelector('.ck-editor__editable_inline[aria-label="Corpo do Texto"]');return u||Array.from(t.querySelectorAll(".ck-editor__editable_inline")).reduce((w,E)=>E.childElementCount>(w?w.childElementCount:-1)?E:w,null)},d=b=>{let u=s(b);return u&&r(b).find(f=>a(b,f.rootName)===u)||null},i=b=>b.model.document.selection.getFirstPosition()?.root.rootName??null,c=b=>!!b&&!!n(b)?.somenteLeitura,l=(b,u)=>b.data.toModel(b.data.processor.toView(u)),m=(b,u,f)=>{for(let w=u;w;w=w.parentElement){let E=b.editing.view.domConverter.mapDomToView(w),C=E?b.editing.mapper.toModelElement(E):null;if(C?.name===f)return C}return null},x=(b,u)=>{let f=me(b);if(c(i(f)))return o.fn?.();f.model.change(()=>f.model.insertContent(l(f,u),f.model.document.selection))},v={versao:5,getInstance(){let b=t.querySelector(".ck-editor__editable_inline")?.ckeditorInstance;return b&&b.state==="ready"?b:null},getAllInstances(){let b=v.getInstance();return b?[b]:[]},focus:b=>me(b).focus(),saveSnapshot(){},withEdit(b,u){let f=me(b);f.focus(),f.model.change(()=>u())},insertHtml:x,insertText(b,u){let f=me(b);if(c(i(f)))return o.fn?.();f.model.change(w=>f.model.insertContent(w.createText(u)))},getSelectionElement(){let b=e.getSelection?.(),u=b&&b.rangeCount>0?b.anchorNode:null;return u?u.nodeType===1?u:u.parentElement:null},getSelectionParagraph:b=>v.getSelectionElement(b)?.closest("p")??null,insertHtmlBefore(b,u,f){let w=me(b),E=w.editing.view.domConverter.mapDomToView(u),C=E?w.editing.mapper.toModelElement(E):null;if(C){if(c(C.root?.rootName))return o.fn?.();w.model.change(k=>w.model.insertContent(l(w,f),k.createPositionBefore(C)));return}x(b,f)},reordenarLinhas(b,u){let f=me(b),w=u[0]?m(f,u[0],"table"):null,E=u.map(C=>m(f,C,"tableRow"));if(!(!w||E.some(C=>!C))){if(c(w.root?.rootName))return o.fn?.();f.model.change(C=>{for(let k of E)C.move(C.createRangeOn(k),C.createPositionAt(w,"end"))})}},duplicarTabela(b,u,f){let w=me(b),E=m(w,u,"table");if(E){if(c(E.root?.rootName))return o.fn?.();w.model.change(C=>{C.insert(C.cloneElement(E),C.createPositionAfter(E)),w.model.insertContent(l(w,f),C.createPositionAfter(E))})}},getToolbarContainer(b){let u=me(b).ui?.view?.toolbar?.element;return u?u.querySelector(".ck-toolbar__items")??u:null},getBodyContainer:b=>s(me(b)),findInBody(b,u){let f=s(me(b));return f?Array.from(f.querySelectorAll(u)):[]},appendToBody(b,u){let f=me(b),w=d(f);if(!w)return x(b,u);if(c(w.rootName))return o.fn?.();f.model.change(E=>f.model.insertContent(l(f,u),E.createPositionAt(w,"end")))},transformBodyHtml(b,u){let f=me(b),w=d(f);if(!w)return;let E=f.data.get({rootName:w.rootName,seiProInterno:!0}),C=u(E);if(typeof C!="string"||C===E)return;let k=f.model.document.selection.getFirstRange(),T=k&&k.start.root.rootName===k.end.root.rootName?{raiz:k.start.root,ps:[...k.start.path],pe:[...k.end.path]}:null,N=f.model.document.selection.isBackward;f.data.set({[w.rootName]:C}),T&&f.model.change(z=>{let H,$;try{H=f.model.createPositionFromPath(T.raiz,T.ps),$=f.model.createPositionFromPath(T.raiz,T.pe)}catch{H=$=z.createPositionAt(T.raiz,"end")}z.setSelection(z.createRange(H,$),{backward:N})})},execCommand(b,u,f){me(b).execute(vi[u]??u,f!==void 0?{value:f}:void 0)},applyStyle(b,u){let f=xi[u.element.toLowerCase()];f&&me(b).execute(f)},getData(b){let u=me(b),f=d(u);return f?u.data.get({rootName:f.rootName}):u.data.get()},setData(b,u){let f=me(b),w=d(f);w?f.data.set({[w.rootName]:u}):f.data.set(u)},insertElement:(b,u)=>v.insertHtml(b,u),saveSelection(b){let u=me(b),f=`spro-ed:${yi++}`;return u.model.change(w=>{let E=u.model.document.selection.getFirstRange();E&&w.addMarker(f,{range:E,usingOperation:!1})}),f},restoreSelection(b,u){let f=me(b);if(typeof u!="string")return;let w=f.model.markers.get(u);w&&f.model.change(E=>E.setSelection(w.getRange())),f.model.change(E=>{f.model.markers.has(u)&&E.removeMarker(u)})},getSelectedText:()=>String(e.getSelection?.()??""),getSelectedHtml(){let b=e.getSelection?.();if(!b||b.rangeCount===0)return"";let u=t.createElement("div");return u.append(b.getRangeAt(0).cloneContents()),u.innerHTML},on(b,u,f){if(u==="change")return me(b).model.document.on("change:data",f);s(me(b))?.addEventListener(u,f)},off(b,u,f){if(u==="change")return me(b).model.document.off("change:data",f);s(me(b))?.removeEventListener(u,f)},fire(b,u,f){s(me(b))?.dispatchEvent(new CustomEvent(u,{detail:f}))},addContextMenu(b,u){yo(s(me(b)),u)},waitReady(b){return new Promise((u,f)=>{let w=Date.now(),E=()=>{let C=v.getInstance();if(C)return u(C);if(Date.now()-w>b)return f(new Error("Timeout aguardando CKEditor 5"));setTimeout(E,100)};E()})},somenteLeitura:b=>c(i(me(b))),aoRecusarEscrita(b){o.fn=b},recusarEscrita(){o.fn?.()}};return v}function jo(e){return e.document.querySelector(".ck-editor__editable")?5:e.CKEDITOR?.instances?4:0}function Jt(e){let o=null,t={},r=()=>{if(o)return o;let s=jo(e);return s===5?o=Kt(e,t):s===4&&(o=Wt(e,t)),o},n=()=>{let s=r();if(!s)throw new Error("Editor ainda nao detectado (nem CK4 nem CK5)");return s},a=s=>((...d)=>n()[s](...d));return{get versao(){return r()?.versao??0},getInstance:s=>r()?.getInstance(s)??null,getAllInstances:()=>r()?.getAllInstances()??[],focus:a("focus"),saveSnapshot:a("saveSnapshot"),withEdit:a("withEdit"),insertHtml:a("insertHtml"),insertText:a("insertText"),getSelectionElement:a("getSelectionElement"),getSelectionParagraph:a("getSelectionParagraph"),insertHtmlBefore:a("insertHtmlBefore"),reordenarLinhas:a("reordenarLinhas"),duplicarTabela:a("duplicarTabela"),getToolbarContainer:a("getToolbarContainer"),getBodyContainer:a("getBodyContainer"),findInBody:a("findInBody"),appendToBody:a("appendToBody"),transformBodyHtml:a("transformBodyHtml"),execCommand:a("execCommand"),applyStyle:a("applyStyle"),getData:a("getData"),setData:a("setData"),insertElement:a("insertElement"),saveSelection:a("saveSelection"),restoreSelection:a("restoreSelection"),getSelectedText:a("getSelectedText"),getSelectedHtml:a("getSelectedHtml"),on:a("on"),off:a("off"),fire:a("fire"),addContextMenu:a("addContextMenu"),somenteLeitura:a("somenteLeitura"),aoRecusarEscrita(s){t.fn=s},recusarEscrita(){t.fn?.()},waitReady(s){let d=Date.now();return new Promise((i,c)=>{let l=()=>{let m=r();if(m)return m.waitReady(Math.max(1,s-(Date.now()-d))).then(i,c);if(Date.now()-d>s)return c(new Error("Editor nao detectado (nem CK4 nem CK5)"));setTimeout(l,100)};l()})}}}var Xt="data-base";function Zt(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function Yt(e,o){let t=Zt(e,o);return!(t===!1||t===0||t==="")}function er(e,o){let t=Zt(e,o);return t===!0||t===1||t==="1"}function or(e=localStorage){try{return e.getItem("configBasePro")}catch{return null}}function tr(e,o=localStorage){return Yt(or(o),e)}function rr(e,o=localStorage){return er(or(o),e)}function Eo(e){e.style.display="",e.ownerDocument.defaultView?.getComputedStyle?.(e)?.display==="none"&&(e.style.display="block")}function ko(e){e.style.display="none"}var nr=e=>(e?.nodeType===1?e:e?.parentElement??null)?.closest("p")??null;function ar(e){let o=()=>e.adaptador.versao===5,t=(r,n)=>{let a=r.editing.view.domConverter.mapDomToView(n);return a?r.editing.mapper.toModelElement(a):null};return{selecionados(r){let n=()=>{let v=e.adaptador.getSelectionParagraph(r);return v?[v]:[]};if(o()){let v=r,u=[...v.model.document.selection.getSelectedBlocks()].map(f=>{let w=v.editing.mapper.toViewElement(f);return w?v.editing.view.domConverter.mapViewToDom(w):null}).filter(f=>!!f&&f.tagName==="P");return u.length?u:n()}let s=e.adaptador.getBodyContainer(r)?.ownerDocument?.getSelection?.();if(!s||s.rangeCount===0||!s.anchorNode)return n();let d=nr(s.anchorNode),i=nr(s.focusNode);if(!d&&!i||(d=d??i,i=i??d,!d||!i))return n();if(d===i)return[d];let c=d,l=i;d.compareDocumentPosition(i)&2&&(c=i,l=d);let m=[],x=c;for(let v=0;x&&v<5e3&&(x.tagName.toLowerCase()==="p"&&m.push(x),x!==l);v+=1)x=x.nextElementSibling;return m.length?m:[c]},classeDeEstilo(r,n){return o()?t(r,n)?.getAttribute("estilo")??"":n.getAttribute("class")??""},definirClasse(r,n,a){if(o()){let s=r,d=t(s,n);d&&s.model.change(i=>i.setAttribute("estilo",a,d)),e.win.SeiProGhs?.setEstilos(n,{"text-align":null},r);return}n.removeAttribute("style"),n.setAttribute("class",a)},definirTextAlign(r,n,a){if(o()){e.win.SeiProGhs?.setEstilos(n,{"text-align":a},r);return}n.removeAttribute("style"),n.style.textAlign=a}}}var Ei=[{left:"Texto_Alinhado_Esquerda",center:"Texto_Centralizado",right:"Texto_Alinhado_Direita",justify:"Texto_Justificado"},{left:"Tabela_Texto_Alinhado_Esquerda",center:"Tabela_Texto_Centralizado",right:"Tabela_Texto_Alinhado_Direita",justify:"Tabela_Texto_Justificado"},{left:"Texto_Alinhado_Esquerda_Maiusc",center:"Texto_Centralizado_Maiusculas",right:"Texto_Alinhado_Direita_Maiusc",justify:"Texto_Justificado_Maiusculas"}];function ki(e,o){let t=Ei.find(r=>Object.values(r).includes(e));return t?t[o]:null}function wi(e,o){let t=e?.closest(".cke_top")?.querySelector(".divAlignText");if(t)return t;for(let r=e?.parentElement??null;r;r=r.parentElement){let n=r.querySelector(".divAlignText");if(n)return n}return o.querySelector(".divAlignText")}var ir={id:"align",globais(e){let o=ar(e);return{setAlignText(t,r){let n=e.adaptador.getInstance(t);if(!n||e.adaptador.somenteLeitura(n))return;let a=o.selecionados(n);a.length&&e.adaptador.withEdit(n,()=>{for(let s of a){let d=ki(o.classeDeEstilo(n,s),r);d?o.definirClasse(n,s,d):o.definirTextAlign(n,s,r)}})},openAlignText(t){if(!t)return;let r=wi(t,e.doc);t.classList.contains("cke_button_on")?(t.classList.replace("cke_button_on","cke_button_off"),r&&ko(r)):(t.classList.remove("cke_button_off"),t.classList.add("cke_button_on"),r&&Eo(r))},closeAlignText(){for(let t of e.doc.querySelectorAll(".getAlignButtom"))t.classList.remove("cke_button_on"),t.classList.add("cke_button_off");for(let t of e.doc.querySelectorAll(".divAlignText"))t.style.display="none"}}}};var Qo=["contenteditable","spellcheck","data-editor","data-processed","data-complete","data-hveid"],Uo=["data-cke-saved-","data-sfc-","data-copy-service"],Vo=["cke_","dark-mode-"],lr=["contenteditable"],Ci=/<[^>]*\s(on[a-z]+\s*=|(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)\s*=\s*["']?[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html))/i,Ai=/^[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html)/i,Si=/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,Go=(e,o)=>!!e&&e.indexOf(o)!==-1;function wo(e,o,t){let r=n=>{let a=(n&255).toString(16);return a.length===1?`0${a}`:a};return`#${r(e)}${r(o)}${r(t)}`}function cr(e,o=wo){return e&&e.replace(/rgba?\(\s*(\d+)(?:\s*,\s*|\s+)(\d+)(?:\s*,\s*|\s+)(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/gi,(t,r,n,a,s,d)=>{let i=Number.parseInt(r,10),c=Number.parseInt(n,10),l=Number.parseInt(a,10),m=s?Number.parseFloat(s)/(d?100:1):1;if(Number.isNaN(m)||m>=1)return o(i,c,l);if(m<=0)return"transparent";let x=v=>Math.round(m*v+(1-m)*255);return o(x(i),x(c),x(l))})}function Wo(e,o){return/rgba?\(|cke_protected|data-cke-saved|data-sfc|data-copy-service|data-hveid|dark-mode-|\sspellcheck|\bcke_/i.test(e)||Ci.test(e)?!0:!Go(o,"contenteditable")&&/\scontenteditable/i.test(e)}function dr(e,o){for(let t of Array.from(e.childNodes))t.nodeType===8?/cke_protected/.test(t.nodeValue??"")&&o.push(t):t.nodeType===1&&dr(t,o)}function ur(e,o,t=wo){let r=[];dr(e,r);for(let a of r)a.parentNode?.removeChild(a);let n=e.querySelectorAll("*");for(let a=0;a<n.length;a++){let s=n[a];for(let i of Qo)Go(o,i)||s.hasAttribute(i)&&s.removeAttribute(i);for(let i of Array.from(s.attributes)){let c=i.name;if(/^on/i.test(c)||Si.test(c)&&Ai.test(i.value||"")){s.removeAttribute(c);continue}for(let l of Uo)if(c.indexOf(l)===0){s.removeAttribute(c);break}}if(s.classList?.length){for(let i of Array.from(s.classList))for(let c of Vo)if(i.indexOf(c)===0){s.classList.remove(i);break}s.classList.length||s.removeAttribute("class")}let d=s.getAttribute("style");d&&/rgba?\(/i.test(d)&&s.setAttribute("style",cr(d,t))}return e}function Pi(e,o,t,r=wo){if(typeof e!="string"||e===""||!Wo(e,o))return e;let n=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return ur(n.body,o,r),n.body.innerHTML}var so=e=>e,Ti='.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';function sr(e){let o=e.adaptador,t=e.win,r=()=>e.doc.defaultView?.DOMParser??globalThis.DOMParser,n=(u,f,w)=>typeof t.rgbToHex=="function"?t.rgbToHex(u,f,w):wo(u,f,w),a=()=>lr,s=(u,f)=>Pi(u,f,r(),n),d=u=>cr(u,n),i=(u,f)=>ur(u,f,n);function c(u){let f=u||o.getInstance();if(!f)return!1;let w=o.getData(f),E=s(w,a());return E===w?!1:(o.setData(f,E),typeof t.enableButtonSavePro=="function"&&t.enableButtonSavePro(),!0)}function l(u){let f=so(u);if(!f._limpezaProEmAndamento){f._limpezaProEmAndamento=!0;try{o.transformBodyHtml(u,w=>s(w,a()))}catch{}setTimeout(()=>{f._limpezaProEmAndamento=!1},0)}}function m(u){let f=so(u).dataProcessor;if(!f?.htmlFilter||typeof f.htmlFilter.addRules!="function")return!1;let w=a();return f.htmlFilter.addRules({elements:{$:E=>{let C=E.attributes;if(C){for(let k in C)if(!(!Object.hasOwn(C,k)||Go(w,k))){if(Qo.indexOf(k)!==-1){delete C[k];continue}for(let T of Uo)if(T!=="data-cke-saved-"&&k.indexOf(T)===0){delete C[k];break}}if(typeof C.class=="string"){let k=C.class.split(/\s+/).filter(T=>{if(!T)return!1;for(let N of Vo)if(T.indexOf(N)===0)return!1;return!0});k.length?C.class=k.join(" "):delete C.class}typeof C.style=="string"&&/rgba?\(/i.test(C.style)&&(C.style=d(C.style))}}}},{applyToAll:!0}),!0}function x(u){let f=so(u).data;if(!f||typeof f.on!="function")return!1;let w=a();return f.on("get",(E,C)=>{C?.[0]?.seiProInterno||typeof E.return=="string"&&(E.return=s(E.return,w))},{priority:"low"}),!0}function v(u){let f=so(u);f._limpezaProSalvarHook||(f._limpezaProSalvarHook=!0,e.doc.addEventListener("mousedown",w=>{let E=w.target,C=!1;try{C=!!E?.closest?.(Ti)}catch{C=!1}C&&l(u)}))}function b(u){if(!u)return;let f=so(u);if(f._limpezaProRegistrada||(f._limpezaProRegistrada=!0,f.model&&x(u)))return;if(!f.model&&m(u)){o.on(u,"paste",E=>{let C=E;C?.data&&typeof C.data.dataValue=="string"&&(C.data.dataValue=s(C.data.dataValue,a()))});return}o.on(u,"paste",E=>{let C=E;if(C?.data&&typeof C.data.dataValue=="string"){C.data.dataValue=s(C.data.dataValue,a());return}setTimeout(()=>l(u),0)}),v(u);let w=!1;o.on(u,"change",()=>{f._limpezaProEmAndamento||w||(w=!0,setTimeout(()=>{w=!1;let E=o.getData(u);typeof E=="string"&&Wo(E,a())&&l(u)},400))})}return{limparHtmlPro:s,rgbParaHexPro:d,limparRaizPro:i,limparEditorPro:c,registrarLimpezaAutomaticaPro:b}}var pr={id:"auto-cleanup",globais(e){let o=sr(e);return{ATRIBUTOS_LIXO_PRO:Qo,PREFIXOS_ATRIBUTO_LIXO_PRO:Uo,PREFIXOS_CLASSE_LIXO_PRO:Vo,ATRIBUTOS_PRESERVADOS_CK4_PRO:lr,precisaLimparEditorPro:Wo,rgbParaHexPro:o.rgbParaHexPro,limparRaizEditorPro:o.limparRaizPro,limparHtmlEditorPro:o.limparHtmlPro,limparEditorPro:o.limparEditorPro,registrarLimpezaAutomaticaPro:o.registrarLimpezaAutomaticaPro}},iniciar(e){if(e.adaptador.versao===5)try{sr(e).registrarLimpezaAutomaticaPro(e.adaptador.getInstance())}catch{}}};function g(e,o={},...t){let r=document.createElement(e);for(let[n,a]of Object.entries(o))a===void 0||a===!1||(typeof a=="function"?r.addEventListener(n.replace(/^on/,""),a):a===!0?r.setAttribute(n,""):n==="class"?r.className=a:n==="value"&&e==="textarea"?r.value=a:r.setAttribute(n,a));for(let n of t)n!=null&&n!==!1&&r.append(n);return r}var Me={fill:"currentColor",stroke:"none"},mr="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",gr={estrela:[["path",{d:mr}]],estrelaCheia:[["path",{d:mr,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Me}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Me}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Me}],["circle",{cx:"12",cy:"12",r:"1.4",...Me}],["circle",{cx:"19",cy:"12",r:"1.4",...Me}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Me}],["circle",{cx:"15",cy:"6",r:"1.3",...Me}],["circle",{cx:"9",cy:"12",r:"1.3",...Me}],["circle",{cx:"15",cy:"12",r:"1.3",...Me}],["circle",{cx:"9",cy:"18",r:"1.3",...Me}],["circle",{cx:"15",cy:"18",r:"1.3",...Me}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},rd=Object.keys(gr);function be(e,o=18,t=document){let r="http://www.w3.org/2000/svg",n=t.createElementNS(r,"svg"),a={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,d]of Object.entries(a))n.setAttribute(s,d);for(let[s,d]of gr[e]){let i=t.createElementNS(r,s);for(let[c,l]of Object.entries(d))i.setAttribute(c,l);n.append(i)}return n}function Mi(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}function fr(e){let o=[...e.querySelectorAll("dialog[open]")],t=!0;return o.filter(a=>{try{return a.matches(":modal")}catch{return t=!1,!1}}).at(-1)??(t?void 0:o.at(-1))??e.body??e.documentElement}function br(e,o,t,r,n){let a=e.body??e.documentElement;for(let m of[a,...e.querySelectorAll("dialog")])for(let x of[...m.children])x.classList.contains("spro-aviso")&&x.remove();let s=g("div",{class:"spro-aviso",role:"status"},be("check",16),g("span",{},o),...Mi(t).map(m=>g("button",{type:"button",onclick:()=>{s.remove(),m.fazer()}},m.rotulo)));s.setAttribute("popover","manual");let d=()=>{try{s.showPopover?.()}catch{}},i=Date.now()+r,c=()=>{let m=fr(e);m.append(s),d(),m.localName==="dialog"&&m.addEventListener("close",()=>{if(!(!l||!m.contains(s))){if(n&&fr(e).localName!=="dialog"&&n(o,t,Math.max(0,i-Date.now()))){l=!1,s.remove();return}c()}},{once:!0})},l=!0;return c(),setTimeout(()=>{l=!1,s.remove()},r),s}var Ii=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function Co(e={}){return({titulo:o,conteudo:t,icone:r,largura:n,aoFechar:a})=>{let s=g("dialog",{class:"spro-dialogo","aria-label":o});n&&(s.style.width=`min(${n}px, calc(100vw - 24px))`);let d=()=>{s.open&&s.close()};return s.append(g("header",{},r?g("span",{class:"spro-dialogo-icone","aria-hidden":"true"},be(r,18)):null,g("h2",{},o),g("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:d},be("fechar",16))),g("div",{class:"spro-dialogo-corpo"},t)),s.addEventListener("close",()=>{s.remove(),e.aoFechar?.(),a?.()}),document.body.append(s),e.aoAbrir?.(),s.showModal(),s.querySelector(Ii)?.focus({preventScroll:!0}),{fechar:d}}}function hr(e){return(o,t="Confirmar",r="Cancelar")=>new Promise(n=>{let a=!1,s=null,d=g("div",{},g("p",{},o),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>s?.fechar()},r),g("button",{type:"button",class:"spro-botao perigo",onclick:()=>{a=!0,s?.fechar()}},t)));s=e({titulo:"Confirmar",icone:"alerta",conteudo:d,aoFechar:()=>n(a)})})}function vr(e){let o=Co();return(t,r)=>(Jo(t,e),Ko(t),o(r))}function Ko(e){let o=e.documentElement.getAttribute("data-spro-tema")==="escuro";try{o||=!!e.defaultView?.localStorage?.getItem("darkModePro")}catch{}e.documentElement.setAttribute("data-tema",o?"escuro":"claro")}function Jo(e,o){if(e.querySelector('style[data-seipro-editor="base"]'))return;let t=e.createElement("style");t.setAttribute("data-seipro-editor","base"),t.textContent=o,(e.head??e.documentElement).append(t)}var Xo="";function Zo(e){Xo=e}var te=(e,o)=>vr(Xo)(e,o);function Ao(e){Jo(e,Xo),Ko(e)}function Y(e,o){Ao(e),br(e,o,void 0,7e3)}var _i=new Set(["a","\xE0","algo","algu\xE9m","algum","alguma","algumas","alguns","ao","aos","aquela","aquelas","aquele","aqueles","aquilo","as","\xE0s","cada","certa","certas","certo","certos","com","comigo","como","conosco","consigo","contigo","convosco","cuja","cujas","cujo","cujos","da","das","de","dessa","dessas","desse","desses","desta","destas","do","dos","dum","duma","dumas","duns","e","\xE9","ela","elas","ele","eles","em","entre","essa","essas","esse","esses","esta","estas","este","estes","eu","isso","isto","la","las","lhe","lhes","lo","los","me","mesma","mesmas","mesmo","mesmos","meu","meus","mim","minha","minhas","muita","muitas","muito","muitos","na","nada","n\xE3o","nas","nenhum","nenhuma","nenhumas","nenhuns","ningu\xE9m","no","nos","n\xF3s","nossa","nossas","nosso","nossos","num","numa","numas","nuns","o","onde","os","ou","outra","outras","outrem","outro","outros","para","pela","pelas","pelo","por","pouca","poucas","pouco","poucos","quais","quaisquer","qual","qualquer","quando","quanta","quantas","quanto","quantos","que","quem","s\xE3o","se","seja","sem","seu","seus","si","sob","sobre","sua","suas","tanta","tantas","tanto","tantos","te","teu","teus","ti","toda","todas","todo","todos","tu","tua","tuas","tudo","um","uma","umas","uns","v\xE1ria","v\xE1rias","v\xE1rio","v\xE1rios","voc\xEA","voc\xEAs","vos","v\xF3s","vossa","vossas","vosso","vossos"," "," "," ","","0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"]),xr=new Map([["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1e3]]);function Li(e){let o=0,t=e.split("");return t.forEach((r,n)=>{let a=xr.get(r),s=xr.get(t[n+1]);o+=a<s?-a:a}),o}function Qe(e){return!e||typeof e!="string"||e.trim()===""?"":e.includes(" ")?e.split(" ").map((o,t)=>o===""?o:_i.has(o.toLowerCase())&&t!==0?o.toLowerCase():Li(o)>0?o.toUpperCase():o[0].toUpperCase()+o.substring(1).toLowerCase()).join(" "):e[0].toUpperCase()+e.substring(1).toLowerCase()}function ne(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var yr={id:"cap-letter",globais:e=>({convertFirstLetter(o){let t=e.adaptador.getInstance(o);if(!t)return;let r=e.adaptador.getSelectedText(t);if(!r||r.trim()===""){Y(e.doc,"Selecione um texto para converter");return}e.adaptador.insertHtml(t,ne(Qe(r)))}})};var Er="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function Re(e){let o=new Uint32Array(Math.max(0,e));crypto.getRandomValues(o);let t="";for(let r of o)t+=Er[r%Er.length];return t}var Ri=()=>`<span class="ancoraSei checkboxSEI" data-id="${Re(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`,kr={id:"checkbox",globais:e=>({getInsertCheckboxButtom(o){let t=e.adaptador.getInstance(o);t&&e.adaptador.withEdit(t,()=>e.adaptador.insertHtml(t,Ri()))}})};function re(...e){return g("div",{class:"spro-form"},...e)}function le(e,...o){return g("div",{class:e==="auto"?"spro-grade":`spro-grade ${e}`},...o)}function ce(...e){return g("p",{class:"spro-dica"},...e)}var Di=new Set(["text","number","date","url","search","password","email","tel","file",""]);function Ni(e){if(e.nodeType!==1)return e;let o=e,t=o.tagName;return t==="SELECT"?(o.classList.add("spro-campo"),o.hasAttribute("multiple")?o:g("div",{class:"spro-seletor"},o)):((t==="TEXTAREA"||t==="INPUT"&&Di.has(o.getAttribute("type")??""))&&o.classList.add("spro-campo"),o)}function V(e,o,...t){let r=[e??""];o.opcional&&r.push(" ",g("span",{class:"spro-opcional"},"(opcional)"));let n=e?g(o.para?"label":"div",{class:"spro-rotulo",...o.para?{for:o.para}:{}},g("span",{},...r),o.valor!==void 0?g("span",{class:"spro-valor",...o.para?{"data-valor-de":o.para}:{}},o.valor):null):null;return g("div",{class:o.largo?"spro-grupo spro-largo":"spro-grupo"},n,...t.map(Ni),o.dica?g("p",{class:"spro-dica"},o.dica):null)}function Ue(e,o,t){let r=e.querySelector(`[data-valor-de="${o}"]`);r&&(r.textContent=t)}function ot(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo spro-prefixo"},g("span",{},o),e)}function lo(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo"},e,g("span",{},o))}function Yo(e){let o=Number(e.getAttribute("min")??0),t=Number(e.getAttribute("max")??100),r=t>o?(Number(e.value)-o)/(t-o)*100:0;e.style.setProperty("--p",`${Math.min(100,Math.max(0,r))}%`)}function co(e){let o=g("input",{type:"range",class:"spro-intervalo",id:e.id,min:String(e.min),max:String(e.max),step:String(e.step),...e.value!==void 0?{value:String(e.value)}:{}});return Yo(o),o.addEventListener("input",()=>Yo(o)),o}function fe(e,o,t="checkbox"){return g("label",{class:"spro-caixa"},g("input",{type:t,...e}),g("span",{},o))}function et(e){let o=e.parentElement?.querySelector(".spro-cor-hex");o&&(o.textContent=e.value)}function uo(e){let o=g("input",{type:"color",...e}),t=g("label",{class:"spro-cor"},o,g("span",{class:"spro-cor-hex"},e.value));return o.addEventListener("input",()=>et(o)),o.addEventListener("change",()=>et(o)),t}function Ve(e){for(let o of e.querySelectorAll("input.spro-intervalo"))Yo(o);for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))et(o)}function De(e,o,t={}){let r=g("button",{type:"button",class:"spro-botao-texto",...t.id?{id:t.id}:{},...t.expansivel?{"aria-expanded":"false"}:{}},e,t.expansivel?be("chevron",14):null);return r.addEventListener("click",()=>{t.expansivel&&r.setAttribute("aria-expanded",String(r.getAttribute("aria-expanded")!=="true")),o()}),r}function tt(e,...o){return g("div",{class:"spro-painel",...e},...o)}function $e(e,o={}){return g("div",{class:o.xadrez?"spro-previa xadrez":"spro-previa",...o.vazio?{"data-vazio":o.vazio}:{},...e})}function Ce(e,o,t,r){let n=new Map,a=new Map,s=i=>{for(let[c]of o){let l=c===i;n.get(c)?.setAttribute("aria-selected",String(l)),n.get(c)?.setAttribute("tabindex",l?"0":"-1"),l?a.get(c)?.removeAttribute("hidden"):a.get(c)?.setAttribute("hidden","")}r?.(i)},d=g("div",{class:"spro-segmentado largo",role:"tablist"});return o.forEach(([i,c],l)=>{let m=g("button",{type:"button",role:"tab",id:`${e}Tab_${i}`,"aria-controls":`${e}Painel_${i}`,"aria-selected":"false",tabindex:"-1",onclick:()=>s(i),onkeydown:x=>{let v=x.key,b=v==="ArrowRight"?1:v==="ArrowLeft"?-1:0,u=o[(l+b+o.length)%o.length]?.[0];!b||!u||(x.preventDefault(),s(u),n.get(u)?.focus())}},c);n.set(i,m),d.append(m),a.set(i,g("div",{role:"tabpanel",id:`${e}Painel_${i}`,"aria-labelledby":`${e}Tab_${i}`,hidden:""},t[i]))}),{barra:d,paineis:[...a.values()],selecionar:s}}function Fe(...e){return re(...e)}function Se(e,o,t={}){return V(e,{para:o.id||void 0,...t},o)}function wr(e){return e.nr_sei!==""?`${e.documento} (${e.nr_sei})`:e.documento}var Cr=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ar={id:"citacao",globais(e){let o=e.adaptador,t=e.win,r=i=>Y(e.doc,i),n=()=>t.dadosProcessoPro?.listDocumentos??[];function a(i,c=9e3){if(t.checkProcessoSigiloso?.()){r("N\xE3o dispon\xEDvel para processos sigilosos"),o.getInstance(i);return}if(!(c<=0)){if(t.dadosProcessoPro?.listDocumentos!==void 0){o.getInstance(i),s(i);return}setTimeout(()=>a(i,c-100),500)}}function s(i){if(t.checkProcessoSigiloso?.())return;let c=o.getInstance(i);if(!c)return;let l=n().filter(k=>k.documento!==""),m=g("input",{type:"search",id:"filtroCitacao",placeholder:"Filtrar por tipo ou n\xFAmero SEI\u2026",autocomplete:"off"}),x=g("div",{id:"listaCitacao",class:"spro-checklist",role:"group","aria-label":"Documentos do processo"}),v=l.map(k=>{let T=fe({value:k.id_protocolo,name:"citacaoDocumento"},wr(k));return T.setAttribute("data-busca",Cr(wr(k))),T});x.append(...v);let b=g("p",{class:"spro-dica",id:"resumoCitacao"}),u=()=>v.map(k=>k.querySelector("input")).filter(k=>typeof k.checked=="boolean"?k.checked:k.hasAttribute("checked")).map(k=>k.getAttribute("value")??""),f=()=>{let k=u().length;Ue(E,"filtroCitacao",`${k} ${k===1?"selecionado":"selecionados"}`);let T=Cr(m.value.trim()),N=0;for(let z of v)T===""||(z.getAttribute("data-busca")??"").includes(T)?(z.removeAttribute("hidden"),N+=1):z.setAttribute("hidden","");b.textContent=l.length===0?"O processo ainda n\xE3o tem documentos para referenciar.":N===0?"Nenhum documento corresponde ao filtro.":""};m.addEventListener("input",f),x.addEventListener("change",f);let w=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let k=u();if(!k.length){r("Selecione ao menos um documento.");return}k.forEach((T,N)=>{let z=d(T,c);z&&N<k.length-2&&o.insertText(c,", "),z&&N===k.length-2&&o.insertText(c," e ")}),C.fechar()}},"Inserir"),E=re(V("Documentos do processo",{para:"filtroCitacao",valor:"0 selecionados"},m),x,b,ce("Cada documento marcado entra no texto como refer\xEAncia, na ordem da lista, separados por v\xEDrgula e \u201Ce\u201D."),g("div",{class:"spro-dialogo-rodape"},w)),C=te(e.doc,{titulo:"Inserir refer\xEAncia de documento do processo",largura:600,conteudo:E});f(),m.focus({preventScroll:!0})}function d(i,c){let l=c??o.getInstance();if(!l)return!1;let m=n().find(w=>w.id_protocolo===i);if(!m?.documento)return!1;let x=t.textoParaHtmlPro??ne,v=m.nr_sei!==""?m.nr_sei:m.documento,b=t.getCitacaoDoc?.()??"SEI n\xBA ",u=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${x(m.id_protocolo)}" style="text-indent:0;">${x(v)}</a></span>`,f=m.nr_sei!==""||t.getConfigValue?.("citacaodoc")==="citacaodoc_4"?`${x(m.documento.trim())}&nbsp;(${b}${u})`:u;return t.htmlLinksProtocoloEditorPro&&(f=t.htmlLinksProtocoloEditorPro(f,l)),o.withEdit(l,()=>o.insertHtml(l,f)),!0}return{getCitacaoDocumento:a,getDialogCitacaoDocumento:s,insertCitacaoDocumento:d}}};var qi="Texto_Justificado_Recuo_Primeira_Linha";function Ne(e,o){if(!e)return null;let t=e.nodeType===1?e:e.parentElement;return t?.closest?t.closest(o):null}function Sr(e,o){let t=-1,r=e.childNodes;for(let n=0;n<r.length;n++)if(r[n]?.nodeType===1&&(t++,t===o))return n;return 0}var Pr=e=>(e?.textContent??"").trim();function $i(e,o,t,r){let n=Pr(e.childNodes[Sr(e,t)]),a=Pr(o.childNodes[Sr(o,t)]);return n?a?r==="desc"?a.localeCompare(n,void 0,{numeric:!0}):n.localeCompare(a,void 0,{numeric:!0}):-1:a?1:0}var Tr={id:"context-menu",globais(e){let o=e.adaptador,t=e.win,r=b=>{if(typeof t.hasSelection=="function")try{return!!t.hasSelection(b)}catch{}return o.getSelectedText(b).length>0},n=b=>o.somenteLeitura(b)?(o.recusarEscrita(),!0):!1;function a(b){typeof t.openDialogSyleTable=="function"?t.openDialogSyleTable(b):typeof t.getSyleSelectedTable=="function"&&t.getSyleSelectedTable(null)}let s=(b,u)=>Ne(u,"table")??Ne(o.getSelectionElement(b),"table");function d(b,u){let f=s(b,u);!f||n(b)||o.duplicarTabela(b,f,`<p class="${qi}"><br></p>`)}function i(b,u,f){let w=Ne(u,"td,th")??Ne(o.getSelectionElement(b),"td,th"),E=Ne(u,"table")??Ne(o.getSelectionElement(b),"table");if(!w||!E||n(b))return;let C=0;for(let N=w.previousElementSibling;N;N=N.previousElementSibling)C++;let k=E.querySelector("tbody")??E,T=Array.from(k.childNodes).filter(N=>N.localName==="tr");T.sort((N,z)=>$i(N,z,C,f)),o.reordenarLinhas(b,T)}function c(b,u){if(o.versao===5){typeof t.alertaBoxPro=="function"&&t.alertaBoxPro("Info","info-circle","Bloquear Edi\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel no editor do SEI 5.");return}let f=Ne(u,"p")??o.getSelectionParagraph(b);if(!f||n(b))return;let w=f;try{let C=o.getBodyContainer(b)?.ownerDocument,k=C?.getSelection?.()??C?.defaultView?.getSelection?.()??null,T=Ne(k?.focusNode,"p");T&&(w=T)}catch{}o.withEdit(b,()=>{let E=f;for(let C=0;E&&C<5e3;C++){let k=E.getAttribute("contenteditable")==="false";if(E.setAttribute("contenteditable",k?"true":"false"),E===w)break;E=E.nextElementSibling}})}function l(b){b&&o.addContextMenu(b,u=>o.versao===5?[]:Ne(u,"p")&&r(b)?[{label:"Bloquear Edi\xE7\xE3o",action:()=>c(b,u)}]:[])}function m(b){b&&o.addContextMenu(b,u=>Ne(u,"tr")?[{label:"Adicionar Estilo",action:()=>a(b)},{label:"Duplicar Tabela",action:()=>d(b,u)},{label:"Classificar A \u2192 Z",action:()=>i(b,u,"asc")},{label:"Classificar Z \u2192 A",action:()=>i(b,u,"desc")}]:[])}function x(b){let u=b;if(!u||u.__seiProCtxIniciado)return;u.__seiProCtxIniciado=!0,m(u),typeof t.menuCopyStyle=="function"&&t.menuCopyStyle(u),l(u),(typeof t.restrictConfigValue=="function"?!!t.restrictConfigValue("ferramentasia"):!1)&&typeof t.menuPlataformAI=="function"&&t.menuPlataformAI(u),e.checkOpcao("editarimagens")&&typeof t.editImgPro=="function"&&t.editImgPro(u)}function v(){let b=(o.getAllInstances()||[]).filter(u=>u&&!u.readOnly);if(!b.length){let u=o.getInstance();u&&(b=[u])}for(let u of b)x(u)}return{menuBlockEdition:l,tableSorterPro:m,initContextMenuPro:v}}};var rt="copyStylePro",nt="cke_copyformatting_active",Mr=/^(?:#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}(?:\.\d+)?\s*(?:,\s*\d{1,3}(?:\.\d+)?\s*){2,3}\)|[a-z]{3,30})$/i,Oi="rgb(251, 251, 254)";function Hi(e){let o=e.ownerDocument.defaultView?.getComputedStyle?.(e),t=Number.parseFloat(o?.fontSize??""),r=!!e.ownerDocument.documentElement.classList.contains("dark-mode"),n=!!e.closest("sub")||!!e.closest("sup");return{fontSize:Number.isNaN(t)||t===16&&n?!1:t,color:!o?.color||o.color==="rgb(0, 0, 0)"||o.color===Oi&&r?!1:o.color,backgroundColor:!o?.backgroundColor||o.backgroundColor==="rgba(0, 0, 0, 0)"?!1:o.backgroundColor,bold:!!e.closest("strong, b"),underline:!!e.closest("u"),italic:!!e.closest("em, i"),strike:!!e.closest("s, strike, del"),subscript:!!e.closest("sub"),superscript:!!e.closest("sup")}}var Ir={id:"copy-style",globais(e){let o=e.adaptador,t=()=>e.win.sessionStorage,r=()=>{try{return JSON.parse(t().getItem(rt)??"null")}catch{return null}},n=l=>o.getSelectedHtml(l).trim()!==""||o.getSelectedText(l).trim()!=="",a=l=>!!o.getBodyContainer(l)?.classList.contains(nt),s=l=>{for(let m of e.doc.querySelectorAll(".getCopyStyleButtom"))l==="desabilitar"?m.classList.add("cke_button_disabled"):l==="habilitar"?m.classList.remove("cke_button_disabled"):(m.classList.toggle("cke_button_on",l),m.classList.toggle("cke_button_off",!l))};function d(){let l=o.getInstance();l&&o.getBodyContainer(l)?.classList.remove(nt),t().removeItem(rt),s(!1)}function i(l){let m=l??o.getInstance();if(!m)return;if(a(m)){d();return}let x=o.getSelectionElement(m);x&&(t().setItem(rt,JSON.stringify(Hi(x))),o.getBodyContainer(m)?.classList.add(nt),s(!0))}function c(){let l=o.getInstance();if(!l)return;let m=n(l),x=a(l);s(m||x?"habilitar":"desabilitar");let v=r();if(!(v&&m&&x))return;o.withEdit(l,()=>{o.execCommand(l,"removeFormat");for(let[f,w]of[[v.bold,"bold"],[v.underline,"underline"],[v.italic,"italic"],[v.strike,"strike"],[v.subscript,"subscript"],[v.superscript,"superscript"]])f===!0&&o.execCommand(l,w);let u=[];if(typeof v.backgroundColor=="string"&&Mr.test(v.backgroundColor)&&u.push(`background-color: ${v.backgroundColor}`),typeof v.fontSize=="number"&&Number.isFinite(v.fontSize)&&v.fontSize>0&&v.fontSize<400&&u.push(`font-size: ${v.fontSize}px`),typeof v.color=="string"&&Mr.test(v.color)&&u.push(`color: ${v.color}`),u.length){let f=o.getSelectedHtml(l);f!==""&&o.insertHtml(l,`<span style="${u.join("; ")}">${f}</span>`)}}),!!e.win.event?.altKey||d()}return{setCopyStyle(l){let m=o.getInstance(l);m&&i(m)},actionCopyStyle:i,getCopyStyle:r,applyCopyStyle:c,removeCopyStyle:d,menuCopyStyle(l){l&&o.addContextMenu(l,m=>o.versao===5?[]:m?.closest("p")&&n(l)?[{label:"Copiar formata\xE7\xE3o",action:()=>i(l)}]:[])}}}};var _r=[["processo","N\xFAmero do processo","com link"],["processo_texto","N\xFAmero do processo","sem link"],["autuacao","Data de autua\xE7\xE3o do processo","formato DD/MM/AAAA"],["tipo","Tipo do processo"],["especificacao","Especifica\xE7\xE3o do processo"],["assuntos","Classifica\xE7\xE3o por assuntos do processo","separados por v\xEDrgula"],["assuntos_lista","Classifica\xE7\xE3o por assuntos do processo","em formato de lista"],["interessados","Interessados do processo","separados por v\xEDrgula"],["interessados_lista","Interessados do processo","em formato de lista"],["observacoes","Observa\xE7\xF5es do processo","separadas por v\xEDrgula"],["observacoes_lista","Observa\xE7\xF5es do processo","em formato de lista"],["observacao","Observa\xE7\xE3o da unidade atual"],["acesso","N\xEDvel de acesso do processo"],["acesso_texto","N\xEDvel de acesso do processo","sem \xEDcone"],["documentos","Lista de todos os documentos do processo","separados por v\xEDrgula"],["totaldocumentos","N\xFAmero de documentos do processo"],["documentos_lista","Lista de todos os documentos do processo","em formato de lista"],["hoje","Data de hoje","formato [dia] de [m\xEAs] de [ano]"],["ano","Ano corrente","4 d\xEDgitos [YYYY]"],["qrcode","QR Code do link para acesso ao processo (SEI interno)"]],Lr=[["assunto1","Primeiro assunto do processo"],["assunto3","Terceiro assunto do processo"],["interessado1","Primeiro interessado do processo"],["interessado4","Quarto interessado do processo"],["observacao1","Primeira observa\xE7\xE3o do processo"],["observacao2","Segunda observa\xE7\xE3o do processo"],["documento1","Primeiro documento do processo"],["documento5","Quinto documento do processo"],["documento+1","Pr\xF3ximo documento do processo em rela\xE7\xE3o ao atual"],["documento+3","Terceiro documento do processo em rela\xE7\xE3o ao atual"],["documento-1","Primeiro documento do processo anterior ao atual"],["documento-6","Sexto documento do processo anterior ao atual"],["hoje+1","Amanh\xE3","formato [dia] de [m\xEAs] de [ano]"],["hoje-1","Ontem","formato [dia] de [m\xEAs] de [ano]"],["hoje+7","Data daqui a 7 dias","formato [dia] de [m\xEAs] de [ano]"],["hoje-5","Data de 5 dias atr\xE1s","formato [dia] de [m\xEAs] de [ano]"]],zi=new Set([..._r,...Lr].map(([e])=>e.replace(/[^a-zA-Z_]+/g,""))),Bi={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0"};function Fi(e){return e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,(o,t,r,n)=>t?String.fromCodePoint(Number.parseInt(t,16)):r?String.fromCodePoint(Number(r)):n&&Bi[n.toLowerCase()]||o)}var ji=/[\u0300-\u036f]/g,Qi=e=>e.normalize("NFD").replace(ji,""),Rr={id:"dados-processo",globais(e){let o=e.adaptador,t=e.win,r=c=>Y(e.doc,c),n=()=>String(t.siglaUnidadeAtual??""),a=()=>{let c=t.dadosProcessoPro?.propProcesso?.txaTagsObservacoes??[];return c.find(l=>l.unidade===n())??c.find(l=>l.unidade==="")};function s(c,l=9e3){if(t.checkProcessoSigiloso?.()){o.getInstance(c),r("N\xE3o dispon\xEDvel para processos sigilosos");return}if(l<=0)return;let m=t.dadosProcessoPro;if(m?.propProcesso!==void 0&&m.listDocumentos!==void 0&&(t.arrayDadosEditor?.().length??0)>0){d(c);return}setTimeout(()=>{if(t.dadosProcessoPro?.propProcesso===void 0){let x=t.getDadosProcessoSession?.();x&&(t.dadosProcessoPro=x)}s(c,l-100)},500)}function d(c){if(c===void 0||t.checkProcessoSigiloso?.())return;let l=o.getInstance(c);if(!l)return;try{t.setParamEditor?.(c)}catch{}let m=t.arrayDadosEditor?.()??[],x=g("select",{id:"listDados"},...m.map(([M,L])=>g("option",{value:String(L??"")},Fi(String(M??""))||"Selecione um dado\u2026"))),v=V("Dado do processo",{para:"listDados",dica:"O valor escolhido entra no documento, no ponto do cursor."},x),u=o.findInBody(l,"p").map(M=>M.textContent??"").join(" "),f=t.getHashTagsPro?.(u).length??0,w=g("div",{id:"tabReplaceTag_result",class:"spro-nota"});w.append(g("label",{},`${f} ${f===1?"campo din\xE2mico detectado":"campos din\xE2micos detectados"} no documento.`));let E=g("button",{type:"button",class:"spro-botao",onclick:()=>t.replaceDadosEditor?.(E)},"Substituir campos din\xE2micos"),C=re(ce("Troca as #hashtags j\xE1 digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),g("div",{},E),w),k=g("input",{type:"text",id:"dinNome",placeholder:"ex.: gestor ou prazo_resposta",autocomplete:"off",spellcheck:"false"}),T=g("input",{type:"text",id:"dinValor",placeholder:"Texto que substitui o campo",autocomplete:"off"}),N=g("div",{id:"tabNewDynamicField_alert",class:"spro-nota",hidden:""}),z=g("div",{id:"tabNewDynamicField_result",class:"spro-lista-campos","data-vazio":"Nenhum campo personalizado nesta unidade ainda"}),H=M=>{N.replaceChildren(g("label",{},M)),N.removeAttribute("hidden")},$=(M,L)=>{let q=g("div",{class:"spro-linha-campo","data-tag":M,"data-valor":L});return q.append(g("b",{class:"spro-hash"},`#${M}`),g("span",{class:"spro-linha-valor"},L),g("div",{class:"spro-linha-acoes"},g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Editar","aria-label":`Editar #${M}`,onclick:()=>j(q)},be("lapis",15)),g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Remover","aria-label":`Remover #${M}`,onclick:()=>B(q)},be("lixeira",15)))),q};for(let M of a()?.tags??[])z.append($(M.name,M.value));function D(){for(let G of[...x.querySelectorAll("option")])(G.textContent??"").trim().startsWith("Personalizado")&&G.remove();let M=[...z.querySelectorAll(".spro-linha-campo")].map(G=>({name:G.getAttribute("data-tag")??"",value:G.getAttribute("data-valor")??""})),L="";for(let{name:G,value:X}of M){let oe=t.textoParaHtmlPro?t.textoParaHtmlPro(X):X;x.append(g("option",{value:oe},`Personalizado (${n()}) #${G}: ${X}`)),L+=`#${G}: ${X}
`}let q=t.dadosProcessoPro?.propProcesso;for(let G of q?.txaTagsObservacoes??[])G.unidade===n()&&(G.tags=M);let F=q?.txaObservacoes?.find(G=>G.unidade===n())?.observacao;t.updateDadosProcesso?.("txaObservacoes",F!=null?L+F:L)}function B(M){M.remove(),D(),H("Campo din\xE2mico exclu\xEDdo com sucesso.")}function j(M){k.value=M.getAttribute("data-tag")??"",T.value=M.getAttribute("data-valor")??"",T.focus()}function U(){N.setAttribute("hidden","");let M=X=>t.removeAcentos?t.removeAcentos(X):Qi(X),L=k.value.trim(),q=L===""?"":M(L.split(":")[0]?.replace("#","")??"").replace(/ /g,"").toLowerCase().trim(),F=T.value.trim();if(q===""||F===""){H("Informe o nome e o valor do campo.");return}if(zi.has(q)){H("Esse nome \xE9 reservado para uso interno (veja a aba Lista de campos). Escolha outro.");return}let G=[...z.querySelectorAll(".spro-linha-campo")].find(X=>X.getAttribute("data-tag")===q);G?G.replaceWith($(q,F)):z.prepend($(q,F)),k.value="",T.value="",D(),H("Campo din\xE2mico salvo com sucesso.")}let S=g("button",{type:"button",id:"buttonNewDynamicField",class:"spro-botao",onclick:U},"Salvar campo"),y=re(ce("Crie campos pr\xF3prios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observa\xE7\xF5es da unidade."),V("Nome do campo",{para:"dinNome",dica:"Sem acentos nem espa\xE7os."},ot(k,"#")),V("Valor do campo",{para:"dinValor"},T),g("div",{},S),N,V("Campos salvos",{},z)),p=(M,L)=>V(M,{},g("div",{class:"spro-lista-campos spro-referencia"},...L.map(([q,F,G])=>g("div",{class:"spro-linha-campo"},g("b",{class:"spro-hash"},`#${q}`),g("span",{class:"spro-linha-valor"},F,G?g("em",{},` (${G})`):null))))),h=re(p("Campos dispon\xEDveis",_r),p("Campos avan\xE7ados (posi\xE7\xE3o ou data relativa)",Lr)),P=null,I=Ce("dados",[["inserir","Inserir dados"],["substituir","Substituir campos"],["personalizados","Personalizados"],["lista","Lista de campos"]],{inserir:v,substituir:C,personalizados:y,lista:h},M=>{P&&(M==="inserir"?P.removeAttribute("hidden"):P.setAttribute("hidden",""))}),A=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let M=x.value;if(!M){r("Escolha o dado a inserir.");return}i(M,l),_.fechar()}},"Inserir");P=g("div",{class:"spro-dialogo-rodape"},A);let _=te(e.doc,{titulo:"Dados do processo",largura:700,conteudo:g("div",{class:"spro-form"},I.barra,g("div",{},...I.paineis),P)});I.selecionar("inserir"),x.focus({preventScroll:!0})}function i(c,l){let m=l??o.getInstance();if(!m)return;let x=t.htmlLinksProtocoloEditorPro?t.htmlLinksProtocoloEditorPro(c,m):c;o.withEdit(m,()=>o.insertHtml(m,x))}return{getDadosEditor:s,getDialogDadosEditor:d,insertDadosEditor:i}}};var Ui=[["Afrikaans",["af-ZA"]],["Bahasa Indonesia",["id-ID"]],["Bahasa Melayu",["ms-MY"]],["Catal\xE0",["ca-ES"]],["\u010Ce\u0161tina",["cs-CZ"]],["Deutsch",["de-DE"]],["English",["en-AU","Australia"],["en-CA","Canada"],["en-IN","India"],["en-NZ","New Zealand"],["en-ZA","South Africa"],["en-GB","United Kingdom"],["en-US","United States"]],["Espa\xF1ol",["es-AR","Argentina"],["es-BO","Bolivia"],["es-CL","Chile"],["es-CO","Colombia"],["es-CR","Costa Rica"],["es-EC","Ecuador"],["es-SV","El Salvador"],["es-ES","Espa\xF1a"],["es-US","Estados Unidos"],["es-GT","Guatemala"],["es-HN","Honduras"],["es-MX","M\xE9xico"],["es-NI","Nicaragua"],["es-PA","Panam\xE1"],["es-PY","Paraguay"],["es-PE","Per\xFA"],["es-PR","Puerto Rico"],["es-DO","Rep\xFAblica Dominicana"],["es-UY","Uruguay"],["es-VE","Venezuela"]],["Euskara",["eu-ES"]],["Fran\xE7ais",["fr-FR"]],["Galego",["gl-ES"]],["Hrvatski",["hr_HR"]],["IsiZulu",["zu-ZA"]],["\xCDslenska",["is-IS"]],["Italiano",["it-IT","Italia"],["it-CH","Svizzera"]],["Magyar",["hu-HU"]],["Nederlands",["nl-NL"]],["Norsk bokm\xE5l",["nb-NO"]],["Polski",["pl-PL"]],["Portugu\xEAs",["pt-BR","Brasil"],["pt-PT","Portugal"]],["Rom\xE2n\u0103",["ro-RO"]],["Sloven\u010Dina",["sk-SK"]],["Suomi",["fi-FI"]],["Svenska",["sv-SE"]],["T\xFCrk\xE7e",["tr-TR"]],["\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",["bg-BG"]],["P\u0443\u0441\u0441\u043A\u0438\u0439",["ru-RU"]],["\u0421\u0440\u043F\u0441\u043A\u0438",["sr-RS"]],["\uD55C\uAD6D\uC5B4",["ko-KR"]],["\u4E2D\u6587",["cmn-Hans-CN","\u666E\u901A\u8BDD (\u4E2D\u56FD\u5927\u9646)"],["cmn-Hans-HK","\u666E\u901A\u8BDD (\u9999\u6E2F)"],["cmn-Hant-TW","\u4E2D\u6587 (\u53F0\u7063)"],["yue-Hant-HK","\u7CB5\u8A9E (\u9999\u6E2F)"]],["\u65E5\u672C\u8A9E",["ja-JP"]],["Lingua lat\u012Bna",["la"]]],Vi=[[" abre par\xEAnteses ","("],[" fecha par\xEAnteses ",")"],[" abre colchete ","["],[" fecha colchete ","]"],[" abre aspas ",'"'],[" fecha aspas ",'"'],[" espa\xE7o "," "],[" aspas ",'"'],[" travess\xE3o "," \u2013 "],[" tra\xE7o ","- "],[" ponto e v\xEDrgula ","; "],[" dois pontos ",": "],[" 2 pontos ",": "],[" ponto ",". "],[" v\xEDrgula ",", "]];function Dr(e){for(let[r,n]of Vi)e.includes(r)&&(e=e.replace(r,n));let o=Array.from(e.trim())[0];return(o===","||o===";"||o===":"||o==="-"||o==="."?"":" ")+e.trim()}var Gi=["nova linha","ponto final","novo par\xE1grafo"],at=class{constructor(o,t,r,n,a){this._langs=o;this.amb=r;this.A=n;this.editor=a;this.iniciarServico(),t!==void 0&&this.setDialectByCulture(t)}_currentCulture={val:"pt-BR",langVal:19};_recognizing=!1;_recognition=null;_start_timestamp=0;isUnlockedService(){return"webkitSpeechRecognition"in this.amb.win||"SpeechRecognition"in this.amb.win}iniciarServico(){if(!this.isUnlockedService())return;let o=this.amb.win,t=o.webkitSpeechRecognition??o.SpeechRecognition;if(!t)return;let r=new t;r.continuous=!0,r.interimResults=!1,r.onstart=()=>this.onStart(),r.onerror=()=>this.onError(),r.onend=()=>this.onEnd(),r.onresult=n=>this.onResult(n),r.onspeechstart=()=>{},r.onspeechend=()=>this.updateIcons(),this._recognition=r}updateIcons(){let{doc:o,base:t}=this.amb,r=this._recognizing,n=r?`url('${t}icons/editor/webspeech-enable.gif')`:`url('${t}icons/editor/webspeech.png')`;for(let a of o.querySelectorAll(".cke_button__ditado_icon"))a.style.setProperty("background",n);for(let a of o.querySelectorAll(".getDitadoButton"))a.classList.add(r?"cke_button_on":"cke_button_off"),a.classList.remove(r?"cke_button_off":"cke_button_on")}onStart(){this._recognizing=!0,this.updateIcons()}onError(){this.updateIcons()}onEnd(){this._recognizing=!1,this.updateIcons()}ed(){return this.editor??=this.A.getInstance(),this.editor}onResult(o){let t=this.ed();if(typeof o.results>"u"){this._recognizing=!1,this._recognition&&(this._recognition.onend=null,this._recognition.stop()),this.updateIcons();return}if(t)for(let r=o.resultIndex;r<o.results.length;++r){let n=o.results[r];n?.isFinal&&this.inserirTranscricao(t,` ${n[0]?.transcript??""} `)}}escrever(o,t){this.A.insertText(o,t)}comando(o,t){if(this.A.somenteLeitura(o)){this.A.recusarEscrita();return}this.A.execCommand(o,t)}inserirTranscricao(o,t){let r=Gi.filter(a=>t.includes(` ${a} `));if(r.length){let a=r[r.length-1],s=t.trim().split(a).filter(d=>d);if(!s.length){this.comando(o,"enter");return}s.forEach((d,i)=>{if(d.trim()==="")return;let c=i<s.length-1?".":"";this.escrever(o,Dr(d)+c),c!==""&&this.comando(o,"enter")});return}let n=t.trim().toLocaleLowerCase();n==="desfazer"?this.comando(o,"undo"):n==="refazer"?this.comando(o,"redo"):this.escrever(o,Dr(t))}toogleSpeech(){if(!this._recognition){this.amb.avisarIndisponivel();return}if(this._recognizing)this._recognition.stop();else{this._recognition.lang=this._currentCulture.val;try{this._recognition.start()}catch{}this._start_timestamp=Date.now()}}setDialectByCulture(o){for(let t=0;t<this._langs.length;t++){let r=this._langs[t];for(let n=1;n<r.length;n++){let a=r[n][0];if(a.toLowerCase()===o.toLowerCase())return this._currentCulture={val:a,langVal:t},this._currentCulture}}return this._currentCulture}setDialectByLanguage(o){let t=this._langs[o]?.[1]?.[0];t&&this.setDialectByCulture(t)}getLanguages(){return this._langs.map((o,t)=>[o[0],t])}getCultures(o=this._currentCulture.langVal){let t=this._langs[o];return t?t.slice(1).map(r=>[r[0]]):[]}nomeDaCultura(o,t){return this._langs[o]?.slice(1).find(a=>a[0]===t)?.[1]??""}},Nr={id:"ditado",globais(e){let o=e.adaptador,t=e.win,r={win:e.win,doc:e.doc,base:e.base,avisarIndisponivel(){let d="Seu navegador n\xE3o suporta reconhecimento de voz (webkitSpeechRecognition).";typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Ditado indispon\xEDvel","exclamation-triangle",d):Y(e.doc,d)}};function n(d){if(!d)return null;let i=d;if(i.ckWebSpeech===void 0||i.ckWebSpeech===null){i.ckWebSpeech=new at(Ui,"pt-BR",r,o,d);try{o.addContextMenu(d,()=>o.versao===5?[]:e.checkOpcao("ditado")?[{label:"Ditado",action:()=>i.ckWebSpeech?.toogleSpeech()}]:[])}catch{}try{let c=o.getBodyContainer(d);c&&!c.__seiProDitadoKey&&(c.__seiProDitadoKey=!0,c.addEventListener("keydown",l=>{let m=l;m.ctrlKey&&m.shiftKey&&(m.code==="Space"||m.key===" "||m.keyCode===32)&&(m.preventDefault(),i.ckWebSpeech?.toogleSpeech())}))}catch{}}return i.ckWebSpeech??null}function a(d){let i=d._currentCulture,c=b=>{for(;b.firstChild;)b.removeChild(b.firstChild)},l=g("select",{id:"wslanguages"},...d.getLanguages().map(([b,u])=>g("option",{value:String(u),selected:u===i.langVal},b))),m=g("select",{id:"wscultures"}),x=(b,u)=>{c(m);for(let[f]of d.getCultures(b)){let w=d.nomeDaCultura(b,f);m.append(g("option",{value:f,selected:f===u},w?`${f} \u2013 ${w}`:f))}};x(i.langVal,i.val),l.addEventListener("change",()=>{let b=Number.parseInt(l.value,10);Number.isNaN(b)||x(b,d.getCultures(b)[0]?.[0]??"")});let v=te(e.doc,{titulo:"Configura\xE7\xF5es do Ditado",largura:460,conteudo:re(le("duas",V("Idioma",{para:"wslanguages"},l),V("Cultura",{para:"wscultures"},m)),ce("Atalho: ",g("strong",{},"Ctrl + Shift + Espa\xE7o")," liga/desliga o ditado."),ce("Comandos de voz: \u201Cnova linha\u201D, \u201Cnovo par\xE1grafo\u201D e \u201Cponto final\u201D quebram a linha; \u201Cv\xEDrgula\u201D, \u201Cponto\u201D, \u201Cdois pontos\u201D, \u201Cponto e v\xEDrgula\u201D, \u201Cabre/fecha par\xEAnteses\u201D e \u201Cabre/fecha aspas\u201D inserem a pontua\xE7\xE3o; \u201Cdesfazer\u201D e \u201Crefazer\u201D voltam e refazem."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",id:"dialogDitadoOk",class:"spro-botao primario",onclick:()=>{let b=m.value;b&&d.setDialectByCulture(b),v.fechar()}},"OK")))})}function s(){}return{instanceDitadoPro(d){n(d||o.getInstance())},getBoxDitado(d){let i=[...e.doc.querySelectorAll(".getDitadoButton")],c=i.some(m=>m.classList.contains("cke_button_off"));for(let m of i)m.classList.add(c?"cke_button_on":"cke_button_off"),m.classList.remove(c?"cke_button_off":"cke_button_on");let l=o.getInstance(d);l&&n(l)?.toogleSpeech()},getBoxCtrDitado(d){if(typeof t.setParamEditor=="function")try{t.setParamEditor(d)}catch{}let i=o.getInstance(d);if(!i)return;let c=n(i);c&&a(c)},getDialogDitado(){e.checkOpcao("revisaotexto")&&void 0},initDitadoPro:s}}};var Br=40,Wi=2,qr=60,it=30,Ki=1e4;function po(e){let o=String(e??"");try{o=o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{}return o.toLowerCase()}function st(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Ji=/[\s\u00a0([{"'\u201c\u2018\u00ab]/;function $r(e,o=["#","@"]){let t=String(e??""),r=null;for(let n of o){let a=t.lastIndexOf(n);if(a<0||a>0&&!Ji.test(t.charAt(a-1)))continue;let s=t.slice(a+1);/[\r\n]/.test(s)||/^[\s\u00a0]/.test(s)||s.length>Br||(!r||a>r.inicio)&&(r={marcador:n,consulta:s.replace(/\u00a0/g," "),inicio:a})}return r}function Or(e){return typeof e=="string"&&!/^[\s\u00a0]/.test(e)&&!/[\r\n]/.test(e)&&e.length<=Br}var Hr=new WeakMap;function zr(e,o={}){let t=Hr.get(e);if(t)return t;let r=Xi(e,o);return Hr.set(e,r),r}function Xi(e,o){let t=e.adaptador,r=e.doc,n=e.win,a=o.tempoLimiteUnidadesMs??Ki,s=()=>{try{return!!e.verifyOpcao("escrivainterativa")}catch{return!1}},d=A=>Ee(r,String(A??"")).map(_=>_.textContent??"").join("").replace(/\s+/g," ").trim();function i(){let A=[],_=(M,L,q)=>{if(!M||!L)return;let F=d(M);F&&A.push({rotulo:F,html:String(L),tipo:q,chave:po(F)})};try{if(typeof n.arrayDadosEditor=="function")for(let M of n.arrayDadosEditor()??[])M&&_(M[0],M[1],"dado")}catch(M){console.warn("[SEIPro] escrita interativa: dados do processo",M?.message)}try{let M=n.dadosProcessoPro?.listDocumentos??[],L=typeof n.getCitacaoDoc=="function"?n.getCitacaoDoc():"",q=typeof n.getConfigValue=="function"&&n.getConfigValue("citacaodoc")==="citacaodoc_4",F=G=>typeof n.textoParaHtmlPro=="function"?n.textoParaHtmlPro(String(G??"")):st(G);for(let G of M){if(!G?.documento)continue;let X=(G.nr_sei??"")!=="",oe=X?G.nr_sei:G.documento,ie=X?`${G.documento} (${G.nr_sei})`:G.documento,Z=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${F(G.id_protocolo)}" style="text-indent:0;">${F(oe)}</a></span>`,pe=X||q?`${F(String(G.documento).trim())}&nbsp;(${L}${Z})`:Z;_(F(ie),pe,"documento")}}catch(M){console.warn("[SEIPro] escrita interativa: documentos",M?.message)}return A}let c={marcador:"#",buscar(A){let _=po(A),M=i(),L=_?M.filter(q=>q.chave.indexOf(_)!==-1):M;return _&&L.sort((q,F)=>(q.chave.indexOf(_)===0?0:1)-(F.chave.indexOf(_)===0?0:1)),L.slice(0,qr).map((q,F)=>({id:`#seipro${F}`,text:q.rotulo,seiPro:"campo",tipo:q.tipo,rotulo:q.rotulo,html:q.html}))}},l={},m=!1;function x(A){let _=po(A),M=l[_];return M?Promise.resolve(M):new Promise(L=>{if(typeof n.getInteressadosProcesso!="function")return L([]);let q=!1,F=G=>{q||(q=!0,L(Array.isArray(G)?G:[]))};setTimeout(()=>F([]),a);try{n.getInteressadosProcesso(A,F)}catch{F([])}}).then(L=>(L.length&&(l[_]=L),L))}let b={"#":c,"@":{marcador:"@",buscar(A){if(A===""&&n.linkPesquisaInteressado===void 0&&!m&&typeof n.getInteressadosProcesso=="function"){m=!0;try{n.getInteressadosProcesso("",()=>{})}catch{}}if(!Or(A)||A.length<Wi||A.indexOf("@")!==-1)return Promise.resolve([]);let _=po(A);return x(A).then(M=>{let L=M.filter(q=>q?.id&&q.descricao).map(q=>{let F=String(q.descricao),G=F.indexOf(" - "),X=G>0?F.slice(0,G):F,oe=G>0?F.slice(G+3):"",ie=po(X),Z=ie===_?0:ie.indexOf(_)===0?1:ie.indexOf(_)!==-1?2:3;return{id:`@seipro${q.id}`,text:F,seiPro:"unidade",rank:Z,idUnidade:String(q.id),sigla:X,nome:oe,rotulo:F,html:`<span class="ancoraSei interessadoSeiPro" data-id="${st(q.id)}" style="text-indent:0px;">${st(F)}</span>`}});return L.sort((q,F)=>(q.rank??0)-(F.rank??0)||(q.sigla?.length??0)-(F.sigla?.length??0)),L.slice(0,it)})}}};function u(A,_){let M=b[A];if(!M||!s()||!Or(_))return Promise.resolve([]);try{return Promise.resolve(M.buscar(_))}catch{return Promise.resolve([])}}function f(A){let _=r.createElement("span");_.className=`seipro-escrita-item seipro-escrita-${A.seiPro}`;let M=r.createElement("i");M.className=`fas ${A.seiPro==="unidade"?"fa-building":A.tipo==="documento"?"fa-file-alt":"fa-hashtag"}`,_.appendChild(M);let L=r.createElement("span");if(L.className="seipro-escrita-texto",A.seiPro==="unidade"){let q=r.createElement("b");q.textContent=A.sigla??"",L.appendChild(q),A.nome&&L.appendChild(r.createTextNode(` \u2014 ${A.nome}`))}else L.textContent=A.rotulo;return L.title=A.rotulo,_.appendChild(L),_}function w(){if(r.getElementById("seipro-escrita-css"))return;let A=r.createElement("style");A.id="seipro-escrita-css",A.textContent=[".seipro-escrita-item { display: flex !important; align-items: baseline; gap: 7px; max-width: 520px; width: 100%; text-align: left; cursor: pointer; }",".seipro-escrita-item i { width: 14px; flex: none; text-align: center; opacity: .6; font-size: 11px; }",'.seipro-escrita-item i.fas { font-family: "Font Awesome 5 Pro" !important; font-weight: 900 !important; font-style: normal !important; }',".seipro-escrita-texto { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }",".ck.ck-mentions .seipro-escrita-item { padding: 6px 10px; box-sizing: border-box; }",".seipro-escrita-lista { position: fixed; z-index: 99999; min-width: 260px; max-width: 540px; max-height: 300px; overflow-y: auto; margin: 0; padding: 4px 0; list-style: none; background: #fff; border: 1px solid #c4c4c4; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.18); font: 13px/1.4 Arial, sans-serif; color: #333; }",".seipro-escrita-lista li { padding: 5px 10px; }",".seipro-escrita-lista li.ativo { background: #3875d7; color: #fff; }",".seipro-escrita-lista li.vazio { color: #888; font-style: italic; cursor: default; }","html.dark-mode .seipro-escrita-lista { background: #3d3d3d; border-color: #555; color: #fbfbfe; }"].join(`
`),(r.head||r.documentElement).appendChild(A)}function E(A){let _=A;if(!_?.plugins?.has?.("MentionUI"))return!1;let M=_.plugins.get("MentionUI");if(M._seiProEscrita)return!0;if(!M._mentionsConfigurations||typeof M._setupTextWatcher!="function"||!M._mentionsView)return console.warn("[SEIPro] escrita interativa: MentionUI sem a API esperada"),!1;w();let L=F=>G=>G?.seiPro?f(G):typeof F=="function"?F(G):G.id,q=M._mentionsConfigurations.get("@");if(q){let F=q.feedCallback;q.feedCallback=G=>{let X;try{X=F?F(G):[]}catch{X=[]}return Promise.resolve(X).then(oe=>{let ie=Array.isArray(oe)?oe:[];return u("@",G).then(Z=>ie.concat(Z))})},q.itemRenderer=L(q.itemRenderer),q.dropdownLimit=Math.max(q.dropdownLimit||_.config?.get?.("mention.dropdownLimit")||10,it+10)}else M._mentionsConfigurations.set("@",{marker:"@",feedCallback:F=>u("@",F),itemRenderer:L(null),dropdownLimit:it});return M._mentionsConfigurations.set("#",{marker:"#",feedCallback:F=>u("#",F),itemRenderer:L(null),dropdownLimit:qr}),M._setupTextWatcher([{marker:"@",minimumCharacters:0},{marker:"#",minimumCharacters:0}]),M._mentionsView.on("execute",(F,G)=>{let X=G?.item;if(!X?.seiPro)return;F.stop();let oe=_.model,ie=oe.markers.get("mention");if(!ie)return;let Z=oe.createRange(oe.createPositionAt(ie.getStart()),oe.createPositionAt(oe.document.selection.focus));M._hideUIAndRemoveMarker();let pe=typeof n.htmlLinksProtocoloEditorPro=="function"?n.htmlLinksProtocoloEditorPro(X.html,_):X.html;try{oe.change(ue=>{let ae=_.data.toModel(_.data.processor.toView(pe),"$block"),R=oe.insertContent(ae,Z),O=oe.insertContent(ue.createText(" "),R.end);ue.setSelection(O.end)})}catch(ue){console.warn("[SEIPro] escrita interativa: falha ao inserir",ue?.message)}_.editing.view.focus()},{priority:"highest"}),M._seiProEscrita=!0,!0}let C={lista:null,itens:[],indice:0,gatilho:null,editor:null,seq:0,scrollJanelaLigado:!1},k=()=>e.win.CKEDITOR;function T(A){let M=A.getSelection()?.getRanges()[0];if(!M?.collapsed)return null;M=M.clone();let L=M.startPath(),q=L.block||L.blockLimit;return q?(M.setStartAt(q,k().POSITION_AFTER_START),M.cloneContents().$.textContent):null}function N(){C.lista&&(C.lista.remove(),C.lista=null),C.itens=[],C.indice=0,C.gatilho=null,C.seq++}function z(A){try{let _=A.window.$,M=_.getSelection();if(!M?.rangeCount)return null;let L=M.getRangeAt(0).cloneRange(),q=L.getClientRects(),F=q.length?q[q.length-1]:null;(!F||!F.width&&!F.height)&&L.startContainer.nodeType===3&&L.startOffset>0&&(L.setStart(L.startContainer,L.startOffset-1),q=L.getClientRects(),F=q.length?q[q.length-1]:null),F||(F=L.startContainer.nodeType===1?L.startContainer.getBoundingClientRect():L.startContainer.parentNode.getBoundingClientRect());let G=_.frameElement?_.frameElement.getBoundingClientRect():{left:0,top:0};return{left:G.left+F.right,top:G.top+F.top,bottom:G.top+F.bottom}}catch{return null}}function H(A){if(!C.lista||!C.itens.length)return;let _=C.itens.length;C.indice=(A+_)%_;let M=C.lista.querySelectorAll("li[data-i]");Array.prototype.forEach.call(M,q=>q.classList.toggle("ativo",Number(q.getAttribute("data-i"))===C.indice));let L=M[C.indice];L?.scrollIntoView&&L.scrollIntoView({block:"nearest"})}let $=A=>A.target?.closest?.("li[data-i]")??null;function D(A,_){if(w(),!C.lista){let Z=r.createElement("ul");Z.className="seipro-escrita-lista",Z.addEventListener("mousedown",pe=>{pe.preventDefault();let ue=$(pe);ue&&j(Number(ue.getAttribute("data-i")))}),Z.addEventListener("mouseover",pe=>{let ue=$(pe);ue&&H(Number(ue.getAttribute("data-i")))}),r.body.appendChild(Z),C.lista=Z}let M=C.lista;for(;M.firstChild;)M.removeChild(M.firstChild);if(C.itens=_,C.indice=0,!_.length){let Z=r.createElement("li");Z.className="vazio",Z.textContent="Nenhum resultado encontrado",M.appendChild(Z)}_.forEach((Z,pe)=>{let ue=r.createElement("li");ue.setAttribute("data-i",String(pe)),ue.appendChild(f(Z)),M.appendChild(ue)}),H(0);let L=z(A);if(!L){N();return}let q=M.offsetHeight||0,F=M.offsetWidth||0,G=e.win.innerHeight||Number.POSITIVE_INFINITY,X=e.win.innerWidth||Number.POSITIVE_INFINITY,oe=L.bottom+4+q>G&&L.top-4-q>0?L.top-4-q:L.bottom+4,ie=Math.max(4,Math.min(L.left,X-F-8));M.style.top=`${oe}px`,M.style.left=`${ie}px`}function B(A,_){let M=A.window.$,L=M.getSelection();if(!L?.rangeCount)return!1;let q=L.getRangeAt(0),F=q.startContainer,G=q.startOffset;if(F.nodeType!==3){let ae=F,R=G>0?ae.childNodes[G-1]??null:null;for(;R&&R.nodeType!==3&&R.lastChild;)R=R.lastChild;if(R?.nodeType!==3)return!1;F=R,G=F.data.length}let X=F.parentNode;for(;X&&X.nodeType===1&&!/^(P|DIV|LI|TD|TH|H[1-6]|BODY|BLOCKQUOTE)$/.test(X.nodeName);)X=X.parentNode;let oe=M.document.createTreeWalker(X||M.document.body,4,null);oe.currentNode=F;let ie=_;for(;ie>G;){ie-=G;let ae=oe.previousNode();if(!ae)return!1;F=ae,G=ae.data.length}let Z=M.document.createRange();Z.setStart(F,G-ie),Z.setEnd(q.endContainer,q.endOffset);let pe=A.createRange(),ue=k().dom.node;return pe.setStart(new ue(Z.startContainer),Z.startOffset),pe.setEnd(new ue(Z.endContainer),Z.endOffset),pe.select(),!0}function j(A){let _=C.itens[A],M=C.gatilho,L=C.editor;N(),!(!_||!M||!L)&&t.withEdit(L,()=>{B(L,1+M.consulta.length)&&t.insertHtml(L,`${_.html}&nbsp;`)})}function U(A){if(!(!A||A._seiProEscrita)){A._seiProEscrita=!0,A.on("blur",()=>N()),A.on("destroy",()=>N());try{A.window.$.addEventListener("scroll",N,!0)}catch{}C.scrollJanelaLigado||(C.scrollJanelaLigado=!0,e.win.addEventListener("scroll",()=>{C.lista&&N()},!0))}}function S(A,_){let M=A;return!C.lista||C.editor!==M?!1:_===40?(H(C.indice+1),!0):_===38?(H(C.indice-1),!0):_===27?(N(),!0):_===13||_===9?C.itens.length?(j(C.indice),!0):(N(),!1):!1}let y=A=>{try{return!!A.readOnly}catch{return!1}};function p(A){let _=A;if(!_||!s()||y(_)){N();return}U(_);let M;try{M=T(_)}catch{M=null}let L=M?$r(M):null;if(!L){N();return}if(C.gatilho&&C.editor===_&&C.gatilho.marcador===L.marcador&&C.gatilho.consulta===L.consulta&&C.gatilho.inicio===L.inicio)return;let q=++C.seq;u(L.marcador,L.consulta).then(F=>{if(q===C.seq){if(!F.length&&(L.marcador==="@"||!L.consulta)){N();return}C.gatilho=L,C.editor=_,D(_,F),C.seq=q}})}let h={detectarGatilho:$r,buscar:u,provedores:b,instalarCK5:E,ck4Tecla:S,ck4AoDigitar:p,ck4Fechar:N},P=!1;return{api:h,iniciar:()=>{P||(P=!0,t.waitReady(3e4).then(()=>{if(t.versao!==5)return;let A=t.getInstance();E(A)||console.warn("[SEIPro] escrita interativa: CK5 sem plugin Mention")}).catch(()=>{}))}}}var Fr={id:"escrita-interativa",globais:e=>({SeiProEscritaInterativa:zr(e).api}),iniciar:e=>zr(e).iniciar()};var lt="spro_editor_folha",jr="seipro-folha-editor",So="data-spro-folha-editor";function Zi(e){return`html:root, html:root body, html:root body.cke_editable.cke_editable.cke_editable, html:root body[contenteditable] { background-color: ${e} !important; background-image: none !important; }
`}function Yi(e){let o=`html[${So}]`,t=`[${So}]`,r=e?"#141619":"#f3f4f7",n=e?"#2a2d33":"#e3e6ee",a=e?"#202123":"#ffffff",s="rgba(20, 25, 50, .13)",d=`14px 0 24px -14px ${s}, -14px 0 24px -14px ${s}`,i=`0 14px 24px -14px ${s}`,c=`${o} .cke_contents[data-spro-folha]`;return`${o} #divEditores, ${o} .cke_inner, ${o} .cke { background-color: ${r} !important; }
${o} #divEditores { padding-bottom: 28px; }
${c} { max-width: 828px; margin: 0 auto; padding: 0 56px; background-color: ${a} !important; border: 0 solid ${n}; border-width: 0 1px; box-shadow: ${d}; clip-path: inset(0 -30px); }
${c}[data-spro-folha~="primeira"] { margin-top: 24px; padding-top: 40px; border-top-width: 1px; border-radius: 12px 12px 0 0; }
${c}[data-spro-folha~="ultima"] { padding-bottom: 40px; border-bottom-width: 1px; border-radius: 0 0 12px 12px; box-shadow: ${d}, ${i}; clip-path: inset(0 -30px -30px); }
${c}[data-spro-folha~="primeira"][data-spro-folha~="ultima"] { border-radius: 12px; }
@media (max-width: 1000px) { ${c} { padding-left: 20px; padding-right: 20px; } }
${o} .infra-editor__editor-completo { background-color: ${r} !important; }
${o} .infra-editor__editable-inner-container { box-sizing: border-box; width: min(940px, calc(100% - 24px)); margin: 28px auto; padding: 0; background-color: ${a} !important; border: 1px solid ${n}; border-radius: 12px; box-shadow: 0 1px 2px rgba(20, 25, 50, .08), 0 8px 28px rgba(20, 25, 50, .12); }
${o} .infra-editor__editable-inner-container > .ck-content { box-sizing: border-box; width: 100%; max-width: none; margin: 0 !important; padding: 12px 56px !important; background-color: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
${o} .infra-editor__editable-inner-container > .ck-content:first-child { padding-top: 40px !important; }
${o} .infra-editor__editable-inner-container > .ck-content:last-child { padding-bottom: 40px !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editor-completo { background-color: #141619 !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editable-inner-container { background-color: #202123 !important; border-color: #2a2d33; }
`}function Qr(e,o){if(!e.head||(e.querySelector(`style[data-style="${jr}"]`)?.remove(),!o))return;let t=e.createElement("style");t.setAttribute("data-style",jr),t.textContent=o,e.head.append(t)}function Ur(e,o,t="#ffffff"){if(!e?.style)return;let r=e.getAttribute("data-spro-folha-bg");if(o)r===null&&e.setAttribute("data-spro-folha-bg",`${e.style.getPropertyValue("background-color")}|${e.style.getPropertyPriority("background-color")}`),e.style.setProperty("background-color",t,"important");else if(r!==null){let[n,a]=r.split("|");e.removeAttribute("data-spro-folha-bg"),e.style.removeProperty("background-color"),n&&e.style.setProperty("background-color",n,a||"")}}var Vr={id:"folha-papel",globais(e){let o=e.doc,t=()=>!!e.win.localStorage?.getItem(lt),r=()=>!!e.win.localStorage?.getItem("darkModePro")||o.documentElement.getAttribute("data-spro-tema")==="escuro",n=!1;function a(i){for(let c of o.querySelectorAll("iframe.cke_wysiwyg_frame")){let l=c.contentDocument;if(!l?.head)continue;let m=r()?"#202123":"#ffffff";Qr(l,i?Zi(m):null),Ur(l.documentElement,i,m),Ur(l.body,i,m)}}function s(i){let c=[...o.querySelectorAll(".cke_contents")];c.forEach((l,m)=>{if(!i){l.removeAttribute("data-spro-folha");return}let x=[m===0?"primeira":"",m===c.length-1?"ultima":""].filter(Boolean);l.setAttribute("data-spro-folha",x.join(" ")||"meio")})}function d(i){Qr(o,i?Yi(r()):null),a(i),s(i),i?o.documentElement.setAttribute(So,""):o.documentElement.removeAttribute(So);for(let c of o.querySelectorAll(".getPaperViewButtom"))c.classList.toggle("cke_button_on",i),c.classList.toggle("cke_button_off",!i),c.setAttribute("aria-pressed",i?"true":"false")}return{aplicarFolhaEditorPro:d,getPaperViewButtom(i){let c=!t();c?e.win.localStorage.setItem(lt,"1"):e.win.localStorage.removeItem(lt),d(c)},initFolhaEditorPro(){let i=e.win.CKEDITOR;if(typeof i?.on=="function"&&!n){n=!0;let c=l=>l.on("contentDom",()=>t()&&a(!0));for(let l of Object.values(i.instances??{}))c(l);i.on("instanceReady",l=>c(l.editor))}d(t())}}}};function es(e){if(!e)return 16;let o=Number.parseFloat(e.ownerDocument.defaultView?.getComputedStyle?.(e)?.fontSize??"");return Number.isNaN(o)?16:o}var Gr={id:"font-size",globais:e=>({changeFontSize(o,t){let r=e.adaptador.getInstance(o);if(!r)return;let n=e.adaptador.getSelectedHtml(r);if(!n||n.trim()===""){Y(e.doc,"Selecione um texto para alterar o tamanho da fonte");return}let a=es(e.adaptador.getSelectionElement(r)),s=t==="up"?a+2:a-2;s>7&&s<70&&e.adaptador.withEdit(r,()=>{e.adaptador.versao===4?e.adaptador.applyStyle(r,{element:"span",attributes:{style:`font-size: ${s}px`}}):e.adaptador.insertHtml(r,`<span style="font-size: ${s}px">${n}</span>`)})}})};var Po=/^(p|span|a|div|section|font|strong|b|em|i|u|s|strike|sub|sup|br|hr|img|style|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|ul|ol|li|dl|dt|dd|blockquote|pre|code|h1|h2|h3|h4|h5|h6)$/,os=[{name:Po,attributes:!0},{name:Po,classes:!0},{name:Po,styles:!0}],mo=e=>e.split("").join("[\\t\\n\\r]*"),ct=new RegExp(`^[\\s\\x00-\\x20]*(${mo("javascript")}|${mo("vbscript")}|${mo("livescript")}|${mo("data")}[\\t\\n\\r\\s]*:[\\t\\n\\r\\s]*${mo("text/html")})`,"i"),ts=[{name:/[\s\S]+/,attributes:[{key:/^on/i,value:!0}]},{name:/[\s\S]+/,attributes:[{key:/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,value:ct}]}];function Xe(e,o){console.log("%c[SEIPro/GHS]","color:#3f51b5;font-weight:bold;",e,o===void 0?"":o)}function go(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}var rs=e=>!!(e?.model&&e.editing&&e.conversion),ns=e=>go(e,"EstiloEditing")?.estilos??{},Wr=(e,o)=>Object.hasOwn(e,o);function Xr(e,o){let t=go(e,"GeneralHtmlSupport");if(typeof t?.getGhsAttributeNameForElement=="function")try{return t.getGhsAttributeNameForElement(o)}catch{}return`html${o.charAt(0).toUpperCase()}${o.slice(1)}Attributes`}function as(e,o){let t=e?.getAttribute?.(o)?.classes;return t?Array.isArray(t)?[...t]:Object.keys(t):[]}function is(e,o,t){if(!o?.is?.("element"))return;let r=t.mapper.toViewElement(o);if(!r)return;let n=ns(e),a=o.getAttribute("estilo"),s=as(o,Xr(e,"p")),d=t.writer,i=[];try{i=Array.from(r.getClassNames())}catch{}for(let c of i)c!==a&&Wr(n,c)&&d.removeClass(c,r);for(let c of s)Wr(n,c)||d.addClass(c,r);a&&d.addClass(a,r)}function ss(e){if(e.__seiProGhsConversor)return;e.__seiProGhsConversor=!0;let o=["attribute:estilo:paragraph",`attribute:${Xr(e,"p")}:paragraph`];e.conversion.for("downcast").add(t=>{for(let r of o)t.on(r,(n,a,s)=>{try{is(e,a.item,s)}catch{}},{priority:"lowest"})})}function ls(e){try{return Array.from(e.model.markers).some(o=>/coment/i.test(o.name))}catch{return!1}}function Zr(e){try{return e.model.document.selection.getFirstPosition()?.root?.rootName??null}catch{return null}}function cs(e,o){try{let t=o?e.ui.getEditableElement(o):null;return!!t&&!t.classList.contains("ck-read-only")&&!t.classList.contains("infra-editor__readonly")}catch{return!1}}function ds(e){try{return e.model.document.getRootNames().find(t=>{let r=e.ui.getEditableElement(t);return!!r&&(r.classList.contains("infra-editor__secao-principal")||r.getAttribute("aria-label")==="Corpo do Texto")})??null}catch{return null}}function us(e,o){try{let t=cs(e,o)?o:ds(e);if(!t||Zr(e)===t)return;let r=e.model.document.getRoot(t);r&&e.model.change(n=>n.setSelection(n.createPositionAt(r,0)))}catch{}}function Kr(e,o){let t=go(o,"Salvar"),r=t?!!t.isDirty:!1;try{e()}finally{if(t&&!r)try{t.resetDirty()}catch{}}}function ps(e){try{return e.model.document.history.getOperations().some(o=>o.batch?.isUndoable)}catch{return!0}}function ms(e,o){let t=e.getFullData({seiProInterno:!0}),r=o.INFRA_EDITOR_CONFIG?.initialData;return!r||typeof r!="object"||ps(e)?t:Object.fromEntries(Object.keys(t).map(n=>[n,typeof r[n]=="string"?r[n]:t[n]]))}function gs(e,o,t){try{let r=t??e.adaptador.getSelectionParagraph(o);if(!r)return null;if(typeof r.is=="function"&&r.is("element"))return r;let n=r.jquery?r.get(0):r;if(n?.nodeType!==1)return null;let a=o.editing.view.domConverter.mapDomToView(n);return a?o.editing.mapper.toModelElement(a):null}catch{return null}}function fs(e,o){try{return e.editing.mapper.toViewElement(o)?.name??null}catch{return null}}function Jr(e){let o=a=>a??e.adaptador.getInstance();function t(a){let s=o(a);if(!rs(s))return!1;if(s.__seiProGhsLiberado)return!0;let d=go(s,"DataFilter");if(!d)return Xe("DataFilter (GHS) ausente neste editor; nada a liberar"),!1;try{d.allowElement({name:Po,attributes:!0,classes:!0,styles:!0});for(let i of os)d.allowAttributes(i);if(typeof d.disallowAttributes=="function")for(let i of ts)d.disallowAttributes(i)}catch(i){return Xe("falha ao liberar o GHS",i),!1}return s.__seiProGhsLiberado=!0,ss(s),!0}function r(a){let s=o(a);if(!t(s)||typeof s.getFullData!="function")return!1;let d=!0,i=Zr(s);return Kr(()=>{try{s.data.set(ms(s,e.win)),us(s,i)}catch(c){Xe("falha ao reprocessar o conteudo",c),d=!1}},s),d}function n(a,s,d){let i=o(a);if(!t(i))return!1;let c=go(i,"GeneralHtmlSupport"),l=gs(e,i,s),m=l?fs(i,l):null;if(!c||!l||!m)return!1;try{return d(c,m,l),!0}catch(x){return Xe("falha ao aplicar no model",x),!1}}return{liberar:t,aplicarRegras:r,semSujar:(a,s)=>Kr(a,o(s)),estaLiberado:a=>!!o(a)?.__seiProGhsLiberado,addClasse:(a,s,d)=>n(d,a,(i,c,l)=>i.addModelHtmlClass(c,s,l)),removeClasse:(a,s,d)=>n(d,a,(i,c,l)=>i.removeModelHtmlClass(c,s,l)),setEstilos:(a,s,d)=>n(d,a,(i,c,l)=>i.setModelHtmlStyles(c,s,l)),setAtributos:(a,s,d)=>n(d,a,(i,c,l)=>i.setModelHtmlAttributes(c,s,l))}}var Yr={id:"ghs-unlock",globais:e=>({SeiProGhs:Jr(e)}),iniciar(e){if(e.adaptador.versao!==5)return;let o=Jr(e),t=e.adaptador.getInstance();if(!(!t||!o.liberar(t))){if(e.win.SEIPRO_GHS_AUTO===!1||ls(t)){Xe("regras liberadas (ativacao no pr\xF3ximo data.set)");return}o.aplicarRegras(t)&&Xe("classes, estilos e atributos liberados no editor")}}};function en(e,o=0,t=1.8){let r=e.map(([n,a])=>{let s=n==="circle"||n==="rect"||n==="path"&&/z/i.test(String(a.d??"")),d=o>0&&s&&!a.fill?` fill="#000" fill-opacity="${o}"`:"",i=Object.entries(a).map(([c,l])=>c==="fill"&&l==="currentColor"?'fill="#000"':c==="stroke"&&l==="none"?'stroke="none"':`${c}="${l}"`).join(" ");return`<${n} ${i}${d}/>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`}var on=e=>`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`;var Ge=24,bs=20;function tn(e){let o=e.prefixo?`${e.prefixo} `:"",t=d=>on(en(d,e.preenchido??0,e.traco)),r=(Ge-bs)/-2,n=`width: ${Ge}px !important;
  height: ${Ge}px !important;
  margin: ${r}px !important;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: ${Ge}px ${Ge}px;
  mask-size: ${Ge}px ${Ge}px;`,a=`${o}.ck.ck-toolbar button.cke_buttonPro > i`,s=[`${a} {
  display: inline-block !important;
  ${n}
  font-size: 0 !important;
  line-height: 0;
  background-color: ${e.cor};
}`,`${a}::before {
  content: "" !important;
}`,`${o}.ck.ck-toolbar button.cke_buttonPro:is(.ck-on, .cke_button_on, [aria-pressed="true"]) > i {
  background-color: ${e.corLigado};
}`];for(let[d,i]of Object.entries(hs)){let c=t(i);s.push(`${o}.ck.ck-toolbar button.cke_buttonPro.${d} > i {
  -webkit-mask-image: ${c};
  mask-image: ${c};
}`)}if(e.nativos)for(let d of vs){let i=t(d.formas),c=d.seletor.split(",").map(l=>`${o}.ck.ck-toolbar ${l.trim()} > svg.ck-icon:not(.ck-dropdown__arrow)`);s.push(`${c.join(`,
`)} {
  ${n}
  background-color: currentColor;
  -webkit-mask-image: ${i};
  mask-image: ${i};
}`),s.push(`${c.map(l=>`${l} > *`).join(`,
`)} {
  display: none;
}`)}return s.join(`
`)}var hs={getCopyStyleButtom:[["rect",{x:"4",y:"4",width:"14",height:"5.5",rx:"1.5"}],["path",{d:"M18 6.8h1.5a1 1 0 0 1 1 1V11a1.5 1.5 0 0 1-1.5 1.5H11v3"}],["rect",{x:"9.5",y:"15.5",width:"3",height:"5",rx:"1"}]],getAlignButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignLeftButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignCenterButtom:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],getAlignRightButtom:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],getAlignJustifyButtom:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]],getCapLetterButtom:[["path",{d:"M3.5 16 7.2 6.5 10.9 16M4.7 13.2h5"}],["path",{d:"M3.5 19h7.4"}],["circle",{cx:"17",cy:"13.5",r:"2.8"}],["path",{d:"M19.8 10.7v5.6"}]],getFontSizeUpButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 14V6.5M14.5 9.5 17.5 6.5l3 3"}]],getFontSizeDownButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 6.5V14M14.5 11l3 3 3-3"}]],getQuickTableButtom:[["rect",{x:"3.5",y:"4.5",width:"12.5",height:"12.5",rx:"2"}],["path",{d:"M3.5 10.5h12.5M9.75 4.5v12.5"}],["path",{d:"M18.5 14.5v6M15.5 17.5h6"}]],getTablestylesButtom:[["path",{d:"M4 6.5A2 2 0 0 1 6 4.5h10a2 2 0 0 1 2 2V11H4z",fill:"#000","fill-opacity":"0.22"}],["path",{d:"M4 11v6.5a2 2 0 0 0 2 2h4.5M10.5 11v8.5M4 15h6.5"}],["path",{d:"m14.5 19.5 5.5-5.5-2-2-5.5 5.5-.5 2.5z"}]],getBatchImgQualityButtom:[["rect",{x:"3.5",y:"5",width:"13.5",height:"11",rx:"2"}],["circle",{cx:"7.5",cy:"9",r:"1",fill:"#000",stroke:"none"}],["path",{d:"m4.5 14.5 3.5-3.2 2.5 2.2 2-1.8 3.5 2.8"}],["path",{d:"M19.5 13v7M17 17.5l2.5 2.5 2.5-2.5"}]],getInsertCheckboxButtom:[["rect",{x:"4.5",y:"4.5",width:"15",height:"15",rx:"2.5"}],["path",{d:"m8.5 12.2 2.4 2.4 4.8-5.2"}]],pageImageBackgroundButtom:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14.5h10V20H7z"}]],getMinutaWatermarkButton:[["path",{d:"M12 3.2C12 3.2 5.8 10.1 5.8 14.5a6.2 6.2 0 0 0 12.4 0C18.2 10.1 12 3.2 12 3.2z"}],["path",{d:"M9.4 14.8a2.7 2.7 0 0 0 2.6 2.6"}]],getPlataformAIButtom:[["path",{d:"M12 3.5 13.8 9.2 19.5 11 13.8 12.8 12 18.5 10.2 12.8 4.5 11 10.2 9.2z"}],["path",{d:"M18.5 4.5v2.5M17.25 5.75h2.5"}]],importDocButtom:[["path",{d:"M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"}],["path",{d:"M14 4v5h5"}],["path",{d:"M12 16v-5m-2.5 2.5L12 11l2.5 2.5"}]],getLinkLegisButtom:[["path",{d:"M12 4v16M6 20h12M5 8h14"}],["path",{d:"m7 8-2.5 5.5a2.8 2.8 0 0 0 5 0zM17 8l-2.5 5.5a2.8 2.8 0 0 0 5 0z"}]],getCitacaoDocumentoButtom:[["path",{d:"M6 4h7.5L18 8.5V19a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5.5A1.5 1.5 0 0 1 6 4z"}],["path",{d:"M13.5 4v4.5H18"}],["path",{d:"M8 14.5h5.5M11.5 12l2.5 2.5-2.5 2.5"}]],getNotaRodapeButtom:[["path",{d:"M5 5.5h14M5 9.5h10M4 14h16"}],["path",{d:"M5.5 19.5v-3.5l-1 .8"}],["path",{d:"M9 18h10"}]],getRefInternaButtom:[["path",{d:"M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"}],["path",{d:"M9.5 9.5h5"}]],getSumarioButtom:[["circle",{cx:"5",cy:"6.5",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 6.5h11"}],["circle",{cx:"7.5",cy:"11.5",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 11.5h8.5"}],["circle",{cx:"7.5",cy:"16",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 16h8.5"}],["circle",{cx:"5",cy:"20",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 20h7"}]],getDadosProcessoButtom:[["path",{d:"M3.5 7.5A1.5 1.5 0 0 1 5 6h4.2l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z"}],["path",{d:"M7.5 12.5h9M7.5 15.8h6"}]],getTinyUrlButtom:[["path",{d:"M9.5 14.5 14.5 9.5"}],["path",{d:"M10.5 7.5 12.6 5.4a3.3 3.3 0 1 1 4.7 4.7L15.2 12.2"}],["path",{d:"m13.5 16.5-2.1 2.1a3.3 3.3 0 1 1-4.7-4.7l2.1-2.1"}]],getQrCodeButtom:[["rect",{x:"4.5",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"14",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"4.5",y:"14",width:"5.5",height:"5.5",rx:"1"}],["path",{d:"M14 14h2v2h-2zM18 14h1.5M14 18.5h5.5M18 16.5v2"}]],getPageBreakButtom:[["path",{d:"M6 8.5V4.5h12v4M6 15.5v4h12v-4"}],["path",{d:"M3.5 12h3.5M10.25 12h3.5M17 12h3.5"}]],getSessionBreakButtom:[["path",{d:"M6 7.5V4.5h12v3M6 16.5v3h12v-3"}],["path",{d:"M4 10.7h16M4 13.3h16"}]],getLatexButtom:[["path",{d:"M17.5 6H7l5.5 6L7 18h10.5"}]],getProcessoPublicoButton:[["circle",{cx:"12",cy:"12",r:"8"}],["path",{d:"M4.5 9.5h15M4.5 14.5h15M12 4a11 11 0 0 1 0 16M12 4a11 11 0 0 0 0 16"}]],getLinkSeiLoteButtom:[["path",{d:"m14.5 4.5 5 5-9.5 9.5H5v-5z"}],["path",{d:"m12 7 5 5"}],["path",{d:"M5 4.5v3M3.5 6h3"}]],getMarkSigiloButton:[["rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2"}],["path",{d:"M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"}],["circle",{cx:"12",cy:"15.2",r:"1",fill:"#000",stroke:"none"}]],getBoxSigiloButton:[["path",{d:"M12 3.5 5 6.5v5.5c0 4.5 3 7.5 7 8.8 4-1.3 7-4.3 7-8.8V6.5z"}],["path",{d:"m9.5 12.2 1.8 1.8 3.5-3.8"}]],getReviewButton:[["path",{d:"M11 4.5H6.5A1.5 1.5 0 0 0 5 6v12.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"}],["path",{d:"M17.5 4.5a2 2 0 0 1 2.8 2.8l-7.5 7.5-3.3.8.8-3.3z"}]],getCtrReviewButton:[["path",{d:"M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5 19.5z"}],["path",{d:"m9 10.5 2 2 4-4"}]],getDitadoButton:[["rect",{x:"9",y:"4",width:"6",height:"10",rx:"3"}],["path",{d:"M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6"}]],getCtrDitadoButton:[["path",{d:"M4.5 7.5h15M4.5 12h15M4.5 16.5h15"}],["circle",{cx:"9",cy:"7.5",r:"2",fill:"#000"}],["circle",{cx:"15",cy:"12",r:"2",fill:"#000"}],["circle",{cx:"10.5",cy:"16.5",r:"2",fill:"#000"}]],getLegisButtom:[["path",{d:"M5 6.5h14M9 6.5V19M15 6.5V17a2 2 0 0 0 2 2h1"}]],helpLegisButtom:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M9.8 9.2a2.4 2.4 0 0 1 4.4 1.2c0 1.4-2.2 1.8-2.2 3.1"}],["circle",{cx:"12",cy:"16.7",r:"0.9",fill:"#000",stroke:"none"}]],getNewStyleButton:[["path",{d:"M12 4a8 8 0 1 0 0 16h1.2a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.4A2.5 2.5 0 0 0 20 10.8 7.5 7.5 0 0 0 12 4z"}],["circle",{cx:"8.5",cy:"10",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"11.5",cy:"7.8",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"15",cy:"9.5",r:"1",fill:"#000",stroke:"none"}]],getPaperViewButtom:[["rect",{x:"4.5",y:"3.5",width:"12",height:"15",rx:"1.5"}],["path",{d:"M7.5 8h6M7.5 11h6M7.5 14h3.5"}],["path",{d:"M19.5 6.5v12a2 2 0 0 1-2 2h-10"}]]},vs=[{seletor:'button[data-cke-tooltip-text*="Cor da fonte" i], button[data-cke-tooltip-text*="Cor do texto" i], button[data-cke-tooltip-text*="Cor de fonte" i], button[aria-label*="Cor da fonte" i], button[aria-label*="Cor do texto" i], button[data-cke-tooltip-text*="Font Color" i]',formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2","stroke-width":"2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Cor de fundo" i], button[data-cke-tooltip-text*="Cor do fundo" i], button[data-cke-tooltip-text*="plano de fundo" i], button[data-cke-tooltip-text*="Realce" i], button[aria-label*="Cor de fundo" i], button[aria-label*="plano de fundo" i], button[data-cke-tooltip-text*="Font Background" i]',formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Salvar" i], button[aria-label*="Salvar" i]',formas:[["path",{d:"M5 5.5A1.5 1.5 0 0 1 6.5 4h9.4a1.5 1.5 0 0 1 1.06.44l1.6 1.6A1.5 1.5 0 0 1 19 7.1V18.5A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5z"}],["path",{d:"M8 4v4.5h6.5V4"}],["rect",{x:"8",y:"13.5",width:"8",height:"6.5",rx:"0.6"}]]}];var rn="seipro-icones-editor";function xs(){return tn({cor:"var(--ck-color-text, #333)",corLigado:"var(--ck-color-button-on-color, var(--ck-color-text, #333))"})}var nn={id:"icones-pro",globais(){return{}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.doc;if(!o.head||o.querySelector(`style[data-style="${rn}"]`))return;let t=o.createElement("style");t.setAttribute("data-style",rn),t.textContent=xs(),o.head.append(t)}};var an="\u{1F5A8}\uFE0F * CONFIGURA\xC7\xD5ES DE IMPRESS\xC3O",ys="Configura\xE7\xF5es de impress\xE3o (r\xF3tulo recuperado pelo SEI Pro)",sn='style[data-style="seipro-imagebg-print"]',ln="dialogPageImageBackground",gn=[["landscape","Paisagem"],["portrait","Retrato"]],fn=[["A5","A5"],["A4","A4"],["A3","A3"],["tabloid","Tabloid"],["letter","Letter"],["legal","Legal"]],bn=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],hn=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],vn=["Helvetica","Arial","Arial Black","Calibri","Verdana","Tahoma","Trebuchet MS","Impact","Gill Sans","Times New Roman","Georgia","Palatino","Baskerville","Andal\xE9 Mono","Courier","Lucida","Monaco","Bradley Hand","Brush Script MT","Luminari","Comic Sans MS"],xn=[["top center","Topo Centralizada \u2238"],["top right","Top Direito \u25F3"],["top left","Top Esquerdo \u25F0"],["bottom center","Inferior Centralizado \u2A66"],["bottom right","Inferior Direito \u25F2"],["bottom left","Inferior Esquerdo \u25F1"],["center center","Meio Direito \u27E5"],["center left","Meio Esquerdo \u27E4"]],yn=[["cover","Capa (cover)"],["contain","Contida (contain)"]],En=[["no-repeat","Sem repeti\xE7\xE3o"],["repeat-x","Repeti\xE7\xE3o horizontal"],["repeat-y","Repeti\xE7\xE3o vertical"],["repeat","Repeti\xE7\xE3o vertical e horizontal"],["round","Comprimida ou estivada"],["space","Repeti\xE7\xE3o em corte"]],kn=[["background","Imagem de fundo"],["page_cover","Imagem como capa de livro"]],ke={primeirapg:!1,cabecalho:"",rodape:"",visivel:!0,reducao:!0,layout:"portrait",papel:"A4",margem:"0cm",padding:"3cm 2cm 3cm 2cm",escala:"100",fonte:"Calibri",posicao:"top center",disposicao:"contain",utilizacao:"background",repeticao:"no-repeat"},cn={A5:[148,210],A4:[210,297],A3:[297,420],tabloid:[279,432],letter:[215.9,279.4],legal:[216,356]},Es={"A4 landscape":"21cm","A4 portrait":"29.7cm","letter landscape":"21.59cm","letter portrait":"27.94cm","legal landscape":"21.6cm","legal portrait":"35.6cm","tabloid landscape":"27.9cm","tabloid portrait":"43.2cm","A5 landscape":"14.8cm","A5 portrait":"21cm","A3 landscape":"29.7cm","A3 portrait":"42cm"},ks=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut mi lacus. Nulla et metus finibus, pretium enim at, ultrices dui. Aliquam ut mauris convallis, eleifend orci quis, pulvinar augue. Aenean ultrices malesuada ante, non tempor sem placerat in. Nunc ultrices odio ut lorem gravida volutpat. Praesent sed arcu sollicitudin, molestie urna eget, consectetur nulla. Ut sed orci mollis, consequat tortor sed, congue leo.","Donec ac auctor libero, eu rutrum libero. Nunc sollicitudin felis tempor, convallis augue vitae, tincidunt elit. In quis volutpat erat. Phasellus feugiat purus porta libero vehicula sodales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Interdum et malesuada fames ac ante ipsum primis in faucibus.","Sed convallis ante leo, eu rhoncus nisi dignissim a. Nullam convallis magna sed magna consectetur, nec gravida velit suscipit. Donec sit amet mi ut massa dapibus imperdiet nec quis eros. Vestibulum fringilla mattis metus at lobortis."],je=e=>e.map(o=>o[0]),Oe=(e,o,t)=>typeof e=="string"&&o.includes(e)?e:t;function wn(e){let o=Number(String(e??"").trim());return Number.isFinite(o)&&o>0&&o<=1e3?String(o):ke.escala}function ut(e){let o=ke,t=(n,a)=>typeof n=="boolean"?n:a,r=n=>typeof n=="string"?n:typeof n=="number"?String(n):"";return{primeirapg:t(e.primeirapg,o.primeirapg),cabecalho:r(e.cabecalho),rodape:r(e.rodape),visivel:t(e.visivel,o.visivel),reducao:t(e.reducao,o.reducao),layout:Oe(e.layout,je(gn),o.layout),papel:Oe(e.papel,je(fn),o.papel),margem:Oe(e.margem,je(bn),o.margem),padding:Oe(e.padding,je(hn),o.padding),escala:wn(e.escala),fonte:Oe(e.fonte,vn,o.fonte),posicao:Oe(e.posicao,je(xn),o.posicao),disposicao:Oe(e.disposicao,je(yn),o.disposicao),utilizacao:Oe(e.utilizacao,je(kn),o.utilizacao),repeticao:Oe(e.repeticao,je(En),o.repeticao)}}function dn(e,o){let[t,r]=cn[e]??cn.A4;return o==="landscape"?[r,t]:[t,r]}function un(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").replace(/</g,"\\3c ")}function dt(e){return/^(data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*[;,][^"'()<>\s\\]*|https?:\/\/[^"'()<>\s\\]+)$/i.test(e)}function ws(e,o){let t=o.cabecalho===""?"":`body:before { display: block; position: fixed; text-align: center; content: "${un(o.cabecalho)}"; top: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,r=o.rodape===""?"":`body:after { display: block; position: fixed; text-align: center; content: "${un(o.rodape)}"; bottom: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,n="";if(o.utilizacao==="page_cover"){let a=Es[`${o.papel} ${o.layout}`];a&&(n=`padding-top: ${a} !important;`)}return`.imgBgAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; } html.dark-mode .imgBgAncora, html.dark-mode .imgBgAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; } body.cke_editable .imgBgAncora:after { content: " [delete isto para remover]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; } @media print {   @page${o.primeirapg?":first":""} { size: ${o.papel} ${o.layout}; margin: ${o.margem}; }`+(o.visivel?"":" }")+`   body p, body p * { font-size: ${o.escala}% !important; font-family: ${o.fonte} !important; }   .imgBgAncora { display: none; }   body { padding: ${o.padding}; ${n} background-position: ${o.posicao}; background-size: ${o.disposicao}; background-repeat: ${o.repeticao}; background-image: url("${e}"); }   ${t}   ${r}`+(o.visivel?" }":"")}function Cs(e){let o=[`Layout: ${e.layout==="portrait"?"Retrato":"Paisagem"}`,`Tamanho do Papel: ${e.papel}`,`Escala (%): ${e.escala}`,`Margens Externas: ${e.margem}`,`Margens Internas: ${e.padding}`,`Fonte: ${e.fonte}`,`Posi\xE7\xE3o da Imagem: ${e.posicao}`,`Disposi\xE7\xE3o da Imagem: ${e.disposicao}`,`Repeti\xE7\xE3o da Imagem: ${e.repeticao}`,`Utiliza\xE7\xE3o da Imagem: ${e.utilizacao==="page_cover"?"Imagem como capa de livro":"Imagem de fundo"}`];return e.cabecalho&&o.push(`Texto do Cabe\xE7alho: ${e.cabecalho}`),e.rodape&&o.push(`Texto do Rodap\xE9: ${e.rodape}`),o.push(`Vis\xEDvel apenas ao imprimir: ${e.visivel?"Sim":"N\xE3o"}`),o.push(`Aplicar apenas na primeira p\xE1gina: ${e.primeirapg?"Sim":"N\xE3o"}`),o.push(`Reduzir qualidade da imagem: ${e.reducao?"Sim":"N\xE3o"}`),o.join(`
`)}function pn(e){let o=r=>e.getAttribute(`data-${r}`)??void 0,t=r=>{let n=o(r);return n===void 0?void 0:n==="true"};return ut({primeirapg:t("primeirapg"),cabecalho:o("cabecalho"),rodape:o("rodape"),visivel:t("visivel"),reducao:t("reducao"),layout:o("layout"),papel:o("papel"),margem:o("margem"),padding:o("padding"),escala:o("escala"),fonte:o("fonte"),posicao:o("posicao"),disposicao:o("disposicao"),utilizacao:o("utilizacao"),repeticao:o("repeticao")})}function mn(e){if(!e?.querySelector||e.querySelector(".imgBgAncora")||!e.querySelector("style"))return!1;let o=e.cloneNode(!0);for(let t of Array.from(o.querySelectorAll("style")))t.remove();return(o.textContent??"").replace(/[\s\u00a0]/g,"")===""}var pt={id:"image-background",globais(e){let o=e.adaptador,t=e.win,r=S=>Y(e.doc,S),n=null,a=S=>S??e.doc.querySelector(`#${ln}`)??e.doc,s=(S,y)=>S.querySelector(`#${y}`),d=(S,y)=>s(S,y)?.value??"",i=(S,y,p)=>{let h=s(S,y);h&&(h.value=p)},c=(S,y)=>{let p=s(S,y);return!!p&&(typeof p.checked=="boolean"?p.checked:p.hasAttribute("checked"))},l=(S,y,p)=>{let h=s(S,y);h&&(h.checked=p,p?h.setAttribute("checked",""):h.removeAttribute("checked"))};function m(S,y,p){return g("select",{id:S,class:S},...y.map(([h,P])=>g("option",{value:h,selected:h===p},P)))}function x(){let[S,y]=dn(ke.papel,ke.layout),p=[];return ks.forEach((h,P)=>{P>0&&p.push(g("br")),p.push(h)}),g("div",{class:"spro-pagina-previa"},g("div",{class:"spro-previa papel"},g("div",{id:"boxBgPreview",style:`text-align:left;width:${S}px;height:${y}px;margin:18px auto;background:#fff;border:1px solid rgb(204,204,204);border-radius:5px;box-shadow:rgb(219,219,219) 0px 6px 5px -5px;overflow:hidden;font-size:100%;`},g("div",{id:"imgBgPreview",style:"padding:30px 20px;"},g("p",{style:"font-family:Calibri;color:rgb(119,119,119);font-size:100%;white-space:pre-line;"},...p)))))}function v(S){let y=s(S,"boxBgPreview"),p=s(S,"imgBgPreview");if(!y||!p)return;let[h,P]=dn(d(S,"tipoPapel"),d(S,"tipoLayout"));y.style.setProperty("width",`${h}px`),y.style.setProperty("height",`${P}px`);let I=y.querySelector("p");I&&(I.style.setProperty("font-size",`${wn(d(S,"tipoEscala"))}%`),I.style.setProperty("font-family",d(S,"tipoFonte")),I.style.setProperty("visibility",d(S,"tipoUtilizacao")==="page_cover"?"hidden":"visible")),p.style.setProperty("background-position",d(S,"tipoPosicao")),p.style.setProperty("background-size",d(S,"tipoDisposicao")),p.style.setProperty("background-repeat",d(S,"tipoRepeticao"));let A=_=>_==="3cm 2cm 3cm 2cm"?"30px 20px":_==="1cm 1cm 1cm 1cm"?"10px":"0";p.style.setProperty("padding",A(d(S,"tipoPadding"))),p.style.setProperty("margin",A(d(S,"tipoMargem")))}function b(S,y){let p=a(S),h=s(p,"imgBgPreview");k(p,y,!1,P=>{h&&dt(P)&&h.style.setProperty("background-image",`url("${P}")`)})}function u(S,y){try{if(y){let h=y.querySelector("style");if(h||(h=y.closest("p")?.querySelector("style")??null),h)return h.textContent??""}let p=o.findInBody(S,sn)[0];if(p)return p.textContent??""}catch{}return""}function f(S){return o.findInBody(S,".imgBgAncora")[0]}function w(S,y){let p=y??n??o.getInstance(),h=a(S),P=s(h,"imgBgPreview");if(!p)return P?.style.setProperty("background-image","none"),!1;let I=f(p),A=I?pn(I):null,_=u(p,I).match(/\((.*?)\)/),M=_?.[1]?_[1].replace(/('|")/g,""):"";return M&&dt(M)?(P?.style.setProperty("background-image",`url("${M}")`),A&&(P?.style.setProperty("background-position",A.posicao),P?.style.setProperty("background-size",A.disposicao),P?.style.setProperty("background-repeat",A.repeticao)),M):(P?.style.setProperty("background-image","none"),!1)}function E(S,y){let p=y??n??o.getInstance(),h=a(S),P=p?f(p):void 0,I=P?pn(P):ke,A=s(h,"fileInputImportImage");A&&(A.value=""),i(h,"tipoLayout",I.layout),i(h,"tipoPapel",I.papel),i(h,"tipoEscala",I.escala),i(h,"tipoMargem",I.margem),i(h,"tipoPadding",I.padding),i(h,"tipoFonte",I.fonte),i(h,"tipoPosicao",I.posicao),i(h,"tipoDisposicao",I.disposicao),i(h,"textoCabecalho",I.cabecalho),i(h,"textoRodape",I.rodape),l(h,"visibleOnPrint",I.visivel),l(h,"onlyFirst",I.primeirapg),l(h,"reduceQualityImg",I.reducao),i(h,"tipoRepeticao",I.repeticao),i(h,"tipoUtilizacao",I.utilizacao),v(h),p&&w(h,p),b(h,p)}function C(S){return ut({primeirapg:c(S,"onlyFirst"),cabecalho:d(S,"textoCabecalho"),rodape:d(S,"textoRodape"),visivel:c(S,"visibleOnPrint"),reducao:c(S,"reduceQualityImg"),layout:d(S,"tipoLayout"),papel:d(S,"tipoPapel"),margem:d(S,"tipoMargem"),padding:d(S,"tipoPadding"),escala:d(S,"tipoEscala"),fonte:d(S,"tipoFonte"),posicao:d(S,"tipoPosicao"),disposicao:d(S,"tipoDisposicao"),utilizacao:d(S,"tipoUtilizacao"),repeticao:d(S,"tipoRepeticao")})}function k(S,y,p=!1,h){let P=y??n??o.getInstance(),I=a(S),A=P?w(I,P):!1,_=s(I,"fileInputImportImage")?.files?.[0],M=C(I);return _?_.type&&!/^image\//i.test(_.type)?(r("Escolha um arquivo de imagem."),!1):(T(_,M,h||void 0),!0):p&&A?($(A,M,P),!0):!p&&A&&typeof h=="function"?(h(A,M),!0):!1}function T(S,y,p){let h=new t.FileReader;h.onload=()=>{let P=String(h.result??"");if(!/^data:image\//i.test(P)){r("Escolha um arquivo de imagem.");return}if(Number(t.qualidadeImagens??0)>0&&y.reducao&&typeof t.qualityImages=="function"){let A=e.doc.createElement("img");A.className="img-base64",A.onload=()=>{try{t.qualityImages?.(A,A)}catch{}let _=0,M=()=>{_+=1;let L=A.getAttribute("src")??P;L!==P||_>=50?p?.(L,y):setTimeout(M,60)};setTimeout(M,60)},A.src=P}else setTimeout(()=>p?.(P,y),10)},h.onerror=()=>r("N\xE3o foi poss\xEDvel ler a imagem."),h.readAsDataURL(S)}function N(S){let y=e.win.DOMParser??globalThis.DOMParser;return new y().parseFromString(`<!doctype html><html><body>${S}</body></html>`,"text/html")}function z(S,y,p){let h=S.createElement("p");h.setAttribute("class","Tabela_Texto_Alinhado_Esquerda");let P=S.createElement("span");P.setAttribute("class","imgBgAncora"),P.setAttribute("title",Cs(p));let I=[["cabecalho",p.cabecalho],["rodape",p.rodape],["primeirapg",String(p.primeirapg)],["visivel",String(p.visivel)],["reducao",String(p.reducao)],["layout",p.layout],["papel",p.papel],["margem",p.margem],["padding",p.padding],["escala",p.escala],["fonte",p.fonte],["posicao",p.posicao],["disposicao",p.disposicao],["utilizacao",p.utilizacao],["repeticao",p.repeticao]];for(let[_,M]of I)P.setAttribute(`data-${_}`,M);P.append(S.createTextNode(an));let A=S.createElement("style");return A.setAttribute("data-style","seipro-imagebg-print"),A.setAttribute("type","text/css"),A.append(S.createTextNode(ws(y,p))),h.append(P,A),h}function H(S){let y=f(S);if(!y)return;let p=[0,1,0,1];y.style.setProperty("transition","opacity .1s"),p.forEach((h,P)=>{setTimeout(()=>{y.style.setProperty("opacity",String(h)),P===p.length-1&&(y.style.removeProperty("opacity"),y.style.removeProperty("transition"))},P*100)});try{y.scrollIntoView?.()}catch{}}function $(S,y,p){let h=p??n??o.getInstance();if(!h)return;if(!dt(S)){r("Imagem de fundo inv\xE1lida: use uma imagem do computador (PNG, JPG ou SVG).");return}if(o.somenteLeitura(h)){o.recusarEscrita();return}let P=ut(y);o.focus(h),o.saveSnapshot(h),o.transformBodyHtml(h,I=>{let A=N(I),_=A.body,M=_.querySelector(".imgBgAncora");M&&(M.closest("p")??M).remove();for(let L of Array.from(_.querySelectorAll(sn)))(L.closest("p")??L).remove();return _.prepend(z(A,S,P)),_.innerHTML}),o.saveSnapshot(h),t.enableButtonSavePro?.(),setTimeout(()=>H(h),0)}function D(S){return o.findInBody(S,"style").some(y=>mn(y.closest("p")))}function B(S){let y=S??o.getInstance();if(!y||!D(y))return!1;let p=()=>{o.transformBodyHtml(y,h=>{let P=N(h);for(let I of Array.from(P.body.querySelectorAll("p > style"))){let A=I.parentElement;if(!A||!mn(A))continue;let _=P.createElement("span");_.setAttribute("class","imgBgAncora"),_.setAttribute("title",ys),_.append(P.createTextNode(an)),A.prepend(_)}return P.body.innerHTML})};return t.SeiProGhs?.semSujar?t.SeiProGhs.semSujar(p,y):p(),!0}function j(S){let y=S??n??o.getInstance();if(!y)return;n=y;let p=g("input",{type:"file",id:"fileInputImportImage",accept:"image/*"}),h=g("input",{type:"number",step:"10",id:"tipoEscala",class:"tipoEscala",value:ke.escala}),P=g("input",{type:"text",id:"textoCabecalho",class:"textoCabecalho",value:""}),I=g("input",{type:"text",id:"textoRodape",class:"textoRodape",value:""}),A=vn.map(G=>[G,G]),_=De("Restaurar padr\xF5es",()=>E(q,y),{id:"resetImgBgLink"}),M=g("button",{type:"button",id:"okImgBg",class:"spro-botao primario",onclick:()=>{if(o.somenteLeitura(y)){o.recusarEscrita();return}if(!k(q,y,!0,(X,oe)=>$(X,oe,y))){s(q,"fileInputImportImage")?.files?.[0]||r("Selecione uma imagem para usar como fundo da p\xE1gina.");return}F.fechar()}},"OK"),L=re(V("Importar imagem (PNG, JPG ou SVG)",{para:"fileInputImportImage"},p),le("tres",V("Layout",{para:"tipoLayout"},m("tipoLayout",gn,ke.layout)),V("Tamanho do Papel",{para:"tipoPapel"},m("tipoPapel",fn,ke.papel)),V("Escala (%)",{para:"tipoEscala"},lo(h,"%"))),le("tres",V("Margens Externas",{para:"tipoMargem"},m("tipoMargem",bn,ke.margem)),V("Margens Internas",{para:"tipoPadding"},m("tipoPadding",hn,ke.padding)),V("Fonte",{para:"tipoFonte"},m("tipoFonte",A,ke.fonte))),le("tres",V("Posi\xE7\xE3o da Imagem",{para:"tipoPosicao"},m("tipoPosicao",xn,ke.posicao)),V("Disposi\xE7\xE3o da Imagem",{para:"tipoDisposicao"},m("tipoDisposicao",yn,ke.disposicao)),V("Repeti\xE7\xE3o da Imagem",{para:"tipoRepeticao"},m("tipoRepeticao",En,ke.repeticao))),le("tres",V("Utiliza\xE7\xE3o da Imagem",{para:"tipoUtilizacao"},m("tipoUtilizacao",kn,ke.utilizacao)),V("Texto do Cabe\xE7alho",{para:"textoCabecalho"},P),V("Texto do Rodap\xE9",{para:"textoRodape"},I)),g("div",{class:"spro-checklist"},fe({id:"visibleOnPrint",class:"visibleOnPrint",checked:!0},"Vis\xEDvel apenas ao imprimir"),fe({id:"onlyFirst",class:"onlyFirst"},"Aplicar apenas na primeira p\xE1gina"),fe({id:"reduceQualityImg",class:"reduceQualityImg",checked:!0},"Reduzir qualidade da imagem")),g("div",{class:"spro-dialogo-rodape"},_,M)),q=g("div",{id:ln,class:"spro-lateral-imgbg"},L,x());for(let G of Array.from(q.querySelectorAll("input, select")))G.addEventListener("change",()=>{v(q),b(q,y)});h.addEventListener("input",()=>v(q));let F=te(e.doc,{titulo:"Adicionar Imagem de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",largura:960,conteudo:q});E(q,y)}function U(S){t.setParamEditor?.(S);let y=o.getInstance(S);if(!y){typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Aten\xE7\xE3o","exclamation-circle","Editor n\xE3o encontrado."):r("Editor n\xE3o encontrado.");return}n=y,j(y)}return{pageImageBackground:U,getDialogPageImageBackground:()=>{},openDialogPageImageBackground:j,getImagemBgOnEditor:w,resetOptionsImgBg:E,getPreviewImagePageBackground:b,getImagePageBackground:k,loadImagePageBackground:T,templateImagePageBackground:$,normalizeImgBgAncora:B}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.win,t=pt.globais(e),r=15,n=()=>{let a=e.adaptador.getInstance();if(a&&o.SeiProGhs?.estaLiberado?.(a)){t.normalizeImgBgAncora(a);return}r-=1,r>0&&setTimeout(n,200)};n()}};function Cn(e){return{onclick:e,onkeydown:o=>{let t=o.key;t!=="Enter"&&t!==" "||(o.preventDefault(),e(o))}}}function To(e,o){return new Promise((t,r)=>{let n=new e.Image;n.crossOrigin="anonymous",n.onload=()=>{try{let a=e.document.createElement("canvas");a.width=n.width,a.height=n.height,a.getContext("2d")?.drawImage(n,0,0),t(a.toDataURL("image/png"))}catch(a){r(a)}},n.onerror=()=>r(new Error("imagem nao carregou")),n.src=o})}function xe(e){try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}}function mt(e){let o=Number.parseInt(String(e??""),10);return Number.isNaN(o)?60:Math.min(100,Math.max(1,o))}var An={id:"image-quality",globais(e){let o=e.adaptador,t=e.win;function r(n){let a=o.getInstance(n);if(!a)return;let s=co({id:"batchImgQualityRange",min:1,max:100,step:1,value:mt(t.qualidadeImagens)});s.addEventListener("input",()=>Ue(i,"batchImgQualityRange",`${s.value}%`));let d=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let l=Number(s.value);o.withEdit(a,()=>{for(let m of o.findInBody(a,"img"))t.qualityImages?.(m,m,l*.01)}),c.fechar()}},"Aplicar"),i=re(V("Qualidade da imagem",{para:"batchImgQualityRange",valor:`${s.value}%`},s),ce("Qualidade menor deixa o arquivo mais leve, com mais perda de nitidez. Vale para todas as imagens do documento."),g("div",{class:"spro-dialogo-rodape"},d)),c=te(e.doc,{titulo:"Reduzir qualidade das imagens",largura:460,conteudo:i})}return{openDialogBatchImgQuality:r,getDialogBatchImgQuality:()=>{}}}};var As="Escolha um arquivo de imagem.",Ss="Escolha uma imagem ou informe a URL.",Ps="Informe uma URL de imagem v\xE1lida (http ou https).",Ts="N\xE3o foi poss\xEDvel converter a imagem da URL em base64 (o servidor da imagem n\xE3o permite a c\xF3pia). Baixe a imagem e envie o arquivo.",Ms="Na imagem centralizada (em bloco) o SEI 5 guarda s\xF3 o tamanho e o texto alternativo. Para margens, borda, filtro e alinhamento, escolha antes \u201CTexto ao redor\u201D na barra da imagem.";function Is(e){return e>1099511627776?`${Math.round(e/1099511627776*100)/100} Tb`:e>1073741824?`${Math.round(e/1073741824*100)/100} Gb`:e>1048576?`${Math.round(e/1048576*100)/100} Mb`:`${Math.round(e/1024*100)/100} Kb`}function _s(e){let o=e.replace(/\s+/g,"");if(!/^[A-Za-z0-9+/]*={0,2}$/.test(o))return null;let t=o.endsWith("==")?2:o.endsWith("=")?1:0;return Math.floor(o.length*3/4)-t}function Ls(e){let o=new Map;for(let t of(e.getAttribute("style")??"").split(";")){let r=t.indexOf(":");if(r<0)continue;let n=t.slice(0,r).trim().toLowerCase();n&&o.set(n,t.slice(r+1).trim())}return o}function Sn(e,o,t){let r=`<img src="${ne(e)}"`;for(let[n,a]of Object.entries(o)){if(a===""){n==="alt"&&(r+=' alt=""');continue}r+=` ${n}="${ne(a)}"`}return t&&(r+=` style="${ne(t)}"`),`${r}>`}var Mo="data-cke-spro-comprimir",Rs=[{k:"width",attr:"width",css:"width:#;",minimo:1},{k:"height",attr:"height",css:"height:#;",minimo:1},{k:"maxwidth",attr:"maxwidth",css:"max-width:#;object-fit: contain;",minimo:1},{k:"maxheight",attr:"maxheight",css:"max-height:#;object-fit: contain;",minimo:1},{k:"vmargin",attr:"vspace",css:"margin-top:#;margin-bottom:#;",minimo:0},{k:"hmargin",attr:"hspace",css:"margin-left:#;margin-right:#;",minimo:0},{k:"align",attr:"align",css:""},{k:"filter",attr:"filter",css:""},{k:"border",attr:"border",css:"border:# solid black;",minimo:0}],Pn={grayscale:"filter:grayscale(1);",blur:"filter:blur(3px);",shadow:"filter:drop-shadow(2px 4px 6px black);",invert:"filter:invert(1);",sepia:"filter:sepia(1);"},Ds=[["none","N\xE3o definido"],["top","Superior"],["bottom","Inferior"],["left","Esquerda"],["right","Direita"]],Ns=[["none","N\xE3o definido"],["grayscale","Escala de Cinza"],["blur","Borrado"],["shadow","Caixa Sombreada"],["invert","Cores Invertidas"],["sepia","Envelhecido"]],qs=e=>e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1,Tn={id:"image-base64",globais(e){let o=e.adaptador,t=e.win,r=p=>Y(e.doc,p),n=p=>{let h=Number.parseFloat(String(t.qualidadeImagens));return Number.isNaN(h)?p:h},a=()=>{let p=e.win.Image;return p?new p:e.doc.createElement("img")},s=p=>(e.imagemParaDataUri??(h=>To(e.win,h)))(p),d=(p,h)=>p.querySelector(`#${h}`),i=(p,h)=>d(p,h)?.value??"",c=(p,h,P)=>{let I=d(p,h);I&&(I.value=P)},l=(p,h,P)=>{if(typeof P!="string"||P==="")return;let I=d(p,h);I&&(I.tagName==="SELECT"&&![...I.querySelectorAll("option")].some(A=>A.getAttribute("value")===P)||(I.value=P))},m=(p,h)=>{let P=p.querySelector("#b64_loading");P&&(P.textContent=h)};function x(p){let h=_=>i(p,_),P=_=>{let M=Number.parseInt(_,10);return Number.isNaN(M)?0:M},[I,A]=[h("b64_width"),h("b64_height")];return{w:P(I),h:P(A),uw:I.includes("%")?"%":"px",uh:A.includes("%")?"%":"px"}}function v(p,h,P){let I=x(p),A="px";P==="width"?(I.uw==="%"&&(A="%"),I.h=Math.round(I.w/h.imgScal)):(I.uh==="%"&&(A="%"),I.w=Math.round(I.h*h.imgScal)),c(p,"b64_width",A==="%"?`${I.w}%`:String(I.w)),c(p,"b64_height",A==="%"?`${I.h}%`:String(I.h))}function b(p,h){let P=i(p,h),I=Number.parseInt(P,10);c(p,h,`${Number.isNaN(I)?0:I}${P.includes("%")?"%":""}`)}function u(p,h,P){if(typeof P!="string"||!P){m(p,"");return}let I=p.querySelector("#b64_preview"),A=a();m(p,"Carregando..."),A.onload=()=>{m(p,"");let _=A.naturalWidth||A.width||0,M=A.naturalHeight||A.height||0,L=!i(p,"b64_width"),q=!i(p,"b64_height");L&&(c(p,"b64_width",String(_)),h.autoW=String(_)),q&&(c(p,"b64_height",String(M)),h.autoH=String(M)),L&&q&&_>0&&M>0&&(h.imgScal=_/M),A.classList.add("previewImage"),A.setAttribute("alt",""),A.getAttribute("data-width")||A.setAttribute("data-width",String(_)),A.getAttribute("data-height")||A.setAttribute("data-height",String(M)),I?.append(A)},A.onerror=()=>m(p,""),A.onabort=()=>m(p,""),A.src=P,/^data:/i.test(P)||s(P).then(_=>{A.setAttribute("src",_)},()=>{})}function f(p,h,P){if(!P?.length)return;m(p,"Carregando...");let I=e.win.FileReader,A=!1,_=!1;for(let M of Array.from(P)){if(M?.type&&!/image.*/.test(M.type)){_=!0;continue}if(!I)continue;A=!0;let L=new I;L.onload=()=>{m(p,""),u(p,h,String(L.result??""))},L.onerror=()=>m(p,""),L.onabort=()=>m(p,"");try{L.readAsDataURL(M)}catch{m(p,"")}}A||(m(p,""),_&&r(As))}function w(p){let h=o.getSelectionElement(p);return h?.tagName&&h.tagName.toLowerCase()==="img"?h:h?.querySelector?.("img")??null}function E(p,h,P){let I=P.getAttribute("src"),A=P;if(typeof I=="string"&&I.startsWith("data:")){let q=_s(I.slice(I.indexOf(",")+1)),F=p.querySelector("#b64_imglength");q!==null&&F&&(F.textContent=`Tamanho da imagem: ${Is(q)}`)}let _=P.getAttribute("width"),M=P.getAttribute("height");if((_===null||M===null)&&A.naturalWidth&&(_=String(A.width||A.naturalWidth),M=String(A.height||A.naturalHeight||"")),_!==null&&M!==null){c(p,"b64_width",_),c(p,"b64_height",M);let q=Number.parseInt(_,10),F=Number.parseInt(M,10);h.imgScal=!Number.isNaN(q)&&!Number.isNaN(F)&&F>0&&q>0?q/F:1}typeof I=="string"&&(I.startsWith("data:")?u(p,h,I):(c(p,"b64_url",I),h.ultimaUrl=I)),l(p,"b64_alt",P.getAttribute("alt")),l(p,"b64_hmargin",P.getAttribute("hspace")),l(p,"b64_vmargin",P.getAttribute("vspace")),l(p,"b64_border",P.getAttribute("border")),l(p,"b64_maxwidth",P.getAttribute("maxwidth")),l(p,"b64_maxheight",P.getAttribute("maxheight")),l(p,"b64_filter",P.getAttribute("filter"));let L=P.getAttribute("quality");if(typeof L=="string"&&L!==""){let q=Math.round(Number.parseFloat(L)*100);Number.isNaN(q)||c(p,"b64_quality",String(q))}switch(P.getAttribute("align")){case"top":case"text-top":c(p,"b64_align","top");break;case"baseline":case"bottom":case"text-bottom":c(p,"b64_align","bottom");break;case"left":c(p,"b64_align","left");break;case"right":c(p,"b64_align","right");break}}function C(p,h){let I=h.closest?.(".ck-widget")?.parentElement;if(I?.tagName!=="SPAN"||!I.getAttribute("style"))return;let A=Ls(I),_=ie=>{let Z=Number.parseInt(ie??"",10);return Number.isNaN(Z)?"":String(Z)},M=A.get("border"),[L,q]=M?M.split(/\s+/):[A.get("border-top-width"),A.get("border-top-style")];q&&q!=="none"&&l(p,"b64_border",_(L)),l(p,"b64_hmargin",_(A.get("margin-left"))),l(p,"b64_vmargin",_(A.get("margin-top"))),l(p,"b64_maxwidth",_(A.get("max-width"))),l(p,"b64_maxheight",_(A.get("max-height")));let F=A.get("filter")??"",G=/invert/.test(F)?"invert":/grayscale/.test(F)?"grayscale":/blur/.test(F)?"blur":/drop-shadow/.test(F)?"shadow":/sepia/.test(F)?"sepia":"";l(p,"b64_filter",G);let X=A.get("float"),oe=A.get("vertical-align");l(p,"b64_align",X==="left"||X==="right"?X:oe==="top"||oe==="bottom"?oe:"")}function k(p,h,P,I){let A=P.getAttribute("src");if(typeof A!="string"||A==="")return null;let _=P.getAttribute("data-width"),M=P.getAttribute("data-height"),L={src:A,attrs:{alt:i(p,"b64_alt").trim()},css:[]},q=!1,F=!1;for(let{k:ie,attr:Z,css:pe,minimo:ue}of Rs){let ae=i(p,`b64_${ie}`),R=ae,O=ae,Q=ae,K=pe;if(ie==="align"?ae==="top"||ae==="bottom"?K="vertical-align:#;":ae==="left"||ae==="right"?K="float:#;":R=null:ie==="filter"&&(Pn[ae]?K=Pn[ae]:R=null),ue!==void 0){let J=Number.parseInt(ae,10);Number.isNaN(J)||J<ue?R=null:ae.includes("%")?(O=`${J}%`,Q=`${J}%`):(O=String(J),Q=`${J}px`)}R!==null&&(ie==="width"&&_&&!I&&ae===h.autoW?L.attrs.width=_:ie==="height"&&M&&!I&&ae===h.autoH?L.attrs.height=M:(L.attrs[Z]=O,L.css.push(K.replace(/#/g,Q)),ie==="maxwidth"&&(q=!0),ie==="maxheight"&&(F=!0)))}q&&delete L.attrs.height,F&&delete L.attrs.width;let G=n(60),X=i(p,"b64_quality").trim(),oe=X!==""?Number.parseInt(X,10)*.01:G*.01;return Number.isNaN(oe)&&(oe=G*.01),oe=Math.round(Math.min(1,Math.max(0,oe))*100)/100,G>0&&(L.attrs.quality=String(oe)),L}function T(p,h){let P=p.attrs.width,I=P?`width:${/%$/.test(P)?P:`${Number.parseInt(P,10)}px`};`:"",A=Sn(p.src,{alt:p.attrs.alt??""},I),_=p.css.filter(M=>!/^(width|height):/.test(M)&&!/^(border|margin)[^:]*:0(px|%)?[ ;]/.test(M)).map(M=>M.replace(/object-fit:\s*contain;?/g,"")).filter(M=>M);return!h||!_.length?{html:A,estilos:_}:(_.some(M=>/^(margin|border)/.test(M))&&_.unshift("display:inline-block;"),{html:`<span style="${ne(_.join(""))}">${A}</span>`,estilos:_})}function N(p,h){return new Promise(P=>{if(!/^data:image\/(png|jpe?g|webp|bmp)/i.test(p)||!(h>0&&h<1))return P(p);let I=a();I.onload=()=>{try{let A=e.doc.createElement("canvas");A.width=I.naturalWidth,A.height=I.naturalHeight;let _=A.getContext("2d");if(!_)return P(p);_.fillStyle="#fff",_.fillRect(0,0,A.width,A.height),_.drawImage(I,0,0);let M=A.toDataURL("image/jpeg",h);P(M.length<p.length?M:p)}catch{P(p)}},I.onerror=()=>P(p),I.onabort=()=>P(p),I.src=p})}function z(p,h){try{let P=h.closest?.(".ck-widget"),I=P?p.editing.view.domConverter.mapDomToView(P):null;return I?p.editing.mapper.toModelElement(I):null}catch{return null}}function H(p,h,P){try{let I=z(p,h);if(!I||!/^image/.test(I.name))return!1;let A=I.name==="imageBlock"?"$root":"$block",_=p.data.toModel(p.data.processor.toView(P),A),M=null,L=F=>{if(!(M||!F.is?.("element"))){if(/^image/.test(F.name)){M=F;return}for(let G of F.getChildren())L(G)}};for(let F of _.getChildren())L(F);let q=M;return q?(p.model.change(F=>{if(q.name!==I.name){p.model.insertContent(_,p.model.createRangeOn(I));return}let G=new Set;for(let[X]of q.getAttributes())G.add(X);for(let X of Array.from(I.getAttributeKeys()))G.has(X)||F.removeAttribute(X,I);for(let[X,oe]of q.getAttributes())F.setAttribute(X,oe,I)}),!0):!1}catch(I){return console.warn("[SEIPro] Formatar imagem (SEI 5):",I instanceof Error?I.message:I),!1}}async function $(p,h,P){let I=p,_=(P?z(I,P):null)?.name==="imageBlock",L=!P||P.getAttribute("src")!==h.src?Number.parseFloat(h.attrs.quality??""):Number.NaN;h.src=await N(h.src,L);let q=T(h,!_);if(P&&H(I,P,q.html)){_&&q.estilos.length&&r(Ms);return}o.withEdit(p,()=>o.insertHtml(p,q.html))}function D(p,h,P){let I=!P||P.getAttribute("src")!==h.src,A=n(0),_=I&&A>0&&typeof t.qualityImages=="function";o.withEdit(p,()=>{if(P&&typeof P.setAttribute=="function"){P.setAttribute("src",h.src);for(let[M,L]of Object.entries(h.attrs))L!==""&&P.setAttribute(M,L);h.css.length&&P.setAttribute("style",h.css.join("")),_&&P.setAttribute(Mo,"1")}else{let M=_?{...h.attrs,[Mo]:"1"}:h.attrs;o.insertElement(p,Sn(h.src,M,h.css.join("")))}}),_&&setTimeout(()=>{try{for(let M of o.findInBody(p,"img")){if(!M.getAttribute(Mo))continue;M.removeAttribute(Mo);let L=M.getAttribute("quality");t.qualityImages?.(M,M,L?Number.parseFloat(L):A*.01)}}catch{}},0)}async function B(p,h,P){o.versao===5&&"model"in p?await $(p,h,P):D(p,h,P)}async function j(p,h,P,I){if(o.somenteLeitura(P))return o.recusarEscrita(),!1;let A=[...p.querySelectorAll("#b64_preview img.previewImage")];if(!A.length){let M=i(p,"b64_url").trim();if(!M)return r(Ss),!1;if(!xe(M)&&!/^data:image\//i.test(M))return r(Ps),!1;let L=e.doc.createElement("img");L.setAttribute("src",M);let q=k(p,h,L,I);return q&&await B(P,q,I),!0}let _=!1;for(let M of A){if(xe(M.getAttribute("src")??""))continue;let L=k(p,h,M,I);L&&(await B(P,L,I),_=!0)}return _?!0:(r(Ts),!1)}let U=(p,h={})=>g("input",{type:"text",id:p,autocomplete:"off",...h}),S=(p,h)=>g("select",{id:p},...h.map(([P,I])=>g("option",{value:P},I)));function y(p,h){let I=p!==null&&typeof p=="object"&&("model"in p||"insertElement"in p||"getSelection"in p)?p:o.getInstance(p??null);if(!I)return;let A=typeof e.win.FileReader<"u",M=(h&&h.nodeType===1?h:null)??w(I),L={imgScal:1,lock:!0,autoW:"",autoH:"",ultimaUrl:""},q=U("b64_url",{spellcheck:"false",placeholder:"https://\u2026"}),F=A?fe({id:"b64_urlcheckbox"},"URL da Imagem:"):null,G=[],X=null,oe=null;if(A){oe=g("input",{type:"file",id:"b64_file",accept:"image/*",multiple:!0,style:"display:none;"});let W=oe;X=g("div",{id:"b64_dropzone",class:"spro-zona dropFilePro",role:"button",tabindex:"0",...Cn(ee=>{ee.target?.getAttribute?.("id")!=="b64_file"&&typeof W.click=="function"&&W.click()})},g("span",{},"Arraste arquivos para c\xE1 ou clique para selecionar"),oe),G.push(V(null,{},fe({id:"b64_filecheckbox",checked:"checked"},"Navegar neste computador:"),X)),G.push(V(null,{para:"b64_url"},F,q))}else G.push(V("URL da Imagem:",{para:"b64_url"},q));let ie=re(...G,g("div",{id:"b64_loading",class:"spro-dica",role:"status","aria-live":"polite"}),g("div",{id:"b64_preview",class:"spro-previa lista dropFilePro","data-vazio":"Nenhuma imagem selecionada"}));ie.id="b64TabSource";let Z=U("b64_width"),pe=U("b64_height"),ue=g("input",{type:"number",id:"b64_quality",min:"1",max:"100",value:String(mt(t.qualidadeImagens))}),ae=re(V("Texto Alternativo",{para:"b64_alt",largo:!0},U("b64_alt")),le("tres",V("Largura",{para:"b64_width"},Z),V("Altura",{para:"b64_height"},pe),V(null,{},fe({id:"b64_lock",checked:"checked"},"Travar Propor\xE7\xF5es"))),le("tres",V("Margem Vertical",{para:"b64_vmargin"},U("b64_vmargin",{value:"0"})),V("Margem Horizontal",{para:"b64_hmargin"},U("b64_hmargin",{value:"0"})),V("Borda",{para:"b64_border"},U("b64_border",{value:"0"}))),le("tres",V("Largura M\xE1xima",{para:"b64_maxwidth"},U("b64_maxwidth",{value:"0"})),V("Altura M\xE1xima",{para:"b64_maxheight"},U("b64_maxheight",{value:"0"})),V("Alinhamento",{para:"b64_align"},S("b64_align",Ds))),le("tres",V("Qualidade da Imagem (1 = baixa / 100 = alta)",{para:"b64_quality"},ue),V("Filtro",{para:"b64_filter"},S("b64_filter",Ns)),V(null,{},g("div",{id:"b64_imglength",class:"spro-dica"}))));ae.id="b64TabProps";let R=Ce("b64",[["source","Imagem"],["props","Propriedades"]],{source:ie,props:ae}),O=g("button",{type:"button",class:"spro-botao primario"},M?"Aplicar":"Inserir"),Q=g("div",{id:"dialogUploadImgBase64Pro",class:"spro-form seipro-b64-dialog"},g("div",{id:"b64Tabs"},R.barra,g("div",{},...R.paineis)),g("div",{class:"spro-dialogo-rodape"},O));X&&oe&&(X.addEventListener("dragover",W=>{W.preventDefault(),W.stopPropagation()}),X.addEventListener("drop",W=>{W.preventDefault(),W.stopPropagation(),f(Q,L,W.dataTransfer?.files)}),oe.addEventListener("change",()=>f(Q,L,oe?.files)));let K=()=>{let W=q.value.trim();if(F){let ee=F.querySelector("input");ee&&(typeof ee.checked=="boolean"?ee.checked=!!W:W?ee.setAttribute("checked","checked"):ee.removeAttribute("checked"))}!W||W===L.ultimaUrl||(L.ultimaUrl=W,u(Q,L,W))};q.addEventListener("change",K),q.addEventListener("blur",K),d(Q,"b64_lock")?.addEventListener("change",()=>{L.lock=qs(d(Q,"b64_lock")),L.lock&&v(Q,L,"width")});for(let W of["input","keyup"]){Z.addEventListener(W,()=>L.lock&&v(Q,L,"width")),pe.addEventListener(W,()=>L.lock&&v(Q,L,"height"));for(let ee of["b64_vmargin","b64_hmargin","b64_border","b64_maxwidth","b64_maxheight"])d(Q,ee)?.addEventListener(W,()=>b(Q,ee))}M&&(E(Q,L,M),o.versao===5&&C(Q,M)),O.addEventListener("click",()=>{O.hasAttribute("disabled")||(O.setAttribute("disabled",""),j(Q,L,I,M).then(W=>{W&&J.fechar()}).catch(W=>r(`N\xE3o foi poss\xEDvel inserir a imagem: ${W instanceof Error?W.message:String(W)}`)).finally(()=>O.removeAttribute("disabled")))});let J=te(e.doc,{titulo:"Imagem",largura:760,conteudo:Q});R.selecionar(M?"props":"source")}return{initDialogUploadImgBase64:()=>{},getDialogUploadImgBase64:()=>{},openDialogUploadImgBase64:y}}};function Ie(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelElement(t):null}function Ze(e,o){let t=o?.root?.rootName;return!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[t]?.somenteLeitura}var $s='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V8h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H8V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M16.4 9.6l1.99 2a.75.75 0 0 1 0 1.06l-5.3 5.3a.75.75 0 0 1-.4.2l-2.4.4a.5.5 0 0 1-.57-.57l.4-2.4a.75.75 0 0 1 .2-.4l5.3-5.3a.75.75 0 0 1 1.06 0zm-.53 1.6l-4.6 4.6-.2 1.13 1.13-.2 4.6-4.6-.93-.93z"/></svg>',Os='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V9h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H9V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M11 11h8v1.5h-8zM11 14h8v1.5h-8zM11 17h8v1.5h-8z"/><path d="M13 10h1.5v3.5H13zM16.5 13h1.5v3.5h-1.5zM13.5 16h1.5v3.5h-1.5z"/></svg>',Hs=".ck-widget_selected img, .image_selected img, img.ck-widget_selected";function Mn(e){let o=e.adaptador,t=e.win,r=f=>Y(e.doc,f),n=[{nome:"seiProFormatarImagem",label:"Formatar imagem (SEI Pro)",rotuloMenu:"Formatar Imagem",icone:Os,executar:(f,w)=>{typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(f,w)}},{nome:"seiProEditarImagem",label:"Editar imagem (SEI Pro)",rotuloMenu:"Editar Imagem",icone:$s,executar:(f,w)=>i(null,w)}];function a(f){let w=o.getSelectionElement(f);if(w){if(w.tagName?.toLowerCase()==="img")return w;let E=w.querySelector?.("img");if(E)return E;let k=w.closest?.("figure, .image, .image-inline, .ck-widget")?.querySelector("img");if(k)return k}try{let E=o.findInBody(f,Hs);if(E.length)return E[0]}catch{}try{let E=o.findInBody(f,"img");if(E.length===1)return E[0]}catch{}return null}function s(f,w,E){try{let C=w.closest(".ck-widget"),k=C?Ie(f,C):null;if(k?.hasAttribute("src"))return f.model.change(T=>T.setAttribute("src",E,k)),!0}catch{}return!1}function d(f,w,E,C){if(!w||!C)return;if(o.versao!==5){o.withEdit(f,()=>w.setAttribute("src",C));return}let k=!1;if(o.withEdit(f,()=>{k=s(f,w,C)}),k)return;let T=!1;try{o.transformBodyHtml(f,N=>{if(typeof N!="string"||!E)return N;let z=N.indexOf(E);return z===-1?N:(T=!0,N.slice(0,z)+C+N.slice(z+E.length))})}catch{}if(!T){try{w.setAttribute("src",C)}catch{}r("A imagem foi editada, mas a grava\xE7\xE3o no SEI 5 pode n\xE3o persistir. Verifique antes de salvar.")}}function i(f,w){if(!e.checkOpcao("editarimagens"))return;let E=f,C=E&&typeof E=="object"&&E.nodeType===void 0?E:o.getInstance(E??null);if(!C)return;let k=w||a(C),T=k?.getAttribute("src");if(!k||typeof T!="string"){r("Selecione uma imagem para editar.");return}if(o.somenteLeitura(C)){o.recusarEscrita();return}let N=Math.max(320,Math.min((t.innerWidth||905)-5,900)),z=Math.max(320,Math.min((t.innerHeight||700)-170,900)),H=!1,$=null,D=()=>$?.fechar(),B=y=>{y&&(o.somenteLeitura(C)?o.recusarEscrita():d(C,k,T,y)),D()},j=g("div",{id:"ImageEditorPro",style:`width:100%;height:${z}px;`}),U=g("button",{type:"button",id:"ImageEditorProAplicar",class:"spro-botao primario",onclick:()=>{let y=t.imgEditor;if(!y||typeof y.getCurrentImgData!="function")return D();B(y.getCurrentImgData()?.imageData?.imageBase64)}},"Aplicar");$=te(e.doc,{titulo:"Editar Imagem",conteudo:g("div",{style:`width:min(${N}px,calc(100vw - 80px));`},j,g("div",{class:"spro-barra fim"},U)),aoFechar:()=>{H=!0;try{t.imgEditor?.terminate?.()}catch{}t.imgEditor=null}});let S=()=>{if(H)return;let y=t.FilerobotImageEditor;if(typeof y>"u"){D(),r("N\xE3o foi poss\xEDvel carregar o editor de imagem.");return}let{TABS:p,TOOLS:h}=y,P=new y(j,{source:T,onSave:I=>B(I?.imageBase64),annotationsCommon:{fill:"#ff0000"},Text:{text:`${t.NAMESPACE_SPRO??""}...`},translations:{"toolbar.adjust":"Ajustes"},language:"pt",tabsIds:[p.ADJUST,p.ANNOTATE,p.FINETUNE,p.FILTERS,p.RESIZE,p.WATERMARK],defaultTabId:p.ADJUST,defaultToolId:h.TEXT,loadableDesignState:!1,observePluginContainerSize:!0});P.render({onClose:()=>{try{P.terminate?.()}catch{}D()}}),t.imgEditor=P,setTimeout(()=>{j.style.height=`${z}px`},500)};typeof t.checkLoadFileRobot=="function"?t.checkLoadFileRobot(S):S()}function c(f,w){try{let E=w.closest(".ck-widget"),C=E?Ie(f,E):null;C&&f.model.change(k=>k.setSelection(C,"on"))}catch{}}function l(f){let w=f.model.document.selection.getSelectedElement();if(!w?.is("element")||!/^image/.test(w.name))return null;let E=f.editing.mapper.toViewElement(w),C=E?f.editing.view.domConverter.mapViewToDom(E):null;return C?C.tagName==="IMG"?C:C.querySelector("img"):null}function m(f){if(!f?.ui||!f.plugins?.has("WidgetToolbarRepository"))return!1;let E=f.plugins.get("WidgetToolbarRepository")._toolbarDefinitions?.get("image");if(!E)return!1;let C=f.ui.componentFactory,k=n[0];if(!k||C.has(k.nome))return!0;let T=null;try{T=C.create("imageTextAlternative").constructor}catch{}if(!T)return!1;for(let z of n)C.add(z.nome,H=>{let $=new T(H);return $.set({label:z.label,icon:z.icone,tooltip:!0,withText:!1}),$.bind("isEnabled").to(f,"isReadOnly",D=>!D),$.on("execute",()=>z.executar(f,l(f))),$});let N=n.map(z=>z.nome);if(Array.isArray(E.itemsConfig)&&!E.itemsConfig.includes(N[0])&&E.itemsConfig.push("|",...N),E.initialized&&E.view?.items){let z=null;for(let H of E.view.items)if(H.element?.classList.contains("ck-toolbar__separator")){z=H;break}if(z)try{E.view.items.add(new z.constructor(f.locale))}catch{}for(let H of N)E.view.items.add(C.create(H))}return!0}function x(f){f?.model&&o.addContextMenu(f,w=>{let E=w&&(w.nodeType===1?w:w.parentElement),C=E?.closest?.(".ck-widget"),k=E?.tagName==="IMG"?E:C?.querySelector("img")??null;return!k||f.isReadOnly?[]:n.map(T=>({label:T.rotuloMenu,action:()=>{c(f,k),T.executar(f,k)}}))})}function v(){}function b(){return{imgEditor:null,openImageEditorPro:i,initDialogImageEditorPro:()=>{e.checkOpcao("editarimagens")&&void 0},getDialogImageEditorPro:v,menuImagemCK5Pro:x}}function u(){o.waitReady(3e4).then(f=>{o.versao!==5||!e.checkOpcao("editarimagens")||m(f)}).catch(()=>{})}return{globais:b,iniciar:u}}var In={id:"image-editor",globais:e=>Mn(e).globais(),iniciar:e=>Mn(e).iniciar()};var _n="Nenhum documento encontrado! Confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet e tente novamente.",zs="https://docs.google.com/feeds/download/documents/export/Export?id=",Bs="https://docs.google.com/spreadsheets/d/e/";function Rn(e){for(let o of[...e.childNodes])o.nodeType===8?o.parentNode?.removeChild(o):Rn(o)}function Ln(e){for(;e.firstChild;)e.parentNode?.insertBefore(e.firstChild,e);e.parentNode?.removeChild(e)}function Fs(e,o){let t=o(`<!doctype html><html><body>${e}</body></html>`),r=t.body;for(let n of r.querySelectorAll("link, script, style, meta"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("o\\:p"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a.msocomanchor"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll('div[style="mso-element:comment-list"]'))n.parentNode?.removeChild(n);Rn(r);for(let n of r.querySelectorAll("p.MsoNormal")){let a=n.getAttribute("align")==="center"?"Texto_Centralizado":"Texto_Justificado_Recuo_Primeira_Linha";n.classList.remove("MsoNormal"),n.removeAttribute("align"),n.removeAttribute("style"),n.classList.add(a);for(let d of[...n.querySelectorAll("span")])Ln(d);let s=(d,i,c)=>{if((d.textContent??"").replace(/\u00a0/g," ").trim()!==""||d.querySelector("*")){let l=t.createElement("span");l.setAttribute("style",i);let m=t.createElement(c);for(;d.firstChild;)m.append(d.firstChild);l.append(m),d.parentNode?.insertBefore(l,d),d.parentNode?.insertBefore(t.createTextNode(" "),d)}d.parentNode?.removeChild(d)};for(let d of[...n.querySelectorAll("del")])s(d,"color:#FF0000;","s");for(let d of[...n.querySelectorAll("ins")])s(d,"color:#0000FF;","u")}for(let n of[...r.querySelectorAll(".WordSection1")])Ln(n);return r.innerHTML}function js(e,o){let t=o(e),r=t.body??t.documentElement;for(let n of r.querySelectorAll("link, script, style, meta, title"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a[href]")){let a=n.getAttribute("href")??"";if(a.includes("https://www.google.com/url?q="))try{let s=new URL(a).searchParams.get("q");s&&(a=s)}catch{}n.setAttribute("href",a),n.setAttribute("target","_blank"),n.setAttribute("rel","noreferrer")}return r.innerHTML}var Dn={id:"importar-doc",globais(e){let o=e.adaptador,t=e.win,r=E=>Y(e.doc,E),n=E=>new e.win.DOMParser().parseFromString(E,"text/html"),a=E=>(e.fetch??e.win.fetch.bind(e.win))(E),s=null;function d(){return t.mammoth?Promise.resolve():(s??=new Promise(E=>{let C=e.doc.createElement("script");C.src=`${e.base}js/lib/mammoth.browser.min.js`,C.onload=()=>E(),C.onerror=()=>E(),e.doc.head.append(C)}),s)}async function i(){return Ao(e.doc),hr(Co())("Substituir todo o conte\xFAdo atual do documento pelo conte\xFAdo importado?","Substituir","Voltar")}function c(E,C,k){let T=k??o.getInstance();T&&(o.withEdit(T,()=>{if(C.substituir)o.setData(T,E);else{let N=o.getSelectionParagraph(T);N?o.insertHtmlBefore(T,N,E):o.insertHtml(T,E)}}),setTimeout(()=>{l(T),t.enableButtonSavePro?.()},0))}function l(E){let C=E,k=C&&(C.model||C.name)?C:o.getInstance();k&&o.transformBodyHtml(k,T=>Fs(T,n))}async function m(E,C){let k=await E.arrayBuffer();return new TextDecoder(C?"windows-1252":"utf-8").decode(k)}async function x(E){return await d(),t.mammoth?(await t.mammoth.convertToHtml({arrayBuffer:await E.arrayBuffer()})).value:(r("Conversor de Word n\xE3o carregado. Tente novamente em instantes."),null)}async function v(E,C,k){let T=E.name.split(".").pop()?.toLowerCase()??"";if(T!=="docx"&&T!=="html"&&T!=="htm")return r("Formato n\xE3o suportado. Use um arquivo .docx ou .html"),!1;if(C.substituir&&!await i())return!1;try{let N=T==="docx"?await x(E):await m(E,C.windows1252);return N===null?!1:(c(N,C,k),C.trocarCampos&&setTimeout(()=>t.replaceDadosEditor?.(null),500),!0)}catch{return r("N\xE3o foi poss\xEDvel ler o arquivo. Confira se ele n\xE3o est\xE1 corrompido."),!1}}async function b(E,C,k,T){let N=T??o.getInstance();if(o.versao===4&&typeof t.loadGoogleDocs=="function"&&t.iframeEditor)return t.loadGoogleDocs(E,t.iframeEditor,C),!0;if(!N)return r("Editor n\xE3o encontrado."),!1;if(k&&!await i())return!1;try{let z=await a(E),H=z.ok?await z.text():"";return H?(c(js(H,n),{substituir:k},N),!0):(r(_n),!1)}catch{return r(_n),!1}}function u(E,C,k){let T=/\/d\/(.*?)(\/|$)/.exec(E);return T?b(`${zs}${T[1]}&exportFormat=html`,"docs",C,k):(r("Endere\xE7o do documento inv\xE1lido!"),Promise.resolve(!1))}function f(E,C,k){let T=/\/e\/(.*?)(\/|$)/.exec(E);return T?b(`${Bs}${T[1]}/pubhtml`,"sheets",C,k):(r("Endere\xE7o da planilha inv\xE1lido!"),Promise.resolve(!1))}function w(E){try{t.setParamEditor?.(E)}catch{}let C=o.getInstance(E);if(!C)return;d();let k=g("input",{type:"file",id:"fileInputImportHTMLDocx",accept:".docx,.html,.htm"}),T=(p,h,P)=>fe({id:p,...P?{checked:"checked"}:{}},h),N=re(V("Arquivo do computador",{para:"fileInputImportHTMLDocx",dica:"Aceita Word (.docx) e HTML (.html)."},k),V("Op\xE7\xF5es",{},T("replaceText","Substituir todo o documento pelo conte\xFAdo externo",!0),T("replaceTags","Substituir campos din\xE2micos no documento (se dispon\xEDvel)",!0),T("importWord","Corrigir erros de codifica\xE7\xE3o de documentos Word (acentos quebrados em .html)",!1))),z=g("input",{type:"text",id:"urlGDocs",placeholder:"https://docs.google.com/document/d/\u2026",autocomplete:"off",spellcheck:"false"}),H=re(V("Endere\xE7o do Google Docs",{para:"urlGDocs"},z),T("replaceTextDocs","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRDOC.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),$=g("input",{type:"text",id:"urlGSheets",placeholder:"https://docs.google.com/spreadsheets/d/e/\u2026",autocomplete:"off",spellcheck:"false"}),D=re(V("Endere\xE7o do Google Planilhas (Publicar na Web)",{para:"urlGSheets"},$),T("replaceTextSheets","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se a planilha est\xE1 publicada na web. O endere\xE7o publicado \xE9 diferente do endere\xE7o da planilha. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRPLANILHA.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),B="arquivo",j=Ce("imp",[["arquivo","Word ou HTML"],["docs","Google Docs"],["sheets","Google Planilhas"]],{arquivo:N,docs:H,sheets:D},p=>{B=p}),U=p=>Nn(e.doc.querySelector(`#${p}`)),S=g("button",{type:"button",class:"spro-botao primario"},"Inserir");S.addEventListener("click",()=>{(async()=>{let p=!1;if(B==="arquivo"){let h=k.files?.[0];if(!h)return void r("Escolha um arquivo .docx ou .html.");p=await v(h,{substituir:U("replaceText"),trocarCampos:U("replaceTags"),windows1252:U("importWord")},C)}else if(B==="docs"){let h=z.value.trim();if(!h)return void r("Informe o endere\xE7o do Google Docs.");p=await u(h,U("replaceTextDocs"),C)}else{let h=$.value.trim();if(!h)return void r("Informe o endere\xE7o da planilha publicada.");p=await f(h,U("replaceTextSheets"),C)}p&&y.fechar()})()});let y=te(e.doc,{titulo:"Inserir conte\xFAdo externo",largura:640,conteudo:g("div",{class:"spro-form"},j.barra,g("div",{},...j.paineis),g("div",{class:"spro-dialogo-rodape"},S))});j.selecionar("arquivo"),k.focus({preventScroll:!0})}return{importDocPro:w,getGoogleDocs:(E,C,k)=>u(E,_e(e.doc,"replaceTextDocs"),k),getGoogleSheets:(E,C,k)=>f(E,_e(e.doc,"replaceTextSheets"),k),importGoogleByUrl:(E,C,k)=>b(E,C,_e(e.doc,C==="sheets"?"replaceTextSheets":"replaceTextDocs"),k),handleFileImport:(E,C,k)=>E[0]?v(E[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},k):Promise.resolve(!1),converterDocxParaHtml:(E,C,k)=>E[0]?v(E[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:!1,windows1252:!1},k):Promise.resolve(!1),loadFileImportHTML:(E,C,k)=>E[0]?v(E[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},k):Promise.resolve(!1),loadFileImportEditor:(E,C,k)=>c(E,{substituir:_e(e.doc,"replaceText")},k),wordToSEI:l}}};function Nn(e){return e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1}function _e(e,o){let t=e.querySelector(`#${o}`);return t?Nn(t):o.startsWith("replaceText")}var Qs="https://latex.codecogs.com/png.latex?",Us="https://pt.wikipedia.org/wiki/Ajuda:Guia_de_edi%C3%A7%C3%A3o/F%C3%B3rmulas_TeX",Vs="https://editor.codecogs.com/",qn={id:"latex",globais(e){let o=null,t=e.imagemParaDataUri??(i=>To(e.win,i)),r=i=>Y(e.doc,i);function n(){let i=o;if(!i)return;let c=i.texto.value;i.geracao+=1;let l=i.geracao;if(i.previa.replaceChildren(),i.pronta=!1,i.falhou=!1,c==="")return;let m=g("img",{src:`${Qs}${encodeURI(c)}`});i.previa.append(m),t(m.getAttribute("src")??"").then(x=>{o!==i||i.geracao!==l||(m.setAttribute("src",x),m.className="img-base64",i.pronta=!0)},()=>{o===i&&i.geracao===l&&(i.falhou=!0)})}function a(){let i=o;if(!i)return!1;let c=i.texto.value;if(c==="")return r("Digite a equa\xE7\xE3o"),!1;if(i.falhou)return r("N\xE3o foi poss\xEDvel carregar a imagem da equa\xE7\xE3o"),!1;let l=i.previa.querySelector("img");if(!i.pronta||!l)return r("Aguarde a equa\xE7\xE3o carregar e tente de novo"),!1;let m=i.ed,x=`<img class="img-base64" src="${ne(l.getAttribute("src")??"")}" alt="${ne(c)}">`;return e.adaptador.withEdit(m,()=>e.adaptador.insertHtml(m,x)),!0}function s(i){let c=e.adaptador.getInstance(i);if(!c)return;let l=g("textarea",{id:"MathText",rows:"4",placeholder:"\\frac{a}{b} + \\sqrt{x^2}",spellcheck:"false"});l.addEventListener("input",n);let m=$e({id:"latexPreview"},{vazio:"A equa\xE7\xE3o aparece aqui"});m.classList.add("papel");let x=te(e.doc,{titulo:"Inserir Equa\xE7\xE3o",aoFechar:()=>{o=null},conteudo:Fe(Se("Equa\xE7\xE3o em LaTeX",l),m,ce("Consulte o ",g("a",{href:Us,target:"_blank",rel:"noopener noreferrer"},"Guia de edi\xE7\xE3o/F\xF3rmulas TeX")," para utilizar a linguagem LaTeX. Se preferir, utilize um ",g("a",{href:Vs,target:"_blank",rel:"noopener noreferrer"},"editor visual de equa\xE7\xF5es LaTeX"),"."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{a()&&x.fechar()}},"Inserir")))});o={ed:c,texto:l,previa:m,geracao:0,pronta:!1,falhou:!1};let v=String(e.win.getSelection?.()??"").trim();v!==""&&(l.value=v,n())}function d(){}return{updatePreviewLatex:n,openDialogLatex:s,getDialogLatex:d}}};var fo="https://legis.seipro.app/v1",Gs=50,Ws={lei:"Lei","lei.complementar":"LC",decreto:"Dec","decreto.lei":"DecLei","medida.provisoria":"Mp","emenda.constitucional":"Ec","decreto.legislativo":"DecLeg",resolucao:"Res"};function Ks(e){let o=String(e??""),t=o.split(","),r=/(\d{4})\s*$/.exec(o);return t.length>1&&r?`${(t[0]??"").trim()}, de ${r[1]}`:o}function Js(e){let o=String(e??"").replace(/\s+/g," ").trim();for(;/\s*\([^()]*\)$/.test(o);)o=o.replace(/\s*\([^()]*\)$/,"").trim();return!o||o===o.toUpperCase()?"":o}var Xs=e=>xe(e)?e:"";function $n(e){return{sigla:e.tipo==="constituicao"?"Cf":(Ws[e.tipo??""]??String(e.tipo??"").replace(/[^A-Za-z]/g,""))+String(e.numero??"").replace(/[^0-9-]/g,""),titulo:e.titulo||e.titulo_curto||"",curto:e.titulo_curto||Ks(e.titulo),apelido:Js(e.apelido),url:Xs(e.url||(e.urn?`https://normas.leg.br/?urn=${e.urn}`:"")),ementa:e.ementa||"",revogada:e.situacao==="revogada"}}function On(e,o){let t=ne,r=o?t(e.curto||e.titulo):t(e.titulo)+(e.apelido?`&nbsp;(${t(e.apelido)})`:""),n=e.url?` href="${t(e.url)}" target="_blank"`:"";return`<a class="ancoraSei legisSeiPro" data-norma="${t(e.sigla)}" data-normafull="${t(e.titulo)}" data-index="0"${n}>${r}</a>`}async function gt(e,o,t){let r=new URLSearchParams({per_page:String(Gs)});for(let[d,i]of Object.entries(t))i!==""&&i!==null&&i!==void 0&&r.set(d,String(i));let n=await e(`${o}/normas?${r}`);if(!n.ok)throw new Error(`HTTP ${n.status}`);let a=await n.json(),s=(a?.itens??[]).map($n);return{total:a?.total??s.length,normas:s}}async function ft(e,o,t,r=!1){let n=[];for(let s of t){let d=String(s??"").trim().slice(0,60);d&&!n.includes(d)&&n.push(d)}let a={};if(!n.length)return a;try{let s=await e(`${o}/normas/resolver`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refs:n.slice(0,200)})});if(!s.ok){if(r)throw new Error(`HTTP ${s.status}`);return a}let d=await s.json();for(let[i,c]of Object.entries(d?.resultados??{}))c&&(a[i]=$n(c))}catch(s){if(r)throw s}return a}var bt=e=>({ano:"exato",ate:"ate",apos:"apos"})[e]??"exato";function ht(e){let o=String(e??"").split(/[/-]/)[0]?.replace(/[^0-9]+/g,"");return o?Number.parseInt(o,10):""}function Hn(e){let o=String(e??"").toLowerCase();return/emenda constitucional|\bec\b/.test(o)?"emenda.constitucional":/decreto legislativo/.test(o)?"decreto.legislativo":/lei complementar|\blc\b/.test(o)?"lei.complementar":/decreto-lei|decreto lei|\bdl\b/.test(o)?"decreto.lei":/medida provis[o\u00f3]ria|\bmp\b/.test(o)?"medida.provisoria":/decreto|\bdec\b/.test(o)?"decreto":/\blei\b/.test(o)?"lei":""}var Zs=[["",""],["Lei","lei"],["Lei Complementar","lei.complementar"],["Decreto","decreto"],["Decreto-Lei","decreto.lei"],["Medida Provis\xF3ria","medida.provisoria"],["Emenda Constitucional","emenda.constitucional"],["Decreto Legislativo","decreto.legislativo"]],Ys=[["",""],["No ano","ano"],["At\xE9 o ano de...","ate"],["Ap\xF3s o ano de...","apos"]],el=[["",""],["ANTAQ","Antaq"],["Cade","Cade"],["PRF","PRF"],["TSE","Tse"],["TRE RR","Trerr"],["TJ RR","TJRR"],["CNJ","CNJ"]],ol=[["",""],["Acordo/Plano/Ato/Nota","acord"],["Ata e Certid\xF5es de Julgamento","atas"],["Constitui\xE7\xE3o Estadual","ce"],["Decreto Estadual","decest"],["Edital","Edit"],["Enunciado Administrativo","enumadm"],["Emenda Constitucional","ec"],["Emenda Regimental","er"],["Emendas","Emenda"],["Instru\xE7\xE3o Normativa","in"],["Instru\xE7\xE3o Normativa Conjunta","resconj"],["Lei Complementar Estadual","lce"],["Lei Estadual","leiest"],["Lei Municipal","leimun"],["Nota T\xE9cnica","nt"],["Orienta\xE7\xE3o Normativa","on"],["Portaria","port"],["Portaria Conjunta","portconj"],["Portaria Interministerial","portinter"],["Portaria Interinstitucional","portinst"],["Provimento","prov"],["Recomenda\xE7\xE3o","Rec"],["Regimento Interno","regim"],["Resolu\xE7\xE3o Normativa","rn"],["Resolu\xE7\xE3o","res"],["Resolu\xE7\xE3o Conjunta","resconj"],["S\xFAmula Administrativa","sum"]],tl=[["",""],["C\xF3digo Brasileiro de Aeron\xE1utica","Lei7565/1986"],["C\xF3digo Brasileiro de Telecomunica\xE7\xF5es","Lei4117/1962"],["C\xF3digo Civil","Lei10406/2002"],["C\xF3digo Comercial","Lei556/1850"],["C\xF3digo de Defesa do Consumidor","Lei8078/1990"],["Constitui\xE7\xE3o Federal","Cf"],["C\xF3digo Florestal","Lei12651/2012"],["Consolida\xE7\xE3o das Leis do Trabalho","DecLei5452/1943"],["C\xF3digo de \xC1guas","Dec24643/1934"],["C\xF3digo Eleitoral","Lei4737/1965"],["C\xF3digo de Minas","DecLei227/1967"],["C\xF3digo Penal","DecLei2848/1940"],["C\xF3digo de Processo Civil","Lei13105/2015"],["C\xF3digo Penal Militar","DecLei1001/1969"],["C\xF3digo de Processo Penal","DecLei3689/1941"],["C\xF3digo de Processo Penal Militar","DecLei1002/1969"],["C\xF3digo de Tr\xE2nsito Brasileiro","Lei9503/1997"],["C\xF3digo Tribut\xE1rio Nacional","Lei5172/1966"],["Estatuto da Crian\xE7a e do Adolescente","Lei8069/1990"],["Estatuto da Cidade","Lei10257/2001"],["Estatuto do Desarmamento","Lei10826/2003"],["Estatuto do Idoso","Lei10741/2003"],["Estatuto da Igualdade Racial","Lei12288/2010"],["Estatuto do \xCDndio","Lei6001/1973"],["Estatuto da Juventude","Lei12852/2013"],["Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte","LC123/2006"],["Estatuto dos Militares","Lei6880/1980"],["Estatuto dos Museus","Lei11904/2009"],["Estatuto da Advocacia e da Ordem dos Advogados do Brasil (OAB)","Lei8906/1994"],["Estatuto da Pessoa com Defici\xEAncia","Lei13146/2015"],["Estatuto dos Refugiados","Lei9474/1997"],["Estatuto da Terra","Lei4504/1964"],["Estatuto de Defesa do Torcedor","Lei10671/2003"]],zn="Servi\xE7o de legisla\xE7\xE3o indispon\xEDvel no momento. Tente novamente mais tarde.",Bn="Nenhuma legisla\xE7\xE3o encontrada";function rl(e){let o=e.replace(/(\r\n|\n|\r)/gm," ").trim();/[A-Z]/.test(o)&&o===o.toUpperCase()&&(o=o.charAt(0)+o.toLocaleLowerCase().slice(1));let t=o.length>170;return{curta:t?`${o.replace(/^(.{170}\S*)[\s\S]*/,"$1")}...`:o,completa:o,longa:t}}var Fn={id:"legis",globais(e){let o=e.adaptador,t=H=>Y(e.doc,H),r=(H,$)=>(e.fetch??e.win.fetch.bind(e.win))(H,$),n=[],a=null,s=0,d=null;function i(H,$){ft(r,fo,H??[]).then($)}function c(H,$){let D=$??o.getInstance();if(!D||!H)return;let B=o.findInBody(D,"a").some(U=>H.url&&U.getAttribute("href")===H.url||U.getAttribute("data-norma")===H.sigla),j=o.saveSelection(D);o.focus(D),j&&o.restoreSelection(D,j),o.withEdit(D,()=>{o.insertElement(D,On(H,B))})}function l(H,$){let D=$??d??o.getInstance();D&&ft(r,fo,[H],!0).then(B=>{let j=B[String(H??"").trim()];if(!j)return t(Bn);c(j,D)},()=>t(zn))}function m(H,$){let D=rl(H.ementa),B=H.url?g("a",{class:"spro-link",href:H.url,target:"_blank",rel:"noopener noreferrer"},H.titulo," \u2197"):g("span",{},H.titulo),j=g("button",{type:"button",class:"spro-botao pequeno","data-legis-idx":String($),onclick:()=>C(j)},"Adicionar"),U=y=>g("button",{type:"button",class:"spro-botao-texto",onclick:p=>k(p.currentTarget)},y),S=g("div",{class:H.revogada?"searchLegis_linha spro-resultado revogada":"searchLegis_linha spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},B,H.apelido?g("span",{class:"spro-resultado-apelido"},` (${H.apelido})`):null,H.revogada?g("span",{class:"spro-selo"},"Revogada"):null),j));return D.completa&&S.append(g("p",{class:"searchLegis_ementa spro-ementa"},`${D.curta} `,D.longa?U("mais"):null),g("p",{class:"searchLegis_ementafull spro-ementa",style:"display:none;"},`${D.completa} `,U("menos"))),S}let x=H=>g("div",{class:"spro-aviso-inline spro-resultado-aviso"},H);function v(H,$,D,B){n=$;let j=H.querySelector("#searchLegis_result");if(!j)return;let U=[];B&&U.push(x(B)),U.push(...$.map((y,p)=>m(y,p))),D>$.length?U.push(x(`Mostrando ${$.length} de ${D} resultados. Restrinja sua pesquisa.`)):$.length||U.push(x("Nenhum resultado encontrado :(")),j.replaceChildren(...U),j.style.display="";let S=H.querySelector("#searchLegis_load");S&&(S.style.display="none")}function b(H){let $=H.querySelector("#searchLegis_load");$&&($.style.display="none"),t(zn)}let u=(H,$)=>H.querySelector(`#${$}`)?.value??"",f=(H,$)=>{let D=H.querySelector("#searchLegis_load");D&&(D.style.display=$?"":"none")};function w(H){let $=H?.closest(".spro-legis")??e.doc.querySelector(".spro-legis");if(!$)return;let D=u($,"legis_anoNorma").trim();f($,!0);let B=$.querySelector("#searchLegis_result");B&&(B.style.display="none"),s+=1;let j=s;gt(r,fo,{q:u($,"legis_termoNorma").trim(),tipo:u($,"legis_tipoNorma"),numero:ht(u($,"legis_numeroNorma")),ano:D,periodo:D?bt(u($,"legis_periodoNorma")):""}).then(U=>j===s&&v($,U.normas,U.total),()=>j===s&&b($))}function E(H,$,D,B,j,U){f(H,!0),s+=1;let S=s;gt(r,fo,{tipo:$,numero:D,ano:B,periodo:B?bt(j):""}).then(({normas:y,total:p})=>{S===s&&(f(H,!1),y.length===1&&p<=1?(a?.(),c(y[0],U)):y.length?v(H,y,p||y.length,`H\xE1 ${p||y.length} normas com esse n\xFAmero. Escolha abaixo ou informe o ano.`):t(Bn))},()=>S===s&&b(H))}function C(H){let $=n[Number.parseInt(H?.getAttribute("data-legis-idx")??"",10)];if(!$)return;let D=d??void 0;a?.(),c($,D)}function k(H){let $=H?.closest(".searchLegis_linha"),D=$?.querySelector(".searchLegis_ementa"),B=$?.querySelector(".searchLegis_ementafull");if(!D||!B)return;let j=D.style.display==="none";D.style.display=j?"":"none",B.style.display=j?"none":""}function T(H,$,D,B=!1){return V(H,{para:$,largo:B},g("select",{id:$},...D.map(([j,U])=>g("option",{value:U},j===""?"Selecione\u2026":j))))}function N(H,$,D="text",B=!1){return V(H,{para:$,largo:B},g("input",{type:D,id:$,autocomplete:"off"}))}function z(H){let $=H??o.getInstance();if(!$)return;n=[];let D=[["federal","Legisla\xE7\xE3o Federal"],["infra","Norma Infralegal"],["lista","Lista de Normas"]],B=g("span",{id:"searchLegis_load",class:"spro-dica",style:"display:none;"},"Pesquisando\u2026"),j={federal:g("div",{class:"spro-form"},le("duas",T("Tipo de legisla\xE7\xE3o","legis_tipoNorma",Zs),N("N\xFAmero","legis_numeroNorma","number"),T("Per\xEDodo da publica\xE7\xE3o","legis_periodoNorma",Ys),N("Ano da publica\xE7\xE3o","legis_anoNorma","number"),N("Palavras-chave do conte\xFAdo","legis_termoNorma","text",!0)),g("div",{class:"spro-barra fim"},B,g("button",{type:"button",id:"searchLegis_uiElement",class:"spro-botao",title:"Pesquisar",onclick:A=>w(A.currentTarget)},"Pesquisar")),g("div",{id:"searchLegis_result",class:"spro-resultados",style:"display:none;"})),infra:g("div",{class:"spro-form"},le("duas",T("Autoridade signat\xE1ria","legis_orgaoInfraNorma",el),T("Tipo de legisla\xE7\xE3o","legis_tipoInfraNorma",ol),N("N\xFAmero da norma","legis_numeroInfraNorma","number"))),lista:g("div",{class:"spro-form"},T("Nome da legisla\xE7\xE3o","legis_nomeNorma",tl))},U=Ce("legis",D,j),S=U.selecionar,y=g("div",{class:"spro-form spro-legis"},U.barra,g("div",{},...U.paineis),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let A=u(y,"legis_tipoNorma"),_=ht(u(y,"legis_numeroNorma")),M=u(y,"legis_tipoInfraNorma"),L=u(y,"legis_numeroInfraNorma"),q=u(y,"legis_nomeNorma");if(A!==""&&_!=="")return E(y,A,_,u(y,"legis_anoNorma").trim(),u(y,"legis_periodoNorma"),$);if(M!==""&&L!==""){let F=(L.includes("/")?L.split("/")[0]??"":L).replace(/[^0-9-]+/g,"");l(u(y,"legis_orgaoInfraNorma")+M+F,$)}else if(q!=="")l(q,$);else return t("Informe o tipo e o n\xFAmero da norma, ou escolha uma norma da lista.");a?.()}},"Inserir")));d=$;let p=te(e.doc,{titulo:"Adicionar link de legisla\xE7\xE3o",largura:640,conteudo:y,aoFechar:()=>{s+=1,d=null}});a=()=>p.fechar(),S("federal"),y.querySelector("#legis_tipoNorma")?.focus({preventScroll:!0});let h=o.getSelectedText($)||"",P=Hn(h),I=y.querySelector("#legis_tipoNorma");if(P&&I&&(I.value=P),/\d/.test(h)){let A=h.includes("/")?h.split("/")[0]??"":h;A=h.includes(",")?h.split(",")[0]??"":A;let _=y.querySelector("#legis_numeroNorma");_&&(_.value=/\d/.test(A)?A.replace(/\D/g,""):"");let M=/(?:\/|\bde\s+)(\d{4})\b/.exec(h),L=y.querySelector("#legis_anoNorma");M&&L&&(L.value=M[1]??"")}try{let A=e.win;e.verifyOpcao("substituiselecao")&&typeof A.setChosenInCke=="function"&&A.setChosenInCke()}catch{}}return{resolverNormasLegisPro:i,sendLegisSEI:l,insertLegisSEI:C,getLegisSEI(H){let $=o.getInstance(H);$&&z($)},getSearchLegisMore:k,getSearchLegis:w,getDialogLegisSEI:()=>{}}}};function vt(e,o){let t=e.adaptador;return t.versao===5?t.getInstance():t.getAllInstances().find(r=>t.getBodyContainer(r)?.ownerDocument===o.ownerDocument)??t.getInstance()}function xt(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelRange(e.editing.view.createRangeOn(t)):null}function Ye(e,o,t,r){let n=e.adaptador.versao===5?!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[r?.root?.rootName]?.somenteLeitura:e.adaptador.somenteLeitura(o);return n&&e.adaptador.recusarEscrita(),n}function jn(e,o){return o.isConnected?!0:(Y(e.doc,"O link n\xE3o est\xE1 mais no documento."),!1)}function Qn(e,o){if(!jn(e,o))return!1;let t=vt(e,o);if(!t)return!1;if(e.adaptador.versao===5){let r=t,n=xt(r,o);return n?Ye(e,t,o,n)?!1:(r.model.change(a=>a.setSelection(n)),r.execute("unlink"),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Ye(e,t,o,null)?!1:(e.adaptador.withEdit(t,()=>o.replaceWith(...Array.from(o.childNodes))),!0)}function Un(e,o,t,r){if(!jn(e,o))return!1;let n=vt(e,o);if(!n)return!1;if(e.adaptador.versao===5){let a=n,s=xt(a,o);return s?Ye(e,n,o,s)?!1:(a.model.change(d=>{d.setSelection(s),a.model.insertContent(d.createText(t,{linkHref:r}))}),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Ye(e,n,o,null)?!1:(e.adaptador.withEdit(n,()=>{o.setAttribute("href",r),o.setAttribute("data-cke-saved-href",r),o.textContent=t}),!0)}function nl(e,o){let t=[],r=s=>{for(let d of Array.from(s.childNodes))d.nodeType===3?t.push(d):r(d)};r(e);let[n,...a]=t;if(!n){e.textContent=o;return}n.textContent=o;for(let s of a)s.parentNode?.removeChild(s)}function yt(e,o){let t=0,r=[];for(let{a,texto:s}of o){let d=vt(e,a);if(d)if(e.adaptador.versao===5){let i=xt(d,a);if(!i||Ye(e,d,a,i))continue;r.push({a,texto:s,intervalo:i,ed:d})}else{if(Ye(e,d,a,null))continue;nl(a,s),t+=1}}let n=r[0]?.ed;return n&&n.model.change(a=>{for(let{a:s,texto:d,intervalo:i}of[...r].reverse()){let c={},l=[...i.getItems?.()??[]].find(m=>typeof m.getAttributes=="function");if(l)for(let[m,x]of l.getAttributes())c[m]=x;c.linkHref=s.getAttribute("href")??"",a.remove(i),a.insertText(d,c,i.start),t+=1}}),t}var al="position:fixed;z-index:2147483000;display:flex;gap:10px;align-items:center;max-width:90%;padding:6px 12px;font:13px sans-serif;background:#fff;color:#1155cc;border:1px solid #ccc;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.2);",Vn=new WeakMap,il=e=>{let o=Vn.get(e);if(o)return o;let t={balao:null};return Vn.set(e,t),t},sl=e=>e.length>50?`${e.replace(/^(.{50}[^\s]*).*/,"$1")}...`:e;function Gn(e){let o=il(e),t=v=>Y(e.doc,v);function r(v){let b=o.balao;if(b){if(!v){let u=!1;try{u=b.el.matches(":hover")}catch{u=!1}if(u)return}b.el.remove(),o.balao=null}}function n(){if(o.balao)return o.balao.link;let v=e.adaptador.getInstance();return(v?e.adaptador.getSelectionElement(v):null)?.closest("a[href]")??null}async function a(v){try{await(e.areaDeTransferencia??e.win.navigator.clipboard).writeText(v),t("Link copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o link")}}function s(v,b){r(!0);let u=v?.closest?.("a[href]"),f=u?.getAttribute("href")??"";if(!u||!xe(f))return;let w=g("a",{href:f,target:"_blank",rel:"noopener noreferrer",title:u.textContent??"",style:"color:inherit;text-decoration:underline;"},g("strong",{},sl(f))),E=(T,N,z)=>g("button",{type:"button",class:T,title:N,style:"background:none;border:0;color:#777;cursor:pointer;font:inherit;padding:0 2px;text-decoration:underline;",onclick:z},N),C=g("div",{class:"linkDisplayPro",style:al},w,E("spro-copiar","Copiar",()=>void a(f)),E("spro-editar","Editar",()=>l()),E("spro-remover","Remover",()=>d()));e.doc.body.append(C),o.balao={el:C,link:u};let k=u.getBoundingClientRect?.();if(k){let T=u.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),N=C.getBoundingClientRect?.().width??0,z=Math.max(8,Math.min(k.left+(T?.left??0),(e.win.innerWidth||0)-N-8));C.style.left=`${z}px`,C.style.top=`${k.bottom+(T?.top??0)+4}px`}}function d(v,b){let u=n();u&&(Qn(e,u),r(!0))}function i(v,b){let u=n()?.getAttribute("href");u&&xe(u)&&e.win.open(u,"_blank","noopener,noreferrer")}function c(v,b){let u=n()?.getAttribute("href");u&&a(u)}function l(){let v=n();if(!v)return;let b=g("input",{type:"text",id:"linkProNome",autocomplete:"off"}),u=g("input",{type:"text",id:"linkProUrl",placeholder:"https://",autocomplete:"off",spellcheck:"false"});b.value=v.textContent??"",u.value=v.getAttribute("href")??"";let f=te(e.doc,{titulo:"Editar link",conteudo:Fe(Se("Texto do link",b),Se("Endere\xE7o (URL)",u),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=u.value.trim(),E=b.value.trim()||w;if(w==="")return t("Digite um link");if(ct.test(w))return t("O link informado \xE9 inv\xE1lido.");Un(e,v,E,w)&&(r(!0),f.fechar())}},"Salvar")))})}function m(){e.adaptador.versao===5&&e.doc.addEventListener("mousedown",v=>{let b=v.target;if(!b||o.balao?.el.contains(b))return;let u=b.closest?.("a[href]");u&&b.closest(".ck-editor__editable_inline")&&e.checkOpcao("editarlinks")?s(u):r(!1)},!0)}return{globais:{showLinkTips:s,hideLinkTips:v=>r(!1),openLinkPro:i,removeLinkPro:d,copyLinkPro:c,editLinkPro:v=>l(),openDialogLinkPro:l,getDialogLinkPro:()=>{}},iniciar:m}}var Wn={id:"link-pro",globais:e=>Gn(e).globais,iniciar:e=>Gn(e).iniciar()};var Et=300,Io={pausa:500,assentar:900,espia:150,limiteDialogo:8e3},ll="\\d[\\d.\\-]{3,}\\d\\/(?:19|20)\\d{2}-\\d{2}",cl="00000.000000/0000-00",Kn="Converter n\xFAmeros SEI em links";function dl(e){return String(e).replace(/\d+|\D/g,o=>/\d/.test(o)?`\\d{${o.length}}`:o.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"))}function ul(e){return new RegExp(`\\b(${e.map(o=>`\\d{${o}}`).join("|")})\\b`,"g")}function pl(e){return new RegExp(`(?<![\\w./]|\\d-)(?:${e.join("|")})(?![\\w]|[./-]\\d)`,"g")}function ml(e,o){let t=[];o.processo.lastIndex=0;for(let n=o.processo.exec(e);n!==null;n=o.processo.exec(e))t.push({numero:n[0],tipo:"processo",proprio:n[0]===o.processoAtual,inicio:n.index,fim:n.index+n[0].length});let r=t.slice();o.documento.lastIndex=0;for(let n=o.documento.exec(e);n!==null;n=o.documento.exec(e)){let a=n.index,s=a+n[0].length;r.some(d=>a<d.fim&&s>d.inicio)||t.push({numero:n[0],tipo:"documento",proprio:!1,inicio:a,fim:s})}return t.sort((n,a)=>n.inicio-a.inicio)}function kt(e){let o={};for(let t of e)o[t.numero]=(o[t.numero]??0)+1;return o}function gl(e,o,t){let r=e.slice(Math.max(0,o-40),o).replace(/\s+/g," "),n=e.slice(t,t+40).replace(/\s+/g," ");return`${o>40?"...":""}${r}\u2039${e.slice(o,t)}\u203A${n}${t+40<e.length?"...":""}`}function fl(e){let o=[],t=n=>{let a=n.pai??n.no,s=o.indexOf(a);return s===-1&&(o.push(a),s=o.length-1),s};return e.map(n=>({oc:n,chave:t(n)})).sort((n,a)=>n.chave!==a.chave?n.chave-a.chave:a.oc.inicio-n.oc.inicio).map(n=>n.oc)}var Jn=e=>e===1?"n\xFAmero":"n\xFAmeros";function Xn(e){return typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked")}function Zn(e,o){e.checked=o,o?e.setAttribute("checked","checked"):e.removeAttribute("checked")}var wt=e=>new Promise(o=>setTimeout(o,e)),_o=(e,o)=>String(e).slice(0,o),Yn={id:"link-sei-lote",globais(e){let o=e.adaptador,t=e.win,r=S=>Y(e.doc,S),n=()=>o.versao===5,a=!1,s=()=>e.win.location?.search??"";function d(){let S=t.dadosProcessoPro??{};if(S.propProcesso)return S;try{let y=new URLSearchParams(s()).get("id_procedimento"),p=typeof t.sessionStorageRestorePro=="function"?t.sessionStorageRestorePro("dadosSessionProcessoPro"):null;if(y&&Array.isArray(p)){for(let h of p)if(h?.propProcesso&&String(h.propProcesso.hdnIdProcedimento)===y)return h}}catch{}return S}function i(){let S=[],y=d().listDocumentos;for(let p of Array.isArray(y)?y:[]){let h=String(p?.nr_sei??"").replace(/\D/g,"");h.length>=5&&h.length<=12&&!S.includes(h.length)&&S.push(h.length)}return S.length?S.sort((p,h)=>p-h):[7,8]}function c(){let S=d().propProcesso;return S?String(S.txtProtocoloExibir||S.hdnProtocoloFormatado||"").trim():""}function l(){let S=c(),y=[ll];S.replace(/\D/g,"").length>=8&&y.unshift(dl(S));let p=i();return{tamanhos:p,processoAtual:S,exemploProcesso:S||cl,documento:ul(p),processo:pl(y)}}let m=(S,y)=>ml(S,y).map(p=>({...p,trecho:gl(S,p.inicio,p.fim)}));function x(S){let y=[];try{y=Array.from(S.model.document.getRootNames())}catch{return[]}let p=e.win.INFRA_EDITOR_CONFIG?.rootsAttributes;return y.filter(h=>{if(h==="$graveyard"||p?.[h]?.somenteLeitura)return!1;let P=null;try{P=S.ui?.getEditableElement?.(h)}catch{P=null}return P??=e.doc.getElementById(h),!P?.classList.contains("ck-read-only")})}function v(S,y){let p=[];for(let h of x(S)){let P=S.model.document.getRoot(h);if(!P)continue;let I=S.model.createRangeIn(P).getItems();for(let A=I.next();!A.done;A=I.next()){let _=A.value;if(!_.is?.("$textProxy"))continue;let M=_.textNode?.parent,L=_.startOffset??0;for(let q of m(String(_.data??""),y))p.push({...q,pai:M,inicio:L+q.inicio,fim:L+q.fim})}}return p}function b(S){let y=o.getAllInstances().filter(p=>!o.somenteLeitura(p)&&!!o.getBodyContainer(p));return y.length?y:o.somenteLeitura(S)?[]:[S]}function u(S,y){for(let p of Array.from(S.childNodes))if(p.nodeType===3)y.push(p);else if(p.nodeType===1){let h=p.tagName.toLowerCase();h!=="a"&&h!=="script"&&h!=="style"&&u(p,y)}}function f(S,y){let p=[];for(let h of b(S)){let P=o.getBodyContainer(h);if(!P?.ownerDocument)continue;let I=[];u(P,I);for(let A of I)for(let _ of m(A.nodeValue??"",y))p.push({..._,inst:h,no:A})}return p}let w=(S,y)=>n()?v(S,y):f(S,y);function E(S){return n()?x(S).length===0:b(S).length===0}async function C(S){let y=t.INFRA_EDITOR_CONFIG?.sei?.urlBuscarProtocoloSei;if(!y)return{erro:"O SEI n\xE3o exp\xF4s o endere\xE7o de consulta de protocolo"};try{let p=new URLSearchParams(s()),h=`idProtocoloDigitado=${encodeURIComponent(S)}&idProcedimento=${encodeURIComponent(p.get("id_procedimento")??"")}&idDocumento=${encodeURIComponent(p.get("id_documento")??"")}`,I=await(e.fetch??e.win.fetch.bind(e.win))(new URL(y,e.win.location.href).href,{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"},body:h}),A=new TextDecoder("iso-8859-1").decode(await I.arrayBuffer()),_=new e.win.DOMParser().parseFromString(A,"text/xml"),M=_.querySelector("erro");if(M)return{erro:M.getAttribute("descricao")||"Protocolo n\xE3o encontrado."};let L={};for(let q of Array.from(_.querySelectorAll("complemento")))L[q.getAttribute("nome")??""]=q.textContent??"";return L.IdProtocolo?{idProtocolo:L.IdProtocolo,formatado:L.ProtocoloFormatado||S,identificacao:L.Identificacao||""}:{erro:"Resposta do SEI sem o identificador do protocolo"}}catch(p){return{erro:`Falha ao consultar o SEI: ${_o(p,80)}`}}}async function k(S,y){let p=await C(y.numero);return p.erro||S.model.change(h=>{let P=h.createRange(h.createPositionAt(y.pai,y.inicio),h.createPositionAt(y.pai,y.fim)),I=h.createElement("SEILink",{id:`lnkSei${p.idProtocolo}`,text:p.formatado??y.numero});h.remove(P),h.insert(I,h.createPositionAt(y.pai,y.inicio))}),p}function T(S,y){let p=y.inst??S,h=t.CKEDITOR?.dom;if(!h||!y.no)throw new Error("CKEditor 4 indispon\xEDvel");p.focus();let P=new h.range(p.document),I=new h.text(y.no);P.setStart(I,y.inicio),P.setEnd(I,y.fim),p.getSelection()?.selectRanges([P]),o.execCommand(y.inst??S,"linkseiDialog")}async function N(){let S=Date.now()+Io.limiteDialogo,y=()=>{try{return t.CKEDITOR?.dialog?.getCurrent()??null}catch{return null}};for(;y()&&Date.now()<=S;)await wt(Io.espia);try{y()?.hide()}catch{}}async function z(S){let y=t.alert,p=[];t.alert=h=>{p.push(String(h))};try{return{resultado:await S(),avisos:p}}finally{t.alert=y}}function H(S,y,p,h,P){let I=kt(w(S,l()));for(let L of Object.keys(P))I[L]&&(I[L]=Math.max(0,I[L]-(P[L]??0)));let A=new Set(p.map(L=>L.numero)),_=h.length?String(h[0]).replace(/\s+/g," ").trim():"O SEI n\xE3o converteu este n\xFAmero",M=0;for(let L of y)(I[L.numero]??0)>0&&(I[L.numero]=(I[L.numero]??0)-1,M++,A.has(L.numero)||(p.push({numero:L.numero,motivo:_}),A.add(L.numero)));return{total:y.length,falhas:p,semLink:M}}async function $(S,y,p){let h=fl(y),P=[],I=async()=>{for(let A of h){if(n()){let _=await k(S,A);_.erro&&P.push({numero:A.numero,motivo:_.erro})}else try{T(S,A),await N()}catch(_){P.push({numero:A.numero,motivo:_o(_,90)})}await wt(Io.pausa)}};try{let A=await z(I);return await wt(Io.assentar),H(S,h,P,A.avisos,p)}catch(A){return H(S,h,P.concat([{numero:"-",motivo:_o(A,90)}]),[],p)}}function D(S,y){let p=0,h=0;for(let I of S)I.tipo==="processo"&&h++;p=S.length-h;let P=[];return p&&P.push(g("strong",{},String(p)),` de documento (${y.tamanhos.join(" ou ")} d\xEDgitos, como os documentos deste processo)`),h&&(P.length&&P.push(" e "),P.push(g("strong",{},String(h))," de processo")),P}function B(S){let y=S.total-S.semLink,p=P=>`${P} ${P===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}`;if(!S.falhas.length){r(`${p(y)} em link.`);return}let h=g("div",{class:"spro-resultados",id:"linkSeiLoteFalhas"},...S.falhas.map(P=>g("div",{class:"spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},P.numero,g("span",{class:"spro-selo aviso"},P.motivo))))));te(e.doc,{titulo:Kn,largura:560,conteudo:re(g("div",{id:"linkSeiLoteResumo"},ce(`${y} de ${S.total} ${S.total===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}.`)),g("p",{class:"spro-subtitulo"},"Ficaram sem link"),h)})}function j(S,y,p,h,P){let I=y.some(Z=>Z.proprio),A=y.map((Z,pe)=>fe({class:"linkSeiLoteItem","data-i":String(pe),...Z.proprio?{}:{checked:"checked"}},g("span",{class:"spro-item-corpo"},g("b",{},Z.numero),g("small",{},Z.proprio?"este processo":Z.tipo),g("span",{class:"spro-trecho"},Z.trecho)))),_=g("div",{class:"spro-checklist",id:"linkSeiLoteLista"},...A),M=()=>Array.from(_.querySelectorAll("input.linkSeiLoteItem")),L=g("span",{id:"linkSeiLoteContagem",class:"spro-dica"}),q=()=>{let Z=M().filter(Xn).length;L.textContent=`${Z} de ${y.length} marcados`};_.addEventListener("change",q),q();let F=De("Marcar todos",()=>{for(let Z of M())Zn(Z,!0);q()},{id:"linkSeiLoteTodos"}),G=De("Desmarcar todos",()=>{for(let Z of M())Zn(Z,!1);q()},{id:"linkSeiLoteNenhum"}),X=g("button",{type:"button",class:"spro-botao primario",id:"linkSeiLoteConverter"},"Converter"),oe=re(ce("Encontrei ",g("strong",{},String(y.length)),` ${Jn(y.length)} neste texto: `,...D(y,p),"."),ce(`Desmarque o que n\xE3o for documento ou processo do SEI.${I?" O n\xFAmero deste pr\xF3prio processo vem desmarcado.":""} Cada n\xFAmero marcado \xE9 uma consulta ao servidor.`),P>0?ce(`Foram listadas as primeiras ${Et} ocorr\xEAncias; converta e abra de novo para tratar as ${P} restantes.`):null,g("div",{class:"spro-barra"},g("div",{class:"spro-linha"},F,G),L),_,g("div",{class:"spro-barra fim"},X));oe.id="linkSeiLoteBox";let ie=te(e.doc,{titulo:Kn,largura:620,conteudo:oe});X.addEventListener("click",()=>{let Z=M().filter(Xn).map(ae=>y[Number.parseInt(ae.getAttribute("data-i")??"",10)]).filter(ae=>!!ae);if(ie.fechar(),!Z.length)return;let pe=kt(Z),ue={};for(let ae of Object.keys(h))ue[ae]=(h[ae]??0)-(pe[ae]??0);a=!0,r(`Convertendo ${Z.length} ${Jn(Z.length)}...`),$(S,Z,ue).then(B).catch(ae=>r(`N\xE3o foi poss\xEDvel converter: ${_o(ae,90)}`)).finally(()=>{a=!1})})}function U(S){let y=o.getInstance(S);if(!y)return;if(a){r("J\xE1 h\xE1 uma convers\xE3o em andamento. Aguarde o fim para iniciar outra.");return}if(E(y)){o.recusarEscrita();return}let p=l(),h=w(y,p);if(!h.length){r(`Nenhum n\xFAmero de documento (${p.tamanhos.join(" ou ")} d\xEDgitos) ou de processo (como ${p.exemploProcesso}) foi encontrado no texto. Os que j\xE1 s\xE3o link n\xE3o entram na conta.`);return}let P=kt(h),I=Math.max(0,h.length-Et);I&&(h=h.slice(0,Et)),j(y,h,p,P,I)}return{converterNumerosSeiEmLotePro:U}}};var ea="spro_estilos_frequentes_v1";function eo(e){if(!e)return{};try{let o=e.getItem(ea);if(!o)return{};let t=JSON.parse(o);if(!t||typeof t!="object"||Array.isArray(t))return{};let r={};for(let[n,a]of Object.entries(t))if(typeof a=="number"&&a>0)r[n]={count:Math.floor(a),last:0};else if(a&&typeof a=="object"){let s=a;typeof s.count=="number"&&s.count>0&&(r[n]={count:Math.floor(s.count),last:typeof s.last=="number"?s.last:0})}return r}catch{return{}}}function oo(e,o,t=Date.now()){let r=String(e??"").trim();if(!r||!o)return;let n=eo(o);n[r]={count:(n[r]?.count??0)+1,last:t};try{o.setItem(ea,JSON.stringify(n))}catch{}}function bo(e,o,t=8){let r=[],n=new Set;for(let c of e){let l=String(c??"").trim();!l||n.has(l)||(n.add(l),r.push(l))}let a=new Map(r.map((c,l)=>[c,l])),s=t>0?r.filter(c=>(o[c]?.count??0)>0):[];s.sort((c,l)=>{let m=o[c],x=o[l];return x.count-m.count||x.last-m.last||(a.get(c)??0)-(a.get(l)??0)});let d=s.slice(0,t),i=new Set(d);return{frequentes:d,outros:r.filter(c=>!i.has(c))}}var de="spro-mini-toolbar",oa="seipro-mini-toolbar-css",to=8,ta=10,bl=160,Lo={left:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],center:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],right:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],justify:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]]},ro={seta:{formas:[["path",{d:"m6 9 6 6 6-6"}]],traco:"2"},outdent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m7 9.5-3 2.5 3 2.5"}]]},indent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m4 9.5 3 2.5-3 2.5"}]]},numberedList:{formas:[["path",{d:"M10 6h10M10 12h10M10 18h10"}],["path",{d:"M4 6h1.5v4M4 10h3M4 15.5c0-.8.7-1.5 1.5-1.5s1.5.6 1.5 1.4c0 1-3 2.6-3 2.6h3"}]]},bulletedList:{formas:[["path",{d:"M9 6h11M9 12h11M9 18h11"}],["circle",{cx:"5",cy:"6",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"12",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"18",r:"1.1",fill:"currentColor",stroke:"none"}]]},bold:{formas:[["path",{d:"M7 5h6a3.5 3.5 0 0 1 0 7H7z"}],["path",{d:"M7 12h7a3.5 3.5 0 0 1 0 7H7z"}]],traco:"2.2"},italic:{formas:[["path",{d:"M10 5h8M6 19h8M14 5l-4 14"}]],traco:"1.9"},underline:{formas:[["path",{d:"M7 5v6a5 5 0 0 0 10 0V5"}],["path",{d:"M5 19h14"}]]},left:{formas:Lo.left},center:{formas:Lo.center},right:{formas:Lo.right},justify:{formas:Lo.justify},corTexto:{formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#cc0000",stroke:"none"}]],traco:"2"},corFundo:{formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#f1c232",stroke:"none"}]]}},hl=[{nome:"Autom\xE1tico",valor:""},{nome:"Preto",valor:"#000000"},{nome:"Cinza escuro",valor:"#434343"},{nome:"Cinza",valor:"#666666"},{nome:"Vermelho escuro",valor:"#990000"},{nome:"Vermelho",valor:"#cc0000"},{nome:"Laranja",valor:"#e69138"},{nome:"Verde",valor:"#38761d"},{nome:"Azul",valor:"#1155cc"},{nome:"Azul escuro",valor:"#0b5394"},{nome:"Roxo",valor:"#674ea7"}],vl=[{nome:"Sem cor",valor:""},{nome:"Amarelo",valor:"#ffff00"},{nome:"Amarelo suave",valor:"#fff2cc"},{nome:"Verde suave",valor:"#d9ead3"},{nome:"Ciano suave",valor:"#d0e0e3"},{nome:"Azul suave",valor:"#cfe2f3"},{nome:"Roxo suave",valor:"#d9d2e9"},{nome:"Rosa suave",valor:"#f4cccc"},{nome:"Cinza claro",valor:"#e6e6e6"}],ho={bold:{ck5:"bold",ck4:"bold",titulo:"Negrito"},italic:{ck5:"italic",ck4:"italic",titulo:"It\xE1lico"},underline:{ck5:"underline",ck4:"underline",titulo:"Sublinhado"},numberedList:{ck5:"numberedList",ck4:"numberedlist",titulo:"Lista numerada"},bulletedList:{ck5:"bulletedList",ck4:"bulletedlist",titulo:"Lista com marcadores"},outdent:{ck5:"outdent",ck4:"outdent",titulo:"Diminuir recuo"},indent:{ck5:"indent",ck4:"indent",titulo:"Aumentar recuo"}};function xl(e,o,t,r,n){let a=o||260,s=t||70,d=e.left+e.width/2-a/2;d=Math.max(to,Math.min(d,Math.max(to,r-a-to)));let i=e.top-s-ta,c=i>=to?i:Math.min(e.bottom+ta,Math.max(to,n-s-to));return{left:Math.round(d),top:Math.round(c)}}var yl=[`#${de} { --mb-fundo: var(--spro-fundo, #ffffff); --mb-hover: var(--spro-fundo-3, #edf2fa); --mb-ativo-fundo: var(--spro-destaque-medio, #d3e3fd); --mb-ativo-cor: var(--spro-destaque, #0b57d0); --mb-texto: var(--spro-texto, #202124); --mb-suave: var(--spro-suave, #5f6368); --mb-borda: var(--spro-borda, #dadce0); position: fixed; z-index: calc(var(--ck-z-panel, 1000) - 1); display: none; flex-direction: column; gap: 3px; padding: 5px 6px; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 12px; box-shadow: 0 6px 22px rgba(0,0,0,.16); font: 500 12px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; user-select: none; }`,`html.dark-mode #${de}, .dark-mode #${de}, [data-spro-tema="escuro"] #${de} { --mb-fundo: var(--spro-fundo, #1f242b); --mb-hover: var(--spro-fundo-3, #2d343e); --mb-ativo-fundo: var(--spro-destaque-medio, rgba(121,172,255,.22)); --mb-ativo-cor: var(--spro-destaque, #79acff); --mb-texto: var(--spro-texto, #e6edf3); --mb-suave: var(--spro-suave, #9aa4b2); --mb-borda: var(--spro-borda, #363e49); box-shadow: 0 8px 24px rgba(0,0,0,.45); }`,`#${de}.spro-mb-visivel { display: flex; }`,`#${de} .spro-mb-linha { display: flex; align-items: center; gap: 2px; }`,`#${de} .spro-mb-sep { width: 1px; height: 18px; background: var(--mb-borda); margin: 0 3px; flex: none; }`,`#${de} .spro-mb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 3px; height: 28px; min-width: 28px; padding: 0 5px; border: 1px solid transparent; border-radius: 7px; background: transparent; color: var(--mb-texto); cursor: pointer; font: inherit; }`,`#${de} .spro-mb-btn:hover:not(:disabled) { background: var(--mb-hover); }`,`#${de} .spro-mb-btn:disabled { opacity: .4; cursor: default; }`,`#${de} .spro-mb-btn.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${de} .spro-mb-btn svg { width: 16px; height: 16px; flex: none; }`,`#${de} .spro-mb-btn svg.spro-mb-caret { width: 11px; height: 11px; opacity: .75; }`,`#${de} .spro-mb-estilo { min-width: 118px; max-width: 156px; justify-content: space-between; padding: 0 7px; border-color: var(--mb-borda); border-radius: 8px; }`,`#${de} .spro-mb-estilo-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; flex: 1; }`,`#${de} .spro-mb-popover { position: absolute; top: calc(100% + 5px); left: 0; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.2); padding: 6px; }`,`#${de}.spro-mb-embaixo .spro-mb-popover { top: auto; bottom: calc(100% + 5px); }`,`#${de} .spro-mb-lista-estilos { width: 240px; max-height: 240px; overflow-y: auto; overscroll-behavior: contain; }`,`#${de} .spro-mb-grupo-titulo { display: block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--mb-suave); padding: 6px 8px 3px; }`,`#${de} .spro-mb-item-estilo { display: block; box-sizing: border-box; width: 100%; min-height: 28px; margin: 1px 0; text-align: left; border: 0; border-radius: 6px; background: transparent; color: var(--mb-texto); padding: 5px 8px; font: 400 12.5px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`,`#${de} .spro-mb-item-estilo:hover, #${de} .spro-mb-item-estilo:focus-visible { background: var(--mb-hover); }`,`#${de} .spro-mb-item-estilo.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${de} .spro-mb-grade-cores { display: grid; grid-template-columns: repeat(5, 22px); gap: 5px; }`,`#${de} .spro-mb-cor { width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--mb-borda); cursor: pointer; padding: 0; }`,`#${de} .spro-mb-cor-limpar { grid-column: 1 / -1; height: 24px; border-radius: 6px; border: 1px solid var(--mb-borda); background: transparent; color: var(--mb-texto); font-size: 11px; cursor: pointer; }`,`#${de} .spro-mb-alinhar { display: flex; gap: 3px; }`].join(`
`);function El(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function ra(e,o,t){try{if(e===5){let n=o?.commands?.get?.(ho[t].ck5);return{habilitado:!!n?.isEnabled,ativo:!!n?.value}}let r=o?.getCommand?.(ho[t].ck4);return!r||o.readOnly?{habilitado:!1,ativo:!1}:{habilitado:r.state!==0,ativo:r.state===1}}catch{return{habilitado:!1,ativo:!1}}}function sa(e){let o=[];try{e?.getStylesSet?.(t=>{Array.isArray(t)&&(o=t)})}catch{}return o.filter(t=>typeof t?.name=="string"&&t.name.trim())}function na(e,o){let t={nomes:[],atual:"",habilitado:!1};try{if(e.adaptador.versao===5){let d=o?.commands?.get?.("estilo"),i=El(o,"EstiloEditing");if(d&&i?.getEstilosPermitidos){let m=o.model.document.selection.anchor?.root?.rootName,x=i.getEstilosPermitidos(m).map(v=>v.nome);return{nomes:x,atual:typeof d.value=="string"?d.value:"",habilitado:!!d.isEnabled&&x.length>0}}let c=o?.commands?.get?.("style"),l=o?.config?.get?.("style.definitions");if(c&&Array.isArray(l)){let m=l.map(v=>v?.name).filter(v=>typeof v=="string"&&!!v),x=Array.isArray(c.value)&&typeof c.value[0]=="string"?c.value[0]:"";return{nomes:m,atual:x,habilitado:!!c.isEnabled&&m.length>0}}return t}let r=sa(o),a=(e.adaptador.getSelectionParagraph(o)?.getAttribute("class")??"").trim().split(/\s+/)[0]??"",s=a?r.find(d=>d.attributes?.class===a)?.name??a:"";return{nomes:r.map(d=>d.name),atual:s,habilitado:!o?.readOnly&&r.length>0}}catch{return t}}function kl(e,o,t){try{if(e.adaptador.versao===5){let s=o?.commands?.get?.("estilo");if(s)return s.isEnabled?(o.execute("estilo",t),o.editing?.view?.focus?.(),s.value===t):!1;let d=o?.commands?.get?.("style");return d?.isEnabled?(o.execute("style",{styleName:t}),o.editing?.view?.focus?.(),Array.isArray(d.value)&&d.value.includes(t)):!1}if(o?.readOnly)return!1;let r=sa(o).find(s=>s.name===t);if(!r)return!1;e.adaptador.withEdit(o,()=>e.adaptador.applyStyle(o,r));let n=r.attributes?.class,a=!n||(e.adaptador.getSelectionParagraph(o)?.classList.contains(n)??!1);return a&&e.verifyOpcao("estilosfrequentes")&&oo(t,e.win.localStorage),a}catch{return!1}}function wl(e,o,t,r){if(e.adaptador.versao===5){if(!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled)return;o.execute(t==="fundo"?"fontBackgroundColor":"fontColor",r?{value:r}:{});return}let n=e.win.CKEDITOR?.style;if(!n||o?.readOnly)return;let a=t==="fundo"?"background-color":"color";e.adaptador.withEdit(o,()=>{r?o.applyStyle(new n({element:"span",styles:{[a]:r}})):o.removeStyle(new n({element:"span",styles:{[a]:"#(color)"}},{color:"inherit"}))})}function aa(e,o,t){try{if(e.adaptador.versao===5)return!!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled;let r=t==="fundo"?"BGColor":"TextColor";return!o?.readOnly&&!!e.win.CKEDITOR?.style&&!!(o?.ui?.items?.[r]??o?.ui?.get?.(r))}catch{return!1}}var ia="http://www.w3.org/2000/svg";function Cl(e){let o=e.doc,t=e.adaptador,r=null,n=null,a=null,s=null,d=null,i=!1,c=[];function l(D,B){let j=o.createElementNS(ia,"svg"),U={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":D.traco??"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false"};B&&(U.class=B);for(let[S,y]of Object.entries(U))j.setAttribute(S,y);for(let[S,y]of D.formas){let p=o.createElementNS(ia,S);for(let[h,P]of Object.entries(y))p.setAttribute(h,P);j.appendChild(p)}return j}function m(D){D.addEventListener("mousedown",B=>{B.preventDefault(),B.stopPropagation()})}function x(D,B,j,U="",S=!1){let y=o.createElement("button");return y.type="button",y.className=`spro-mb-btn${U?` ${U}`:""}`,y.title=D,y.setAttribute("aria-label",D),m(y),y.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation(),y.disabled||j(y)}),B&&y.appendChild(l(B)),S&&y.appendChild(l(ro.seta,"spro-mb-caret")),y}function v(){n?.remove(),n=null}function b(D,B){let j=n?.__ancora===D;if(v(),j||!r)return;let U=o.createElement("div");U.className="spro-mb-popover",U.__ancora=D,m(U),B(U),r.appendChild(U),n=U;let S=Math.max(0,(r.offsetWidth||0)-(U.offsetWidth||0));U.style.left=`${Math.min(D.offsetLeft||0,S)}px`}function u(){if(!a||!s)return;let D=na(e,d);a.textContent=D.atual||"Estilo",s.disabled=!D.habilitado}function f(){for(let D of c)D();u()}function w(D){v();let{habilitado:B}=ra(t.versao,d,D);if(B){try{t.versao===5?d.execute(ho[D].ck5):d.execCommand(ho[D].ck4)}catch(j){console.warn("[SEIPro] mini barra:",j)}f()}}function E(D){let B=x(ho[D].titulo,ro[D],()=>w(D));return B.dataset.comando=D,c.push(()=>{let j=ra(t.versao,d,D);B.disabled=!j.habilitado,B.classList.toggle("is-active",j.ativo),B.setAttribute("aria-pressed",String(j.ativo))}),B}function C(D){b(D,B=>{let j=o.createElement("div");j.className="spro-mb-lista-estilos",j.setAttribute("role","listbox");let{nomes:U,atual:S}=na(e,d),y=e.verifyOpcao("estilosfrequentes")?bo(U,eo(e.win.localStorage)):{frequentes:[],outros:U},p=(h,P)=>{if(P.length){if(h){let I=o.createElement("div");I.className="spro-mb-grupo-titulo",I.textContent=h,j.appendChild(I)}for(let I of P){let A=o.createElement("button");A.type="button",A.className=`spro-mb-item-estilo${I===S?" is-active":""}`,A.setAttribute("role","option"),A.textContent=I,A.title=I,m(A),A.addEventListener("click",_=>{_.preventDefault(),_.stopPropagation(),v(),kl(e,d,I)&&f()}),j.appendChild(A)}}};y.frequentes.length?(p("Mais usados",y.frequentes),p("Demais estilos",y.outros)):p("",y.outros),B.appendChild(j)})}function k(D,B){b(D,j=>{let U=o.createElement("div");U.className="spro-mb-grade-cores";for(let S of B==="fundo"?vl:hl){let y=o.createElement("button");y.type="button",S.valor?(y.className="spro-mb-cor",y.style.backgroundColor=S.valor,y.title=S.nome,y.setAttribute("aria-label",S.nome)):(y.className="spro-mb-cor-limpar",y.textContent=S.nome),m(y),y.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation(),v(),wl(e,d,B,S.valor)}),U.appendChild(y)}j.appendChild(U)})}function T(D){let B=[["left","Alinhar \xE0 esquerda"],["center","Centralizar"],["right","Alinhar \xE0 direita"],["justify","Justificar"]];b(D,j=>{let U=o.createElement("div");U.className="spro-mb-alinhar";for(let[S,y]of B)U.appendChild(x(y,ro[S],()=>{v(),e.win.setAlignText?.(null,S)}));j.appendChild(U)})}function N(){if(r?.isConnected)return r;if(!o.getElementById(oa)){let h=o.createElement("style");h.id=oa,h.textContent=yl,(o.head||o.documentElement).appendChild(h)}c.length=0;let D=o.createElement("div");D.id=de,D.setAttribute("data-spro-ui",""),D.setAttribute("role","toolbar"),D.setAttribute("aria-label","Formata\xE7\xE3o r\xE1pida"),m(D);let B=()=>{let h=o.createElement("span");return h.className="spro-mb-sep",h},j=o.createElement("div");j.className="spro-mb-linha",s=x("Estilo do par\xE1grafo",null,h=>C(h),"spro-mb-estilo",!0),a=o.createElement("span"),a.className="spro-mb-estilo-txt",a.textContent="Estilo",s.insertBefore(a,s.firstChild),j.append(s,B(),E("outdent"),E("indent"),B(),E("numberedList"),E("bulletedList"));let U=o.createElement("div");U.className="spro-mb-linha";let S=x("Alinhar texto",ro.justify,h=>T(h),"",!0);c.push(()=>{S.disabled=typeof e.win.setAlignText!="function"});let y=x("Cor de fundo",ro.corFundo,h=>k(h,"fundo"),"",!0),p=x("Cor do texto",ro.corTexto,h=>k(h,"texto"),"",!0);return c.push(()=>{y.disabled=!aa(e,d,"fundo"),p.disabled=!aa(e,d,"texto")}),U.append(E("bold"),E("italic"),E("underline"),B(),S,B(),y,p),D.append(j,U),o.body.appendChild(D),r=D,D}function z(){v(),r?.classList.remove("spro-mb-visivel"),i=!1}function H(D,B){d=D;let j=N();v(),f(),j.classList.add("spro-mb-visivel");let U=e.win.innerWidth||1200,S=e.win.innerHeight||800,y=xl(B,j.offsetWidth||268,j.offsetHeight||72,U,S);j.style.left=`${y.left}px`,j.style.top=`${y.top}px`,j.classList.toggle("spro-mb-embaixo",y.top>S/2),i=!0}function $(D){let B=D===o?e.win.getSelection?.():D.getSelection?.();if(!B||B.rangeCount===0||B.isCollapsed||!String(B).trim())return null;let j=B.anchorNode,U=j?.nodeType===1?j:j?.parentElement??null;if(!U)return null;let S=null,y=null;if(t.versao===5){if(!U.closest(".ck-editor__editable_inline")||U.closest(".ck-read-only, .infra-editor__readonly")||(S=t.getInstance(),!S||t.somenteLeitura(S)))return null}else{if(S=t.getAllInstances().find(A=>t.getBodyContainer(A)?.ownerDocument===D)??null,!S||t.somenteLeitura(S))return null;y=D.defaultView?.frameElement??null}let p=B.getRangeAt(0).getBoundingClientRect?.();if(!p||p.width===0&&p.height===0)return null;let h=y?.getBoundingClientRect?.(),P=h?.left??0,I=h?.top??0;return{ed:S,rect:{left:p.left+P,top:p.top+I,bottom:p.bottom+I,width:p.width,height:p.height}}}return{get elemento(){return r},get visivel(){return i},mostrar:H,ocultar:z,avaliar(D){let B=$(D);B?H(B.ed,B.rect):z()}}}function Al(e,o,t){let r=n=>!!o.elemento&&!!n&&o.elemento.contains(n);e.addEventListener("mouseup",n=>{r(n.target)||t(e)},!0),e.addEventListener("keyup",n=>{let a=n;if(a.key==="Escape")return o.ocultar();a.shiftKey||(a.ctrlKey||a.metaKey)&&(a.key==="a"||a.key==="A")?t(e):o.visivel&&o.ocultar()},!0),e.addEventListener("mousedown",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0),e.defaultView?.addEventListener("scroll",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0)}var la={id:"mini-toolbar",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("minibarraeditor"))return;let o=e.win;if(o.__sproMiniBarra)return;let t=Cl(e);o.__sproMiniBarra=t;let r=null,n=c=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{t.avaliar(c)}catch{t.ocultar()}},bl)},a=new WeakSet,s=c=>{!c||a.has(c)||(a.add(c),Al(c,t,n))};if(s(e.doc),e.adaptador.versao===5)return;let d=new WeakSet,i=()=>{for(let c of e.adaptador.getAllInstances())s(e.adaptador.getBodyContainer(c)?.ownerDocument),!d.has(c)&&(d.add(c),e.adaptador.on(c,"contentDom",i))};i()}};function Sl(e,o){return`<p class="Texto_Alinhado_Esquerda">
   <span contenteditable="false" class="minutaAncora" data-type="${o}">
      <a class="ancoraSei" contenteditable="false" style="text-indent:0;">
          <style type="text/css" data-style="seipro-watermark">
              body:after, .ck-editor__editable_inline:after { content: "${e}"; font-size: 9em; color: rgb(167 167 167 / 20%); z-index: 999; display: flex; align-items: center; justify-content: center; position: fixed; transform: rotate(-45deg); top: 0; right: 0; left: 0; bottom: 0; pointer-events: none; user-select: none; font-family: Arial; }
              html.dark-mode .minutaAncora, html.dark-mode .minutaAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; }
              .minutaAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; }
              body.cke_editable .minutaAncora:after, .ck-editor__editable_inline .minutaAncora:after { content: " [delete isto para remover a marca d'agua]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; }
              body.cke_editable:after, .ck-editor__editable_inline:after { width: fit-content; margin: 0 33%; overflow: hidden; }
          </style>
          * ${e} DE DOCUMENTO      </a>   </span>&nbsp;&nbsp;
</p>
`}var ca='style[data-style="seipro-watermark"]';function Pl(e){return!(e.textContent??"").replace(/[\s\u00a0]/g,"")&&!e.querySelector("img, table, hr, .minutaAncora")}function Ct(e){if(e.querySelector(".minutaAncora"))return 0;let o=Array.from(e.querySelectorAll(ca));for(let t of o){let r=t.closest("p");t.remove(),r&&Pl(r)&&r.remove()}return o.length}var da={id:"minuta-watermark",iniciar(e){let o=e.adaptador,t=e.win,r=null,n=a=>{if(!(o.versao===4&&o.somenteLeitura(a)||o.findInBody(a,ca).length===0||o.findInBody(a,".minutaAncora").length>0)){if(o.versao===4){let s=o.getBodyContainer(a);s&&o.withEdit(a,()=>Ct(s))}else o.transformBodyHtml(a,s=>{let d=e.win.DOMParser??globalThis.DOMParser,i=new d().parseFromString(`<!doctype html><html><body>${s}</body></html>`,"text/html");return Ct(i.body),i.body.innerHTML});t.enableButtonSavePro?.()}};for(let a of o.getAllInstances())o.on(a,"change",()=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{n(a)}catch{}},300)})},globais(e){let o=e.adaptador,t=e.win;function r(l,m){let x=e.win.DOMParser??globalThis.DOMParser,v=new x().parseFromString(`<!doctype html><html><body>${l}</body></html>`,"text/html");return m(v.body),v.body.innerHTML}function n(l,m){o.transformBodyHtml(l,x=>r(x,v=>{for(let b of Array.from(v.querySelectorAll(m))){let u=b.closest("p");u?.parentNode?u.parentNode.removeChild(u):b.parentNode?.removeChild(b)}Ct(v)}))}function a(){try{let l=t.dadosProcessoPro?.listDocumentos;if(!Array.isArray(l))return null;let m=new URL(e.win.location.href).searchParams.get("id_documento"),x=l.find(v=>v.id_protocolo===m)?.documento;return typeof x=="string"?x:null}catch{return null}}function s(l,m,x="minuta"){let v=o.getInstance();if(!v)return;let u=(a()?.toLowerCase().includes("modelo")??!1)||x==="modelo"?"MODELO":"MINUTA",f=Sl(u,m);o.transformBodyHtml(v,w=>f+(w||"")),t.enableButtonSavePro?.()}function d(l){setTimeout(()=>{let m=o.findInBody(l,".minutaAncora")[0];if(!m)return;let x=[0,1,0,1];x.forEach((v,b)=>{setTimeout(()=>{m.style.opacity=String(v)},100*(b+1))}),setTimeout(()=>m.style.removeProperty("opacity"),100*(x.length+1)),m.scrollIntoView?.()},0)}function i(l){let m=o.getInstance(l);if(!m)return;let x=o.findInBody(m,".minutaAncora");if(x.length===0){s(null,"manual");return}let b=x.map(u=>u.textContent??"").join("").includes("MINUTA")?"modelo":"minuta";n(m,".minutaAncora"),s(null,"manual",b),d(m)}function c(){let l=o.getInstance();if(!l)return;a()?.toLowerCase().includes("minuta")?o.findInBody(l,".minutaAncora").length===0&&s(null,"auto"):o.findInBody(l,'.minutaAncora[data-type="auto"]').length>0&&n(l,'.minutaAncora[data-type="auto"]')}return{getMinutaWatermark:i,insertMinutaWatermark:s,insertAutomaticMinutaWatermark:c}}};var Tl=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function ua(e){let o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!o)return"";let[t,r,n]=[Number(o[1]),Number(o[2]),Number(o[3])],a=new Date(t,r-1,n);return a.getFullYear()!==t||a.getMonth()!==r-1||a.getDate()!==n?"":`${n} de ${Tl[r-1]} de ${t}`}function At(e){let o=f=>ne(f),t=f=>f!=="",r=t(e.nome)?`, ${o(Qe(e.nome.trim()))}`:"",n=o(e.sobrenome.toUpperCase()),a=t(e.titulo)?`. <strong>${o(Qe(e.titulo.trim()))}</strong>`:"",s=t(e.edicao)?`. ${o(e.edicao)}. ed.`:"",d=t(e.local)?`, ${o(Qe(e.local.trim()))}`:"",i=t(e.editora)?`: ${o(Qe(e.editora.trim()))}`:"",c=t(e.ano)?`, ${o(e.ano)}`:"",l=t(e.volume)?`, v. ${o(e.volume)}`:"",m=t(e.paginas)?`. p.${o(e.paginas)}`:"",x=t(e.link)&&xe(e.link)?`. Dispon\xEDvel em: <a href="${o(e.link)}" target="_blank">&lt;${o(e.link)}&gt;</a>`:"",v=ua(e.data),b=v?`. Acesso em: ${v}`:"",u=n+r+a+s+d+i+c+l+m+x+b;return u===""?"":`${u}.`}var Pt="ntRodape_item",We="ntRodape_footer",ma=".ntRodape_item, .ntRodape, .ntRodape_tr",ga='<p class="Tabela_Texto_Alinhado_Esquerda ntRodape_tr">____________________________</p>';function fa(e,o){let t=ne(e);return`<p class="Tabela_Texto_Alinhado_Esquerda ntRodape"><a name="footer_${t}" href="#item_${t}" class="anchorRefInternaPro"><span class="ntRodape_footer ancoraSei" data-ntrodape-ref="${t}" data-ntrodape="?" contenteditable="false">[?]</span></a> ${o}</p>`}function ba(e){let o=ne(e);return`<sup><a href="#footer_${o}" name="item_${o}" class="anchorRefInternaPro"><span class="ntRodape_item ancoraSei" data-ntrodape="?" data-ntrodape-ref="${o}" contenteditable="false">[?]</span></a></sup> `}function ha(e,o=new Set){let t=new Map,r=0;for(let s of e)s.tipo==="item"&&(r+=1,t.set(s.ref,r));let n=[],a=[];for(let s of e){if(s.tipo!=="footer")continue;let d=t.get(s.ref);d!==void 0?n.push({ref:s.ref,chave:d}):o.has(s.ref)?n.push({ref:s.ref,chave:Number.isFinite(s.numero)?s.numero:Number.MAX_SAFE_INTEGER}):a.push(s.ref)}return n.sort((s,d)=>s.chave-d.chave),{numeroDe:t,ordem:n.map(s=>s.ref),orfaos:a}}var St=e=>e.getAttribute("data-ntrodape-ref")??"";function va(e,o=new Set){let t=Array.from(e.querySelectorAll(`.${Pt}[data-ntrodape-ref]`)),r=Array.from(e.querySelectorAll("p.ntRodape")).filter(d=>d.querySelector(`.${We}[data-ntrodape-ref]`)),n=d=>Number.parseInt(d.querySelector(`.${We}`)?.getAttribute("data-ntrodape")??"",10),a=ha([...t.map(d=>({tipo:"item",ref:St(d)})),...r.map(d=>({tipo:"footer",ref:St(d.querySelector(`.${We}`)),numero:n(d)}))],o);t.forEach((d,i)=>{d.setAttribute("data-ntrodape",String(i+1)),d.textContent=`[${i+1}]`});let s=new Map;for(let d of r){let i=St(d.querySelector(`.${We}`)),c=a.numeroDe.get(i),l=d.querySelector(`.${We}`);c!==void 0&&(l.setAttribute("data-ntrodape",String(c)),l.textContent=`[${c}]`),d.remove(),s.set(i,d)}for(let d of a.ordem){let i=s.get(d);i&&e.append(i)}if(!a.ordem.length)for(let d of e.querySelectorAll(".ntRodape_tr"))d.remove();return a}function xa(e){for(let o of e.querySelectorAll(".ntRodape, .ntRodape_tr"))o.remove();for(let o of e.querySelectorAll(`.${Pt}[data-ntrodape-ref]`))(o.closest("sup")??o).remove();for(let o of e.querySelectorAll('a[href^="#footer_"], a[href^="#item_"]'))o.remove()}var pa=e=>e.getAttribute?.("htmlSpan")?.classes??[],Ml=e=>e.getAttribute?.("htmlPAttributes")?.classes??[];function ya(e,o){let t={itens:[],textos:[],rodapes:[],separadores:[]};for(let r of e.createRangeIn(o).getItems())if(r.is("$textProxy")||r.is("$text")){let n=pa(r);n.includes(Pt)?(t.itens.push(r),t.textos.push({no:r,tipo:"item"})):n.includes(We)&&t.textos.push({no:r,tipo:"rodape"})}else if(r.is("element")&&r.parent===o){let n=Ml(r);if(n.includes("ntRodape_tr"))t.separadores.push(r);else if(n.includes("ntRodape")){let s=Array.from(e.createRangeIn(r).getItems()).find(d=>(d.is("$textProxy")||d.is("$text"))&&pa(d).includes(We))?.getAttribute("htmlSpan")?.attributes??{};s["data-ntrodape-ref"]&&t.rodapes.push({bloco:r,ref:s["data-ntrodape-ref"],numero:Number.parseInt(s["data-ntrodape"],10)})}}return t}function Il(e,o,t){let r=o.getAttribute("htmlSpan")??{},n=`[${t}]`;if(o.data===n&&r.attributes?.["data-ntrodape"]===String(t))return;let a=Object.fromEntries(o.getAttributes());a.htmlSpan={...r,attributes:{...r.attributes,"data-ntrodape":String(t)}};let s=e.createRangeOn(o),d=s.start;e.remove(s),e.insertText(n,a,d)}function Ea(e,o,t=new Set){let r={numeroDe:new Map,ordem:[],orfaos:[]};return e.model.change(n=>{let a=ya(n,o),s=c=>c.getAttribute("htmlSpan")?.attributes?.["data-ntrodape-ref"]??"";r=ha([...a.itens.map(c=>({tipo:"item",ref:s(c)})),...a.rodapes.map(c=>({tipo:"footer",ref:c.ref,numero:c.numero}))],t);let d=[],i=0;for(let c of a.textos)if(c.tipo==="item")i+=1,d.push({no:c.no,n:i});else{let l=r.numeroDe.get(s(c.no));l!==void 0&&d.push({no:c.no,n:l})}for(let c of[...d].reverse())Il(n,c.no,c.n);for(let c of r.orfaos){let l=a.rodapes.find(m=>m.ref===c);l&&n.remove(n.createRangeOn(l.bloco))}for(let c of r.ordem){let l=a.rodapes.find(m=>m.ref===c);l&&n.move(n.createRangeOn(l.bloco),n.createPositionAt(o,"end"))}if(!r.ordem.length)for(let c of a.separadores)n.remove(n.createRangeOn(c))}),r}function ka(e,o){e.model.change(t=>{let r=ya(t,o),n=[...r.itens,...r.rodapes.map(a=>a.bloco),...r.separadores];for(let a of[...n].reverse())t.remove(t.createRangeOn(a))})}function vo(e,o){if(!e?.model||!e.editing||!o)return null;for(let t of Array.from(e.model.document.roots??[]))if(!(!t||t.rootName==="$graveyard"))try{let r=e.editing.view.document.getRoot(t.rootName);if(r&&e.editing.view.domConverter.mapViewToDom(r)===o)return t}catch{}return null}function wa(e,o,t){let r=new Set;for(let n of Array.from(e.model.document.roots??[]))if(!(!n||n===o||n.rootName==="$graveyard"))for(let a of t(e.data.get({rootName:n.rootName})))r.add(a);return r}var _l='a[href^="#RefPro_"], a[href^="#footer_"], a[href^="#item_"]',Ca=new WeakSet,Aa=new WeakSet,Tt=e=>e.replace(/["\\]/g,"\\$&");function Ll(e,o){let t=e.querySelector(`[name="${Tt(o)}"], [id="${Tt(o)}"]`);if(t)return t;let r=/^(item|footer)_(.+)$/.exec(o);return r?e.querySelector(`.ntRodape_${r[1]}[data-ntrodape-ref="${Tt(r[2]??"")}"]`):null}function qe(e){if(e.adaptador.versao!==5)for(let t of e.adaptador.getAllInstances())Aa.has(t)||(Aa.add(t),e.adaptador.on(t,"contentDom",()=>qe(e)));let o=e.adaptador.versao===5?[e.doc]:e.adaptador.getAllInstances().map(t=>e.adaptador.getBodyContainer(t)?.ownerDocument);for(let t of o)!t||Ca.has(t)||(Ca.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(_l);if(!n)return;let a=Ll(t,(n.getAttribute("href")??"").slice(1));(a?.closest("p")??a)?.scrollIntoView?.({behavior:"smooth",block:"center"})}))}var Rl=[["nome","nr_Nome"],["sobrenome","nr_Sobrenome"],["titulo","nr_Titulo"],["edicao","nr_Edicao"],["ano","nr_Ano"],["local","nr_Local"],["editora","nr_Editora"],["volume","nr_Volume"],["paginas","nr_Paginas"],["link","nr_Link"],["data","nr_Data"]],Sa={id:"nota-rodape",globais(e){let o=e.adaptador,t=u=>Y(e.doc,u),r=u=>o.getBodyContainer(u),n=u=>o.findInBody(u,ma).length>0;function a(u,f){let w=o.versao===5?Ze(e,f):o.somenteLeitura(u);return w&&o.recusarEscrita(),w}function s(u){let f=e.doc.createElement("div");return f.append(...Ee(e.doc,u)),Array.from(f.querySelectorAll(".ntRodape_item[data-ntrodape-ref]")).map(w=>w.getAttribute("data-ntrodape-ref")??"")}function d(u){if(o.versao===5){let f=vo(u,r(u));f&&Ea(u,f,wa(u,f,s))}else{let f=r(u);f&&va(f)}}function i(u){let w=typeof u=="object"&&u!==null&&("model"in u||o.getAllInstances().includes(u))?u:o.getInstance();if(!w)return!1;let E=o.versao===5?vo(w,r(w)):null;return o.versao===5&&!E?(t("N\xE3o foi poss\xEDvel localizar o corpo do documento para atualizar as notas."),!1):a(w,E)?!1:(o.withEdit(w,()=>d(w)),!0)}function c(u){let f=u??o.getInstance();if(f){if(!n(f)){t("O documento n\xE3o tem notas de rodap\xE9.");return}i(f)&&(qe(e),t("Notas de rodap\xE9 atualizadas com sucesso"))}}function l(u,f){let w=f??o.getInstance();if(!w)return;if(!n(w)){t("O documento n\xE3o tem notas de rodap\xE9.");return}let E=o.versao===5?vo(w,r(w)):null;if(o.versao===5&&!E){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para remover as notas.");return}a(w,E)||(o.withEdit(w,()=>{if(o.versao===5)ka(w,E);else{let C=r(w);C&&xa(C)}}),t("Notas de rodap\xE9 removidas com sucesso"))}function m(u,f){let w=f??o.getInstance();if(!w||u.trim()==="")return;let E=o.versao===5?vo(w,r(w)):null;if(o.versao===5&&!E){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para inserir a nota.");return}if(a(w,E))return;let C=Re(16);o.withEdit(w,()=>{if(o.versao===5){let k=w;k.model.document.selection.getFirstPosition()?.root!==E&&k.model.change(T=>T.setSelection(E,"end"))}o.findInBody(w,".ntRodape_tr").length||o.appendToBody(w,ga),o.appendToBody(w,fa(C,u)),o.insertHtml(w,ba(C)),d(w)}),qe(e)}function x(u){let f=w=>(u.querySelector(`#${w}`)?.value??"").toString();return Object.fromEntries(Rl.map(([w,E])=>[w,f(E)]))}function v(u){let f=u??e.doc,w=f.querySelector("#nrABNTResult");w&&w.replaceChildren(...Ee(e.doc,At(x(f))))}function b(u){let f=u??o.getInstance();if(!f)return;let w=[["livre","Texto livre"],["abnt","Padr\xE3o ABNT"],["atualizar","Atualizar notas"],["remover","Remover notas"]],E=null,C=B=>{E&&(B==="livre"||B==="abnt"?E.removeAttribute("hidden"):E.setAttribute("hidden",""))},k=g("textarea",{id:"textNotaRodape",rows:"4",placeholder:"Digite o texto da nota de rodap\xE9"}),T=(B,j,U="text",S={})=>V(B,{para:j,largo:S.largo},g("input",{type:U,id:j,autocomplete:"off",...S.placeholder?{placeholder:S.placeholder}:{}})),N=$e({id:"nrABNTResult"},{vazio:"A nota formatada aparece aqui"});N.classList.add("texto");let z=re(le("duas",T("Nome do autor","nr_Nome"),T("Sobrenome do autor","nr_Sobrenome")),T("T\xEDtulo da publica\xE7\xE3o","nr_Titulo"),le("tres",T("Edi\xE7\xE3o","nr_Edicao","number"),T("Ano","nr_Ano","number"),T("Volume","nr_Volume","number")),le("duas",T("Local (cidade)","nr_Local"),T("Editora","nr_Editora")),le("duas",T("P\xE1ginas (inicial-final)","nr_Paginas"),T("Data do acesso","nr_Data","date")),T("Link da publica\xE7\xE3o","nr_Link","text",{placeholder:"https://"}),V("Nota formatada",{},N));z.classList.add("compacto");let H={livre:V("Texto da nota de rodap\xE9",{para:"textNotaRodape"},k),abnt:z,atualizar:g("div",{class:"spro-form"},ce("Atualiza a numera\xE7\xE3o e a ordem das notas de rodap\xE9 que j\xE1 existem no documento."),g("div",{},g("button",{type:"button",id:"btnNrUpdate",class:"spro-botao",onclick:()=>c(f)},"Atualizar notas"))),remover:g("div",{class:"spro-form"},ce("Remove todas as notas de rodap\xE9 do documento. Ctrl+Z desfaz."),g("div",{},g("button",{type:"button",id:"btnNrRemove",class:"spro-botao perigo",onclick:()=>{l(null,f),D.fechar()}},"Remover todas")))},$=Ce("nt",w,H,C);E=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let B=(N.textContent??"").trim()?At(x(z)):"",j=k.value.trim(),U=B||ne(j).replace(/\r?\n/g,"<br>");if(!U){t("Digite o texto da nota de rodap\xE9.");return}m(U,f),D.fechar()}},"Inserir");for(let B of z.querySelectorAll("input"))B.addEventListener("input",()=>v(z)),B.addEventListener("change",()=>v(z));let D=te(e.doc,{titulo:"Inserir nota de rodap\xE9",largura:640,conteudo:g("div",{class:"spro-form"},$.barra,g("div",{},...$.paineis),g("div",{class:"spro-dialogo-rodape"},E))});$.selecionar("livre"),k.focus({preventScroll:!0})}return{getNotaRodape(u){let f=o.getInstance(u);f&&b(f)},getDialogNotaRodape:()=>{},openDialogNotaRodape:b,removeNtRodape:l,updateNrABNT:v,insertNtRodape:m,updateNtRodape:c,reorderNtRodape:i}},iniciar(e){qe(e)}};function Ro(e,o,t,r){let n=e.adaptador.getInstance(o);if(!n)return;let a=e.adaptador.getSelectionParagraph(n);if(a){if(e.adaptador.somenteLeitura(n)){e.adaptador.recusarEscrita();return}e.adaptador.withEdit(n,()=>{e.adaptador.insertHtmlBefore(n,a,t),r?.(n,a)})}}var Dl='<div class="pageBreakPro" style="page-break-after: always"></div>',Pa={id:"page-break",globais:e=>({getPageBreak:o=>Ro(e,o,Dl)})};var Ta="/sei/modulos/pesquisa/",Mt="frmCheckerProcessoPublicoPro",Nl=60,ql=500;function $l(e,o,t,r){let n=[];for(let s of e.querySelectorAll("#tblDocumentos tr.infraTrClara")){let d=[...s.querySelectorAll("td")].map(u=>(u.textContent??"").trim()),i=s.querySelector("a.ancoraPadraoAzul")?.getAttribute("onclick")??"",c=/'([^']+)'/.exec(i)?.[1],l=c?`${o}${Ta}${c}`:"",m=d[2]??"",x=d[1]??"",v=`${ne(m)}&nbsp;(${ne(r)}${ne(x)})`,b=l===""||!xe(l);n.push({html:b?v:`<a class="ancoraSei" href="${ne(l)}" target="_blank">${v}</a>`,rotulo:`${m} (${r}${x})${b?" [documento restrito]":""}`,restrito:b})}let a=(e.querySelector("#tblCabecalho tr.infraTrClara")?.querySelectorAll("td")[1]?.textContent??"").trim();return a&&n.push({html:xe(t)?`<a class="ancoraSei" href="${ne(t)}" target="_blank">${ne(a)}</a>`:ne(a),rotulo:`${a} (o processo)`,restrito:!1}),n}var Ma={id:"processo-publico",globais(e){let o=e.adaptador,t=e.win,r=x=>Y(e.doc,x),n=()=>e.win.location?.origin??"",a=()=>`${n()}/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`,s=x=>new Promise(v=>setTimeout(v,x)),d=x=>new e.win.DOMParser().parseFromString(x,"text/html");function i(){let x=e.doc.getElementById(Mt);return x||(x=e.doc.createElement("iframe"),x.id=Mt,x.setAttribute("style","width:1px;height:1px;position:absolute;top:-100px;display:none;"),x.setAttribute("tabindex","-1"),x.setAttribute("scrolling","no"),e.doc.body.append(x)),x}let c=()=>{try{return e.doc.getElementById(Mt)?.contentDocument??null}catch{return null}};async function l(x){for(let v=0;v<Nl;v+=1){let b=c(),u=b?x(b):null;if(u)return u;await s(ql)}return null}function m(x){try{t.setParamEditor?.(x)}catch{}let v=o.getInstance(x);if(!v)return;let b=g("input",{type:"text",id:"processoPub",autocomplete:"off",placeholder:"N\xFAmero do processo"});b.value=t.dadosProcessoPro?.listAndamento?.processo??"";let u=g("input",{type:"text",id:"captchaPub",autocomplete:"off",placeholder:"C\xF3digo da imagem"}),f=$e({id:"searchPub_captcha"},{vazio:"Carregando o c\xF3digo\u2026"}),w=g("p",{id:"searchPub_result",class:"spro-dica",style:"flex:1;"}),E=g("div",{id:"listaDocPublico",class:"spro-checklist",role:"radiogroup","aria-label":"Documentos do processo"}),C=V("Documentos do processo",{largo:!0},E);C.setAttribute("hidden","");let k=[],T=0,N=g("button",{type:"button",id:"searchPub_search",class:"spro-botao"},be("busca",15),"Pesquisar"),z=g("button",{type:"button",class:"spro-botao primario",disabled:""},"Inserir"),H=(y,p="")=>{w.textContent=p,y?N.setAttribute("disabled",""):N.removeAttribute("disabled")},$=()=>{t.delayCrash=!1,H(!1,"N\xE3o foi poss\xEDvel usar a pesquisa p\xFAblica agora. Tente de novo.")};async function D(){T+=1;let y=T;f.replaceChildren(),u.value="",H(!0,"Carregando o c\xF3digo de verifica\xE7\xE3o\u2026");let p=i();p.src=a();let h=await l(I=>I.querySelector("#seiSearch")?I.querySelector("#lblCaptcha img")?.getAttribute("src")??I.querySelector("#imgCaptcha")?.getAttribute("src")??null:null);if(y!==T)return;if(!h){H(!1,"N\xE3o foi poss\xEDvel carregar a pesquisa p\xFAblica. Tente de novo.");return}let P=g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Outro c\xF3digo","aria-label":"Outro c\xF3digo",onclick:()=>void D()},be("atualizar",15));f.replaceChildren(g("img",{src:h,alt:"C\xF3digo de verifica\xE7\xE3o"}),P),H(!1,""),u.focus({preventScroll:!0})}async function B(){let y=b.value.trim(),p=u.value.trim();if(!y||!p){r("Digite o processo e o c\xF3digo da imagem.");return}t.delayCrash=!0,C.setAttribute("hidden",""),z.setAttribute("disabled",""),H(!0,"Pesquisando\u2026");let h=c();if(!h){H(!1,"A pesquisa p\xFAblica n\xE3o est\xE1 carregada."),t.delayCrash=!1;return}let P=h.querySelector("#txtCaptcha")??h.querySelector("#txtInfraCaptcha"),I=h.querySelector("#txtProtocoloPesquisa");I&&(I.value=y),P&&(P.value=p),h.querySelector("#sbmPesquisar")?.click(),await s(800);let A=await l(_=>_.querySelector("#conteudo a.protocoloNormal")?.getAttribute("href")??null);if(t.delayCrash=!1,!A){H(!1,"Processo n\xE3o encontrado ou c\xF3digo incorreto. Confira e tente com outro c\xF3digo."),D().catch($);return}await j(`${n()}${Ta}${A}`)}async function j(y){try{let p=await(e.fetch??e.win.fetch.bind(e.win))(y),h=d(await p.text());k=$l(h,n(),y,t.getCitacaoDoc?.()??"SEI n\xBA ")}catch{H(!1,"N\xE3o foi poss\xEDvel ler o processo. Tente de novo.");return}E.replaceChildren(...k.map((p,h)=>fe({name:"docPublico",value:String(h),...h===0?{checked:"checked"}:{}},p.rotulo,"radio"))),C.removeAttribute("hidden"),z.removeAttribute("disabled"),H(!1,k.length?`${k.length} ${k.length===1?"item encontrado":"itens encontrados"}.`:"O processo n\xE3o tem documentos p\xFAblicos.")}N.addEventListener("click",()=>void B().catch($)),u.addEventListener("keydown",y=>{y.key==="Enter"&&(y.preventDefault(),B().catch($))}),z.addEventListener("click",()=>{let y=[...E.querySelectorAll("input")].find(h=>typeof h.checked=="boolean"?h.checked:h.hasAttribute("checked")),p=y?k[Number(y.getAttribute("value"))]:void 0;if(!p){r("Escolha o documento a inserir.");return}o.withEdit(v,()=>o.insertHtml(v,p.html)),S.fechar()});let U=re(V("Processo",{para:"processoPub"},b),le("duas",V("Imagem de verifica\xE7\xE3o",{},f),V("Digite o c\xF3digo da imagem",{para:"captchaPub"},u)),g("div",{class:"spro-barra fim"},w,N),C,g("div",{class:"spro-dialogo-rodape"},z)),S=te(e.doc,{titulo:"Adicionar link de documento p\xFAblico",largura:640,conteudo:U,aoFechar:()=>{T+=1,t.delayCrash=!1}});D().catch($)}return{getCheckerProcessoPublicoPro:i,openDialogProcessoPublicoPro:m}}};function Ia(e,o,t){let r=e.jQuery,n=r?.(o).qrcode;if(!r||typeof n!="function")return null;o.replaceChildren();try{r(o).qrcode?.(t)}catch{return o.replaceChildren(),null}return o.querySelector("img, canvas")}var xo={"QrPro-size":"140","QrPro-fill":"#333333","QrPro-background":"#ffffff","QrPro-minversion":"6","QrPro-eclevel":"L","QrPro-quiet":"1","QrPro-radius":"50","QrPro-mode":"0","QrPro-msize":"20","QrPro-mposx":"50","QrPro-mposy":"50","QrPro-font":"Arial","QrPro-fontcolor":"#ff9818"},Ol=[["QrPro-size"," px"],["QrPro-minversion",""],["QrPro-quiet","m\xF3dulo"],["QrPro-radius","%"],["QrPro-msize","%"],["QrPro-mposx","%"],["QrPro-mposy","%"]],Hl=["Arial","Helvetica","Times","Times New Roman","Courier","Courier New","Verdana","Tahoma","Impact"],zl=[["0","Normal"],["1","Etiqueta em faixa"],["2","Etiqueta em caixa"],["3","Imagem em faixa"],["4","Imagem em caixa"]],Bl=[["L","Baixo (7%)"],["M","M\xE9dio (15%)"],["Q","1/4 (25%)"],["H","Alto (30%)"]],_a={id:"qr-code",globais(e){let o=e.adaptador,t=k=>Y(e.doc,k),r=k=>e.doc.querySelector(k),n=k=>r(`#${k}`)?.value??"",a=()=>e.win.NAMESPACE_SPRO??"SEI Pro",s=()=>`${e.base}icons/menu/seipro.png`,d=(k,T,N,z)=>co({id:k,min:T,max:N,step:z,value:xo[k]??""}),i=k=>g("p",{class:"spro-subtitulo"},k);function c(){let k=tt({id:"optionsQrAdvanced",style:"display:none;"},i("Tamanho e margens"),le("duas",V("Tamanho do QR",{para:"QrPro-size",valor:"140 px"},d("QrPro-size",100,500,50)),V("Vers\xE3o",{para:"QrPro-minversion",valor:"6"},d("QrPro-minversion",1,10,1)),V("Margem de folga",{para:"QrPro-quiet",valor:"1 m\xF3dulo"},d("QrPro-quiet",0,4,1)),V("Raio de canto",{para:"QrPro-radius",valor:"50%"},d("QrPro-radius",0,50,10))),i("Cores"),le("duas",V("Preenchimento",{para:"QrPro-fill"},uo({id:"QrPro-fill",value:xo["QrPro-fill"]??""})),V("Fundo",{para:"QrPro-background"},uo({id:"QrPro-background",value:xo["QrPro-background"]??""}),fe({id:"QrPro-background-transparent"},"Fundo transparente"))),i("Corre\xE7\xE3o e modo"),le("duas",V("Corre\xE7\xE3o de erros",{para:"QrPro-eclevel"},g("select",{id:"QrPro-eclevel"},...Bl.map(([N,z])=>g("option",{value:N},z)))),V("Modo",{para:"QrPro-mode"},g("select",{id:"QrPro-mode"},...zl.map(([N,z])=>g("option",{value:N},z))))),g("div",{class:"QrMode-etiqueta QrMode-imagem",style:"display:none;"},le("tres",V("Tamanho da etiqueta",{para:"QrPro-msize",valor:"20%"},d("QrPro-msize",0,40,1)),V("Posi\xE7\xE3o X",{para:"QrPro-mposx",valor:"50%"},d("QrPro-mposx",0,100,1)),V("Posi\xE7\xE3o Y",{para:"QrPro-mposy",valor:"50%"},d("QrPro-mposy",0,100,1)))),g("div",{class:"QrMode-etiqueta",style:"display:none;"},le("tres",V("Nome da fonte",{para:"QrPro-font"},g("select",{id:"QrPro-font"},...Hl.map(N=>g("option",{value:N},N)))),V("Cor da fonte",{para:"QrPro-fontcolor"},uo({id:"QrPro-fontcolor",value:xo["QrPro-fontcolor"]??""})),V("Etiqueta",{para:"QrPro-label"},g("input",{id:"QrPro-label",type:"text",value:a()})))),g("div",{class:"QrMode-imagem",style:"display:none;"},V("Imagem",{para:"QrPro-image",dica:"A imagem entra no QR conforme o modo escolhido."},g("input",{id:"QrPro-image",type:"file",accept:"image/*"})),g("img",{id:"QrPro-img-buffer",style:"display:none",src:s(),alt:""}))),T=De("Restaurar padr\xF5es",()=>m(),{id:"QrPro-reset"});return T.style.display="none",g("div",{id:"qrCodeLab",class:"spro-form spro-lateral"},$e({id:"qrCodeResult"},{vazio:"A pr\xE9via do QR aparece aqui",xadrez:!1}),g("div",{class:"spro-barra"},De("Op\xE7\xF5es avan\xE7adas",()=>l(),{id:"toggleOptionsQR",expansivel:!0}),T),k)}function l(){let k=r("#optionsQrAdvanced");if(!k)return;k.style.display=k.style.display==="none"?"":"none";let T=r("#qrCodeLab");k.style.display===""?T?.setAttribute("data-aberto",""):T?.removeAttribute("data-aberto");let N=r("#QrPro-reset");N&&(N.style.display=k.style.display)}function m(){for(let[z,H]of Object.entries(xo)){let $=r(`#${z}`);$&&($.value=H)}let k=r("#QrPro-label");k&&(k.value=a());let T=r("#QrPro-background-transparent");T&&(T.checked=!1,T.removeAttribute("checked")),r("#QrPro-img-buffer")?.setAttribute("src",s());let N=r("#qrCodeLab");N&&Ve(N),w()}function x(k){r("#tipQrCodeUrl")?.remove();let T=r("#qrCodeResult");if(k===""||!xe(k)||k.length<=50||!T)return;let N=g("div",{id:"tipQrCodeUrl",class:"spro-aviso-inline"},g("span",{},"Endere\xE7o longo deixa o QR denso e dif\xEDcil de ler."),De("Gerar link curto",()=>b()));T.before(N)}function v(k){let T=r("#qrCodeText");T&&(T.value=k),w()}function b(){let k=n("qrCodeText").trim(),T=e.win.ajaxTinyUrl;if(typeof T!="function"){t("O servi\xE7o de link curto n\xE3o est\xE1 dispon\xEDvel.");return}Promise.resolve(T(k,"","setinput")).catch(()=>t("Erro: n\xE3o foi poss\xEDvel gerar o link curto"))}function u(){let k=r("#qrCodeLab");if(k)for(let[T,N]of Ol){let z=n(T);Ue(k,T,N==="m\xF3dulo"?`${z} ${z==="1"?"m\xF3dulo":"m\xF3dulos"}`:`${z}${N}`)}}function f(k){let T=N=>Number.parseInt(n(N),10);return{render:"image",ecLevel:n("QrPro-eclevel"),minVersion:T("QrPro-minversion"),fill:n("QrPro-fill"),background:r("#QrPro-background-transparent:checked")?null:n("QrPro-background"),text:k,size:T("QrPro-size"),radius:T("QrPro-radius")*.01,quiet:T("QrPro-quiet"),mode:T("QrPro-mode"),mSize:T("QrPro-msize")*.01,mPosX:T("QrPro-mposx")*.01,mPosY:T("QrPro-mposy")*.01,label:n("QrPro-label"),fontname:n("QrPro-font"),fontcolor:n("QrPro-fontcolor"),image:r("#QrPro-img-buffer")}}function w(){let k=r("#qrCodeResult");if(!k)return;k.replaceChildren(),k.classList.toggle("xadrez",r("#QrPro-background-transparent:checked")!==null);for(let z of e.doc.querySelectorAll(".QrMode-etiqueta, .QrMode-imagem"))z.style.display="none";u();let T=n("QrPro-mode");if(T==="1"||T==="2")for(let z of e.doc.querySelectorAll(".QrMode-etiqueta"))z.style.display="";else if(T==="3"||T==="4")for(let z of e.doc.querySelectorAll(".QrMode-imagem"))z.style.display="";let N=n("qrCodeText");N!==""&&!Ia(e.win,k,f(N))&&t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),x(N)}function E(k,T){let N=T??o.getInstance();if(!N)return!1;let z=r("#qrCodeResult img")?.getAttribute("src")??"";return/^data:image\/(png|jpeg|gif|webp);base64,/i.test(z)?o.somenteLeitura(N)?(o.recusarEscrita(),!1):(o.withEdit(N,()=>o.insertHtml(N,`<img src="${ne(z)}" alt="${ne(k)}">`)),!0):(t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),!1)}function C(k){let T=k??o.getInstance();if(!T)return;let N=g("input",{type:"text",id:"qrCodeText",placeholder:"Endere\xE7o, texto ou qualquer dado",autocomplete:"off"}),z=(o.getSelectedText(T)||String(e.win.getSelection?.()??"")).trim();z&&(N.value=z),N.addEventListener("input",()=>w()),N.addEventListener("change",()=>w());let H=c();for(let D of["input","change"])H.querySelector("#optionsQrAdvanced")?.addEventListener(D,()=>w());H.querySelector("#QrPro-image")?.addEventListener("change",D=>{let B=D.target.files?.[0];if(!B)return;let j=new FileReader;j.onload=()=>{let U=String(j.result??"");if(!/^data:image\//i.test(U)){t("Escolha um arquivo de imagem.");return}r("#QrPro-img-buffer")?.setAttribute("src",U);let S=r("#QrPro-mode");S&&(S.value="4"),setTimeout(w,200)},j.readAsDataURL(B)});let $=te(e.doc,{titulo:"Gerar C\xF3digo QR",largura:760,conteudo:re(V("Texto a codificar",{para:"qrCodeText"},N),H,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let D=N.value.trim();if(!D){t("Digite o texto a codificar");return}E(D,T)&&$.fechar()}},"Inserir")))});z&&w()}return{getQrCode(k){let T=o.getInstance(k);T&&C(T)},getDialogQrCode:()=>{},openDialogQrCode:C,buildHtmlQrCodeLab:c,resetOptionsQR:m,toggleOptionsQR:l,tipQrCodeUrl:x,setInputTinyUrl:v,convertTinyURL:b,updateQrCode:w,setQrCode:E}}};var La=5,Ra=5,Da=49,Pe=(e,o)=>Number.parseInt(e?.getAttribute(o)??"",10);function Fl(e,o){let t=e?.closest(".cke_toolgroup")?.querySelector(".divQuickTable");if(t)return t;let r=e?.closest(".ck-toolbar__items")?.querySelector(".divQuickTable");if(r)return r;for(let n=e?.previousElementSibling??null;n;n=n.previousElementSibling)if(n.classList.contains("divQuickTable"))return n;return o.querySelector(".divQuickTable")}var Na={id:"quick-table",globais(e){let o=e.adaptador;function t(){for(let l of e.doc.querySelectorAll(".divQuickTable"))l.replaceChildren(),ko(l);for(let l of e.doc.querySelectorAll(".getQuickTableButtom"))l.classList.add("cke_button_off"),l.classList.remove("cke_button_on")}function r(l){if(!l)return;let m=Pe(l,"data-row"),x=Pe(l,"data-col"),v=l.closest("table");if(!v)return;for(let f of v.querySelectorAll("td"))f.classList.remove("td_hover");let b=()=>[...v.querySelectorAll("tr")];if(m>=3&&Pe(b().at(-1)?.querySelector("td"),"data-row")>m+1&&(b().at(-1)?.remove(),v.setAttribute("data-row",String(Pe(v,"data-row")-1))),x>=3&&Pe(b().at(-1)?.lastElementChild,"data-col")>x+1){for(let f of b())f.lastElementChild?.remove();v.setAttribute("data-col",String(Pe(v,"data-col")-1))}for(let f of v.querySelectorAll("td"))Pe(f,"data-row")<=m&&Pe(f,"data-col")<=x&&f.classList.add("td_hover");let u=l.closest(".divQuickTable")?.querySelector(".quickTableInfo");if(u&&(u.textContent=`Tabela ${m+1}x${x+1}`),m===Pe(v,"data-row")&&m<Da){let f=b().at(-1)?.cloneNode(!0);f&&(f.querySelectorAll("td").forEach((w,E)=>{w.setAttribute("data-row",String(m+1)),w.setAttribute("data-col",String(E)),w.classList.remove("td_hover")}),(v.querySelector("tbody")??v).append(f),v.setAttribute("data-row",String(m+1)))}if(x===Pe(v,"data-col")&&x<Da){for(let f of b()){let w=f.lastElementChild?.cloneNode(!0);w&&(w.setAttribute("data-col",String(x+1)),w.classList.remove("td_hover"),f.append(w))}v.setAttribute("data-col",String(x+1))}}function n(){let l=e.doc,m=l.createDocumentFragment(),x=l.createElement("div");x.className="quickTableInfo",x.textContent="Inserir Tabela";let v=l.createElement("table");v.setAttribute("data-row",String(La-1)),v.setAttribute("data-col",String(Ra-1));for(let u=0;u<La;u+=1){let f=l.createElement("tr");for(let w=0;w<Ra;w+=1){let E=l.createElement("td");E.setAttribute("data-row",String(u)),E.setAttribute("data-col",String(w)),f.append(E)}v.append(f)}let b=u=>r(u.target?.closest("td")??null);return v.addEventListener("mouseover",b),v.addEventListener("mouseout",b),v.addEventListener("click",u=>{let f=u.target?.closest("td");f&&c(f)}),m.append(x,v),m}function a(l){if(!l)return;let m=Fl(l,e.doc);l.classList.contains("cke_button_on")?(t(),l.classList.add("cke_button_off"),l.classList.remove("cke_button_on")):(m&&(m.replaceChildren(n()),Eo(m)),l.classList.remove("cke_button_off"),l.classList.add("cke_button_on"))}function s(l){let m=l?.closest(".ck-toolbar__items, .cke_toolbox, .cke"),x=m?[...m.querySelectorAll(".getTablestylesButtom")]:[];x.length||(x=[...e.doc.querySelectorAll(".getTablestylesButtom")]);for(let v of x)v.classList.remove("cke_button_disabled")}function d(l,m){let x='<table border="1" cellspacing="1" cellpadding="1" style="border-collapse:collapse; border-color:#646464;margin-left:auto; margin-right:auto; width:80%;">';x+="  <tbody>";for(let v=0;v<=l;v+=1){x+="      <tr>";for(let b=0;b<=m;b+=1)x+='          <td><p class="Tabela_Texto_Alinhado_Esquerda" ><br></p></td>';x+="      </tr>"}return`${x}  </tbody></table>`}function i(l,m){let x=m?m.nextElementSibling:o.getBodyContainer(l)?.lastElementChild,v=x?.tagName==="TABLE"?x.querySelector("td p"):null;if(!v)return;let b=v.ownerDocument,u=b.defaultView?.getSelection?.();if(!u)return;let f=b.createRange();f.setStart(v.firstChild??v,0),f.collapse(!0),u.removeAllRanges(),u.addRange(f)}function c(l){let m=o.getInstance(l);if(!m){t();return}let x=d(Pe(l,"data-row"),Pe(l,"data-col")),v=o.getSelectionParagraph(m);o.withEdit(m,()=>{if(!v)return o.insertHtml(m,x);let b=v.nextElementSibling;b?o.insertHtmlBefore(m,b,x):o.appendToBody(m,x)}),t(),s(l),i(m,v)}return{getQuickTable:a,quickTableOver:r,hideQuickTable:t,quickTableClick:c}}};function Do(e,o,t,r,n){let a=e.adaptador;if(a.versao===5){let d=Ie(o,t);return d&&Ze(e,d)?(a.recusarEscrita(),!1):t.id?!0:!!e.win.SeiProGhs?.setAtributos(t,{id:r},o)}if(a.somenteLeitura(o))return a.recusarEscrita(),!1;if(n)for(let d of t.querySelectorAll(`a.${n}`))d.remove();let s=t.ownerDocument.createElement("a");return s.setAttribute("name",r),n&&(s.className=n),t.prepend(s),!0}function No(e,o,t=!1){if(t&&e.id)return e.id;let r=e.querySelector(`a[name^="${o}"]`);return r?r.getAttribute("name"):e.id?.startsWith(o)?e.id:null}var jl=[1,2,3,4],It=["Paragrafo_Numerado_Nivel","Item_Nivel"];function qa(e){let o=It.map(()=>[0,0,0,0]);return e.map(({classe:t})=>{if(t==="sessionBreakPro"){for(let r of o)r.fill(0);return{item:""}}for(let r=0;r<It.length;r+=1)for(let n of jl){if(t!==`${It[r]}${n}`)continue;let a=o[r];a[n-1]=(a[n-1]??0)+1;for(let s=n;s<4;s+=1)a[s]=0;return{item:a.slice(0,n).join(".")}}return{item:""}})}var no="RefPro_",Ql="refpro",$a=(e,o,t)=>`[${o||e.trim()===""?"":`${e.trim()} `}${t}]`,Oa={id:"ref-interna",globais(e){let o=e.adaptador,t=l=>Y(e.doc,l);function r(l){let m=l??o.getInstance();if(!m)return!1;let x=o.findInBody(m,"p");if(!x.length)return!1;let v=qa(x.map(u=>({classe:(u.getAttribute("class")??"").trim()}))),b=[];return x.forEach((u,f)=>{let w=v[f]?.item;if(!w)return;let E=No(u,no,o.versao===5),C=E?.startsWith(no)?E.slice(no.length):E??Re(16);b.push({ref:C,nome:E??`${no}${C}`,item:w,text:u.textContent??"",ancorado:!!E,el:u})}),b}function n(l,m){let x=new Set(m.filter(v=>v.ancorado&&!v.nome.startsWith(no)).map(v=>v.nome));return o.findInBody(l,'a[href^="#"]').filter(v=>(v.getAttribute("href")??"").startsWith(`#${no}`)||x.has((v.getAttribute("href")??"").slice(1))&&/^\[[^\]]*\d[^\]]*\]$/.test((v.textContent??"").trim()))}function a(l,m,x){let v=r(l),b=[];if(!v)return{mudar:b,perdidas:0};let u=n(l,v);if(!u.length)return{mudar:b,perdidas:0};let f=new Map(v.filter(E=>E.ancorado).map(E=>[E.nome,E.item])),w=0;for(let E of u){let C=f.get((E.getAttribute("href")??"").slice(1));if(C===void 0){w+=1;continue}let k=$a(m,x,C);(E.textContent??"")!==k&&b.push({a:E,texto:k})}return{mudar:b,perdidas:w}}function s(l,m,x){let{mudar:v,perdidas:b}=a(l,m,x),u=0;return v.length&&o.withEdit(l,()=>u=yt(e,v)),{atualizadas:u,perdidas:b,recusadas:v.length-u}}function d(l,m,x){let v,b,u;typeof l=="string"||l===void 0?(v=o.getInstance(),b=l??"",u=m===!0):(v=l,b=typeof m=="string"?m:"",u=x===!0),v&&s(v,b,u)}function i(l){let m=o.getInstance(l);if(!m)return;let x=r(m);if(!x||x.length===0){t("O documento n\xE3o tem par\xE1grafos numerados para referenciar.");return}let v=g("input",{type:"text",id:"prefixo",placeholder:"ex.: item, par\xE1grafo, art.",autocomplete:"off"}),b=g("input",{type:"checkbox",id:"hidePrefix"}),u=g("label",{class:"spro-caixa"},b,g("span",{},"N\xE3o utilizar prefixo")),f=g("select",{id:"selectRef",multiple:"multiple",size:String(Math.min(8,Math.max(4,x.length)))},...x.map(C=>{let k=C.text.trim(),T=k.replace(/^(.{50}[^\s]*)[\s\S]*/,"$1");return g("option",{value:`${C.ref}-${C.item}`},`${C.item}. ${T}${T.length<k.length?"...":""}`)})),w=()=>b.matches(":checked")||v.value.trim()==="",E=te(e.doc,{titulo:"Inserir refer\xEAncia interna",largura:640,conteudo:re(V("Prefixo",{para:"prefixo"},v,u),V("Par\xE1grafos numerados",{para:"selectRef",dica:"Selecione um ou mais (Ctrl ou Shift para v\xE1rios)."},f),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>{let{perdidas:C,recusadas:k}=s(m,v.value,w());qe(e),!k&&t(C?`Refer\xEAncias atualizadas. ${C} apontam para par\xE1grafos que n\xE3o existem mais.`:"Refer\xEAncias atualizadas com sucesso")}},"Atualizar refer\xEAncias"),g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let C=x.filter(k=>[...f.querySelectorAll("option")].some(T=>T.value===`${k.ref}-${k.item}`&&T.selected));if(!C.length){t("Selecione ao menos um par\xE1grafo numerado.");return}c(m,C,v.value,w())&&E.fechar()}},"Inserir")))})}function c(l,m,x,v){if(o.somenteLeitura(l))return o.recusarEscrita(),!1;let b=m.filter(E=>E.el.isConnected);if(!b.length)return t("Os par\xE1grafos escolhidos n\xE3o existem mais no documento."),!1;let u=b.map(E=>`<a href="#${ne(E.nome)}" class="ancoraSei refInternaPro anchorRefInternaPro" contenteditable="false">${ne($a(x,v,E.item))}</a>`),f=u.length>1?`${u.slice(0,-1).join(", ")} e ${u.at(-1)}`:u[0]??"",w=!1;return o.withEdit(l,()=>{let{mudar:E}=a(l,x,v);E.length&&yt(e,E);for(let C of b)if(!C.ancorado&&!Do(e,l,C.el,C.nome,Ql))return;o.insertHtml(l,` ${f} `),w=!0}),qe(e),w}return{getRefInterna:i,updateRefsInternas:d,getNiveisParagrafos:r,clickScroolToRef:()=>qe(e)}},iniciar(e){qe(e)}};var Ul={fundo:"#F0F8FF",texto:"#0000FF",tag:"u"},Vl={fundo:"#FFF0F5",texto:"#FF0000",tag:"s"},ao=e=>e==="add"?Ul:Vl,Gl="position:fixed;z-index:2147483000;padding:10px;background:#fff;border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2);text-align:left;",Wl=new Set(["Shift","Meta","Control","Alt","AltGraph","CapsLock","NumLock","ScrollLock","Escape","ContextMenu","Dead","Unidentified","Process","Home","End","PageUp","PageDown","Insert"]),Kl="Nenhuma revis\xE3o identificada neste documento.",Jl="Revis\xF5es realizadas com sucesso",Xl="No editor do SEI 5, o rastreio autom\xE1tico de altera\xE7\xF5es ao digitar ainda n\xE3o est\xE1 dispon\xEDvel. Selecione um trecho antes de digitar para registrar a revis\xE3o, ou use o gerenciador de revis\xF5es.";function _t(){let e=new Date,o=t=>String(t).padStart(2,"0");return`${o(e.getDate())}/${o(e.getMonth()+1)}/${e.getFullYear()} ${o(e.getHours())}:${o(e.getMinutes())}`}function qo(e){let o=e.parentNode;o&&(o.insertBefore(e.ownerDocument.createTextNode(e.textContent??""),e),o.removeChild(e))}function Ha(e){let o=e.previousElementSibling;o?.classList?.contains("reviewSP")&&o.parentNode?.removeChild(o)}function Ke(e){e.parentNode?.removeChild(e)}function Zl(e,o){for(let a of[...e.querySelectorAll(".reviewDisplayPro")])Ke(a);let t=o.mode;if(t==="acceptAll"||t==="rejectAll"){for(let a of[...e.querySelectorAll(".reviewSeiPro")]){let s=a.getAttribute("data-review");s==="add"?(Ha(a),t==="acceptAll"?qo(a):Ke(a)):s==="delete"&&(t==="acceptAll"?Ke(a):qo(a))}return}if(t!=="accept"&&t!=="reject")return;let r=[...e.querySelectorAll("span[data-id-review]")].find(a=>a.getAttribute("data-id-review")===String(o.idReview));if(!r)return;let n=(r.getAttribute("data-review")??o.type)==="add";n&&Ha(r),t==="accept"?n?qo(r):Ke(r):n?Ke(r):qo(r)}var Yl=new Set(["P","SPAN","B","I","U","S","STRONG","EM","BR","SUB","SUP","DEL","INS"]),ec=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","BASE","FORM","SVG","MATH","TEMPLATE","NOSCRIPT"]),oc=new Set(["class","style"]);function tc(e){for(let o of[...e.querySelectorAll(".reviewDisplayPro")])Ke(o);for(let o of[...e.querySelectorAll("*")]){if(!o.parentNode)continue;let t=o.tagName.toUpperCase();ec.has(t)?Ke(o):Yl.has(t)||o.replaceWith(...o.childNodes)}for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes]){let r=t.name.toLowerCase(),n=r==="style"&&/url\s*\(|expression|javascript:|@import/i.test(t.value);(!oc.has(r)||n)&&o.removeAttribute(t.name)}}var za=new WeakMap,rc=e=>{let o=za.get(e);if(o)return o;let t={balao:null,gerenciador:null,instrumentados:new WeakSet,avisouCk5:!1,mousedownLigado:!1};return za.set(e,t),t};function Ba(e){let o=e.adaptador,t=rc(e),r=e.win,n=e.doc,a=R=>Y(n,R),s=()=>{let R=r.getOptionsPro?.("usuarioSistema");return typeof R=="string"?R:""},d=R=>new e.win.DOMParser().parseFromString(`<!doctype html><html><body>${R}</body></html>`,"text/html");function i(R,O,Q){let K=R.comment??"",J=String(R.id_review),W=String(R.type),ee=ao(W),se=R.html?typeof R.html=="string"?Ee(n,R.html):R.html:null,ge=(Te,we,Je,fi,bi)=>{let Fo=g("span",{class:"action",role:"button",tabindex:"0",style:`float:right;font-size:80%;margin-left:10px;cursor:pointer;color:${we};`,...Q?{}:{"data-spro-click":"parent.removeReviewPro"},"data-readonly":String(O),"data-id-review":J,"data-mode":Te,"data-type":W,title:fi},be(bi,14,n),` ${Je}`);return Q&&(Fo.addEventListener("click",()=>Q.decidir(Te,J,W,O)),Fo.addEventListener("keydown",Ut=>{let Vt=Ut.key;(Vt==="Enter"||Vt===" ")&&(Ut.preventDefault(),Q.decidir(Te,J,W,O))})),Fo},he=K===""?O?"Nenhum coment\xE1rio":"Adicionar coment\xE1rio":K,ye=Te=>{let we=g("span",{style:"color:#777;font-size:90%;display:block;font-style:italic;margin:10px 0 5px 0;padding:5px;border-radius:5px;",...Te?{"data-info":K===""?"new":"update",...Q?{}:{"data-spro-click":"parent.addCommentReviewPro"}}:{}},be("nota",14,n)," ",g("span",{class:"commentReview info",style:"padding:3px;"},he));return Te&&Q&&we.addEventListener("click",()=>Q.comentar(we)),we},Be=s()===R.user&&!O;return g("div",{class:"reviewDisplayPro",unselectable:"on"},g("span",{contenteditable:"false"},R.text?g("span",{style:"margin:5px;display:block;"},g("span",{style:`background-color:${ee.fundo};`},g(ee.tag,{style:`color:${ee.texto};`},R.text))):null,se?g("div",{class:"textReview","data-spro-tip":"Clique para rolar at\xE9 o texto",...Q?{onclick:()=>Q.rolar(J)}:{"data-spro-click":"scroolToReview","data-spro-args":JSON.stringify([J])}},...se):null,g("span",{style:"color:#777;font-size:90%;margin-left:5px;"},be("pessoa",14,n),g("span",{class:"info"})," ",g("strong",{class:"title-reviewtip",title:R.user},R.user)),g("span",{style:"color:#777;font-size:80%;margin-left:10px;font-style:italic;"},be("relogio",13,n),` ${R.date}`),ge("accept","#9CB639","Aceitar","Aceitar revis\xE3o","check"),ge("reject","#E46E64","Rejeitar","Rejeitar revis\xE3o","cancelar"),Be?ye(!0):K===""&&!O?null:ye(!1)))}function c(R){return{date:R.getAttribute("data-date-review")??"",id_review:R.getAttribute("data-id-review")??"",type:R.getAttribute("data-review")??"",user:R.getAttribute("data-user-review")??"",comment:R.getAttribute("data-comment")??"",text:!1}}function l(R,O){return o.somenteLeitura(R)?(o.recusarEscrita(),!1):(o.versao===4?o.withEdit(R,()=>o.transformBodyHtml(R,O)):o.transformBodyHtml(R,O),!0)}function m(R,O){let Q=d(R).body;return O(Q),Q.innerHTML}function x(R){let O=t.balao;if(O){if(!R){let Q=!1;try{Q=O.el.matches(":hover")}catch{Q=!1}if(Q)return}O.el.remove(),t.balao=null}}function v(R,O){x(!0);let Q=R?.closest?.("span.reviewSeiPro");if(!Q)return;let K={rolar:ee=>H(ee),decidir:(ee,se,ge,he)=>T({mode:ee,idReview:se,type:ge,readonly:he}),comentar:ee=>w(ee)},J=i(c(Q),!1,K);J.setAttribute("style",Gl),n.body.append(J),t.balao={el:J,marca:Q};let W=Q.getBoundingClientRect?.();if(W){let ee=Q.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),se=J.getBoundingClientRect?.().width??0,ge=Math.max(8,Math.min(W.left+(ee?.left??0),(e.win.innerWidth||0)-se-8));J.style.left=`${ge}px`,J.style.top=`${W.bottom+(ee?.top??0)+4}px`,J.style.setProperty("margin","0","important")}}function b(R){x(!1)}function u(R,O){O!==""?(R.setAttribute("data-comment",O.replace(/(\r\n|\n|\r)/gm," ")),R.setAttribute("data-date-review",_t())):R.removeAttribute("data-comment")}function f(R){let O=o.getInstance(R);if(!O)return;if(o.versao!==5){o.saveSnapshot(O);return}let Q=R.getAttribute("data-id-review")??"",K=R.getAttribute("data-comment"),J=R.getAttribute("data-date-review");l(O,W=>m(W,ee=>{let se=[...ee.querySelectorAll("span[data-id-review]")].find(ge=>ge.getAttribute("data-id-review")===Q);se&&(K!==null?(se.setAttribute("data-comment",K),J!==null&&se.setAttribute("data-date-review",J)):se.removeAttribute("data-comment"))}))}function w(R){let O=R.querySelector(".commentReview");if(!O)return;let Q=o.getInstance(R);if(Q&&o.somenteLeitura(Q)){o.recusarEscrita();return}let K=(t.balao?.el.contains(R)?t.balao.marca:null)??R.closest(".reviewSeiPro");if(!K||(R.getAttribute("data-info")==="new"&&(O.textContent=""),O.setAttribute("contenteditable","true"),O.focus?.(),O.getAttribute("data-spro-edicao")))return;O.setAttribute("data-spro-edicao","sim");let J=()=>{let W=(O.textContent??"").trim();R.setAttribute("data-info",W!==""?"update":"new"),u(K,W)};O.addEventListener("keydown",W=>{if(W.key==="Enter"){W.preventDefault(),O.blur?.();return}setTimeout(J,100)}),O.addEventListener("blur",()=>{J(),f(K)})}function E(R){R&&w(R)}function C(R){let O=n.querySelector("#boxReviews");O&&(O.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R))),n.querySelector("#reviewBarra")?.setAttribute("hidden",""))}function k(R,O,Q){let K=O??o.getInstance(R);if(!K)return;let J=Q??{mode:R?.getAttribute("data-mode")??void 0,idReview:R?.getAttribute("data-id-review")??void 0,type:R?.getAttribute("data-type")??void 0,readonly:R?.getAttribute("data-readonly")==="true"};if(x(!0),!l(K,ee=>m(ee,se=>Zl(se,J))))return;if(J.mode==="acceptAll"||J.mode==="rejectAll"){if(!n.querySelector("#boxReviews"))return;C(Jl);let ee=t.gerenciador;setTimeout(()=>{ee&&t.gerenciador===ee&&ee.fechar()},3e3)}else J.readonly&&Z()}function T(R){let O=o.getInstance();O&&k(null,O,R)}function N(R){let O=o.getInstance(R);O&&k(R,O)}function z(R){for(let O of o.getAllInstances()){let Q=o.findInBody(O,".reviewSeiPro").find(K=>K.getAttribute("data-id-review")===R);if(Q)return Q}return null}function H(R){let O=z(String(R));if(!O)return;let Q=n.getElementById("divEditores");if(o.versao===4&&Q?.scrollTo){let K=O.closest("p")??O,J=K.getBoundingClientRect?.();if(J){Q.scrollTo({top:J.top+(K.ownerDocument.defaultView?.pageYOffset??0)+200,behavior:"smooth"});return}}O.scrollIntoView?.({behavior:"smooth",block:"center"})}function $(R,O,Q,K=!0){let J=ao(R);return g("span",{"data-review":R,class:"reviewSeiPro","data-id-review":O,"data-date-review":_t(),"data-user-review":s(),style:`background-color:${J.fundo};`},...K?[g(J.tag,{style:`color:${J.texto};`},...Q)]:Q)}function D(R,O,Q,K,J,W){let ee=Re(8);if(Q==="change"){if(o.versao===4){let Je={"data-review":O,"data-user-review":s(),"data-date-review":_t(),"data-id-review":ee,class:"reviewSeiPro"};o.applyStyle(R,{element:"span",attributes:{...Je,style:`background-color: ${ao(O).fundo}`}}),o.applyStyle(R,{element:ao(O).tag,attributes:{...Je,style:`color:${ao(O).texto}`}});return}let ye=o.getSelectedHtml(R),Be=ao(O),Te=ye?Ee(n,ye):[g(Be.tag,{style:`color:${Be.texto};`})],we=$(O,ee,Te,!1);o.withEdit(R,()=>o.insertHtml(R,we.outerHTML));return}let se=$(O,ee,[n.createTextNode(K)]),ge=J?'<span class="reviewSP">&nbsp;</span> ':"",he=W?`${g("p",{class:W},se).outerHTML} `:se.outerHTML+ge;o.withEdit(R,()=>o.insertHtml(R,he))}function B(R,O,Q,K,J){let W=o.getInstance();W&&D(W,R==="delete"?"delete":"add",O==="change"?"change":"insert",Q??"",K??!1,J??!1)}let j=()=>[...n.querySelectorAll(".getReviewButton")],U=()=>j().some(R=>R.classList.contains("cke_button_on"));function S(R){let O=R,Q=typeof O.getSelection=="function"?O.getSelection():null;return Q&&typeof Q.getRanges=="function"&&typeof O.createRange=="function"?O:null}let y=()=>e.win.CKEDITOR??{};function p(R){let O=R.getSelection()?.getRanges()??[],Q=O[O.length-1];if(!Q||!R.createRange)return null;let K=R.createRange();return K.setStart(Q.endContainer,Q.endOffset),K.setEnd(Q.endContainer,Q.endOffset),K}function h(R,O){let Q=R.getSelection()?.getRanges()[0];if(!Q)return null;let K=Q.startContainer,J=y(),W=J.NODE_TEXT??3,ee=O==="prev"?Q.startOffset-1:Q.startOffset;if(K.type===W&&Q.startOffset)return K.getText()[ee]??null;let se=J.dom?.walker;if(!se||!R.editable)return null;Q.collapse(!0),Q.setStartAt(R.editable(),J.POSITION_AFTER_START??3);let ge=new se(Q);for(let he=ge.previous();he;he=ge.previous())if(he.type===W)return he.getText().slice(-1);return null}function P(R){let O=R.getSelection()?.getNative?.(),Q=O?.focusNode?.parentElement??null,K=O?.anchorNode?.parentElement??null,J=[];for(let W=Q;W&&(J.push(W.cloneNode(!0)),W!==K);W=W.nextElementSibling);return J}let I=R=>R?.closest("span")?.getAttribute("data-review")==="add";function A(R,O,Q){let K=Q.data?.keyCode,J=Q.data?.domEvent?.$?.key??"",W=O.getSelection();if(!W)return;let ee=W.getStartElement()?.$??null,se=ee?.closest("span")??null,ge=W.getSelectedText();if(se?.classList.contains("commentReview"))return;let he=ye=>ye===" "?"\xA0":ye;if(ge===""&&K===8&&se?.getAttribute("data-review")!=="add"){o.saveSnapshot(R);let ye=p(O),Be=h(O,"prev");Be&&D(R,"delete","insert",he(Be),!1,!1),ye&&W.selectRanges([ye]),o.saveSnapshot(R)}else if(ge===""&&K===46){o.saveSnapshot(R),p(O);let ye=h(O,"next");ye&&D(R,"delete","insert",he(ye),!1,!1),o.saveSnapshot(R)}else if(!_(J,Q))if(ge!==""){o.saveSnapshot(R);let ye=L(K,J);if(ge.includes(`

`)){for(let we of P(O))D(R,"delete","insert",we.textContent??"",!0,we.getAttribute("class")??!1);o.saveSnapshot(R)}else D(R,"delete","insert",ge,!0,!1),D(R,"add","insert",ye,!1,!1),o.saveSnapshot(R);let Te=(O.getSelection()?.getStartElement()?.$??null)?.closest("span")??null;if(K!==8&&K!==46&&J.length===1&&Te?.getAttribute("data-review")==="add"){let we=p(O);setTimeout(()=>{for(let Je of Te.querySelectorAll("u"))Je.textContent=J;we&&O.getSelection()?.selectRanges([we])})}}else I(ee)||(o.saveSnapshot(R),D(R,"add","change","",!1,!1),o.saveSnapshot(R))}let _=(R,O)=>R===""||Wl.has(R)||R.startsWith("Arrow")||M(O),M=R=>{let O=R.data?.domEvent?.$;return!!(O&&(O.ctrlKey||O.metaKey)&&!O.altKey)};function L(R,O){return R===8?" ":R===46||R===32?"":O.length===1?O:""}function q(R,O){let Q=O.data?.keyCode,K=O.data?.domEvent?.$?.key??"";if(_(K,O))return;let J=o.getSelectedText(R);if(J!==""){let W=L(Q,K);D(R,"delete","insert",J,!0,!1),W&&D(R,"add","insert",W,!1,!1);return}t.avisouCk5||(t.avisouCk5=!0,a(Xl))}function F(R){let O=o.getInstance();O&&X(O,R??{})}function G(R){let O=o.getInstance(R??null);return!O||t.instrumentados.has(O)?!1:(o.versao===4?o.on(O,"key",Q=>{U()&&X(O,Q)}):o.on(O,"keydown",Q=>{let K=Q;U()&&X(O,{data:{keyCode:K.keyCode,domEvent:{$:K}}})}),t.instrumentados.add(O),!0)}function X(R,O){let Q=o.versao===4?S(R):null;Q?A(R,Q,O):q(R,O)}function oe(R){let O=j(),Q=!U();for(let K of O)K.classList.add(Q?"cke_button_on":"cke_button_off"),K.classList.remove(Q?"cke_button_off":"cke_button_on"),K.setAttribute("aria-pressed",String(Q));Q&&G(R??null)}function ie(R){let O=o.findInBody(R,".reviewSeiPro"),Q=new Set,K={rolar:W=>H(W),decidir:(W,ee,se,ge)=>T({mode:W,idReview:ee,type:se,readonly:ge}),comentar:()=>{}},J=[];for(let W of O){let ee=W.getAttribute("data-id-review")??"";if(ee!==""&&Q.has(ee))continue;Q.add(ee);let se=(W.closest("p")??W).cloneNode(!0);for(let he of[se,...se.querySelectorAll(".reviewSeiPro")])he.classList.contains("reviewSeiPro")&&(he.getAttribute("data-id-review")??"")===ee&&he.classList.add("reviewHighlights");tc(se);let ge=[...se.childNodes].map(he=>n.importNode(he,!0));J.push(i({...c(W),html:ge},!0,K))}return J}function Z(R){let O=n.querySelector("#boxReviews");if(!O)return;x(!0);let Q=o.getInstance(),K=Q?ie(Q):[],J=n.querySelector("#reviewBarra");if(K.length===0){O.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R??Kl))),J?.setAttribute("hidden","");return}O.replaceChildren(...K),J?.removeAttribute("hidden");let W=n.querySelector("#reviewContagem");W&&(W.textContent=K.length===1?"1 revis\xE3o no documento":`${K.length} revis\xF5es no documento`)}function pe(R){if(!o.getInstance(R??null))return;t.gerenciador?.fechar();let Q=se=>()=>T({mode:se}),K=g("button",{type:"button",class:"spro-botao",id:"reviewRejectAll",title:"Rejeitar todas as revis\xF5es",onclick:Q("rejectAll")},"Rejeitar todas"),J=g("button",{type:"button",class:"spro-botao primario",id:"reviewAcceptAll",title:"Aceitar todas as revis\xF5es",onclick:Q("acceptAll")},"Aceitar todas"),W=re(ce("Altera\xE7\xF5es e coment\xE1rios marcados no texto. Aceitar mant\xE9m a altera\xE7\xE3o; rejeitar a desfaz. Clique no trecho para ir at\xE9 ele no documento."),g("div",{class:"spro-barra",id:"reviewBarra"},g("span",{class:"spro-nota",id:"reviewContagem"}),g("div",{style:"display:flex;gap:8px;"},K,J)),g("div",{id:"boxReviews"}));W.id="dialogReviewPro";let ee=te(n,{titulo:"Gerenciar Revis\xF5es",largura:700,conteudo:W,aoFechar:()=>{t.gerenciador===ee&&(t.gerenciador=null),x(!0)}});t.gerenciador=ee,Z()}return{globais:{setStyleReview:B,showReviewTips:v,hideReviewTips:b,scroolToReview:H,getHtmlReviewDisplayPro:(R,O)=>i(R,O??!1,null).outerHTML,addCommentReviewPro:E,removeReviewPro:N,setRemoveReviewPro:k,getBoxCtrReview:pe,getDialogReview:()=>{},contentDialogReview:Z,getBoxReview:oe,initStyleReview:G,getStyleReview:F},iniciar:()=>{o.versao!==5||t.mousedownLigado||(t.mousedownLigado=!0,n.addEventListener("mousedown",R=>{let O=R.target;if(!O||t.balao?.el.contains(O))return;let Q=O.closest?.("span.reviewSeiPro");Q&&O.closest(".ck-editor__editable_inline")&&e.checkOpcao("revisaotexto")?v(Q):x(!1)},!0))}}}var Fa={id:"review",globais:e=>Ba(e).globais,iniciar:e=>Ba(e).iniciar()};var nc='<p class="sessionBreakPro" style="counter-reset: paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 "></p>',ac="paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 ",ja={id:"session-break",globais:e=>({getSessionBreak:o=>Ro(e,o,nc,(t,r)=>{if(e.adaptador.versao!==5)return;let n=t,a=n.plugins?.has("GeneralHtmlSupport")?n.plugins.get("GeneralHtmlSupport"):null,s=Ie(n,r)?.previousSibling;a&&s?.name==="paragraph"&&a.setModelHtmlStyles("p",{"counter-reset":ac},s)})})};var ic="\u2588",Ae="sigiloSEI",ze="sigiloSEI_tarja",sc="https://seipro.app/pages/SIGILODOC.html",Ho=e=>e,lc=e=>String(e).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Oo=(e,o)=>new RegExp(`\\b${lc(e)}\\b`,o),He=(e,o,t)=>e===1?o:t,cc=e=>e.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi)??[],dc=e=>e.match(/(([0-9]{3}.[0-9]{3}.[0-9]{3}-[0-9]{2}))/gi)??[],Qa=e=>[...e].sort().filter((o,t,r)=>!t||o!==r[t-1]);function Lt(e){let o=e.parentNode;if(o){for(;e.firstChild;)o.insertBefore(e.firstChild,e);o.removeChild(e)}}function Ua(e,o){let t=Oo(o,"igm");for(let r of[...e.childNodes])if(r.nodeType===3){let n=r.nodeValue??"";if(t.lastIndex=0,!t.test(n))continue;t.lastIndex=0;let a=r.ownerDocument,s=a.createDocumentFragment(),d=0,i=t.exec(n);for(;i!==null;){if(i[0]==="")t.lastIndex++;else{i.index>d&&s.appendChild(a.createTextNode(n.slice(d,i.index)));let c=a.createElement("span");c.className=Ae,c.textContent=i[0],s.appendChild(c),d=i.index+i[0].length}i=t.exec(n)}d<n.length&&s.appendChild(a.createTextNode(n.slice(d))),r.parentNode?.insertBefore(s,r),r.parentNode?.removeChild(r)}else if(r.nodeType===1){let n=r;if(n.classList?.contains(Ae)||n.classList?.contains(ze))continue;Ua(n,o)}}function Va(e){let o=e?.classes;if(!o)return[];if(typeof o=="string")return o.split(/\s+/);if(Array.isArray(o))return o.slice();let t=o;if(typeof t.forEach=="function"){let r=[];return t.forEach(n=>{r.push(n)}),r}return Object.keys(o)}function $o(e){return!e||typeof e.is!="function"||!e.is("$text")?!1:Va(e.getAttribute("htmlSpan")).includes(Ae)}function uc(e){let o={...e},t=Va(e).filter(n=>n&&n!==Ae);t.length?o.classes=t:delete o.classes;let r=n=>!n||typeof n=="object"&&Object.keys(n).length===0;return r(o.classes)&&r(o.attributes)&&r(o.styles)?null:o}function pc(e){try{let o=e.document.selection,t=o.getFirstPosition();if(!t)return null;let r=t.textNode;if($o(r)||(r=$o(t.nodeAfter)?t.nodeAfter:o.isCollapsed&&$o(t.nodeBefore)?t.nodeBefore:null),!r)return null;let n=r.getAttribute("htmlSpan"),a=JSON.stringify(n),s=c=>$o(c)&&JSON.stringify(c.getAttribute("htmlSpan"))===a,d=r,i=r;for(;s(d.previousSibling);)d=d.previousSibling;for(;s(i.nextSibling);)i=i.nextSibling;return{range:e.createRange(e.createPositionBefore(d),e.createPositionAfter(i)),valor:n}}catch{return null}}function Rt(e){if(!e)return;let o=Ho(e);if(o.model||o._saidaSigiloProRegistrada)return;let t=o.dataProcessor?.htmlFilter;!t||typeof t.addRules!="function"||(o._saidaSigiloProRegistrada=!0,t.addRules({elements:{span(r){let n=r.attributes;n&&/(^|\s)sigiloSEI_tarja(\s|$)/.test(n.class??"")&&delete n["data-text"]}}},{applyToAll:!0}))}function mc(e){if(!e)return!1;if(typeof e=="string")return/(^|\s)sigiloSEI_tarja(\s|$)/.test(e);let o=e;return typeof o.indexOf=="function"?o.indexOf(ze)!==-1:typeof o.has=="function"?o.has(ze):Object.hasOwn(e,ze)}function Dt(e){if(!e)return;let o=Ho(e);if(!o.model||o._saidaSigiloCK5ProRegistrada)return;let t=o.data?.downcastDispatcher;!t||typeof t.on!="function"||(o._saidaSigiloCK5ProRegistrada=!0,t.on("attribute",(r,n,a)=>{if(a?.options?.seiProInterno)return;let s=n?.attributeNewValue;if(!s||typeof s!="object"||!s.attributes||!Object.hasOwn(s.attributes,"data-text")||!mc(s.classes))return;let d={};for(let i of Object.keys(s.attributes))i!=="data-text"&&(d[i]=s.attributes[i]);n.attributeNewValue={...s,attributes:d}},{priority:"high"}))}function gc(e){Rt(e),Dt(e)}function Le(e,...o){let t=e==="ok"?"check":e==="aviso"?"alerta":"nota",r=e==="ok"?"var(--spro-ok)":e==="aviso"?"var(--spro-aviso)":"var(--spro-destaque)",n=be(t,15);return n.setAttribute("style",`color:${r};vertical-align:-2px;margin-right:6px;`),g("label",{},n,...o)}var fc=()=>g("br"),Ga={id:"sigilo",globais(e){let o=e.adaptador,t=e.win,r=k=>Y(e.doc,k);function n(k,T){let N=e.doc.defaultView?.DOMParser??globalThis.DOMParser,z=new N().parseFromString(`<!doctype html><html><body>${k}</body></html>`,"text/html");return T(z.body),z.body.innerHTML}function a(k){let T=null;return o.transformBodyHtml(k,N=>(T=N,N)),T}let s=(k,T)=>typeof t.randomNumber=="function"?t.randomNumber(k,T):Math.floor(Math.random()*(T-k+1)+k);function d(k,T){if(typeof t.hasSelection=="function"&&!t.hasSelection(k))return r(T),null;let N=o.getSelectedHtml(k);return N||(r(T),null)}function i(k){let T=o.getInstance(k);if(!T)return;if(o.somenteLeitura(T)){o.recusarEscrita();return}let N=Ho(T).model;if(N){let D=pc(N);if(D){N.change(B=>{let j=uc(D.valor);j?B.setAttribute("htmlSpan",j,D.range):B.removeAttribute("htmlSpan",D.range)});return}}let z=N?null:o.getSelectionElement(T),H=z?.closest?z.closest(`span.${Ae}`):null;if(H){let D=`seiProUnmark_${Date.now()}`;try{H.setAttribute("data-seipro-unmark",D)}catch{}o.transformBodyHtml(T,B=>n(B,j=>{let U=j.querySelector(`span.${Ae}[data-seipro-unmark="${D}"]`);U&&Lt(U)}));return}let $=d(T,"Selecione um texto para adicionar a marca de sigilo.");$!==null&&o.withEdit(T,()=>o.insertHtml(T,`<span class="${Ae}">${$}</span>`))}function c(k){let T=o.getInstance(k);if(!T)return;if(o.somenteLeitura(T)){o.recusarEscrita();return}let N=d(T,"Selecione um texto para tarjar.");N!==null&&(o.withEdit(T,()=>o.insertHtml(T,`<span class="${Ae}">${N}</span>`)),setTimeout(()=>f(null,"apply",!1,!1,T),0))}let l=(k,T)=>k?.querySelector(`#${T}`)??null,m=(k,...T)=>{k&&(k.replaceChildren(...T),k.removeAttribute("hidden"))},x=k=>{k&&(k.replaceChildren(),k.setAttribute("hidden",""))},v=k=>k&&typeof k.querySelector=="function"?k:null;function b(k,T){let N=v(k);if(!N)return;let z=T??o.getInstance();if(!z)return;let H=o.getBodyContainer(z),$=H?H.querySelectorAll(`p span.${Ae}`).length:0;m(l(N,"tabSigilo1_result"),$===0?Le("info",'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o bot\xE3o de marca de sigilo da barra de ferramentas.'):Le("info",`${$} ${He($,"marca","marcas")} de sigilo ${He($,"encontrada","encontradas")} no documento!`))}function u(k){let T=k??o.getInstance();T&&o.transformBodyHtml(T,N=>n(N,z=>{let H=z.querySelectorAll(`.${ze}`).length;for(let $ of z.querySelectorAll(".sigiloSEI_sigilo_mark"))$.parentNode?.removeChild($);if(H>0){let $=z.ownerDocument.createElement("p");$.setAttribute("class","sigiloSEI_sigilo_mark"),$.setAttribute("contenteditable","false"),$.setAttribute("style","font-size: 6pt;color: #ccc;font-family: monospace;"),$.textContent=`#_contem_${H}_marcas_sigilo`,z.appendChild($)}}))}function f(k,T,N=!1,z=!1,H){let $=H??o.getInstance();if(!$)return;let D=v(k),B=l(D,"tabSigilo1_result"),j=l(D,"tabSigilo2_result"),U=l(D,"tabSigilo3_result"),S=Ho($).model;if(T==="replace"){let y=l(D,"inputSigiloTexto"),p=N||(D?(y?.value??"").trim():""),h;if(p!==""){let P=0;z&&D&&(P=Number.parseInt(j?.querySelector(".count")?.textContent??"0",10)||0);let I=0,A=0;if(o.transformBodyHtml($,_=>n(_,M=>{for(let q of M.querySelectorAll("p")){for(let F of q.querySelectorAll(`span.${Ae}`))Oo(p,"igm").test(F.textContent??"")&&Lt(F);Ua(q,p)}I=[...M.querySelectorAll("p")].map(q=>q.textContent).join(" ").match(Oo(p,"igm"))?.length??0})),S&&I>0){let _=Oo(p,"i"),M=a($);A=I,I=0,typeof M=="string"&&n(M,L=>{for(let q of L.querySelectorAll(`p span.${Ae}`))_.test(q.textContent??"")&&I++})}if(I===0&&A>0)h=Le("aviso","Texto encontrado, mas o editor n\xE3o manteve a marca de sigilo.");else if(I>0){let _=I+P;h=Le("ok",g("span",{class:"count"},String(_)),` ${He(_,"marca","marcas")} ${He(_,"adicionada","adicionadas")} com sucesso!`)}else h=Le("info","Nenhum texto encontrado!")}else h=Le("info","Digite um texto para adicionar a marca de sigilo");D&&(m(j,h),x(U),b(D,$))}else if(T==="remove"){let y=0;o.transformBodyHtml($,h=>n(h,P=>{for(let I of P.querySelectorAll(`span.${Ae}`))Lt(I),y++;for(let I of P.querySelectorAll(`span.${ze}`)){let A=I.getAttribute("data-text");if(typeof A!="string"||A==="")continue;let _=Ee(P.ownerDocument,`<div>${A}</div>`)[0];for(;_?.firstChild;)I.parentNode?.insertBefore(_.firstChild,I);I.parentNode?.removeChild(I),y++}}));let p=y===0?Le("info","Nenhuma marca encontrada!"):Le("ok",`${y} ${He(y,"marca","marcas")} ${He(y,"removida","removidas")} com sucesso!`);D&&(m(U,p),x(j),b(D,$)),u($)}else if(T==="apply"){gc($);let y=0,p=0;if(o.transformBodyHtml($,h=>n(h,P=>{p=P.querySelectorAll(`span.${ze}`).length;for(let I of P.querySelectorAll(`span.${Ae}`))P.contains(I)&&(I.setAttribute("data-text",I.innerHTML),I.textContent=ic.repeat(s(8,15)),I.setAttribute("class",ze),y++)})),S&&y>0){let h=a($);typeof h=="string"&&n(h,P=>{y=Math.min(y,Math.max(0,P.querySelectorAll(`span.${ze}`).length-p))})}y>0?m(B,Le("ok",`${y} ${He(y,"marca","marcas")} ${He(y,"tarjada","tarjadas")} com sucesso!`,fc(),`${He(y,"Esta marca tarjada poder\xE1 ser revertida","Estas marcas tarjadas poder\xE3o ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`)):D&&b(D,$),D&&(x(j),x(U)),u($)}else if(T==="email_cpf"){D&&x(j);let p=o.getBodyContainer($)?.textContent??"",h=Qa(cc(p)),I=[...Qa(dc(p)),...h];if(I.length===0){D&&m(j,Le("info","Nenhum dado pessoal (e-mail ou CPF) encontrado!"));return}for(let A of I)f(D,"replace",A,!0,$)}}function w(k){let T=k??o.getInstance();if(!T)return;let N=o.getSelectedText(T)||"",z=g("input",{type:"text",id:"inputSigiloTexto",value:N,placeholder:"Texto a marcar",autocomplete:"off",spellcheck:"false"}),H=(h,P,I,A=!0)=>g("button",{type:"button",id:h,class:A?"spro-botao primario":"spro-botao",onclick:I},P),$=h=>g("div",{id:h,class:"spro-nota",hidden:""}),D=g("div",{id:"dialogSigiloPro",class:"spro-form"}),B=h=>()=>f(D,h,!1,!1,T),j=re(ce("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),V("Localizar texto e adicionar marca de sigilo",{para:"inputSigiloTexto",dica:"Cada ocorr\xEAncia do texto, no documento inteiro, recebe a marca de sigilo."},g("div",{class:"spro-linha"},z,H("btnSigiloReplace","Adicionar",B("replace")))),V("Localizar dados pessoais",{dica:"Procura e-mails e CPFs em todo o documento e adiciona a marca de sigilo a cada um."},g("div",{},H("btnSigiloEmailCpf","Localizar dados pessoais",B("email_cpf"),!1))),$("tabSigilo2_result")),U=re(ce("A tarja cobre com blocos pretos todo o texto que est\xE1 com marca de sigilo."),V("Aplicar tarja de sigilo no documento",{},g("div",{},H("btnSigiloApply","Aplicar tarja",B("apply")))),$("tabSigilo1_result")),S=re(ce("Tira as marcas de sigilo e devolve o texto original das tarjas."),V("Remover todas as marcas de sigilo do documento",{},g("div",{},H("btnSigiloRemove","Remover marcas",B("remove")))),$("tabSigilo3_result"),g("div",{id:"tabSigilo3_info",class:"spro-nota"},Le("aviso","Marcas de sigilo j\xE1 tarjadas n\xE3o poder\xE3o ser revertidas ap\xF3s salvar e abandonar este editor de documentos."))),y=re(ce("Acesse o guia r\xE1pido sobre como ",g("a",{href:sc,target:"_blank",rel:"noopener noreferrer",class:"linkDialog"},"adicionar marca de sigilo e tarjas pretas de confidencialidade"),".")),p=Ce("sigilo",[["localizar","1. Localizar texto e dados pessoais"],["tarjar","2. Tarjar marcas de sigilo"],["remover","Remover marcas"],["guia","Guia r\xE1pido"]],{localizar:j,tarjar:U,remover:S,guia:y});D.append(g("div",{id:"sigiloTabs"},p.barra,g("div",{},...p.paineis))),te(e.doc,{titulo:"Gerenciar marcas de sigilo do documento",largura:720,conteudo:D}),p.selecionar("localizar"),b(D,T)}function E(k){let T=o.getInstance(k);T&&w(T)}function C(){}return{getMarkSigilo:i,getTarjaSigilo:c,getBoxSigilo:E,getDialogSigilo:C,openDialogSigilo:w,actionsMarkSigilo:f,registrarSaidaSigiloCK4Pro:Rt,registrarSaidaSigiloCK5Pro:Dt,rodapeSigiloMark:u,htmlTabSigiloResult:b}},iniciar(e){if(e.adaptador.versao===5)Dt(e.adaptador.getInstance());else for(let o of e.adaptador.getAllInstances())Rt(o)}};var Wa=["seiSlim","seiSlim_parent","seiSlim_view"],zo="seiSlim_editor";function Ka(e,o){for(let t of e.doc.querySelectorAll(".getNewStyleButton"))t.classList.toggle("cke_button_on",o),t.classList.toggle("cke_button_off",!o)}function Ja(e,o){if(o){for(let t of e.doc.head.querySelectorAll('link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]'))t.remove();e.win.insertFontIcon?.("head"),e.doc.body.classList.add(...Wa),(e.win.localStorage?.getItem("darkModePro")||e.doc.documentElement.getAttribute("data-spro-tema")==="escuro")&&e.doc.body.classList.add("dark-mode")}else e.doc.body.classList.remove(...Wa),e.win.localStorage?.getItem("seiSlim")||e.doc.body.classList.remove("dark-mode")}var Xa={id:"style-editor",iniciar(e){e.win.addEventListener("storage",o=>{let t=o;if(t.key!==zo)return;let r=!!t.newValue;Ka(e,r),Ja(e,r)})},globais(e){function o(t){t==="set"?e.win.localStorage.setItem(zo,"true"):e.win.localStorage.removeItem(zo),Ja(e,t==="set")}return{getBoxStyleEditor(t){let r=!e.win.localStorage.getItem(zo);Ka(e,r),o(r?"set":"remove")},updateStyleEditor:o}}};var Za="seipro-estilos-frequentes-css",Nt="spro-estilo-frequente",qt="spro-estilo-frequente-ultimo",Ya="Mais usados";function $t(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function bc(e,o){let t=$t(e,"EstiloUI")?.estilosPermitidos;if(!t||typeof t.remove!="function"||typeof t.addMany!="function")return 0;let r=Array.from(t),n=r;try{let c=e.model.document.selection.anchor?.root?.rootName,l=$t(e,"EstiloEditing")?.getEstilosPermitidos?.(c);Array.isArray(l)&&l.length===r.length&&l.every(m=>r.includes(m))&&(n=l)}catch{}let{frequentes:a}=bo(n.map(c=>c.nome),eo(o)),s=new Set(a),d=new Map(n.map(c=>[c.nome,c])),i=[...a.map(c=>d.get(c)).filter(c=>!!c),...n.filter(c=>!s.has(c.nome))];if(i.length!==r.length||i.some((c,l)=>c!==r[l])){for(;t.length;)t.remove(0);t.addMany(i)}return a.length}function hc(e){if(e<=0)return"";let o=".ck.ck-dropdown.estilo .ck-dropdown__panel .ck-list";return[`${o} > li:nth-child(${e}) { border-bottom: 1px solid var(--ck-color-base-border, #c4c4c4); margin-bottom: 4px; padding-bottom: 4px; }`,`${o} > li:first-child::before { content: "${Ya}"; display: block; padding: 4px 10px 2px; font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; opacity: .65; }`].join(`
`)}var vc=[`li.${qt} { border-bottom: 1px solid #c4c4c4; margin-bottom: 3px; padding-bottom: 3px; }`,`ul.cke_panel_list > li.${Nt}:first-child::before { content: "${Ya}"; display: block; padding: 4px 6px 2px; font: bold 10px/1.2 Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; color: #666; }`].join(`
`);function ei(e,o){if(!e)return;let t=e.getElementById(Za);if(!t){if(!o)return;t=e.createElement("style"),t.id=Za,(e.head||e.documentElement).appendChild(t)}t.textContent!==o&&(t.textContent=o)}function xc(e,o){let t=e?._?.list,r=t?._?.items,n=t?.element?.$;if(!r||!n)return 0;let a=n.ownerDocument,s=Object.keys(r),{frequentes:d}=bo(s,eo(o)),i=new Set(d),c=[...d,...s.filter(x=>!i.has(x))],l=a.activeElement,m=new Map;for(let x of c){let v=a.getElementById(r[x]??"");v?.parentElement&&(v.classList.toggle(Nt,i.has(x)),v.classList.remove(qt),m.set(v.parentElement,[...m.get(v.parentElement)??[],v]))}for(let[x,v]of m){v.filter(f=>f.classList.contains(Nt)).at(-1)?.classList.add(qt);let u=Array.from(x.children).filter(f=>v.includes(f));if(!(u.length===v.length&&u.every((f,w)=>f===v[w])))for(let f of v)x.appendChild(f)}return l&&l!==a.activeElement&&n.contains(l)&&l.focus?.(),d.length&&ei(a,vc),d.length}var oi={id:"styles-frequentes",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("estilosfrequentes"))return;let o=(()=>{try{return e.win.localStorage??null}catch{return null}})();if(e.adaptador.versao===5){let t=e.adaptador.getInstance();if(!t||t.__sproEstilosFrequentes)return;t.__sproEstilosFrequentes=!0;let r=()=>{try{ei(e.doc,hc(bc(t,o)))}catch{}},n=()=>$t(t,"EstiloEditing")?.estilos??{};t.commands?.get?.("estilo")?.on?.("execute",(a,s)=>{let d=s?.[0];typeof d=="string"&&Object.hasOwn(n(),d)&&(oo(d,o),setTimeout(r,0))},{priority:"low"}),t.commands?.get?.("style")?.on?.("execute",(a,s)=>{let d=s?.[0]?.styleName;typeof d=="string"&&oo(d,o)},{priority:"low"}),t.model?.document?.selection?.on?.("change",r,{priority:"low"}),r();return}for(let t of e.adaptador.getAllInstances()){let r=t?.ui?.get?.("Styles");if(!r||r.__sproEstilosFrequentes)continue;r.__sproEstilosFrequentes=!0;let n=r.onOpen;r.onOpen=function(...s){let d=typeof n=="function"?n.apply(this,s):void 0;try{xc(this,o)}catch{}return d};let a=r.onClick;r.onClick=function(s,...d){let i=typeof a=="function"?a.call(this,s,...d):void 0;return typeof s=="string"&&oo(s,o),i}}}};var yc="seipro-bookmark",ti="bookmark-",Ec=e=>e.replace(/^\./,""),ri={id:"sumario",globais(e){let o=e.adaptador,t=i=>Y(e.doc,i);function r(i){let c=new Set;for(let l of o.findInBody(i,"p")){let m=(l.getAttribute("class")??"").trim().split(/\s+/)[0];m&&c.add(m)}return[...c]}function n(i,c,l){let m=i.map(x=>g("option",{value:`.${x}`,...x===l?{selected:"selected"}:{}},x));return c?[g("option",{value:""},"(nenhum)"),...m]:m}function a(i,c,l){let m=e.doc.querySelector(`select#${c}`);m&&m.replaceChildren(...l.map(([x,v])=>g("option",{value:v},x)))}function s(i,c,l){let m=l??o.getInstance();if(!m)return!1;let x=new Set(c.map(Ec).filter(Boolean));if(!x.size)return!1;if(o.somenteLeitura(m))return o.recusarEscrita(),!1;let v=o.findInBody(m,"p").filter(f=>(f.textContent??"").trim()!==""&&[...f.classList].some(w=>x.has(w)));if(!v.length)return t("Nenhum par\xE1grafo do documento tem os estilos escolhidos."),!1;let b='<p class="Texto_Alinhado_Esquerda"><strong>SUM\xC1RIO</strong></p>',u=0;return o.withEdit(m,()=>{for(let w of v){let E=No(w,ti,o.versao===5)??`${ti}${Re(16)}`;Do(e,m,w,E,yc)&&(b+=`<p class="Texto_Alinhado_Esquerda"><a href="#${ne(E)}">${ne((w.textContent??"").trim())}</a></p>`,u+=1)}if(!u)return;let f=o.versao===5?o.getSelectionParagraph(m):null;f?o.insertHtmlBefore(m,f,b):o.insertHtml(m,b)}),u?!0:(t("N\xE3o foi poss\xEDvel criar o sum\xE1rio: nenhum t\xEDtulo aceitou a \xE2ncora."),!1)}function d(i,c){let l=c??o.getInstance();if(!l)return;let m=r(l);if(!m.length){t("O documento n\xE3o tem par\xE1grafos com estilo para montar o sum\xE1rio.");return}let x=(w,E,C)=>g("select",{id:w},...n(m,E,C)),v=x("listStyle1",!1,"Item_Nivel1"),b=x("listStyle2",!0,"Item_Nivel2"),u=x("listStyle3",!0,"Item_Nivel3"),f=te(e.doc,{titulo:"Inserir sum\xE1rio",conteudo:Fe(Se("Estilo do T\xEDtulo 1",v,{dica:"Obrigat\xF3rio. Cada par\xE1grafo com este estilo vira um item do sum\xE1rio."}),Se("Estilo do T\xEDtulo 2",b,{opcional:!0}),Se("Estilo do T\xEDtulo 3",u,{opcional:!0}),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=[v.value,b.value,u.value].filter(E=>E!=="");if(!w.length){t("Escolha o estilo do T\xEDtulo 1.");return}s(null,[...new Set(w)],l)&&f.fechar()}},"Inserir")))});v.focus({preventScroll:!0})}return{getSumarioDocumento(i){let c=o.getInstance(i);c&&d(null,c)},getListStylesDocumento(i,c){let l=c??o.getInstance();return l?n(r(l),!1):[]},updateSelectDialog:(i,c)=>a(null,i,c),getDialogSumarioDocumento:i=>d(null,i),getDialogSumarioDocumento_:()=>d(null),insertSumarioDocumento:(i,c)=>s(null,i,c)}}};var io={color1:{light:"#dddddd",dark:"#646464"},color2:{light:"#e2daf1",dark:"#7b54c0"},color3:{light:"#eed7e9",dark:"#b1489c"},color4:{light:"#f2d7dc",dark:"#c2495e"},color5:{light:"#ecdacf",dark:"#a85723"},color6:{light:"#dfdfc8",dark:"#6e6b06"},color7:{light:"#d1e2cc",dark:"#2f7c16"},color8:{light:"#c9e4d7",dark:"#0a824a"},color9:{light:"#cae2e6",dark:"#0e7a8b"},color10:{light:"#d4def0",dark:"#3b68b9"}};function Ot(e,o=80){return{tableStyle1:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle2:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light};`,tr:["",`background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle3:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle4:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle5:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:"border: none;",tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle6:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:`background-color: ${e.light}; border-left: none; border-top: none; border-bottom: none; border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle7:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle8:{table:`border-collapse:collapse; border-bottom: 1px solid ${e.dark}; border-left: none; border-right: none; border-top: none;margin-left: auto;margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:`border-left: 1px solid ${e.dark};`,tdPrimeira:"border-right: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle9:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle10:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle11:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important`,tr:"border: none;",tdCabecalho:`background-color: ${e.dark};`,td:`background-color: ${e.light}; border-bottom: 1px solid #fff; border-right: 1px solid #fff`,tdPrimeira:`color: #fff;background-color: ${e.dark}; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important;`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle12:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light}; border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle13:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto ;width:${o}%; border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle14:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle15:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border-left: none; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:`border-bottom: 1px solid ${e.dark};`,tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle16:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle17:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto;width:${o}%;`,trCabecalho:"color: #fff;",tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle18:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 3px solid #fff !important`,tr:[`border: none; background-color: ${e.light};`,`color: #fff; border: none; background-color: ${e.dark};`],tdCabecalho:`background-color: ${e.dark};`,td:"border:none;",tdPrimeira:"border: none; border-right: 3px solid #fff",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle19:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle20:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle21:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0}}}function Bo(e){let o={};for(let t of e.split(";")){let r=t.indexOf(":");if(r<=0)continue;let n=t.slice(0,r).trim(),a=t.slice(r+1).trim();n&&a&&(o[n]=a)}return o}function kc(e,o,t){let r=[];for(let n=0;n<o;n+=1){let a=n===0,s=a?e.trCabecalho:Array.isArray(e.tr)?n%2===0?e.tr[1]:e.tr[0]:e.tr,d=Array.from({length:t},(i,c)=>({td:a?e.tdCabecalho:c===0?e.tdPrimeira:e.td,p:a?e.pCabecalho:e.p}));r.push({tr:s,celulas:d})}return{linhas:r}}var Ht=e=>Array.from(e.children).filter(o=>o.tagName==="TD"||o.tagName==="TH"),wc=e=>Array.from(e.querySelectorAll("tr")).filter(o=>o.closest("table")===e);function ni(e,o,t,r,n){let a=e.adaptador,s=wc(t),d=kc(r,s.length,Math.max(0,...s.map(i=>Ht(i).length)));if(a.versao===5){let i=o,c=i.plugins?.has("GeneralHtmlSupport")?i.plugins.get("GeneralHtmlSupport"):null,l=Ie(i,t.closest("figure")??t);if(!c||!l)return Y(e.doc,"N\xE3o foi poss\xEDvel aplicar o estilo: a tabela n\xE3o foi reconhecida pelo editor."),!1;if(Ze(e,l))return a.recusarEscrita(),!1;let m=(x,v,b)=>{let u=Object.keys(Bo(v.getAttribute("style")??""));u.length&&b&&typeof c.removeModelHtmlStyles=="function"&&c.removeModelHtmlStyles(x,u,b)};return a.withEdit(o,()=>{m("table",t,l),c.setModelHtmlStyles("table",Bo(r.table),l),s.forEach((x,v)=>{let b=d.linhas[v];if(!b)return;let u=Ie(i,x);m("tr",x,u),u&&c.setModelHtmlStyles("tr",Bo(b.tr),u),Ht(x).forEach((f,w)=>{let E=Ie(i,f);if(E){m("td",f,E),c.setModelHtmlStyles("td",Bo(b.celulas[w]?.td??""),E);for(let C of E.getChildren())C.name==="paragraph"&&i.model.change(k=>k.setAttribute("estilo",b.celulas[w]?.p,C))}})}),r.cabecalho&&i.model.change(x=>x.setAttribute("headingRows",1,l))}),!0}return a.somenteLeitura(o)?(a.recusarEscrita(),!1):(a.withEdit(o,()=>{let i=t.ownerDocument;if(t.setAttribute("style",r.table),s.forEach((c,l)=>{let m=d.linhas[l];m&&(c.setAttribute("style",m.tr),Ht(c).forEach((x,v)=>{x.setAttribute("style",m.celulas[v]?.td??"");let b=m.celulas[v]?.p??"",u=Array.from(x.querySelectorAll("p")).filter(f=>f.closest("td, th")===x);if(u.length)for(let f of u)f.setAttribute("class",b);else{let f=i.createElement("p");f.setAttribute("class",b),f.append(...Array.from(x.childNodes)),x.append(f)}}))}),r.cabecalho&&s[0]&&!t.querySelector("thead")){let c=i.createElement("thead");c.append(s[0]),t.prepend(c)}n?.aoFinalCk4?.(t)}),!0)}var ai="color1",Cc="Clique na tabela que deseja aplicar o estilo!",zt="dark-mode-color-";function Ac(e){let o=Number.parseInt(e.slice(1,7),16);return Math.round(((o>>16&255)*299+(o>>8&255)*587+(o&255)*114)/1e3)}function Sc(e){for(let o of e.querySelectorAll("tr, td")){let t=/background-color:\s*(#[0-9a-fA-F]{6})\b/.exec(o.getAttribute("style")??"")?.[1];t&&(o.classList.remove(`${zt}black`,`${zt}white`),o.classList.add(`${zt}${Ac(t)>125?"black":"white"}`))}}var ii={id:"table-styles",globais(e){let o=e.adaptador,t=i=>o.getSelectionElement(i)?.closest("table")??null;function r(i,c){let l=i.querySelector("#addEstiloTabela");l&&c&&/^color\d+$/.test(c)&&(l.className=`spro-opcoes grade ${c}`)}function n(i,c,l,m=!0,x){let v=l??o.getInstance();if(!v||!c)return;let[b,u,f]=c,w=io[u],E=Number(f),C=w&&Number.isFinite(E)?Ot(w,E)[b]:void 0,k=x?.isConnected?x:x?null:t(v);if(C){if(!k){Y(e.doc,"A tabela n\xE3o est\xE1 mais no documento.");return}ni(e,v,k,{...C,cabecalho:m},{aoFinalCk4:Sc})}}function a(){let i=Object.keys(io),c=Object.keys(Ot(io[ai])),l=g("div",{id:"selectColorTabela",class:"spro-opcoes",role:"radiogroup","aria-label":"Cor da tabela"},...i.map((v,b)=>g("label",{class:"spro-opcao",for:`colorStyle${b+1}`,title:`Varia\xE7\xE3o ${b+1}`},g("input",{type:"radio",name:"colorStyle","data-colorid":v,id:`colorStyle${b+1}`,value:`colorStyle${b+1}`,...b===0?{checked:"checked"}:{}}),g("span",{class:"spro-amostra"},g("span",{style:`background-color: ${io[v]?.light}`}),g("span",{style:`background-color: ${io[v]?.dark}`}))))),m=g("div",{id:"addEstiloTabela",class:`spro-opcoes grade ${ai}`,role:"radiogroup","aria-label":"Estilo da tabela"},...c.map((v,b)=>{let u=b+1;return g("label",{class:"spro-opcao",for:`tableStyle${u}`,title:`Estilo ${u}`},g("input",{type:"radio",name:"tableStyle",id:`tableStyle${u}`,value:`tableStyle${u}`,...b===0?{checked:"checked"}:{}}),g("a",{class:"iconSelectStyleTable",style:`background-position-y: -${u*43}px`}))})),x=g("input",{type:"number",id:"addEstiloTableWidth",max:"100",step:"5",min:"5"});return re(V("Cor",{},l),V("Estilo",{},m),le("duas",V("Largura da tabela",{para:"addEstiloTableWidth"},lo(x,"%")),V("Cabe\xE7alho",{},fe({id:"addEstiloTableHeader",checked:"checked"},"Primeira linha como cabe\xE7alho"))))}function s(i){try{let c=m=>Number.parseFloat(m?e.win.getComputedStyle(m).width:""),l=Math.round(100*c(i)/c(i?.parentElement??null));return Number.isFinite(l)?Math.min(100,Math.max(5,l)):80}catch{return 80}}function d(i,c){let l=c??o.getInstance();if(!l)return;let m=t(l),x=a(),v=x.querySelector("#addEstiloTableWidth");v&&(v.value=String(s(m)));for(let u of x.querySelectorAll('input[name="colorStyle"]'))u.addEventListener("change",()=>r(x,u.getAttribute("data-colorid")));let b=te(e.doc,{titulo:"Inserir estilo \xE0 tabela",largura:660,conteudo:g("div",{class:"spro-form"},x,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let u=x.querySelector('input[name="tableStyle"]:checked')?.value,f=x.querySelector('input[name="colorStyle"]:checked')?.getAttribute("data-colorid"),w=x.querySelector("#addEstiloTableWidth")?.value,E=x.querySelector("#addEstiloTableHeader:checked")!==null;!u||!f||!w||(n(null,[u,f,w],l,E,m),b.fechar())}},"Aplicar")))})}return{getSyleSelectedTable(i){let c=o.getInstance(i);c&&(t(c)?d(null,c):Y(e.doc,Cc))},changeColorTable(i){r(e.doc,i?.getAttribute("data-colorid")??null)},getDialogSyleTable(){},buildHtmlSyleTable:a,openDialogSyleTable:i=>d(null,i),getSyleTable(i){let c=o.getInstance(i);c&&o.withEdit(c,()=>{})},setSyleTable:(i,c)=>n(null,i,c)}}};var si=/^[0-9A-Za-z-]+$/,Pc="O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es!",Tc=/^https?:\/\/tinyurl\.com\/[0-9A-Za-z-]+$/,li={id:"tiny-url",globais(e){let o=s=>Y(e.doc,s),t=s=>(e.fetch??e.win.fetch.bind(e.win))(s);async function r(s,d,i,c){let l=new URLSearchParams({url:s});d!==""&&l.set("alias",d);let m;try{m=await t(`https://tinyurl.com/api-create.php?${l}`)}catch{return o("Erro: n\xE3o foi poss\xEDvel gerar o link curto"),!1}if(m.status===400)return o("Erro: Nenhuma link gerado"),!1;if(m.status===422)return o("Erro: O nome personalizado j\xE1 existe. Insira outro."),!1;let x=(await m.text()).trim();if(m.status!==200||!Tc.test(x))return o("Erro: Nenhuma link gerado"),!1;if(i==="setinput")return e.win.setInputTinyUrl?.(x),!0;let v=c??e.adaptador.getInstance();if(!v)return!1;let b=`<a href="${ne(x)}" class="ancoraSei" target="_blank">${ne(x)}</a>`;return e.adaptador.withEdit(v,()=>e.adaptador.insertHtml(v,b)),!0}function n(s){let d=e.adaptador.getInstance(s);if(!d)return;let i=g("input",{type:"text",id:"urlTiny",placeholder:"https://exemplo.gov.br/endereco-muito-longo",autocomplete:"off"}),c=g("input",{type:"text",id:"aliasTiny",placeholder:"ex.: relatorio-2026",autocomplete:"off"}),l=g("p",{id:"tinyResult",class:"spro-dica"}),m=String(e.win.getSelection?.()??"").trim();m!==""&&xe(m)&&(i.value=m),c.addEventListener("input",()=>{l.replaceChildren();let v=c.value;v!==""&&(si.test(v)?l.append(`Resultado: https://tinyurl.com/${v}`):l.append(g("span",{class:"spro-erro"},"O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es.")))});let x=te(e.doc,{titulo:"Gerar link curto do TinyURL",conteudo:Fe(Se("Link que deseja encurtar",i),Se("Nome personalizado",c,{opcional:!0,dica:"Letras, n\xFAmeros e travess\xF5es, com 5 caracteres ou mais."}),l,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:async()=>{let v=i.value.trim(),b=c.value.trim();if(v===""||!xe(v))return o("Digite um link v\xE1lido!");if(b!==""&&!si.test(b))return o(Pc);if(b!==""&&b.length<5)return o("O nome personalizado deve ter mais de 4 (quatro) caracteres");await r(v,b,"insert",d)&&x.fechar()}},"Inserir")))})}return{getTinyUrl:n,ajaxTinyUrl:(s,d,i)=>r(s,d,i)}}};var Bt=[Yr,Pa,ja,kr,yr,ir,Gr,Xa,Na,Vr,li,qn,Ir,Wn,ii,ri,Rr,Dn,Ar,An,Ma,Oa,Sa,_a,Fn,Nr,In,Ga,Yn,Fa,Tn,pt,da,Tr,pr,Fr,oi,la,nn];function ci(e,o,t){let r=e,n=[],a=[];for(let s of o){let d=!0;try{for(let[i,c]of Object.entries(s.globais(t))){if(r[i]!==void 0){d=!1,a.push({id:s.id,erro:new Error(`global ja definido: ${i}`)});continue}r[i]=c}}catch(i){d=!1,a.push({id:s.id,erro:i})}d&&n.push(s.id);try{r.SeiProEditorAdapter?.registerFeature?.({id:s.id})}catch{}}return{instalados:n,falhas:a}}function di(e,o){let t=[];for(let r of e)try{r.iniciar?.(o)}catch(n){t.push({id:r.id,erro:n})}return t}var ui=`/*
 * Base visual dos m\xF3dulos novos do SEI Pro.
 *
 * Tokens no :root (e no :host, para valerem dentro de Shadow DOM: o bal\xE3o que o
 * content script abre na p\xE1gina do SEI). O modo escuro vem de duas formas:
 * for\xE7ado por data-tema (o painel abaixo da lista segue o SEI, que s\xF3 \xE9 escuro
 * com o modo noturno do SEI Pro) ou pelo sistema, quando ningu\xE9m for\xE7ou nada
 * (o painel lateral). A cor de destaque pode vir do tema do SEI
 * (--spro-cor-sei, posta pelo app embutido).
 */
:root,
:host {
  --spro-fundo: #ffffff;
  --spro-fundo-2: #f6f7f9;
  --spro-fundo-3: #eceef2;
  --spro-pagina: #f3f4f7;
  --spro-texto: #1b1f24;
  --spro-suave: #5d6772;
  --spro-fraco: #8b939c;
  --spro-borda: #e3e6eb;
  --spro-borda-forte: #cfd4db;
  --spro-destaque: #1f5fbf;
  --spro-destaque-texto: #ffffff;
  --spro-perigo: #d1352b;
  --spro-aviso: #b45c0a;
  --spro-ok: #12805c;
  --spro-novidade: #6d4fd8;
  --spro-estrela: #f2a516;
  --spro-sombra-1: 0 1px 2px rgb(16 24 40 / 6%);
  --spro-sombra-2: 0 2px 4px -2px rgb(16 24 40 / 8%), 0 6px 14px -4px rgb(16 24 40 / 12%);
  --spro-sombra-3: 0 10px 24px -6px rgb(16 24 40 / 18%), 0 24px 56px -12px rgb(16 24 40 / 24%);
  --spro-veu: rgb(17 21 28 / 46%);
  --spro-raio-p: 6px;
  --spro-raio: 8px;
  --spro-raio-g: 12px;
  --spro-raio-xg: 16px;
  --spro-fonte: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --spro-mono: ui-monospace, "SF Mono", "Cascadia Mono", "Roboto Mono", Menlo, Consolas, monospace;
  --spro-dur: 150ms;
  --spro-curva: cubic-bezier(0.2, 0.8, 0.2, 1);
  --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 10%, transparent);
  --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 18%, transparent);
  --spro-anel: 0 0 0 3px color-mix(in srgb, var(--spro-destaque) 30%, transparent);
  color-scheme: light;
}
:root[data-tema="escuro"],
:host([data-tema="escuro"]) {
  --spro-fundo: #1a1d21;
  --spro-fundo-2: #22262b;
  --spro-fundo-3: #2b3036;
  --spro-pagina: #141619;
  --spro-texto: #e7e9ec;
  --spro-suave: #a4abb3;
  --spro-fraco: #767e87;
  --spro-borda: #2f343a;
  --spro-borda-forte: #3d434a;
  --spro-destaque: #79acff;
  --spro-destaque-texto: #0a1526;
  --spro-perigo: #ff7d73;
  --spro-aviso: #e8b04a;
  --spro-ok: #4fcf96;
  --spro-novidade: #ab98ff;
  --spro-estrela: #f6b73c;
  --spro-sombra-1: 0 1px 2px rgb(0 0 0 / 30%);
  --spro-sombra-2: 0 2px 4px -2px rgb(0 0 0 / 40%), 0 6px 14px -4px rgb(0 0 0 / 45%);
  --spro-sombra-3: 0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%);
  --spro-veu: rgb(0 0 0 / 58%);
  --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 14%, transparent);
  --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 24%, transparent);
  color-scheme: dark;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-tema]),
  :host(:not([data-tema])) {
    --spro-fundo: #1a1d21;
    --spro-fundo-2: #22262b;
    --spro-fundo-3: #2b3036;
    --spro-pagina: #141619;
    --spro-texto: #e7e9ec;
    --spro-suave: #a4abb3;
    --spro-fraco: #767e87;
    --spro-borda: #2f343a;
    --spro-borda-forte: #3d434a;
    --spro-destaque: #79acff;
    --spro-destaque-texto: #0a1526;
    --spro-perigo: #ff7d73;
    --spro-aviso: #e8b04a;
    --spro-ok: #4fcf96;
    --spro-novidade: #ab98ff;
    --spro-estrela: #f6b73c;
    --spro-sombra-1: 0 1px 2px rgb(0 0 0 / 30%);
    --spro-sombra-2: 0 2px 4px -2px rgb(0 0 0 / 40%), 0 6px 14px -4px rgb(0 0 0 / 45%);
    --spro-sombra-3: 0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%);
    --spro-veu: rgb(0 0 0 / 58%);
    --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 14%, transparent);
    --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 24%, transparent);
    color-scheme: dark;
  }
}
/* Destaque na cor do tema do SEI (painel abaixo da lista). No escuro, clareado para ter contraste. */
:root[data-cor-sei] {
  --spro-destaque: var(--spro-cor-sei);
}
:root[data-cor-sei][data-tema="escuro"] {
  --spro-destaque: color-mix(in srgb, var(--spro-cor-sei) 45%, #ffffff);
}

/* [hidden] perde para display de classe; o agente aprendeu isso do jeito dif\xEDcil. */
[hidden] {
  /* biome-ignore lint/complexity/noImportantStyles: [hidden] precisa vencer o display das classes */
  display: none !important;
}
.spro-icone {
  flex: none;
  vertical-align: middle;
}

/* ---------- Bot\xF5es ---------- */
.spro-botao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 30px;
  padding: 0 12px;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  box-shadow: var(--spro-sombra-1);
  cursor: pointer;
  transition:
    background var(--spro-dur),
    border-color var(--spro-dur),
    box-shadow var(--spro-dur),
    color var(--spro-dur);
}
.spro-botao:hover {
  background: var(--spro-fundo-2);
  border-color: color-mix(in srgb, var(--spro-borda-forte) 60%, var(--spro-texto));
}
.spro-botao:active {
  background: var(--spro-fundo-3);
}
.spro-botao .spro-icone {
  color: var(--spro-suave);
}
.spro-botao.primario {
  color: var(--spro-destaque-texto);
  background: var(--spro-destaque);
  border-color: transparent;
  box-shadow:
    var(--spro-sombra-1),
    inset 0 1px 0 rgb(255 255 255 / 14%);
}
.spro-botao.primario .spro-icone {
  color: inherit;
}
.spro-botao.primario:hover {
  background: color-mix(in srgb, var(--spro-destaque) 88%, #000000);
}
.spro-botao.perigo {
  color: var(--spro-perigo);
}
.spro-botao.perigo .spro-icone {
  color: inherit;
}
.spro-botao.primario.perigo {
  color: #ffffff;
  background: var(--spro-perigo);
}
.spro-botao.fantasma {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.spro-botao.fantasma:hover {
  background: var(--spro-fundo-3);
}
.spro-botao.pequeno {
  min-height: 26px;
  padding: 0 9px;
  font-size: 12px;
}
.spro-botao:disabled,
.spro-botao-icone:disabled {
  opacity: 0.5;
  cursor: default;
  pointer-events: none;
}
.spro-botao-icone {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  color: var(--spro-suave);
  background: none;
  border: 0;
  border-radius: var(--spro-raio);
  cursor: pointer;
  transition:
    background var(--spro-dur),
    color var(--spro-dur);
}
.spro-botao-icone:hover,
.spro-botao-icone[aria-expanded="true"] {
  color: var(--spro-texto);
  background: var(--spro-fundo-3);
}
.spro-botao-icone.pequeno {
  width: 26px;
  height: 26px;
}

/* ---------- Campos ---------- */
.spro-campo {
  box-sizing: border-box;
  min-height: 32px;
  min-width: 0;
  padding: 5px 10px;
  font: inherit;
  font-size: 13px;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  transition:
    border-color var(--spro-dur),
    box-shadow var(--spro-dur);
}
.spro-campo::placeholder {
  color: var(--spro-fraco);
}
.spro-campo:hover {
  border-color: color-mix(in srgb, var(--spro-borda-forte) 70%, var(--spro-texto));
}
textarea.spro-campo {
  resize: vertical;
  line-height: 1.45;
  padding: 8px 10px;
}
.spro-campo:focus,
.spro-campo:focus-visible {
  outline: none;
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
.spro-botao:focus-visible,
.spro-botao-icone:focus-visible,
.spro-combo:focus-visible,
.spro-chip:focus-visible,
.spro-segmentado button:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
/* No menu o fundo j\xE1 mostra o item em foco (o foco anda junto com o mouse). */
.spro-menu-item:focus-visible {
  outline: none;
}
input[type="checkbox"],
input[type="radio"] {
  accent-color: var(--spro-destaque);
}

/* ---------- Controle segmentado ---------- */
.spro-segmentado {
  display: inline-flex;
  align-items: stretch;
  gap: 2px;
  padding: 2px;
  background: var(--spro-fundo-3);
  border-radius: calc(var(--spro-raio) + 1px);
}
.spro-segmentado button {
  all: unset;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 26px;
  padding: 0 11px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--spro-suave);
  border-radius: var(--spro-raio-p);
  cursor: pointer;
  white-space: nowrap;
  transition:
    background var(--spro-dur),
    color var(--spro-dur),
    box-shadow var(--spro-dur);
}
.spro-segmentado button:hover {
  color: var(--spro-texto);
}
.spro-segmentado button[aria-selected="true"],
.spro-segmentado button[aria-pressed="true"],
.spro-segmentado button[aria-checked="true"] {
  color: var(--spro-texto);
  background: var(--spro-fundo);
  box-shadow: var(--spro-sombra-1);
  font-weight: 600;
}

/* ---------- Chips (etiquetas) e p\xEDlulas ---------- */
.spro-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 24px;
  padding: 0 10px;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  color: var(--spro-texto);
  background: color-mix(in srgb, var(--cor, var(--spro-fundo-3)) 30%, var(--spro-fundo));
  border: 1px solid color-mix(in srgb, var(--cor, var(--spro-borda-forte)) 60%, transparent);
  border-radius: 999px;
  cursor: pointer;
  transition:
    background var(--spro-dur),
    border-color var(--spro-dur),
    opacity var(--spro-dur);
}
:root[data-tema="escuro"] .spro-chip,
:host([data-tema="escuro"]) .spro-chip {
  background: color-mix(in srgb, var(--cor, var(--spro-fundo-3)) 16%, var(--spro-fundo));
}
@media (prefers-color-scheme: dark) {
  :root:not([data-tema]) .spro-chip,
  :host(:not([data-tema])) .spro-chip {
    background: color-mix(in srgb, var(--cor, var(--spro-fundo-3)) 16%, var(--spro-fundo));
  }
}
.spro-chip::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--cor, var(--spro-fraco));
}
.spro-chip[aria-pressed="false"] {
  color: var(--spro-suave);
  background: transparent;
  border-color: var(--spro-borda-forte);
  border-style: dashed;
}
.spro-pilula {
  --tom: var(--spro-suave);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 20px;
  max-width: 100%;
  padding: 0 7px;
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  color: var(--tom);
  background: color-mix(in srgb, var(--tom) 11%, transparent);
  border-radius: 999px;
  box-sizing: border-box;
}
.spro-pilula > span {
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---------- Seletor inteligente (combobox) ---------- */
.spro-combo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  min-height: 30px;
  min-width: 0;
  max-width: 100%;
  padding: 0 8px 0 10px;
  font: inherit;
  font-size: 13px;
  text-align: left;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  box-shadow: var(--spro-sombra-1);
  cursor: pointer;
  transition:
    background var(--spro-dur),
    border-color var(--spro-dur),
    box-shadow var(--spro-dur);
}
.spro-combo:hover {
  background: var(--spro-fundo-2);
}
.spro-combo > .spro-icone {
  color: var(--spro-suave);
}
.spro-combo > .spro-icone:last-child {
  margin-left: auto;
  color: var(--spro-fraco);
  transition: transform var(--spro-dur) var(--spro-curva);
}
.spro-combo-aberto {
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
.spro-combo-aberto > .spro-icone:last-child {
  transform: rotate(180deg);
}
.spro-combo-ativo {
  color: var(--spro-destaque);
  background: var(--spro-destaque-suave);
  border-color: color-mix(in srgb, var(--spro-destaque) 45%, transparent);
}
.spro-combo-ativo:hover {
  background: var(--spro-destaque-medio);
}
.spro-combo-ativo > .spro-icone {
  color: inherit;
}
.spro-combo-texto {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
}
.spro-combo-rotulo {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-combo-vazio {
  color: var(--spro-suave);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.spro-combo-compl {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  color: var(--spro-suave);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-combo-erro {
  border-color: var(--spro-perigo);
}
.spro-combo-mais {
  flex: none;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 600;
  color: var(--spro-destaque-texto);
  background: var(--spro-destaque);
  border-radius: 999px;
}
.spro-combo-cor {
  flex: none;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 12%);
}
.spro-combo-pop,
.spro-menu-pop {
  position: fixed;
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  overflow: hidden;
  font-family: var(--spro-fonte);
  font-size: 13px;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
  box-shadow: var(--spro-sombra-3);
  animation: spro-surgir 140ms var(--spro-curva);
  transform-origin: top center;
}
.spro-flutuante-cima {
  transform-origin: bottom center;
}
@keyframes spro-surgir {
  from {
    opacity: 0;
    transform: translateY(-4px) scale(0.98);
  }
}
.spro-combo-cabeca {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  color: var(--spro-fraco);
  border-bottom: 1px solid var(--spro-borda);
}
.spro-combo-busca {
  flex: 1;
  min-width: 0;
  height: 38px;
  padding: 0;
  font: inherit;
  color: var(--spro-texto);
  background: transparent;
  border: 0;
  outline: none;
}
.spro-combo-busca::placeholder {
  color: var(--spro-fraco);
}
.spro-combo-lista {
  flex: 1 1 auto;
  min-height: 0;
  margin: 0;
  padding: 4px;
  overflow: auto;
  list-style: none;
  outline: none;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.spro-combo-op {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 8px;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
  user-select: none;
}
.spro-combo-op > .spro-icone {
  color: var(--spro-suave);
}
.spro-combo-op-ativa {
  background: var(--spro-fundo-3);
}
.spro-combo-op[aria-selected="true"] {
  font-weight: 600;
}
.spro-combo-op-textos {
  display: grid;
  gap: 1px;
  min-width: 0;
  flex: 1 1 auto;
}
.spro-combo-op-rotulo {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-combo-op-rotulo mark {
  color: inherit;
  background: color-mix(in srgb, var(--spro-estrela) 35%, transparent);
  border-radius: 2px;
}
.spro-combo-op-linha {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}
.spro-combo-op-linha > .spro-combo-op-rotulo {
  flex: none;
  max-width: 55%;
}
.spro-combo-op-compl {
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  font-weight: 400;
  color: var(--spro-suave);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-combo-op-compl mark {
  color: inherit;
  background: color-mix(in srgb, var(--spro-estrela) 35%, transparent);
  border-radius: 2px;
}
.spro-combo-op-desc {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--spro-suave);
  white-space: normal;
}
.spro-combo-caixa {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  color: var(--spro-destaque-texto);
  border: 1.5px solid var(--spro-borda-forte);
  border-radius: 5px;
  transition:
    background var(--spro-dur),
    border-color var(--spro-dur);
}
.spro-combo-op[aria-selected="true"] .spro-combo-caixa {
  background: var(--spro-destaque);
  border-color: var(--spro-destaque);
}
.spro-combo-caixa .spro-icone {
  stroke-width: 3;
}
.spro-combo-conta {
  flex: none;
  margin-left: auto;
  min-width: 18px;
  padding: 0 6px;
  font-size: 11px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  text-align: center;
  color: var(--spro-suave);
  background: var(--spro-fundo-3);
  border-radius: 999px;
}
.spro-combo-marca {
  flex: none;
  margin-left: auto;
  display: inline-flex;
  color: var(--spro-destaque);
}
.spro-combo-conta + .spro-combo-marca {
  margin-left: 0;
}
.spro-combo-extras:empty {
  display: none;
}
.spro-combo-nada {
  margin: 0;
  padding: 14px 12px;
  text-align: center;
  color: var(--spro-suave);
}
.spro-combo-resumo {
  margin: 0;
  padding: 6px 12px 7px;
  font-size: 11.5px;
  color: var(--spro-fraco);
  border-top: 1px solid var(--spro-borda);
}
.spro-combo-falha {
  color: var(--spro-perigo);
}
.spro-combo-esqueleto {
  display: flex;
  align-items: center;
  height: 32px;
  padding: 0 8px;
}
.spro-combo-esqueleto > span {
  display: block;
  height: 10px;
  background: linear-gradient(90deg, var(--spro-fundo-3) 25%, var(--spro-fundo-2) 50%, var(--spro-fundo-3) 75%);
  background-size: 200% 100%;
  border-radius: 5px;
  animation: spro-brilho-esqueleto 1.3s linear infinite;
}
@keyframes spro-brilho-esqueleto {
  to {
    background-position: -200% 0;
  }
}
.spro-combo-criar {
  all: unset;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 4px 4px;
  padding: 7px 8px;
  font-weight: 500;
  color: var(--spro-destaque);
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
.spro-combo-criar:hover,
.spro-combo-criar:focus-visible {
  background: var(--spro-destaque-suave);
}
.spro-combo-rodape {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 6px 6px 12px;
  background: var(--spro-fundo-2);
  border-top: 1px solid var(--spro-borda);
}
.spro-combo-total {
  flex: 1;
  font-size: 12px;
  color: var(--spro-suave);
  white-space: nowrap;
}
.spro-combo-acao {
  all: unset;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 500;
  color: var(--spro-destaque);
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
.spro-combo-acao:hover,
.spro-combo-acao:focus-visible {
  background: var(--spro-destaque-suave);
}
.spro-combo-acao:disabled {
  color: var(--spro-fraco);
  pointer-events: none;
}

/* ---------- Menu ---------- */
.spro-menu-pop {
  padding: 5px;
  overflow: auto;
}
.spro-menu-item {
  all: unset;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 10px 7px 8px;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
  white-space: nowrap;
}
.spro-menu-item:hover,
.spro-menu-item:focus {
  background: var(--spro-fundo-3);
}
.spro-menu-icone {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  flex: none;
  color: var(--spro-suave);
  background: var(--spro-fundo-2);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-p);
  box-sizing: border-box;
}
.spro-menu-item:hover .spro-menu-icone,
.spro-menu-item:focus .spro-menu-icone {
  color: var(--spro-destaque);
  background: var(--spro-fundo);
}
.spro-menu-rotulo {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
}
.spro-menu-dica {
  font-size: 11.5px;
  color: var(--spro-fraco);
  font-variant-numeric: tabular-nums;
}
.spro-menu-perigo {
  color: var(--spro-perigo);
}
.spro-menu-perigo .spro-menu-icone,
.spro-menu-perigo:hover .spro-menu-icone,
.spro-menu-perigo:focus .spro-menu-icone {
  color: var(--spro-perigo);
  background: color-mix(in srgb, var(--spro-perigo) 10%, transparent);
  border-color: color-mix(in srgb, var(--spro-perigo) 22%, transparent);
}
.spro-menu-sep {
  height: 1px;
  margin: 5px 6px;
  background: var(--spro-borda);
}

/* ---------- Di\xE1logo ---------- */
dialog.spro-dialogo {
  box-sizing: border-box;
  width: min(580px, calc(100vw - 24px));
  max-width: none;
  max-height: min(calc(100vh - 32px), 820px);
  padding: 0;
  font-family: var(--spro-fonte);
  font-size: 13px;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-xg);
  box-shadow: var(--spro-sombra-3);
  overflow: hidden;
}
dialog.spro-dialogo[open] {
  display: flex;
  flex-direction: column;
  animation: spro-dialogo-entrar 180ms var(--spro-curva);
}
@keyframes spro-dialogo-entrar {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.985);
  }
}
dialog.spro-dialogo::backdrop {
  background: var(--spro-veu);
  backdrop-filter: blur(2px);
}
dialog.spro-dialogo > header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 16px 12px 18px;
  flex: none;
}
.spro-dialogo-icone {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 34px;
  height: 34px;
  color: var(--spro-destaque);
  background: var(--spro-destaque-suave);
  border-radius: var(--spro-raio);
}
dialog.spro-dialogo > header h2 {
  flex: 1;
  min-width: 0;
  margin: 0;
  text-align: left;
  font-size: 15.5px;
  font-weight: 650;
  letter-spacing: -0.005em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-dialogo-corpo {
  display: grid;
  gap: 12px;
  min-height: 0;
  padding: 2px 18px 18px;
  overflow: auto;
  scrollbar-width: thin;
}
.spro-dialogo-rodape {
  position: sticky;
  bottom: -18px;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin: 6px -18px -18px;
  padding: 12px 18px;
  background: var(--spro-fundo-2);
  border-top: 1px solid var(--spro-borda);
}
.spro-dialogo-rodape > .spro-esquerda {
  margin-right: auto;
}

/* ---------- Aviso (toast) ---------- */
.spro-aviso {
  position: fixed;
  left: 50%;
  bottom: 16px;
  z-index: 2147483001;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: min(560px, calc(100vw - 24px));
  box-sizing: border-box;
  padding: 10px 10px 10px 14px;
  font-family: var(--spro-fonte);
  font-size: 13px;
  line-height: 1.35;
  color: #f3f5f8;
  background: #1f2329;
  border: 1px solid rgb(255 255 255 / 8%);
  border-radius: var(--spro-raio-g);
  box-shadow: var(--spro-sombra-3);
  transform: translateX(-50%);
  animation: spro-aviso-entrar 220ms var(--spro-curva);
}
/* Como popover (camada de cima, acima de di\xE1logo aberto): sem a posi\xE7\xE3o e a margem padr\xE3o do navegador. */
.spro-aviso[popover] {
  inset: auto auto 16px 50%;
  margin: 0;
  overflow: visible;
}
.spro-aviso > .spro-icone {
  color: #8fd6b4;
}
.spro-aviso > span {
  flex: 1;
}
@keyframes spro-aviso-entrar {
  from {
    opacity: 0;
    transform: translate(-50%, 10px);
  }
}
.spro-aviso button {
  flex: none;
  padding: 5px 10px;
  font: inherit;
  font-weight: 600;
  color: #9cc3ff;
  background: rgb(255 255 255 / 6%);
  border: 0;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
.spro-aviso button:hover {
  background: rgb(255 255 255 / 12%);
}

@media (prefers-reduced-motion: reduce) {
  .spro-combo-pop,
  .spro-menu-pop,
  dialog.spro-dialogo[open],
  .spro-combo-esqueleto > span,
  .spro-aviso {
    animation: none;
  }
  * {
    transition-duration: 0ms !important;
  }
}
`;var pi=`/*
 * Kit de formul\xE1rio dos di\xE1logos do SEI Pro (editor e demais m\xF3dulos): grupo com r\xF3tulo e dica, grade responsiva,
 * seletor, controle deslizante, caixa, cor, bot\xE3o de texto, painel recolh\xEDvel, pr\xE9via e abas.
 *
 * Tudo usa os tokens do base.css (claro/escuro v\xEAm de l\xE1) e fica sob \`dialog.spro-dialogo\`, para vencer o CSS da
 * p\xE1gina do SEI e do CKEditor, que estiliza \`label\`, \`select\`, \`input\` e \`a\` de forma gen\xE9rica.
 */

/* ---------- Estrutura ---------- */
dialog.spro-dialogo .spro-form {
  display: grid;
  gap: 16px;
  min-width: 0;
}
dialog.spro-dialogo .spro-grupo {
  display: grid;
  gap: 6px;
  min-width: 0;
  align-content: start;
}
dialog.spro-dialogo .spro-rotulo {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin: 0;
  padding: 0;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--spro-texto);
}
dialog.spro-dialogo .spro-rotulo .spro-opcional {
  font-weight: 400;
  color: var(--spro-fraco);
}
dialog.spro-dialogo .spro-valor {
  flex: none;
  padding: 1px 8px;
  font-size: 11.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--spro-suave);
  background: var(--spro-fundo-3);
  border-radius: 999px;
}
dialog.spro-dialogo .spro-dica {
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: var(--spro-suave);
}
dialog.spro-dialogo .spro-dica a,
dialog.spro-dialogo a.spro-link {
  color: var(--spro-destaque);
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}
dialog.spro-dialogo .spro-dica a:hover,
dialog.spro-dialogo a.spro-link:hover {
  text-decoration-thickness: 2px;
}
dialog.spro-dialogo .spro-erro {
  margin: 0;
  font-size: 12px;
  line-height: 1.4;
  color: var(--spro-perigo);
}
dialog.spro-dialogo .spro-grade {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px 16px;
  min-width: 0;
}
dialog.spro-dialogo .spro-grade.duas {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
dialog.spro-dialogo .spro-grade.tres {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
dialog.spro-dialogo .spro-grade > .spro-largo {
  grid-column: 1 / -1;
}
@media (max-width: 540px) {
  dialog.spro-dialogo .spro-grade.duas,
  dialog.spro-dialogo .spro-grade.tres {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ---------- Campos ---------- */
/* A p\xE1gina do SEI e o CKEditor estilizam input/select/textarea de forma gen\xE9rica (margens, preenchimento, fonte):
   o reset abaixo vale s\xF3 dentro do di\xE1logo e tem especificidade para venc\xEA-los. */
dialog.spro-dialogo :is(input, select, textarea).spro-campo {
  box-sizing: border-box;
  max-width: 100%;
  margin: 0 !important;
  padding: 6px 11px;
  font: inherit;
  font-size: 13px;
  line-height: 1.4;
  color: var(--spro-texto) !important;
  background-color: var(--spro-fundo) !important;
  background-image: none;
  border: 1px solid var(--spro-borda-forte) !important;
  border-radius: var(--spro-raio) !important;
  box-shadow: none;
}
dialog.spro-dialogo :is(input, select, textarea).spro-campo:hover {
  border-color: color-mix(in srgb, var(--spro-borda-forte) 70%, var(--spro-texto)) !important;
}
dialog.spro-dialogo :is(input, select, textarea).spro-campo:focus,
dialog.spro-dialogo :is(input, select, textarea).spro-campo:focus-visible {
  border-color: var(--spro-destaque) !important;
  box-shadow: var(--spro-anel);
}
dialog.spro-dialogo textarea.spro-campo {
  padding: 8px 11px;
  line-height: 1.5;
}
dialog.spro-dialogo .spro-grupo > .spro-campo,
dialog.spro-dialogo .spro-grupo > .spro-seletor,
dialog.spro-dialogo textarea.spro-campo,
dialog.spro-dialogo input.spro-campo {
  width: 100%;
}
dialog.spro-dialogo input.spro-campo,
dialog.spro-dialogo select.spro-campo {
  min-height: 34px;
}
dialog.spro-dialogo textarea.spro-campo {
  min-height: 84px;
}
dialog.spro-dialogo input[type="number"].spro-campo {
  font-variant-numeric: tabular-nums;
}
dialog.spro-dialogo .spro-campo:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
dialog.spro-dialogo input[type="file"].spro-campo {
  padding: 3px;
  color: var(--spro-suave);
}
dialog.spro-dialogo input[type="file"].spro-campo::file-selector-button {
  margin-right: 10px;
  padding: 4px 11px;
  font: inherit;
  font-weight: 500;
  color: var(--spro-texto);
  background: var(--spro-fundo-3);
  border: 0;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
dialog.spro-dialogo input[type="file"].spro-campo::file-selector-button:hover {
  background: var(--spro-borda-forte);
}

/* ---------- Seletor (select) ---------- */
dialog.spro-dialogo .spro-seletor {
  position: relative;
  display: block;
  min-width: 0;
}
dialog.spro-dialogo .spro-seletor > select.spro-campo {
  width: 100%;
  margin: 0 !important;
  padding-right: 34px;
  appearance: none;
  -webkit-appearance: none;
  text-overflow: ellipsis;
  cursor: pointer;
}
dialog.spro-dialogo .spro-seletor::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 12px;
  width: 12px;
  height: 12px;
  margin-top: -6px;
  background: var(--spro-suave);
  pointer-events: none;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5.5 9.5l6.5 6.5 6.5-6.5'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5.5 9.5l6.5 6.5 6.5-6.5'/%3E%3C/svg%3E") center / contain no-repeat;
}
dialog.spro-dialogo .spro-seletor:hover::after {
  background: var(--spro-texto);
}
dialog.spro-dialogo select[multiple].spro-campo {
  width: 100%;
  height: auto !important;
  min-height: 132px;
  padding: 4px;
  cursor: default;
}
dialog.spro-dialogo select[multiple].spro-campo option {
  padding: 6px 8px;
  border-radius: var(--spro-raio-p);
}
dialog.spro-dialogo select[multiple].spro-campo option:checked {
  color: var(--spro-texto);
  background: var(--spro-destaque-medio) linear-gradient(0deg, var(--spro-destaque-medio), var(--spro-destaque-medio));
}

/* ---------- Controle deslizante ---------- */
dialog.spro-dialogo input.spro-intervalo {
  --p: 50%;
  box-sizing: border-box;
  width: 100%;
  height: 22px;
  min-height: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
}
dialog.spro-dialogo input.spro-intervalo:focus,
dialog.spro-dialogo input.spro-intervalo:focus-visible {
  outline: none !important;
  box-shadow: none !important;
}
dialog.spro-dialogo input.spro-intervalo::-webkit-slider-runnable-track {
  height: 6px;
  background: linear-gradient(to right, var(--spro-destaque) var(--p), var(--spro-fundo-3) var(--p));
  border-radius: 999px;
}
dialog.spro-dialogo input.spro-intervalo::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  margin-top: -5px;
  background: var(--spro-fundo);
  border: 2px solid var(--spro-destaque);
  border-radius: 50%;
  box-shadow: var(--spro-sombra-1);
  transition: box-shadow var(--spro-dur);
}
dialog.spro-dialogo input.spro-intervalo:hover::-webkit-slider-thumb {
  box-shadow: 0 0 0 4px var(--spro-destaque-suave);
}
dialog.spro-dialogo input.spro-intervalo:focus-visible::-webkit-slider-thumb {
  box-shadow: var(--spro-anel);
}
dialog.spro-dialogo input.spro-intervalo::-moz-range-track {
  height: 6px;
  background: var(--spro-fundo-3);
  border-radius: 999px;
}
dialog.spro-dialogo input.spro-intervalo::-moz-range-progress {
  height: 6px;
  background: var(--spro-destaque);
  border-radius: 999px;
}
dialog.spro-dialogo input.spro-intervalo::-moz-range-thumb {
  width: 12px;
  height: 12px;
  background: var(--spro-fundo);
  border: 2px solid var(--spro-destaque);
  border-radius: 50%;
}

/* ---------- Caixa de marca\xE7\xE3o e op\xE7\xE3o ---------- */
dialog.spro-dialogo label.spro-caixa {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin: 0;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.35;
  color: var(--spro-texto);
  cursor: pointer;
}
dialog.spro-dialogo .spro-caixa > input[type="checkbox"],
dialog.spro-dialogo .spro-caixa > input[type="radio"] {
  display: grid;
  flex: none;
  place-content: center;
  width: 17px;
  height: 17px;
  margin: 0;
  background: var(--spro-fundo) !important;
  border: 1.5px solid var(--spro-borda-forte) !important;
  border-radius: 5px !important;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  transition:
    background var(--spro-dur),
    border-color var(--spro-dur),
    box-shadow var(--spro-dur);
}
dialog.spro-dialogo .spro-caixa > input[type="radio"] {
  border-radius: 50% !important;
}
dialog.spro-dialogo .spro-caixa > input:hover {
  border-color: var(--spro-destaque) !important;
}
dialog.spro-dialogo .spro-caixa > input:checked {
  background: var(--spro-destaque) !important;
  border-color: var(--spro-destaque) !important;
}
dialog.spro-dialogo .spro-caixa > input[type="checkbox"]:checked::after {
  content: "";
  width: 9px;
  height: 5px;
  margin-top: -1px;
  border-bottom: 2px solid var(--spro-destaque-texto);
  border-left: 2px solid var(--spro-destaque-texto);
  transform: rotate(-45deg);
}
dialog.spro-dialogo .spro-caixa > input[type="radio"]:checked::after {
  content: "";
  width: 7px;
  height: 7px;
  background: var(--spro-destaque-texto);
  border-radius: 50%;
}
dialog.spro-dialogo .spro-caixa > input:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}

/* ---------- Cor ---------- */
dialog.spro-dialogo label.spro-cor {
  display: flex;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  min-height: 34px;
  margin: 0;
  padding: 3px 12px 3px 4px;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  cursor: pointer;
  transition: border-color var(--spro-dur);
}
dialog.spro-dialogo label.spro-cor:hover {
  border-color: color-mix(in srgb, var(--spro-borda-forte) 70%, var(--spro-texto));
}
dialog.spro-dialogo label.spro-cor:focus-within {
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
dialog.spro-dialogo .spro-cor > input[type="color"] {
  flex: none;
  width: 26px;
  height: 26px;
  padding: 0;
  background: none;
  border: 0 !important;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
}
dialog.spro-dialogo .spro-cor > input[type="color"]::-webkit-color-swatch-wrapper {
  padding: 0;
}
dialog.spro-dialogo .spro-cor > input[type="color"]::-webkit-color-swatch {
  border: 1px solid color-mix(in srgb, var(--spro-texto) 24%, transparent);
  border-radius: 6px;
}
dialog.spro-dialogo .spro-cor > input[type="color"]::-moz-color-swatch {
  border: 1px solid color-mix(in srgb, var(--spro-texto) 24%, transparent);
  border-radius: 6px;
}
dialog.spro-dialogo .spro-cor-hex {
  font-family: var(--spro-mono);
  font-size: 12px;
  text-transform: uppercase;
  color: var(--spro-suave);
}

/* ---------- Bot\xE3o de texto, painel recolh\xEDvel e pr\xE9via ---------- */
dialog.spro-dialogo .spro-botao-texto {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin: 0;
  padding: 3px 4px;
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--spro-destaque);
  background: none;
  border: 0;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
dialog.spro-dialogo .spro-botao-texto:hover {
  background: var(--spro-destaque-suave);
}
dialog.spro-dialogo .spro-botao-texto:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
dialog.spro-dialogo .spro-botao-texto .spro-icone {
  transition: transform var(--spro-dur) var(--spro-curva);
}
dialog.spro-dialogo .spro-botao-texto[aria-expanded="true"] .spro-icone {
  transform: rotate(180deg);
}
dialog.spro-dialogo .spro-barra {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}
dialog.spro-dialogo .spro-painel {
  display: grid;
  gap: 16px;
  padding: 14px 16px;
  background: var(--spro-fundo-2);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
}
dialog.spro-dialogo .spro-previa {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  min-height: 96px;
  padding: 16px;
  overflow: auto;
  text-align: center;
  background: var(--spro-fundo-2);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
}
dialog.spro-dialogo .spro-previa:empty::before {
  content: attr(data-vazio);
  font-size: 12px;
  color: var(--spro-fraco);
}
dialog.spro-dialogo .spro-previa img {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
}
dialog.spro-dialogo .spro-previa.xadrez {
  background-color: var(--spro-fundo-2);
  background-image:
    linear-gradient(45deg, var(--spro-fundo-3) 25%, transparent 25%, transparent 75%, var(--spro-fundo-3) 75%),
    linear-gradient(45deg, var(--spro-fundo-3) 25%, transparent 25%, transparent 75%, var(--spro-fundo-3) 75%);
  background-position:
    0 0,
    8px 8px;
  background-size: 16px 16px;
}

/* ---------- Abas (no estilo do .spro-segmentado) ---------- */
dialog.spro-dialogo .spro-segmentado.largo {
  display: flex;
  width: 100%;
  box-sizing: border-box;
}
dialog.spro-dialogo .spro-segmentado.largo button {
  flex: 1;
  min-width: 0;
  padding: 0 8px;
  overflow: hidden;
  text-overflow: ellipsis;
}
dialog.spro-dialogo [role="tabpanel"] {
  display: grid;
  gap: 14px;
  min-width: 0;
  margin-top: 14px;
}
dialog.spro-dialogo [role="tabpanel"][hidden] {
  display: none;
}

/* Rodap\xE9 fixo: o bot\xE3o principal fica sempre \xE0 vista, mesmo com o corpo rolando */
dialog.spro-dialogo .spro-dialogo-rodape .spro-botao.primario {
  min-width: 96px;
  min-height: 34px;
}

/* ---------- Subt\xEDtulo de se\xE7\xE3o e aviso embutido ---------- */
dialog.spro-dialogo .spro-subtitulo {
  margin: 0;
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--spro-fraco);
}
dialog.spro-dialogo .spro-painel > .spro-subtitulo:not(:first-child) {
  margin-top: 2px;
  padding-top: 14px;
  border-top: 1px solid var(--spro-borda);
}
dialog.spro-dialogo .spro-aviso-inline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 8px 8px 12px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--spro-texto);
  background: color-mix(in srgb, var(--spro-aviso) 12%, var(--spro-fundo));
  border: 1px solid color-mix(in srgb, var(--spro-aviso) 35%, var(--spro-fundo));
  border-radius: var(--spro-raio);
}
dialog.spro-dialogo .spro-aviso-inline .spro-botao-texto {
  flex: none;
  color: var(--spro-texto);
}

/* ---------- Pr\xE9via ao lado das op\xE7\xF5es (QR): com as op\xE7\xF5es abertas, a pr\xE9via fica fixa \xE0 esquerda ---------- */
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] {
  grid-template-columns: 240px minmax(0, 1fr);
  align-items: start;
  column-gap: 18px;
}
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-aviso-inline {
  grid-column: 1 / -1;
}
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-previa {
  position: sticky;
  top: 0;
  grid-column: 1;
  grid-row: span 2;
}
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-barra,
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-painel {
  grid-column: 2;
}
@media (max-width: 640px) {
  dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] {
    grid-template-columns: minmax(0, 1fr);
  }
  dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-previa,
  dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-barra,
  dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-painel {
    position: static;
    grid-column: 1;
    grid-row: auto;
  }
}

/* ---------- Op\xE7\xF5es selecion\xE1veis (cart\xF5es e amostras com radio escondido) ---------- */
dialog.spro-dialogo .spro-opcoes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
dialog.spro-dialogo .spro-opcoes.grade {
  display: grid;
  grid-template-columns: repeat(var(--colunas, 7), minmax(0, 1fr));
}
@media (max-width: 720px) {
  dialog.spro-dialogo .spro-opcoes.grade {
    grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
  }
}
dialog.spro-dialogo label.spro-opcao {
  position: relative;
  display: grid;
  place-items: center;
  box-sizing: border-box;
  margin: 0;
  padding: 6px;
  background: var(--spro-fundo);
  border: 2px solid var(--spro-borda);
  border-radius: var(--spro-raio);
  cursor: pointer;
  transition:
    border-color var(--spro-dur),
    background var(--spro-dur),
    box-shadow var(--spro-dur);
}
dialog.spro-dialogo label.spro-opcao > input[type="radio"] {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
dialog.spro-dialogo label.spro-opcao:hover {
  border-color: var(--spro-borda-forte);
}
dialog.spro-dialogo label.spro-opcao:has(> input:checked) {
  background: var(--spro-destaque-suave);
  border-color: var(--spro-destaque);
}
dialog.spro-dialogo label.spro-opcao:has(> input:focus-visible) {
  box-shadow: var(--spro-anel);
}
dialog.spro-dialogo .spro-amostra {
  display: inline-flex;
  width: 36px;
  height: 22px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--spro-texto) 16%, transparent);
  border-radius: 6px;
}
dialog.spro-dialogo .spro-amostra > span {
  flex: 1;
}

/* Campo com sufixo fixo ("80 %") */
dialog.spro-dialogo .spro-sufixo {
  position: relative;
  display: block;
}
dialog.spro-dialogo .spro-sufixo > input.spro-campo {
  padding-right: 34px;
}
dialog.spro-dialogo .spro-sufixo > span {
  position: absolute;
  top: 50%;
  right: 12px;
  font-size: 12.5px;
  color: var(--spro-suave);
  transform: translateY(-50%);
  pointer-events: none;
}

/* ---------- Pr\xE9via de texto e lista de resultados ---------- */
dialog.spro-dialogo .spro-previa.texto {
  place-items: start;
  min-height: 56px;
  font-size: 12.5px;
  line-height: 1.5;
  text-align: left;
  white-space: break-spaces;
  color: var(--spro-texto);
}
dialog.spro-dialogo .spro-resultados {
  max-height: 300px;
  overflow: auto;
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
  scrollbar-width: thin;
}
dialog.spro-dialogo .spro-resultado {
  display: grid;
  gap: 6px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--spro-borda);
}
dialog.spro-dialogo .spro-resultado:last-child {
  border-bottom: 0;
}
dialog.spro-dialogo .spro-resultado-topo {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
dialog.spro-dialogo .spro-resultado-titulo {
  min-width: 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
dialog.spro-dialogo .spro-resultado-apelido {
  font-weight: 400;
  color: var(--spro-suave);
}
dialog.spro-dialogo .spro-selo {
  margin-left: 8px;
  padding: 1px 8px;
  font-size: 11px;
  font-weight: 600;
  color: var(--spro-suave);
  background: var(--spro-fundo-3);
  border-radius: 999px;
}
dialog.spro-dialogo .spro-ementa {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--spro-suave);
  overflow-wrap: anywhere;
  white-space: break-spaces;
}
dialog.spro-dialogo .spro-resultado.revogada .spro-ementa,
dialog.spro-dialogo .spro-resultado.revogada .spro-resultado-titulo > a {
  text-decoration: line-through;
  opacity: 0.7;
}
dialog.spro-dialogo .spro-resultado-aviso {
  margin: 8px;
  justify-content: center;
}
dialog.spro-dialogo .spro-ementa .spro-botao-texto {
  padding: 0 4px;
  vertical-align: baseline;
}

/* ---------- Variantes de densidade e de barra ---------- */
dialog.spro-dialogo .spro-form.compacto {
  gap: 12px;
}
dialog.spro-dialogo .spro-form.compacto .spro-grade {
  gap: 12px 14px;
}
dialog.spro-dialogo .spro-barra.fim {
  justify-content: flex-end;
}

/* Pr\xE9via que mostra o resultado como ele entra no documento (equa\xE7\xE3o: PNG escuro e transparente): sempre sobre papel branco */
dialog.spro-dialogo .spro-previa.papel {
  background: #fff;
  border-color: var(--spro-borda);
}

/* O CSS escuro do estilo antigo inverte cores de checkbox/radio/color por \`filter\`: dentro do di\xE1logo as cores s\xE3o as do kit */
dialog.spro-dialogo :is(input, select, textarea, label.spro-opcao, label.spro-cor) {
  filter: none !important;
}

dialog.spro-dialogo .spro-prefixo > input.spro-campo {
  padding-right: 11px;
  padding-left: 28px;
}
dialog.spro-dialogo .spro-prefixo > span {
  right: auto;
  left: 12px;
}

/* ---------- Campos din\xE2micos (lista com a\xE7\xF5es) e refer\xEAncia de hashtags ---------- */
dialog.spro-dialogo .spro-lista-campos {
  display: grid;
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
  overflow: hidden;
}
dialog.spro-dialogo .spro-lista-campos:empty {
  padding: 16px;
  border-style: dashed;
}
dialog.spro-dialogo .spro-lista-campos:empty::before {
  content: attr(data-vazio);
  font-size: 12.5px;
  text-align: center;
  color: var(--spro-fraco);
}
dialog.spro-dialogo .spro-linha-campo {
  display: grid;
  grid-template-columns: minmax(90px, 30%) minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 8px 8px 8px 12px;
  border-bottom: 1px solid var(--spro-borda);
}
dialog.spro-dialogo .spro-linha-campo:last-child {
  border-bottom: 0;
}
dialog.spro-dialogo .spro-hash {
  font-family: var(--spro-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--spro-destaque);
  overflow-wrap: anywhere;
}
dialog.spro-dialogo .spro-linha-valor {
  min-width: 0;
  font-size: 12.5px;
  color: var(--spro-suave);
  overflow-wrap: anywhere;
}
dialog.spro-dialogo .spro-linha-acoes {
  display: flex;
  gap: 2px;
}
dialog.spro-dialogo .spro-referencia .spro-linha-campo {
  grid-template-columns: minmax(130px, 34%) minmax(0, 1fr);
  align-items: baseline;
  padding: 8px 12px;
}
dialog.spro-dialogo .spro-referencia .spro-linha-valor em {
  color: var(--spro-fraco);
}
dialog.spro-dialogo .spro-nota label,
dialog.spro-dialogo .spro-nota i {
  font-size: 12.5px;
  font-style: normal;
}
dialog.spro-dialogo .spro-nota label {
  display: block;
  margin: 0;
  line-height: 1.5;
  color: var(--spro-suave);
}

/* ---------- Lista de marca\xE7\xE3o com filtro (documentos do processo) ---------- */
dialog.spro-dialogo .spro-checklist {
  display: grid;
  align-content: start;
  max-height: 300px;
  overflow: auto;
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
  scrollbar-width: thin;
}
dialog.spro-dialogo .spro-checklist:empty {
  display: none;
}
dialog.spro-dialogo .spro-checklist > label.spro-caixa {
  display: flex;
  padding: 9px 12px;
  border-bottom: 1px solid var(--spro-borda);
}
dialog.spro-dialogo .spro-checklist > label.spro-caixa[hidden] {
  display: none;
}
dialog.spro-dialogo .spro-checklist > label.spro-caixa:last-child {
  border-bottom: 0;
}
dialog.spro-dialogo .spro-checklist > label.spro-caixa:hover {
  background: var(--spro-destaque-suave);
}

dialog.spro-dialogo .spro-dica:empty {
  display: none;
}

/* ---------- Campo e bot\xE3o na mesma linha ---------- */
dialog.spro-dialogo .spro-linha {
  display: flex;
  align-items: stretch;
  gap: 8px;
  min-width: 0;
}
dialog.spro-dialogo .spro-linha > .spro-campo,
dialog.spro-dialogo .spro-linha > .spro-seletor {
  flex: 1;
  min-width: 0;
}
dialog.spro-dialogo .spro-linha > .spro-botao {
  flex: none;
}

/* ---------- Item de lista de marca\xE7\xE3o com t\xEDtulo, etiqueta e trecho ---------- */
dialog.spro-dialogo .spro-item-corpo {
  display: grid;
  gap: 2px;
  min-width: 0;
}
dialog.spro-dialogo .spro-item-corpo > b {
  font-size: 13px;
  font-weight: 650;
  overflow-wrap: anywhere;
}
dialog.spro-dialogo .spro-item-corpo > small,
dialog.spro-dialogo .spro-trecho {
  font-size: 12px;
  line-height: 1.4;
  color: var(--spro-suave);
  overflow-wrap: anywhere;
}
dialog.spro-dialogo .spro-selo.aviso {
  margin-left: 0;
  color: var(--spro-aviso);
  background: color-mix(in srgb, var(--spro-aviso) 14%, var(--spro-fundo));
}

/* ---------- Cart\xF5es de revis\xE3o (o mesmo markup do bal\xE3o do editor), dentro do di\xE1logo ---------- */
dialog.spro-dialogo .reviewDisplayPro {
  position: static !important;
  inset: auto !important;
  display: block !important;
  max-width: 100% !important;
  margin: 0 !important;
  padding: 12px 14px !important;
  font-size: 13px;
  line-height: 1.5;
  color: var(--spro-texto);
  white-space: normal;
  background: var(--spro-fundo) !important;
  border: 1px solid var(--spro-borda) !important;
  border-radius: var(--spro-raio-g) !important;
}
dialog.spro-dialogo #boxReviews {
  max-height: 420px;
  overflow: auto;
  scrollbar-width: thin;
}

/* ---------- Zona de soltar arquivos e pr\xE9via de v\xE1rias imagens ---------- */
dialog.spro-dialogo .spro-zona {
  display: grid;
  gap: 4px;
  place-items: center;
  padding: 22px 14px;
  font-size: 13px;
  text-align: center;
  color: var(--spro-suave);
  background: var(--spro-fundo-2);
  border: 1.5px dashed var(--spro-borda-forte);
  border-radius: var(--spro-raio-g);
  cursor: pointer;
  transition:
    border-color var(--spro-dur),
    background var(--spro-dur);
}
dialog.spro-dialogo .spro-zona:hover {
  background: var(--spro-destaque-suave);
  border-color: var(--spro-destaque);
}
dialog.spro-dialogo .spro-zona strong {
  color: var(--spro-texto);
}
dialog.spro-dialogo .spro-previa.lista {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-content: flex-start;
  justify-content: center;
}
dialog.spro-dialogo .spro-previa.lista:empty {
  display: grid;
}
dialog.spro-dialogo .spro-previa .previewImage {
  float: none;
  max-width: 220px;
  max-height: 110px;
  margin: 0;
  cursor: move;
  border: 1px solid var(--spro-borda);
}

/* ---------- Imagem de fundo: op\xE7\xF5es \xE0 esquerda, pr\xE9via da p\xE1gina \xE0 direita ---------- */
dialog.spro-dialogo .spro-lateral-imgbg {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 22px;
  align-items: start;
}
dialog.spro-dialogo .spro-lateral-imgbg > .spro-pagina-previa {
  position: sticky;
  top: 0;
}
dialog.spro-dialogo .spro-previa.papel {
  min-height: 0;
  overflow: auto;
}
@media (max-width: 860px) {
  dialog.spro-dialogo .spro-lateral-imgbg {
    grid-template-columns: minmax(0, 1fr);
  }
  dialog.spro-dialogo .spro-lateral-imgbg > .spro-pagina-previa {
    position: static;
  }
}
`;Zo(`${ui}
${pi}`);var _c=0,Ft=new Map;function Lc(e){return e?Array.isArray(e)?e:Object.entries(e).map(([o,t])=>({text:o,click:()=>t.call(null)})):[]}function Rc(e){for(let o of[...e.querySelectorAll("script")])o.remove();for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes])/^on/i.test(t.name)&&o.removeAttribute(t.name)}function jt(e){Ve(e);for(let o of e.querySelectorAll("input.spro-intervalo"))o.getAttribute("data-spro-ligado")||(o.setAttribute("data-spro-ligado","1"),o.addEventListener("input",()=>Ve(o.parentElement??e)));for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))if(!o.getAttribute("data-spro-ligado")){o.setAttribute("data-spro-ligado","1");for(let t of["input","change"])o.addEventListener(t,()=>Ve(o.parentElement??e))}for(let o of e.querySelectorAll("[data-spro-abas]")){if(o.getAttribute("data-spro-ligado"))continue;o.setAttribute("data-spro-ligado","1");let t=[...o.querySelectorAll("[role='tab'][data-aba]")],r=[...o.querySelectorAll("[data-painel]")],n=s=>{for(let d of t){let i=d.getAttribute("data-aba")===s;d.setAttribute("aria-selected",String(i)),d.setAttribute("tabindex",i?"0":"-1")}for(let d of r)d.getAttribute("data-painel")===s?d.removeAttribute("hidden"):d.setAttribute("hidden","")};t.forEach((s,d)=>{s.addEventListener("click",()=>n(s.getAttribute("data-aba")??"")),s.addEventListener("keydown",i=>{let c=i.key,l=c==="ArrowRight"?1:c==="ArrowLeft"?-1:0,m=t[(d+l+t.length)%t.length];!l||!m||(i.preventDefault(),n(m.getAttribute("data-aba")??""),m.focus())})});let a=t.find(s=>s.getAttribute("aria-selected")==="true")??t[0];a&&n(a.getAttribute("data-aba")??"")}}function mi(e,o,t){let r=t.id??`seiProDialog_${++_c}`;Ft.get(r)?.fechar();let n=g("div",{id:r,class:"spro-form spro-legado"}),a=new e.DOMParser().parseFromString(`<!doctype html><html><body>${t.html??""}</body></html>`,"text/html");Rc(a.body),n.append(...[...a.body.childNodes].map(v=>o.importNode(v,!0)));let s=e.jQuery??e.$,d=s?s(n):n,i=()=>x.fechar();d.dialog=v=>((v==="close"||v==="destroy")&&i(),d);let c=Lc(t.buttons),l=c.length?g("div",{class:"spro-dialogo-rodape"},...c.map(v=>g("button",{type:"button",class:v.primary?"spro-botao primario":"spro-botao",onclick:()=>v.click?.call(n,d)},v.text??""))):null,m=typeof t.width=="number"?t.width:void 0,x=te(o,{titulo:t.title??"",...m?{largura:m}:{},conteudo:g("div",{},n,l),aoFechar:()=>{Ft.delete(r),t.onClose?.()}});return Ft.set(r,x),jt(n),t.onOpen?.(d),d}var gi="__seiProEditorTs",Qt=window;if(!Qt[gi]){Qt[gi]=!0,Qt.SeiProUi={abrirHtml:t=>mi(window,document,t),ligar:jt};let e=Jt(window);e.aoRecusarEscrita(()=>Y(document,"Esta se\xE7\xE3o do documento \xE9 somente leitura."));let o={adaptador:e,doc:document,win:window,base:document.currentScript?.getAttribute(Xt)??"",checkOpcao:t=>tr(t),verifyOpcao:t=>rr(t)};for(let t of ci(window,Bt,o).falhas)console.warn(`[SEIPro] recurso ${t.id} nao instalado:`,t.erro);e.waitReady(2e4).then(()=>{for(let t of di(Bt,o))console.warn(`[SEIPro] recurso ${t.id} falhou ao iniciar:`,t.erro)}).catch(t=>console.warn("[SEIPro] editor nao detectado:",t))}})();
