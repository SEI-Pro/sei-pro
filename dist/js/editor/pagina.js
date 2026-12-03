/* GERADO por editor/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function ye(e,o){let t=e.defaultView?.DOMParser??globalThis.DOMParser,n=new t().parseFromString(`<!doctype html><html><body>${o}</body></html>`,"text/html");return Array.from(n.body.childNodes).map(r=>e.importNode(r,!0))}function po(e,o){if(!e||typeof o!="function")return;let t=e,n=t.__seiProCtxBuilders;if(!n){let r=[];n=t.__seiProCtxBuilders=r,e.addEventListener("contextmenu",i=>{let l=i;if(l.shiftKey)return;let u=[];for(let a of r)try{u=u.concat(a(l.target)||[])}catch{}u.length&&(l.preventDefault(),Ha(e.ownerDocument,u,l.clientX,l.clientY))})}n.includes(o)||n.push(o)}function Ha(e,o,t,n){e.getElementById("seiProCtxMenu")?.remove();let r=e.createElement("div");r.id="seiProCtxMenu",r.style.cssText="position:fixed;z-index:2147483647;background:#fff;border:1px solid #ccc;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:4px;padding:4px 0;min-width:160px;font:13px sans-serif;",r.style.left=`${t}px`,r.style.top=`${n}px`;for(let l of o){let u=e.createElement("div");u.textContent=l.label,u.style.cssText="padding:6px 14px;cursor:pointer;white-space:nowrap;",u.addEventListener("mouseenter",()=>{u.style.background="#eef"}),u.addEventListener("mouseleave",()=>{u.style.background=""}),u.addEventListener("click",()=>{r.remove(),l.action()}),r.append(u)}r.addEventListener("mousedown",l=>l.preventDefault()),e.body.append(r);let i=l=>{r.contains(l.target)||(r.remove(),e.removeEventListener("mousedown",i))};setTimeout(()=>e.addEventListener("mousedown",i),0)}function Dt(e,o,t){if(typeof t!="function")return;let n=e.__seiProCtx;if(!n){let r={acoes:{},construtores:[]};n=e.__seiProCtx=r;try{e.addMenuGroup("seiProGroup",5)}catch{}e.contextMenu.addListener(i=>{let l=i?.$??null,u=null;for(let a of r.construtores){let d=[];try{d=a(l)||[]}catch{d=[]}for(let s of d){let m=`seiPro_${String(s.label).replace(/[^A-Za-z0-9]/g,"_")}`;r.acoes[m]=s.action,e.getCommand(m)||e.addCommand(m,{exec:()=>(r.acoes[m]?.(),!0)}),e.getMenuItem(m)||e.addMenuItem(m,{label:s.label,command:m,group:"seiProGroup"}),u=u??{},u[m]=o}}return u})}n.construtores.includes(t)||n.construtores.push(t)}var he=e=>e;function Nt(e,o={}){let t=()=>e.CKEDITOR,n=a=>!!a?.name&&t()?.instances[a.name]===a,r=a=>n(a)&&!a.readOnly,i=a=>he(a).document?.getBody()?.$??null,l=(a,d)=>{if(!a)return;let s=he(a);if(s.readOnly){o.fn?.();return}d(s)},u={versao:4,getInstance(a){let d=t();if(!d?.instances)return null;if(n(d.currentInstance))return d.currentInstance;let s=a?.closest?.("div.cke"),m=s?d.instances[s.id.replace("cke_","")]:void 0;if(r(m))return m;if(r(e.oEditor))return e.oEditor;let y=Object.values(d.instances);return y.find(v=>r(v))??y[0]??null},getAllInstances:()=>Object.values(t()?.instances??{}),focus:a=>he(a).focus(),saveSnapshot:a=>he(a).fire("saveSnapshot"),withEdit(a,d){let s=he(a);s.focus(),s.fire("saveSnapshot"),s.fire("lockSnapshot",{dontUpdate:!0});try{d()}finally{s.fire("unlockSnapshot"),s.fire("saveSnapshot")}},insertHtml:(a,d)=>l(a,s=>s.insertHtml(d)),insertText:(a,d)=>l(a,s=>s.insertText(d)),getSelectionElement:a=>he(a).getSelection()?.getStartElement()?.$??null,getSelectionParagraph(a){return u.getSelectionElement(a)?.closest("p")??null},insertHtmlBefore(a,d,s){l(a,()=>d.before(...ye(d.ownerDocument,s)))},reordenarLinhas(a,d){u.withEdit(a,()=>{for(let s of d)s.parentElement?.appendChild(s)})},duplicarTabela(a,d,s){u.withEdit(a,()=>d.after(...ye(d.ownerDocument,s),d.cloneNode(!0)))},getToolbarContainer:a=>he(a).container?.$.querySelector("span.cke_toolbox")??null,getBodyContainer:a=>i(a),findInBody(a,d){let s=i(a);return s?Array.from(s.querySelectorAll(d)):[]},appendToBody(a,d){l(a,s=>{let m=i(s);m&&m.append(...ye(m.ownerDocument,d))})},transformBodyHtml(a,d){l(a,s=>{let m=i(s);if(!m)return;let y=m.innerHTML,v=d(y);typeof v=="string"&&v!==y&&m.replaceChildren(...ye(m.ownerDocument,v))})},execCommand:(a,d,s)=>he(a).execCommand(d,s),applyStyle(a,d){let s=t()?.style;s&&he(a).applyStyle(new s(d))},getData:a=>he(a).getData(),setData:(a,d)=>l(a,s=>s.setData(d)),insertElement(a,d){l(a,s=>{let m=t()?.dom?.element.createFromHtml;m&&s.insertElement?s.insertElement(m(d,s.document)):s.insertHtml(d)})},saveSelection:a=>he(a).getSelection()?.createBookmarks(!0)??null,restoreSelection(a,d){let s=he(a).getSelection();s&&d&&s.selectBookmarks(d)},getSelectedText:a=>he(a).getSelection()?.getSelectedText()??"",getSelectedHtml(a){return he(a).getSelectedHtml?.()?.getHtml?.()??""},on:(a,d,s)=>he(a).on(d,s),off:(a,d,s)=>he(a).removeListener(d,s),fire:(a,d,s)=>he(a).fire(d,s),addContextMenu(a,d){let s=he(a),m=t();if(m&&s.contextMenu&&typeof s.addMenuItem=="function"){Dt(s,m.TRISTATE_OFF,d);return}po(i(a),d)},waitReady(a){return new Promise((d,s)=>{let m=Date.now(),y=()=>{let v=Object.values(t()?.instances??{}).find(b=>b.status==="ready");if(v)return d(v);if(Date.now()-m>a)return s(new Error("Timeout aguardando CKEditor 4"));setTimeout(y,100)};y()})},somenteLeitura:a=>!!he(a).readOnly,aoRecusarEscrita(a){o.fn=a},recusarEscrita(){o.fn?.()}};return u}var pe=e=>e,za={strike:"strikethrough",strikethrough:"strikethrough"},Ba={strong:"bold",b:"bold",em:"italic",i:"italic",u:"underline",s:"strikethrough",strike:"strikethrough"},Fa=0;function qt(e,o={}){let t=e.document,n=b=>Array.from(b.model.document.roots??[]).filter(c=>c.isAttached()&&c.rootName!=="$graveyard"),r=b=>e.INFRA_EDITOR_CONFIG?.rootsAttributes?.[b],i=(b,c)=>{let f=b.editing.view.document.getRoot(c);return f?b.editing.view.domConverter.mapViewToDom(f):null},l=b=>{for(let k of n(b))if(r(k.rootName)?.principal){let x=i(b,k.rootName);if(x)return x}let c=t.querySelector('.ck-editor__editable_inline[aria-label="Corpo do Texto"]');return c||Array.from(t.querySelectorAll(".ck-editor__editable_inline")).reduce((k,x)=>x.childElementCount>(k?k.childElementCount:-1)?x:k,null)},u=b=>{let c=l(b);return c&&n(b).find(f=>i(b,f.rootName)===c)||null},a=b=>b.model.document.selection.getFirstPosition()?.root.rootName??null,d=b=>!!b&&!!r(b)?.somenteLeitura,s=(b,c)=>b.data.toModel(b.data.processor.toView(c)),m=(b,c,f)=>{for(let k=c;k;k=k.parentElement){let x=b.editing.view.domConverter.mapDomToView(k),w=x?b.editing.mapper.toModelElement(x):null;if(w?.name===f)return w}return null},y=(b,c)=>{let f=pe(b);if(d(a(f)))return o.fn?.();f.model.change(()=>f.model.insertContent(s(f,c),f.model.document.selection))},v={versao:5,getInstance(){let b=t.querySelector(".ck-editor__editable_inline")?.ckeditorInstance;return b&&b.state==="ready"?b:null},getAllInstances(){let b=v.getInstance();return b?[b]:[]},focus:b=>pe(b).focus(),saveSnapshot(){},withEdit(b,c){let f=pe(b);f.focus(),f.model.change(()=>c())},insertHtml:y,insertText(b,c){let f=pe(b);if(d(a(f)))return o.fn?.();f.model.change(k=>f.model.insertContent(k.createText(c)))},getSelectionElement(){let b=e.getSelection?.(),c=b&&b.rangeCount>0?b.anchorNode:null;return c?c.nodeType===1?c:c.parentElement:null},getSelectionParagraph:b=>v.getSelectionElement(b)?.closest("p")??null,insertHtmlBefore(b,c,f){let k=pe(b),x=k.editing.view.domConverter.mapDomToView(c),w=x?k.editing.mapper.toModelElement(x):null;if(w){if(d(w.root?.rootName))return o.fn?.();k.model.change(E=>k.model.insertContent(s(k,f),E.createPositionBefore(w)));return}y(b,f)},reordenarLinhas(b,c){let f=pe(b),k=c[0]?m(f,c[0],"table"):null,x=c.map(w=>m(f,w,"tableRow"));if(!(!k||x.some(w=>!w))){if(d(k.root?.rootName))return o.fn?.();f.model.change(w=>{for(let E of x)w.move(w.createRangeOn(E),w.createPositionAt(k,"end"))})}},duplicarTabela(b,c,f){let k=pe(b),x=m(k,c,"table");if(x){if(d(x.root?.rootName))return o.fn?.();k.model.change(w=>{w.insert(w.cloneElement(x),w.createPositionAfter(x)),k.model.insertContent(s(k,f),w.createPositionAfter(x))})}},getToolbarContainer(b){let c=pe(b).ui?.view?.toolbar?.element;return c?c.querySelector(".ck-toolbar__items")??c:null},getBodyContainer:b=>l(pe(b)),findInBody(b,c){let f=l(pe(b));return f?Array.from(f.querySelectorAll(c)):[]},appendToBody(b,c){let f=pe(b),k=u(f);if(!k)return y(b,c);if(d(k.rootName))return o.fn?.();f.model.change(x=>f.model.insertContent(s(f,c),x.createPositionAt(k,"end")))},transformBodyHtml(b,c){let f=pe(b),k=u(f);if(!k)return;let x=f.data.get({rootName:k.rootName,seiProInterno:!0}),w=c(x);if(typeof w!="string"||w===x)return;let E=f.model.document.selection.getFirstRange(),S=E&&E.start.root.rootName===E.end.root.rootName?{raiz:E.start.root,ps:[...E.start.path],pe:[...E.end.path]}:null,D=f.model.document.selection.isBackward;f.data.set({[k.rootName]:w}),S&&f.model.change(H=>{let O,$;try{O=f.model.createPositionFromPath(S.raiz,S.ps),$=f.model.createPositionFromPath(S.raiz,S.pe)}catch{O=$=H.createPositionAt(S.raiz,"end")}H.setSelection(H.createRange(O,$),{backward:D})})},execCommand(b,c,f){pe(b).execute(za[c]??c,f!==void 0?{value:f}:void 0)},applyStyle(b,c){let f=Ba[c.element.toLowerCase()];f&&pe(b).execute(f)},getData(b){let c=pe(b),f=u(c);return f?c.data.get({rootName:f.rootName}):c.data.get()},setData(b,c){let f=pe(b),k=u(f);k?f.data.set({[k.rootName]:c}):f.data.set(c)},insertElement:(b,c)=>v.insertHtml(b,c),saveSelection(b){let c=pe(b),f=`spro-ed:${Fa++}`;return c.model.change(k=>{let x=c.model.document.selection.getFirstRange();x&&k.addMarker(f,{range:x,usingOperation:!1})}),f},restoreSelection(b,c){let f=pe(b);if(typeof c!="string")return;let k=f.model.markers.get(c);k&&f.model.change(x=>x.setSelection(k.getRange())),f.model.change(x=>{f.model.markers.has(c)&&x.removeMarker(c)})},getSelectedText:()=>String(e.getSelection?.()??""),getSelectedHtml(){let b=e.getSelection?.();if(!b||b.rangeCount===0)return"";let c=t.createElement("div");return c.append(b.getRangeAt(0).cloneContents()),c.innerHTML},on(b,c,f){if(c==="change")return pe(b).model.document.on("change:data",f);l(pe(b))?.addEventListener(c,f)},off(b,c,f){if(c==="change")return pe(b).model.document.off("change:data",f);l(pe(b))?.removeEventListener(c,f)},fire(b,c,f){l(pe(b))?.dispatchEvent(new CustomEvent(c,{detail:f}))},addContextMenu(b,c){po(l(pe(b)),c)},waitReady(b){return new Promise((c,f)=>{let k=Date.now(),x=()=>{let w=v.getInstance();if(w)return c(w);if(Date.now()-k>b)return f(new Error("Timeout aguardando CKEditor 5"));setTimeout(x,100)};x()})},somenteLeitura:b=>d(a(pe(b))),aoRecusarEscrita(b){o.fn=b},recusarEscrita(){o.fn?.()}};return v}function Do(e){return e.document.querySelector(".ck-editor__editable")?5:e.CKEDITOR?.instances?4:0}function $t(e){let o=null,t={},n=()=>{if(o)return o;let l=Do(e);return l===5?o=qt(e,t):l===4&&(o=Nt(e,t)),o},r=()=>{let l=n();if(!l)throw new Error("Editor ainda nao detectado (nem CK4 nem CK5)");return l},i=l=>((...u)=>r()[l](...u));return{get versao(){return n()?.versao??0},getInstance:l=>n()?.getInstance(l)??null,getAllInstances:()=>n()?.getAllInstances()??[],focus:i("focus"),saveSnapshot:i("saveSnapshot"),withEdit:i("withEdit"),insertHtml:i("insertHtml"),insertText:i("insertText"),getSelectionElement:i("getSelectionElement"),getSelectionParagraph:i("getSelectionParagraph"),insertHtmlBefore:i("insertHtmlBefore"),reordenarLinhas:i("reordenarLinhas"),duplicarTabela:i("duplicarTabela"),getToolbarContainer:i("getToolbarContainer"),getBodyContainer:i("getBodyContainer"),findInBody:i("findInBody"),appendToBody:i("appendToBody"),transformBodyHtml:i("transformBodyHtml"),execCommand:i("execCommand"),applyStyle:i("applyStyle"),getData:i("getData"),setData:i("setData"),insertElement:i("insertElement"),saveSelection:i("saveSelection"),restoreSelection:i("restoreSelection"),getSelectedText:i("getSelectedText"),getSelectedHtml:i("getSelectedHtml"),on:i("on"),off:i("off"),fire:i("fire"),addContextMenu:i("addContextMenu"),somenteLeitura:i("somenteLeitura"),aoRecusarEscrita(l){t.fn=l},recusarEscrita(){t.fn?.()},waitReady(l){let u=Date.now();return new Promise((a,d)=>{let s=()=>{let m=n();if(m)return m.waitReady(Math.max(1,l-(Date.now()-u))).then(a,d);if(Date.now()-u>l)return d(new Error("Editor nao detectado (nem CK4 nem CK5)"));setTimeout(s,100)};s()})}}}var Ot="data-base";function Ht(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(r=>r?.configGeral).find(Array.isArray)?.find(r=>r?.name===o)?.value}function zt(e,o){let t=Ht(e,o);return!(t===!1||t===0||t==="")}function Bt(e,o){let t=Ht(e,o);return t===!0||t===1||t==="1"}function Ft(e=localStorage){try{return e.getItem("configBasePro")}catch{return null}}function jt(e,o=localStorage){return zt(Ft(o),e)}function Qt(e,o=localStorage){return Bt(Ft(o),e)}function mo(e){e.style.display="",e.ownerDocument.defaultView?.getComputedStyle?.(e)?.display==="none"&&(e.style.display="block")}function go(e){e.style.display="none"}var Ut=e=>(e?.nodeType===1?e:e?.parentElement??null)?.closest("p")??null;function Vt(e){let o=()=>e.adaptador.versao===5,t=(n,r)=>{let i=n.editing.view.domConverter.mapDomToView(r);return i?n.editing.mapper.toModelElement(i):null};return{selecionados(n){let r=()=>{let v=e.adaptador.getSelectionParagraph(n);return v?[v]:[]};if(o()){let v=n,c=[...v.model.document.selection.getSelectedBlocks()].map(f=>{let k=v.editing.mapper.toViewElement(f);return k?v.editing.view.domConverter.mapViewToDom(k):null}).filter(f=>!!f&&f.tagName==="P");return c.length?c:r()}let l=e.adaptador.getBodyContainer(n)?.ownerDocument?.getSelection?.();if(!l||l.rangeCount===0||!l.anchorNode)return r();let u=Ut(l.anchorNode),a=Ut(l.focusNode);if(!u&&!a||(u=u??a,a=a??u,!u||!a))return r();if(u===a)return[u];let d=u,s=a;u.compareDocumentPosition(a)&2&&(d=a,s=u);let m=[],y=d;for(let v=0;y&&v<5e3&&(y.tagName.toLowerCase()==="p"&&m.push(y),y!==s);v+=1)y=y.nextElementSibling;return m.length?m:[d]},classeDeEstilo(n,r){return o()?t(n,r)?.getAttribute("estilo")??"":r.getAttribute("class")??""},definirClasse(n,r,i){if(o()){let l=n,u=t(l,r);u&&l.model.change(a=>a.setAttribute("estilo",i,u)),e.win.SeiProGhs?.setEstilos(r,{"text-align":null},n);return}r.removeAttribute("style"),r.setAttribute("class",i)},definirTextAlign(n,r,i){if(o()){e.win.SeiProGhs?.setEstilos(r,{"text-align":i},n);return}r.removeAttribute("style"),r.style.textAlign=i}}}var ja=[{left:"Texto_Alinhado_Esquerda",center:"Texto_Centralizado",right:"Texto_Alinhado_Direita",justify:"Texto_Justificado"},{left:"Tabela_Texto_Alinhado_Esquerda",center:"Tabela_Texto_Centralizado",right:"Tabela_Texto_Alinhado_Direita",justify:"Tabela_Texto_Justificado"},{left:"Texto_Alinhado_Esquerda_Maiusc",center:"Texto_Centralizado_Maiusculas",right:"Texto_Alinhado_Direita_Maiusc",justify:"Texto_Justificado_Maiusculas"}];function Qa(e,o){let t=ja.find(n=>Object.values(n).includes(e));return t?t[o]:null}function Ua(e,o){let t=e?.closest(".cke_top")?.querySelector(".divAlignText");if(t)return t;for(let n=e?.parentElement??null;n;n=n.parentElement){let r=n.querySelector(".divAlignText");if(r)return r}return o.querySelector(".divAlignText")}var Gt={id:"align",globais(e){let o=Vt(e);return{setAlignText(t,n){let r=e.adaptador.getInstance(t);if(!r||e.adaptador.somenteLeitura(r))return;let i=o.selecionados(r);i.length&&e.adaptador.withEdit(r,()=>{for(let l of i){let u=Qa(o.classeDeEstilo(r,l),n);u?o.definirClasse(r,l,u):o.definirTextAlign(r,l,n)}})},openAlignText(t){if(!t)return;let n=Ua(t,e.doc);t.classList.contains("cke_button_on")?(t.classList.replace("cke_button_on","cke_button_off"),n&&go(n)):(t.classList.remove("cke_button_off"),t.classList.add("cke_button_on"),n&&mo(n))},closeAlignText(){for(let t of e.doc.querySelectorAll(".getAlignButtom"))t.classList.remove("cke_button_on"),t.classList.add("cke_button_off");for(let t of e.doc.querySelectorAll(".divAlignText"))t.style.display="none"}}}};var No=["contenteditable","spellcheck","data-editor","data-processed","data-complete","data-hveid"],qo=["data-cke-saved-","data-sfc-","data-copy-service"],$o=["cke_","dark-mode-"],Kt=["contenteditable"],Va=/<[^>]*\s(on[a-z]+\s*=|(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)\s*=\s*["']?[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html))/i,Ga=/^[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html)/i,Wa=/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,Oo=(e,o)=>!!e&&e.indexOf(o)!==-1;function fo(e,o,t){let n=r=>{let i=(r&255).toString(16);return i.length===1?`0${i}`:i};return`#${n(e)}${n(o)}${n(t)}`}function Jt(e,o=fo){return e&&e.replace(/rgba?\(\s*(\d+)(?:\s*,\s*|\s+)(\d+)(?:\s*,\s*|\s+)(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/gi,(t,n,r,i,l,u)=>{let a=Number.parseInt(n,10),d=Number.parseInt(r,10),s=Number.parseInt(i,10),m=l?Number.parseFloat(l)/(u?100:1):1;if(Number.isNaN(m)||m>=1)return o(a,d,s);if(m<=0)return"transparent";let y=v=>Math.round(m*v+(1-m)*255);return o(y(a),y(d),y(s))})}function Ho(e,o){return/rgba?\(|cke_protected|data-cke-saved|data-sfc|data-copy-service|data-hveid|dark-mode-|\sspellcheck|\bcke_/i.test(e)||Va.test(e)?!0:!Oo(o,"contenteditable")&&/\scontenteditable/i.test(e)}function Xt(e,o){for(let t of Array.from(e.childNodes))t.nodeType===8?/cke_protected/.test(t.nodeValue??"")&&o.push(t):t.nodeType===1&&Xt(t,o)}function Zt(e,o,t=fo){let n=[];Xt(e,n);for(let i of n)i.parentNode?.removeChild(i);let r=e.querySelectorAll("*");for(let i=0;i<r.length;i++){let l=r[i];for(let a of No)Oo(o,a)||l.hasAttribute(a)&&l.removeAttribute(a);for(let a of Array.from(l.attributes)){let d=a.name;if(/^on/i.test(d)||Wa.test(d)&&Ga.test(a.value||"")){l.removeAttribute(d);continue}for(let s of qo)if(d.indexOf(s)===0){l.removeAttribute(d);break}}if(l.classList?.length){for(let a of Array.from(l.classList))for(let d of $o)if(a.indexOf(d)===0){l.classList.remove(a);break}l.classList.length||l.removeAttribute("class")}let u=l.getAttribute("style");u&&/rgba?\(/i.test(u)&&l.setAttribute("style",Jt(u,t))}return e}function Ka(e,o,t,n=fo){if(typeof e!="string"||e===""||!Ho(e,o))return e;let r=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return Zt(r.body,o,n),r.body.innerHTML}var oo=e=>e,Ja='.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';function Wt(e){let o=e.adaptador,t=e.win,n=()=>e.doc.defaultView?.DOMParser??globalThis.DOMParser,r=(c,f,k)=>typeof t.rgbToHex=="function"?t.rgbToHex(c,f,k):fo(c,f,k),i=()=>Kt,l=(c,f)=>Ka(c,f,n(),r),u=c=>Jt(c,r),a=(c,f)=>Zt(c,f,r);function d(c){let f=c||o.getInstance();if(!f)return!1;let k=o.getData(f),x=l(k,i());return x===k?!1:(o.setData(f,x),typeof t.enableButtonSavePro=="function"&&t.enableButtonSavePro(),!0)}function s(c){let f=oo(c);if(!f._limpezaProEmAndamento){f._limpezaProEmAndamento=!0;try{o.transformBodyHtml(c,k=>l(k,i()))}catch{}setTimeout(()=>{f._limpezaProEmAndamento=!1},0)}}function m(c){let f=oo(c).dataProcessor;if(!f?.htmlFilter||typeof f.htmlFilter.addRules!="function")return!1;let k=i();return f.htmlFilter.addRules({elements:{$:x=>{let w=x.attributes;if(w){for(let E in w)if(!(!Object.hasOwn(w,E)||Oo(k,E))){if(No.indexOf(E)!==-1){delete w[E];continue}for(let S of qo)if(S!=="data-cke-saved-"&&E.indexOf(S)===0){delete w[E];break}}if(typeof w.class=="string"){let E=w.class.split(/\s+/).filter(S=>{if(!S)return!1;for(let D of $o)if(S.indexOf(D)===0)return!1;return!0});E.length?w.class=E.join(" "):delete w.class}typeof w.style=="string"&&/rgba?\(/i.test(w.style)&&(w.style=u(w.style))}}}},{applyToAll:!0}),!0}function y(c){let f=oo(c).data;if(!f||typeof f.on!="function")return!1;let k=i();return f.on("get",(x,w)=>{w?.[0]?.seiProInterno||typeof x.return=="string"&&(x.return=l(x.return,k))},{priority:"low"}),!0}function v(c){let f=oo(c);f._limpezaProSalvarHook||(f._limpezaProSalvarHook=!0,e.doc.addEventListener("mousedown",k=>{let x=k.target,w=!1;try{w=!!x?.closest?.(Ja)}catch{w=!1}w&&s(c)}))}function b(c){if(!c)return;let f=oo(c);if(f._limpezaProRegistrada||(f._limpezaProRegistrada=!0,f.model&&y(c)))return;if(!f.model&&m(c)){o.on(c,"paste",x=>{let w=x;w?.data&&typeof w.data.dataValue=="string"&&(w.data.dataValue=l(w.data.dataValue,i()))});return}o.on(c,"paste",x=>{let w=x;if(w?.data&&typeof w.data.dataValue=="string"){w.data.dataValue=l(w.data.dataValue,i());return}setTimeout(()=>s(c),0)}),v(c);let k=!1;o.on(c,"change",()=>{f._limpezaProEmAndamento||k||(k=!0,setTimeout(()=>{k=!1;let x=o.getData(c);typeof x=="string"&&Ho(x,i())&&s(c)},400))})}return{limparHtmlPro:l,rgbParaHexPro:u,limparRaizPro:a,limparEditorPro:d,registrarLimpezaAutomaticaPro:b}}var Yt={id:"auto-cleanup",globais(e){let o=Wt(e);return{ATRIBUTOS_LIXO_PRO:No,PREFIXOS_ATRIBUTO_LIXO_PRO:qo,PREFIXOS_CLASSE_LIXO_PRO:$o,ATRIBUTOS_PRESERVADOS_CK4_PRO:Kt,precisaLimparEditorPro:Ho,rgbParaHexPro:o.rgbParaHexPro,limparRaizEditorPro:o.limparRaizPro,limparHtmlEditorPro:o.limparHtmlPro,limparEditorPro:o.limparEditorPro,registrarLimpezaAutomaticaPro:o.registrarLimpezaAutomaticaPro}},iniciar(e){if(e.adaptador.versao===5)try{Wt(e).registrarLimpezaAutomaticaPro(e.adaptador.getInstance())}catch{}}};function g(e,o={},...t){let n=document.createElement(e);for(let[r,i]of Object.entries(o))i===void 0||i===!1||(typeof i=="function"?n.addEventListener(r.replace(/^on/,""),i):i===!0?n.setAttribute(r,""):r==="class"?n.className=i:r==="value"&&e==="textarea"?n.value=i:n.setAttribute(r,i));for(let r of t)r!=null&&r!==!1&&n.append(r);return n}var Te={fill:"currentColor",stroke:"none"},er="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",or={estrela:[["path",{d:er}]],estrelaCheia:[["path",{d:er,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Te}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Te}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Te}],["circle",{cx:"12",cy:"12",r:"1.4",...Te}],["circle",{cx:"19",cy:"12",r:"1.4",...Te}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Te}],["circle",{cx:"15",cy:"6",r:"1.3",...Te}],["circle",{cx:"9",cy:"12",r:"1.3",...Te}],["circle",{cx:"15",cy:"12",r:"1.3",...Te}],["circle",{cx:"9",cy:"18",r:"1.3",...Te}],["circle",{cx:"15",cy:"18",r:"1.3",...Te}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},ic=Object.keys(or);function fe(e,o=18,t=document){let n="http://www.w3.org/2000/svg",r=t.createElementNS(n,"svg"),i={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[l,u]of Object.entries(i))r.setAttribute(l,u);for(let[l,u]of or[e]){let a=t.createElementNS(n,l);for(let[d,s]of Object.entries(u))a.setAttribute(d,s);r.append(a)}return r}function Xa(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}function tr(e){let o=[...e.querySelectorAll("dialog[open]")],t=!0;return o.filter(i=>{try{return i.matches(":modal")}catch{return t=!1,!1}}).at(-1)??(t?void 0:o.at(-1))??e.body??e.documentElement}function rr(e,o,t,n,r){let i=e.body??e.documentElement;for(let m of[i,...e.querySelectorAll("dialog")])for(let y of[...m.children])y.classList.contains("spro-aviso")&&y.remove();let l=g("div",{class:"spro-aviso",role:"status"},fe("check",16),g("span",{},o),...Xa(t).map(m=>g("button",{type:"button",onclick:()=>{l.remove(),m.fazer()}},m.rotulo)));l.setAttribute("popover","manual");let u=()=>{try{l.showPopover?.()}catch{}},a=Date.now()+n,d=()=>{let m=tr(e);m.append(l),u(),m.localName==="dialog"&&m.addEventListener("close",()=>{if(!(!s||!m.contains(l))){if(r&&tr(e).localName!=="dialog"&&r(o,t,Math.max(0,a-Date.now()))){s=!1,l.remove();return}d()}},{once:!0})},s=!0;return d(),setTimeout(()=>{s=!1,l.remove()},n),l}var Za=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function bo(e={}){return({titulo:o,conteudo:t,icone:n,largura:r,aoFechar:i})=>{let l=g("dialog",{class:"spro-dialogo","aria-label":o});r&&(l.style.width=`min(${r}px, calc(100vw - 24px))`);let u=()=>{l.open&&l.close()};return l.append(g("header",{},n?g("span",{class:"spro-dialogo-icone","aria-hidden":"true"},fe(n,18)):null,g("h2",{},o),g("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:u},fe("fechar",16))),g("div",{class:"spro-dialogo-corpo"},t)),l.addEventListener("close",()=>{l.remove(),e.aoFechar?.(),i?.()}),document.body.append(l),e.aoAbrir?.(),l.showModal(),l.querySelector(Za)?.focus({preventScroll:!0}),{fechar:u}}}function nr(e){return(o,t="Confirmar",n="Cancelar")=>new Promise(r=>{let i=!1,l=null,u=g("div",{},g("p",{},o),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>l?.fechar()},n),g("button",{type:"button",class:"spro-botao perigo",onclick:()=>{i=!0,l?.fechar()}},t)));l=e({titulo:"Confirmar",icone:"alerta",conteudo:u,aoFechar:()=>r(i)})})}function ar(e){let o=bo();return(t,n)=>(Bo(t,e),zo(t),o(n))}function zo(e){let o=e.documentElement.getAttribute("data-spro-tema")==="escuro";try{o||=!!e.defaultView?.localStorage?.getItem("darkModePro")}catch{}e.documentElement.setAttribute("data-tema",o?"escuro":"claro")}function Bo(e,o){if(e.querySelector('style[data-seipro-editor="base"]'))return;let t=e.createElement("style");t.setAttribute("data-seipro-editor","base"),t.textContent=o,(e.head??e.documentElement).append(t)}var Fo="";function jo(e){Fo=e}var te=(e,o)=>ar(Fo)(e,o);function ho(e){Bo(e,Fo),zo(e)}function Y(e,o){ho(e),rr(e,o,void 0,7e3)}var Ya=new Set(["a","\xE0","algo","algu\xE9m","algum","alguma","algumas","alguns","ao","aos","aquela","aquelas","aquele","aqueles","aquilo","as","\xE0s","cada","certa","certas","certo","certos","com","comigo","como","conosco","consigo","contigo","convosco","cuja","cujas","cujo","cujos","da","das","de","dessa","dessas","desse","desses","desta","destas","do","dos","dum","duma","dumas","duns","e","\xE9","ela","elas","ele","eles","em","entre","essa","essas","esse","esses","esta","estas","este","estes","eu","isso","isto","la","las","lhe","lhes","lo","los","me","mesma","mesmas","mesmo","mesmos","meu","meus","mim","minha","minhas","muita","muitas","muito","muitos","na","nada","n\xE3o","nas","nenhum","nenhuma","nenhumas","nenhuns","ningu\xE9m","no","nos","n\xF3s","nossa","nossas","nosso","nossos","num","numa","numas","nuns","o","onde","os","ou","outra","outras","outrem","outro","outros","para","pela","pelas","pelo","por","pouca","poucas","pouco","poucos","quais","quaisquer","qual","qualquer","quando","quanta","quantas","quanto","quantos","que","quem","s\xE3o","se","seja","sem","seu","seus","si","sob","sobre","sua","suas","tanta","tantas","tanto","tantos","te","teu","teus","ti","toda","todas","todo","todos","tu","tua","tuas","tudo","um","uma","umas","uns","v\xE1ria","v\xE1rias","v\xE1rio","v\xE1rios","voc\xEA","voc\xEAs","vos","v\xF3s","vossa","vossas","vosso","vossos"," "," "," ","","0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"]),ir=new Map([["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1e3]]);function ei(e){let o=0,t=e.split("");return t.forEach((n,r)=>{let i=ir.get(n),l=ir.get(t[r+1]);o+=i<l?-i:i}),o}function je(e){return!e||typeof e!="string"||e.trim()===""?"":e.includes(" ")?e.split(" ").map((o,t)=>o===""?o:Ya.has(o.toLowerCase())&&t!==0?o.toLowerCase():ei(o)>0?o.toUpperCase():o[0].toUpperCase()+o.substring(1).toLowerCase()).join(" "):e[0].toUpperCase()+e.substring(1).toLowerCase()}function ne(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var sr={id:"cap-letter",globais:e=>({convertFirstLetter(o){let t=e.adaptador.getInstance(o);if(!t)return;let n=e.adaptador.getSelectedText(t);if(!n||n.trim()===""){Y(e.doc,"Selecione um texto para converter");return}e.adaptador.insertHtml(t,ne(je(n)))}})};var lr="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function Le(e){let o=new Uint32Array(Math.max(0,e));crypto.getRandomValues(o);let t="";for(let n of o)t+=lr[n%lr.length];return t}var oi=()=>`<span class="ancoraSei checkboxSEI" data-id="${Le(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`,cr={id:"checkbox",globais:e=>({getInsertCheckboxButtom(o){let t=e.adaptador.getInstance(o);t&&e.adaptador.withEdit(t,()=>e.adaptador.insertHtml(t,oi()))}})};function re(...e){return g("div",{class:"spro-form"},...e)}function le(e,...o){return g("div",{class:e==="auto"?"spro-grade":`spro-grade ${e}`},...o)}function ce(...e){return g("p",{class:"spro-dica"},...e)}var ti=new Set(["text","number","date","url","search","password","email","tel","file",""]);function ri(e){if(e.nodeType!==1)return e;let o=e,t=o.tagName;return t==="SELECT"?(o.classList.add("spro-campo"),o.hasAttribute("multiple")?o:g("div",{class:"spro-seletor"},o)):((t==="TEXTAREA"||t==="INPUT"&&ti.has(o.getAttribute("type")??""))&&o.classList.add("spro-campo"),o)}function j(e,o,...t){let n=[e??""];o.opcional&&n.push(" ",g("span",{class:"spro-opcional"},"(opcional)"));let r=e?g(o.para?"label":"div",{class:"spro-rotulo",...o.para?{for:o.para}:{}},g("span",{},...n),o.valor!==void 0?g("span",{class:"spro-valor",...o.para?{"data-valor-de":o.para}:{}},o.valor):null):null;return g("div",{class:o.largo?"spro-grupo spro-largo":"spro-grupo"},r,...t.map(ri),o.dica?g("p",{class:"spro-dica"},o.dica):null)}function Qe(e,o,t){let n=e.querySelector(`[data-valor-de="${o}"]`);n&&(n.textContent=t)}function Vo(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo spro-prefixo"},g("span",{},o),e)}function to(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo"},e,g("span",{},o))}function Qo(e){let o=Number(e.getAttribute("min")??0),t=Number(e.getAttribute("max")??100),n=t>o?(Number(e.value)-o)/(t-o)*100:0;e.style.setProperty("--p",`${Math.min(100,Math.max(0,n))}%`)}function ro(e){let o=g("input",{type:"range",class:"spro-intervalo",id:e.id,min:String(e.min),max:String(e.max),step:String(e.step),...e.value!==void 0?{value:String(e.value)}:{}});return Qo(o),o.addEventListener("input",()=>Qo(o)),o}function ge(e,o,t="checkbox"){return g("label",{class:"spro-caixa"},g("input",{type:t,...e}),g("span",{},o))}function Uo(e){let o=e.parentElement?.querySelector(".spro-cor-hex");o&&(o.textContent=e.value)}function no(e){let o=g("input",{type:"color",...e}),t=g("label",{class:"spro-cor"},o,g("span",{class:"spro-cor-hex"},e.value));return o.addEventListener("input",()=>Uo(o)),o.addEventListener("change",()=>Uo(o)),t}function Ue(e){for(let o of e.querySelectorAll("input.spro-intervalo"))Qo(o);for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))Uo(o)}function Re(e,o,t={}){let n=g("button",{type:"button",class:"spro-botao-texto",...t.id?{id:t.id}:{},...t.expansivel?{"aria-expanded":"false"}:{}},e,t.expansivel?fe("chevron",14):null);return n.addEventListener("click",()=>{t.expansivel&&n.setAttribute("aria-expanded",String(n.getAttribute("aria-expanded")!=="true")),o()}),n}function Go(e,...o){return g("div",{class:"spro-painel",...e},...o)}function qe(e,o={}){return g("div",{class:o.xadrez?"spro-previa xadrez":"spro-previa",...o.vazio?{"data-vazio":o.vazio}:{},...e})}function we(e,o,t,n){let r=new Map,i=new Map,l=a=>{for(let[d]of o){let s=d===a;r.get(d)?.setAttribute("aria-selected",String(s)),r.get(d)?.setAttribute("tabindex",s?"0":"-1"),s?i.get(d)?.removeAttribute("hidden"):i.get(d)?.setAttribute("hidden","")}n?.(a)},u=g("div",{class:"spro-segmentado largo",role:"tablist"});return o.forEach(([a,d],s)=>{let m=g("button",{type:"button",role:"tab",id:`${e}Tab_${a}`,"aria-controls":`${e}Painel_${a}`,"aria-selected":"false",tabindex:"-1",onclick:()=>l(a),onkeydown:y=>{let v=y.key,b=v==="ArrowRight"?1:v==="ArrowLeft"?-1:0,c=o[(s+b+o.length)%o.length]?.[0];!b||!c||(y.preventDefault(),l(c),r.get(c)?.focus())}},d);r.set(a,m),u.append(m),i.set(a,g("div",{role:"tabpanel",id:`${e}Painel_${a}`,"aria-labelledby":`${e}Tab_${a}`,hidden:""},t[a]))}),{barra:u,paineis:[...i.values()],selecionar:l}}function Be(...e){return re(...e)}function Ce(e,o,t={}){return j(e,{para:o.id||void 0,...t},o)}function dr(e){return e.nr_sei!==""?`${e.documento} (${e.nr_sei})`:e.documento}var ur=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),pr={id:"citacao",globais(e){let o=e.adaptador,t=e.win,n=a=>Y(e.doc,a),r=()=>t.dadosProcessoPro?.listDocumentos??[];function i(a,d=9e3){if(t.checkProcessoSigiloso?.()){n("N\xE3o dispon\xEDvel para processos sigilosos"),o.getInstance(a);return}if(!(d<=0)){if(t.dadosProcessoPro?.listDocumentos!==void 0){o.getInstance(a),l(a);return}setTimeout(()=>i(a,d-100),500)}}function l(a){if(t.checkProcessoSigiloso?.())return;let d=o.getInstance(a);if(!d)return;let s=r().filter(E=>E.documento!==""),m=g("input",{type:"search",id:"filtroCitacao",placeholder:"Filtrar por tipo ou n\xFAmero SEI\u2026",autocomplete:"off"}),y=g("div",{id:"listaCitacao",class:"spro-checklist",role:"group","aria-label":"Documentos do processo"}),v=s.map(E=>{let S=ge({value:E.id_protocolo,name:"citacaoDocumento"},dr(E));return S.setAttribute("data-busca",ur(dr(E))),S});y.append(...v);let b=g("p",{class:"spro-dica",id:"resumoCitacao"}),c=()=>v.map(E=>E.querySelector("input")).filter(E=>typeof E.checked=="boolean"?E.checked:E.hasAttribute("checked")).map(E=>E.getAttribute("value")??""),f=()=>{let E=c().length;Qe(x,"filtroCitacao",`${E} ${E===1?"selecionado":"selecionados"}`);let S=ur(m.value.trim()),D=0;for(let H of v)S===""||(H.getAttribute("data-busca")??"").includes(S)?(H.removeAttribute("hidden"),D+=1):H.setAttribute("hidden","");b.textContent=s.length===0?"O processo ainda n\xE3o tem documentos para referenciar.":D===0?"Nenhum documento corresponde ao filtro.":""};m.addEventListener("input",f),y.addEventListener("change",f);let k=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let E=c();if(!E.length){n("Selecione ao menos um documento.");return}E.forEach((S,D)=>{let H=u(S,d);H&&D<E.length-2&&o.insertText(d,", "),H&&D===E.length-2&&o.insertText(d," e ")}),w.fechar()}},"Inserir"),x=re(j("Documentos do processo",{para:"filtroCitacao",valor:"0 selecionados"},m),y,b,ce("Cada documento marcado entra no texto como refer\xEAncia, na ordem da lista, separados por v\xEDrgula e \u201Ce\u201D."),g("div",{class:"spro-dialogo-rodape"},k)),w=te(e.doc,{titulo:"Inserir refer\xEAncia de documento do processo",largura:600,conteudo:x});f(),m.focus({preventScroll:!0})}function u(a,d){let s=d??o.getInstance();if(!s)return!1;let m=r().find(k=>k.id_protocolo===a);if(!m?.documento)return!1;let y=t.textoParaHtmlPro??ne,v=m.nr_sei!==""?m.nr_sei:m.documento,b=t.getCitacaoDoc?.()??"SEI n\xBA ",c=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${y(m.id_protocolo)}" style="text-indent:0;">${y(v)}</a></span>`,f=m.nr_sei!==""||t.getConfigValue?.("citacaodoc")==="citacaodoc_4"?`${y(m.documento.trim())}&nbsp;(${b}${c})`:c;return t.htmlLinksProtocoloEditorPro&&(f=t.htmlLinksProtocoloEditorPro(f,s)),o.withEdit(s,()=>o.insertHtml(s,f)),!0}return{getCitacaoDocumento:i,getDialogCitacaoDocumento:l,insertCitacaoDocumento:u}}};var ni="Texto_Justificado_Recuo_Primeira_Linha";function De(e,o){if(!e)return null;let t=e.nodeType===1?e:e.parentElement;return t?.closest?t.closest(o):null}function mr(e,o){let t=-1,n=e.childNodes;for(let r=0;r<n.length;r++)if(n[r]?.nodeType===1&&(t++,t===o))return r;return 0}var gr=e=>(e?.textContent??"").trim();function ai(e,o,t,n){let r=gr(e.childNodes[mr(e,t)]),i=gr(o.childNodes[mr(o,t)]);return r?i?n==="desc"?i.localeCompare(r,void 0,{numeric:!0}):r.localeCompare(i,void 0,{numeric:!0}):-1:i?1:0}var fr={id:"context-menu",globais(e){let o=e.adaptador,t=e.win,n=b=>{if(typeof t.hasSelection=="function")try{return!!t.hasSelection(b)}catch{}return o.getSelectedText(b).length>0},r=b=>o.somenteLeitura(b)?(o.recusarEscrita(),!0):!1;function i(b){typeof t.openDialogSyleTable=="function"?t.openDialogSyleTable(b):typeof t.getSyleSelectedTable=="function"&&t.getSyleSelectedTable(null)}let l=(b,c)=>De(c,"table")??De(o.getSelectionElement(b),"table");function u(b,c){let f=l(b,c);!f||r(b)||o.duplicarTabela(b,f,`<p class="${ni}"><br></p>`)}function a(b,c,f){let k=De(c,"td,th")??De(o.getSelectionElement(b),"td,th"),x=De(c,"table")??De(o.getSelectionElement(b),"table");if(!k||!x||r(b))return;let w=0;for(let D=k.previousElementSibling;D;D=D.previousElementSibling)w++;let E=x.querySelector("tbody")??x,S=Array.from(E.childNodes).filter(D=>D.localName==="tr");S.sort((D,H)=>ai(D,H,w,f)),o.reordenarLinhas(b,S)}function d(b,c){if(o.versao===5){typeof t.alertaBoxPro=="function"&&t.alertaBoxPro("Info","info-circle","Bloquear Edi\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel no editor do SEI 5.");return}let f=De(c,"p")??o.getSelectionParagraph(b);if(!f||r(b))return;let k=f;try{let w=o.getBodyContainer(b)?.ownerDocument,E=w?.getSelection?.()??w?.defaultView?.getSelection?.()??null,S=De(E?.focusNode,"p");S&&(k=S)}catch{}o.withEdit(b,()=>{let x=f;for(let w=0;x&&w<5e3;w++){let E=x.getAttribute("contenteditable")==="false";if(x.setAttribute("contenteditable",E?"true":"false"),x===k)break;x=x.nextElementSibling}})}function s(b){b&&o.addContextMenu(b,c=>o.versao===5?[]:De(c,"p")&&n(b)?[{label:"Bloquear Edi\xE7\xE3o",action:()=>d(b,c)}]:[])}function m(b){b&&o.addContextMenu(b,c=>De(c,"tr")?[{label:"Adicionar Estilo",action:()=>i(b)},{label:"Duplicar Tabela",action:()=>u(b,c)},{label:"Classificar A \u2192 Z",action:()=>a(b,c,"asc")},{label:"Classificar Z \u2192 A",action:()=>a(b,c,"desc")}]:[])}function y(b){let c=b;if(!c||c.__seiProCtxIniciado)return;c.__seiProCtxIniciado=!0,m(c),typeof t.menuCopyStyle=="function"&&t.menuCopyStyle(c),s(c),(typeof t.restrictConfigValue=="function"?!!t.restrictConfigValue("ferramentasia"):!1)&&typeof t.menuPlataformAI=="function"&&t.menuPlataformAI(c),e.checkOpcao("editarimagens")&&typeof t.editImgPro=="function"&&t.editImgPro(c)}function v(){let b=(o.getAllInstances()||[]).filter(c=>c&&!c.readOnly);if(!b.length){let c=o.getInstance();c&&(b=[c])}for(let c of b)y(c)}return{menuBlockEdition:s,tableSorterPro:m,initContextMenuPro:v}}};var Wo="copyStylePro",Ko="cke_copyformatting_active",br=/^(?:#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}(?:\.\d+)?\s*(?:,\s*\d{1,3}(?:\.\d+)?\s*){2,3}\)|[a-z]{3,30})$/i,ii="rgb(251, 251, 254)";function si(e){let o=e.ownerDocument.defaultView?.getComputedStyle?.(e),t=Number.parseFloat(o?.fontSize??""),n=!!e.ownerDocument.documentElement.classList.contains("dark-mode"),r=!!e.closest("sub")||!!e.closest("sup");return{fontSize:Number.isNaN(t)||t===16&&r?!1:t,color:!o?.color||o.color==="rgb(0, 0, 0)"||o.color===ii&&n?!1:o.color,backgroundColor:!o?.backgroundColor||o.backgroundColor==="rgba(0, 0, 0, 0)"?!1:o.backgroundColor,bold:!!e.closest("strong, b"),underline:!!e.closest("u"),italic:!!e.closest("em, i"),strike:!!e.closest("s, strike, del"),subscript:!!e.closest("sub"),superscript:!!e.closest("sup")}}var hr={id:"copy-style",globais(e){let o=e.adaptador,t=()=>e.win.sessionStorage,n=()=>{try{return JSON.parse(t().getItem(Wo)??"null")}catch{return null}},r=s=>o.getSelectedHtml(s).trim()!==""||o.getSelectedText(s).trim()!=="",i=s=>!!o.getBodyContainer(s)?.classList.contains(Ko),l=s=>{for(let m of e.doc.querySelectorAll(".getCopyStyleButtom"))s==="desabilitar"?m.classList.add("cke_button_disabled"):s==="habilitar"?m.classList.remove("cke_button_disabled"):(m.classList.toggle("cke_button_on",s),m.classList.toggle("cke_button_off",!s))};function u(){let s=o.getInstance();s&&o.getBodyContainer(s)?.classList.remove(Ko),t().removeItem(Wo),l(!1)}function a(s){let m=s??o.getInstance();if(!m)return;if(i(m)){u();return}let y=o.getSelectionElement(m);y&&(t().setItem(Wo,JSON.stringify(si(y))),o.getBodyContainer(m)?.classList.add(Ko),l(!0))}function d(){let s=o.getInstance();if(!s)return;let m=r(s),y=i(s);l(m||y?"habilitar":"desabilitar");let v=n();if(!(v&&m&&y))return;o.withEdit(s,()=>{o.execCommand(s,"removeFormat");for(let[f,k]of[[v.bold,"bold"],[v.underline,"underline"],[v.italic,"italic"],[v.strike,"strike"],[v.subscript,"subscript"],[v.superscript,"superscript"]])f===!0&&o.execCommand(s,k);let c=[];if(typeof v.backgroundColor=="string"&&br.test(v.backgroundColor)&&c.push(`background-color: ${v.backgroundColor}`),typeof v.fontSize=="number"&&Number.isFinite(v.fontSize)&&v.fontSize>0&&v.fontSize<400&&c.push(`font-size: ${v.fontSize}px`),typeof v.color=="string"&&br.test(v.color)&&c.push(`color: ${v.color}`),c.length){let f=o.getSelectedHtml(s);f!==""&&o.insertHtml(s,`<span style="${c.join("; ")}">${f}</span>`)}}),!!e.win.event?.altKey||u()}return{setCopyStyle(s){let m=o.getInstance(s);m&&a(m)},actionCopyStyle:a,getCopyStyle:n,applyCopyStyle:d,removeCopyStyle:u,menuCopyStyle(s){s&&o.addContextMenu(s,m=>o.versao===5?[]:m?.closest("p")&&r(s)?[{label:"Copiar formata\xE7\xE3o",action:()=>a(s)}]:[])}}}};var vr=[["processo","N\xFAmero do processo","com link"],["processo_texto","N\xFAmero do processo","sem link"],["autuacao","Data de autua\xE7\xE3o do processo","formato DD/MM/AAAA"],["tipo","Tipo do processo"],["especificacao","Especifica\xE7\xE3o do processo"],["assuntos","Classifica\xE7\xE3o por assuntos do processo","separados por v\xEDrgula"],["assuntos_lista","Classifica\xE7\xE3o por assuntos do processo","em formato de lista"],["interessados","Interessados do processo","separados por v\xEDrgula"],["interessados_lista","Interessados do processo","em formato de lista"],["observacoes","Observa\xE7\xF5es do processo","separadas por v\xEDrgula"],["observacoes_lista","Observa\xE7\xF5es do processo","em formato de lista"],["observacao","Observa\xE7\xE3o da unidade atual"],["acesso","N\xEDvel de acesso do processo"],["acesso_texto","N\xEDvel de acesso do processo","sem \xEDcone"],["documentos","Lista de todos os documentos do processo","separados por v\xEDrgula"],["totaldocumentos","N\xFAmero de documentos do processo"],["documentos_lista","Lista de todos os documentos do processo","em formato de lista"],["hoje","Data de hoje","formato [dia] de [m\xEAs] de [ano]"],["ano","Ano corrente","4 d\xEDgitos [YYYY]"],["qrcode","QR Code do link para acesso ao processo (SEI interno)"]],xr=[["assunto1","Primeiro assunto do processo"],["assunto3","Terceiro assunto do processo"],["interessado1","Primeiro interessado do processo"],["interessado4","Quarto interessado do processo"],["observacao1","Primeira observa\xE7\xE3o do processo"],["observacao2","Segunda observa\xE7\xE3o do processo"],["documento1","Primeiro documento do processo"],["documento5","Quinto documento do processo"],["documento+1","Pr\xF3ximo documento do processo em rela\xE7\xE3o ao atual"],["documento+3","Terceiro documento do processo em rela\xE7\xE3o ao atual"],["documento-1","Primeiro documento do processo anterior ao atual"],["documento-6","Sexto documento do processo anterior ao atual"],["hoje+1","Amanh\xE3","formato [dia] de [m\xEAs] de [ano]"],["hoje-1","Ontem","formato [dia] de [m\xEAs] de [ano]"],["hoje+7","Data daqui a 7 dias","formato [dia] de [m\xEAs] de [ano]"],["hoje-5","Data de 5 dias atr\xE1s","formato [dia] de [m\xEAs] de [ano]"]],li=new Set([...vr,...xr].map(([e])=>e.replace(/[^a-zA-Z_]+/g,""))),ci={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0"};function di(e){return e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,(o,t,n,r)=>t?String.fromCodePoint(Number.parseInt(t,16)):n?String.fromCodePoint(Number(n)):r&&ci[r.toLowerCase()]||o)}var ui=/[\u0300-\u036f]/g,pi=e=>e.normalize("NFD").replace(ui,""),yr={id:"dados-processo",globais(e){let o=e.adaptador,t=e.win,n=d=>Y(e.doc,d),r=()=>String(t.siglaUnidadeAtual??""),i=()=>{let d=t.dadosProcessoPro?.propProcesso?.txaTagsObservacoes??[];return d.find(s=>s.unidade===r())??d.find(s=>s.unidade==="")};function l(d,s=9e3){if(t.checkProcessoSigiloso?.()){o.getInstance(d),n("N\xE3o dispon\xEDvel para processos sigilosos");return}if(s<=0)return;let m=t.dadosProcessoPro;if(m?.propProcesso!==void 0&&m.listDocumentos!==void 0&&(t.arrayDadosEditor?.().length??0)>0){u(d);return}setTimeout(()=>{if(t.dadosProcessoPro?.propProcesso===void 0){let y=t.getDadosProcessoSession?.();y&&(t.dadosProcessoPro=y)}l(d,s-100)},500)}function u(d){if(d===void 0||t.checkProcessoSigiloso?.())return;let s=o.getInstance(d);if(!s)return;try{t.setParamEditor?.(d)}catch{}let m=t.arrayDadosEditor?.()??[],y=g("select",{id:"listDados"},...m.map(([P,L])=>g("option",{value:String(L??"")},di(String(P??""))||"Selecione um dado\u2026"))),v=j("Dado do processo",{para:"listDados",dica:"O valor escolhido entra no documento, no ponto do cursor."},y),c=o.findInBody(s,"p").map(P=>P.textContent??"").join(" "),f=t.getHashTagsPro?.(c).length??0,k=g("div",{id:"tabReplaceTag_result",class:"spro-nota"});k.append(g("label",{},`${f} ${f===1?"campo din\xE2mico detectado":"campos din\xE2micos detectados"} no documento.`));let x=g("button",{type:"button",class:"spro-botao",onclick:()=>t.replaceDadosEditor?.(x)},"Substituir campos din\xE2micos"),w=re(ce("Troca as #hashtags j\xE1 digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),g("div",{},x),k),E=g("input",{type:"text",id:"dinNome",placeholder:"ex.: gestor ou prazo_resposta",autocomplete:"off",spellcheck:"false"}),S=g("input",{type:"text",id:"dinValor",placeholder:"Texto que substitui o campo",autocomplete:"off"}),D=g("div",{id:"tabNewDynamicField_alert",class:"spro-nota",hidden:""}),H=g("div",{id:"tabNewDynamicField_result",class:"spro-lista-campos","data-vazio":"Nenhum campo personalizado nesta unidade ainda"}),O=P=>{D.replaceChildren(g("label",{},P)),D.removeAttribute("hidden")},$=(P,L)=>{let N=g("div",{class:"spro-linha-campo","data-tag":P,"data-valor":L});return N.append(g("b",{class:"spro-hash"},`#${P}`),g("span",{class:"spro-linha-valor"},L),g("div",{class:"spro-linha-acoes"},g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Editar","aria-label":`Editar #${P}`,onclick:()=>V(N)},fe("lapis",15)),g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Remover","aria-label":`Remover #${P}`,onclick:()=>G(N)},fe("lixeira",15)))),N};for(let P of i()?.tags??[])H.append($(P.name,P.value));function B(){for(let Q of[...y.querySelectorAll("option")])(Q.textContent??"").trim().startsWith("Personalizado")&&Q.remove();let P=[...H.querySelectorAll(".spro-linha-campo")].map(Q=>({name:Q.getAttribute("data-tag")??"",value:Q.getAttribute("data-valor")??""})),L="";for(let{name:Q,value:X}of P){let oe=t.textoParaHtmlPro?t.textoParaHtmlPro(X):X;y.append(g("option",{value:oe},`Personalizado (${r()}) #${Q}: ${X}`)),L+=`#${Q}: ${X}
`}let N=t.dadosProcessoPro?.propProcesso;for(let Q of N?.txaTagsObservacoes??[])Q.unidade===r()&&(Q.tags=P);let z=N?.txaObservacoes?.find(Q=>Q.unidade===r())?.observacao;t.updateDadosProcesso?.("txaObservacoes",z!=null?L+z:L)}function G(P){P.remove(),B(),O("Campo din\xE2mico exclu\xEDdo com sucesso.")}function V(P){E.value=P.getAttribute("data-tag")??"",S.value=P.getAttribute("data-valor")??"",S.focus()}function W(){D.setAttribute("hidden","");let P=X=>t.removeAcentos?t.removeAcentos(X):pi(X),L=E.value.trim(),N=L===""?"":P(L.split(":")[0]?.replace("#","")??"").replace(/ /g,"").toLowerCase().trim(),z=S.value.trim();if(N===""||z===""){O("Informe o nome e o valor do campo.");return}if(li.has(N)){O("Esse nome \xE9 reservado para uso interno (veja a aba Lista de campos). Escolha outro.");return}let Q=[...H.querySelectorAll(".spro-linha-campo")].find(X=>X.getAttribute("data-tag")===N);Q?Q.replaceWith($(N,z)):H.prepend($(N,z)),E.value="",S.value="",B(),O("Campo din\xE2mico salvo com sucesso.")}let _=g("button",{type:"button",id:"buttonNewDynamicField",class:"spro-botao",onclick:W},"Salvar campo"),C=re(ce("Crie campos pr\xF3prios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observa\xE7\xF5es da unidade."),j("Nome do campo",{para:"dinNome",dica:"Sem acentos nem espa\xE7os."},Vo(E,"#")),j("Valor do campo",{para:"dinValor"},S),g("div",{},_),D,j("Campos salvos",{},H)),p=(P,L)=>j(P,{},g("div",{class:"spro-lista-campos spro-referencia"},...L.map(([N,z,Q])=>g("div",{class:"spro-linha-campo"},g("b",{class:"spro-hash"},`#${N}`),g("span",{class:"spro-linha-valor"},z,Q?g("em",{},` (${Q})`):null))))),h=re(p("Campos dispon\xEDveis",vr),p("Campos avan\xE7ados (posi\xE7\xE3o ou data relativa)",xr)),T=null,I=we("dados",[["inserir","Inserir dados"],["substituir","Substituir campos"],["personalizados","Personalizados"],["lista","Lista de campos"]],{inserir:v,substituir:w,personalizados:C,lista:h},P=>{T&&(P==="inserir"?T.removeAttribute("hidden"):T.setAttribute("hidden",""))}),A=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let P=y.value;if(!P){n("Escolha o dado a inserir.");return}a(P,s),M.fechar()}},"Inserir");T=g("div",{class:"spro-dialogo-rodape"},A);let M=te(e.doc,{titulo:"Dados do processo",largura:700,conteudo:g("div",{class:"spro-form"},I.barra,g("div",{},...I.paineis),T)});I.selecionar("inserir"),y.focus({preventScroll:!0})}function a(d,s){let m=s??o.getInstance();if(!m)return;let y=t.htmlLinksProtocoloEditorPro?t.htmlLinksProtocoloEditorPro(d,m):d;o.withEdit(m,()=>o.insertHtml(m,y))}return{getDadosEditor:l,getDialogDadosEditor:u,insertDadosEditor:a}}};var mi=[["Afrikaans",["af-ZA"]],["Bahasa Indonesia",["id-ID"]],["Bahasa Melayu",["ms-MY"]],["Catal\xE0",["ca-ES"]],["\u010Ce\u0161tina",["cs-CZ"]],["Deutsch",["de-DE"]],["English",["en-AU","Australia"],["en-CA","Canada"],["en-IN","India"],["en-NZ","New Zealand"],["en-ZA","South Africa"],["en-GB","United Kingdom"],["en-US","United States"]],["Espa\xF1ol",["es-AR","Argentina"],["es-BO","Bolivia"],["es-CL","Chile"],["es-CO","Colombia"],["es-CR","Costa Rica"],["es-EC","Ecuador"],["es-SV","El Salvador"],["es-ES","Espa\xF1a"],["es-US","Estados Unidos"],["es-GT","Guatemala"],["es-HN","Honduras"],["es-MX","M\xE9xico"],["es-NI","Nicaragua"],["es-PA","Panam\xE1"],["es-PY","Paraguay"],["es-PE","Per\xFA"],["es-PR","Puerto Rico"],["es-DO","Rep\xFAblica Dominicana"],["es-UY","Uruguay"],["es-VE","Venezuela"]],["Euskara",["eu-ES"]],["Fran\xE7ais",["fr-FR"]],["Galego",["gl-ES"]],["Hrvatski",["hr_HR"]],["IsiZulu",["zu-ZA"]],["\xCDslenska",["is-IS"]],["Italiano",["it-IT","Italia"],["it-CH","Svizzera"]],["Magyar",["hu-HU"]],["Nederlands",["nl-NL"]],["Norsk bokm\xE5l",["nb-NO"]],["Polski",["pl-PL"]],["Portugu\xEAs",["pt-BR","Brasil"],["pt-PT","Portugal"]],["Rom\xE2n\u0103",["ro-RO"]],["Sloven\u010Dina",["sk-SK"]],["Suomi",["fi-FI"]],["Svenska",["sv-SE"]],["T\xFCrk\xE7e",["tr-TR"]],["\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",["bg-BG"]],["P\u0443\u0441\u0441\u043A\u0438\u0439",["ru-RU"]],["\u0421\u0440\u043F\u0441\u043A\u0438",["sr-RS"]],["\uD55C\uAD6D\uC5B4",["ko-KR"]],["\u4E2D\u6587",["cmn-Hans-CN","\u666E\u901A\u8BDD (\u4E2D\u56FD\u5927\u9646)"],["cmn-Hans-HK","\u666E\u901A\u8BDD (\u9999\u6E2F)"],["cmn-Hant-TW","\u4E2D\u6587 (\u53F0\u7063)"],["yue-Hant-HK","\u7CB5\u8A9E (\u9999\u6E2F)"]],["\u65E5\u672C\u8A9E",["ja-JP"]],["Lingua lat\u012Bna",["la"]]],gi=[[" abre par\xEAnteses ","("],[" fecha par\xEAnteses ",")"],[" abre colchete ","["],[" fecha colchete ","]"],[" abre aspas ",'"'],[" fecha aspas ",'"'],[" espa\xE7o "," "],[" aspas ",'"'],[" travess\xE3o "," \u2013 "],[" tra\xE7o ","- "],[" ponto e v\xEDrgula ","; "],[" dois pontos ",": "],[" 2 pontos ",": "],[" ponto ",". "],[" v\xEDrgula ",", "]];function Er(e){for(let[n,r]of gi)e.includes(n)&&(e=e.replace(n,r));let o=Array.from(e.trim())[0];return(o===","||o===";"||o===":"||o==="-"||o==="."?"":" ")+e.trim()}var fi=["nova linha","ponto final","novo par\xE1grafo"],Jo=class{constructor(o,t,n,r,i){this._langs=o;this.amb=n;this.A=r;this.editor=i;this.iniciarServico(),t!==void 0&&this.setDialectByCulture(t)}_currentCulture={val:"pt-BR",langVal:19};_recognizing=!1;_recognition=null;_start_timestamp=0;isUnlockedService(){return"webkitSpeechRecognition"in this.amb.win||"SpeechRecognition"in this.amb.win}iniciarServico(){if(!this.isUnlockedService())return;let o=this.amb.win,t=o.webkitSpeechRecognition??o.SpeechRecognition;if(!t)return;let n=new t;n.continuous=!0,n.interimResults=!1,n.onstart=()=>this.onStart(),n.onerror=()=>this.onError(),n.onend=()=>this.onEnd(),n.onresult=r=>this.onResult(r),n.onspeechstart=()=>{},n.onspeechend=()=>this.updateIcons(),this._recognition=n}updateIcons(){let{doc:o,base:t}=this.amb,n=this._recognizing,r=n?`url('${t}icons/editor/webspeech-enable.gif')`:`url('${t}icons/editor/webspeech.png')`;for(let i of o.querySelectorAll(".cke_button__ditado_icon"))i.style.setProperty("background",r);for(let i of o.querySelectorAll(".getDitadoButton"))i.classList.add(n?"cke_button_on":"cke_button_off"),i.classList.remove(n?"cke_button_off":"cke_button_on")}onStart(){this._recognizing=!0,this.updateIcons()}onError(){this.updateIcons()}onEnd(){this._recognizing=!1,this.updateIcons()}ed(){return this.editor??=this.A.getInstance(),this.editor}onResult(o){let t=this.ed();if(typeof o.results>"u"){this._recognizing=!1,this._recognition&&(this._recognition.onend=null,this._recognition.stop()),this.updateIcons();return}if(t)for(let n=o.resultIndex;n<o.results.length;++n){let r=o.results[n];r?.isFinal&&this.inserirTranscricao(t,` ${r[0]?.transcript??""} `)}}escrever(o,t){this.A.insertText(o,t)}comando(o,t){if(this.A.somenteLeitura(o)){this.A.recusarEscrita();return}this.A.execCommand(o,t)}inserirTranscricao(o,t){let n=fi.filter(i=>t.includes(` ${i} `));if(n.length){let i=n[n.length-1],l=t.trim().split(i).filter(u=>u);if(!l.length){this.comando(o,"enter");return}l.forEach((u,a)=>{if(u.trim()==="")return;let d=a<l.length-1?".":"";this.escrever(o,Er(u)+d),d!==""&&this.comando(o,"enter")});return}let r=t.trim().toLocaleLowerCase();r==="desfazer"?this.comando(o,"undo"):r==="refazer"?this.comando(o,"redo"):this.escrever(o,Er(t))}toogleSpeech(){if(!this._recognition){this.amb.avisarIndisponivel();return}if(this._recognizing)this._recognition.stop();else{this._recognition.lang=this._currentCulture.val;try{this._recognition.start()}catch{}this._start_timestamp=Date.now()}}setDialectByCulture(o){for(let t=0;t<this._langs.length;t++){let n=this._langs[t];for(let r=1;r<n.length;r++){let i=n[r][0];if(i.toLowerCase()===o.toLowerCase())return this._currentCulture={val:i,langVal:t},this._currentCulture}}return this._currentCulture}setDialectByLanguage(o){let t=this._langs[o]?.[1]?.[0];t&&this.setDialectByCulture(t)}getLanguages(){return this._langs.map((o,t)=>[o[0],t])}getCultures(o=this._currentCulture.langVal){let t=this._langs[o];return t?t.slice(1).map(n=>[n[0]]):[]}nomeDaCultura(o,t){return this._langs[o]?.slice(1).find(i=>i[0]===t)?.[1]??""}},kr={id:"ditado",globais(e){let o=e.adaptador,t=e.win,n={win:e.win,doc:e.doc,base:e.base,avisarIndisponivel(){let u="Seu navegador n\xE3o suporta reconhecimento de voz (webkitSpeechRecognition).";typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Ditado indispon\xEDvel","exclamation-triangle",u):Y(e.doc,u)}};function r(u){if(!u)return null;let a=u;if(a.ckWebSpeech===void 0||a.ckWebSpeech===null){a.ckWebSpeech=new Jo(mi,"pt-BR",n,o,u);try{o.addContextMenu(u,()=>o.versao===5?[]:e.checkOpcao("ditado")?[{label:"Ditado",action:()=>a.ckWebSpeech?.toogleSpeech()}]:[])}catch{}try{let d=o.getBodyContainer(u);d&&!d.__seiProDitadoKey&&(d.__seiProDitadoKey=!0,d.addEventListener("keydown",s=>{let m=s;m.ctrlKey&&m.shiftKey&&(m.code==="Space"||m.key===" "||m.keyCode===32)&&(m.preventDefault(),a.ckWebSpeech?.toogleSpeech())}))}catch{}}return a.ckWebSpeech??null}function i(u){let a=u._currentCulture,d=b=>{for(;b.firstChild;)b.removeChild(b.firstChild)},s=g("select",{id:"wslanguages"},...u.getLanguages().map(([b,c])=>g("option",{value:String(c),selected:c===a.langVal},b))),m=g("select",{id:"wscultures"}),y=(b,c)=>{d(m);for(let[f]of u.getCultures(b)){let k=u.nomeDaCultura(b,f);m.append(g("option",{value:f,selected:f===c},k?`${f} \u2013 ${k}`:f))}};y(a.langVal,a.val),s.addEventListener("change",()=>{let b=Number.parseInt(s.value,10);Number.isNaN(b)||y(b,u.getCultures(b)[0]?.[0]??"")});let v=te(e.doc,{titulo:"Configura\xE7\xF5es do Ditado",largura:460,conteudo:re(le("duas",j("Idioma",{para:"wslanguages"},s),j("Cultura",{para:"wscultures"},m)),ce("Atalho: ",g("strong",{},"Ctrl + Shift + Espa\xE7o")," liga/desliga o ditado."),ce("Comandos de voz: \u201Cnova linha\u201D, \u201Cnovo par\xE1grafo\u201D e \u201Cponto final\u201D quebram a linha; \u201Cv\xEDrgula\u201D, \u201Cponto\u201D, \u201Cdois pontos\u201D, \u201Cponto e v\xEDrgula\u201D, \u201Cabre/fecha par\xEAnteses\u201D e \u201Cabre/fecha aspas\u201D inserem a pontua\xE7\xE3o; \u201Cdesfazer\u201D e \u201Crefazer\u201D voltam e refazem."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",id:"dialogDitadoOk",class:"spro-botao primario",onclick:()=>{let b=m.value;b&&u.setDialectByCulture(b),v.fechar()}},"OK")))})}function l(){}return{instanceDitadoPro(u){r(u||o.getInstance())},getBoxDitado(u){let a=[...e.doc.querySelectorAll(".getDitadoButton")],d=a.some(m=>m.classList.contains("cke_button_off"));for(let m of a)m.classList.add(d?"cke_button_on":"cke_button_off"),m.classList.remove(d?"cke_button_off":"cke_button_on");let s=o.getInstance(u);s&&r(s)?.toogleSpeech()},getBoxCtrDitado(u){if(typeof t.setParamEditor=="function")try{t.setParamEditor(u)}catch{}let a=o.getInstance(u);if(!a)return;let d=r(a);d&&i(d)},getDialogDitado(){e.checkOpcao("revisaotexto")&&void 0},initDitadoPro:l}}};var Tr=40,bi=2,wr=60,Xo=30,hi=1e4;function ao(e){let o=String(e??"");try{o=o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{}return o.toLowerCase()}function Zo(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var vi=/[\s\u00a0([{"'\u201c\u2018\u00ab]/;function Ar(e,o=["#","@"]){let t=String(e??""),n=null;for(let r of o){let i=t.lastIndexOf(r);if(i<0||i>0&&!vi.test(t.charAt(i-1)))continue;let l=t.slice(i+1);/[\r\n]/.test(l)||/^[\s\u00a0]/.test(l)||l.length>Tr||(!n||i>n.inicio)&&(n={marcador:r,consulta:l.replace(/\u00a0/g," "),inicio:i})}return n}function Cr(e){return typeof e=="string"&&!/^[\s\u00a0]/.test(e)&&!/[\r\n]/.test(e)&&e.length<=Tr}var Sr=new WeakMap;function Pr(e,o={}){let t=Sr.get(e);if(t)return t;let n=xi(e,o);return Sr.set(e,n),n}function xi(e,o){let t=e.adaptador,n=e.doc,r=e.win,i=o.tempoLimiteUnidadesMs??hi,l=()=>{try{return!!e.verifyOpcao("escrivainterativa")}catch{return!1}},u=A=>ye(n,String(A??"")).map(M=>M.textContent??"").join("").replace(/\s+/g," ").trim();function a(){let A=[],M=(P,L,N)=>{if(!P||!L)return;let z=u(P);z&&A.push({rotulo:z,html:String(L),tipo:N,chave:ao(z)})};try{if(typeof r.arrayDadosEditor=="function")for(let P of r.arrayDadosEditor()??[])P&&M(P[0],P[1],"dado")}catch(P){console.warn("[SEIPro] escrita interativa: dados do processo",P?.message)}try{let P=r.dadosProcessoPro?.listDocumentos??[],L=typeof r.getCitacaoDoc=="function"?r.getCitacaoDoc():"",N=typeof r.getConfigValue=="function"&&r.getConfigValue("citacaodoc")==="citacaodoc_4",z=Q=>typeof r.textoParaHtmlPro=="function"?r.textoParaHtmlPro(String(Q??"")):Zo(Q);for(let Q of P){if(!Q?.documento)continue;let X=(Q.nr_sei??"")!=="",oe=X?Q.nr_sei:Q.documento,ie=X?`${Q.documento} (${Q.nr_sei})`:Q.documento,Z=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${z(Q.id_protocolo)}" style="text-indent:0;">${z(oe)}</a></span>`,ue=X||N?`${z(String(Q.documento).trim())}&nbsp;(${L}${Z})`:Z;M(z(ie),ue,"documento")}}catch(P){console.warn("[SEIPro] escrita interativa: documentos",P?.message)}return A}let d={marcador:"#",buscar(A){let M=ao(A),P=a(),L=M?P.filter(N=>N.chave.indexOf(M)!==-1):P;return M&&L.sort((N,z)=>(N.chave.indexOf(M)===0?0:1)-(z.chave.indexOf(M)===0?0:1)),L.slice(0,wr).map((N,z)=>({id:`#seipro${z}`,text:N.rotulo,seiPro:"campo",tipo:N.tipo,rotulo:N.rotulo,html:N.html}))}},s={},m=!1;function y(A){let M=ao(A),P=s[M];return P?Promise.resolve(P):new Promise(L=>{if(typeof r.getInteressadosProcesso!="function")return L([]);let N=!1,z=Q=>{N||(N=!0,L(Array.isArray(Q)?Q:[]))};setTimeout(()=>z([]),i);try{r.getInteressadosProcesso(A,z)}catch{z([])}}).then(L=>(L.length&&(s[M]=L),L))}let b={"#":d,"@":{marcador:"@",buscar(A){if(A===""&&r.linkPesquisaInteressado===void 0&&!m&&typeof r.getInteressadosProcesso=="function"){m=!0;try{r.getInteressadosProcesso("",()=>{})}catch{}}if(!Cr(A)||A.length<bi||A.indexOf("@")!==-1)return Promise.resolve([]);let M=ao(A);return y(A).then(P=>{let L=P.filter(N=>N?.id&&N.descricao).map(N=>{let z=String(N.descricao),Q=z.indexOf(" - "),X=Q>0?z.slice(0,Q):z,oe=Q>0?z.slice(Q+3):"",ie=ao(X),Z=ie===M?0:ie.indexOf(M)===0?1:ie.indexOf(M)!==-1?2:3;return{id:`@seipro${N.id}`,text:z,seiPro:"unidade",rank:Z,idUnidade:String(N.id),sigla:X,nome:oe,rotulo:z,html:`<span class="ancoraSei interessadoSeiPro" data-id="${Zo(N.id)}" style="text-indent:0px;">${Zo(z)}</span>`}});return L.sort((N,z)=>(N.rank??0)-(z.rank??0)||(N.sigla?.length??0)-(z.sigla?.length??0)),L.slice(0,Xo)})}}};function c(A,M){let P=b[A];if(!P||!l()||!Cr(M))return Promise.resolve([]);try{return Promise.resolve(P.buscar(M))}catch{return Promise.resolve([])}}function f(A){let M=n.createElement("span");M.className=`seipro-escrita-item seipro-escrita-${A.seiPro}`;let P=n.createElement("i");P.className=`fas ${A.seiPro==="unidade"?"fa-building":A.tipo==="documento"?"fa-file-alt":"fa-hashtag"}`,M.appendChild(P);let L=n.createElement("span");if(L.className="seipro-escrita-texto",A.seiPro==="unidade"){let N=n.createElement("b");N.textContent=A.sigla??"",L.appendChild(N),A.nome&&L.appendChild(n.createTextNode(` \u2014 ${A.nome}`))}else L.textContent=A.rotulo;return L.title=A.rotulo,M.appendChild(L),M}function k(){if(n.getElementById("seipro-escrita-css"))return;let A=n.createElement("style");A.id="seipro-escrita-css",A.textContent=[".seipro-escrita-item { display: flex !important; align-items: baseline; gap: 7px; max-width: 520px; width: 100%; text-align: left; cursor: pointer; }",".seipro-escrita-item i { width: 14px; flex: none; text-align: center; opacity: .6; font-size: 11px; }",'.seipro-escrita-item i.fas { font-family: "Font Awesome 5 Pro" !important; font-weight: 900 !important; font-style: normal !important; }',".seipro-escrita-texto { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }",".ck.ck-mentions .seipro-escrita-item { padding: 6px 10px; box-sizing: border-box; }",".seipro-escrita-lista { position: fixed; z-index: 99999; min-width: 260px; max-width: 540px; max-height: 300px; overflow-y: auto; margin: 0; padding: 4px 0; list-style: none; background: #fff; border: 1px solid #c4c4c4; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.18); font: 13px/1.4 Arial, sans-serif; color: #333; }",".seipro-escrita-lista li { padding: 5px 10px; }",".seipro-escrita-lista li.ativo { background: #3875d7; color: #fff; }",".seipro-escrita-lista li.vazio { color: #888; font-style: italic; cursor: default; }","html.dark-mode .seipro-escrita-lista { background: #3d3d3d; border-color: #555; color: #fbfbfe; }"].join(`
`),(n.head||n.documentElement).appendChild(A)}function x(A){let M=A;if(!M?.plugins?.has?.("MentionUI"))return!1;let P=M.plugins.get("MentionUI");if(P._seiProEscrita)return!0;if(!P._mentionsConfigurations||typeof P._setupTextWatcher!="function"||!P._mentionsView)return console.warn("[SEIPro] escrita interativa: MentionUI sem a API esperada"),!1;k();let L=z=>Q=>Q?.seiPro?f(Q):typeof z=="function"?z(Q):Q.id,N=P._mentionsConfigurations.get("@");if(N){let z=N.feedCallback;N.feedCallback=Q=>{let X;try{X=z?z(Q):[]}catch{X=[]}return Promise.resolve(X).then(oe=>{let ie=Array.isArray(oe)?oe:[];return c("@",Q).then(Z=>ie.concat(Z))})},N.itemRenderer=L(N.itemRenderer),N.dropdownLimit=Math.max(N.dropdownLimit||M.config?.get?.("mention.dropdownLimit")||10,Xo+10)}else P._mentionsConfigurations.set("@",{marker:"@",feedCallback:z=>c("@",z),itemRenderer:L(null),dropdownLimit:Xo});return P._mentionsConfigurations.set("#",{marker:"#",feedCallback:z=>c("#",z),itemRenderer:L(null),dropdownLimit:wr}),P._setupTextWatcher([{marker:"@",minimumCharacters:0},{marker:"#",minimumCharacters:0}]),P._mentionsView.on("execute",(z,Q)=>{let X=Q?.item;if(!X?.seiPro)return;z.stop();let oe=M.model,ie=oe.markers.get("mention");if(!ie)return;let Z=oe.createRange(oe.createPositionAt(ie.getStart()),oe.createPositionAt(oe.document.selection.focus));P._hideUIAndRemoveMarker();let ue=typeof r.htmlLinksProtocoloEditorPro=="function"?r.htmlLinksProtocoloEditorPro(X.html,M):X.html;try{oe.change(de=>{let ae=M.data.toModel(M.data.processor.toView(ue),"$block"),R=oe.insertContent(ae,Z),q=oe.insertContent(de.createText(" "),R.end);de.setSelection(q.end)})}catch(de){console.warn("[SEIPro] escrita interativa: falha ao inserir",de?.message)}M.editing.view.focus()},{priority:"highest"}),P._seiProEscrita=!0,!0}let w={lista:null,itens:[],indice:0,gatilho:null,editor:null,seq:0,scrollJanelaLigado:!1},E=()=>e.win.CKEDITOR;function S(A){let P=A.getSelection()?.getRanges()[0];if(!P?.collapsed)return null;P=P.clone();let L=P.startPath(),N=L.block||L.blockLimit;return N?(P.setStartAt(N,E().POSITION_AFTER_START),P.cloneContents().$.textContent):null}function D(){w.lista&&(w.lista.remove(),w.lista=null),w.itens=[],w.indice=0,w.gatilho=null,w.seq++}function H(A){try{let M=A.window.$,P=M.getSelection();if(!P?.rangeCount)return null;let L=P.getRangeAt(0).cloneRange(),N=L.getClientRects(),z=N.length?N[N.length-1]:null;(!z||!z.width&&!z.height)&&L.startContainer.nodeType===3&&L.startOffset>0&&(L.setStart(L.startContainer,L.startOffset-1),N=L.getClientRects(),z=N.length?N[N.length-1]:null),z||(z=L.startContainer.nodeType===1?L.startContainer.getBoundingClientRect():L.startContainer.parentNode.getBoundingClientRect());let Q=M.frameElement?M.frameElement.getBoundingClientRect():{left:0,top:0};return{left:Q.left+z.right,top:Q.top+z.top,bottom:Q.top+z.bottom}}catch{return null}}function O(A){if(!w.lista||!w.itens.length)return;let M=w.itens.length;w.indice=(A+M)%M;let P=w.lista.querySelectorAll("li[data-i]");Array.prototype.forEach.call(P,N=>N.classList.toggle("ativo",Number(N.getAttribute("data-i"))===w.indice));let L=P[w.indice];L?.scrollIntoView&&L.scrollIntoView({block:"nearest"})}let $=A=>A.target?.closest?.("li[data-i]")??null;function B(A,M){if(k(),!w.lista){let Z=n.createElement("ul");Z.className="seipro-escrita-lista",Z.addEventListener("mousedown",ue=>{ue.preventDefault();let de=$(ue);de&&V(Number(de.getAttribute("data-i")))}),Z.addEventListener("mouseover",ue=>{let de=$(ue);de&&O(Number(de.getAttribute("data-i")))}),n.body.appendChild(Z),w.lista=Z}let P=w.lista;for(;P.firstChild;)P.removeChild(P.firstChild);if(w.itens=M,w.indice=0,!M.length){let Z=n.createElement("li");Z.className="vazio",Z.textContent="Nenhum resultado encontrado",P.appendChild(Z)}M.forEach((Z,ue)=>{let de=n.createElement("li");de.setAttribute("data-i",String(ue)),de.appendChild(f(Z)),P.appendChild(de)}),O(0);let L=H(A);if(!L){D();return}let N=P.offsetHeight||0,z=P.offsetWidth||0,Q=e.win.innerHeight||Number.POSITIVE_INFINITY,X=e.win.innerWidth||Number.POSITIVE_INFINITY,oe=L.bottom+4+N>Q&&L.top-4-N>0?L.top-4-N:L.bottom+4,ie=Math.max(4,Math.min(L.left,X-z-8));P.style.top=`${oe}px`,P.style.left=`${ie}px`}function G(A,M){let P=A.window.$,L=P.getSelection();if(!L?.rangeCount)return!1;let N=L.getRangeAt(0),z=N.startContainer,Q=N.startOffset;if(z.nodeType!==3){let ae=z,R=Q>0?ae.childNodes[Q-1]??null:null;for(;R&&R.nodeType!==3&&R.lastChild;)R=R.lastChild;if(R?.nodeType!==3)return!1;z=R,Q=z.data.length}let X=z.parentNode;for(;X&&X.nodeType===1&&!/^(P|DIV|LI|TD|TH|H[1-6]|BODY|BLOCKQUOTE)$/.test(X.nodeName);)X=X.parentNode;let oe=P.document.createTreeWalker(X||P.document.body,4,null);oe.currentNode=z;let ie=M;for(;ie>Q;){ie-=Q;let ae=oe.previousNode();if(!ae)return!1;z=ae,Q=ae.data.length}let Z=P.document.createRange();Z.setStart(z,Q-ie),Z.setEnd(N.endContainer,N.endOffset);let ue=A.createRange(),de=E().dom.node;return ue.setStart(new de(Z.startContainer),Z.startOffset),ue.setEnd(new de(Z.endContainer),Z.endOffset),ue.select(),!0}function V(A){let M=w.itens[A],P=w.gatilho,L=w.editor;D(),!(!M||!P||!L)&&t.withEdit(L,()=>{G(L,1+P.consulta.length)&&t.insertHtml(L,`${M.html}&nbsp;`)})}function W(A){if(!(!A||A._seiProEscrita)){A._seiProEscrita=!0,A.on("blur",()=>D()),A.on("destroy",()=>D());try{A.window.$.addEventListener("scroll",D,!0)}catch{}w.scrollJanelaLigado||(w.scrollJanelaLigado=!0,e.win.addEventListener("scroll",()=>{w.lista&&D()},!0))}}function _(A,M){let P=A;return!w.lista||w.editor!==P?!1:M===40?(O(w.indice+1),!0):M===38?(O(w.indice-1),!0):M===27?(D(),!0):M===13||M===9?w.itens.length?(V(w.indice),!0):(D(),!1):!1}let C=A=>{try{return!!A.readOnly}catch{return!1}};function p(A){let M=A;if(!M||!l()||C(M)){D();return}W(M);let P;try{P=S(M)}catch{P=null}let L=P?Ar(P):null;if(!L){D();return}if(w.gatilho&&w.editor===M&&w.gatilho.marcador===L.marcador&&w.gatilho.consulta===L.consulta&&w.gatilho.inicio===L.inicio)return;let N=++w.seq;c(L.marcador,L.consulta).then(z=>{if(N===w.seq){if(!z.length&&(L.marcador==="@"||!L.consulta)){D();return}w.gatilho=L,w.editor=M,B(M,z),w.seq=N}})}let h={detectarGatilho:Ar,buscar:c,provedores:b,instalarCK5:x,ck4Tecla:_,ck4AoDigitar:p,ck4Fechar:D},T=!1;return{api:h,iniciar:()=>{T||(T=!0,t.waitReady(3e4).then(()=>{if(t.versao!==5)return;let A=t.getInstance();x(A)||console.warn("[SEIPro] escrita interativa: CK5 sem plugin Mention")}).catch(()=>{}))}}}var Ir={id:"escrita-interativa",globais:e=>({SeiProEscritaInterativa:Pr(e).api}),iniciar:e=>Pr(e).iniciar()};var Yo="spro_editor_folha",_r="seipro-folha-editor",vo="data-spro-folha-editor";function yi(e){return`html:root, html:root body, html:root body.cke_editable.cke_editable.cke_editable, html:root body[contenteditable] { background-color: ${e} !important; background-image: none !important; }
`}function Ei(e){let o=`html[${vo}]`,t=`[${vo}]`,n=e?"#141619":"#f3f4f7",r=e?"#2a2d33":"#e3e6ee",i=e?"#202123":"#ffffff",l="rgba(20, 25, 50, .13)",u=`14px 0 24px -14px ${l}, -14px 0 24px -14px ${l}`,a=`0 14px 24px -14px ${l}`,d=`${o} .cke_contents[data-spro-folha]`;return`${o} #divEditores, ${o} .cke_inner, ${o} .cke { background-color: ${n} !important; }
${o} #divEditores { padding-bottom: 28px; }
${d} { max-width: 828px; margin: 0 auto; padding: 0 56px; background-color: ${i} !important; border: 0 solid ${r}; border-width: 0 1px; box-shadow: ${u}; clip-path: inset(0 -30px); }
${d}[data-spro-folha~="primeira"] { margin-top: 24px; padding-top: 40px; border-top-width: 1px; border-radius: 12px 12px 0 0; }
${d}[data-spro-folha~="ultima"] { padding-bottom: 40px; border-bottom-width: 1px; border-radius: 0 0 12px 12px; box-shadow: ${u}, ${a}; clip-path: inset(0 -30px -30px); }
${d}[data-spro-folha~="primeira"][data-spro-folha~="ultima"] { border-radius: 12px; }
@media (max-width: 1000px) { ${d} { padding-left: 20px; padding-right: 20px; } }
${o} .infra-editor__editor-completo { background-color: ${n} !important; }
${o} .infra-editor__editable-inner-container { box-sizing: border-box; width: min(940px, calc(100% - 24px)); margin: 28px auto; padding: 0; background-color: ${i} !important; border: 1px solid ${r}; border-radius: 12px; box-shadow: 0 1px 2px rgba(20, 25, 50, .08), 0 8px 28px rgba(20, 25, 50, .12); }
${o} .infra-editor__editable-inner-container > .ck-content { box-sizing: border-box; width: 100%; max-width: none; margin: 0 !important; padding: 12px 56px !important; background-color: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
${o} .infra-editor__editable-inner-container > .ck-content:first-child { padding-top: 40px !important; }
${o} .infra-editor__editable-inner-container > .ck-content:last-child { padding-bottom: 40px !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editor-completo { background-color: #141619 !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editable-inner-container { background-color: #202123 !important; border-color: #2a2d33; }
`}function Mr(e,o){if(!e.head||(e.querySelector(`style[data-style="${_r}"]`)?.remove(),!o))return;let t=e.createElement("style");t.setAttribute("data-style",_r),t.textContent=o,e.head.append(t)}function Lr(e,o,t="#ffffff"){if(!e?.style)return;let n=e.getAttribute("data-spro-folha-bg");if(o)n===null&&e.setAttribute("data-spro-folha-bg",`${e.style.getPropertyValue("background-color")}|${e.style.getPropertyPriority("background-color")}`),e.style.setProperty("background-color",t,"important");else if(n!==null){let[r,i]=n.split("|");e.removeAttribute("data-spro-folha-bg"),e.style.removeProperty("background-color"),r&&e.style.setProperty("background-color",r,i||"")}}var Rr={id:"folha-papel",globais(e){let o=e.doc,t=()=>!!e.win.localStorage?.getItem(Yo),n=()=>!!e.win.localStorage?.getItem("darkModePro")||o.documentElement.getAttribute("data-spro-tema")==="escuro",r=!1;function i(a){for(let d of o.querySelectorAll("iframe.cke_wysiwyg_frame")){let s=d.contentDocument;if(!s?.head)continue;let m=n()?"#202123":"#ffffff";Mr(s,a?yi(m):null),Lr(s.documentElement,a,m),Lr(s.body,a,m)}}function l(a){let d=[...o.querySelectorAll(".cke_contents")];d.forEach((s,m)=>{if(!a){s.removeAttribute("data-spro-folha");return}let y=[m===0?"primeira":"",m===d.length-1?"ultima":""].filter(Boolean);s.setAttribute("data-spro-folha",y.join(" ")||"meio")})}function u(a){Mr(o,a?Ei(n()):null),i(a),l(a),a?o.documentElement.setAttribute(vo,""):o.documentElement.removeAttribute(vo);for(let d of o.querySelectorAll(".getPaperViewButtom"))d.classList.toggle("cke_button_on",a),d.classList.toggle("cke_button_off",!a),d.setAttribute("aria-pressed",a?"true":"false")}return{aplicarFolhaEditorPro:u,getPaperViewButtom(a){let d=!t();d?e.win.localStorage.setItem(Yo,"1"):e.win.localStorage.removeItem(Yo),u(d)},initFolhaEditorPro(){let a=e.win.CKEDITOR;if(typeof a?.on=="function"&&!r){r=!0;let d=s=>s.on("contentDom",()=>t()&&i(!0));for(let s of Object.values(a.instances??{}))d(s);a.on("instanceReady",s=>d(s.editor))}u(t())}}}};function ki(e){if(!e)return 16;let o=Number.parseFloat(e.ownerDocument.defaultView?.getComputedStyle?.(e)?.fontSize??"");return Number.isNaN(o)?16:o}var Dr={id:"font-size",globais:e=>({changeFontSize(o,t){let n=e.adaptador.getInstance(o);if(!n)return;let r=e.adaptador.getSelectedHtml(n);if(!r||r.trim()===""){Y(e.doc,"Selecione um texto para alterar o tamanho da fonte");return}let i=ki(e.adaptador.getSelectionElement(n)),l=t==="up"?i+2:i-2;l>7&&l<70&&e.adaptador.withEdit(n,()=>{e.adaptador.versao===4?e.adaptador.applyStyle(n,{element:"span",attributes:{style:`font-size: ${l}px`}}):e.adaptador.insertHtml(n,`<span style="font-size: ${l}px">${r}</span>`)})}})};var xo=/^(p|span|a|div|section|font|strong|b|em|i|u|s|strike|sub|sup|br|hr|img|style|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|ul|ol|li|dl|dt|dd|blockquote|pre|code|h1|h2|h3|h4|h5|h6)$/,wi=[{name:xo,attributes:!0},{name:xo,classes:!0},{name:xo,styles:!0}],io=e=>e.split("").join("[\\t\\n\\r]*"),et=new RegExp(`^[\\s\\x00-\\x20]*(${io("javascript")}|${io("vbscript")}|${io("livescript")}|${io("data")}[\\t\\n\\r\\s]*:[\\t\\n\\r\\s]*${io("text/html")})`,"i"),Ai=[{name:/[\s\S]+/,attributes:[{key:/^on/i,value:!0}]},{name:/[\s\S]+/,attributes:[{key:/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,value:et}]}];function Ke(e,o){console.log("%c[SEIPro/GHS]","color:#3f51b5;font-weight:bold;",e,o===void 0?"":o)}function so(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}var Ci=e=>!!(e?.model&&e.editing&&e.conversion),Si=e=>so(e,"EstiloEditing")?.estilos??{},Nr=(e,o)=>Object.hasOwn(e,o);function Or(e,o){let t=so(e,"GeneralHtmlSupport");if(typeof t?.getGhsAttributeNameForElement=="function")try{return t.getGhsAttributeNameForElement(o)}catch{}return`html${o.charAt(0).toUpperCase()}${o.slice(1)}Attributes`}function Pi(e,o){let t=e?.getAttribute?.(o)?.classes;return t?Array.isArray(t)?[...t]:Object.keys(t):[]}function Ti(e,o,t){if(!o?.is?.("element"))return;let n=t.mapper.toViewElement(o);if(!n)return;let r=Si(e),i=o.getAttribute("estilo"),l=Pi(o,Or(e,"p")),u=t.writer,a=[];try{a=Array.from(n.getClassNames())}catch{}for(let d of a)d!==i&&Nr(r,d)&&u.removeClass(d,n);for(let d of l)Nr(r,d)||u.addClass(d,n);i&&u.addClass(i,n)}function Ii(e){if(e.__seiProGhsConversor)return;e.__seiProGhsConversor=!0;let o=["attribute:estilo:paragraph",`attribute:${Or(e,"p")}:paragraph`];e.conversion.for("downcast").add(t=>{for(let n of o)t.on(n,(r,i,l)=>{try{Ti(e,i.item,l)}catch{}},{priority:"lowest"})})}function _i(e){try{return Array.from(e.model.markers).some(o=>/coment/i.test(o.name))}catch{return!1}}function Hr(e){try{return e.model.document.selection.getFirstPosition()?.root?.rootName??null}catch{return null}}function Mi(e,o){try{let t=o?e.ui.getEditableElement(o):null;return!!t&&!t.classList.contains("ck-read-only")&&!t.classList.contains("infra-editor__readonly")}catch{return!1}}function Li(e){try{return e.model.document.getRootNames().find(t=>{let n=e.ui.getEditableElement(t);return!!n&&(n.classList.contains("infra-editor__secao-principal")||n.getAttribute("aria-label")==="Corpo do Texto")})??null}catch{return null}}function Ri(e,o){try{let t=Mi(e,o)?o:Li(e);if(!t||Hr(e)===t)return;let n=e.model.document.getRoot(t);n&&e.model.change(r=>r.setSelection(r.createPositionAt(n,0)))}catch{}}function qr(e,o){let t=so(o,"Salvar"),n=t?!!t.isDirty:!1;try{e()}finally{if(t&&!n)try{t.resetDirty()}catch{}}}function Di(e){try{return e.model.document.history.getOperations().some(o=>o.batch?.isUndoable)}catch{return!0}}function Ni(e,o){let t=e.getFullData({seiProInterno:!0}),n=o.INFRA_EDITOR_CONFIG?.initialData;return!n||typeof n!="object"||Di(e)?t:Object.fromEntries(Object.keys(t).map(r=>[r,typeof n[r]=="string"?n[r]:t[r]]))}function qi(e,o,t){try{let n=t??e.adaptador.getSelectionParagraph(o);if(!n)return null;if(typeof n.is=="function"&&n.is("element"))return n;let r=n.jquery?n.get(0):n;if(r?.nodeType!==1)return null;let i=o.editing.view.domConverter.mapDomToView(r);return i?o.editing.mapper.toModelElement(i):null}catch{return null}}function $i(e,o){try{return e.editing.mapper.toViewElement(o)?.name??null}catch{return null}}function $r(e){let o=i=>i??e.adaptador.getInstance();function t(i){let l=o(i);if(!Ci(l))return!1;if(l.__seiProGhsLiberado)return!0;let u=so(l,"DataFilter");if(!u)return Ke("DataFilter (GHS) ausente neste editor; nada a liberar"),!1;try{u.allowElement({name:xo,attributes:!0,classes:!0,styles:!0});for(let a of wi)u.allowAttributes(a);if(typeof u.disallowAttributes=="function")for(let a of Ai)u.disallowAttributes(a)}catch(a){return Ke("falha ao liberar o GHS",a),!1}return l.__seiProGhsLiberado=!0,Ii(l),!0}function n(i){let l=o(i);if(!t(l)||typeof l.getFullData!="function")return!1;let u=!0,a=Hr(l);return qr(()=>{try{l.data.set(Ni(l,e.win)),Ri(l,a)}catch(d){Ke("falha ao reprocessar o conteudo",d),u=!1}},l),u}function r(i,l,u){let a=o(i);if(!t(a))return!1;let d=so(a,"GeneralHtmlSupport"),s=qi(e,a,l),m=s?$i(a,s):null;if(!d||!s||!m)return!1;try{return u(d,m,s),!0}catch(y){return Ke("falha ao aplicar no model",y),!1}}return{liberar:t,aplicarRegras:n,semSujar:(i,l)=>qr(i,o(l)),estaLiberado:i=>!!o(i)?.__seiProGhsLiberado,addClasse:(i,l,u)=>r(u,i,(a,d,s)=>a.addModelHtmlClass(d,l,s)),removeClasse:(i,l,u)=>r(u,i,(a,d,s)=>a.removeModelHtmlClass(d,l,s)),setEstilos:(i,l,u)=>r(u,i,(a,d,s)=>a.setModelHtmlStyles(d,l,s)),setAtributos:(i,l,u)=>r(u,i,(a,d,s)=>a.setModelHtmlAttributes(d,l,s))}}var zr={id:"ghs-unlock",globais:e=>({SeiProGhs:$r(e)}),iniciar(e){if(e.adaptador.versao!==5)return;let o=$r(e),t=e.adaptador.getInstance();if(!(!t||!o.liberar(t))){if(e.win.SEIPRO_GHS_AUTO===!1||_i(t)){Ke("regras liberadas (ativacao no pr\xF3ximo data.set)");return}o.aplicarRegras(t)&&Ke("classes, estilos e atributos liberados no editor")}}};var Br="\u{1F5A8}\uFE0F * CONFIGURA\xC7\xD5ES DE IMPRESS\xC3O",Oi="Configura\xE7\xF5es de impress\xE3o (r\xF3tulo recuperado pelo SEI Pro)",Fr='style[data-style="seipro-imagebg-print"]',jr="dialogPageImageBackground",Kr=[["landscape","Paisagem"],["portrait","Retrato"]],Jr=[["A5","A5"],["A4","A4"],["A3","A3"],["tabloid","Tabloid"],["letter","Letter"],["legal","Legal"]],Xr=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],Zr=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],Yr=["Helvetica","Arial","Arial Black","Calibri","Verdana","Tahoma","Trebuchet MS","Impact","Gill Sans","Times New Roman","Georgia","Palatino","Baskerville","Andal\xE9 Mono","Courier","Lucida","Monaco","Bradley Hand","Brush Script MT","Luminari","Comic Sans MS"],en=[["top center","Topo Centralizada \u2238"],["top right","Top Direito \u25F3"],["top left","Top Esquerdo \u25F0"],["bottom center","Inferior Centralizado \u2A66"],["bottom right","Inferior Direito \u25F2"],["bottom left","Inferior Esquerdo \u25F1"],["center center","Meio Direito \u27E5"],["center left","Meio Esquerdo \u27E4"]],on=[["cover","Capa (cover)"],["contain","Contida (contain)"]],tn=[["no-repeat","Sem repeti\xE7\xE3o"],["repeat-x","Repeti\xE7\xE3o horizontal"],["repeat-y","Repeti\xE7\xE3o vertical"],["repeat","Repeti\xE7\xE3o vertical e horizontal"],["round","Comprimida ou estivada"],["space","Repeti\xE7\xE3o em corte"]],rn=[["background","Imagem de fundo"],["page_cover","Imagem como capa de livro"]],Ee={primeirapg:!1,cabecalho:"",rodape:"",visivel:!0,reducao:!0,layout:"portrait",papel:"A4",margem:"0cm",padding:"3cm 2cm 3cm 2cm",escala:"100",fonte:"Calibri",posicao:"top center",disposicao:"contain",utilizacao:"background",repeticao:"no-repeat"},Qr={A5:[148,210],A4:[210,297],A3:[297,420],tabloid:[279,432],letter:[215.9,279.4],legal:[216,356]},Hi={"A4 landscape":"21cm","A4 portrait":"29.7cm","letter landscape":"21.59cm","letter portrait":"27.94cm","legal landscape":"21.6cm","legal portrait":"35.6cm","tabloid landscape":"27.9cm","tabloid portrait":"43.2cm","A5 landscape":"14.8cm","A5 portrait":"21cm","A3 landscape":"29.7cm","A3 portrait":"42cm"},zi=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut mi lacus. Nulla et metus finibus, pretium enim at, ultrices dui. Aliquam ut mauris convallis, eleifend orci quis, pulvinar augue. Aenean ultrices malesuada ante, non tempor sem placerat in. Nunc ultrices odio ut lorem gravida volutpat. Praesent sed arcu sollicitudin, molestie urna eget, consectetur nulla. Ut sed orci mollis, consequat tortor sed, congue leo.","Donec ac auctor libero, eu rutrum libero. Nunc sollicitudin felis tempor, convallis augue vitae, tincidunt elit. In quis volutpat erat. Phasellus feugiat purus porta libero vehicula sodales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Interdum et malesuada fames ac ante ipsum primis in faucibus.","Sed convallis ante leo, eu rhoncus nisi dignissim a. Nullam convallis magna sed magna consectetur, nec gravida velit suscipit. Donec sit amet mi ut massa dapibus imperdiet nec quis eros. Vestibulum fringilla mattis metus at lobortis."],Fe=e=>e.map(o=>o[0]),$e=(e,o,t)=>typeof e=="string"&&o.includes(e)?e:t;function nn(e){let o=Number(String(e??"").trim());return Number.isFinite(o)&&o>0&&o<=1e3?String(o):Ee.escala}function tt(e){let o=Ee,t=(r,i)=>typeof r=="boolean"?r:i,n=r=>typeof r=="string"?r:typeof r=="number"?String(r):"";return{primeirapg:t(e.primeirapg,o.primeirapg),cabecalho:n(e.cabecalho),rodape:n(e.rodape),visivel:t(e.visivel,o.visivel),reducao:t(e.reducao,o.reducao),layout:$e(e.layout,Fe(Kr),o.layout),papel:$e(e.papel,Fe(Jr),o.papel),margem:$e(e.margem,Fe(Xr),o.margem),padding:$e(e.padding,Fe(Zr),o.padding),escala:nn(e.escala),fonte:$e(e.fonte,Yr,o.fonte),posicao:$e(e.posicao,Fe(en),o.posicao),disposicao:$e(e.disposicao,Fe(on),o.disposicao),utilizacao:$e(e.utilizacao,Fe(rn),o.utilizacao),repeticao:$e(e.repeticao,Fe(tn),o.repeticao)}}function Ur(e,o){let[t,n]=Qr[e]??Qr.A4;return o==="landscape"?[n,t]:[t,n]}function Vr(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").replace(/</g,"\\3c ")}function ot(e){return/^(data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*[;,][^"'()<>\s\\]*|https?:\/\/[^"'()<>\s\\]+)$/i.test(e)}function Bi(e,o){let t=o.cabecalho===""?"":`body:before { display: block; position: fixed; text-align: center; content: "${Vr(o.cabecalho)}"; top: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,n=o.rodape===""?"":`body:after { display: block; position: fixed; text-align: center; content: "${Vr(o.rodape)}"; bottom: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,r="";if(o.utilizacao==="page_cover"){let i=Hi[`${o.papel} ${o.layout}`];i&&(r=`padding-top: ${i} !important;`)}return`.imgBgAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; } html.dark-mode .imgBgAncora, html.dark-mode .imgBgAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; } body.cke_editable .imgBgAncora:after { content: " [delete isto para remover]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; } @media print {   @page${o.primeirapg?":first":""} { size: ${o.papel} ${o.layout}; margin: ${o.margem}; }`+(o.visivel?"":" }")+`   body p, body p * { font-size: ${o.escala}% !important; font-family: ${o.fonte} !important; }   .imgBgAncora { display: none; }   body { padding: ${o.padding}; ${r} background-position: ${o.posicao}; background-size: ${o.disposicao}; background-repeat: ${o.repeticao}; background-image: url("${e}"); }   ${t}   ${n}`+(o.visivel?" }":"")}function Fi(e){let o=[`Layout: ${e.layout==="portrait"?"Retrato":"Paisagem"}`,`Tamanho do Papel: ${e.papel}`,`Escala (%): ${e.escala}`,`Margens Externas: ${e.margem}`,`Margens Internas: ${e.padding}`,`Fonte: ${e.fonte}`,`Posi\xE7\xE3o da Imagem: ${e.posicao}`,`Disposi\xE7\xE3o da Imagem: ${e.disposicao}`,`Repeti\xE7\xE3o da Imagem: ${e.repeticao}`,`Utiliza\xE7\xE3o da Imagem: ${e.utilizacao==="page_cover"?"Imagem como capa de livro":"Imagem de fundo"}`];return e.cabecalho&&o.push(`Texto do Cabe\xE7alho: ${e.cabecalho}`),e.rodape&&o.push(`Texto do Rodap\xE9: ${e.rodape}`),o.push(`Vis\xEDvel apenas ao imprimir: ${e.visivel?"Sim":"N\xE3o"}`),o.push(`Aplicar apenas na primeira p\xE1gina: ${e.primeirapg?"Sim":"N\xE3o"}`),o.push(`Reduzir qualidade da imagem: ${e.reducao?"Sim":"N\xE3o"}`),o.join(`
`)}function Gr(e){let o=n=>e.getAttribute(`data-${n}`)??void 0,t=n=>{let r=o(n);return r===void 0?void 0:r==="true"};return tt({primeirapg:t("primeirapg"),cabecalho:o("cabecalho"),rodape:o("rodape"),visivel:t("visivel"),reducao:t("reducao"),layout:o("layout"),papel:o("papel"),margem:o("margem"),padding:o("padding"),escala:o("escala"),fonte:o("fonte"),posicao:o("posicao"),disposicao:o("disposicao"),utilizacao:o("utilizacao"),repeticao:o("repeticao")})}function Wr(e){if(!e?.querySelector||e.querySelector(".imgBgAncora")||!e.querySelector("style"))return!1;let o=e.cloneNode(!0);for(let t of Array.from(o.querySelectorAll("style")))t.remove();return(o.textContent??"").replace(/[\s\u00a0]/g,"")===""}var rt={id:"image-background",globais(e){let o=e.adaptador,t=e.win,n=_=>Y(e.doc,_),r=null,i=_=>_??e.doc.querySelector(`#${jr}`)??e.doc,l=(_,C)=>_.querySelector(`#${C}`),u=(_,C)=>l(_,C)?.value??"",a=(_,C,p)=>{let h=l(_,C);h&&(h.value=p)},d=(_,C)=>{let p=l(_,C);return!!p&&(typeof p.checked=="boolean"?p.checked:p.hasAttribute("checked"))},s=(_,C,p)=>{let h=l(_,C);h&&(h.checked=p,p?h.setAttribute("checked",""):h.removeAttribute("checked"))};function m(_,C,p){return g("select",{id:_,class:_},...C.map(([h,T])=>g("option",{value:h,selected:h===p},T)))}function y(){let[_,C]=Ur(Ee.papel,Ee.layout),p=[];return zi.forEach((h,T)=>{T>0&&p.push(g("br")),p.push(h)}),g("div",{class:"spro-pagina-previa"},g("div",{class:"spro-previa papel"},g("div",{id:"boxBgPreview",style:`text-align:left;width:${_}px;height:${C}px;margin:18px auto;background:#fff;border:1px solid rgb(204,204,204);border-radius:5px;box-shadow:rgb(219,219,219) 0px 6px 5px -5px;overflow:hidden;font-size:100%;`},g("div",{id:"imgBgPreview",style:"padding:30px 20px;"},g("p",{style:"font-family:Calibri;color:rgb(119,119,119);font-size:100%;white-space:pre-line;"},...p)))))}function v(_){let C=l(_,"boxBgPreview"),p=l(_,"imgBgPreview");if(!C||!p)return;let[h,T]=Ur(u(_,"tipoPapel"),u(_,"tipoLayout"));C.style.setProperty("width",`${h}px`),C.style.setProperty("height",`${T}px`);let I=C.querySelector("p");I&&(I.style.setProperty("font-size",`${nn(u(_,"tipoEscala"))}%`),I.style.setProperty("font-family",u(_,"tipoFonte")),I.style.setProperty("visibility",u(_,"tipoUtilizacao")==="page_cover"?"hidden":"visible")),p.style.setProperty("background-position",u(_,"tipoPosicao")),p.style.setProperty("background-size",u(_,"tipoDisposicao")),p.style.setProperty("background-repeat",u(_,"tipoRepeticao"));let A=M=>M==="3cm 2cm 3cm 2cm"?"30px 20px":M==="1cm 1cm 1cm 1cm"?"10px":"0";p.style.setProperty("padding",A(u(_,"tipoPadding"))),p.style.setProperty("margin",A(u(_,"tipoMargem")))}function b(_,C){let p=i(_),h=l(p,"imgBgPreview");E(p,C,!1,T=>{h&&ot(T)&&h.style.setProperty("background-image",`url("${T}")`)})}function c(_,C){try{if(C){let h=C.querySelector("style");if(h||(h=C.closest("p")?.querySelector("style")??null),h)return h.textContent??""}let p=o.findInBody(_,Fr)[0];if(p)return p.textContent??""}catch{}return""}function f(_){return o.findInBody(_,".imgBgAncora")[0]}function k(_,C){let p=C??r??o.getInstance(),h=i(_),T=l(h,"imgBgPreview");if(!p)return T?.style.setProperty("background-image","none"),!1;let I=f(p),A=I?Gr(I):null,M=c(p,I).match(/\((.*?)\)/),P=M?.[1]?M[1].replace(/('|")/g,""):"";return P&&ot(P)?(T?.style.setProperty("background-image",`url("${P}")`),A&&(T?.style.setProperty("background-position",A.posicao),T?.style.setProperty("background-size",A.disposicao),T?.style.setProperty("background-repeat",A.repeticao)),P):(T?.style.setProperty("background-image","none"),!1)}function x(_,C){let p=C??r??o.getInstance(),h=i(_),T=p?f(p):void 0,I=T?Gr(T):Ee,A=l(h,"fileInputImportImage");A&&(A.value=""),a(h,"tipoLayout",I.layout),a(h,"tipoPapel",I.papel),a(h,"tipoEscala",I.escala),a(h,"tipoMargem",I.margem),a(h,"tipoPadding",I.padding),a(h,"tipoFonte",I.fonte),a(h,"tipoPosicao",I.posicao),a(h,"tipoDisposicao",I.disposicao),a(h,"textoCabecalho",I.cabecalho),a(h,"textoRodape",I.rodape),s(h,"visibleOnPrint",I.visivel),s(h,"onlyFirst",I.primeirapg),s(h,"reduceQualityImg",I.reducao),a(h,"tipoRepeticao",I.repeticao),a(h,"tipoUtilizacao",I.utilizacao),v(h),p&&k(h,p),b(h,p)}function w(_){return tt({primeirapg:d(_,"onlyFirst"),cabecalho:u(_,"textoCabecalho"),rodape:u(_,"textoRodape"),visivel:d(_,"visibleOnPrint"),reducao:d(_,"reduceQualityImg"),layout:u(_,"tipoLayout"),papel:u(_,"tipoPapel"),margem:u(_,"tipoMargem"),padding:u(_,"tipoPadding"),escala:u(_,"tipoEscala"),fonte:u(_,"tipoFonte"),posicao:u(_,"tipoPosicao"),disposicao:u(_,"tipoDisposicao"),utilizacao:u(_,"tipoUtilizacao"),repeticao:u(_,"tipoRepeticao")})}function E(_,C,p=!1,h){let T=C??r??o.getInstance(),I=i(_),A=T?k(I,T):!1,M=l(I,"fileInputImportImage")?.files?.[0],P=w(I);return M?M.type&&!/^image\//i.test(M.type)?(n("Escolha um arquivo de imagem."),!1):(S(M,P,h||void 0),!0):p&&A?($(A,P,T),!0):!p&&A&&typeof h=="function"?(h(A,P),!0):!1}function S(_,C,p){let h=new t.FileReader;h.onload=()=>{let T=String(h.result??"");if(!/^data:image\//i.test(T)){n("Escolha um arquivo de imagem.");return}if(Number(t.qualidadeImagens??0)>0&&C.reducao&&typeof t.qualityImages=="function"){let A=e.doc.createElement("img");A.className="img-base64",A.onload=()=>{try{t.qualityImages?.(A,A)}catch{}let M=0,P=()=>{M+=1;let L=A.getAttribute("src")??T;L!==T||M>=50?p?.(L,C):setTimeout(P,60)};setTimeout(P,60)},A.src=T}else setTimeout(()=>p?.(T,C),10)},h.onerror=()=>n("N\xE3o foi poss\xEDvel ler a imagem."),h.readAsDataURL(_)}function D(_){let C=e.win.DOMParser??globalThis.DOMParser;return new C().parseFromString(`<!doctype html><html><body>${_}</body></html>`,"text/html")}function H(_,C,p){let h=_.createElement("p");h.setAttribute("class","Tabela_Texto_Alinhado_Esquerda");let T=_.createElement("span");T.setAttribute("class","imgBgAncora"),T.setAttribute("title",Fi(p));let I=[["cabecalho",p.cabecalho],["rodape",p.rodape],["primeirapg",String(p.primeirapg)],["visivel",String(p.visivel)],["reducao",String(p.reducao)],["layout",p.layout],["papel",p.papel],["margem",p.margem],["padding",p.padding],["escala",p.escala],["fonte",p.fonte],["posicao",p.posicao],["disposicao",p.disposicao],["utilizacao",p.utilizacao],["repeticao",p.repeticao]];for(let[M,P]of I)T.setAttribute(`data-${M}`,P);T.append(_.createTextNode(Br));let A=_.createElement("style");return A.setAttribute("data-style","seipro-imagebg-print"),A.setAttribute("type","text/css"),A.append(_.createTextNode(Bi(C,p))),h.append(T,A),h}function O(_){let C=f(_);if(!C)return;let p=[0,1,0,1];C.style.setProperty("transition","opacity .1s"),p.forEach((h,T)=>{setTimeout(()=>{C.style.setProperty("opacity",String(h)),T===p.length-1&&(C.style.removeProperty("opacity"),C.style.removeProperty("transition"))},T*100)});try{C.scrollIntoView?.()}catch{}}function $(_,C,p){let h=p??r??o.getInstance();if(!h)return;if(!ot(_)){n("Imagem de fundo inv\xE1lida: use uma imagem do computador (PNG, JPG ou SVG).");return}if(o.somenteLeitura(h)){o.recusarEscrita();return}let T=tt(C);o.focus(h),o.saveSnapshot(h),o.transformBodyHtml(h,I=>{let A=D(I),M=A.body,P=M.querySelector(".imgBgAncora");P&&(P.closest("p")??P).remove();for(let L of Array.from(M.querySelectorAll(Fr)))(L.closest("p")??L).remove();return M.prepend(H(A,_,T)),M.innerHTML}),o.saveSnapshot(h),t.enableButtonSavePro?.(),setTimeout(()=>O(h),0)}function B(_){return o.findInBody(_,"style").some(C=>Wr(C.closest("p")))}function G(_){let C=_??o.getInstance();if(!C||!B(C))return!1;let p=()=>{o.transformBodyHtml(C,h=>{let T=D(h);for(let I of Array.from(T.body.querySelectorAll("p > style"))){let A=I.parentElement;if(!A||!Wr(A))continue;let M=T.createElement("span");M.setAttribute("class","imgBgAncora"),M.setAttribute("title",Oi),M.append(T.createTextNode(Br)),A.prepend(M)}return T.body.innerHTML})};return t.SeiProGhs?.semSujar?t.SeiProGhs.semSujar(p,C):p(),!0}function V(_){let C=_??r??o.getInstance();if(!C)return;r=C;let p=g("input",{type:"file",id:"fileInputImportImage",accept:"image/*"}),h=g("input",{type:"number",step:"10",id:"tipoEscala",class:"tipoEscala",value:Ee.escala}),T=g("input",{type:"text",id:"textoCabecalho",class:"textoCabecalho",value:""}),I=g("input",{type:"text",id:"textoRodape",class:"textoRodape",value:""}),A=Yr.map(Q=>[Q,Q]),M=Re("Restaurar padr\xF5es",()=>x(N,C),{id:"resetImgBgLink"}),P=g("button",{type:"button",id:"okImgBg",class:"spro-botao primario",onclick:()=>{if(o.somenteLeitura(C)){o.recusarEscrita();return}if(!E(N,C,!0,(X,oe)=>$(X,oe,C))){l(N,"fileInputImportImage")?.files?.[0]||n("Selecione uma imagem para usar como fundo da p\xE1gina.");return}z.fechar()}},"OK"),L=re(j("Importar imagem (PNG, JPG ou SVG)",{para:"fileInputImportImage"},p),le("tres",j("Layout",{para:"tipoLayout"},m("tipoLayout",Kr,Ee.layout)),j("Tamanho do Papel",{para:"tipoPapel"},m("tipoPapel",Jr,Ee.papel)),j("Escala (%)",{para:"tipoEscala"},to(h,"%"))),le("tres",j("Margens Externas",{para:"tipoMargem"},m("tipoMargem",Xr,Ee.margem)),j("Margens Internas",{para:"tipoPadding"},m("tipoPadding",Zr,Ee.padding)),j("Fonte",{para:"tipoFonte"},m("tipoFonte",A,Ee.fonte))),le("tres",j("Posi\xE7\xE3o da Imagem",{para:"tipoPosicao"},m("tipoPosicao",en,Ee.posicao)),j("Disposi\xE7\xE3o da Imagem",{para:"tipoDisposicao"},m("tipoDisposicao",on,Ee.disposicao)),j("Repeti\xE7\xE3o da Imagem",{para:"tipoRepeticao"},m("tipoRepeticao",tn,Ee.repeticao))),le("tres",j("Utiliza\xE7\xE3o da Imagem",{para:"tipoUtilizacao"},m("tipoUtilizacao",rn,Ee.utilizacao)),j("Texto do Cabe\xE7alho",{para:"textoCabecalho"},T),j("Texto do Rodap\xE9",{para:"textoRodape"},I)),g("div",{class:"spro-checklist"},ge({id:"visibleOnPrint",class:"visibleOnPrint",checked:!0},"Vis\xEDvel apenas ao imprimir"),ge({id:"onlyFirst",class:"onlyFirst"},"Aplicar apenas na primeira p\xE1gina"),ge({id:"reduceQualityImg",class:"reduceQualityImg",checked:!0},"Reduzir qualidade da imagem")),g("div",{class:"spro-dialogo-rodape"},M,P)),N=g("div",{id:jr,class:"spro-lateral-imgbg"},L,y());for(let Q of Array.from(N.querySelectorAll("input, select")))Q.addEventListener("change",()=>{v(N),b(N,C)});h.addEventListener("input",()=>v(N));let z=te(e.doc,{titulo:"Adicionar Imagem de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",largura:960,conteudo:N});x(N,C)}function W(_){t.setParamEditor?.(_);let C=o.getInstance(_);if(!C){typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Aten\xE7\xE3o","exclamation-circle","Editor n\xE3o encontrado."):n("Editor n\xE3o encontrado.");return}r=C,V(C)}return{pageImageBackground:W,getDialogPageImageBackground:()=>{},openDialogPageImageBackground:V,getImagemBgOnEditor:k,resetOptionsImgBg:x,getPreviewImagePageBackground:b,getImagePageBackground:E,loadImagePageBackground:S,templateImagePageBackground:$,normalizeImgBgAncora:G}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.win,t=rt.globais(e),n=15,r=()=>{let i=e.adaptador.getInstance();if(i&&o.SeiProGhs?.estaLiberado?.(i)){t.normalizeImgBgAncora(i);return}n-=1,n>0&&setTimeout(r,200)};r()}};function an(e){return{onclick:e,onkeydown:o=>{let t=o.key;t!=="Enter"&&t!==" "||(o.preventDefault(),e(o))}}}function yo(e,o){return new Promise((t,n)=>{let r=new e.Image;r.crossOrigin="anonymous",r.onload=()=>{try{let i=e.document.createElement("canvas");i.width=r.width,i.height=r.height,i.getContext("2d")?.drawImage(r,0,0),t(i.toDataURL("image/png"))}catch(i){n(i)}},r.onerror=()=>n(new Error("imagem nao carregou")),r.src=o})}function ve(e){try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}}function nt(e){let o=Number.parseInt(String(e??""),10);return Number.isNaN(o)?60:Math.min(100,Math.max(1,o))}var sn={id:"image-quality",globais(e){let o=e.adaptador,t=e.win;function n(r){let i=o.getInstance(r);if(!i)return;let l=ro({id:"batchImgQualityRange",min:1,max:100,step:1,value:nt(t.qualidadeImagens)});l.addEventListener("input",()=>Qe(a,"batchImgQualityRange",`${l.value}%`));let u=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let s=Number(l.value);o.withEdit(i,()=>{for(let m of o.findInBody(i,"img"))t.qualityImages?.(m,m,s*.01)}),d.fechar()}},"Aplicar"),a=re(j("Qualidade da imagem",{para:"batchImgQualityRange",valor:`${l.value}%`},l),ce("Qualidade menor deixa o arquivo mais leve, com mais perda de nitidez. Vale para todas as imagens do documento."),g("div",{class:"spro-dialogo-rodape"},u)),d=te(e.doc,{titulo:"Reduzir qualidade das imagens",largura:460,conteudo:a})}return{openDialogBatchImgQuality:n,getDialogBatchImgQuality:()=>{}}}};var ji="Escolha um arquivo de imagem.",Qi="Escolha uma imagem ou informe a URL.",Ui="Informe uma URL de imagem v\xE1lida (http ou https).",Vi="N\xE3o foi poss\xEDvel converter a imagem da URL em base64 (o servidor da imagem n\xE3o permite a c\xF3pia). Baixe a imagem e envie o arquivo.",Gi="Na imagem centralizada (em bloco) o SEI 5 guarda s\xF3 o tamanho e o texto alternativo. Para margens, borda, filtro e alinhamento, escolha antes \u201CTexto ao redor\u201D na barra da imagem.";function Wi(e){return e>1099511627776?`${Math.round(e/1099511627776*100)/100} Tb`:e>1073741824?`${Math.round(e/1073741824*100)/100} Gb`:e>1048576?`${Math.round(e/1048576*100)/100} Mb`:`${Math.round(e/1024*100)/100} Kb`}function Ki(e){let o=e.replace(/\s+/g,"");if(!/^[A-Za-z0-9+/]*={0,2}$/.test(o))return null;let t=o.endsWith("==")?2:o.endsWith("=")?1:0;return Math.floor(o.length*3/4)-t}function Ji(e){let o=new Map;for(let t of(e.getAttribute("style")??"").split(";")){let n=t.indexOf(":");if(n<0)continue;let r=t.slice(0,n).trim().toLowerCase();r&&o.set(r,t.slice(n+1).trim())}return o}function ln(e,o,t){let n=`<img src="${ne(e)}"`;for(let[r,i]of Object.entries(o)){if(i===""){r==="alt"&&(n+=' alt=""');continue}n+=` ${r}="${ne(i)}"`}return t&&(n+=` style="${ne(t)}"`),`${n}>`}var Eo="data-cke-spro-comprimir",Xi=[{k:"width",attr:"width",css:"width:#;",minimo:1},{k:"height",attr:"height",css:"height:#;",minimo:1},{k:"maxwidth",attr:"maxwidth",css:"max-width:#;object-fit: contain;",minimo:1},{k:"maxheight",attr:"maxheight",css:"max-height:#;object-fit: contain;",minimo:1},{k:"vmargin",attr:"vspace",css:"margin-top:#;margin-bottom:#;",minimo:0},{k:"hmargin",attr:"hspace",css:"margin-left:#;margin-right:#;",minimo:0},{k:"align",attr:"align",css:""},{k:"filter",attr:"filter",css:""},{k:"border",attr:"border",css:"border:# solid black;",minimo:0}],cn={grayscale:"filter:grayscale(1);",blur:"filter:blur(3px);",shadow:"filter:drop-shadow(2px 4px 6px black);",invert:"filter:invert(1);",sepia:"filter:sepia(1);"},Zi=[["none","N\xE3o definido"],["top","Superior"],["bottom","Inferior"],["left","Esquerda"],["right","Direita"]],Yi=[["none","N\xE3o definido"],["grayscale","Escala de Cinza"],["blur","Borrado"],["shadow","Caixa Sombreada"],["invert","Cores Invertidas"],["sepia","Envelhecido"]],es=e=>e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1,dn={id:"image-base64",globais(e){let o=e.adaptador,t=e.win,n=p=>Y(e.doc,p),r=p=>{let h=Number.parseFloat(String(t.qualidadeImagens));return Number.isNaN(h)?p:h},i=()=>{let p=e.win.Image;return p?new p:e.doc.createElement("img")},l=p=>(e.imagemParaDataUri??(h=>yo(e.win,h)))(p),u=(p,h)=>p.querySelector(`#${h}`),a=(p,h)=>u(p,h)?.value??"",d=(p,h,T)=>{let I=u(p,h);I&&(I.value=T)},s=(p,h,T)=>{if(typeof T!="string"||T==="")return;let I=u(p,h);I&&(I.tagName==="SELECT"&&![...I.querySelectorAll("option")].some(A=>A.getAttribute("value")===T)||(I.value=T))},m=(p,h)=>{let T=p.querySelector("#b64_loading");T&&(T.textContent=h)};function y(p){let h=M=>a(p,M),T=M=>{let P=Number.parseInt(M,10);return Number.isNaN(P)?0:P},[I,A]=[h("b64_width"),h("b64_height")];return{w:T(I),h:T(A),uw:I.includes("%")?"%":"px",uh:A.includes("%")?"%":"px"}}function v(p,h,T){let I=y(p),A="px";T==="width"?(I.uw==="%"&&(A="%"),I.h=Math.round(I.w/h.imgScal)):(I.uh==="%"&&(A="%"),I.w=Math.round(I.h*h.imgScal)),d(p,"b64_width",A==="%"?`${I.w}%`:String(I.w)),d(p,"b64_height",A==="%"?`${I.h}%`:String(I.h))}function b(p,h){let T=a(p,h),I=Number.parseInt(T,10);d(p,h,`${Number.isNaN(I)?0:I}${T.includes("%")?"%":""}`)}function c(p,h,T){if(typeof T!="string"||!T){m(p,"");return}let I=p.querySelector("#b64_preview"),A=i();m(p,"Carregando..."),A.onload=()=>{m(p,"");let M=A.naturalWidth||A.width||0,P=A.naturalHeight||A.height||0,L=!a(p,"b64_width"),N=!a(p,"b64_height");L&&(d(p,"b64_width",String(M)),h.autoW=String(M)),N&&(d(p,"b64_height",String(P)),h.autoH=String(P)),L&&N&&M>0&&P>0&&(h.imgScal=M/P),A.classList.add("previewImage"),A.setAttribute("alt",""),A.getAttribute("data-width")||A.setAttribute("data-width",String(M)),A.getAttribute("data-height")||A.setAttribute("data-height",String(P)),I?.append(A)},A.onerror=()=>m(p,""),A.onabort=()=>m(p,""),A.src=T,/^data:/i.test(T)||l(T).then(M=>{A.setAttribute("src",M)},()=>{})}function f(p,h,T){if(!T?.length)return;m(p,"Carregando...");let I=e.win.FileReader,A=!1,M=!1;for(let P of Array.from(T)){if(P?.type&&!/image.*/.test(P.type)){M=!0;continue}if(!I)continue;A=!0;let L=new I;L.onload=()=>{m(p,""),c(p,h,String(L.result??""))},L.onerror=()=>m(p,""),L.onabort=()=>m(p,"");try{L.readAsDataURL(P)}catch{m(p,"")}}A||(m(p,""),M&&n(ji))}function k(p){let h=o.getSelectionElement(p);return h?.tagName&&h.tagName.toLowerCase()==="img"?h:h?.querySelector?.("img")??null}function x(p,h,T){let I=T.getAttribute("src"),A=T;if(typeof I=="string"&&I.startsWith("data:")){let N=Ki(I.slice(I.indexOf(",")+1)),z=p.querySelector("#b64_imglength");N!==null&&z&&(z.textContent=`Tamanho da imagem: ${Wi(N)}`)}let M=T.getAttribute("width"),P=T.getAttribute("height");if((M===null||P===null)&&A.naturalWidth&&(M=String(A.width||A.naturalWidth),P=String(A.height||A.naturalHeight||"")),M!==null&&P!==null){d(p,"b64_width",M),d(p,"b64_height",P);let N=Number.parseInt(M,10),z=Number.parseInt(P,10);h.imgScal=!Number.isNaN(N)&&!Number.isNaN(z)&&z>0&&N>0?N/z:1}typeof I=="string"&&(I.startsWith("data:")?c(p,h,I):(d(p,"b64_url",I),h.ultimaUrl=I)),s(p,"b64_alt",T.getAttribute("alt")),s(p,"b64_hmargin",T.getAttribute("hspace")),s(p,"b64_vmargin",T.getAttribute("vspace")),s(p,"b64_border",T.getAttribute("border")),s(p,"b64_maxwidth",T.getAttribute("maxwidth")),s(p,"b64_maxheight",T.getAttribute("maxheight")),s(p,"b64_filter",T.getAttribute("filter"));let L=T.getAttribute("quality");if(typeof L=="string"&&L!==""){let N=Math.round(Number.parseFloat(L)*100);Number.isNaN(N)||d(p,"b64_quality",String(N))}switch(T.getAttribute("align")){case"top":case"text-top":d(p,"b64_align","top");break;case"baseline":case"bottom":case"text-bottom":d(p,"b64_align","bottom");break;case"left":d(p,"b64_align","left");break;case"right":d(p,"b64_align","right");break}}function w(p,h){let I=h.closest?.(".ck-widget")?.parentElement;if(I?.tagName!=="SPAN"||!I.getAttribute("style"))return;let A=Ji(I),M=ie=>{let Z=Number.parseInt(ie??"",10);return Number.isNaN(Z)?"":String(Z)},P=A.get("border"),[L,N]=P?P.split(/\s+/):[A.get("border-top-width"),A.get("border-top-style")];N&&N!=="none"&&s(p,"b64_border",M(L)),s(p,"b64_hmargin",M(A.get("margin-left"))),s(p,"b64_vmargin",M(A.get("margin-top"))),s(p,"b64_maxwidth",M(A.get("max-width"))),s(p,"b64_maxheight",M(A.get("max-height")));let z=A.get("filter")??"",Q=/invert/.test(z)?"invert":/grayscale/.test(z)?"grayscale":/blur/.test(z)?"blur":/drop-shadow/.test(z)?"shadow":/sepia/.test(z)?"sepia":"";s(p,"b64_filter",Q);let X=A.get("float"),oe=A.get("vertical-align");s(p,"b64_align",X==="left"||X==="right"?X:oe==="top"||oe==="bottom"?oe:"")}function E(p,h,T,I){let A=T.getAttribute("src");if(typeof A!="string"||A==="")return null;let M=T.getAttribute("data-width"),P=T.getAttribute("data-height"),L={src:A,attrs:{alt:a(p,"b64_alt").trim()},css:[]},N=!1,z=!1;for(let{k:ie,attr:Z,css:ue,minimo:de}of Xi){let ae=a(p,`b64_${ie}`),R=ae,q=ae,F=ae,K=ue;if(ie==="align"?ae==="top"||ae==="bottom"?K="vertical-align:#;":ae==="left"||ae==="right"?K="float:#;":R=null:ie==="filter"&&(cn[ae]?K=cn[ae]:R=null),de!==void 0){let J=Number.parseInt(ae,10);Number.isNaN(J)||J<de?R=null:ae.includes("%")?(q=`${J}%`,F=`${J}%`):(q=String(J),F=`${J}px`)}R!==null&&(ie==="width"&&M&&!I&&ae===h.autoW?L.attrs.width=M:ie==="height"&&P&&!I&&ae===h.autoH?L.attrs.height=P:(L.attrs[Z]=q,L.css.push(K.replace(/#/g,F)),ie==="maxwidth"&&(N=!0),ie==="maxheight"&&(z=!0)))}N&&delete L.attrs.height,z&&delete L.attrs.width;let Q=r(60),X=a(p,"b64_quality").trim(),oe=X!==""?Number.parseInt(X,10)*.01:Q*.01;return Number.isNaN(oe)&&(oe=Q*.01),oe=Math.round(Math.min(1,Math.max(0,oe))*100)/100,Q>0&&(L.attrs.quality=String(oe)),L}function S(p,h){let T=p.attrs.width,I=T?`width:${/%$/.test(T)?T:`${Number.parseInt(T,10)}px`};`:"",A=ln(p.src,{alt:p.attrs.alt??""},I),M=p.css.filter(P=>!/^(width|height):/.test(P)&&!/^(border|margin)[^:]*:0(px|%)?[ ;]/.test(P)).map(P=>P.replace(/object-fit:\s*contain;?/g,"")).filter(P=>P);return!h||!M.length?{html:A,estilos:M}:(M.some(P=>/^(margin|border)/.test(P))&&M.unshift("display:inline-block;"),{html:`<span style="${ne(M.join(""))}">${A}</span>`,estilos:M})}function D(p,h){return new Promise(T=>{if(!/^data:image\/(png|jpe?g|webp|bmp)/i.test(p)||!(h>0&&h<1))return T(p);let I=i();I.onload=()=>{try{let A=e.doc.createElement("canvas");A.width=I.naturalWidth,A.height=I.naturalHeight;let M=A.getContext("2d");if(!M)return T(p);M.fillStyle="#fff",M.fillRect(0,0,A.width,A.height),M.drawImage(I,0,0);let P=A.toDataURL("image/jpeg",h);T(P.length<p.length?P:p)}catch{T(p)}},I.onerror=()=>T(p),I.onabort=()=>T(p),I.src=p})}function H(p,h){try{let T=h.closest?.(".ck-widget"),I=T?p.editing.view.domConverter.mapDomToView(T):null;return I?p.editing.mapper.toModelElement(I):null}catch{return null}}function O(p,h,T){try{let I=H(p,h);if(!I||!/^image/.test(I.name))return!1;let A=I.name==="imageBlock"?"$root":"$block",M=p.data.toModel(p.data.processor.toView(T),A),P=null,L=z=>{if(!(P||!z.is?.("element"))){if(/^image/.test(z.name)){P=z;return}for(let Q of z.getChildren())L(Q)}};for(let z of M.getChildren())L(z);let N=P;return N?(p.model.change(z=>{if(N.name!==I.name){p.model.insertContent(M,p.model.createRangeOn(I));return}let Q=new Set;for(let[X]of N.getAttributes())Q.add(X);for(let X of Array.from(I.getAttributeKeys()))Q.has(X)||z.removeAttribute(X,I);for(let[X,oe]of N.getAttributes())z.setAttribute(X,oe,I)}),!0):!1}catch(I){return console.warn("[SEIPro] Formatar imagem (SEI 5):",I instanceof Error?I.message:I),!1}}async function $(p,h,T){let I=p,M=(T?H(I,T):null)?.name==="imageBlock",L=!T||T.getAttribute("src")!==h.src?Number.parseFloat(h.attrs.quality??""):Number.NaN;h.src=await D(h.src,L);let N=S(h,!M);if(T&&O(I,T,N.html)){M&&N.estilos.length&&n(Gi);return}o.withEdit(p,()=>o.insertHtml(p,N.html))}function B(p,h,T){let I=!T||T.getAttribute("src")!==h.src,A=r(0),M=I&&A>0&&typeof t.qualityImages=="function";o.withEdit(p,()=>{if(T&&typeof T.setAttribute=="function"){T.setAttribute("src",h.src);for(let[P,L]of Object.entries(h.attrs))L!==""&&T.setAttribute(P,L);h.css.length&&T.setAttribute("style",h.css.join("")),M&&T.setAttribute(Eo,"1")}else{let P=M?{...h.attrs,[Eo]:"1"}:h.attrs;o.insertElement(p,ln(h.src,P,h.css.join("")))}}),M&&setTimeout(()=>{try{for(let P of o.findInBody(p,"img")){if(!P.getAttribute(Eo))continue;P.removeAttribute(Eo);let L=P.getAttribute("quality");t.qualityImages?.(P,P,L?Number.parseFloat(L):A*.01)}}catch{}},0)}async function G(p,h,T){o.versao===5&&"model"in p?await $(p,h,T):B(p,h,T)}async function V(p,h,T,I){if(o.somenteLeitura(T))return o.recusarEscrita(),!1;let A=[...p.querySelectorAll("#b64_preview img.previewImage")];if(!A.length){let P=a(p,"b64_url").trim();if(!P)return n(Qi),!1;if(!ve(P)&&!/^data:image\//i.test(P))return n(Ui),!1;let L=e.doc.createElement("img");L.setAttribute("src",P);let N=E(p,h,L,I);return N&&await G(T,N,I),!0}let M=!1;for(let P of A){if(ve(P.getAttribute("src")??""))continue;let L=E(p,h,P,I);L&&(await G(T,L,I),M=!0)}return M?!0:(n(Vi),!1)}let W=(p,h={})=>g("input",{type:"text",id:p,autocomplete:"off",...h}),_=(p,h)=>g("select",{id:p},...h.map(([T,I])=>g("option",{value:T},I)));function C(p,h){let I=p!==null&&typeof p=="object"&&("model"in p||"insertElement"in p||"getSelection"in p)?p:o.getInstance(p??null);if(!I)return;let A=typeof e.win.FileReader<"u",P=(h&&h.nodeType===1?h:null)??k(I),L={imgScal:1,lock:!0,autoW:"",autoH:"",ultimaUrl:""},N=W("b64_url",{spellcheck:"false",placeholder:"https://\u2026"}),z=A?ge({id:"b64_urlcheckbox"},"URL da Imagem:"):null,Q=[],X=null,oe=null;if(A){oe=g("input",{type:"file",id:"b64_file",accept:"image/*",multiple:!0,style:"display:none;"});let U=oe;X=g("div",{id:"b64_dropzone",class:"spro-zona dropFilePro",role:"button",tabindex:"0",...an(ee=>{ee.target?.getAttribute?.("id")!=="b64_file"&&typeof U.click=="function"&&U.click()})},g("span",{},"Arraste arquivos para c\xE1 ou clique para selecionar"),oe),Q.push(j(null,{},ge({id:"b64_filecheckbox",checked:"checked"},"Navegar neste computador:"),X)),Q.push(j(null,{para:"b64_url"},z,N))}else Q.push(j("URL da Imagem:",{para:"b64_url"},N));let ie=re(...Q,g("div",{id:"b64_loading",class:"spro-dica",role:"status","aria-live":"polite"}),g("div",{id:"b64_preview",class:"spro-previa lista dropFilePro","data-vazio":"Nenhuma imagem selecionada"}));ie.id="b64TabSource";let Z=W("b64_width"),ue=W("b64_height"),de=g("input",{type:"number",id:"b64_quality",min:"1",max:"100",value:String(nt(t.qualidadeImagens))}),ae=re(j("Texto Alternativo",{para:"b64_alt",largo:!0},W("b64_alt")),le("tres",j("Largura",{para:"b64_width"},Z),j("Altura",{para:"b64_height"},ue),j(null,{},ge({id:"b64_lock",checked:"checked"},"Travar Propor\xE7\xF5es"))),le("tres",j("Margem Vertical",{para:"b64_vmargin"},W("b64_vmargin",{value:"0"})),j("Margem Horizontal",{para:"b64_hmargin"},W("b64_hmargin",{value:"0"})),j("Borda",{para:"b64_border"},W("b64_border",{value:"0"}))),le("tres",j("Largura M\xE1xima",{para:"b64_maxwidth"},W("b64_maxwidth",{value:"0"})),j("Altura M\xE1xima",{para:"b64_maxheight"},W("b64_maxheight",{value:"0"})),j("Alinhamento",{para:"b64_align"},_("b64_align",Zi))),le("tres",j("Qualidade da Imagem (1 = baixa / 100 = alta)",{para:"b64_quality"},de),j("Filtro",{para:"b64_filter"},_("b64_filter",Yi)),j(null,{},g("div",{id:"b64_imglength",class:"spro-dica"}))));ae.id="b64TabProps";let R=we("b64",[["source","Imagem"],["props","Propriedades"]],{source:ie,props:ae}),q=g("button",{type:"button",class:"spro-botao primario"},P?"Aplicar":"Inserir"),F=g("div",{id:"dialogUploadImgBase64Pro",class:"spro-form seipro-b64-dialog"},g("div",{id:"b64Tabs"},R.barra,g("div",{},...R.paineis)),g("div",{class:"spro-dialogo-rodape"},q));X&&oe&&(X.addEventListener("dragover",U=>{U.preventDefault(),U.stopPropagation()}),X.addEventListener("drop",U=>{U.preventDefault(),U.stopPropagation(),f(F,L,U.dataTransfer?.files)}),oe.addEventListener("change",()=>f(F,L,oe?.files)));let K=()=>{let U=N.value.trim();if(z){let ee=z.querySelector("input");ee&&(typeof ee.checked=="boolean"?ee.checked=!!U:U?ee.setAttribute("checked","checked"):ee.removeAttribute("checked"))}!U||U===L.ultimaUrl||(L.ultimaUrl=U,c(F,L,U))};N.addEventListener("change",K),N.addEventListener("blur",K),u(F,"b64_lock")?.addEventListener("change",()=>{L.lock=es(u(F,"b64_lock")),L.lock&&v(F,L,"width")});for(let U of["input","keyup"]){Z.addEventListener(U,()=>L.lock&&v(F,L,"width")),ue.addEventListener(U,()=>L.lock&&v(F,L,"height"));for(let ee of["b64_vmargin","b64_hmargin","b64_border","b64_maxwidth","b64_maxheight"])u(F,ee)?.addEventListener(U,()=>b(F,ee))}P&&(x(F,L,P),o.versao===5&&w(F,P)),q.addEventListener("click",()=>{q.hasAttribute("disabled")||(q.setAttribute("disabled",""),V(F,L,I,P).then(U=>{U&&J.fechar()}).catch(U=>n(`N\xE3o foi poss\xEDvel inserir a imagem: ${U instanceof Error?U.message:String(U)}`)).finally(()=>q.removeAttribute("disabled")))});let J=te(e.doc,{titulo:"Imagem",largura:760,conteudo:F});R.selecionar(P?"props":"source")}return{initDialogUploadImgBase64:()=>{},getDialogUploadImgBase64:()=>{},openDialogUploadImgBase64:C}}};function Ie(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelElement(t):null}function Je(e,o){let t=o?.root?.rootName;return!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[t]?.somenteLeitura}var os='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V8h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H8V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M16.4 9.6l1.99 2a.75.75 0 0 1 0 1.06l-5.3 5.3a.75.75 0 0 1-.4.2l-2.4.4a.5.5 0 0 1-.57-.57l.4-2.4a.75.75 0 0 1 .2-.4l5.3-5.3a.75.75 0 0 1 1.06 0zm-.53 1.6l-4.6 4.6-.2 1.13 1.13-.2 4.6-4.6-.93-.93z"/></svg>',ts='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V9h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H9V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M11 11h8v1.5h-8zM11 14h8v1.5h-8zM11 17h8v1.5h-8z"/><path d="M13 10h1.5v3.5H13zM16.5 13h1.5v3.5h-1.5zM13.5 16h1.5v3.5h-1.5z"/></svg>',rs=".ck-widget_selected img, .image_selected img, img.ck-widget_selected";function un(e){let o=e.adaptador,t=e.win,n=f=>Y(e.doc,f),r=[{nome:"seiProFormatarImagem",label:"Formatar imagem (SEI Pro)",rotuloMenu:"Formatar Imagem",icone:ts,executar:(f,k)=>{typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(f,k)}},{nome:"seiProEditarImagem",label:"Editar imagem (SEI Pro)",rotuloMenu:"Editar Imagem",icone:os,executar:(f,k)=>a(null,k)}];function i(f){let k=o.getSelectionElement(f);if(k){if(k.tagName?.toLowerCase()==="img")return k;let x=k.querySelector?.("img");if(x)return x;let E=k.closest?.("figure, .image, .image-inline, .ck-widget")?.querySelector("img");if(E)return E}try{let x=o.findInBody(f,rs);if(x.length)return x[0]}catch{}try{let x=o.findInBody(f,"img");if(x.length===1)return x[0]}catch{}return null}function l(f,k,x){try{let w=k.closest(".ck-widget"),E=w?Ie(f,w):null;if(E?.hasAttribute("src"))return f.model.change(S=>S.setAttribute("src",x,E)),!0}catch{}return!1}function u(f,k,x,w){if(!k||!w)return;if(o.versao!==5){o.withEdit(f,()=>k.setAttribute("src",w));return}let E=!1;if(o.withEdit(f,()=>{E=l(f,k,w)}),E)return;let S=!1;try{o.transformBodyHtml(f,D=>{if(typeof D!="string"||!x)return D;let H=D.indexOf(x);return H===-1?D:(S=!0,D.slice(0,H)+w+D.slice(H+x.length))})}catch{}if(!S){try{k.setAttribute("src",w)}catch{}n("A imagem foi editada, mas a grava\xE7\xE3o no SEI 5 pode n\xE3o persistir. Verifique antes de salvar.")}}function a(f,k){if(!e.checkOpcao("editarimagens"))return;let x=f,w=x&&typeof x=="object"&&x.nodeType===void 0?x:o.getInstance(x??null);if(!w)return;let E=k||i(w),S=E?.getAttribute("src");if(!E||typeof S!="string"){n("Selecione uma imagem para editar.");return}if(o.somenteLeitura(w)){o.recusarEscrita();return}let D=Math.max(320,Math.min((t.innerWidth||905)-5,900)),H=Math.max(320,Math.min((t.innerHeight||700)-170,900)),O=!1,$=null,B=()=>$?.fechar(),G=C=>{C&&(o.somenteLeitura(w)?o.recusarEscrita():u(w,E,S,C)),B()},V=g("div",{id:"ImageEditorPro",style:`width:100%;height:${H}px;`}),W=g("button",{type:"button",id:"ImageEditorProAplicar",class:"spro-botao primario",onclick:()=>{let C=t.imgEditor;if(!C||typeof C.getCurrentImgData!="function")return B();G(C.getCurrentImgData()?.imageData?.imageBase64)}},"Aplicar");$=te(e.doc,{titulo:"Editar Imagem",conteudo:g("div",{style:`width:min(${D}px,calc(100vw - 80px));`},V,g("div",{class:"spro-barra fim"},W)),aoFechar:()=>{O=!0;try{t.imgEditor?.terminate?.()}catch{}t.imgEditor=null}});let _=()=>{if(O)return;let C=t.FilerobotImageEditor;if(typeof C>"u"){B(),n("N\xE3o foi poss\xEDvel carregar o editor de imagem.");return}let{TABS:p,TOOLS:h}=C,T=new C(V,{source:S,onSave:I=>G(I?.imageBase64),annotationsCommon:{fill:"#ff0000"},Text:{text:`${t.NAMESPACE_SPRO??""}...`},translations:{"toolbar.adjust":"Ajustes"},language:"pt",tabsIds:[p.ADJUST,p.ANNOTATE,p.FINETUNE,p.FILTERS,p.RESIZE,p.WATERMARK],defaultTabId:p.ADJUST,defaultToolId:h.TEXT,loadableDesignState:!1,observePluginContainerSize:!0});T.render({onClose:()=>{try{T.terminate?.()}catch{}B()}}),t.imgEditor=T,setTimeout(()=>{V.style.height=`${H}px`},500)};typeof t.checkLoadFileRobot=="function"?t.checkLoadFileRobot(_):_()}function d(f,k){try{let x=k.closest(".ck-widget"),w=x?Ie(f,x):null;w&&f.model.change(E=>E.setSelection(w,"on"))}catch{}}function s(f){let k=f.model.document.selection.getSelectedElement();if(!k?.is("element")||!/^image/.test(k.name))return null;let x=f.editing.mapper.toViewElement(k),w=x?f.editing.view.domConverter.mapViewToDom(x):null;return w?w.tagName==="IMG"?w:w.querySelector("img"):null}function m(f){if(!f?.ui||!f.plugins?.has("WidgetToolbarRepository"))return!1;let x=f.plugins.get("WidgetToolbarRepository")._toolbarDefinitions?.get("image");if(!x)return!1;let w=f.ui.componentFactory,E=r[0];if(!E||w.has(E.nome))return!0;let S=null;try{S=w.create("imageTextAlternative").constructor}catch{}if(!S)return!1;for(let H of r)w.add(H.nome,O=>{let $=new S(O);return $.set({label:H.label,icon:H.icone,tooltip:!0,withText:!1}),$.bind("isEnabled").to(f,"isReadOnly",B=>!B),$.on("execute",()=>H.executar(f,s(f))),$});let D=r.map(H=>H.nome);if(Array.isArray(x.itemsConfig)&&!x.itemsConfig.includes(D[0])&&x.itemsConfig.push("|",...D),x.initialized&&x.view?.items){let H=null;for(let O of x.view.items)if(O.element?.classList.contains("ck-toolbar__separator")){H=O;break}if(H)try{x.view.items.add(new H.constructor(f.locale))}catch{}for(let O of D)x.view.items.add(w.create(O))}return!0}function y(f){f?.model&&o.addContextMenu(f,k=>{let x=k&&(k.nodeType===1?k:k.parentElement),w=x?.closest?.(".ck-widget"),E=x?.tagName==="IMG"?x:w?.querySelector("img")??null;return!E||f.isReadOnly?[]:r.map(S=>({label:S.rotuloMenu,action:()=>{d(f,E),S.executar(f,E)}}))})}function v(){}function b(){return{imgEditor:null,openImageEditorPro:a,initDialogImageEditorPro:()=>{e.checkOpcao("editarimagens")&&void 0},getDialogImageEditorPro:v,menuImagemCK5Pro:y}}function c(){o.waitReady(3e4).then(f=>{o.versao!==5||!e.checkOpcao("editarimagens")||m(f)}).catch(()=>{})}return{globais:b,iniciar:c}}var pn={id:"image-editor",globais:e=>un(e).globais(),iniciar:e=>un(e).iniciar()};var mn="Nenhum documento encontrado! Confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet e tente novamente.",ns="https://docs.google.com/feeds/download/documents/export/Export?id=",as="https://docs.google.com/spreadsheets/d/e/";function fn(e){for(let o of[...e.childNodes])o.nodeType===8?o.parentNode?.removeChild(o):fn(o)}function gn(e){for(;e.firstChild;)e.parentNode?.insertBefore(e.firstChild,e);e.parentNode?.removeChild(e)}function is(e,o){let t=o(`<!doctype html><html><body>${e}</body></html>`),n=t.body;for(let r of n.querySelectorAll("link, script, style, meta"))r.parentNode?.removeChild(r);for(let r of n.querySelectorAll("o\\:p"))r.parentNode?.removeChild(r);for(let r of n.querySelectorAll("a.msocomanchor"))r.parentNode?.removeChild(r);for(let r of n.querySelectorAll('div[style="mso-element:comment-list"]'))r.parentNode?.removeChild(r);fn(n);for(let r of n.querySelectorAll("p.MsoNormal")){let i=r.getAttribute("align")==="center"?"Texto_Centralizado":"Texto_Justificado_Recuo_Primeira_Linha";r.classList.remove("MsoNormal"),r.removeAttribute("align"),r.removeAttribute("style"),r.classList.add(i);for(let u of[...r.querySelectorAll("span")])gn(u);let l=(u,a,d)=>{if((u.textContent??"").replace(/\u00a0/g," ").trim()!==""||u.querySelector("*")){let s=t.createElement("span");s.setAttribute("style",a);let m=t.createElement(d);for(;u.firstChild;)m.append(u.firstChild);s.append(m),u.parentNode?.insertBefore(s,u),u.parentNode?.insertBefore(t.createTextNode(" "),u)}u.parentNode?.removeChild(u)};for(let u of[...r.querySelectorAll("del")])l(u,"color:#FF0000;","s");for(let u of[...r.querySelectorAll("ins")])l(u,"color:#0000FF;","u")}for(let r of[...n.querySelectorAll(".WordSection1")])gn(r);return n.innerHTML}function ss(e,o){let t=o(e),n=t.body??t.documentElement;for(let r of n.querySelectorAll("link, script, style, meta, title"))r.parentNode?.removeChild(r);for(let r of n.querySelectorAll("a[href]")){let i=r.getAttribute("href")??"";if(i.includes("https://www.google.com/url?q="))try{let l=new URL(i).searchParams.get("q");l&&(i=l)}catch{}r.setAttribute("href",i),r.setAttribute("target","_blank"),r.setAttribute("rel","noreferrer")}return n.innerHTML}var bn={id:"importar-doc",globais(e){let o=e.adaptador,t=e.win,n=x=>Y(e.doc,x),r=x=>new e.win.DOMParser().parseFromString(x,"text/html"),i=x=>(e.fetch??e.win.fetch.bind(e.win))(x),l=null;function u(){return t.mammoth?Promise.resolve():(l??=new Promise(x=>{let w=e.doc.createElement("script");w.src=`${e.base}js/lib/mammoth.browser.min.js`,w.onload=()=>x(),w.onerror=()=>x(),e.doc.head.append(w)}),l)}async function a(){return ho(e.doc),nr(bo())("Substituir todo o conte\xFAdo atual do documento pelo conte\xFAdo importado?","Substituir","Voltar")}function d(x,w,E){let S=E??o.getInstance();S&&(o.withEdit(S,()=>{if(w.substituir)o.setData(S,x);else{let D=o.getSelectionParagraph(S);D?o.insertHtmlBefore(S,D,x):o.insertHtml(S,x)}}),setTimeout(()=>{s(S),t.enableButtonSavePro?.()},0))}function s(x){let w=x,E=w&&(w.model||w.name)?w:o.getInstance();E&&o.transformBodyHtml(E,S=>is(S,r))}async function m(x,w){let E=await x.arrayBuffer();return new TextDecoder(w?"windows-1252":"utf-8").decode(E)}async function y(x){return await u(),t.mammoth?(await t.mammoth.convertToHtml({arrayBuffer:await x.arrayBuffer()})).value:(n("Conversor de Word n\xE3o carregado. Tente novamente em instantes."),null)}async function v(x,w,E){let S=x.name.split(".").pop()?.toLowerCase()??"";if(S!=="docx"&&S!=="html"&&S!=="htm")return n("Formato n\xE3o suportado. Use um arquivo .docx ou .html"),!1;if(w.substituir&&!await a())return!1;try{let D=S==="docx"?await y(x):await m(x,w.windows1252);return D===null?!1:(d(D,w,E),w.trocarCampos&&setTimeout(()=>t.replaceDadosEditor?.(null),500),!0)}catch{return n("N\xE3o foi poss\xEDvel ler o arquivo. Confira se ele n\xE3o est\xE1 corrompido."),!1}}async function b(x,w,E,S){let D=S??o.getInstance();if(o.versao===4&&typeof t.loadGoogleDocs=="function"&&t.iframeEditor)return t.loadGoogleDocs(x,t.iframeEditor,w),!0;if(!D)return n("Editor n\xE3o encontrado."),!1;if(E&&!await a())return!1;try{let H=await i(x),O=H.ok?await H.text():"";return O?(d(ss(O,r),{substituir:E},D),!0):(n(mn),!1)}catch{return n(mn),!1}}function c(x,w,E){let S=/\/d\/(.*?)(\/|$)/.exec(x);return S?b(`${ns}${S[1]}&exportFormat=html`,"docs",w,E):(n("Endere\xE7o do documento inv\xE1lido!"),Promise.resolve(!1))}function f(x,w,E){let S=/\/e\/(.*?)(\/|$)/.exec(x);return S?b(`${as}${S[1]}/pubhtml`,"sheets",w,E):(n("Endere\xE7o da planilha inv\xE1lido!"),Promise.resolve(!1))}function k(x){try{t.setParamEditor?.(x)}catch{}let w=o.getInstance(x);if(!w)return;u();let E=g("input",{type:"file",id:"fileInputImportHTMLDocx",accept:".docx,.html,.htm"}),S=(p,h,T)=>ge({id:p,...T?{checked:"checked"}:{}},h),D=re(j("Arquivo do computador",{para:"fileInputImportHTMLDocx",dica:"Aceita Word (.docx) e HTML (.html)."},E),j("Op\xE7\xF5es",{},S("replaceText","Substituir todo o documento pelo conte\xFAdo externo",!0),S("replaceTags","Substituir campos din\xE2micos no documento (se dispon\xEDvel)",!0),S("importWord","Corrigir erros de codifica\xE7\xE3o de documentos Word (acentos quebrados em .html)",!1))),H=g("input",{type:"text",id:"urlGDocs",placeholder:"https://docs.google.com/document/d/\u2026",autocomplete:"off",spellcheck:"false"}),O=re(j("Endere\xE7o do Google Docs",{para:"urlGDocs"},H),S("replaceTextDocs","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRDOC.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),$=g("input",{type:"text",id:"urlGSheets",placeholder:"https://docs.google.com/spreadsheets/d/e/\u2026",autocomplete:"off",spellcheck:"false"}),B=re(j("Endere\xE7o do Google Planilhas (Publicar na Web)",{para:"urlGSheets"},$),S("replaceTextSheets","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se a planilha est\xE1 publicada na web. O endere\xE7o publicado \xE9 diferente do endere\xE7o da planilha. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRPLANILHA.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),G="arquivo",V=we("imp",[["arquivo","Word ou HTML"],["docs","Google Docs"],["sheets","Google Planilhas"]],{arquivo:D,docs:O,sheets:B},p=>{G=p}),W=p=>hn(e.doc.querySelector(`#${p}`)),_=g("button",{type:"button",class:"spro-botao primario"},"Inserir");_.addEventListener("click",()=>{(async()=>{let p=!1;if(G==="arquivo"){let h=E.files?.[0];if(!h)return void n("Escolha um arquivo .docx ou .html.");p=await v(h,{substituir:W("replaceText"),trocarCampos:W("replaceTags"),windows1252:W("importWord")},w)}else if(G==="docs"){let h=H.value.trim();if(!h)return void n("Informe o endere\xE7o do Google Docs.");p=await c(h,W("replaceTextDocs"),w)}else{let h=$.value.trim();if(!h)return void n("Informe o endere\xE7o da planilha publicada.");p=await f(h,W("replaceTextSheets"),w)}p&&C.fechar()})()});let C=te(e.doc,{titulo:"Inserir conte\xFAdo externo",largura:640,conteudo:g("div",{class:"spro-form"},V.barra,g("div",{},...V.paineis),g("div",{class:"spro-dialogo-rodape"},_))});V.selecionar("arquivo"),E.focus({preventScroll:!0})}return{importDocPro:k,getGoogleDocs:(x,w,E)=>c(x,_e(e.doc,"replaceTextDocs"),E),getGoogleSheets:(x,w,E)=>f(x,_e(e.doc,"replaceTextSheets"),E),importGoogleByUrl:(x,w,E)=>b(x,w,_e(e.doc,w==="sheets"?"replaceTextSheets":"replaceTextDocs"),E),handleFileImport:(x,w,E)=>x[0]?v(x[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},E):Promise.resolve(!1),converterDocxParaHtml:(x,w,E)=>x[0]?v(x[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:!1,windows1252:!1},E):Promise.resolve(!1),loadFileImportHTML:(x,w,E)=>x[0]?v(x[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},E):Promise.resolve(!1),loadFileImportEditor:(x,w,E)=>d(x,{substituir:_e(e.doc,"replaceText")},E),wordToSEI:s}}};function hn(e){return e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1}function _e(e,o){let t=e.querySelector(`#${o}`);return t?hn(t):o.startsWith("replaceText")}var ls="https://latex.codecogs.com/png.latex?",cs="https://pt.wikipedia.org/wiki/Ajuda:Guia_de_edi%C3%A7%C3%A3o/F%C3%B3rmulas_TeX",ds="https://editor.codecogs.com/",vn={id:"latex",globais(e){let o=null,t=e.imagemParaDataUri??(a=>yo(e.win,a)),n=a=>Y(e.doc,a);function r(){let a=o;if(!a)return;let d=a.texto.value;a.geracao+=1;let s=a.geracao;if(a.previa.replaceChildren(),a.pronta=!1,a.falhou=!1,d==="")return;let m=g("img",{src:`${ls}${encodeURI(d)}`});a.previa.append(m),t(m.getAttribute("src")??"").then(y=>{o!==a||a.geracao!==s||(m.setAttribute("src",y),m.className="img-base64",a.pronta=!0)},()=>{o===a&&a.geracao===s&&(a.falhou=!0)})}function i(){let a=o;if(!a)return!1;let d=a.texto.value;if(d==="")return n("Digite a equa\xE7\xE3o"),!1;if(a.falhou)return n("N\xE3o foi poss\xEDvel carregar a imagem da equa\xE7\xE3o"),!1;let s=a.previa.querySelector("img");if(!a.pronta||!s)return n("Aguarde a equa\xE7\xE3o carregar e tente de novo"),!1;let m=a.ed,y=`<img class="img-base64" src="${ne(s.getAttribute("src")??"")}" alt="${ne(d)}">`;return e.adaptador.withEdit(m,()=>e.adaptador.insertHtml(m,y)),!0}function l(a){let d=e.adaptador.getInstance(a);if(!d)return;let s=g("textarea",{id:"MathText",rows:"4",placeholder:"\\frac{a}{b} + \\sqrt{x^2}",spellcheck:"false"});s.addEventListener("input",r);let m=qe({id:"latexPreview"},{vazio:"A equa\xE7\xE3o aparece aqui"});m.classList.add("papel");let y=te(e.doc,{titulo:"Inserir Equa\xE7\xE3o",aoFechar:()=>{o=null},conteudo:Be(Ce("Equa\xE7\xE3o em LaTeX",s),m,ce("Consulte o ",g("a",{href:cs,target:"_blank",rel:"noopener noreferrer"},"Guia de edi\xE7\xE3o/F\xF3rmulas TeX")," para utilizar a linguagem LaTeX. Se preferir, utilize um ",g("a",{href:ds,target:"_blank",rel:"noopener noreferrer"},"editor visual de equa\xE7\xF5es LaTeX"),"."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{i()&&y.fechar()}},"Inserir")))});o={ed:d,texto:s,previa:m,geracao:0,pronta:!1,falhou:!1};let v=String(e.win.getSelection?.()??"").trim();v!==""&&(s.value=v,r())}function u(){}return{updatePreviewLatex:r,openDialogLatex:l,getDialogLatex:u}}};var lo="https://legis.seipro.app/v1",us=50,ps={lei:"Lei","lei.complementar":"LC",decreto:"Dec","decreto.lei":"DecLei","medida.provisoria":"Mp","emenda.constitucional":"Ec","decreto.legislativo":"DecLeg",resolucao:"Res"};function ms(e){let o=String(e??""),t=o.split(","),n=/(\d{4})\s*$/.exec(o);return t.length>1&&n?`${(t[0]??"").trim()}, de ${n[1]}`:o}function gs(e){let o=String(e??"").replace(/\s+/g," ").trim();for(;/\s*\([^()]*\)$/.test(o);)o=o.replace(/\s*\([^()]*\)$/,"").trim();return!o||o===o.toUpperCase()?"":o}var fs=e=>ve(e)?e:"";function xn(e){return{sigla:e.tipo==="constituicao"?"Cf":(ps[e.tipo??""]??String(e.tipo??"").replace(/[^A-Za-z]/g,""))+String(e.numero??"").replace(/[^0-9-]/g,""),titulo:e.titulo||e.titulo_curto||"",curto:e.titulo_curto||ms(e.titulo),apelido:gs(e.apelido),url:fs(e.url||(e.urn?`https://normas.leg.br/?urn=${e.urn}`:"")),ementa:e.ementa||"",revogada:e.situacao==="revogada"}}function yn(e,o){let t=ne,n=o?t(e.curto||e.titulo):t(e.titulo)+(e.apelido?`&nbsp;(${t(e.apelido)})`:""),r=e.url?` href="${t(e.url)}" target="_blank"`:"";return`<a class="ancoraSei legisSeiPro" data-norma="${t(e.sigla)}" data-normafull="${t(e.titulo)}" data-index="0"${r}>${n}</a>`}async function at(e,o,t){let n=new URLSearchParams({per_page:String(us)});for(let[u,a]of Object.entries(t))a!==""&&a!==null&&a!==void 0&&n.set(u,String(a));let r=await e(`${o}/normas?${n}`);if(!r.ok)throw new Error(`HTTP ${r.status}`);let i=await r.json(),l=(i?.itens??[]).map(xn);return{total:i?.total??l.length,normas:l}}async function it(e,o,t,n=!1){let r=[];for(let l of t){let u=String(l??"").trim().slice(0,60);u&&!r.includes(u)&&r.push(u)}let i={};if(!r.length)return i;try{let l=await e(`${o}/normas/resolver`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refs:r.slice(0,200)})});if(!l.ok){if(n)throw new Error(`HTTP ${l.status}`);return i}let u=await l.json();for(let[a,d]of Object.entries(u?.resultados??{}))d&&(i[a]=xn(d))}catch(l){if(n)throw l}return i}var st=e=>({ano:"exato",ate:"ate",apos:"apos"})[e]??"exato";function lt(e){let o=String(e??"").split(/[/-]/)[0]?.replace(/[^0-9]+/g,"");return o?Number.parseInt(o,10):""}function En(e){let o=String(e??"").toLowerCase();return/emenda constitucional|\bec\b/.test(o)?"emenda.constitucional":/decreto legislativo/.test(o)?"decreto.legislativo":/lei complementar|\blc\b/.test(o)?"lei.complementar":/decreto-lei|decreto lei|\bdl\b/.test(o)?"decreto.lei":/medida provis[o\u00f3]ria|\bmp\b/.test(o)?"medida.provisoria":/decreto|\bdec\b/.test(o)?"decreto":/\blei\b/.test(o)?"lei":""}var bs=[["",""],["Lei","lei"],["Lei Complementar","lei.complementar"],["Decreto","decreto"],["Decreto-Lei","decreto.lei"],["Medida Provis\xF3ria","medida.provisoria"],["Emenda Constitucional","emenda.constitucional"],["Decreto Legislativo","decreto.legislativo"]],hs=[["",""],["No ano","ano"],["At\xE9 o ano de...","ate"],["Ap\xF3s o ano de...","apos"]],vs=[["",""],["ANTAQ","Antaq"],["Cade","Cade"],["PRF","PRF"],["TSE","Tse"],["TRE RR","Trerr"],["TJ RR","TJRR"],["CNJ","CNJ"]],xs=[["",""],["Acordo/Plano/Ato/Nota","acord"],["Ata e Certid\xF5es de Julgamento","atas"],["Constitui\xE7\xE3o Estadual","ce"],["Decreto Estadual","decest"],["Edital","Edit"],["Enunciado Administrativo","enumadm"],["Emenda Constitucional","ec"],["Emenda Regimental","er"],["Emendas","Emenda"],["Instru\xE7\xE3o Normativa","in"],["Instru\xE7\xE3o Normativa Conjunta","resconj"],["Lei Complementar Estadual","lce"],["Lei Estadual","leiest"],["Lei Municipal","leimun"],["Nota T\xE9cnica","nt"],["Orienta\xE7\xE3o Normativa","on"],["Portaria","port"],["Portaria Conjunta","portconj"],["Portaria Interministerial","portinter"],["Portaria Interinstitucional","portinst"],["Provimento","prov"],["Recomenda\xE7\xE3o","Rec"],["Regimento Interno","regim"],["Resolu\xE7\xE3o Normativa","rn"],["Resolu\xE7\xE3o","res"],["Resolu\xE7\xE3o Conjunta","resconj"],["S\xFAmula Administrativa","sum"]],ys=[["",""],["C\xF3digo Brasileiro de Aeron\xE1utica","Lei7565/1986"],["C\xF3digo Brasileiro de Telecomunica\xE7\xF5es","Lei4117/1962"],["C\xF3digo Civil","Lei10406/2002"],["C\xF3digo Comercial","Lei556/1850"],["C\xF3digo de Defesa do Consumidor","Lei8078/1990"],["Constitui\xE7\xE3o Federal","Cf"],["C\xF3digo Florestal","Lei12651/2012"],["Consolida\xE7\xE3o das Leis do Trabalho","DecLei5452/1943"],["C\xF3digo de \xC1guas","Dec24643/1934"],["C\xF3digo Eleitoral","Lei4737/1965"],["C\xF3digo de Minas","DecLei227/1967"],["C\xF3digo Penal","DecLei2848/1940"],["C\xF3digo de Processo Civil","Lei13105/2015"],["C\xF3digo Penal Militar","DecLei1001/1969"],["C\xF3digo de Processo Penal","DecLei3689/1941"],["C\xF3digo de Processo Penal Militar","DecLei1002/1969"],["C\xF3digo de Tr\xE2nsito Brasileiro","Lei9503/1997"],["C\xF3digo Tribut\xE1rio Nacional","Lei5172/1966"],["Estatuto da Crian\xE7a e do Adolescente","Lei8069/1990"],["Estatuto da Cidade","Lei10257/2001"],["Estatuto do Desarmamento","Lei10826/2003"],["Estatuto do Idoso","Lei10741/2003"],["Estatuto da Igualdade Racial","Lei12288/2010"],["Estatuto do \xCDndio","Lei6001/1973"],["Estatuto da Juventude","Lei12852/2013"],["Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte","LC123/2006"],["Estatuto dos Militares","Lei6880/1980"],["Estatuto dos Museus","Lei11904/2009"],["Estatuto da Advocacia e da Ordem dos Advogados do Brasil (OAB)","Lei8906/1994"],["Estatuto da Pessoa com Defici\xEAncia","Lei13146/2015"],["Estatuto dos Refugiados","Lei9474/1997"],["Estatuto da Terra","Lei4504/1964"],["Estatuto de Defesa do Torcedor","Lei10671/2003"]],kn="Servi\xE7o de legisla\xE7\xE3o indispon\xEDvel no momento. Tente novamente mais tarde.",wn="Nenhuma legisla\xE7\xE3o encontrada";function Es(e){let o=e.replace(/(\r\n|\n|\r)/gm," ").trim();/[A-Z]/.test(o)&&o===o.toUpperCase()&&(o=o.charAt(0)+o.toLocaleLowerCase().slice(1));let t=o.length>170;return{curta:t?`${o.replace(/^(.{170}\S*)[\s\S]*/,"$1")}...`:o,completa:o,longa:t}}var An={id:"legis",globais(e){let o=e.adaptador,t=O=>Y(e.doc,O),n=(O,$)=>(e.fetch??e.win.fetch.bind(e.win))(O,$),r=[],i=null,l=0,u=null;function a(O,$){it(n,lo,O??[]).then($)}function d(O,$){let B=$??o.getInstance();if(!B||!O)return;let G=o.findInBody(B,"a").some(W=>O.url&&W.getAttribute("href")===O.url||W.getAttribute("data-norma")===O.sigla),V=o.saveSelection(B);o.focus(B),V&&o.restoreSelection(B,V),o.withEdit(B,()=>{o.insertElement(B,yn(O,G))})}function s(O,$){let B=$??u??o.getInstance();B&&it(n,lo,[O],!0).then(G=>{let V=G[String(O??"").trim()];if(!V)return t(wn);d(V,B)},()=>t(kn))}function m(O,$){let B=Es(O.ementa),G=O.url?g("a",{class:"spro-link",href:O.url,target:"_blank",rel:"noopener noreferrer"},O.titulo," \u2197"):g("span",{},O.titulo),V=g("button",{type:"button",class:"spro-botao pequeno","data-legis-idx":String($),onclick:()=>w(V)},"Adicionar"),W=C=>g("button",{type:"button",class:"spro-botao-texto",onclick:p=>E(p.currentTarget)},C),_=g("div",{class:O.revogada?"searchLegis_linha spro-resultado revogada":"searchLegis_linha spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},G,O.apelido?g("span",{class:"spro-resultado-apelido"},` (${O.apelido})`):null,O.revogada?g("span",{class:"spro-selo"},"Revogada"):null),V));return B.completa&&_.append(g("p",{class:"searchLegis_ementa spro-ementa"},`${B.curta} `,B.longa?W("mais"):null),g("p",{class:"searchLegis_ementafull spro-ementa",style:"display:none;"},`${B.completa} `,W("menos"))),_}let y=O=>g("div",{class:"spro-aviso-inline spro-resultado-aviso"},O);function v(O,$,B,G){r=$;let V=O.querySelector("#searchLegis_result");if(!V)return;let W=[];G&&W.push(y(G)),W.push(...$.map((C,p)=>m(C,p))),B>$.length?W.push(y(`Mostrando ${$.length} de ${B} resultados. Restrinja sua pesquisa.`)):$.length||W.push(y("Nenhum resultado encontrado :(")),V.replaceChildren(...W),V.style.display="";let _=O.querySelector("#searchLegis_load");_&&(_.style.display="none")}function b(O){let $=O.querySelector("#searchLegis_load");$&&($.style.display="none"),t(kn)}let c=(O,$)=>O.querySelector(`#${$}`)?.value??"",f=(O,$)=>{let B=O.querySelector("#searchLegis_load");B&&(B.style.display=$?"":"none")};function k(O){let $=O?.closest(".spro-legis")??e.doc.querySelector(".spro-legis");if(!$)return;let B=c($,"legis_anoNorma").trim();f($,!0);let G=$.querySelector("#searchLegis_result");G&&(G.style.display="none"),l+=1;let V=l;at(n,lo,{q:c($,"legis_termoNorma").trim(),tipo:c($,"legis_tipoNorma"),numero:lt(c($,"legis_numeroNorma")),ano:B,periodo:B?st(c($,"legis_periodoNorma")):""}).then(W=>V===l&&v($,W.normas,W.total),()=>V===l&&b($))}function x(O,$,B,G,V,W){f(O,!0),l+=1;let _=l;at(n,lo,{tipo:$,numero:B,ano:G,periodo:G?st(V):""}).then(({normas:C,total:p})=>{_===l&&(f(O,!1),C.length===1&&p<=1?(i?.(),d(C[0],W)):C.length?v(O,C,p||C.length,`H\xE1 ${p||C.length} normas com esse n\xFAmero. Escolha abaixo ou informe o ano.`):t(wn))},()=>_===l&&b(O))}function w(O){let $=r[Number.parseInt(O?.getAttribute("data-legis-idx")??"",10)];if(!$)return;let B=u??void 0;i?.(),d($,B)}function E(O){let $=O?.closest(".searchLegis_linha"),B=$?.querySelector(".searchLegis_ementa"),G=$?.querySelector(".searchLegis_ementafull");if(!B||!G)return;let V=B.style.display==="none";B.style.display=V?"":"none",G.style.display=V?"none":""}function S(O,$,B,G=!1){return j(O,{para:$,largo:G},g("select",{id:$},...B.map(([V,W])=>g("option",{value:W},V===""?"Selecione\u2026":V))))}function D(O,$,B="text",G=!1){return j(O,{para:$,largo:G},g("input",{type:B,id:$,autocomplete:"off"}))}function H(O){let $=O??o.getInstance();if(!$)return;r=[];let B=[["federal","Legisla\xE7\xE3o Federal"],["infra","Norma Infralegal"],["lista","Lista de Normas"]],G=g("span",{id:"searchLegis_load",class:"spro-dica",style:"display:none;"},"Pesquisando\u2026"),V={federal:g("div",{class:"spro-form"},le("duas",S("Tipo de legisla\xE7\xE3o","legis_tipoNorma",bs),D("N\xFAmero","legis_numeroNorma","number"),S("Per\xEDodo da publica\xE7\xE3o","legis_periodoNorma",hs),D("Ano da publica\xE7\xE3o","legis_anoNorma","number"),D("Palavras-chave do conte\xFAdo","legis_termoNorma","text",!0)),g("div",{class:"spro-barra fim"},G,g("button",{type:"button",id:"searchLegis_uiElement",class:"spro-botao",title:"Pesquisar",onclick:A=>k(A.currentTarget)},"Pesquisar")),g("div",{id:"searchLegis_result",class:"spro-resultados",style:"display:none;"})),infra:g("div",{class:"spro-form"},le("duas",S("Autoridade signat\xE1ria","legis_orgaoInfraNorma",vs),S("Tipo de legisla\xE7\xE3o","legis_tipoInfraNorma",xs),D("N\xFAmero da norma","legis_numeroInfraNorma","number"))),lista:g("div",{class:"spro-form"},S("Nome da legisla\xE7\xE3o","legis_nomeNorma",ys))},W=we("legis",B,V),_=W.selecionar,C=g("div",{class:"spro-form spro-legis"},W.barra,g("div",{},...W.paineis),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let A=c(C,"legis_tipoNorma"),M=lt(c(C,"legis_numeroNorma")),P=c(C,"legis_tipoInfraNorma"),L=c(C,"legis_numeroInfraNorma"),N=c(C,"legis_nomeNorma");if(A!==""&&M!=="")return x(C,A,M,c(C,"legis_anoNorma").trim(),c(C,"legis_periodoNorma"),$);if(P!==""&&L!==""){let z=(L.includes("/")?L.split("/")[0]??"":L).replace(/[^0-9-]+/g,"");s(c(C,"legis_orgaoInfraNorma")+P+z,$)}else if(N!=="")s(N,$);else return t("Informe o tipo e o n\xFAmero da norma, ou escolha uma norma da lista.");i?.()}},"Inserir")));u=$;let p=te(e.doc,{titulo:"Adicionar link de legisla\xE7\xE3o",largura:640,conteudo:C,aoFechar:()=>{l+=1,u=null}});i=()=>p.fechar(),_("federal"),C.querySelector("#legis_tipoNorma")?.focus({preventScroll:!0});let h=o.getSelectedText($)||"",T=En(h),I=C.querySelector("#legis_tipoNorma");if(T&&I&&(I.value=T),/\d/.test(h)){let A=h.includes("/")?h.split("/")[0]??"":h;A=h.includes(",")?h.split(",")[0]??"":A;let M=C.querySelector("#legis_numeroNorma");M&&(M.value=/\d/.test(A)?A.replace(/\D/g,""):"");let P=/(?:\/|\bde\s+)(\d{4})\b/.exec(h),L=C.querySelector("#legis_anoNorma");P&&L&&(L.value=P[1]??"")}try{let A=e.win;e.verifyOpcao("substituiselecao")&&typeof A.setChosenInCke=="function"&&A.setChosenInCke()}catch{}}return{resolverNormasLegisPro:a,sendLegisSEI:s,insertLegisSEI:w,getLegisSEI(O){let $=o.getInstance(O);$&&H($)},getSearchLegisMore:E,getSearchLegis:k,getDialogLegisSEI:()=>{}}}};function ct(e,o){let t=e.adaptador;return t.versao===5?t.getInstance():t.getAllInstances().find(n=>t.getBodyContainer(n)?.ownerDocument===o.ownerDocument)??t.getInstance()}function dt(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelRange(e.editing.view.createRangeOn(t)):null}function Xe(e,o,t,n){let r=e.adaptador.versao===5?!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[n?.root?.rootName]?.somenteLeitura:e.adaptador.somenteLeitura(o);return r&&e.adaptador.recusarEscrita(),r}function Cn(e,o){return o.isConnected?!0:(Y(e.doc,"O link n\xE3o est\xE1 mais no documento."),!1)}function Sn(e,o){if(!Cn(e,o))return!1;let t=ct(e,o);if(!t)return!1;if(e.adaptador.versao===5){let n=t,r=dt(n,o);return r?Xe(e,t,o,r)?!1:(n.model.change(i=>i.setSelection(r)),n.execute("unlink"),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Xe(e,t,o,null)?!1:(e.adaptador.withEdit(t,()=>o.replaceWith(...Array.from(o.childNodes))),!0)}function Pn(e,o,t,n){if(!Cn(e,o))return!1;let r=ct(e,o);if(!r)return!1;if(e.adaptador.versao===5){let i=r,l=dt(i,o);return l?Xe(e,r,o,l)?!1:(i.model.change(u=>{u.setSelection(l),i.model.insertContent(u.createText(t,{linkHref:n}))}),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Xe(e,r,o,null)?!1:(e.adaptador.withEdit(r,()=>{o.setAttribute("href",n),o.setAttribute("data-cke-saved-href",n),o.textContent=t}),!0)}function ks(e,o){let t=[],n=l=>{for(let u of Array.from(l.childNodes))u.nodeType===3?t.push(u):n(u)};n(e);let[r,...i]=t;if(!r){e.textContent=o;return}r.textContent=o;for(let l of i)l.parentNode?.removeChild(l)}function ut(e,o){let t=0,n=[];for(let{a:i,texto:l}of o){let u=ct(e,i);if(u)if(e.adaptador.versao===5){let a=dt(u,i);if(!a||Xe(e,u,i,a))continue;n.push({a:i,texto:l,intervalo:a,ed:u})}else{if(Xe(e,u,i,null))continue;ks(i,l),t+=1}}let r=n[0]?.ed;return r&&r.model.change(i=>{for(let{a:l,texto:u,intervalo:a}of[...n].reverse()){let d={},s=[...a.getItems?.()??[]].find(m=>typeof m.getAttributes=="function");if(s)for(let[m,y]of s.getAttributes())d[m]=y;d.linkHref=l.getAttribute("href")??"",i.remove(a),i.insertText(u,d,a.start),t+=1}}),t}var ws="position:fixed;z-index:2147483000;display:flex;gap:10px;align-items:center;max-width:90%;padding:6px 12px;font:13px sans-serif;background:#fff;color:#1155cc;border:1px solid #ccc;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.2);",Tn=new WeakMap,As=e=>{let o=Tn.get(e);if(o)return o;let t={balao:null};return Tn.set(e,t),t},Cs=e=>e.length>50?`${e.replace(/^(.{50}[^\s]*).*/,"$1")}...`:e;function In(e){let o=As(e),t=v=>Y(e.doc,v);function n(v){let b=o.balao;if(b){if(!v){let c=!1;try{c=b.el.matches(":hover")}catch{c=!1}if(c)return}b.el.remove(),o.balao=null}}function r(){if(o.balao)return o.balao.link;let v=e.adaptador.getInstance();return(v?e.adaptador.getSelectionElement(v):null)?.closest("a[href]")??null}async function i(v){try{await(e.areaDeTransferencia??e.win.navigator.clipboard).writeText(v),t("Link copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o link")}}function l(v,b){n(!0);let c=v?.closest?.("a[href]"),f=c?.getAttribute("href")??"";if(!c||!ve(f))return;let k=g("a",{href:f,target:"_blank",rel:"noopener noreferrer",title:c.textContent??"",style:"color:inherit;text-decoration:underline;"},g("strong",{},Cs(f))),x=(S,D,H)=>g("button",{type:"button",class:S,title:D,style:"background:none;border:0;color:#777;cursor:pointer;font:inherit;padding:0 2px;text-decoration:underline;",onclick:H},D),w=g("div",{class:"linkDisplayPro",style:ws},k,x("spro-copiar","Copiar",()=>void i(f)),x("spro-editar","Editar",()=>s()),x("spro-remover","Remover",()=>u()));e.doc.body.append(w),o.balao={el:w,link:c};let E=c.getBoundingClientRect?.();if(E){let S=c.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),D=w.getBoundingClientRect?.().width??0,H=Math.max(8,Math.min(E.left+(S?.left??0),(e.win.innerWidth||0)-D-8));w.style.left=`${H}px`,w.style.top=`${E.bottom+(S?.top??0)+4}px`}}function u(v,b){let c=r();c&&(Sn(e,c),n(!0))}function a(v,b){let c=r()?.getAttribute("href");c&&ve(c)&&e.win.open(c,"_blank","noopener,noreferrer")}function d(v,b){let c=r()?.getAttribute("href");c&&i(c)}function s(){let v=r();if(!v)return;let b=g("input",{type:"text",id:"linkProNome",autocomplete:"off"}),c=g("input",{type:"text",id:"linkProUrl",placeholder:"https://",autocomplete:"off",spellcheck:"false"});b.value=v.textContent??"",c.value=v.getAttribute("href")??"";let f=te(e.doc,{titulo:"Editar link",conteudo:Be(Ce("Texto do link",b),Ce("Endere\xE7o (URL)",c),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let k=c.value.trim(),x=b.value.trim()||k;if(k==="")return t("Digite um link");if(et.test(k))return t("O link informado \xE9 inv\xE1lido.");Pn(e,v,x,k)&&(n(!0),f.fechar())}},"Salvar")))})}function m(){e.adaptador.versao===5&&e.doc.addEventListener("mousedown",v=>{let b=v.target;if(!b||o.balao?.el.contains(b))return;let c=b.closest?.("a[href]");c&&b.closest(".ck-editor__editable_inline")&&e.checkOpcao("editarlinks")?l(c):n(!1)},!0)}return{globais:{showLinkTips:l,hideLinkTips:v=>n(!1),openLinkPro:a,removeLinkPro:u,copyLinkPro:d,editLinkPro:v=>s(),openDialogLinkPro:s,getDialogLinkPro:()=>{}},iniciar:m}}var _n={id:"link-pro",globais:e=>In(e).globais,iniciar:e=>In(e).iniciar()};var pt=300,ko={pausa:500,assentar:900,espia:150,limiteDialogo:8e3},Ss="\\d[\\d.\\-]{3,}\\d\\/(?:19|20)\\d{2}-\\d{2}",Ps="00000.000000/0000-00",Mn="Converter n\xFAmeros SEI em links";function Ts(e){return String(e).replace(/\d+|\D/g,o=>/\d/.test(o)?`\\d{${o.length}}`:o.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"))}function Is(e){return new RegExp(`\\b(${e.map(o=>`\\d{${o}}`).join("|")})\\b`,"g")}function _s(e){return new RegExp(`(?<![\\w./]|\\d-)(?:${e.join("|")})(?![\\w]|[./-]\\d)`,"g")}function Ms(e,o){let t=[];o.processo.lastIndex=0;for(let r=o.processo.exec(e);r!==null;r=o.processo.exec(e))t.push({numero:r[0],tipo:"processo",proprio:r[0]===o.processoAtual,inicio:r.index,fim:r.index+r[0].length});let n=t.slice();o.documento.lastIndex=0;for(let r=o.documento.exec(e);r!==null;r=o.documento.exec(e)){let i=r.index,l=i+r[0].length;n.some(u=>i<u.fim&&l>u.inicio)||t.push({numero:r[0],tipo:"documento",proprio:!1,inicio:i,fim:l})}return t.sort((r,i)=>r.inicio-i.inicio)}function mt(e){let o={};for(let t of e)o[t.numero]=(o[t.numero]??0)+1;return o}function Ls(e,o,t){let n=e.slice(Math.max(0,o-40),o).replace(/\s+/g," "),r=e.slice(t,t+40).replace(/\s+/g," ");return`${o>40?"...":""}${n}\u2039${e.slice(o,t)}\u203A${r}${t+40<e.length?"...":""}`}function Rs(e){let o=[],t=r=>{let i=r.pai??r.no,l=o.indexOf(i);return l===-1&&(o.push(i),l=o.length-1),l};return e.map(r=>({oc:r,chave:t(r)})).sort((r,i)=>r.chave!==i.chave?r.chave-i.chave:i.oc.inicio-r.oc.inicio).map(r=>r.oc)}var Ln=e=>e===1?"n\xFAmero":"n\xFAmeros";function Rn(e){return typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked")}function Dn(e,o){e.checked=o,o?e.setAttribute("checked","checked"):e.removeAttribute("checked")}var gt=e=>new Promise(o=>setTimeout(o,e)),wo=(e,o)=>String(e).slice(0,o),Nn={id:"link-sei-lote",globais(e){let o=e.adaptador,t=e.win,n=_=>Y(e.doc,_),r=()=>o.versao===5,i=!1,l=()=>e.win.location?.search??"";function u(){let _=t.dadosProcessoPro??{};if(_.propProcesso)return _;try{let C=new URLSearchParams(l()).get("id_procedimento"),p=typeof t.sessionStorageRestorePro=="function"?t.sessionStorageRestorePro("dadosSessionProcessoPro"):null;if(C&&Array.isArray(p)){for(let h of p)if(h?.propProcesso&&String(h.propProcesso.hdnIdProcedimento)===C)return h}}catch{}return _}function a(){let _=[],C=u().listDocumentos;for(let p of Array.isArray(C)?C:[]){let h=String(p?.nr_sei??"").replace(/\D/g,"");h.length>=5&&h.length<=12&&!_.includes(h.length)&&_.push(h.length)}return _.length?_.sort((p,h)=>p-h):[7,8]}function d(){let _=u().propProcesso;return _?String(_.txtProtocoloExibir||_.hdnProtocoloFormatado||"").trim():""}function s(){let _=d(),C=[Ss];_.replace(/\D/g,"").length>=8&&C.unshift(Ts(_));let p=a();return{tamanhos:p,processoAtual:_,exemploProcesso:_||Ps,documento:Is(p),processo:_s(C)}}let m=(_,C)=>Ms(_,C).map(p=>({...p,trecho:Ls(_,p.inicio,p.fim)}));function y(_){let C=[];try{C=Array.from(_.model.document.getRootNames())}catch{return[]}let p=e.win.INFRA_EDITOR_CONFIG?.rootsAttributes;return C.filter(h=>{if(h==="$graveyard"||p?.[h]?.somenteLeitura)return!1;let T=null;try{T=_.ui?.getEditableElement?.(h)}catch{T=null}return T??=e.doc.getElementById(h),!T?.classList.contains("ck-read-only")})}function v(_,C){let p=[];for(let h of y(_)){let T=_.model.document.getRoot(h);if(!T)continue;let I=_.model.createRangeIn(T).getItems();for(let A=I.next();!A.done;A=I.next()){let M=A.value;if(!M.is?.("$textProxy"))continue;let P=M.textNode?.parent,L=M.startOffset??0;for(let N of m(String(M.data??""),C))p.push({...N,pai:P,inicio:L+N.inicio,fim:L+N.fim})}}return p}function b(_){let C=o.getAllInstances().filter(p=>!o.somenteLeitura(p)&&!!o.getBodyContainer(p));return C.length?C:o.somenteLeitura(_)?[]:[_]}function c(_,C){for(let p of Array.from(_.childNodes))if(p.nodeType===3)C.push(p);else if(p.nodeType===1){let h=p.tagName.toLowerCase();h!=="a"&&h!=="script"&&h!=="style"&&c(p,C)}}function f(_,C){let p=[];for(let h of b(_)){let T=o.getBodyContainer(h);if(!T?.ownerDocument)continue;let I=[];c(T,I);for(let A of I)for(let M of m(A.nodeValue??"",C))p.push({...M,inst:h,no:A})}return p}let k=(_,C)=>r()?v(_,C):f(_,C);function x(_){return r()?y(_).length===0:b(_).length===0}async function w(_){let C=t.INFRA_EDITOR_CONFIG?.sei?.urlBuscarProtocoloSei;if(!C)return{erro:"O SEI n\xE3o exp\xF4s o endere\xE7o de consulta de protocolo"};try{let p=new URLSearchParams(l()),h=`idProtocoloDigitado=${encodeURIComponent(_)}&idProcedimento=${encodeURIComponent(p.get("id_procedimento")??"")}&idDocumento=${encodeURIComponent(p.get("id_documento")??"")}`,I=await(e.fetch??e.win.fetch.bind(e.win))(new URL(C,e.win.location.href).href,{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"},body:h}),A=new TextDecoder("iso-8859-1").decode(await I.arrayBuffer()),M=new e.win.DOMParser().parseFromString(A,"text/xml"),P=M.querySelector("erro");if(P)return{erro:P.getAttribute("descricao")||"Protocolo n\xE3o encontrado."};let L={};for(let N of Array.from(M.querySelectorAll("complemento")))L[N.getAttribute("nome")??""]=N.textContent??"";return L.IdProtocolo?{idProtocolo:L.IdProtocolo,formatado:L.ProtocoloFormatado||_,identificacao:L.Identificacao||""}:{erro:"Resposta do SEI sem o identificador do protocolo"}}catch(p){return{erro:`Falha ao consultar o SEI: ${wo(p,80)}`}}}async function E(_,C){let p=await w(C.numero);return p.erro||_.model.change(h=>{let T=h.createRange(h.createPositionAt(C.pai,C.inicio),h.createPositionAt(C.pai,C.fim)),I=h.createElement("SEILink",{id:`lnkSei${p.idProtocolo}`,text:p.formatado??C.numero});h.remove(T),h.insert(I,h.createPositionAt(C.pai,C.inicio))}),p}function S(_,C){let p=C.inst??_,h=t.CKEDITOR?.dom;if(!h||!C.no)throw new Error("CKEditor 4 indispon\xEDvel");p.focus();let T=new h.range(p.document),I=new h.text(C.no);T.setStart(I,C.inicio),T.setEnd(I,C.fim),p.getSelection()?.selectRanges([T]),o.execCommand(C.inst??_,"linkseiDialog")}async function D(){let _=Date.now()+ko.limiteDialogo,C=()=>{try{return t.CKEDITOR?.dialog?.getCurrent()??null}catch{return null}};for(;C()&&Date.now()<=_;)await gt(ko.espia);try{C()?.hide()}catch{}}async function H(_){let C=t.alert,p=[];t.alert=h=>{p.push(String(h))};try{return{resultado:await _(),avisos:p}}finally{t.alert=C}}function O(_,C,p,h,T){let I=mt(k(_,s()));for(let L of Object.keys(T))I[L]&&(I[L]=Math.max(0,I[L]-(T[L]??0)));let A=new Set(p.map(L=>L.numero)),M=h.length?String(h[0]).replace(/\s+/g," ").trim():"O SEI n\xE3o converteu este n\xFAmero",P=0;for(let L of C)(I[L.numero]??0)>0&&(I[L.numero]=(I[L.numero]??0)-1,P++,A.has(L.numero)||(p.push({numero:L.numero,motivo:M}),A.add(L.numero)));return{total:C.length,falhas:p,semLink:P}}async function $(_,C,p){let h=Rs(C),T=[],I=async()=>{for(let A of h){if(r()){let M=await E(_,A);M.erro&&T.push({numero:A.numero,motivo:M.erro})}else try{S(_,A),await D()}catch(M){T.push({numero:A.numero,motivo:wo(M,90)})}await gt(ko.pausa)}};try{let A=await H(I);return await gt(ko.assentar),O(_,h,T,A.avisos,p)}catch(A){return O(_,h,T.concat([{numero:"-",motivo:wo(A,90)}]),[],p)}}function B(_,C){let p=0,h=0;for(let I of _)I.tipo==="processo"&&h++;p=_.length-h;let T=[];return p&&T.push(g("strong",{},String(p)),` de documento (${C.tamanhos.join(" ou ")} d\xEDgitos, como os documentos deste processo)`),h&&(T.length&&T.push(" e "),T.push(g("strong",{},String(h))," de processo")),T}function G(_){let C=_.total-_.semLink,p=T=>`${T} ${T===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}`;if(!_.falhas.length){n(`${p(C)} em link.`);return}let h=g("div",{class:"spro-resultados",id:"linkSeiLoteFalhas"},..._.falhas.map(T=>g("div",{class:"spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},T.numero,g("span",{class:"spro-selo aviso"},T.motivo))))));te(e.doc,{titulo:Mn,largura:560,conteudo:re(g("div",{id:"linkSeiLoteResumo"},ce(`${C} de ${_.total} ${_.total===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}.`)),g("p",{class:"spro-subtitulo"},"Ficaram sem link"),h)})}function V(_,C,p,h,T){let I=C.some(Z=>Z.proprio),A=C.map((Z,ue)=>ge({class:"linkSeiLoteItem","data-i":String(ue),...Z.proprio?{}:{checked:"checked"}},g("span",{class:"spro-item-corpo"},g("b",{},Z.numero),g("small",{},Z.proprio?"este processo":Z.tipo),g("span",{class:"spro-trecho"},Z.trecho)))),M=g("div",{class:"spro-checklist",id:"linkSeiLoteLista"},...A),P=()=>Array.from(M.querySelectorAll("input.linkSeiLoteItem")),L=g("span",{id:"linkSeiLoteContagem",class:"spro-dica"}),N=()=>{let Z=P().filter(Rn).length;L.textContent=`${Z} de ${C.length} marcados`};M.addEventListener("change",N),N();let z=Re("Marcar todos",()=>{for(let Z of P())Dn(Z,!0);N()},{id:"linkSeiLoteTodos"}),Q=Re("Desmarcar todos",()=>{for(let Z of P())Dn(Z,!1);N()},{id:"linkSeiLoteNenhum"}),X=g("button",{type:"button",class:"spro-botao primario",id:"linkSeiLoteConverter"},"Converter"),oe=re(ce("Encontrei ",g("strong",{},String(C.length)),` ${Ln(C.length)} neste texto: `,...B(C,p),"."),ce(`Desmarque o que n\xE3o for documento ou processo do SEI.${I?" O n\xFAmero deste pr\xF3prio processo vem desmarcado.":""} Cada n\xFAmero marcado \xE9 uma consulta ao servidor.`),T>0?ce(`Foram listadas as primeiras ${pt} ocorr\xEAncias; converta e abra de novo para tratar as ${T} restantes.`):null,g("div",{class:"spro-barra"},g("div",{class:"spro-linha"},z,Q),L),M,g("div",{class:"spro-barra fim"},X));oe.id="linkSeiLoteBox";let ie=te(e.doc,{titulo:Mn,largura:620,conteudo:oe});X.addEventListener("click",()=>{let Z=P().filter(Rn).map(ae=>C[Number.parseInt(ae.getAttribute("data-i")??"",10)]).filter(ae=>!!ae);if(ie.fechar(),!Z.length)return;let ue=mt(Z),de={};for(let ae of Object.keys(h))de[ae]=(h[ae]??0)-(ue[ae]??0);i=!0,n(`Convertendo ${Z.length} ${Ln(Z.length)}...`),$(_,Z,de).then(G).catch(ae=>n(`N\xE3o foi poss\xEDvel converter: ${wo(ae,90)}`)).finally(()=>{i=!1})})}function W(_){let C=o.getInstance(_);if(!C)return;if(i){n("J\xE1 h\xE1 uma convers\xE3o em andamento. Aguarde o fim para iniciar outra.");return}if(x(C)){o.recusarEscrita();return}let p=s(),h=k(C,p);if(!h.length){n(`Nenhum n\xFAmero de documento (${p.tamanhos.join(" ou ")} d\xEDgitos) ou de processo (como ${p.exemploProcesso}) foi encontrado no texto. Os que j\xE1 s\xE3o link n\xE3o entram na conta.`);return}let T=mt(h),I=Math.max(0,h.length-pt);I&&(h=h.slice(0,pt)),V(C,h,p,T,I)}return{converterNumerosSeiEmLotePro:W}}};function Ds(e,o){return`<p class="Texto_Alinhado_Esquerda">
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
`}var qn={id:"minuta-watermark",globais(e){let o=e.adaptador,t=e.win;function n(s,m){let y=e.win.DOMParser??globalThis.DOMParser,v=new y().parseFromString(`<!doctype html><html><body>${s}</body></html>`,"text/html");return m(v.body),v.body.innerHTML}function r(s,m){o.transformBodyHtml(s,y=>n(y,v=>{for(let b of Array.from(v.querySelectorAll(m))){let c=b.closest("p");c?.parentNode?c.parentNode.removeChild(c):b.parentNode?.removeChild(b)}}))}function i(){try{let s=t.dadosProcessoPro?.listDocumentos;if(!Array.isArray(s))return null;let m=new URL(e.win.location.href).searchParams.get("id_documento"),y=s.find(v=>v.id_protocolo===m)?.documento;return typeof y=="string"?y:null}catch{return null}}function l(s,m,y="minuta"){let v=o.getInstance();if(!v)return;let c=(i()?.toLowerCase().includes("modelo")??!1)||y==="modelo"?"MODELO":"MINUTA",f=Ds(c,m);o.transformBodyHtml(v,k=>f+(k||"")),t.enableButtonSavePro?.()}function u(s){setTimeout(()=>{let m=o.findInBody(s,".minutaAncora")[0];if(!m)return;let y=[0,1,0,1];y.forEach((v,b)=>{setTimeout(()=>{m.style.opacity=String(v)},100*(b+1))}),setTimeout(()=>m.style.removeProperty("opacity"),100*(y.length+1)),m.scrollIntoView?.()},0)}function a(s){let m=o.getInstance(s);if(!m)return;let y=o.findInBody(m,".minutaAncora");if(y.length===0){l(null,"manual");return}let b=y.map(c=>c.textContent??"").join("").includes("MINUTA")?"modelo":"minuta";r(m,".minutaAncora"),l(null,"manual",b),u(m)}function d(){let s=o.getInstance();if(!s)return;i()?.toLowerCase().includes("minuta")?o.findInBody(s,".minutaAncora").length===0&&l(null,"auto"):o.findInBody(s,'.minutaAncora[data-type="auto"]').length>0&&r(s,'.minutaAncora[data-type="auto"]')}return{getMinutaWatermark:a,insertMinutaWatermark:l,insertAutomaticMinutaWatermark:d}}};var Ns=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function $n(e){let o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!o)return"";let[t,n,r]=[Number(o[1]),Number(o[2]),Number(o[3])],i=new Date(t,n-1,r);return i.getFullYear()!==t||i.getMonth()!==n-1||i.getDate()!==r?"":`${r} de ${Ns[n-1]} de ${t}`}function ft(e){let o=f=>ne(f),t=f=>f!=="",n=t(e.nome)?`, ${o(je(e.nome.trim()))}`:"",r=o(e.sobrenome.toUpperCase()),i=t(e.titulo)?`. <strong>${o(je(e.titulo.trim()))}</strong>`:"",l=t(e.edicao)?`. ${o(e.edicao)}. ed.`:"",u=t(e.local)?`, ${o(je(e.local.trim()))}`:"",a=t(e.editora)?`: ${o(je(e.editora.trim()))}`:"",d=t(e.ano)?`, ${o(e.ano)}`:"",s=t(e.volume)?`, v. ${o(e.volume)}`:"",m=t(e.paginas)?`. p.${o(e.paginas)}`:"",y=t(e.link)&&ve(e.link)?`. Dispon\xEDvel em: <a href="${o(e.link)}" target="_blank">&lt;${o(e.link)}&gt;</a>`:"",v=$n(e.data),b=v?`. Acesso em: ${v}`:"",c=r+n+i+l+u+a+d+s+m+y+b;return c===""?"":`${c}.`}var ht="ntRodape_item",Ve="ntRodape_footer",Hn=".ntRodape_item, .ntRodape, .ntRodape_tr",zn='<p class="Tabela_Texto_Alinhado_Esquerda ntRodape_tr">____________________________</p>';function Bn(e,o){let t=ne(e);return`<p class="Tabela_Texto_Alinhado_Esquerda ntRodape"><a name="footer_${t}" href="#item_${t}" class="anchorRefInternaPro"><span class="ntRodape_footer ancoraSei" data-ntrodape-ref="${t}" data-ntrodape="?" contenteditable="false">[?]</span></a> ${o}</p>`}function Fn(e){let o=ne(e);return`<sup><a href="#footer_${o}" name="item_${o}" class="anchorRefInternaPro"><span class="ntRodape_item ancoraSei" data-ntrodape="?" data-ntrodape-ref="${o}" contenteditable="false">[?]</span></a></sup> `}function jn(e,o=new Set){let t=new Map,n=0;for(let l of e)l.tipo==="item"&&(n+=1,t.set(l.ref,n));let r=[],i=[];for(let l of e){if(l.tipo!=="footer")continue;let u=t.get(l.ref);u!==void 0?r.push({ref:l.ref,chave:u}):o.has(l.ref)?r.push({ref:l.ref,chave:Number.isFinite(l.numero)?l.numero:Number.MAX_SAFE_INTEGER}):i.push(l.ref)}return r.sort((l,u)=>l.chave-u.chave),{numeroDe:t,ordem:r.map(l=>l.ref),orfaos:i}}var bt=e=>e.getAttribute("data-ntrodape-ref")??"";function Qn(e,o=new Set){let t=Array.from(e.querySelectorAll(`.${ht}[data-ntrodape-ref]`)),n=Array.from(e.querySelectorAll("p.ntRodape")).filter(u=>u.querySelector(`.${Ve}[data-ntrodape-ref]`)),r=u=>Number.parseInt(u.querySelector(`.${Ve}`)?.getAttribute("data-ntrodape")??"",10),i=jn([...t.map(u=>({tipo:"item",ref:bt(u)})),...n.map(u=>({tipo:"footer",ref:bt(u.querySelector(`.${Ve}`)),numero:r(u)}))],o);t.forEach((u,a)=>{u.setAttribute("data-ntrodape",String(a+1)),u.textContent=`[${a+1}]`});let l=new Map;for(let u of n){let a=bt(u.querySelector(`.${Ve}`)),d=i.numeroDe.get(a),s=u.querySelector(`.${Ve}`);d!==void 0&&(s.setAttribute("data-ntrodape",String(d)),s.textContent=`[${d}]`),u.remove(),l.set(a,u)}for(let u of i.ordem){let a=l.get(u);a&&e.append(a)}if(!i.ordem.length)for(let u of e.querySelectorAll(".ntRodape_tr"))u.remove();return i}function Un(e){for(let o of e.querySelectorAll(".ntRodape, .ntRodape_tr"))o.remove();for(let o of e.querySelectorAll(`.${ht}[data-ntrodape-ref]`))(o.closest("sup")??o).remove();for(let o of e.querySelectorAll('a[href^="#footer_"], a[href^="#item_"]'))o.remove()}var On=e=>e.getAttribute?.("htmlSpan")?.classes??[],qs=e=>e.getAttribute?.("htmlPAttributes")?.classes??[];function Vn(e,o){let t={itens:[],textos:[],rodapes:[],separadores:[]};for(let n of e.createRangeIn(o).getItems())if(n.is("$textProxy")||n.is("$text")){let r=On(n);r.includes(ht)?(t.itens.push(n),t.textos.push({no:n,tipo:"item"})):r.includes(Ve)&&t.textos.push({no:n,tipo:"rodape"})}else if(n.is("element")&&n.parent===o){let r=qs(n);if(r.includes("ntRodape_tr"))t.separadores.push(n);else if(r.includes("ntRodape")){let l=Array.from(e.createRangeIn(n).getItems()).find(u=>(u.is("$textProxy")||u.is("$text"))&&On(u).includes(Ve))?.getAttribute("htmlSpan")?.attributes??{};l["data-ntrodape-ref"]&&t.rodapes.push({bloco:n,ref:l["data-ntrodape-ref"],numero:Number.parseInt(l["data-ntrodape"],10)})}}return t}function $s(e,o,t){let n=o.getAttribute("htmlSpan")??{},r=`[${t}]`;if(o.data===r&&n.attributes?.["data-ntrodape"]===String(t))return;let i=Object.fromEntries(o.getAttributes());i.htmlSpan={...n,attributes:{...n.attributes,"data-ntrodape":String(t)}};let l=e.createRangeOn(o),u=l.start;e.remove(l),e.insertText(r,i,u)}function Gn(e,o,t=new Set){let n={numeroDe:new Map,ordem:[],orfaos:[]};return e.model.change(r=>{let i=Vn(r,o),l=d=>d.getAttribute("htmlSpan")?.attributes?.["data-ntrodape-ref"]??"";n=jn([...i.itens.map(d=>({tipo:"item",ref:l(d)})),...i.rodapes.map(d=>({tipo:"footer",ref:d.ref,numero:d.numero}))],t);let u=[],a=0;for(let d of i.textos)if(d.tipo==="item")a+=1,u.push({no:d.no,n:a});else{let s=n.numeroDe.get(l(d.no));s!==void 0&&u.push({no:d.no,n:s})}for(let d of[...u].reverse())$s(r,d.no,d.n);for(let d of n.orfaos){let s=i.rodapes.find(m=>m.ref===d);s&&r.remove(r.createRangeOn(s.bloco))}for(let d of n.ordem){let s=i.rodapes.find(m=>m.ref===d);s&&r.move(r.createRangeOn(s.bloco),r.createPositionAt(o,"end"))}if(!n.ordem.length)for(let d of i.separadores)r.remove(r.createRangeOn(d))}),n}function Wn(e,o){e.model.change(t=>{let n=Vn(t,o),r=[...n.itens,...n.rodapes.map(i=>i.bloco),...n.separadores];for(let i of[...r].reverse())t.remove(t.createRangeOn(i))})}function co(e,o){if(!e?.model||!e.editing||!o)return null;for(let t of Array.from(e.model.document.roots??[]))if(!(!t||t.rootName==="$graveyard"))try{let n=e.editing.view.document.getRoot(t.rootName);if(n&&e.editing.view.domConverter.mapViewToDom(n)===o)return t}catch{}return null}function Kn(e,o,t){let n=new Set;for(let r of Array.from(e.model.document.roots??[]))if(!(!r||r===o||r.rootName==="$graveyard"))for(let i of t(e.data.get({rootName:r.rootName})))n.add(i);return n}var Os='a[href^="#RefPro_"], a[href^="#footer_"], a[href^="#item_"]',Jn=new WeakSet,Xn=new WeakSet,vt=e=>e.replace(/["\\]/g,"\\$&");function Hs(e,o){let t=e.querySelector(`[name="${vt(o)}"], [id="${vt(o)}"]`);if(t)return t;let n=/^(item|footer)_(.+)$/.exec(o);return n?e.querySelector(`.ntRodape_${n[1]}[data-ntrodape-ref="${vt(n[2]??"")}"]`):null}function Ne(e){if(e.adaptador.versao!==5)for(let t of e.adaptador.getAllInstances())Xn.has(t)||(Xn.add(t),e.adaptador.on(t,"contentDom",()=>Ne(e)));let o=e.adaptador.versao===5?[e.doc]:e.adaptador.getAllInstances().map(t=>e.adaptador.getBodyContainer(t)?.ownerDocument);for(let t of o)!t||Jn.has(t)||(Jn.add(t),t.addEventListener("click",n=>{let r=n.target?.closest?.(Os);if(!r)return;let i=Hs(t,(r.getAttribute("href")??"").slice(1));(i?.closest("p")??i)?.scrollIntoView?.({behavior:"smooth",block:"center"})}))}var zs=[["nome","nr_Nome"],["sobrenome","nr_Sobrenome"],["titulo","nr_Titulo"],["edicao","nr_Edicao"],["ano","nr_Ano"],["local","nr_Local"],["editora","nr_Editora"],["volume","nr_Volume"],["paginas","nr_Paginas"],["link","nr_Link"],["data","nr_Data"]],Zn={id:"nota-rodape",globais(e){let o=e.adaptador,t=c=>Y(e.doc,c),n=c=>o.getBodyContainer(c),r=c=>o.findInBody(c,Hn).length>0;function i(c,f){let k=o.versao===5?Je(e,f):o.somenteLeitura(c);return k&&o.recusarEscrita(),k}function l(c){let f=e.doc.createElement("div");return f.append(...ye(e.doc,c)),Array.from(f.querySelectorAll(".ntRodape_item[data-ntrodape-ref]")).map(k=>k.getAttribute("data-ntrodape-ref")??"")}function u(c){if(o.versao===5){let f=co(c,n(c));f&&Gn(c,f,Kn(c,f,l))}else{let f=n(c);f&&Qn(f)}}function a(c){let k=typeof c=="object"&&c!==null&&("model"in c||o.getAllInstances().includes(c))?c:o.getInstance();if(!k)return!1;let x=o.versao===5?co(k,n(k)):null;return o.versao===5&&!x?(t("N\xE3o foi poss\xEDvel localizar o corpo do documento para atualizar as notas."),!1):i(k,x)?!1:(o.withEdit(k,()=>u(k)),!0)}function d(c){let f=c??o.getInstance();if(f){if(!r(f)){t("O documento n\xE3o tem notas de rodap\xE9.");return}a(f)&&(Ne(e),t("Notas de rodap\xE9 atualizadas com sucesso"))}}function s(c,f){let k=f??o.getInstance();if(!k)return;if(!r(k)){t("O documento n\xE3o tem notas de rodap\xE9.");return}let x=o.versao===5?co(k,n(k)):null;if(o.versao===5&&!x){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para remover as notas.");return}i(k,x)||(o.withEdit(k,()=>{if(o.versao===5)Wn(k,x);else{let w=n(k);w&&Un(w)}}),t("Notas de rodap\xE9 removidas com sucesso"))}function m(c,f){let k=f??o.getInstance();if(!k||c.trim()==="")return;let x=o.versao===5?co(k,n(k)):null;if(o.versao===5&&!x){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para inserir a nota.");return}if(i(k,x))return;let w=Le(16);o.withEdit(k,()=>{if(o.versao===5){let E=k;E.model.document.selection.getFirstPosition()?.root!==x&&E.model.change(S=>S.setSelection(x,"end"))}o.findInBody(k,".ntRodape_tr").length||o.appendToBody(k,zn),o.appendToBody(k,Bn(w,c)),o.insertHtml(k,Fn(w)),u(k)}),Ne(e)}function y(c){let f=k=>(c.querySelector(`#${k}`)?.value??"").toString();return Object.fromEntries(zs.map(([k,x])=>[k,f(x)]))}function v(c){let f=c??e.doc,k=f.querySelector("#nrABNTResult");k&&k.replaceChildren(...ye(e.doc,ft(y(f))))}function b(c){let f=c??o.getInstance();if(!f)return;let k=[["livre","Texto livre"],["abnt","Padr\xE3o ABNT"],["atualizar","Atualizar notas"],["remover","Remover notas"]],x=null,w=G=>{x&&(G==="livre"||G==="abnt"?x.removeAttribute("hidden"):x.setAttribute("hidden",""))},E=g("textarea",{id:"textNotaRodape",rows:"4",placeholder:"Digite o texto da nota de rodap\xE9"}),S=(G,V,W="text",_={})=>j(G,{para:V,largo:_.largo},g("input",{type:W,id:V,autocomplete:"off",..._.placeholder?{placeholder:_.placeholder}:{}})),D=qe({id:"nrABNTResult"},{vazio:"A nota formatada aparece aqui"});D.classList.add("texto");let H=re(le("duas",S("Nome do autor","nr_Nome"),S("Sobrenome do autor","nr_Sobrenome")),S("T\xEDtulo da publica\xE7\xE3o","nr_Titulo"),le("tres",S("Edi\xE7\xE3o","nr_Edicao","number"),S("Ano","nr_Ano","number"),S("Volume","nr_Volume","number")),le("duas",S("Local (cidade)","nr_Local"),S("Editora","nr_Editora")),le("duas",S("P\xE1ginas (inicial-final)","nr_Paginas"),S("Data do acesso","nr_Data","date")),S("Link da publica\xE7\xE3o","nr_Link","text",{placeholder:"https://"}),j("Nota formatada",{},D));H.classList.add("compacto");let O={livre:j("Texto da nota de rodap\xE9",{para:"textNotaRodape"},E),abnt:H,atualizar:g("div",{class:"spro-form"},ce("Atualiza a numera\xE7\xE3o e a ordem das notas de rodap\xE9 que j\xE1 existem no documento."),g("div",{},g("button",{type:"button",id:"btnNrUpdate",class:"spro-botao",onclick:()=>d(f)},"Atualizar notas"))),remover:g("div",{class:"spro-form"},ce("Remove todas as notas de rodap\xE9 do documento. Ctrl+Z desfaz."),g("div",{},g("button",{type:"button",id:"btnNrRemove",class:"spro-botao perigo",onclick:()=>{s(null,f),B.fechar()}},"Remover todas")))},$=we("nt",k,O,w);x=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let G=(D.textContent??"").trim()?ft(y(H)):"",V=E.value.trim(),W=G||ne(V).replace(/\r?\n/g,"<br>");if(!W){t("Digite o texto da nota de rodap\xE9.");return}m(W,f),B.fechar()}},"Inserir");for(let G of H.querySelectorAll("input"))G.addEventListener("input",()=>v(H)),G.addEventListener("change",()=>v(H));let B=te(e.doc,{titulo:"Inserir nota de rodap\xE9",largura:640,conteudo:g("div",{class:"spro-form"},$.barra,g("div",{},...$.paineis),g("div",{class:"spro-dialogo-rodape"},x))});$.selecionar("livre"),E.focus({preventScroll:!0})}return{getNotaRodape(c){let f=o.getInstance(c);f&&b(f)},getDialogNotaRodape:()=>{},openDialogNotaRodape:b,removeNtRodape:s,updateNrABNT:v,insertNtRodape:m,updateNtRodape:d,reorderNtRodape:a}},iniciar(e){Ne(e)}};function Ao(e,o,t,n){let r=e.adaptador.getInstance(o);if(!r)return;let i=e.adaptador.getSelectionParagraph(r);if(i){if(e.adaptador.somenteLeitura(r)){e.adaptador.recusarEscrita();return}e.adaptador.withEdit(r,()=>{e.adaptador.insertHtmlBefore(r,i,t),n?.(r,i)})}}var Bs='<div class="pageBreakPro" style="page-break-after: always"></div>',Yn={id:"page-break",globais:e=>({getPageBreak:o=>Ao(e,o,Bs)})};var ea="/sei/modulos/pesquisa/",xt="frmCheckerProcessoPublicoPro",Fs=60,js=500;function Qs(e,o,t,n){let r=[];for(let l of e.querySelectorAll("#tblDocumentos tr.infraTrClara")){let u=[...l.querySelectorAll("td")].map(c=>(c.textContent??"").trim()),a=l.querySelector("a.ancoraPadraoAzul")?.getAttribute("onclick")??"",d=/'([^']+)'/.exec(a)?.[1],s=d?`${o}${ea}${d}`:"",m=u[2]??"",y=u[1]??"",v=`${ne(m)}&nbsp;(${ne(n)}${ne(y)})`,b=s===""||!ve(s);r.push({html:b?v:`<a class="ancoraSei" href="${ne(s)}" target="_blank">${v}</a>`,rotulo:`${m} (${n}${y})${b?" [documento restrito]":""}`,restrito:b})}let i=(e.querySelector("#tblCabecalho tr.infraTrClara")?.querySelectorAll("td")[1]?.textContent??"").trim();return i&&r.push({html:ve(t)?`<a class="ancoraSei" href="${ne(t)}" target="_blank">${ne(i)}</a>`:ne(i),rotulo:`${i} (o processo)`,restrito:!1}),r}var oa={id:"processo-publico",globais(e){let o=e.adaptador,t=e.win,n=y=>Y(e.doc,y),r=()=>e.win.location?.origin??"",i=()=>`${r()}/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`,l=y=>new Promise(v=>setTimeout(v,y)),u=y=>new e.win.DOMParser().parseFromString(y,"text/html");function a(){let y=e.doc.getElementById(xt);return y||(y=e.doc.createElement("iframe"),y.id=xt,y.setAttribute("style","width:1px;height:1px;position:absolute;top:-100px;display:none;"),y.setAttribute("tabindex","-1"),y.setAttribute("scrolling","no"),e.doc.body.append(y)),y}let d=()=>{try{return e.doc.getElementById(xt)?.contentDocument??null}catch{return null}};async function s(y){for(let v=0;v<Fs;v+=1){let b=d(),c=b?y(b):null;if(c)return c;await l(js)}return null}function m(y){try{t.setParamEditor?.(y)}catch{}let v=o.getInstance(y);if(!v)return;let b=g("input",{type:"text",id:"processoPub",autocomplete:"off",placeholder:"N\xFAmero do processo"});b.value=t.dadosProcessoPro?.listAndamento?.processo??"";let c=g("input",{type:"text",id:"captchaPub",autocomplete:"off",placeholder:"C\xF3digo da imagem"}),f=qe({id:"searchPub_captcha"},{vazio:"Carregando o c\xF3digo\u2026"}),k=g("p",{id:"searchPub_result",class:"spro-dica",style:"flex:1;"}),x=g("div",{id:"listaDocPublico",class:"spro-checklist",role:"radiogroup","aria-label":"Documentos do processo"}),w=j("Documentos do processo",{largo:!0},x);w.setAttribute("hidden","");let E=[],S=0,D=g("button",{type:"button",id:"searchPub_search",class:"spro-botao"},fe("busca",15),"Pesquisar"),H=g("button",{type:"button",class:"spro-botao primario",disabled:""},"Inserir"),O=(C,p="")=>{k.textContent=p,C?D.setAttribute("disabled",""):D.removeAttribute("disabled")},$=()=>{t.delayCrash=!1,O(!1,"N\xE3o foi poss\xEDvel usar a pesquisa p\xFAblica agora. Tente de novo.")};async function B(){S+=1;let C=S;f.replaceChildren(),c.value="",O(!0,"Carregando o c\xF3digo de verifica\xE7\xE3o\u2026");let p=a();p.src=i();let h=await s(I=>I.querySelector("#seiSearch")?I.querySelector("#lblCaptcha img")?.getAttribute("src")??I.querySelector("#imgCaptcha")?.getAttribute("src")??null:null);if(C!==S)return;if(!h){O(!1,"N\xE3o foi poss\xEDvel carregar a pesquisa p\xFAblica. Tente de novo.");return}let T=g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Outro c\xF3digo","aria-label":"Outro c\xF3digo",onclick:()=>void B()},fe("atualizar",15));f.replaceChildren(g("img",{src:h,alt:"C\xF3digo de verifica\xE7\xE3o"}),T),O(!1,""),c.focus({preventScroll:!0})}async function G(){let C=b.value.trim(),p=c.value.trim();if(!C||!p){n("Digite o processo e o c\xF3digo da imagem.");return}t.delayCrash=!0,w.setAttribute("hidden",""),H.setAttribute("disabled",""),O(!0,"Pesquisando\u2026");let h=d();if(!h){O(!1,"A pesquisa p\xFAblica n\xE3o est\xE1 carregada."),t.delayCrash=!1;return}let T=h.querySelector("#txtCaptcha")??h.querySelector("#txtInfraCaptcha"),I=h.querySelector("#txtProtocoloPesquisa");I&&(I.value=C),T&&(T.value=p),h.querySelector("#sbmPesquisar")?.click(),await l(800);let A=await s(M=>M.querySelector("#conteudo a.protocoloNormal")?.getAttribute("href")??null);if(t.delayCrash=!1,!A){O(!1,"Processo n\xE3o encontrado ou c\xF3digo incorreto. Confira e tente com outro c\xF3digo."),B().catch($);return}await V(`${r()}${ea}${A}`)}async function V(C){try{let p=await(e.fetch??e.win.fetch.bind(e.win))(C),h=u(await p.text());E=Qs(h,r(),C,t.getCitacaoDoc?.()??"SEI n\xBA ")}catch{O(!1,"N\xE3o foi poss\xEDvel ler o processo. Tente de novo.");return}x.replaceChildren(...E.map((p,h)=>ge({name:"docPublico",value:String(h),...h===0?{checked:"checked"}:{}},p.rotulo,"radio"))),w.removeAttribute("hidden"),H.removeAttribute("disabled"),O(!1,E.length?`${E.length} ${E.length===1?"item encontrado":"itens encontrados"}.`:"O processo n\xE3o tem documentos p\xFAblicos.")}D.addEventListener("click",()=>void G().catch($)),c.addEventListener("keydown",C=>{C.key==="Enter"&&(C.preventDefault(),G().catch($))}),H.addEventListener("click",()=>{let C=[...x.querySelectorAll("input")].find(h=>typeof h.checked=="boolean"?h.checked:h.hasAttribute("checked")),p=C?E[Number(C.getAttribute("value"))]:void 0;if(!p){n("Escolha o documento a inserir.");return}o.withEdit(v,()=>o.insertHtml(v,p.html)),_.fechar()});let W=re(j("Processo",{para:"processoPub"},b),le("duas",j("Imagem de verifica\xE7\xE3o",{},f),j("Digite o c\xF3digo da imagem",{para:"captchaPub"},c)),g("div",{class:"spro-barra fim"},k,D),w,g("div",{class:"spro-dialogo-rodape"},H)),_=te(e.doc,{titulo:"Adicionar link de documento p\xFAblico",largura:640,conteudo:W,aoFechar:()=>{S+=1,t.delayCrash=!1}});B().catch($)}return{getCheckerProcessoPublicoPro:a,openDialogProcessoPublicoPro:m}}};function ta(e,o,t){let n=e.jQuery,r=n?.(o).qrcode;if(!n||typeof r!="function")return null;o.replaceChildren();try{n(o).qrcode?.(t)}catch{return o.replaceChildren(),null}return o.querySelector("img, canvas")}var uo={"QrPro-size":"140","QrPro-fill":"#333333","QrPro-background":"#ffffff","QrPro-minversion":"6","QrPro-eclevel":"L","QrPro-quiet":"1","QrPro-radius":"50","QrPro-mode":"0","QrPro-msize":"20","QrPro-mposx":"50","QrPro-mposy":"50","QrPro-font":"Arial","QrPro-fontcolor":"#ff9818"},Us=[["QrPro-size"," px"],["QrPro-minversion",""],["QrPro-quiet","m\xF3dulo"],["QrPro-radius","%"],["QrPro-msize","%"],["QrPro-mposx","%"],["QrPro-mposy","%"]],Vs=["Arial","Helvetica","Times","Times New Roman","Courier","Courier New","Verdana","Tahoma","Impact"],Gs=[["0","Normal"],["1","Etiqueta em faixa"],["2","Etiqueta em caixa"],["3","Imagem em faixa"],["4","Imagem em caixa"]],Ws=[["L","Baixo (7%)"],["M","M\xE9dio (15%)"],["Q","1/4 (25%)"],["H","Alto (30%)"]],ra={id:"qr-code",globais(e){let o=e.adaptador,t=E=>Y(e.doc,E),n=E=>e.doc.querySelector(E),r=E=>n(`#${E}`)?.value??"",i=()=>e.win.NAMESPACE_SPRO??"SEI Pro",l=()=>`${e.base}icons/menu/seipro.png`,u=(E,S,D,H)=>ro({id:E,min:S,max:D,step:H,value:uo[E]??""}),a=E=>g("p",{class:"spro-subtitulo"},E);function d(){let E=Go({id:"optionsQrAdvanced",style:"display:none;"},a("Tamanho e margens"),le("duas",j("Tamanho do QR",{para:"QrPro-size",valor:"140 px"},u("QrPro-size",100,500,50)),j("Vers\xE3o",{para:"QrPro-minversion",valor:"6"},u("QrPro-minversion",1,10,1)),j("Margem de folga",{para:"QrPro-quiet",valor:"1 m\xF3dulo"},u("QrPro-quiet",0,4,1)),j("Raio de canto",{para:"QrPro-radius",valor:"50%"},u("QrPro-radius",0,50,10))),a("Cores"),le("duas",j("Preenchimento",{para:"QrPro-fill"},no({id:"QrPro-fill",value:uo["QrPro-fill"]??""})),j("Fundo",{para:"QrPro-background"},no({id:"QrPro-background",value:uo["QrPro-background"]??""}),ge({id:"QrPro-background-transparent"},"Fundo transparente"))),a("Corre\xE7\xE3o e modo"),le("duas",j("Corre\xE7\xE3o de erros",{para:"QrPro-eclevel"},g("select",{id:"QrPro-eclevel"},...Ws.map(([D,H])=>g("option",{value:D},H)))),j("Modo",{para:"QrPro-mode"},g("select",{id:"QrPro-mode"},...Gs.map(([D,H])=>g("option",{value:D},H))))),g("div",{class:"QrMode-etiqueta QrMode-imagem",style:"display:none;"},le("tres",j("Tamanho da etiqueta",{para:"QrPro-msize",valor:"20%"},u("QrPro-msize",0,40,1)),j("Posi\xE7\xE3o X",{para:"QrPro-mposx",valor:"50%"},u("QrPro-mposx",0,100,1)),j("Posi\xE7\xE3o Y",{para:"QrPro-mposy",valor:"50%"},u("QrPro-mposy",0,100,1)))),g("div",{class:"QrMode-etiqueta",style:"display:none;"},le("tres",j("Nome da fonte",{para:"QrPro-font"},g("select",{id:"QrPro-font"},...Vs.map(D=>g("option",{value:D},D)))),j("Cor da fonte",{para:"QrPro-fontcolor"},no({id:"QrPro-fontcolor",value:uo["QrPro-fontcolor"]??""})),j("Etiqueta",{para:"QrPro-label"},g("input",{id:"QrPro-label",type:"text",value:i()})))),g("div",{class:"QrMode-imagem",style:"display:none;"},j("Imagem",{para:"QrPro-image",dica:"A imagem entra no QR conforme o modo escolhido."},g("input",{id:"QrPro-image",type:"file",accept:"image/*"})),g("img",{id:"QrPro-img-buffer",style:"display:none",src:l(),alt:""}))),S=Re("Restaurar padr\xF5es",()=>m(),{id:"QrPro-reset"});return S.style.display="none",g("div",{id:"qrCodeLab",class:"spro-form spro-lateral"},qe({id:"qrCodeResult"},{vazio:"A pr\xE9via do QR aparece aqui",xadrez:!1}),g("div",{class:"spro-barra"},Re("Op\xE7\xF5es avan\xE7adas",()=>s(),{id:"toggleOptionsQR",expansivel:!0}),S),E)}function s(){let E=n("#optionsQrAdvanced");if(!E)return;E.style.display=E.style.display==="none"?"":"none";let S=n("#qrCodeLab");E.style.display===""?S?.setAttribute("data-aberto",""):S?.removeAttribute("data-aberto");let D=n("#QrPro-reset");D&&(D.style.display=E.style.display)}function m(){for(let[H,O]of Object.entries(uo)){let $=n(`#${H}`);$&&($.value=O)}let E=n("#QrPro-label");E&&(E.value=i());let S=n("#QrPro-background-transparent");S&&(S.checked=!1,S.removeAttribute("checked")),n("#QrPro-img-buffer")?.setAttribute("src",l());let D=n("#qrCodeLab");D&&Ue(D),k()}function y(E){n("#tipQrCodeUrl")?.remove();let S=n("#qrCodeResult");if(E===""||!ve(E)||E.length<=50||!S)return;let D=g("div",{id:"tipQrCodeUrl",class:"spro-aviso-inline"},g("span",{},"Endere\xE7o longo deixa o QR denso e dif\xEDcil de ler."),Re("Gerar link curto",()=>b()));S.before(D)}function v(E){let S=n("#qrCodeText");S&&(S.value=E),k()}function b(){let E=r("qrCodeText").trim(),S=e.win.ajaxTinyUrl;if(typeof S!="function"){t("O servi\xE7o de link curto n\xE3o est\xE1 dispon\xEDvel.");return}Promise.resolve(S(E,"","setinput")).catch(()=>t("Erro: n\xE3o foi poss\xEDvel gerar o link curto"))}function c(){let E=n("#qrCodeLab");if(E)for(let[S,D]of Us){let H=r(S);Qe(E,S,D==="m\xF3dulo"?`${H} ${H==="1"?"m\xF3dulo":"m\xF3dulos"}`:`${H}${D}`)}}function f(E){let S=D=>Number.parseInt(r(D),10);return{render:"image",ecLevel:r("QrPro-eclevel"),minVersion:S("QrPro-minversion"),fill:r("QrPro-fill"),background:n("#QrPro-background-transparent:checked")?null:r("QrPro-background"),text:E,size:S("QrPro-size"),radius:S("QrPro-radius")*.01,quiet:S("QrPro-quiet"),mode:S("QrPro-mode"),mSize:S("QrPro-msize")*.01,mPosX:S("QrPro-mposx")*.01,mPosY:S("QrPro-mposy")*.01,label:r("QrPro-label"),fontname:r("QrPro-font"),fontcolor:r("QrPro-fontcolor"),image:n("#QrPro-img-buffer")}}function k(){let E=n("#qrCodeResult");if(!E)return;E.replaceChildren(),E.classList.toggle("xadrez",n("#QrPro-background-transparent:checked")!==null);for(let H of e.doc.querySelectorAll(".QrMode-etiqueta, .QrMode-imagem"))H.style.display="none";c();let S=r("QrPro-mode");if(S==="1"||S==="2")for(let H of e.doc.querySelectorAll(".QrMode-etiqueta"))H.style.display="";else if(S==="3"||S==="4")for(let H of e.doc.querySelectorAll(".QrMode-imagem"))H.style.display="";let D=r("qrCodeText");D!==""&&!ta(e.win,E,f(D))&&t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),y(D)}function x(E,S){let D=S??o.getInstance();if(!D)return!1;let H=n("#qrCodeResult img")?.getAttribute("src")??"";return/^data:image\/(png|jpeg|gif|webp);base64,/i.test(H)?o.somenteLeitura(D)?(o.recusarEscrita(),!1):(o.withEdit(D,()=>o.insertHtml(D,`<img src="${ne(H)}" alt="${ne(E)}">`)),!0):(t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),!1)}function w(E){let S=E??o.getInstance();if(!S)return;let D=g("input",{type:"text",id:"qrCodeText",placeholder:"Endere\xE7o, texto ou qualquer dado",autocomplete:"off"}),H=(o.getSelectedText(S)||String(e.win.getSelection?.()??"")).trim();H&&(D.value=H),D.addEventListener("input",()=>k()),D.addEventListener("change",()=>k());let O=d();for(let B of["input","change"])O.querySelector("#optionsQrAdvanced")?.addEventListener(B,()=>k());O.querySelector("#QrPro-image")?.addEventListener("change",B=>{let G=B.target.files?.[0];if(!G)return;let V=new FileReader;V.onload=()=>{let W=String(V.result??"");if(!/^data:image\//i.test(W)){t("Escolha um arquivo de imagem.");return}n("#QrPro-img-buffer")?.setAttribute("src",W);let _=n("#QrPro-mode");_&&(_.value="4"),setTimeout(k,200)},V.readAsDataURL(G)});let $=te(e.doc,{titulo:"Gerar C\xF3digo QR",largura:760,conteudo:re(j("Texto a codificar",{para:"qrCodeText"},D),O,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let B=D.value.trim();if(!B){t("Digite o texto a codificar");return}x(B,S)&&$.fechar()}},"Inserir")))});H&&k()}return{getQrCode(E){let S=o.getInstance(E);S&&w(S)},getDialogQrCode:()=>{},openDialogQrCode:w,buildHtmlQrCodeLab:d,resetOptionsQR:m,toggleOptionsQR:s,tipQrCodeUrl:y,setInputTinyUrl:v,convertTinyURL:b,updateQrCode:k,setQrCode:x}}};var na=5,aa=5,ia=49,Se=(e,o)=>Number.parseInt(e?.getAttribute(o)??"",10);function Ks(e,o){let t=e?.closest(".cke_toolgroup")?.querySelector(".divQuickTable");if(t)return t;let n=e?.closest(".ck-toolbar__items")?.querySelector(".divQuickTable");if(n)return n;for(let r=e?.previousElementSibling??null;r;r=r.previousElementSibling)if(r.classList.contains("divQuickTable"))return r;return o.querySelector(".divQuickTable")}var sa={id:"quick-table",globais(e){let o=e.adaptador;function t(){for(let s of e.doc.querySelectorAll(".divQuickTable"))s.replaceChildren(),go(s);for(let s of e.doc.querySelectorAll(".getQuickTableButtom"))s.classList.add("cke_button_off"),s.classList.remove("cke_button_on")}function n(s){if(!s)return;let m=Se(s,"data-row"),y=Se(s,"data-col"),v=s.closest("table");if(!v)return;for(let f of v.querySelectorAll("td"))f.classList.remove("td_hover");let b=()=>[...v.querySelectorAll("tr")];if(m>=3&&Se(b().at(-1)?.querySelector("td"),"data-row")>m+1&&(b().at(-1)?.remove(),v.setAttribute("data-row",String(Se(v,"data-row")-1))),y>=3&&Se(b().at(-1)?.lastElementChild,"data-col")>y+1){for(let f of b())f.lastElementChild?.remove();v.setAttribute("data-col",String(Se(v,"data-col")-1))}for(let f of v.querySelectorAll("td"))Se(f,"data-row")<=m&&Se(f,"data-col")<=y&&f.classList.add("td_hover");let c=s.closest(".divQuickTable")?.querySelector(".quickTableInfo");if(c&&(c.textContent=`Tabela ${m+1}x${y+1}`),m===Se(v,"data-row")&&m<ia){let f=b().at(-1)?.cloneNode(!0);f&&(f.querySelectorAll("td").forEach((k,x)=>{k.setAttribute("data-row",String(m+1)),k.setAttribute("data-col",String(x)),k.classList.remove("td_hover")}),(v.querySelector("tbody")??v).append(f),v.setAttribute("data-row",String(m+1)))}if(y===Se(v,"data-col")&&y<ia){for(let f of b()){let k=f.lastElementChild?.cloneNode(!0);k&&(k.setAttribute("data-col",String(y+1)),k.classList.remove("td_hover"),f.append(k))}v.setAttribute("data-col",String(y+1))}}function r(){let s=e.doc,m=s.createDocumentFragment(),y=s.createElement("div");y.className="quickTableInfo",y.textContent="Inserir Tabela";let v=s.createElement("table");v.setAttribute("data-row",String(na-1)),v.setAttribute("data-col",String(aa-1));for(let c=0;c<na;c+=1){let f=s.createElement("tr");for(let k=0;k<aa;k+=1){let x=s.createElement("td");x.setAttribute("data-row",String(c)),x.setAttribute("data-col",String(k)),f.append(x)}v.append(f)}let b=c=>n(c.target?.closest("td")??null);return v.addEventListener("mouseover",b),v.addEventListener("mouseout",b),v.addEventListener("click",c=>{let f=c.target?.closest("td");f&&d(f)}),m.append(y,v),m}function i(s){if(!s)return;let m=Ks(s,e.doc);s.classList.contains("cke_button_on")?(t(),s.classList.add("cke_button_off"),s.classList.remove("cke_button_on")):(m&&(m.replaceChildren(r()),mo(m)),s.classList.remove("cke_button_off"),s.classList.add("cke_button_on"))}function l(s){let m=s?.closest(".ck-toolbar__items, .cke_toolbox, .cke"),y=m?[...m.querySelectorAll(".getTablestylesButtom")]:[];y.length||(y=[...e.doc.querySelectorAll(".getTablestylesButtom")]);for(let v of y)v.classList.remove("cke_button_disabled")}function u(s,m){let y='<table border="1" cellspacing="1" cellpadding="1" style="border-collapse:collapse; border-color:#646464;margin-left:auto; margin-right:auto; width:80%;">';y+="  <tbody>";for(let v=0;v<=s;v+=1){y+="      <tr>";for(let b=0;b<=m;b+=1)y+='          <td><p class="Tabela_Texto_Alinhado_Esquerda" ><br></p></td>';y+="      </tr>"}return`${y}  </tbody></table>`}function a(s,m){let y=m?m.nextElementSibling:o.getBodyContainer(s)?.lastElementChild,v=y?.tagName==="TABLE"?y.querySelector("td p"):null;if(!v)return;let b=v.ownerDocument,c=b.defaultView?.getSelection?.();if(!c)return;let f=b.createRange();f.setStart(v.firstChild??v,0),f.collapse(!0),c.removeAllRanges(),c.addRange(f)}function d(s){let m=o.getInstance(s);if(!m){t();return}let y=u(Se(s,"data-row"),Se(s,"data-col")),v=o.getSelectionParagraph(m);o.withEdit(m,()=>{if(!v)return o.insertHtml(m,y);let b=v.nextElementSibling;b?o.insertHtmlBefore(m,b,y):o.appendToBody(m,y)}),t(),l(s),a(m,v)}return{getQuickTable:i,quickTableOver:n,hideQuickTable:t,quickTableClick:d}}};function Co(e,o,t,n,r){let i=e.adaptador;if(i.versao===5){let u=Ie(o,t);return u&&Je(e,u)?(i.recusarEscrita(),!1):t.id?!0:!!e.win.SeiProGhs?.setAtributos(t,{id:n},o)}if(i.somenteLeitura(o))return i.recusarEscrita(),!1;if(r)for(let u of t.querySelectorAll(`a.${r}`))u.remove();let l=t.ownerDocument.createElement("a");return l.setAttribute("name",n),r&&(l.className=r),t.prepend(l),!0}function So(e,o,t=!1){if(t&&e.id)return e.id;let n=e.querySelector(`a[name^="${o}"]`);return n?n.getAttribute("name"):e.id?.startsWith(o)?e.id:null}var Js=[1,2,3,4],yt=["Paragrafo_Numerado_Nivel","Item_Nivel"];function la(e){let o=yt.map(()=>[0,0,0,0]);return e.map(({classe:t})=>{if(t==="sessionBreakPro"){for(let n of o)n.fill(0);return{item:""}}for(let n=0;n<yt.length;n+=1)for(let r of Js){if(t!==`${yt[n]}${r}`)continue;let i=o[n];i[r-1]=(i[r-1]??0)+1;for(let l=r;l<4;l+=1)i[l]=0;return{item:i.slice(0,r).join(".")}}return{item:""}})}var Ze="RefPro_",Xs="refpro",ca=(e,o,t)=>`[${o||e.trim()===""?"":`${e.trim()} `}${t}]`,da={id:"ref-interna",globais(e){let o=e.adaptador,t=s=>Y(e.doc,s);function n(s){let m=s??o.getInstance();if(!m)return!1;let y=o.findInBody(m,"p");if(!y.length)return!1;let v=la(y.map(c=>({classe:(c.getAttribute("class")??"").trim()}))),b=[];return y.forEach((c,f)=>{let k=v[f]?.item;if(!k)return;let x=So(c,Ze,o.versao===5),w=x?.startsWith(Ze)?x.slice(Ze.length):x??Le(16);b.push({ref:w,nome:x??`${Ze}${w}`,item:k,text:c.textContent??"",ancorado:!!x,el:c})}),b}function r(s,m){let y=new Set(m.filter(v=>v.ancorado&&!v.nome.startsWith(Ze)).map(v=>v.nome));return o.findInBody(s,'a[href^="#"]').filter(v=>(v.getAttribute("href")??"").startsWith(`#${Ze}`)||y.has((v.getAttribute("href")??"").slice(1))&&/^\[[^\]]*\d[^\]]*\]$/.test((v.textContent??"").trim()))}function i(s,m,y){let v=n(s),b=[];if(!v)return{mudar:b,perdidas:0};let c=r(s,v);if(!c.length)return{mudar:b,perdidas:0};let f=new Map(v.filter(x=>x.ancorado).map(x=>[x.nome,x.item])),k=0;for(let x of c){let w=f.get((x.getAttribute("href")??"").slice(1));if(w===void 0){k+=1;continue}let E=ca(m,y,w);(x.textContent??"")!==E&&b.push({a:x,texto:E})}return{mudar:b,perdidas:k}}function l(s,m,y){let{mudar:v,perdidas:b}=i(s,m,y),c=0;return v.length&&o.withEdit(s,()=>c=ut(e,v)),{atualizadas:c,perdidas:b,recusadas:v.length-c}}function u(s,m,y){let v,b,c;typeof s=="string"||s===void 0?(v=o.getInstance(),b=s??"",c=m===!0):(v=s,b=typeof m=="string"?m:"",c=y===!0),v&&l(v,b,c)}function a(s){let m=o.getInstance(s);if(!m)return;let y=n(m);if(!y||y.length===0){t("O documento n\xE3o tem par\xE1grafos numerados para referenciar.");return}let v=g("input",{type:"text",id:"prefixo",placeholder:"ex.: item, par\xE1grafo, art.",autocomplete:"off"}),b=g("input",{type:"checkbox",id:"hidePrefix"}),c=g("label",{class:"spro-caixa"},b,g("span",{},"N\xE3o utilizar prefixo")),f=g("select",{id:"selectRef",multiple:"multiple",size:String(Math.min(8,Math.max(4,y.length)))},...y.map(w=>{let E=w.text.trim(),S=E.replace(/^(.{50}[^\s]*)[\s\S]*/,"$1");return g("option",{value:`${w.ref}-${w.item}`},`${w.item}. ${S}${S.length<E.length?"...":""}`)})),k=()=>b.matches(":checked")||v.value.trim()==="",x=te(e.doc,{titulo:"Inserir refer\xEAncia interna",largura:640,conteudo:re(j("Prefixo",{para:"prefixo"},v,c),j("Par\xE1grafos numerados",{para:"selectRef",dica:"Selecione um ou mais (Ctrl ou Shift para v\xE1rios)."},f),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>{let{perdidas:w,recusadas:E}=l(m,v.value,k());Ne(e),!E&&t(w?`Refer\xEAncias atualizadas. ${w} apontam para par\xE1grafos que n\xE3o existem mais.`:"Refer\xEAncias atualizadas com sucesso")}},"Atualizar refer\xEAncias"),g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=y.filter(E=>[...f.querySelectorAll("option")].some(S=>S.value===`${E.ref}-${E.item}`&&S.selected));if(!w.length){t("Selecione ao menos um par\xE1grafo numerado.");return}d(m,w,v.value,k())&&x.fechar()}},"Inserir")))})}function d(s,m,y,v){if(o.somenteLeitura(s))return o.recusarEscrita(),!1;let b=m.filter(x=>x.el.isConnected);if(!b.length)return t("Os par\xE1grafos escolhidos n\xE3o existem mais no documento."),!1;let c=b.map(x=>`<a href="#${ne(x.nome)}" class="ancoraSei refInternaPro anchorRefInternaPro" contenteditable="false">${ne(ca(y,v,x.item))}</a>`),f=c.length>1?`${c.slice(0,-1).join(", ")} e ${c.at(-1)}`:c[0]??"",k=!1;return o.withEdit(s,()=>{let{mudar:x}=i(s,y,v);x.length&&ut(e,x);for(let w of b)if(!w.ancorado&&!Co(e,s,w.el,w.nome,Xs))return;o.insertHtml(s,` ${f} `),k=!0}),Ne(e),k}return{getRefInterna:a,updateRefsInternas:u,getNiveisParagrafos:n,clickScroolToRef:()=>Ne(e)}},iniciar(e){Ne(e)}};var Zs={fundo:"#F0F8FF",texto:"#0000FF",tag:"u"},Ys={fundo:"#FFF0F5",texto:"#FF0000",tag:"s"},Ye=e=>e==="add"?Zs:Ys,el="position:fixed;z-index:2147483000;padding:10px;background:#fff;border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2);text-align:left;",ol=new Set(["Shift","Meta","Control","Alt","AltGraph","CapsLock","NumLock","ScrollLock","Escape","ContextMenu","Dead","Unidentified","Process","Home","End","PageUp","PageDown","Insert"]),tl="Nenhuma revis\xE3o identificada neste documento.",rl="Revis\xF5es realizadas com sucesso",nl="No editor do SEI 5, o rastreio autom\xE1tico de altera\xE7\xF5es ao digitar ainda n\xE3o est\xE1 dispon\xEDvel. Selecione um trecho antes de digitar para registrar a revis\xE3o, ou use o gerenciador de revis\xF5es.";function Et(){let e=new Date,o=t=>String(t).padStart(2,"0");return`${o(e.getDate())}/${o(e.getMonth()+1)}/${e.getFullYear()} ${o(e.getHours())}:${o(e.getMinutes())}`}function Po(e){let o=e.parentNode;o&&(o.insertBefore(e.ownerDocument.createTextNode(e.textContent??""),e),o.removeChild(e))}function ua(e){let o=e.previousElementSibling;o?.classList?.contains("reviewSP")&&o.parentNode?.removeChild(o)}function Ge(e){e.parentNode?.removeChild(e)}function al(e,o){for(let i of[...e.querySelectorAll(".reviewDisplayPro")])Ge(i);let t=o.mode;if(t==="acceptAll"||t==="rejectAll"){for(let i of[...e.querySelectorAll(".reviewSeiPro")]){let l=i.getAttribute("data-review");l==="add"?(ua(i),t==="acceptAll"?Po(i):Ge(i)):l==="delete"&&(t==="acceptAll"?Ge(i):Po(i))}return}if(t!=="accept"&&t!=="reject")return;let n=[...e.querySelectorAll("span[data-id-review]")].find(i=>i.getAttribute("data-id-review")===String(o.idReview));if(!n)return;let r=(n.getAttribute("data-review")??o.type)==="add";r&&ua(n),t==="accept"?r?Po(n):Ge(n):r?Ge(n):Po(n)}var il=new Set(["P","SPAN","B","I","U","S","STRONG","EM","BR","SUB","SUP","DEL","INS"]),sl=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","BASE","FORM","SVG","MATH","TEMPLATE","NOSCRIPT"]),ll=new Set(["class","style"]);function cl(e){for(let o of[...e.querySelectorAll(".reviewDisplayPro")])Ge(o);for(let o of[...e.querySelectorAll("*")]){if(!o.parentNode)continue;let t=o.tagName.toUpperCase();sl.has(t)?Ge(o):il.has(t)||o.replaceWith(...o.childNodes)}for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes]){let n=t.name.toLowerCase(),r=n==="style"&&/url\s*\(|expression|javascript:|@import/i.test(t.value);(!ll.has(n)||r)&&o.removeAttribute(t.name)}}var pa=new WeakMap,dl=e=>{let o=pa.get(e);if(o)return o;let t={balao:null,gerenciador:null,instrumentados:new WeakSet,avisouCk5:!1,mousedownLigado:!1};return pa.set(e,t),t};function ma(e){let o=e.adaptador,t=dl(e),n=e.win,r=e.doc,i=R=>Y(r,R),l=()=>{let R=n.getOptionsPro?.("usuarioSistema");return typeof R=="string"?R:""},u=R=>new e.win.DOMParser().parseFromString(`<!doctype html><html><body>${R}</body></html>`,"text/html");function a(R,q,F){let K=R.comment??"",J=String(R.id_review),U=String(R.type),ee=Ye(U),se=R.html?typeof R.html=="string"?ye(r,R.html):R.html:null,me=(Pe,ke,We,$a,Oa)=>{let Ro=g("span",{class:"action",role:"button",tabindex:"0",style:`float:right;font-size:80%;margin-left:10px;cursor:pointer;color:${ke};`,...F?{}:{"data-spro-click":"parent.removeReviewPro"},"data-readonly":String(q),"data-id-review":J,"data-mode":Pe,"data-type":U,title:$a},fe(Oa,14,r),` ${We}`);return F&&(Ro.addEventListener("click",()=>F.decidir(Pe,J,U,q)),Ro.addEventListener("keydown",Lt=>{let Rt=Lt.key;(Rt==="Enter"||Rt===" ")&&(Lt.preventDefault(),F.decidir(Pe,J,U,q))})),Ro},be=K===""?q?"Nenhum coment\xE1rio":"Adicionar coment\xE1rio":K,xe=Pe=>{let ke=g("span",{style:"color:#777;font-size:90%;display:block;font-style:italic;margin:10px 0 5px 0;padding:5px;border-radius:5px;",...Pe?{"data-info":K===""?"new":"update",...F?{}:{"data-spro-click":"parent.addCommentReviewPro"}}:{}},fe("nota",14,r)," ",g("span",{class:"commentReview info",style:"padding:3px;"},be));return Pe&&F&&ke.addEventListener("click",()=>F.comentar(ke)),ke},ze=l()===R.user&&!q;return g("div",{class:"reviewDisplayPro",unselectable:"on"},g("span",{contenteditable:"false"},R.text?g("span",{style:"margin:5px;display:block;"},g("span",{style:`background-color:${ee.fundo};`},g(ee.tag,{style:`color:${ee.texto};`},R.text))):null,se?g("div",{class:"textReview","data-spro-tip":"Clique para rolar at\xE9 o texto",...F?{onclick:()=>F.rolar(J)}:{"data-spro-click":"scroolToReview","data-spro-args":JSON.stringify([J])}},...se):null,g("span",{style:"color:#777;font-size:90%;margin-left:5px;"},fe("pessoa",14,r),g("span",{class:"info"})," ",g("strong",{class:"title-reviewtip",title:R.user},R.user)),g("span",{style:"color:#777;font-size:80%;margin-left:10px;font-style:italic;"},fe("relogio",13,r),` ${R.date}`),me("accept","#9CB639","Aceitar","Aceitar revis\xE3o","check"),me("reject","#E46E64","Rejeitar","Rejeitar revis\xE3o","cancelar"),ze?xe(!0):K===""&&!q?null:xe(!1)))}function d(R){return{date:R.getAttribute("data-date-review")??"",id_review:R.getAttribute("data-id-review")??"",type:R.getAttribute("data-review")??"",user:R.getAttribute("data-user-review")??"",comment:R.getAttribute("data-comment")??"",text:!1}}function s(R,q){return o.somenteLeitura(R)?(o.recusarEscrita(),!1):(o.versao===4?o.withEdit(R,()=>o.transformBodyHtml(R,q)):o.transformBodyHtml(R,q),!0)}function m(R,q){let F=u(R).body;return q(F),F.innerHTML}function y(R){let q=t.balao;if(q){if(!R){let F=!1;try{F=q.el.matches(":hover")}catch{F=!1}if(F)return}q.el.remove(),t.balao=null}}function v(R,q){y(!0);let F=R?.closest?.("span.reviewSeiPro");if(!F)return;let K={rolar:ee=>O(ee),decidir:(ee,se,me,be)=>S({mode:ee,idReview:se,type:me,readonly:be}),comentar:ee=>k(ee)},J=a(d(F),!1,K);J.setAttribute("style",el),r.body.append(J),t.balao={el:J,marca:F};let U=F.getBoundingClientRect?.();if(U){let ee=F.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),se=J.getBoundingClientRect?.().width??0,me=Math.max(8,Math.min(U.left+(ee?.left??0),(e.win.innerWidth||0)-se-8));J.style.left=`${me}px`,J.style.top=`${U.bottom+(ee?.top??0)+4}px`,J.style.setProperty("margin","0","important")}}function b(R){y(!1)}function c(R,q){q!==""?(R.setAttribute("data-comment",q.replace(/(\r\n|\n|\r)/gm," ")),R.setAttribute("data-date-review",Et())):R.removeAttribute("data-comment")}function f(R){let q=o.getInstance(R);if(!q)return;if(o.versao!==5){o.saveSnapshot(q);return}let F=R.getAttribute("data-id-review")??"",K=R.getAttribute("data-comment"),J=R.getAttribute("data-date-review");s(q,U=>m(U,ee=>{let se=[...ee.querySelectorAll("span[data-id-review]")].find(me=>me.getAttribute("data-id-review")===F);se&&(K!==null?(se.setAttribute("data-comment",K),J!==null&&se.setAttribute("data-date-review",J)):se.removeAttribute("data-comment"))}))}function k(R){let q=R.querySelector(".commentReview");if(!q)return;let F=o.getInstance(R);if(F&&o.somenteLeitura(F)){o.recusarEscrita();return}let K=(t.balao?.el.contains(R)?t.balao.marca:null)??R.closest(".reviewSeiPro");if(!K||(R.getAttribute("data-info")==="new"&&(q.textContent=""),q.setAttribute("contenteditable","true"),q.focus?.(),q.getAttribute("data-spro-edicao")))return;q.setAttribute("data-spro-edicao","sim");let J=()=>{let U=(q.textContent??"").trim();R.setAttribute("data-info",U!==""?"update":"new"),c(K,U)};q.addEventListener("keydown",U=>{if(U.key==="Enter"){U.preventDefault(),q.blur?.();return}setTimeout(J,100)}),q.addEventListener("blur",()=>{J(),f(K)})}function x(R){R&&k(R)}function w(R){let q=r.querySelector("#boxReviews");q&&(q.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R))),r.querySelector("#reviewBarra")?.setAttribute("hidden",""))}function E(R,q,F){let K=q??o.getInstance(R);if(!K)return;let J=F??{mode:R?.getAttribute("data-mode")??void 0,idReview:R?.getAttribute("data-id-review")??void 0,type:R?.getAttribute("data-type")??void 0,readonly:R?.getAttribute("data-readonly")==="true"};if(y(!0),!s(K,ee=>m(ee,se=>al(se,J))))return;if(J.mode==="acceptAll"||J.mode==="rejectAll"){if(!r.querySelector("#boxReviews"))return;w(rl);let ee=t.gerenciador;setTimeout(()=>{ee&&t.gerenciador===ee&&ee.fechar()},3e3)}else J.readonly&&Z()}function S(R){let q=o.getInstance();q&&E(null,q,R)}function D(R){let q=o.getInstance(R);q&&E(R,q)}function H(R){for(let q of o.getAllInstances()){let F=o.findInBody(q,".reviewSeiPro").find(K=>K.getAttribute("data-id-review")===R);if(F)return F}return null}function O(R){let q=H(String(R));if(!q)return;let F=r.getElementById("divEditores");if(o.versao===4&&F?.scrollTo){let K=q.closest("p")??q,J=K.getBoundingClientRect?.();if(J){F.scrollTo({top:J.top+(K.ownerDocument.defaultView?.pageYOffset??0)+200,behavior:"smooth"});return}}q.scrollIntoView?.({behavior:"smooth",block:"center"})}function $(R,q,F,K=!0){let J=Ye(R);return g("span",{"data-review":R,class:"reviewSeiPro","data-id-review":q,"data-date-review":Et(),"data-user-review":l(),style:`background-color:${J.fundo};`},...K?[g(J.tag,{style:`color:${J.texto};`},...F)]:F)}function B(R,q,F,K,J,U){let ee=Le(8);if(F==="change"){if(o.versao===4){let We={"data-review":q,"data-user-review":l(),"data-date-review":Et(),"data-id-review":ee,class:"reviewSeiPro"};o.applyStyle(R,{element:"span",attributes:{...We,style:`background-color: ${Ye(q).fundo}`}}),o.applyStyle(R,{element:Ye(q).tag,attributes:{...We,style:`color:${Ye(q).texto}`}});return}let xe=o.getSelectedHtml(R),ze=Ye(q),Pe=xe?ye(r,xe):[g(ze.tag,{style:`color:${ze.texto};`})],ke=$(q,ee,Pe,!1);o.withEdit(R,()=>o.insertHtml(R,ke.outerHTML));return}let se=$(q,ee,[r.createTextNode(K)]),me=J?'<span class="reviewSP">&nbsp;</span> ':"",be=U?`${g("p",{class:U},se).outerHTML} `:se.outerHTML+me;o.withEdit(R,()=>o.insertHtml(R,be))}function G(R,q,F,K,J){let U=o.getInstance();U&&B(U,R==="delete"?"delete":"add",q==="change"?"change":"insert",F??"",K??!1,J??!1)}let V=()=>[...r.querySelectorAll(".getReviewButton")],W=()=>V().some(R=>R.classList.contains("cke_button_on"));function _(R){let q=R,F=typeof q.getSelection=="function"?q.getSelection():null;return F&&typeof F.getRanges=="function"&&typeof q.createRange=="function"?q:null}let C=()=>e.win.CKEDITOR??{};function p(R){let q=R.getSelection()?.getRanges()??[],F=q[q.length-1];if(!F||!R.createRange)return null;let K=R.createRange();return K.setStart(F.endContainer,F.endOffset),K.setEnd(F.endContainer,F.endOffset),K}function h(R,q){let F=R.getSelection()?.getRanges()[0];if(!F)return null;let K=F.startContainer,J=C(),U=J.NODE_TEXT??3,ee=q==="prev"?F.startOffset-1:F.startOffset;if(K.type===U&&F.startOffset)return K.getText()[ee]??null;let se=J.dom?.walker;if(!se||!R.editable)return null;F.collapse(!0),F.setStartAt(R.editable(),J.POSITION_AFTER_START??3);let me=new se(F);for(let be=me.previous();be;be=me.previous())if(be.type===U)return be.getText().slice(-1);return null}function T(R){let q=R.getSelection()?.getNative?.(),F=q?.focusNode?.parentElement??null,K=q?.anchorNode?.parentElement??null,J=[];for(let U=F;U&&(J.push(U.cloneNode(!0)),U!==K);U=U.nextElementSibling);return J}let I=R=>R?.closest("span")?.getAttribute("data-review")==="add";function A(R,q,F){let K=F.data?.keyCode,J=F.data?.domEvent?.$?.key??"",U=q.getSelection();if(!U)return;let ee=U.getStartElement()?.$??null,se=ee?.closest("span")??null,me=U.getSelectedText();if(se?.classList.contains("commentReview"))return;let be=xe=>xe===" "?"\xA0":xe;if(me===""&&K===8&&se?.getAttribute("data-review")!=="add"){o.saveSnapshot(R);let xe=p(q),ze=h(q,"prev");ze&&B(R,"delete","insert",be(ze),!1,!1),xe&&U.selectRanges([xe]),o.saveSnapshot(R)}else if(me===""&&K===46){o.saveSnapshot(R),p(q);let xe=h(q,"next");xe&&B(R,"delete","insert",be(xe),!1,!1),o.saveSnapshot(R)}else if(!M(J,F))if(me!==""){o.saveSnapshot(R);let xe=L(K,J);if(me.includes(`

`)){for(let ke of T(q))B(R,"delete","insert",ke.textContent??"",!0,ke.getAttribute("class")??!1);o.saveSnapshot(R)}else B(R,"delete","insert",me,!0,!1),B(R,"add","insert",xe,!1,!1),o.saveSnapshot(R);let Pe=(q.getSelection()?.getStartElement()?.$??null)?.closest("span")??null;if(K!==8&&K!==46&&J.length===1&&Pe?.getAttribute("data-review")==="add"){let ke=p(q);setTimeout(()=>{for(let We of Pe.querySelectorAll("u"))We.textContent=J;ke&&q.getSelection()?.selectRanges([ke])})}}else I(ee)||(o.saveSnapshot(R),B(R,"add","change","",!1,!1),o.saveSnapshot(R))}let M=(R,q)=>R===""||ol.has(R)||R.startsWith("Arrow")||P(q),P=R=>{let q=R.data?.domEvent?.$;return!!(q&&(q.ctrlKey||q.metaKey)&&!q.altKey)};function L(R,q){return R===8?" ":R===46||R===32?"":q.length===1?q:""}function N(R,q){let F=q.data?.keyCode,K=q.data?.domEvent?.$?.key??"";if(M(K,q))return;let J=o.getSelectedText(R);if(J!==""){let U=L(F,K);B(R,"delete","insert",J,!0,!1),U&&B(R,"add","insert",U,!1,!1);return}t.avisouCk5||(t.avisouCk5=!0,i(nl))}function z(R){let q=o.getInstance();q&&X(q,R??{})}function Q(R){let q=o.getInstance(R??null);return!q||t.instrumentados.has(q)?!1:(o.versao===4?o.on(q,"key",F=>{W()&&X(q,F)}):o.on(q,"keydown",F=>{let K=F;W()&&X(q,{data:{keyCode:K.keyCode,domEvent:{$:K}}})}),t.instrumentados.add(q),!0)}function X(R,q){let F=o.versao===4?_(R):null;F?A(R,F,q):N(R,q)}function oe(R){let q=V(),F=!W();for(let K of q)K.classList.add(F?"cke_button_on":"cke_button_off"),K.classList.remove(F?"cke_button_off":"cke_button_on"),K.setAttribute("aria-pressed",String(F));F&&Q(R??null)}function ie(R){let q=o.findInBody(R,".reviewSeiPro"),F=new Set,K={rolar:U=>O(U),decidir:(U,ee,se,me)=>S({mode:U,idReview:ee,type:se,readonly:me}),comentar:()=>{}},J=[];for(let U of q){let ee=U.getAttribute("data-id-review")??"";if(ee!==""&&F.has(ee))continue;F.add(ee);let se=(U.closest("p")??U).cloneNode(!0);for(let be of[se,...se.querySelectorAll(".reviewSeiPro")])be.classList.contains("reviewSeiPro")&&(be.getAttribute("data-id-review")??"")===ee&&be.classList.add("reviewHighlights");cl(se);let me=[...se.childNodes].map(be=>r.importNode(be,!0));J.push(a({...d(U),html:me},!0,K))}return J}function Z(R){let q=r.querySelector("#boxReviews");if(!q)return;y(!0);let F=o.getInstance(),K=F?ie(F):[],J=r.querySelector("#reviewBarra");if(K.length===0){q.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R??tl))),J?.setAttribute("hidden","");return}q.replaceChildren(...K),J?.removeAttribute("hidden");let U=r.querySelector("#reviewContagem");U&&(U.textContent=K.length===1?"1 revis\xE3o no documento":`${K.length} revis\xF5es no documento`)}function ue(R){if(!o.getInstance(R??null))return;t.gerenciador?.fechar();let F=se=>()=>S({mode:se}),K=g("button",{type:"button",class:"spro-botao",id:"reviewRejectAll",title:"Rejeitar todas as revis\xF5es",onclick:F("rejectAll")},"Rejeitar todas"),J=g("button",{type:"button",class:"spro-botao primario",id:"reviewAcceptAll",title:"Aceitar todas as revis\xF5es",onclick:F("acceptAll")},"Aceitar todas"),U=re(ce("Altera\xE7\xF5es e coment\xE1rios marcados no texto. Aceitar mant\xE9m a altera\xE7\xE3o; rejeitar a desfaz. Clique no trecho para ir at\xE9 ele no documento."),g("div",{class:"spro-barra",id:"reviewBarra"},g("span",{class:"spro-nota",id:"reviewContagem"}),g("div",{style:"display:flex;gap:8px;"},K,J)),g("div",{id:"boxReviews"}));U.id="dialogReviewPro";let ee=te(r,{titulo:"Gerenciar Revis\xF5es",largura:700,conteudo:U,aoFechar:()=>{t.gerenciador===ee&&(t.gerenciador=null),y(!0)}});t.gerenciador=ee,Z()}return{globais:{setStyleReview:G,showReviewTips:v,hideReviewTips:b,scroolToReview:O,getHtmlReviewDisplayPro:(R,q)=>a(R,q??!1,null).outerHTML,addCommentReviewPro:x,removeReviewPro:D,setRemoveReviewPro:E,getBoxCtrReview:ue,getDialogReview:()=>{},contentDialogReview:Z,getBoxReview:oe,initStyleReview:Q,getStyleReview:z},iniciar:()=>{o.versao!==5||t.mousedownLigado||(t.mousedownLigado=!0,r.addEventListener("mousedown",R=>{let q=R.target;if(!q||t.balao?.el.contains(q))return;let F=q.closest?.("span.reviewSeiPro");F&&q.closest(".ck-editor__editable_inline")&&e.checkOpcao("revisaotexto")?v(F):y(!1)},!0))}}}var ga={id:"review",globais:e=>ma(e).globais,iniciar:e=>ma(e).iniciar()};var ul='<p class="sessionBreakPro" style="counter-reset: paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 "></p>',pl="paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 ",fa={id:"session-break",globais:e=>({getSessionBreak:o=>Ao(e,o,ul,(t,n)=>{if(e.adaptador.versao!==5)return;let r=t,i=r.plugins?.has("GeneralHtmlSupport")?r.plugins.get("GeneralHtmlSupport"):null,l=Ie(r,n)?.previousSibling;i&&l?.name==="paragraph"&&i.setModelHtmlStyles("p",{"counter-reset":pl},l)})})};var ml="\u2588",Ae="sigiloSEI",He="sigiloSEI_tarja",gl="https://seipro.app/pages/SIGILODOC.html",_o=e=>e,fl=e=>String(e).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Io=(e,o)=>new RegExp(`\\b${fl(e)}\\b`,o),Oe=(e,o,t)=>e===1?o:t,bl=e=>e.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi)??[],hl=e=>e.match(/(([0-9]{3}.[0-9]{3}.[0-9]{3}-[0-9]{2}))/gi)??[],ba=e=>[...e].sort().filter((o,t,n)=>!t||o!==n[t-1]);function kt(e){let o=e.parentNode;if(o){for(;e.firstChild;)o.insertBefore(e.firstChild,e);o.removeChild(e)}}function ha(e,o){let t=Io(o,"igm");for(let n of[...e.childNodes])if(n.nodeType===3){let r=n.nodeValue??"";if(t.lastIndex=0,!t.test(r))continue;t.lastIndex=0;let i=n.ownerDocument,l=i.createDocumentFragment(),u=0,a=t.exec(r);for(;a!==null;){if(a[0]==="")t.lastIndex++;else{a.index>u&&l.appendChild(i.createTextNode(r.slice(u,a.index)));let d=i.createElement("span");d.className=Ae,d.textContent=a[0],l.appendChild(d),u=a.index+a[0].length}a=t.exec(r)}u<r.length&&l.appendChild(i.createTextNode(r.slice(u))),n.parentNode?.insertBefore(l,n),n.parentNode?.removeChild(n)}else if(n.nodeType===1){let r=n;if(r.classList?.contains(Ae)||r.classList?.contains(He))continue;ha(r,o)}}function va(e){let o=e?.classes;if(!o)return[];if(typeof o=="string")return o.split(/\s+/);if(Array.isArray(o))return o.slice();let t=o;if(typeof t.forEach=="function"){let n=[];return t.forEach(r=>{n.push(r)}),n}return Object.keys(o)}function To(e){return!e||typeof e.is!="function"||!e.is("$text")?!1:va(e.getAttribute("htmlSpan")).includes(Ae)}function vl(e){let o={...e},t=va(e).filter(r=>r&&r!==Ae);t.length?o.classes=t:delete o.classes;let n=r=>!r||typeof r=="object"&&Object.keys(r).length===0;return n(o.classes)&&n(o.attributes)&&n(o.styles)?null:o}function xl(e){try{let o=e.document.selection,t=o.getFirstPosition();if(!t)return null;let n=t.textNode;if(To(n)||(n=To(t.nodeAfter)?t.nodeAfter:o.isCollapsed&&To(t.nodeBefore)?t.nodeBefore:null),!n)return null;let r=n.getAttribute("htmlSpan"),i=JSON.stringify(r),l=d=>To(d)&&JSON.stringify(d.getAttribute("htmlSpan"))===i,u=n,a=n;for(;l(u.previousSibling);)u=u.previousSibling;for(;l(a.nextSibling);)a=a.nextSibling;return{range:e.createRange(e.createPositionBefore(u),e.createPositionAfter(a)),valor:r}}catch{return null}}function wt(e){if(!e)return;let o=_o(e);if(o.model||o._saidaSigiloProRegistrada)return;let t=o.dataProcessor?.htmlFilter;!t||typeof t.addRules!="function"||(o._saidaSigiloProRegistrada=!0,t.addRules({elements:{span(n){let r=n.attributes;r&&/(^|\s)sigiloSEI_tarja(\s|$)/.test(r.class??"")&&delete r["data-text"]}}},{applyToAll:!0}))}function yl(e){if(!e)return!1;if(typeof e=="string")return/(^|\s)sigiloSEI_tarja(\s|$)/.test(e);let o=e;return typeof o.indexOf=="function"?o.indexOf(He)!==-1:typeof o.has=="function"?o.has(He):Object.hasOwn(e,He)}function At(e){if(!e)return;let o=_o(e);if(!o.model||o._saidaSigiloCK5ProRegistrada)return;let t=o.data?.downcastDispatcher;!t||typeof t.on!="function"||(o._saidaSigiloCK5ProRegistrada=!0,t.on("attribute",(n,r,i)=>{if(i?.options?.seiProInterno)return;let l=r?.attributeNewValue;if(!l||typeof l!="object"||!l.attributes||!Object.hasOwn(l.attributes,"data-text")||!yl(l.classes))return;let u={};for(let a of Object.keys(l.attributes))a!=="data-text"&&(u[a]=l.attributes[a]);r.attributeNewValue={...l,attributes:u}},{priority:"high"}))}function El(e){wt(e),At(e)}function Me(e,...o){let t=e==="ok"?"check":e==="aviso"?"alerta":"nota",n=e==="ok"?"var(--spro-ok)":e==="aviso"?"var(--spro-aviso)":"var(--spro-destaque)",r=fe(t,15);return r.setAttribute("style",`color:${n};vertical-align:-2px;margin-right:6px;`),g("label",{},r,...o)}var kl=()=>g("br"),xa={id:"sigilo",globais(e){let o=e.adaptador,t=e.win,n=E=>Y(e.doc,E);function r(E,S){let D=e.doc.defaultView?.DOMParser??globalThis.DOMParser,H=new D().parseFromString(`<!doctype html><html><body>${E}</body></html>`,"text/html");return S(H.body),H.body.innerHTML}function i(E){let S=null;return o.transformBodyHtml(E,D=>(S=D,D)),S}let l=(E,S)=>typeof t.randomNumber=="function"?t.randomNumber(E,S):Math.floor(Math.random()*(S-E+1)+E);function u(E,S){if(typeof t.hasSelection=="function"&&!t.hasSelection(E))return n(S),null;let D=o.getSelectedHtml(E);return D||(n(S),null)}function a(E){let S=o.getInstance(E);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let D=_o(S).model;if(D){let B=xl(D);if(B){D.change(G=>{let V=vl(B.valor);V?G.setAttribute("htmlSpan",V,B.range):G.removeAttribute("htmlSpan",B.range)});return}}let H=D?null:o.getSelectionElement(S),O=H?.closest?H.closest(`span.${Ae}`):null;if(O){let B=`seiProUnmark_${Date.now()}`;try{O.setAttribute("data-seipro-unmark",B)}catch{}o.transformBodyHtml(S,G=>r(G,V=>{let W=V.querySelector(`span.${Ae}[data-seipro-unmark="${B}"]`);W&&kt(W)}));return}let $=u(S,"Selecione um texto para adicionar a marca de sigilo.");$!==null&&o.withEdit(S,()=>o.insertHtml(S,`<span class="${Ae}">${$}</span>`))}function d(E){let S=o.getInstance(E);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let D=u(S,"Selecione um texto para tarjar.");D!==null&&(o.withEdit(S,()=>o.insertHtml(S,`<span class="${Ae}">${D}</span>`)),setTimeout(()=>f(null,"apply",!1,!1,S),0))}let s=(E,S)=>E?.querySelector(`#${S}`)??null,m=(E,...S)=>{E&&(E.replaceChildren(...S),E.removeAttribute("hidden"))},y=E=>{E&&(E.replaceChildren(),E.setAttribute("hidden",""))},v=E=>E&&typeof E.querySelector=="function"?E:null;function b(E,S){let D=v(E);if(!D)return;let H=S??o.getInstance();if(!H)return;let O=o.getBodyContainer(H),$=O?O.querySelectorAll(`p span.${Ae}`).length:0;m(s(D,"tabSigilo1_result"),$===0?Me("info",'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o bot\xE3o de marca de sigilo da barra de ferramentas.'):Me("info",`${$} ${Oe($,"marca","marcas")} de sigilo ${Oe($,"encontrada","encontradas")} no documento!`))}function c(E){let S=E??o.getInstance();S&&o.transformBodyHtml(S,D=>r(D,H=>{let O=H.querySelectorAll(`.${He}`).length;for(let $ of H.querySelectorAll(".sigiloSEI_sigilo_mark"))$.parentNode?.removeChild($);if(O>0){let $=H.ownerDocument.createElement("p");$.setAttribute("class","sigiloSEI_sigilo_mark"),$.setAttribute("contenteditable","false"),$.setAttribute("style","font-size: 6pt;color: #ccc;font-family: monospace;"),$.textContent=`#_contem_${O}_marcas_sigilo`,H.appendChild($)}}))}function f(E,S,D=!1,H=!1,O){let $=O??o.getInstance();if(!$)return;let B=v(E),G=s(B,"tabSigilo1_result"),V=s(B,"tabSigilo2_result"),W=s(B,"tabSigilo3_result"),_=_o($).model;if(S==="replace"){let C=s(B,"inputSigiloTexto"),p=D||(B?(C?.value??"").trim():""),h;if(p!==""){let T=0;H&&B&&(T=Number.parseInt(V?.querySelector(".count")?.textContent??"0",10)||0);let I=0,A=0;if(o.transformBodyHtml($,M=>r(M,P=>{for(let N of P.querySelectorAll("p")){for(let z of N.querySelectorAll(`span.${Ae}`))Io(p,"igm").test(z.textContent??"")&&kt(z);ha(N,p)}I=[...P.querySelectorAll("p")].map(N=>N.textContent).join(" ").match(Io(p,"igm"))?.length??0})),_&&I>0){let M=Io(p,"i"),P=i($);A=I,I=0,typeof P=="string"&&r(P,L=>{for(let N of L.querySelectorAll(`p span.${Ae}`))M.test(N.textContent??"")&&I++})}if(I===0&&A>0)h=Me("aviso","Texto encontrado, mas o editor n\xE3o manteve a marca de sigilo.");else if(I>0){let M=I+T;h=Me("ok",g("span",{class:"count"},String(M)),` ${Oe(M,"marca","marcas")} ${Oe(M,"adicionada","adicionadas")} com sucesso!`)}else h=Me("info","Nenhum texto encontrado!")}else h=Me("info","Digite um texto para adicionar a marca de sigilo");B&&(m(V,h),y(W),b(B,$))}else if(S==="remove"){let C=0;o.transformBodyHtml($,h=>r(h,T=>{for(let I of T.querySelectorAll(`span.${Ae}`))kt(I),C++;for(let I of T.querySelectorAll(`span.${He}`)){let A=I.getAttribute("data-text");if(typeof A!="string"||A==="")continue;let M=ye(T.ownerDocument,`<div>${A}</div>`)[0];for(;M?.firstChild;)I.parentNode?.insertBefore(M.firstChild,I);I.parentNode?.removeChild(I),C++}}));let p=C===0?Me("info","Nenhuma marca encontrada!"):Me("ok",`${C} ${Oe(C,"marca","marcas")} ${Oe(C,"removida","removidas")} com sucesso!`);B&&(m(W,p),y(V),b(B,$)),c($)}else if(S==="apply"){El($);let C=0,p=0;if(o.transformBodyHtml($,h=>r(h,T=>{p=T.querySelectorAll(`span.${He}`).length;for(let I of T.querySelectorAll(`span.${Ae}`))T.contains(I)&&(I.setAttribute("data-text",I.innerHTML),I.textContent=ml.repeat(l(8,15)),I.setAttribute("class",He),C++)})),_&&C>0){let h=i($);typeof h=="string"&&r(h,T=>{C=Math.min(C,Math.max(0,T.querySelectorAll(`span.${He}`).length-p))})}C>0?m(G,Me("ok",`${C} ${Oe(C,"marca","marcas")} ${Oe(C,"tarjada","tarjadas")} com sucesso!`,kl(),`${Oe(C,"Esta marca tarjada poder\xE1 ser revertida","Estas marcas tarjadas poder\xE3o ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`)):B&&b(B,$),B&&(y(V),y(W)),c($)}else if(S==="email_cpf"){B&&y(V);let p=o.getBodyContainer($)?.textContent??"",h=ba(bl(p)),I=[...ba(hl(p)),...h];if(I.length===0){B&&m(V,Me("info","Nenhum dado pessoal (e-mail ou CPF) encontrado!"));return}for(let A of I)f(B,"replace",A,!0,$)}}function k(E){let S=E??o.getInstance();if(!S)return;let D=o.getSelectedText(S)||"",H=g("input",{type:"text",id:"inputSigiloTexto",value:D,placeholder:"Texto a marcar",autocomplete:"off",spellcheck:"false"}),O=(h,T,I,A=!0)=>g("button",{type:"button",id:h,class:A?"spro-botao primario":"spro-botao",onclick:I},T),$=h=>g("div",{id:h,class:"spro-nota",hidden:""}),B=g("div",{id:"dialogSigiloPro",class:"spro-form"}),G=h=>()=>f(B,h,!1,!1,S),V=re(ce("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),j("Localizar texto e adicionar marca de sigilo",{para:"inputSigiloTexto",dica:"Cada ocorr\xEAncia do texto, no documento inteiro, recebe a marca de sigilo."},g("div",{class:"spro-linha"},H,O("btnSigiloReplace","Adicionar",G("replace")))),j("Localizar dados pessoais",{dica:"Procura e-mails e CPFs em todo o documento e adiciona a marca de sigilo a cada um."},g("div",{},O("btnSigiloEmailCpf","Localizar dados pessoais",G("email_cpf"),!1))),$("tabSigilo2_result")),W=re(ce("A tarja cobre com blocos pretos todo o texto que est\xE1 com marca de sigilo."),j("Aplicar tarja de sigilo no documento",{},g("div",{},O("btnSigiloApply","Aplicar tarja",G("apply")))),$("tabSigilo1_result")),_=re(ce("Tira as marcas de sigilo e devolve o texto original das tarjas."),j("Remover todas as marcas de sigilo do documento",{},g("div",{},O("btnSigiloRemove","Remover marcas",G("remove")))),$("tabSigilo3_result"),g("div",{id:"tabSigilo3_info",class:"spro-nota"},Me("aviso","Marcas de sigilo j\xE1 tarjadas n\xE3o poder\xE3o ser revertidas ap\xF3s salvar e abandonar este editor de documentos."))),C=re(ce("Acesse o guia r\xE1pido sobre como ",g("a",{href:gl,target:"_blank",rel:"noopener noreferrer",class:"linkDialog"},"adicionar marca de sigilo e tarjas pretas de confidencialidade"),".")),p=we("sigilo",[["localizar","1. Localizar texto e dados pessoais"],["tarjar","2. Tarjar marcas de sigilo"],["remover","Remover marcas"],["guia","Guia r\xE1pido"]],{localizar:V,tarjar:W,remover:_,guia:C});B.append(g("div",{id:"sigiloTabs"},p.barra,g("div",{},...p.paineis))),te(e.doc,{titulo:"Gerenciar marcas de sigilo do documento",largura:720,conteudo:B}),p.selecionar("localizar"),b(B,S)}function x(E){let S=o.getInstance(E);S&&k(S)}function w(){}return{getMarkSigilo:a,getTarjaSigilo:d,getBoxSigilo:x,getDialogSigilo:w,openDialogSigilo:k,actionsMarkSigilo:f,registrarSaidaSigiloCK4Pro:wt,registrarSaidaSigiloCK5Pro:At,rodapeSigiloMark:c,htmlTabSigiloResult:b}},iniciar(e){if(e.adaptador.versao===5)At(e.adaptador.getInstance());else for(let o of e.adaptador.getAllInstances())wt(o)}};var ya=["seiSlim","seiSlim_parent","seiSlim_view"],Mo="seiSlim_editor";function Ea(e,o){for(let t of e.doc.querySelectorAll(".getNewStyleButton"))t.classList.toggle("cke_button_on",o),t.classList.toggle("cke_button_off",!o)}function ka(e,o){if(o){for(let t of e.doc.head.querySelectorAll('link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]'))t.remove();e.win.insertFontIcon?.("head"),e.doc.body.classList.add(...ya),(e.win.localStorage?.getItem("darkModePro")||e.doc.documentElement.getAttribute("data-spro-tema")==="escuro")&&e.doc.body.classList.add("dark-mode")}else e.doc.body.classList.remove(...ya),e.win.localStorage?.getItem("seiSlim")||e.doc.body.classList.remove("dark-mode")}var wa={id:"style-editor",iniciar(e){e.win.addEventListener("storage",o=>{let t=o;if(t.key!==Mo)return;let n=!!t.newValue;Ea(e,n),ka(e,n)})},globais(e){function o(t){t==="set"?e.win.localStorage.setItem(Mo,"true"):e.win.localStorage.removeItem(Mo),ka(e,t==="set")}return{getBoxStyleEditor(t){let n=!e.win.localStorage.getItem(Mo);Ea(e,n),o(n?"set":"remove")},updateStyleEditor:o}}};var wl="seipro-bookmark",Aa="bookmark-",Al=e=>e.replace(/^\./,""),Ca={id:"sumario",globais(e){let o=e.adaptador,t=a=>Y(e.doc,a);function n(a){let d=new Set;for(let s of o.findInBody(a,"p")){let m=(s.getAttribute("class")??"").trim().split(/\s+/)[0];m&&d.add(m)}return[...d]}function r(a,d,s){let m=a.map(y=>g("option",{value:`.${y}`,...y===s?{selected:"selected"}:{}},y));return d?[g("option",{value:""},"(nenhum)"),...m]:m}function i(a,d,s){let m=e.doc.querySelector(`select#${d}`);m&&m.replaceChildren(...s.map(([y,v])=>g("option",{value:v},y)))}function l(a,d,s){let m=s??o.getInstance();if(!m)return!1;let y=new Set(d.map(Al).filter(Boolean));if(!y.size)return!1;if(o.somenteLeitura(m))return o.recusarEscrita(),!1;let v=o.findInBody(m,"p").filter(f=>(f.textContent??"").trim()!==""&&[...f.classList].some(k=>y.has(k)));if(!v.length)return t("Nenhum par\xE1grafo do documento tem os estilos escolhidos."),!1;let b='<p class="Texto_Alinhado_Esquerda"><strong>SUM\xC1RIO</strong></p>',c=0;return o.withEdit(m,()=>{for(let k of v){let x=So(k,Aa,o.versao===5)??`${Aa}${Le(16)}`;Co(e,m,k,x,wl)&&(b+=`<p class="Texto_Alinhado_Esquerda"><a href="#${ne(x)}">${ne((k.textContent??"").trim())}</a></p>`,c+=1)}if(!c)return;let f=o.versao===5?o.getSelectionParagraph(m):null;f?o.insertHtmlBefore(m,f,b):o.insertHtml(m,b)}),c?!0:(t("N\xE3o foi poss\xEDvel criar o sum\xE1rio: nenhum t\xEDtulo aceitou a \xE2ncora."),!1)}function u(a,d){let s=d??o.getInstance();if(!s)return;let m=n(s);if(!m.length){t("O documento n\xE3o tem par\xE1grafos com estilo para montar o sum\xE1rio.");return}let y=(k,x,w)=>g("select",{id:k},...r(m,x,w)),v=y("listStyle1",!1,"Item_Nivel1"),b=y("listStyle2",!0,"Item_Nivel2"),c=y("listStyle3",!0,"Item_Nivel3"),f=te(e.doc,{titulo:"Inserir sum\xE1rio",conteudo:Be(Ce("Estilo do T\xEDtulo 1",v,{dica:"Obrigat\xF3rio. Cada par\xE1grafo com este estilo vira um item do sum\xE1rio."}),Ce("Estilo do T\xEDtulo 2",b,{opcional:!0}),Ce("Estilo do T\xEDtulo 3",c,{opcional:!0}),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let k=[v.value,b.value,c.value].filter(x=>x!=="");if(!k.length){t("Escolha o estilo do T\xEDtulo 1.");return}l(null,[...new Set(k)],s)&&f.fechar()}},"Inserir")))});v.focus({preventScroll:!0})}return{getSumarioDocumento(a){let d=o.getInstance(a);d&&u(null,d)},getListStylesDocumento(a,d){let s=d??o.getInstance();return s?r(n(s),!1):[]},updateSelectDialog:(a,d)=>i(null,a,d),getDialogSumarioDocumento:a=>u(null,a),getDialogSumarioDocumento_:()=>u(null),insertSumarioDocumento:(a,d)=>l(null,a,d)}}};var eo={color1:{light:"#dddddd",dark:"#646464"},color2:{light:"#e2daf1",dark:"#7b54c0"},color3:{light:"#eed7e9",dark:"#b1489c"},color4:{light:"#f2d7dc",dark:"#c2495e"},color5:{light:"#ecdacf",dark:"#a85723"},color6:{light:"#dfdfc8",dark:"#6e6b06"},color7:{light:"#d1e2cc",dark:"#2f7c16"},color8:{light:"#c9e4d7",dark:"#0a824a"},color9:{light:"#cae2e6",dark:"#0e7a8b"},color10:{light:"#d4def0",dark:"#3b68b9"}};function Ct(e,o=80){return{tableStyle1:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle2:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light};`,tr:["",`background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle3:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle4:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle5:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:"border: none;",tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle6:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:`background-color: ${e.light}; border-left: none; border-top: none; border-bottom: none; border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle7:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle8:{table:`border-collapse:collapse; border-bottom: 1px solid ${e.dark}; border-left: none; border-right: none; border-top: none;margin-left: auto;margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:`border-left: 1px solid ${e.dark};`,tdPrimeira:"border-right: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle9:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle10:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle11:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important`,tr:"border: none;",tdCabecalho:`background-color: ${e.dark};`,td:`background-color: ${e.light}; border-bottom: 1px solid #fff; border-right: 1px solid #fff`,tdPrimeira:`color: #fff;background-color: ${e.dark}; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important;`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle12:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light}; border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle13:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto ;width:${o}%; border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle14:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle15:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border-left: none; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:`border-bottom: 1px solid ${e.dark};`,tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle16:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle17:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto;width:${o}%;`,trCabecalho:"color: #fff;",tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle18:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 3px solid #fff !important`,tr:[`border: none; background-color: ${e.light};`,`color: #fff; border: none; background-color: ${e.dark};`],tdCabecalho:`background-color: ${e.dark};`,td:"border:none;",tdPrimeira:"border: none; border-right: 3px solid #fff",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle19:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle20:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle21:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0}}}function Lo(e){let o={};for(let t of e.split(";")){let n=t.indexOf(":");if(n<=0)continue;let r=t.slice(0,n).trim(),i=t.slice(n+1).trim();r&&i&&(o[r]=i)}return o}function Cl(e,o,t){let n=[];for(let r=0;r<o;r+=1){let i=r===0,l=i?e.trCabecalho:Array.isArray(e.tr)?r%2===0?e.tr[1]:e.tr[0]:e.tr,u=Array.from({length:t},(a,d)=>({td:i?e.tdCabecalho:d===0?e.tdPrimeira:e.td,p:i?e.pCabecalho:e.p}));n.push({tr:l,celulas:u})}return{linhas:n}}var St=e=>Array.from(e.children).filter(o=>o.tagName==="TD"||o.tagName==="TH"),Sl=e=>Array.from(e.querySelectorAll("tr")).filter(o=>o.closest("table")===e);function Sa(e,o,t,n,r){let i=e.adaptador,l=Sl(t),u=Cl(n,l.length,Math.max(0,...l.map(a=>St(a).length)));if(i.versao===5){let a=o,d=a.plugins?.has("GeneralHtmlSupport")?a.plugins.get("GeneralHtmlSupport"):null,s=Ie(a,t.closest("figure")??t);if(!d||!s)return Y(e.doc,"N\xE3o foi poss\xEDvel aplicar o estilo: a tabela n\xE3o foi reconhecida pelo editor."),!1;if(Je(e,s))return i.recusarEscrita(),!1;let m=(y,v,b)=>{let c=Object.keys(Lo(v.getAttribute("style")??""));c.length&&b&&typeof d.removeModelHtmlStyles=="function"&&d.removeModelHtmlStyles(y,c,b)};return i.withEdit(o,()=>{m("table",t,s),d.setModelHtmlStyles("table",Lo(n.table),s),l.forEach((y,v)=>{let b=u.linhas[v];if(!b)return;let c=Ie(a,y);m("tr",y,c),c&&d.setModelHtmlStyles("tr",Lo(b.tr),c),St(y).forEach((f,k)=>{let x=Ie(a,f);if(x){m("td",f,x),d.setModelHtmlStyles("td",Lo(b.celulas[k]?.td??""),x);for(let w of x.getChildren())w.name==="paragraph"&&a.model.change(E=>E.setAttribute("estilo",b.celulas[k]?.p,w))}})}),n.cabecalho&&a.model.change(y=>y.setAttribute("headingRows",1,s))}),!0}return i.somenteLeitura(o)?(i.recusarEscrita(),!1):(i.withEdit(o,()=>{let a=t.ownerDocument;if(t.setAttribute("style",n.table),l.forEach((d,s)=>{let m=u.linhas[s];m&&(d.setAttribute("style",m.tr),St(d).forEach((y,v)=>{y.setAttribute("style",m.celulas[v]?.td??"");let b=m.celulas[v]?.p??"",c=Array.from(y.querySelectorAll("p")).filter(f=>f.closest("td, th")===y);if(c.length)for(let f of c)f.setAttribute("class",b);else{let f=a.createElement("p");f.setAttribute("class",b),f.append(...Array.from(y.childNodes)),y.append(f)}}))}),n.cabecalho&&l[0]&&!t.querySelector("thead")){let d=a.createElement("thead");d.append(l[0]),t.prepend(d)}r?.aoFinalCk4?.(t)}),!0)}var Pa="color1",Pl="Clique na tabela que deseja aplicar o estilo!",Pt="dark-mode-color-";function Tl(e){let o=Number.parseInt(e.slice(1,7),16);return Math.round(((o>>16&255)*299+(o>>8&255)*587+(o&255)*114)/1e3)}function Il(e){for(let o of e.querySelectorAll("tr, td")){let t=/background-color:\s*(#[0-9a-fA-F]{6})\b/.exec(o.getAttribute("style")??"")?.[1];t&&(o.classList.remove(`${Pt}black`,`${Pt}white`),o.classList.add(`${Pt}${Tl(t)>125?"black":"white"}`))}}var Ta={id:"table-styles",globais(e){let o=e.adaptador,t=a=>o.getSelectionElement(a)?.closest("table")??null;function n(a,d){let s=a.querySelector("#addEstiloTabela");s&&d&&/^color\d+$/.test(d)&&(s.className=`spro-opcoes grade ${d}`)}function r(a,d,s,m=!0,y){let v=s??o.getInstance();if(!v||!d)return;let[b,c,f]=d,k=eo[c],x=Number(f),w=k&&Number.isFinite(x)?Ct(k,x)[b]:void 0,E=y?.isConnected?y:y?null:t(v);if(w){if(!E){Y(e.doc,"A tabela n\xE3o est\xE1 mais no documento.");return}Sa(e,v,E,{...w,cabecalho:m},{aoFinalCk4:Il})}}function i(){let a=Object.keys(eo),d=Object.keys(Ct(eo[Pa])),s=g("div",{id:"selectColorTabela",class:"spro-opcoes",role:"radiogroup","aria-label":"Cor da tabela"},...a.map((v,b)=>g("label",{class:"spro-opcao",for:`colorStyle${b+1}`,title:`Varia\xE7\xE3o ${b+1}`},g("input",{type:"radio",name:"colorStyle","data-colorid":v,id:`colorStyle${b+1}`,value:`colorStyle${b+1}`,...b===0?{checked:"checked"}:{}}),g("span",{class:"spro-amostra"},g("span",{style:`background-color: ${eo[v]?.light}`}),g("span",{style:`background-color: ${eo[v]?.dark}`}))))),m=g("div",{id:"addEstiloTabela",class:`spro-opcoes grade ${Pa}`,role:"radiogroup","aria-label":"Estilo da tabela"},...d.map((v,b)=>{let c=b+1;return g("label",{class:"spro-opcao",for:`tableStyle${c}`,title:`Estilo ${c}`},g("input",{type:"radio",name:"tableStyle",id:`tableStyle${c}`,value:`tableStyle${c}`,...b===0?{checked:"checked"}:{}}),g("a",{class:"iconSelectStyleTable",style:`background-position-y: -${c*43}px`}))})),y=g("input",{type:"number",id:"addEstiloTableWidth",max:"100",step:"5",min:"5"});return re(j("Cor",{},s),j("Estilo",{},m),le("duas",j("Largura da tabela",{para:"addEstiloTableWidth"},to(y,"%")),j("Cabe\xE7alho",{},ge({id:"addEstiloTableHeader",checked:"checked"},"Primeira linha como cabe\xE7alho"))))}function l(a){try{let d=m=>Number.parseFloat(m?e.win.getComputedStyle(m).width:""),s=Math.round(100*d(a)/d(a?.parentElement??null));return Number.isFinite(s)?Math.min(100,Math.max(5,s)):80}catch{return 80}}function u(a,d){let s=d??o.getInstance();if(!s)return;let m=t(s),y=i(),v=y.querySelector("#addEstiloTableWidth");v&&(v.value=String(l(m)));for(let c of y.querySelectorAll('input[name="colorStyle"]'))c.addEventListener("change",()=>n(y,c.getAttribute("data-colorid")));let b=te(e.doc,{titulo:"Inserir estilo \xE0 tabela",largura:660,conteudo:g("div",{class:"spro-form"},y,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let c=y.querySelector('input[name="tableStyle"]:checked')?.value,f=y.querySelector('input[name="colorStyle"]:checked')?.getAttribute("data-colorid"),k=y.querySelector("#addEstiloTableWidth")?.value,x=y.querySelector("#addEstiloTableHeader:checked")!==null;!c||!f||!k||(r(null,[c,f,k],s,x,m),b.fechar())}},"Aplicar")))})}return{getSyleSelectedTable(a){let d=o.getInstance(a);d&&(t(d)?u(null,d):Y(e.doc,Pl))},changeColorTable(a){n(e.doc,a?.getAttribute("data-colorid")??null)},getDialogSyleTable(){},buildHtmlSyleTable:i,openDialogSyleTable:a=>u(null,a),getSyleTable(a){let d=o.getInstance(a);d&&o.withEdit(d,()=>{})},setSyleTable:(a,d)=>r(null,a,d)}}};var Ia=/^[0-9A-Za-z-]+$/,_l="O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es!",Ml=/^https?:\/\/tinyurl\.com\/[0-9A-Za-z-]+$/,_a={id:"tiny-url",globais(e){let o=l=>Y(e.doc,l),t=l=>(e.fetch??e.win.fetch.bind(e.win))(l);async function n(l,u,a,d){let s=new URLSearchParams({url:l});u!==""&&s.set("alias",u);let m;try{m=await t(`https://tinyurl.com/api-create.php?${s}`)}catch{return o("Erro: n\xE3o foi poss\xEDvel gerar o link curto"),!1}if(m.status===400)return o("Erro: Nenhuma link gerado"),!1;if(m.status===422)return o("Erro: O nome personalizado j\xE1 existe. Insira outro."),!1;let y=(await m.text()).trim();if(m.status!==200||!Ml.test(y))return o("Erro: Nenhuma link gerado"),!1;if(a==="setinput")return e.win.setInputTinyUrl?.(y),!0;let v=d??e.adaptador.getInstance();if(!v)return!1;let b=`<a href="${ne(y)}" class="ancoraSei" target="_blank">${ne(y)}</a>`;return e.adaptador.withEdit(v,()=>e.adaptador.insertHtml(v,b)),!0}function r(l){let u=e.adaptador.getInstance(l);if(!u)return;let a=g("input",{type:"text",id:"urlTiny",placeholder:"https://exemplo.gov.br/endereco-muito-longo",autocomplete:"off"}),d=g("input",{type:"text",id:"aliasTiny",placeholder:"ex.: relatorio-2026",autocomplete:"off"}),s=g("p",{id:"tinyResult",class:"spro-dica"}),m=String(e.win.getSelection?.()??"").trim();m!==""&&ve(m)&&(a.value=m),d.addEventListener("input",()=>{s.replaceChildren();let v=d.value;v!==""&&(Ia.test(v)?s.append(`Resultado: https://tinyurl.com/${v}`):s.append(g("span",{class:"spro-erro"},"O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es.")))});let y=te(e.doc,{titulo:"Gerar link curto do TinyURL",conteudo:Be(Ce("Link que deseja encurtar",a),Ce("Nome personalizado",d,{opcional:!0,dica:"Letras, n\xFAmeros e travess\xF5es, com 5 caracteres ou mais."}),s,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:async()=>{let v=a.value.trim(),b=d.value.trim();if(v===""||!ve(v))return o("Digite um link v\xE1lido!");if(b!==""&&!Ia.test(b))return o(_l);if(b!==""&&b.length<5)return o("O nome personalizado deve ter mais de 4 (quatro) caracteres");await n(v,b,"insert",u)&&y.fechar()}},"Inserir")))})}return{getTinyUrl:r,ajaxTinyUrl:(l,u,a)=>n(l,u,a)}}};var Tt=[zr,Yn,fa,cr,sr,Gt,Dr,wa,sa,Rr,_a,vn,hr,_n,Ta,Ca,yr,bn,pr,sn,oa,da,Zn,ra,An,kr,pn,xa,Nn,ga,dn,rt,qn,fr,Yt,Ir];function Ma(e,o,t){let n=e,r=[],i=[];for(let l of o){let u=!0;try{for(let[a,d]of Object.entries(l.globais(t))){if(n[a]!==void 0){u=!1,i.push({id:l.id,erro:new Error(`global ja definido: ${a}`)});continue}n[a]=d}}catch(a){u=!1,i.push({id:l.id,erro:a})}u&&r.push(l.id);try{n.SeiProEditorAdapter?.registerFeature?.({id:l.id})}catch{}}return{instalados:r,falhas:i}}function La(e,o){let t=[];for(let n of e)try{n.iniciar?.(o)}catch(r){t.push({id:n.id,erro:r})}return t}var Ra=`/*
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
`;var Da=`/*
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
`;jo(`${Ra}
${Da}`);var Dl=0,It=new Map;function Nl(e){return e?Array.isArray(e)?e:Object.entries(e).map(([o,t])=>({text:o,click:()=>t.call(null)})):[]}function ql(e){for(let o of[...e.querySelectorAll("script")])o.remove();for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes])/^on/i.test(t.name)&&o.removeAttribute(t.name)}function _t(e){Ue(e);for(let o of e.querySelectorAll("input.spro-intervalo"))o.getAttribute("data-spro-ligado")||(o.setAttribute("data-spro-ligado","1"),o.addEventListener("input",()=>Ue(o.parentElement??e)));for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))if(!o.getAttribute("data-spro-ligado")){o.setAttribute("data-spro-ligado","1");for(let t of["input","change"])o.addEventListener(t,()=>Ue(o.parentElement??e))}for(let o of e.querySelectorAll("[data-spro-abas]")){if(o.getAttribute("data-spro-ligado"))continue;o.setAttribute("data-spro-ligado","1");let t=[...o.querySelectorAll("[role='tab'][data-aba]")],n=[...o.querySelectorAll("[data-painel]")],r=l=>{for(let u of t){let a=u.getAttribute("data-aba")===l;u.setAttribute("aria-selected",String(a)),u.setAttribute("tabindex",a?"0":"-1")}for(let u of n)u.getAttribute("data-painel")===l?u.removeAttribute("hidden"):u.setAttribute("hidden","")};t.forEach((l,u)=>{l.addEventListener("click",()=>r(l.getAttribute("data-aba")??"")),l.addEventListener("keydown",a=>{let d=a.key,s=d==="ArrowRight"?1:d==="ArrowLeft"?-1:0,m=t[(u+s+t.length)%t.length];!s||!m||(a.preventDefault(),r(m.getAttribute("data-aba")??""),m.focus())})});let i=t.find(l=>l.getAttribute("aria-selected")==="true")??t[0];i&&r(i.getAttribute("data-aba")??"")}}function Na(e,o,t){let n=t.id??`seiProDialog_${++Dl}`;It.get(n)?.fechar();let r=g("div",{id:n,class:"spro-form spro-legado"}),i=new e.DOMParser().parseFromString(`<!doctype html><html><body>${t.html??""}</body></html>`,"text/html");ql(i.body),r.append(...[...i.body.childNodes].map(v=>o.importNode(v,!0)));let l=e.jQuery??e.$,u=l?l(r):r,a=()=>y.fechar();u.dialog=v=>((v==="close"||v==="destroy")&&a(),u);let d=Nl(t.buttons),s=d.length?g("div",{class:"spro-dialogo-rodape"},...d.map(v=>g("button",{type:"button",class:v.primary?"spro-botao primario":"spro-botao",onclick:()=>v.click?.call(r,u)},v.text??""))):null,m=typeof t.width=="number"?t.width:void 0,y=te(o,{titulo:t.title??"",...m?{largura:m}:{},conteudo:g("div",{},r,s),aoFechar:()=>{It.delete(n),t.onClose?.()}});return It.set(n,y),_t(r),t.onOpen?.(u),u}var qa="__seiProEditorTs",Mt=window;if(!Mt[qa]){Mt[qa]=!0,Mt.SeiProUi={abrirHtml:t=>Na(window,document,t),ligar:_t};let e=$t(window);e.aoRecusarEscrita(()=>Y(document,"Esta se\xE7\xE3o do documento \xE9 somente leitura."));let o={adaptador:e,doc:document,win:window,base:document.currentScript?.getAttribute(Ot)??"",checkOpcao:t=>jt(t),verifyOpcao:t=>Qt(t)};for(let t of Ma(window,Tt,o).falhas)console.warn(`[SEIPro] recurso ${t.id} nao instalado:`,t.erro);e.waitReady(2e4).then(()=>{for(let t of La(Tt,o))console.warn(`[SEIPro] recurso ${t.id} falhou ao iniciar:`,t.erro)}).catch(t=>console.warn("[SEIPro] editor nao detectado:",t))}})();
