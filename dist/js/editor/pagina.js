/* GERADO por editor/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function ye(e,o){let t=e.defaultView?.DOMParser??globalThis.DOMParser,n=new t().parseFromString(`<!doctype html><html><body>${o}</body></html>`,"text/html");return Array.from(n.body.childNodes).map(r=>e.importNode(r,!0))}function po(e,o){if(!e||typeof o!="function")return;let t=e,n=t.__seiProCtxBuilders;if(!n){let r=[];n=t.__seiProCtxBuilders=r,e.addEventListener("contextmenu",i=>{let l=i;if(l.shiftKey)return;let u=[];for(let a of r)try{u=u.concat(a(l.target)||[])}catch{}u.length&&(l.preventDefault(),Ba(e.ownerDocument,u,l.clientX,l.clientY))})}n.includes(o)||n.push(o)}function Ba(e,o,t,n){e.getElementById("seiProCtxMenu")?.remove();let r=e.createElement("div");r.id="seiProCtxMenu",r.style.cssText="position:fixed;z-index:2147483647;background:#fff;border:1px solid #ccc;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:4px;padding:4px 0;min-width:160px;font:13px sans-serif;",r.style.left=`${t}px`,r.style.top=`${n}px`;for(let l of o){let u=e.createElement("div");u.textContent=l.label,u.style.cssText="padding:6px 14px;cursor:pointer;white-space:nowrap;",u.addEventListener("mouseenter",()=>{u.style.background="#eef"}),u.addEventListener("mouseleave",()=>{u.style.background=""}),u.addEventListener("click",()=>{r.remove(),l.action()}),r.append(u)}r.addEventListener("mousedown",l=>l.preventDefault()),e.body.append(r);let i=l=>{r.contains(l.target)||(r.remove(),e.removeEventListener("mousedown",i))};setTimeout(()=>e.addEventListener("mousedown",i),0)}function Dt(e,o,t){if(typeof t!="function")return;let n=e.__seiProCtx;if(!n){let r={acoes:{},construtores:[]};n=e.__seiProCtx=r;try{e.addMenuGroup("seiProGroup",5)}catch{}e.contextMenu.addListener(i=>{let l=i?.$??null,u=null;for(let a of r.construtores){let c=[];try{c=a(l)||[]}catch{c=[]}for(let s of c){let p=`seiPro_${String(s.label).replace(/[^A-Za-z0-9]/g,"_")}`;r.acoes[p]=s.action,e.getCommand(p)||e.addCommand(p,{exec:()=>(r.acoes[p]?.(),!0)}),e.getMenuItem(p)||e.addMenuItem(p,{label:s.label,command:p,group:"seiProGroup"}),u=u??{},u[p]=o}}return u})}n.construtores.includes(t)||n.construtores.push(t)}var he=e=>e;function Nt(e,o={}){let t=()=>e.CKEDITOR,n=a=>!!a?.name&&t()?.instances[a.name]===a,r=a=>n(a)&&!a.readOnly,i=a=>he(a).document?.getBody()?.$??null,l=(a,c)=>{if(!a)return;let s=he(a);if(s.readOnly){o.fn?.();return}c(s)},u={versao:4,getInstance(a){let c=t();if(!c?.instances)return null;if(n(c.currentInstance))return c.currentInstance;let s=a?.closest?.("div.cke"),p=s?c.instances[s.id.replace("cke_","")]:void 0;if(r(p))return p;if(r(e.oEditor))return e.oEditor;let y=Object.values(c.instances);return y.find(v=>r(v))??y[0]??null},getAllInstances:()=>Object.values(t()?.instances??{}),focus:a=>he(a).focus(),saveSnapshot:a=>he(a).fire("saveSnapshot"),withEdit(a,c){let s=he(a);s.focus(),s.fire("saveSnapshot"),s.fire("lockSnapshot",{dontUpdate:!0});try{c()}finally{s.fire("unlockSnapshot"),s.fire("saveSnapshot")}},insertHtml:(a,c)=>l(a,s=>s.insertHtml(c)),insertText:(a,c)=>l(a,s=>s.insertText(c)),getSelectionElement:a=>he(a).getSelection()?.getStartElement()?.$??null,getSelectionParagraph(a){return u.getSelectionElement(a)?.closest("p")??null},insertHtmlBefore(a,c,s){l(a,()=>c.before(...ye(c.ownerDocument,s)))},reordenarLinhas(a,c){u.withEdit(a,()=>{for(let s of c)s.parentElement?.appendChild(s)})},duplicarTabela(a,c,s){u.withEdit(a,()=>c.after(...ye(c.ownerDocument,s),c.cloneNode(!0)))},getToolbarContainer:a=>he(a).container?.$.querySelector("span.cke_toolbox")??null,getBodyContainer:a=>i(a),findInBody(a,c){let s=i(a);return s?Array.from(s.querySelectorAll(c)):[]},appendToBody(a,c){l(a,s=>{let p=i(s);p&&p.append(...ye(p.ownerDocument,c))})},transformBodyHtml(a,c){l(a,s=>{let p=i(s);if(!p)return;let y=p.innerHTML,v=c(y);typeof v=="string"&&v!==y&&p.replaceChildren(...ye(p.ownerDocument,v))})},execCommand:(a,c,s)=>he(a).execCommand(c,s),applyStyle(a,c){let s=t()?.style;s&&he(a).applyStyle(new s(c))},getData:a=>he(a).getData(),setData:(a,c)=>l(a,s=>s.setData(c)),insertElement(a,c){l(a,s=>{let p=t()?.dom?.element.createFromHtml;p&&s.insertElement?s.insertElement(p(c,s.document)):s.insertHtml(c)})},saveSelection:a=>he(a).getSelection()?.createBookmarks(!0)??null,restoreSelection(a,c){let s=he(a).getSelection();s&&c&&s.selectBookmarks(c)},getSelectedText:a=>he(a).getSelection()?.getSelectedText()??"",getSelectedHtml(a){return he(a).getSelectedHtml?.()?.getHtml?.()??""},on:(a,c,s)=>he(a).on(c,s),off:(a,c,s)=>he(a).removeListener(c,s),fire:(a,c,s)=>he(a).fire(c,s),addContextMenu(a,c){let s=he(a),p=t();if(p&&s.contextMenu&&typeof s.addMenuItem=="function"){Dt(s,p.TRISTATE_OFF,c);return}po(i(a),c)},waitReady(a){return new Promise((c,s)=>{let p=Date.now(),y=()=>{let v=Object.values(t()?.instances??{}).find(f=>f.status==="ready");if(v)return c(v);if(Date.now()-p>a)return s(new Error("Timeout aguardando CKEditor 4"));setTimeout(y,100)};y()})},somenteLeitura:a=>!!he(a).readOnly,aoRecusarEscrita(a){o.fn=a},recusarEscrita(){o.fn?.()}};return u}var pe=e=>e,Fa={strike:"strikethrough",strikethrough:"strikethrough"},ja={strong:"bold",b:"bold",em:"italic",i:"italic",u:"underline",s:"strikethrough",strike:"strikethrough"},Qa=0;function qt(e,o={}){let t=e.document,n=f=>Array.from(f.model.document.roots??[]).filter(d=>d.isAttached()&&d.rootName!=="$graveyard"),r=f=>e.INFRA_EDITOR_CONFIG?.rootsAttributes?.[f],i=(f,d)=>{let b=f.editing.view.document.getRoot(d);return b?f.editing.view.domConverter.mapViewToDom(b):null},l=f=>{for(let E of n(f))if(r(E.rootName)?.principal){let x=i(f,E.rootName);if(x)return x}let d=t.querySelector('.ck-editor__editable_inline[aria-label="Corpo do Texto"]');return d||Array.from(t.querySelectorAll(".ck-editor__editable_inline")).reduce((E,x)=>x.childElementCount>(E?E.childElementCount:-1)?x:E,null)},u=f=>{let d=l(f);return d&&n(f).find(b=>i(f,b.rootName)===d)||null},a=f=>f.model.document.selection.getFirstPosition()?.root.rootName??null,c=f=>!!f&&!!r(f)?.somenteLeitura,s=(f,d)=>f.data.toModel(f.data.processor.toView(d)),p=(f,d,b)=>{for(let E=d;E;E=E.parentElement){let x=f.editing.view.domConverter.mapDomToView(E),w=x?f.editing.mapper.toModelElement(x):null;if(w?.name===b)return w}return null},y=(f,d)=>{let b=pe(f);if(c(a(b)))return o.fn?.();b.model.change(()=>b.model.insertContent(s(b,d),b.model.document.selection))},v={versao:5,getInstance(){let f=t.querySelector(".ck-editor__editable_inline")?.ckeditorInstance;return f&&f.state==="ready"?f:null},getAllInstances(){let f=v.getInstance();return f?[f]:[]},focus:f=>pe(f).focus(),saveSnapshot(){},withEdit(f,d){let b=pe(f);b.focus(),b.model.change(()=>d())},insertHtml:y,insertText(f,d){let b=pe(f);if(c(a(b)))return o.fn?.();b.model.change(E=>b.model.insertContent(E.createText(d)))},getSelectionElement(){let f=e.getSelection?.(),d=f&&f.rangeCount>0?f.anchorNode:null;return d?d.nodeType===1?d:d.parentElement:null},getSelectionParagraph:f=>v.getSelectionElement(f)?.closest("p")??null,insertHtmlBefore(f,d,b){let E=pe(f),x=E.editing.view.domConverter.mapDomToView(d),w=x?E.editing.mapper.toModelElement(x):null;if(w){if(c(w.root?.rootName))return o.fn?.();E.model.change(k=>E.model.insertContent(s(E,b),k.createPositionBefore(w)));return}y(f,b)},reordenarLinhas(f,d){let b=pe(f),E=d[0]?p(b,d[0],"table"):null,x=d.map(w=>p(b,w,"tableRow"));if(!(!E||x.some(w=>!w))){if(c(E.root?.rootName))return o.fn?.();b.model.change(w=>{for(let k of x)w.move(w.createRangeOn(k),w.createPositionAt(E,"end"))})}},duplicarTabela(f,d,b){let E=pe(f),x=p(E,d,"table");if(x){if(c(x.root?.rootName))return o.fn?.();E.model.change(w=>{w.insert(w.cloneElement(x),w.createPositionAfter(x)),E.model.insertContent(s(E,b),w.createPositionAfter(x))})}},getToolbarContainer(f){let d=pe(f).ui?.view?.toolbar?.element;return d?d.querySelector(".ck-toolbar__items")??d:null},getBodyContainer:f=>l(pe(f)),findInBody(f,d){let b=l(pe(f));return b?Array.from(b.querySelectorAll(d)):[]},appendToBody(f,d){let b=pe(f),E=u(b);if(!E)return y(f,d);if(c(E.rootName))return o.fn?.();b.model.change(x=>b.model.insertContent(s(b,d),x.createPositionAt(E,"end")))},transformBodyHtml(f,d){let b=pe(f),E=u(b);if(!E)return;let x=b.data.get({rootName:E.rootName,seiProInterno:!0}),w=d(x);if(typeof w!="string"||w===x)return;let k=b.model.document.selection.getFirstRange(),S=k&&k.start.root.rootName===k.end.root.rootName?{raiz:k.start.root,ps:[...k.start.path],pe:[...k.end.path]}:null,D=b.model.document.selection.isBackward;b.data.set({[E.rootName]:w}),S&&b.model.change(H=>{let O,$;try{O=b.model.createPositionFromPath(S.raiz,S.ps),$=b.model.createPositionFromPath(S.raiz,S.pe)}catch{O=$=H.createPositionAt(S.raiz,"end")}H.setSelection(H.createRange(O,$),{backward:D})})},execCommand(f,d,b){pe(f).execute(Fa[d]??d,b!==void 0?{value:b}:void 0)},applyStyle(f,d){let b=ja[d.element.toLowerCase()];b&&pe(f).execute(b)},getData(f){let d=pe(f),b=u(d);return b?d.data.get({rootName:b.rootName}):d.data.get()},setData(f,d){let b=pe(f),E=u(b);E?b.data.set({[E.rootName]:d}):b.data.set(d)},insertElement:(f,d)=>v.insertHtml(f,d),saveSelection(f){let d=pe(f),b=`spro-ed:${Qa++}`;return d.model.change(E=>{let x=d.model.document.selection.getFirstRange();x&&E.addMarker(b,{range:x,usingOperation:!1})}),b},restoreSelection(f,d){let b=pe(f);if(typeof d!="string")return;let E=b.model.markers.get(d);E&&b.model.change(x=>x.setSelection(E.getRange())),b.model.change(x=>{b.model.markers.has(d)&&x.removeMarker(d)})},getSelectedText:()=>String(e.getSelection?.()??""),getSelectedHtml(){let f=e.getSelection?.();if(!f||f.rangeCount===0)return"";let d=t.createElement("div");return d.append(f.getRangeAt(0).cloneContents()),d.innerHTML},on(f,d,b){if(d==="change")return pe(f).model.document.on("change:data",b);l(pe(f))?.addEventListener(d,b)},off(f,d,b){if(d==="change")return pe(f).model.document.off("change:data",b);l(pe(f))?.removeEventListener(d,b)},fire(f,d,b){l(pe(f))?.dispatchEvent(new CustomEvent(d,{detail:b}))},addContextMenu(f,d){po(l(pe(f)),d)},waitReady(f){return new Promise((d,b)=>{let E=Date.now(),x=()=>{let w=v.getInstance();if(w)return d(w);if(Date.now()-E>f)return b(new Error("Timeout aguardando CKEditor 5"));setTimeout(x,100)};x()})},somenteLeitura:f=>c(a(pe(f))),aoRecusarEscrita(f){o.fn=f},recusarEscrita(){o.fn?.()}};return v}function Ro(e){return e.document.querySelector(".ck-editor__editable")?5:e.CKEDITOR?.instances?4:0}function $t(e){let o=null,t={},n=()=>{if(o)return o;let l=Ro(e);return l===5?o=qt(e,t):l===4&&(o=Nt(e,t)),o},r=()=>{let l=n();if(!l)throw new Error("Editor ainda nao detectado (nem CK4 nem CK5)");return l},i=l=>((...u)=>r()[l](...u));return{get versao(){return n()?.versao??0},getInstance:l=>n()?.getInstance(l)??null,getAllInstances:()=>n()?.getAllInstances()??[],focus:i("focus"),saveSnapshot:i("saveSnapshot"),withEdit:i("withEdit"),insertHtml:i("insertHtml"),insertText:i("insertText"),getSelectionElement:i("getSelectionElement"),getSelectionParagraph:i("getSelectionParagraph"),insertHtmlBefore:i("insertHtmlBefore"),reordenarLinhas:i("reordenarLinhas"),duplicarTabela:i("duplicarTabela"),getToolbarContainer:i("getToolbarContainer"),getBodyContainer:i("getBodyContainer"),findInBody:i("findInBody"),appendToBody:i("appendToBody"),transformBodyHtml:i("transformBodyHtml"),execCommand:i("execCommand"),applyStyle:i("applyStyle"),getData:i("getData"),setData:i("setData"),insertElement:i("insertElement"),saveSelection:i("saveSelection"),restoreSelection:i("restoreSelection"),getSelectedText:i("getSelectedText"),getSelectedHtml:i("getSelectedHtml"),on:i("on"),off:i("off"),fire:i("fire"),addContextMenu:i("addContextMenu"),somenteLeitura:i("somenteLeitura"),aoRecusarEscrita(l){t.fn=l},recusarEscrita(){t.fn?.()},waitReady(l){let u=Date.now();return new Promise((a,c)=>{let s=()=>{let p=n();if(p)return p.waitReady(Math.max(1,l-(Date.now()-u))).then(a,c);if(Date.now()-u>l)return c(new Error("Editor nao detectado (nem CK4 nem CK5)"));setTimeout(s,100)};s()})}}}var Ot="data-base";function Ht(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(r=>r?.configGeral).find(Array.isArray)?.find(r=>r?.name===o)?.value}function zt(e,o){let t=Ht(e,o);return!(t===!1||t===0||t==="")}function Bt(e,o){let t=Ht(e,o);return t===!0||t===1||t==="1"}function Ft(e=localStorage){try{return e.getItem("configBasePro")}catch{return null}}function jt(e,o=localStorage){return zt(Ft(o),e)}function Qt(e,o=localStorage){return Bt(Ft(o),e)}function mo(e){e.style.display="",e.ownerDocument.defaultView?.getComputedStyle?.(e)?.display==="none"&&(e.style.display="block")}function go(e){e.style.display="none"}var Ut=e=>(e?.nodeType===1?e:e?.parentElement??null)?.closest("p")??null;function Vt(e){let o=()=>e.adaptador.versao===5,t=(n,r)=>{let i=n.editing.view.domConverter.mapDomToView(r);return i?n.editing.mapper.toModelElement(i):null};return{selecionados(n){let r=()=>{let v=e.adaptador.getSelectionParagraph(n);return v?[v]:[]};if(o()){let v=n,d=[...v.model.document.selection.getSelectedBlocks()].map(b=>{let E=v.editing.mapper.toViewElement(b);return E?v.editing.view.domConverter.mapViewToDom(E):null}).filter(b=>!!b&&b.tagName==="P");return d.length?d:r()}let l=e.adaptador.getBodyContainer(n)?.ownerDocument?.getSelection?.();if(!l||l.rangeCount===0||!l.anchorNode)return r();let u=Ut(l.anchorNode),a=Ut(l.focusNode);if(!u&&!a||(u=u??a,a=a??u,!u||!a))return r();if(u===a)return[u];let c=u,s=a;u.compareDocumentPosition(a)&2&&(c=a,s=u);let p=[],y=c;for(let v=0;y&&v<5e3&&(y.tagName.toLowerCase()==="p"&&p.push(y),y!==s);v+=1)y=y.nextElementSibling;return p.length?p:[c]},classeDeEstilo(n,r){return o()?t(n,r)?.getAttribute("estilo")??"":r.getAttribute("class")??""},definirClasse(n,r,i){if(o()){let l=n,u=t(l,r);u&&l.model.change(a=>a.setAttribute("estilo",i,u)),e.win.SeiProGhs?.setEstilos(r,{"text-align":null},n);return}r.removeAttribute("style"),r.setAttribute("class",i)},definirTextAlign(n,r,i){if(o()){e.win.SeiProGhs?.setEstilos(r,{"text-align":i},n);return}r.removeAttribute("style"),r.style.textAlign=i}}}var Ua=[{left:"Texto_Alinhado_Esquerda",center:"Texto_Centralizado",right:"Texto_Alinhado_Direita",justify:"Texto_Justificado"},{left:"Tabela_Texto_Alinhado_Esquerda",center:"Tabela_Texto_Centralizado",right:"Tabela_Texto_Alinhado_Direita",justify:"Tabela_Texto_Justificado"},{left:"Texto_Alinhado_Esquerda_Maiusc",center:"Texto_Centralizado_Maiusculas",right:"Texto_Alinhado_Direita_Maiusc",justify:"Texto_Justificado_Maiusculas"}];function Va(e,o){let t=Ua.find(n=>Object.values(n).includes(e));return t?t[o]:null}function Ga(e,o){let t=e?.closest(".cke_top")?.querySelector(".divAlignText");if(t)return t;for(let n=e?.parentElement??null;n;n=n.parentElement){let r=n.querySelector(".divAlignText");if(r)return r}return o.querySelector(".divAlignText")}var Gt={id:"align",globais(e){let o=Vt(e);return{setAlignText(t,n){let r=e.adaptador.getInstance(t);if(!r||e.adaptador.somenteLeitura(r))return;let i=o.selecionados(r);i.length&&e.adaptador.withEdit(r,()=>{for(let l of i){let u=Va(o.classeDeEstilo(r,l),n);u?o.definirClasse(r,l,u):o.definirTextAlign(r,l,n)}})},openAlignText(t){if(!t)return;let n=Ga(t,e.doc);t.classList.contains("cke_button_on")?(t.classList.replace("cke_button_on","cke_button_off"),n&&go(n)):(t.classList.remove("cke_button_off"),t.classList.add("cke_button_on"),n&&mo(n))},closeAlignText(){for(let t of e.doc.querySelectorAll(".getAlignButtom"))t.classList.remove("cke_button_on"),t.classList.add("cke_button_off");for(let t of e.doc.querySelectorAll(".divAlignText"))t.style.display="none"}}}};var Do=["contenteditable","spellcheck","data-editor","data-processed","data-complete","data-hveid"],No=["data-cke-saved-","data-sfc-","data-copy-service"],qo=["cke_","dark-mode-"],Kt=["contenteditable"],Wa=/<[^>]*\s(on[a-z]+\s*=|(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)\s*=\s*["']?[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html))/i,Ka=/^[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html)/i,Ja=/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,$o=(e,o)=>!!e&&e.indexOf(o)!==-1;function fo(e,o,t){let n=r=>{let i=(r&255).toString(16);return i.length===1?`0${i}`:i};return`#${n(e)}${n(o)}${n(t)}`}function Jt(e,o=fo){return e&&e.replace(/rgba?\(\s*(\d+)(?:\s*,\s*|\s+)(\d+)(?:\s*,\s*|\s+)(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/gi,(t,n,r,i,l,u)=>{let a=Number.parseInt(n,10),c=Number.parseInt(r,10),s=Number.parseInt(i,10),p=l?Number.parseFloat(l)/(u?100:1):1;if(Number.isNaN(p)||p>=1)return o(a,c,s);if(p<=0)return"transparent";let y=v=>Math.round(p*v+(1-p)*255);return o(y(a),y(c),y(s))})}function Oo(e,o){return/rgba?\(|cke_protected|data-cke-saved|data-sfc|data-copy-service|data-hveid|dark-mode-|\sspellcheck|\bcke_/i.test(e)||Wa.test(e)?!0:!$o(o,"contenteditable")&&/\scontenteditable/i.test(e)}function Xt(e,o){for(let t of Array.from(e.childNodes))t.nodeType===8?/cke_protected/.test(t.nodeValue??"")&&o.push(t):t.nodeType===1&&Xt(t,o)}function Zt(e,o,t=fo){let n=[];Xt(e,n);for(let i of n)i.parentNode?.removeChild(i);let r=e.querySelectorAll("*");for(let i=0;i<r.length;i++){let l=r[i];for(let a of Do)$o(o,a)||l.hasAttribute(a)&&l.removeAttribute(a);for(let a of Array.from(l.attributes)){let c=a.name;if(/^on/i.test(c)||Ja.test(c)&&Ka.test(a.value||"")){l.removeAttribute(c);continue}for(let s of No)if(c.indexOf(s)===0){l.removeAttribute(c);break}}if(l.classList?.length){for(let a of Array.from(l.classList))for(let c of qo)if(a.indexOf(c)===0){l.classList.remove(a);break}l.classList.length||l.removeAttribute("class")}let u=l.getAttribute("style");u&&/rgba?\(/i.test(u)&&l.setAttribute("style",Jt(u,t))}return e}function Xa(e,o,t,n=fo){if(typeof e!="string"||e===""||!Oo(e,o))return e;let r=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return Zt(r.body,o,n),r.body.innerHTML}var oo=e=>e,Za='.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';function Wt(e){let o=e.adaptador,t=e.win,n=()=>e.doc.defaultView?.DOMParser??globalThis.DOMParser,r=(d,b,E)=>typeof t.rgbToHex=="function"?t.rgbToHex(d,b,E):fo(d,b,E),i=()=>Kt,l=(d,b)=>Xa(d,b,n(),r),u=d=>Jt(d,r),a=(d,b)=>Zt(d,b,r);function c(d){let b=d||o.getInstance();if(!b)return!1;let E=o.getData(b),x=l(E,i());return x===E?!1:(o.setData(b,x),typeof t.enableButtonSavePro=="function"&&t.enableButtonSavePro(),!0)}function s(d){let b=oo(d);if(!b._limpezaProEmAndamento){b._limpezaProEmAndamento=!0;try{o.transformBodyHtml(d,E=>l(E,i()))}catch{}setTimeout(()=>{b._limpezaProEmAndamento=!1},0)}}function p(d){let b=oo(d).dataProcessor;if(!b?.htmlFilter||typeof b.htmlFilter.addRules!="function")return!1;let E=i();return b.htmlFilter.addRules({elements:{$:x=>{let w=x.attributes;if(w){for(let k in w)if(!(!Object.hasOwn(w,k)||$o(E,k))){if(Do.indexOf(k)!==-1){delete w[k];continue}for(let S of No)if(S!=="data-cke-saved-"&&k.indexOf(S)===0){delete w[k];break}}if(typeof w.class=="string"){let k=w.class.split(/\s+/).filter(S=>{if(!S)return!1;for(let D of qo)if(S.indexOf(D)===0)return!1;return!0});k.length?w.class=k.join(" "):delete w.class}typeof w.style=="string"&&/rgba?\(/i.test(w.style)&&(w.style=u(w.style))}}}},{applyToAll:!0}),!0}function y(d){let b=oo(d).data;if(!b||typeof b.on!="function")return!1;let E=i();return b.on("get",(x,w)=>{w?.[0]?.seiProInterno||typeof x.return=="string"&&(x.return=l(x.return,E))},{priority:"low"}),!0}function v(d){let b=oo(d);b._limpezaProSalvarHook||(b._limpezaProSalvarHook=!0,e.doc.addEventListener("mousedown",E=>{let x=E.target,w=!1;try{w=!!x?.closest?.(Za)}catch{w=!1}w&&s(d)}))}function f(d){if(!d)return;let b=oo(d);if(b._limpezaProRegistrada||(b._limpezaProRegistrada=!0,b.model&&y(d)))return;if(!b.model&&p(d)){o.on(d,"paste",x=>{let w=x;w?.data&&typeof w.data.dataValue=="string"&&(w.data.dataValue=l(w.data.dataValue,i()))});return}o.on(d,"paste",x=>{let w=x;if(w?.data&&typeof w.data.dataValue=="string"){w.data.dataValue=l(w.data.dataValue,i());return}setTimeout(()=>s(d),0)}),v(d);let E=!1;o.on(d,"change",()=>{b._limpezaProEmAndamento||E||(E=!0,setTimeout(()=>{E=!1;let x=o.getData(d);typeof x=="string"&&Oo(x,i())&&s(d)},400))})}return{limparHtmlPro:l,rgbParaHexPro:u,limparRaizPro:a,limparEditorPro:c,registrarLimpezaAutomaticaPro:f}}var Yt={id:"auto-cleanup",globais(e){let o=Wt(e);return{ATRIBUTOS_LIXO_PRO:Do,PREFIXOS_ATRIBUTO_LIXO_PRO:No,PREFIXOS_CLASSE_LIXO_PRO:qo,ATRIBUTOS_PRESERVADOS_CK4_PRO:Kt,precisaLimparEditorPro:Oo,rgbParaHexPro:o.rgbParaHexPro,limparRaizEditorPro:o.limparRaizPro,limparHtmlEditorPro:o.limparHtmlPro,limparEditorPro:o.limparEditorPro,registrarLimpezaAutomaticaPro:o.registrarLimpezaAutomaticaPro}},iniciar(e){if(e.adaptador.versao===5)try{Wt(e).registrarLimpezaAutomaticaPro(e.adaptador.getInstance())}catch{}}};function g(e,o={},...t){let n=document.createElement(e);for(let[r,i]of Object.entries(o))i===void 0||i===!1||(typeof i=="function"?n.addEventListener(r.replace(/^on/,""),i):i===!0?n.setAttribute(r,""):r==="class"?n.className=i:r==="value"&&e==="textarea"?n.value=i:n.setAttribute(r,i));for(let r of t)r!=null&&r!==!1&&n.append(r);return n}var Te={fill:"currentColor",stroke:"none"},er="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",or={estrela:[["path",{d:er}]],estrelaCheia:[["path",{d:er,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Te}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Te}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Te}],["circle",{cx:"12",cy:"12",r:"1.4",...Te}],["circle",{cx:"19",cy:"12",r:"1.4",...Te}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Te}],["circle",{cx:"15",cy:"6",r:"1.3",...Te}],["circle",{cx:"9",cy:"12",r:"1.3",...Te}],["circle",{cx:"15",cy:"12",r:"1.3",...Te}],["circle",{cx:"9",cy:"18",r:"1.3",...Te}],["circle",{cx:"15",cy:"18",r:"1.3",...Te}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},fc=Object.keys(or);function fe(e,o=18,t=document){let n="http://www.w3.org/2000/svg",r=t.createElementNS(n,"svg"),i={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[l,u]of Object.entries(i))r.setAttribute(l,u);for(let[l,u]of or[e]){let a=t.createElementNS(n,l);for(let[c,s]of Object.entries(u))a.setAttribute(c,s);r.append(a)}return r}function Ya(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}function tr(e){let o=[...e.querySelectorAll("dialog[open]")],t=!0;return o.filter(i=>{try{return i.matches(":modal")}catch{return t=!1,!1}}).at(-1)??(t?void 0:o.at(-1))??e.body??e.documentElement}function rr(e,o,t,n,r){let i=e.body??e.documentElement;for(let p of[i,...e.querySelectorAll("dialog")])for(let y of[...p.children])y.classList.contains("spro-aviso")&&y.remove();let l=g("div",{class:"spro-aviso",role:"status"},fe("check",16),g("span",{},o),...Ya(t).map(p=>g("button",{type:"button",onclick:()=>{l.remove(),p.fazer()}},p.rotulo)));l.setAttribute("popover","manual");let u=()=>{try{l.showPopover?.()}catch{}},a=Date.now()+n,c=()=>{let p=tr(e);p.append(l),u(),p.localName==="dialog"&&p.addEventListener("close",()=>{if(!(!s||!p.contains(l))){if(r&&tr(e).localName!=="dialog"&&r(o,t,Math.max(0,a-Date.now()))){s=!1,l.remove();return}c()}},{once:!0})},s=!0;return c(),setTimeout(()=>{s=!1,l.remove()},n),l}var ei=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function bo(e={}){return({titulo:o,conteudo:t,icone:n,largura:r,aoFechar:i})=>{let l=g("dialog",{class:"spro-dialogo","aria-label":o});r&&(l.style.width=`min(${r}px, calc(100vw - 24px))`);let u=()=>{l.open&&l.close()};return l.append(g("header",{},n?g("span",{class:"spro-dialogo-icone","aria-hidden":"true"},fe(n,18)):null,g("h2",{},o),g("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:u},fe("fechar",16))),g("div",{class:"spro-dialogo-corpo"},t)),l.addEventListener("close",()=>{l.remove(),e.aoFechar?.(),i?.()}),document.body.append(l),e.aoAbrir?.(),l.showModal(),l.querySelector(ei)?.focus({preventScroll:!0}),{fechar:u}}}function nr(e){return(o,t="Confirmar",n="Cancelar")=>new Promise(r=>{let i=!1,l=null,u=g("div",{},g("p",{},o),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>l?.fechar()},n),g("button",{type:"button",class:"spro-botao perigo",onclick:()=>{i=!0,l?.fechar()}},t)));l=e({titulo:"Confirmar",icone:"alerta",conteudo:u,aoFechar:()=>r(i)})})}function ar(e){let o=bo();return(t,n)=>(zo(t,e),Ho(t),o(n))}function Ho(e){let o=e.documentElement.getAttribute("data-spro-tema")==="escuro";try{o||=!!e.defaultView?.localStorage?.getItem("darkModePro")}catch{}e.documentElement.setAttribute("data-tema",o?"escuro":"claro")}function zo(e,o){if(e.querySelector('style[data-seipro-editor="base"]'))return;let t=e.createElement("style");t.setAttribute("data-seipro-editor","base"),t.textContent=o,(e.head??e.documentElement).append(t)}var Bo="";function Fo(e){Bo=e}var te=(e,o)=>ar(Bo)(e,o);function ho(e){zo(e,Bo),Ho(e)}function Y(e,o){ho(e),rr(e,o,void 0,7e3)}var oi=new Set(["a","\xE0","algo","algu\xE9m","algum","alguma","algumas","alguns","ao","aos","aquela","aquelas","aquele","aqueles","aquilo","as","\xE0s","cada","certa","certas","certo","certos","com","comigo","como","conosco","consigo","contigo","convosco","cuja","cujas","cujo","cujos","da","das","de","dessa","dessas","desse","desses","desta","destas","do","dos","dum","duma","dumas","duns","e","\xE9","ela","elas","ele","eles","em","entre","essa","essas","esse","esses","esta","estas","este","estes","eu","isso","isto","la","las","lhe","lhes","lo","los","me","mesma","mesmas","mesmo","mesmos","meu","meus","mim","minha","minhas","muita","muitas","muito","muitos","na","nada","n\xE3o","nas","nenhum","nenhuma","nenhumas","nenhuns","ningu\xE9m","no","nos","n\xF3s","nossa","nossas","nosso","nossos","num","numa","numas","nuns","o","onde","os","ou","outra","outras","outrem","outro","outros","para","pela","pelas","pelo","por","pouca","poucas","pouco","poucos","quais","quaisquer","qual","qualquer","quando","quanta","quantas","quanto","quantos","que","quem","s\xE3o","se","seja","sem","seu","seus","si","sob","sobre","sua","suas","tanta","tantas","tanto","tantos","te","teu","teus","ti","toda","todas","todo","todos","tu","tua","tuas","tudo","um","uma","umas","uns","v\xE1ria","v\xE1rias","v\xE1rio","v\xE1rios","voc\xEA","voc\xEAs","vos","v\xF3s","vossa","vossas","vosso","vossos"," "," "," ","","0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"]),ir=new Map([["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1e3]]);function ti(e){let o=0,t=e.split("");return t.forEach((n,r)=>{let i=ir.get(n),l=ir.get(t[r+1]);o+=i<l?-i:i}),o}function je(e){return!e||typeof e!="string"||e.trim()===""?"":e.includes(" ")?e.split(" ").map((o,t)=>o===""?o:oi.has(o.toLowerCase())&&t!==0?o.toLowerCase():ti(o)>0?o.toUpperCase():o[0].toUpperCase()+o.substring(1).toLowerCase()).join(" "):e[0].toUpperCase()+e.substring(1).toLowerCase()}function ne(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var sr={id:"cap-letter",globais:e=>({convertFirstLetter(o){let t=e.adaptador.getInstance(o);if(!t)return;let n=e.adaptador.getSelectedText(t);if(!n||n.trim()===""){Y(e.doc,"Selecione um texto para converter");return}e.adaptador.insertHtml(t,ne(je(n)))}})};var lr="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function Le(e){let o=new Uint32Array(Math.max(0,e));crypto.getRandomValues(o);let t="";for(let n of o)t+=lr[n%lr.length];return t}var ri=()=>`<span class="ancoraSei checkboxSEI" data-id="${Le(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`,cr={id:"checkbox",globais:e=>({getInsertCheckboxButtom(o){let t=e.adaptador.getInstance(o);t&&e.adaptador.withEdit(t,()=>e.adaptador.insertHtml(t,ri()))}})};function re(...e){return g("div",{class:"spro-form"},...e)}function le(e,...o){return g("div",{class:e==="auto"?"spro-grade":`spro-grade ${e}`},...o)}function ce(...e){return g("p",{class:"spro-dica"},...e)}var ni=new Set(["text","number","date","url","search","password","email","tel","file",""]);function ai(e){if(e.nodeType!==1)return e;let o=e,t=o.tagName;return t==="SELECT"?(o.classList.add("spro-campo"),o.hasAttribute("multiple")?o:g("div",{class:"spro-seletor"},o)):((t==="TEXTAREA"||t==="INPUT"&&ni.has(o.getAttribute("type")??""))&&o.classList.add("spro-campo"),o)}function j(e,o,...t){let n=[e??""];o.opcional&&n.push(" ",g("span",{class:"spro-opcional"},"(opcional)"));let r=e?g(o.para?"label":"div",{class:"spro-rotulo",...o.para?{for:o.para}:{}},g("span",{},...n),o.valor!==void 0?g("span",{class:"spro-valor",...o.para?{"data-valor-de":o.para}:{}},o.valor):null):null;return g("div",{class:o.largo?"spro-grupo spro-largo":"spro-grupo"},r,...t.map(ai),o.dica?g("p",{class:"spro-dica"},o.dica):null)}function Qe(e,o,t){let n=e.querySelector(`[data-valor-de="${o}"]`);n&&(n.textContent=t)}function Uo(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo spro-prefixo"},g("span",{},o),e)}function to(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo"},e,g("span",{},o))}function jo(e){let o=Number(e.getAttribute("min")??0),t=Number(e.getAttribute("max")??100),n=t>o?(Number(e.value)-o)/(t-o)*100:0;e.style.setProperty("--p",`${Math.min(100,Math.max(0,n))}%`)}function ro(e){let o=g("input",{type:"range",class:"spro-intervalo",id:e.id,min:String(e.min),max:String(e.max),step:String(e.step),...e.value!==void 0?{value:String(e.value)}:{}});return jo(o),o.addEventListener("input",()=>jo(o)),o}function ge(e,o,t="checkbox"){return g("label",{class:"spro-caixa"},g("input",{type:t,...e}),g("span",{},o))}function Qo(e){let o=e.parentElement?.querySelector(".spro-cor-hex");o&&(o.textContent=e.value)}function no(e){let o=g("input",{type:"color",...e}),t=g("label",{class:"spro-cor"},o,g("span",{class:"spro-cor-hex"},e.value));return o.addEventListener("input",()=>Qo(o)),o.addEventListener("change",()=>Qo(o)),t}function Ue(e){for(let o of e.querySelectorAll("input.spro-intervalo"))jo(o);for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))Qo(o)}function Re(e,o,t={}){let n=g("button",{type:"button",class:"spro-botao-texto",...t.id?{id:t.id}:{},...t.expansivel?{"aria-expanded":"false"}:{}},e,t.expansivel?fe("chevron",14):null);return n.addEventListener("click",()=>{t.expansivel&&n.setAttribute("aria-expanded",String(n.getAttribute("aria-expanded")!=="true")),o()}),n}function Vo(e,...o){return g("div",{class:"spro-painel",...e},...o)}function qe(e,o={}){return g("div",{class:o.xadrez?"spro-previa xadrez":"spro-previa",...o.vazio?{"data-vazio":o.vazio}:{},...e})}function we(e,o,t,n){let r=new Map,i=new Map,l=a=>{for(let[c]of o){let s=c===a;r.get(c)?.setAttribute("aria-selected",String(s)),r.get(c)?.setAttribute("tabindex",s?"0":"-1"),s?i.get(c)?.removeAttribute("hidden"):i.get(c)?.setAttribute("hidden","")}n?.(a)},u=g("div",{class:"spro-segmentado largo",role:"tablist"});return o.forEach(([a,c],s)=>{let p=g("button",{type:"button",role:"tab",id:`${e}Tab_${a}`,"aria-controls":`${e}Painel_${a}`,"aria-selected":"false",tabindex:"-1",onclick:()=>l(a),onkeydown:y=>{let v=y.key,f=v==="ArrowRight"?1:v==="ArrowLeft"?-1:0,d=o[(s+f+o.length)%o.length]?.[0];!f||!d||(y.preventDefault(),l(d),r.get(d)?.focus())}},c);r.set(a,p),u.append(p),i.set(a,g("div",{role:"tabpanel",id:`${e}Painel_${a}`,"aria-labelledby":`${e}Tab_${a}`,hidden:""},t[a]))}),{barra:u,paineis:[...i.values()],selecionar:l}}function Be(...e){return re(...e)}function Ce(e,o,t={}){return j(e,{para:o.id||void 0,...t},o)}function dr(e){return e.nr_sei!==""?`${e.documento} (${e.nr_sei})`:e.documento}var ur=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),pr={id:"citacao",globais(e){let o=e.adaptador,t=e.win,n=a=>Y(e.doc,a),r=()=>t.dadosProcessoPro?.listDocumentos??[];function i(a,c=9e3){if(t.checkProcessoSigiloso?.()){n("N\xE3o dispon\xEDvel para processos sigilosos"),o.getInstance(a);return}if(!(c<=0)){if(t.dadosProcessoPro?.listDocumentos!==void 0){o.getInstance(a),l(a);return}setTimeout(()=>i(a,c-100),500)}}function l(a){if(t.checkProcessoSigiloso?.())return;let c=o.getInstance(a);if(!c)return;let s=r().filter(k=>k.documento!==""),p=g("input",{type:"search",id:"filtroCitacao",placeholder:"Filtrar por tipo ou n\xFAmero SEI\u2026",autocomplete:"off"}),y=g("div",{id:"listaCitacao",class:"spro-checklist",role:"group","aria-label":"Documentos do processo"}),v=s.map(k=>{let S=ge({value:k.id_protocolo,name:"citacaoDocumento"},dr(k));return S.setAttribute("data-busca",ur(dr(k))),S});y.append(...v);let f=g("p",{class:"spro-dica",id:"resumoCitacao"}),d=()=>v.map(k=>k.querySelector("input")).filter(k=>typeof k.checked=="boolean"?k.checked:k.hasAttribute("checked")).map(k=>k.getAttribute("value")??""),b=()=>{let k=d().length;Qe(x,"filtroCitacao",`${k} ${k===1?"selecionado":"selecionados"}`);let S=ur(p.value.trim()),D=0;for(let H of v)S===""||(H.getAttribute("data-busca")??"").includes(S)?(H.removeAttribute("hidden"),D+=1):H.setAttribute("hidden","");f.textContent=s.length===0?"O processo ainda n\xE3o tem documentos para referenciar.":D===0?"Nenhum documento corresponde ao filtro.":""};p.addEventListener("input",b),y.addEventListener("change",b);let E=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let k=d();if(!k.length){n("Selecione ao menos um documento.");return}k.forEach((S,D)=>{let H=u(S,c);H&&D<k.length-2&&o.insertText(c,", "),H&&D===k.length-2&&o.insertText(c," e ")}),w.fechar()}},"Inserir"),x=re(j("Documentos do processo",{para:"filtroCitacao",valor:"0 selecionados"},p),y,f,ce("Cada documento marcado entra no texto como refer\xEAncia, na ordem da lista, separados por v\xEDrgula e \u201Ce\u201D."),g("div",{class:"spro-dialogo-rodape"},E)),w=te(e.doc,{titulo:"Inserir refer\xEAncia de documento do processo",largura:600,conteudo:x});b(),p.focus({preventScroll:!0})}function u(a,c){let s=c??o.getInstance();if(!s)return!1;let p=r().find(E=>E.id_protocolo===a);if(!p?.documento)return!1;let y=t.textoParaHtmlPro??ne,v=p.nr_sei!==""?p.nr_sei:p.documento,f=t.getCitacaoDoc?.()??"SEI n\xBA ",d=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${y(p.id_protocolo)}" style="text-indent:0;">${y(v)}</a></span>`,b=p.nr_sei!==""||t.getConfigValue?.("citacaodoc")==="citacaodoc_4"?`${y(p.documento.trim())}&nbsp;(${f}${d})`:d;return t.htmlLinksProtocoloEditorPro&&(b=t.htmlLinksProtocoloEditorPro(b,s)),o.withEdit(s,()=>o.insertHtml(s,b)),!0}return{getCitacaoDocumento:i,getDialogCitacaoDocumento:l,insertCitacaoDocumento:u}}};var ii="36pt";function si(e){return/urn:schemas-microsoft-com:office|class="?Mso|mso-/i.test(e||"")}function Go(e,o){let t=["mso-list","margin-left","text-indent","mso-add-space","mso-text-indent-alt"],n=(e||"").split(";").filter(r=>{let i=(r.split(":")[0]??"").trim().toLowerCase();return i&&!t.includes(i)});return o&&n.push(o),n.join(";")}function li(e){let o="",t=e;for(;t>0;)t--,o=String.fromCharCode(97+t%26)+o,t=Math.floor(t/26);return o}var ci=/^\s*(\d+(?:\.\d+)*)/,di=/^\s*[a-z]{1,2}\)\s/;function ui(e,o){let t=o.parseFromString(e,"text/html"),n={},r=!1;for(let a of Array.from(t.body.querySelectorAll("p, h1, h2, h3, h4, h5, h6"))){let c=a.getAttribute("style")||"",s=a.querySelector('span[style*="mso-list:Ignore"], span[style*="mso-list: Ignore"]'),p=null;if(/mso-list\s*:/i.test(c)&&s){let f=(s.textContent??"").replace(/\u00a0/g," ").trim();if(!(/^\d+(\.\d+)*\.?$/.test(f)||/^[a-z]{1,2}[).]$/i.test(f)||/^[ivxlc]+[.)]$/i.test(f)))continue;p=f.replace(/\.$/,"");let b=p.split(".");if(/^\d/.test(p)&&b.length>5){let x=b.slice(0,5).join(".");n[x]=(n[x]??0)+1,p=`${li(n[x])})`}let E=s.parentNode;for(s.remove();E&&E!==a&&!(E.textContent??"").trim()&&E.parentNode;){let x=E.parentNode;E.remove(),E=x}a.insertBefore(t.createTextNode(`${p} `),a.firstChild),/^MsoList/i.test(a.className)&&(a.className="MsoNormal"),c=Go(c),r=!0}let y=(a.textContent??"").replace(/\u00a0/g," ");if(di.test(y)){a.setAttribute("style",Go(c,`margin-left:${ii}`)),r=!0;continue}let v=y.match(ci);if(v&&(v[1].includes(".")||p)){let f=Go(c);f!==(a.getAttribute("style")||"")&&(r=!0),f?a.setAttribute("style",f):a.removeAttribute("style")}else p!==null&&(c?a.setAttribute("style",c):a.removeAttribute("style"))}if(!r)return e;let i=e.search(/<body[^>]*>/i),l=e.search(/<\/body>/i);if(i<0||l<0)return`<html><head></head><body>${t.body.innerHTML}</body></html>`;let u=e.slice(i).match(/<body[^>]*>/i)[0];return e.slice(0,i)+u+t.body.innerHTML+e.slice(l)}var mr="__seiProColarWord";function pi(e){let o=e.win;o.__seiProColarWordAbnt||(o.__seiProColarWordAbnt=!0,e.doc.addEventListener("paste",t=>{let n=t;try{if(n[mr]||!e.checkOpcao("colarwordabnt"))return;let r=n.target,i=r&&r.closest?r:r?.parentElement??null;if(!i?.closest(".ck-editor__editable"))return;let l=n.clipboardData,u=l?.getData("text/html")??"";if(!l||!u||!si(u))return;let a=ui(u,new o.DOMParser);if(a===u)return;let c=new o.DataTransfer;for(let p of Array.from(l.types))p!=="Files"&&p!=="text/html"&&c.setData(p,l.getData(p));c.setData("text/html",a);for(let p of Array.from(l.files??[]))c.items.add(p);n.preventDefault(),n.stopImmediatePropagation();let s=new o.ClipboardEvent("paste",{clipboardData:c,bubbles:!0,cancelable:!0});s[mr]=!0,i.dispatchEvent(s)}catch{}},!0))}var gr={id:"colar-word-abnt",globais:()=>({}),iniciar(e){e.adaptador.versao===5&&pi(e)}};var mi="Texto_Justificado_Recuo_Primeira_Linha";function De(e,o){if(!e)return null;let t=e.nodeType===1?e:e.parentElement;return t?.closest?t.closest(o):null}function fr(e,o){let t=-1,n=e.childNodes;for(let r=0;r<n.length;r++)if(n[r]?.nodeType===1&&(t++,t===o))return r;return 0}var br=e=>(e?.textContent??"").trim();function gi(e,o,t,n){let r=br(e.childNodes[fr(e,t)]),i=br(o.childNodes[fr(o,t)]);return r?i?n==="desc"?i.localeCompare(r,void 0,{numeric:!0}):r.localeCompare(i,void 0,{numeric:!0}):-1:i?1:0}var hr={id:"context-menu",globais(e){let o=e.adaptador,t=e.win,n=f=>{if(typeof t.hasSelection=="function")try{return!!t.hasSelection(f)}catch{}return o.getSelectedText(f).length>0},r=f=>o.somenteLeitura(f)?(o.recusarEscrita(),!0):!1;function i(f){typeof t.openDialogSyleTable=="function"?t.openDialogSyleTable(f):typeof t.getSyleSelectedTable=="function"&&t.getSyleSelectedTable(null)}let l=(f,d)=>De(d,"table")??De(o.getSelectionElement(f),"table");function u(f,d){let b=l(f,d);!b||r(f)||o.duplicarTabela(f,b,`<p class="${mi}"><br></p>`)}function a(f,d,b){let E=De(d,"td,th")??De(o.getSelectionElement(f),"td,th"),x=De(d,"table")??De(o.getSelectionElement(f),"table");if(!E||!x||r(f))return;let w=0;for(let D=E.previousElementSibling;D;D=D.previousElementSibling)w++;let k=x.querySelector("tbody")??x,S=Array.from(k.childNodes).filter(D=>D.localName==="tr");S.sort((D,H)=>gi(D,H,w,b)),o.reordenarLinhas(f,S)}function c(f,d){if(o.versao===5){typeof t.alertaBoxPro=="function"&&t.alertaBoxPro("Info","info-circle","Bloquear Edi\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel no editor do SEI 5.");return}let b=De(d,"p")??o.getSelectionParagraph(f);if(!b||r(f))return;let E=b;try{let w=o.getBodyContainer(f)?.ownerDocument,k=w?.getSelection?.()??w?.defaultView?.getSelection?.()??null,S=De(k?.focusNode,"p");S&&(E=S)}catch{}o.withEdit(f,()=>{let x=b;for(let w=0;x&&w<5e3;w++){let k=x.getAttribute("contenteditable")==="false";if(x.setAttribute("contenteditable",k?"true":"false"),x===E)break;x=x.nextElementSibling}})}function s(f){f&&o.addContextMenu(f,d=>o.versao===5?[]:De(d,"p")&&n(f)?[{label:"Bloquear Edi\xE7\xE3o",action:()=>c(f,d)}]:[])}function p(f){f&&o.addContextMenu(f,d=>De(d,"tr")?[{label:"Adicionar Estilo",action:()=>i(f)},{label:"Duplicar Tabela",action:()=>u(f,d)},{label:"Classificar A \u2192 Z",action:()=>a(f,d,"asc")},{label:"Classificar Z \u2192 A",action:()=>a(f,d,"desc")}]:[])}function y(f){let d=f;if(!d||d.__seiProCtxIniciado)return;d.__seiProCtxIniciado=!0,p(d),typeof t.menuCopyStyle=="function"&&t.menuCopyStyle(d),s(d),(typeof t.restrictConfigValue=="function"?!!t.restrictConfigValue("ferramentasia"):!1)&&typeof t.menuPlataformAI=="function"&&t.menuPlataformAI(d),e.checkOpcao("editarimagens")&&typeof t.editImgPro=="function"&&t.editImgPro(d)}function v(){let f=(o.getAllInstances()||[]).filter(d=>d&&!d.readOnly);if(!f.length){let d=o.getInstance();d&&(f=[d])}for(let d of f)y(d)}return{menuBlockEdition:s,tableSorterPro:p,initContextMenuPro:v}}};var Wo="copyStylePro",Ko="cke_copyformatting_active",vr=/^(?:#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}(?:\.\d+)?\s*(?:,\s*\d{1,3}(?:\.\d+)?\s*){2,3}\)|[a-z]{3,30})$/i,fi="rgb(251, 251, 254)";function bi(e){let o=e.ownerDocument.defaultView?.getComputedStyle?.(e),t=Number.parseFloat(o?.fontSize??""),n=!!e.ownerDocument.documentElement.classList.contains("dark-mode"),r=!!e.closest("sub")||!!e.closest("sup");return{fontSize:Number.isNaN(t)||t===16&&r?!1:t,color:!o?.color||o.color==="rgb(0, 0, 0)"||o.color===fi&&n?!1:o.color,backgroundColor:!o?.backgroundColor||o.backgroundColor==="rgba(0, 0, 0, 0)"?!1:o.backgroundColor,bold:!!e.closest("strong, b"),underline:!!e.closest("u"),italic:!!e.closest("em, i"),strike:!!e.closest("s, strike, del"),subscript:!!e.closest("sub"),superscript:!!e.closest("sup")}}var xr={id:"copy-style",globais(e){let o=e.adaptador,t=()=>e.win.sessionStorage,n=()=>{try{return JSON.parse(t().getItem(Wo)??"null")}catch{return null}},r=s=>o.getSelectedHtml(s).trim()!==""||o.getSelectedText(s).trim()!=="",i=s=>!!o.getBodyContainer(s)?.classList.contains(Ko),l=s=>{for(let p of e.doc.querySelectorAll(".getCopyStyleButtom"))s==="desabilitar"?p.classList.add("cke_button_disabled"):s==="habilitar"?p.classList.remove("cke_button_disabled"):(p.classList.toggle("cke_button_on",s),p.classList.toggle("cke_button_off",!s))};function u(){let s=o.getInstance();s&&o.getBodyContainer(s)?.classList.remove(Ko),t().removeItem(Wo),l(!1)}function a(s){let p=s??o.getInstance();if(!p)return;if(i(p)){u();return}let y=o.getSelectionElement(p);y&&(t().setItem(Wo,JSON.stringify(bi(y))),o.getBodyContainer(p)?.classList.add(Ko),l(!0))}function c(){let s=o.getInstance();if(!s)return;let p=r(s),y=i(s);l(p||y?"habilitar":"desabilitar");let v=n();if(!(v&&p&&y))return;o.withEdit(s,()=>{o.execCommand(s,"removeFormat");for(let[b,E]of[[v.bold,"bold"],[v.underline,"underline"],[v.italic,"italic"],[v.strike,"strike"],[v.subscript,"subscript"],[v.superscript,"superscript"]])b===!0&&o.execCommand(s,E);let d=[];if(typeof v.backgroundColor=="string"&&vr.test(v.backgroundColor)&&d.push(`background-color: ${v.backgroundColor}`),typeof v.fontSize=="number"&&Number.isFinite(v.fontSize)&&v.fontSize>0&&v.fontSize<400&&d.push(`font-size: ${v.fontSize}px`),typeof v.color=="string"&&vr.test(v.color)&&d.push(`color: ${v.color}`),d.length){let b=o.getSelectedHtml(s);b!==""&&o.insertHtml(s,`<span style="${d.join("; ")}">${b}</span>`)}}),!!e.win.event?.altKey||u()}return{setCopyStyle(s){let p=o.getInstance(s);p&&a(p)},actionCopyStyle:a,getCopyStyle:n,applyCopyStyle:c,removeCopyStyle:u,menuCopyStyle(s){s&&o.addContextMenu(s,p=>o.versao===5?[]:p?.closest("p")&&r(s)?[{label:"Copiar formata\xE7\xE3o",action:()=>a(s)}]:[])}}}};var yr=[["processo","N\xFAmero do processo","com link"],["processo_texto","N\xFAmero do processo","sem link"],["autuacao","Data de autua\xE7\xE3o do processo","formato DD/MM/AAAA"],["tipo","Tipo do processo"],["especificacao","Especifica\xE7\xE3o do processo"],["assuntos","Classifica\xE7\xE3o por assuntos do processo","separados por v\xEDrgula"],["assuntos_lista","Classifica\xE7\xE3o por assuntos do processo","em formato de lista"],["interessados","Interessados do processo","separados por v\xEDrgula"],["interessados_lista","Interessados do processo","em formato de lista"],["observacoes","Observa\xE7\xF5es do processo","separadas por v\xEDrgula"],["observacoes_lista","Observa\xE7\xF5es do processo","em formato de lista"],["observacao","Observa\xE7\xE3o da unidade atual"],["acesso","N\xEDvel de acesso do processo"],["acesso_texto","N\xEDvel de acesso do processo","sem \xEDcone"],["documentos","Lista de todos os documentos do processo","separados por v\xEDrgula"],["totaldocumentos","N\xFAmero de documentos do processo"],["documentos_lista","Lista de todos os documentos do processo","em formato de lista"],["hoje","Data de hoje","formato [dia] de [m\xEAs] de [ano]"],["ano","Ano corrente","4 d\xEDgitos [YYYY]"],["qrcode","QR Code do link para acesso ao processo (SEI interno)"]],Er=[["assunto1","Primeiro assunto do processo"],["assunto3","Terceiro assunto do processo"],["interessado1","Primeiro interessado do processo"],["interessado4","Quarto interessado do processo"],["observacao1","Primeira observa\xE7\xE3o do processo"],["observacao2","Segunda observa\xE7\xE3o do processo"],["documento1","Primeiro documento do processo"],["documento5","Quinto documento do processo"],["documento+1","Pr\xF3ximo documento do processo em rela\xE7\xE3o ao atual"],["documento+3","Terceiro documento do processo em rela\xE7\xE3o ao atual"],["documento-1","Primeiro documento do processo anterior ao atual"],["documento-6","Sexto documento do processo anterior ao atual"],["hoje+1","Amanh\xE3","formato [dia] de [m\xEAs] de [ano]"],["hoje-1","Ontem","formato [dia] de [m\xEAs] de [ano]"],["hoje+7","Data daqui a 7 dias","formato [dia] de [m\xEAs] de [ano]"],["hoje-5","Data de 5 dias atr\xE1s","formato [dia] de [m\xEAs] de [ano]"]],hi=new Set([...yr,...Er].map(([e])=>e.replace(/[^a-zA-Z_]+/g,""))),vi={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0"};function xi(e){return e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,(o,t,n,r)=>t?String.fromCodePoint(Number.parseInt(t,16)):n?String.fromCodePoint(Number(n)):r&&vi[r.toLowerCase()]||o)}var yi=/[\u0300-\u036f]/g,Ei=e=>e.normalize("NFD").replace(yi,""),kr={id:"dados-processo",globais(e){let o=e.adaptador,t=e.win,n=c=>Y(e.doc,c),r=()=>String(t.siglaUnidadeAtual??""),i=()=>{let c=t.dadosProcessoPro?.propProcesso?.txaTagsObservacoes??[];return c.find(s=>s.unidade===r())??c.find(s=>s.unidade==="")};function l(c,s=9e3){if(t.checkProcessoSigiloso?.()){o.getInstance(c),n("N\xE3o dispon\xEDvel para processos sigilosos");return}if(s<=0)return;let p=t.dadosProcessoPro;if(p?.propProcesso!==void 0&&p.listDocumentos!==void 0&&(t.arrayDadosEditor?.().length??0)>0){u(c);return}setTimeout(()=>{if(t.dadosProcessoPro?.propProcesso===void 0){let y=t.getDadosProcessoSession?.();y&&(t.dadosProcessoPro=y)}l(c,s-100)},500)}function u(c){if(c===void 0||t.checkProcessoSigiloso?.())return;let s=o.getInstance(c);if(!s)return;try{t.setParamEditor?.(c)}catch{}let p=t.arrayDadosEditor?.()??[],y=g("select",{id:"listDados"},...p.map(([T,L])=>g("option",{value:String(L??"")},xi(String(T??""))||"Selecione um dado\u2026"))),v=j("Dado do processo",{para:"listDados",dica:"O valor escolhido entra no documento, no ponto do cursor."},y),d=o.findInBody(s,"p").map(T=>T.textContent??"").join(" "),b=t.getHashTagsPro?.(d).length??0,E=g("div",{id:"tabReplaceTag_result",class:"spro-nota"});E.append(g("label",{},`${b} ${b===1?"campo din\xE2mico detectado":"campos din\xE2micos detectados"} no documento.`));let x=g("button",{type:"button",class:"spro-botao",onclick:()=>t.replaceDadosEditor?.(x)},"Substituir campos din\xE2micos"),w=re(ce("Troca as #hashtags j\xE1 digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),g("div",{},x),E),k=g("input",{type:"text",id:"dinNome",placeholder:"ex.: gestor ou prazo_resposta",autocomplete:"off",spellcheck:"false"}),S=g("input",{type:"text",id:"dinValor",placeholder:"Texto que substitui o campo",autocomplete:"off"}),D=g("div",{id:"tabNewDynamicField_alert",class:"spro-nota",hidden:""}),H=g("div",{id:"tabNewDynamicField_result",class:"spro-lista-campos","data-vazio":"Nenhum campo personalizado nesta unidade ainda"}),O=T=>{D.replaceChildren(g("label",{},T)),D.removeAttribute("hidden")},$=(T,L)=>{let N=g("div",{class:"spro-linha-campo","data-tag":T,"data-valor":L});return N.append(g("b",{class:"spro-hash"},`#${T}`),g("span",{class:"spro-linha-valor"},L),g("div",{class:"spro-linha-acoes"},g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Editar","aria-label":`Editar #${T}`,onclick:()=>V(N)},fe("lapis",15)),g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Remover","aria-label":`Remover #${T}`,onclick:()=>G(N)},fe("lixeira",15)))),N};for(let T of i()?.tags??[])H.append($(T.name,T.value));function B(){for(let Q of[...y.querySelectorAll("option")])(Q.textContent??"").trim().startsWith("Personalizado")&&Q.remove();let T=[...H.querySelectorAll(".spro-linha-campo")].map(Q=>({name:Q.getAttribute("data-tag")??"",value:Q.getAttribute("data-valor")??""})),L="";for(let{name:Q,value:X}of T){let oe=t.textoParaHtmlPro?t.textoParaHtmlPro(X):X;y.append(g("option",{value:oe},`Personalizado (${r()}) #${Q}: ${X}`)),L+=`#${Q}: ${X}
`}let N=t.dadosProcessoPro?.propProcesso;for(let Q of N?.txaTagsObservacoes??[])Q.unidade===r()&&(Q.tags=T);let z=N?.txaObservacoes?.find(Q=>Q.unidade===r())?.observacao;t.updateDadosProcesso?.("txaObservacoes",z!=null?L+z:L)}function G(T){T.remove(),B(),O("Campo din\xE2mico exclu\xEDdo com sucesso.")}function V(T){k.value=T.getAttribute("data-tag")??"",S.value=T.getAttribute("data-valor")??"",S.focus()}function W(){D.setAttribute("hidden","");let T=X=>t.removeAcentos?t.removeAcentos(X):Ei(X),L=k.value.trim(),N=L===""?"":T(L.split(":")[0]?.replace("#","")??"").replace(/ /g,"").toLowerCase().trim(),z=S.value.trim();if(N===""||z===""){O("Informe o nome e o valor do campo.");return}if(hi.has(N)){O("Esse nome \xE9 reservado para uso interno (veja a aba Lista de campos). Escolha outro.");return}let Q=[...H.querySelectorAll(".spro-linha-campo")].find(X=>X.getAttribute("data-tag")===N);Q?Q.replaceWith($(N,z)):H.prepend($(N,z)),k.value="",S.value="",B(),O("Campo din\xE2mico salvo com sucesso.")}let _=g("button",{type:"button",id:"buttonNewDynamicField",class:"spro-botao",onclick:W},"Salvar campo"),C=re(ce("Crie campos pr\xF3prios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observa\xE7\xF5es da unidade."),j("Nome do campo",{para:"dinNome",dica:"Sem acentos nem espa\xE7os."},Uo(k,"#")),j("Valor do campo",{para:"dinValor"},S),g("div",{},_),D,j("Campos salvos",{},H)),m=(T,L)=>j(T,{},g("div",{class:"spro-lista-campos spro-referencia"},...L.map(([N,z,Q])=>g("div",{class:"spro-linha-campo"},g("b",{class:"spro-hash"},`#${N}`),g("span",{class:"spro-linha-valor"},z,Q?g("em",{},` (${Q})`):null))))),h=re(m("Campos dispon\xEDveis",yr),m("Campos avan\xE7ados (posi\xE7\xE3o ou data relativa)",Er)),P=null,I=we("dados",[["inserir","Inserir dados"],["substituir","Substituir campos"],["personalizados","Personalizados"],["lista","Lista de campos"]],{inserir:v,substituir:w,personalizados:C,lista:h},T=>{P&&(T==="inserir"?P.removeAttribute("hidden"):P.setAttribute("hidden",""))}),A=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let T=y.value;if(!T){n("Escolha o dado a inserir.");return}a(T,s),M.fechar()}},"Inserir");P=g("div",{class:"spro-dialogo-rodape"},A);let M=te(e.doc,{titulo:"Dados do processo",largura:700,conteudo:g("div",{class:"spro-form"},I.barra,g("div",{},...I.paineis),P)});I.selecionar("inserir"),y.focus({preventScroll:!0})}function a(c,s){let p=s??o.getInstance();if(!p)return;let y=t.htmlLinksProtocoloEditorPro?t.htmlLinksProtocoloEditorPro(c,p):c;o.withEdit(p,()=>o.insertHtml(p,y))}return{getDadosEditor:l,getDialogDadosEditor:u,insertDadosEditor:a}}};var ki=[["Afrikaans",["af-ZA"]],["Bahasa Indonesia",["id-ID"]],["Bahasa Melayu",["ms-MY"]],["Catal\xE0",["ca-ES"]],["\u010Ce\u0161tina",["cs-CZ"]],["Deutsch",["de-DE"]],["English",["en-AU","Australia"],["en-CA","Canada"],["en-IN","India"],["en-NZ","New Zealand"],["en-ZA","South Africa"],["en-GB","United Kingdom"],["en-US","United States"]],["Espa\xF1ol",["es-AR","Argentina"],["es-BO","Bolivia"],["es-CL","Chile"],["es-CO","Colombia"],["es-CR","Costa Rica"],["es-EC","Ecuador"],["es-SV","El Salvador"],["es-ES","Espa\xF1a"],["es-US","Estados Unidos"],["es-GT","Guatemala"],["es-HN","Honduras"],["es-MX","M\xE9xico"],["es-NI","Nicaragua"],["es-PA","Panam\xE1"],["es-PY","Paraguay"],["es-PE","Per\xFA"],["es-PR","Puerto Rico"],["es-DO","Rep\xFAblica Dominicana"],["es-UY","Uruguay"],["es-VE","Venezuela"]],["Euskara",["eu-ES"]],["Fran\xE7ais",["fr-FR"]],["Galego",["gl-ES"]],["Hrvatski",["hr_HR"]],["IsiZulu",["zu-ZA"]],["\xCDslenska",["is-IS"]],["Italiano",["it-IT","Italia"],["it-CH","Svizzera"]],["Magyar",["hu-HU"]],["Nederlands",["nl-NL"]],["Norsk bokm\xE5l",["nb-NO"]],["Polski",["pl-PL"]],["Portugu\xEAs",["pt-BR","Brasil"],["pt-PT","Portugal"]],["Rom\xE2n\u0103",["ro-RO"]],["Sloven\u010Dina",["sk-SK"]],["Suomi",["fi-FI"]],["Svenska",["sv-SE"]],["T\xFCrk\xE7e",["tr-TR"]],["\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",["bg-BG"]],["P\u0443\u0441\u0441\u043A\u0438\u0439",["ru-RU"]],["\u0421\u0440\u043F\u0441\u043A\u0438",["sr-RS"]],["\uD55C\uAD6D\uC5B4",["ko-KR"]],["\u4E2D\u6587",["cmn-Hans-CN","\u666E\u901A\u8BDD (\u4E2D\u56FD\u5927\u9646)"],["cmn-Hans-HK","\u666E\u901A\u8BDD (\u9999\u6E2F)"],["cmn-Hant-TW","\u4E2D\u6587 (\u53F0\u7063)"],["yue-Hant-HK","\u7CB5\u8A9E (\u9999\u6E2F)"]],["\u65E5\u672C\u8A9E",["ja-JP"]],["Lingua lat\u012Bna",["la"]]],wi=[[" abre par\xEAnteses ","("],[" fecha par\xEAnteses ",")"],[" abre colchete ","["],[" fecha colchete ","]"],[" abre aspas ",'"'],[" fecha aspas ",'"'],[" espa\xE7o "," "],[" aspas ",'"'],[" travess\xE3o "," \u2013 "],[" tra\xE7o ","- "],[" ponto e v\xEDrgula ","; "],[" dois pontos ",": "],[" 2 pontos ",": "],[" ponto ",". "],[" v\xEDrgula ",", "]];function wr(e){for(let[n,r]of wi)e.includes(n)&&(e=e.replace(n,r));let o=Array.from(e.trim())[0];return(o===","||o===";"||o===":"||o==="-"||o==="."?"":" ")+e.trim()}var Ai=["nova linha","ponto final","novo par\xE1grafo"],Jo=class{constructor(o,t,n,r,i){this._langs=o;this.amb=n;this.A=r;this.editor=i;this.iniciarServico(),t!==void 0&&this.setDialectByCulture(t)}_currentCulture={val:"pt-BR",langVal:19};_recognizing=!1;_recognition=null;_start_timestamp=0;isUnlockedService(){return"webkitSpeechRecognition"in this.amb.win||"SpeechRecognition"in this.amb.win}iniciarServico(){if(!this.isUnlockedService())return;let o=this.amb.win,t=o.webkitSpeechRecognition??o.SpeechRecognition;if(!t)return;let n=new t;n.continuous=!0,n.interimResults=!1,n.onstart=()=>this.onStart(),n.onerror=()=>this.onError(),n.onend=()=>this.onEnd(),n.onresult=r=>this.onResult(r),n.onspeechstart=()=>{},n.onspeechend=()=>this.updateIcons(),this._recognition=n}updateIcons(){let{doc:o,base:t}=this.amb,n=this._recognizing,r=n?`url('${t}icons/editor/webspeech-enable.gif')`:`url('${t}icons/editor/webspeech.png')`;for(let i of o.querySelectorAll(".cke_button__ditado_icon"))i.style.setProperty("background",r);for(let i of o.querySelectorAll(".getDitadoButton"))i.classList.add(n?"cke_button_on":"cke_button_off"),i.classList.remove(n?"cke_button_off":"cke_button_on")}onStart(){this._recognizing=!0,this.updateIcons()}onError(){this.updateIcons()}onEnd(){this._recognizing=!1,this.updateIcons()}ed(){return this.editor??=this.A.getInstance(),this.editor}onResult(o){let t=this.ed();if(typeof o.results>"u"){this._recognizing=!1,this._recognition&&(this._recognition.onend=null,this._recognition.stop()),this.updateIcons();return}if(t)for(let n=o.resultIndex;n<o.results.length;++n){let r=o.results[n];r?.isFinal&&this.inserirTranscricao(t,` ${r[0]?.transcript??""} `)}}escrever(o,t){this.A.insertText(o,t)}comando(o,t){if(this.A.somenteLeitura(o)){this.A.recusarEscrita();return}this.A.execCommand(o,t)}inserirTranscricao(o,t){let n=Ai.filter(i=>t.includes(` ${i} `));if(n.length){let i=n[n.length-1],l=t.trim().split(i).filter(u=>u);if(!l.length){this.comando(o,"enter");return}l.forEach((u,a)=>{if(u.trim()==="")return;let c=a<l.length-1?".":"";this.escrever(o,wr(u)+c),c!==""&&this.comando(o,"enter")});return}let r=t.trim().toLocaleLowerCase();r==="desfazer"?this.comando(o,"undo"):r==="refazer"?this.comando(o,"redo"):this.escrever(o,wr(t))}toogleSpeech(){if(!this._recognition){this.amb.avisarIndisponivel();return}if(this._recognizing)this._recognition.stop();else{this._recognition.lang=this._currentCulture.val;try{this._recognition.start()}catch{}this._start_timestamp=Date.now()}}setDialectByCulture(o){for(let t=0;t<this._langs.length;t++){let n=this._langs[t];for(let r=1;r<n.length;r++){let i=n[r][0];if(i.toLowerCase()===o.toLowerCase())return this._currentCulture={val:i,langVal:t},this._currentCulture}}return this._currentCulture}setDialectByLanguage(o){let t=this._langs[o]?.[1]?.[0];t&&this.setDialectByCulture(t)}getLanguages(){return this._langs.map((o,t)=>[o[0],t])}getCultures(o=this._currentCulture.langVal){let t=this._langs[o];return t?t.slice(1).map(n=>[n[0]]):[]}nomeDaCultura(o,t){return this._langs[o]?.slice(1).find(i=>i[0]===t)?.[1]??""}},Ar={id:"ditado",globais(e){let o=e.adaptador,t=e.win,n={win:e.win,doc:e.doc,base:e.base,avisarIndisponivel(){let u="Seu navegador n\xE3o suporta reconhecimento de voz (webkitSpeechRecognition).";typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Ditado indispon\xEDvel","exclamation-triangle",u):Y(e.doc,u)}};function r(u){if(!u)return null;let a=u;if(a.ckWebSpeech===void 0||a.ckWebSpeech===null){a.ckWebSpeech=new Jo(ki,"pt-BR",n,o,u);try{o.addContextMenu(u,()=>o.versao===5?[]:e.checkOpcao("ditado")?[{label:"Ditado",action:()=>a.ckWebSpeech?.toogleSpeech()}]:[])}catch{}try{let c=o.getBodyContainer(u);c&&!c.__seiProDitadoKey&&(c.__seiProDitadoKey=!0,c.addEventListener("keydown",s=>{let p=s;p.ctrlKey&&p.shiftKey&&(p.code==="Space"||p.key===" "||p.keyCode===32)&&(p.preventDefault(),a.ckWebSpeech?.toogleSpeech())}))}catch{}}return a.ckWebSpeech??null}function i(u){let a=u._currentCulture,c=f=>{for(;f.firstChild;)f.removeChild(f.firstChild)},s=g("select",{id:"wslanguages"},...u.getLanguages().map(([f,d])=>g("option",{value:String(d),selected:d===a.langVal},f))),p=g("select",{id:"wscultures"}),y=(f,d)=>{c(p);for(let[b]of u.getCultures(f)){let E=u.nomeDaCultura(f,b);p.append(g("option",{value:b,selected:b===d},E?`${b} \u2013 ${E}`:b))}};y(a.langVal,a.val),s.addEventListener("change",()=>{let f=Number.parseInt(s.value,10);Number.isNaN(f)||y(f,u.getCultures(f)[0]?.[0]??"")});let v=te(e.doc,{titulo:"Configura\xE7\xF5es do Ditado",largura:460,conteudo:re(le("duas",j("Idioma",{para:"wslanguages"},s),j("Cultura",{para:"wscultures"},p)),ce("Atalho: ",g("strong",{},"Ctrl + Shift + Espa\xE7o")," liga/desliga o ditado."),ce("Comandos de voz: \u201Cnova linha\u201D, \u201Cnovo par\xE1grafo\u201D e \u201Cponto final\u201D quebram a linha; \u201Cv\xEDrgula\u201D, \u201Cponto\u201D, \u201Cdois pontos\u201D, \u201Cponto e v\xEDrgula\u201D, \u201Cabre/fecha par\xEAnteses\u201D e \u201Cabre/fecha aspas\u201D inserem a pontua\xE7\xE3o; \u201Cdesfazer\u201D e \u201Crefazer\u201D voltam e refazem."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",id:"dialogDitadoOk",class:"spro-botao primario",onclick:()=>{let f=p.value;f&&u.setDialectByCulture(f),v.fechar()}},"OK")))})}function l(){}return{instanceDitadoPro(u){r(u||o.getInstance())},getBoxDitado(u){let a=[...e.doc.querySelectorAll(".getDitadoButton")],c=a.some(p=>p.classList.contains("cke_button_off"));for(let p of a)p.classList.add(c?"cke_button_on":"cke_button_off"),p.classList.remove(c?"cke_button_off":"cke_button_on");let s=o.getInstance(u);s&&r(s)?.toogleSpeech()},getBoxCtrDitado(u){if(typeof t.setParamEditor=="function")try{t.setParamEditor(u)}catch{}let a=o.getInstance(u);if(!a)return;let c=r(a);c&&i(c)},getDialogDitado(){e.checkOpcao("revisaotexto")&&void 0},initDitadoPro:l}}};var _r=40,Ci=2,Cr=60,Xo=30,Si=1e4;function ao(e){let o=String(e??"");try{o=o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{}return o.toLowerCase()}function Zo(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Pi=/[\s\u00a0([{"'\u201c\u2018\u00ab]/;function Sr(e,o=["#","@"]){let t=String(e??""),n=null;for(let r of o){let i=t.lastIndexOf(r);if(i<0||i>0&&!Pi.test(t.charAt(i-1)))continue;let l=t.slice(i+1);/[\r\n]/.test(l)||/^[\s\u00a0]/.test(l)||l.length>_r||(!n||i>n.inicio)&&(n={marcador:r,consulta:l.replace(/\u00a0/g," "),inicio:i})}return n}function Pr(e){return typeof e=="string"&&!/^[\s\u00a0]/.test(e)&&!/[\r\n]/.test(e)&&e.length<=_r}var Tr=new WeakMap;function Ir(e,o={}){let t=Tr.get(e);if(t)return t;let n=Ti(e,o);return Tr.set(e,n),n}function Ti(e,o){let t=e.adaptador,n=e.doc,r=e.win,i=o.tempoLimiteUnidadesMs??Si,l=()=>{try{return!!e.verifyOpcao("escrivainterativa")}catch{return!1}},u=A=>ye(n,String(A??"")).map(M=>M.textContent??"").join("").replace(/\s+/g," ").trim();function a(){let A=[],M=(T,L,N)=>{if(!T||!L)return;let z=u(T);z&&A.push({rotulo:z,html:String(L),tipo:N,chave:ao(z)})};try{if(typeof r.arrayDadosEditor=="function")for(let T of r.arrayDadosEditor()??[])T&&M(T[0],T[1],"dado")}catch(T){console.warn("[SEIPro] escrita interativa: dados do processo",T?.message)}try{let T=r.dadosProcessoPro?.listDocumentos??[],L=typeof r.getCitacaoDoc=="function"?r.getCitacaoDoc():"",N=typeof r.getConfigValue=="function"&&r.getConfigValue("citacaodoc")==="citacaodoc_4",z=Q=>typeof r.textoParaHtmlPro=="function"?r.textoParaHtmlPro(String(Q??"")):Zo(Q);for(let Q of T){if(!Q?.documento)continue;let X=(Q.nr_sei??"")!=="",oe=X?Q.nr_sei:Q.documento,ie=X?`${Q.documento} (${Q.nr_sei})`:Q.documento,Z=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${z(Q.id_protocolo)}" style="text-indent:0;">${z(oe)}</a></span>`,ue=X||N?`${z(String(Q.documento).trim())}&nbsp;(${L}${Z})`:Z;M(z(ie),ue,"documento")}}catch(T){console.warn("[SEIPro] escrita interativa: documentos",T?.message)}return A}let c={marcador:"#",buscar(A){let M=ao(A),T=a(),L=M?T.filter(N=>N.chave.indexOf(M)!==-1):T;return M&&L.sort((N,z)=>(N.chave.indexOf(M)===0?0:1)-(z.chave.indexOf(M)===0?0:1)),L.slice(0,Cr).map((N,z)=>({id:`#seipro${z}`,text:N.rotulo,seiPro:"campo",tipo:N.tipo,rotulo:N.rotulo,html:N.html}))}},s={},p=!1;function y(A){let M=ao(A),T=s[M];return T?Promise.resolve(T):new Promise(L=>{if(typeof r.getInteressadosProcesso!="function")return L([]);let N=!1,z=Q=>{N||(N=!0,L(Array.isArray(Q)?Q:[]))};setTimeout(()=>z([]),i);try{r.getInteressadosProcesso(A,z)}catch{z([])}}).then(L=>(L.length&&(s[M]=L),L))}let f={"#":c,"@":{marcador:"@",buscar(A){if(A===""&&r.linkPesquisaInteressado===void 0&&!p&&typeof r.getInteressadosProcesso=="function"){p=!0;try{r.getInteressadosProcesso("",()=>{})}catch{}}if(!Pr(A)||A.length<Ci||A.indexOf("@")!==-1)return Promise.resolve([]);let M=ao(A);return y(A).then(T=>{let L=T.filter(N=>N?.id&&N.descricao).map(N=>{let z=String(N.descricao),Q=z.indexOf(" - "),X=Q>0?z.slice(0,Q):z,oe=Q>0?z.slice(Q+3):"",ie=ao(X),Z=ie===M?0:ie.indexOf(M)===0?1:ie.indexOf(M)!==-1?2:3;return{id:`@seipro${N.id}`,text:z,seiPro:"unidade",rank:Z,idUnidade:String(N.id),sigla:X,nome:oe,rotulo:z,html:`<span class="ancoraSei interessadoSeiPro" data-id="${Zo(N.id)}" style="text-indent:0px;">${Zo(z)}</span>`}});return L.sort((N,z)=>(N.rank??0)-(z.rank??0)||(N.sigla?.length??0)-(z.sigla?.length??0)),L.slice(0,Xo)})}}};function d(A,M){let T=f[A];if(!T||!l()||!Pr(M))return Promise.resolve([]);try{return Promise.resolve(T.buscar(M))}catch{return Promise.resolve([])}}function b(A){let M=n.createElement("span");M.className=`seipro-escrita-item seipro-escrita-${A.seiPro}`;let T=n.createElement("i");T.className=`fas ${A.seiPro==="unidade"?"fa-building":A.tipo==="documento"?"fa-file-alt":"fa-hashtag"}`,M.appendChild(T);let L=n.createElement("span");if(L.className="seipro-escrita-texto",A.seiPro==="unidade"){let N=n.createElement("b");N.textContent=A.sigla??"",L.appendChild(N),A.nome&&L.appendChild(n.createTextNode(` \u2014 ${A.nome}`))}else L.textContent=A.rotulo;return L.title=A.rotulo,M.appendChild(L),M}function E(){if(n.getElementById("seipro-escrita-css"))return;let A=n.createElement("style");A.id="seipro-escrita-css",A.textContent=[".seipro-escrita-item { display: flex !important; align-items: baseline; gap: 7px; max-width: 520px; width: 100%; text-align: left; cursor: pointer; }",".seipro-escrita-item i { width: 14px; flex: none; text-align: center; opacity: .6; font-size: 11px; }",'.seipro-escrita-item i.fas { font-family: "Font Awesome 5 Pro" !important; font-weight: 900 !important; font-style: normal !important; }',".seipro-escrita-texto { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }",".ck.ck-mentions .seipro-escrita-item { padding: 6px 10px; box-sizing: border-box; }",".seipro-escrita-lista { position: fixed; z-index: 99999; min-width: 260px; max-width: 540px; max-height: 300px; overflow-y: auto; margin: 0; padding: 4px 0; list-style: none; background: #fff; border: 1px solid #c4c4c4; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.18); font: 13px/1.4 Arial, sans-serif; color: #333; }",".seipro-escrita-lista li { padding: 5px 10px; }",".seipro-escrita-lista li.ativo { background: #3875d7; color: #fff; }",".seipro-escrita-lista li.vazio { color: #888; font-style: italic; cursor: default; }","html.dark-mode .seipro-escrita-lista { background: #3d3d3d; border-color: #555; color: #fbfbfe; }"].join(`
`),(n.head||n.documentElement).appendChild(A)}function x(A){let M=A;if(!M?.plugins?.has?.("MentionUI"))return!1;let T=M.plugins.get("MentionUI");if(T._seiProEscrita)return!0;if(!T._mentionsConfigurations||typeof T._setupTextWatcher!="function"||!T._mentionsView)return console.warn("[SEIPro] escrita interativa: MentionUI sem a API esperada"),!1;E();let L=z=>Q=>Q?.seiPro?b(Q):typeof z=="function"?z(Q):Q.id,N=T._mentionsConfigurations.get("@");if(N){let z=N.feedCallback;N.feedCallback=Q=>{let X;try{X=z?z(Q):[]}catch{X=[]}return Promise.resolve(X).then(oe=>{let ie=Array.isArray(oe)?oe:[];return d("@",Q).then(Z=>ie.concat(Z))})},N.itemRenderer=L(N.itemRenderer),N.dropdownLimit=Math.max(N.dropdownLimit||M.config?.get?.("mention.dropdownLimit")||10,Xo+10)}else T._mentionsConfigurations.set("@",{marker:"@",feedCallback:z=>d("@",z),itemRenderer:L(null),dropdownLimit:Xo});return T._mentionsConfigurations.set("#",{marker:"#",feedCallback:z=>d("#",z),itemRenderer:L(null),dropdownLimit:Cr}),T._setupTextWatcher([{marker:"@",minimumCharacters:0},{marker:"#",minimumCharacters:0}]),T._mentionsView.on("execute",(z,Q)=>{let X=Q?.item;if(!X?.seiPro)return;z.stop();let oe=M.model,ie=oe.markers.get("mention");if(!ie)return;let Z=oe.createRange(oe.createPositionAt(ie.getStart()),oe.createPositionAt(oe.document.selection.focus));T._hideUIAndRemoveMarker();let ue=typeof r.htmlLinksProtocoloEditorPro=="function"?r.htmlLinksProtocoloEditorPro(X.html,M):X.html;try{oe.change(de=>{let ae=M.data.toModel(M.data.processor.toView(ue),"$block"),R=oe.insertContent(ae,Z),q=oe.insertContent(de.createText(" "),R.end);de.setSelection(q.end)})}catch(de){console.warn("[SEIPro] escrita interativa: falha ao inserir",de?.message)}M.editing.view.focus()},{priority:"highest"}),T._seiProEscrita=!0,!0}let w={lista:null,itens:[],indice:0,gatilho:null,editor:null,seq:0,scrollJanelaLigado:!1},k=()=>e.win.CKEDITOR;function S(A){let T=A.getSelection()?.getRanges()[0];if(!T?.collapsed)return null;T=T.clone();let L=T.startPath(),N=L.block||L.blockLimit;return N?(T.setStartAt(N,k().POSITION_AFTER_START),T.cloneContents().$.textContent):null}function D(){w.lista&&(w.lista.remove(),w.lista=null),w.itens=[],w.indice=0,w.gatilho=null,w.seq++}function H(A){try{let M=A.window.$,T=M.getSelection();if(!T?.rangeCount)return null;let L=T.getRangeAt(0).cloneRange(),N=L.getClientRects(),z=N.length?N[N.length-1]:null;(!z||!z.width&&!z.height)&&L.startContainer.nodeType===3&&L.startOffset>0&&(L.setStart(L.startContainer,L.startOffset-1),N=L.getClientRects(),z=N.length?N[N.length-1]:null),z||(z=L.startContainer.nodeType===1?L.startContainer.getBoundingClientRect():L.startContainer.parentNode.getBoundingClientRect());let Q=M.frameElement?M.frameElement.getBoundingClientRect():{left:0,top:0};return{left:Q.left+z.right,top:Q.top+z.top,bottom:Q.top+z.bottom}}catch{return null}}function O(A){if(!w.lista||!w.itens.length)return;let M=w.itens.length;w.indice=(A+M)%M;let T=w.lista.querySelectorAll("li[data-i]");Array.prototype.forEach.call(T,N=>N.classList.toggle("ativo",Number(N.getAttribute("data-i"))===w.indice));let L=T[w.indice];L?.scrollIntoView&&L.scrollIntoView({block:"nearest"})}let $=A=>A.target?.closest?.("li[data-i]")??null;function B(A,M){if(E(),!w.lista){let Z=n.createElement("ul");Z.className="seipro-escrita-lista",Z.addEventListener("mousedown",ue=>{ue.preventDefault();let de=$(ue);de&&V(Number(de.getAttribute("data-i")))}),Z.addEventListener("mouseover",ue=>{let de=$(ue);de&&O(Number(de.getAttribute("data-i")))}),n.body.appendChild(Z),w.lista=Z}let T=w.lista;for(;T.firstChild;)T.removeChild(T.firstChild);if(w.itens=M,w.indice=0,!M.length){let Z=n.createElement("li");Z.className="vazio",Z.textContent="Nenhum resultado encontrado",T.appendChild(Z)}M.forEach((Z,ue)=>{let de=n.createElement("li");de.setAttribute("data-i",String(ue)),de.appendChild(b(Z)),T.appendChild(de)}),O(0);let L=H(A);if(!L){D();return}let N=T.offsetHeight||0,z=T.offsetWidth||0,Q=e.win.innerHeight||Number.POSITIVE_INFINITY,X=e.win.innerWidth||Number.POSITIVE_INFINITY,oe=L.bottom+4+N>Q&&L.top-4-N>0?L.top-4-N:L.bottom+4,ie=Math.max(4,Math.min(L.left,X-z-8));T.style.top=`${oe}px`,T.style.left=`${ie}px`}function G(A,M){let T=A.window.$,L=T.getSelection();if(!L?.rangeCount)return!1;let N=L.getRangeAt(0),z=N.startContainer,Q=N.startOffset;if(z.nodeType!==3){let ae=z,R=Q>0?ae.childNodes[Q-1]??null:null;for(;R&&R.nodeType!==3&&R.lastChild;)R=R.lastChild;if(R?.nodeType!==3)return!1;z=R,Q=z.data.length}let X=z.parentNode;for(;X&&X.nodeType===1&&!/^(P|DIV|LI|TD|TH|H[1-6]|BODY|BLOCKQUOTE)$/.test(X.nodeName);)X=X.parentNode;let oe=T.document.createTreeWalker(X||T.document.body,4,null);oe.currentNode=z;let ie=M;for(;ie>Q;){ie-=Q;let ae=oe.previousNode();if(!ae)return!1;z=ae,Q=ae.data.length}let Z=T.document.createRange();Z.setStart(z,Q-ie),Z.setEnd(N.endContainer,N.endOffset);let ue=A.createRange(),de=k().dom.node;return ue.setStart(new de(Z.startContainer),Z.startOffset),ue.setEnd(new de(Z.endContainer),Z.endOffset),ue.select(),!0}function V(A){let M=w.itens[A],T=w.gatilho,L=w.editor;D(),!(!M||!T||!L)&&t.withEdit(L,()=>{G(L,1+T.consulta.length)&&t.insertHtml(L,`${M.html}&nbsp;`)})}function W(A){if(!(!A||A._seiProEscrita)){A._seiProEscrita=!0,A.on("blur",()=>D()),A.on("destroy",()=>D());try{A.window.$.addEventListener("scroll",D,!0)}catch{}w.scrollJanelaLigado||(w.scrollJanelaLigado=!0,e.win.addEventListener("scroll",()=>{w.lista&&D()},!0))}}function _(A,M){let T=A;return!w.lista||w.editor!==T?!1:M===40?(O(w.indice+1),!0):M===38?(O(w.indice-1),!0):M===27?(D(),!0):M===13||M===9?w.itens.length?(V(w.indice),!0):(D(),!1):!1}let C=A=>{try{return!!A.readOnly}catch{return!1}};function m(A){let M=A;if(!M||!l()||C(M)){D();return}W(M);let T;try{T=S(M)}catch{T=null}let L=T?Sr(T):null;if(!L){D();return}if(w.gatilho&&w.editor===M&&w.gatilho.marcador===L.marcador&&w.gatilho.consulta===L.consulta&&w.gatilho.inicio===L.inicio)return;let N=++w.seq;d(L.marcador,L.consulta).then(z=>{if(N===w.seq){if(!z.length&&(L.marcador==="@"||!L.consulta)){D();return}w.gatilho=L,w.editor=M,B(M,z),w.seq=N}})}let h={detectarGatilho:Sr,buscar:d,provedores:f,instalarCK5:x,ck4Tecla:_,ck4AoDigitar:m,ck4Fechar:D},P=!1;return{api:h,iniciar:()=>{P||(P=!0,t.waitReady(3e4).then(()=>{if(t.versao!==5)return;let A=t.getInstance();x(A)||console.warn("[SEIPro] escrita interativa: CK5 sem plugin Mention")}).catch(()=>{}))}}}var Mr={id:"escrita-interativa",globais:e=>({SeiProEscritaInterativa:Ir(e).api}),iniciar:e=>Ir(e).iniciar()};var Yo="spro_editor_folha",Lr="seipro-folha-editor",vo="data-spro-folha-editor";function Ii(e){return`html:root, html:root body, html:root body.cke_editable.cke_editable.cke_editable, html:root body[contenteditable] { background-color: ${e} !important; background-image: none !important; }
`}function _i(e){let o=`html[${vo}]`,t=`[${vo}]`,n=e?"#141619":"#f3f4f7",r=e?"#2a2d33":"#e3e6ee",i=e?"#202123":"#ffffff",l="rgba(20, 25, 50, .13)",u=`14px 0 24px -14px ${l}, -14px 0 24px -14px ${l}`,a=`0 14px 24px -14px ${l}`,c=`${o} .cke_contents[data-spro-folha]`;return`${o} #divEditores, ${o} .cke_inner, ${o} .cke { background-color: ${n} !important; }
${o} #divEditores { padding-bottom: 28px; }
${c} { max-width: 828px; margin: 0 auto; padding: 0 56px; background-color: ${i} !important; border: 0 solid ${r}; border-width: 0 1px; box-shadow: ${u}; clip-path: inset(0 -30px); }
${c}[data-spro-folha~="primeira"] { margin-top: 24px; padding-top: 40px; border-top-width: 1px; border-radius: 12px 12px 0 0; }
${c}[data-spro-folha~="ultima"] { padding-bottom: 40px; border-bottom-width: 1px; border-radius: 0 0 12px 12px; box-shadow: ${u}, ${a}; clip-path: inset(0 -30px -30px); }
${c}[data-spro-folha~="primeira"][data-spro-folha~="ultima"] { border-radius: 12px; }
@media (max-width: 1000px) { ${c} { padding-left: 20px; padding-right: 20px; } }
${o} .infra-editor__editor-completo { background-color: ${n} !important; }
${o} .infra-editor__editable-inner-container { box-sizing: border-box; width: min(940px, calc(100% - 24px)); margin: 28px auto; padding: 0; background-color: ${i} !important; border: 1px solid ${r}; border-radius: 12px; box-shadow: 0 1px 2px rgba(20, 25, 50, .08), 0 8px 28px rgba(20, 25, 50, .12); }
${o} .infra-editor__editable-inner-container > .ck-content { box-sizing: border-box; width: 100%; max-width: none; margin: 0 !important; padding: 12px 56px !important; background-color: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
${o} .infra-editor__editable-inner-container > .ck-content:first-child { padding-top: 40px !important; }
${o} .infra-editor__editable-inner-container > .ck-content:last-child { padding-bottom: 40px !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editor-completo { background-color: #141619 !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editable-inner-container { background-color: #202123 !important; border-color: #2a2d33; }
`}function Rr(e,o){if(!e.head||(e.querySelector(`style[data-style="${Lr}"]`)?.remove(),!o))return;let t=e.createElement("style");t.setAttribute("data-style",Lr),t.textContent=o,e.head.append(t)}function Dr(e,o,t="#ffffff"){if(!e?.style)return;let n=e.getAttribute("data-spro-folha-bg");if(o)n===null&&e.setAttribute("data-spro-folha-bg",`${e.style.getPropertyValue("background-color")}|${e.style.getPropertyPriority("background-color")}`),e.style.setProperty("background-color",t,"important");else if(n!==null){let[r,i]=n.split("|");e.removeAttribute("data-spro-folha-bg"),e.style.removeProperty("background-color"),r&&e.style.setProperty("background-color",r,i||"")}}var Nr={id:"folha-papel",globais(e){let o=e.doc,t=()=>!!e.win.localStorage?.getItem(Yo),n=()=>!!e.win.localStorage?.getItem("darkModePro")||o.documentElement.getAttribute("data-spro-tema")==="escuro",r=!1;function i(a){for(let c of o.querySelectorAll("iframe.cke_wysiwyg_frame")){let s=c.contentDocument;if(!s?.head)continue;let p=n()?"#202123":"#ffffff";Rr(s,a?Ii(p):null),Dr(s.documentElement,a,p),Dr(s.body,a,p)}}function l(a){let c=[...o.querySelectorAll(".cke_contents")];c.forEach((s,p)=>{if(!a){s.removeAttribute("data-spro-folha");return}let y=[p===0?"primeira":"",p===c.length-1?"ultima":""].filter(Boolean);s.setAttribute("data-spro-folha",y.join(" ")||"meio")})}function u(a){Rr(o,a?_i(n()):null),i(a),l(a),a?o.documentElement.setAttribute(vo,""):o.documentElement.removeAttribute(vo);for(let c of o.querySelectorAll(".getPaperViewButtom"))c.classList.toggle("cke_button_on",a),c.classList.toggle("cke_button_off",!a),c.setAttribute("aria-pressed",a?"true":"false")}return{aplicarFolhaEditorPro:u,getPaperViewButtom(a){let c=!t();c?e.win.localStorage.setItem(Yo,"1"):e.win.localStorage.removeItem(Yo),u(c)},initFolhaEditorPro(){let a=e.win.CKEDITOR;if(typeof a?.on=="function"&&!r){r=!0;let c=s=>s.on("contentDom",()=>t()&&i(!0));for(let s of Object.values(a.instances??{}))c(s);a.on("instanceReady",s=>c(s.editor))}u(t())}}}};function Mi(e){if(!e)return 16;let o=Number.parseFloat(e.ownerDocument.defaultView?.getComputedStyle?.(e)?.fontSize??"");return Number.isNaN(o)?16:o}var qr={id:"font-size",globais:e=>({changeFontSize(o,t){let n=e.adaptador.getInstance(o);if(!n)return;let r=e.adaptador.getSelectedHtml(n);if(!r||r.trim()===""){Y(e.doc,"Selecione um texto para alterar o tamanho da fonte");return}let i=Mi(e.adaptador.getSelectionElement(n)),l=t==="up"?i+2:i-2;l>7&&l<70&&e.adaptador.withEdit(n,()=>{e.adaptador.versao===4?e.adaptador.applyStyle(n,{element:"span",attributes:{style:`font-size: ${l}px`}}):e.adaptador.insertHtml(n,`<span style="font-size: ${l}px">${r}</span>`)})}})};var xo=/^(p|span|a|div|section|font|strong|b|em|i|u|s|strike|sub|sup|br|hr|img|style|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|ul|ol|li|dl|dt|dd|blockquote|pre|code|h1|h2|h3|h4|h5|h6)$/,Li=[{name:xo,attributes:!0},{name:xo,classes:!0},{name:xo,styles:!0}],io=e=>e.split("").join("[\\t\\n\\r]*"),et=new RegExp(`^[\\s\\x00-\\x20]*(${io("javascript")}|${io("vbscript")}|${io("livescript")}|${io("data")}[\\t\\n\\r\\s]*:[\\t\\n\\r\\s]*${io("text/html")})`,"i"),Ri=[{name:/[\s\S]+/,attributes:[{key:/^on/i,value:!0}]},{name:/[\s\S]+/,attributes:[{key:/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,value:et}]}];function Ke(e,o){console.log("%c[SEIPro/GHS]","color:#3f51b5;font-weight:bold;",e,o===void 0?"":o)}function so(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}var Di=e=>!!(e?.model&&e.editing&&e.conversion),Ni=e=>so(e,"EstiloEditing")?.estilos??{},$r=(e,o)=>Object.hasOwn(e,o);function zr(e,o){let t=so(e,"GeneralHtmlSupport");if(typeof t?.getGhsAttributeNameForElement=="function")try{return t.getGhsAttributeNameForElement(o)}catch{}return`html${o.charAt(0).toUpperCase()}${o.slice(1)}Attributes`}function qi(e,o){let t=e?.getAttribute?.(o)?.classes;return t?Array.isArray(t)?[...t]:Object.keys(t):[]}function $i(e,o,t){if(!o?.is?.("element"))return;let n=t.mapper.toViewElement(o);if(!n)return;let r=Ni(e),i=o.getAttribute("estilo"),l=qi(o,zr(e,"p")),u=t.writer,a=[];try{a=Array.from(n.getClassNames())}catch{}for(let c of a)c!==i&&$r(r,c)&&u.removeClass(c,n);for(let c of l)$r(r,c)||u.addClass(c,n);i&&u.addClass(i,n)}function Oi(e){if(e.__seiProGhsConversor)return;e.__seiProGhsConversor=!0;let o=["attribute:estilo:paragraph",`attribute:${zr(e,"p")}:paragraph`];e.conversion.for("downcast").add(t=>{for(let n of o)t.on(n,(r,i,l)=>{try{$i(e,i.item,l)}catch{}},{priority:"lowest"})})}function Hi(e){try{return Array.from(e.model.markers).some(o=>/coment/i.test(o.name))}catch{return!1}}function Br(e){try{return e.model.document.selection.getFirstPosition()?.root?.rootName??null}catch{return null}}function zi(e,o){try{let t=o?e.ui.getEditableElement(o):null;return!!t&&!t.classList.contains("ck-read-only")&&!t.classList.contains("infra-editor__readonly")}catch{return!1}}function Bi(e){try{return e.model.document.getRootNames().find(t=>{let n=e.ui.getEditableElement(t);return!!n&&(n.classList.contains("infra-editor__secao-principal")||n.getAttribute("aria-label")==="Corpo do Texto")})??null}catch{return null}}function Fi(e,o){try{let t=zi(e,o)?o:Bi(e);if(!t||Br(e)===t)return;let n=e.model.document.getRoot(t);n&&e.model.change(r=>r.setSelection(r.createPositionAt(n,0)))}catch{}}function Or(e,o){let t=so(o,"Salvar"),n=t?!!t.isDirty:!1;try{e()}finally{if(t&&!n)try{t.resetDirty()}catch{}}}function ji(e){try{return e.model.document.history.getOperations().some(o=>o.batch?.isUndoable)}catch{return!0}}function Qi(e,o){let t=e.getFullData({seiProInterno:!0}),n=o.INFRA_EDITOR_CONFIG?.initialData;return!n||typeof n!="object"||ji(e)?t:Object.fromEntries(Object.keys(t).map(r=>[r,typeof n[r]=="string"?n[r]:t[r]]))}function Ui(e,o,t){try{let n=t??e.adaptador.getSelectionParagraph(o);if(!n)return null;if(typeof n.is=="function"&&n.is("element"))return n;let r=n.jquery?n.get(0):n;if(r?.nodeType!==1)return null;let i=o.editing.view.domConverter.mapDomToView(r);return i?o.editing.mapper.toModelElement(i):null}catch{return null}}function Vi(e,o){try{return e.editing.mapper.toViewElement(o)?.name??null}catch{return null}}function Hr(e){let o=i=>i??e.adaptador.getInstance();function t(i){let l=o(i);if(!Di(l))return!1;if(l.__seiProGhsLiberado)return!0;let u=so(l,"DataFilter");if(!u)return Ke("DataFilter (GHS) ausente neste editor; nada a liberar"),!1;try{u.allowElement({name:xo,attributes:!0,classes:!0,styles:!0});for(let a of Li)u.allowAttributes(a);if(typeof u.disallowAttributes=="function")for(let a of Ri)u.disallowAttributes(a)}catch(a){return Ke("falha ao liberar o GHS",a),!1}return l.__seiProGhsLiberado=!0,Oi(l),!0}function n(i){let l=o(i);if(!t(l)||typeof l.getFullData!="function")return!1;let u=!0,a=Br(l);return Or(()=>{try{l.data.set(Qi(l,e.win)),Fi(l,a)}catch(c){Ke("falha ao reprocessar o conteudo",c),u=!1}},l),u}function r(i,l,u){let a=o(i);if(!t(a))return!1;let c=so(a,"GeneralHtmlSupport"),s=Ui(e,a,l),p=s?Vi(a,s):null;if(!c||!s||!p)return!1;try{return u(c,p,s),!0}catch(y){return Ke("falha ao aplicar no model",y),!1}}return{liberar:t,aplicarRegras:n,semSujar:(i,l)=>Or(i,o(l)),estaLiberado:i=>!!o(i)?.__seiProGhsLiberado,addClasse:(i,l,u)=>r(u,i,(a,c,s)=>a.addModelHtmlClass(c,l,s)),removeClasse:(i,l,u)=>r(u,i,(a,c,s)=>a.removeModelHtmlClass(c,l,s)),setEstilos:(i,l,u)=>r(u,i,(a,c,s)=>a.setModelHtmlStyles(c,l,s)),setAtributos:(i,l,u)=>r(u,i,(a,c,s)=>a.setModelHtmlAttributes(c,l,s))}}var Fr={id:"ghs-unlock",globais:e=>({SeiProGhs:Hr(e)}),iniciar(e){if(e.adaptador.versao!==5)return;let o=Hr(e),t=e.adaptador.getInstance();if(!(!t||!o.liberar(t))){if(e.win.SEIPRO_GHS_AUTO===!1||Hi(t)){Ke("regras liberadas (ativacao no pr\xF3ximo data.set)");return}o.aplicarRegras(t)&&Ke("classes, estilos e atributos liberados no editor")}}};var jr="\u{1F5A8}\uFE0F * CONFIGURA\xC7\xD5ES DE IMPRESS\xC3O",Gi="Configura\xE7\xF5es de impress\xE3o (r\xF3tulo recuperado pelo SEI Pro)",Qr='style[data-style="seipro-imagebg-print"]',Ur="dialogPageImageBackground",Xr=[["landscape","Paisagem"],["portrait","Retrato"]],Zr=[["A5","A5"],["A4","A4"],["A3","A3"],["tabloid","Tabloid"],["letter","Letter"],["legal","Legal"]],Yr=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],en=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],on=["Helvetica","Arial","Arial Black","Calibri","Verdana","Tahoma","Trebuchet MS","Impact","Gill Sans","Times New Roman","Georgia","Palatino","Baskerville","Andal\xE9 Mono","Courier","Lucida","Monaco","Bradley Hand","Brush Script MT","Luminari","Comic Sans MS"],tn=[["top center","Topo Centralizada \u2238"],["top right","Top Direito \u25F3"],["top left","Top Esquerdo \u25F0"],["bottom center","Inferior Centralizado \u2A66"],["bottom right","Inferior Direito \u25F2"],["bottom left","Inferior Esquerdo \u25F1"],["center center","Meio Direito \u27E5"],["center left","Meio Esquerdo \u27E4"]],rn=[["cover","Capa (cover)"],["contain","Contida (contain)"]],nn=[["no-repeat","Sem repeti\xE7\xE3o"],["repeat-x","Repeti\xE7\xE3o horizontal"],["repeat-y","Repeti\xE7\xE3o vertical"],["repeat","Repeti\xE7\xE3o vertical e horizontal"],["round","Comprimida ou estivada"],["space","Repeti\xE7\xE3o em corte"]],an=[["background","Imagem de fundo"],["page_cover","Imagem como capa de livro"]],Ee={primeirapg:!1,cabecalho:"",rodape:"",visivel:!0,reducao:!0,layout:"portrait",papel:"A4",margem:"0cm",padding:"3cm 2cm 3cm 2cm",escala:"100",fonte:"Calibri",posicao:"top center",disposicao:"contain",utilizacao:"background",repeticao:"no-repeat"},Vr={A5:[148,210],A4:[210,297],A3:[297,420],tabloid:[279,432],letter:[215.9,279.4],legal:[216,356]},Wi={"A4 landscape":"21cm","A4 portrait":"29.7cm","letter landscape":"21.59cm","letter portrait":"27.94cm","legal landscape":"21.6cm","legal portrait":"35.6cm","tabloid landscape":"27.9cm","tabloid portrait":"43.2cm","A5 landscape":"14.8cm","A5 portrait":"21cm","A3 landscape":"29.7cm","A3 portrait":"42cm"},Ki=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut mi lacus. Nulla et metus finibus, pretium enim at, ultrices dui. Aliquam ut mauris convallis, eleifend orci quis, pulvinar augue. Aenean ultrices malesuada ante, non tempor sem placerat in. Nunc ultrices odio ut lorem gravida volutpat. Praesent sed arcu sollicitudin, molestie urna eget, consectetur nulla. Ut sed orci mollis, consequat tortor sed, congue leo.","Donec ac auctor libero, eu rutrum libero. Nunc sollicitudin felis tempor, convallis augue vitae, tincidunt elit. In quis volutpat erat. Phasellus feugiat purus porta libero vehicula sodales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Interdum et malesuada fames ac ante ipsum primis in faucibus.","Sed convallis ante leo, eu rhoncus nisi dignissim a. Nullam convallis magna sed magna consectetur, nec gravida velit suscipit. Donec sit amet mi ut massa dapibus imperdiet nec quis eros. Vestibulum fringilla mattis metus at lobortis."],Fe=e=>e.map(o=>o[0]),$e=(e,o,t)=>typeof e=="string"&&o.includes(e)?e:t;function sn(e){let o=Number(String(e??"").trim());return Number.isFinite(o)&&o>0&&o<=1e3?String(o):Ee.escala}function tt(e){let o=Ee,t=(r,i)=>typeof r=="boolean"?r:i,n=r=>typeof r=="string"?r:typeof r=="number"?String(r):"";return{primeirapg:t(e.primeirapg,o.primeirapg),cabecalho:n(e.cabecalho),rodape:n(e.rodape),visivel:t(e.visivel,o.visivel),reducao:t(e.reducao,o.reducao),layout:$e(e.layout,Fe(Xr),o.layout),papel:$e(e.papel,Fe(Zr),o.papel),margem:$e(e.margem,Fe(Yr),o.margem),padding:$e(e.padding,Fe(en),o.padding),escala:sn(e.escala),fonte:$e(e.fonte,on,o.fonte),posicao:$e(e.posicao,Fe(tn),o.posicao),disposicao:$e(e.disposicao,Fe(rn),o.disposicao),utilizacao:$e(e.utilizacao,Fe(an),o.utilizacao),repeticao:$e(e.repeticao,Fe(nn),o.repeticao)}}function Gr(e,o){let[t,n]=Vr[e]??Vr.A4;return o==="landscape"?[n,t]:[t,n]}function Wr(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").replace(/</g,"\\3c ")}function ot(e){return/^(data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*[;,][^"'()<>\s\\]*|https?:\/\/[^"'()<>\s\\]+)$/i.test(e)}function Ji(e,o){let t=o.cabecalho===""?"":`body:before { display: block; position: fixed; text-align: center; content: "${Wr(o.cabecalho)}"; top: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,n=o.rodape===""?"":`body:after { display: block; position: fixed; text-align: center; content: "${Wr(o.rodape)}"; bottom: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,r="";if(o.utilizacao==="page_cover"){let i=Wi[`${o.papel} ${o.layout}`];i&&(r=`padding-top: ${i} !important;`)}return`.imgBgAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; } html.dark-mode .imgBgAncora, html.dark-mode .imgBgAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; } body.cke_editable .imgBgAncora:after { content: " [delete isto para remover]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; } @media print {   @page${o.primeirapg?":first":""} { size: ${o.papel} ${o.layout}; margin: ${o.margem}; }`+(o.visivel?"":" }")+`   body p, body p * { font-size: ${o.escala}% !important; font-family: ${o.fonte} !important; }   .imgBgAncora { display: none; }   body { padding: ${o.padding}; ${r} background-position: ${o.posicao}; background-size: ${o.disposicao}; background-repeat: ${o.repeticao}; background-image: url("${e}"); }   ${t}   ${n}`+(o.visivel?" }":"")}function Xi(e){let o=[`Layout: ${e.layout==="portrait"?"Retrato":"Paisagem"}`,`Tamanho do Papel: ${e.papel}`,`Escala (%): ${e.escala}`,`Margens Externas: ${e.margem}`,`Margens Internas: ${e.padding}`,`Fonte: ${e.fonte}`,`Posi\xE7\xE3o da Imagem: ${e.posicao}`,`Disposi\xE7\xE3o da Imagem: ${e.disposicao}`,`Repeti\xE7\xE3o da Imagem: ${e.repeticao}`,`Utiliza\xE7\xE3o da Imagem: ${e.utilizacao==="page_cover"?"Imagem como capa de livro":"Imagem de fundo"}`];return e.cabecalho&&o.push(`Texto do Cabe\xE7alho: ${e.cabecalho}`),e.rodape&&o.push(`Texto do Rodap\xE9: ${e.rodape}`),o.push(`Vis\xEDvel apenas ao imprimir: ${e.visivel?"Sim":"N\xE3o"}`),o.push(`Aplicar apenas na primeira p\xE1gina: ${e.primeirapg?"Sim":"N\xE3o"}`),o.push(`Reduzir qualidade da imagem: ${e.reducao?"Sim":"N\xE3o"}`),o.join(`
`)}function Kr(e){let o=n=>e.getAttribute(`data-${n}`)??void 0,t=n=>{let r=o(n);return r===void 0?void 0:r==="true"};return tt({primeirapg:t("primeirapg"),cabecalho:o("cabecalho"),rodape:o("rodape"),visivel:t("visivel"),reducao:t("reducao"),layout:o("layout"),papel:o("papel"),margem:o("margem"),padding:o("padding"),escala:o("escala"),fonte:o("fonte"),posicao:o("posicao"),disposicao:o("disposicao"),utilizacao:o("utilizacao"),repeticao:o("repeticao")})}function Jr(e){if(!e?.querySelector||e.querySelector(".imgBgAncora")||!e.querySelector("style"))return!1;let o=e.cloneNode(!0);for(let t of Array.from(o.querySelectorAll("style")))t.remove();return(o.textContent??"").replace(/[\s\u00a0]/g,"")===""}var rt={id:"image-background",globais(e){let o=e.adaptador,t=e.win,n=_=>Y(e.doc,_),r=null,i=_=>_??e.doc.querySelector(`#${Ur}`)??e.doc,l=(_,C)=>_.querySelector(`#${C}`),u=(_,C)=>l(_,C)?.value??"",a=(_,C,m)=>{let h=l(_,C);h&&(h.value=m)},c=(_,C)=>{let m=l(_,C);return!!m&&(typeof m.checked=="boolean"?m.checked:m.hasAttribute("checked"))},s=(_,C,m)=>{let h=l(_,C);h&&(h.checked=m,m?h.setAttribute("checked",""):h.removeAttribute("checked"))};function p(_,C,m){return g("select",{id:_,class:_},...C.map(([h,P])=>g("option",{value:h,selected:h===m},P)))}function y(){let[_,C]=Gr(Ee.papel,Ee.layout),m=[];return Ki.forEach((h,P)=>{P>0&&m.push(g("br")),m.push(h)}),g("div",{class:"spro-pagina-previa"},g("div",{class:"spro-previa papel"},g("div",{id:"boxBgPreview",style:`text-align:left;width:${_}px;height:${C}px;margin:18px auto;background:#fff;border:1px solid rgb(204,204,204);border-radius:5px;box-shadow:rgb(219,219,219) 0px 6px 5px -5px;overflow:hidden;font-size:100%;`},g("div",{id:"imgBgPreview",style:"padding:30px 20px;"},g("p",{style:"font-family:Calibri;color:rgb(119,119,119);font-size:100%;white-space:pre-line;"},...m)))))}function v(_){let C=l(_,"boxBgPreview"),m=l(_,"imgBgPreview");if(!C||!m)return;let[h,P]=Gr(u(_,"tipoPapel"),u(_,"tipoLayout"));C.style.setProperty("width",`${h}px`),C.style.setProperty("height",`${P}px`);let I=C.querySelector("p");I&&(I.style.setProperty("font-size",`${sn(u(_,"tipoEscala"))}%`),I.style.setProperty("font-family",u(_,"tipoFonte")),I.style.setProperty("visibility",u(_,"tipoUtilizacao")==="page_cover"?"hidden":"visible")),m.style.setProperty("background-position",u(_,"tipoPosicao")),m.style.setProperty("background-size",u(_,"tipoDisposicao")),m.style.setProperty("background-repeat",u(_,"tipoRepeticao"));let A=M=>M==="3cm 2cm 3cm 2cm"?"30px 20px":M==="1cm 1cm 1cm 1cm"?"10px":"0";m.style.setProperty("padding",A(u(_,"tipoPadding"))),m.style.setProperty("margin",A(u(_,"tipoMargem")))}function f(_,C){let m=i(_),h=l(m,"imgBgPreview");k(m,C,!1,P=>{h&&ot(P)&&h.style.setProperty("background-image",`url("${P}")`)})}function d(_,C){try{if(C){let h=C.querySelector("style");if(h||(h=C.closest("p")?.querySelector("style")??null),h)return h.textContent??""}let m=o.findInBody(_,Qr)[0];if(m)return m.textContent??""}catch{}return""}function b(_){return o.findInBody(_,".imgBgAncora")[0]}function E(_,C){let m=C??r??o.getInstance(),h=i(_),P=l(h,"imgBgPreview");if(!m)return P?.style.setProperty("background-image","none"),!1;let I=b(m),A=I?Kr(I):null,M=d(m,I).match(/\((.*?)\)/),T=M?.[1]?M[1].replace(/('|")/g,""):"";return T&&ot(T)?(P?.style.setProperty("background-image",`url("${T}")`),A&&(P?.style.setProperty("background-position",A.posicao),P?.style.setProperty("background-size",A.disposicao),P?.style.setProperty("background-repeat",A.repeticao)),T):(P?.style.setProperty("background-image","none"),!1)}function x(_,C){let m=C??r??o.getInstance(),h=i(_),P=m?b(m):void 0,I=P?Kr(P):Ee,A=l(h,"fileInputImportImage");A&&(A.value=""),a(h,"tipoLayout",I.layout),a(h,"tipoPapel",I.papel),a(h,"tipoEscala",I.escala),a(h,"tipoMargem",I.margem),a(h,"tipoPadding",I.padding),a(h,"tipoFonte",I.fonte),a(h,"tipoPosicao",I.posicao),a(h,"tipoDisposicao",I.disposicao),a(h,"textoCabecalho",I.cabecalho),a(h,"textoRodape",I.rodape),s(h,"visibleOnPrint",I.visivel),s(h,"onlyFirst",I.primeirapg),s(h,"reduceQualityImg",I.reducao),a(h,"tipoRepeticao",I.repeticao),a(h,"tipoUtilizacao",I.utilizacao),v(h),m&&E(h,m),f(h,m)}function w(_){return tt({primeirapg:c(_,"onlyFirst"),cabecalho:u(_,"textoCabecalho"),rodape:u(_,"textoRodape"),visivel:c(_,"visibleOnPrint"),reducao:c(_,"reduceQualityImg"),layout:u(_,"tipoLayout"),papel:u(_,"tipoPapel"),margem:u(_,"tipoMargem"),padding:u(_,"tipoPadding"),escala:u(_,"tipoEscala"),fonte:u(_,"tipoFonte"),posicao:u(_,"tipoPosicao"),disposicao:u(_,"tipoDisposicao"),utilizacao:u(_,"tipoUtilizacao"),repeticao:u(_,"tipoRepeticao")})}function k(_,C,m=!1,h){let P=C??r??o.getInstance(),I=i(_),A=P?E(I,P):!1,M=l(I,"fileInputImportImage")?.files?.[0],T=w(I);return M?M.type&&!/^image\//i.test(M.type)?(n("Escolha um arquivo de imagem."),!1):(S(M,T,h||void 0),!0):m&&A?($(A,T,P),!0):!m&&A&&typeof h=="function"?(h(A,T),!0):!1}function S(_,C,m){let h=new t.FileReader;h.onload=()=>{let P=String(h.result??"");if(!/^data:image\//i.test(P)){n("Escolha um arquivo de imagem.");return}if(Number(t.qualidadeImagens??0)>0&&C.reducao&&typeof t.qualityImages=="function"){let A=e.doc.createElement("img");A.className="img-base64",A.onload=()=>{try{t.qualityImages?.(A,A)}catch{}let M=0,T=()=>{M+=1;let L=A.getAttribute("src")??P;L!==P||M>=50?m?.(L,C):setTimeout(T,60)};setTimeout(T,60)},A.src=P}else setTimeout(()=>m?.(P,C),10)},h.onerror=()=>n("N\xE3o foi poss\xEDvel ler a imagem."),h.readAsDataURL(_)}function D(_){let C=e.win.DOMParser??globalThis.DOMParser;return new C().parseFromString(`<!doctype html><html><body>${_}</body></html>`,"text/html")}function H(_,C,m){let h=_.createElement("p");h.setAttribute("class","Tabela_Texto_Alinhado_Esquerda");let P=_.createElement("span");P.setAttribute("class","imgBgAncora"),P.setAttribute("title",Xi(m));let I=[["cabecalho",m.cabecalho],["rodape",m.rodape],["primeirapg",String(m.primeirapg)],["visivel",String(m.visivel)],["reducao",String(m.reducao)],["layout",m.layout],["papel",m.papel],["margem",m.margem],["padding",m.padding],["escala",m.escala],["fonte",m.fonte],["posicao",m.posicao],["disposicao",m.disposicao],["utilizacao",m.utilizacao],["repeticao",m.repeticao]];for(let[M,T]of I)P.setAttribute(`data-${M}`,T);P.append(_.createTextNode(jr));let A=_.createElement("style");return A.setAttribute("data-style","seipro-imagebg-print"),A.setAttribute("type","text/css"),A.append(_.createTextNode(Ji(C,m))),h.append(P,A),h}function O(_){let C=b(_);if(!C)return;let m=[0,1,0,1];C.style.setProperty("transition","opacity .1s"),m.forEach((h,P)=>{setTimeout(()=>{C.style.setProperty("opacity",String(h)),P===m.length-1&&(C.style.removeProperty("opacity"),C.style.removeProperty("transition"))},P*100)});try{C.scrollIntoView?.()}catch{}}function $(_,C,m){let h=m??r??o.getInstance();if(!h)return;if(!ot(_)){n("Imagem de fundo inv\xE1lida: use uma imagem do computador (PNG, JPG ou SVG).");return}if(o.somenteLeitura(h)){o.recusarEscrita();return}let P=tt(C);o.focus(h),o.saveSnapshot(h),o.transformBodyHtml(h,I=>{let A=D(I),M=A.body,T=M.querySelector(".imgBgAncora");T&&(T.closest("p")??T).remove();for(let L of Array.from(M.querySelectorAll(Qr)))(L.closest("p")??L).remove();return M.prepend(H(A,_,P)),M.innerHTML}),o.saveSnapshot(h),t.enableButtonSavePro?.(),setTimeout(()=>O(h),0)}function B(_){return o.findInBody(_,"style").some(C=>Jr(C.closest("p")))}function G(_){let C=_??o.getInstance();if(!C||!B(C))return!1;let m=()=>{o.transformBodyHtml(C,h=>{let P=D(h);for(let I of Array.from(P.body.querySelectorAll("p > style"))){let A=I.parentElement;if(!A||!Jr(A))continue;let M=P.createElement("span");M.setAttribute("class","imgBgAncora"),M.setAttribute("title",Gi),M.append(P.createTextNode(jr)),A.prepend(M)}return P.body.innerHTML})};return t.SeiProGhs?.semSujar?t.SeiProGhs.semSujar(m,C):m(),!0}function V(_){let C=_??r??o.getInstance();if(!C)return;r=C;let m=g("input",{type:"file",id:"fileInputImportImage",accept:"image/*"}),h=g("input",{type:"number",step:"10",id:"tipoEscala",class:"tipoEscala",value:Ee.escala}),P=g("input",{type:"text",id:"textoCabecalho",class:"textoCabecalho",value:""}),I=g("input",{type:"text",id:"textoRodape",class:"textoRodape",value:""}),A=on.map(Q=>[Q,Q]),M=Re("Restaurar padr\xF5es",()=>x(N,C),{id:"resetImgBgLink"}),T=g("button",{type:"button",id:"okImgBg",class:"spro-botao primario",onclick:()=>{if(o.somenteLeitura(C)){o.recusarEscrita();return}if(!k(N,C,!0,(X,oe)=>$(X,oe,C))){l(N,"fileInputImportImage")?.files?.[0]||n("Selecione uma imagem para usar como fundo da p\xE1gina.");return}z.fechar()}},"OK"),L=re(j("Importar imagem (PNG, JPG ou SVG)",{para:"fileInputImportImage"},m),le("tres",j("Layout",{para:"tipoLayout"},p("tipoLayout",Xr,Ee.layout)),j("Tamanho do Papel",{para:"tipoPapel"},p("tipoPapel",Zr,Ee.papel)),j("Escala (%)",{para:"tipoEscala"},to(h,"%"))),le("tres",j("Margens Externas",{para:"tipoMargem"},p("tipoMargem",Yr,Ee.margem)),j("Margens Internas",{para:"tipoPadding"},p("tipoPadding",en,Ee.padding)),j("Fonte",{para:"tipoFonte"},p("tipoFonte",A,Ee.fonte))),le("tres",j("Posi\xE7\xE3o da Imagem",{para:"tipoPosicao"},p("tipoPosicao",tn,Ee.posicao)),j("Disposi\xE7\xE3o da Imagem",{para:"tipoDisposicao"},p("tipoDisposicao",rn,Ee.disposicao)),j("Repeti\xE7\xE3o da Imagem",{para:"tipoRepeticao"},p("tipoRepeticao",nn,Ee.repeticao))),le("tres",j("Utiliza\xE7\xE3o da Imagem",{para:"tipoUtilizacao"},p("tipoUtilizacao",an,Ee.utilizacao)),j("Texto do Cabe\xE7alho",{para:"textoCabecalho"},P),j("Texto do Rodap\xE9",{para:"textoRodape"},I)),g("div",{class:"spro-checklist"},ge({id:"visibleOnPrint",class:"visibleOnPrint",checked:!0},"Vis\xEDvel apenas ao imprimir"),ge({id:"onlyFirst",class:"onlyFirst"},"Aplicar apenas na primeira p\xE1gina"),ge({id:"reduceQualityImg",class:"reduceQualityImg",checked:!0},"Reduzir qualidade da imagem")),g("div",{class:"spro-dialogo-rodape"},M,T)),N=g("div",{id:Ur,class:"spro-lateral-imgbg"},L,y());for(let Q of Array.from(N.querySelectorAll("input, select")))Q.addEventListener("change",()=>{v(N),f(N,C)});h.addEventListener("input",()=>v(N));let z=te(e.doc,{titulo:"Adicionar Imagem de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",largura:960,conteudo:N});x(N,C)}function W(_){t.setParamEditor?.(_);let C=o.getInstance(_);if(!C){typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Aten\xE7\xE3o","exclamation-circle","Editor n\xE3o encontrado."):n("Editor n\xE3o encontrado.");return}r=C,V(C)}return{pageImageBackground:W,getDialogPageImageBackground:()=>{},openDialogPageImageBackground:V,getImagemBgOnEditor:E,resetOptionsImgBg:x,getPreviewImagePageBackground:f,getImagePageBackground:k,loadImagePageBackground:S,templateImagePageBackground:$,normalizeImgBgAncora:G}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.win,t=rt.globais(e),n=15,r=()=>{let i=e.adaptador.getInstance();if(i&&o.SeiProGhs?.estaLiberado?.(i)){t.normalizeImgBgAncora(i);return}n-=1,n>0&&setTimeout(r,200)};r()}};function ln(e){return{onclick:e,onkeydown:o=>{let t=o.key;t!=="Enter"&&t!==" "||(o.preventDefault(),e(o))}}}function yo(e,o){return new Promise((t,n)=>{let r=new e.Image;r.crossOrigin="anonymous",r.onload=()=>{try{let i=e.document.createElement("canvas");i.width=r.width,i.height=r.height,i.getContext("2d")?.drawImage(r,0,0),t(i.toDataURL("image/png"))}catch(i){n(i)}},r.onerror=()=>n(new Error("imagem nao carregou")),r.src=o})}function ve(e){try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}}function nt(e){let o=Number.parseInt(String(e??""),10);return Number.isNaN(o)?60:Math.min(100,Math.max(1,o))}var cn={id:"image-quality",globais(e){let o=e.adaptador,t=e.win;function n(r){let i=o.getInstance(r);if(!i)return;let l=ro({id:"batchImgQualityRange",min:1,max:100,step:1,value:nt(t.qualidadeImagens)});l.addEventListener("input",()=>Qe(a,"batchImgQualityRange",`${l.value}%`));let u=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let s=Number(l.value);o.withEdit(i,()=>{for(let p of o.findInBody(i,"img"))t.qualityImages?.(p,p,s*.01)}),c.fechar()}},"Aplicar"),a=re(j("Qualidade da imagem",{para:"batchImgQualityRange",valor:`${l.value}%`},l),ce("Qualidade menor deixa o arquivo mais leve, com mais perda de nitidez. Vale para todas as imagens do documento."),g("div",{class:"spro-dialogo-rodape"},u)),c=te(e.doc,{titulo:"Reduzir qualidade das imagens",largura:460,conteudo:a})}return{openDialogBatchImgQuality:n,getDialogBatchImgQuality:()=>{}}}};var Zi="Escolha um arquivo de imagem.",Yi="Escolha uma imagem ou informe a URL.",es="Informe uma URL de imagem v\xE1lida (http ou https).",os="N\xE3o foi poss\xEDvel converter a imagem da URL em base64 (o servidor da imagem n\xE3o permite a c\xF3pia). Baixe a imagem e envie o arquivo.",ts="Na imagem centralizada (em bloco) o SEI 5 guarda s\xF3 o tamanho e o texto alternativo. Para margens, borda, filtro e alinhamento, escolha antes \u201CTexto ao redor\u201D na barra da imagem.";function rs(e){return e>1099511627776?`${Math.round(e/1099511627776*100)/100} Tb`:e>1073741824?`${Math.round(e/1073741824*100)/100} Gb`:e>1048576?`${Math.round(e/1048576*100)/100} Mb`:`${Math.round(e/1024*100)/100} Kb`}function ns(e){let o=e.replace(/\s+/g,"");if(!/^[A-Za-z0-9+/]*={0,2}$/.test(o))return null;let t=o.endsWith("==")?2:o.endsWith("=")?1:0;return Math.floor(o.length*3/4)-t}function as(e){let o=new Map;for(let t of(e.getAttribute("style")??"").split(";")){let n=t.indexOf(":");if(n<0)continue;let r=t.slice(0,n).trim().toLowerCase();r&&o.set(r,t.slice(n+1).trim())}return o}function dn(e,o,t){let n=`<img src="${ne(e)}"`;for(let[r,i]of Object.entries(o)){if(i===""){r==="alt"&&(n+=' alt=""');continue}n+=` ${r}="${ne(i)}"`}return t&&(n+=` style="${ne(t)}"`),`${n}>`}var is=[{k:"width",attr:"width",css:"width:#;",minimo:1},{k:"height",attr:"height",css:"height:#;",minimo:1},{k:"maxwidth",attr:"maxwidth",css:"max-width:#;object-fit: contain;",minimo:1},{k:"maxheight",attr:"maxheight",css:"max-height:#;object-fit: contain;",minimo:1},{k:"vmargin",attr:"vspace",css:"margin-top:#;margin-bottom:#;",minimo:0},{k:"hmargin",attr:"hspace",css:"margin-left:#;margin-right:#;",minimo:0},{k:"align",attr:"align",css:""},{k:"filter",attr:"filter",css:""},{k:"border",attr:"border",css:"border:# solid black;",minimo:0}],un={grayscale:"filter:grayscale(1);",blur:"filter:blur(3px);",shadow:"filter:drop-shadow(2px 4px 6px black);",invert:"filter:invert(1);",sepia:"filter:sepia(1);"},ss=[["none","N\xE3o definido"],["top","Superior"],["bottom","Inferior"],["left","Esquerda"],["right","Direita"]],ls=[["none","N\xE3o definido"],["grayscale","Escala de Cinza"],["blur","Borrado"],["shadow","Caixa Sombreada"],["invert","Cores Invertidas"],["sepia","Envelhecido"]],cs=e=>e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1,pn={id:"image-base64",globais(e){let o=e.adaptador,t=e.win,n=m=>Y(e.doc,m),r=m=>{let h=Number.parseFloat(String(t.qualidadeImagens));return Number.isNaN(h)?m:h},i=()=>{let m=e.win.Image;return m?new m:e.doc.createElement("img")},l=m=>(e.imagemParaDataUri??(h=>yo(e.win,h)))(m),u=(m,h)=>m.querySelector(`#${h}`),a=(m,h)=>u(m,h)?.value??"",c=(m,h,P)=>{let I=u(m,h);I&&(I.value=P)},s=(m,h,P)=>{if(typeof P!="string"||P==="")return;let I=u(m,h);I&&(I.tagName==="SELECT"&&![...I.querySelectorAll("option")].some(A=>A.getAttribute("value")===P)||(I.value=P))},p=(m,h)=>{let P=m.querySelector("#b64_loading");P&&(P.textContent=h)};function y(m){let h=M=>a(m,M),P=M=>{let T=Number.parseInt(M,10);return Number.isNaN(T)?0:T},[I,A]=[h("b64_width"),h("b64_height")];return{w:P(I),h:P(A),uw:I.includes("%")?"%":"px",uh:A.includes("%")?"%":"px"}}function v(m,h,P){let I=y(m),A="px";P==="width"?(I.uw==="%"&&(A="%"),I.h=Math.round(I.w/h.imgScal)):(I.uh==="%"&&(A="%"),I.w=Math.round(I.h*h.imgScal)),c(m,"b64_width",A==="%"?`${I.w}%`:String(I.w)),c(m,"b64_height",A==="%"?`${I.h}%`:String(I.h))}function f(m,h){let P=a(m,h),I=Number.parseInt(P,10);c(m,h,`${Number.isNaN(I)?0:I}${P.includes("%")?"%":""}`)}function d(m,h,P){if(typeof P!="string"||!P){p(m,"");return}let I=m.querySelector("#b64_preview"),A=i();p(m,"Carregando..."),A.onload=()=>{p(m,"");let M=A.naturalWidth||A.width||0,T=A.naturalHeight||A.height||0,L=!a(m,"b64_width"),N=!a(m,"b64_height");L&&(c(m,"b64_width",String(M)),h.autoW=String(M)),N&&(c(m,"b64_height",String(T)),h.autoH=String(T)),L&&N&&M>0&&T>0&&(h.imgScal=M/T),A.classList.add("previewImage"),A.setAttribute("alt",""),A.getAttribute("data-width")||A.setAttribute("data-width",String(M)),A.getAttribute("data-height")||A.setAttribute("data-height",String(T)),I?.append(A)},A.onerror=()=>p(m,""),A.onabort=()=>p(m,""),A.src=P,/^data:/i.test(P)||l(P).then(M=>{A.setAttribute("src",M)},()=>{})}function b(m,h,P){if(!P?.length)return;p(m,"Carregando...");let I=e.win.FileReader,A=!1,M=!1;for(let T of Array.from(P)){if(T?.type&&!/image.*/.test(T.type)){M=!0;continue}if(!I)continue;A=!0;let L=new I;L.onload=()=>{p(m,""),d(m,h,String(L.result??""))},L.onerror=()=>p(m,""),L.onabort=()=>p(m,"");try{L.readAsDataURL(T)}catch{p(m,"")}}A||(p(m,""),M&&n(Zi))}function E(m){let h=o.getSelectionElement(m);return h?.tagName&&h.tagName.toLowerCase()==="img"?h:h?.querySelector?.("img")??null}function x(m,h,P){let I=P.getAttribute("src"),A=P;if(typeof I=="string"&&I.startsWith("data:")){let N=ns(I.slice(I.indexOf(",")+1)),z=m.querySelector("#b64_imglength");N!==null&&z&&(z.textContent=`Tamanho da imagem: ${rs(N)}`)}let M=P.getAttribute("width"),T=P.getAttribute("height");if((M===null||T===null)&&A.naturalWidth&&(M=String(A.width||A.naturalWidth),T=String(A.height||A.naturalHeight||"")),M!==null&&T!==null){c(m,"b64_width",M),c(m,"b64_height",T);let N=Number.parseInt(M,10),z=Number.parseInt(T,10);h.imgScal=!Number.isNaN(N)&&!Number.isNaN(z)&&z>0&&N>0?N/z:1}typeof I=="string"&&(I.startsWith("data:")?d(m,h,I):(c(m,"b64_url",I),h.ultimaUrl=I)),s(m,"b64_alt",P.getAttribute("alt")),s(m,"b64_hmargin",P.getAttribute("hspace")),s(m,"b64_vmargin",P.getAttribute("vspace")),s(m,"b64_border",P.getAttribute("border")),s(m,"b64_maxwidth",P.getAttribute("maxwidth")),s(m,"b64_maxheight",P.getAttribute("maxheight")),s(m,"b64_filter",P.getAttribute("filter"));let L=P.getAttribute("quality");if(typeof L=="string"&&L!==""){let N=Math.round(Number.parseFloat(L)*100);Number.isNaN(N)||c(m,"b64_quality",String(N))}switch(P.getAttribute("align")){case"top":case"text-top":c(m,"b64_align","top");break;case"baseline":case"bottom":case"text-bottom":c(m,"b64_align","bottom");break;case"left":c(m,"b64_align","left");break;case"right":c(m,"b64_align","right");break}}function w(m,h){let I=h.closest?.(".ck-widget")?.parentElement;if(I?.tagName!=="SPAN"||!I.getAttribute("style"))return;let A=as(I),M=ie=>{let Z=Number.parseInt(ie??"",10);return Number.isNaN(Z)?"":String(Z)},T=A.get("border"),[L,N]=T?T.split(/\s+/):[A.get("border-top-width"),A.get("border-top-style")];N&&N!=="none"&&s(m,"b64_border",M(L)),s(m,"b64_hmargin",M(A.get("margin-left"))),s(m,"b64_vmargin",M(A.get("margin-top"))),s(m,"b64_maxwidth",M(A.get("max-width"))),s(m,"b64_maxheight",M(A.get("max-height")));let z=A.get("filter")??"",Q=/invert/.test(z)?"invert":/grayscale/.test(z)?"grayscale":/blur/.test(z)?"blur":/drop-shadow/.test(z)?"shadow":/sepia/.test(z)?"sepia":"";s(m,"b64_filter",Q);let X=A.get("float"),oe=A.get("vertical-align");s(m,"b64_align",X==="left"||X==="right"?X:oe==="top"||oe==="bottom"?oe:"")}function k(m,h,P,I){let A=P.getAttribute("src");if(typeof A!="string"||A==="")return null;let M=P.getAttribute("data-width"),T=P.getAttribute("data-height"),L={src:A,attrs:{alt:a(m,"b64_alt").trim()},css:[]},N=!1,z=!1;for(let{k:ie,attr:Z,css:ue,minimo:de}of is){let ae=a(m,`b64_${ie}`),R=ae,q=ae,F=ae,K=ue;if(ie==="align"?ae==="top"||ae==="bottom"?K="vertical-align:#;":ae==="left"||ae==="right"?K="float:#;":R=null:ie==="filter"&&(un[ae]?K=un[ae]:R=null),de!==void 0){let J=Number.parseInt(ae,10);Number.isNaN(J)||J<de?R=null:ae.includes("%")?(q=`${J}%`,F=`${J}%`):(q=String(J),F=`${J}px`)}R!==null&&(ie==="width"&&M&&!I&&ae===h.autoW?L.attrs.width=M:ie==="height"&&T&&!I&&ae===h.autoH?L.attrs.height=T:(L.attrs[Z]=q,L.css.push(K.replace(/#/g,F)),ie==="maxwidth"&&(N=!0),ie==="maxheight"&&(z=!0)))}N&&delete L.attrs.height,z&&delete L.attrs.width;let Q=r(60),X=a(m,"b64_quality").trim(),oe=X!==""?Number.parseInt(X,10)*.01:Q*.01;return Number.isNaN(oe)&&(oe=Q*.01),oe=Math.round(Math.min(1,Math.max(0,oe))*100)/100,Q>0&&(L.attrs.quality=String(oe)),L}function S(m,h){let P=m.attrs.width,I=P?`width:${/%$/.test(P)?P:`${Number.parseInt(P,10)}px`};`:"",A=dn(m.src,{alt:m.attrs.alt??""},I),M=m.css.filter(T=>!/^(width|height):/.test(T)&&!/^(border|margin)[^:]*:0(px|%)?[ ;]/.test(T)).map(T=>T.replace(/object-fit:\s*contain;?/g,"")).filter(T=>T);return!h||!M.length?{html:A,estilos:M}:(M.some(T=>/^(margin|border)/.test(T))&&M.unshift("display:inline-block;"),{html:`<span style="${ne(M.join(""))}">${A}</span>`,estilos:M})}function D(m,h){return new Promise(P=>{if(!/^data:image\/(png|jpe?g|webp|bmp)/i.test(m)||!(h>0&&h<1))return P(m);let I=i();I.onload=()=>{try{let A=e.doc.createElement("canvas");A.width=I.naturalWidth,A.height=I.naturalHeight;let M=A.getContext("2d");if(!M)return P(m);M.fillStyle="#fff",M.fillRect(0,0,A.width,A.height),M.drawImage(I,0,0);let T=A.toDataURL("image/jpeg",h);P(T.length<m.length?T:m)}catch{P(m)}},I.onerror=()=>P(m),I.onabort=()=>P(m),I.src=m})}function H(m,h){try{let P=h.closest?.(".ck-widget"),I=P?m.editing.view.domConverter.mapDomToView(P):null;return I?m.editing.mapper.toModelElement(I):null}catch{return null}}function O(m,h,P){try{let I=H(m,h);if(!I||!/^image/.test(I.name))return!1;let A=I.name==="imageBlock"?"$root":"$block",M=m.data.toModel(m.data.processor.toView(P),A),T=null,L=z=>{if(!(T||!z.is?.("element"))){if(/^image/.test(z.name)){T=z;return}for(let Q of z.getChildren())L(Q)}};for(let z of M.getChildren())L(z);let N=T;return N?(m.model.change(z=>{if(N.name!==I.name){m.model.insertContent(M,m.model.createRangeOn(I));return}let Q=new Set;for(let[X]of N.getAttributes())Q.add(X);for(let X of Array.from(I.getAttributeKeys()))Q.has(X)||z.removeAttribute(X,I);for(let[X,oe]of N.getAttributes())z.setAttribute(X,oe,I)}),!0):!1}catch(I){return console.warn("[SEIPro] Formatar imagem (SEI 5):",I instanceof Error?I.message:I),!1}}async function $(m,h,P){let I=m,M=(P?H(I,P):null)?.name==="imageBlock",L=!P||P.getAttribute("src")!==h.src?Number.parseFloat(h.attrs.quality??""):Number.NaN;h.src=await D(h.src,L);let N=S(h,!M);if(P&&O(I,P,N.html)){M&&N.estilos.length&&n(ts);return}o.withEdit(m,()=>o.insertHtml(m,N.html))}function B(m,h,P){o.withEdit(m,()=>{if(P&&typeof P.setAttribute=="function"){P.setAttribute("src",h.src);for(let[A,M]of Object.entries(h.attrs))M!==""&&P.setAttribute(A,M);h.css.length&&P.setAttribute("style",h.css.join(""))}else o.insertElement(m,dn(h.src,h.attrs,h.css.join("")))});let I=r(0);I>0&&typeof t.qualityImages=="function"&&setTimeout(()=>{try{for(let A of o.findInBody(m,"img")){if(A.getAttribute("data-cke-quality-applied"))continue;let M=A.getAttribute("quality");t.qualityImages?.(A,A,M?Number.parseFloat(M):I*.01),A.setAttribute("data-cke-quality-applied","1")}}catch{}},0)}async function G(m,h,P){o.versao===5&&"model"in m?await $(m,h,P):B(m,h,P)}async function V(m,h,P,I){if(o.somenteLeitura(P))return o.recusarEscrita(),!1;let A=[...m.querySelectorAll("#b64_preview img.previewImage")];if(!A.length){let T=a(m,"b64_url").trim();if(!T)return n(Yi),!1;if(!ve(T)&&!/^data:image\//i.test(T))return n(es),!1;let L=e.doc.createElement("img");L.setAttribute("src",T);let N=k(m,h,L,I);return N&&await G(P,N,I),!0}let M=!1;for(let T of A){if(ve(T.getAttribute("src")??""))continue;let L=k(m,h,T,I);L&&(await G(P,L,I),M=!0)}return M?!0:(n(os),!1)}let W=(m,h={})=>g("input",{type:"text",id:m,autocomplete:"off",...h}),_=(m,h)=>g("select",{id:m},...h.map(([P,I])=>g("option",{value:P},I)));function C(m,h){let I=m!==null&&typeof m=="object"&&("model"in m||"insertElement"in m||"getSelection"in m)?m:o.getInstance(m??null);if(!I)return;let A=typeof e.win.FileReader<"u",T=(h&&h.nodeType===1?h:null)??E(I),L={imgScal:1,lock:!0,autoW:"",autoH:"",ultimaUrl:""},N=W("b64_url",{spellcheck:"false",placeholder:"https://\u2026"}),z=A?ge({id:"b64_urlcheckbox"},"URL da Imagem:"):null,Q=[],X=null,oe=null;if(A){oe=g("input",{type:"file",id:"b64_file",accept:"image/*",multiple:!0,style:"display:none;"});let U=oe;X=g("div",{id:"b64_dropzone",class:"spro-zona dropFilePro",role:"button",tabindex:"0",...ln(ee=>{ee.target?.getAttribute?.("id")!=="b64_file"&&typeof U.click=="function"&&U.click()})},g("span",{},"Arraste arquivos para c\xE1 ou clique para selecionar"),oe),Q.push(j(null,{},ge({id:"b64_filecheckbox",checked:"checked"},"Navegar neste computador:"),X)),Q.push(j(null,{para:"b64_url"},z,N))}else Q.push(j("URL da Imagem:",{para:"b64_url"},N));let ie=re(...Q,g("div",{id:"b64_loading",class:"spro-dica",role:"status","aria-live":"polite"}),g("div",{id:"b64_preview",class:"spro-previa lista dropFilePro","data-vazio":"Nenhuma imagem selecionada"}));ie.id="b64TabSource";let Z=W("b64_width"),ue=W("b64_height"),de=g("input",{type:"number",id:"b64_quality",min:"1",max:"100",value:String(nt(t.qualidadeImagens))}),ae=re(j("Texto Alternativo",{para:"b64_alt",largo:!0},W("b64_alt")),le("tres",j("Largura",{para:"b64_width"},Z),j("Altura",{para:"b64_height"},ue),j(null,{},ge({id:"b64_lock",checked:"checked"},"Travar Propor\xE7\xF5es"))),le("tres",j("Margem Vertical",{para:"b64_vmargin"},W("b64_vmargin",{value:"0"})),j("Margem Horizontal",{para:"b64_hmargin"},W("b64_hmargin",{value:"0"})),j("Borda",{para:"b64_border"},W("b64_border",{value:"0"}))),le("tres",j("Largura M\xE1xima",{para:"b64_maxwidth"},W("b64_maxwidth",{value:"0"})),j("Altura M\xE1xima",{para:"b64_maxheight"},W("b64_maxheight",{value:"0"})),j("Alinhamento",{para:"b64_align"},_("b64_align",ss))),le("tres",j("Qualidade da Imagem (1 = baixa / 100 = alta)",{para:"b64_quality"},de),j("Filtro",{para:"b64_filter"},_("b64_filter",ls)),j(null,{},g("div",{id:"b64_imglength",class:"spro-dica"}))));ae.id="b64TabProps";let R=we("b64",[["source","Imagem"],["props","Propriedades"]],{source:ie,props:ae}),q=g("button",{type:"button",class:"spro-botao primario"},T?"Aplicar":"Inserir"),F=g("div",{id:"dialogUploadImgBase64Pro",class:"spro-form seipro-b64-dialog"},g("div",{id:"b64Tabs"},R.barra,g("div",{},...R.paineis)),g("div",{class:"spro-dialogo-rodape"},q));X&&oe&&(X.addEventListener("dragover",U=>{U.preventDefault(),U.stopPropagation()}),X.addEventListener("drop",U=>{U.preventDefault(),U.stopPropagation(),b(F,L,U.dataTransfer?.files)}),oe.addEventListener("change",()=>b(F,L,oe?.files)));let K=()=>{let U=N.value.trim();if(z){let ee=z.querySelector("input");ee&&(typeof ee.checked=="boolean"?ee.checked=!!U:U?ee.setAttribute("checked","checked"):ee.removeAttribute("checked"))}!U||U===L.ultimaUrl||(L.ultimaUrl=U,d(F,L,U))};N.addEventListener("change",K),N.addEventListener("blur",K),u(F,"b64_lock")?.addEventListener("change",()=>{L.lock=cs(u(F,"b64_lock")),L.lock&&v(F,L,"width")});for(let U of["input","keyup"]){Z.addEventListener(U,()=>L.lock&&v(F,L,"width")),ue.addEventListener(U,()=>L.lock&&v(F,L,"height"));for(let ee of["b64_vmargin","b64_hmargin","b64_border","b64_maxwidth","b64_maxheight"])u(F,ee)?.addEventListener(U,()=>f(F,ee))}T&&(x(F,L,T),o.versao===5&&w(F,T)),q.addEventListener("click",()=>{q.hasAttribute("disabled")||(q.setAttribute("disabled",""),V(F,L,I,T).then(U=>{U&&J.fechar()}).catch(U=>n(`N\xE3o foi poss\xEDvel inserir a imagem: ${U instanceof Error?U.message:String(U)}`)).finally(()=>q.removeAttribute("disabled")))});let J=te(e.doc,{titulo:"Imagem",largura:760,conteudo:F});R.selecionar(T?"props":"source")}return{initDialogUploadImgBase64:()=>{},getDialogUploadImgBase64:()=>{},openDialogUploadImgBase64:C}}};function Ie(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelElement(t):null}function Je(e,o){let t=o?.root?.rootName;return!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[t]?.somenteLeitura}var ds='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V8h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H8V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M16.4 9.6l1.99 2a.75.75 0 0 1 0 1.06l-5.3 5.3a.75.75 0 0 1-.4.2l-2.4.4a.5.5 0 0 1-.57-.57l.4-2.4a.75.75 0 0 1 .2-.4l5.3-5.3a.75.75 0 0 1 1.06 0zm-.53 1.6l-4.6 4.6-.2 1.13 1.13-.2 4.6-4.6-.93-.93z"/></svg>',us='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V9h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H9V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M11 11h8v1.5h-8zM11 14h8v1.5h-8zM11 17h8v1.5h-8z"/><path d="M13 10h1.5v3.5H13zM16.5 13h1.5v3.5h-1.5zM13.5 16h1.5v3.5h-1.5z"/></svg>',ps=".ck-widget_selected img, .image_selected img, img.ck-widget_selected";function mn(e){let o=e.adaptador,t=e.win,n=b=>Y(e.doc,b),r=[{nome:"seiProFormatarImagem",label:"Formatar imagem (SEI Pro)",rotuloMenu:"Formatar Imagem",icone:us,executar:(b,E)=>{typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(b,E)}},{nome:"seiProEditarImagem",label:"Editar imagem (SEI Pro)",rotuloMenu:"Editar Imagem",icone:ds,executar:(b,E)=>a(null,E)}];function i(b){let E=o.getSelectionElement(b);if(E){if(E.tagName?.toLowerCase()==="img")return E;let x=E.querySelector?.("img");if(x)return x;let k=E.closest?.("figure, .image, .image-inline, .ck-widget")?.querySelector("img");if(k)return k}try{let x=o.findInBody(b,ps);if(x.length)return x[0]}catch{}try{let x=o.findInBody(b,"img");if(x.length===1)return x[0]}catch{}return null}function l(b,E,x){try{let w=E.closest(".ck-widget"),k=w?Ie(b,w):null;if(k?.hasAttribute("src"))return b.model.change(S=>S.setAttribute("src",x,k)),!0}catch{}return!1}function u(b,E,x,w){if(!E||!w)return;if(o.versao!==5){o.withEdit(b,()=>E.setAttribute("src",w));return}let k=!1;if(o.withEdit(b,()=>{k=l(b,E,w)}),k)return;let S=!1;try{o.transformBodyHtml(b,D=>{if(typeof D!="string"||!x)return D;let H=D.indexOf(x);return H===-1?D:(S=!0,D.slice(0,H)+w+D.slice(H+x.length))})}catch{}if(!S){try{E.setAttribute("src",w)}catch{}n("A imagem foi editada, mas a grava\xE7\xE3o no SEI 5 pode n\xE3o persistir. Verifique antes de salvar.")}}function a(b,E){if(!e.checkOpcao("editarimagens"))return;let x=b,w=x&&typeof x=="object"&&x.nodeType===void 0?x:o.getInstance(x??null);if(!w)return;let k=E||i(w),S=k?.getAttribute("src");if(!k||typeof S!="string"){n("Selecione uma imagem para editar.");return}if(o.somenteLeitura(w)){o.recusarEscrita();return}let D=Math.max(320,Math.min((t.innerWidth||905)-5,900)),H=Math.max(320,Math.min((t.innerHeight||700)-170,900)),O=!1,$=null,B=()=>$?.fechar(),G=C=>{C&&(o.somenteLeitura(w)?o.recusarEscrita():u(w,k,S,C)),B()},V=g("div",{id:"ImageEditorPro",style:`width:100%;height:${H}px;`}),W=g("button",{type:"button",id:"ImageEditorProAplicar",class:"spro-botao primario",onclick:()=>{let C=t.imgEditor;if(!C||typeof C.getCurrentImgData!="function")return B();G(C.getCurrentImgData()?.imageData?.imageBase64)}},"Aplicar");$=te(e.doc,{titulo:"Editar Imagem",conteudo:g("div",{style:`width:min(${D}px,calc(100vw - 80px));`},V,g("div",{class:"spro-barra fim"},W)),aoFechar:()=>{O=!0;try{t.imgEditor?.terminate?.()}catch{}t.imgEditor=null}});let _=()=>{if(O)return;let C=t.FilerobotImageEditor;if(typeof C>"u"){B(),n("N\xE3o foi poss\xEDvel carregar o editor de imagem.");return}let{TABS:m,TOOLS:h}=C,P=new C(V,{source:S,onSave:I=>G(I?.imageBase64),annotationsCommon:{fill:"#ff0000"},Text:{text:`${t.NAMESPACE_SPRO??""}...`},translations:{"toolbar.adjust":"Ajustes"},language:"pt",tabsIds:[m.ADJUST,m.ANNOTATE,m.FINETUNE,m.FILTERS,m.RESIZE,m.WATERMARK],defaultTabId:m.ADJUST,defaultToolId:h.TEXT,loadableDesignState:!1,observePluginContainerSize:!0});P.render({onClose:()=>{try{P.terminate?.()}catch{}B()}}),t.imgEditor=P,setTimeout(()=>{V.style.height=`${H}px`},500)};typeof t.checkLoadFileRobot=="function"?t.checkLoadFileRobot(_):_()}function c(b,E){try{let x=E.closest(".ck-widget"),w=x?Ie(b,x):null;w&&b.model.change(k=>k.setSelection(w,"on"))}catch{}}function s(b){let E=b.model.document.selection.getSelectedElement();if(!E?.is("element")||!/^image/.test(E.name))return null;let x=b.editing.mapper.toViewElement(E),w=x?b.editing.view.domConverter.mapViewToDom(x):null;return w?w.tagName==="IMG"?w:w.querySelector("img"):null}function p(b){if(!b?.ui||!b.plugins?.has("WidgetToolbarRepository"))return!1;let x=b.plugins.get("WidgetToolbarRepository")._toolbarDefinitions?.get("image");if(!x)return!1;let w=b.ui.componentFactory,k=r[0];if(!k||w.has(k.nome))return!0;let S=null;try{S=w.create("imageTextAlternative").constructor}catch{}if(!S)return!1;for(let H of r)w.add(H.nome,O=>{let $=new S(O);return $.set({label:H.label,icon:H.icone,tooltip:!0,withText:!1}),$.bind("isEnabled").to(b,"isReadOnly",B=>!B),$.on("execute",()=>H.executar(b,s(b))),$});let D=r.map(H=>H.nome);if(Array.isArray(x.itemsConfig)&&!x.itemsConfig.includes(D[0])&&x.itemsConfig.push("|",...D),x.initialized&&x.view?.items){let H=null;for(let O of x.view.items)if(O.element?.classList.contains("ck-toolbar__separator")){H=O;break}if(H)try{x.view.items.add(new H.constructor(b.locale))}catch{}for(let O of D)x.view.items.add(w.create(O))}return!0}function y(b){b?.model&&o.addContextMenu(b,E=>{let x=E&&(E.nodeType===1?E:E.parentElement),w=x?.closest?.(".ck-widget"),k=x?.tagName==="IMG"?x:w?.querySelector("img")??null;return!k||b.isReadOnly?[]:r.map(S=>({label:S.rotuloMenu,action:()=>{c(b,k),S.executar(b,k)}}))})}function v(){}function f(){return{imgEditor:null,openImageEditorPro:a,initDialogImageEditorPro:()=>{e.checkOpcao("editarimagens")&&void 0},getDialogImageEditorPro:v,menuImagemCK5Pro:y}}function d(){o.waitReady(3e4).then(b=>{o.versao!==5||!e.checkOpcao("editarimagens")||p(b)}).catch(()=>{})}return{globais:f,iniciar:d}}var gn={id:"image-editor",globais:e=>mn(e).globais(),iniciar:e=>mn(e).iniciar()};var fn="Nenhum documento encontrado! Confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet e tente novamente.",ms="https://docs.google.com/feeds/download/documents/export/Export?id=",gs="https://docs.google.com/spreadsheets/d/e/";function hn(e){for(let o of[...e.childNodes])o.nodeType===8?o.parentNode?.removeChild(o):hn(o)}function bn(e){for(;e.firstChild;)e.parentNode?.insertBefore(e.firstChild,e);e.parentNode?.removeChild(e)}function fs(e,o){let t=o(`<!doctype html><html><body>${e}</body></html>`),n=t.body;for(let r of n.querySelectorAll("link, script, style, meta"))r.parentNode?.removeChild(r);for(let r of n.querySelectorAll("o\\:p"))r.parentNode?.removeChild(r);for(let r of n.querySelectorAll("a.msocomanchor"))r.parentNode?.removeChild(r);for(let r of n.querySelectorAll('div[style="mso-element:comment-list"]'))r.parentNode?.removeChild(r);hn(n);for(let r of n.querySelectorAll("p.MsoNormal")){let i=r.getAttribute("align")==="center"?"Texto_Centralizado":"Texto_Justificado_Recuo_Primeira_Linha";r.classList.remove("MsoNormal"),r.removeAttribute("align"),r.removeAttribute("style"),r.classList.add(i);for(let u of[...r.querySelectorAll("span")])bn(u);let l=(u,a,c)=>{if((u.textContent??"").replace(/\u00a0/g," ").trim()!==""||u.querySelector("*")){let s=t.createElement("span");s.setAttribute("style",a);let p=t.createElement(c);for(;u.firstChild;)p.append(u.firstChild);s.append(p),u.parentNode?.insertBefore(s,u),u.parentNode?.insertBefore(t.createTextNode(" "),u)}u.parentNode?.removeChild(u)};for(let u of[...r.querySelectorAll("del")])l(u,"color:#FF0000;","s");for(let u of[...r.querySelectorAll("ins")])l(u,"color:#0000FF;","u")}for(let r of[...n.querySelectorAll(".WordSection1")])bn(r);return n.innerHTML}function bs(e,o){let t=o(e),n=t.body??t.documentElement;for(let r of n.querySelectorAll("link, script, style, meta, title"))r.parentNode?.removeChild(r);for(let r of n.querySelectorAll("a[href]")){let i=r.getAttribute("href")??"";if(i.includes("https://www.google.com/url?q="))try{let l=new URL(i).searchParams.get("q");l&&(i=l)}catch{}r.setAttribute("href",i),r.setAttribute("target","_blank"),r.setAttribute("rel","noreferrer")}return n.innerHTML}var vn={id:"importar-doc",globais(e){let o=e.adaptador,t=e.win,n=x=>Y(e.doc,x),r=x=>new e.win.DOMParser().parseFromString(x,"text/html"),i=x=>(e.fetch??e.win.fetch.bind(e.win))(x),l=null;function u(){return t.mammoth?Promise.resolve():(l??=new Promise(x=>{let w=e.doc.createElement("script");w.src=`${e.base}js/lib/mammoth.browser.min.js`,w.onload=()=>x(),w.onerror=()=>x(),e.doc.head.append(w)}),l)}async function a(){return ho(e.doc),nr(bo())("Substituir todo o conte\xFAdo atual do documento pelo conte\xFAdo importado?","Substituir","Voltar")}function c(x,w,k){let S=k??o.getInstance();S&&(o.withEdit(S,()=>{if(w.substituir)o.setData(S,x);else{let D=o.getSelectionParagraph(S);D?o.insertHtmlBefore(S,D,x):o.insertHtml(S,x)}}),setTimeout(()=>{s(S),t.enableButtonSavePro?.()},0))}function s(x){let w=x,k=w&&(w.model||w.name)?w:o.getInstance();k&&o.transformBodyHtml(k,S=>fs(S,r))}async function p(x,w){let k=await x.arrayBuffer();return new TextDecoder(w?"windows-1252":"utf-8").decode(k)}async function y(x){return await u(),t.mammoth?(await t.mammoth.convertToHtml({arrayBuffer:await x.arrayBuffer()})).value:(n("Conversor de Word n\xE3o carregado. Tente novamente em instantes."),null)}async function v(x,w,k){let S=x.name.split(".").pop()?.toLowerCase()??"";if(S!=="docx"&&S!=="html"&&S!=="htm")return n("Formato n\xE3o suportado. Use um arquivo .docx ou .html"),!1;if(w.substituir&&!await a())return!1;try{let D=S==="docx"?await y(x):await p(x,w.windows1252);return D===null?!1:(c(D,w,k),w.trocarCampos&&setTimeout(()=>t.replaceDadosEditor?.(null),500),!0)}catch{return n("N\xE3o foi poss\xEDvel ler o arquivo. Confira se ele n\xE3o est\xE1 corrompido."),!1}}async function f(x,w,k,S){let D=S??o.getInstance();if(o.versao===4&&typeof t.loadGoogleDocs=="function"&&t.iframeEditor)return t.loadGoogleDocs(x,t.iframeEditor,w),!0;if(!D)return n("Editor n\xE3o encontrado."),!1;if(k&&!await a())return!1;try{let H=await i(x),O=H.ok?await H.text():"";return O?(c(bs(O,r),{substituir:k},D),!0):(n(fn),!1)}catch{return n(fn),!1}}function d(x,w,k){let S=/\/d\/(.*?)(\/|$)/.exec(x);return S?f(`${ms}${S[1]}&exportFormat=html`,"docs",w,k):(n("Endere\xE7o do documento inv\xE1lido!"),Promise.resolve(!1))}function b(x,w,k){let S=/\/e\/(.*?)(\/|$)/.exec(x);return S?f(`${gs}${S[1]}/pubhtml`,"sheets",w,k):(n("Endere\xE7o da planilha inv\xE1lido!"),Promise.resolve(!1))}function E(x){try{t.setParamEditor?.(x)}catch{}let w=o.getInstance(x);if(!w)return;u();let k=g("input",{type:"file",id:"fileInputImportHTMLDocx",accept:".docx,.html,.htm"}),S=(m,h,P)=>ge({id:m,...P?{checked:"checked"}:{}},h),D=re(j("Arquivo do computador",{para:"fileInputImportHTMLDocx",dica:"Aceita Word (.docx) e HTML (.html)."},k),j("Op\xE7\xF5es",{},S("replaceText","Substituir todo o documento pelo conte\xFAdo externo",!0),S("replaceTags","Substituir campos din\xE2micos no documento (se dispon\xEDvel)",!0),S("importWord","Corrigir erros de codifica\xE7\xE3o de documentos Word (acentos quebrados em .html)",!1))),H=g("input",{type:"text",id:"urlGDocs",placeholder:"https://docs.google.com/document/d/\u2026",autocomplete:"off",spellcheck:"false"}),O=re(j("Endere\xE7o do Google Docs",{para:"urlGDocs"},H),S("replaceTextDocs","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRDOC.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),$=g("input",{type:"text",id:"urlGSheets",placeholder:"https://docs.google.com/spreadsheets/d/e/\u2026",autocomplete:"off",spellcheck:"false"}),B=re(j("Endere\xE7o do Google Planilhas (Publicar na Web)",{para:"urlGSheets"},$),S("replaceTextSheets","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se a planilha est\xE1 publicada na web. O endere\xE7o publicado \xE9 diferente do endere\xE7o da planilha. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRPLANILHA.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),G="arquivo",V=we("imp",[["arquivo","Word ou HTML"],["docs","Google Docs"],["sheets","Google Planilhas"]],{arquivo:D,docs:O,sheets:B},m=>{G=m}),W=m=>xn(e.doc.querySelector(`#${m}`)),_=g("button",{type:"button",class:"spro-botao primario"},"Inserir");_.addEventListener("click",()=>{(async()=>{let m=!1;if(G==="arquivo"){let h=k.files?.[0];if(!h)return void n("Escolha um arquivo .docx ou .html.");m=await v(h,{substituir:W("replaceText"),trocarCampos:W("replaceTags"),windows1252:W("importWord")},w)}else if(G==="docs"){let h=H.value.trim();if(!h)return void n("Informe o endere\xE7o do Google Docs.");m=await d(h,W("replaceTextDocs"),w)}else{let h=$.value.trim();if(!h)return void n("Informe o endere\xE7o da planilha publicada.");m=await b(h,W("replaceTextSheets"),w)}m&&C.fechar()})()});let C=te(e.doc,{titulo:"Inserir conte\xFAdo externo",largura:640,conteudo:g("div",{class:"spro-form"},V.barra,g("div",{},...V.paineis),g("div",{class:"spro-dialogo-rodape"},_))});V.selecionar("arquivo"),k.focus({preventScroll:!0})}return{importDocPro:E,getGoogleDocs:(x,w,k)=>d(x,_e(e.doc,"replaceTextDocs"),k),getGoogleSheets:(x,w,k)=>b(x,_e(e.doc,"replaceTextSheets"),k),importGoogleByUrl:(x,w,k)=>f(x,w,_e(e.doc,w==="sheets"?"replaceTextSheets":"replaceTextDocs"),k),handleFileImport:(x,w,k)=>x[0]?v(x[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},k):Promise.resolve(!1),converterDocxParaHtml:(x,w,k)=>x[0]?v(x[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:!1,windows1252:!1},k):Promise.resolve(!1),loadFileImportHTML:(x,w,k)=>x[0]?v(x[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},k):Promise.resolve(!1),loadFileImportEditor:(x,w,k)=>c(x,{substituir:_e(e.doc,"replaceText")},k),wordToSEI:s}}};function xn(e){return e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1}function _e(e,o){let t=e.querySelector(`#${o}`);return t?xn(t):o.startsWith("replaceText")}var hs="https://latex.codecogs.com/png.latex?",vs="https://pt.wikipedia.org/wiki/Ajuda:Guia_de_edi%C3%A7%C3%A3o/F%C3%B3rmulas_TeX",xs="https://editor.codecogs.com/",yn={id:"latex",globais(e){let o=null,t=e.imagemParaDataUri??(a=>yo(e.win,a)),n=a=>Y(e.doc,a);function r(){let a=o;if(!a)return;let c=a.texto.value;a.geracao+=1;let s=a.geracao;if(a.previa.replaceChildren(),a.pronta=!1,a.falhou=!1,c==="")return;let p=g("img",{src:`${hs}${encodeURI(c)}`});a.previa.append(p),t(p.getAttribute("src")??"").then(y=>{o!==a||a.geracao!==s||(p.setAttribute("src",y),p.className="img-base64",a.pronta=!0)},()=>{o===a&&a.geracao===s&&(a.falhou=!0)})}function i(){let a=o;if(!a)return!1;let c=a.texto.value;if(c==="")return n("Digite a equa\xE7\xE3o"),!1;if(a.falhou)return n("N\xE3o foi poss\xEDvel carregar a imagem da equa\xE7\xE3o"),!1;let s=a.previa.querySelector("img");if(!a.pronta||!s)return n("Aguarde a equa\xE7\xE3o carregar e tente de novo"),!1;let p=a.ed,y=`<img class="img-base64" src="${ne(s.getAttribute("src")??"")}" alt="${ne(c)}">`;return e.adaptador.withEdit(p,()=>e.adaptador.insertHtml(p,y)),!0}function l(a){let c=e.adaptador.getInstance(a);if(!c)return;let s=g("textarea",{id:"MathText",rows:"4",placeholder:"\\frac{a}{b} + \\sqrt{x^2}",spellcheck:"false"});s.addEventListener("input",r);let p=qe({id:"latexPreview"},{vazio:"A equa\xE7\xE3o aparece aqui"});p.classList.add("papel");let y=te(e.doc,{titulo:"Inserir Equa\xE7\xE3o",aoFechar:()=>{o=null},conteudo:Be(Ce("Equa\xE7\xE3o em LaTeX",s),p,ce("Consulte o ",g("a",{href:vs,target:"_blank",rel:"noopener noreferrer"},"Guia de edi\xE7\xE3o/F\xF3rmulas TeX")," para utilizar a linguagem LaTeX. Se preferir, utilize um ",g("a",{href:xs,target:"_blank",rel:"noopener noreferrer"},"editor visual de equa\xE7\xF5es LaTeX"),"."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{i()&&y.fechar()}},"Inserir")))});o={ed:c,texto:s,previa:p,geracao:0,pronta:!1,falhou:!1};let v=String(e.win.getSelection?.()??"").trim();v!==""&&(s.value=v,r())}function u(){}return{updatePreviewLatex:r,openDialogLatex:l,getDialogLatex:u}}};var lo="https://legis.seipro.app/v1",ys=50,Es={lei:"Lei","lei.complementar":"LC",decreto:"Dec","decreto.lei":"DecLei","medida.provisoria":"Mp","emenda.constitucional":"Ec","decreto.legislativo":"DecLeg",resolucao:"Res"};function ks(e){let o=String(e??""),t=o.split(","),n=/(\d{4})\s*$/.exec(o);return t.length>1&&n?`${(t[0]??"").trim()}, de ${n[1]}`:o}function ws(e){let o=String(e??"").replace(/\s+/g," ").trim();for(;/\s*\([^()]*\)$/.test(o);)o=o.replace(/\s*\([^()]*\)$/,"").trim();return!o||o===o.toUpperCase()?"":o}var As=e=>ve(e)?e:"";function En(e){return{sigla:e.tipo==="constituicao"?"Cf":(Es[e.tipo??""]??String(e.tipo??"").replace(/[^A-Za-z]/g,""))+String(e.numero??"").replace(/[^0-9-]/g,""),titulo:e.titulo||e.titulo_curto||"",curto:e.titulo_curto||ks(e.titulo),apelido:ws(e.apelido),url:As(e.url||(e.urn?`https://normas.leg.br/?urn=${e.urn}`:"")),ementa:e.ementa||"",revogada:e.situacao==="revogada"}}function kn(e,o){let t=ne,n=o?t(e.curto||e.titulo):t(e.titulo)+(e.apelido?`&nbsp;(${t(e.apelido)})`:""),r=e.url?` href="${t(e.url)}" target="_blank"`:"";return`<a class="ancoraSei legisSeiPro" data-norma="${t(e.sigla)}" data-normafull="${t(e.titulo)}" data-index="0"${r}>${n}</a>`}async function at(e,o,t){let n=new URLSearchParams({per_page:String(ys)});for(let[u,a]of Object.entries(t))a!==""&&a!==null&&a!==void 0&&n.set(u,String(a));let r=await e(`${o}/normas?${n}`);if(!r.ok)throw new Error(`HTTP ${r.status}`);let i=await r.json(),l=(i?.itens??[]).map(En);return{total:i?.total??l.length,normas:l}}async function it(e,o,t,n=!1){let r=[];for(let l of t){let u=String(l??"").trim().slice(0,60);u&&!r.includes(u)&&r.push(u)}let i={};if(!r.length)return i;try{let l=await e(`${o}/normas/resolver`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refs:r.slice(0,200)})});if(!l.ok){if(n)throw new Error(`HTTP ${l.status}`);return i}let u=await l.json();for(let[a,c]of Object.entries(u?.resultados??{}))c&&(i[a]=En(c))}catch(l){if(n)throw l}return i}var st=e=>({ano:"exato",ate:"ate",apos:"apos"})[e]??"exato";function lt(e){let o=String(e??"").split(/[/-]/)[0]?.replace(/[^0-9]+/g,"");return o?Number.parseInt(o,10):""}function wn(e){let o=String(e??"").toLowerCase();return/emenda constitucional|\bec\b/.test(o)?"emenda.constitucional":/decreto legislativo/.test(o)?"decreto.legislativo":/lei complementar|\blc\b/.test(o)?"lei.complementar":/decreto-lei|decreto lei|\bdl\b/.test(o)?"decreto.lei":/medida provis[o\u00f3]ria|\bmp\b/.test(o)?"medida.provisoria":/decreto|\bdec\b/.test(o)?"decreto":/\blei\b/.test(o)?"lei":""}var Cs=[["",""],["Lei","lei"],["Lei Complementar","lei.complementar"],["Decreto","decreto"],["Decreto-Lei","decreto.lei"],["Medida Provis\xF3ria","medida.provisoria"],["Emenda Constitucional","emenda.constitucional"],["Decreto Legislativo","decreto.legislativo"]],Ss=[["",""],["No ano","ano"],["At\xE9 o ano de...","ate"],["Ap\xF3s o ano de...","apos"]],Ps=[["",""],["ANTAQ","Antaq"],["Cade","Cade"],["PRF","PRF"],["TSE","Tse"],["TRE RR","Trerr"],["TJ RR","TJRR"],["CNJ","CNJ"]],Ts=[["",""],["Acordo/Plano/Ato/Nota","acord"],["Ata e Certid\xF5es de Julgamento","atas"],["Constitui\xE7\xE3o Estadual","ce"],["Decreto Estadual","decest"],["Edital","Edit"],["Enunciado Administrativo","enumadm"],["Emenda Constitucional","ec"],["Emenda Regimental","er"],["Emendas","Emenda"],["Instru\xE7\xE3o Normativa","in"],["Instru\xE7\xE3o Normativa Conjunta","resconj"],["Lei Complementar Estadual","lce"],["Lei Estadual","leiest"],["Lei Municipal","leimun"],["Nota T\xE9cnica","nt"],["Orienta\xE7\xE3o Normativa","on"],["Portaria","port"],["Portaria Conjunta","portconj"],["Portaria Interministerial","portinter"],["Portaria Interinstitucional","portinst"],["Provimento","prov"],["Recomenda\xE7\xE3o","Rec"],["Regimento Interno","regim"],["Resolu\xE7\xE3o Normativa","rn"],["Resolu\xE7\xE3o","res"],["Resolu\xE7\xE3o Conjunta","resconj"],["S\xFAmula Administrativa","sum"]],Is=[["",""],["C\xF3digo Brasileiro de Aeron\xE1utica","Lei7565/1986"],["C\xF3digo Brasileiro de Telecomunica\xE7\xF5es","Lei4117/1962"],["C\xF3digo Civil","Lei10406/2002"],["C\xF3digo Comercial","Lei556/1850"],["C\xF3digo de Defesa do Consumidor","Lei8078/1990"],["Constitui\xE7\xE3o Federal","Cf"],["C\xF3digo Florestal","Lei12651/2012"],["Consolida\xE7\xE3o das Leis do Trabalho","DecLei5452/1943"],["C\xF3digo de \xC1guas","Dec24643/1934"],["C\xF3digo Eleitoral","Lei4737/1965"],["C\xF3digo de Minas","DecLei227/1967"],["C\xF3digo Penal","DecLei2848/1940"],["C\xF3digo de Processo Civil","Lei13105/2015"],["C\xF3digo Penal Militar","DecLei1001/1969"],["C\xF3digo de Processo Penal","DecLei3689/1941"],["C\xF3digo de Processo Penal Militar","DecLei1002/1969"],["C\xF3digo de Tr\xE2nsito Brasileiro","Lei9503/1997"],["C\xF3digo Tribut\xE1rio Nacional","Lei5172/1966"],["Estatuto da Crian\xE7a e do Adolescente","Lei8069/1990"],["Estatuto da Cidade","Lei10257/2001"],["Estatuto do Desarmamento","Lei10826/2003"],["Estatuto do Idoso","Lei10741/2003"],["Estatuto da Igualdade Racial","Lei12288/2010"],["Estatuto do \xCDndio","Lei6001/1973"],["Estatuto da Juventude","Lei12852/2013"],["Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte","LC123/2006"],["Estatuto dos Militares","Lei6880/1980"],["Estatuto dos Museus","Lei11904/2009"],["Estatuto da Advocacia e da Ordem dos Advogados do Brasil (OAB)","Lei8906/1994"],["Estatuto da Pessoa com Defici\xEAncia","Lei13146/2015"],["Estatuto dos Refugiados","Lei9474/1997"],["Estatuto da Terra","Lei4504/1964"],["Estatuto de Defesa do Torcedor","Lei10671/2003"]],An="Servi\xE7o de legisla\xE7\xE3o indispon\xEDvel no momento. Tente novamente mais tarde.",Cn="Nenhuma legisla\xE7\xE3o encontrada";function _s(e){let o=e.replace(/(\r\n|\n|\r)/gm," ").trim();/[A-Z]/.test(o)&&o===o.toUpperCase()&&(o=o.charAt(0)+o.toLocaleLowerCase().slice(1));let t=o.length>170;return{curta:t?`${o.replace(/^(.{170}\S*)[\s\S]*/,"$1")}...`:o,completa:o,longa:t}}var Sn={id:"legis",globais(e){let o=e.adaptador,t=O=>Y(e.doc,O),n=(O,$)=>(e.fetch??e.win.fetch.bind(e.win))(O,$),r=[],i=null,l=0,u=null;function a(O,$){it(n,lo,O??[]).then($)}function c(O,$){let B=$??o.getInstance();if(!B||!O)return;let G=o.findInBody(B,"a").some(W=>O.url&&W.getAttribute("href")===O.url||W.getAttribute("data-norma")===O.sigla),V=o.saveSelection(B);o.focus(B),V&&o.restoreSelection(B,V),o.withEdit(B,()=>{o.insertElement(B,kn(O,G))})}function s(O,$){let B=$??u??o.getInstance();B&&it(n,lo,[O],!0).then(G=>{let V=G[String(O??"").trim()];if(!V)return t(Cn);c(V,B)},()=>t(An))}function p(O,$){let B=_s(O.ementa),G=O.url?g("a",{class:"spro-link",href:O.url,target:"_blank",rel:"noopener noreferrer"},O.titulo," \u2197"):g("span",{},O.titulo),V=g("button",{type:"button",class:"spro-botao pequeno","data-legis-idx":String($),onclick:()=>w(V)},"Adicionar"),W=C=>g("button",{type:"button",class:"spro-botao-texto",onclick:m=>k(m.currentTarget)},C),_=g("div",{class:O.revogada?"searchLegis_linha spro-resultado revogada":"searchLegis_linha spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},G,O.apelido?g("span",{class:"spro-resultado-apelido"},` (${O.apelido})`):null,O.revogada?g("span",{class:"spro-selo"},"Revogada"):null),V));return B.completa&&_.append(g("p",{class:"searchLegis_ementa spro-ementa"},`${B.curta} `,B.longa?W("mais"):null),g("p",{class:"searchLegis_ementafull spro-ementa",style:"display:none;"},`${B.completa} `,W("menos"))),_}let y=O=>g("div",{class:"spro-aviso-inline spro-resultado-aviso"},O);function v(O,$,B,G){r=$;let V=O.querySelector("#searchLegis_result");if(!V)return;let W=[];G&&W.push(y(G)),W.push(...$.map((C,m)=>p(C,m))),B>$.length?W.push(y(`Mostrando ${$.length} de ${B} resultados. Restrinja sua pesquisa.`)):$.length||W.push(y("Nenhum resultado encontrado :(")),V.replaceChildren(...W),V.style.display="";let _=O.querySelector("#searchLegis_load");_&&(_.style.display="none")}function f(O){let $=O.querySelector("#searchLegis_load");$&&($.style.display="none"),t(An)}let d=(O,$)=>O.querySelector(`#${$}`)?.value??"",b=(O,$)=>{let B=O.querySelector("#searchLegis_load");B&&(B.style.display=$?"":"none")};function E(O){let $=O?.closest(".spro-legis")??e.doc.querySelector(".spro-legis");if(!$)return;let B=d($,"legis_anoNorma").trim();b($,!0);let G=$.querySelector("#searchLegis_result");G&&(G.style.display="none"),l+=1;let V=l;at(n,lo,{q:d($,"legis_termoNorma").trim(),tipo:d($,"legis_tipoNorma"),numero:lt(d($,"legis_numeroNorma")),ano:B,periodo:B?st(d($,"legis_periodoNorma")):""}).then(W=>V===l&&v($,W.normas,W.total),()=>V===l&&f($))}function x(O,$,B,G,V,W){b(O,!0),l+=1;let _=l;at(n,lo,{tipo:$,numero:B,ano:G,periodo:G?st(V):""}).then(({normas:C,total:m})=>{_===l&&(b(O,!1),C.length===1&&m<=1?(i?.(),c(C[0],W)):C.length?v(O,C,m||C.length,`H\xE1 ${m||C.length} normas com esse n\xFAmero. Escolha abaixo ou informe o ano.`):t(Cn))},()=>_===l&&f(O))}function w(O){let $=r[Number.parseInt(O?.getAttribute("data-legis-idx")??"",10)];if(!$)return;let B=u??void 0;i?.(),c($,B)}function k(O){let $=O?.closest(".searchLegis_linha"),B=$?.querySelector(".searchLegis_ementa"),G=$?.querySelector(".searchLegis_ementafull");if(!B||!G)return;let V=B.style.display==="none";B.style.display=V?"":"none",G.style.display=V?"none":""}function S(O,$,B,G=!1){return j(O,{para:$,largo:G},g("select",{id:$},...B.map(([V,W])=>g("option",{value:W},V===""?"Selecione\u2026":V))))}function D(O,$,B="text",G=!1){return j(O,{para:$,largo:G},g("input",{type:B,id:$,autocomplete:"off"}))}function H(O){let $=O??o.getInstance();if(!$)return;r=[];let B=[["federal","Legisla\xE7\xE3o Federal"],["infra","Norma Infralegal"],["lista","Lista de Normas"]],G=g("span",{id:"searchLegis_load",class:"spro-dica",style:"display:none;"},"Pesquisando\u2026"),V={federal:g("div",{class:"spro-form"},le("duas",S("Tipo de legisla\xE7\xE3o","legis_tipoNorma",Cs),D("N\xFAmero","legis_numeroNorma","number"),S("Per\xEDodo da publica\xE7\xE3o","legis_periodoNorma",Ss),D("Ano da publica\xE7\xE3o","legis_anoNorma","number"),D("Palavras-chave do conte\xFAdo","legis_termoNorma","text",!0)),g("div",{class:"spro-barra fim"},G,g("button",{type:"button",id:"searchLegis_uiElement",class:"spro-botao",title:"Pesquisar",onclick:A=>E(A.currentTarget)},"Pesquisar")),g("div",{id:"searchLegis_result",class:"spro-resultados",style:"display:none;"})),infra:g("div",{class:"spro-form"},le("duas",S("Autoridade signat\xE1ria","legis_orgaoInfraNorma",Ps),S("Tipo de legisla\xE7\xE3o","legis_tipoInfraNorma",Ts),D("N\xFAmero da norma","legis_numeroInfraNorma","number"))),lista:g("div",{class:"spro-form"},S("Nome da legisla\xE7\xE3o","legis_nomeNorma",Is))},W=we("legis",B,V),_=W.selecionar,C=g("div",{class:"spro-form spro-legis"},W.barra,g("div",{},...W.paineis),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let A=d(C,"legis_tipoNorma"),M=lt(d(C,"legis_numeroNorma")),T=d(C,"legis_tipoInfraNorma"),L=d(C,"legis_numeroInfraNorma"),N=d(C,"legis_nomeNorma");if(A!==""&&M!=="")return x(C,A,M,d(C,"legis_anoNorma").trim(),d(C,"legis_periodoNorma"),$);if(T!==""&&L!==""){let z=(L.includes("/")?L.split("/")[0]??"":L).replace(/[^0-9-]+/g,"");s(d(C,"legis_orgaoInfraNorma")+T+z,$)}else if(N!=="")s(N,$);else return t("Informe o tipo e o n\xFAmero da norma, ou escolha uma norma da lista.");i?.()}},"Inserir")));u=$;let m=te(e.doc,{titulo:"Adicionar link de legisla\xE7\xE3o",largura:640,conteudo:C,aoFechar:()=>{l+=1,u=null}});i=()=>m.fechar(),_("federal"),C.querySelector("#legis_tipoNorma")?.focus({preventScroll:!0});let h=o.getSelectedText($)||"",P=wn(h),I=C.querySelector("#legis_tipoNorma");if(P&&I&&(I.value=P),/\d/.test(h)){let A=h.includes("/")?h.split("/")[0]??"":h;A=h.includes(",")?h.split(",")[0]??"":A;let M=C.querySelector("#legis_numeroNorma");M&&(M.value=/\d/.test(A)?A.replace(/\D/g,""):"");let T=/(?:\/|\bde\s+)(\d{4})\b/.exec(h),L=C.querySelector("#legis_anoNorma");T&&L&&(L.value=T[1]??"")}try{let A=e.win;e.verifyOpcao("substituiselecao")&&typeof A.setChosenInCke=="function"&&A.setChosenInCke()}catch{}}return{resolverNormasLegisPro:a,sendLegisSEI:s,insertLegisSEI:w,getLegisSEI(O){let $=o.getInstance(O);$&&H($)},getSearchLegisMore:k,getSearchLegis:E,getDialogLegisSEI:()=>{}}}};function ct(e,o){let t=e.adaptador;return t.versao===5?t.getInstance():t.getAllInstances().find(n=>t.getBodyContainer(n)?.ownerDocument===o.ownerDocument)??t.getInstance()}function dt(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelRange(e.editing.view.createRangeOn(t)):null}function Xe(e,o,t,n){let r=e.adaptador.versao===5?!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[n?.root?.rootName]?.somenteLeitura:e.adaptador.somenteLeitura(o);return r&&e.adaptador.recusarEscrita(),r}function Pn(e,o){return o.isConnected?!0:(Y(e.doc,"O link n\xE3o est\xE1 mais no documento."),!1)}function Tn(e,o){if(!Pn(e,o))return!1;let t=ct(e,o);if(!t)return!1;if(e.adaptador.versao===5){let n=t,r=dt(n,o);return r?Xe(e,t,o,r)?!1:(n.model.change(i=>i.setSelection(r)),n.execute("unlink"),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Xe(e,t,o,null)?!1:(e.adaptador.withEdit(t,()=>o.replaceWith(...Array.from(o.childNodes))),!0)}function In(e,o,t,n){if(!Pn(e,o))return!1;let r=ct(e,o);if(!r)return!1;if(e.adaptador.versao===5){let i=r,l=dt(i,o);return l?Xe(e,r,o,l)?!1:(i.model.change(u=>{u.setSelection(l),i.model.insertContent(u.createText(t,{linkHref:n}))}),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Xe(e,r,o,null)?!1:(e.adaptador.withEdit(r,()=>{o.setAttribute("href",n),o.setAttribute("data-cke-saved-href",n),o.textContent=t}),!0)}function Ms(e,o){let t=[],n=l=>{for(let u of Array.from(l.childNodes))u.nodeType===3?t.push(u):n(u)};n(e);let[r,...i]=t;if(!r){e.textContent=o;return}r.textContent=o;for(let l of i)l.parentNode?.removeChild(l)}function ut(e,o){let t=0,n=[];for(let{a:i,texto:l}of o){let u=ct(e,i);if(u)if(e.adaptador.versao===5){let a=dt(u,i);if(!a||Xe(e,u,i,a))continue;n.push({a:i,texto:l,intervalo:a,ed:u})}else{if(Xe(e,u,i,null))continue;Ms(i,l),t+=1}}let r=n[0]?.ed;return r&&r.model.change(i=>{for(let{a:l,texto:u,intervalo:a}of[...n].reverse()){let c={},s=[...a.getItems?.()??[]].find(p=>typeof p.getAttributes=="function");if(s)for(let[p,y]of s.getAttributes())c[p]=y;c.linkHref=l.getAttribute("href")??"",i.remove(a),i.insertText(u,c,a.start),t+=1}}),t}var Ls="position:fixed;z-index:2147483000;display:flex;gap:10px;align-items:center;max-width:90%;padding:6px 12px;font:13px sans-serif;background:#fff;color:#1155cc;border:1px solid #ccc;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.2);",_n=new WeakMap,Rs=e=>{let o=_n.get(e);if(o)return o;let t={balao:null};return _n.set(e,t),t},Ds=e=>e.length>50?`${e.replace(/^(.{50}[^\s]*).*/,"$1")}...`:e;function Mn(e){let o=Rs(e),t=v=>Y(e.doc,v);function n(v){let f=o.balao;if(f){if(!v){let d=!1;try{d=f.el.matches(":hover")}catch{d=!1}if(d)return}f.el.remove(),o.balao=null}}function r(){if(o.balao)return o.balao.link;let v=e.adaptador.getInstance();return(v?e.adaptador.getSelectionElement(v):null)?.closest("a[href]")??null}async function i(v){try{await(e.areaDeTransferencia??e.win.navigator.clipboard).writeText(v),t("Link copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o link")}}function l(v,f){n(!0);let d=v?.closest?.("a[href]"),b=d?.getAttribute("href")??"";if(!d||!ve(b))return;let E=g("a",{href:b,target:"_blank",rel:"noopener noreferrer",title:d.textContent??"",style:"color:inherit;text-decoration:underline;"},g("strong",{},Ds(b))),x=(S,D,H)=>g("button",{type:"button",class:S,title:D,style:"background:none;border:0;color:#777;cursor:pointer;font:inherit;padding:0 2px;text-decoration:underline;",onclick:H},D),w=g("div",{class:"linkDisplayPro",style:Ls},E,x("spro-copiar","Copiar",()=>void i(b)),x("spro-editar","Editar",()=>s()),x("spro-remover","Remover",()=>u()));e.doc.body.append(w),o.balao={el:w,link:d};let k=d.getBoundingClientRect?.();if(k){let S=d.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),D=w.getBoundingClientRect?.().width??0,H=Math.max(8,Math.min(k.left+(S?.left??0),(e.win.innerWidth||0)-D-8));w.style.left=`${H}px`,w.style.top=`${k.bottom+(S?.top??0)+4}px`}}function u(v,f){let d=r();d&&(Tn(e,d),n(!0))}function a(v,f){let d=r()?.getAttribute("href");d&&ve(d)&&e.win.open(d,"_blank","noopener,noreferrer")}function c(v,f){let d=r()?.getAttribute("href");d&&i(d)}function s(){let v=r();if(!v)return;let f=g("input",{type:"text",id:"linkProNome",autocomplete:"off"}),d=g("input",{type:"text",id:"linkProUrl",placeholder:"https://",autocomplete:"off",spellcheck:"false"});f.value=v.textContent??"",d.value=v.getAttribute("href")??"";let b=te(e.doc,{titulo:"Editar link",conteudo:Be(Ce("Texto do link",f),Ce("Endere\xE7o (URL)",d),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let E=d.value.trim(),x=f.value.trim()||E;if(E==="")return t("Digite um link");if(et.test(E))return t("O link informado \xE9 inv\xE1lido.");In(e,v,x,E)&&(n(!0),b.fechar())}},"Salvar")))})}function p(){e.adaptador.versao===5&&e.doc.addEventListener("mousedown",v=>{let f=v.target;if(!f||o.balao?.el.contains(f))return;let d=f.closest?.("a[href]");d&&f.closest(".ck-editor__editable_inline")&&e.checkOpcao("editarlinks")?l(d):n(!1)},!0)}return{globais:{showLinkTips:l,hideLinkTips:v=>n(!1),openLinkPro:a,removeLinkPro:u,copyLinkPro:c,editLinkPro:v=>s(),openDialogLinkPro:s,getDialogLinkPro:()=>{}},iniciar:p}}var Ln={id:"link-pro",globais:e=>Mn(e).globais,iniciar:e=>Mn(e).iniciar()};var pt=300,Eo={pausa:500,assentar:900,espia:150,limiteDialogo:8e3},Ns="\\d[\\d.\\-]{3,}\\d\\/(?:19|20)\\d{2}-\\d{2}",qs="00000.000000/0000-00",Rn="Converter n\xFAmeros SEI em links";function $s(e){return String(e).replace(/\d+|\D/g,o=>/\d/.test(o)?`\\d{${o.length}}`:o.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"))}function Os(e){return new RegExp(`\\b(${e.map(o=>`\\d{${o}}`).join("|")})\\b`,"g")}function Hs(e){return new RegExp(`(?<![\\w./]|\\d-)(?:${e.join("|")})(?![\\w]|[./-]\\d)`,"g")}function zs(e,o){let t=[];o.processo.lastIndex=0;for(let r=o.processo.exec(e);r!==null;r=o.processo.exec(e))t.push({numero:r[0],tipo:"processo",proprio:r[0]===o.processoAtual,inicio:r.index,fim:r.index+r[0].length});let n=t.slice();o.documento.lastIndex=0;for(let r=o.documento.exec(e);r!==null;r=o.documento.exec(e)){let i=r.index,l=i+r[0].length;n.some(u=>i<u.fim&&l>u.inicio)||t.push({numero:r[0],tipo:"documento",proprio:!1,inicio:i,fim:l})}return t.sort((r,i)=>r.inicio-i.inicio)}function mt(e){let o={};for(let t of e)o[t.numero]=(o[t.numero]??0)+1;return o}function Bs(e,o,t){let n=e.slice(Math.max(0,o-40),o).replace(/\s+/g," "),r=e.slice(t,t+40).replace(/\s+/g," ");return`${o>40?"...":""}${n}\u2039${e.slice(o,t)}\u203A${r}${t+40<e.length?"...":""}`}function Fs(e){let o=[],t=r=>{let i=r.pai??r.no,l=o.indexOf(i);return l===-1&&(o.push(i),l=o.length-1),l};return e.map(r=>({oc:r,chave:t(r)})).sort((r,i)=>r.chave!==i.chave?r.chave-i.chave:i.oc.inicio-r.oc.inicio).map(r=>r.oc)}var Dn=e=>e===1?"n\xFAmero":"n\xFAmeros";function Nn(e){return typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked")}function qn(e,o){e.checked=o,o?e.setAttribute("checked","checked"):e.removeAttribute("checked")}var gt=e=>new Promise(o=>setTimeout(o,e)),ko=(e,o)=>String(e).slice(0,o),$n={id:"link-sei-lote",globais(e){let o=e.adaptador,t=e.win,n=_=>Y(e.doc,_),r=()=>o.versao===5,i=!1,l=()=>e.win.location?.search??"";function u(){let _=t.dadosProcessoPro??{};if(_.propProcesso)return _;try{let C=new URLSearchParams(l()).get("id_procedimento"),m=typeof t.sessionStorageRestorePro=="function"?t.sessionStorageRestorePro("dadosSessionProcessoPro"):null;if(C&&Array.isArray(m)){for(let h of m)if(h?.propProcesso&&String(h.propProcesso.hdnIdProcedimento)===C)return h}}catch{}return _}function a(){let _=[],C=u().listDocumentos;for(let m of Array.isArray(C)?C:[]){let h=String(m?.nr_sei??"").replace(/\D/g,"");h.length>=5&&h.length<=12&&!_.includes(h.length)&&_.push(h.length)}return _.length?_.sort((m,h)=>m-h):[7,8]}function c(){let _=u().propProcesso;return _?String(_.txtProtocoloExibir||_.hdnProtocoloFormatado||"").trim():""}function s(){let _=c(),C=[Ns];_.replace(/\D/g,"").length>=8&&C.unshift($s(_));let m=a();return{tamanhos:m,processoAtual:_,exemploProcesso:_||qs,documento:Os(m),processo:Hs(C)}}let p=(_,C)=>zs(_,C).map(m=>({...m,trecho:Bs(_,m.inicio,m.fim)}));function y(_){let C=[];try{C=Array.from(_.model.document.getRootNames())}catch{return[]}let m=e.win.INFRA_EDITOR_CONFIG?.rootsAttributes;return C.filter(h=>{if(h==="$graveyard"||m?.[h]?.somenteLeitura)return!1;let P=null;try{P=_.ui?.getEditableElement?.(h)}catch{P=null}return P??=e.doc.getElementById(h),!P?.classList.contains("ck-read-only")})}function v(_,C){let m=[];for(let h of y(_)){let P=_.model.document.getRoot(h);if(!P)continue;let I=_.model.createRangeIn(P).getItems();for(let A=I.next();!A.done;A=I.next()){let M=A.value;if(!M.is?.("$textProxy"))continue;let T=M.textNode?.parent,L=M.startOffset??0;for(let N of p(String(M.data??""),C))m.push({...N,pai:T,inicio:L+N.inicio,fim:L+N.fim})}}return m}function f(_){let C=o.getAllInstances().filter(m=>!o.somenteLeitura(m)&&!!o.getBodyContainer(m));return C.length?C:o.somenteLeitura(_)?[]:[_]}function d(_,C){for(let m of Array.from(_.childNodes))if(m.nodeType===3)C.push(m);else if(m.nodeType===1){let h=m.tagName.toLowerCase();h!=="a"&&h!=="script"&&h!=="style"&&d(m,C)}}function b(_,C){let m=[];for(let h of f(_)){let P=o.getBodyContainer(h);if(!P?.ownerDocument)continue;let I=[];d(P,I);for(let A of I)for(let M of p(A.nodeValue??"",C))m.push({...M,inst:h,no:A})}return m}let E=(_,C)=>r()?v(_,C):b(_,C);function x(_){return r()?y(_).length===0:f(_).length===0}async function w(_){let C=t.INFRA_EDITOR_CONFIG?.sei?.urlBuscarProtocoloSei;if(!C)return{erro:"O SEI n\xE3o exp\xF4s o endere\xE7o de consulta de protocolo"};try{let m=new URLSearchParams(l()),h=`idProtocoloDigitado=${encodeURIComponent(_)}&idProcedimento=${encodeURIComponent(m.get("id_procedimento")??"")}&idDocumento=${encodeURIComponent(m.get("id_documento")??"")}`,I=await(e.fetch??e.win.fetch.bind(e.win))(new URL(C,e.win.location.href).href,{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"},body:h}),A=new TextDecoder("iso-8859-1").decode(await I.arrayBuffer()),M=new e.win.DOMParser().parseFromString(A,"text/xml"),T=M.querySelector("erro");if(T)return{erro:T.getAttribute("descricao")||"Protocolo n\xE3o encontrado."};let L={};for(let N of Array.from(M.querySelectorAll("complemento")))L[N.getAttribute("nome")??""]=N.textContent??"";return L.IdProtocolo?{idProtocolo:L.IdProtocolo,formatado:L.ProtocoloFormatado||_,identificacao:L.Identificacao||""}:{erro:"Resposta do SEI sem o identificador do protocolo"}}catch(m){return{erro:`Falha ao consultar o SEI: ${ko(m,80)}`}}}async function k(_,C){let m=await w(C.numero);return m.erro||_.model.change(h=>{let P=h.createRange(h.createPositionAt(C.pai,C.inicio),h.createPositionAt(C.pai,C.fim)),I=h.createElement("SEILink",{id:`lnkSei${m.idProtocolo}`,text:m.formatado??C.numero});h.remove(P),h.insert(I,h.createPositionAt(C.pai,C.inicio))}),m}function S(_,C){let m=C.inst??_,h=t.CKEDITOR?.dom;if(!h||!C.no)throw new Error("CKEditor 4 indispon\xEDvel");m.focus();let P=new h.range(m.document),I=new h.text(C.no);P.setStart(I,C.inicio),P.setEnd(I,C.fim),m.getSelection()?.selectRanges([P]),o.execCommand(C.inst??_,"linkseiDialog")}async function D(){let _=Date.now()+Eo.limiteDialogo,C=()=>{try{return t.CKEDITOR?.dialog?.getCurrent()??null}catch{return null}};for(;C()&&Date.now()<=_;)await gt(Eo.espia);try{C()?.hide()}catch{}}async function H(_){let C=t.alert,m=[];t.alert=h=>{m.push(String(h))};try{return{resultado:await _(),avisos:m}}finally{t.alert=C}}function O(_,C,m,h,P){let I=mt(E(_,s()));for(let L of Object.keys(P))I[L]&&(I[L]=Math.max(0,I[L]-(P[L]??0)));let A=new Set(m.map(L=>L.numero)),M=h.length?String(h[0]).replace(/\s+/g," ").trim():"O SEI n\xE3o converteu este n\xFAmero",T=0;for(let L of C)(I[L.numero]??0)>0&&(I[L.numero]=(I[L.numero]??0)-1,T++,A.has(L.numero)||(m.push({numero:L.numero,motivo:M}),A.add(L.numero)));return{total:C.length,falhas:m,semLink:T}}async function $(_,C,m){let h=Fs(C),P=[],I=async()=>{for(let A of h){if(r()){let M=await k(_,A);M.erro&&P.push({numero:A.numero,motivo:M.erro})}else try{S(_,A),await D()}catch(M){P.push({numero:A.numero,motivo:ko(M,90)})}await gt(Eo.pausa)}};try{let A=await H(I);return await gt(Eo.assentar),O(_,h,P,A.avisos,m)}catch(A){return O(_,h,P.concat([{numero:"-",motivo:ko(A,90)}]),[],m)}}function B(_,C){let m=0,h=0;for(let I of _)I.tipo==="processo"&&h++;m=_.length-h;let P=[];return m&&P.push(g("strong",{},String(m)),` de documento (${C.tamanhos.join(" ou ")} d\xEDgitos, como os documentos deste processo)`),h&&(P.length&&P.push(" e "),P.push(g("strong",{},String(h))," de processo")),P}function G(_){let C=_.total-_.semLink,m=P=>`${P} ${P===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}`;if(!_.falhas.length){n(`${m(C)} em link.`);return}let h=g("div",{class:"spro-resultados",id:"linkSeiLoteFalhas"},..._.falhas.map(P=>g("div",{class:"spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},P.numero,g("span",{class:"spro-selo aviso"},P.motivo))))));te(e.doc,{titulo:Rn,largura:560,conteudo:re(g("div",{id:"linkSeiLoteResumo"},ce(`${C} de ${_.total} ${_.total===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}.`)),g("p",{class:"spro-subtitulo"},"Ficaram sem link"),h)})}function V(_,C,m,h,P){let I=C.some(Z=>Z.proprio),A=C.map((Z,ue)=>ge({class:"linkSeiLoteItem","data-i":String(ue),...Z.proprio?{}:{checked:"checked"}},g("span",{class:"spro-item-corpo"},g("b",{},Z.numero),g("small",{},Z.proprio?"este processo":Z.tipo),g("span",{class:"spro-trecho"},Z.trecho)))),M=g("div",{class:"spro-checklist",id:"linkSeiLoteLista"},...A),T=()=>Array.from(M.querySelectorAll("input.linkSeiLoteItem")),L=g("span",{id:"linkSeiLoteContagem",class:"spro-dica"}),N=()=>{let Z=T().filter(Nn).length;L.textContent=`${Z} de ${C.length} marcados`};M.addEventListener("change",N),N();let z=Re("Marcar todos",()=>{for(let Z of T())qn(Z,!0);N()},{id:"linkSeiLoteTodos"}),Q=Re("Desmarcar todos",()=>{for(let Z of T())qn(Z,!1);N()},{id:"linkSeiLoteNenhum"}),X=g("button",{type:"button",class:"spro-botao primario",id:"linkSeiLoteConverter"},"Converter"),oe=re(ce("Encontrei ",g("strong",{},String(C.length)),` ${Dn(C.length)} neste texto: `,...B(C,m),"."),ce(`Desmarque o que n\xE3o for documento ou processo do SEI.${I?" O n\xFAmero deste pr\xF3prio processo vem desmarcado.":""} Cada n\xFAmero marcado \xE9 uma consulta ao servidor.`),P>0?ce(`Foram listadas as primeiras ${pt} ocorr\xEAncias; converta e abra de novo para tratar as ${P} restantes.`):null,g("div",{class:"spro-barra"},g("div",{class:"spro-linha"},z,Q),L),M,g("div",{class:"spro-barra fim"},X));oe.id="linkSeiLoteBox";let ie=te(e.doc,{titulo:Rn,largura:620,conteudo:oe});X.addEventListener("click",()=>{let Z=T().filter(Nn).map(ae=>C[Number.parseInt(ae.getAttribute("data-i")??"",10)]).filter(ae=>!!ae);if(ie.fechar(),!Z.length)return;let ue=mt(Z),de={};for(let ae of Object.keys(h))de[ae]=(h[ae]??0)-(ue[ae]??0);i=!0,n(`Convertendo ${Z.length} ${Dn(Z.length)}...`),$(_,Z,de).then(G).catch(ae=>n(`N\xE3o foi poss\xEDvel converter: ${ko(ae,90)}`)).finally(()=>{i=!1})})}function W(_){let C=o.getInstance(_);if(!C)return;if(i){n("J\xE1 h\xE1 uma convers\xE3o em andamento. Aguarde o fim para iniciar outra.");return}if(x(C)){o.recusarEscrita();return}let m=s(),h=E(C,m);if(!h.length){n(`Nenhum n\xFAmero de documento (${m.tamanhos.join(" ou ")} d\xEDgitos) ou de processo (como ${m.exemploProcesso}) foi encontrado no texto. Os que j\xE1 s\xE3o link n\xE3o entram na conta.`);return}let P=mt(h),I=Math.max(0,h.length-pt);I&&(h=h.slice(0,pt)),V(C,h,m,P,I)}return{converterNumerosSeiEmLotePro:W}}};function js(e,o){return`<p class="Texto_Alinhado_Esquerda">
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
`}var On={id:"minuta-watermark",globais(e){let o=e.adaptador,t=e.win;function n(s,p){let y=e.win.DOMParser??globalThis.DOMParser,v=new y().parseFromString(`<!doctype html><html><body>${s}</body></html>`,"text/html");return p(v.body),v.body.innerHTML}function r(s,p){o.transformBodyHtml(s,y=>n(y,v=>{for(let f of Array.from(v.querySelectorAll(p))){let d=f.closest("p");d?.parentNode?d.parentNode.removeChild(d):f.parentNode?.removeChild(f)}}))}function i(){try{let s=t.dadosProcessoPro?.listDocumentos;if(!Array.isArray(s))return null;let p=new URL(e.win.location.href).searchParams.get("id_documento"),y=s.find(v=>v.id_protocolo===p)?.documento;return typeof y=="string"?y:null}catch{return null}}function l(s,p,y="minuta"){let v=o.getInstance();if(!v)return;let d=(i()?.toLowerCase().includes("modelo")??!1)||y==="modelo"?"MODELO":"MINUTA",b=js(d,p);o.transformBodyHtml(v,E=>b+(E||"")),t.enableButtonSavePro?.()}function u(s){setTimeout(()=>{let p=o.findInBody(s,".minutaAncora")[0];if(!p)return;let y=[0,1,0,1];y.forEach((v,f)=>{setTimeout(()=>{p.style.opacity=String(v)},100*(f+1))}),setTimeout(()=>p.style.removeProperty("opacity"),100*(y.length+1)),p.scrollIntoView?.()},0)}function a(s){let p=o.getInstance(s);if(!p)return;let y=o.findInBody(p,".minutaAncora");if(y.length===0){l(null,"manual");return}let f=y.map(d=>d.textContent??"").join("").includes("MINUTA")?"modelo":"minuta";r(p,".minutaAncora"),l(null,"manual",f),u(p)}function c(){let s=o.getInstance();if(!s)return;i()?.toLowerCase().includes("minuta")?o.findInBody(s,".minutaAncora").length===0&&l(null,"auto"):o.findInBody(s,'.minutaAncora[data-type="auto"]').length>0&&r(s,'.minutaAncora[data-type="auto"]')}return{getMinutaWatermark:a,insertMinutaWatermark:l,insertAutomaticMinutaWatermark:c}}};var Qs=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function Hn(e){let o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!o)return"";let[t,n,r]=[Number(o[1]),Number(o[2]),Number(o[3])],i=new Date(t,n-1,r);return i.getFullYear()!==t||i.getMonth()!==n-1||i.getDate()!==r?"":`${r} de ${Qs[n-1]} de ${t}`}function ft(e){let o=b=>ne(b),t=b=>b!=="",n=t(e.nome)?`, ${o(je(e.nome.trim()))}`:"",r=o(e.sobrenome.toUpperCase()),i=t(e.titulo)?`. <strong>${o(je(e.titulo.trim()))}</strong>`:"",l=t(e.edicao)?`. ${o(e.edicao)}. ed.`:"",u=t(e.local)?`, ${o(je(e.local.trim()))}`:"",a=t(e.editora)?`: ${o(je(e.editora.trim()))}`:"",c=t(e.ano)?`, ${o(e.ano)}`:"",s=t(e.volume)?`, v. ${o(e.volume)}`:"",p=t(e.paginas)?`. p.${o(e.paginas)}`:"",y=t(e.link)&&ve(e.link)?`. Dispon\xEDvel em: <a href="${o(e.link)}" target="_blank">&lt;${o(e.link)}&gt;</a>`:"",v=Hn(e.data),f=v?`. Acesso em: ${v}`:"",d=r+n+i+l+u+a+c+s+p+y+f;return d===""?"":`${d}.`}var ht="ntRodape_item",Ve="ntRodape_footer",Bn=".ntRodape_item, .ntRodape, .ntRodape_tr",Fn='<p class="Tabela_Texto_Alinhado_Esquerda ntRodape_tr">____________________________</p>';function jn(e,o){let t=ne(e);return`<p class="Tabela_Texto_Alinhado_Esquerda ntRodape"><a name="footer_${t}" href="#item_${t}" class="anchorRefInternaPro"><span class="ntRodape_footer ancoraSei" data-ntrodape-ref="${t}" data-ntrodape="?" contenteditable="false">[?]</span></a> ${o}</p>`}function Qn(e){let o=ne(e);return`<sup><a href="#footer_${o}" name="item_${o}" class="anchorRefInternaPro"><span class="ntRodape_item ancoraSei" data-ntrodape="?" data-ntrodape-ref="${o}" contenteditable="false">[?]</span></a></sup> `}function Un(e,o=new Set){let t=new Map,n=0;for(let l of e)l.tipo==="item"&&(n+=1,t.set(l.ref,n));let r=[],i=[];for(let l of e){if(l.tipo!=="footer")continue;let u=t.get(l.ref);u!==void 0?r.push({ref:l.ref,chave:u}):o.has(l.ref)?r.push({ref:l.ref,chave:Number.isFinite(l.numero)?l.numero:Number.MAX_SAFE_INTEGER}):i.push(l.ref)}return r.sort((l,u)=>l.chave-u.chave),{numeroDe:t,ordem:r.map(l=>l.ref),orfaos:i}}var bt=e=>e.getAttribute("data-ntrodape-ref")??"";function Vn(e,o=new Set){let t=Array.from(e.querySelectorAll(`.${ht}[data-ntrodape-ref]`)),n=Array.from(e.querySelectorAll("p.ntRodape")).filter(u=>u.querySelector(`.${Ve}[data-ntrodape-ref]`)),r=u=>Number.parseInt(u.querySelector(`.${Ve}`)?.getAttribute("data-ntrodape")??"",10),i=Un([...t.map(u=>({tipo:"item",ref:bt(u)})),...n.map(u=>({tipo:"footer",ref:bt(u.querySelector(`.${Ve}`)),numero:r(u)}))],o);t.forEach((u,a)=>{u.setAttribute("data-ntrodape",String(a+1)),u.textContent=`[${a+1}]`});let l=new Map;for(let u of n){let a=bt(u.querySelector(`.${Ve}`)),c=i.numeroDe.get(a),s=u.querySelector(`.${Ve}`);c!==void 0&&(s.setAttribute("data-ntrodape",String(c)),s.textContent=`[${c}]`),u.remove(),l.set(a,u)}for(let u of i.ordem){let a=l.get(u);a&&e.append(a)}if(!i.ordem.length)for(let u of e.querySelectorAll(".ntRodape_tr"))u.remove();return i}function Gn(e){for(let o of e.querySelectorAll(".ntRodape, .ntRodape_tr"))o.remove();for(let o of e.querySelectorAll(`.${ht}[data-ntrodape-ref]`))(o.closest("sup")??o).remove();for(let o of e.querySelectorAll('a[href^="#footer_"], a[href^="#item_"]'))o.remove()}var zn=e=>e.getAttribute?.("htmlSpan")?.classes??[],Us=e=>e.getAttribute?.("htmlPAttributes")?.classes??[];function Wn(e,o){let t={itens:[],textos:[],rodapes:[],separadores:[]};for(let n of e.createRangeIn(o).getItems())if(n.is("$textProxy")||n.is("$text")){let r=zn(n);r.includes(ht)?(t.itens.push(n),t.textos.push({no:n,tipo:"item"})):r.includes(Ve)&&t.textos.push({no:n,tipo:"rodape"})}else if(n.is("element")&&n.parent===o){let r=Us(n);if(r.includes("ntRodape_tr"))t.separadores.push(n);else if(r.includes("ntRodape")){let l=Array.from(e.createRangeIn(n).getItems()).find(u=>(u.is("$textProxy")||u.is("$text"))&&zn(u).includes(Ve))?.getAttribute("htmlSpan")?.attributes??{};l["data-ntrodape-ref"]&&t.rodapes.push({bloco:n,ref:l["data-ntrodape-ref"],numero:Number.parseInt(l["data-ntrodape"],10)})}}return t}function Vs(e,o,t){let n=o.getAttribute("htmlSpan")??{},r=`[${t}]`;if(o.data===r&&n.attributes?.["data-ntrodape"]===String(t))return;let i=Object.fromEntries(o.getAttributes());i.htmlSpan={...n,attributes:{...n.attributes,"data-ntrodape":String(t)}};let l=e.createRangeOn(o),u=l.start;e.remove(l),e.insertText(r,i,u)}function Kn(e,o,t=new Set){let n={numeroDe:new Map,ordem:[],orfaos:[]};return e.model.change(r=>{let i=Wn(r,o),l=c=>c.getAttribute("htmlSpan")?.attributes?.["data-ntrodape-ref"]??"";n=Un([...i.itens.map(c=>({tipo:"item",ref:l(c)})),...i.rodapes.map(c=>({tipo:"footer",ref:c.ref,numero:c.numero}))],t);let u=[],a=0;for(let c of i.textos)if(c.tipo==="item")a+=1,u.push({no:c.no,n:a});else{let s=n.numeroDe.get(l(c.no));s!==void 0&&u.push({no:c.no,n:s})}for(let c of[...u].reverse())Vs(r,c.no,c.n);for(let c of n.orfaos){let s=i.rodapes.find(p=>p.ref===c);s&&r.remove(r.createRangeOn(s.bloco))}for(let c of n.ordem){let s=i.rodapes.find(p=>p.ref===c);s&&r.move(r.createRangeOn(s.bloco),r.createPositionAt(o,"end"))}if(!n.ordem.length)for(let c of i.separadores)r.remove(r.createRangeOn(c))}),n}function Jn(e,o){e.model.change(t=>{let n=Wn(t,o),r=[...n.itens,...n.rodapes.map(i=>i.bloco),...n.separadores];for(let i of[...r].reverse())t.remove(t.createRangeOn(i))})}function co(e,o){if(!e?.model||!e.editing||!o)return null;for(let t of Array.from(e.model.document.roots??[]))if(!(!t||t.rootName==="$graveyard"))try{let n=e.editing.view.document.getRoot(t.rootName);if(n&&e.editing.view.domConverter.mapViewToDom(n)===o)return t}catch{}return null}function Xn(e,o,t){let n=new Set;for(let r of Array.from(e.model.document.roots??[]))if(!(!r||r===o||r.rootName==="$graveyard"))for(let i of t(e.data.get({rootName:r.rootName})))n.add(i);return n}var Gs='a[href^="#RefPro_"], a[href^="#footer_"], a[href^="#item_"]',Zn=new WeakSet,Yn=new WeakSet,vt=e=>e.replace(/["\\]/g,"\\$&");function Ws(e,o){let t=e.querySelector(`[name="${vt(o)}"], [id="${vt(o)}"]`);if(t)return t;let n=/^(item|footer)_(.+)$/.exec(o);return n?e.querySelector(`.ntRodape_${n[1]}[data-ntrodape-ref="${vt(n[2]??"")}"]`):null}function Ne(e){if(e.adaptador.versao!==5)for(let t of e.adaptador.getAllInstances())Yn.has(t)||(Yn.add(t),e.adaptador.on(t,"contentDom",()=>Ne(e)));let o=e.adaptador.versao===5?[e.doc]:e.adaptador.getAllInstances().map(t=>e.adaptador.getBodyContainer(t)?.ownerDocument);for(let t of o)!t||Zn.has(t)||(Zn.add(t),t.addEventListener("click",n=>{let r=n.target?.closest?.(Gs);if(!r)return;let i=Ws(t,(r.getAttribute("href")??"").slice(1));(i?.closest("p")??i)?.scrollIntoView?.({behavior:"smooth",block:"center"})}))}var Ks=[["nome","nr_Nome"],["sobrenome","nr_Sobrenome"],["titulo","nr_Titulo"],["edicao","nr_Edicao"],["ano","nr_Ano"],["local","nr_Local"],["editora","nr_Editora"],["volume","nr_Volume"],["paginas","nr_Paginas"],["link","nr_Link"],["data","nr_Data"]],ea={id:"nota-rodape",globais(e){let o=e.adaptador,t=d=>Y(e.doc,d),n=d=>o.getBodyContainer(d),r=d=>o.findInBody(d,Bn).length>0;function i(d,b){let E=o.versao===5?Je(e,b):o.somenteLeitura(d);return E&&o.recusarEscrita(),E}function l(d){let b=e.doc.createElement("div");return b.append(...ye(e.doc,d)),Array.from(b.querySelectorAll(".ntRodape_item[data-ntrodape-ref]")).map(E=>E.getAttribute("data-ntrodape-ref")??"")}function u(d){if(o.versao===5){let b=co(d,n(d));b&&Kn(d,b,Xn(d,b,l))}else{let b=n(d);b&&Vn(b)}}function a(d){let E=typeof d=="object"&&d!==null&&("model"in d||o.getAllInstances().includes(d))?d:o.getInstance();if(!E)return!1;let x=o.versao===5?co(E,n(E)):null;return o.versao===5&&!x?(t("N\xE3o foi poss\xEDvel localizar o corpo do documento para atualizar as notas."),!1):i(E,x)?!1:(o.withEdit(E,()=>u(E)),!0)}function c(d){let b=d??o.getInstance();if(b){if(!r(b)){t("O documento n\xE3o tem notas de rodap\xE9.");return}a(b)&&(Ne(e),t("Notas de rodap\xE9 atualizadas com sucesso"))}}function s(d,b){let E=b??o.getInstance();if(!E)return;if(!r(E)){t("O documento n\xE3o tem notas de rodap\xE9.");return}let x=o.versao===5?co(E,n(E)):null;if(o.versao===5&&!x){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para remover as notas.");return}i(E,x)||(o.withEdit(E,()=>{if(o.versao===5)Jn(E,x);else{let w=n(E);w&&Gn(w)}}),t("Notas de rodap\xE9 removidas com sucesso"))}function p(d,b){let E=b??o.getInstance();if(!E||d.trim()==="")return;let x=o.versao===5?co(E,n(E)):null;if(o.versao===5&&!x){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para inserir a nota.");return}if(i(E,x))return;let w=Le(16);o.withEdit(E,()=>{if(o.versao===5){let k=E;k.model.document.selection.getFirstPosition()?.root!==x&&k.model.change(S=>S.setSelection(x,"end"))}o.findInBody(E,".ntRodape_tr").length||o.appendToBody(E,Fn),o.appendToBody(E,jn(w,d)),o.insertHtml(E,Qn(w)),u(E)}),Ne(e)}function y(d){let b=E=>(d.querySelector(`#${E}`)?.value??"").toString();return Object.fromEntries(Ks.map(([E,x])=>[E,b(x)]))}function v(d){let b=d??e.doc,E=b.querySelector("#nrABNTResult");E&&E.replaceChildren(...ye(e.doc,ft(y(b))))}function f(d){let b=d??o.getInstance();if(!b)return;let E=[["livre","Texto livre"],["abnt","Padr\xE3o ABNT"],["atualizar","Atualizar notas"],["remover","Remover notas"]],x=null,w=G=>{x&&(G==="livre"||G==="abnt"?x.removeAttribute("hidden"):x.setAttribute("hidden",""))},k=g("textarea",{id:"textNotaRodape",rows:"4",placeholder:"Digite o texto da nota de rodap\xE9"}),S=(G,V,W="text",_={})=>j(G,{para:V,largo:_.largo},g("input",{type:W,id:V,autocomplete:"off",..._.placeholder?{placeholder:_.placeholder}:{}})),D=qe({id:"nrABNTResult"},{vazio:"A nota formatada aparece aqui"});D.classList.add("texto");let H=re(le("duas",S("Nome do autor","nr_Nome"),S("Sobrenome do autor","nr_Sobrenome")),S("T\xEDtulo da publica\xE7\xE3o","nr_Titulo"),le("tres",S("Edi\xE7\xE3o","nr_Edicao","number"),S("Ano","nr_Ano","number"),S("Volume","nr_Volume","number")),le("duas",S("Local (cidade)","nr_Local"),S("Editora","nr_Editora")),le("duas",S("P\xE1ginas (inicial-final)","nr_Paginas"),S("Data do acesso","nr_Data","date")),S("Link da publica\xE7\xE3o","nr_Link","text",{placeholder:"https://"}),j("Nota formatada",{},D));H.classList.add("compacto");let O={livre:j("Texto da nota de rodap\xE9",{para:"textNotaRodape"},k),abnt:H,atualizar:g("div",{class:"spro-form"},ce("Atualiza a numera\xE7\xE3o e a ordem das notas de rodap\xE9 que j\xE1 existem no documento."),g("div",{},g("button",{type:"button",id:"btnNrUpdate",class:"spro-botao",onclick:()=>c(b)},"Atualizar notas"))),remover:g("div",{class:"spro-form"},ce("Remove todas as notas de rodap\xE9 do documento. Ctrl+Z desfaz."),g("div",{},g("button",{type:"button",id:"btnNrRemove",class:"spro-botao perigo",onclick:()=>{s(null,b),B.fechar()}},"Remover todas")))},$=we("nt",E,O,w);x=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let G=(D.textContent??"").trim()?ft(y(H)):"",V=k.value.trim(),W=G||ne(V).replace(/\r?\n/g,"<br>");if(!W){t("Digite o texto da nota de rodap\xE9.");return}p(W,b),B.fechar()}},"Inserir");for(let G of H.querySelectorAll("input"))G.addEventListener("input",()=>v(H)),G.addEventListener("change",()=>v(H));let B=te(e.doc,{titulo:"Inserir nota de rodap\xE9",largura:640,conteudo:g("div",{class:"spro-form"},$.barra,g("div",{},...$.paineis),g("div",{class:"spro-dialogo-rodape"},x))});$.selecionar("livre"),k.focus({preventScroll:!0})}return{getNotaRodape(d){let b=o.getInstance(d);b&&f(b)},getDialogNotaRodape:()=>{},openDialogNotaRodape:f,removeNtRodape:s,updateNrABNT:v,insertNtRodape:p,updateNtRodape:c,reorderNtRodape:a}},iniciar(e){Ne(e)}};function wo(e,o,t,n){let r=e.adaptador.getInstance(o);if(!r)return;let i=e.adaptador.getSelectionParagraph(r);if(i){if(e.adaptador.somenteLeitura(r)){e.adaptador.recusarEscrita();return}e.adaptador.withEdit(r,()=>{e.adaptador.insertHtmlBefore(r,i,t),n?.(r,i)})}}var Js='<div class="pageBreakPro" style="page-break-after: always"></div>',oa={id:"page-break",globais:e=>({getPageBreak:o=>wo(e,o,Js)})};var ta="/sei/modulos/pesquisa/",xt="frmCheckerProcessoPublicoPro",Xs=60,Zs=500;function Ys(e,o,t,n){let r=[];for(let l of e.querySelectorAll("#tblDocumentos tr.infraTrClara")){let u=[...l.querySelectorAll("td")].map(d=>(d.textContent??"").trim()),a=l.querySelector("a.ancoraPadraoAzul")?.getAttribute("onclick")??"",c=/'([^']+)'/.exec(a)?.[1],s=c?`${o}${ta}${c}`:"",p=u[2]??"",y=u[1]??"",v=`${ne(p)}&nbsp;(${ne(n)}${ne(y)})`,f=s===""||!ve(s);r.push({html:f?v:`<a class="ancoraSei" href="${ne(s)}" target="_blank">${v}</a>`,rotulo:`${p} (${n}${y})${f?" [documento restrito]":""}`,restrito:f})}let i=(e.querySelector("#tblCabecalho tr.infraTrClara")?.querySelectorAll("td")[1]?.textContent??"").trim();return i&&r.push({html:ve(t)?`<a class="ancoraSei" href="${ne(t)}" target="_blank">${ne(i)}</a>`:ne(i),rotulo:`${i} (o processo)`,restrito:!1}),r}var ra={id:"processo-publico",globais(e){let o=e.adaptador,t=e.win,n=y=>Y(e.doc,y),r=()=>e.win.location?.origin??"",i=()=>`${r()}/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`,l=y=>new Promise(v=>setTimeout(v,y)),u=y=>new e.win.DOMParser().parseFromString(y,"text/html");function a(){let y=e.doc.getElementById(xt);return y||(y=e.doc.createElement("iframe"),y.id=xt,y.setAttribute("style","width:1px;height:1px;position:absolute;top:-100px;display:none;"),y.setAttribute("tabindex","-1"),y.setAttribute("scrolling","no"),e.doc.body.append(y)),y}let c=()=>{try{return e.doc.getElementById(xt)?.contentDocument??null}catch{return null}};async function s(y){for(let v=0;v<Xs;v+=1){let f=c(),d=f?y(f):null;if(d)return d;await l(Zs)}return null}function p(y){try{t.setParamEditor?.(y)}catch{}let v=o.getInstance(y);if(!v)return;let f=g("input",{type:"text",id:"processoPub",autocomplete:"off",placeholder:"N\xFAmero do processo"});f.value=t.dadosProcessoPro?.listAndamento?.processo??"";let d=g("input",{type:"text",id:"captchaPub",autocomplete:"off",placeholder:"C\xF3digo da imagem"}),b=qe({id:"searchPub_captcha"},{vazio:"Carregando o c\xF3digo\u2026"}),E=g("p",{id:"searchPub_result",class:"spro-dica",style:"flex:1;"}),x=g("div",{id:"listaDocPublico",class:"spro-checklist",role:"radiogroup","aria-label":"Documentos do processo"}),w=j("Documentos do processo",{largo:!0},x);w.setAttribute("hidden","");let k=[],S=0,D=g("button",{type:"button",id:"searchPub_search",class:"spro-botao"},fe("busca",15),"Pesquisar"),H=g("button",{type:"button",class:"spro-botao primario",disabled:""},"Inserir"),O=(C,m="")=>{E.textContent=m,C?D.setAttribute("disabled",""):D.removeAttribute("disabled")},$=()=>{t.delayCrash=!1,O(!1,"N\xE3o foi poss\xEDvel usar a pesquisa p\xFAblica agora. Tente de novo.")};async function B(){S+=1;let C=S;b.replaceChildren(),d.value="",O(!0,"Carregando o c\xF3digo de verifica\xE7\xE3o\u2026");let m=a();m.src=i();let h=await s(I=>I.querySelector("#seiSearch")?I.querySelector("#lblCaptcha img")?.getAttribute("src")??I.querySelector("#imgCaptcha")?.getAttribute("src")??null:null);if(C!==S)return;if(!h){O(!1,"N\xE3o foi poss\xEDvel carregar a pesquisa p\xFAblica. Tente de novo.");return}let P=g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Outro c\xF3digo","aria-label":"Outro c\xF3digo",onclick:()=>void B()},fe("atualizar",15));b.replaceChildren(g("img",{src:h,alt:"C\xF3digo de verifica\xE7\xE3o"}),P),O(!1,""),d.focus({preventScroll:!0})}async function G(){let C=f.value.trim(),m=d.value.trim();if(!C||!m){n("Digite o processo e o c\xF3digo da imagem.");return}t.delayCrash=!0,w.setAttribute("hidden",""),H.setAttribute("disabled",""),O(!0,"Pesquisando\u2026");let h=c();if(!h){O(!1,"A pesquisa p\xFAblica n\xE3o est\xE1 carregada."),t.delayCrash=!1;return}let P=h.querySelector("#txtCaptcha")??h.querySelector("#txtInfraCaptcha"),I=h.querySelector("#txtProtocoloPesquisa");I&&(I.value=C),P&&(P.value=m),h.querySelector("#sbmPesquisar")?.click(),await l(800);let A=await s(M=>M.querySelector("#conteudo a.protocoloNormal")?.getAttribute("href")??null);if(t.delayCrash=!1,!A){O(!1,"Processo n\xE3o encontrado ou c\xF3digo incorreto. Confira e tente com outro c\xF3digo."),B().catch($);return}await V(`${r()}${ta}${A}`)}async function V(C){try{let m=await(e.fetch??e.win.fetch.bind(e.win))(C),h=u(await m.text());k=Ys(h,r(),C,t.getCitacaoDoc?.()??"SEI n\xBA ")}catch{O(!1,"N\xE3o foi poss\xEDvel ler o processo. Tente de novo.");return}x.replaceChildren(...k.map((m,h)=>ge({name:"docPublico",value:String(h),...h===0?{checked:"checked"}:{}},m.rotulo,"radio"))),w.removeAttribute("hidden"),H.removeAttribute("disabled"),O(!1,k.length?`${k.length} ${k.length===1?"item encontrado":"itens encontrados"}.`:"O processo n\xE3o tem documentos p\xFAblicos.")}D.addEventListener("click",()=>void G().catch($)),d.addEventListener("keydown",C=>{C.key==="Enter"&&(C.preventDefault(),G().catch($))}),H.addEventListener("click",()=>{let C=[...x.querySelectorAll("input")].find(h=>typeof h.checked=="boolean"?h.checked:h.hasAttribute("checked")),m=C?k[Number(C.getAttribute("value"))]:void 0;if(!m){n("Escolha o documento a inserir.");return}o.withEdit(v,()=>o.insertHtml(v,m.html)),_.fechar()});let W=re(j("Processo",{para:"processoPub"},f),le("duas",j("Imagem de verifica\xE7\xE3o",{},b),j("Digite o c\xF3digo da imagem",{para:"captchaPub"},d)),g("div",{class:"spro-barra fim"},E,D),w,g("div",{class:"spro-dialogo-rodape"},H)),_=te(e.doc,{titulo:"Adicionar link de documento p\xFAblico",largura:640,conteudo:W,aoFechar:()=>{S+=1,t.delayCrash=!1}});B().catch($)}return{getCheckerProcessoPublicoPro:a,openDialogProcessoPublicoPro:p}}};function na(e,o,t){let n=e.jQuery,r=n?.(o).qrcode;if(!n||typeof r!="function")return null;o.replaceChildren();try{n(o).qrcode?.(t)}catch{return o.replaceChildren(),null}return o.querySelector("img, canvas")}var uo={"QrPro-size":"140","QrPro-fill":"#333333","QrPro-background":"#ffffff","QrPro-minversion":"6","QrPro-eclevel":"L","QrPro-quiet":"1","QrPro-radius":"50","QrPro-mode":"0","QrPro-msize":"20","QrPro-mposx":"50","QrPro-mposy":"50","QrPro-font":"Arial","QrPro-fontcolor":"#ff9818"},el=[["QrPro-size"," px"],["QrPro-minversion",""],["QrPro-quiet","m\xF3dulo"],["QrPro-radius","%"],["QrPro-msize","%"],["QrPro-mposx","%"],["QrPro-mposy","%"]],ol=["Arial","Helvetica","Times","Times New Roman","Courier","Courier New","Verdana","Tahoma","Impact"],tl=[["0","Normal"],["1","Etiqueta em faixa"],["2","Etiqueta em caixa"],["3","Imagem em faixa"],["4","Imagem em caixa"]],rl=[["L","Baixo (7%)"],["M","M\xE9dio (15%)"],["Q","1/4 (25%)"],["H","Alto (30%)"]],aa={id:"qr-code",globais(e){let o=e.adaptador,t=k=>Y(e.doc,k),n=k=>e.doc.querySelector(k),r=k=>n(`#${k}`)?.value??"",i=()=>e.win.NAMESPACE_SPRO??"SEI Pro",l=()=>`${e.base}icons/menu/seipro.png`,u=(k,S,D,H)=>ro({id:k,min:S,max:D,step:H,value:uo[k]??""}),a=k=>g("p",{class:"spro-subtitulo"},k);function c(){let k=Vo({id:"optionsQrAdvanced",style:"display:none;"},a("Tamanho e margens"),le("duas",j("Tamanho do QR",{para:"QrPro-size",valor:"140 px"},u("QrPro-size",100,500,50)),j("Vers\xE3o",{para:"QrPro-minversion",valor:"6"},u("QrPro-minversion",1,10,1)),j("Margem de folga",{para:"QrPro-quiet",valor:"1 m\xF3dulo"},u("QrPro-quiet",0,4,1)),j("Raio de canto",{para:"QrPro-radius",valor:"50%"},u("QrPro-radius",0,50,10))),a("Cores"),le("duas",j("Preenchimento",{para:"QrPro-fill"},no({id:"QrPro-fill",value:uo["QrPro-fill"]??""})),j("Fundo",{para:"QrPro-background"},no({id:"QrPro-background",value:uo["QrPro-background"]??""}),ge({id:"QrPro-background-transparent"},"Fundo transparente"))),a("Corre\xE7\xE3o e modo"),le("duas",j("Corre\xE7\xE3o de erros",{para:"QrPro-eclevel"},g("select",{id:"QrPro-eclevel"},...rl.map(([D,H])=>g("option",{value:D},H)))),j("Modo",{para:"QrPro-mode"},g("select",{id:"QrPro-mode"},...tl.map(([D,H])=>g("option",{value:D},H))))),g("div",{class:"QrMode-etiqueta QrMode-imagem",style:"display:none;"},le("tres",j("Tamanho da etiqueta",{para:"QrPro-msize",valor:"20%"},u("QrPro-msize",0,40,1)),j("Posi\xE7\xE3o X",{para:"QrPro-mposx",valor:"50%"},u("QrPro-mposx",0,100,1)),j("Posi\xE7\xE3o Y",{para:"QrPro-mposy",valor:"50%"},u("QrPro-mposy",0,100,1)))),g("div",{class:"QrMode-etiqueta",style:"display:none;"},le("tres",j("Nome da fonte",{para:"QrPro-font"},g("select",{id:"QrPro-font"},...ol.map(D=>g("option",{value:D},D)))),j("Cor da fonte",{para:"QrPro-fontcolor"},no({id:"QrPro-fontcolor",value:uo["QrPro-fontcolor"]??""})),j("Etiqueta",{para:"QrPro-label"},g("input",{id:"QrPro-label",type:"text",value:i()})))),g("div",{class:"QrMode-imagem",style:"display:none;"},j("Imagem",{para:"QrPro-image",dica:"A imagem entra no QR conforme o modo escolhido."},g("input",{id:"QrPro-image",type:"file",accept:"image/*"})),g("img",{id:"QrPro-img-buffer",style:"display:none",src:l(),alt:""}))),S=Re("Restaurar padr\xF5es",()=>p(),{id:"QrPro-reset"});return S.style.display="none",g("div",{id:"qrCodeLab",class:"spro-form spro-lateral"},qe({id:"qrCodeResult"},{vazio:"A pr\xE9via do QR aparece aqui",xadrez:!1}),g("div",{class:"spro-barra"},Re("Op\xE7\xF5es avan\xE7adas",()=>s(),{id:"toggleOptionsQR",expansivel:!0}),S),k)}function s(){let k=n("#optionsQrAdvanced");if(!k)return;k.style.display=k.style.display==="none"?"":"none";let S=n("#qrCodeLab");k.style.display===""?S?.setAttribute("data-aberto",""):S?.removeAttribute("data-aberto");let D=n("#QrPro-reset");D&&(D.style.display=k.style.display)}function p(){for(let[H,O]of Object.entries(uo)){let $=n(`#${H}`);$&&($.value=O)}let k=n("#QrPro-label");k&&(k.value=i());let S=n("#QrPro-background-transparent");S&&(S.checked=!1,S.removeAttribute("checked")),n("#QrPro-img-buffer")?.setAttribute("src",l());let D=n("#qrCodeLab");D&&Ue(D),E()}function y(k){n("#tipQrCodeUrl")?.remove();let S=n("#qrCodeResult");if(k===""||!ve(k)||k.length<=50||!S)return;let D=g("div",{id:"tipQrCodeUrl",class:"spro-aviso-inline"},g("span",{},"Endere\xE7o longo deixa o QR denso e dif\xEDcil de ler."),Re("Gerar link curto",()=>f()));S.before(D)}function v(k){let S=n("#qrCodeText");S&&(S.value=k),E()}function f(){let k=r("qrCodeText").trim(),S=e.win.ajaxTinyUrl;if(typeof S!="function"){t("O servi\xE7o de link curto n\xE3o est\xE1 dispon\xEDvel.");return}Promise.resolve(S(k,"","setinput")).catch(()=>t("Erro: n\xE3o foi poss\xEDvel gerar o link curto"))}function d(){let k=n("#qrCodeLab");if(k)for(let[S,D]of el){let H=r(S);Qe(k,S,D==="m\xF3dulo"?`${H} ${H==="1"?"m\xF3dulo":"m\xF3dulos"}`:`${H}${D}`)}}function b(k){let S=D=>Number.parseInt(r(D),10);return{render:"image",ecLevel:r("QrPro-eclevel"),minVersion:S("QrPro-minversion"),fill:r("QrPro-fill"),background:n("#QrPro-background-transparent:checked")?null:r("QrPro-background"),text:k,size:S("QrPro-size"),radius:S("QrPro-radius")*.01,quiet:S("QrPro-quiet"),mode:S("QrPro-mode"),mSize:S("QrPro-msize")*.01,mPosX:S("QrPro-mposx")*.01,mPosY:S("QrPro-mposy")*.01,label:r("QrPro-label"),fontname:r("QrPro-font"),fontcolor:r("QrPro-fontcolor"),image:n("#QrPro-img-buffer")}}function E(){let k=n("#qrCodeResult");if(!k)return;k.replaceChildren(),k.classList.toggle("xadrez",n("#QrPro-background-transparent:checked")!==null);for(let H of e.doc.querySelectorAll(".QrMode-etiqueta, .QrMode-imagem"))H.style.display="none";d();let S=r("QrPro-mode");if(S==="1"||S==="2")for(let H of e.doc.querySelectorAll(".QrMode-etiqueta"))H.style.display="";else if(S==="3"||S==="4")for(let H of e.doc.querySelectorAll(".QrMode-imagem"))H.style.display="";let D=r("qrCodeText");D!==""&&!na(e.win,k,b(D))&&t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),y(D)}function x(k,S){let D=S??o.getInstance();if(!D)return!1;let H=n("#qrCodeResult img")?.getAttribute("src")??"";return/^data:image\/(png|jpeg|gif|webp);base64,/i.test(H)?o.somenteLeitura(D)?(o.recusarEscrita(),!1):(o.withEdit(D,()=>o.insertHtml(D,`<img src="${ne(H)}" alt="${ne(k)}">`)),!0):(t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),!1)}function w(k){let S=k??o.getInstance();if(!S)return;let D=g("input",{type:"text",id:"qrCodeText",placeholder:"Endere\xE7o, texto ou qualquer dado",autocomplete:"off"}),H=(o.getSelectedText(S)||String(e.win.getSelection?.()??"")).trim();H&&(D.value=H),D.addEventListener("input",()=>E()),D.addEventListener("change",()=>E());let O=c();for(let B of["input","change"])O.querySelector("#optionsQrAdvanced")?.addEventListener(B,()=>E());O.querySelector("#QrPro-image")?.addEventListener("change",B=>{let G=B.target.files?.[0];if(!G)return;let V=new FileReader;V.onload=()=>{let W=String(V.result??"");if(!/^data:image\//i.test(W)){t("Escolha um arquivo de imagem.");return}n("#QrPro-img-buffer")?.setAttribute("src",W);let _=n("#QrPro-mode");_&&(_.value="4"),setTimeout(E,200)},V.readAsDataURL(G)});let $=te(e.doc,{titulo:"Gerar C\xF3digo QR",largura:760,conteudo:re(j("Texto a codificar",{para:"qrCodeText"},D),O,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let B=D.value.trim();if(!B){t("Digite o texto a codificar");return}x(B,S)&&$.fechar()}},"Inserir")))});H&&E()}return{getQrCode(k){let S=o.getInstance(k);S&&w(S)},getDialogQrCode:()=>{},openDialogQrCode:w,buildHtmlQrCodeLab:c,resetOptionsQR:p,toggleOptionsQR:s,tipQrCodeUrl:y,setInputTinyUrl:v,convertTinyURL:f,updateQrCode:E,setQrCode:x}}};var ia=5,sa=5,la=49,Se=(e,o)=>Number.parseInt(e?.getAttribute(o)??"",10);function nl(e,o){let t=e?.closest(".cke_toolgroup")?.querySelector(".divQuickTable");if(t)return t;let n=e?.closest(".ck-toolbar__items")?.querySelector(".divQuickTable");if(n)return n;for(let r=e?.previousElementSibling??null;r;r=r.previousElementSibling)if(r.classList.contains("divQuickTable"))return r;return o.querySelector(".divQuickTable")}var ca={id:"quick-table",globais(e){let o=e.adaptador;function t(){for(let s of e.doc.querySelectorAll(".divQuickTable"))s.replaceChildren(),go(s);for(let s of e.doc.querySelectorAll(".getQuickTableButtom"))s.classList.add("cke_button_off"),s.classList.remove("cke_button_on")}function n(s){if(!s)return;let p=Se(s,"data-row"),y=Se(s,"data-col"),v=s.closest("table");if(!v)return;for(let b of v.querySelectorAll("td"))b.classList.remove("td_hover");let f=()=>[...v.querySelectorAll("tr")];if(p>=3&&Se(f().at(-1)?.querySelector("td"),"data-row")>p+1&&(f().at(-1)?.remove(),v.setAttribute("data-row",String(Se(v,"data-row")-1))),y>=3&&Se(f().at(-1)?.lastElementChild,"data-col")>y+1){for(let b of f())b.lastElementChild?.remove();v.setAttribute("data-col",String(Se(v,"data-col")-1))}for(let b of v.querySelectorAll("td"))Se(b,"data-row")<=p&&Se(b,"data-col")<=y&&b.classList.add("td_hover");let d=s.closest(".divQuickTable")?.querySelector(".quickTableInfo");if(d&&(d.textContent=`Tabela ${p+1}x${y+1}`),p===Se(v,"data-row")&&p<la){let b=f().at(-1)?.cloneNode(!0);b&&(b.querySelectorAll("td").forEach((E,x)=>{E.setAttribute("data-row",String(p+1)),E.setAttribute("data-col",String(x)),E.classList.remove("td_hover")}),(v.querySelector("tbody")??v).append(b),v.setAttribute("data-row",String(p+1)))}if(y===Se(v,"data-col")&&y<la){for(let b of f()){let E=b.lastElementChild?.cloneNode(!0);E&&(E.setAttribute("data-col",String(y+1)),E.classList.remove("td_hover"),b.append(E))}v.setAttribute("data-col",String(y+1))}}function r(){let s=e.doc,p=s.createDocumentFragment(),y=s.createElement("div");y.className="quickTableInfo",y.textContent="Inserir Tabela";let v=s.createElement("table");v.setAttribute("data-row",String(ia-1)),v.setAttribute("data-col",String(sa-1));for(let d=0;d<ia;d+=1){let b=s.createElement("tr");for(let E=0;E<sa;E+=1){let x=s.createElement("td");x.setAttribute("data-row",String(d)),x.setAttribute("data-col",String(E)),b.append(x)}v.append(b)}let f=d=>n(d.target?.closest("td")??null);return v.addEventListener("mouseover",f),v.addEventListener("mouseout",f),v.addEventListener("click",d=>{let b=d.target?.closest("td");b&&c(b)}),p.append(y,v),p}function i(s){if(!s)return;let p=nl(s,e.doc);s.classList.contains("cke_button_on")?(t(),s.classList.add("cke_button_off"),s.classList.remove("cke_button_on")):(p&&(p.replaceChildren(r()),mo(p)),s.classList.remove("cke_button_off"),s.classList.add("cke_button_on"))}function l(s){let p=s?.closest(".ck-toolbar__items, .cke_toolbox, .cke"),y=p?[...p.querySelectorAll(".getTablestylesButtom")]:[];y.length||(y=[...e.doc.querySelectorAll(".getTablestylesButtom")]);for(let v of y)v.classList.remove("cke_button_disabled")}function u(s,p){let y='<table border="1" cellspacing="1" cellpadding="1" style="border-collapse:collapse; border-color:#646464;margin-left:auto; margin-right:auto; width:80%;">';y+="  <tbody>";for(let v=0;v<=s;v+=1){y+="      <tr>";for(let f=0;f<=p;f+=1)y+='          <td><p class="Tabela_Texto_Alinhado_Esquerda" ><br></p></td>';y+="      </tr>"}return`${y}  </tbody></table>`}function a(s,p){let y=p?p.nextElementSibling:o.getBodyContainer(s)?.lastElementChild,v=y?.tagName==="TABLE"?y.querySelector("td p"):null;if(!v)return;let f=v.ownerDocument,d=f.defaultView?.getSelection?.();if(!d)return;let b=f.createRange();b.setStart(v.firstChild??v,0),b.collapse(!0),d.removeAllRanges(),d.addRange(b)}function c(s){let p=o.getInstance(s);if(!p){t();return}let y=u(Se(s,"data-row"),Se(s,"data-col")),v=o.getSelectionParagraph(p);o.withEdit(p,()=>{if(!v)return o.insertHtml(p,y);let f=v.nextElementSibling;f?o.insertHtmlBefore(p,f,y):o.appendToBody(p,y)}),t(),l(s),a(p,v)}return{getQuickTable:i,quickTableOver:n,hideQuickTable:t,quickTableClick:c}}};function Ao(e,o,t,n,r){let i=e.adaptador;if(i.versao===5){let u=Ie(o,t);return u&&Je(e,u)?(i.recusarEscrita(),!1):t.id?!0:!!e.win.SeiProGhs?.setAtributos(t,{id:n},o)}if(i.somenteLeitura(o))return i.recusarEscrita(),!1;if(r)for(let u of t.querySelectorAll(`a.${r}`))u.remove();let l=t.ownerDocument.createElement("a");return l.setAttribute("name",n),r&&(l.className=r),t.prepend(l),!0}function Co(e,o,t=!1){if(t&&e.id)return e.id;let n=e.querySelector(`a[name^="${o}"]`);return n?n.getAttribute("name"):e.id?.startsWith(o)?e.id:null}var al=[1,2,3,4],yt=["Paragrafo_Numerado_Nivel","Item_Nivel"];function da(e){let o=yt.map(()=>[0,0,0,0]);return e.map(({classe:t})=>{if(t==="sessionBreakPro"){for(let n of o)n.fill(0);return{item:""}}for(let n=0;n<yt.length;n+=1)for(let r of al){if(t!==`${yt[n]}${r}`)continue;let i=o[n];i[r-1]=(i[r-1]??0)+1;for(let l=r;l<4;l+=1)i[l]=0;return{item:i.slice(0,r).join(".")}}return{item:""}})}var Ze="RefPro_",il="refpro",ua=(e,o,t)=>`[${o||e.trim()===""?"":`${e.trim()} `}${t}]`,pa={id:"ref-interna",globais(e){let o=e.adaptador,t=s=>Y(e.doc,s);function n(s){let p=s??o.getInstance();if(!p)return!1;let y=o.findInBody(p,"p");if(!y.length)return!1;let v=da(y.map(d=>({classe:(d.getAttribute("class")??"").trim()}))),f=[];return y.forEach((d,b)=>{let E=v[b]?.item;if(!E)return;let x=Co(d,Ze,o.versao===5),w=x?.startsWith(Ze)?x.slice(Ze.length):x??Le(16);f.push({ref:w,nome:x??`${Ze}${w}`,item:E,text:d.textContent??"",ancorado:!!x,el:d})}),f}function r(s,p){let y=new Set(p.filter(v=>v.ancorado&&!v.nome.startsWith(Ze)).map(v=>v.nome));return o.findInBody(s,'a[href^="#"]').filter(v=>(v.getAttribute("href")??"").startsWith(`#${Ze}`)||y.has((v.getAttribute("href")??"").slice(1))&&/^\[[^\]]*\d[^\]]*\]$/.test((v.textContent??"").trim()))}function i(s,p,y){let v=n(s),f=[];if(!v)return{mudar:f,perdidas:0};let d=r(s,v);if(!d.length)return{mudar:f,perdidas:0};let b=new Map(v.filter(x=>x.ancorado).map(x=>[x.nome,x.item])),E=0;for(let x of d){let w=b.get((x.getAttribute("href")??"").slice(1));if(w===void 0){E+=1;continue}let k=ua(p,y,w);(x.textContent??"")!==k&&f.push({a:x,texto:k})}return{mudar:f,perdidas:E}}function l(s,p,y){let{mudar:v,perdidas:f}=i(s,p,y),d=0;return v.length&&o.withEdit(s,()=>d=ut(e,v)),{atualizadas:d,perdidas:f,recusadas:v.length-d}}function u(s,p,y){let v,f,d;typeof s=="string"||s===void 0?(v=o.getInstance(),f=s??"",d=p===!0):(v=s,f=typeof p=="string"?p:"",d=y===!0),v&&l(v,f,d)}function a(s){let p=o.getInstance(s);if(!p)return;let y=n(p);if(!y||y.length===0){t("O documento n\xE3o tem par\xE1grafos numerados para referenciar.");return}let v=g("input",{type:"text",id:"prefixo",placeholder:"ex.: item, par\xE1grafo, art.",autocomplete:"off"}),f=g("input",{type:"checkbox",id:"hidePrefix"}),d=g("label",{class:"spro-caixa"},f,g("span",{},"N\xE3o utilizar prefixo")),b=g("select",{id:"selectRef",multiple:"multiple",size:String(Math.min(8,Math.max(4,y.length)))},...y.map(w=>{let k=w.text.trim(),S=k.replace(/^(.{50}[^\s]*)[\s\S]*/,"$1");return g("option",{value:`${w.ref}-${w.item}`},`${w.item}. ${S}${S.length<k.length?"...":""}`)})),E=()=>f.matches(":checked")||v.value.trim()==="",x=te(e.doc,{titulo:"Inserir refer\xEAncia interna",largura:640,conteudo:re(j("Prefixo",{para:"prefixo"},v,d),j("Par\xE1grafos numerados",{para:"selectRef",dica:"Selecione um ou mais (Ctrl ou Shift para v\xE1rios)."},b),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>{let{perdidas:w,recusadas:k}=l(p,v.value,E());Ne(e),!k&&t(w?`Refer\xEAncias atualizadas. ${w} apontam para par\xE1grafos que n\xE3o existem mais.`:"Refer\xEAncias atualizadas com sucesso")}},"Atualizar refer\xEAncias"),g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=y.filter(k=>[...b.querySelectorAll("option")].some(S=>S.value===`${k.ref}-${k.item}`&&S.selected));if(!w.length){t("Selecione ao menos um par\xE1grafo numerado.");return}c(p,w,v.value,E())&&x.fechar()}},"Inserir")))})}function c(s,p,y,v){if(o.somenteLeitura(s))return o.recusarEscrita(),!1;let f=p.filter(x=>x.el.isConnected);if(!f.length)return t("Os par\xE1grafos escolhidos n\xE3o existem mais no documento."),!1;let d=f.map(x=>`<a href="#${ne(x.nome)}" class="ancoraSei refInternaPro anchorRefInternaPro" contenteditable="false">${ne(ua(y,v,x.item))}</a>`),b=d.length>1?`${d.slice(0,-1).join(", ")} e ${d.at(-1)}`:d[0]??"",E=!1;return o.withEdit(s,()=>{let{mudar:x}=i(s,y,v);x.length&&ut(e,x);for(let w of f)if(!w.ancorado&&!Ao(e,s,w.el,w.nome,il))return;o.insertHtml(s,` ${b} `),E=!0}),Ne(e),E}return{getRefInterna:a,updateRefsInternas:u,getNiveisParagrafos:n,clickScroolToRef:()=>Ne(e)}},iniciar(e){Ne(e)}};var sl={fundo:"#F0F8FF",texto:"#0000FF",tag:"u"},ll={fundo:"#FFF0F5",texto:"#FF0000",tag:"s"},Ye=e=>e==="add"?sl:ll,cl="position:fixed;z-index:2147483000;padding:10px;background:#fff;border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2);text-align:left;",dl=new Set(["Shift","Meta","Control","Alt","AltGraph","CapsLock","NumLock","ScrollLock","Escape","ContextMenu","Dead","Unidentified","Process","Home","End","PageUp","PageDown","Insert"]),ul="Nenhuma revis\xE3o identificada neste documento.",pl="Revis\xF5es realizadas com sucesso",ml="No editor do SEI 5, o rastreio autom\xE1tico de altera\xE7\xF5es ao digitar ainda n\xE3o est\xE1 dispon\xEDvel. Selecione um trecho antes de digitar para registrar a revis\xE3o, ou use o gerenciador de revis\xF5es.";function Et(){let e=new Date,o=t=>String(t).padStart(2,"0");return`${o(e.getDate())}/${o(e.getMonth()+1)}/${e.getFullYear()} ${o(e.getHours())}:${o(e.getMinutes())}`}function So(e){let o=e.parentNode;o&&(o.insertBefore(e.ownerDocument.createTextNode(e.textContent??""),e),o.removeChild(e))}function ma(e){let o=e.previousElementSibling;o?.classList?.contains("reviewSP")&&o.parentNode?.removeChild(o)}function Ge(e){e.parentNode?.removeChild(e)}function gl(e,o){for(let i of[...e.querySelectorAll(".reviewDisplayPro")])Ge(i);let t=o.mode;if(t==="acceptAll"||t==="rejectAll"){for(let i of[...e.querySelectorAll(".reviewSeiPro")]){let l=i.getAttribute("data-review");l==="add"?(ma(i),t==="acceptAll"?So(i):Ge(i)):l==="delete"&&(t==="acceptAll"?Ge(i):So(i))}return}if(t!=="accept"&&t!=="reject")return;let n=[...e.querySelectorAll("span[data-id-review]")].find(i=>i.getAttribute("data-id-review")===String(o.idReview));if(!n)return;let r=(n.getAttribute("data-review")??o.type)==="add";r&&ma(n),t==="accept"?r?So(n):Ge(n):r?Ge(n):So(n)}var fl=new Set(["P","SPAN","B","I","U","S","STRONG","EM","BR","SUB","SUP","DEL","INS"]),bl=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","BASE","FORM","SVG","MATH","TEMPLATE","NOSCRIPT"]),hl=new Set(["class","style"]);function vl(e){for(let o of[...e.querySelectorAll(".reviewDisplayPro")])Ge(o);for(let o of[...e.querySelectorAll("*")]){if(!o.parentNode)continue;let t=o.tagName.toUpperCase();bl.has(t)?Ge(o):fl.has(t)||o.replaceWith(...o.childNodes)}for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes]){let n=t.name.toLowerCase(),r=n==="style"&&/url\s*\(|expression|javascript:|@import/i.test(t.value);(!hl.has(n)||r)&&o.removeAttribute(t.name)}}var ga=new WeakMap,xl=e=>{let o=ga.get(e);if(o)return o;let t={balao:null,gerenciador:null,instrumentados:new WeakSet,avisouCk5:!1,mousedownLigado:!1};return ga.set(e,t),t};function fa(e){let o=e.adaptador,t=xl(e),n=e.win,r=e.doc,i=R=>Y(r,R),l=()=>{let R=n.getOptionsPro?.("usuarioSistema");return typeof R=="string"?R:""},u=R=>new e.win.DOMParser().parseFromString(`<!doctype html><html><body>${R}</body></html>`,"text/html");function a(R,q,F){let K=R.comment??"",J=String(R.id_review),U=String(R.type),ee=Ye(U),se=R.html?typeof R.html=="string"?ye(r,R.html):R.html:null,me=(Pe,ke,We,Ha,za)=>{let Lo=g("span",{class:"action",role:"button",tabindex:"0",style:`float:right;font-size:80%;margin-left:10px;cursor:pointer;color:${ke};`,...F?{}:{"data-spro-click":"parent.removeReviewPro"},"data-readonly":String(q),"data-id-review":J,"data-mode":Pe,"data-type":U,title:Ha},fe(za,14,r),` ${We}`);return F&&(Lo.addEventListener("click",()=>F.decidir(Pe,J,U,q)),Lo.addEventListener("keydown",Lt=>{let Rt=Lt.key;(Rt==="Enter"||Rt===" ")&&(Lt.preventDefault(),F.decidir(Pe,J,U,q))})),Lo},be=K===""?q?"Nenhum coment\xE1rio":"Adicionar coment\xE1rio":K,xe=Pe=>{let ke=g("span",{style:"color:#777;font-size:90%;display:block;font-style:italic;margin:10px 0 5px 0;padding:5px;border-radius:5px;",...Pe?{"data-info":K===""?"new":"update",...F?{}:{"data-spro-click":"parent.addCommentReviewPro"}}:{}},fe("nota",14,r)," ",g("span",{class:"commentReview info",style:"padding:3px;"},be));return Pe&&F&&ke.addEventListener("click",()=>F.comentar(ke)),ke},ze=l()===R.user&&!q;return g("div",{class:"reviewDisplayPro",unselectable:"on"},g("span",{contenteditable:"false"},R.text?g("span",{style:"margin:5px;display:block;"},g("span",{style:`background-color:${ee.fundo};`},g(ee.tag,{style:`color:${ee.texto};`},R.text))):null,se?g("div",{class:"textReview","data-spro-tip":"Clique para rolar at\xE9 o texto",...F?{onclick:()=>F.rolar(J)}:{"data-spro-click":"scroolToReview","data-spro-args":JSON.stringify([J])}},...se):null,g("span",{style:"color:#777;font-size:90%;margin-left:5px;"},fe("pessoa",14,r),g("span",{class:"info"})," ",g("strong",{class:"title-reviewtip",title:R.user},R.user)),g("span",{style:"color:#777;font-size:80%;margin-left:10px;font-style:italic;"},fe("relogio",13,r),` ${R.date}`),me("accept","#9CB639","Aceitar","Aceitar revis\xE3o","check"),me("reject","#E46E64","Rejeitar","Rejeitar revis\xE3o","cancelar"),ze?xe(!0):K===""&&!q?null:xe(!1)))}function c(R){return{date:R.getAttribute("data-date-review")??"",id_review:R.getAttribute("data-id-review")??"",type:R.getAttribute("data-review")??"",user:R.getAttribute("data-user-review")??"",comment:R.getAttribute("data-comment")??"",text:!1}}function s(R,q){return o.somenteLeitura(R)?(o.recusarEscrita(),!1):(o.versao===4?o.withEdit(R,()=>o.transformBodyHtml(R,q)):o.transformBodyHtml(R,q),!0)}function p(R,q){let F=u(R).body;return q(F),F.innerHTML}function y(R){let q=t.balao;if(q){if(!R){let F=!1;try{F=q.el.matches(":hover")}catch{F=!1}if(F)return}q.el.remove(),t.balao=null}}function v(R,q){y(!0);let F=R?.closest?.("span.reviewSeiPro");if(!F)return;let K={rolar:ee=>O(ee),decidir:(ee,se,me,be)=>S({mode:ee,idReview:se,type:me,readonly:be}),comentar:ee=>E(ee)},J=a(c(F),!1,K);J.setAttribute("style",cl),r.body.append(J),t.balao={el:J,marca:F};let U=F.getBoundingClientRect?.();if(U){let ee=F.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),se=J.getBoundingClientRect?.().width??0,me=Math.max(8,Math.min(U.left+(ee?.left??0),(e.win.innerWidth||0)-se-8));J.style.left=`${me}px`,J.style.top=`${U.bottom+(ee?.top??0)+4}px`,J.style.setProperty("margin","0","important")}}function f(R){y(!1)}function d(R,q){q!==""?(R.setAttribute("data-comment",q.replace(/(\r\n|\n|\r)/gm," ")),R.setAttribute("data-date-review",Et())):R.removeAttribute("data-comment")}function b(R){let q=o.getInstance(R);if(!q)return;if(o.versao!==5){o.saveSnapshot(q);return}let F=R.getAttribute("data-id-review")??"",K=R.getAttribute("data-comment"),J=R.getAttribute("data-date-review");s(q,U=>p(U,ee=>{let se=[...ee.querySelectorAll("span[data-id-review]")].find(me=>me.getAttribute("data-id-review")===F);se&&(K!==null?(se.setAttribute("data-comment",K),J!==null&&se.setAttribute("data-date-review",J)):se.removeAttribute("data-comment"))}))}function E(R){let q=R.querySelector(".commentReview");if(!q)return;let F=o.getInstance(R);if(F&&o.somenteLeitura(F)){o.recusarEscrita();return}let K=(t.balao?.el.contains(R)?t.balao.marca:null)??R.closest(".reviewSeiPro");if(!K||(R.getAttribute("data-info")==="new"&&(q.textContent=""),q.setAttribute("contenteditable","true"),q.focus?.(),q.getAttribute("data-spro-edicao")))return;q.setAttribute("data-spro-edicao","sim");let J=()=>{let U=(q.textContent??"").trim();R.setAttribute("data-info",U!==""?"update":"new"),d(K,U)};q.addEventListener("keydown",U=>{if(U.key==="Enter"){U.preventDefault(),q.blur?.();return}setTimeout(J,100)}),q.addEventListener("blur",()=>{J(),b(K)})}function x(R){R&&E(R)}function w(R){let q=r.querySelector("#boxReviews");q&&(q.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R))),r.querySelector("#reviewBarra")?.setAttribute("hidden",""))}function k(R,q,F){let K=q??o.getInstance(R);if(!K)return;let J=F??{mode:R?.getAttribute("data-mode")??void 0,idReview:R?.getAttribute("data-id-review")??void 0,type:R?.getAttribute("data-type")??void 0,readonly:R?.getAttribute("data-readonly")==="true"};if(y(!0),!s(K,ee=>p(ee,se=>gl(se,J))))return;if(J.mode==="acceptAll"||J.mode==="rejectAll"){if(!r.querySelector("#boxReviews"))return;w(pl);let ee=t.gerenciador;setTimeout(()=>{ee&&t.gerenciador===ee&&ee.fechar()},3e3)}else J.readonly&&Z()}function S(R){let q=o.getInstance();q&&k(null,q,R)}function D(R){let q=o.getInstance(R);q&&k(R,q)}function H(R){for(let q of o.getAllInstances()){let F=o.findInBody(q,".reviewSeiPro").find(K=>K.getAttribute("data-id-review")===R);if(F)return F}return null}function O(R){let q=H(String(R));if(!q)return;let F=r.getElementById("divEditores");if(o.versao===4&&F?.scrollTo){let K=q.closest("p")??q,J=K.getBoundingClientRect?.();if(J){F.scrollTo({top:J.top+(K.ownerDocument.defaultView?.pageYOffset??0)+200,behavior:"smooth"});return}}q.scrollIntoView?.({behavior:"smooth",block:"center"})}function $(R,q,F,K=!0){let J=Ye(R);return g("span",{"data-review":R,class:"reviewSeiPro","data-id-review":q,"data-date-review":Et(),"data-user-review":l(),style:`background-color:${J.fundo};`},...K?[g(J.tag,{style:`color:${J.texto};`},...F)]:F)}function B(R,q,F,K,J,U){let ee=Le(8);if(F==="change"){if(o.versao===4){let We={"data-review":q,"data-user-review":l(),"data-date-review":Et(),"data-id-review":ee,class:"reviewSeiPro"};o.applyStyle(R,{element:"span",attributes:{...We,style:`background-color: ${Ye(q).fundo}`}}),o.applyStyle(R,{element:Ye(q).tag,attributes:{...We,style:`color:${Ye(q).texto}`}});return}let xe=o.getSelectedHtml(R),ze=Ye(q),Pe=xe?ye(r,xe):[g(ze.tag,{style:`color:${ze.texto};`})],ke=$(q,ee,Pe,!1);o.withEdit(R,()=>o.insertHtml(R,ke.outerHTML));return}let se=$(q,ee,[r.createTextNode(K)]),me=J?'<span class="reviewSP">&nbsp;</span> ':"",be=U?`${g("p",{class:U},se).outerHTML} `:se.outerHTML+me;o.withEdit(R,()=>o.insertHtml(R,be))}function G(R,q,F,K,J){let U=o.getInstance();U&&B(U,R==="delete"?"delete":"add",q==="change"?"change":"insert",F??"",K??!1,J??!1)}let V=()=>[...r.querySelectorAll(".getReviewButton")],W=()=>V().some(R=>R.classList.contains("cke_button_on"));function _(R){let q=R,F=typeof q.getSelection=="function"?q.getSelection():null;return F&&typeof F.getRanges=="function"&&typeof q.createRange=="function"?q:null}let C=()=>e.win.CKEDITOR??{};function m(R){let q=R.getSelection()?.getRanges()??[],F=q[q.length-1];if(!F||!R.createRange)return null;let K=R.createRange();return K.setStart(F.endContainer,F.endOffset),K.setEnd(F.endContainer,F.endOffset),K}function h(R,q){let F=R.getSelection()?.getRanges()[0];if(!F)return null;let K=F.startContainer,J=C(),U=J.NODE_TEXT??3,ee=q==="prev"?F.startOffset-1:F.startOffset;if(K.type===U&&F.startOffset)return K.getText()[ee]??null;let se=J.dom?.walker;if(!se||!R.editable)return null;F.collapse(!0),F.setStartAt(R.editable(),J.POSITION_AFTER_START??3);let me=new se(F);for(let be=me.previous();be;be=me.previous())if(be.type===U)return be.getText().slice(-1);return null}function P(R){let q=R.getSelection()?.getNative?.(),F=q?.focusNode?.parentElement??null,K=q?.anchorNode?.parentElement??null,J=[];for(let U=F;U&&(J.push(U.cloneNode(!0)),U!==K);U=U.nextElementSibling);return J}let I=R=>R?.closest("span")?.getAttribute("data-review")==="add";function A(R,q,F){let K=F.data?.keyCode,J=F.data?.domEvent?.$?.key??"",U=q.getSelection();if(!U)return;let ee=U.getStartElement()?.$??null,se=ee?.closest("span")??null,me=U.getSelectedText();if(se?.classList.contains("commentReview"))return;let be=xe=>xe===" "?"\xA0":xe;if(me===""&&K===8&&se?.getAttribute("data-review")!=="add"){o.saveSnapshot(R);let xe=m(q),ze=h(q,"prev");ze&&B(R,"delete","insert",be(ze),!1,!1),xe&&U.selectRanges([xe]),o.saveSnapshot(R)}else if(me===""&&K===46){o.saveSnapshot(R),m(q);let xe=h(q,"next");xe&&B(R,"delete","insert",be(xe),!1,!1),o.saveSnapshot(R)}else if(!M(J,F))if(me!==""){o.saveSnapshot(R);let xe=L(K,J);if(me.includes(`

`)){for(let ke of P(q))B(R,"delete","insert",ke.textContent??"",!0,ke.getAttribute("class")??!1);o.saveSnapshot(R)}else B(R,"delete","insert",me,!0,!1),B(R,"add","insert",xe,!1,!1),o.saveSnapshot(R);let Pe=(q.getSelection()?.getStartElement()?.$??null)?.closest("span")??null;if(K!==8&&K!==46&&J.length===1&&Pe?.getAttribute("data-review")==="add"){let ke=m(q);setTimeout(()=>{for(let We of Pe.querySelectorAll("u"))We.textContent=J;ke&&q.getSelection()?.selectRanges([ke])})}}else I(ee)||(o.saveSnapshot(R),B(R,"add","change","",!1,!1),o.saveSnapshot(R))}let M=(R,q)=>R===""||dl.has(R)||R.startsWith("Arrow")||T(q),T=R=>{let q=R.data?.domEvent?.$;return!!(q&&(q.ctrlKey||q.metaKey)&&!q.altKey)};function L(R,q){return R===8?" ":R===46||R===32?"":q.length===1?q:""}function N(R,q){let F=q.data?.keyCode,K=q.data?.domEvent?.$?.key??"";if(M(K,q))return;let J=o.getSelectedText(R);if(J!==""){let U=L(F,K);B(R,"delete","insert",J,!0,!1),U&&B(R,"add","insert",U,!1,!1);return}t.avisouCk5||(t.avisouCk5=!0,i(ml))}function z(R){let q=o.getInstance();q&&X(q,R??{})}function Q(R){let q=o.getInstance(R??null);return!q||t.instrumentados.has(q)?!1:(o.versao===4?o.on(q,"key",F=>{W()&&X(q,F)}):o.on(q,"keydown",F=>{let K=F;W()&&X(q,{data:{keyCode:K.keyCode,domEvent:{$:K}}})}),t.instrumentados.add(q),!0)}function X(R,q){let F=o.versao===4?_(R):null;F?A(R,F,q):N(R,q)}function oe(R){let q=V(),F=!W();for(let K of q)K.classList.add(F?"cke_button_on":"cke_button_off"),K.classList.remove(F?"cke_button_off":"cke_button_on"),K.setAttribute("aria-pressed",String(F));F&&Q(R??null)}function ie(R){let q=o.findInBody(R,".reviewSeiPro"),F=new Set,K={rolar:U=>O(U),decidir:(U,ee,se,me)=>S({mode:U,idReview:ee,type:se,readonly:me}),comentar:()=>{}},J=[];for(let U of q){let ee=U.getAttribute("data-id-review")??"";if(ee!==""&&F.has(ee))continue;F.add(ee);let se=(U.closest("p")??U).cloneNode(!0);for(let be of[se,...se.querySelectorAll(".reviewSeiPro")])be.classList.contains("reviewSeiPro")&&(be.getAttribute("data-id-review")??"")===ee&&be.classList.add("reviewHighlights");vl(se);let me=[...se.childNodes].map(be=>r.importNode(be,!0));J.push(a({...c(U),html:me},!0,K))}return J}function Z(R){let q=r.querySelector("#boxReviews");if(!q)return;y(!0);let F=o.getInstance(),K=F?ie(F):[],J=r.querySelector("#reviewBarra");if(K.length===0){q.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R??ul))),J?.setAttribute("hidden","");return}q.replaceChildren(...K),J?.removeAttribute("hidden");let U=r.querySelector("#reviewContagem");U&&(U.textContent=K.length===1?"1 revis\xE3o no documento":`${K.length} revis\xF5es no documento`)}function ue(R){if(!o.getInstance(R??null))return;t.gerenciador?.fechar();let F=se=>()=>S({mode:se}),K=g("button",{type:"button",class:"spro-botao",id:"reviewRejectAll",title:"Rejeitar todas as revis\xF5es",onclick:F("rejectAll")},"Rejeitar todas"),J=g("button",{type:"button",class:"spro-botao primario",id:"reviewAcceptAll",title:"Aceitar todas as revis\xF5es",onclick:F("acceptAll")},"Aceitar todas"),U=re(ce("Altera\xE7\xF5es e coment\xE1rios marcados no texto. Aceitar mant\xE9m a altera\xE7\xE3o; rejeitar a desfaz. Clique no trecho para ir at\xE9 ele no documento."),g("div",{class:"spro-barra",id:"reviewBarra"},g("span",{class:"spro-nota",id:"reviewContagem"}),g("div",{style:"display:flex;gap:8px;"},K,J)),g("div",{id:"boxReviews"}));U.id="dialogReviewPro";let ee=te(r,{titulo:"Gerenciar Revis\xF5es",largura:700,conteudo:U,aoFechar:()=>{t.gerenciador===ee&&(t.gerenciador=null),y(!0)}});t.gerenciador=ee,Z()}return{globais:{setStyleReview:G,showReviewTips:v,hideReviewTips:f,scroolToReview:O,getHtmlReviewDisplayPro:(R,q)=>a(R,q??!1,null).outerHTML,addCommentReviewPro:x,removeReviewPro:D,setRemoveReviewPro:k,getBoxCtrReview:ue,getDialogReview:()=>{},contentDialogReview:Z,getBoxReview:oe,initStyleReview:Q,getStyleReview:z},iniciar:()=>{o.versao!==5||t.mousedownLigado||(t.mousedownLigado=!0,r.addEventListener("mousedown",R=>{let q=R.target;if(!q||t.balao?.el.contains(q))return;let F=q.closest?.("span.reviewSeiPro");F&&q.closest(".ck-editor__editable_inline")&&e.checkOpcao("revisaotexto")?v(F):y(!1)},!0))}}}var ba={id:"review",globais:e=>fa(e).globais,iniciar:e=>fa(e).iniciar()};var yl='<p class="sessionBreakPro" style="counter-reset: paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 "></p>',El="paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 ",ha={id:"session-break",globais:e=>({getSessionBreak:o=>wo(e,o,yl,(t,n)=>{if(e.adaptador.versao!==5)return;let r=t,i=r.plugins?.has("GeneralHtmlSupport")?r.plugins.get("GeneralHtmlSupport"):null,l=Ie(r,n)?.previousSibling;i&&l?.name==="paragraph"&&i.setModelHtmlStyles("p",{"counter-reset":El},l)})})};var kl="\u2588",Ae="sigiloSEI",He="sigiloSEI_tarja",wl="https://seipro.app/pages/SIGILODOC.html",Io=e=>e,Al=e=>String(e).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),To=(e,o)=>new RegExp(`\\b${Al(e)}\\b`,o),Oe=(e,o,t)=>e===1?o:t,Cl=e=>e.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi)??[],Sl=e=>e.match(/(([0-9]{3}.[0-9]{3}.[0-9]{3}-[0-9]{2}))/gi)??[],va=e=>[...e].sort().filter((o,t,n)=>!t||o!==n[t-1]);function kt(e){let o=e.parentNode;if(o){for(;e.firstChild;)o.insertBefore(e.firstChild,e);o.removeChild(e)}}function xa(e,o){let t=To(o,"igm");for(let n of[...e.childNodes])if(n.nodeType===3){let r=n.nodeValue??"";if(t.lastIndex=0,!t.test(r))continue;t.lastIndex=0;let i=n.ownerDocument,l=i.createDocumentFragment(),u=0,a=t.exec(r);for(;a!==null;){if(a[0]==="")t.lastIndex++;else{a.index>u&&l.appendChild(i.createTextNode(r.slice(u,a.index)));let c=i.createElement("span");c.className=Ae,c.textContent=a[0],l.appendChild(c),u=a.index+a[0].length}a=t.exec(r)}u<r.length&&l.appendChild(i.createTextNode(r.slice(u))),n.parentNode?.insertBefore(l,n),n.parentNode?.removeChild(n)}else if(n.nodeType===1){let r=n;if(r.classList?.contains(Ae)||r.classList?.contains(He))continue;xa(r,o)}}function ya(e){let o=e?.classes;if(!o)return[];if(typeof o=="string")return o.split(/\s+/);if(Array.isArray(o))return o.slice();let t=o;if(typeof t.forEach=="function"){let n=[];return t.forEach(r=>{n.push(r)}),n}return Object.keys(o)}function Po(e){return!e||typeof e.is!="function"||!e.is("$text")?!1:ya(e.getAttribute("htmlSpan")).includes(Ae)}function Pl(e){let o={...e},t=ya(e).filter(r=>r&&r!==Ae);t.length?o.classes=t:delete o.classes;let n=r=>!r||typeof r=="object"&&Object.keys(r).length===0;return n(o.classes)&&n(o.attributes)&&n(o.styles)?null:o}function Tl(e){try{let o=e.document.selection,t=o.getFirstPosition();if(!t)return null;let n=t.textNode;if(Po(n)||(n=Po(t.nodeAfter)?t.nodeAfter:o.isCollapsed&&Po(t.nodeBefore)?t.nodeBefore:null),!n)return null;let r=n.getAttribute("htmlSpan"),i=JSON.stringify(r),l=c=>Po(c)&&JSON.stringify(c.getAttribute("htmlSpan"))===i,u=n,a=n;for(;l(u.previousSibling);)u=u.previousSibling;for(;l(a.nextSibling);)a=a.nextSibling;return{range:e.createRange(e.createPositionBefore(u),e.createPositionAfter(a)),valor:r}}catch{return null}}function wt(e){if(!e)return;let o=Io(e);if(o.model||o._saidaSigiloProRegistrada)return;let t=o.dataProcessor?.htmlFilter;!t||typeof t.addRules!="function"||(o._saidaSigiloProRegistrada=!0,t.addRules({elements:{span(n){let r=n.attributes;r&&/(^|\s)sigiloSEI_tarja(\s|$)/.test(r.class??"")&&delete r["data-text"]}}},{applyToAll:!0}))}function Il(e){if(!e)return!1;if(typeof e=="string")return/(^|\s)sigiloSEI_tarja(\s|$)/.test(e);let o=e;return typeof o.indexOf=="function"?o.indexOf(He)!==-1:typeof o.has=="function"?o.has(He):Object.hasOwn(e,He)}function At(e){if(!e)return;let o=Io(e);if(!o.model||o._saidaSigiloCK5ProRegistrada)return;let t=o.data?.downcastDispatcher;!t||typeof t.on!="function"||(o._saidaSigiloCK5ProRegistrada=!0,t.on("attribute",(n,r,i)=>{if(i?.options?.seiProInterno)return;let l=r?.attributeNewValue;if(!l||typeof l!="object"||!l.attributes||!Object.hasOwn(l.attributes,"data-text")||!Il(l.classes))return;let u={};for(let a of Object.keys(l.attributes))a!=="data-text"&&(u[a]=l.attributes[a]);r.attributeNewValue={...l,attributes:u}},{priority:"high"}))}function _l(e){wt(e),At(e)}function Me(e,...o){let t=e==="ok"?"check":e==="aviso"?"alerta":"nota",n=e==="ok"?"var(--spro-ok)":e==="aviso"?"var(--spro-aviso)":"var(--spro-destaque)",r=fe(t,15);return r.setAttribute("style",`color:${n};vertical-align:-2px;margin-right:6px;`),g("label",{},r,...o)}var Ml=()=>g("br"),Ea={id:"sigilo",globais(e){let o=e.adaptador,t=e.win,n=k=>Y(e.doc,k);function r(k,S){let D=e.doc.defaultView?.DOMParser??globalThis.DOMParser,H=new D().parseFromString(`<!doctype html><html><body>${k}</body></html>`,"text/html");return S(H.body),H.body.innerHTML}function i(k){let S=null;return o.transformBodyHtml(k,D=>(S=D,D)),S}let l=(k,S)=>typeof t.randomNumber=="function"?t.randomNumber(k,S):Math.floor(Math.random()*(S-k+1)+k);function u(k,S){if(typeof t.hasSelection=="function"&&!t.hasSelection(k))return n(S),null;let D=o.getSelectedHtml(k);return D||(n(S),null)}function a(k){let S=o.getInstance(k);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let D=Io(S).model;if(D){let B=Tl(D);if(B){D.change(G=>{let V=Pl(B.valor);V?G.setAttribute("htmlSpan",V,B.range):G.removeAttribute("htmlSpan",B.range)});return}}let H=D?null:o.getSelectionElement(S),O=H?.closest?H.closest(`span.${Ae}`):null;if(O){let B=`seiProUnmark_${Date.now()}`;try{O.setAttribute("data-seipro-unmark",B)}catch{}o.transformBodyHtml(S,G=>r(G,V=>{let W=V.querySelector(`span.${Ae}[data-seipro-unmark="${B}"]`);W&&kt(W)}));return}let $=u(S,"Selecione um texto para adicionar a marca de sigilo.");$!==null&&o.withEdit(S,()=>o.insertHtml(S,`<span class="${Ae}">${$}</span>`))}function c(k){let S=o.getInstance(k);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let D=u(S,"Selecione um texto para tarjar.");D!==null&&(o.withEdit(S,()=>o.insertHtml(S,`<span class="${Ae}">${D}</span>`)),setTimeout(()=>b(null,"apply",!1,!1,S),0))}let s=(k,S)=>k?.querySelector(`#${S}`)??null,p=(k,...S)=>{k&&(k.replaceChildren(...S),k.removeAttribute("hidden"))},y=k=>{k&&(k.replaceChildren(),k.setAttribute("hidden",""))},v=k=>k&&typeof k.querySelector=="function"?k:null;function f(k,S){let D=v(k);if(!D)return;let H=S??o.getInstance();if(!H)return;let O=o.getBodyContainer(H),$=O?O.querySelectorAll(`p span.${Ae}`).length:0;p(s(D,"tabSigilo1_result"),$===0?Me("info",'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o bot\xE3o de marca de sigilo da barra de ferramentas.'):Me("info",`${$} ${Oe($,"marca","marcas")} de sigilo ${Oe($,"encontrada","encontradas")} no documento!`))}function d(k){let S=k??o.getInstance();S&&o.transformBodyHtml(S,D=>r(D,H=>{let O=H.querySelectorAll(`.${He}`).length;for(let $ of H.querySelectorAll(".sigiloSEI_sigilo_mark"))$.parentNode?.removeChild($);if(O>0){let $=H.ownerDocument.createElement("p");$.setAttribute("class","sigiloSEI_sigilo_mark"),$.setAttribute("contenteditable","false"),$.setAttribute("style","font-size: 6pt;color: #ccc;font-family: monospace;"),$.textContent=`#_contem_${O}_marcas_sigilo`,H.appendChild($)}}))}function b(k,S,D=!1,H=!1,O){let $=O??o.getInstance();if(!$)return;let B=v(k),G=s(B,"tabSigilo1_result"),V=s(B,"tabSigilo2_result"),W=s(B,"tabSigilo3_result"),_=Io($).model;if(S==="replace"){let C=s(B,"inputSigiloTexto"),m=D||(B?(C?.value??"").trim():""),h;if(m!==""){let P=0;H&&B&&(P=Number.parseInt(V?.querySelector(".count")?.textContent??"0",10)||0);let I=0,A=0;if(o.transformBodyHtml($,M=>r(M,T=>{for(let N of T.querySelectorAll("p")){for(let z of N.querySelectorAll(`span.${Ae}`))To(m,"igm").test(z.textContent??"")&&kt(z);xa(N,m)}I=[...T.querySelectorAll("p")].map(N=>N.textContent).join(" ").match(To(m,"igm"))?.length??0})),_&&I>0){let M=To(m,"i"),T=i($);A=I,I=0,typeof T=="string"&&r(T,L=>{for(let N of L.querySelectorAll(`p span.${Ae}`))M.test(N.textContent??"")&&I++})}if(I===0&&A>0)h=Me("aviso","Texto encontrado, mas o editor n\xE3o manteve a marca de sigilo.");else if(I>0){let M=I+P;h=Me("ok",g("span",{class:"count"},String(M)),` ${Oe(M,"marca","marcas")} ${Oe(M,"adicionada","adicionadas")} com sucesso!`)}else h=Me("info","Nenhum texto encontrado!")}else h=Me("info","Digite um texto para adicionar a marca de sigilo");B&&(p(V,h),y(W),f(B,$))}else if(S==="remove"){let C=0;o.transformBodyHtml($,h=>r(h,P=>{for(let I of P.querySelectorAll(`span.${Ae}`))kt(I),C++;for(let I of P.querySelectorAll(`span.${He}`)){let A=I.getAttribute("data-text");if(typeof A!="string"||A==="")continue;let M=ye(P.ownerDocument,`<div>${A}</div>`)[0];for(;M?.firstChild;)I.parentNode?.insertBefore(M.firstChild,I);I.parentNode?.removeChild(I),C++}}));let m=C===0?Me("info","Nenhuma marca encontrada!"):Me("ok",`${C} ${Oe(C,"marca","marcas")} ${Oe(C,"removida","removidas")} com sucesso!`);B&&(p(W,m),y(V),f(B,$)),d($)}else if(S==="apply"){_l($);let C=0,m=0;if(o.transformBodyHtml($,h=>r(h,P=>{m=P.querySelectorAll(`span.${He}`).length;for(let I of P.querySelectorAll(`span.${Ae}`))P.contains(I)&&(I.setAttribute("data-text",I.innerHTML),I.textContent=kl.repeat(l(8,15)),I.setAttribute("class",He),C++)})),_&&C>0){let h=i($);typeof h=="string"&&r(h,P=>{C=Math.min(C,Math.max(0,P.querySelectorAll(`span.${He}`).length-m))})}C>0?p(G,Me("ok",`${C} ${Oe(C,"marca","marcas")} ${Oe(C,"tarjada","tarjadas")} com sucesso!`,Ml(),`${Oe(C,"Esta marca tarjada poder\xE1 ser revertida","Estas marcas tarjadas poder\xE3o ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`)):B&&f(B,$),B&&(y(V),y(W)),d($)}else if(S==="email_cpf"){B&&y(V);let m=o.getBodyContainer($)?.textContent??"",h=va(Cl(m)),I=[...va(Sl(m)),...h];if(I.length===0){B&&p(V,Me("info","Nenhum dado pessoal (e-mail ou CPF) encontrado!"));return}for(let A of I)b(B,"replace",A,!0,$)}}function E(k){let S=k??o.getInstance();if(!S)return;let D=o.getSelectedText(S)||"",H=g("input",{type:"text",id:"inputSigiloTexto",value:D,placeholder:"Texto a marcar",autocomplete:"off",spellcheck:"false"}),O=(h,P,I,A=!0)=>g("button",{type:"button",id:h,class:A?"spro-botao primario":"spro-botao",onclick:I},P),$=h=>g("div",{id:h,class:"spro-nota",hidden:""}),B=g("div",{id:"dialogSigiloPro",class:"spro-form"}),G=h=>()=>b(B,h,!1,!1,S),V=re(ce("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),j("Localizar texto e adicionar marca de sigilo",{para:"inputSigiloTexto",dica:"Cada ocorr\xEAncia do texto, no documento inteiro, recebe a marca de sigilo."},g("div",{class:"spro-linha"},H,O("btnSigiloReplace","Adicionar",G("replace")))),j("Localizar dados pessoais",{dica:"Procura e-mails e CPFs em todo o documento e adiciona a marca de sigilo a cada um."},g("div",{},O("btnSigiloEmailCpf","Localizar dados pessoais",G("email_cpf"),!1))),$("tabSigilo2_result")),W=re(ce("A tarja cobre com blocos pretos todo o texto que est\xE1 com marca de sigilo."),j("Aplicar tarja de sigilo no documento",{},g("div",{},O("btnSigiloApply","Aplicar tarja",G("apply")))),$("tabSigilo1_result")),_=re(ce("Tira as marcas de sigilo e devolve o texto original das tarjas."),j("Remover todas as marcas de sigilo do documento",{},g("div",{},O("btnSigiloRemove","Remover marcas",G("remove")))),$("tabSigilo3_result"),g("div",{id:"tabSigilo3_info",class:"spro-nota"},Me("aviso","Marcas de sigilo j\xE1 tarjadas n\xE3o poder\xE3o ser revertidas ap\xF3s salvar e abandonar este editor de documentos."))),C=re(ce("Acesse o guia r\xE1pido sobre como ",g("a",{href:wl,target:"_blank",rel:"noopener noreferrer",class:"linkDialog"},"adicionar marca de sigilo e tarjas pretas de confidencialidade"),".")),m=we("sigilo",[["localizar","1. Localizar texto e dados pessoais"],["tarjar","2. Tarjar marcas de sigilo"],["remover","Remover marcas"],["guia","Guia r\xE1pido"]],{localizar:V,tarjar:W,remover:_,guia:C});B.append(g("div",{id:"sigiloTabs"},m.barra,g("div",{},...m.paineis))),te(e.doc,{titulo:"Gerenciar marcas de sigilo do documento",largura:720,conteudo:B}),m.selecionar("localizar"),f(B,S)}function x(k){let S=o.getInstance(k);S&&E(S)}function w(){}return{getMarkSigilo:a,getTarjaSigilo:c,getBoxSigilo:x,getDialogSigilo:w,openDialogSigilo:E,actionsMarkSigilo:b,registrarSaidaSigiloCK4Pro:wt,registrarSaidaSigiloCK5Pro:At,rodapeSigiloMark:d,htmlTabSigiloResult:f}},iniciar(e){if(e.adaptador.versao===5)At(e.adaptador.getInstance());else for(let o of e.adaptador.getAllInstances())wt(o)}};var ka=["seiSlim","seiSlim_parent","seiSlim_view"],_o="seiSlim_editor";function wa(e,o){for(let t of e.doc.querySelectorAll(".getNewStyleButton"))t.classList.toggle("cke_button_on",o),t.classList.toggle("cke_button_off",!o)}function Aa(e,o){if(o){for(let t of e.doc.head.querySelectorAll('link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]'))t.remove();e.win.insertFontIcon?.("head"),e.doc.body.classList.add(...ka),(e.win.localStorage?.getItem("darkModePro")||e.doc.documentElement.getAttribute("data-spro-tema")==="escuro")&&e.doc.body.classList.add("dark-mode")}else e.doc.body.classList.remove(...ka),e.win.localStorage?.getItem("seiSlim")||e.doc.body.classList.remove("dark-mode")}var Ca={id:"style-editor",iniciar(e){e.win.addEventListener("storage",o=>{let t=o;if(t.key!==_o)return;let n=!!t.newValue;wa(e,n),Aa(e,n)})},globais(e){function o(t){t==="set"?e.win.localStorage.setItem(_o,"true"):e.win.localStorage.removeItem(_o),Aa(e,t==="set")}return{getBoxStyleEditor(t){let n=!e.win.localStorage.getItem(_o);wa(e,n),o(n?"set":"remove")},updateStyleEditor:o}}};var Ll="seipro-bookmark",Sa="bookmark-",Rl=e=>e.replace(/^\./,""),Pa={id:"sumario",globais(e){let o=e.adaptador,t=a=>Y(e.doc,a);function n(a){let c=new Set;for(let s of o.findInBody(a,"p")){let p=(s.getAttribute("class")??"").trim().split(/\s+/)[0];p&&c.add(p)}return[...c]}function r(a,c,s){let p=a.map(y=>g("option",{value:`.${y}`,...y===s?{selected:"selected"}:{}},y));return c?[g("option",{value:""},"(nenhum)"),...p]:p}function i(a,c,s){let p=e.doc.querySelector(`select#${c}`);p&&p.replaceChildren(...s.map(([y,v])=>g("option",{value:v},y)))}function l(a,c,s){let p=s??o.getInstance();if(!p)return!1;let y=new Set(c.map(Rl).filter(Boolean));if(!y.size)return!1;if(o.somenteLeitura(p))return o.recusarEscrita(),!1;let v=o.findInBody(p,"p").filter(b=>(b.textContent??"").trim()!==""&&[...b.classList].some(E=>y.has(E)));if(!v.length)return t("Nenhum par\xE1grafo do documento tem os estilos escolhidos."),!1;let f='<p class="Texto_Alinhado_Esquerda"><strong>SUM\xC1RIO</strong></p>',d=0;return o.withEdit(p,()=>{for(let E of v){let x=Co(E,Sa,o.versao===5)??`${Sa}${Le(16)}`;Ao(e,p,E,x,Ll)&&(f+=`<p class="Texto_Alinhado_Esquerda"><a href="#${ne(x)}">${ne((E.textContent??"").trim())}</a></p>`,d+=1)}if(!d)return;let b=o.versao===5?o.getSelectionParagraph(p):null;b?o.insertHtmlBefore(p,b,f):o.insertHtml(p,f)}),d?!0:(t("N\xE3o foi poss\xEDvel criar o sum\xE1rio: nenhum t\xEDtulo aceitou a \xE2ncora."),!1)}function u(a,c){let s=c??o.getInstance();if(!s)return;let p=n(s);if(!p.length){t("O documento n\xE3o tem par\xE1grafos com estilo para montar o sum\xE1rio.");return}let y=(E,x,w)=>g("select",{id:E},...r(p,x,w)),v=y("listStyle1",!1,"Item_Nivel1"),f=y("listStyle2",!0,"Item_Nivel2"),d=y("listStyle3",!0,"Item_Nivel3"),b=te(e.doc,{titulo:"Inserir sum\xE1rio",conteudo:Be(Ce("Estilo do T\xEDtulo 1",v,{dica:"Obrigat\xF3rio. Cada par\xE1grafo com este estilo vira um item do sum\xE1rio."}),Ce("Estilo do T\xEDtulo 2",f,{opcional:!0}),Ce("Estilo do T\xEDtulo 3",d,{opcional:!0}),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let E=[v.value,f.value,d.value].filter(x=>x!=="");if(!E.length){t("Escolha o estilo do T\xEDtulo 1.");return}l(null,[...new Set(E)],s)&&b.fechar()}},"Inserir")))});v.focus({preventScroll:!0})}return{getSumarioDocumento(a){let c=o.getInstance(a);c&&u(null,c)},getListStylesDocumento(a,c){let s=c??o.getInstance();return s?r(n(s),!1):[]},updateSelectDialog:(a,c)=>i(null,a,c),getDialogSumarioDocumento:a=>u(null,a),getDialogSumarioDocumento_:()=>u(null),insertSumarioDocumento:(a,c)=>l(null,a,c)}}};var eo={color1:{light:"#dddddd",dark:"#646464"},color2:{light:"#e2daf1",dark:"#7b54c0"},color3:{light:"#eed7e9",dark:"#b1489c"},color4:{light:"#f2d7dc",dark:"#c2495e"},color5:{light:"#ecdacf",dark:"#a85723"},color6:{light:"#dfdfc8",dark:"#6e6b06"},color7:{light:"#d1e2cc",dark:"#2f7c16"},color8:{light:"#c9e4d7",dark:"#0a824a"},color9:{light:"#cae2e6",dark:"#0e7a8b"},color10:{light:"#d4def0",dark:"#3b68b9"}};function Ct(e,o=80){return{tableStyle1:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle2:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light};`,tr:["",`background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle3:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle4:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle5:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:"border: none;",tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle6:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:`background-color: ${e.light}; border-left: none; border-top: none; border-bottom: none; border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle7:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle8:{table:`border-collapse:collapse; border-bottom: 1px solid ${e.dark}; border-left: none; border-right: none; border-top: none;margin-left: auto;margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:`border-left: 1px solid ${e.dark};`,tdPrimeira:"border-right: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle9:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle10:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle11:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important`,tr:"border: none;",tdCabecalho:`background-color: ${e.dark};`,td:`background-color: ${e.light}; border-bottom: 1px solid #fff; border-right: 1px solid #fff`,tdPrimeira:`color: #fff;background-color: ${e.dark}; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important;`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle12:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light}; border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle13:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto ;width:${o}%; border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle14:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle15:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border-left: none; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:`border-bottom: 1px solid ${e.dark};`,tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle16:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle17:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto;width:${o}%;`,trCabecalho:"color: #fff;",tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle18:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 3px solid #fff !important`,tr:[`border: none; background-color: ${e.light};`,`color: #fff; border: none; background-color: ${e.dark};`],tdCabecalho:`background-color: ${e.dark};`,td:"border:none;",tdPrimeira:"border: none; border-right: 3px solid #fff",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle19:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle20:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle21:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0}}}function Mo(e){let o={};for(let t of e.split(";")){let n=t.indexOf(":");if(n<=0)continue;let r=t.slice(0,n).trim(),i=t.slice(n+1).trim();r&&i&&(o[r]=i)}return o}function Dl(e,o,t){let n=[];for(let r=0;r<o;r+=1){let i=r===0,l=i?e.trCabecalho:Array.isArray(e.tr)?r%2===0?e.tr[1]:e.tr[0]:e.tr,u=Array.from({length:t},(a,c)=>({td:i?e.tdCabecalho:c===0?e.tdPrimeira:e.td,p:i?e.pCabecalho:e.p}));n.push({tr:l,celulas:u})}return{linhas:n}}var St=e=>Array.from(e.children).filter(o=>o.tagName==="TD"||o.tagName==="TH"),Nl=e=>Array.from(e.querySelectorAll("tr")).filter(o=>o.closest("table")===e);function Ta(e,o,t,n,r){let i=e.adaptador,l=Nl(t),u=Dl(n,l.length,Math.max(0,...l.map(a=>St(a).length)));if(i.versao===5){let a=o,c=a.plugins?.has("GeneralHtmlSupport")?a.plugins.get("GeneralHtmlSupport"):null,s=Ie(a,t.closest("figure")??t);if(!c||!s)return Y(e.doc,"N\xE3o foi poss\xEDvel aplicar o estilo: a tabela n\xE3o foi reconhecida pelo editor."),!1;if(Je(e,s))return i.recusarEscrita(),!1;let p=(y,v,f)=>{let d=Object.keys(Mo(v.getAttribute("style")??""));d.length&&f&&typeof c.removeModelHtmlStyles=="function"&&c.removeModelHtmlStyles(y,d,f)};return i.withEdit(o,()=>{p("table",t,s),c.setModelHtmlStyles("table",Mo(n.table),s),l.forEach((y,v)=>{let f=u.linhas[v];if(!f)return;let d=Ie(a,y);p("tr",y,d),d&&c.setModelHtmlStyles("tr",Mo(f.tr),d),St(y).forEach((b,E)=>{let x=Ie(a,b);if(x){p("td",b,x),c.setModelHtmlStyles("td",Mo(f.celulas[E]?.td??""),x);for(let w of x.getChildren())w.name==="paragraph"&&a.model.change(k=>k.setAttribute("estilo",f.celulas[E]?.p,w))}})}),n.cabecalho&&a.model.change(y=>y.setAttribute("headingRows",1,s))}),!0}return i.somenteLeitura(o)?(i.recusarEscrita(),!1):(i.withEdit(o,()=>{let a=t.ownerDocument;if(t.setAttribute("style",n.table),l.forEach((c,s)=>{let p=u.linhas[s];p&&(c.setAttribute("style",p.tr),St(c).forEach((y,v)=>{y.setAttribute("style",p.celulas[v]?.td??"");let f=p.celulas[v]?.p??"",d=Array.from(y.querySelectorAll("p")).filter(b=>b.closest("td, th")===y);if(d.length)for(let b of d)b.setAttribute("class",f);else{let b=a.createElement("p");b.setAttribute("class",f),b.append(...Array.from(y.childNodes)),y.append(b)}}))}),n.cabecalho&&l[0]&&!t.querySelector("thead")){let c=a.createElement("thead");c.append(l[0]),t.prepend(c)}r?.aoFinalCk4?.(t)}),!0)}var Ia="color1",ql="Clique na tabela que deseja aplicar o estilo!",Pt="dark-mode-color-";function $l(e){let o=Number.parseInt(e.slice(1,7),16);return Math.round(((o>>16&255)*299+(o>>8&255)*587+(o&255)*114)/1e3)}function Ol(e){for(let o of e.querySelectorAll("tr, td")){let t=/background-color:\s*(#[0-9a-fA-F]{6})\b/.exec(o.getAttribute("style")??"")?.[1];t&&(o.classList.remove(`${Pt}black`,`${Pt}white`),o.classList.add(`${Pt}${$l(t)>125?"black":"white"}`))}}var _a={id:"table-styles",globais(e){let o=e.adaptador,t=a=>o.getSelectionElement(a)?.closest("table")??null;function n(a,c){let s=a.querySelector("#addEstiloTabela");s&&c&&/^color\d+$/.test(c)&&(s.className=`spro-opcoes grade ${c}`)}function r(a,c,s,p=!0,y){let v=s??o.getInstance();if(!v||!c)return;let[f,d,b]=c,E=eo[d],x=Number(b),w=E&&Number.isFinite(x)?Ct(E,x)[f]:void 0,k=y?.isConnected?y:y?null:t(v);if(w){if(!k){Y(e.doc,"A tabela n\xE3o est\xE1 mais no documento.");return}Ta(e,v,k,{...w,cabecalho:p},{aoFinalCk4:Ol})}}function i(){let a=Object.keys(eo),c=Object.keys(Ct(eo[Ia])),s=g("div",{id:"selectColorTabela",class:"spro-opcoes",role:"radiogroup","aria-label":"Cor da tabela"},...a.map((v,f)=>g("label",{class:"spro-opcao",for:`colorStyle${f+1}`,title:`Varia\xE7\xE3o ${f+1}`},g("input",{type:"radio",name:"colorStyle","data-colorid":v,id:`colorStyle${f+1}`,value:`colorStyle${f+1}`,...f===0?{checked:"checked"}:{}}),g("span",{class:"spro-amostra"},g("span",{style:`background-color: ${eo[v]?.light}`}),g("span",{style:`background-color: ${eo[v]?.dark}`}))))),p=g("div",{id:"addEstiloTabela",class:`spro-opcoes grade ${Ia}`,role:"radiogroup","aria-label":"Estilo da tabela"},...c.map((v,f)=>{let d=f+1;return g("label",{class:"spro-opcao",for:`tableStyle${d}`,title:`Estilo ${d}`},g("input",{type:"radio",name:"tableStyle",id:`tableStyle${d}`,value:`tableStyle${d}`,...f===0?{checked:"checked"}:{}}),g("a",{class:"iconSelectStyleTable",style:`background-position-y: -${d*43}px`}))})),y=g("input",{type:"number",id:"addEstiloTableWidth",max:"100",step:"5",min:"5"});return re(j("Cor",{},s),j("Estilo",{},p),le("duas",j("Largura da tabela",{para:"addEstiloTableWidth"},to(y,"%")),j("Cabe\xE7alho",{},ge({id:"addEstiloTableHeader",checked:"checked"},"Primeira linha como cabe\xE7alho"))))}function l(a){try{let c=p=>Number.parseFloat(p?e.win.getComputedStyle(p).width:""),s=Math.round(100*c(a)/c(a?.parentElement??null));return Number.isFinite(s)?Math.min(100,Math.max(5,s)):80}catch{return 80}}function u(a,c){let s=c??o.getInstance();if(!s)return;let p=t(s),y=i(),v=y.querySelector("#addEstiloTableWidth");v&&(v.value=String(l(p)));for(let d of y.querySelectorAll('input[name="colorStyle"]'))d.addEventListener("change",()=>n(y,d.getAttribute("data-colorid")));let f=te(e.doc,{titulo:"Inserir estilo \xE0 tabela",largura:660,conteudo:g("div",{class:"spro-form"},y,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let d=y.querySelector('input[name="tableStyle"]:checked')?.value,b=y.querySelector('input[name="colorStyle"]:checked')?.getAttribute("data-colorid"),E=y.querySelector("#addEstiloTableWidth")?.value,x=y.querySelector("#addEstiloTableHeader:checked")!==null;!d||!b||!E||(r(null,[d,b,E],s,x,p),f.fechar())}},"Aplicar")))})}return{getSyleSelectedTable(a){let c=o.getInstance(a);c&&(t(c)?u(null,c):Y(e.doc,ql))},changeColorTable(a){n(e.doc,a?.getAttribute("data-colorid")??null)},getDialogSyleTable(){},buildHtmlSyleTable:i,openDialogSyleTable:a=>u(null,a),getSyleTable(a){let c=o.getInstance(a);c&&o.withEdit(c,()=>{})},setSyleTable:(a,c)=>r(null,a,c)}}};var Ma=/^[0-9A-Za-z-]+$/,Hl="O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es!",zl=/^https?:\/\/tinyurl\.com\/[0-9A-Za-z-]+$/,La={id:"tiny-url",globais(e){let o=l=>Y(e.doc,l),t=l=>(e.fetch??e.win.fetch.bind(e.win))(l);async function n(l,u,a,c){let s=new URLSearchParams({url:l});u!==""&&s.set("alias",u);let p;try{p=await t(`https://tinyurl.com/api-create.php?${s}`)}catch{return o("Erro: n\xE3o foi poss\xEDvel gerar o link curto"),!1}if(p.status===400)return o("Erro: Nenhuma link gerado"),!1;if(p.status===422)return o("Erro: O nome personalizado j\xE1 existe. Insira outro."),!1;let y=(await p.text()).trim();if(p.status!==200||!zl.test(y))return o("Erro: Nenhuma link gerado"),!1;if(a==="setinput")return e.win.setInputTinyUrl?.(y),!0;let v=c??e.adaptador.getInstance();if(!v)return!1;let f=`<a href="${ne(y)}" class="ancoraSei" target="_blank">${ne(y)}</a>`;return e.adaptador.withEdit(v,()=>e.adaptador.insertHtml(v,f)),!0}function r(l){let u=e.adaptador.getInstance(l);if(!u)return;let a=g("input",{type:"text",id:"urlTiny",placeholder:"https://exemplo.gov.br/endereco-muito-longo",autocomplete:"off"}),c=g("input",{type:"text",id:"aliasTiny",placeholder:"ex.: relatorio-2026",autocomplete:"off"}),s=g("p",{id:"tinyResult",class:"spro-dica"}),p=String(e.win.getSelection?.()??"").trim();p!==""&&ve(p)&&(a.value=p),c.addEventListener("input",()=>{s.replaceChildren();let v=c.value;v!==""&&(Ma.test(v)?s.append(`Resultado: https://tinyurl.com/${v}`):s.append(g("span",{class:"spro-erro"},"O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es.")))});let y=te(e.doc,{titulo:"Gerar link curto do TinyURL",conteudo:Be(Ce("Link que deseja encurtar",a),Ce("Nome personalizado",c,{opcional:!0,dica:"Letras, n\xFAmeros e travess\xF5es, com 5 caracteres ou mais."}),s,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:async()=>{let v=a.value.trim(),f=c.value.trim();if(v===""||!ve(v))return o("Digite um link v\xE1lido!");if(f!==""&&!Ma.test(f))return o(Hl);if(f!==""&&f.length<5)return o("O nome personalizado deve ter mais de 4 (quatro) caracteres");await n(v,f,"insert",u)&&y.fechar()}},"Inserir")))})}return{getTinyUrl:r,ajaxTinyUrl:(l,u,a)=>n(l,u,a)}}};var Tt=[Fr,oa,ha,cr,sr,Gt,qr,Ca,ca,Nr,La,yn,xr,Ln,_a,Pa,kr,vn,pr,cn,ra,pa,ea,aa,Sn,Ar,gn,Ea,$n,ba,pn,rt,On,hr,Yt,Mr,gr];function Ra(e,o,t){let n=e,r=[],i=[];for(let l of o){let u=!0;try{for(let[a,c]of Object.entries(l.globais(t))){if(n[a]!==void 0){u=!1,i.push({id:l.id,erro:new Error(`global ja definido: ${a}`)});continue}n[a]=c}}catch(a){u=!1,i.push({id:l.id,erro:a})}u&&r.push(l.id);try{n.SeiProEditorAdapter?.registerFeature?.({id:l.id})}catch{}}return{instalados:r,falhas:i}}function Da(e,o){let t=[];for(let n of e)try{n.iniciar?.(o)}catch(r){t.push({id:n.id,erro:r})}return t}var Na=`/*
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
`;var qa=`/*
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
`;Fo(`${Na}
${qa}`);var jl=0,It=new Map;function Ql(e){return e?Array.isArray(e)?e:Object.entries(e).map(([o,t])=>({text:o,click:()=>t.call(null)})):[]}function Ul(e){for(let o of[...e.querySelectorAll("script")])o.remove();for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes])/^on/i.test(t.name)&&o.removeAttribute(t.name)}function _t(e){Ue(e);for(let o of e.querySelectorAll("input.spro-intervalo"))o.getAttribute("data-spro-ligado")||(o.setAttribute("data-spro-ligado","1"),o.addEventListener("input",()=>Ue(o.parentElement??e)));for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))if(!o.getAttribute("data-spro-ligado")){o.setAttribute("data-spro-ligado","1");for(let t of["input","change"])o.addEventListener(t,()=>Ue(o.parentElement??e))}for(let o of e.querySelectorAll("[data-spro-abas]")){if(o.getAttribute("data-spro-ligado"))continue;o.setAttribute("data-spro-ligado","1");let t=[...o.querySelectorAll("[role='tab'][data-aba]")],n=[...o.querySelectorAll("[data-painel]")],r=l=>{for(let u of t){let a=u.getAttribute("data-aba")===l;u.setAttribute("aria-selected",String(a)),u.setAttribute("tabindex",a?"0":"-1")}for(let u of n)u.getAttribute("data-painel")===l?u.removeAttribute("hidden"):u.setAttribute("hidden","")};t.forEach((l,u)=>{l.addEventListener("click",()=>r(l.getAttribute("data-aba")??"")),l.addEventListener("keydown",a=>{let c=a.key,s=c==="ArrowRight"?1:c==="ArrowLeft"?-1:0,p=t[(u+s+t.length)%t.length];!s||!p||(a.preventDefault(),r(p.getAttribute("data-aba")??""),p.focus())})});let i=t.find(l=>l.getAttribute("aria-selected")==="true")??t[0];i&&r(i.getAttribute("data-aba")??"")}}function $a(e,o,t){let n=t.id??`seiProDialog_${++jl}`;It.get(n)?.fechar();let r=g("div",{id:n,class:"spro-form spro-legado"}),i=new e.DOMParser().parseFromString(`<!doctype html><html><body>${t.html??""}</body></html>`,"text/html");Ul(i.body),r.append(...[...i.body.childNodes].map(v=>o.importNode(v,!0)));let l=e.jQuery??e.$,u=l?l(r):r,a=()=>y.fechar();u.dialog=v=>((v==="close"||v==="destroy")&&a(),u);let c=Ql(t.buttons),s=c.length?g("div",{class:"spro-dialogo-rodape"},...c.map(v=>g("button",{type:"button",class:v.primary?"spro-botao primario":"spro-botao",onclick:()=>v.click?.call(r,u)},v.text??""))):null,p=typeof t.width=="number"?t.width:void 0,y=te(o,{titulo:t.title??"",...p?{largura:p}:{},conteudo:g("div",{},r,s),aoFechar:()=>{It.delete(n),t.onClose?.()}});return It.set(n,y),_t(r),t.onOpen?.(u),u}var Oa="__seiProEditorTs",Mt=window;if(!Mt[Oa]){Mt[Oa]=!0,Mt.SeiProUi={abrirHtml:t=>$a(window,document,t),ligar:_t};let e=$t(window);e.aoRecusarEscrita(()=>Y(document,"Esta se\xE7\xE3o do documento \xE9 somente leitura."));let o={adaptador:e,doc:document,win:window,base:document.currentScript?.getAttribute(Ot)??"",checkOpcao:t=>jt(t),verifyOpcao:t=>Qt(t)};for(let t of Ra(window,Tt,o).falhas)console.warn(`[SEIPro] recurso ${t.id} nao instalado:`,t.erro);e.waitReady(2e4).then(()=>{for(let t of Da(Tt,o))console.warn(`[SEIPro] recurso ${t.id} falhou ao iniciar:`,t.erro)}).catch(t=>console.warn("[SEIPro] editor nao detectado:",t))}})();
