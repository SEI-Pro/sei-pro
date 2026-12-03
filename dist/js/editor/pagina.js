/* GERADO por editor/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function ye(e,o){let t=e.defaultView?.DOMParser??globalThis.DOMParser,r=new t().parseFromString(`<!doctype html><html><body>${o}</body></html>`,"text/html");return Array.from(r.body.childNodes).map(n=>e.importNode(n,!0))}function po(e,o){if(!e||typeof o!="function")return;let t=e,r=t.__seiProCtxBuilders;if(!r){let n=[];r=t.__seiProCtxBuilders=n,e.addEventListener("contextmenu",i=>{let s=i;if(s.shiftKey)return;let u=[];for(let a of n)try{u=u.concat(a(s.target)||[])}catch{}u.length&&(s.preventDefault(),ja(e.ownerDocument,u,s.clientX,s.clientY))})}r.includes(o)||r.push(o)}function ja(e,o,t,r){e.getElementById("seiProCtxMenu")?.remove();let n=e.createElement("div");n.id="seiProCtxMenu",n.style.cssText="position:fixed;z-index:2147483647;background:#fff;border:1px solid #ccc;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:4px;padding:4px 0;min-width:160px;font:13px sans-serif;",n.style.left=`${t}px`,n.style.top=`${r}px`;for(let s of o){let u=e.createElement("div");u.textContent=s.label,u.style.cssText="padding:6px 14px;cursor:pointer;white-space:nowrap;",u.addEventListener("mouseenter",()=>{u.style.background="#eef"}),u.addEventListener("mouseleave",()=>{u.style.background=""}),u.addEventListener("click",()=>{n.remove(),s.action()}),n.append(u)}n.addEventListener("mousedown",s=>s.preventDefault()),e.body.append(n);let i=s=>{n.contains(s.target)||(n.remove(),e.removeEventListener("mousedown",i))};setTimeout(()=>e.addEventListener("mousedown",i),0)}function Rt(e,o,t){if(typeof t!="function")return;let r=e.__seiProCtx;if(!r){let n={acoes:{},construtores:[]};r=e.__seiProCtx=n;try{e.addMenuGroup("seiProGroup",5)}catch{}e.contextMenu.addListener(i=>{let s=i?.$??null,u=null;for(let a of n.construtores){let d=[];try{d=a(s)||[]}catch{d=[]}for(let l of d){let m=`seiPro_${String(l.label).replace(/[^A-Za-z0-9]/g,"_")}`;n.acoes[m]=l.action,e.getCommand(m)||e.addCommand(m,{exec:()=>(n.acoes[m]?.(),!0)}),e.getMenuItem(m)||e.addMenuItem(m,{label:l.label,command:m,group:"seiProGroup"}),u=u??{},u[m]=o}}return u})}r.construtores.includes(t)||r.construtores.push(t)}var he=e=>e;function Dt(e,o={}){let t=()=>e.CKEDITOR,r=a=>!!a?.name&&t()?.instances[a.name]===a,n=a=>r(a)&&!a.readOnly,i=a=>he(a).document?.getBody()?.$??null,s=(a,d)=>{if(!a)return;let l=he(a);if(l.readOnly){o.fn?.();return}d(l)},u={versao:4,getInstance(a){let d=t();if(!d?.instances)return null;if(r(d.currentInstance))return d.currentInstance;let l=a?.closest?.("div.cke"),m=l?d.instances[l.id.replace("cke_","")]:void 0;if(n(m))return m;if(n(e.oEditor))return e.oEditor;let y=Object.values(d.instances);return y.find(v=>n(v))??y[0]??null},getAllInstances:()=>Object.values(t()?.instances??{}),focus:a=>he(a).focus(),saveSnapshot:a=>he(a).fire("saveSnapshot"),withEdit(a,d){let l=he(a);l.focus(),l.fire("saveSnapshot"),l.fire("lockSnapshot",{dontUpdate:!0});try{d()}finally{l.fire("unlockSnapshot"),l.fire("saveSnapshot")}},insertHtml:(a,d)=>s(a,l=>l.insertHtml(d)),insertText:(a,d)=>s(a,l=>l.insertText(d)),getSelectionElement:a=>he(a).getSelection()?.getStartElement()?.$??null,getSelectionParagraph(a){return u.getSelectionElement(a)?.closest("p")??null},insertHtmlBefore(a,d,l){s(a,()=>d.before(...ye(d.ownerDocument,l)))},reordenarLinhas(a,d){u.withEdit(a,()=>{for(let l of d)l.parentElement?.appendChild(l)})},duplicarTabela(a,d,l){u.withEdit(a,()=>d.after(...ye(d.ownerDocument,l),d.cloneNode(!0)))},getToolbarContainer:a=>he(a).container?.$.querySelector("span.cke_toolbox")??null,getBodyContainer:a=>i(a),findInBody(a,d){let l=i(a);return l?Array.from(l.querySelectorAll(d)):[]},appendToBody(a,d){s(a,l=>{let m=i(l);m&&m.append(...ye(m.ownerDocument,d))})},transformBodyHtml(a,d){s(a,l=>{let m=i(l);if(!m)return;let y=m.innerHTML,v=d(y);typeof v=="string"&&v!==y&&m.replaceChildren(...ye(m.ownerDocument,v))})},execCommand:(a,d,l)=>he(a).execCommand(d,l),applyStyle(a,d){let l=t()?.style;l&&he(a).applyStyle(new l(d))},getData:a=>he(a).getData(),setData:(a,d)=>s(a,l=>l.setData(d)),insertElement(a,d){s(a,l=>{let m=t()?.dom?.element.createFromHtml;m&&l.insertElement?l.insertElement(m(d,l.document)):l.insertHtml(d)})},saveSelection:a=>he(a).getSelection()?.createBookmarks(!0)??null,restoreSelection(a,d){let l=he(a).getSelection();l&&d&&l.selectBookmarks(d)},getSelectedText:a=>he(a).getSelection()?.getSelectedText()??"",getSelectedHtml(a){return he(a).getSelectedHtml?.()?.getHtml?.()??""},on:(a,d,l)=>he(a).on(d,l),off:(a,d,l)=>he(a).removeListener(d,l),fire:(a,d,l)=>he(a).fire(d,l),addContextMenu(a,d){let l=he(a),m=t();if(m&&l.contextMenu&&typeof l.addMenuItem=="function"){Rt(l,m.TRISTATE_OFF,d);return}po(i(a),d)},waitReady(a){return new Promise((d,l)=>{let m=Date.now(),y=()=>{let v=Object.values(t()?.instances??{}).find(b=>b.status==="ready");if(v)return d(v);if(Date.now()-m>a)return l(new Error("Timeout aguardando CKEditor 4"));setTimeout(y,100)};y()})},somenteLeitura:a=>!!he(a).readOnly,aoRecusarEscrita(a){o.fn=a},recusarEscrita(){o.fn?.()}};return u}var pe=e=>e,Qa={strike:"strikethrough",strikethrough:"strikethrough"},Ua={strong:"bold",b:"bold",em:"italic",i:"italic",u:"underline",s:"strikethrough",strike:"strikethrough"},Va=0;function Nt(e,o={}){let t=e.document,r=b=>Array.from(b.model.document.roots??[]).filter(c=>c.isAttached()&&c.rootName!=="$graveyard"),n=b=>e.INFRA_EDITOR_CONFIG?.rootsAttributes?.[b],i=(b,c)=>{let f=b.editing.view.document.getRoot(c);return f?b.editing.view.domConverter.mapViewToDom(f):null},s=b=>{for(let k of r(b))if(n(k.rootName)?.principal){let x=i(b,k.rootName);if(x)return x}let c=t.querySelector('.ck-editor__editable_inline[aria-label="Corpo do Texto"]');return c||Array.from(t.querySelectorAll(".ck-editor__editable_inline")).reduce((k,x)=>x.childElementCount>(k?k.childElementCount:-1)?x:k,null)},u=b=>{let c=s(b);return c&&r(b).find(f=>i(b,f.rootName)===c)||null},a=b=>b.model.document.selection.getFirstPosition()?.root.rootName??null,d=b=>!!b&&!!n(b)?.somenteLeitura,l=(b,c)=>b.data.toModel(b.data.processor.toView(c)),m=(b,c,f)=>{for(let k=c;k;k=k.parentElement){let x=b.editing.view.domConverter.mapDomToView(k),w=x?b.editing.mapper.toModelElement(x):null;if(w?.name===f)return w}return null},y=(b,c)=>{let f=pe(b);if(d(a(f)))return o.fn?.();f.model.change(()=>f.model.insertContent(l(f,c),f.model.document.selection))},v={versao:5,getInstance(){let b=t.querySelector(".ck-editor__editable_inline")?.ckeditorInstance;return b&&b.state==="ready"?b:null},getAllInstances(){let b=v.getInstance();return b?[b]:[]},focus:b=>pe(b).focus(),saveSnapshot(){},withEdit(b,c){let f=pe(b);f.focus(),f.model.change(()=>c())},insertHtml:y,insertText(b,c){let f=pe(b);if(d(a(f)))return o.fn?.();f.model.change(k=>f.model.insertContent(k.createText(c)))},getSelectionElement(){let b=e.getSelection?.(),c=b&&b.rangeCount>0?b.anchorNode:null;return c?c.nodeType===1?c:c.parentElement:null},getSelectionParagraph:b=>v.getSelectionElement(b)?.closest("p")??null,insertHtmlBefore(b,c,f){let k=pe(b),x=k.editing.view.domConverter.mapDomToView(c),w=x?k.editing.mapper.toModelElement(x):null;if(w){if(d(w.root?.rootName))return o.fn?.();k.model.change(E=>k.model.insertContent(l(k,f),E.createPositionBefore(w)));return}y(b,f)},reordenarLinhas(b,c){let f=pe(b),k=c[0]?m(f,c[0],"table"):null,x=c.map(w=>m(f,w,"tableRow"));if(!(!k||x.some(w=>!w))){if(d(k.root?.rootName))return o.fn?.();f.model.change(w=>{for(let E of x)w.move(w.createRangeOn(E),w.createPositionAt(k,"end"))})}},duplicarTabela(b,c,f){let k=pe(b),x=m(k,c,"table");if(x){if(d(x.root?.rootName))return o.fn?.();k.model.change(w=>{w.insert(w.cloneElement(x),w.createPositionAfter(x)),k.model.insertContent(l(k,f),w.createPositionAfter(x))})}},getToolbarContainer(b){let c=pe(b).ui?.view?.toolbar?.element;return c?c.querySelector(".ck-toolbar__items")??c:null},getBodyContainer:b=>s(pe(b)),findInBody(b,c){let f=s(pe(b));return f?Array.from(f.querySelectorAll(c)):[]},appendToBody(b,c){let f=pe(b),k=u(f);if(!k)return y(b,c);if(d(k.rootName))return o.fn?.();f.model.change(x=>f.model.insertContent(l(f,c),x.createPositionAt(k,"end")))},transformBodyHtml(b,c){let f=pe(b),k=u(f);if(!k)return;let x=f.data.get({rootName:k.rootName,seiProInterno:!0}),w=c(x);if(typeof w!="string"||w===x)return;let E=f.model.document.selection.getFirstRange(),S=E&&E.start.root.rootName===E.end.root.rootName?{raiz:E.start.root,ps:[...E.start.path],pe:[...E.end.path]}:null,D=f.model.document.selection.isBackward;f.data.set({[k.rootName]:w}),S&&f.model.change(H=>{let O,$;try{O=f.model.createPositionFromPath(S.raiz,S.ps),$=f.model.createPositionFromPath(S.raiz,S.pe)}catch{O=$=H.createPositionAt(S.raiz,"end")}H.setSelection(H.createRange(O,$),{backward:D})})},execCommand(b,c,f){pe(b).execute(Qa[c]??c,f!==void 0?{value:f}:void 0)},applyStyle(b,c){let f=Ua[c.element.toLowerCase()];f&&pe(b).execute(f)},getData(b){let c=pe(b),f=u(c);return f?c.data.get({rootName:f.rootName}):c.data.get()},setData(b,c){let f=pe(b),k=u(f);k?f.data.set({[k.rootName]:c}):f.data.set(c)},insertElement:(b,c)=>v.insertHtml(b,c),saveSelection(b){let c=pe(b),f=`spro-ed:${Va++}`;return c.model.change(k=>{let x=c.model.document.selection.getFirstRange();x&&k.addMarker(f,{range:x,usingOperation:!1})}),f},restoreSelection(b,c){let f=pe(b);if(typeof c!="string")return;let k=f.model.markers.get(c);k&&f.model.change(x=>x.setSelection(k.getRange())),f.model.change(x=>{f.model.markers.has(c)&&x.removeMarker(c)})},getSelectedText:()=>String(e.getSelection?.()??""),getSelectedHtml(){let b=e.getSelection?.();if(!b||b.rangeCount===0)return"";let c=t.createElement("div");return c.append(b.getRangeAt(0).cloneContents()),c.innerHTML},on(b,c,f){if(c==="change")return pe(b).model.document.on("change:data",f);s(pe(b))?.addEventListener(c,f)},off(b,c,f){if(c==="change")return pe(b).model.document.off("change:data",f);s(pe(b))?.removeEventListener(c,f)},fire(b,c,f){s(pe(b))?.dispatchEvent(new CustomEvent(c,{detail:f}))},addContextMenu(b,c){po(s(pe(b)),c)},waitReady(b){return new Promise((c,f)=>{let k=Date.now(),x=()=>{let w=v.getInstance();if(w)return c(w);if(Date.now()-k>b)return f(new Error("Timeout aguardando CKEditor 5"));setTimeout(x,100)};x()})},somenteLeitura:b=>d(a(pe(b))),aoRecusarEscrita(b){o.fn=b},recusarEscrita(){o.fn?.()}};return v}function Ro(e){return e.document.querySelector(".ck-editor__editable")?5:e.CKEDITOR?.instances?4:0}function qt(e){let o=null,t={},r=()=>{if(o)return o;let s=Ro(e);return s===5?o=Nt(e,t):s===4&&(o=Dt(e,t)),o},n=()=>{let s=r();if(!s)throw new Error("Editor ainda nao detectado (nem CK4 nem CK5)");return s},i=s=>((...u)=>n()[s](...u));return{get versao(){return r()?.versao??0},getInstance:s=>r()?.getInstance(s)??null,getAllInstances:()=>r()?.getAllInstances()??[],focus:i("focus"),saveSnapshot:i("saveSnapshot"),withEdit:i("withEdit"),insertHtml:i("insertHtml"),insertText:i("insertText"),getSelectionElement:i("getSelectionElement"),getSelectionParagraph:i("getSelectionParagraph"),insertHtmlBefore:i("insertHtmlBefore"),reordenarLinhas:i("reordenarLinhas"),duplicarTabela:i("duplicarTabela"),getToolbarContainer:i("getToolbarContainer"),getBodyContainer:i("getBodyContainer"),findInBody:i("findInBody"),appendToBody:i("appendToBody"),transformBodyHtml:i("transformBodyHtml"),execCommand:i("execCommand"),applyStyle:i("applyStyle"),getData:i("getData"),setData:i("setData"),insertElement:i("insertElement"),saveSelection:i("saveSelection"),restoreSelection:i("restoreSelection"),getSelectedText:i("getSelectedText"),getSelectedHtml:i("getSelectedHtml"),on:i("on"),off:i("off"),fire:i("fire"),addContextMenu:i("addContextMenu"),somenteLeitura:i("somenteLeitura"),aoRecusarEscrita(s){t.fn=s},recusarEscrita(){t.fn?.()},waitReady(s){let u=Date.now();return new Promise((a,d)=>{let l=()=>{let m=r();if(m)return m.waitReady(Math.max(1,s-(Date.now()-u))).then(a,d);if(Date.now()-u>s)return d(new Error("Editor nao detectado (nem CK4 nem CK5)"));setTimeout(l,100)};l()})}}}var $t="data-base";function Ot(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function Ht(e,o){let t=Ot(e,o);return!(t===!1||t===0||t==="")}function zt(e,o){let t=Ot(e,o);return t===!0||t===1||t==="1"}function Bt(e=localStorage){try{return e.getItem("configBasePro")}catch{return null}}function Ft(e,o=localStorage){return Ht(Bt(o),e)}function jt(e,o=localStorage){return zt(Bt(o),e)}function mo(e){e.style.display="",e.ownerDocument.defaultView?.getComputedStyle?.(e)?.display==="none"&&(e.style.display="block")}function go(e){e.style.display="none"}var Qt=e=>(e?.nodeType===1?e:e?.parentElement??null)?.closest("p")??null;function Ut(e){let o=()=>e.adaptador.versao===5,t=(r,n)=>{let i=r.editing.view.domConverter.mapDomToView(n);return i?r.editing.mapper.toModelElement(i):null};return{selecionados(r){let n=()=>{let v=e.adaptador.getSelectionParagraph(r);return v?[v]:[]};if(o()){let v=r,c=[...v.model.document.selection.getSelectedBlocks()].map(f=>{let k=v.editing.mapper.toViewElement(f);return k?v.editing.view.domConverter.mapViewToDom(k):null}).filter(f=>!!f&&f.tagName==="P");return c.length?c:n()}let s=e.adaptador.getBodyContainer(r)?.ownerDocument?.getSelection?.();if(!s||s.rangeCount===0||!s.anchorNode)return n();let u=Qt(s.anchorNode),a=Qt(s.focusNode);if(!u&&!a||(u=u??a,a=a??u,!u||!a))return n();if(u===a)return[u];let d=u,l=a;u.compareDocumentPosition(a)&2&&(d=a,l=u);let m=[],y=d;for(let v=0;y&&v<5e3&&(y.tagName.toLowerCase()==="p"&&m.push(y),y!==l);v+=1)y=y.nextElementSibling;return m.length?m:[d]},classeDeEstilo(r,n){return o()?t(r,n)?.getAttribute("estilo")??"":n.getAttribute("class")??""},definirClasse(r,n,i){if(o()){let s=r,u=t(s,n);u&&s.model.change(a=>a.setAttribute("estilo",i,u)),e.win.SeiProGhs?.setEstilos(n,{"text-align":null},r);return}n.removeAttribute("style"),n.setAttribute("class",i)},definirTextAlign(r,n,i){if(o()){e.win.SeiProGhs?.setEstilos(n,{"text-align":i},r);return}n.removeAttribute("style"),n.style.textAlign=i}}}var Ga=[{left:"Texto_Alinhado_Esquerda",center:"Texto_Centralizado",right:"Texto_Alinhado_Direita",justify:"Texto_Justificado"},{left:"Tabela_Texto_Alinhado_Esquerda",center:"Tabela_Texto_Centralizado",right:"Tabela_Texto_Alinhado_Direita",justify:"Tabela_Texto_Justificado"},{left:"Texto_Alinhado_Esquerda_Maiusc",center:"Texto_Centralizado_Maiusculas",right:"Texto_Alinhado_Direita_Maiusc",justify:"Texto_Justificado_Maiusculas"}];function Wa(e,o){let t=Ga.find(r=>Object.values(r).includes(e));return t?t[o]:null}function Ka(e,o){let t=e?.closest(".cke_top")?.querySelector(".divAlignText");if(t)return t;for(let r=e?.parentElement??null;r;r=r.parentElement){let n=r.querySelector(".divAlignText");if(n)return n}return o.querySelector(".divAlignText")}var Vt={id:"align",globais(e){let o=Ut(e);return{setAlignText(t,r){let n=e.adaptador.getInstance(t);if(!n||e.adaptador.somenteLeitura(n))return;let i=o.selecionados(n);i.length&&e.adaptador.withEdit(n,()=>{for(let s of i){let u=Wa(o.classeDeEstilo(n,s),r);u?o.definirClasse(n,s,u):o.definirTextAlign(n,s,r)}})},openAlignText(t){if(!t)return;let r=Ka(t,e.doc);t.classList.contains("cke_button_on")?(t.classList.replace("cke_button_on","cke_button_off"),r&&go(r)):(t.classList.remove("cke_button_off"),t.classList.add("cke_button_on"),r&&mo(r))},closeAlignText(){for(let t of e.doc.querySelectorAll(".getAlignButtom"))t.classList.remove("cke_button_on"),t.classList.add("cke_button_off");for(let t of e.doc.querySelectorAll(".divAlignText"))t.style.display="none"}}}};var Do=["contenteditable","spellcheck","data-editor","data-processed","data-complete","data-hveid"],No=["data-cke-saved-","data-sfc-","data-copy-service"],qo=["cke_","dark-mode-"],Wt=["contenteditable"],Ja=/<[^>]*\s(on[a-z]+\s*=|(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)\s*=\s*["']?[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html))/i,Xa=/^[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html)/i,Za=/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,$o=(e,o)=>!!e&&e.indexOf(o)!==-1;function fo(e,o,t){let r=n=>{let i=(n&255).toString(16);return i.length===1?`0${i}`:i};return`#${r(e)}${r(o)}${r(t)}`}function Kt(e,o=fo){return e&&e.replace(/rgba?\(\s*(\d+)(?:\s*,\s*|\s+)(\d+)(?:\s*,\s*|\s+)(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/gi,(t,r,n,i,s,u)=>{let a=Number.parseInt(r,10),d=Number.parseInt(n,10),l=Number.parseInt(i,10),m=s?Number.parseFloat(s)/(u?100:1):1;if(Number.isNaN(m)||m>=1)return o(a,d,l);if(m<=0)return"transparent";let y=v=>Math.round(m*v+(1-m)*255);return o(y(a),y(d),y(l))})}function Oo(e,o){return/rgba?\(|cke_protected|data-cke-saved|data-sfc|data-copy-service|data-hveid|dark-mode-|\sspellcheck|\bcke_/i.test(e)||Ja.test(e)?!0:!$o(o,"contenteditable")&&/\scontenteditable/i.test(e)}function Jt(e,o){for(let t of Array.from(e.childNodes))t.nodeType===8?/cke_protected/.test(t.nodeValue??"")&&o.push(t):t.nodeType===1&&Jt(t,o)}function Xt(e,o,t=fo){let r=[];Jt(e,r);for(let i of r)i.parentNode?.removeChild(i);let n=e.querySelectorAll("*");for(let i=0;i<n.length;i++){let s=n[i];for(let a of Do)$o(o,a)||s.hasAttribute(a)&&s.removeAttribute(a);for(let a of Array.from(s.attributes)){let d=a.name;if(/^on/i.test(d)||Za.test(d)&&Xa.test(a.value||"")){s.removeAttribute(d);continue}for(let l of No)if(d.indexOf(l)===0){s.removeAttribute(d);break}}if(s.classList?.length){for(let a of Array.from(s.classList))for(let d of qo)if(a.indexOf(d)===0){s.classList.remove(a);break}s.classList.length||s.removeAttribute("class")}let u=s.getAttribute("style");u&&/rgba?\(/i.test(u)&&s.setAttribute("style",Kt(u,t))}return e}function Ya(e,o,t,r=fo){if(typeof e!="string"||e===""||!Oo(e,o))return e;let n=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return Xt(n.body,o,r),n.body.innerHTML}var oo=e=>e,ei='.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';function Gt(e){let o=e.adaptador,t=e.win,r=()=>e.doc.defaultView?.DOMParser??globalThis.DOMParser,n=(c,f,k)=>typeof t.rgbToHex=="function"?t.rgbToHex(c,f,k):fo(c,f,k),i=()=>Wt,s=(c,f)=>Ya(c,f,r(),n),u=c=>Kt(c,n),a=(c,f)=>Xt(c,f,n);function d(c){let f=c||o.getInstance();if(!f)return!1;let k=o.getData(f),x=s(k,i());return x===k?!1:(o.setData(f,x),typeof t.enableButtonSavePro=="function"&&t.enableButtonSavePro(),!0)}function l(c){let f=oo(c);if(!f._limpezaProEmAndamento){f._limpezaProEmAndamento=!0;try{o.transformBodyHtml(c,k=>s(k,i()))}catch{}setTimeout(()=>{f._limpezaProEmAndamento=!1},0)}}function m(c){let f=oo(c).dataProcessor;if(!f?.htmlFilter||typeof f.htmlFilter.addRules!="function")return!1;let k=i();return f.htmlFilter.addRules({elements:{$:x=>{let w=x.attributes;if(w){for(let E in w)if(!(!Object.hasOwn(w,E)||$o(k,E))){if(Do.indexOf(E)!==-1){delete w[E];continue}for(let S of No)if(S!=="data-cke-saved-"&&E.indexOf(S)===0){delete w[E];break}}if(typeof w.class=="string"){let E=w.class.split(/\s+/).filter(S=>{if(!S)return!1;for(let D of qo)if(S.indexOf(D)===0)return!1;return!0});E.length?w.class=E.join(" "):delete w.class}typeof w.style=="string"&&/rgba?\(/i.test(w.style)&&(w.style=u(w.style))}}}},{applyToAll:!0}),!0}function y(c){let f=oo(c).data;if(!f||typeof f.on!="function")return!1;let k=i();return f.on("get",(x,w)=>{w?.[0]?.seiProInterno||typeof x.return=="string"&&(x.return=s(x.return,k))},{priority:"low"}),!0}function v(c){let f=oo(c);f._limpezaProSalvarHook||(f._limpezaProSalvarHook=!0,e.doc.addEventListener("mousedown",k=>{let x=k.target,w=!1;try{w=!!x?.closest?.(ei)}catch{w=!1}w&&l(c)}))}function b(c){if(!c)return;let f=oo(c);if(f._limpezaProRegistrada||(f._limpezaProRegistrada=!0,f.model&&y(c)))return;if(!f.model&&m(c)){o.on(c,"paste",x=>{let w=x;w?.data&&typeof w.data.dataValue=="string"&&(w.data.dataValue=s(w.data.dataValue,i()))});return}o.on(c,"paste",x=>{let w=x;if(w?.data&&typeof w.data.dataValue=="string"){w.data.dataValue=s(w.data.dataValue,i());return}setTimeout(()=>l(c),0)}),v(c);let k=!1;o.on(c,"change",()=>{f._limpezaProEmAndamento||k||(k=!0,setTimeout(()=>{k=!1;let x=o.getData(c);typeof x=="string"&&Oo(x,i())&&l(c)},400))})}return{limparHtmlPro:s,rgbParaHexPro:u,limparRaizPro:a,limparEditorPro:d,registrarLimpezaAutomaticaPro:b}}var Zt={id:"auto-cleanup",globais(e){let o=Gt(e);return{ATRIBUTOS_LIXO_PRO:Do,PREFIXOS_ATRIBUTO_LIXO_PRO:No,PREFIXOS_CLASSE_LIXO_PRO:qo,ATRIBUTOS_PRESERVADOS_CK4_PRO:Wt,precisaLimparEditorPro:Oo,rgbParaHexPro:o.rgbParaHexPro,limparRaizEditorPro:o.limparRaizPro,limparHtmlEditorPro:o.limparHtmlPro,limparEditorPro:o.limparEditorPro,registrarLimpezaAutomaticaPro:o.registrarLimpezaAutomaticaPro}},iniciar(e){if(e.adaptador.versao===5)try{Gt(e).registrarLimpezaAutomaticaPro(e.adaptador.getInstance())}catch{}}};function g(e,o={},...t){let r=document.createElement(e);for(let[n,i]of Object.entries(o))i===void 0||i===!1||(typeof i=="function"?r.addEventListener(n.replace(/^on/,""),i):i===!0?r.setAttribute(n,""):n==="class"?r.className=i:n==="value"&&e==="textarea"?r.value=i:r.setAttribute(n,i));for(let n of t)n!=null&&n!==!1&&r.append(n);return r}var Te={fill:"currentColor",stroke:"none"},Yt="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",er={estrela:[["path",{d:Yt}]],estrelaCheia:[["path",{d:Yt,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Te}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Te}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Te}],["circle",{cx:"12",cy:"12",r:"1.4",...Te}],["circle",{cx:"19",cy:"12",r:"1.4",...Te}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Te}],["circle",{cx:"15",cy:"6",r:"1.3",...Te}],["circle",{cx:"9",cy:"12",r:"1.3",...Te}],["circle",{cx:"15",cy:"12",r:"1.3",...Te}],["circle",{cx:"9",cy:"18",r:"1.3",...Te}],["circle",{cx:"15",cy:"18",r:"1.3",...Te}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},bc=Object.keys(er);function fe(e,o=18,t=document){let r="http://www.w3.org/2000/svg",n=t.createElementNS(r,"svg"),i={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,u]of Object.entries(i))n.setAttribute(s,u);for(let[s,u]of er[e]){let a=t.createElementNS(r,s);for(let[d,l]of Object.entries(u))a.setAttribute(d,l);n.append(a)}return n}function oi(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}function or(e){let o=[...e.querySelectorAll("dialog[open]")],t=!0;return o.filter(i=>{try{return i.matches(":modal")}catch{return t=!1,!1}}).at(-1)??(t?void 0:o.at(-1))??e.body??e.documentElement}function tr(e,o,t,r,n){let i=e.body??e.documentElement;for(let m of[i,...e.querySelectorAll("dialog")])for(let y of[...m.children])y.classList.contains("spro-aviso")&&y.remove();let s=g("div",{class:"spro-aviso",role:"status"},fe("check",16),g("span",{},o),...oi(t).map(m=>g("button",{type:"button",onclick:()=>{s.remove(),m.fazer()}},m.rotulo)));s.setAttribute("popover","manual");let u=()=>{try{s.showPopover?.()}catch{}},a=Date.now()+r,d=()=>{let m=or(e);m.append(s),u(),m.localName==="dialog"&&m.addEventListener("close",()=>{if(!(!l||!m.contains(s))){if(n&&or(e).localName!=="dialog"&&n(o,t,Math.max(0,a-Date.now()))){l=!1,s.remove();return}d()}},{once:!0})},l=!0;return d(),setTimeout(()=>{l=!1,s.remove()},r),s}var ti=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function bo(e={}){return({titulo:o,conteudo:t,icone:r,largura:n,aoFechar:i})=>{let s=g("dialog",{class:"spro-dialogo","aria-label":o});n&&(s.style.width=`min(${n}px, calc(100vw - 24px))`);let u=()=>{s.open&&s.close()};return s.append(g("header",{},r?g("span",{class:"spro-dialogo-icone","aria-hidden":"true"},fe(r,18)):null,g("h2",{},o),g("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:u},fe("fechar",16))),g("div",{class:"spro-dialogo-corpo"},t)),s.addEventListener("close",()=>{s.remove(),e.aoFechar?.(),i?.()}),document.body.append(s),e.aoAbrir?.(),s.showModal(),s.querySelector(ti)?.focus({preventScroll:!0}),{fechar:u}}}function rr(e){return(o,t="Confirmar",r="Cancelar")=>new Promise(n=>{let i=!1,s=null,u=g("div",{},g("p",{},o),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>s?.fechar()},r),g("button",{type:"button",class:"spro-botao perigo",onclick:()=>{i=!0,s?.fechar()}},t)));s=e({titulo:"Confirmar",icone:"alerta",conteudo:u,aoFechar:()=>n(i)})})}function nr(e){let o=bo();return(t,r)=>(zo(t,e),Ho(t),o(r))}function Ho(e){let o=e.documentElement.getAttribute("data-spro-tema")==="escuro";try{o||=!!e.defaultView?.localStorage?.getItem("darkModePro")}catch{}e.documentElement.setAttribute("data-tema",o?"escuro":"claro")}function zo(e,o){if(e.querySelector('style[data-seipro-editor="base"]'))return;let t=e.createElement("style");t.setAttribute("data-seipro-editor","base"),t.textContent=o,(e.head??e.documentElement).append(t)}var Bo="";function Fo(e){Bo=e}var te=(e,o)=>nr(Bo)(e,o);function ho(e){zo(e,Bo),Ho(e)}function Y(e,o){ho(e),tr(e,o,void 0,7e3)}var ri=new Set(["a","\xE0","algo","algu\xE9m","algum","alguma","algumas","alguns","ao","aos","aquela","aquelas","aquele","aqueles","aquilo","as","\xE0s","cada","certa","certas","certo","certos","com","comigo","como","conosco","consigo","contigo","convosco","cuja","cujas","cujo","cujos","da","das","de","dessa","dessas","desse","desses","desta","destas","do","dos","dum","duma","dumas","duns","e","\xE9","ela","elas","ele","eles","em","entre","essa","essas","esse","esses","esta","estas","este","estes","eu","isso","isto","la","las","lhe","lhes","lo","los","me","mesma","mesmas","mesmo","mesmos","meu","meus","mim","minha","minhas","muita","muitas","muito","muitos","na","nada","n\xE3o","nas","nenhum","nenhuma","nenhumas","nenhuns","ningu\xE9m","no","nos","n\xF3s","nossa","nossas","nosso","nossos","num","numa","numas","nuns","o","onde","os","ou","outra","outras","outrem","outro","outros","para","pela","pelas","pelo","por","pouca","poucas","pouco","poucos","quais","quaisquer","qual","qualquer","quando","quanta","quantas","quanto","quantos","que","quem","s\xE3o","se","seja","sem","seu","seus","si","sob","sobre","sua","suas","tanta","tantas","tanto","tantos","te","teu","teus","ti","toda","todas","todo","todos","tu","tua","tuas","tudo","um","uma","umas","uns","v\xE1ria","v\xE1rias","v\xE1rio","v\xE1rios","voc\xEA","voc\xEAs","vos","v\xF3s","vossa","vossas","vosso","vossos"," "," "," ","","0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"]),ar=new Map([["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1e3]]);function ni(e){let o=0,t=e.split("");return t.forEach((r,n)=>{let i=ar.get(r),s=ar.get(t[n+1]);o+=i<s?-i:i}),o}function je(e){return!e||typeof e!="string"||e.trim()===""?"":e.includes(" ")?e.split(" ").map((o,t)=>o===""?o:ri.has(o.toLowerCase())&&t!==0?o.toLowerCase():ni(o)>0?o.toUpperCase():o[0].toUpperCase()+o.substring(1).toLowerCase()).join(" "):e[0].toUpperCase()+e.substring(1).toLowerCase()}function ne(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var ir={id:"cap-letter",globais:e=>({convertFirstLetter(o){let t=e.adaptador.getInstance(o);if(!t)return;let r=e.adaptador.getSelectedText(t);if(!r||r.trim()===""){Y(e.doc,"Selecione um texto para converter");return}e.adaptador.insertHtml(t,ne(je(r)))}})};var sr="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function Me(e){let o=new Uint32Array(Math.max(0,e));crypto.getRandomValues(o);let t="";for(let r of o)t+=sr[r%sr.length];return t}var ai=()=>`<span class="ancoraSei checkboxSEI" data-id="${Me(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`,lr={id:"checkbox",globais:e=>({getInsertCheckboxButtom(o){let t=e.adaptador.getInstance(o);t&&e.adaptador.withEdit(t,()=>e.adaptador.insertHtml(t,ai()))}})};function re(...e){return g("div",{class:"spro-form"},...e)}function le(e,...o){return g("div",{class:e==="auto"?"spro-grade":`spro-grade ${e}`},...o)}function ce(...e){return g("p",{class:"spro-dica"},...e)}var ii=new Set(["text","number","date","url","search","password","email","tel","file",""]);function si(e){if(e.nodeType!==1)return e;let o=e,t=o.tagName;return t==="SELECT"?(o.classList.add("spro-campo"),o.hasAttribute("multiple")?o:g("div",{class:"spro-seletor"},o)):((t==="TEXTAREA"||t==="INPUT"&&ii.has(o.getAttribute("type")??""))&&o.classList.add("spro-campo"),o)}function j(e,o,...t){let r=[e??""];o.opcional&&r.push(" ",g("span",{class:"spro-opcional"},"(opcional)"));let n=e?g(o.para?"label":"div",{class:"spro-rotulo",...o.para?{for:o.para}:{}},g("span",{},...r),o.valor!==void 0?g("span",{class:"spro-valor",...o.para?{"data-valor-de":o.para}:{}},o.valor):null):null;return g("div",{class:o.largo?"spro-grupo spro-largo":"spro-grupo"},n,...t.map(si),o.dica?g("p",{class:"spro-dica"},o.dica):null)}function Qe(e,o,t){let r=e.querySelector(`[data-valor-de="${o}"]`);r&&(r.textContent=t)}function Uo(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo spro-prefixo"},g("span",{},o),e)}function to(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo"},e,g("span",{},o))}function jo(e){let o=Number(e.getAttribute("min")??0),t=Number(e.getAttribute("max")??100),r=t>o?(Number(e.value)-o)/(t-o)*100:0;e.style.setProperty("--p",`${Math.min(100,Math.max(0,r))}%`)}function ro(e){let o=g("input",{type:"range",class:"spro-intervalo",id:e.id,min:String(e.min),max:String(e.max),step:String(e.step),...e.value!==void 0?{value:String(e.value)}:{}});return jo(o),o.addEventListener("input",()=>jo(o)),o}function ge(e,o,t="checkbox"){return g("label",{class:"spro-caixa"},g("input",{type:t,...e}),g("span",{},o))}function Qo(e){let o=e.parentElement?.querySelector(".spro-cor-hex");o&&(o.textContent=e.value)}function no(e){let o=g("input",{type:"color",...e}),t=g("label",{class:"spro-cor"},o,g("span",{class:"spro-cor-hex"},e.value));return o.addEventListener("input",()=>Qo(o)),o.addEventListener("change",()=>Qo(o)),t}function Ue(e){for(let o of e.querySelectorAll("input.spro-intervalo"))jo(o);for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))Qo(o)}function Re(e,o,t={}){let r=g("button",{type:"button",class:"spro-botao-texto",...t.id?{id:t.id}:{},...t.expansivel?{"aria-expanded":"false"}:{}},e,t.expansivel?fe("chevron",14):null);return r.addEventListener("click",()=>{t.expansivel&&r.setAttribute("aria-expanded",String(r.getAttribute("aria-expanded")!=="true")),o()}),r}function Vo(e,...o){return g("div",{class:"spro-painel",...e},...o)}function qe(e,o={}){return g("div",{class:o.xadrez?"spro-previa xadrez":"spro-previa",...o.vazio?{"data-vazio":o.vazio}:{},...e})}function we(e,o,t,r){let n=new Map,i=new Map,s=a=>{for(let[d]of o){let l=d===a;n.get(d)?.setAttribute("aria-selected",String(l)),n.get(d)?.setAttribute("tabindex",l?"0":"-1"),l?i.get(d)?.removeAttribute("hidden"):i.get(d)?.setAttribute("hidden","")}r?.(a)},u=g("div",{class:"spro-segmentado largo",role:"tablist"});return o.forEach(([a,d],l)=>{let m=g("button",{type:"button",role:"tab",id:`${e}Tab_${a}`,"aria-controls":`${e}Painel_${a}`,"aria-selected":"false",tabindex:"-1",onclick:()=>s(a),onkeydown:y=>{let v=y.key,b=v==="ArrowRight"?1:v==="ArrowLeft"?-1:0,c=o[(l+b+o.length)%o.length]?.[0];!b||!c||(y.preventDefault(),s(c),n.get(c)?.focus())}},d);n.set(a,m),u.append(m),i.set(a,g("div",{role:"tabpanel",id:`${e}Painel_${a}`,"aria-labelledby":`${e}Tab_${a}`,hidden:""},t[a]))}),{barra:u,paineis:[...i.values()],selecionar:s}}function Be(...e){return re(...e)}function Ce(e,o,t={}){return j(e,{para:o.id||void 0,...t},o)}function cr(e){return e.nr_sei!==""?`${e.documento} (${e.nr_sei})`:e.documento}var dr=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),ur={id:"citacao",globais(e){let o=e.adaptador,t=e.win,r=a=>Y(e.doc,a),n=()=>t.dadosProcessoPro?.listDocumentos??[];function i(a,d=9e3){if(t.checkProcessoSigiloso?.()){r("N\xE3o dispon\xEDvel para processos sigilosos"),o.getInstance(a);return}if(!(d<=0)){if(t.dadosProcessoPro?.listDocumentos!==void 0){o.getInstance(a),s(a);return}setTimeout(()=>i(a,d-100),500)}}function s(a){if(t.checkProcessoSigiloso?.())return;let d=o.getInstance(a);if(!d)return;let l=n().filter(E=>E.documento!==""),m=g("input",{type:"search",id:"filtroCitacao",placeholder:"Filtrar por tipo ou n\xFAmero SEI\u2026",autocomplete:"off"}),y=g("div",{id:"listaCitacao",class:"spro-checklist",role:"group","aria-label":"Documentos do processo"}),v=l.map(E=>{let S=ge({value:E.id_protocolo,name:"citacaoDocumento"},cr(E));return S.setAttribute("data-busca",dr(cr(E))),S});y.append(...v);let b=g("p",{class:"spro-dica",id:"resumoCitacao"}),c=()=>v.map(E=>E.querySelector("input")).filter(E=>typeof E.checked=="boolean"?E.checked:E.hasAttribute("checked")).map(E=>E.getAttribute("value")??""),f=()=>{let E=c().length;Qe(x,"filtroCitacao",`${E} ${E===1?"selecionado":"selecionados"}`);let S=dr(m.value.trim()),D=0;for(let H of v)S===""||(H.getAttribute("data-busca")??"").includes(S)?(H.removeAttribute("hidden"),D+=1):H.setAttribute("hidden","");b.textContent=l.length===0?"O processo ainda n\xE3o tem documentos para referenciar.":D===0?"Nenhum documento corresponde ao filtro.":""};m.addEventListener("input",f),y.addEventListener("change",f);let k=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let E=c();if(!E.length){r("Selecione ao menos um documento.");return}E.forEach((S,D)=>{let H=u(S,d);H&&D<E.length-2&&o.insertText(d,", "),H&&D===E.length-2&&o.insertText(d," e ")}),w.fechar()}},"Inserir"),x=re(j("Documentos do processo",{para:"filtroCitacao",valor:"0 selecionados"},m),y,b,ce("Cada documento marcado entra no texto como refer\xEAncia, na ordem da lista, separados por v\xEDrgula e \u201Ce\u201D."),g("div",{class:"spro-dialogo-rodape"},k)),w=te(e.doc,{titulo:"Inserir refer\xEAncia de documento do processo",largura:600,conteudo:x});f(),m.focus({preventScroll:!0})}function u(a,d){let l=d??o.getInstance();if(!l)return!1;let m=n().find(k=>k.id_protocolo===a);if(!m?.documento)return!1;let y=t.textoParaHtmlPro??ne,v=m.nr_sei!==""?m.nr_sei:m.documento,b=t.getCitacaoDoc?.()??"SEI n\xBA ",c=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${y(m.id_protocolo)}" style="text-indent:0;">${y(v)}</a></span>`,f=m.nr_sei!==""||t.getConfigValue?.("citacaodoc")==="citacaodoc_4"?`${y(m.documento.trim())}&nbsp;(${b}${c})`:c;return t.htmlLinksProtocoloEditorPro&&(f=t.htmlLinksProtocoloEditorPro(f,l)),o.withEdit(l,()=>o.insertHtml(l,f)),!0}return{getCitacaoDocumento:i,getDialogCitacaoDocumento:s,insertCitacaoDocumento:u}}};var li="Texto_Justificado_Recuo_Primeira_Linha";function De(e,o){if(!e)return null;let t=e.nodeType===1?e:e.parentElement;return t?.closest?t.closest(o):null}function pr(e,o){let t=-1,r=e.childNodes;for(let n=0;n<r.length;n++)if(r[n]?.nodeType===1&&(t++,t===o))return n;return 0}var mr=e=>(e?.textContent??"").trim();function ci(e,o,t,r){let n=mr(e.childNodes[pr(e,t)]),i=mr(o.childNodes[pr(o,t)]);return n?i?r==="desc"?i.localeCompare(n,void 0,{numeric:!0}):n.localeCompare(i,void 0,{numeric:!0}):-1:i?1:0}var gr={id:"context-menu",globais(e){let o=e.adaptador,t=e.win,r=b=>{if(typeof t.hasSelection=="function")try{return!!t.hasSelection(b)}catch{}return o.getSelectedText(b).length>0},n=b=>o.somenteLeitura(b)?(o.recusarEscrita(),!0):!1;function i(b){typeof t.openDialogSyleTable=="function"?t.openDialogSyleTable(b):typeof t.getSyleSelectedTable=="function"&&t.getSyleSelectedTable(null)}let s=(b,c)=>De(c,"table")??De(o.getSelectionElement(b),"table");function u(b,c){let f=s(b,c);!f||n(b)||o.duplicarTabela(b,f,`<p class="${li}"><br></p>`)}function a(b,c,f){let k=De(c,"td,th")??De(o.getSelectionElement(b),"td,th"),x=De(c,"table")??De(o.getSelectionElement(b),"table");if(!k||!x||n(b))return;let w=0;for(let D=k.previousElementSibling;D;D=D.previousElementSibling)w++;let E=x.querySelector("tbody")??x,S=Array.from(E.childNodes).filter(D=>D.localName==="tr");S.sort((D,H)=>ci(D,H,w,f)),o.reordenarLinhas(b,S)}function d(b,c){if(o.versao===5){typeof t.alertaBoxPro=="function"&&t.alertaBoxPro("Info","info-circle","Bloquear Edi\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel no editor do SEI 5.");return}let f=De(c,"p")??o.getSelectionParagraph(b);if(!f||n(b))return;let k=f;try{let w=o.getBodyContainer(b)?.ownerDocument,E=w?.getSelection?.()??w?.defaultView?.getSelection?.()??null,S=De(E?.focusNode,"p");S&&(k=S)}catch{}o.withEdit(b,()=>{let x=f;for(let w=0;x&&w<5e3;w++){let E=x.getAttribute("contenteditable")==="false";if(x.setAttribute("contenteditable",E?"true":"false"),x===k)break;x=x.nextElementSibling}})}function l(b){b&&o.addContextMenu(b,c=>o.versao===5?[]:De(c,"p")&&r(b)?[{label:"Bloquear Edi\xE7\xE3o",action:()=>d(b,c)}]:[])}function m(b){b&&o.addContextMenu(b,c=>De(c,"tr")?[{label:"Adicionar Estilo",action:()=>i(b)},{label:"Duplicar Tabela",action:()=>u(b,c)},{label:"Classificar A \u2192 Z",action:()=>a(b,c,"asc")},{label:"Classificar Z \u2192 A",action:()=>a(b,c,"desc")}]:[])}function y(b){let c=b;if(!c||c.__seiProCtxIniciado)return;c.__seiProCtxIniciado=!0,m(c),typeof t.menuCopyStyle=="function"&&t.menuCopyStyle(c),l(c),(typeof t.restrictConfigValue=="function"?!!t.restrictConfigValue("ferramentasia"):!1)&&typeof t.menuPlataformAI=="function"&&t.menuPlataformAI(c),e.checkOpcao("editarimagens")&&typeof t.editImgPro=="function"&&t.editImgPro(c)}function v(){let b=(o.getAllInstances()||[]).filter(c=>c&&!c.readOnly);if(!b.length){let c=o.getInstance();c&&(b=[c])}for(let c of b)y(c)}return{menuBlockEdition:l,tableSorterPro:m,initContextMenuPro:v}}};var Go="copyStylePro",Wo="cke_copyformatting_active",fr=/^(?:#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}(?:\.\d+)?\s*(?:,\s*\d{1,3}(?:\.\d+)?\s*){2,3}\)|[a-z]{3,30})$/i,di="rgb(251, 251, 254)";function ui(e){let o=e.ownerDocument.defaultView?.getComputedStyle?.(e),t=Number.parseFloat(o?.fontSize??""),r=!!e.ownerDocument.documentElement.classList.contains("dark-mode"),n=!!e.closest("sub")||!!e.closest("sup");return{fontSize:Number.isNaN(t)||t===16&&n?!1:t,color:!o?.color||o.color==="rgb(0, 0, 0)"||o.color===di&&r?!1:o.color,backgroundColor:!o?.backgroundColor||o.backgroundColor==="rgba(0, 0, 0, 0)"?!1:o.backgroundColor,bold:!!e.closest("strong, b"),underline:!!e.closest("u"),italic:!!e.closest("em, i"),strike:!!e.closest("s, strike, del"),subscript:!!e.closest("sub"),superscript:!!e.closest("sup")}}var br={id:"copy-style",globais(e){let o=e.adaptador,t=()=>e.win.sessionStorage,r=()=>{try{return JSON.parse(t().getItem(Go)??"null")}catch{return null}},n=l=>o.getSelectedHtml(l).trim()!==""||o.getSelectedText(l).trim()!=="",i=l=>!!o.getBodyContainer(l)?.classList.contains(Wo),s=l=>{for(let m of e.doc.querySelectorAll(".getCopyStyleButtom"))l==="desabilitar"?m.classList.add("cke_button_disabled"):l==="habilitar"?m.classList.remove("cke_button_disabled"):(m.classList.toggle("cke_button_on",l),m.classList.toggle("cke_button_off",!l))};function u(){let l=o.getInstance();l&&o.getBodyContainer(l)?.classList.remove(Wo),t().removeItem(Go),s(!1)}function a(l){let m=l??o.getInstance();if(!m)return;if(i(m)){u();return}let y=o.getSelectionElement(m);y&&(t().setItem(Go,JSON.stringify(ui(y))),o.getBodyContainer(m)?.classList.add(Wo),s(!0))}function d(){let l=o.getInstance();if(!l)return;let m=n(l),y=i(l);s(m||y?"habilitar":"desabilitar");let v=r();if(!(v&&m&&y))return;o.withEdit(l,()=>{o.execCommand(l,"removeFormat");for(let[f,k]of[[v.bold,"bold"],[v.underline,"underline"],[v.italic,"italic"],[v.strike,"strike"],[v.subscript,"subscript"],[v.superscript,"superscript"]])f===!0&&o.execCommand(l,k);let c=[];if(typeof v.backgroundColor=="string"&&fr.test(v.backgroundColor)&&c.push(`background-color: ${v.backgroundColor}`),typeof v.fontSize=="number"&&Number.isFinite(v.fontSize)&&v.fontSize>0&&v.fontSize<400&&c.push(`font-size: ${v.fontSize}px`),typeof v.color=="string"&&fr.test(v.color)&&c.push(`color: ${v.color}`),c.length){let f=o.getSelectedHtml(l);f!==""&&o.insertHtml(l,`<span style="${c.join("; ")}">${f}</span>`)}}),!!e.win.event?.altKey||u()}return{setCopyStyle(l){let m=o.getInstance(l);m&&a(m)},actionCopyStyle:a,getCopyStyle:r,applyCopyStyle:d,removeCopyStyle:u,menuCopyStyle(l){l&&o.addContextMenu(l,m=>o.versao===5?[]:m?.closest("p")&&n(l)?[{label:"Copiar formata\xE7\xE3o",action:()=>a(l)}]:[])}}}};var hr=[["processo","N\xFAmero do processo","com link"],["processo_texto","N\xFAmero do processo","sem link"],["autuacao","Data de autua\xE7\xE3o do processo","formato DD/MM/AAAA"],["tipo","Tipo do processo"],["especificacao","Especifica\xE7\xE3o do processo"],["assuntos","Classifica\xE7\xE3o por assuntos do processo","separados por v\xEDrgula"],["assuntos_lista","Classifica\xE7\xE3o por assuntos do processo","em formato de lista"],["interessados","Interessados do processo","separados por v\xEDrgula"],["interessados_lista","Interessados do processo","em formato de lista"],["observacoes","Observa\xE7\xF5es do processo","separadas por v\xEDrgula"],["observacoes_lista","Observa\xE7\xF5es do processo","em formato de lista"],["observacao","Observa\xE7\xE3o da unidade atual"],["acesso","N\xEDvel de acesso do processo"],["acesso_texto","N\xEDvel de acesso do processo","sem \xEDcone"],["documentos","Lista de todos os documentos do processo","separados por v\xEDrgula"],["totaldocumentos","N\xFAmero de documentos do processo"],["documentos_lista","Lista de todos os documentos do processo","em formato de lista"],["hoje","Data de hoje","formato [dia] de [m\xEAs] de [ano]"],["ano","Ano corrente","4 d\xEDgitos [YYYY]"],["qrcode","QR Code do link para acesso ao processo (SEI interno)"]],vr=[["assunto1","Primeiro assunto do processo"],["assunto3","Terceiro assunto do processo"],["interessado1","Primeiro interessado do processo"],["interessado4","Quarto interessado do processo"],["observacao1","Primeira observa\xE7\xE3o do processo"],["observacao2","Segunda observa\xE7\xE3o do processo"],["documento1","Primeiro documento do processo"],["documento5","Quinto documento do processo"],["documento+1","Pr\xF3ximo documento do processo em rela\xE7\xE3o ao atual"],["documento+3","Terceiro documento do processo em rela\xE7\xE3o ao atual"],["documento-1","Primeiro documento do processo anterior ao atual"],["documento-6","Sexto documento do processo anterior ao atual"],["hoje+1","Amanh\xE3","formato [dia] de [m\xEAs] de [ano]"],["hoje-1","Ontem","formato [dia] de [m\xEAs] de [ano]"],["hoje+7","Data daqui a 7 dias","formato [dia] de [m\xEAs] de [ano]"],["hoje-5","Data de 5 dias atr\xE1s","formato [dia] de [m\xEAs] de [ano]"]],pi=new Set([...hr,...vr].map(([e])=>e.replace(/[^a-zA-Z_]+/g,""))),mi={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0"};function gi(e){return e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,(o,t,r,n)=>t?String.fromCodePoint(Number.parseInt(t,16)):r?String.fromCodePoint(Number(r)):n&&mi[n.toLowerCase()]||o)}var fi=/[\u0300-\u036f]/g,bi=e=>e.normalize("NFD").replace(fi,""),xr={id:"dados-processo",globais(e){let o=e.adaptador,t=e.win,r=d=>Y(e.doc,d),n=()=>String(t.siglaUnidadeAtual??""),i=()=>{let d=t.dadosProcessoPro?.propProcesso?.txaTagsObservacoes??[];return d.find(l=>l.unidade===n())??d.find(l=>l.unidade==="")};function s(d,l=9e3){if(t.checkProcessoSigiloso?.()){o.getInstance(d),r("N\xE3o dispon\xEDvel para processos sigilosos");return}if(l<=0)return;let m=t.dadosProcessoPro;if(m?.propProcesso!==void 0&&m.listDocumentos!==void 0&&(t.arrayDadosEditor?.().length??0)>0){u(d);return}setTimeout(()=>{if(t.dadosProcessoPro?.propProcesso===void 0){let y=t.getDadosProcessoSession?.();y&&(t.dadosProcessoPro=y)}s(d,l-100)},500)}function u(d){if(d===void 0||t.checkProcessoSigiloso?.())return;let l=o.getInstance(d);if(!l)return;try{t.setParamEditor?.(d)}catch{}let m=t.arrayDadosEditor?.()??[],y=g("select",{id:"listDados"},...m.map(([T,M])=>g("option",{value:String(M??"")},gi(String(T??""))||"Selecione um dado\u2026"))),v=j("Dado do processo",{para:"listDados",dica:"O valor escolhido entra no documento, no ponto do cursor."},y),c=o.findInBody(l,"p").map(T=>T.textContent??"").join(" "),f=t.getHashTagsPro?.(c).length??0,k=g("div",{id:"tabReplaceTag_result",class:"spro-nota"});k.append(g("label",{},`${f} ${f===1?"campo din\xE2mico detectado":"campos din\xE2micos detectados"} no documento.`));let x=g("button",{type:"button",class:"spro-botao",onclick:()=>t.replaceDadosEditor?.(x)},"Substituir campos din\xE2micos"),w=re(ce("Troca as #hashtags j\xE1 digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),g("div",{},x),k),E=g("input",{type:"text",id:"dinNome",placeholder:"ex.: gestor ou prazo_resposta",autocomplete:"off",spellcheck:"false"}),S=g("input",{type:"text",id:"dinValor",placeholder:"Texto que substitui o campo",autocomplete:"off"}),D=g("div",{id:"tabNewDynamicField_alert",class:"spro-nota",hidden:""}),H=g("div",{id:"tabNewDynamicField_result",class:"spro-lista-campos","data-vazio":"Nenhum campo personalizado nesta unidade ainda"}),O=T=>{D.replaceChildren(g("label",{},T)),D.removeAttribute("hidden")},$=(T,M)=>{let N=g("div",{class:"spro-linha-campo","data-tag":T,"data-valor":M});return N.append(g("b",{class:"spro-hash"},`#${T}`),g("span",{class:"spro-linha-valor"},M),g("div",{class:"spro-linha-acoes"},g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Editar","aria-label":`Editar #${T}`,onclick:()=>V(N)},fe("lapis",15)),g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Remover","aria-label":`Remover #${T}`,onclick:()=>G(N)},fe("lixeira",15)))),N};for(let T of i()?.tags??[])H.append($(T.name,T.value));function B(){for(let Q of[...y.querySelectorAll("option")])(Q.textContent??"").trim().startsWith("Personalizado")&&Q.remove();let T=[...H.querySelectorAll(".spro-linha-campo")].map(Q=>({name:Q.getAttribute("data-tag")??"",value:Q.getAttribute("data-valor")??""})),M="";for(let{name:Q,value:X}of T){let oe=t.textoParaHtmlPro?t.textoParaHtmlPro(X):X;y.append(g("option",{value:oe},`Personalizado (${n()}) #${Q}: ${X}`)),M+=`#${Q}: ${X}
`}let N=t.dadosProcessoPro?.propProcesso;for(let Q of N?.txaTagsObservacoes??[])Q.unidade===n()&&(Q.tags=T);let z=N?.txaObservacoes?.find(Q=>Q.unidade===n())?.observacao;t.updateDadosProcesso?.("txaObservacoes",z!=null?M+z:M)}function G(T){T.remove(),B(),O("Campo din\xE2mico exclu\xEDdo com sucesso.")}function V(T){E.value=T.getAttribute("data-tag")??"",S.value=T.getAttribute("data-valor")??"",S.focus()}function W(){D.setAttribute("hidden","");let T=X=>t.removeAcentos?t.removeAcentos(X):bi(X),M=E.value.trim(),N=M===""?"":T(M.split(":")[0]?.replace("#","")??"").replace(/ /g,"").toLowerCase().trim(),z=S.value.trim();if(N===""||z===""){O("Informe o nome e o valor do campo.");return}if(pi.has(N)){O("Esse nome \xE9 reservado para uso interno (veja a aba Lista de campos). Escolha outro.");return}let Q=[...H.querySelectorAll(".spro-linha-campo")].find(X=>X.getAttribute("data-tag")===N);Q?Q.replaceWith($(N,z)):H.prepend($(N,z)),E.value="",S.value="",B(),O("Campo din\xE2mico salvo com sucesso.")}let _=g("button",{type:"button",id:"buttonNewDynamicField",class:"spro-botao",onclick:W},"Salvar campo"),C=re(ce("Crie campos pr\xF3prios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observa\xE7\xF5es da unidade."),j("Nome do campo",{para:"dinNome",dica:"Sem acentos nem espa\xE7os."},Uo(E,"#")),j("Valor do campo",{para:"dinValor"},S),g("div",{},_),D,j("Campos salvos",{},H)),p=(T,M)=>j(T,{},g("div",{class:"spro-lista-campos spro-referencia"},...M.map(([N,z,Q])=>g("div",{class:"spro-linha-campo"},g("b",{class:"spro-hash"},`#${N}`),g("span",{class:"spro-linha-valor"},z,Q?g("em",{},` (${Q})`):null))))),h=re(p("Campos dispon\xEDveis",hr),p("Campos avan\xE7ados (posi\xE7\xE3o ou data relativa)",vr)),P=null,I=we("dados",[["inserir","Inserir dados"],["substituir","Substituir campos"],["personalizados","Personalizados"],["lista","Lista de campos"]],{inserir:v,substituir:w,personalizados:C,lista:h},T=>{P&&(T==="inserir"?P.removeAttribute("hidden"):P.setAttribute("hidden",""))}),A=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let T=y.value;if(!T){r("Escolha o dado a inserir.");return}a(T,l),L.fechar()}},"Inserir");P=g("div",{class:"spro-dialogo-rodape"},A);let L=te(e.doc,{titulo:"Dados do processo",largura:700,conteudo:g("div",{class:"spro-form"},I.barra,g("div",{},...I.paineis),P)});I.selecionar("inserir"),y.focus({preventScroll:!0})}function a(d,l){let m=l??o.getInstance();if(!m)return;let y=t.htmlLinksProtocoloEditorPro?t.htmlLinksProtocoloEditorPro(d,m):d;o.withEdit(m,()=>o.insertHtml(m,y))}return{getDadosEditor:s,getDialogDadosEditor:u,insertDadosEditor:a}}};var hi=[["Afrikaans",["af-ZA"]],["Bahasa Indonesia",["id-ID"]],["Bahasa Melayu",["ms-MY"]],["Catal\xE0",["ca-ES"]],["\u010Ce\u0161tina",["cs-CZ"]],["Deutsch",["de-DE"]],["English",["en-AU","Australia"],["en-CA","Canada"],["en-IN","India"],["en-NZ","New Zealand"],["en-ZA","South Africa"],["en-GB","United Kingdom"],["en-US","United States"]],["Espa\xF1ol",["es-AR","Argentina"],["es-BO","Bolivia"],["es-CL","Chile"],["es-CO","Colombia"],["es-CR","Costa Rica"],["es-EC","Ecuador"],["es-SV","El Salvador"],["es-ES","Espa\xF1a"],["es-US","Estados Unidos"],["es-GT","Guatemala"],["es-HN","Honduras"],["es-MX","M\xE9xico"],["es-NI","Nicaragua"],["es-PA","Panam\xE1"],["es-PY","Paraguay"],["es-PE","Per\xFA"],["es-PR","Puerto Rico"],["es-DO","Rep\xFAblica Dominicana"],["es-UY","Uruguay"],["es-VE","Venezuela"]],["Euskara",["eu-ES"]],["Fran\xE7ais",["fr-FR"]],["Galego",["gl-ES"]],["Hrvatski",["hr_HR"]],["IsiZulu",["zu-ZA"]],["\xCDslenska",["is-IS"]],["Italiano",["it-IT","Italia"],["it-CH","Svizzera"]],["Magyar",["hu-HU"]],["Nederlands",["nl-NL"]],["Norsk bokm\xE5l",["nb-NO"]],["Polski",["pl-PL"]],["Portugu\xEAs",["pt-BR","Brasil"],["pt-PT","Portugal"]],["Rom\xE2n\u0103",["ro-RO"]],["Sloven\u010Dina",["sk-SK"]],["Suomi",["fi-FI"]],["Svenska",["sv-SE"]],["T\xFCrk\xE7e",["tr-TR"]],["\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",["bg-BG"]],["P\u0443\u0441\u0441\u043A\u0438\u0439",["ru-RU"]],["\u0421\u0440\u043F\u0441\u043A\u0438",["sr-RS"]],["\uD55C\uAD6D\uC5B4",["ko-KR"]],["\u4E2D\u6587",["cmn-Hans-CN","\u666E\u901A\u8BDD (\u4E2D\u56FD\u5927\u9646)"],["cmn-Hans-HK","\u666E\u901A\u8BDD (\u9999\u6E2F)"],["cmn-Hant-TW","\u4E2D\u6587 (\u53F0\u7063)"],["yue-Hant-HK","\u7CB5\u8A9E (\u9999\u6E2F)"]],["\u65E5\u672C\u8A9E",["ja-JP"]],["Lingua lat\u012Bna",["la"]]],vi=[[" abre par\xEAnteses ","("],[" fecha par\xEAnteses ",")"],[" abre colchete ","["],[" fecha colchete ","]"],[" abre aspas ",'"'],[" fecha aspas ",'"'],[" espa\xE7o "," "],[" aspas ",'"'],[" travess\xE3o "," \u2013 "],[" tra\xE7o ","- "],[" ponto e v\xEDrgula ","; "],[" dois pontos ",": "],[" 2 pontos ",": "],[" ponto ",". "],[" v\xEDrgula ",", "]];function yr(e){for(let[r,n]of vi)e.includes(r)&&(e=e.replace(r,n));let o=Array.from(e.trim())[0];return(o===","||o===";"||o===":"||o==="-"||o==="."?"":" ")+e.trim()}var xi=["nova linha","ponto final","novo par\xE1grafo"],Ko=class{constructor(o,t,r,n,i){this._langs=o;this.amb=r;this.A=n;this.editor=i;this.iniciarServico(),t!==void 0&&this.setDialectByCulture(t)}_currentCulture={val:"pt-BR",langVal:19};_recognizing=!1;_recognition=null;_start_timestamp=0;isUnlockedService(){return"webkitSpeechRecognition"in this.amb.win||"SpeechRecognition"in this.amb.win}iniciarServico(){if(!this.isUnlockedService())return;let o=this.amb.win,t=o.webkitSpeechRecognition??o.SpeechRecognition;if(!t)return;let r=new t;r.continuous=!0,r.interimResults=!1,r.onstart=()=>this.onStart(),r.onerror=()=>this.onError(),r.onend=()=>this.onEnd(),r.onresult=n=>this.onResult(n),r.onspeechstart=()=>{},r.onspeechend=()=>this.updateIcons(),this._recognition=r}updateIcons(){let{doc:o,base:t}=this.amb,r=this._recognizing,n=r?`url('${t}icons/editor/webspeech-enable.gif')`:`url('${t}icons/editor/webspeech.png')`;for(let i of o.querySelectorAll(".cke_button__ditado_icon"))i.style.setProperty("background",n);for(let i of o.querySelectorAll(".getDitadoButton"))i.classList.add(r?"cke_button_on":"cke_button_off"),i.classList.remove(r?"cke_button_off":"cke_button_on")}onStart(){this._recognizing=!0,this.updateIcons()}onError(){this.updateIcons()}onEnd(){this._recognizing=!1,this.updateIcons()}ed(){return this.editor??=this.A.getInstance(),this.editor}onResult(o){let t=this.ed();if(typeof o.results>"u"){this._recognizing=!1,this._recognition&&(this._recognition.onend=null,this._recognition.stop()),this.updateIcons();return}if(t)for(let r=o.resultIndex;r<o.results.length;++r){let n=o.results[r];n?.isFinal&&this.inserirTranscricao(t,` ${n[0]?.transcript??""} `)}}escrever(o,t){this.A.insertText(o,t)}comando(o,t){if(this.A.somenteLeitura(o)){this.A.recusarEscrita();return}this.A.execCommand(o,t)}inserirTranscricao(o,t){let r=xi.filter(i=>t.includes(` ${i} `));if(r.length){let i=r[r.length-1],s=t.trim().split(i).filter(u=>u);if(!s.length){this.comando(o,"enter");return}s.forEach((u,a)=>{if(u.trim()==="")return;let d=a<s.length-1?".":"";this.escrever(o,yr(u)+d),d!==""&&this.comando(o,"enter")});return}let n=t.trim().toLocaleLowerCase();n==="desfazer"?this.comando(o,"undo"):n==="refazer"?this.comando(o,"redo"):this.escrever(o,yr(t))}toogleSpeech(){if(!this._recognition){this.amb.avisarIndisponivel();return}if(this._recognizing)this._recognition.stop();else{this._recognition.lang=this._currentCulture.val;try{this._recognition.start()}catch{}this._start_timestamp=Date.now()}}setDialectByCulture(o){for(let t=0;t<this._langs.length;t++){let r=this._langs[t];for(let n=1;n<r.length;n++){let i=r[n][0];if(i.toLowerCase()===o.toLowerCase())return this._currentCulture={val:i,langVal:t},this._currentCulture}}return this._currentCulture}setDialectByLanguage(o){let t=this._langs[o]?.[1]?.[0];t&&this.setDialectByCulture(t)}getLanguages(){return this._langs.map((o,t)=>[o[0],t])}getCultures(o=this._currentCulture.langVal){let t=this._langs[o];return t?t.slice(1).map(r=>[r[0]]):[]}nomeDaCultura(o,t){return this._langs[o]?.slice(1).find(i=>i[0]===t)?.[1]??""}},Er={id:"ditado",globais(e){let o=e.adaptador,t=e.win,r={win:e.win,doc:e.doc,base:e.base,avisarIndisponivel(){let u="Seu navegador n\xE3o suporta reconhecimento de voz (webkitSpeechRecognition).";typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Ditado indispon\xEDvel","exclamation-triangle",u):Y(e.doc,u)}};function n(u){if(!u)return null;let a=u;if(a.ckWebSpeech===void 0||a.ckWebSpeech===null){a.ckWebSpeech=new Ko(hi,"pt-BR",r,o,u);try{o.addContextMenu(u,()=>o.versao===5?[]:e.checkOpcao("ditado")?[{label:"Ditado",action:()=>a.ckWebSpeech?.toogleSpeech()}]:[])}catch{}try{let d=o.getBodyContainer(u);d&&!d.__seiProDitadoKey&&(d.__seiProDitadoKey=!0,d.addEventListener("keydown",l=>{let m=l;m.ctrlKey&&m.shiftKey&&(m.code==="Space"||m.key===" "||m.keyCode===32)&&(m.preventDefault(),a.ckWebSpeech?.toogleSpeech())}))}catch{}}return a.ckWebSpeech??null}function i(u){let a=u._currentCulture,d=b=>{for(;b.firstChild;)b.removeChild(b.firstChild)},l=g("select",{id:"wslanguages"},...u.getLanguages().map(([b,c])=>g("option",{value:String(c),selected:c===a.langVal},b))),m=g("select",{id:"wscultures"}),y=(b,c)=>{d(m);for(let[f]of u.getCultures(b)){let k=u.nomeDaCultura(b,f);m.append(g("option",{value:f,selected:f===c},k?`${f} \u2013 ${k}`:f))}};y(a.langVal,a.val),l.addEventListener("change",()=>{let b=Number.parseInt(l.value,10);Number.isNaN(b)||y(b,u.getCultures(b)[0]?.[0]??"")});let v=te(e.doc,{titulo:"Configura\xE7\xF5es do Ditado",largura:460,conteudo:re(le("duas",j("Idioma",{para:"wslanguages"},l),j("Cultura",{para:"wscultures"},m)),ce("Atalho: ",g("strong",{},"Ctrl + Shift + Espa\xE7o")," liga/desliga o ditado."),ce("Comandos de voz: \u201Cnova linha\u201D, \u201Cnovo par\xE1grafo\u201D e \u201Cponto final\u201D quebram a linha; \u201Cv\xEDrgula\u201D, \u201Cponto\u201D, \u201Cdois pontos\u201D, \u201Cponto e v\xEDrgula\u201D, \u201Cabre/fecha par\xEAnteses\u201D e \u201Cabre/fecha aspas\u201D inserem a pontua\xE7\xE3o; \u201Cdesfazer\u201D e \u201Crefazer\u201D voltam e refazem."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",id:"dialogDitadoOk",class:"spro-botao primario",onclick:()=>{let b=m.value;b&&u.setDialectByCulture(b),v.fechar()}},"OK")))})}function s(){}return{instanceDitadoPro(u){n(u||o.getInstance())},getBoxDitado(u){let a=[...e.doc.querySelectorAll(".getDitadoButton")],d=a.some(m=>m.classList.contains("cke_button_off"));for(let m of a)m.classList.add(d?"cke_button_on":"cke_button_off"),m.classList.remove(d?"cke_button_off":"cke_button_on");let l=o.getInstance(u);l&&n(l)?.toogleSpeech()},getBoxCtrDitado(u){if(typeof t.setParamEditor=="function")try{t.setParamEditor(u)}catch{}let a=o.getInstance(u);if(!a)return;let d=n(a);d&&i(d)},getDialogDitado(){e.checkOpcao("revisaotexto")&&void 0},initDitadoPro:s}}};var Pr=40,yi=2,kr=60,Jo=30,Ei=1e4;function ao(e){let o=String(e??"");try{o=o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{}return o.toLowerCase()}function Xo(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var ki=/[\s\u00a0([{"'\u201c\u2018\u00ab]/;function wr(e,o=["#","@"]){let t=String(e??""),r=null;for(let n of o){let i=t.lastIndexOf(n);if(i<0||i>0&&!ki.test(t.charAt(i-1)))continue;let s=t.slice(i+1);/[\r\n]/.test(s)||/^[\s\u00a0]/.test(s)||s.length>Pr||(!r||i>r.inicio)&&(r={marcador:n,consulta:s.replace(/\u00a0/g," "),inicio:i})}return r}function Ar(e){return typeof e=="string"&&!/^[\s\u00a0]/.test(e)&&!/[\r\n]/.test(e)&&e.length<=Pr}var Cr=new WeakMap;function Sr(e,o={}){let t=Cr.get(e);if(t)return t;let r=wi(e,o);return Cr.set(e,r),r}function wi(e,o){let t=e.adaptador,r=e.doc,n=e.win,i=o.tempoLimiteUnidadesMs??Ei,s=()=>{try{return!!e.verifyOpcao("escrivainterativa")}catch{return!1}},u=A=>ye(r,String(A??"")).map(L=>L.textContent??"").join("").replace(/\s+/g," ").trim();function a(){let A=[],L=(T,M,N)=>{if(!T||!M)return;let z=u(T);z&&A.push({rotulo:z,html:String(M),tipo:N,chave:ao(z)})};try{if(typeof n.arrayDadosEditor=="function")for(let T of n.arrayDadosEditor()??[])T&&L(T[0],T[1],"dado")}catch(T){console.warn("[SEIPro] escrita interativa: dados do processo",T?.message)}try{let T=n.dadosProcessoPro?.listDocumentos??[],M=typeof n.getCitacaoDoc=="function"?n.getCitacaoDoc():"",N=typeof n.getConfigValue=="function"&&n.getConfigValue("citacaodoc")==="citacaodoc_4",z=Q=>typeof n.textoParaHtmlPro=="function"?n.textoParaHtmlPro(String(Q??"")):Xo(Q);for(let Q of T){if(!Q?.documento)continue;let X=(Q.nr_sei??"")!=="",oe=X?Q.nr_sei:Q.documento,ie=X?`${Q.documento} (${Q.nr_sei})`:Q.documento,Z=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${z(Q.id_protocolo)}" style="text-indent:0;">${z(oe)}</a></span>`,ue=X||N?`${z(String(Q.documento).trim())}&nbsp;(${M}${Z})`:Z;L(z(ie),ue,"documento")}}catch(T){console.warn("[SEIPro] escrita interativa: documentos",T?.message)}return A}let d={marcador:"#",buscar(A){let L=ao(A),T=a(),M=L?T.filter(N=>N.chave.indexOf(L)!==-1):T;return L&&M.sort((N,z)=>(N.chave.indexOf(L)===0?0:1)-(z.chave.indexOf(L)===0?0:1)),M.slice(0,kr).map((N,z)=>({id:`#seipro${z}`,text:N.rotulo,seiPro:"campo",tipo:N.tipo,rotulo:N.rotulo,html:N.html}))}},l={},m=!1;function y(A){let L=ao(A),T=l[L];return T?Promise.resolve(T):new Promise(M=>{if(typeof n.getInteressadosProcesso!="function")return M([]);let N=!1,z=Q=>{N||(N=!0,M(Array.isArray(Q)?Q:[]))};setTimeout(()=>z([]),i);try{n.getInteressadosProcesso(A,z)}catch{z([])}}).then(M=>(M.length&&(l[L]=M),M))}let b={"#":d,"@":{marcador:"@",buscar(A){if(A===""&&n.linkPesquisaInteressado===void 0&&!m&&typeof n.getInteressadosProcesso=="function"){m=!0;try{n.getInteressadosProcesso("",()=>{})}catch{}}if(!Ar(A)||A.length<yi||A.indexOf("@")!==-1)return Promise.resolve([]);let L=ao(A);return y(A).then(T=>{let M=T.filter(N=>N?.id&&N.descricao).map(N=>{let z=String(N.descricao),Q=z.indexOf(" - "),X=Q>0?z.slice(0,Q):z,oe=Q>0?z.slice(Q+3):"",ie=ao(X),Z=ie===L?0:ie.indexOf(L)===0?1:ie.indexOf(L)!==-1?2:3;return{id:`@seipro${N.id}`,text:z,seiPro:"unidade",rank:Z,idUnidade:String(N.id),sigla:X,nome:oe,rotulo:z,html:`<span class="ancoraSei interessadoSeiPro" data-id="${Xo(N.id)}" style="text-indent:0px;">${Xo(z)}</span>`}});return M.sort((N,z)=>(N.rank??0)-(z.rank??0)||(N.sigla?.length??0)-(z.sigla?.length??0)),M.slice(0,Jo)})}}};function c(A,L){let T=b[A];if(!T||!s()||!Ar(L))return Promise.resolve([]);try{return Promise.resolve(T.buscar(L))}catch{return Promise.resolve([])}}function f(A){let L=r.createElement("span");L.className=`seipro-escrita-item seipro-escrita-${A.seiPro}`;let T=r.createElement("i");T.className=`fas ${A.seiPro==="unidade"?"fa-building":A.tipo==="documento"?"fa-file-alt":"fa-hashtag"}`,L.appendChild(T);let M=r.createElement("span");if(M.className="seipro-escrita-texto",A.seiPro==="unidade"){let N=r.createElement("b");N.textContent=A.sigla??"",M.appendChild(N),A.nome&&M.appendChild(r.createTextNode(` \u2014 ${A.nome}`))}else M.textContent=A.rotulo;return M.title=A.rotulo,L.appendChild(M),L}function k(){if(r.getElementById("seipro-escrita-css"))return;let A=r.createElement("style");A.id="seipro-escrita-css",A.textContent=[".seipro-escrita-item { display: flex !important; align-items: baseline; gap: 7px; max-width: 520px; width: 100%; text-align: left; cursor: pointer; }",".seipro-escrita-item i { width: 14px; flex: none; text-align: center; opacity: .6; font-size: 11px; }",'.seipro-escrita-item i.fas { font-family: "Font Awesome 5 Pro" !important; font-weight: 900 !important; font-style: normal !important; }',".seipro-escrita-texto { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }",".ck.ck-mentions .seipro-escrita-item { padding: 6px 10px; box-sizing: border-box; }",".seipro-escrita-lista { position: fixed; z-index: 99999; min-width: 260px; max-width: 540px; max-height: 300px; overflow-y: auto; margin: 0; padding: 4px 0; list-style: none; background: #fff; border: 1px solid #c4c4c4; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.18); font: 13px/1.4 Arial, sans-serif; color: #333; }",".seipro-escrita-lista li { padding: 5px 10px; }",".seipro-escrita-lista li.ativo { background: #3875d7; color: #fff; }",".seipro-escrita-lista li.vazio { color: #888; font-style: italic; cursor: default; }","html.dark-mode .seipro-escrita-lista { background: #3d3d3d; border-color: #555; color: #fbfbfe; }"].join(`
`),(r.head||r.documentElement).appendChild(A)}function x(A){let L=A;if(!L?.plugins?.has?.("MentionUI"))return!1;let T=L.plugins.get("MentionUI");if(T._seiProEscrita)return!0;if(!T._mentionsConfigurations||typeof T._setupTextWatcher!="function"||!T._mentionsView)return console.warn("[SEIPro] escrita interativa: MentionUI sem a API esperada"),!1;k();let M=z=>Q=>Q?.seiPro?f(Q):typeof z=="function"?z(Q):Q.id,N=T._mentionsConfigurations.get("@");if(N){let z=N.feedCallback;N.feedCallback=Q=>{let X;try{X=z?z(Q):[]}catch{X=[]}return Promise.resolve(X).then(oe=>{let ie=Array.isArray(oe)?oe:[];return c("@",Q).then(Z=>ie.concat(Z))})},N.itemRenderer=M(N.itemRenderer),N.dropdownLimit=Math.max(N.dropdownLimit||L.config?.get?.("mention.dropdownLimit")||10,Jo+10)}else T._mentionsConfigurations.set("@",{marker:"@",feedCallback:z=>c("@",z),itemRenderer:M(null),dropdownLimit:Jo});return T._mentionsConfigurations.set("#",{marker:"#",feedCallback:z=>c("#",z),itemRenderer:M(null),dropdownLimit:kr}),T._setupTextWatcher([{marker:"@",minimumCharacters:0},{marker:"#",minimumCharacters:0}]),T._mentionsView.on("execute",(z,Q)=>{let X=Q?.item;if(!X?.seiPro)return;z.stop();let oe=L.model,ie=oe.markers.get("mention");if(!ie)return;let Z=oe.createRange(oe.createPositionAt(ie.getStart()),oe.createPositionAt(oe.document.selection.focus));T._hideUIAndRemoveMarker();let ue=typeof n.htmlLinksProtocoloEditorPro=="function"?n.htmlLinksProtocoloEditorPro(X.html,L):X.html;try{oe.change(de=>{let ae=L.data.toModel(L.data.processor.toView(ue),"$block"),R=oe.insertContent(ae,Z),q=oe.insertContent(de.createText(" "),R.end);de.setSelection(q.end)})}catch(de){console.warn("[SEIPro] escrita interativa: falha ao inserir",de?.message)}L.editing.view.focus()},{priority:"highest"}),T._seiProEscrita=!0,!0}let w={lista:null,itens:[],indice:0,gatilho:null,editor:null,seq:0,scrollJanelaLigado:!1},E=()=>e.win.CKEDITOR;function S(A){let T=A.getSelection()?.getRanges()[0];if(!T?.collapsed)return null;T=T.clone();let M=T.startPath(),N=M.block||M.blockLimit;return N?(T.setStartAt(N,E().POSITION_AFTER_START),T.cloneContents().$.textContent):null}function D(){w.lista&&(w.lista.remove(),w.lista=null),w.itens=[],w.indice=0,w.gatilho=null,w.seq++}function H(A){try{let L=A.window.$,T=L.getSelection();if(!T?.rangeCount)return null;let M=T.getRangeAt(0).cloneRange(),N=M.getClientRects(),z=N.length?N[N.length-1]:null;(!z||!z.width&&!z.height)&&M.startContainer.nodeType===3&&M.startOffset>0&&(M.setStart(M.startContainer,M.startOffset-1),N=M.getClientRects(),z=N.length?N[N.length-1]:null),z||(z=M.startContainer.nodeType===1?M.startContainer.getBoundingClientRect():M.startContainer.parentNode.getBoundingClientRect());let Q=L.frameElement?L.frameElement.getBoundingClientRect():{left:0,top:0};return{left:Q.left+z.right,top:Q.top+z.top,bottom:Q.top+z.bottom}}catch{return null}}function O(A){if(!w.lista||!w.itens.length)return;let L=w.itens.length;w.indice=(A+L)%L;let T=w.lista.querySelectorAll("li[data-i]");Array.prototype.forEach.call(T,N=>N.classList.toggle("ativo",Number(N.getAttribute("data-i"))===w.indice));let M=T[w.indice];M?.scrollIntoView&&M.scrollIntoView({block:"nearest"})}let $=A=>A.target?.closest?.("li[data-i]")??null;function B(A,L){if(k(),!w.lista){let Z=r.createElement("ul");Z.className="seipro-escrita-lista",Z.addEventListener("mousedown",ue=>{ue.preventDefault();let de=$(ue);de&&V(Number(de.getAttribute("data-i")))}),Z.addEventListener("mouseover",ue=>{let de=$(ue);de&&O(Number(de.getAttribute("data-i")))}),r.body.appendChild(Z),w.lista=Z}let T=w.lista;for(;T.firstChild;)T.removeChild(T.firstChild);if(w.itens=L,w.indice=0,!L.length){let Z=r.createElement("li");Z.className="vazio",Z.textContent="Nenhum resultado encontrado",T.appendChild(Z)}L.forEach((Z,ue)=>{let de=r.createElement("li");de.setAttribute("data-i",String(ue)),de.appendChild(f(Z)),T.appendChild(de)}),O(0);let M=H(A);if(!M){D();return}let N=T.offsetHeight||0,z=T.offsetWidth||0,Q=e.win.innerHeight||Number.POSITIVE_INFINITY,X=e.win.innerWidth||Number.POSITIVE_INFINITY,oe=M.bottom+4+N>Q&&M.top-4-N>0?M.top-4-N:M.bottom+4,ie=Math.max(4,Math.min(M.left,X-z-8));T.style.top=`${oe}px`,T.style.left=`${ie}px`}function G(A,L){let T=A.window.$,M=T.getSelection();if(!M?.rangeCount)return!1;let N=M.getRangeAt(0),z=N.startContainer,Q=N.startOffset;if(z.nodeType!==3){let ae=z,R=Q>0?ae.childNodes[Q-1]??null:null;for(;R&&R.nodeType!==3&&R.lastChild;)R=R.lastChild;if(R?.nodeType!==3)return!1;z=R,Q=z.data.length}let X=z.parentNode;for(;X&&X.nodeType===1&&!/^(P|DIV|LI|TD|TH|H[1-6]|BODY|BLOCKQUOTE)$/.test(X.nodeName);)X=X.parentNode;let oe=T.document.createTreeWalker(X||T.document.body,4,null);oe.currentNode=z;let ie=L;for(;ie>Q;){ie-=Q;let ae=oe.previousNode();if(!ae)return!1;z=ae,Q=ae.data.length}let Z=T.document.createRange();Z.setStart(z,Q-ie),Z.setEnd(N.endContainer,N.endOffset);let ue=A.createRange(),de=E().dom.node;return ue.setStart(new de(Z.startContainer),Z.startOffset),ue.setEnd(new de(Z.endContainer),Z.endOffset),ue.select(),!0}function V(A){let L=w.itens[A],T=w.gatilho,M=w.editor;D(),!(!L||!T||!M)&&t.withEdit(M,()=>{G(M,1+T.consulta.length)&&t.insertHtml(M,`${L.html}&nbsp;`)})}function W(A){if(!(!A||A._seiProEscrita)){A._seiProEscrita=!0,A.on("blur",()=>D()),A.on("destroy",()=>D());try{A.window.$.addEventListener("scroll",D,!0)}catch{}w.scrollJanelaLigado||(w.scrollJanelaLigado=!0,e.win.addEventListener("scroll",()=>{w.lista&&D()},!0))}}function _(A,L){let T=A;return!w.lista||w.editor!==T?!1:L===40?(O(w.indice+1),!0):L===38?(O(w.indice-1),!0):L===27?(D(),!0):L===13||L===9?w.itens.length?(V(w.indice),!0):(D(),!1):!1}let C=A=>{try{return!!A.readOnly}catch{return!1}};function p(A){let L=A;if(!L||!s()||C(L)){D();return}W(L);let T;try{T=S(L)}catch{T=null}let M=T?wr(T):null;if(!M){D();return}if(w.gatilho&&w.editor===L&&w.gatilho.marcador===M.marcador&&w.gatilho.consulta===M.consulta&&w.gatilho.inicio===M.inicio)return;let N=++w.seq;c(M.marcador,M.consulta).then(z=>{if(N===w.seq){if(!z.length&&(M.marcador==="@"||!M.consulta)){D();return}w.gatilho=M,w.editor=L,B(L,z),w.seq=N}})}let h={detectarGatilho:wr,buscar:c,provedores:b,instalarCK5:x,ck4Tecla:_,ck4AoDigitar:p,ck4Fechar:D},P=!1;return{api:h,iniciar:()=>{P||(P=!0,t.waitReady(3e4).then(()=>{if(t.versao!==5)return;let A=t.getInstance();x(A)||console.warn("[SEIPro] escrita interativa: CK5 sem plugin Mention")}).catch(()=>{}))}}}var Tr={id:"escrita-interativa",globais:e=>({SeiProEscritaInterativa:Sr(e).api}),iniciar:e=>Sr(e).iniciar()};var Zo="spro_editor_folha",Ir="seipro-folha-editor",vo="data-spro-folha-editor";function Ai(e){return`html:root, html:root body, html:root body.cke_editable.cke_editable.cke_editable, html:root body[contenteditable] { background-color: ${e} !important; background-image: none !important; }
`}function Ci(e){let o=`html[${vo}]`,t=`[${vo}]`,r=e?"#141619":"#f3f4f7",n=e?"#2a2d33":"#e3e6ee",i=e?"#202123":"#ffffff",s="rgba(20, 25, 50, .13)",u=`14px 0 24px -14px ${s}, -14px 0 24px -14px ${s}`,a=`0 14px 24px -14px ${s}`,d=`${o} .cke_contents[data-spro-folha]`;return`${o} #divEditores, ${o} .cke_inner, ${o} .cke { background-color: ${r} !important; }
${o} #divEditores { padding-bottom: 28px; }
${d} { max-width: 828px; margin: 0 auto; padding: 0 56px; background-color: ${i} !important; border: 0 solid ${n}; border-width: 0 1px; box-shadow: ${u}; clip-path: inset(0 -30px); }
${d}[data-spro-folha~="primeira"] { margin-top: 24px; padding-top: 40px; border-top-width: 1px; border-radius: 12px 12px 0 0; }
${d}[data-spro-folha~="ultima"] { padding-bottom: 40px; border-bottom-width: 1px; border-radius: 0 0 12px 12px; box-shadow: ${u}, ${a}; clip-path: inset(0 -30px -30px); }
${d}[data-spro-folha~="primeira"][data-spro-folha~="ultima"] { border-radius: 12px; }
@media (max-width: 1000px) { ${d} { padding-left: 20px; padding-right: 20px; } }
${o} .infra-editor__editor-completo { background-color: ${r} !important; }
${o} .infra-editor__editable-inner-container { box-sizing: border-box; width: min(940px, calc(100% - 24px)); margin: 28px auto; padding: 0; background-color: ${i} !important; border: 1px solid ${n}; border-radius: 12px; box-shadow: 0 1px 2px rgba(20, 25, 50, .08), 0 8px 28px rgba(20, 25, 50, .12); }
${o} .infra-editor__editable-inner-container > .ck-content { box-sizing: border-box; width: 100%; max-width: none; margin: 0 !important; padding: 12px 56px !important; background-color: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
${o} .infra-editor__editable-inner-container > .ck-content:first-child { padding-top: 40px !important; }
${o} .infra-editor__editable-inner-container > .ck-content:last-child { padding-bottom: 40px !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editor-completo { background-color: #141619 !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editable-inner-container { background-color: #202123 !important; border-color: #2a2d33; }
`}function _r(e,o){if(!e.head||(e.querySelector(`style[data-style="${Ir}"]`)?.remove(),!o))return;let t=e.createElement("style");t.setAttribute("data-style",Ir),t.textContent=o,e.head.append(t)}function Lr(e,o,t="#ffffff"){if(!e?.style)return;let r=e.getAttribute("data-spro-folha-bg");if(o)r===null&&e.setAttribute("data-spro-folha-bg",`${e.style.getPropertyValue("background-color")}|${e.style.getPropertyPriority("background-color")}`),e.style.setProperty("background-color",t,"important");else if(r!==null){let[n,i]=r.split("|");e.removeAttribute("data-spro-folha-bg"),e.style.removeProperty("background-color"),n&&e.style.setProperty("background-color",n,i||"")}}var Mr={id:"folha-papel",globais(e){let o=e.doc,t=()=>!!e.win.localStorage?.getItem(Zo),r=()=>!!e.win.localStorage?.getItem("darkModePro")||o.documentElement.getAttribute("data-spro-tema")==="escuro",n=!1;function i(a){for(let d of o.querySelectorAll("iframe.cke_wysiwyg_frame")){let l=d.contentDocument;if(!l?.head)continue;let m=r()?"#202123":"#ffffff";_r(l,a?Ai(m):null),Lr(l.documentElement,a,m),Lr(l.body,a,m)}}function s(a){let d=[...o.querySelectorAll(".cke_contents")];d.forEach((l,m)=>{if(!a){l.removeAttribute("data-spro-folha");return}let y=[m===0?"primeira":"",m===d.length-1?"ultima":""].filter(Boolean);l.setAttribute("data-spro-folha",y.join(" ")||"meio")})}function u(a){_r(o,a?Ci(r()):null),i(a),s(a),a?o.documentElement.setAttribute(vo,""):o.documentElement.removeAttribute(vo);for(let d of o.querySelectorAll(".getPaperViewButtom"))d.classList.toggle("cke_button_on",a),d.classList.toggle("cke_button_off",!a),d.setAttribute("aria-pressed",a?"true":"false")}return{aplicarFolhaEditorPro:u,getPaperViewButtom(a){let d=!t();d?e.win.localStorage.setItem(Zo,"1"):e.win.localStorage.removeItem(Zo),u(d)},initFolhaEditorPro(){let a=e.win.CKEDITOR;if(typeof a?.on=="function"&&!n){n=!0;let d=l=>l.on("contentDom",()=>t()&&i(!0));for(let l of Object.values(a.instances??{}))d(l);a.on("instanceReady",l=>d(l.editor))}u(t())}}}};function Si(e){if(!e)return 16;let o=Number.parseFloat(e.ownerDocument.defaultView?.getComputedStyle?.(e)?.fontSize??"");return Number.isNaN(o)?16:o}var Rr={id:"font-size",globais:e=>({changeFontSize(o,t){let r=e.adaptador.getInstance(o);if(!r)return;let n=e.adaptador.getSelectedHtml(r);if(!n||n.trim()===""){Y(e.doc,"Selecione um texto para alterar o tamanho da fonte");return}let i=Si(e.adaptador.getSelectionElement(r)),s=t==="up"?i+2:i-2;s>7&&s<70&&e.adaptador.withEdit(r,()=>{e.adaptador.versao===4?e.adaptador.applyStyle(r,{element:"span",attributes:{style:`font-size: ${s}px`}}):e.adaptador.insertHtml(r,`<span style="font-size: ${s}px">${n}</span>`)})}})};var xo=/^(p|span|a|div|section|font|strong|b|em|i|u|s|strike|sub|sup|br|hr|img|style|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|ul|ol|li|dl|dt|dd|blockquote|pre|code|h1|h2|h3|h4|h5|h6)$/,Pi=[{name:xo,attributes:!0},{name:xo,classes:!0},{name:xo,styles:!0}],io=e=>e.split("").join("[\\t\\n\\r]*"),Yo=new RegExp(`^[\\s\\x00-\\x20]*(${io("javascript")}|${io("vbscript")}|${io("livescript")}|${io("data")}[\\t\\n\\r\\s]*:[\\t\\n\\r\\s]*${io("text/html")})`,"i"),Ti=[{name:/[\s\S]+/,attributes:[{key:/^on/i,value:!0}]},{name:/[\s\S]+/,attributes:[{key:/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,value:Yo}]}];function Ke(e,o){console.log("%c[SEIPro/GHS]","color:#3f51b5;font-weight:bold;",e,o===void 0?"":o)}function so(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}var Ii=e=>!!(e?.model&&e.editing&&e.conversion),_i=e=>so(e,"EstiloEditing")?.estilos??{},Dr=(e,o)=>Object.hasOwn(e,o);function $r(e,o){let t=so(e,"GeneralHtmlSupport");if(typeof t?.getGhsAttributeNameForElement=="function")try{return t.getGhsAttributeNameForElement(o)}catch{}return`html${o.charAt(0).toUpperCase()}${o.slice(1)}Attributes`}function Li(e,o){let t=e?.getAttribute?.(o)?.classes;return t?Array.isArray(t)?[...t]:Object.keys(t):[]}function Mi(e,o,t){if(!o?.is?.("element"))return;let r=t.mapper.toViewElement(o);if(!r)return;let n=_i(e),i=o.getAttribute("estilo"),s=Li(o,$r(e,"p")),u=t.writer,a=[];try{a=Array.from(r.getClassNames())}catch{}for(let d of a)d!==i&&Dr(n,d)&&u.removeClass(d,r);for(let d of s)Dr(n,d)||u.addClass(d,r);i&&u.addClass(i,r)}function Ri(e){if(e.__seiProGhsConversor)return;e.__seiProGhsConversor=!0;let o=["attribute:estilo:paragraph",`attribute:${$r(e,"p")}:paragraph`];e.conversion.for("downcast").add(t=>{for(let r of o)t.on(r,(n,i,s)=>{try{Mi(e,i.item,s)}catch{}},{priority:"lowest"})})}function Di(e){try{return Array.from(e.model.markers).some(o=>/coment/i.test(o.name))}catch{return!1}}function Or(e){try{return e.model.document.selection.getFirstPosition()?.root?.rootName??null}catch{return null}}function Ni(e,o){try{let t=o?e.ui.getEditableElement(o):null;return!!t&&!t.classList.contains("ck-read-only")&&!t.classList.contains("infra-editor__readonly")}catch{return!1}}function qi(e){try{return e.model.document.getRootNames().find(t=>{let r=e.ui.getEditableElement(t);return!!r&&(r.classList.contains("infra-editor__secao-principal")||r.getAttribute("aria-label")==="Corpo do Texto")})??null}catch{return null}}function $i(e,o){try{let t=Ni(e,o)?o:qi(e);if(!t||Or(e)===t)return;let r=e.model.document.getRoot(t);r&&e.model.change(n=>n.setSelection(n.createPositionAt(r,0)))}catch{}}function Nr(e,o){let t=so(o,"Salvar"),r=t?!!t.isDirty:!1;try{e()}finally{if(t&&!r)try{t.resetDirty()}catch{}}}function Oi(e){try{return e.model.document.history.getOperations().some(o=>o.batch?.isUndoable)}catch{return!0}}function Hi(e,o){let t=e.getFullData({seiProInterno:!0}),r=o.INFRA_EDITOR_CONFIG?.initialData;return!r||typeof r!="object"||Oi(e)?t:Object.fromEntries(Object.keys(t).map(n=>[n,typeof r[n]=="string"?r[n]:t[n]]))}function zi(e,o,t){try{let r=t??e.adaptador.getSelectionParagraph(o);if(!r)return null;if(typeof r.is=="function"&&r.is("element"))return r;let n=r.jquery?r.get(0):r;if(n?.nodeType!==1)return null;let i=o.editing.view.domConverter.mapDomToView(n);return i?o.editing.mapper.toModelElement(i):null}catch{return null}}function Bi(e,o){try{return e.editing.mapper.toViewElement(o)?.name??null}catch{return null}}function qr(e){let o=i=>i??e.adaptador.getInstance();function t(i){let s=o(i);if(!Ii(s))return!1;if(s.__seiProGhsLiberado)return!0;let u=so(s,"DataFilter");if(!u)return Ke("DataFilter (GHS) ausente neste editor; nada a liberar"),!1;try{u.allowElement({name:xo,attributes:!0,classes:!0,styles:!0});for(let a of Pi)u.allowAttributes(a);if(typeof u.disallowAttributes=="function")for(let a of Ti)u.disallowAttributes(a)}catch(a){return Ke("falha ao liberar o GHS",a),!1}return s.__seiProGhsLiberado=!0,Ri(s),!0}function r(i){let s=o(i);if(!t(s)||typeof s.getFullData!="function")return!1;let u=!0,a=Or(s);return Nr(()=>{try{s.data.set(Hi(s,e.win)),$i(s,a)}catch(d){Ke("falha ao reprocessar o conteudo",d),u=!1}},s),u}function n(i,s,u){let a=o(i);if(!t(a))return!1;let d=so(a,"GeneralHtmlSupport"),l=zi(e,a,s),m=l?Bi(a,l):null;if(!d||!l||!m)return!1;try{return u(d,m,l),!0}catch(y){return Ke("falha ao aplicar no model",y),!1}}return{liberar:t,aplicarRegras:r,semSujar:(i,s)=>Nr(i,o(s)),estaLiberado:i=>!!o(i)?.__seiProGhsLiberado,addClasse:(i,s,u)=>n(u,i,(a,d,l)=>a.addModelHtmlClass(d,s,l)),removeClasse:(i,s,u)=>n(u,i,(a,d,l)=>a.removeModelHtmlClass(d,s,l)),setEstilos:(i,s,u)=>n(u,i,(a,d,l)=>a.setModelHtmlStyles(d,s,l)),setAtributos:(i,s,u)=>n(u,i,(a,d,l)=>a.setModelHtmlAttributes(d,s,l))}}var Hr={id:"ghs-unlock",globais:e=>({SeiProGhs:qr(e)}),iniciar(e){if(e.adaptador.versao!==5)return;let o=qr(e),t=e.adaptador.getInstance();if(!(!t||!o.liberar(t))){if(e.win.SEIPRO_GHS_AUTO===!1||Di(t)){Ke("regras liberadas (ativacao no pr\xF3ximo data.set)");return}o.aplicarRegras(t)&&Ke("classes, estilos e atributos liberados no editor")}}};var zr="\u{1F5A8}\uFE0F * CONFIGURA\xC7\xD5ES DE IMPRESS\xC3O",Fi="Configura\xE7\xF5es de impress\xE3o (r\xF3tulo recuperado pelo SEI Pro)",Br='style[data-style="seipro-imagebg-print"]',Fr="dialogPageImageBackground",Wr=[["landscape","Paisagem"],["portrait","Retrato"]],Kr=[["A5","A5"],["A4","A4"],["A3","A3"],["tabloid","Tabloid"],["letter","Letter"],["legal","Legal"]],Jr=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],Xr=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],Zr=["Helvetica","Arial","Arial Black","Calibri","Verdana","Tahoma","Trebuchet MS","Impact","Gill Sans","Times New Roman","Georgia","Palatino","Baskerville","Andal\xE9 Mono","Courier","Lucida","Monaco","Bradley Hand","Brush Script MT","Luminari","Comic Sans MS"],Yr=[["top center","Topo Centralizada \u2238"],["top right","Top Direito \u25F3"],["top left","Top Esquerdo \u25F0"],["bottom center","Inferior Centralizado \u2A66"],["bottom right","Inferior Direito \u25F2"],["bottom left","Inferior Esquerdo \u25F1"],["center center","Meio Direito \u27E5"],["center left","Meio Esquerdo \u27E4"]],en=[["cover","Capa (cover)"],["contain","Contida (contain)"]],on=[["no-repeat","Sem repeti\xE7\xE3o"],["repeat-x","Repeti\xE7\xE3o horizontal"],["repeat-y","Repeti\xE7\xE3o vertical"],["repeat","Repeti\xE7\xE3o vertical e horizontal"],["round","Comprimida ou estivada"],["space","Repeti\xE7\xE3o em corte"]],tn=[["background","Imagem de fundo"],["page_cover","Imagem como capa de livro"]],Ee={primeirapg:!1,cabecalho:"",rodape:"",visivel:!0,reducao:!0,layout:"portrait",papel:"A4",margem:"0cm",padding:"3cm 2cm 3cm 2cm",escala:"100",fonte:"Calibri",posicao:"top center",disposicao:"contain",utilizacao:"background",repeticao:"no-repeat"},jr={A5:[148,210],A4:[210,297],A3:[297,420],tabloid:[279,432],letter:[215.9,279.4],legal:[216,356]},ji={"A4 landscape":"21cm","A4 portrait":"29.7cm","letter landscape":"21.59cm","letter portrait":"27.94cm","legal landscape":"21.6cm","legal portrait":"35.6cm","tabloid landscape":"27.9cm","tabloid portrait":"43.2cm","A5 landscape":"14.8cm","A5 portrait":"21cm","A3 landscape":"29.7cm","A3 portrait":"42cm"},Qi=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut mi lacus. Nulla et metus finibus, pretium enim at, ultrices dui. Aliquam ut mauris convallis, eleifend orci quis, pulvinar augue. Aenean ultrices malesuada ante, non tempor sem placerat in. Nunc ultrices odio ut lorem gravida volutpat. Praesent sed arcu sollicitudin, molestie urna eget, consectetur nulla. Ut sed orci mollis, consequat tortor sed, congue leo.","Donec ac auctor libero, eu rutrum libero. Nunc sollicitudin felis tempor, convallis augue vitae, tincidunt elit. In quis volutpat erat. Phasellus feugiat purus porta libero vehicula sodales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Interdum et malesuada fames ac ante ipsum primis in faucibus.","Sed convallis ante leo, eu rhoncus nisi dignissim a. Nullam convallis magna sed magna consectetur, nec gravida velit suscipit. Donec sit amet mi ut massa dapibus imperdiet nec quis eros. Vestibulum fringilla mattis metus at lobortis."],Fe=e=>e.map(o=>o[0]),$e=(e,o,t)=>typeof e=="string"&&o.includes(e)?e:t;function rn(e){let o=Number(String(e??"").trim());return Number.isFinite(o)&&o>0&&o<=1e3?String(o):Ee.escala}function ot(e){let o=Ee,t=(n,i)=>typeof n=="boolean"?n:i,r=n=>typeof n=="string"?n:typeof n=="number"?String(n):"";return{primeirapg:t(e.primeirapg,o.primeirapg),cabecalho:r(e.cabecalho),rodape:r(e.rodape),visivel:t(e.visivel,o.visivel),reducao:t(e.reducao,o.reducao),layout:$e(e.layout,Fe(Wr),o.layout),papel:$e(e.papel,Fe(Kr),o.papel),margem:$e(e.margem,Fe(Jr),o.margem),padding:$e(e.padding,Fe(Xr),o.padding),escala:rn(e.escala),fonte:$e(e.fonte,Zr,o.fonte),posicao:$e(e.posicao,Fe(Yr),o.posicao),disposicao:$e(e.disposicao,Fe(en),o.disposicao),utilizacao:$e(e.utilizacao,Fe(tn),o.utilizacao),repeticao:$e(e.repeticao,Fe(on),o.repeticao)}}function Qr(e,o){let[t,r]=jr[e]??jr.A4;return o==="landscape"?[r,t]:[t,r]}function Ur(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").replace(/</g,"\\3c ")}function et(e){return/^(data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*[;,][^"'()<>\s\\]*|https?:\/\/[^"'()<>\s\\]+)$/i.test(e)}function Ui(e,o){let t=o.cabecalho===""?"":`body:before { display: block; position: fixed; text-align: center; content: "${Ur(o.cabecalho)}"; top: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,r=o.rodape===""?"":`body:after { display: block; position: fixed; text-align: center; content: "${Ur(o.rodape)}"; bottom: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,n="";if(o.utilizacao==="page_cover"){let i=ji[`${o.papel} ${o.layout}`];i&&(n=`padding-top: ${i} !important;`)}return`.imgBgAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; } html.dark-mode .imgBgAncora, html.dark-mode .imgBgAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; } body.cke_editable .imgBgAncora:after { content: " [delete isto para remover]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; } @media print {   @page${o.primeirapg?":first":""} { size: ${o.papel} ${o.layout}; margin: ${o.margem}; }`+(o.visivel?"":" }")+`   body p, body p * { font-size: ${o.escala}% !important; font-family: ${o.fonte} !important; }   .imgBgAncora { display: none; }   body { padding: ${o.padding}; ${n} background-position: ${o.posicao}; background-size: ${o.disposicao}; background-repeat: ${o.repeticao}; background-image: url("${e}"); }   ${t}   ${r}`+(o.visivel?" }":"")}function Vi(e){let o=[`Layout: ${e.layout==="portrait"?"Retrato":"Paisagem"}`,`Tamanho do Papel: ${e.papel}`,`Escala (%): ${e.escala}`,`Margens Externas: ${e.margem}`,`Margens Internas: ${e.padding}`,`Fonte: ${e.fonte}`,`Posi\xE7\xE3o da Imagem: ${e.posicao}`,`Disposi\xE7\xE3o da Imagem: ${e.disposicao}`,`Repeti\xE7\xE3o da Imagem: ${e.repeticao}`,`Utiliza\xE7\xE3o da Imagem: ${e.utilizacao==="page_cover"?"Imagem como capa de livro":"Imagem de fundo"}`];return e.cabecalho&&o.push(`Texto do Cabe\xE7alho: ${e.cabecalho}`),e.rodape&&o.push(`Texto do Rodap\xE9: ${e.rodape}`),o.push(`Vis\xEDvel apenas ao imprimir: ${e.visivel?"Sim":"N\xE3o"}`),o.push(`Aplicar apenas na primeira p\xE1gina: ${e.primeirapg?"Sim":"N\xE3o"}`),o.push(`Reduzir qualidade da imagem: ${e.reducao?"Sim":"N\xE3o"}`),o.join(`
`)}function Vr(e){let o=r=>e.getAttribute(`data-${r}`)??void 0,t=r=>{let n=o(r);return n===void 0?void 0:n==="true"};return ot({primeirapg:t("primeirapg"),cabecalho:o("cabecalho"),rodape:o("rodape"),visivel:t("visivel"),reducao:t("reducao"),layout:o("layout"),papel:o("papel"),margem:o("margem"),padding:o("padding"),escala:o("escala"),fonte:o("fonte"),posicao:o("posicao"),disposicao:o("disposicao"),utilizacao:o("utilizacao"),repeticao:o("repeticao")})}function Gr(e){if(!e?.querySelector||e.querySelector(".imgBgAncora")||!e.querySelector("style"))return!1;let o=e.cloneNode(!0);for(let t of Array.from(o.querySelectorAll("style")))t.remove();return(o.textContent??"").replace(/[\s\u00a0]/g,"")===""}var tt={id:"image-background",globais(e){let o=e.adaptador,t=e.win,r=_=>Y(e.doc,_),n=null,i=_=>_??e.doc.querySelector(`#${Fr}`)??e.doc,s=(_,C)=>_.querySelector(`#${C}`),u=(_,C)=>s(_,C)?.value??"",a=(_,C,p)=>{let h=s(_,C);h&&(h.value=p)},d=(_,C)=>{let p=s(_,C);return!!p&&(typeof p.checked=="boolean"?p.checked:p.hasAttribute("checked"))},l=(_,C,p)=>{let h=s(_,C);h&&(h.checked=p,p?h.setAttribute("checked",""):h.removeAttribute("checked"))};function m(_,C,p){return g("select",{id:_,class:_},...C.map(([h,P])=>g("option",{value:h,selected:h===p},P)))}function y(){let[_,C]=Qr(Ee.papel,Ee.layout),p=[];return Qi.forEach((h,P)=>{P>0&&p.push(g("br")),p.push(h)}),g("div",{class:"spro-pagina-previa"},g("div",{class:"spro-previa papel"},g("div",{id:"boxBgPreview",style:`text-align:left;width:${_}px;height:${C}px;margin:18px auto;background:#fff;border:1px solid rgb(204,204,204);border-radius:5px;box-shadow:rgb(219,219,219) 0px 6px 5px -5px;overflow:hidden;font-size:100%;`},g("div",{id:"imgBgPreview",style:"padding:30px 20px;"},g("p",{style:"font-family:Calibri;color:rgb(119,119,119);font-size:100%;white-space:pre-line;"},...p)))))}function v(_){let C=s(_,"boxBgPreview"),p=s(_,"imgBgPreview");if(!C||!p)return;let[h,P]=Qr(u(_,"tipoPapel"),u(_,"tipoLayout"));C.style.setProperty("width",`${h}px`),C.style.setProperty("height",`${P}px`);let I=C.querySelector("p");I&&(I.style.setProperty("font-size",`${rn(u(_,"tipoEscala"))}%`),I.style.setProperty("font-family",u(_,"tipoFonte")),I.style.setProperty("visibility",u(_,"tipoUtilizacao")==="page_cover"?"hidden":"visible")),p.style.setProperty("background-position",u(_,"tipoPosicao")),p.style.setProperty("background-size",u(_,"tipoDisposicao")),p.style.setProperty("background-repeat",u(_,"tipoRepeticao"));let A=L=>L==="3cm 2cm 3cm 2cm"?"30px 20px":L==="1cm 1cm 1cm 1cm"?"10px":"0";p.style.setProperty("padding",A(u(_,"tipoPadding"))),p.style.setProperty("margin",A(u(_,"tipoMargem")))}function b(_,C){let p=i(_),h=s(p,"imgBgPreview");E(p,C,!1,P=>{h&&et(P)&&h.style.setProperty("background-image",`url("${P}")`)})}function c(_,C){try{if(C){let h=C.querySelector("style");if(h||(h=C.closest("p")?.querySelector("style")??null),h)return h.textContent??""}let p=o.findInBody(_,Br)[0];if(p)return p.textContent??""}catch{}return""}function f(_){return o.findInBody(_,".imgBgAncora")[0]}function k(_,C){let p=C??n??o.getInstance(),h=i(_),P=s(h,"imgBgPreview");if(!p)return P?.style.setProperty("background-image","none"),!1;let I=f(p),A=I?Vr(I):null,L=c(p,I).match(/\((.*?)\)/),T=L?.[1]?L[1].replace(/('|")/g,""):"";return T&&et(T)?(P?.style.setProperty("background-image",`url("${T}")`),A&&(P?.style.setProperty("background-position",A.posicao),P?.style.setProperty("background-size",A.disposicao),P?.style.setProperty("background-repeat",A.repeticao)),T):(P?.style.setProperty("background-image","none"),!1)}function x(_,C){let p=C??n??o.getInstance(),h=i(_),P=p?f(p):void 0,I=P?Vr(P):Ee,A=s(h,"fileInputImportImage");A&&(A.value=""),a(h,"tipoLayout",I.layout),a(h,"tipoPapel",I.papel),a(h,"tipoEscala",I.escala),a(h,"tipoMargem",I.margem),a(h,"tipoPadding",I.padding),a(h,"tipoFonte",I.fonte),a(h,"tipoPosicao",I.posicao),a(h,"tipoDisposicao",I.disposicao),a(h,"textoCabecalho",I.cabecalho),a(h,"textoRodape",I.rodape),l(h,"visibleOnPrint",I.visivel),l(h,"onlyFirst",I.primeirapg),l(h,"reduceQualityImg",I.reducao),a(h,"tipoRepeticao",I.repeticao),a(h,"tipoUtilizacao",I.utilizacao),v(h),p&&k(h,p),b(h,p)}function w(_){return ot({primeirapg:d(_,"onlyFirst"),cabecalho:u(_,"textoCabecalho"),rodape:u(_,"textoRodape"),visivel:d(_,"visibleOnPrint"),reducao:d(_,"reduceQualityImg"),layout:u(_,"tipoLayout"),papel:u(_,"tipoPapel"),margem:u(_,"tipoMargem"),padding:u(_,"tipoPadding"),escala:u(_,"tipoEscala"),fonte:u(_,"tipoFonte"),posicao:u(_,"tipoPosicao"),disposicao:u(_,"tipoDisposicao"),utilizacao:u(_,"tipoUtilizacao"),repeticao:u(_,"tipoRepeticao")})}function E(_,C,p=!1,h){let P=C??n??o.getInstance(),I=i(_),A=P?k(I,P):!1,L=s(I,"fileInputImportImage")?.files?.[0],T=w(I);return L?L.type&&!/^image\//i.test(L.type)?(r("Escolha um arquivo de imagem."),!1):(S(L,T,h||void 0),!0):p&&A?($(A,T,P),!0):!p&&A&&typeof h=="function"?(h(A,T),!0):!1}function S(_,C,p){let h=new t.FileReader;h.onload=()=>{let P=String(h.result??"");if(!/^data:image\//i.test(P)){r("Escolha um arquivo de imagem.");return}if(Number(t.qualidadeImagens??0)>0&&C.reducao&&typeof t.qualityImages=="function"){let A=e.doc.createElement("img");A.className="img-base64",A.onload=()=>{try{t.qualityImages?.(A,A)}catch{}let L=0,T=()=>{L+=1;let M=A.getAttribute("src")??P;M!==P||L>=50?p?.(M,C):setTimeout(T,60)};setTimeout(T,60)},A.src=P}else setTimeout(()=>p?.(P,C),10)},h.onerror=()=>r("N\xE3o foi poss\xEDvel ler a imagem."),h.readAsDataURL(_)}function D(_){let C=e.win.DOMParser??globalThis.DOMParser;return new C().parseFromString(`<!doctype html><html><body>${_}</body></html>`,"text/html")}function H(_,C,p){let h=_.createElement("p");h.setAttribute("class","Tabela_Texto_Alinhado_Esquerda");let P=_.createElement("span");P.setAttribute("class","imgBgAncora"),P.setAttribute("title",Vi(p));let I=[["cabecalho",p.cabecalho],["rodape",p.rodape],["primeirapg",String(p.primeirapg)],["visivel",String(p.visivel)],["reducao",String(p.reducao)],["layout",p.layout],["papel",p.papel],["margem",p.margem],["padding",p.padding],["escala",p.escala],["fonte",p.fonte],["posicao",p.posicao],["disposicao",p.disposicao],["utilizacao",p.utilizacao],["repeticao",p.repeticao]];for(let[L,T]of I)P.setAttribute(`data-${L}`,T);P.append(_.createTextNode(zr));let A=_.createElement("style");return A.setAttribute("data-style","seipro-imagebg-print"),A.setAttribute("type","text/css"),A.append(_.createTextNode(Ui(C,p))),h.append(P,A),h}function O(_){let C=f(_);if(!C)return;let p=[0,1,0,1];C.style.setProperty("transition","opacity .1s"),p.forEach((h,P)=>{setTimeout(()=>{C.style.setProperty("opacity",String(h)),P===p.length-1&&(C.style.removeProperty("opacity"),C.style.removeProperty("transition"))},P*100)});try{C.scrollIntoView?.()}catch{}}function $(_,C,p){let h=p??n??o.getInstance();if(!h)return;if(!et(_)){r("Imagem de fundo inv\xE1lida: use uma imagem do computador (PNG, JPG ou SVG).");return}if(o.somenteLeitura(h)){o.recusarEscrita();return}let P=ot(C);o.focus(h),o.saveSnapshot(h),o.transformBodyHtml(h,I=>{let A=D(I),L=A.body,T=L.querySelector(".imgBgAncora");T&&(T.closest("p")??T).remove();for(let M of Array.from(L.querySelectorAll(Br)))(M.closest("p")??M).remove();return L.prepend(H(A,_,P)),L.innerHTML}),o.saveSnapshot(h),t.enableButtonSavePro?.(),setTimeout(()=>O(h),0)}function B(_){return o.findInBody(_,"style").some(C=>Gr(C.closest("p")))}function G(_){let C=_??o.getInstance();if(!C||!B(C))return!1;let p=()=>{o.transformBodyHtml(C,h=>{let P=D(h);for(let I of Array.from(P.body.querySelectorAll("p > style"))){let A=I.parentElement;if(!A||!Gr(A))continue;let L=P.createElement("span");L.setAttribute("class","imgBgAncora"),L.setAttribute("title",Fi),L.append(P.createTextNode(zr)),A.prepend(L)}return P.body.innerHTML})};return t.SeiProGhs?.semSujar?t.SeiProGhs.semSujar(p,C):p(),!0}function V(_){let C=_??n??o.getInstance();if(!C)return;n=C;let p=g("input",{type:"file",id:"fileInputImportImage",accept:"image/*"}),h=g("input",{type:"number",step:"10",id:"tipoEscala",class:"tipoEscala",value:Ee.escala}),P=g("input",{type:"text",id:"textoCabecalho",class:"textoCabecalho",value:""}),I=g("input",{type:"text",id:"textoRodape",class:"textoRodape",value:""}),A=Zr.map(Q=>[Q,Q]),L=Re("Restaurar padr\xF5es",()=>x(N,C),{id:"resetImgBgLink"}),T=g("button",{type:"button",id:"okImgBg",class:"spro-botao primario",onclick:()=>{if(o.somenteLeitura(C)){o.recusarEscrita();return}if(!E(N,C,!0,(X,oe)=>$(X,oe,C))){s(N,"fileInputImportImage")?.files?.[0]||r("Selecione uma imagem para usar como fundo da p\xE1gina.");return}z.fechar()}},"OK"),M=re(j("Importar imagem (PNG, JPG ou SVG)",{para:"fileInputImportImage"},p),le("tres",j("Layout",{para:"tipoLayout"},m("tipoLayout",Wr,Ee.layout)),j("Tamanho do Papel",{para:"tipoPapel"},m("tipoPapel",Kr,Ee.papel)),j("Escala (%)",{para:"tipoEscala"},to(h,"%"))),le("tres",j("Margens Externas",{para:"tipoMargem"},m("tipoMargem",Jr,Ee.margem)),j("Margens Internas",{para:"tipoPadding"},m("tipoPadding",Xr,Ee.padding)),j("Fonte",{para:"tipoFonte"},m("tipoFonte",A,Ee.fonte))),le("tres",j("Posi\xE7\xE3o da Imagem",{para:"tipoPosicao"},m("tipoPosicao",Yr,Ee.posicao)),j("Disposi\xE7\xE3o da Imagem",{para:"tipoDisposicao"},m("tipoDisposicao",en,Ee.disposicao)),j("Repeti\xE7\xE3o da Imagem",{para:"tipoRepeticao"},m("tipoRepeticao",on,Ee.repeticao))),le("tres",j("Utiliza\xE7\xE3o da Imagem",{para:"tipoUtilizacao"},m("tipoUtilizacao",tn,Ee.utilizacao)),j("Texto do Cabe\xE7alho",{para:"textoCabecalho"},P),j("Texto do Rodap\xE9",{para:"textoRodape"},I)),g("div",{class:"spro-checklist"},ge({id:"visibleOnPrint",class:"visibleOnPrint",checked:!0},"Vis\xEDvel apenas ao imprimir"),ge({id:"onlyFirst",class:"onlyFirst"},"Aplicar apenas na primeira p\xE1gina"),ge({id:"reduceQualityImg",class:"reduceQualityImg",checked:!0},"Reduzir qualidade da imagem")),g("div",{class:"spro-dialogo-rodape"},L,T)),N=g("div",{id:Fr,class:"spro-lateral-imgbg"},M,y());for(let Q of Array.from(N.querySelectorAll("input, select")))Q.addEventListener("change",()=>{v(N),b(N,C)});h.addEventListener("input",()=>v(N));let z=te(e.doc,{titulo:"Adicionar Imagem de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",largura:960,conteudo:N});x(N,C)}function W(_){t.setParamEditor?.(_);let C=o.getInstance(_);if(!C){typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Aten\xE7\xE3o","exclamation-circle","Editor n\xE3o encontrado."):r("Editor n\xE3o encontrado.");return}n=C,V(C)}return{pageImageBackground:W,getDialogPageImageBackground:()=>{},openDialogPageImageBackground:V,getImagemBgOnEditor:k,resetOptionsImgBg:x,getPreviewImagePageBackground:b,getImagePageBackground:E,loadImagePageBackground:S,templateImagePageBackground:$,normalizeImgBgAncora:G}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.win,t=tt.globais(e),r=15,n=()=>{let i=e.adaptador.getInstance();if(i&&o.SeiProGhs?.estaLiberado?.(i)){t.normalizeImgBgAncora(i);return}r-=1,r>0&&setTimeout(n,200)};n()}};function nn(e){return{onclick:e,onkeydown:o=>{let t=o.key;t!=="Enter"&&t!==" "||(o.preventDefault(),e(o))}}}function yo(e,o){return new Promise((t,r)=>{let n=new e.Image;n.crossOrigin="anonymous",n.onload=()=>{try{let i=e.document.createElement("canvas");i.width=n.width,i.height=n.height,i.getContext("2d")?.drawImage(n,0,0),t(i.toDataURL("image/png"))}catch(i){r(i)}},n.onerror=()=>r(new Error("imagem nao carregou")),n.src=o})}function ve(e){try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}}function rt(e){let o=Number.parseInt(String(e??""),10);return Number.isNaN(o)?60:Math.min(100,Math.max(1,o))}var an={id:"image-quality",globais(e){let o=e.adaptador,t=e.win;function r(n){let i=o.getInstance(n);if(!i)return;let s=ro({id:"batchImgQualityRange",min:1,max:100,step:1,value:rt(t.qualidadeImagens)});s.addEventListener("input",()=>Qe(a,"batchImgQualityRange",`${s.value}%`));let u=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let l=Number(s.value);o.withEdit(i,()=>{for(let m of o.findInBody(i,"img"))t.qualityImages?.(m,m,l*.01)}),d.fechar()}},"Aplicar"),a=re(j("Qualidade da imagem",{para:"batchImgQualityRange",valor:`${s.value}%`},s),ce("Qualidade menor deixa o arquivo mais leve, com mais perda de nitidez. Vale para todas as imagens do documento."),g("div",{class:"spro-dialogo-rodape"},u)),d=te(e.doc,{titulo:"Reduzir qualidade das imagens",largura:460,conteudo:a})}return{openDialogBatchImgQuality:r,getDialogBatchImgQuality:()=>{}}}};var Gi="Escolha um arquivo de imagem.",Wi="Escolha uma imagem ou informe a URL.",Ki="Informe uma URL de imagem v\xE1lida (http ou https).",Ji="N\xE3o foi poss\xEDvel converter a imagem da URL em base64 (o servidor da imagem n\xE3o permite a c\xF3pia). Baixe a imagem e envie o arquivo.",Xi="Na imagem centralizada (em bloco) o SEI 5 guarda s\xF3 o tamanho e o texto alternativo. Para margens, borda, filtro e alinhamento, escolha antes \u201CTexto ao redor\u201D na barra da imagem.";function Zi(e){return e>1099511627776?`${Math.round(e/1099511627776*100)/100} Tb`:e>1073741824?`${Math.round(e/1073741824*100)/100} Gb`:e>1048576?`${Math.round(e/1048576*100)/100} Mb`:`${Math.round(e/1024*100)/100} Kb`}function Yi(e){let o=e.replace(/\s+/g,"");if(!/^[A-Za-z0-9+/]*={0,2}$/.test(o))return null;let t=o.endsWith("==")?2:o.endsWith("=")?1:0;return Math.floor(o.length*3/4)-t}function es(e){let o=new Map;for(let t of(e.getAttribute("style")??"").split(";")){let r=t.indexOf(":");if(r<0)continue;let n=t.slice(0,r).trim().toLowerCase();n&&o.set(n,t.slice(r+1).trim())}return o}function sn(e,o,t){let r=`<img src="${ne(e)}"`;for(let[n,i]of Object.entries(o)){if(i===""){n==="alt"&&(r+=' alt=""');continue}r+=` ${n}="${ne(i)}"`}return t&&(r+=` style="${ne(t)}"`),`${r}>`}var os=[{k:"width",attr:"width",css:"width:#;",minimo:1},{k:"height",attr:"height",css:"height:#;",minimo:1},{k:"maxwidth",attr:"maxwidth",css:"max-width:#;object-fit: contain;",minimo:1},{k:"maxheight",attr:"maxheight",css:"max-height:#;object-fit: contain;",minimo:1},{k:"vmargin",attr:"vspace",css:"margin-top:#;margin-bottom:#;",minimo:0},{k:"hmargin",attr:"hspace",css:"margin-left:#;margin-right:#;",minimo:0},{k:"align",attr:"align",css:""},{k:"filter",attr:"filter",css:""},{k:"border",attr:"border",css:"border:# solid black;",minimo:0}],ln={grayscale:"filter:grayscale(1);",blur:"filter:blur(3px);",shadow:"filter:drop-shadow(2px 4px 6px black);",invert:"filter:invert(1);",sepia:"filter:sepia(1);"},ts=[["none","N\xE3o definido"],["top","Superior"],["bottom","Inferior"],["left","Esquerda"],["right","Direita"]],rs=[["none","N\xE3o definido"],["grayscale","Escala de Cinza"],["blur","Borrado"],["shadow","Caixa Sombreada"],["invert","Cores Invertidas"],["sepia","Envelhecido"]],ns=e=>e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1,cn={id:"image-base64",globais(e){let o=e.adaptador,t=e.win,r=p=>Y(e.doc,p),n=p=>{let h=Number.parseFloat(String(t.qualidadeImagens));return Number.isNaN(h)?p:h},i=()=>{let p=e.win.Image;return p?new p:e.doc.createElement("img")},s=p=>(e.imagemParaDataUri??(h=>yo(e.win,h)))(p),u=(p,h)=>p.querySelector(`#${h}`),a=(p,h)=>u(p,h)?.value??"",d=(p,h,P)=>{let I=u(p,h);I&&(I.value=P)},l=(p,h,P)=>{if(typeof P!="string"||P==="")return;let I=u(p,h);I&&(I.tagName==="SELECT"&&![...I.querySelectorAll("option")].some(A=>A.getAttribute("value")===P)||(I.value=P))},m=(p,h)=>{let P=p.querySelector("#b64_loading");P&&(P.textContent=h)};function y(p){let h=L=>a(p,L),P=L=>{let T=Number.parseInt(L,10);return Number.isNaN(T)?0:T},[I,A]=[h("b64_width"),h("b64_height")];return{w:P(I),h:P(A),uw:I.includes("%")?"%":"px",uh:A.includes("%")?"%":"px"}}function v(p,h,P){let I=y(p),A="px";P==="width"?(I.uw==="%"&&(A="%"),I.h=Math.round(I.w/h.imgScal)):(I.uh==="%"&&(A="%"),I.w=Math.round(I.h*h.imgScal)),d(p,"b64_width",A==="%"?`${I.w}%`:String(I.w)),d(p,"b64_height",A==="%"?`${I.h}%`:String(I.h))}function b(p,h){let P=a(p,h),I=Number.parseInt(P,10);d(p,h,`${Number.isNaN(I)?0:I}${P.includes("%")?"%":""}`)}function c(p,h,P){if(typeof P!="string"||!P){m(p,"");return}let I=p.querySelector("#b64_preview"),A=i();m(p,"Carregando..."),A.onload=()=>{m(p,"");let L=A.naturalWidth||A.width||0,T=A.naturalHeight||A.height||0,M=!a(p,"b64_width"),N=!a(p,"b64_height");M&&(d(p,"b64_width",String(L)),h.autoW=String(L)),N&&(d(p,"b64_height",String(T)),h.autoH=String(T)),M&&N&&L>0&&T>0&&(h.imgScal=L/T),A.classList.add("previewImage"),A.setAttribute("alt",""),A.getAttribute("data-width")||A.setAttribute("data-width",String(L)),A.getAttribute("data-height")||A.setAttribute("data-height",String(T)),I?.append(A)},A.onerror=()=>m(p,""),A.onabort=()=>m(p,""),A.src=P,/^data:/i.test(P)||s(P).then(L=>{A.setAttribute("src",L)},()=>{})}function f(p,h,P){if(!P?.length)return;m(p,"Carregando...");let I=e.win.FileReader,A=!1,L=!1;for(let T of Array.from(P)){if(T?.type&&!/image.*/.test(T.type)){L=!0;continue}if(!I)continue;A=!0;let M=new I;M.onload=()=>{m(p,""),c(p,h,String(M.result??""))},M.onerror=()=>m(p,""),M.onabort=()=>m(p,"");try{M.readAsDataURL(T)}catch{m(p,"")}}A||(m(p,""),L&&r(Gi))}function k(p){let h=o.getSelectionElement(p);return h?.tagName&&h.tagName.toLowerCase()==="img"?h:h?.querySelector?.("img")??null}function x(p,h,P){let I=P.getAttribute("src"),A=P;if(typeof I=="string"&&I.startsWith("data:")){let N=Yi(I.slice(I.indexOf(",")+1)),z=p.querySelector("#b64_imglength");N!==null&&z&&(z.textContent=`Tamanho da imagem: ${Zi(N)}`)}let L=P.getAttribute("width"),T=P.getAttribute("height");if((L===null||T===null)&&A.naturalWidth&&(L=String(A.width||A.naturalWidth),T=String(A.height||A.naturalHeight||"")),L!==null&&T!==null){d(p,"b64_width",L),d(p,"b64_height",T);let N=Number.parseInt(L,10),z=Number.parseInt(T,10);h.imgScal=!Number.isNaN(N)&&!Number.isNaN(z)&&z>0&&N>0?N/z:1}typeof I=="string"&&(I.startsWith("data:")?c(p,h,I):(d(p,"b64_url",I),h.ultimaUrl=I)),l(p,"b64_alt",P.getAttribute("alt")),l(p,"b64_hmargin",P.getAttribute("hspace")),l(p,"b64_vmargin",P.getAttribute("vspace")),l(p,"b64_border",P.getAttribute("border")),l(p,"b64_maxwidth",P.getAttribute("maxwidth")),l(p,"b64_maxheight",P.getAttribute("maxheight")),l(p,"b64_filter",P.getAttribute("filter"));let M=P.getAttribute("quality");if(typeof M=="string"&&M!==""){let N=Math.round(Number.parseFloat(M)*100);Number.isNaN(N)||d(p,"b64_quality",String(N))}switch(P.getAttribute("align")){case"top":case"text-top":d(p,"b64_align","top");break;case"baseline":case"bottom":case"text-bottom":d(p,"b64_align","bottom");break;case"left":d(p,"b64_align","left");break;case"right":d(p,"b64_align","right");break}}function w(p,h){let I=h.closest?.(".ck-widget")?.parentElement;if(I?.tagName!=="SPAN"||!I.getAttribute("style"))return;let A=es(I),L=ie=>{let Z=Number.parseInt(ie??"",10);return Number.isNaN(Z)?"":String(Z)},T=A.get("border"),[M,N]=T?T.split(/\s+/):[A.get("border-top-width"),A.get("border-top-style")];N&&N!=="none"&&l(p,"b64_border",L(M)),l(p,"b64_hmargin",L(A.get("margin-left"))),l(p,"b64_vmargin",L(A.get("margin-top"))),l(p,"b64_maxwidth",L(A.get("max-width"))),l(p,"b64_maxheight",L(A.get("max-height")));let z=A.get("filter")??"",Q=/invert/.test(z)?"invert":/grayscale/.test(z)?"grayscale":/blur/.test(z)?"blur":/drop-shadow/.test(z)?"shadow":/sepia/.test(z)?"sepia":"";l(p,"b64_filter",Q);let X=A.get("float"),oe=A.get("vertical-align");l(p,"b64_align",X==="left"||X==="right"?X:oe==="top"||oe==="bottom"?oe:"")}function E(p,h,P,I){let A=P.getAttribute("src");if(typeof A!="string"||A==="")return null;let L=P.getAttribute("data-width"),T=P.getAttribute("data-height"),M={src:A,attrs:{alt:a(p,"b64_alt").trim()},css:[]},N=!1,z=!1;for(let{k:ie,attr:Z,css:ue,minimo:de}of os){let ae=a(p,`b64_${ie}`),R=ae,q=ae,F=ae,K=ue;if(ie==="align"?ae==="top"||ae==="bottom"?K="vertical-align:#;":ae==="left"||ae==="right"?K="float:#;":R=null:ie==="filter"&&(ln[ae]?K=ln[ae]:R=null),de!==void 0){let J=Number.parseInt(ae,10);Number.isNaN(J)||J<de?R=null:ae.includes("%")?(q=`${J}%`,F=`${J}%`):(q=String(J),F=`${J}px`)}R!==null&&(ie==="width"&&L&&!I&&ae===h.autoW?M.attrs.width=L:ie==="height"&&T&&!I&&ae===h.autoH?M.attrs.height=T:(M.attrs[Z]=q,M.css.push(K.replace(/#/g,F)),ie==="maxwidth"&&(N=!0),ie==="maxheight"&&(z=!0)))}N&&delete M.attrs.height,z&&delete M.attrs.width;let Q=n(60),X=a(p,"b64_quality").trim(),oe=X!==""?Number.parseInt(X,10)*.01:Q*.01;return Number.isNaN(oe)&&(oe=Q*.01),oe=Math.round(Math.min(1,Math.max(0,oe))*100)/100,Q>0&&(M.attrs.quality=String(oe)),M}function S(p,h){let P=p.attrs.width,I=P?`width:${/%$/.test(P)?P:`${Number.parseInt(P,10)}px`};`:"",A=sn(p.src,{alt:p.attrs.alt??""},I),L=p.css.filter(T=>!/^(width|height):/.test(T)&&!/^(border|margin)[^:]*:0(px|%)?[ ;]/.test(T)).map(T=>T.replace(/object-fit:\s*contain;?/g,"")).filter(T=>T);return!h||!L.length?{html:A,estilos:L}:(L.some(T=>/^(margin|border)/.test(T))&&L.unshift("display:inline-block;"),{html:`<span style="${ne(L.join(""))}">${A}</span>`,estilos:L})}function D(p,h){return new Promise(P=>{if(!/^data:image\/(png|jpe?g|webp|bmp)/i.test(p)||!(h>0&&h<1))return P(p);let I=i();I.onload=()=>{try{let A=e.doc.createElement("canvas");A.width=I.naturalWidth,A.height=I.naturalHeight;let L=A.getContext("2d");if(!L)return P(p);L.fillStyle="#fff",L.fillRect(0,0,A.width,A.height),L.drawImage(I,0,0);let T=A.toDataURL("image/jpeg",h);P(T.length<p.length?T:p)}catch{P(p)}},I.onerror=()=>P(p),I.onabort=()=>P(p),I.src=p})}function H(p,h){try{let P=h.closest?.(".ck-widget"),I=P?p.editing.view.domConverter.mapDomToView(P):null;return I?p.editing.mapper.toModelElement(I):null}catch{return null}}function O(p,h,P){try{let I=H(p,h);if(!I||!/^image/.test(I.name))return!1;let A=I.name==="imageBlock"?"$root":"$block",L=p.data.toModel(p.data.processor.toView(P),A),T=null,M=z=>{if(!(T||!z.is?.("element"))){if(/^image/.test(z.name)){T=z;return}for(let Q of z.getChildren())M(Q)}};for(let z of L.getChildren())M(z);let N=T;return N?(p.model.change(z=>{if(N.name!==I.name){p.model.insertContent(L,p.model.createRangeOn(I));return}let Q=new Set;for(let[X]of N.getAttributes())Q.add(X);for(let X of Array.from(I.getAttributeKeys()))Q.has(X)||z.removeAttribute(X,I);for(let[X,oe]of N.getAttributes())z.setAttribute(X,oe,I)}),!0):!1}catch(I){return console.warn("[SEIPro] Formatar imagem (SEI 5):",I instanceof Error?I.message:I),!1}}async function $(p,h,P){let I=p,L=(P?H(I,P):null)?.name==="imageBlock",M=!P||P.getAttribute("src")!==h.src?Number.parseFloat(h.attrs.quality??""):Number.NaN;h.src=await D(h.src,M);let N=S(h,!L);if(P&&O(I,P,N.html)){L&&N.estilos.length&&r(Xi);return}o.withEdit(p,()=>o.insertHtml(p,N.html))}function B(p,h,P){o.withEdit(p,()=>{if(P&&typeof P.setAttribute=="function"){P.setAttribute("src",h.src);for(let[A,L]of Object.entries(h.attrs))L!==""&&P.setAttribute(A,L);h.css.length&&P.setAttribute("style",h.css.join(""))}else o.insertElement(p,sn(h.src,h.attrs,h.css.join("")))});let I=n(0);I>0&&typeof t.qualityImages=="function"&&setTimeout(()=>{try{for(let A of o.findInBody(p,"img")){if(A.getAttribute("data-cke-quality-applied"))continue;let L=A.getAttribute("quality");t.qualityImages?.(A,A,L?Number.parseFloat(L):I*.01),A.setAttribute("data-cke-quality-applied","1")}}catch{}},0)}async function G(p,h,P){o.versao===5&&"model"in p?await $(p,h,P):B(p,h,P)}async function V(p,h,P,I){if(o.somenteLeitura(P))return o.recusarEscrita(),!1;let A=[...p.querySelectorAll("#b64_preview img.previewImage")];if(!A.length){let T=a(p,"b64_url").trim();if(!T)return r(Wi),!1;if(!ve(T)&&!/^data:image\//i.test(T))return r(Ki),!1;let M=e.doc.createElement("img");M.setAttribute("src",T);let N=E(p,h,M,I);return N&&await G(P,N,I),!0}let L=!1;for(let T of A){if(ve(T.getAttribute("src")??""))continue;let M=E(p,h,T,I);M&&(await G(P,M,I),L=!0)}return L?!0:(r(Ji),!1)}let W=(p,h={})=>g("input",{type:"text",id:p,autocomplete:"off",...h}),_=(p,h)=>g("select",{id:p},...h.map(([P,I])=>g("option",{value:P},I)));function C(p,h){let I=p!==null&&typeof p=="object"&&("model"in p||"insertElement"in p||"getSelection"in p)?p:o.getInstance(p??null);if(!I)return;let A=typeof e.win.FileReader<"u",T=(h&&h.nodeType===1?h:null)??k(I),M={imgScal:1,lock:!0,autoW:"",autoH:"",ultimaUrl:""},N=W("b64_url",{spellcheck:"false",placeholder:"https://\u2026"}),z=A?ge({id:"b64_urlcheckbox"},"URL da Imagem:"):null,Q=[],X=null,oe=null;if(A){oe=g("input",{type:"file",id:"b64_file",accept:"image/*",multiple:!0,style:"display:none;"});let U=oe;X=g("div",{id:"b64_dropzone",class:"spro-zona dropFilePro",role:"button",tabindex:"0",...nn(ee=>{ee.target?.getAttribute?.("id")!=="b64_file"&&typeof U.click=="function"&&U.click()})},g("span",{},"Arraste arquivos para c\xE1 ou clique para selecionar"),oe),Q.push(j(null,{},ge({id:"b64_filecheckbox",checked:"checked"},"Navegar neste computador:"),X)),Q.push(j(null,{para:"b64_url"},z,N))}else Q.push(j("URL da Imagem:",{para:"b64_url"},N));let ie=re(...Q,g("div",{id:"b64_loading",class:"spro-dica",role:"status","aria-live":"polite"}),g("div",{id:"b64_preview",class:"spro-previa lista dropFilePro","data-vazio":"Nenhuma imagem selecionada"}));ie.id="b64TabSource";let Z=W("b64_width"),ue=W("b64_height"),de=g("input",{type:"number",id:"b64_quality",min:"1",max:"100",value:String(rt(t.qualidadeImagens))}),ae=re(j("Texto Alternativo",{para:"b64_alt",largo:!0},W("b64_alt")),le("tres",j("Largura",{para:"b64_width"},Z),j("Altura",{para:"b64_height"},ue),j(null,{},ge({id:"b64_lock",checked:"checked"},"Travar Propor\xE7\xF5es"))),le("tres",j("Margem Vertical",{para:"b64_vmargin"},W("b64_vmargin",{value:"0"})),j("Margem Horizontal",{para:"b64_hmargin"},W("b64_hmargin",{value:"0"})),j("Borda",{para:"b64_border"},W("b64_border",{value:"0"}))),le("tres",j("Largura M\xE1xima",{para:"b64_maxwidth"},W("b64_maxwidth",{value:"0"})),j("Altura M\xE1xima",{para:"b64_maxheight"},W("b64_maxheight",{value:"0"})),j("Alinhamento",{para:"b64_align"},_("b64_align",ts))),le("tres",j("Qualidade da Imagem (1 = baixa / 100 = alta)",{para:"b64_quality"},de),j("Filtro",{para:"b64_filter"},_("b64_filter",rs)),j(null,{},g("div",{id:"b64_imglength",class:"spro-dica"}))));ae.id="b64TabProps";let R=we("b64",[["source","Imagem"],["props","Propriedades"]],{source:ie,props:ae}),q=g("button",{type:"button",class:"spro-botao primario"},T?"Aplicar":"Inserir"),F=g("div",{id:"dialogUploadImgBase64Pro",class:"spro-form seipro-b64-dialog"},g("div",{id:"b64Tabs"},R.barra,g("div",{},...R.paineis)),g("div",{class:"spro-dialogo-rodape"},q));X&&oe&&(X.addEventListener("dragover",U=>{U.preventDefault(),U.stopPropagation()}),X.addEventListener("drop",U=>{U.preventDefault(),U.stopPropagation(),f(F,M,U.dataTransfer?.files)}),oe.addEventListener("change",()=>f(F,M,oe?.files)));let K=()=>{let U=N.value.trim();if(z){let ee=z.querySelector("input");ee&&(typeof ee.checked=="boolean"?ee.checked=!!U:U?ee.setAttribute("checked","checked"):ee.removeAttribute("checked"))}!U||U===M.ultimaUrl||(M.ultimaUrl=U,c(F,M,U))};N.addEventListener("change",K),N.addEventListener("blur",K),u(F,"b64_lock")?.addEventListener("change",()=>{M.lock=ns(u(F,"b64_lock")),M.lock&&v(F,M,"width")});for(let U of["input","keyup"]){Z.addEventListener(U,()=>M.lock&&v(F,M,"width")),ue.addEventListener(U,()=>M.lock&&v(F,M,"height"));for(let ee of["b64_vmargin","b64_hmargin","b64_border","b64_maxwidth","b64_maxheight"])u(F,ee)?.addEventListener(U,()=>b(F,ee))}T&&(x(F,M,T),o.versao===5&&w(F,T)),q.addEventListener("click",()=>{q.hasAttribute("disabled")||(q.setAttribute("disabled",""),V(F,M,I,T).then(U=>{U&&J.fechar()}).catch(U=>r(`N\xE3o foi poss\xEDvel inserir a imagem: ${U instanceof Error?U.message:String(U)}`)).finally(()=>q.removeAttribute("disabled")))});let J=te(e.doc,{titulo:"Imagem",largura:760,conteudo:F});R.selecionar(T?"props":"source")}return{initDialogUploadImgBase64:()=>{},getDialogUploadImgBase64:()=>{},openDialogUploadImgBase64:C}}};function Ie(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelElement(t):null}function Je(e,o){let t=o?.root?.rootName;return!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[t]?.somenteLeitura}var as='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V8h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H8V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M16.4 9.6l1.99 2a.75.75 0 0 1 0 1.06l-5.3 5.3a.75.75 0 0 1-.4.2l-2.4.4a.5.5 0 0 1-.57-.57l.4-2.4a.75.75 0 0 1 .2-.4l5.3-5.3a.75.75 0 0 1 1.06 0zm-.53 1.6l-4.6 4.6-.2 1.13 1.13-.2 4.6-4.6-.93-.93z"/></svg>',is='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V9h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H9V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M11 11h8v1.5h-8zM11 14h8v1.5h-8zM11 17h8v1.5h-8z"/><path d="M13 10h1.5v3.5H13zM16.5 13h1.5v3.5h-1.5zM13.5 16h1.5v3.5h-1.5z"/></svg>',ss=".ck-widget_selected img, .image_selected img, img.ck-widget_selected";function dn(e){let o=e.adaptador,t=e.win,r=f=>Y(e.doc,f),n=[{nome:"seiProFormatarImagem",label:"Formatar imagem (SEI Pro)",rotuloMenu:"Formatar Imagem",icone:is,executar:(f,k)=>{typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(f,k)}},{nome:"seiProEditarImagem",label:"Editar imagem (SEI Pro)",rotuloMenu:"Editar Imagem",icone:as,executar:(f,k)=>a(null,k)}];function i(f){let k=o.getSelectionElement(f);if(k){if(k.tagName?.toLowerCase()==="img")return k;let x=k.querySelector?.("img");if(x)return x;let E=k.closest?.("figure, .image, .image-inline, .ck-widget")?.querySelector("img");if(E)return E}try{let x=o.findInBody(f,ss);if(x.length)return x[0]}catch{}try{let x=o.findInBody(f,"img");if(x.length===1)return x[0]}catch{}return null}function s(f,k,x){try{let w=k.closest(".ck-widget"),E=w?Ie(f,w):null;if(E?.hasAttribute("src"))return f.model.change(S=>S.setAttribute("src",x,E)),!0}catch{}return!1}function u(f,k,x,w){if(!k||!w)return;if(o.versao!==5){o.withEdit(f,()=>k.setAttribute("src",w));return}let E=!1;if(o.withEdit(f,()=>{E=s(f,k,w)}),E)return;let S=!1;try{o.transformBodyHtml(f,D=>{if(typeof D!="string"||!x)return D;let H=D.indexOf(x);return H===-1?D:(S=!0,D.slice(0,H)+w+D.slice(H+x.length))})}catch{}if(!S){try{k.setAttribute("src",w)}catch{}r("A imagem foi editada, mas a grava\xE7\xE3o no SEI 5 pode n\xE3o persistir. Verifique antes de salvar.")}}function a(f,k){if(!e.checkOpcao("editarimagens"))return;let x=f,w=x&&typeof x=="object"&&x.nodeType===void 0?x:o.getInstance(x??null);if(!w)return;let E=k||i(w),S=E?.getAttribute("src");if(!E||typeof S!="string"){r("Selecione uma imagem para editar.");return}if(o.somenteLeitura(w)){o.recusarEscrita();return}let D=Math.max(320,Math.min((t.innerWidth||905)-5,900)),H=Math.max(320,Math.min((t.innerHeight||700)-170,900)),O=!1,$=null,B=()=>$?.fechar(),G=C=>{C&&(o.somenteLeitura(w)?o.recusarEscrita():u(w,E,S,C)),B()},V=g("div",{id:"ImageEditorPro",style:`width:100%;height:${H}px;`}),W=g("button",{type:"button",id:"ImageEditorProAplicar",class:"spro-botao primario",onclick:()=>{let C=t.imgEditor;if(!C||typeof C.getCurrentImgData!="function")return B();G(C.getCurrentImgData()?.imageData?.imageBase64)}},"Aplicar");$=te(e.doc,{titulo:"Editar Imagem",conteudo:g("div",{style:`width:min(${D}px,calc(100vw - 80px));`},V,g("div",{class:"spro-barra fim"},W)),aoFechar:()=>{O=!0;try{t.imgEditor?.terminate?.()}catch{}t.imgEditor=null}});let _=()=>{if(O)return;let C=t.FilerobotImageEditor;if(typeof C>"u"){B(),r("N\xE3o foi poss\xEDvel carregar o editor de imagem.");return}let{TABS:p,TOOLS:h}=C,P=new C(V,{source:S,onSave:I=>G(I?.imageBase64),annotationsCommon:{fill:"#ff0000"},Text:{text:`${t.NAMESPACE_SPRO??""}...`},translations:{"toolbar.adjust":"Ajustes"},language:"pt",tabsIds:[p.ADJUST,p.ANNOTATE,p.FINETUNE,p.FILTERS,p.RESIZE,p.WATERMARK],defaultTabId:p.ADJUST,defaultToolId:h.TEXT,loadableDesignState:!1,observePluginContainerSize:!0});P.render({onClose:()=>{try{P.terminate?.()}catch{}B()}}),t.imgEditor=P,setTimeout(()=>{V.style.height=`${H}px`},500)};typeof t.checkLoadFileRobot=="function"?t.checkLoadFileRobot(_):_()}function d(f,k){try{let x=k.closest(".ck-widget"),w=x?Ie(f,x):null;w&&f.model.change(E=>E.setSelection(w,"on"))}catch{}}function l(f){let k=f.model.document.selection.getSelectedElement();if(!k?.is("element")||!/^image/.test(k.name))return null;let x=f.editing.mapper.toViewElement(k),w=x?f.editing.view.domConverter.mapViewToDom(x):null;return w?w.tagName==="IMG"?w:w.querySelector("img"):null}function m(f){if(!f?.ui||!f.plugins?.has("WidgetToolbarRepository"))return!1;let x=f.plugins.get("WidgetToolbarRepository")._toolbarDefinitions?.get("image");if(!x)return!1;let w=f.ui.componentFactory,E=n[0];if(!E||w.has(E.nome))return!0;let S=null;try{S=w.create("imageTextAlternative").constructor}catch{}if(!S)return!1;for(let H of n)w.add(H.nome,O=>{let $=new S(O);return $.set({label:H.label,icon:H.icone,tooltip:!0,withText:!1}),$.bind("isEnabled").to(f,"isReadOnly",B=>!B),$.on("execute",()=>H.executar(f,l(f))),$});let D=n.map(H=>H.nome);if(Array.isArray(x.itemsConfig)&&!x.itemsConfig.includes(D[0])&&x.itemsConfig.push("|",...D),x.initialized&&x.view?.items){let H=null;for(let O of x.view.items)if(O.element?.classList.contains("ck-toolbar__separator")){H=O;break}if(H)try{x.view.items.add(new H.constructor(f.locale))}catch{}for(let O of D)x.view.items.add(w.create(O))}return!0}function y(f){f?.model&&o.addContextMenu(f,k=>{let x=k&&(k.nodeType===1?k:k.parentElement),w=x?.closest?.(".ck-widget"),E=x?.tagName==="IMG"?x:w?.querySelector("img")??null;return!E||f.isReadOnly?[]:n.map(S=>({label:S.rotuloMenu,action:()=>{d(f,E),S.executar(f,E)}}))})}function v(){}function b(){return{imgEditor:null,openImageEditorPro:a,initDialogImageEditorPro:()=>{e.checkOpcao("editarimagens")&&void 0},getDialogImageEditorPro:v,menuImagemCK5Pro:y}}function c(){o.waitReady(3e4).then(f=>{o.versao!==5||!e.checkOpcao("editarimagens")||m(f)}).catch(()=>{})}return{globais:b,iniciar:c}}var un={id:"image-editor",globais:e=>dn(e).globais(),iniciar:e=>dn(e).iniciar()};var pn="Nenhum documento encontrado! Confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet e tente novamente.",ls="https://docs.google.com/feeds/download/documents/export/Export?id=",cs="https://docs.google.com/spreadsheets/d/e/";function gn(e){for(let o of[...e.childNodes])o.nodeType===8?o.parentNode?.removeChild(o):gn(o)}function mn(e){for(;e.firstChild;)e.parentNode?.insertBefore(e.firstChild,e);e.parentNode?.removeChild(e)}function ds(e,o){let t=o(`<!doctype html><html><body>${e}</body></html>`),r=t.body;for(let n of r.querySelectorAll("link, script, style, meta"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("o\\:p"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a.msocomanchor"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll('div[style="mso-element:comment-list"]'))n.parentNode?.removeChild(n);gn(r);for(let n of r.querySelectorAll("p.MsoNormal")){let i=n.getAttribute("align")==="center"?"Texto_Centralizado":"Texto_Justificado_Recuo_Primeira_Linha";n.classList.remove("MsoNormal"),n.removeAttribute("align"),n.removeAttribute("style"),n.classList.add(i);for(let u of[...n.querySelectorAll("span")])mn(u);let s=(u,a,d)=>{if((u.textContent??"").replace(/\u00a0/g," ").trim()!==""||u.querySelector("*")){let l=t.createElement("span");l.setAttribute("style",a);let m=t.createElement(d);for(;u.firstChild;)m.append(u.firstChild);l.append(m),u.parentNode?.insertBefore(l,u),u.parentNode?.insertBefore(t.createTextNode(" "),u)}u.parentNode?.removeChild(u)};for(let u of[...n.querySelectorAll("del")])s(u,"color:#FF0000;","s");for(let u of[...n.querySelectorAll("ins")])s(u,"color:#0000FF;","u")}for(let n of[...r.querySelectorAll(".WordSection1")])mn(n);return r.innerHTML}function us(e,o){let t=o(e),r=t.body??t.documentElement;for(let n of r.querySelectorAll("link, script, style, meta, title"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a[href]")){let i=n.getAttribute("href")??"";if(i.includes("https://www.google.com/url?q="))try{let s=new URL(i).searchParams.get("q");s&&(i=s)}catch{}n.setAttribute("href",i),n.setAttribute("target","_blank"),n.setAttribute("rel","noreferrer")}return r.innerHTML}var fn={id:"importar-doc",globais(e){let o=e.adaptador,t=e.win,r=x=>Y(e.doc,x),n=x=>new e.win.DOMParser().parseFromString(x,"text/html"),i=x=>(e.fetch??e.win.fetch.bind(e.win))(x),s=null;function u(){return t.mammoth?Promise.resolve():(s??=new Promise(x=>{let w=e.doc.createElement("script");w.src=`${e.base}js/lib/mammoth.browser.min.js`,w.onload=()=>x(),w.onerror=()=>x(),e.doc.head.append(w)}),s)}async function a(){return ho(e.doc),rr(bo())("Substituir todo o conte\xFAdo atual do documento pelo conte\xFAdo importado?","Substituir","Voltar")}function d(x,w,E){let S=E??o.getInstance();S&&(o.withEdit(S,()=>{if(w.substituir)o.setData(S,x);else{let D=o.getSelectionParagraph(S);D?o.insertHtmlBefore(S,D,x):o.insertHtml(S,x)}}),setTimeout(()=>{l(S),t.enableButtonSavePro?.()},0))}function l(x){let w=x,E=w&&(w.model||w.name)?w:o.getInstance();E&&o.transformBodyHtml(E,S=>ds(S,n))}async function m(x,w){let E=await x.arrayBuffer();return new TextDecoder(w?"windows-1252":"utf-8").decode(E)}async function y(x){return await u(),t.mammoth?(await t.mammoth.convertToHtml({arrayBuffer:await x.arrayBuffer()})).value:(r("Conversor de Word n\xE3o carregado. Tente novamente em instantes."),null)}async function v(x,w,E){let S=x.name.split(".").pop()?.toLowerCase()??"";if(S!=="docx"&&S!=="html"&&S!=="htm")return r("Formato n\xE3o suportado. Use um arquivo .docx ou .html"),!1;if(w.substituir&&!await a())return!1;try{let D=S==="docx"?await y(x):await m(x,w.windows1252);return D===null?!1:(d(D,w,E),w.trocarCampos&&setTimeout(()=>t.replaceDadosEditor?.(null),500),!0)}catch{return r("N\xE3o foi poss\xEDvel ler o arquivo. Confira se ele n\xE3o est\xE1 corrompido."),!1}}async function b(x,w,E,S){let D=S??o.getInstance();if(o.versao===4&&typeof t.loadGoogleDocs=="function"&&t.iframeEditor)return t.loadGoogleDocs(x,t.iframeEditor,w),!0;if(!D)return r("Editor n\xE3o encontrado."),!1;if(E&&!await a())return!1;try{let H=await i(x),O=H.ok?await H.text():"";return O?(d(us(O,n),{substituir:E},D),!0):(r(pn),!1)}catch{return r(pn),!1}}function c(x,w,E){let S=/\/d\/(.*?)(\/|$)/.exec(x);return S?b(`${ls}${S[1]}&exportFormat=html`,"docs",w,E):(r("Endere\xE7o do documento inv\xE1lido!"),Promise.resolve(!1))}function f(x,w,E){let S=/\/e\/(.*?)(\/|$)/.exec(x);return S?b(`${cs}${S[1]}/pubhtml`,"sheets",w,E):(r("Endere\xE7o da planilha inv\xE1lido!"),Promise.resolve(!1))}function k(x){try{t.setParamEditor?.(x)}catch{}let w=o.getInstance(x);if(!w)return;u();let E=g("input",{type:"file",id:"fileInputImportHTMLDocx",accept:".docx,.html,.htm"}),S=(p,h,P)=>ge({id:p,...P?{checked:"checked"}:{}},h),D=re(j("Arquivo do computador",{para:"fileInputImportHTMLDocx",dica:"Aceita Word (.docx) e HTML (.html)."},E),j("Op\xE7\xF5es",{},S("replaceText","Substituir todo o documento pelo conte\xFAdo externo",!0),S("replaceTags","Substituir campos din\xE2micos no documento (se dispon\xEDvel)",!0),S("importWord","Corrigir erros de codifica\xE7\xE3o de documentos Word (acentos quebrados em .html)",!1))),H=g("input",{type:"text",id:"urlGDocs",placeholder:"https://docs.google.com/document/d/\u2026",autocomplete:"off",spellcheck:"false"}),O=re(j("Endere\xE7o do Google Docs",{para:"urlGDocs"},H),S("replaceTextDocs","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRDOC.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),$=g("input",{type:"text",id:"urlGSheets",placeholder:"https://docs.google.com/spreadsheets/d/e/\u2026",autocomplete:"off",spellcheck:"false"}),B=re(j("Endere\xE7o do Google Planilhas (Publicar na Web)",{para:"urlGSheets"},$),S("replaceTextSheets","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se a planilha est\xE1 publicada na web. O endere\xE7o publicado \xE9 diferente do endere\xE7o da planilha. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRPLANILHA.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),G="arquivo",V=we("imp",[["arquivo","Word ou HTML"],["docs","Google Docs"],["sheets","Google Planilhas"]],{arquivo:D,docs:O,sheets:B},p=>{G=p}),W=p=>bn(e.doc.querySelector(`#${p}`)),_=g("button",{type:"button",class:"spro-botao primario"},"Inserir");_.addEventListener("click",()=>{(async()=>{let p=!1;if(G==="arquivo"){let h=E.files?.[0];if(!h)return void r("Escolha um arquivo .docx ou .html.");p=await v(h,{substituir:W("replaceText"),trocarCampos:W("replaceTags"),windows1252:W("importWord")},w)}else if(G==="docs"){let h=H.value.trim();if(!h)return void r("Informe o endere\xE7o do Google Docs.");p=await c(h,W("replaceTextDocs"),w)}else{let h=$.value.trim();if(!h)return void r("Informe o endere\xE7o da planilha publicada.");p=await f(h,W("replaceTextSheets"),w)}p&&C.fechar()})()});let C=te(e.doc,{titulo:"Inserir conte\xFAdo externo",largura:640,conteudo:g("div",{class:"spro-form"},V.barra,g("div",{},...V.paineis),g("div",{class:"spro-dialogo-rodape"},_))});V.selecionar("arquivo"),E.focus({preventScroll:!0})}return{importDocPro:k,getGoogleDocs:(x,w,E)=>c(x,_e(e.doc,"replaceTextDocs"),E),getGoogleSheets:(x,w,E)=>f(x,_e(e.doc,"replaceTextSheets"),E),importGoogleByUrl:(x,w,E)=>b(x,w,_e(e.doc,w==="sheets"?"replaceTextSheets":"replaceTextDocs"),E),handleFileImport:(x,w,E)=>x[0]?v(x[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},E):Promise.resolve(!1),converterDocxParaHtml:(x,w,E)=>x[0]?v(x[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:!1,windows1252:!1},E):Promise.resolve(!1),loadFileImportHTML:(x,w,E)=>x[0]?v(x[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},E):Promise.resolve(!1),loadFileImportEditor:(x,w,E)=>d(x,{substituir:_e(e.doc,"replaceText")},E),wordToSEI:l}}};function bn(e){return e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1}function _e(e,o){let t=e.querySelector(`#${o}`);return t?bn(t):o.startsWith("replaceText")}var ps="https://latex.codecogs.com/png.latex?",ms="https://pt.wikipedia.org/wiki/Ajuda:Guia_de_edi%C3%A7%C3%A3o/F%C3%B3rmulas_TeX",gs="https://editor.codecogs.com/",hn={id:"latex",globais(e){let o=null,t=e.imagemParaDataUri??(a=>yo(e.win,a)),r=a=>Y(e.doc,a);function n(){let a=o;if(!a)return;let d=a.texto.value;a.geracao+=1;let l=a.geracao;if(a.previa.replaceChildren(),a.pronta=!1,a.falhou=!1,d==="")return;let m=g("img",{src:`${ps}${encodeURI(d)}`});a.previa.append(m),t(m.getAttribute("src")??"").then(y=>{o!==a||a.geracao!==l||(m.setAttribute("src",y),m.className="img-base64",a.pronta=!0)},()=>{o===a&&a.geracao===l&&(a.falhou=!0)})}function i(){let a=o;if(!a)return!1;let d=a.texto.value;if(d==="")return r("Digite a equa\xE7\xE3o"),!1;if(a.falhou)return r("N\xE3o foi poss\xEDvel carregar a imagem da equa\xE7\xE3o"),!1;let l=a.previa.querySelector("img");if(!a.pronta||!l)return r("Aguarde a equa\xE7\xE3o carregar e tente de novo"),!1;let m=a.ed,y=`<img class="img-base64" src="${ne(l.getAttribute("src")??"")}" alt="${ne(d)}">`;return e.adaptador.withEdit(m,()=>e.adaptador.insertHtml(m,y)),!0}function s(a){let d=e.adaptador.getInstance(a);if(!d)return;let l=g("textarea",{id:"MathText",rows:"4",placeholder:"\\frac{a}{b} + \\sqrt{x^2}",spellcheck:"false"});l.addEventListener("input",n);let m=qe({id:"latexPreview"},{vazio:"A equa\xE7\xE3o aparece aqui"});m.classList.add("papel");let y=te(e.doc,{titulo:"Inserir Equa\xE7\xE3o",aoFechar:()=>{o=null},conteudo:Be(Ce("Equa\xE7\xE3o em LaTeX",l),m,ce("Consulte o ",g("a",{href:ms,target:"_blank",rel:"noopener noreferrer"},"Guia de edi\xE7\xE3o/F\xF3rmulas TeX")," para utilizar a linguagem LaTeX. Se preferir, utilize um ",g("a",{href:gs,target:"_blank",rel:"noopener noreferrer"},"editor visual de equa\xE7\xF5es LaTeX"),"."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{i()&&y.fechar()}},"Inserir")))});o={ed:d,texto:l,previa:m,geracao:0,pronta:!1,falhou:!1};let v=String(e.win.getSelection?.()??"").trim();v!==""&&(l.value=v,n())}function u(){}return{updatePreviewLatex:n,openDialogLatex:s,getDialogLatex:u}}};var lo="https://legis.seipro.app/v1",fs=50,bs={lei:"Lei","lei.complementar":"LC",decreto:"Dec","decreto.lei":"DecLei","medida.provisoria":"Mp","emenda.constitucional":"Ec","decreto.legislativo":"DecLeg",resolucao:"Res"};function hs(e){let o=String(e??""),t=o.split(","),r=/(\d{4})\s*$/.exec(o);return t.length>1&&r?`${(t[0]??"").trim()}, de ${r[1]}`:o}function vs(e){let o=String(e??"").replace(/\s+/g," ").trim();for(;/\s*\([^()]*\)$/.test(o);)o=o.replace(/\s*\([^()]*\)$/,"").trim();return!o||o===o.toUpperCase()?"":o}var xs=e=>ve(e)?e:"";function vn(e){return{sigla:e.tipo==="constituicao"?"Cf":(bs[e.tipo??""]??String(e.tipo??"").replace(/[^A-Za-z]/g,""))+String(e.numero??"").replace(/[^0-9-]/g,""),titulo:e.titulo||e.titulo_curto||"",curto:e.titulo_curto||hs(e.titulo),apelido:vs(e.apelido),url:xs(e.url||(e.urn?`https://normas.leg.br/?urn=${e.urn}`:"")),ementa:e.ementa||"",revogada:e.situacao==="revogada"}}function xn(e,o){let t=ne,r=o?t(e.curto||e.titulo):t(e.titulo)+(e.apelido?`&nbsp;(${t(e.apelido)})`:""),n=e.url?` href="${t(e.url)}" target="_blank"`:"";return`<a class="ancoraSei legisSeiPro" data-norma="${t(e.sigla)}" data-normafull="${t(e.titulo)}" data-index="0"${n}>${r}</a>`}async function nt(e,o,t){let r=new URLSearchParams({per_page:String(fs)});for(let[u,a]of Object.entries(t))a!==""&&a!==null&&a!==void 0&&r.set(u,String(a));let n=await e(`${o}/normas?${r}`);if(!n.ok)throw new Error(`HTTP ${n.status}`);let i=await n.json(),s=(i?.itens??[]).map(vn);return{total:i?.total??s.length,normas:s}}async function at(e,o,t,r=!1){let n=[];for(let s of t){let u=String(s??"").trim().slice(0,60);u&&!n.includes(u)&&n.push(u)}let i={};if(!n.length)return i;try{let s=await e(`${o}/normas/resolver`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refs:n.slice(0,200)})});if(!s.ok){if(r)throw new Error(`HTTP ${s.status}`);return i}let u=await s.json();for(let[a,d]of Object.entries(u?.resultados??{}))d&&(i[a]=vn(d))}catch(s){if(r)throw s}return i}var it=e=>({ano:"exato",ate:"ate",apos:"apos"})[e]??"exato";function st(e){let o=String(e??"").split(/[/-]/)[0]?.replace(/[^0-9]+/g,"");return o?Number.parseInt(o,10):""}function yn(e){let o=String(e??"").toLowerCase();return/emenda constitucional|\bec\b/.test(o)?"emenda.constitucional":/decreto legislativo/.test(o)?"decreto.legislativo":/lei complementar|\blc\b/.test(o)?"lei.complementar":/decreto-lei|decreto lei|\bdl\b/.test(o)?"decreto.lei":/medida provis[o\u00f3]ria|\bmp\b/.test(o)?"medida.provisoria":/decreto|\bdec\b/.test(o)?"decreto":/\blei\b/.test(o)?"lei":""}var ys=[["",""],["Lei","lei"],["Lei Complementar","lei.complementar"],["Decreto","decreto"],["Decreto-Lei","decreto.lei"],["Medida Provis\xF3ria","medida.provisoria"],["Emenda Constitucional","emenda.constitucional"],["Decreto Legislativo","decreto.legislativo"]],Es=[["",""],["No ano","ano"],["At\xE9 o ano de...","ate"],["Ap\xF3s o ano de...","apos"]],ks=[["",""],["ANTAQ","Antaq"],["Cade","Cade"],["PRF","PRF"],["TSE","Tse"],["TRE RR","Trerr"],["TJ RR","TJRR"],["CNJ","CNJ"]],ws=[["",""],["Acordo/Plano/Ato/Nota","acord"],["Ata e Certid\xF5es de Julgamento","atas"],["Constitui\xE7\xE3o Estadual","ce"],["Decreto Estadual","decest"],["Edital","Edit"],["Enunciado Administrativo","enumadm"],["Emenda Constitucional","ec"],["Emenda Regimental","er"],["Emendas","Emenda"],["Instru\xE7\xE3o Normativa","in"],["Instru\xE7\xE3o Normativa Conjunta","resconj"],["Lei Complementar Estadual","lce"],["Lei Estadual","leiest"],["Lei Municipal","leimun"],["Nota T\xE9cnica","nt"],["Orienta\xE7\xE3o Normativa","on"],["Portaria","port"],["Portaria Conjunta","portconj"],["Portaria Interministerial","portinter"],["Portaria Interinstitucional","portinst"],["Provimento","prov"],["Recomenda\xE7\xE3o","Rec"],["Regimento Interno","regim"],["Resolu\xE7\xE3o Normativa","rn"],["Resolu\xE7\xE3o","res"],["Resolu\xE7\xE3o Conjunta","resconj"],["S\xFAmula Administrativa","sum"]],As=[["",""],["C\xF3digo Brasileiro de Aeron\xE1utica","Lei7565/1986"],["C\xF3digo Brasileiro de Telecomunica\xE7\xF5es","Lei4117/1962"],["C\xF3digo Civil","Lei10406/2002"],["C\xF3digo Comercial","Lei556/1850"],["C\xF3digo de Defesa do Consumidor","Lei8078/1990"],["Constitui\xE7\xE3o Federal","Cf"],["C\xF3digo Florestal","Lei12651/2012"],["Consolida\xE7\xE3o das Leis do Trabalho","DecLei5452/1943"],["C\xF3digo de \xC1guas","Dec24643/1934"],["C\xF3digo Eleitoral","Lei4737/1965"],["C\xF3digo de Minas","DecLei227/1967"],["C\xF3digo Penal","DecLei2848/1940"],["C\xF3digo de Processo Civil","Lei13105/2015"],["C\xF3digo Penal Militar","DecLei1001/1969"],["C\xF3digo de Processo Penal","DecLei3689/1941"],["C\xF3digo de Processo Penal Militar","DecLei1002/1969"],["C\xF3digo de Tr\xE2nsito Brasileiro","Lei9503/1997"],["C\xF3digo Tribut\xE1rio Nacional","Lei5172/1966"],["Estatuto da Crian\xE7a e do Adolescente","Lei8069/1990"],["Estatuto da Cidade","Lei10257/2001"],["Estatuto do Desarmamento","Lei10826/2003"],["Estatuto do Idoso","Lei10741/2003"],["Estatuto da Igualdade Racial","Lei12288/2010"],["Estatuto do \xCDndio","Lei6001/1973"],["Estatuto da Juventude","Lei12852/2013"],["Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte","LC123/2006"],["Estatuto dos Militares","Lei6880/1980"],["Estatuto dos Museus","Lei11904/2009"],["Estatuto da Advocacia e da Ordem dos Advogados do Brasil (OAB)","Lei8906/1994"],["Estatuto da Pessoa com Defici\xEAncia","Lei13146/2015"],["Estatuto dos Refugiados","Lei9474/1997"],["Estatuto da Terra","Lei4504/1964"],["Estatuto de Defesa do Torcedor","Lei10671/2003"]],En="Servi\xE7o de legisla\xE7\xE3o indispon\xEDvel no momento. Tente novamente mais tarde.",kn="Nenhuma legisla\xE7\xE3o encontrada";function Cs(e){let o=e.replace(/(\r\n|\n|\r)/gm," ").trim();/[A-Z]/.test(o)&&o===o.toUpperCase()&&(o=o.charAt(0)+o.toLocaleLowerCase().slice(1));let t=o.length>170;return{curta:t?`${o.replace(/^(.{170}\S*)[\s\S]*/,"$1")}...`:o,completa:o,longa:t}}var wn={id:"legis",globais(e){let o=e.adaptador,t=O=>Y(e.doc,O),r=(O,$)=>(e.fetch??e.win.fetch.bind(e.win))(O,$),n=[],i=null,s=0,u=null;function a(O,$){at(r,lo,O??[]).then($)}function d(O,$){let B=$??o.getInstance();if(!B||!O)return;let G=o.findInBody(B,"a").some(W=>O.url&&W.getAttribute("href")===O.url||W.getAttribute("data-norma")===O.sigla),V=o.saveSelection(B);o.focus(B),V&&o.restoreSelection(B,V),o.withEdit(B,()=>{o.insertElement(B,xn(O,G))})}function l(O,$){let B=$??u??o.getInstance();B&&at(r,lo,[O],!0).then(G=>{let V=G[String(O??"").trim()];if(!V)return t(kn);d(V,B)},()=>t(En))}function m(O,$){let B=Cs(O.ementa),G=O.url?g("a",{class:"spro-link",href:O.url,target:"_blank",rel:"noopener noreferrer"},O.titulo," \u2197"):g("span",{},O.titulo),V=g("button",{type:"button",class:"spro-botao pequeno","data-legis-idx":String($),onclick:()=>w(V)},"Adicionar"),W=C=>g("button",{type:"button",class:"spro-botao-texto",onclick:p=>E(p.currentTarget)},C),_=g("div",{class:O.revogada?"searchLegis_linha spro-resultado revogada":"searchLegis_linha spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},G,O.apelido?g("span",{class:"spro-resultado-apelido"},` (${O.apelido})`):null,O.revogada?g("span",{class:"spro-selo"},"Revogada"):null),V));return B.completa&&_.append(g("p",{class:"searchLegis_ementa spro-ementa"},`${B.curta} `,B.longa?W("mais"):null),g("p",{class:"searchLegis_ementafull spro-ementa",style:"display:none;"},`${B.completa} `,W("menos"))),_}let y=O=>g("div",{class:"spro-aviso-inline spro-resultado-aviso"},O);function v(O,$,B,G){n=$;let V=O.querySelector("#searchLegis_result");if(!V)return;let W=[];G&&W.push(y(G)),W.push(...$.map((C,p)=>m(C,p))),B>$.length?W.push(y(`Mostrando ${$.length} de ${B} resultados. Restrinja sua pesquisa.`)):$.length||W.push(y("Nenhum resultado encontrado :(")),V.replaceChildren(...W),V.style.display="";let _=O.querySelector("#searchLegis_load");_&&(_.style.display="none")}function b(O){let $=O.querySelector("#searchLegis_load");$&&($.style.display="none"),t(En)}let c=(O,$)=>O.querySelector(`#${$}`)?.value??"",f=(O,$)=>{let B=O.querySelector("#searchLegis_load");B&&(B.style.display=$?"":"none")};function k(O){let $=O?.closest(".spro-legis")??e.doc.querySelector(".spro-legis");if(!$)return;let B=c($,"legis_anoNorma").trim();f($,!0);let G=$.querySelector("#searchLegis_result");G&&(G.style.display="none"),s+=1;let V=s;nt(r,lo,{q:c($,"legis_termoNorma").trim(),tipo:c($,"legis_tipoNorma"),numero:st(c($,"legis_numeroNorma")),ano:B,periodo:B?it(c($,"legis_periodoNorma")):""}).then(W=>V===s&&v($,W.normas,W.total),()=>V===s&&b($))}function x(O,$,B,G,V,W){f(O,!0),s+=1;let _=s;nt(r,lo,{tipo:$,numero:B,ano:G,periodo:G?it(V):""}).then(({normas:C,total:p})=>{_===s&&(f(O,!1),C.length===1&&p<=1?(i?.(),d(C[0],W)):C.length?v(O,C,p||C.length,`H\xE1 ${p||C.length} normas com esse n\xFAmero. Escolha abaixo ou informe o ano.`):t(kn))},()=>_===s&&b(O))}function w(O){let $=n[Number.parseInt(O?.getAttribute("data-legis-idx")??"",10)];if(!$)return;let B=u??void 0;i?.(),d($,B)}function E(O){let $=O?.closest(".searchLegis_linha"),B=$?.querySelector(".searchLegis_ementa"),G=$?.querySelector(".searchLegis_ementafull");if(!B||!G)return;let V=B.style.display==="none";B.style.display=V?"":"none",G.style.display=V?"none":""}function S(O,$,B,G=!1){return j(O,{para:$,largo:G},g("select",{id:$},...B.map(([V,W])=>g("option",{value:W},V===""?"Selecione\u2026":V))))}function D(O,$,B="text",G=!1){return j(O,{para:$,largo:G},g("input",{type:B,id:$,autocomplete:"off"}))}function H(O){let $=O??o.getInstance();if(!$)return;n=[];let B=[["federal","Legisla\xE7\xE3o Federal"],["infra","Norma Infralegal"],["lista","Lista de Normas"]],G=g("span",{id:"searchLegis_load",class:"spro-dica",style:"display:none;"},"Pesquisando\u2026"),V={federal:g("div",{class:"spro-form"},le("duas",S("Tipo de legisla\xE7\xE3o","legis_tipoNorma",ys),D("N\xFAmero","legis_numeroNorma","number"),S("Per\xEDodo da publica\xE7\xE3o","legis_periodoNorma",Es),D("Ano da publica\xE7\xE3o","legis_anoNorma","number"),D("Palavras-chave do conte\xFAdo","legis_termoNorma","text",!0)),g("div",{class:"spro-barra fim"},G,g("button",{type:"button",id:"searchLegis_uiElement",class:"spro-botao",title:"Pesquisar",onclick:A=>k(A.currentTarget)},"Pesquisar")),g("div",{id:"searchLegis_result",class:"spro-resultados",style:"display:none;"})),infra:g("div",{class:"spro-form"},le("duas",S("Autoridade signat\xE1ria","legis_orgaoInfraNorma",ks),S("Tipo de legisla\xE7\xE3o","legis_tipoInfraNorma",ws),D("N\xFAmero da norma","legis_numeroInfraNorma","number"))),lista:g("div",{class:"spro-form"},S("Nome da legisla\xE7\xE3o","legis_nomeNorma",As))},W=we("legis",B,V),_=W.selecionar,C=g("div",{class:"spro-form spro-legis"},W.barra,g("div",{},...W.paineis),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let A=c(C,"legis_tipoNorma"),L=st(c(C,"legis_numeroNorma")),T=c(C,"legis_tipoInfraNorma"),M=c(C,"legis_numeroInfraNorma"),N=c(C,"legis_nomeNorma");if(A!==""&&L!=="")return x(C,A,L,c(C,"legis_anoNorma").trim(),c(C,"legis_periodoNorma"),$);if(T!==""&&M!==""){let z=(M.includes("/")?M.split("/")[0]??"":M).replace(/[^0-9-]+/g,"");l(c(C,"legis_orgaoInfraNorma")+T+z,$)}else if(N!=="")l(N,$);else return t("Informe o tipo e o n\xFAmero da norma, ou escolha uma norma da lista.");i?.()}},"Inserir")));u=$;let p=te(e.doc,{titulo:"Adicionar link de legisla\xE7\xE3o",largura:640,conteudo:C,aoFechar:()=>{s+=1,u=null}});i=()=>p.fechar(),_("federal"),C.querySelector("#legis_tipoNorma")?.focus({preventScroll:!0});let h=o.getSelectedText($)||"",P=yn(h),I=C.querySelector("#legis_tipoNorma");if(P&&I&&(I.value=P),/\d/.test(h)){let A=h.includes("/")?h.split("/")[0]??"":h;A=h.includes(",")?h.split(",")[0]??"":A;let L=C.querySelector("#legis_numeroNorma");L&&(L.value=/\d/.test(A)?A.replace(/\D/g,""):"");let T=/(?:\/|\bde\s+)(\d{4})\b/.exec(h),M=C.querySelector("#legis_anoNorma");T&&M&&(M.value=T[1]??"")}try{let A=e.win;e.verifyOpcao("substituiselecao")&&typeof A.setChosenInCke=="function"&&A.setChosenInCke()}catch{}}return{resolverNormasLegisPro:a,sendLegisSEI:l,insertLegisSEI:w,getLegisSEI(O){let $=o.getInstance(O);$&&H($)},getSearchLegisMore:E,getSearchLegis:k,getDialogLegisSEI:()=>{}}}};function lt(e,o){let t=e.adaptador;return t.versao===5?t.getInstance():t.getAllInstances().find(r=>t.getBodyContainer(r)?.ownerDocument===o.ownerDocument)??t.getInstance()}function ct(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelRange(e.editing.view.createRangeOn(t)):null}function Xe(e,o,t,r){let n=e.adaptador.versao===5?!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[r?.root?.rootName]?.somenteLeitura:e.adaptador.somenteLeitura(o);return n&&e.adaptador.recusarEscrita(),n}function An(e,o){return o.isConnected?!0:(Y(e.doc,"O link n\xE3o est\xE1 mais no documento."),!1)}function Cn(e,o){if(!An(e,o))return!1;let t=lt(e,o);if(!t)return!1;if(e.adaptador.versao===5){let r=t,n=ct(r,o);return n?Xe(e,t,o,n)?!1:(r.model.change(i=>i.setSelection(n)),r.execute("unlink"),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Xe(e,t,o,null)?!1:(e.adaptador.withEdit(t,()=>o.replaceWith(...Array.from(o.childNodes))),!0)}function Sn(e,o,t,r){if(!An(e,o))return!1;let n=lt(e,o);if(!n)return!1;if(e.adaptador.versao===5){let i=n,s=ct(i,o);return s?Xe(e,n,o,s)?!1:(i.model.change(u=>{u.setSelection(s),i.model.insertContent(u.createText(t,{linkHref:r}))}),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Xe(e,n,o,null)?!1:(e.adaptador.withEdit(n,()=>{o.setAttribute("href",r),o.setAttribute("data-cke-saved-href",r),o.textContent=t}),!0)}function Ss(e,o){let t=[],r=s=>{for(let u of Array.from(s.childNodes))u.nodeType===3?t.push(u):r(u)};r(e);let[n,...i]=t;if(!n){e.textContent=o;return}n.textContent=o;for(let s of i)s.parentNode?.removeChild(s)}function dt(e,o){let t=0,r=[];for(let{a:i,texto:s}of o){let u=lt(e,i);if(u)if(e.adaptador.versao===5){let a=ct(u,i);if(!a||Xe(e,u,i,a))continue;r.push({a:i,texto:s,intervalo:a,ed:u})}else{if(Xe(e,u,i,null))continue;Ss(i,s),t+=1}}let n=r[0]?.ed;return n&&n.model.change(i=>{for(let{a:s,texto:u,intervalo:a}of[...r].reverse()){let d={},l=[...a.getItems?.()??[]].find(m=>typeof m.getAttributes=="function");if(l)for(let[m,y]of l.getAttributes())d[m]=y;d.linkHref=s.getAttribute("href")??"",i.remove(a),i.insertText(u,d,a.start),t+=1}}),t}var Ps="position:fixed;z-index:2147483000;display:flex;gap:10px;align-items:center;max-width:90%;padding:6px 12px;font:13px sans-serif;background:#fff;color:#1155cc;border:1px solid #ccc;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.2);",Pn=new WeakMap,Ts=e=>{let o=Pn.get(e);if(o)return o;let t={balao:null};return Pn.set(e,t),t},Is=e=>e.length>50?`${e.replace(/^(.{50}[^\s]*).*/,"$1")}...`:e;function Tn(e){let o=Ts(e),t=v=>Y(e.doc,v);function r(v){let b=o.balao;if(b){if(!v){let c=!1;try{c=b.el.matches(":hover")}catch{c=!1}if(c)return}b.el.remove(),o.balao=null}}function n(){if(o.balao)return o.balao.link;let v=e.adaptador.getInstance();return(v?e.adaptador.getSelectionElement(v):null)?.closest("a[href]")??null}async function i(v){try{await(e.areaDeTransferencia??e.win.navigator.clipboard).writeText(v),t("Link copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o link")}}function s(v,b){r(!0);let c=v?.closest?.("a[href]"),f=c?.getAttribute("href")??"";if(!c||!ve(f))return;let k=g("a",{href:f,target:"_blank",rel:"noopener noreferrer",title:c.textContent??"",style:"color:inherit;text-decoration:underline;"},g("strong",{},Is(f))),x=(S,D,H)=>g("button",{type:"button",class:S,title:D,style:"background:none;border:0;color:#777;cursor:pointer;font:inherit;padding:0 2px;text-decoration:underline;",onclick:H},D),w=g("div",{class:"linkDisplayPro",style:Ps},k,x("spro-copiar","Copiar",()=>void i(f)),x("spro-editar","Editar",()=>l()),x("spro-remover","Remover",()=>u()));e.doc.body.append(w),o.balao={el:w,link:c};let E=c.getBoundingClientRect?.();if(E){let S=c.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),D=w.getBoundingClientRect?.().width??0,H=Math.max(8,Math.min(E.left+(S?.left??0),(e.win.innerWidth||0)-D-8));w.style.left=`${H}px`,w.style.top=`${E.bottom+(S?.top??0)+4}px`}}function u(v,b){let c=n();c&&(Cn(e,c),r(!0))}function a(v,b){let c=n()?.getAttribute("href");c&&ve(c)&&e.win.open(c,"_blank","noopener,noreferrer")}function d(v,b){let c=n()?.getAttribute("href");c&&i(c)}function l(){let v=n();if(!v)return;let b=g("input",{type:"text",id:"linkProNome",autocomplete:"off"}),c=g("input",{type:"text",id:"linkProUrl",placeholder:"https://",autocomplete:"off",spellcheck:"false"});b.value=v.textContent??"",c.value=v.getAttribute("href")??"";let f=te(e.doc,{titulo:"Editar link",conteudo:Be(Ce("Texto do link",b),Ce("Endere\xE7o (URL)",c),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let k=c.value.trim(),x=b.value.trim()||k;if(k==="")return t("Digite um link");if(Yo.test(k))return t("O link informado \xE9 inv\xE1lido.");Sn(e,v,x,k)&&(r(!0),f.fechar())}},"Salvar")))})}function m(){e.adaptador.versao===5&&e.doc.addEventListener("mousedown",v=>{let b=v.target;if(!b||o.balao?.el.contains(b))return;let c=b.closest?.("a[href]");c&&b.closest(".ck-editor__editable_inline")&&e.checkOpcao("editarlinks")?s(c):r(!1)},!0)}return{globais:{showLinkTips:s,hideLinkTips:v=>r(!1),openLinkPro:a,removeLinkPro:u,copyLinkPro:d,editLinkPro:v=>l(),openDialogLinkPro:l,getDialogLinkPro:()=>{}},iniciar:m}}var In={id:"link-pro",globais:e=>Tn(e).globais,iniciar:e=>Tn(e).iniciar()};var ut=300,Eo={pausa:500,assentar:900,espia:150,limiteDialogo:8e3},_s="\\d[\\d.\\-]{3,}\\d\\/(?:19|20)\\d{2}-\\d{2}",Ls="00000.000000/0000-00",_n="Converter n\xFAmeros SEI em links";function Ms(e){return String(e).replace(/\d+|\D/g,o=>/\d/.test(o)?`\\d{${o.length}}`:o.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"))}function Rs(e){return new RegExp(`\\b(${e.map(o=>`\\d{${o}}`).join("|")})\\b`,"g")}function Ds(e){return new RegExp(`(?<![\\w./]|\\d-)(?:${e.join("|")})(?![\\w]|[./-]\\d)`,"g")}function Ns(e,o){let t=[];o.processo.lastIndex=0;for(let n=o.processo.exec(e);n!==null;n=o.processo.exec(e))t.push({numero:n[0],tipo:"processo",proprio:n[0]===o.processoAtual,inicio:n.index,fim:n.index+n[0].length});let r=t.slice();o.documento.lastIndex=0;for(let n=o.documento.exec(e);n!==null;n=o.documento.exec(e)){let i=n.index,s=i+n[0].length;r.some(u=>i<u.fim&&s>u.inicio)||t.push({numero:n[0],tipo:"documento",proprio:!1,inicio:i,fim:s})}return t.sort((n,i)=>n.inicio-i.inicio)}function pt(e){let o={};for(let t of e)o[t.numero]=(o[t.numero]??0)+1;return o}function qs(e,o,t){let r=e.slice(Math.max(0,o-40),o).replace(/\s+/g," "),n=e.slice(t,t+40).replace(/\s+/g," ");return`${o>40?"...":""}${r}\u2039${e.slice(o,t)}\u203A${n}${t+40<e.length?"...":""}`}function $s(e){let o=[],t=n=>{let i=n.pai??n.no,s=o.indexOf(i);return s===-1&&(o.push(i),s=o.length-1),s};return e.map(n=>({oc:n,chave:t(n)})).sort((n,i)=>n.chave!==i.chave?n.chave-i.chave:i.oc.inicio-n.oc.inicio).map(n=>n.oc)}var Ln=e=>e===1?"n\xFAmero":"n\xFAmeros";function Mn(e){return typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked")}function Rn(e,o){e.checked=o,o?e.setAttribute("checked","checked"):e.removeAttribute("checked")}var mt=e=>new Promise(o=>setTimeout(o,e)),ko=(e,o)=>String(e).slice(0,o),Dn={id:"link-sei-lote",globais(e){let o=e.adaptador,t=e.win,r=_=>Y(e.doc,_),n=()=>o.versao===5,i=!1,s=()=>e.win.location?.search??"";function u(){let _=t.dadosProcessoPro??{};if(_.propProcesso)return _;try{let C=new URLSearchParams(s()).get("id_procedimento"),p=typeof t.sessionStorageRestorePro=="function"?t.sessionStorageRestorePro("dadosSessionProcessoPro"):null;if(C&&Array.isArray(p)){for(let h of p)if(h?.propProcesso&&String(h.propProcesso.hdnIdProcedimento)===C)return h}}catch{}return _}function a(){let _=[],C=u().listDocumentos;for(let p of Array.isArray(C)?C:[]){let h=String(p?.nr_sei??"").replace(/\D/g,"");h.length>=5&&h.length<=12&&!_.includes(h.length)&&_.push(h.length)}return _.length?_.sort((p,h)=>p-h):[7,8]}function d(){let _=u().propProcesso;return _?String(_.txtProtocoloExibir||_.hdnProtocoloFormatado||"").trim():""}function l(){let _=d(),C=[_s];_.replace(/\D/g,"").length>=8&&C.unshift(Ms(_));let p=a();return{tamanhos:p,processoAtual:_,exemploProcesso:_||Ls,documento:Rs(p),processo:Ds(C)}}let m=(_,C)=>Ns(_,C).map(p=>({...p,trecho:qs(_,p.inicio,p.fim)}));function y(_){let C=[];try{C=Array.from(_.model.document.getRootNames())}catch{return[]}let p=e.win.INFRA_EDITOR_CONFIG?.rootsAttributes;return C.filter(h=>{if(h==="$graveyard"||p?.[h]?.somenteLeitura)return!1;let P=null;try{P=_.ui?.getEditableElement?.(h)}catch{P=null}return P??=e.doc.getElementById(h),!P?.classList.contains("ck-read-only")})}function v(_,C){let p=[];for(let h of y(_)){let P=_.model.document.getRoot(h);if(!P)continue;let I=_.model.createRangeIn(P).getItems();for(let A=I.next();!A.done;A=I.next()){let L=A.value;if(!L.is?.("$textProxy"))continue;let T=L.textNode?.parent,M=L.startOffset??0;for(let N of m(String(L.data??""),C))p.push({...N,pai:T,inicio:M+N.inicio,fim:M+N.fim})}}return p}function b(_){let C=o.getAllInstances().filter(p=>!o.somenteLeitura(p)&&!!o.getBodyContainer(p));return C.length?C:o.somenteLeitura(_)?[]:[_]}function c(_,C){for(let p of Array.from(_.childNodes))if(p.nodeType===3)C.push(p);else if(p.nodeType===1){let h=p.tagName.toLowerCase();h!=="a"&&h!=="script"&&h!=="style"&&c(p,C)}}function f(_,C){let p=[];for(let h of b(_)){let P=o.getBodyContainer(h);if(!P?.ownerDocument)continue;let I=[];c(P,I);for(let A of I)for(let L of m(A.nodeValue??"",C))p.push({...L,inst:h,no:A})}return p}let k=(_,C)=>n()?v(_,C):f(_,C);function x(_){return n()?y(_).length===0:b(_).length===0}async function w(_){let C=t.INFRA_EDITOR_CONFIG?.sei?.urlBuscarProtocoloSei;if(!C)return{erro:"O SEI n\xE3o exp\xF4s o endere\xE7o de consulta de protocolo"};try{let p=new URLSearchParams(s()),h=`idProtocoloDigitado=${encodeURIComponent(_)}&idProcedimento=${encodeURIComponent(p.get("id_procedimento")??"")}&idDocumento=${encodeURIComponent(p.get("id_documento")??"")}`,I=await(e.fetch??e.win.fetch.bind(e.win))(new URL(C,e.win.location.href).href,{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"},body:h}),A=new TextDecoder("iso-8859-1").decode(await I.arrayBuffer()),L=new e.win.DOMParser().parseFromString(A,"text/xml"),T=L.querySelector("erro");if(T)return{erro:T.getAttribute("descricao")||"Protocolo n\xE3o encontrado."};let M={};for(let N of Array.from(L.querySelectorAll("complemento")))M[N.getAttribute("nome")??""]=N.textContent??"";return M.IdProtocolo?{idProtocolo:M.IdProtocolo,formatado:M.ProtocoloFormatado||_,identificacao:M.Identificacao||""}:{erro:"Resposta do SEI sem o identificador do protocolo"}}catch(p){return{erro:`Falha ao consultar o SEI: ${ko(p,80)}`}}}async function E(_,C){let p=await w(C.numero);return p.erro||_.model.change(h=>{let P=h.createRange(h.createPositionAt(C.pai,C.inicio),h.createPositionAt(C.pai,C.fim)),I=h.createElement("SEILink",{id:`lnkSei${p.idProtocolo}`,text:p.formatado??C.numero});h.remove(P),h.insert(I,h.createPositionAt(C.pai,C.inicio))}),p}function S(_,C){let p=C.inst??_,h=t.CKEDITOR?.dom;if(!h||!C.no)throw new Error("CKEditor 4 indispon\xEDvel");p.focus();let P=new h.range(p.document),I=new h.text(C.no);P.setStart(I,C.inicio),P.setEnd(I,C.fim),p.getSelection()?.selectRanges([P]),o.execCommand(C.inst??_,"linkseiDialog")}async function D(){let _=Date.now()+Eo.limiteDialogo,C=()=>{try{return t.CKEDITOR?.dialog?.getCurrent()??null}catch{return null}};for(;C()&&Date.now()<=_;)await mt(Eo.espia);try{C()?.hide()}catch{}}async function H(_){let C=t.alert,p=[];t.alert=h=>{p.push(String(h))};try{return{resultado:await _(),avisos:p}}finally{t.alert=C}}function O(_,C,p,h,P){let I=pt(k(_,l()));for(let M of Object.keys(P))I[M]&&(I[M]=Math.max(0,I[M]-(P[M]??0)));let A=new Set(p.map(M=>M.numero)),L=h.length?String(h[0]).replace(/\s+/g," ").trim():"O SEI n\xE3o converteu este n\xFAmero",T=0;for(let M of C)(I[M.numero]??0)>0&&(I[M.numero]=(I[M.numero]??0)-1,T++,A.has(M.numero)||(p.push({numero:M.numero,motivo:L}),A.add(M.numero)));return{total:C.length,falhas:p,semLink:T}}async function $(_,C,p){let h=$s(C),P=[],I=async()=>{for(let A of h){if(n()){let L=await E(_,A);L.erro&&P.push({numero:A.numero,motivo:L.erro})}else try{S(_,A),await D()}catch(L){P.push({numero:A.numero,motivo:ko(L,90)})}await mt(Eo.pausa)}};try{let A=await H(I);return await mt(Eo.assentar),O(_,h,P,A.avisos,p)}catch(A){return O(_,h,P.concat([{numero:"-",motivo:ko(A,90)}]),[],p)}}function B(_,C){let p=0,h=0;for(let I of _)I.tipo==="processo"&&h++;p=_.length-h;let P=[];return p&&P.push(g("strong",{},String(p)),` de documento (${C.tamanhos.join(" ou ")} d\xEDgitos, como os documentos deste processo)`),h&&(P.length&&P.push(" e "),P.push(g("strong",{},String(h))," de processo")),P}function G(_){let C=_.total-_.semLink,p=P=>`${P} ${P===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}`;if(!_.falhas.length){r(`${p(C)} em link.`);return}let h=g("div",{class:"spro-resultados",id:"linkSeiLoteFalhas"},..._.falhas.map(P=>g("div",{class:"spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},P.numero,g("span",{class:"spro-selo aviso"},P.motivo))))));te(e.doc,{titulo:_n,largura:560,conteudo:re(g("div",{id:"linkSeiLoteResumo"},ce(`${C} de ${_.total} ${_.total===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}.`)),g("p",{class:"spro-subtitulo"},"Ficaram sem link"),h)})}function V(_,C,p,h,P){let I=C.some(Z=>Z.proprio),A=C.map((Z,ue)=>ge({class:"linkSeiLoteItem","data-i":String(ue),...Z.proprio?{}:{checked:"checked"}},g("span",{class:"spro-item-corpo"},g("b",{},Z.numero),g("small",{},Z.proprio?"este processo":Z.tipo),g("span",{class:"spro-trecho"},Z.trecho)))),L=g("div",{class:"spro-checklist",id:"linkSeiLoteLista"},...A),T=()=>Array.from(L.querySelectorAll("input.linkSeiLoteItem")),M=g("span",{id:"linkSeiLoteContagem",class:"spro-dica"}),N=()=>{let Z=T().filter(Mn).length;M.textContent=`${Z} de ${C.length} marcados`};L.addEventListener("change",N),N();let z=Re("Marcar todos",()=>{for(let Z of T())Rn(Z,!0);N()},{id:"linkSeiLoteTodos"}),Q=Re("Desmarcar todos",()=>{for(let Z of T())Rn(Z,!1);N()},{id:"linkSeiLoteNenhum"}),X=g("button",{type:"button",class:"spro-botao primario",id:"linkSeiLoteConverter"},"Converter"),oe=re(ce("Encontrei ",g("strong",{},String(C.length)),` ${Ln(C.length)} neste texto: `,...B(C,p),"."),ce(`Desmarque o que n\xE3o for documento ou processo do SEI.${I?" O n\xFAmero deste pr\xF3prio processo vem desmarcado.":""} Cada n\xFAmero marcado \xE9 uma consulta ao servidor.`),P>0?ce(`Foram listadas as primeiras ${ut} ocorr\xEAncias; converta e abra de novo para tratar as ${P} restantes.`):null,g("div",{class:"spro-barra"},g("div",{class:"spro-linha"},z,Q),M),L,g("div",{class:"spro-barra fim"},X));oe.id="linkSeiLoteBox";let ie=te(e.doc,{titulo:_n,largura:620,conteudo:oe});X.addEventListener("click",()=>{let Z=T().filter(Mn).map(ae=>C[Number.parseInt(ae.getAttribute("data-i")??"",10)]).filter(ae=>!!ae);if(ie.fechar(),!Z.length)return;let ue=pt(Z),de={};for(let ae of Object.keys(h))de[ae]=(h[ae]??0)-(ue[ae]??0);i=!0,r(`Convertendo ${Z.length} ${Ln(Z.length)}...`),$(_,Z,de).then(G).catch(ae=>r(`N\xE3o foi poss\xEDvel converter: ${ko(ae,90)}`)).finally(()=>{i=!1})})}function W(_){let C=o.getInstance(_);if(!C)return;if(i){r("J\xE1 h\xE1 uma convers\xE3o em andamento. Aguarde o fim para iniciar outra.");return}if(x(C)){o.recusarEscrita();return}let p=l(),h=k(C,p);if(!h.length){r(`Nenhum n\xFAmero de documento (${p.tamanhos.join(" ou ")} d\xEDgitos) ou de processo (como ${p.exemploProcesso}) foi encontrado no texto. Os que j\xE1 s\xE3o link n\xE3o entram na conta.`);return}let P=pt(h),I=Math.max(0,h.length-ut);I&&(h=h.slice(0,ut)),V(C,h,p,P,I)}return{converterNumerosSeiEmLotePro:W}}};function Os(e,o){return`<p class="Texto_Alinhado_Esquerda">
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
`}var Nn={id:"minuta-watermark",globais(e){let o=e.adaptador,t=e.win;function r(l,m){let y=e.win.DOMParser??globalThis.DOMParser,v=new y().parseFromString(`<!doctype html><html><body>${l}</body></html>`,"text/html");return m(v.body),v.body.innerHTML}function n(l,m){o.transformBodyHtml(l,y=>r(y,v=>{for(let b of Array.from(v.querySelectorAll(m))){let c=b.closest("p");c?.parentNode?c.parentNode.removeChild(c):b.parentNode?.removeChild(b)}}))}function i(){try{let l=t.dadosProcessoPro?.listDocumentos;if(!Array.isArray(l))return null;let m=new URL(e.win.location.href).searchParams.get("id_documento"),y=l.find(v=>v.id_protocolo===m)?.documento;return typeof y=="string"?y:null}catch{return null}}function s(l,m,y="minuta"){let v=o.getInstance();if(!v)return;let c=(i()?.toLowerCase().includes("modelo")??!1)||y==="modelo"?"MODELO":"MINUTA",f=Os(c,m);o.transformBodyHtml(v,k=>f+(k||"")),t.enableButtonSavePro?.()}function u(l){setTimeout(()=>{let m=o.findInBody(l,".minutaAncora")[0];if(!m)return;let y=[0,1,0,1];y.forEach((v,b)=>{setTimeout(()=>{m.style.opacity=String(v)},100*(b+1))}),setTimeout(()=>m.style.removeProperty("opacity"),100*(y.length+1)),m.scrollIntoView?.()},0)}function a(l){let m=o.getInstance(l);if(!m)return;let y=o.findInBody(m,".minutaAncora");if(y.length===0){s(null,"manual");return}let b=y.map(c=>c.textContent??"").join("").includes("MINUTA")?"modelo":"minuta";n(m,".minutaAncora"),s(null,"manual",b),u(m)}function d(){let l=o.getInstance();if(!l)return;i()?.toLowerCase().includes("minuta")?o.findInBody(l,".minutaAncora").length===0&&s(null,"auto"):o.findInBody(l,'.minutaAncora[data-type="auto"]').length>0&&n(l,'.minutaAncora[data-type="auto"]')}return{getMinutaWatermark:a,insertMinutaWatermark:s,insertAutomaticMinutaWatermark:d}}};var Hs=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function qn(e){let o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!o)return"";let[t,r,n]=[Number(o[1]),Number(o[2]),Number(o[3])],i=new Date(t,r-1,n);return i.getFullYear()!==t||i.getMonth()!==r-1||i.getDate()!==n?"":`${n} de ${Hs[r-1]} de ${t}`}function gt(e){let o=f=>ne(f),t=f=>f!=="",r=t(e.nome)?`, ${o(je(e.nome.trim()))}`:"",n=o(e.sobrenome.toUpperCase()),i=t(e.titulo)?`. <strong>${o(je(e.titulo.trim()))}</strong>`:"",s=t(e.edicao)?`. ${o(e.edicao)}. ed.`:"",u=t(e.local)?`, ${o(je(e.local.trim()))}`:"",a=t(e.editora)?`: ${o(je(e.editora.trim()))}`:"",d=t(e.ano)?`, ${o(e.ano)}`:"",l=t(e.volume)?`, v. ${o(e.volume)}`:"",m=t(e.paginas)?`. p.${o(e.paginas)}`:"",y=t(e.link)&&ve(e.link)?`. Dispon\xEDvel em: <a href="${o(e.link)}" target="_blank">&lt;${o(e.link)}&gt;</a>`:"",v=qn(e.data),b=v?`. Acesso em: ${v}`:"",c=n+r+i+s+u+a+d+l+m+y+b;return c===""?"":`${c}.`}var bt="ntRodape_item",Ve="ntRodape_footer",On=".ntRodape_item, .ntRodape, .ntRodape_tr",Hn='<p class="Tabela_Texto_Alinhado_Esquerda ntRodape_tr">____________________________</p>';function zn(e,o){let t=ne(e);return`<p class="Tabela_Texto_Alinhado_Esquerda ntRodape"><a name="footer_${t}" href="#item_${t}" class="anchorRefInternaPro"><span class="ntRodape_footer ancoraSei" data-ntrodape-ref="${t}" data-ntrodape="?" contenteditable="false">[?]</span></a> ${o}</p>`}function Bn(e){let o=ne(e);return`<sup><a href="#footer_${o}" name="item_${o}" class="anchorRefInternaPro"><span class="ntRodape_item ancoraSei" data-ntrodape="?" data-ntrodape-ref="${o}" contenteditable="false">[?]</span></a></sup> `}function Fn(e,o=new Set){let t=new Map,r=0;for(let s of e)s.tipo==="item"&&(r+=1,t.set(s.ref,r));let n=[],i=[];for(let s of e){if(s.tipo!=="footer")continue;let u=t.get(s.ref);u!==void 0?n.push({ref:s.ref,chave:u}):o.has(s.ref)?n.push({ref:s.ref,chave:Number.isFinite(s.numero)?s.numero:Number.MAX_SAFE_INTEGER}):i.push(s.ref)}return n.sort((s,u)=>s.chave-u.chave),{numeroDe:t,ordem:n.map(s=>s.ref),orfaos:i}}var ft=e=>e.getAttribute("data-ntrodape-ref")??"";function jn(e,o=new Set){let t=Array.from(e.querySelectorAll(`.${bt}[data-ntrodape-ref]`)),r=Array.from(e.querySelectorAll("p.ntRodape")).filter(u=>u.querySelector(`.${Ve}[data-ntrodape-ref]`)),n=u=>Number.parseInt(u.querySelector(`.${Ve}`)?.getAttribute("data-ntrodape")??"",10),i=Fn([...t.map(u=>({tipo:"item",ref:ft(u)})),...r.map(u=>({tipo:"footer",ref:ft(u.querySelector(`.${Ve}`)),numero:n(u)}))],o);t.forEach((u,a)=>{u.setAttribute("data-ntrodape",String(a+1)),u.textContent=`[${a+1}]`});let s=new Map;for(let u of r){let a=ft(u.querySelector(`.${Ve}`)),d=i.numeroDe.get(a),l=u.querySelector(`.${Ve}`);d!==void 0&&(l.setAttribute("data-ntrodape",String(d)),l.textContent=`[${d}]`),u.remove(),s.set(a,u)}for(let u of i.ordem){let a=s.get(u);a&&e.append(a)}if(!i.ordem.length)for(let u of e.querySelectorAll(".ntRodape_tr"))u.remove();return i}function Qn(e){for(let o of e.querySelectorAll(".ntRodape, .ntRodape_tr"))o.remove();for(let o of e.querySelectorAll(`.${bt}[data-ntrodape-ref]`))(o.closest("sup")??o).remove();for(let o of e.querySelectorAll('a[href^="#footer_"], a[href^="#item_"]'))o.remove()}var $n=e=>e.getAttribute?.("htmlSpan")?.classes??[],zs=e=>e.getAttribute?.("htmlPAttributes")?.classes??[];function Un(e,o){let t={itens:[],textos:[],rodapes:[],separadores:[]};for(let r of e.createRangeIn(o).getItems())if(r.is("$textProxy")||r.is("$text")){let n=$n(r);n.includes(bt)?(t.itens.push(r),t.textos.push({no:r,tipo:"item"})):n.includes(Ve)&&t.textos.push({no:r,tipo:"rodape"})}else if(r.is("element")&&r.parent===o){let n=zs(r);if(n.includes("ntRodape_tr"))t.separadores.push(r);else if(n.includes("ntRodape")){let s=Array.from(e.createRangeIn(r).getItems()).find(u=>(u.is("$textProxy")||u.is("$text"))&&$n(u).includes(Ve))?.getAttribute("htmlSpan")?.attributes??{};s["data-ntrodape-ref"]&&t.rodapes.push({bloco:r,ref:s["data-ntrodape-ref"],numero:Number.parseInt(s["data-ntrodape"],10)})}}return t}function Bs(e,o,t){let r=o.getAttribute("htmlSpan")??{},n=`[${t}]`;if(o.data===n&&r.attributes?.["data-ntrodape"]===String(t))return;let i=Object.fromEntries(o.getAttributes());i.htmlSpan={...r,attributes:{...r.attributes,"data-ntrodape":String(t)}};let s=e.createRangeOn(o),u=s.start;e.remove(s),e.insertText(n,i,u)}function Vn(e,o,t=new Set){let r={numeroDe:new Map,ordem:[],orfaos:[]};return e.model.change(n=>{let i=Un(n,o),s=d=>d.getAttribute("htmlSpan")?.attributes?.["data-ntrodape-ref"]??"";r=Fn([...i.itens.map(d=>({tipo:"item",ref:s(d)})),...i.rodapes.map(d=>({tipo:"footer",ref:d.ref,numero:d.numero}))],t);let u=[],a=0;for(let d of i.textos)if(d.tipo==="item")a+=1,u.push({no:d.no,n:a});else{let l=r.numeroDe.get(s(d.no));l!==void 0&&u.push({no:d.no,n:l})}for(let d of[...u].reverse())Bs(n,d.no,d.n);for(let d of r.orfaos){let l=i.rodapes.find(m=>m.ref===d);l&&n.remove(n.createRangeOn(l.bloco))}for(let d of r.ordem){let l=i.rodapes.find(m=>m.ref===d);l&&n.move(n.createRangeOn(l.bloco),n.createPositionAt(o,"end"))}if(!r.ordem.length)for(let d of i.separadores)n.remove(n.createRangeOn(d))}),r}function Gn(e,o){e.model.change(t=>{let r=Un(t,o),n=[...r.itens,...r.rodapes.map(i=>i.bloco),...r.separadores];for(let i of[...n].reverse())t.remove(t.createRangeOn(i))})}function co(e,o){if(!e?.model||!e.editing||!o)return null;for(let t of Array.from(e.model.document.roots??[]))if(!(!t||t.rootName==="$graveyard"))try{let r=e.editing.view.document.getRoot(t.rootName);if(r&&e.editing.view.domConverter.mapViewToDom(r)===o)return t}catch{}return null}function Wn(e,o,t){let r=new Set;for(let n of Array.from(e.model.document.roots??[]))if(!(!n||n===o||n.rootName==="$graveyard"))for(let i of t(e.data.get({rootName:n.rootName})))r.add(i);return r}var Fs='a[href^="#RefPro_"], a[href^="#footer_"], a[href^="#item_"]',Kn=new WeakSet,Jn=new WeakSet,ht=e=>e.replace(/["\\]/g,"\\$&");function js(e,o){let t=e.querySelector(`[name="${ht(o)}"], [id="${ht(o)}"]`);if(t)return t;let r=/^(item|footer)_(.+)$/.exec(o);return r?e.querySelector(`.ntRodape_${r[1]}[data-ntrodape-ref="${ht(r[2]??"")}"]`):null}function Ne(e){if(e.adaptador.versao!==5)for(let t of e.adaptador.getAllInstances())Jn.has(t)||(Jn.add(t),e.adaptador.on(t,"contentDom",()=>Ne(e)));let o=e.adaptador.versao===5?[e.doc]:e.adaptador.getAllInstances().map(t=>e.adaptador.getBodyContainer(t)?.ownerDocument);for(let t of o)!t||Kn.has(t)||(Kn.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(Fs);if(!n)return;let i=js(t,(n.getAttribute("href")??"").slice(1));(i?.closest("p")??i)?.scrollIntoView?.({behavior:"smooth",block:"center"})}))}var Qs=[["nome","nr_Nome"],["sobrenome","nr_Sobrenome"],["titulo","nr_Titulo"],["edicao","nr_Edicao"],["ano","nr_Ano"],["local","nr_Local"],["editora","nr_Editora"],["volume","nr_Volume"],["paginas","nr_Paginas"],["link","nr_Link"],["data","nr_Data"]],Xn={id:"nota-rodape",globais(e){let o=e.adaptador,t=c=>Y(e.doc,c),r=c=>o.getBodyContainer(c),n=c=>o.findInBody(c,On).length>0;function i(c,f){let k=o.versao===5?Je(e,f):o.somenteLeitura(c);return k&&o.recusarEscrita(),k}function s(c){let f=e.doc.createElement("div");return f.append(...ye(e.doc,c)),Array.from(f.querySelectorAll(".ntRodape_item[data-ntrodape-ref]")).map(k=>k.getAttribute("data-ntrodape-ref")??"")}function u(c){if(o.versao===5){let f=co(c,r(c));f&&Vn(c,f,Wn(c,f,s))}else{let f=r(c);f&&jn(f)}}function a(c){let k=typeof c=="object"&&c!==null&&("model"in c||o.getAllInstances().includes(c))?c:o.getInstance();if(!k)return!1;let x=o.versao===5?co(k,r(k)):null;return o.versao===5&&!x?(t("N\xE3o foi poss\xEDvel localizar o corpo do documento para atualizar as notas."),!1):i(k,x)?!1:(o.withEdit(k,()=>u(k)),!0)}function d(c){let f=c??o.getInstance();if(f){if(!n(f)){t("O documento n\xE3o tem notas de rodap\xE9.");return}a(f)&&(Ne(e),t("Notas de rodap\xE9 atualizadas com sucesso"))}}function l(c,f){let k=f??o.getInstance();if(!k)return;if(!n(k)){t("O documento n\xE3o tem notas de rodap\xE9.");return}let x=o.versao===5?co(k,r(k)):null;if(o.versao===5&&!x){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para remover as notas.");return}i(k,x)||(o.withEdit(k,()=>{if(o.versao===5)Gn(k,x);else{let w=r(k);w&&Qn(w)}}),t("Notas de rodap\xE9 removidas com sucesso"))}function m(c,f){let k=f??o.getInstance();if(!k||c.trim()==="")return;let x=o.versao===5?co(k,r(k)):null;if(o.versao===5&&!x){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para inserir a nota.");return}if(i(k,x))return;let w=Me(16);o.withEdit(k,()=>{if(o.versao===5){let E=k;E.model.document.selection.getFirstPosition()?.root!==x&&E.model.change(S=>S.setSelection(x,"end"))}o.findInBody(k,".ntRodape_tr").length||o.appendToBody(k,Hn),o.appendToBody(k,zn(w,c)),o.insertHtml(k,Bn(w)),u(k)}),Ne(e)}function y(c){let f=k=>(c.querySelector(`#${k}`)?.value??"").toString();return Object.fromEntries(Qs.map(([k,x])=>[k,f(x)]))}function v(c){let f=c??e.doc,k=f.querySelector("#nrABNTResult");k&&k.replaceChildren(...ye(e.doc,gt(y(f))))}function b(c){let f=c??o.getInstance();if(!f)return;let k=[["livre","Texto livre"],["abnt","Padr\xE3o ABNT"],["atualizar","Atualizar notas"],["remover","Remover notas"]],x=null,w=G=>{x&&(G==="livre"||G==="abnt"?x.removeAttribute("hidden"):x.setAttribute("hidden",""))},E=g("textarea",{id:"textNotaRodape",rows:"4",placeholder:"Digite o texto da nota de rodap\xE9"}),S=(G,V,W="text",_={})=>j(G,{para:V,largo:_.largo},g("input",{type:W,id:V,autocomplete:"off",..._.placeholder?{placeholder:_.placeholder}:{}})),D=qe({id:"nrABNTResult"},{vazio:"A nota formatada aparece aqui"});D.classList.add("texto");let H=re(le("duas",S("Nome do autor","nr_Nome"),S("Sobrenome do autor","nr_Sobrenome")),S("T\xEDtulo da publica\xE7\xE3o","nr_Titulo"),le("tres",S("Edi\xE7\xE3o","nr_Edicao","number"),S("Ano","nr_Ano","number"),S("Volume","nr_Volume","number")),le("duas",S("Local (cidade)","nr_Local"),S("Editora","nr_Editora")),le("duas",S("P\xE1ginas (inicial-final)","nr_Paginas"),S("Data do acesso","nr_Data","date")),S("Link da publica\xE7\xE3o","nr_Link","text",{placeholder:"https://"}),j("Nota formatada",{},D));H.classList.add("compacto");let O={livre:j("Texto da nota de rodap\xE9",{para:"textNotaRodape"},E),abnt:H,atualizar:g("div",{class:"spro-form"},ce("Atualiza a numera\xE7\xE3o e a ordem das notas de rodap\xE9 que j\xE1 existem no documento."),g("div",{},g("button",{type:"button",id:"btnNrUpdate",class:"spro-botao",onclick:()=>d(f)},"Atualizar notas"))),remover:g("div",{class:"spro-form"},ce("Remove todas as notas de rodap\xE9 do documento. Ctrl+Z desfaz."),g("div",{},g("button",{type:"button",id:"btnNrRemove",class:"spro-botao perigo",onclick:()=>{l(null,f),B.fechar()}},"Remover todas")))},$=we("nt",k,O,w);x=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let G=(D.textContent??"").trim()?gt(y(H)):"",V=E.value.trim(),W=G||ne(V).replace(/\r?\n/g,"<br>");if(!W){t("Digite o texto da nota de rodap\xE9.");return}m(W,f),B.fechar()}},"Inserir");for(let G of H.querySelectorAll("input"))G.addEventListener("input",()=>v(H)),G.addEventListener("change",()=>v(H));let B=te(e.doc,{titulo:"Inserir nota de rodap\xE9",largura:640,conteudo:g("div",{class:"spro-form"},$.barra,g("div",{},...$.paineis),g("div",{class:"spro-dialogo-rodape"},x))});$.selecionar("livre"),E.focus({preventScroll:!0})}return{getNotaRodape(c){let f=o.getInstance(c);f&&b(f)},getDialogNotaRodape:()=>{},openDialogNotaRodape:b,removeNtRodape:l,updateNrABNT:v,insertNtRodape:m,updateNtRodape:d,reorderNtRodape:a}},iniciar(e){Ne(e)}};var Zn="seipro-numero-lista-fonte";function ea(e,o){for(let t of Array.from(e.styleSheets)){let r=null;try{r=t.cssRules}catch{continue}let n=i=>{for(let s of Array.from(i)){let u=s,a=s;u.cssRules&&!a.selectorText?n(u.cssRules):a.selectorText&&a.style&&o(a)}};r&&n(r)}}function oa(e){let o=e.trim().match(/^(?:p)?\.([\w\u00C0-\u017F-]+)(?:::?before)?$/);return o?o[1]:null}function Us(e){let o=new Set;return ea(e,t=>{let r=t.style;if(r.counterReset&&r.counterReset!=="none"||r.counterIncrement&&r.counterIncrement!=="none"||/counter\(/.test(r.content||""))for(let i of t.selectorText.split(",")){let s=oa(i);s&&o.add(s)}}),o}function Vs(e,o){if(!e?.is?.("element","paragraph"))return!1;let t=e.getAttribute("estilo");return t&&o.has(t)?!0:!!e.getAttribute("htmlPAttributes")?.classes?.some(n=>o.has(n))}function Gs(e){if(Array.from(e.getAttributeKeys()).some(r=>r!=="htmlDivAttributes"))return!1;let t=e.getAttribute("htmlDivAttributes");return!t||!t.classes?.length&&!(t.styles&&Object.keys(t.styles).length)&&!(t.attributes&&Object.keys(t.attributes).length)}function Yn(e,o,t){let r=[];for(let n of o.model.document.getRootNames()){let i=o.model.document.getRoot(n);if(i?.isAttached())for(let{item:s}of e.createRangeIn(i).getWalker({ignoreElementEnd:!0}))s.is("element","htmlDiv")&&Gs(s)&&Array.from(s.getChildren()).some(u=>Vs(u,t))&&r.push(s)}return r}function Ws(e,o){if(!e||e.__seiProNumeracao)return;e.__seiProNumeracao=!0;let t=null,r=()=>(t||(t=Us(o)),t);e.model.document.registerPostFixer(n=>{let i=Yn(n,e,r());for(let s of i.reverse())n.unwrap(s);return i.length>0}),e.model.enqueueChange({isUndoable:!1},n=>{for(let i of Yn(n,e,r()).reverse())n.unwrap(i)})}function Ks(e,o){let t=[];return ea(e,r=>{let n=oa(r.selectorText);if(!n||!r.style.fontFamily||/::?before$/.test(r.selectorText))return;let i=r.style.fontSize?`font-size:${r.style.fontSize};`:"";t.push(`.ck-content ol.infra-editor__lista li:has(> p.${o(n)}:first-child)::before{font-family:${r.style.fontFamily};${i}}`)}),t.join(`
`)}function Js(e,o){if(e.getElementById(Zn))return;let t=o.CSS?.escape??(i=>i),r=Ks(e,t);if(!r)return;let n=e.createElement("style");n.id=Zn,n.textContent=r,e.head.appendChild(n)}var ta={id:"numeracao-estilos",globais:()=>({}),iniciar(e){if(e.adaptador.versao===5)try{e.checkOpcao("numeracaosubitens")&&Ws(e.adaptador.getInstance(),e.doc),e.checkOpcao("numerolistafonte")&&Js(e.doc,e.win)}catch{}}};function wo(e,o,t,r){let n=e.adaptador.getInstance(o);if(!n)return;let i=e.adaptador.getSelectionParagraph(n);if(i){if(e.adaptador.somenteLeitura(n)){e.adaptador.recusarEscrita();return}e.adaptador.withEdit(n,()=>{e.adaptador.insertHtmlBefore(n,i,t),r?.(n,i)})}}var Xs='<div class="pageBreakPro" style="page-break-after: always"></div>',ra={id:"page-break",globais:e=>({getPageBreak:o=>wo(e,o,Xs)})};var na="/sei/modulos/pesquisa/",vt="frmCheckerProcessoPublicoPro",Zs=60,Ys=500;function el(e,o,t,r){let n=[];for(let s of e.querySelectorAll("#tblDocumentos tr.infraTrClara")){let u=[...s.querySelectorAll("td")].map(c=>(c.textContent??"").trim()),a=s.querySelector("a.ancoraPadraoAzul")?.getAttribute("onclick")??"",d=/'([^']+)'/.exec(a)?.[1],l=d?`${o}${na}${d}`:"",m=u[2]??"",y=u[1]??"",v=`${ne(m)}&nbsp;(${ne(r)}${ne(y)})`,b=l===""||!ve(l);n.push({html:b?v:`<a class="ancoraSei" href="${ne(l)}" target="_blank">${v}</a>`,rotulo:`${m} (${r}${y})${b?" [documento restrito]":""}`,restrito:b})}let i=(e.querySelector("#tblCabecalho tr.infraTrClara")?.querySelectorAll("td")[1]?.textContent??"").trim();return i&&n.push({html:ve(t)?`<a class="ancoraSei" href="${ne(t)}" target="_blank">${ne(i)}</a>`:ne(i),rotulo:`${i} (o processo)`,restrito:!1}),n}var aa={id:"processo-publico",globais(e){let o=e.adaptador,t=e.win,r=y=>Y(e.doc,y),n=()=>e.win.location?.origin??"",i=()=>`${n()}/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`,s=y=>new Promise(v=>setTimeout(v,y)),u=y=>new e.win.DOMParser().parseFromString(y,"text/html");function a(){let y=e.doc.getElementById(vt);return y||(y=e.doc.createElement("iframe"),y.id=vt,y.setAttribute("style","width:1px;height:1px;position:absolute;top:-100px;display:none;"),y.setAttribute("tabindex","-1"),y.setAttribute("scrolling","no"),e.doc.body.append(y)),y}let d=()=>{try{return e.doc.getElementById(vt)?.contentDocument??null}catch{return null}};async function l(y){for(let v=0;v<Zs;v+=1){let b=d(),c=b?y(b):null;if(c)return c;await s(Ys)}return null}function m(y){try{t.setParamEditor?.(y)}catch{}let v=o.getInstance(y);if(!v)return;let b=g("input",{type:"text",id:"processoPub",autocomplete:"off",placeholder:"N\xFAmero do processo"});b.value=t.dadosProcessoPro?.listAndamento?.processo??"";let c=g("input",{type:"text",id:"captchaPub",autocomplete:"off",placeholder:"C\xF3digo da imagem"}),f=qe({id:"searchPub_captcha"},{vazio:"Carregando o c\xF3digo\u2026"}),k=g("p",{id:"searchPub_result",class:"spro-dica",style:"flex:1;"}),x=g("div",{id:"listaDocPublico",class:"spro-checklist",role:"radiogroup","aria-label":"Documentos do processo"}),w=j("Documentos do processo",{largo:!0},x);w.setAttribute("hidden","");let E=[],S=0,D=g("button",{type:"button",id:"searchPub_search",class:"spro-botao"},fe("busca",15),"Pesquisar"),H=g("button",{type:"button",class:"spro-botao primario",disabled:""},"Inserir"),O=(C,p="")=>{k.textContent=p,C?D.setAttribute("disabled",""):D.removeAttribute("disabled")},$=()=>{t.delayCrash=!1,O(!1,"N\xE3o foi poss\xEDvel usar a pesquisa p\xFAblica agora. Tente de novo.")};async function B(){S+=1;let C=S;f.replaceChildren(),c.value="",O(!0,"Carregando o c\xF3digo de verifica\xE7\xE3o\u2026");let p=a();p.src=i();let h=await l(I=>I.querySelector("#seiSearch")?I.querySelector("#lblCaptcha img")?.getAttribute("src")??I.querySelector("#imgCaptcha")?.getAttribute("src")??null:null);if(C!==S)return;if(!h){O(!1,"N\xE3o foi poss\xEDvel carregar a pesquisa p\xFAblica. Tente de novo.");return}let P=g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Outro c\xF3digo","aria-label":"Outro c\xF3digo",onclick:()=>void B()},fe("atualizar",15));f.replaceChildren(g("img",{src:h,alt:"C\xF3digo de verifica\xE7\xE3o"}),P),O(!1,""),c.focus({preventScroll:!0})}async function G(){let C=b.value.trim(),p=c.value.trim();if(!C||!p){r("Digite o processo e o c\xF3digo da imagem.");return}t.delayCrash=!0,w.setAttribute("hidden",""),H.setAttribute("disabled",""),O(!0,"Pesquisando\u2026");let h=d();if(!h){O(!1,"A pesquisa p\xFAblica n\xE3o est\xE1 carregada."),t.delayCrash=!1;return}let P=h.querySelector("#txtCaptcha")??h.querySelector("#txtInfraCaptcha"),I=h.querySelector("#txtProtocoloPesquisa");I&&(I.value=C),P&&(P.value=p),h.querySelector("#sbmPesquisar")?.click(),await s(800);let A=await l(L=>L.querySelector("#conteudo a.protocoloNormal")?.getAttribute("href")??null);if(t.delayCrash=!1,!A){O(!1,"Processo n\xE3o encontrado ou c\xF3digo incorreto. Confira e tente com outro c\xF3digo."),B().catch($);return}await V(`${n()}${na}${A}`)}async function V(C){try{let p=await(e.fetch??e.win.fetch.bind(e.win))(C),h=u(await p.text());E=el(h,n(),C,t.getCitacaoDoc?.()??"SEI n\xBA ")}catch{O(!1,"N\xE3o foi poss\xEDvel ler o processo. Tente de novo.");return}x.replaceChildren(...E.map((p,h)=>ge({name:"docPublico",value:String(h),...h===0?{checked:"checked"}:{}},p.rotulo,"radio"))),w.removeAttribute("hidden"),H.removeAttribute("disabled"),O(!1,E.length?`${E.length} ${E.length===1?"item encontrado":"itens encontrados"}.`:"O processo n\xE3o tem documentos p\xFAblicos.")}D.addEventListener("click",()=>void G().catch($)),c.addEventListener("keydown",C=>{C.key==="Enter"&&(C.preventDefault(),G().catch($))}),H.addEventListener("click",()=>{let C=[...x.querySelectorAll("input")].find(h=>typeof h.checked=="boolean"?h.checked:h.hasAttribute("checked")),p=C?E[Number(C.getAttribute("value"))]:void 0;if(!p){r("Escolha o documento a inserir.");return}o.withEdit(v,()=>o.insertHtml(v,p.html)),_.fechar()});let W=re(j("Processo",{para:"processoPub"},b),le("duas",j("Imagem de verifica\xE7\xE3o",{},f),j("Digite o c\xF3digo da imagem",{para:"captchaPub"},c)),g("div",{class:"spro-barra fim"},k,D),w,g("div",{class:"spro-dialogo-rodape"},H)),_=te(e.doc,{titulo:"Adicionar link de documento p\xFAblico",largura:640,conteudo:W,aoFechar:()=>{S+=1,t.delayCrash=!1}});B().catch($)}return{getCheckerProcessoPublicoPro:a,openDialogProcessoPublicoPro:m}}};function ia(e,o,t){let r=e.jQuery,n=r?.(o).qrcode;if(!r||typeof n!="function")return null;o.replaceChildren();try{r(o).qrcode?.(t)}catch{return o.replaceChildren(),null}return o.querySelector("img, canvas")}var uo={"QrPro-size":"140","QrPro-fill":"#333333","QrPro-background":"#ffffff","QrPro-minversion":"6","QrPro-eclevel":"L","QrPro-quiet":"1","QrPro-radius":"50","QrPro-mode":"0","QrPro-msize":"20","QrPro-mposx":"50","QrPro-mposy":"50","QrPro-font":"Arial","QrPro-fontcolor":"#ff9818"},ol=[["QrPro-size"," px"],["QrPro-minversion",""],["QrPro-quiet","m\xF3dulo"],["QrPro-radius","%"],["QrPro-msize","%"],["QrPro-mposx","%"],["QrPro-mposy","%"]],tl=["Arial","Helvetica","Times","Times New Roman","Courier","Courier New","Verdana","Tahoma","Impact"],rl=[["0","Normal"],["1","Etiqueta em faixa"],["2","Etiqueta em caixa"],["3","Imagem em faixa"],["4","Imagem em caixa"]],nl=[["L","Baixo (7%)"],["M","M\xE9dio (15%)"],["Q","1/4 (25%)"],["H","Alto (30%)"]],sa={id:"qr-code",globais(e){let o=e.adaptador,t=E=>Y(e.doc,E),r=E=>e.doc.querySelector(E),n=E=>r(`#${E}`)?.value??"",i=()=>e.win.NAMESPACE_SPRO??"SEI Pro",s=()=>`${e.base}icons/menu/seipro.png`,u=(E,S,D,H)=>ro({id:E,min:S,max:D,step:H,value:uo[E]??""}),a=E=>g("p",{class:"spro-subtitulo"},E);function d(){let E=Vo({id:"optionsQrAdvanced",style:"display:none;"},a("Tamanho e margens"),le("duas",j("Tamanho do QR",{para:"QrPro-size",valor:"140 px"},u("QrPro-size",100,500,50)),j("Vers\xE3o",{para:"QrPro-minversion",valor:"6"},u("QrPro-minversion",1,10,1)),j("Margem de folga",{para:"QrPro-quiet",valor:"1 m\xF3dulo"},u("QrPro-quiet",0,4,1)),j("Raio de canto",{para:"QrPro-radius",valor:"50%"},u("QrPro-radius",0,50,10))),a("Cores"),le("duas",j("Preenchimento",{para:"QrPro-fill"},no({id:"QrPro-fill",value:uo["QrPro-fill"]??""})),j("Fundo",{para:"QrPro-background"},no({id:"QrPro-background",value:uo["QrPro-background"]??""}),ge({id:"QrPro-background-transparent"},"Fundo transparente"))),a("Corre\xE7\xE3o e modo"),le("duas",j("Corre\xE7\xE3o de erros",{para:"QrPro-eclevel"},g("select",{id:"QrPro-eclevel"},...nl.map(([D,H])=>g("option",{value:D},H)))),j("Modo",{para:"QrPro-mode"},g("select",{id:"QrPro-mode"},...rl.map(([D,H])=>g("option",{value:D},H))))),g("div",{class:"QrMode-etiqueta QrMode-imagem",style:"display:none;"},le("tres",j("Tamanho da etiqueta",{para:"QrPro-msize",valor:"20%"},u("QrPro-msize",0,40,1)),j("Posi\xE7\xE3o X",{para:"QrPro-mposx",valor:"50%"},u("QrPro-mposx",0,100,1)),j("Posi\xE7\xE3o Y",{para:"QrPro-mposy",valor:"50%"},u("QrPro-mposy",0,100,1)))),g("div",{class:"QrMode-etiqueta",style:"display:none;"},le("tres",j("Nome da fonte",{para:"QrPro-font"},g("select",{id:"QrPro-font"},...tl.map(D=>g("option",{value:D},D)))),j("Cor da fonte",{para:"QrPro-fontcolor"},no({id:"QrPro-fontcolor",value:uo["QrPro-fontcolor"]??""})),j("Etiqueta",{para:"QrPro-label"},g("input",{id:"QrPro-label",type:"text",value:i()})))),g("div",{class:"QrMode-imagem",style:"display:none;"},j("Imagem",{para:"QrPro-image",dica:"A imagem entra no QR conforme o modo escolhido."},g("input",{id:"QrPro-image",type:"file",accept:"image/*"})),g("img",{id:"QrPro-img-buffer",style:"display:none",src:s(),alt:""}))),S=Re("Restaurar padr\xF5es",()=>m(),{id:"QrPro-reset"});return S.style.display="none",g("div",{id:"qrCodeLab",class:"spro-form spro-lateral"},qe({id:"qrCodeResult"},{vazio:"A pr\xE9via do QR aparece aqui",xadrez:!1}),g("div",{class:"spro-barra"},Re("Op\xE7\xF5es avan\xE7adas",()=>l(),{id:"toggleOptionsQR",expansivel:!0}),S),E)}function l(){let E=r("#optionsQrAdvanced");if(!E)return;E.style.display=E.style.display==="none"?"":"none";let S=r("#qrCodeLab");E.style.display===""?S?.setAttribute("data-aberto",""):S?.removeAttribute("data-aberto");let D=r("#QrPro-reset");D&&(D.style.display=E.style.display)}function m(){for(let[H,O]of Object.entries(uo)){let $=r(`#${H}`);$&&($.value=O)}let E=r("#QrPro-label");E&&(E.value=i());let S=r("#QrPro-background-transparent");S&&(S.checked=!1,S.removeAttribute("checked")),r("#QrPro-img-buffer")?.setAttribute("src",s());let D=r("#qrCodeLab");D&&Ue(D),k()}function y(E){r("#tipQrCodeUrl")?.remove();let S=r("#qrCodeResult");if(E===""||!ve(E)||E.length<=50||!S)return;let D=g("div",{id:"tipQrCodeUrl",class:"spro-aviso-inline"},g("span",{},"Endere\xE7o longo deixa o QR denso e dif\xEDcil de ler."),Re("Gerar link curto",()=>b()));S.before(D)}function v(E){let S=r("#qrCodeText");S&&(S.value=E),k()}function b(){let E=n("qrCodeText").trim(),S=e.win.ajaxTinyUrl;if(typeof S!="function"){t("O servi\xE7o de link curto n\xE3o est\xE1 dispon\xEDvel.");return}Promise.resolve(S(E,"","setinput")).catch(()=>t("Erro: n\xE3o foi poss\xEDvel gerar o link curto"))}function c(){let E=r("#qrCodeLab");if(E)for(let[S,D]of ol){let H=n(S);Qe(E,S,D==="m\xF3dulo"?`${H} ${H==="1"?"m\xF3dulo":"m\xF3dulos"}`:`${H}${D}`)}}function f(E){let S=D=>Number.parseInt(n(D),10);return{render:"image",ecLevel:n("QrPro-eclevel"),minVersion:S("QrPro-minversion"),fill:n("QrPro-fill"),background:r("#QrPro-background-transparent:checked")?null:n("QrPro-background"),text:E,size:S("QrPro-size"),radius:S("QrPro-radius")*.01,quiet:S("QrPro-quiet"),mode:S("QrPro-mode"),mSize:S("QrPro-msize")*.01,mPosX:S("QrPro-mposx")*.01,mPosY:S("QrPro-mposy")*.01,label:n("QrPro-label"),fontname:n("QrPro-font"),fontcolor:n("QrPro-fontcolor"),image:r("#QrPro-img-buffer")}}function k(){let E=r("#qrCodeResult");if(!E)return;E.replaceChildren(),E.classList.toggle("xadrez",r("#QrPro-background-transparent:checked")!==null);for(let H of e.doc.querySelectorAll(".QrMode-etiqueta, .QrMode-imagem"))H.style.display="none";c();let S=n("QrPro-mode");if(S==="1"||S==="2")for(let H of e.doc.querySelectorAll(".QrMode-etiqueta"))H.style.display="";else if(S==="3"||S==="4")for(let H of e.doc.querySelectorAll(".QrMode-imagem"))H.style.display="";let D=n("qrCodeText");D!==""&&!ia(e.win,E,f(D))&&t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),y(D)}function x(E,S){let D=S??o.getInstance();if(!D)return!1;let H=r("#qrCodeResult img")?.getAttribute("src")??"";return/^data:image\/(png|jpeg|gif|webp);base64,/i.test(H)?o.somenteLeitura(D)?(o.recusarEscrita(),!1):(o.withEdit(D,()=>o.insertHtml(D,`<img src="${ne(H)}" alt="${ne(E)}">`)),!0):(t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),!1)}function w(E){let S=E??o.getInstance();if(!S)return;let D=g("input",{type:"text",id:"qrCodeText",placeholder:"Endere\xE7o, texto ou qualquer dado",autocomplete:"off"}),H=(o.getSelectedText(S)||String(e.win.getSelection?.()??"")).trim();H&&(D.value=H),D.addEventListener("input",()=>k()),D.addEventListener("change",()=>k());let O=d();for(let B of["input","change"])O.querySelector("#optionsQrAdvanced")?.addEventListener(B,()=>k());O.querySelector("#QrPro-image")?.addEventListener("change",B=>{let G=B.target.files?.[0];if(!G)return;let V=new FileReader;V.onload=()=>{let W=String(V.result??"");if(!/^data:image\//i.test(W)){t("Escolha um arquivo de imagem.");return}r("#QrPro-img-buffer")?.setAttribute("src",W);let _=r("#QrPro-mode");_&&(_.value="4"),setTimeout(k,200)},V.readAsDataURL(G)});let $=te(e.doc,{titulo:"Gerar C\xF3digo QR",largura:760,conteudo:re(j("Texto a codificar",{para:"qrCodeText"},D),O,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let B=D.value.trim();if(!B){t("Digite o texto a codificar");return}x(B,S)&&$.fechar()}},"Inserir")))});H&&k()}return{getQrCode(E){let S=o.getInstance(E);S&&w(S)},getDialogQrCode:()=>{},openDialogQrCode:w,buildHtmlQrCodeLab:d,resetOptionsQR:m,toggleOptionsQR:l,tipQrCodeUrl:y,setInputTinyUrl:v,convertTinyURL:b,updateQrCode:k,setQrCode:x}}};var la=5,ca=5,da=49,Se=(e,o)=>Number.parseInt(e?.getAttribute(o)??"",10);function al(e,o){let t=e?.closest(".cke_toolgroup")?.querySelector(".divQuickTable");if(t)return t;let r=e?.closest(".ck-toolbar__items")?.querySelector(".divQuickTable");if(r)return r;for(let n=e?.previousElementSibling??null;n;n=n.previousElementSibling)if(n.classList.contains("divQuickTable"))return n;return o.querySelector(".divQuickTable")}var ua={id:"quick-table",globais(e){let o=e.adaptador;function t(){for(let l of e.doc.querySelectorAll(".divQuickTable"))l.replaceChildren(),go(l);for(let l of e.doc.querySelectorAll(".getQuickTableButtom"))l.classList.add("cke_button_off"),l.classList.remove("cke_button_on")}function r(l){if(!l)return;let m=Se(l,"data-row"),y=Se(l,"data-col"),v=l.closest("table");if(!v)return;for(let f of v.querySelectorAll("td"))f.classList.remove("td_hover");let b=()=>[...v.querySelectorAll("tr")];if(m>=3&&Se(b().at(-1)?.querySelector("td"),"data-row")>m+1&&(b().at(-1)?.remove(),v.setAttribute("data-row",String(Se(v,"data-row")-1))),y>=3&&Se(b().at(-1)?.lastElementChild,"data-col")>y+1){for(let f of b())f.lastElementChild?.remove();v.setAttribute("data-col",String(Se(v,"data-col")-1))}for(let f of v.querySelectorAll("td"))Se(f,"data-row")<=m&&Se(f,"data-col")<=y&&f.classList.add("td_hover");let c=l.closest(".divQuickTable")?.querySelector(".quickTableInfo");if(c&&(c.textContent=`Tabela ${m+1}x${y+1}`),m===Se(v,"data-row")&&m<da){let f=b().at(-1)?.cloneNode(!0);f&&(f.querySelectorAll("td").forEach((k,x)=>{k.setAttribute("data-row",String(m+1)),k.setAttribute("data-col",String(x)),k.classList.remove("td_hover")}),(v.querySelector("tbody")??v).append(f),v.setAttribute("data-row",String(m+1)))}if(y===Se(v,"data-col")&&y<da){for(let f of b()){let k=f.lastElementChild?.cloneNode(!0);k&&(k.setAttribute("data-col",String(y+1)),k.classList.remove("td_hover"),f.append(k))}v.setAttribute("data-col",String(y+1))}}function n(){let l=e.doc,m=l.createDocumentFragment(),y=l.createElement("div");y.className="quickTableInfo",y.textContent="Inserir Tabela";let v=l.createElement("table");v.setAttribute("data-row",String(la-1)),v.setAttribute("data-col",String(ca-1));for(let c=0;c<la;c+=1){let f=l.createElement("tr");for(let k=0;k<ca;k+=1){let x=l.createElement("td");x.setAttribute("data-row",String(c)),x.setAttribute("data-col",String(k)),f.append(x)}v.append(f)}let b=c=>r(c.target?.closest("td")??null);return v.addEventListener("mouseover",b),v.addEventListener("mouseout",b),v.addEventListener("click",c=>{let f=c.target?.closest("td");f&&d(f)}),m.append(y,v),m}function i(l){if(!l)return;let m=al(l,e.doc);l.classList.contains("cke_button_on")?(t(),l.classList.add("cke_button_off"),l.classList.remove("cke_button_on")):(m&&(m.replaceChildren(n()),mo(m)),l.classList.remove("cke_button_off"),l.classList.add("cke_button_on"))}function s(l){let m=l?.closest(".ck-toolbar__items, .cke_toolbox, .cke"),y=m?[...m.querySelectorAll(".getTablestylesButtom")]:[];y.length||(y=[...e.doc.querySelectorAll(".getTablestylesButtom")]);for(let v of y)v.classList.remove("cke_button_disabled")}function u(l,m){let y='<table border="1" cellspacing="1" cellpadding="1" style="border-collapse:collapse; border-color:#646464;margin-left:auto; margin-right:auto; width:80%;">';y+="  <tbody>";for(let v=0;v<=l;v+=1){y+="      <tr>";for(let b=0;b<=m;b+=1)y+='          <td><p class="Tabela_Texto_Alinhado_Esquerda" ><br></p></td>';y+="      </tr>"}return`${y}  </tbody></table>`}function a(l,m){let y=m?m.nextElementSibling:o.getBodyContainer(l)?.lastElementChild,v=y?.tagName==="TABLE"?y.querySelector("td p"):null;if(!v)return;let b=v.ownerDocument,c=b.defaultView?.getSelection?.();if(!c)return;let f=b.createRange();f.setStart(v.firstChild??v,0),f.collapse(!0),c.removeAllRanges(),c.addRange(f)}function d(l){let m=o.getInstance(l);if(!m){t();return}let y=u(Se(l,"data-row"),Se(l,"data-col")),v=o.getSelectionParagraph(m);o.withEdit(m,()=>{if(!v)return o.insertHtml(m,y);let b=v.nextElementSibling;b?o.insertHtmlBefore(m,b,y):o.appendToBody(m,y)}),t(),s(l),a(m,v)}return{getQuickTable:i,quickTableOver:r,hideQuickTable:t,quickTableClick:d}}};function Ao(e,o,t,r,n){let i=e.adaptador;if(i.versao===5){let u=Ie(o,t);return u&&Je(e,u)?(i.recusarEscrita(),!1):t.id?!0:!!e.win.SeiProGhs?.setAtributos(t,{id:r},o)}if(i.somenteLeitura(o))return i.recusarEscrita(),!1;if(n)for(let u of t.querySelectorAll(`a.${n}`))u.remove();let s=t.ownerDocument.createElement("a");return s.setAttribute("name",r),n&&(s.className=n),t.prepend(s),!0}function Co(e,o,t=!1){if(t&&e.id)return e.id;let r=e.querySelector(`a[name^="${o}"]`);return r?r.getAttribute("name"):e.id?.startsWith(o)?e.id:null}var il=[1,2,3,4],xt=["Paragrafo_Numerado_Nivel","Item_Nivel"];function pa(e){let o=xt.map(()=>[0,0,0,0]);return e.map(({classe:t})=>{if(t==="sessionBreakPro"){for(let r of o)r.fill(0);return{item:""}}for(let r=0;r<xt.length;r+=1)for(let n of il){if(t!==`${xt[r]}${n}`)continue;let i=o[r];i[n-1]=(i[n-1]??0)+1;for(let s=n;s<4;s+=1)i[s]=0;return{item:i.slice(0,n).join(".")}}return{item:""}})}var Ze="RefPro_",sl="refpro",ma=(e,o,t)=>`[${o||e.trim()===""?"":`${e.trim()} `}${t}]`,ga={id:"ref-interna",globais(e){let o=e.adaptador,t=l=>Y(e.doc,l);function r(l){let m=l??o.getInstance();if(!m)return!1;let y=o.findInBody(m,"p");if(!y.length)return!1;let v=pa(y.map(c=>({classe:(c.getAttribute("class")??"").trim()}))),b=[];return y.forEach((c,f)=>{let k=v[f]?.item;if(!k)return;let x=Co(c,Ze,o.versao===5),w=x?.startsWith(Ze)?x.slice(Ze.length):x??Me(16);b.push({ref:w,nome:x??`${Ze}${w}`,item:k,text:c.textContent??"",ancorado:!!x,el:c})}),b}function n(l,m){let y=new Set(m.filter(v=>v.ancorado&&!v.nome.startsWith(Ze)).map(v=>v.nome));return o.findInBody(l,'a[href^="#"]').filter(v=>(v.getAttribute("href")??"").startsWith(`#${Ze}`)||y.has((v.getAttribute("href")??"").slice(1))&&/^\[[^\]]*\d[^\]]*\]$/.test((v.textContent??"").trim()))}function i(l,m,y){let v=r(l),b=[];if(!v)return{mudar:b,perdidas:0};let c=n(l,v);if(!c.length)return{mudar:b,perdidas:0};let f=new Map(v.filter(x=>x.ancorado).map(x=>[x.nome,x.item])),k=0;for(let x of c){let w=f.get((x.getAttribute("href")??"").slice(1));if(w===void 0){k+=1;continue}let E=ma(m,y,w);(x.textContent??"")!==E&&b.push({a:x,texto:E})}return{mudar:b,perdidas:k}}function s(l,m,y){let{mudar:v,perdidas:b}=i(l,m,y),c=0;return v.length&&o.withEdit(l,()=>c=dt(e,v)),{atualizadas:c,perdidas:b,recusadas:v.length-c}}function u(l,m,y){let v,b,c;typeof l=="string"||l===void 0?(v=o.getInstance(),b=l??"",c=m===!0):(v=l,b=typeof m=="string"?m:"",c=y===!0),v&&s(v,b,c)}function a(l){let m=o.getInstance(l);if(!m)return;let y=r(m);if(!y||y.length===0){t("O documento n\xE3o tem par\xE1grafos numerados para referenciar.");return}let v=g("input",{type:"text",id:"prefixo",placeholder:"ex.: item, par\xE1grafo, art.",autocomplete:"off"}),b=g("input",{type:"checkbox",id:"hidePrefix"}),c=g("label",{class:"spro-caixa"},b,g("span",{},"N\xE3o utilizar prefixo")),f=g("select",{id:"selectRef",multiple:"multiple",size:String(Math.min(8,Math.max(4,y.length)))},...y.map(w=>{let E=w.text.trim(),S=E.replace(/^(.{50}[^\s]*)[\s\S]*/,"$1");return g("option",{value:`${w.ref}-${w.item}`},`${w.item}. ${S}${S.length<E.length?"...":""}`)})),k=()=>b.matches(":checked")||v.value.trim()==="",x=te(e.doc,{titulo:"Inserir refer\xEAncia interna",largura:640,conteudo:re(j("Prefixo",{para:"prefixo"},v,c),j("Par\xE1grafos numerados",{para:"selectRef",dica:"Selecione um ou mais (Ctrl ou Shift para v\xE1rios)."},f),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>{let{perdidas:w,recusadas:E}=s(m,v.value,k());Ne(e),!E&&t(w?`Refer\xEAncias atualizadas. ${w} apontam para par\xE1grafos que n\xE3o existem mais.`:"Refer\xEAncias atualizadas com sucesso")}},"Atualizar refer\xEAncias"),g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=y.filter(E=>[...f.querySelectorAll("option")].some(S=>S.value===`${E.ref}-${E.item}`&&S.selected));if(!w.length){t("Selecione ao menos um par\xE1grafo numerado.");return}d(m,w,v.value,k())&&x.fechar()}},"Inserir")))})}function d(l,m,y,v){if(o.somenteLeitura(l))return o.recusarEscrita(),!1;let b=m.filter(x=>x.el.isConnected);if(!b.length)return t("Os par\xE1grafos escolhidos n\xE3o existem mais no documento."),!1;let c=b.map(x=>`<a href="#${ne(x.nome)}" class="ancoraSei refInternaPro anchorRefInternaPro" contenteditable="false">${ne(ma(y,v,x.item))}</a>`),f=c.length>1?`${c.slice(0,-1).join(", ")} e ${c.at(-1)}`:c[0]??"",k=!1;return o.withEdit(l,()=>{let{mudar:x}=i(l,y,v);x.length&&dt(e,x);for(let w of b)if(!w.ancorado&&!Ao(e,l,w.el,w.nome,sl))return;o.insertHtml(l,` ${f} `),k=!0}),Ne(e),k}return{getRefInterna:a,updateRefsInternas:u,getNiveisParagrafos:r,clickScroolToRef:()=>Ne(e)}},iniciar(e){Ne(e)}};var ll={fundo:"#F0F8FF",texto:"#0000FF",tag:"u"},cl={fundo:"#FFF0F5",texto:"#FF0000",tag:"s"},Ye=e=>e==="add"?ll:cl,dl="position:fixed;z-index:2147483000;padding:10px;background:#fff;border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2);text-align:left;",ul=new Set(["Shift","Meta","Control","Alt","AltGraph","CapsLock","NumLock","ScrollLock","Escape","ContextMenu","Dead","Unidentified","Process","Home","End","PageUp","PageDown","Insert"]),pl="Nenhuma revis\xE3o identificada neste documento.",ml="Revis\xF5es realizadas com sucesso",gl="No editor do SEI 5, o rastreio autom\xE1tico de altera\xE7\xF5es ao digitar ainda n\xE3o est\xE1 dispon\xEDvel. Selecione um trecho antes de digitar para registrar a revis\xE3o, ou use o gerenciador de revis\xF5es.";function yt(){let e=new Date,o=t=>String(t).padStart(2,"0");return`${o(e.getDate())}/${o(e.getMonth()+1)}/${e.getFullYear()} ${o(e.getHours())}:${o(e.getMinutes())}`}function So(e){let o=e.parentNode;o&&(o.insertBefore(e.ownerDocument.createTextNode(e.textContent??""),e),o.removeChild(e))}function fa(e){let o=e.previousElementSibling;o?.classList?.contains("reviewSP")&&o.parentNode?.removeChild(o)}function Ge(e){e.parentNode?.removeChild(e)}function fl(e,o){for(let i of[...e.querySelectorAll(".reviewDisplayPro")])Ge(i);let t=o.mode;if(t==="acceptAll"||t==="rejectAll"){for(let i of[...e.querySelectorAll(".reviewSeiPro")]){let s=i.getAttribute("data-review");s==="add"?(fa(i),t==="acceptAll"?So(i):Ge(i)):s==="delete"&&(t==="acceptAll"?Ge(i):So(i))}return}if(t!=="accept"&&t!=="reject")return;let r=[...e.querySelectorAll("span[data-id-review]")].find(i=>i.getAttribute("data-id-review")===String(o.idReview));if(!r)return;let n=(r.getAttribute("data-review")??o.type)==="add";n&&fa(r),t==="accept"?n?So(r):Ge(r):n?Ge(r):So(r)}var bl=new Set(["P","SPAN","B","I","U","S","STRONG","EM","BR","SUB","SUP","DEL","INS"]),hl=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","BASE","FORM","SVG","MATH","TEMPLATE","NOSCRIPT"]),vl=new Set(["class","style"]);function xl(e){for(let o of[...e.querySelectorAll(".reviewDisplayPro")])Ge(o);for(let o of[...e.querySelectorAll("*")]){if(!o.parentNode)continue;let t=o.tagName.toUpperCase();hl.has(t)?Ge(o):bl.has(t)||o.replaceWith(...o.childNodes)}for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes]){let r=t.name.toLowerCase(),n=r==="style"&&/url\s*\(|expression|javascript:|@import/i.test(t.value);(!vl.has(r)||n)&&o.removeAttribute(t.name)}}var ba=new WeakMap,yl=e=>{let o=ba.get(e);if(o)return o;let t={balao:null,gerenciador:null,instrumentados:new WeakSet,avisouCk5:!1,mousedownLigado:!1};return ba.set(e,t),t};function ha(e){let o=e.adaptador,t=yl(e),r=e.win,n=e.doc,i=R=>Y(n,R),s=()=>{let R=r.getOptionsPro?.("usuarioSistema");return typeof R=="string"?R:""},u=R=>new e.win.DOMParser().parseFromString(`<!doctype html><html><body>${R}</body></html>`,"text/html");function a(R,q,F){let K=R.comment??"",J=String(R.id_review),U=String(R.type),ee=Ye(U),se=R.html?typeof R.html=="string"?ye(n,R.html):R.html:null,me=(Pe,ke,We,Ba,Fa)=>{let Mo=g("span",{class:"action",role:"button",tabindex:"0",style:`float:right;font-size:80%;margin-left:10px;cursor:pointer;color:${ke};`,...F?{}:{"data-spro-click":"parent.removeReviewPro"},"data-readonly":String(q),"data-id-review":J,"data-mode":Pe,"data-type":U,title:Ba},fe(Fa,14,n),` ${We}`);return F&&(Mo.addEventListener("click",()=>F.decidir(Pe,J,U,q)),Mo.addEventListener("keydown",Lt=>{let Mt=Lt.key;(Mt==="Enter"||Mt===" ")&&(Lt.preventDefault(),F.decidir(Pe,J,U,q))})),Mo},be=K===""?q?"Nenhum coment\xE1rio":"Adicionar coment\xE1rio":K,xe=Pe=>{let ke=g("span",{style:"color:#777;font-size:90%;display:block;font-style:italic;margin:10px 0 5px 0;padding:5px;border-radius:5px;",...Pe?{"data-info":K===""?"new":"update",...F?{}:{"data-spro-click":"parent.addCommentReviewPro"}}:{}},fe("nota",14,n)," ",g("span",{class:"commentReview info",style:"padding:3px;"},be));return Pe&&F&&ke.addEventListener("click",()=>F.comentar(ke)),ke},ze=s()===R.user&&!q;return g("div",{class:"reviewDisplayPro",unselectable:"on"},g("span",{contenteditable:"false"},R.text?g("span",{style:"margin:5px;display:block;"},g("span",{style:`background-color:${ee.fundo};`},g(ee.tag,{style:`color:${ee.texto};`},R.text))):null,se?g("div",{class:"textReview","data-spro-tip":"Clique para rolar at\xE9 o texto",...F?{onclick:()=>F.rolar(J)}:{"data-spro-click":"scroolToReview","data-spro-args":JSON.stringify([J])}},...se):null,g("span",{style:"color:#777;font-size:90%;margin-left:5px;"},fe("pessoa",14,n),g("span",{class:"info"})," ",g("strong",{class:"title-reviewtip",title:R.user},R.user)),g("span",{style:"color:#777;font-size:80%;margin-left:10px;font-style:italic;"},fe("relogio",13,n),` ${R.date}`),me("accept","#9CB639","Aceitar","Aceitar revis\xE3o","check"),me("reject","#E46E64","Rejeitar","Rejeitar revis\xE3o","cancelar"),ze?xe(!0):K===""&&!q?null:xe(!1)))}function d(R){return{date:R.getAttribute("data-date-review")??"",id_review:R.getAttribute("data-id-review")??"",type:R.getAttribute("data-review")??"",user:R.getAttribute("data-user-review")??"",comment:R.getAttribute("data-comment")??"",text:!1}}function l(R,q){return o.somenteLeitura(R)?(o.recusarEscrita(),!1):(o.versao===4?o.withEdit(R,()=>o.transformBodyHtml(R,q)):o.transformBodyHtml(R,q),!0)}function m(R,q){let F=u(R).body;return q(F),F.innerHTML}function y(R){let q=t.balao;if(q){if(!R){let F=!1;try{F=q.el.matches(":hover")}catch{F=!1}if(F)return}q.el.remove(),t.balao=null}}function v(R,q){y(!0);let F=R?.closest?.("span.reviewSeiPro");if(!F)return;let K={rolar:ee=>O(ee),decidir:(ee,se,me,be)=>S({mode:ee,idReview:se,type:me,readonly:be}),comentar:ee=>k(ee)},J=a(d(F),!1,K);J.setAttribute("style",dl),n.body.append(J),t.balao={el:J,marca:F};let U=F.getBoundingClientRect?.();if(U){let ee=F.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),se=J.getBoundingClientRect?.().width??0,me=Math.max(8,Math.min(U.left+(ee?.left??0),(e.win.innerWidth||0)-se-8));J.style.left=`${me}px`,J.style.top=`${U.bottom+(ee?.top??0)+4}px`,J.style.setProperty("margin","0","important")}}function b(R){y(!1)}function c(R,q){q!==""?(R.setAttribute("data-comment",q.replace(/(\r\n|\n|\r)/gm," ")),R.setAttribute("data-date-review",yt())):R.removeAttribute("data-comment")}function f(R){let q=o.getInstance(R);if(!q)return;if(o.versao!==5){o.saveSnapshot(q);return}let F=R.getAttribute("data-id-review")??"",K=R.getAttribute("data-comment"),J=R.getAttribute("data-date-review");l(q,U=>m(U,ee=>{let se=[...ee.querySelectorAll("span[data-id-review]")].find(me=>me.getAttribute("data-id-review")===F);se&&(K!==null?(se.setAttribute("data-comment",K),J!==null&&se.setAttribute("data-date-review",J)):se.removeAttribute("data-comment"))}))}function k(R){let q=R.querySelector(".commentReview");if(!q)return;let F=o.getInstance(R);if(F&&o.somenteLeitura(F)){o.recusarEscrita();return}let K=(t.balao?.el.contains(R)?t.balao.marca:null)??R.closest(".reviewSeiPro");if(!K||(R.getAttribute("data-info")==="new"&&(q.textContent=""),q.setAttribute("contenteditable","true"),q.focus?.(),q.getAttribute("data-spro-edicao")))return;q.setAttribute("data-spro-edicao","sim");let J=()=>{let U=(q.textContent??"").trim();R.setAttribute("data-info",U!==""?"update":"new"),c(K,U)};q.addEventListener("keydown",U=>{if(U.key==="Enter"){U.preventDefault(),q.blur?.();return}setTimeout(J,100)}),q.addEventListener("blur",()=>{J(),f(K)})}function x(R){R&&k(R)}function w(R){let q=n.querySelector("#boxReviews");q&&(q.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R))),n.querySelector("#reviewBarra")?.setAttribute("hidden",""))}function E(R,q,F){let K=q??o.getInstance(R);if(!K)return;let J=F??{mode:R?.getAttribute("data-mode")??void 0,idReview:R?.getAttribute("data-id-review")??void 0,type:R?.getAttribute("data-type")??void 0,readonly:R?.getAttribute("data-readonly")==="true"};if(y(!0),!l(K,ee=>m(ee,se=>fl(se,J))))return;if(J.mode==="acceptAll"||J.mode==="rejectAll"){if(!n.querySelector("#boxReviews"))return;w(ml);let ee=t.gerenciador;setTimeout(()=>{ee&&t.gerenciador===ee&&ee.fechar()},3e3)}else J.readonly&&Z()}function S(R){let q=o.getInstance();q&&E(null,q,R)}function D(R){let q=o.getInstance(R);q&&E(R,q)}function H(R){for(let q of o.getAllInstances()){let F=o.findInBody(q,".reviewSeiPro").find(K=>K.getAttribute("data-id-review")===R);if(F)return F}return null}function O(R){let q=H(String(R));if(!q)return;let F=n.getElementById("divEditores");if(o.versao===4&&F?.scrollTo){let K=q.closest("p")??q,J=K.getBoundingClientRect?.();if(J){F.scrollTo({top:J.top+(K.ownerDocument.defaultView?.pageYOffset??0)+200,behavior:"smooth"});return}}q.scrollIntoView?.({behavior:"smooth",block:"center"})}function $(R,q,F,K=!0){let J=Ye(R);return g("span",{"data-review":R,class:"reviewSeiPro","data-id-review":q,"data-date-review":yt(),"data-user-review":s(),style:`background-color:${J.fundo};`},...K?[g(J.tag,{style:`color:${J.texto};`},...F)]:F)}function B(R,q,F,K,J,U){let ee=Me(8);if(F==="change"){if(o.versao===4){let We={"data-review":q,"data-user-review":s(),"data-date-review":yt(),"data-id-review":ee,class:"reviewSeiPro"};o.applyStyle(R,{element:"span",attributes:{...We,style:`background-color: ${Ye(q).fundo}`}}),o.applyStyle(R,{element:Ye(q).tag,attributes:{...We,style:`color:${Ye(q).texto}`}});return}let xe=o.getSelectedHtml(R),ze=Ye(q),Pe=xe?ye(n,xe):[g(ze.tag,{style:`color:${ze.texto};`})],ke=$(q,ee,Pe,!1);o.withEdit(R,()=>o.insertHtml(R,ke.outerHTML));return}let se=$(q,ee,[n.createTextNode(K)]),me=J?'<span class="reviewSP">&nbsp;</span> ':"",be=U?`${g("p",{class:U},se).outerHTML} `:se.outerHTML+me;o.withEdit(R,()=>o.insertHtml(R,be))}function G(R,q,F,K,J){let U=o.getInstance();U&&B(U,R==="delete"?"delete":"add",q==="change"?"change":"insert",F??"",K??!1,J??!1)}let V=()=>[...n.querySelectorAll(".getReviewButton")],W=()=>V().some(R=>R.classList.contains("cke_button_on"));function _(R){let q=R,F=typeof q.getSelection=="function"?q.getSelection():null;return F&&typeof F.getRanges=="function"&&typeof q.createRange=="function"?q:null}let C=()=>e.win.CKEDITOR??{};function p(R){let q=R.getSelection()?.getRanges()??[],F=q[q.length-1];if(!F||!R.createRange)return null;let K=R.createRange();return K.setStart(F.endContainer,F.endOffset),K.setEnd(F.endContainer,F.endOffset),K}function h(R,q){let F=R.getSelection()?.getRanges()[0];if(!F)return null;let K=F.startContainer,J=C(),U=J.NODE_TEXT??3,ee=q==="prev"?F.startOffset-1:F.startOffset;if(K.type===U&&F.startOffset)return K.getText()[ee]??null;let se=J.dom?.walker;if(!se||!R.editable)return null;F.collapse(!0),F.setStartAt(R.editable(),J.POSITION_AFTER_START??3);let me=new se(F);for(let be=me.previous();be;be=me.previous())if(be.type===U)return be.getText().slice(-1);return null}function P(R){let q=R.getSelection()?.getNative?.(),F=q?.focusNode?.parentElement??null,K=q?.anchorNode?.parentElement??null,J=[];for(let U=F;U&&(J.push(U.cloneNode(!0)),U!==K);U=U.nextElementSibling);return J}let I=R=>R?.closest("span")?.getAttribute("data-review")==="add";function A(R,q,F){let K=F.data?.keyCode,J=F.data?.domEvent?.$?.key??"",U=q.getSelection();if(!U)return;let ee=U.getStartElement()?.$??null,se=ee?.closest("span")??null,me=U.getSelectedText();if(se?.classList.contains("commentReview"))return;let be=xe=>xe===" "?"\xA0":xe;if(me===""&&K===8&&se?.getAttribute("data-review")!=="add"){o.saveSnapshot(R);let xe=p(q),ze=h(q,"prev");ze&&B(R,"delete","insert",be(ze),!1,!1),xe&&U.selectRanges([xe]),o.saveSnapshot(R)}else if(me===""&&K===46){o.saveSnapshot(R),p(q);let xe=h(q,"next");xe&&B(R,"delete","insert",be(xe),!1,!1),o.saveSnapshot(R)}else if(!L(J,F))if(me!==""){o.saveSnapshot(R);let xe=M(K,J);if(me.includes(`

`)){for(let ke of P(q))B(R,"delete","insert",ke.textContent??"",!0,ke.getAttribute("class")??!1);o.saveSnapshot(R)}else B(R,"delete","insert",me,!0,!1),B(R,"add","insert",xe,!1,!1),o.saveSnapshot(R);let Pe=(q.getSelection()?.getStartElement()?.$??null)?.closest("span")??null;if(K!==8&&K!==46&&J.length===1&&Pe?.getAttribute("data-review")==="add"){let ke=p(q);setTimeout(()=>{for(let We of Pe.querySelectorAll("u"))We.textContent=J;ke&&q.getSelection()?.selectRanges([ke])})}}else I(ee)||(o.saveSnapshot(R),B(R,"add","change","",!1,!1),o.saveSnapshot(R))}let L=(R,q)=>R===""||ul.has(R)||R.startsWith("Arrow")||T(q),T=R=>{let q=R.data?.domEvent?.$;return!!(q&&(q.ctrlKey||q.metaKey)&&!q.altKey)};function M(R,q){return R===8?" ":R===46||R===32?"":q.length===1?q:""}function N(R,q){let F=q.data?.keyCode,K=q.data?.domEvent?.$?.key??"";if(L(K,q))return;let J=o.getSelectedText(R);if(J!==""){let U=M(F,K);B(R,"delete","insert",J,!0,!1),U&&B(R,"add","insert",U,!1,!1);return}t.avisouCk5||(t.avisouCk5=!0,i(gl))}function z(R){let q=o.getInstance();q&&X(q,R??{})}function Q(R){let q=o.getInstance(R??null);return!q||t.instrumentados.has(q)?!1:(o.versao===4?o.on(q,"key",F=>{W()&&X(q,F)}):o.on(q,"keydown",F=>{let K=F;W()&&X(q,{data:{keyCode:K.keyCode,domEvent:{$:K}}})}),t.instrumentados.add(q),!0)}function X(R,q){let F=o.versao===4?_(R):null;F?A(R,F,q):N(R,q)}function oe(R){let q=V(),F=!W();for(let K of q)K.classList.add(F?"cke_button_on":"cke_button_off"),K.classList.remove(F?"cke_button_off":"cke_button_on"),K.setAttribute("aria-pressed",String(F));F&&Q(R??null)}function ie(R){let q=o.findInBody(R,".reviewSeiPro"),F=new Set,K={rolar:U=>O(U),decidir:(U,ee,se,me)=>S({mode:U,idReview:ee,type:se,readonly:me}),comentar:()=>{}},J=[];for(let U of q){let ee=U.getAttribute("data-id-review")??"";if(ee!==""&&F.has(ee))continue;F.add(ee);let se=(U.closest("p")??U).cloneNode(!0);for(let be of[se,...se.querySelectorAll(".reviewSeiPro")])be.classList.contains("reviewSeiPro")&&(be.getAttribute("data-id-review")??"")===ee&&be.classList.add("reviewHighlights");xl(se);let me=[...se.childNodes].map(be=>n.importNode(be,!0));J.push(a({...d(U),html:me},!0,K))}return J}function Z(R){let q=n.querySelector("#boxReviews");if(!q)return;y(!0);let F=o.getInstance(),K=F?ie(F):[],J=n.querySelector("#reviewBarra");if(K.length===0){q.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R??pl))),J?.setAttribute("hidden","");return}q.replaceChildren(...K),J?.removeAttribute("hidden");let U=n.querySelector("#reviewContagem");U&&(U.textContent=K.length===1?"1 revis\xE3o no documento":`${K.length} revis\xF5es no documento`)}function ue(R){if(!o.getInstance(R??null))return;t.gerenciador?.fechar();let F=se=>()=>S({mode:se}),K=g("button",{type:"button",class:"spro-botao",id:"reviewRejectAll",title:"Rejeitar todas as revis\xF5es",onclick:F("rejectAll")},"Rejeitar todas"),J=g("button",{type:"button",class:"spro-botao primario",id:"reviewAcceptAll",title:"Aceitar todas as revis\xF5es",onclick:F("acceptAll")},"Aceitar todas"),U=re(ce("Altera\xE7\xF5es e coment\xE1rios marcados no texto. Aceitar mant\xE9m a altera\xE7\xE3o; rejeitar a desfaz. Clique no trecho para ir at\xE9 ele no documento."),g("div",{class:"spro-barra",id:"reviewBarra"},g("span",{class:"spro-nota",id:"reviewContagem"}),g("div",{style:"display:flex;gap:8px;"},K,J)),g("div",{id:"boxReviews"}));U.id="dialogReviewPro";let ee=te(n,{titulo:"Gerenciar Revis\xF5es",largura:700,conteudo:U,aoFechar:()=>{t.gerenciador===ee&&(t.gerenciador=null),y(!0)}});t.gerenciador=ee,Z()}return{globais:{setStyleReview:G,showReviewTips:v,hideReviewTips:b,scroolToReview:O,getHtmlReviewDisplayPro:(R,q)=>a(R,q??!1,null).outerHTML,addCommentReviewPro:x,removeReviewPro:D,setRemoveReviewPro:E,getBoxCtrReview:ue,getDialogReview:()=>{},contentDialogReview:Z,getBoxReview:oe,initStyleReview:Q,getStyleReview:z},iniciar:()=>{o.versao!==5||t.mousedownLigado||(t.mousedownLigado=!0,n.addEventListener("mousedown",R=>{let q=R.target;if(!q||t.balao?.el.contains(q))return;let F=q.closest?.("span.reviewSeiPro");F&&q.closest(".ck-editor__editable_inline")&&e.checkOpcao("revisaotexto")?v(F):y(!1)},!0))}}}var va={id:"review",globais:e=>ha(e).globais,iniciar:e=>ha(e).iniciar()};var El='<p class="sessionBreakPro" style="counter-reset: paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 "></p>',kl="paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 ",xa={id:"session-break",globais:e=>({getSessionBreak:o=>wo(e,o,El,(t,r)=>{if(e.adaptador.versao!==5)return;let n=t,i=n.plugins?.has("GeneralHtmlSupport")?n.plugins.get("GeneralHtmlSupport"):null,s=Ie(n,r)?.previousSibling;i&&s?.name==="paragraph"&&i.setModelHtmlStyles("p",{"counter-reset":kl},s)})})};var wl="\u2588",Ae="sigiloSEI",He="sigiloSEI_tarja",Al="https://seipro.app/pages/SIGILODOC.html",Io=e=>e,Cl=e=>String(e).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),To=(e,o)=>new RegExp(`\\b${Cl(e)}\\b`,o),Oe=(e,o,t)=>e===1?o:t,Sl=e=>e.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi)??[],Pl=e=>e.match(/(([0-9]{3}.[0-9]{3}.[0-9]{3}-[0-9]{2}))/gi)??[],ya=e=>[...e].sort().filter((o,t,r)=>!t||o!==r[t-1]);function Et(e){let o=e.parentNode;if(o){for(;e.firstChild;)o.insertBefore(e.firstChild,e);o.removeChild(e)}}function Ea(e,o){let t=To(o,"igm");for(let r of[...e.childNodes])if(r.nodeType===3){let n=r.nodeValue??"";if(t.lastIndex=0,!t.test(n))continue;t.lastIndex=0;let i=r.ownerDocument,s=i.createDocumentFragment(),u=0,a=t.exec(n);for(;a!==null;){if(a[0]==="")t.lastIndex++;else{a.index>u&&s.appendChild(i.createTextNode(n.slice(u,a.index)));let d=i.createElement("span");d.className=Ae,d.textContent=a[0],s.appendChild(d),u=a.index+a[0].length}a=t.exec(n)}u<n.length&&s.appendChild(i.createTextNode(n.slice(u))),r.parentNode?.insertBefore(s,r),r.parentNode?.removeChild(r)}else if(r.nodeType===1){let n=r;if(n.classList?.contains(Ae)||n.classList?.contains(He))continue;Ea(n,o)}}function ka(e){let o=e?.classes;if(!o)return[];if(typeof o=="string")return o.split(/\s+/);if(Array.isArray(o))return o.slice();let t=o;if(typeof t.forEach=="function"){let r=[];return t.forEach(n=>{r.push(n)}),r}return Object.keys(o)}function Po(e){return!e||typeof e.is!="function"||!e.is("$text")?!1:ka(e.getAttribute("htmlSpan")).includes(Ae)}function Tl(e){let o={...e},t=ka(e).filter(n=>n&&n!==Ae);t.length?o.classes=t:delete o.classes;let r=n=>!n||typeof n=="object"&&Object.keys(n).length===0;return r(o.classes)&&r(o.attributes)&&r(o.styles)?null:o}function Il(e){try{let o=e.document.selection,t=o.getFirstPosition();if(!t)return null;let r=t.textNode;if(Po(r)||(r=Po(t.nodeAfter)?t.nodeAfter:o.isCollapsed&&Po(t.nodeBefore)?t.nodeBefore:null),!r)return null;let n=r.getAttribute("htmlSpan"),i=JSON.stringify(n),s=d=>Po(d)&&JSON.stringify(d.getAttribute("htmlSpan"))===i,u=r,a=r;for(;s(u.previousSibling);)u=u.previousSibling;for(;s(a.nextSibling);)a=a.nextSibling;return{range:e.createRange(e.createPositionBefore(u),e.createPositionAfter(a)),valor:n}}catch{return null}}function kt(e){if(!e)return;let o=Io(e);if(o.model||o._saidaSigiloProRegistrada)return;let t=o.dataProcessor?.htmlFilter;!t||typeof t.addRules!="function"||(o._saidaSigiloProRegistrada=!0,t.addRules({elements:{span(r){let n=r.attributes;n&&/(^|\s)sigiloSEI_tarja(\s|$)/.test(n.class??"")&&delete n["data-text"]}}},{applyToAll:!0}))}function _l(e){if(!e)return!1;if(typeof e=="string")return/(^|\s)sigiloSEI_tarja(\s|$)/.test(e);let o=e;return typeof o.indexOf=="function"?o.indexOf(He)!==-1:typeof o.has=="function"?o.has(He):Object.hasOwn(e,He)}function wt(e){if(!e)return;let o=Io(e);if(!o.model||o._saidaSigiloCK5ProRegistrada)return;let t=o.data?.downcastDispatcher;!t||typeof t.on!="function"||(o._saidaSigiloCK5ProRegistrada=!0,t.on("attribute",(r,n,i)=>{if(i?.options?.seiProInterno)return;let s=n?.attributeNewValue;if(!s||typeof s!="object"||!s.attributes||!Object.hasOwn(s.attributes,"data-text")||!_l(s.classes))return;let u={};for(let a of Object.keys(s.attributes))a!=="data-text"&&(u[a]=s.attributes[a]);n.attributeNewValue={...s,attributes:u}},{priority:"high"}))}function Ll(e){kt(e),wt(e)}function Le(e,...o){let t=e==="ok"?"check":e==="aviso"?"alerta":"nota",r=e==="ok"?"var(--spro-ok)":e==="aviso"?"var(--spro-aviso)":"var(--spro-destaque)",n=fe(t,15);return n.setAttribute("style",`color:${r};vertical-align:-2px;margin-right:6px;`),g("label",{},n,...o)}var Ml=()=>g("br"),wa={id:"sigilo",globais(e){let o=e.adaptador,t=e.win,r=E=>Y(e.doc,E);function n(E,S){let D=e.doc.defaultView?.DOMParser??globalThis.DOMParser,H=new D().parseFromString(`<!doctype html><html><body>${E}</body></html>`,"text/html");return S(H.body),H.body.innerHTML}function i(E){let S=null;return o.transformBodyHtml(E,D=>(S=D,D)),S}let s=(E,S)=>typeof t.randomNumber=="function"?t.randomNumber(E,S):Math.floor(Math.random()*(S-E+1)+E);function u(E,S){if(typeof t.hasSelection=="function"&&!t.hasSelection(E))return r(S),null;let D=o.getSelectedHtml(E);return D||(r(S),null)}function a(E){let S=o.getInstance(E);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let D=Io(S).model;if(D){let B=Il(D);if(B){D.change(G=>{let V=Tl(B.valor);V?G.setAttribute("htmlSpan",V,B.range):G.removeAttribute("htmlSpan",B.range)});return}}let H=D?null:o.getSelectionElement(S),O=H?.closest?H.closest(`span.${Ae}`):null;if(O){let B=`seiProUnmark_${Date.now()}`;try{O.setAttribute("data-seipro-unmark",B)}catch{}o.transformBodyHtml(S,G=>n(G,V=>{let W=V.querySelector(`span.${Ae}[data-seipro-unmark="${B}"]`);W&&Et(W)}));return}let $=u(S,"Selecione um texto para adicionar a marca de sigilo.");$!==null&&o.withEdit(S,()=>o.insertHtml(S,`<span class="${Ae}">${$}</span>`))}function d(E){let S=o.getInstance(E);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let D=u(S,"Selecione um texto para tarjar.");D!==null&&(o.withEdit(S,()=>o.insertHtml(S,`<span class="${Ae}">${D}</span>`)),setTimeout(()=>f(null,"apply",!1,!1,S),0))}let l=(E,S)=>E?.querySelector(`#${S}`)??null,m=(E,...S)=>{E&&(E.replaceChildren(...S),E.removeAttribute("hidden"))},y=E=>{E&&(E.replaceChildren(),E.setAttribute("hidden",""))},v=E=>E&&typeof E.querySelector=="function"?E:null;function b(E,S){let D=v(E);if(!D)return;let H=S??o.getInstance();if(!H)return;let O=o.getBodyContainer(H),$=O?O.querySelectorAll(`p span.${Ae}`).length:0;m(l(D,"tabSigilo1_result"),$===0?Le("info",'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o bot\xE3o de marca de sigilo da barra de ferramentas.'):Le("info",`${$} ${Oe($,"marca","marcas")} de sigilo ${Oe($,"encontrada","encontradas")} no documento!`))}function c(E){let S=E??o.getInstance();S&&o.transformBodyHtml(S,D=>n(D,H=>{let O=H.querySelectorAll(`.${He}`).length;for(let $ of H.querySelectorAll(".sigiloSEI_sigilo_mark"))$.parentNode?.removeChild($);if(O>0){let $=H.ownerDocument.createElement("p");$.setAttribute("class","sigiloSEI_sigilo_mark"),$.setAttribute("contenteditable","false"),$.setAttribute("style","font-size: 6pt;color: #ccc;font-family: monospace;"),$.textContent=`#_contem_${O}_marcas_sigilo`,H.appendChild($)}}))}function f(E,S,D=!1,H=!1,O){let $=O??o.getInstance();if(!$)return;let B=v(E),G=l(B,"tabSigilo1_result"),V=l(B,"tabSigilo2_result"),W=l(B,"tabSigilo3_result"),_=Io($).model;if(S==="replace"){let C=l(B,"inputSigiloTexto"),p=D||(B?(C?.value??"").trim():""),h;if(p!==""){let P=0;H&&B&&(P=Number.parseInt(V?.querySelector(".count")?.textContent??"0",10)||0);let I=0,A=0;if(o.transformBodyHtml($,L=>n(L,T=>{for(let N of T.querySelectorAll("p")){for(let z of N.querySelectorAll(`span.${Ae}`))To(p,"igm").test(z.textContent??"")&&Et(z);Ea(N,p)}I=[...T.querySelectorAll("p")].map(N=>N.textContent).join(" ").match(To(p,"igm"))?.length??0})),_&&I>0){let L=To(p,"i"),T=i($);A=I,I=0,typeof T=="string"&&n(T,M=>{for(let N of M.querySelectorAll(`p span.${Ae}`))L.test(N.textContent??"")&&I++})}if(I===0&&A>0)h=Le("aviso","Texto encontrado, mas o editor n\xE3o manteve a marca de sigilo.");else if(I>0){let L=I+P;h=Le("ok",g("span",{class:"count"},String(L)),` ${Oe(L,"marca","marcas")} ${Oe(L,"adicionada","adicionadas")} com sucesso!`)}else h=Le("info","Nenhum texto encontrado!")}else h=Le("info","Digite um texto para adicionar a marca de sigilo");B&&(m(V,h),y(W),b(B,$))}else if(S==="remove"){let C=0;o.transformBodyHtml($,h=>n(h,P=>{for(let I of P.querySelectorAll(`span.${Ae}`))Et(I),C++;for(let I of P.querySelectorAll(`span.${He}`)){let A=I.getAttribute("data-text");if(typeof A!="string"||A==="")continue;let L=ye(P.ownerDocument,`<div>${A}</div>`)[0];for(;L?.firstChild;)I.parentNode?.insertBefore(L.firstChild,I);I.parentNode?.removeChild(I),C++}}));let p=C===0?Le("info","Nenhuma marca encontrada!"):Le("ok",`${C} ${Oe(C,"marca","marcas")} ${Oe(C,"removida","removidas")} com sucesso!`);B&&(m(W,p),y(V),b(B,$)),c($)}else if(S==="apply"){Ll($);let C=0,p=0;if(o.transformBodyHtml($,h=>n(h,P=>{p=P.querySelectorAll(`span.${He}`).length;for(let I of P.querySelectorAll(`span.${Ae}`))P.contains(I)&&(I.setAttribute("data-text",I.innerHTML),I.textContent=wl.repeat(s(8,15)),I.setAttribute("class",He),C++)})),_&&C>0){let h=i($);typeof h=="string"&&n(h,P=>{C=Math.min(C,Math.max(0,P.querySelectorAll(`span.${He}`).length-p))})}C>0?m(G,Le("ok",`${C} ${Oe(C,"marca","marcas")} ${Oe(C,"tarjada","tarjadas")} com sucesso!`,Ml(),`${Oe(C,"Esta marca tarjada poder\xE1 ser revertida","Estas marcas tarjadas poder\xE3o ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`)):B&&b(B,$),B&&(y(V),y(W)),c($)}else if(S==="email_cpf"){B&&y(V);let p=o.getBodyContainer($)?.textContent??"",h=ya(Sl(p)),I=[...ya(Pl(p)),...h];if(I.length===0){B&&m(V,Le("info","Nenhum dado pessoal (e-mail ou CPF) encontrado!"));return}for(let A of I)f(B,"replace",A,!0,$)}}function k(E){let S=E??o.getInstance();if(!S)return;let D=o.getSelectedText(S)||"",H=g("input",{type:"text",id:"inputSigiloTexto",value:D,placeholder:"Texto a marcar",autocomplete:"off",spellcheck:"false"}),O=(h,P,I,A=!0)=>g("button",{type:"button",id:h,class:A?"spro-botao primario":"spro-botao",onclick:I},P),$=h=>g("div",{id:h,class:"spro-nota",hidden:""}),B=g("div",{id:"dialogSigiloPro",class:"spro-form"}),G=h=>()=>f(B,h,!1,!1,S),V=re(ce("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),j("Localizar texto e adicionar marca de sigilo",{para:"inputSigiloTexto",dica:"Cada ocorr\xEAncia do texto, no documento inteiro, recebe a marca de sigilo."},g("div",{class:"spro-linha"},H,O("btnSigiloReplace","Adicionar",G("replace")))),j("Localizar dados pessoais",{dica:"Procura e-mails e CPFs em todo o documento e adiciona a marca de sigilo a cada um."},g("div",{},O("btnSigiloEmailCpf","Localizar dados pessoais",G("email_cpf"),!1))),$("tabSigilo2_result")),W=re(ce("A tarja cobre com blocos pretos todo o texto que est\xE1 com marca de sigilo."),j("Aplicar tarja de sigilo no documento",{},g("div",{},O("btnSigiloApply","Aplicar tarja",G("apply")))),$("tabSigilo1_result")),_=re(ce("Tira as marcas de sigilo e devolve o texto original das tarjas."),j("Remover todas as marcas de sigilo do documento",{},g("div",{},O("btnSigiloRemove","Remover marcas",G("remove")))),$("tabSigilo3_result"),g("div",{id:"tabSigilo3_info",class:"spro-nota"},Le("aviso","Marcas de sigilo j\xE1 tarjadas n\xE3o poder\xE3o ser revertidas ap\xF3s salvar e abandonar este editor de documentos."))),C=re(ce("Acesse o guia r\xE1pido sobre como ",g("a",{href:Al,target:"_blank",rel:"noopener noreferrer",class:"linkDialog"},"adicionar marca de sigilo e tarjas pretas de confidencialidade"),".")),p=we("sigilo",[["localizar","1. Localizar texto e dados pessoais"],["tarjar","2. Tarjar marcas de sigilo"],["remover","Remover marcas"],["guia","Guia r\xE1pido"]],{localizar:V,tarjar:W,remover:_,guia:C});B.append(g("div",{id:"sigiloTabs"},p.barra,g("div",{},...p.paineis))),te(e.doc,{titulo:"Gerenciar marcas de sigilo do documento",largura:720,conteudo:B}),p.selecionar("localizar"),b(B,S)}function x(E){let S=o.getInstance(E);S&&k(S)}function w(){}return{getMarkSigilo:a,getTarjaSigilo:d,getBoxSigilo:x,getDialogSigilo:w,openDialogSigilo:k,actionsMarkSigilo:f,registrarSaidaSigiloCK4Pro:kt,registrarSaidaSigiloCK5Pro:wt,rodapeSigiloMark:c,htmlTabSigiloResult:b}},iniciar(e){if(e.adaptador.versao===5)wt(e.adaptador.getInstance());else for(let o of e.adaptador.getAllInstances())kt(o)}};var Aa=["seiSlim","seiSlim_parent","seiSlim_view"],_o="seiSlim_editor";function Ca(e,o){for(let t of e.doc.querySelectorAll(".getNewStyleButton"))t.classList.toggle("cke_button_on",o),t.classList.toggle("cke_button_off",!o)}function Sa(e,o){if(o){for(let t of e.doc.head.querySelectorAll('link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]'))t.remove();e.win.insertFontIcon?.("head"),e.doc.body.classList.add(...Aa),(e.win.localStorage?.getItem("darkModePro")||e.doc.documentElement.getAttribute("data-spro-tema")==="escuro")&&e.doc.body.classList.add("dark-mode")}else e.doc.body.classList.remove(...Aa),e.win.localStorage?.getItem("seiSlim")||e.doc.body.classList.remove("dark-mode")}var Pa={id:"style-editor",iniciar(e){e.win.addEventListener("storage",o=>{let t=o;if(t.key!==_o)return;let r=!!t.newValue;Ca(e,r),Sa(e,r)})},globais(e){function o(t){t==="set"?e.win.localStorage.setItem(_o,"true"):e.win.localStorage.removeItem(_o),Sa(e,t==="set")}return{getBoxStyleEditor(t){let r=!e.win.localStorage.getItem(_o);Ca(e,r),o(r?"set":"remove")},updateStyleEditor:o}}};var Rl="seipro-bookmark",Ta="bookmark-",Dl=e=>e.replace(/^\./,""),Ia={id:"sumario",globais(e){let o=e.adaptador,t=a=>Y(e.doc,a);function r(a){let d=new Set;for(let l of o.findInBody(a,"p")){let m=(l.getAttribute("class")??"").trim().split(/\s+/)[0];m&&d.add(m)}return[...d]}function n(a,d,l){let m=a.map(y=>g("option",{value:`.${y}`,...y===l?{selected:"selected"}:{}},y));return d?[g("option",{value:""},"(nenhum)"),...m]:m}function i(a,d,l){let m=e.doc.querySelector(`select#${d}`);m&&m.replaceChildren(...l.map(([y,v])=>g("option",{value:v},y)))}function s(a,d,l){let m=l??o.getInstance();if(!m)return!1;let y=new Set(d.map(Dl).filter(Boolean));if(!y.size)return!1;if(o.somenteLeitura(m))return o.recusarEscrita(),!1;let v=o.findInBody(m,"p").filter(f=>(f.textContent??"").trim()!==""&&[...f.classList].some(k=>y.has(k)));if(!v.length)return t("Nenhum par\xE1grafo do documento tem os estilos escolhidos."),!1;let b='<p class="Texto_Alinhado_Esquerda"><strong>SUM\xC1RIO</strong></p>',c=0;return o.withEdit(m,()=>{for(let k of v){let x=Co(k,Ta,o.versao===5)??`${Ta}${Me(16)}`;Ao(e,m,k,x,Rl)&&(b+=`<p class="Texto_Alinhado_Esquerda"><a href="#${ne(x)}">${ne((k.textContent??"").trim())}</a></p>`,c+=1)}if(!c)return;let f=o.versao===5?o.getSelectionParagraph(m):null;f?o.insertHtmlBefore(m,f,b):o.insertHtml(m,b)}),c?!0:(t("N\xE3o foi poss\xEDvel criar o sum\xE1rio: nenhum t\xEDtulo aceitou a \xE2ncora."),!1)}function u(a,d){let l=d??o.getInstance();if(!l)return;let m=r(l);if(!m.length){t("O documento n\xE3o tem par\xE1grafos com estilo para montar o sum\xE1rio.");return}let y=(k,x,w)=>g("select",{id:k},...n(m,x,w)),v=y("listStyle1",!1,"Item_Nivel1"),b=y("listStyle2",!0,"Item_Nivel2"),c=y("listStyle3",!0,"Item_Nivel3"),f=te(e.doc,{titulo:"Inserir sum\xE1rio",conteudo:Be(Ce("Estilo do T\xEDtulo 1",v,{dica:"Obrigat\xF3rio. Cada par\xE1grafo com este estilo vira um item do sum\xE1rio."}),Ce("Estilo do T\xEDtulo 2",b,{opcional:!0}),Ce("Estilo do T\xEDtulo 3",c,{opcional:!0}),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let k=[v.value,b.value,c.value].filter(x=>x!=="");if(!k.length){t("Escolha o estilo do T\xEDtulo 1.");return}s(null,[...new Set(k)],l)&&f.fechar()}},"Inserir")))});v.focus({preventScroll:!0})}return{getSumarioDocumento(a){let d=o.getInstance(a);d&&u(null,d)},getListStylesDocumento(a,d){let l=d??o.getInstance();return l?n(r(l),!1):[]},updateSelectDialog:(a,d)=>i(null,a,d),getDialogSumarioDocumento:a=>u(null,a),getDialogSumarioDocumento_:()=>u(null),insertSumarioDocumento:(a,d)=>s(null,a,d)}}};var eo={color1:{light:"#dddddd",dark:"#646464"},color2:{light:"#e2daf1",dark:"#7b54c0"},color3:{light:"#eed7e9",dark:"#b1489c"},color4:{light:"#f2d7dc",dark:"#c2495e"},color5:{light:"#ecdacf",dark:"#a85723"},color6:{light:"#dfdfc8",dark:"#6e6b06"},color7:{light:"#d1e2cc",dark:"#2f7c16"},color8:{light:"#c9e4d7",dark:"#0a824a"},color9:{light:"#cae2e6",dark:"#0e7a8b"},color10:{light:"#d4def0",dark:"#3b68b9"}};function At(e,o=80){return{tableStyle1:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle2:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light};`,tr:["",`background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle3:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle4:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle5:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:"border: none;",tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle6:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:`background-color: ${e.light}; border-left: none; border-top: none; border-bottom: none; border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle7:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle8:{table:`border-collapse:collapse; border-bottom: 1px solid ${e.dark}; border-left: none; border-right: none; border-top: none;margin-left: auto;margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:`border-left: 1px solid ${e.dark};`,tdPrimeira:"border-right: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle9:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle10:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle11:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important`,tr:"border: none;",tdCabecalho:`background-color: ${e.dark};`,td:`background-color: ${e.light}; border-bottom: 1px solid #fff; border-right: 1px solid #fff`,tdPrimeira:`color: #fff;background-color: ${e.dark}; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important;`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle12:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light}; border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle13:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto ;width:${o}%; border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle14:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle15:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border-left: none; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:`border-bottom: 1px solid ${e.dark};`,tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle16:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle17:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto;width:${o}%;`,trCabecalho:"color: #fff;",tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle18:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 3px solid #fff !important`,tr:[`border: none; background-color: ${e.light};`,`color: #fff; border: none; background-color: ${e.dark};`],tdCabecalho:`background-color: ${e.dark};`,td:"border:none;",tdPrimeira:"border: none; border-right: 3px solid #fff",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle19:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle20:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle21:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0}}}function Lo(e){let o={};for(let t of e.split(";")){let r=t.indexOf(":");if(r<=0)continue;let n=t.slice(0,r).trim(),i=t.slice(r+1).trim();n&&i&&(o[n]=i)}return o}function Nl(e,o,t){let r=[];for(let n=0;n<o;n+=1){let i=n===0,s=i?e.trCabecalho:Array.isArray(e.tr)?n%2===0?e.tr[1]:e.tr[0]:e.tr,u=Array.from({length:t},(a,d)=>({td:i?e.tdCabecalho:d===0?e.tdPrimeira:e.td,p:i?e.pCabecalho:e.p}));r.push({tr:s,celulas:u})}return{linhas:r}}var Ct=e=>Array.from(e.children).filter(o=>o.tagName==="TD"||o.tagName==="TH"),ql=e=>Array.from(e.querySelectorAll("tr")).filter(o=>o.closest("table")===e);function _a(e,o,t,r,n){let i=e.adaptador,s=ql(t),u=Nl(r,s.length,Math.max(0,...s.map(a=>Ct(a).length)));if(i.versao===5){let a=o,d=a.plugins?.has("GeneralHtmlSupport")?a.plugins.get("GeneralHtmlSupport"):null,l=Ie(a,t.closest("figure")??t);if(!d||!l)return Y(e.doc,"N\xE3o foi poss\xEDvel aplicar o estilo: a tabela n\xE3o foi reconhecida pelo editor."),!1;if(Je(e,l))return i.recusarEscrita(),!1;let m=(y,v,b)=>{let c=Object.keys(Lo(v.getAttribute("style")??""));c.length&&b&&typeof d.removeModelHtmlStyles=="function"&&d.removeModelHtmlStyles(y,c,b)};return i.withEdit(o,()=>{m("table",t,l),d.setModelHtmlStyles("table",Lo(r.table),l),s.forEach((y,v)=>{let b=u.linhas[v];if(!b)return;let c=Ie(a,y);m("tr",y,c),c&&d.setModelHtmlStyles("tr",Lo(b.tr),c),Ct(y).forEach((f,k)=>{let x=Ie(a,f);if(x){m("td",f,x),d.setModelHtmlStyles("td",Lo(b.celulas[k]?.td??""),x);for(let w of x.getChildren())w.name==="paragraph"&&a.model.change(E=>E.setAttribute("estilo",b.celulas[k]?.p,w))}})}),r.cabecalho&&a.model.change(y=>y.setAttribute("headingRows",1,l))}),!0}return i.somenteLeitura(o)?(i.recusarEscrita(),!1):(i.withEdit(o,()=>{let a=t.ownerDocument;if(t.setAttribute("style",r.table),s.forEach((d,l)=>{let m=u.linhas[l];m&&(d.setAttribute("style",m.tr),Ct(d).forEach((y,v)=>{y.setAttribute("style",m.celulas[v]?.td??"");let b=m.celulas[v]?.p??"",c=Array.from(y.querySelectorAll("p")).filter(f=>f.closest("td, th")===y);if(c.length)for(let f of c)f.setAttribute("class",b);else{let f=a.createElement("p");f.setAttribute("class",b),f.append(...Array.from(y.childNodes)),y.append(f)}}))}),r.cabecalho&&s[0]&&!t.querySelector("thead")){let d=a.createElement("thead");d.append(s[0]),t.prepend(d)}n?.aoFinalCk4?.(t)}),!0)}var La="color1",$l="Clique na tabela que deseja aplicar o estilo!",St="dark-mode-color-";function Ol(e){let o=Number.parseInt(e.slice(1,7),16);return Math.round(((o>>16&255)*299+(o>>8&255)*587+(o&255)*114)/1e3)}function Hl(e){for(let o of e.querySelectorAll("tr, td")){let t=/background-color:\s*(#[0-9a-fA-F]{6})\b/.exec(o.getAttribute("style")??"")?.[1];t&&(o.classList.remove(`${St}black`,`${St}white`),o.classList.add(`${St}${Ol(t)>125?"black":"white"}`))}}var Ma={id:"table-styles",globais(e){let o=e.adaptador,t=a=>o.getSelectionElement(a)?.closest("table")??null;function r(a,d){let l=a.querySelector("#addEstiloTabela");l&&d&&/^color\d+$/.test(d)&&(l.className=`spro-opcoes grade ${d}`)}function n(a,d,l,m=!0,y){let v=l??o.getInstance();if(!v||!d)return;let[b,c,f]=d,k=eo[c],x=Number(f),w=k&&Number.isFinite(x)?At(k,x)[b]:void 0,E=y?.isConnected?y:y?null:t(v);if(w){if(!E){Y(e.doc,"A tabela n\xE3o est\xE1 mais no documento.");return}_a(e,v,E,{...w,cabecalho:m},{aoFinalCk4:Hl})}}function i(){let a=Object.keys(eo),d=Object.keys(At(eo[La])),l=g("div",{id:"selectColorTabela",class:"spro-opcoes",role:"radiogroup","aria-label":"Cor da tabela"},...a.map((v,b)=>g("label",{class:"spro-opcao",for:`colorStyle${b+1}`,title:`Varia\xE7\xE3o ${b+1}`},g("input",{type:"radio",name:"colorStyle","data-colorid":v,id:`colorStyle${b+1}`,value:`colorStyle${b+1}`,...b===0?{checked:"checked"}:{}}),g("span",{class:"spro-amostra"},g("span",{style:`background-color: ${eo[v]?.light}`}),g("span",{style:`background-color: ${eo[v]?.dark}`}))))),m=g("div",{id:"addEstiloTabela",class:`spro-opcoes grade ${La}`,role:"radiogroup","aria-label":"Estilo da tabela"},...d.map((v,b)=>{let c=b+1;return g("label",{class:"spro-opcao",for:`tableStyle${c}`,title:`Estilo ${c}`},g("input",{type:"radio",name:"tableStyle",id:`tableStyle${c}`,value:`tableStyle${c}`,...b===0?{checked:"checked"}:{}}),g("a",{class:"iconSelectStyleTable",style:`background-position-y: -${c*43}px`}))})),y=g("input",{type:"number",id:"addEstiloTableWidth",max:"100",step:"5",min:"5"});return re(j("Cor",{},l),j("Estilo",{},m),le("duas",j("Largura da tabela",{para:"addEstiloTableWidth"},to(y,"%")),j("Cabe\xE7alho",{},ge({id:"addEstiloTableHeader",checked:"checked"},"Primeira linha como cabe\xE7alho"))))}function s(a){try{let d=m=>Number.parseFloat(m?e.win.getComputedStyle(m).width:""),l=Math.round(100*d(a)/d(a?.parentElement??null));return Number.isFinite(l)?Math.min(100,Math.max(5,l)):80}catch{return 80}}function u(a,d){let l=d??o.getInstance();if(!l)return;let m=t(l),y=i(),v=y.querySelector("#addEstiloTableWidth");v&&(v.value=String(s(m)));for(let c of y.querySelectorAll('input[name="colorStyle"]'))c.addEventListener("change",()=>r(y,c.getAttribute("data-colorid")));let b=te(e.doc,{titulo:"Inserir estilo \xE0 tabela",largura:660,conteudo:g("div",{class:"spro-form"},y,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let c=y.querySelector('input[name="tableStyle"]:checked')?.value,f=y.querySelector('input[name="colorStyle"]:checked')?.getAttribute("data-colorid"),k=y.querySelector("#addEstiloTableWidth")?.value,x=y.querySelector("#addEstiloTableHeader:checked")!==null;!c||!f||!k||(n(null,[c,f,k],l,x,m),b.fechar())}},"Aplicar")))})}return{getSyleSelectedTable(a){let d=o.getInstance(a);d&&(t(d)?u(null,d):Y(e.doc,$l))},changeColorTable(a){r(e.doc,a?.getAttribute("data-colorid")??null)},getDialogSyleTable(){},buildHtmlSyleTable:i,openDialogSyleTable:a=>u(null,a),getSyleTable(a){let d=o.getInstance(a);d&&o.withEdit(d,()=>{})},setSyleTable:(a,d)=>n(null,a,d)}}};var Ra=/^[0-9A-Za-z-]+$/,zl="O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es!",Bl=/^https?:\/\/tinyurl\.com\/[0-9A-Za-z-]+$/,Da={id:"tiny-url",globais(e){let o=s=>Y(e.doc,s),t=s=>(e.fetch??e.win.fetch.bind(e.win))(s);async function r(s,u,a,d){let l=new URLSearchParams({url:s});u!==""&&l.set("alias",u);let m;try{m=await t(`https://tinyurl.com/api-create.php?${l}`)}catch{return o("Erro: n\xE3o foi poss\xEDvel gerar o link curto"),!1}if(m.status===400)return o("Erro: Nenhuma link gerado"),!1;if(m.status===422)return o("Erro: O nome personalizado j\xE1 existe. Insira outro."),!1;let y=(await m.text()).trim();if(m.status!==200||!Bl.test(y))return o("Erro: Nenhuma link gerado"),!1;if(a==="setinput")return e.win.setInputTinyUrl?.(y),!0;let v=d??e.adaptador.getInstance();if(!v)return!1;let b=`<a href="${ne(y)}" class="ancoraSei" target="_blank">${ne(y)}</a>`;return e.adaptador.withEdit(v,()=>e.adaptador.insertHtml(v,b)),!0}function n(s){let u=e.adaptador.getInstance(s);if(!u)return;let a=g("input",{type:"text",id:"urlTiny",placeholder:"https://exemplo.gov.br/endereco-muito-longo",autocomplete:"off"}),d=g("input",{type:"text",id:"aliasTiny",placeholder:"ex.: relatorio-2026",autocomplete:"off"}),l=g("p",{id:"tinyResult",class:"spro-dica"}),m=String(e.win.getSelection?.()??"").trim();m!==""&&ve(m)&&(a.value=m),d.addEventListener("input",()=>{l.replaceChildren();let v=d.value;v!==""&&(Ra.test(v)?l.append(`Resultado: https://tinyurl.com/${v}`):l.append(g("span",{class:"spro-erro"},"O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es.")))});let y=te(e.doc,{titulo:"Gerar link curto do TinyURL",conteudo:Be(Ce("Link que deseja encurtar",a),Ce("Nome personalizado",d,{opcional:!0,dica:"Letras, n\xFAmeros e travess\xF5es, com 5 caracteres ou mais."}),l,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:async()=>{let v=a.value.trim(),b=d.value.trim();if(v===""||!ve(v))return o("Digite um link v\xE1lido!");if(b!==""&&!Ra.test(b))return o(zl);if(b!==""&&b.length<5)return o("O nome personalizado deve ter mais de 4 (quatro) caracteres");await r(v,b,"insert",u)&&y.fechar()}},"Inserir")))})}return{getTinyUrl:n,ajaxTinyUrl:(s,u,a)=>r(s,u,a)}}};var Pt=[Hr,ra,xa,lr,ir,Vt,Rr,Pa,ua,Mr,Da,hn,br,In,Ma,Ia,xr,fn,ur,an,aa,ga,Xn,sa,wn,Er,un,wa,Dn,va,cn,tt,Nn,gr,Zt,Tr,ta];function Na(e,o,t){let r=e,n=[],i=[];for(let s of o){let u=!0;try{for(let[a,d]of Object.entries(s.globais(t))){if(r[a]!==void 0){u=!1,i.push({id:s.id,erro:new Error(`global ja definido: ${a}`)});continue}r[a]=d}}catch(a){u=!1,i.push({id:s.id,erro:a})}u&&n.push(s.id);try{r.SeiProEditorAdapter?.registerFeature?.({id:s.id})}catch{}}return{instalados:n,falhas:i}}function qa(e,o){let t=[];for(let r of e)try{r.iniciar?.(o)}catch(n){t.push({id:r.id,erro:n})}return t}var $a=`/*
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
`;var Oa=`/*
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
`;Fo(`${$a}
${Oa}`);var Ql=0,Tt=new Map;function Ul(e){return e?Array.isArray(e)?e:Object.entries(e).map(([o,t])=>({text:o,click:()=>t.call(null)})):[]}function Vl(e){for(let o of[...e.querySelectorAll("script")])o.remove();for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes])/^on/i.test(t.name)&&o.removeAttribute(t.name)}function It(e){Ue(e);for(let o of e.querySelectorAll("input.spro-intervalo"))o.getAttribute("data-spro-ligado")||(o.setAttribute("data-spro-ligado","1"),o.addEventListener("input",()=>Ue(o.parentElement??e)));for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))if(!o.getAttribute("data-spro-ligado")){o.setAttribute("data-spro-ligado","1");for(let t of["input","change"])o.addEventListener(t,()=>Ue(o.parentElement??e))}for(let o of e.querySelectorAll("[data-spro-abas]")){if(o.getAttribute("data-spro-ligado"))continue;o.setAttribute("data-spro-ligado","1");let t=[...o.querySelectorAll("[role='tab'][data-aba]")],r=[...o.querySelectorAll("[data-painel]")],n=s=>{for(let u of t){let a=u.getAttribute("data-aba")===s;u.setAttribute("aria-selected",String(a)),u.setAttribute("tabindex",a?"0":"-1")}for(let u of r)u.getAttribute("data-painel")===s?u.removeAttribute("hidden"):u.setAttribute("hidden","")};t.forEach((s,u)=>{s.addEventListener("click",()=>n(s.getAttribute("data-aba")??"")),s.addEventListener("keydown",a=>{let d=a.key,l=d==="ArrowRight"?1:d==="ArrowLeft"?-1:0,m=t[(u+l+t.length)%t.length];!l||!m||(a.preventDefault(),n(m.getAttribute("data-aba")??""),m.focus())})});let i=t.find(s=>s.getAttribute("aria-selected")==="true")??t[0];i&&n(i.getAttribute("data-aba")??"")}}function Ha(e,o,t){let r=t.id??`seiProDialog_${++Ql}`;Tt.get(r)?.fechar();let n=g("div",{id:r,class:"spro-form spro-legado"}),i=new e.DOMParser().parseFromString(`<!doctype html><html><body>${t.html??""}</body></html>`,"text/html");Vl(i.body),n.append(...[...i.body.childNodes].map(v=>o.importNode(v,!0)));let s=e.jQuery??e.$,u=s?s(n):n,a=()=>y.fechar();u.dialog=v=>((v==="close"||v==="destroy")&&a(),u);let d=Ul(t.buttons),l=d.length?g("div",{class:"spro-dialogo-rodape"},...d.map(v=>g("button",{type:"button",class:v.primary?"spro-botao primario":"spro-botao",onclick:()=>v.click?.call(n,u)},v.text??""))):null,m=typeof t.width=="number"?t.width:void 0,y=te(o,{titulo:t.title??"",...m?{largura:m}:{},conteudo:g("div",{},n,l),aoFechar:()=>{Tt.delete(r),t.onClose?.()}});return Tt.set(r,y),It(n),t.onOpen?.(u),u}var za="__seiProEditorTs",_t=window;if(!_t[za]){_t[za]=!0,_t.SeiProUi={abrirHtml:t=>Ha(window,document,t),ligar:It};let e=qt(window);e.aoRecusarEscrita(()=>Y(document,"Esta se\xE7\xE3o do documento \xE9 somente leitura."));let o={adaptador:e,doc:document,win:window,base:document.currentScript?.getAttribute($t)??"",checkOpcao:t=>Ft(t),verifyOpcao:t=>jt(t)};for(let t of Na(window,Pt,o).falhas)console.warn(`[SEIPro] recurso ${t.id} nao instalado:`,t.erro);e.waitReady(2e4).then(()=>{for(let t of qa(Pt,o))console.warn(`[SEIPro] recurso ${t.id} falhou ao iniciar:`,t.erro)}).catch(t=>console.warn("[SEIPro] editor nao detectado:",t))}})();
