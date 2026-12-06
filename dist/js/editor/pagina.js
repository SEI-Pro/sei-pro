/* GERADO por editor/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function Ee(e,o){let t=e.defaultView?.DOMParser??globalThis.DOMParser,r=new t().parseFromString(`<!doctype html><html><body>${o}</body></html>`,"text/html");return Array.from(r.body.childNodes).map(n=>e.importNode(n,!0))}function yo(e,o){if(!e||typeof o!="function")return;let t=e,r=t.__seiProCtxBuilders;if(!r){let n=[];r=t.__seiProCtxBuilders=n,e.addEventListener("contextmenu",a=>{let s=a;if(s.shiftKey)return;let d=[];for(let i of n)try{d=d.concat(i(s.target)||[])}catch{}d.length&&(s.preventDefault(),Ei(e.ownerDocument,d,s.clientX,s.clientY))})}r.includes(o)||r.push(o)}function Ei(e,o,t,r){e.getElementById("seiProCtxMenu")?.remove();let n=e.createElement("div");n.id="seiProCtxMenu",n.style.cssText="position:fixed;z-index:2147483647;background:#fff;border:1px solid #ccc;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:4px;padding:4px 0;min-width:160px;font:13px sans-serif;",n.style.left=`${t}px`,n.style.top=`${r}px`;for(let s of o){let d=e.createElement("div");d.textContent=s.label,d.style.cssText="padding:6px 14px;cursor:pointer;white-space:nowrap;",d.addEventListener("mouseenter",()=>{d.style.background="#eef"}),d.addEventListener("mouseleave",()=>{d.style.background=""}),d.addEventListener("click",()=>{n.remove(),s.action()}),n.append(d)}n.addEventListener("mousedown",s=>s.preventDefault()),e.body.append(n);let a=s=>{n.contains(s.target)||(n.remove(),e.removeEventListener("mousedown",a))};setTimeout(()=>e.addEventListener("mousedown",a),0)}function Jt(e,o,t){if(typeof t!="function")return;let r=e.__seiProCtx;if(!r){let n={acoes:{},construtores:[]};r=e.__seiProCtx=n;try{e.addMenuGroup("seiProGroup",5)}catch{}e.contextMenu.addListener(a=>{let s=a?.$??null,d=null;for(let i of n.construtores){let c=[];try{c=i(s)||[]}catch{c=[]}for(let l of c){let m=`seiPro_${String(l.label).replace(/[^A-Za-z0-9]/g,"_")}`;n.acoes[m]=l.action,e.getCommand(m)||e.addCommand(m,{exec:()=>(n.acoes[m]?.(),!0)}),e.getMenuItem(m)||e.addMenuItem(m,{label:l.label,command:m,group:"seiProGroup"}),d=d??{},d[m]=o}}return d})}r.construtores.includes(t)||r.construtores.push(t)}var be=e=>e;function Xt(e,o={}){let t=()=>e.CKEDITOR,r=i=>!!i?.name&&t()?.instances[i.name]===i,n=i=>r(i)&&!i.readOnly,a=i=>be(i).document?.getBody()?.$??null,s=(i,c)=>{if(!i)return;let l=be(i);if(l.readOnly){o.fn?.();return}c(l)},d={versao:4,getInstance(i){let c=t();if(!c?.instances)return null;if(r(c.currentInstance))return c.currentInstance;let l=i?.closest?.("div.cke"),m=l?c.instances[l.id.replace("cke_","")]:void 0;if(n(m))return m;if(n(e.oEditor))return e.oEditor;let x=Object.values(c.instances);return x.find(v=>n(v))??x[0]??null},getAllInstances:()=>Object.values(t()?.instances??{}),focus:i=>be(i).focus(),saveSnapshot:i=>be(i).fire("saveSnapshot"),withEdit(i,c){let l=be(i);l.focus(),l.fire("saveSnapshot"),l.fire("lockSnapshot",{dontUpdate:!0});try{c()}finally{l.fire("unlockSnapshot"),l.fire("saveSnapshot")}},insertHtml:(i,c)=>s(i,l=>l.insertHtml(c)),insertText:(i,c)=>s(i,l=>l.insertText(c)),getSelectionElement:i=>be(i).getSelection()?.getStartElement()?.$??null,getSelectionParagraph(i){return d.getSelectionElement(i)?.closest("p")??null},insertHtmlBefore(i,c,l){s(i,()=>c.before(...Ee(c.ownerDocument,l)))},reordenarLinhas(i,c){d.withEdit(i,()=>{for(let l of c)l.parentElement?.appendChild(l)})},duplicarTabela(i,c,l){d.withEdit(i,()=>c.after(...Ee(c.ownerDocument,l),c.cloneNode(!0)))},getToolbarContainer:i=>be(i).container?.$.querySelector("span.cke_toolbox")??null,getBodyContainer:i=>a(i),findInBody(i,c){let l=a(i);return l?Array.from(l.querySelectorAll(c)):[]},appendToBody(i,c){s(i,l=>{let m=a(l);m&&m.append(...Ee(m.ownerDocument,c))})},transformBodyHtml(i,c){s(i,l=>{let m=a(l);if(!m)return;let x=m.innerHTML,v=c(x);typeof v=="string"&&v!==x&&m.replaceChildren(...Ee(m.ownerDocument,v))})},execCommand:(i,c,l)=>be(i).execCommand(c,l),applyStyle(i,c){let l=t()?.style;l&&be(i).applyStyle(new l(c))},getData:i=>be(i).getData(),setData:(i,c)=>s(i,l=>l.setData(c)),insertElement(i,c){s(i,l=>{let m=t()?.dom?.element.createFromHtml;m&&l.insertElement?l.insertElement(m(c,l.document)):l.insertHtml(c)})},saveSelection:i=>be(i).getSelection()?.createBookmarks(!0)??null,restoreSelection(i,c){let l=be(i).getSelection();l&&c&&l.selectBookmarks(c)},getSelectedText:i=>be(i).getSelection()?.getSelectedText()??"",temSelecao:i=>!!be(i).getSelection()?.getRanges?.().some(c=>!c.collapsed),getSelectedHtml(i){return be(i).getSelectedHtml?.()?.getHtml?.()??""},on:(i,c,l)=>be(i).on(c,l),off:(i,c,l)=>be(i).removeListener(c,l),fire:(i,c,l)=>be(i).fire(c,l),addContextMenu(i,c){let l=be(i),m=t();if(m&&l.contextMenu&&typeof l.addMenuItem=="function"){Jt(l,m.TRISTATE_OFF,c);return}yo(a(i),c)},waitReady(i){return new Promise((c,l)=>{let m=Date.now(),x=()=>{let v=Object.values(t()?.instances??{}).find(b=>b.status==="ready");if(v)return c(v);if(Date.now()-m>i)return l(new Error("Timeout aguardando CKEditor 4"));setTimeout(x,100)};x()})},somenteLeitura:i=>!!be(i).readOnly,aoRecusarEscrita(i){o.fn=i},recusarEscrita(){o.fn?.()}};return d}var pe=e=>e,ki={strike:"strikethrough",strikethrough:"strikethrough"},wi={strong:"bold",b:"bold",em:"italic",i:"italic",u:"underline",s:"strikethrough",strike:"strikethrough"},Ci=0;function Zt(e,o={}){let t=e.document,r=b=>Array.from(b.model.document.roots??[]).filter(p=>p.isAttached()&&p.rootName!=="$graveyard"),n=b=>e.INFRA_EDITOR_CONFIG?.rootsAttributes?.[b],a=(b,p)=>{let f=b.editing.view.document.getRoot(p);return f?b.editing.view.domConverter.mapViewToDom(f):null},s=b=>{for(let w of r(b))if(n(w.rootName)?.principal){let E=a(b,w.rootName);if(E)return E}let p=t.querySelector('.ck-editor__editable_inline[aria-label="Corpo do Texto"]');return p||Array.from(t.querySelectorAll(".ck-editor__editable_inline")).reduce((w,E)=>E.childElementCount>(w?w.childElementCount:-1)?E:w,null)},d=b=>{let p=s(b);return p&&r(b).find(f=>a(b,f.rootName)===p)||null},i=b=>b.model.document.selection.getFirstPosition()?.root.rootName??null,c=b=>!!b&&!!n(b)?.somenteLeitura,l=(b,p)=>b.data.toModel(b.data.processor.toView(p)),m=(b,p,f)=>{for(let w=p;w;w=w.parentElement){let E=b.editing.view.domConverter.mapDomToView(w),P=E?b.editing.mapper.toModelElement(E):null;if(P?.name===f)return P}return null},x=(b,p)=>{let f=pe(b);if(c(i(f)))return o.fn?.();f.model.change(()=>f.model.insertContent(l(f,p),f.model.document.selection))},v={versao:5,getInstance(){let b=t.querySelector(".ck-editor__editable_inline")?.ckeditorInstance;return b&&b.state==="ready"?b:null},getAllInstances(){let b=v.getInstance();return b?[b]:[]},focus:b=>pe(b).focus(),saveSnapshot(){},withEdit(b,p){let f=pe(b);f.focus(),f.model.change(()=>p())},insertHtml:x,insertText(b,p){let f=pe(b);if(c(i(f)))return o.fn?.();f.model.change(w=>f.model.insertContent(w.createText(p)))},getSelectionElement(){let b=e.getSelection?.(),p=b&&b.rangeCount>0?b.anchorNode:null;return p?p.nodeType===1?p:p.parentElement:null},getSelectionParagraph:b=>v.getSelectionElement(b)?.closest("p")??null,insertHtmlBefore(b,p,f){let w=pe(b),E=w.editing.view.domConverter.mapDomToView(p),P=E?w.editing.mapper.toModelElement(E):null;if(P){if(c(P.root?.rootName))return o.fn?.();w.model.change(C=>w.model.insertContent(l(w,f),C.createPositionBefore(P)));return}x(b,f)},reordenarLinhas(b,p){let f=pe(b),w=p[0]?m(f,p[0],"table"):null,E=p.map(P=>m(f,P,"tableRow"));if(!(!w||E.some(P=>!P))){if(c(w.root?.rootName))return o.fn?.();f.model.change(P=>{for(let C of E)P.move(P.createRangeOn(C),P.createPositionAt(w,"end"))})}},duplicarTabela(b,p,f){let w=pe(b),E=m(w,p,"table");if(E){if(c(E.root?.rootName))return o.fn?.();w.model.change(P=>{P.insert(P.cloneElement(E),P.createPositionAfter(E)),w.model.insertContent(l(w,f),P.createPositionAfter(E))})}},getToolbarContainer(b){let p=pe(b).ui?.view?.toolbar?.element;return p?p.querySelector(".ck-toolbar__items")??p:null},getBodyContainer:b=>s(pe(b)),findInBody(b,p){let f=s(pe(b));return f?Array.from(f.querySelectorAll(p)):[]},appendToBody(b,p){let f=pe(b),w=d(f);if(!w)return x(b,p);if(c(w.rootName))return o.fn?.();f.model.change(E=>f.model.insertContent(l(f,p),E.createPositionAt(w,"end")))},transformBodyHtml(b,p){let f=pe(b),w=d(f);if(!w)return;let E=f.data.get({rootName:w.rootName,seiProInterno:!0}),P=p(E);if(typeof P!="string"||P===E)return;let C=f.model.document.selection.getFirstRange(),I=C&&C.start.root.rootName===C.end.root.rootName?{raiz:C.start.root,ps:[...C.start.path],pe:[...C.end.path]}:null,N=f.model.document.selection.isBackward;f.data.set({[w.rootName]:P}),I&&f.model.change(B=>{let O,q;try{O=f.model.createPositionFromPath(I.raiz,I.ps),q=f.model.createPositionFromPath(I.raiz,I.pe)}catch{O=q=B.createPositionAt(I.raiz,"end")}B.setSelection(B.createRange(O,q),{backward:N})})},execCommand(b,p,f){pe(b).execute(ki[p]??p,f!==void 0?{value:f}:void 0)},applyStyle(b,p){let f=wi[p.element.toLowerCase()];f&&pe(b).execute(f)},getData(b){let p=pe(b),f=d(p);return f?p.data.get({rootName:f.rootName}):p.data.get()},setData(b,p){let f=pe(b),w=d(f);w?f.data.set({[w.rootName]:p}):f.data.set(p)},insertElement:(b,p)=>v.insertHtml(b,p),saveSelection(b){let p=pe(b),f=`spro-ed:${Ci++}`;return p.model.change(w=>{let E=p.model.document.selection.getFirstRange();E&&w.addMarker(f,{range:E,usingOperation:!1})}),f},restoreSelection(b,p){let f=pe(b);if(typeof p!="string")return;let w=f.model.markers.get(p);w&&f.model.change(E=>E.setSelection(w.getRange())),f.model.change(E=>{f.model.markers.has(p)&&E.removeMarker(p)})},getSelectedText:()=>String(e.getSelection?.()??""),temSelecao:b=>!pe(b).model.document.selection.isCollapsed,getSelectedHtml(){let b=e.getSelection?.();if(!b||b.rangeCount===0)return"";let p=t.createElement("div");return p.append(b.getRangeAt(0).cloneContents()),p.innerHTML},on(b,p,f){if(p==="change")return pe(b).model.document.on("change:data",f);s(pe(b))?.addEventListener(p,f)},off(b,p,f){if(p==="change")return pe(b).model.document.off("change:data",f);s(pe(b))?.removeEventListener(p,f)},fire(b,p,f){s(pe(b))?.dispatchEvent(new CustomEvent(p,{detail:f}))},addContextMenu(b,p){yo(s(pe(b)),p)},waitReady(b){return new Promise((p,f)=>{let w=Date.now(),E=()=>{let P=v.getInstance();if(P)return p(P);if(Date.now()-w>b)return f(new Error("Timeout aguardando CKEditor 5"));setTimeout(E,100)};E()})},somenteLeitura:b=>c(i(pe(b))),aoRecusarEscrita(b){o.fn=b},recusarEscrita(){o.fn?.()}};return v}function Uo(e){return e.document.querySelector(".ck-editor__editable")?5:e.CKEDITOR?.instances?4:0}function Yt(e){let o=null,t={},r=()=>{if(o)return o;let s=Uo(e);return s===5?o=Zt(e,t):s===4&&(o=Xt(e,t)),o},n=()=>{let s=r();if(!s)throw new Error("Editor ainda nao detectado (nem CK4 nem CK5)");return s},a=s=>((...d)=>n()[s](...d));return{get versao(){return r()?.versao??0},getInstance:s=>r()?.getInstance(s)??null,getAllInstances:()=>r()?.getAllInstances()??[],focus:a("focus"),saveSnapshot:a("saveSnapshot"),withEdit:a("withEdit"),insertHtml:a("insertHtml"),insertText:a("insertText"),getSelectionElement:a("getSelectionElement"),getSelectionParagraph:a("getSelectionParagraph"),insertHtmlBefore:a("insertHtmlBefore"),reordenarLinhas:a("reordenarLinhas"),duplicarTabela:a("duplicarTabela"),getToolbarContainer:a("getToolbarContainer"),getBodyContainer:a("getBodyContainer"),findInBody:a("findInBody"),appendToBody:a("appendToBody"),transformBodyHtml:a("transformBodyHtml"),execCommand:a("execCommand"),applyStyle:a("applyStyle"),getData:a("getData"),setData:a("setData"),insertElement:a("insertElement"),saveSelection:a("saveSelection"),restoreSelection:a("restoreSelection"),getSelectedText:a("getSelectedText"),getSelectedHtml:a("getSelectedHtml"),temSelecao:a("temSelecao"),on:a("on"),off:a("off"),fire:a("fire"),addContextMenu:a("addContextMenu"),somenteLeitura:a("somenteLeitura"),aoRecusarEscrita(s){t.fn=s},recusarEscrita(){t.fn?.()},waitReady(s){let d=Date.now();return new Promise((i,c)=>{let l=()=>{let m=r();if(m)return m.waitReady(Math.max(1,s-(Date.now()-d))).then(i,c);if(Date.now()-d>s)return c(new Error("Editor nao detectado (nem CK4 nem CK5)"));setTimeout(l,100)};l()})}}}var er="data-base";function g(e,o={},...t){let r=document.createElement(e);for(let[n,a]of Object.entries(o))a===void 0||a===!1||(typeof a=="function"?r.addEventListener(n.replace(/^on/,""),a):a===!0?r.setAttribute(n,""):n==="class"?r.className=a:n==="value"&&e==="textarea"?r.value=a:r.setAttribute(n,a));for(let n of t)n!=null&&n!==!1&&r.append(n);return r}var Me={fill:"currentColor",stroke:"none"},or="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",tr={estrela:[["path",{d:or}]],estrelaCheia:[["path",{d:or,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Me}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Me}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Me}],["circle",{cx:"12",cy:"12",r:"1.4",...Me}],["circle",{cx:"19",cy:"12",r:"1.4",...Me}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Me}],["circle",{cx:"15",cy:"6",r:"1.3",...Me}],["circle",{cx:"9",cy:"12",r:"1.3",...Me}],["circle",{cx:"15",cy:"12",r:"1.3",...Me}],["circle",{cx:"9",cy:"18",r:"1.3",...Me}],["circle",{cx:"15",cy:"18",r:"1.3",...Me}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},ed=Object.keys(tr);function he(e,o=18,t=document){let r="http://www.w3.org/2000/svg",n=t.createElementNS(r,"svg"),a={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,d]of Object.entries(a))n.setAttribute(s,d);for(let[s,d]of tr[e]){let i=t.createElementNS(r,s);for(let[c,l]of Object.entries(d))i.setAttribute(c,l);n.append(i)}return n}var Ai=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function Eo(e={}){return({titulo:o,conteudo:t,icone:r,largura:n,aoFechar:a})=>{let s=g("dialog",{class:"spro-dialogo","aria-label":o});n&&(s.style.width=`min(${n}px, calc(100vw - 24px))`);let d=()=>{s.open&&s.close()};return s.append(g("header",{},r?g("span",{class:"spro-dialogo-icone","aria-hidden":"true"},he(r,18)):null,g("h2",{},o),g("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:d},he("fechar",16))),g("div",{class:"spro-dialogo-corpo"},t)),s.addEventListener("close",()=>{s.remove(),e.aoFechar?.(),a?.()}),document.body.append(s),e.aoAbrir?.(),s.showModal(),s.querySelector(Ai)?.focus({preventScroll:!0}),{fechar:d}}}function rr(e){return(o,t="Confirmar",r="Cancelar")=>new Promise(n=>{let a=!1,s=null,d=g("div",{},g("p",{},o),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>s?.fechar()},r),g("button",{type:"button",class:"spro-botao perigo",onclick:()=>{a=!0,s?.fechar()}},t)));s=e({titulo:"Confirmar",icone:"alerta",conteudo:d,aoFechar:()=>n(a)})})}function nr(e){let o=Eo();return(t,r)=>(Go(t,e),Vo(t),o(r))}function Vo(e){let o=e.documentElement.getAttribute("data-spro-tema")==="escuro";try{o||=!!e.defaultView?.localStorage?.getItem("darkModePro")}catch{}e.documentElement.setAttribute("data-tema",o?"escuro":"claro")}function Go(e,o){if(e.querySelector('style[data-seipro-editor="base"]'))return;let t=e.createElement("style");t.setAttribute("data-seipro-editor","base"),t.textContent=o,(e.head??e.documentElement).append(t)}var Wo="";function Ko(e){Wo=e}var te=(e,o)=>nr(Wo)(e,o);function ko(e){Go(e,Wo),Vo(e)}function re(...e){return g("div",{class:"spro-form"},...e)}function le(e,...o){return g("div",{class:e==="auto"?"spro-grade":`spro-grade ${e}`},...o)}function ce(...e){return g("p",{class:"spro-dica"},...e)}var Si=new Set(["text","number","date","url","search","password","email","tel","file",""]);function Pi(e){if(e.nodeType!==1)return e;let o=e,t=o.tagName;return t==="SELECT"?(o.classList.add("spro-campo"),o.hasAttribute("multiple")?o:g("div",{class:"spro-seletor"},o)):((t==="TEXTAREA"||t==="INPUT"&&Si.has(o.getAttribute("type")??""))&&o.classList.add("spro-campo"),o)}function j(e,o,...t){let r=[e??""];o.opcional&&r.push(" ",g("span",{class:"spro-opcional"},"(opcional)"));let n=e?g(o.para?"label":"div",{class:"spro-rotulo",...o.para?{for:o.para}:{}},g("span",{},...r),o.valor!==void 0?g("span",{class:"spro-valor",...o.para?{"data-valor-de":o.para}:{}},o.valor):null):null;return g("div",{class:o.largo?"spro-grupo spro-largo":"spro-grupo"},n,...t.map(Pi),o.dica?g("p",{class:"spro-dica"},o.dica):null)}function Qe(e,o,t){let r=e.querySelector(`[data-valor-de="${o}"]`);r&&(r.textContent=t)}function Zo(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo spro-prefixo"},g("span",{},o),e)}function so(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo"},e,g("span",{},o))}function Jo(e){let o=Number(e.getAttribute("min")??0),t=Number(e.getAttribute("max")??100),r=t>o?(Number(e.value)-o)/(t-o)*100:0;e.style.setProperty("--p",`${Math.min(100,Math.max(0,r))}%`)}function lo(e){let o=g("input",{type:"range",class:"spro-intervalo",id:e.id,min:String(e.min),max:String(e.max),step:String(e.step),...e.value!==void 0?{value:String(e.value)}:{}});return Jo(o),o.addEventListener("input",()=>Jo(o)),o}function ge(e,o,t="checkbox"){return g("label",{class:"spro-caixa"},g("input",{type:t,...e}),g("span",{},o))}function Xo(e){let o=e.parentElement?.querySelector(".spro-cor-hex");o&&(o.textContent=e.value)}function co(e){let o=g("input",{type:"color",...e}),t=g("label",{class:"spro-cor"},o,g("span",{class:"spro-cor-hex"},e.value));return o.addEventListener("input",()=>Xo(o)),o.addEventListener("change",()=>Xo(o)),t}function Ue(e){for(let o of e.querySelectorAll("input.spro-intervalo"))Jo(o);for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))Xo(o)}function Re(e,o,t={}){let r=g("button",{type:"button",class:"spro-botao-texto",...t.id?{id:t.id}:{},...t.expansivel?{"aria-expanded":"false"}:{}},e,t.expansivel?he("chevron",14):null);return r.addEventListener("click",()=>{t.expansivel&&r.setAttribute("aria-expanded",String(r.getAttribute("aria-expanded")!=="true")),o()}),r}function Yo(e,...o){return g("div",{class:"spro-painel",...e},...o)}function $e(e,o={}){return g("div",{class:o.xadrez?"spro-previa xadrez":"spro-previa",...o.vazio?{"data-vazio":o.vazio}:{},...e})}function Ce(e,o,t,r){let n=new Map,a=new Map,s=i=>{for(let[c]of o){let l=c===i;n.get(c)?.setAttribute("aria-selected",String(l)),n.get(c)?.setAttribute("tabindex",l?"0":"-1"),l?a.get(c)?.removeAttribute("hidden"):a.get(c)?.setAttribute("hidden","")}r?.(i)},d=g("div",{class:"spro-segmentado largo",role:"tablist"});return o.forEach(([i,c],l)=>{let m=g("button",{type:"button",role:"tab",id:`${e}Tab_${i}`,"aria-controls":`${e}Painel_${i}`,"aria-selected":"false",tabindex:"-1",onclick:()=>s(i),onkeydown:x=>{let v=x.key,b=v==="ArrowRight"?1:v==="ArrowLeft"?-1:0,p=o[(l+b+o.length)%o.length]?.[0];!b||!p||(x.preventDefault(),s(p),n.get(p)?.focus())}},c);n.set(i,m),d.append(m),a.set(i,g("div",{role:"tabpanel",id:`${e}Painel_${i}`,"aria-labelledby":`${e}Tab_${i}`,hidden:""},t[i]))}),{barra:d,paineis:[...a.values()],selecionar:s}}function Fe(...e){return re(...e)}function Se(e,o,t={}){return j(e,{para:o.id||void 0,...t},o)}var Ti=0,et=new Map;function Mi(e){return e?Array.isArray(e)?e:Object.entries(e).map(([o,t])=>({text:o,click:()=>t.call(null)})):[]}function Ii(e){for(let o of[...e.querySelectorAll("script")])o.remove();for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes])/^on/i.test(t.name)&&o.removeAttribute(t.name)}function ot(e){Ue(e);for(let o of e.querySelectorAll("input.spro-intervalo"))o.getAttribute("data-spro-ligado")||(o.setAttribute("data-spro-ligado","1"),o.addEventListener("input",()=>Ue(o.parentElement??e)));for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))if(!o.getAttribute("data-spro-ligado")){o.setAttribute("data-spro-ligado","1");for(let t of["input","change"])o.addEventListener(t,()=>Ue(o.parentElement??e))}for(let o of e.querySelectorAll("[data-spro-abas]")){if(o.getAttribute("data-spro-ligado"))continue;o.setAttribute("data-spro-ligado","1");let t=[...o.querySelectorAll("[role='tab'][data-aba]")],r=[...o.querySelectorAll("[data-painel]")],n=s=>{for(let d of t){let i=d.getAttribute("data-aba")===s;d.setAttribute("aria-selected",String(i)),d.setAttribute("tabindex",i?"0":"-1")}for(let d of r)d.getAttribute("data-painel")===s?d.removeAttribute("hidden"):d.setAttribute("hidden","")};t.forEach((s,d)=>{s.addEventListener("click",()=>n(s.getAttribute("data-aba")??"")),s.addEventListener("keydown",i=>{let c=i.key,l=c==="ArrowRight"?1:c==="ArrowLeft"?-1:0,m=t[(d+l+t.length)%t.length];!l||!m||(i.preventDefault(),n(m.getAttribute("data-aba")??""),m.focus())})});let a=t.find(s=>s.getAttribute("aria-selected")==="true")??t[0];a&&n(a.getAttribute("data-aba")??"")}}function wo(e,o,t){let r=t.id??`seiProDialog_${++Ti}`;et.get(r)?.fechar();let n=g("div",{id:r,class:"spro-form spro-legado"}),a=new e.DOMParser().parseFromString(`<!doctype html><html><body>${t.html??""}</body></html>`,"text/html");Ii(a.body),n.append(...[...a.body.childNodes].map(v=>o.importNode(v,!0)));let s=e.jQuery??e.$,d=s?s(n):n,i=()=>x.fechar();d.dialog=v=>((v==="close"||v==="destroy")&&i(),d);let c=Mi(t.buttons),l=c.length?g("div",{class:"spro-dialogo-rodape"},...c.map(v=>g("button",{type:"button",class:v.primary?"spro-botao primario":"spro-botao",onclick:()=>v.click?.call(n,d)},v.text??""))):null,m=typeof t.width=="number"?t.width:void 0,x=te(o,{titulo:t.title??"",...m?{largura:m}:{},conteudo:g("div",{},n,l),aoFechar:()=>{et.delete(r),t.onClose?.()}});return et.set(r,x),ot(n),t.onOpen?.(d),d}var _i=["infraTooltipMostrar","infraTooltipOcultar","infraAbrirJanela","infraArvoreAcao","infraArvoreNo","infraClientHeight","infraClientWidth","infraFormatarTamanhoBytes","infraMenuSistemaEsquema"],tt="tabela-colunas";function Li(e){let o=[];return{get version(){return e.adaptador.versao},waitReady:t=>e.adaptador.waitReady(t??15e3),getInstance:t=>e.adaptador.getInstance(t),getAllInstances:()=>e.adaptador.getAllInstances(),openDialog:t=>wo(e.win,e.doc,t??{}),addContextMenu:(t,r)=>e.adaptador.addContextMenu(t,r),registerFeature(t){if(!t?.id)return null;let r=o.findIndex(n=>n.id===t.id);return r>=0?o[r]=t:o.push(t),t},getFeatures:()=>o.slice()}}function Co(e){let o=e.win;for(let t of _i)typeof o[t]>"u"&&(o[t]=()=>{});if(e.doc.body.classList.add("seiEditor"),o.SeiProEditorAdapter||(o.SeiProEditorAdapter=Li(e)),e.base&&!e.doc.querySelector(`script[data-seipro-editor="${tt}"]`)){let t=e.doc.createElement("script");t.setAttribute("data-seipro-editor",tt),t.src=`${e.base}js/modules/editor/${tt}.js`,(e.doc.head??e.doc.documentElement).append(t)}}function ar(e){Co(e)}function ir(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function sr(e,o){let t=ir(e,o);return!(t===!1||t===0||t==="")}function lr(e,o){let t=ir(e,o);return t===!0||t===1||t==="1"}function cr(e=localStorage){try{return e.getItem("configBasePro")}catch{return null}}function dr(e,o=localStorage){return sr(cr(o),e)}function ur(e,o=localStorage){return lr(cr(o),e)}function Ao(e){e.style.display="",e.ownerDocument.defaultView?.getComputedStyle?.(e)?.display==="none"&&(e.style.display="block")}function So(e){e.style.display="none"}var pr=e=>(e?.nodeType===1?e:e?.parentElement??null)?.closest("p")??null;function mr(e){let o=()=>e.adaptador.versao===5,t=(r,n)=>{let a=r.editing.view.domConverter.mapDomToView(n);return a?r.editing.mapper.toModelElement(a):null};return{selecionados(r){let n=()=>{let v=e.adaptador.getSelectionParagraph(r);return v?[v]:[]};if(o()){let v=r,p=[...v.model.document.selection.getSelectedBlocks()].map(f=>{let w=v.editing.mapper.toViewElement(f);return w?v.editing.view.domConverter.mapViewToDom(w):null}).filter(f=>!!f&&f.tagName==="P");return p.length?p:n()}let s=e.adaptador.getBodyContainer(r)?.ownerDocument?.getSelection?.();if(!s||s.rangeCount===0||!s.anchorNode)return n();let d=pr(s.anchorNode),i=pr(s.focusNode);if(!d&&!i||(d=d??i,i=i??d,!d||!i))return n();if(d===i)return[d];let c=d,l=i;d.compareDocumentPosition(i)&2&&(c=i,l=d);let m=[],x=c;for(let v=0;x&&v<5e3&&(x.tagName.toLowerCase()==="p"&&m.push(x),x!==l);v+=1)x=x.nextElementSibling;return m.length?m:[c]},classeDeEstilo(r,n){return o()?t(r,n)?.getAttribute("estilo")??"":n.getAttribute("class")??""},definirClasse(r,n,a){if(o()){let s=r,d=t(s,n);d&&s.model.change(i=>i.setAttribute("estilo",a,d)),e.win.SeiProGhs?.setEstilos(n,{"text-align":null},r);return}n.removeAttribute("style"),n.setAttribute("class",a)},definirTextAlign(r,n,a){if(o()){e.win.SeiProGhs?.setEstilos(n,{"text-align":a},r);return}n.removeAttribute("style"),n.style.textAlign=a}}}var Ri=[{left:"Texto_Alinhado_Esquerda",center:"Texto_Centralizado",right:"Texto_Alinhado_Direita",justify:"Texto_Justificado"},{left:"Tabela_Texto_Alinhado_Esquerda",center:"Tabela_Texto_Centralizado",right:"Tabela_Texto_Alinhado_Direita",justify:"Tabela_Texto_Justificado"},{left:"Texto_Alinhado_Esquerda_Maiusc",center:"Texto_Centralizado_Maiusculas",right:"Texto_Alinhado_Direita_Maiusc",justify:"Texto_Justificado_Maiusculas"}];function Di(e,o){let t=Ri.find(r=>Object.values(r).includes(e));return t?t[o]:null}function Ni(e,o){let t=e?.closest(".cke_top")?.querySelector(".divAlignText");if(t)return t;for(let r=e?.parentElement??null;r;r=r.parentElement){let n=r.querySelector(".divAlignText");if(n)return n}return o.querySelector(".divAlignText")}var fr={id:"align",globais(e){let o=mr(e);return{setAlignText(t,r){let n=e.adaptador.getInstance(t);if(!n||e.adaptador.somenteLeitura(n))return;let a=o.selecionados(n);a.length&&e.adaptador.withEdit(n,()=>{for(let s of a){let d=Di(o.classeDeEstilo(n,s),r);d?o.definirClasse(n,s,d):o.definirTextAlign(n,s,r)}})},openAlignText(t){if(!t)return;let r=Ni(t,e.doc);t.classList.contains("cke_button_on")?(t.classList.replace("cke_button_on","cke_button_off"),r&&So(r)):(t.classList.remove("cke_button_off"),t.classList.add("cke_button_on"),r&&Ao(r))},closeAlignText(){for(let t of e.doc.querySelectorAll(".getAlignButtom"))t.classList.remove("cke_button_on"),t.classList.add("cke_button_off");for(let t of e.doc.querySelectorAll(".divAlignText"))t.style.display="none"}}}};var rt=["contenteditable","spellcheck","data-editor","data-processed","data-complete","data-hveid"],nt=["data-cke-saved-","data-sfc-","data-copy-service"],at=["cke_","dark-mode-"],br=["contenteditable"],qi=/<[^>]*\s(on[a-z]+\s*=|(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)\s*=\s*["']?[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html))/i,$i=/^[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html)/i,Oi=/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,it=(e,o)=>!!e&&e.indexOf(o)!==-1;function Po(e,o,t){let r=n=>{let a=(n&255).toString(16);return a.length===1?`0${a}`:a};return`#${r(e)}${r(o)}${r(t)}`}function hr(e,o=Po){return e&&e.replace(/rgba?\(\s*(\d+)(?:\s*,\s*|\s+)(\d+)(?:\s*,\s*|\s+)(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/gi,(t,r,n,a,s,d)=>{let i=Number.parseInt(r,10),c=Number.parseInt(n,10),l=Number.parseInt(a,10),m=s?Number.parseFloat(s)/(d?100:1):1;if(Number.isNaN(m)||m>=1)return o(i,c,l);if(m<=0)return"transparent";let x=v=>Math.round(m*v+(1-m)*255);return o(x(i),x(c),x(l))})}function st(e,o){return/rgba?\(|cke_protected|data-cke-saved|data-sfc|data-copy-service|data-hveid|dark-mode-|\sspellcheck|\bcke_/i.test(e)||qi.test(e)?!0:!it(o,"contenteditable")&&/\scontenteditable/i.test(e)}function vr(e,o){for(let t of Array.from(e.childNodes))t.nodeType===8?/cke_protected/.test(t.nodeValue??"")&&o.push(t):t.nodeType===1&&vr(t,o)}function xr(e,o,t=Po){let r=[];vr(e,r);for(let a of r)a.parentNode?.removeChild(a);let n=e.querySelectorAll("*");for(let a=0;a<n.length;a++){let s=n[a];for(let i of rt)it(o,i)||s.hasAttribute(i)&&s.removeAttribute(i);for(let i of Array.from(s.attributes)){let c=i.name;if(/^on/i.test(c)||Oi.test(c)&&$i.test(i.value||"")){s.removeAttribute(c);continue}for(let l of nt)if(c.indexOf(l)===0){s.removeAttribute(c);break}}if(s.classList?.length){for(let i of Array.from(s.classList))for(let c of at)if(i.indexOf(c)===0){s.classList.remove(i);break}s.classList.length||s.removeAttribute("class")}let d=s.getAttribute("style");d&&/rgba?\(/i.test(d)&&s.setAttribute("style",hr(d,t))}return e}function Hi(e,o,t,r=Po){if(typeof e!="string"||e===""||!st(e,o))return e;let n=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return xr(n.body,o,r),n.body.innerHTML}var uo=e=>e,Bi='.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';function gr(e){let o=e.adaptador,t=e.win,r=()=>e.doc.defaultView?.DOMParser??globalThis.DOMParser,n=(p,f,w)=>typeof t.rgbToHex=="function"?t.rgbToHex(p,f,w):Po(p,f,w),a=()=>br,s=(p,f)=>Hi(p,f,r(),n),d=p=>hr(p,n),i=(p,f)=>xr(p,f,n);function c(p){let f=p||o.getInstance();if(!f)return!1;let w=o.getData(f),E=s(w,a());return E===w?!1:(o.setData(f,E),typeof t.enableButtonSavePro=="function"&&t.enableButtonSavePro(),!0)}function l(p){let f=uo(p);if(!f._limpezaProEmAndamento){f._limpezaProEmAndamento=!0;try{o.transformBodyHtml(p,w=>s(w,a()))}catch{}setTimeout(()=>{f._limpezaProEmAndamento=!1},0)}}function m(p){let f=uo(p).dataProcessor;if(!f?.htmlFilter||typeof f.htmlFilter.addRules!="function")return!1;let w=a();return f.htmlFilter.addRules({elements:{$:E=>{let P=E.attributes;if(P){for(let C in P)if(!(!Object.hasOwn(P,C)||it(w,C))){if(rt.indexOf(C)!==-1){delete P[C];continue}for(let I of nt)if(I!=="data-cke-saved-"&&C.indexOf(I)===0){delete P[C];break}}if(typeof P.class=="string"){let C=P.class.split(/\s+/).filter(I=>{if(!I)return!1;for(let N of at)if(I.indexOf(N)===0)return!1;return!0});C.length?P.class=C.join(" "):delete P.class}typeof P.style=="string"&&/rgba?\(/i.test(P.style)&&(P.style=d(P.style))}}}},{applyToAll:!0}),!0}function x(p){let f=uo(p).data;if(!f||typeof f.on!="function")return!1;let w=a();return f.on("get",(E,P)=>{P?.[0]?.seiProInterno||typeof E.return=="string"&&(E.return=s(E.return,w))},{priority:"low"}),!0}function v(p){let f=uo(p);f._limpezaProSalvarHook||(f._limpezaProSalvarHook=!0,e.doc.addEventListener("mousedown",w=>{let E=w.target,P=!1;try{P=!!E?.closest?.(Bi)}catch{P=!1}P&&l(p)}))}function b(p){if(!p)return;let f=uo(p);if(f._limpezaProRegistrada||(f._limpezaProRegistrada=!0,f.model&&x(p)))return;if(!f.model&&m(p)){o.on(p,"paste",E=>{let P=E;P?.data&&typeof P.data.dataValue=="string"&&(P.data.dataValue=s(P.data.dataValue,a()))});return}o.on(p,"paste",E=>{let P=E;if(P?.data&&typeof P.data.dataValue=="string"){P.data.dataValue=s(P.data.dataValue,a());return}setTimeout(()=>l(p),0)}),v(p);let w=!1;o.on(p,"change",()=>{f._limpezaProEmAndamento||w||(w=!0,setTimeout(()=>{w=!1;let E=o.getData(p);typeof E=="string"&&st(E,a())&&l(p)},400))})}return{limparHtmlPro:s,rgbParaHexPro:d,limparRaizPro:i,limparEditorPro:c,registrarLimpezaAutomaticaPro:b}}var yr={id:"auto-cleanup",globais(e){let o=gr(e);return{ATRIBUTOS_LIXO_PRO:rt,PREFIXOS_ATRIBUTO_LIXO_PRO:nt,PREFIXOS_CLASSE_LIXO_PRO:at,ATRIBUTOS_PRESERVADOS_CK4_PRO:br,precisaLimparEditorPro:st,rgbParaHexPro:o.rgbParaHexPro,limparRaizEditorPro:o.limparRaizPro,limparHtmlEditorPro:o.limparHtmlPro,limparEditorPro:o.limparEditorPro,registrarLimpezaAutomaticaPro:o.registrarLimpezaAutomaticaPro}},iniciar(e){if(e.adaptador.versao===5)try{gr(e).registrarLimpezaAutomaticaPro(e.adaptador.getInstance())}catch{}}};function zi(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}function Er(e){let o=[...e.querySelectorAll("dialog[open]")],t=!0;return o.filter(a=>{try{return a.matches(":modal")}catch{return t=!1,!1}}).at(-1)??(t?void 0:o.at(-1))??e.body??e.documentElement}function kr(e,o,t,r,n){let a=e.body??e.documentElement;for(let m of[a,...e.querySelectorAll("dialog")])for(let x of[...m.children])x.classList.contains("spro-aviso")&&x.remove();let s=g("div",{class:"spro-aviso",role:"status"},he("check",16),g("span",{},o),...zi(t).map(m=>g("button",{type:"button",onclick:()=>{s.remove(),m.fazer()}},m.rotulo)));s.setAttribute("popover","manual");let d=()=>{try{s.showPopover?.()}catch{}},i=Date.now()+r,c=()=>{let m=Er(e);m.append(s),d(),m.localName==="dialog"&&m.addEventListener("close",()=>{if(!(!l||!m.contains(s))){if(n&&Er(e).localName!=="dialog"&&n(o,t,Math.max(0,i-Date.now()))){l=!1,s.remove();return}c()}},{once:!0})},l=!0;return c(),setTimeout(()=>{l=!1,s.remove()},r),s}function Y(e,o){ko(e),kr(e,o,void 0,7e3)}var Fi=new Set(["a","\xE0","algo","algu\xE9m","algum","alguma","algumas","alguns","ao","aos","aquela","aquelas","aquele","aqueles","aquilo","as","\xE0s","cada","certa","certas","certo","certos","com","comigo","como","conosco","consigo","contigo","convosco","cuja","cujas","cujo","cujos","da","das","de","dessa","dessas","desse","desses","desta","destas","do","dos","dum","duma","dumas","duns","e","\xE9","ela","elas","ele","eles","em","entre","essa","essas","esse","esses","esta","estas","este","estes","eu","isso","isto","la","las","lhe","lhes","lo","los","me","mesma","mesmas","mesmo","mesmos","meu","meus","mim","minha","minhas","muita","muitas","muito","muitos","na","nada","n\xE3o","nas","nenhum","nenhuma","nenhumas","nenhuns","ningu\xE9m","no","nos","n\xF3s","nossa","nossas","nosso","nossos","num","numa","numas","nuns","o","onde","os","ou","outra","outras","outrem","outro","outros","para","pela","pelas","pelo","por","pouca","poucas","pouco","poucos","quais","quaisquer","qual","qualquer","quando","quanta","quantas","quanto","quantos","que","quem","s\xE3o","se","seja","sem","seu","seus","si","sob","sobre","sua","suas","tanta","tantas","tanto","tantos","te","teu","teus","ti","toda","todas","todo","todos","tu","tua","tuas","tudo","um","uma","umas","uns","v\xE1ria","v\xE1rias","v\xE1rio","v\xE1rios","voc\xEA","voc\xEAs","vos","v\xF3s","vossa","vossas","vosso","vossos"," "," "," ","","0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"]),wr=new Map([["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1e3]]);function ji(e){let o=0,t=e.split("");return t.forEach((r,n)=>{let a=wr.get(r),s=wr.get(t[n+1]);o+=a<s?-a:a}),o}function Ve(e){return!e||typeof e!="string"||e.trim()===""?"":e.includes(" ")?e.split(" ").map((o,t)=>o===""?o:Fi.has(o.toLowerCase())&&t!==0?o.toLowerCase():ji(o)>0?o.toUpperCase():o[0].toUpperCase()+o.substring(1).toLowerCase()).join(" "):e[0].toUpperCase()+e.substring(1).toLowerCase()}function ne(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Cr={id:"cap-letter",globais:e=>({convertFirstLetter(o){let t=e.adaptador.getInstance(o);if(!t)return;let r=e.adaptador.getSelectedText(t);if(!r||r.trim()===""){Y(e.doc,"Selecione um texto para converter");return}e.adaptador.insertHtml(t,ne(Ve(r)))}})};var Ar="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function De(e){let o=new Uint32Array(Math.max(0,e));crypto.getRandomValues(o);let t="";for(let r of o)t+=Ar[r%Ar.length];return t}var Qi=()=>`<span class="ancoraSei checkboxSEI" data-id="${De(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`,Sr={id:"checkbox",globais:e=>({getInsertCheckboxButtom(o){let t=e.adaptador.getInstance(o);t&&e.adaptador.withEdit(t,()=>e.adaptador.insertHtml(t,Qi()))}})};function Pr(e){return e.nr_sei!==""?`${e.documento} (${e.nr_sei})`:e.documento}var Tr=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Mr={id:"citacao",globais(e){let o=e.adaptador,t=e.win,r=i=>Y(e.doc,i),n=()=>t.dadosProcessoPro?.listDocumentos??[];function a(i,c=9e3){if(t.checkProcessoSigiloso?.()){r("N\xE3o dispon\xEDvel para processos sigilosos"),o.getInstance(i);return}if(!(c<=0)){if(t.dadosProcessoPro?.listDocumentos!==void 0){o.getInstance(i),s(i);return}setTimeout(()=>a(i,c-100),500)}}function s(i){if(t.checkProcessoSigiloso?.())return;let c=o.getInstance(i);if(!c)return;let l=n().filter(C=>C.documento!==""),m=g("input",{type:"search",id:"filtroCitacao",placeholder:"Filtrar por tipo ou n\xFAmero SEI\u2026",autocomplete:"off"}),x=g("div",{id:"listaCitacao",class:"spro-checklist",role:"group","aria-label":"Documentos do processo"}),v=l.map(C=>{let I=ge({value:C.id_protocolo,name:"citacaoDocumento"},Pr(C));return I.setAttribute("data-busca",Tr(Pr(C))),I});x.append(...v);let b=g("p",{class:"spro-dica",id:"resumoCitacao"}),p=()=>v.map(C=>C.querySelector("input")).filter(C=>typeof C.checked=="boolean"?C.checked:C.hasAttribute("checked")).map(C=>C.getAttribute("value")??""),f=()=>{let C=p().length;Qe(E,"filtroCitacao",`${C} ${C===1?"selecionado":"selecionados"}`);let I=Tr(m.value.trim()),N=0;for(let B of v)I===""||(B.getAttribute("data-busca")??"").includes(I)?(B.removeAttribute("hidden"),N+=1):B.setAttribute("hidden","");b.textContent=l.length===0?"O processo ainda n\xE3o tem documentos para referenciar.":N===0?"Nenhum documento corresponde ao filtro.":""};m.addEventListener("input",f),x.addEventListener("change",f);let w=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let C=p();if(!C.length){r("Selecione ao menos um documento.");return}C.forEach((I,N)=>{let B=d(I,c);B&&N<C.length-2&&o.insertText(c,", "),B&&N===C.length-2&&o.insertText(c," e ")}),P.fechar()}},"Inserir"),E=re(j("Documentos do processo",{para:"filtroCitacao",valor:"0 selecionados"},m),x,b,ce("Cada documento marcado entra no texto como refer\xEAncia, na ordem da lista, separados por v\xEDrgula e \u201Ce\u201D."),g("div",{class:"spro-dialogo-rodape"},w)),P=te(e.doc,{titulo:"Inserir refer\xEAncia de documento do processo",largura:600,conteudo:E});f(),m.focus({preventScroll:!0})}function d(i,c){let l=c??o.getInstance();if(!l)return!1;let m=n().find(w=>w.id_protocolo===i);if(!m?.documento)return!1;let x=t.textoParaHtmlPro??ne,v=m.nr_sei!==""?m.nr_sei:m.documento,b=t.getCitacaoDoc?.()??"SEI n\xBA ",p=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${x(m.id_protocolo)}" style="text-indent:0;">${x(v)}</a></span>`,f=m.nr_sei!==""||t.getConfigValue?.("citacaodoc")==="citacaodoc_4"?`${x(m.documento.trim())}&nbsp;(${b}${p})`:p;return t.htmlLinksProtocoloEditorPro&&(f=t.htmlLinksProtocoloEditorPro(f,l)),o.withEdit(l,()=>o.insertHtml(l,f)),!0}return{getCitacaoDocumento:a,getDialogCitacaoDocumento:s,insertCitacaoDocumento:d}}};var Ui="Texto_Justificado_Recuo_Primeira_Linha";function Ne(e,o){if(!e)return null;let t=e.nodeType===1?e:e.parentElement;return t?.closest?t.closest(o):null}function Ir(e,o){let t=-1,r=e.childNodes;for(let n=0;n<r.length;n++)if(r[n]?.nodeType===1&&(t++,t===o))return n;return 0}var _r=e=>(e?.textContent??"").trim();function Vi(e,o,t,r){let n=_r(e.childNodes[Ir(e,t)]),a=_r(o.childNodes[Ir(o,t)]);return n?a?r==="desc"?a.localeCompare(n,void 0,{numeric:!0}):n.localeCompare(a,void 0,{numeric:!0}):-1:a?1:0}var Lr={id:"context-menu",globais(e){let o=e.adaptador,t=e.win,r=b=>{if(typeof t.hasSelection=="function")try{return!!t.hasSelection(b)}catch{}return o.getSelectedText(b).length>0},n=b=>o.somenteLeitura(b)?(o.recusarEscrita(),!0):!1;function a(b){typeof t.openDialogSyleTable=="function"?t.openDialogSyleTable(b):typeof t.getSyleSelectedTable=="function"&&t.getSyleSelectedTable(null)}let s=(b,p)=>Ne(p,"table")??Ne(o.getSelectionElement(b),"table");function d(b,p){let f=s(b,p);!f||n(b)||o.duplicarTabela(b,f,`<p class="${Ui}"><br></p>`)}function i(b,p,f){let w=Ne(p,"td,th")??Ne(o.getSelectionElement(b),"td,th"),E=Ne(p,"table")??Ne(o.getSelectionElement(b),"table");if(!w||!E||n(b))return;let P=0;for(let N=w.previousElementSibling;N;N=N.previousElementSibling)P++;let C=E.querySelector("tbody")??E,I=Array.from(C.childNodes).filter(N=>N.localName==="tr");I.sort((N,B)=>Vi(N,B,P,f)),o.reordenarLinhas(b,I)}function c(b,p){if(o.versao===5){typeof t.alertaBoxPro=="function"&&t.alertaBoxPro("Info","info-circle","Bloquear Edi\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel no editor do SEI 5.");return}let f=Ne(p,"p")??o.getSelectionParagraph(b);if(!f||n(b))return;let w=f;try{let P=o.getBodyContainer(b)?.ownerDocument,C=P?.getSelection?.()??P?.defaultView?.getSelection?.()??null,I=Ne(C?.focusNode,"p");I&&(w=I)}catch{}o.withEdit(b,()=>{let E=f;for(let P=0;E&&P<5e3;P++){let C=E.getAttribute("contenteditable")==="false";if(E.setAttribute("contenteditable",C?"true":"false"),E===w)break;E=E.nextElementSibling}})}function l(b){b&&o.addContextMenu(b,p=>o.versao===5?[]:Ne(p,"p")&&r(b)?[{label:"Bloquear Edi\xE7\xE3o",action:()=>c(b,p)}]:[])}function m(b){b&&o.addContextMenu(b,p=>Ne(p,"tr")?[{label:"Adicionar Estilo",action:()=>a(b)},{label:"Duplicar Tabela",action:()=>d(b,p)},{label:"Classificar A \u2192 Z",action:()=>i(b,p,"asc")},{label:"Classificar Z \u2192 A",action:()=>i(b,p,"desc")}]:[])}function x(b){let p=b;if(!p||p.__seiProCtxIniciado)return;p.__seiProCtxIniciado=!0,m(p),typeof t.menuCopyStyle=="function"&&t.menuCopyStyle(p),l(p),(typeof t.restrictConfigValue=="function"?!!t.restrictConfigValue("ferramentasia"):!1)&&typeof t.menuPlataformAI=="function"&&t.menuPlataformAI(p),e.checkOpcao("editarimagens")&&typeof t.editImgPro=="function"&&t.editImgPro(p)}function v(){let b=(o.getAllInstances()||[]).filter(p=>p&&!p.readOnly);if(!b.length){let p=o.getInstance();p&&(b=[p])}for(let p of b)x(p)}return{menuBlockEdition:l,tableSorterPro:m,initContextMenuPro:v}}};var lt="copyStylePro",ct="cke_copyformatting_active",Rr=/^(?:#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}(?:\.\d+)?\s*(?:,\s*\d{1,3}(?:\.\d+)?\s*){2,3}\)|[a-z]{3,30})$/i,Gi="rgb(251, 251, 254)";function Wi(e){let o=e.ownerDocument.defaultView?.getComputedStyle?.(e),t=Number.parseFloat(o?.fontSize??""),r=!!e.ownerDocument.documentElement.classList.contains("dark-mode"),n=!!e.closest("sub")||!!e.closest("sup");return{fontSize:Number.isNaN(t)||t===16&&n?!1:t,color:!o?.color||o.color==="rgb(0, 0, 0)"||o.color===Gi&&r?!1:o.color,backgroundColor:!o?.backgroundColor||o.backgroundColor==="rgba(0, 0, 0, 0)"?!1:o.backgroundColor,bold:!!e.closest("strong, b"),underline:!!e.closest("u"),italic:!!e.closest("em, i"),strike:!!e.closest("s, strike, del"),subscript:!!e.closest("sub"),superscript:!!e.closest("sup")}}var Dr={id:"copy-style",globais(e){let o=e.adaptador,t=()=>e.win.sessionStorage,r=()=>{try{return JSON.parse(t().getItem(lt)??"null")}catch{return null}},n=l=>o.getSelectedHtml(l).trim()!==""||o.getSelectedText(l).trim()!=="",a=l=>!!o.getBodyContainer(l)?.classList.contains(ct),s=l=>{for(let m of e.doc.querySelectorAll(".getCopyStyleButtom"))l==="desabilitar"?m.classList.add("cke_button_disabled"):l==="habilitar"?m.classList.remove("cke_button_disabled"):(m.classList.toggle("cke_button_on",l),m.classList.toggle("cke_button_off",!l))};function d(){let l=o.getInstance();l&&o.getBodyContainer(l)?.classList.remove(ct),t().removeItem(lt),s(!1)}function i(l){let m=l??o.getInstance();if(!m)return;if(a(m)){d();return}let x=o.getSelectionElement(m);x&&(t().setItem(lt,JSON.stringify(Wi(x))),o.getBodyContainer(m)?.classList.add(ct),s(!0))}function c(){let l=o.getInstance();if(!l)return;let m=n(l),x=a(l);s(m||x?"habilitar":"desabilitar");let v=r();if(!(v&&m&&x))return;o.withEdit(l,()=>{o.execCommand(l,"removeFormat");for(let[f,w]of[[v.bold,"bold"],[v.underline,"underline"],[v.italic,"italic"],[v.strike,"strike"],[v.subscript,"subscript"],[v.superscript,"superscript"]])f===!0&&o.execCommand(l,w);let p=[];if(typeof v.backgroundColor=="string"&&Rr.test(v.backgroundColor)&&p.push(`background-color: ${v.backgroundColor}`),typeof v.fontSize=="number"&&Number.isFinite(v.fontSize)&&v.fontSize>0&&v.fontSize<400&&p.push(`font-size: ${v.fontSize}px`),typeof v.color=="string"&&Rr.test(v.color)&&p.push(`color: ${v.color}`),p.length){let f=o.getSelectedHtml(l);f!==""&&o.insertHtml(l,`<span style="${p.join("; ")}">${f}</span>`)}}),!!e.win.event?.altKey||d()}return{setCopyStyle(l){let m=o.getInstance(l);m&&i(m)},actionCopyStyle:i,getCopyStyle:r,applyCopyStyle:c,removeCopyStyle:d,menuCopyStyle(l){l&&o.addContextMenu(l,m=>o.versao===5?[]:m?.closest("p")&&n(l)?[{label:"Copiar formata\xE7\xE3o",action:()=>i(l)}]:[])}}}};var Nr=[["processo","N\xFAmero do processo","com link"],["processo_texto","N\xFAmero do processo","sem link"],["autuacao","Data de autua\xE7\xE3o do processo","formato DD/MM/AAAA"],["tipo","Tipo do processo"],["especificacao","Especifica\xE7\xE3o do processo"],["assuntos","Classifica\xE7\xE3o por assuntos do processo","separados por v\xEDrgula"],["assuntos_lista","Classifica\xE7\xE3o por assuntos do processo","em formato de lista"],["interessados","Interessados do processo","separados por v\xEDrgula"],["interessados_lista","Interessados do processo","em formato de lista"],["observacoes","Observa\xE7\xF5es do processo","separadas por v\xEDrgula"],["observacoes_lista","Observa\xE7\xF5es do processo","em formato de lista"],["observacao","Observa\xE7\xE3o da unidade atual"],["acesso","N\xEDvel de acesso do processo"],["acesso_texto","N\xEDvel de acesso do processo","sem \xEDcone"],["documentos","Lista de todos os documentos do processo","separados por v\xEDrgula"],["totaldocumentos","N\xFAmero de documentos do processo"],["documentos_lista","Lista de todos os documentos do processo","em formato de lista"],["hoje","Data de hoje","formato [dia] de [m\xEAs] de [ano]"],["ano","Ano corrente","4 d\xEDgitos [YYYY]"],["qrcode","QR Code do link para acesso ao processo (SEI interno)"]],qr=[["assunto1","Primeiro assunto do processo"],["assunto3","Terceiro assunto do processo"],["interessado1","Primeiro interessado do processo"],["interessado4","Quarto interessado do processo"],["observacao1","Primeira observa\xE7\xE3o do processo"],["observacao2","Segunda observa\xE7\xE3o do processo"],["documento1","Primeiro documento do processo"],["documento5","Quinto documento do processo"],["documento+1","Pr\xF3ximo documento do processo em rela\xE7\xE3o ao atual"],["documento+3","Terceiro documento do processo em rela\xE7\xE3o ao atual"],["documento-1","Primeiro documento do processo anterior ao atual"],["documento-6","Sexto documento do processo anterior ao atual"],["hoje+1","Amanh\xE3","formato [dia] de [m\xEAs] de [ano]"],["hoje-1","Ontem","formato [dia] de [m\xEAs] de [ano]"],["hoje+7","Data daqui a 7 dias","formato [dia] de [m\xEAs] de [ano]"],["hoje-5","Data de 5 dias atr\xE1s","formato [dia] de [m\xEAs] de [ano]"]],Ki=new Set([...Nr,...qr].map(([e])=>e.replace(/[^a-zA-Z_]+/g,""))),Ji={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0"};function Xi(e){return e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,(o,t,r,n)=>t?String.fromCodePoint(Number.parseInt(t,16)):r?String.fromCodePoint(Number(r)):n&&Ji[n.toLowerCase()]||o)}var Zi=/[\u0300-\u036f]/g,Yi=e=>e.normalize("NFD").replace(Zi,""),$r={id:"dados-processo",globais(e){let o=e.adaptador,t=e.win,r=c=>Y(e.doc,c),n=()=>String(t.siglaUnidadeAtual??""),a=()=>{let c=t.dadosProcessoPro?.propProcesso?.txaTagsObservacoes??[];return c.find(l=>l.unidade===n())??c.find(l=>l.unidade==="")};function s(c,l=9e3){if(t.checkProcessoSigiloso?.()){o.getInstance(c),r("N\xE3o dispon\xEDvel para processos sigilosos");return}if(l<=0)return;let m=t.dadosProcessoPro;if(m?.propProcesso!==void 0&&m.listDocumentos!==void 0&&(t.arrayDadosEditor?.().length??0)>0){d(c);return}setTimeout(()=>{if(t.dadosProcessoPro?.propProcesso===void 0){let x=t.getDadosProcessoSession?.();x&&(t.dadosProcessoPro=x)}s(c,l-100)},500)}function d(c){if(c===void 0||t.checkProcessoSigiloso?.())return;let l=o.getInstance(c);if(!l)return;try{t.setParamEditor?.(c)}catch{}let m=t.arrayDadosEditor?.()??[],x=g("select",{id:"listDados"},...m.map(([M,L])=>g("option",{value:String(L??"")},Xi(String(M??""))||"Selecione um dado\u2026"))),v=j("Dado do processo",{para:"listDados",dica:"O valor escolhido entra no documento, no ponto do cursor."},x),p=o.findInBody(l,"p").map(M=>M.textContent??"").join(" "),f=t.getHashTagsPro?.(p).length??0,w=g("div",{id:"tabReplaceTag_result",class:"spro-nota"});w.append(g("label",{},`${f} ${f===1?"campo din\xE2mico detectado":"campos din\xE2micos detectados"} no documento.`));let E=g("button",{type:"button",class:"spro-botao",onclick:()=>t.replaceDadosEditor?.(E)},"Substituir campos din\xE2micos"),P=re(ce("Troca as #hashtags j\xE1 digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),g("div",{},E),w),C=g("input",{type:"text",id:"dinNome",placeholder:"ex.: gestor ou prazo_resposta",autocomplete:"off",spellcheck:"false"}),I=g("input",{type:"text",id:"dinValor",placeholder:"Texto que substitui o campo",autocomplete:"off"}),N=g("div",{id:"tabNewDynamicField_alert",class:"spro-nota",hidden:""}),B=g("div",{id:"tabNewDynamicField_result",class:"spro-lista-campos","data-vazio":"Nenhum campo personalizado nesta unidade ainda"}),O=M=>{N.replaceChildren(g("label",{},M)),N.removeAttribute("hidden")},q=(M,L)=>{let D=g("div",{class:"spro-linha-campo","data-tag":M,"data-valor":L});return D.append(g("b",{class:"spro-hash"},`#${M}`),g("span",{class:"spro-linha-valor"},L),g("div",{class:"spro-linha-acoes"},g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Editar","aria-label":`Editar #${M}`,onclick:()=>V(D)},he("lapis",15)),g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Remover","aria-label":`Remover #${M}`,onclick:()=>G(D)},he("lixeira",15)))),D};for(let M of a()?.tags??[])B.append(q(M.name,M.value));function z(){for(let Q of[...x.querySelectorAll("option")])(Q.textContent??"").trim().startsWith("Personalizado")&&Q.remove();let M=[...B.querySelectorAll(".spro-linha-campo")].map(Q=>({name:Q.getAttribute("data-tag")??"",value:Q.getAttribute("data-valor")??""})),L="";for(let{name:Q,value:X}of M){let oe=t.textoParaHtmlPro?t.textoParaHtmlPro(X):X;x.append(g("option",{value:oe},`Personalizado (${n()}) #${Q}: ${X}`)),L+=`#${Q}: ${X}
`}let D=t.dadosProcessoPro?.propProcesso;for(let Q of D?.txaTagsObservacoes??[])Q.unidade===n()&&(Q.tags=M);let H=D?.txaObservacoes?.find(Q=>Q.unidade===n())?.observacao;t.updateDadosProcesso?.("txaObservacoes",H!=null?L+H:L)}function G(M){M.remove(),z(),O("Campo din\xE2mico exclu\xEDdo com sucesso.")}function V(M){C.value=M.getAttribute("data-tag")??"",I.value=M.getAttribute("data-valor")??"",I.focus()}function W(){N.setAttribute("hidden","");let M=X=>t.removeAcentos?t.removeAcentos(X):Yi(X),L=C.value.trim(),D=L===""?"":M(L.split(":")[0]?.replace("#","")??"").replace(/ /g,"").toLowerCase().trim(),H=I.value.trim();if(D===""||H===""){O("Informe o nome e o valor do campo.");return}if(Ki.has(D)){O("Esse nome \xE9 reservado para uso interno (veja a aba Lista de campos). Escolha outro.");return}let Q=[...B.querySelectorAll(".spro-linha-campo")].find(X=>X.getAttribute("data-tag")===D);Q?Q.replaceWith(q(D,H)):B.prepend(q(D,H)),C.value="",I.value="",z(),O("Campo din\xE2mico salvo com sucesso.")}let k=g("button",{type:"button",id:"buttonNewDynamicField",class:"spro-botao",onclick:W},"Salvar campo"),y=re(ce("Crie campos pr\xF3prios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observa\xE7\xF5es da unidade."),j("Nome do campo",{para:"dinNome",dica:"Sem acentos nem espa\xE7os."},Zo(C,"#")),j("Valor do campo",{para:"dinValor"},I),g("div",{},k),N,j("Campos salvos",{},B)),u=(M,L)=>j(M,{},g("div",{class:"spro-lista-campos spro-referencia"},...L.map(([D,H,Q])=>g("div",{class:"spro-linha-campo"},g("b",{class:"spro-hash"},`#${D}`),g("span",{class:"spro-linha-valor"},H,Q?g("em",{},` (${Q})`):null))))),h=re(u("Campos dispon\xEDveis",Nr),u("Campos avan\xE7ados (posi\xE7\xE3o ou data relativa)",qr)),A=null,T=Ce("dados",[["inserir","Inserir dados"],["substituir","Substituir campos"],["personalizados","Personalizados"],["lista","Lista de campos"]],{inserir:v,substituir:P,personalizados:y,lista:h},M=>{A&&(M==="inserir"?A.removeAttribute("hidden"):A.setAttribute("hidden",""))}),S=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let M=x.value;if(!M){r("Escolha o dado a inserir.");return}i(M,l),_.fechar()}},"Inserir");A=g("div",{class:"spro-dialogo-rodape"},S);let _=te(e.doc,{titulo:"Dados do processo",largura:700,conteudo:g("div",{class:"spro-form"},T.barra,g("div",{},...T.paineis),A)});T.selecionar("inserir"),x.focus({preventScroll:!0})}function i(c,l){let m=l??o.getInstance();if(!m)return;let x=t.htmlLinksProtocoloEditorPro?t.htmlLinksProtocoloEditorPro(c,m):c;o.withEdit(m,()=>o.insertHtml(m,x))}return{getDadosEditor:s,getDialogDadosEditor:d,insertDadosEditor:i}}};var es=[["Afrikaans",["af-ZA"]],["Bahasa Indonesia",["id-ID"]],["Bahasa Melayu",["ms-MY"]],["Catal\xE0",["ca-ES"]],["\u010Ce\u0161tina",["cs-CZ"]],["Deutsch",["de-DE"]],["English",["en-AU","Australia"],["en-CA","Canada"],["en-IN","India"],["en-NZ","New Zealand"],["en-ZA","South Africa"],["en-GB","United Kingdom"],["en-US","United States"]],["Espa\xF1ol",["es-AR","Argentina"],["es-BO","Bolivia"],["es-CL","Chile"],["es-CO","Colombia"],["es-CR","Costa Rica"],["es-EC","Ecuador"],["es-SV","El Salvador"],["es-ES","Espa\xF1a"],["es-US","Estados Unidos"],["es-GT","Guatemala"],["es-HN","Honduras"],["es-MX","M\xE9xico"],["es-NI","Nicaragua"],["es-PA","Panam\xE1"],["es-PY","Paraguay"],["es-PE","Per\xFA"],["es-PR","Puerto Rico"],["es-DO","Rep\xFAblica Dominicana"],["es-UY","Uruguay"],["es-VE","Venezuela"]],["Euskara",["eu-ES"]],["Fran\xE7ais",["fr-FR"]],["Galego",["gl-ES"]],["Hrvatski",["hr_HR"]],["IsiZulu",["zu-ZA"]],["\xCDslenska",["is-IS"]],["Italiano",["it-IT","Italia"],["it-CH","Svizzera"]],["Magyar",["hu-HU"]],["Nederlands",["nl-NL"]],["Norsk bokm\xE5l",["nb-NO"]],["Polski",["pl-PL"]],["Portugu\xEAs",["pt-BR","Brasil"],["pt-PT","Portugal"]],["Rom\xE2n\u0103",["ro-RO"]],["Sloven\u010Dina",["sk-SK"]],["Suomi",["fi-FI"]],["Svenska",["sv-SE"]],["T\xFCrk\xE7e",["tr-TR"]],["\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",["bg-BG"]],["P\u0443\u0441\u0441\u043A\u0438\u0439",["ru-RU"]],["\u0421\u0440\u043F\u0441\u043A\u0438",["sr-RS"]],["\uD55C\uAD6D\uC5B4",["ko-KR"]],["\u4E2D\u6587",["cmn-Hans-CN","\u666E\u901A\u8BDD (\u4E2D\u56FD\u5927\u9646)"],["cmn-Hans-HK","\u666E\u901A\u8BDD (\u9999\u6E2F)"],["cmn-Hant-TW","\u4E2D\u6587 (\u53F0\u7063)"],["yue-Hant-HK","\u7CB5\u8A9E (\u9999\u6E2F)"]],["\u65E5\u672C\u8A9E",["ja-JP"]],["Lingua lat\u012Bna",["la"]]],os=[[" abre par\xEAnteses ","("],[" fecha par\xEAnteses ",")"],[" abre colchete ","["],[" fecha colchete ","]"],[" abre aspas ",'"'],[" fecha aspas ",'"'],[" espa\xE7o "," "],[" aspas ",'"'],[" travess\xE3o "," \u2013 "],[" tra\xE7o ","- "],[" ponto e v\xEDrgula ","; "],[" dois pontos ",": "],[" 2 pontos ",": "],[" ponto ",". "],[" v\xEDrgula ",", "]];function Or(e){for(let[r,n]of os)e.includes(r)&&(e=e.replace(r,n));let o=Array.from(e.trim())[0];return(o===","||o===";"||o===":"||o==="-"||o==="."?"":" ")+e.trim()}var ts=["nova linha","ponto final","novo par\xE1grafo"],dt=class{constructor(o,t,r,n,a){this._langs=o;this.amb=r;this.A=n;this.editor=a;this.iniciarServico(),t!==void 0&&this.setDialectByCulture(t)}_currentCulture={val:"pt-BR",langVal:19};_recognizing=!1;_recognition=null;_start_timestamp=0;isUnlockedService(){return"webkitSpeechRecognition"in this.amb.win||"SpeechRecognition"in this.amb.win}iniciarServico(){if(!this.isUnlockedService())return;let o=this.amb.win,t=o.webkitSpeechRecognition??o.SpeechRecognition;if(!t)return;let r=new t;r.continuous=!0,r.interimResults=!1,r.onstart=()=>this.onStart(),r.onerror=()=>this.onError(),r.onend=()=>this.onEnd(),r.onresult=n=>this.onResult(n),r.onspeechstart=()=>{},r.onspeechend=()=>this.updateIcons(),this._recognition=r}updateIcons(){let{doc:o,base:t}=this.amb,r=this._recognizing,n=r?`url('${t}icons/editor/webspeech-enable.gif')`:`url('${t}icons/editor/webspeech.png')`;for(let a of o.querySelectorAll(".cke_button__ditado_icon"))a.style.setProperty("background",n);for(let a of o.querySelectorAll(".getDitadoButton"))a.classList.add(r?"cke_button_on":"cke_button_off"),a.classList.remove(r?"cke_button_off":"cke_button_on")}onStart(){this._recognizing=!0,this.updateIcons()}onError(){this.updateIcons()}onEnd(){this._recognizing=!1,this.updateIcons()}ed(){return this.editor??=this.A.getInstance(),this.editor}onResult(o){let t=this.ed();if(typeof o.results>"u"){this._recognizing=!1,this._recognition&&(this._recognition.onend=null,this._recognition.stop()),this.updateIcons();return}if(t)for(let r=o.resultIndex;r<o.results.length;++r){let n=o.results[r];n?.isFinal&&this.inserirTranscricao(t,` ${n[0]?.transcript??""} `)}}escrever(o,t){this.A.insertText(o,t)}comando(o,t){if(this.A.somenteLeitura(o)){this.A.recusarEscrita();return}this.A.execCommand(o,t)}inserirTranscricao(o,t){let r=ts.filter(a=>t.includes(` ${a} `));if(r.length){let a=r[r.length-1],s=t.trim().split(a).filter(d=>d);if(!s.length){this.comando(o,"enter");return}s.forEach((d,i)=>{if(d.trim()==="")return;let c=i<s.length-1?".":"";this.escrever(o,Or(d)+c),c!==""&&this.comando(o,"enter")});return}let n=t.trim().toLocaleLowerCase();n==="desfazer"?this.comando(o,"undo"):n==="refazer"?this.comando(o,"redo"):this.escrever(o,Or(t))}toogleSpeech(){if(!this._recognition){this.amb.avisarIndisponivel();return}if(this._recognizing)this._recognition.stop();else{this._recognition.lang=this._currentCulture.val;try{this._recognition.start()}catch{}this._start_timestamp=Date.now()}}setDialectByCulture(o){for(let t=0;t<this._langs.length;t++){let r=this._langs[t];for(let n=1;n<r.length;n++){let a=r[n][0];if(a.toLowerCase()===o.toLowerCase())return this._currentCulture={val:a,langVal:t},this._currentCulture}}return this._currentCulture}setDialectByLanguage(o){let t=this._langs[o]?.[1]?.[0];t&&this.setDialectByCulture(t)}getLanguages(){return this._langs.map((o,t)=>[o[0],t])}getCultures(o=this._currentCulture.langVal){let t=this._langs[o];return t?t.slice(1).map(r=>[r[0]]):[]}nomeDaCultura(o,t){return this._langs[o]?.slice(1).find(a=>a[0]===t)?.[1]??""}},Hr={id:"ditado",globais(e){let o=e.adaptador,t=e.win,r={win:e.win,doc:e.doc,base:e.base,avisarIndisponivel(){let d="Seu navegador n\xE3o suporta reconhecimento de voz (webkitSpeechRecognition).";typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Ditado indispon\xEDvel","exclamation-triangle",d):Y(e.doc,d)}};function n(d){if(!d)return null;let i=d;if(i.ckWebSpeech===void 0||i.ckWebSpeech===null){i.ckWebSpeech=new dt(es,"pt-BR",r,o,d);try{o.addContextMenu(d,()=>o.versao===5?[]:e.checkOpcao("ditado")?[{label:"Ditado",action:()=>i.ckWebSpeech?.toogleSpeech()}]:[])}catch{}try{let c=o.getBodyContainer(d);c&&!c.__seiProDitadoKey&&(c.__seiProDitadoKey=!0,c.addEventListener("keydown",l=>{let m=l;m.ctrlKey&&m.shiftKey&&(m.code==="Space"||m.key===" "||m.keyCode===32)&&(m.preventDefault(),i.ckWebSpeech?.toogleSpeech())}))}catch{}}return i.ckWebSpeech??null}function a(d){let i=d._currentCulture,c=b=>{for(;b.firstChild;)b.removeChild(b.firstChild)},l=g("select",{id:"wslanguages"},...d.getLanguages().map(([b,p])=>g("option",{value:String(p),selected:p===i.langVal},b))),m=g("select",{id:"wscultures"}),x=(b,p)=>{c(m);for(let[f]of d.getCultures(b)){let w=d.nomeDaCultura(b,f);m.append(g("option",{value:f,selected:f===p},w?`${f} \u2013 ${w}`:f))}};x(i.langVal,i.val),l.addEventListener("change",()=>{let b=Number.parseInt(l.value,10);Number.isNaN(b)||x(b,d.getCultures(b)[0]?.[0]??"")});let v=te(e.doc,{titulo:"Configura\xE7\xF5es do Ditado",largura:460,conteudo:re(le("duas",j("Idioma",{para:"wslanguages"},l),j("Cultura",{para:"wscultures"},m)),ce("Atalho: ",g("strong",{},"Ctrl + Shift + Espa\xE7o")," liga/desliga o ditado."),ce("Comandos de voz: \u201Cnova linha\u201D, \u201Cnovo par\xE1grafo\u201D e \u201Cponto final\u201D quebram a linha; \u201Cv\xEDrgula\u201D, \u201Cponto\u201D, \u201Cdois pontos\u201D, \u201Cponto e v\xEDrgula\u201D, \u201Cabre/fecha par\xEAnteses\u201D e \u201Cabre/fecha aspas\u201D inserem a pontua\xE7\xE3o; \u201Cdesfazer\u201D e \u201Crefazer\u201D voltam e refazem."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",id:"dialogDitadoOk",class:"spro-botao primario",onclick:()=>{let b=m.value;b&&d.setDialectByCulture(b),v.fechar()}},"OK")))})}function s(){}return{instanceDitadoPro(d){n(d||o.getInstance())},getBoxDitado(d){let i=[...e.doc.querySelectorAll(".getDitadoButton")],c=i.some(m=>m.classList.contains("cke_button_off"));for(let m of i)m.classList.add(c?"cke_button_on":"cke_button_off"),m.classList.remove(c?"cke_button_off":"cke_button_on");let l=o.getInstance(d);l&&n(l)?.toogleSpeech()},getBoxCtrDitado(d){if(typeof t.setParamEditor=="function")try{t.setParamEditor(d)}catch{}let i=o.getInstance(d);if(!i)return;let c=n(i);c&&a(c)},getDialogDitado(){e.checkOpcao("revisaotexto")&&void 0},initDitadoPro:s}}};var Ur=40,rs=2,Br=60,ut=30,ns=1e4;function po(e){let o=String(e??"");try{o=o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{}return o.toLowerCase()}function pt(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var as=/[\s\u00a0([{"'\u201c\u2018\u00ab]/;function zr(e,o=["#","@"]){let t=String(e??""),r=null;for(let n of o){let a=t.lastIndexOf(n);if(a<0||a>0&&!as.test(t.charAt(a-1)))continue;let s=t.slice(a+1);/[\r\n]/.test(s)||/^[\s\u00a0]/.test(s)||s.length>Ur||(!r||a>r.inicio)&&(r={marcador:n,consulta:s.replace(/\u00a0/g," "),inicio:a})}return r}function Fr(e){return typeof e=="string"&&!/^[\s\u00a0]/.test(e)&&!/[\r\n]/.test(e)&&e.length<=Ur}var jr=new WeakMap;function Qr(e,o={}){let t=jr.get(e);if(t)return t;let r=is(e,o);return jr.set(e,r),r}function is(e,o){let t=e.adaptador,r=e.doc,n=e.win,a=o.tempoLimiteUnidadesMs??ns,s=()=>{try{return!!e.verifyOpcao("escrivainterativa")}catch{return!1}},d=S=>Ee(r,String(S??"")).map(_=>_.textContent??"").join("").replace(/\s+/g," ").trim();function i(){let S=[],_=(M,L,D)=>{if(!M||!L)return;let H=d(M);H&&S.push({rotulo:H,html:String(L),tipo:D,chave:po(H)})};try{if(typeof n.arrayDadosEditor=="function")for(let M of n.arrayDadosEditor()??[])M&&_(M[0],M[1],"dado")}catch(M){console.warn("[SEIPro] escrita interativa: dados do processo",M?.message)}try{let M=n.dadosProcessoPro?.listDocumentos??[],L=typeof n.getCitacaoDoc=="function"?n.getCitacaoDoc():"",D=typeof n.getConfigValue=="function"&&n.getConfigValue("citacaodoc")==="citacaodoc_4",H=Q=>typeof n.textoParaHtmlPro=="function"?n.textoParaHtmlPro(String(Q??"")):pt(Q);for(let Q of M){if(!Q?.documento)continue;let X=(Q.nr_sei??"")!=="",oe=X?Q.nr_sei:Q.documento,ie=X?`${Q.documento} (${Q.nr_sei})`:Q.documento,Z=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${H(Q.id_protocolo)}" style="text-indent:0;">${H(oe)}</a></span>`,me=X||D?`${H(String(Q.documento).trim())}&nbsp;(${L}${Z})`:Z;_(H(ie),me,"documento")}}catch(M){console.warn("[SEIPro] escrita interativa: documentos",M?.message)}return S}let c={marcador:"#",buscar(S){let _=po(S),M=i(),L=_?M.filter(D=>D.chave.indexOf(_)!==-1):M;return _&&L.sort((D,H)=>(D.chave.indexOf(_)===0?0:1)-(H.chave.indexOf(_)===0?0:1)),L.slice(0,Br).map((D,H)=>({id:`#seipro${H}`,text:D.rotulo,seiPro:"campo",tipo:D.tipo,rotulo:D.rotulo,html:D.html}))}},l={},m=!1;function x(S){let _=po(S),M=l[_];return M?Promise.resolve(M):new Promise(L=>{if(typeof n.getInteressadosProcesso!="function")return L([]);let D=!1,H=Q=>{D||(D=!0,L(Array.isArray(Q)?Q:[]))};setTimeout(()=>H([]),a);try{n.getInteressadosProcesso(S,H)}catch{H([])}}).then(L=>(L.length&&(l[_]=L),L))}let b={"#":c,"@":{marcador:"@",buscar(S){if(S===""&&n.linkPesquisaInteressado===void 0&&!m&&typeof n.getInteressadosProcesso=="function"){m=!0;try{n.getInteressadosProcesso("",()=>{})}catch{}}if(!Fr(S)||S.length<rs||S.indexOf("@")!==-1)return Promise.resolve([]);let _=po(S);return x(S).then(M=>{let L=M.filter(D=>D?.id&&D.descricao).map(D=>{let H=String(D.descricao),Q=H.indexOf(" - "),X=Q>0?H.slice(0,Q):H,oe=Q>0?H.slice(Q+3):"",ie=po(X),Z=ie===_?0:ie.indexOf(_)===0?1:ie.indexOf(_)!==-1?2:3;return{id:`@seipro${D.id}`,text:H,seiPro:"unidade",rank:Z,idUnidade:String(D.id),sigla:X,nome:oe,rotulo:H,html:`<span class="ancoraSei interessadoSeiPro" data-id="${pt(D.id)}" style="text-indent:0px;">${pt(H)}</span>`}});return L.sort((D,H)=>(D.rank??0)-(H.rank??0)||(D.sigla?.length??0)-(H.sigla?.length??0)),L.slice(0,ut)})}}};function p(S,_){let M=b[S];if(!M||!s()||!Fr(_))return Promise.resolve([]);try{return Promise.resolve(M.buscar(_))}catch{return Promise.resolve([])}}function f(S){let _=r.createElement("span");_.className=`seipro-escrita-item seipro-escrita-${S.seiPro}`;let M=r.createElement("i");M.className=`fas ${S.seiPro==="unidade"?"fa-building":S.tipo==="documento"?"fa-file-alt":"fa-hashtag"}`,_.appendChild(M);let L=r.createElement("span");if(L.className="seipro-escrita-texto",S.seiPro==="unidade"){let D=r.createElement("b");D.textContent=S.sigla??"",L.appendChild(D),S.nome&&L.appendChild(r.createTextNode(` \u2014 ${S.nome}`))}else L.textContent=S.rotulo;return L.title=S.rotulo,_.appendChild(L),_}function w(){if(r.getElementById("seipro-escrita-css"))return;let S=r.createElement("style");S.id="seipro-escrita-css",S.textContent=[".seipro-escrita-item { display: flex !important; align-items: baseline; gap: 7px; max-width: 520px; width: 100%; text-align: left; cursor: pointer; }",".seipro-escrita-item i { width: 14px; flex: none; text-align: center; opacity: .6; font-size: 11px; }",'.seipro-escrita-item i.fas { font-family: "Font Awesome 5 Pro" !important; font-weight: 900 !important; font-style: normal !important; }',".seipro-escrita-texto { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }",".ck.ck-mentions .seipro-escrita-item { padding: 6px 10px; box-sizing: border-box; }",".seipro-escrita-lista { position: fixed; z-index: 99999; min-width: 260px; max-width: 540px; max-height: 300px; overflow-y: auto; margin: 0; padding: 4px 0; list-style: none; background: #fff; border: 1px solid #c4c4c4; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.18); font: 13px/1.4 Arial, sans-serif; color: #333; }",".seipro-escrita-lista li { padding: 5px 10px; }",".seipro-escrita-lista li.ativo { background: #3875d7; color: #fff; }",".seipro-escrita-lista li.vazio { color: #888; font-style: italic; cursor: default; }","html.dark-mode .seipro-escrita-lista { background: #3d3d3d; border-color: #555; color: #fbfbfe; }"].join(`
`),(r.head||r.documentElement).appendChild(S)}function E(S){let _=S;if(!_?.plugins?.has?.("MentionUI"))return!1;let M=_.plugins.get("MentionUI");if(M._seiProEscrita)return!0;if(!M._mentionsConfigurations||typeof M._setupTextWatcher!="function"||!M._mentionsView)return console.warn("[SEIPro] escrita interativa: MentionUI sem a API esperada"),!1;w();let L=H=>Q=>Q?.seiPro?f(Q):typeof H=="function"?H(Q):Q.id,D=M._mentionsConfigurations.get("@");if(D){let H=D.feedCallback;D.feedCallback=Q=>{let X;try{X=H?H(Q):[]}catch{X=[]}return Promise.resolve(X).then(oe=>{let ie=Array.isArray(oe)?oe:[];return p("@",Q).then(Z=>ie.concat(Z))})},D.itemRenderer=L(D.itemRenderer),D.dropdownLimit=Math.max(D.dropdownLimit||_.config?.get?.("mention.dropdownLimit")||10,ut+10)}else M._mentionsConfigurations.set("@",{marker:"@",feedCallback:H=>p("@",H),itemRenderer:L(null),dropdownLimit:ut});return M._mentionsConfigurations.set("#",{marker:"#",feedCallback:H=>p("#",H),itemRenderer:L(null),dropdownLimit:Br}),M._setupTextWatcher([{marker:"@",minimumCharacters:0},{marker:"#",minimumCharacters:0}]),M._mentionsView.on("execute",(H,Q)=>{let X=Q?.item;if(!X?.seiPro)return;H.stop();let oe=_.model,ie=oe.markers.get("mention");if(!ie)return;let Z=oe.createRange(oe.createPositionAt(ie.getStart()),oe.createPositionAt(oe.document.selection.focus));M._hideUIAndRemoveMarker();let me=typeof n.htmlLinksProtocoloEditorPro=="function"?n.htmlLinksProtocoloEditorPro(X.html,_):X.html;try{oe.change(ue=>{let ae=_.data.toModel(_.data.processor.toView(me),"$block"),R=oe.insertContent(ae,Z),$=oe.insertContent(ue.createText(" "),R.end);ue.setSelection($.end)})}catch(ue){console.warn("[SEIPro] escrita interativa: falha ao inserir",ue?.message)}_.editing.view.focus()},{priority:"highest"}),M._seiProEscrita=!0,!0}let P={lista:null,itens:[],indice:0,gatilho:null,editor:null,seq:0,scrollJanelaLigado:!1},C=()=>e.win.CKEDITOR;function I(S){let M=S.getSelection()?.getRanges()[0];if(!M?.collapsed)return null;M=M.clone();let L=M.startPath(),D=L.block||L.blockLimit;return D?(M.setStartAt(D,C().POSITION_AFTER_START),M.cloneContents().$.textContent):null}function N(){P.lista&&(P.lista.remove(),P.lista=null),P.itens=[],P.indice=0,P.gatilho=null,P.seq++}function B(S){try{let _=S.window.$,M=_.getSelection();if(!M?.rangeCount)return null;let L=M.getRangeAt(0).cloneRange(),D=L.getClientRects(),H=D.length?D[D.length-1]:null;(!H||!H.width&&!H.height)&&L.startContainer.nodeType===3&&L.startOffset>0&&(L.setStart(L.startContainer,L.startOffset-1),D=L.getClientRects(),H=D.length?D[D.length-1]:null),H||(H=L.startContainer.nodeType===1?L.startContainer.getBoundingClientRect():L.startContainer.parentNode.getBoundingClientRect());let Q=_.frameElement?_.frameElement.getBoundingClientRect():{left:0,top:0};return{left:Q.left+H.right,top:Q.top+H.top,bottom:Q.top+H.bottom}}catch{return null}}function O(S){if(!P.lista||!P.itens.length)return;let _=P.itens.length;P.indice=(S+_)%_;let M=P.lista.querySelectorAll("li[data-i]");Array.prototype.forEach.call(M,D=>D.classList.toggle("ativo",Number(D.getAttribute("data-i"))===P.indice));let L=M[P.indice];L?.scrollIntoView&&L.scrollIntoView({block:"nearest"})}let q=S=>S.target?.closest?.("li[data-i]")??null;function z(S,_){if(w(),!P.lista){let Z=r.createElement("ul");Z.className="seipro-escrita-lista",Z.addEventListener("mousedown",me=>{me.preventDefault();let ue=q(me);ue&&V(Number(ue.getAttribute("data-i")))}),Z.addEventListener("mouseover",me=>{let ue=q(me);ue&&O(Number(ue.getAttribute("data-i")))}),r.body.appendChild(Z),P.lista=Z}let M=P.lista;for(;M.firstChild;)M.removeChild(M.firstChild);if(P.itens=_,P.indice=0,!_.length){let Z=r.createElement("li");Z.className="vazio",Z.textContent="Nenhum resultado encontrado",M.appendChild(Z)}_.forEach((Z,me)=>{let ue=r.createElement("li");ue.setAttribute("data-i",String(me)),ue.appendChild(f(Z)),M.appendChild(ue)}),O(0);let L=B(S);if(!L){N();return}let D=M.offsetHeight||0,H=M.offsetWidth||0,Q=e.win.innerHeight||Number.POSITIVE_INFINITY,X=e.win.innerWidth||Number.POSITIVE_INFINITY,oe=L.bottom+4+D>Q&&L.top-4-D>0?L.top-4-D:L.bottom+4,ie=Math.max(4,Math.min(L.left,X-H-8));M.style.top=`${oe}px`,M.style.left=`${ie}px`}function G(S,_){let M=S.window.$,L=M.getSelection();if(!L?.rangeCount)return!1;let D=L.getRangeAt(0),H=D.startContainer,Q=D.startOffset;if(H.nodeType!==3){let ae=H,R=Q>0?ae.childNodes[Q-1]??null:null;for(;R&&R.nodeType!==3&&R.lastChild;)R=R.lastChild;if(R?.nodeType!==3)return!1;H=R,Q=H.data.length}let X=H.parentNode;for(;X&&X.nodeType===1&&!/^(P|DIV|LI|TD|TH|H[1-6]|BODY|BLOCKQUOTE)$/.test(X.nodeName);)X=X.parentNode;let oe=M.document.createTreeWalker(X||M.document.body,4,null);oe.currentNode=H;let ie=_;for(;ie>Q;){ie-=Q;let ae=oe.previousNode();if(!ae)return!1;H=ae,Q=ae.data.length}let Z=M.document.createRange();Z.setStart(H,Q-ie),Z.setEnd(D.endContainer,D.endOffset);let me=S.createRange(),ue=C().dom.node;return me.setStart(new ue(Z.startContainer),Z.startOffset),me.setEnd(new ue(Z.endContainer),Z.endOffset),me.select(),!0}function V(S){let _=P.itens[S],M=P.gatilho,L=P.editor;N(),!(!_||!M||!L)&&t.withEdit(L,()=>{G(L,1+M.consulta.length)&&t.insertHtml(L,`${_.html}&nbsp;`)})}function W(S){if(!(!S||S._seiProEscrita)){S._seiProEscrita=!0,S.on("blur",()=>N()),S.on("destroy",()=>N());try{S.window.$.addEventListener("scroll",N,!0)}catch{}P.scrollJanelaLigado||(P.scrollJanelaLigado=!0,e.win.addEventListener("scroll",()=>{P.lista&&N()},!0))}}function k(S,_){let M=S;return!P.lista||P.editor!==M?!1:_===40?(O(P.indice+1),!0):_===38?(O(P.indice-1),!0):_===27?(N(),!0):_===13||_===9?P.itens.length?(V(P.indice),!0):(N(),!1):!1}let y=S=>{try{return!!S.readOnly}catch{return!1}};function u(S){let _=S;if(!_||!s()||y(_)){N();return}W(_);let M;try{M=I(_)}catch{M=null}let L=M?zr(M):null;if(!L){N();return}if(P.gatilho&&P.editor===_&&P.gatilho.marcador===L.marcador&&P.gatilho.consulta===L.consulta&&P.gatilho.inicio===L.inicio)return;let D=++P.seq;p(L.marcador,L.consulta).then(H=>{if(D===P.seq){if(!H.length&&(L.marcador==="@"||!L.consulta)){N();return}P.gatilho=L,P.editor=_,z(_,H),P.seq=D}})}let h={detectarGatilho:zr,buscar:p,provedores:b,instalarCK5:E,ck4Tecla:k,ck4AoDigitar:u,ck4Fechar:N},A=!1;return{api:h,iniciar:()=>{A||(A=!0,t.waitReady(3e4).then(()=>{if(t.versao!==5)return;let S=t.getInstance();E(S)||console.warn("[SEIPro] escrita interativa: CK5 sem plugin Mention")}).catch(()=>{}))}}}var Vr={id:"escrita-interativa",globais:e=>({SeiProEscritaInterativa:Qr(e).api}),iniciar:e=>Qr(e).iniciar()};var mt="spro_editor_folha",Gr="seipro-folha-editor",To="data-spro-folha-editor";function ss(e){return`html:root, html:root body, html:root body.cke_editable.cke_editable.cke_editable, html:root body[contenteditable] { background-color: ${e} !important; background-image: none !important; }
`}function ls(e){let o=`html[${To}]`,t=`[${To}]`,r=e?"#141619":"#f3f4f7",n=e?"#2a2d33":"#e3e6ee",a=e?"#202123":"#ffffff",s="rgba(20, 25, 50, .13)",d=`14px 0 24px -14px ${s}, -14px 0 24px -14px ${s}`,i=`0 14px 24px -14px ${s}`,c=`${o} .cke_contents[data-spro-folha]`;return`${o} #divEditores, ${o} .cke_inner, ${o} .cke { background-color: ${r} !important; }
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
`}function Wr(e,o){if(!e.head||(e.querySelector(`style[data-style="${Gr}"]`)?.remove(),!o))return;let t=e.createElement("style");t.setAttribute("data-style",Gr),t.textContent=o,e.head.append(t)}function Kr(e,o,t="#ffffff"){if(!e?.style)return;let r=e.getAttribute("data-spro-folha-bg");if(o)r===null&&e.setAttribute("data-spro-folha-bg",`${e.style.getPropertyValue("background-color")}|${e.style.getPropertyPriority("background-color")}`),e.style.setProperty("background-color",t,"important");else if(r!==null){let[n,a]=r.split("|");e.removeAttribute("data-spro-folha-bg"),e.style.removeProperty("background-color"),n&&e.style.setProperty("background-color",n,a||"")}}var Jr={id:"folha-papel",globais(e){let o=e.doc,t=()=>!!e.win.localStorage?.getItem(mt),r=()=>!!e.win.localStorage?.getItem("darkModePro")||o.documentElement.getAttribute("data-spro-tema")==="escuro",n=!1;function a(i){for(let c of o.querySelectorAll("iframe.cke_wysiwyg_frame")){let l=c.contentDocument;if(!l?.head)continue;let m=r()?"#202123":"#ffffff";Wr(l,i?ss(m):null),Kr(l.documentElement,i,m),Kr(l.body,i,m)}}function s(i){let c=[...o.querySelectorAll(".cke_contents")];c.forEach((l,m)=>{if(!i){l.removeAttribute("data-spro-folha");return}let x=[m===0?"primeira":"",m===c.length-1?"ultima":""].filter(Boolean);l.setAttribute("data-spro-folha",x.join(" ")||"meio")})}function d(i){Wr(o,i?ls(r()):null),a(i),s(i),i?o.documentElement.setAttribute(To,""):o.documentElement.removeAttribute(To);for(let c of o.querySelectorAll(".getPaperViewButtom"))c.classList.toggle("cke_button_on",i),c.classList.toggle("cke_button_off",!i),c.setAttribute("aria-pressed",i?"true":"false")}return{aplicarFolhaEditorPro:d,getPaperViewButtom(i){let c=!t();c?e.win.localStorage.setItem(mt,"1"):e.win.localStorage.removeItem(mt),d(c)},initFolhaEditorPro(){let i=e.win.CKEDITOR;if(typeof i?.on=="function"&&!n){n=!0;let c=l=>l.on("contentDom",()=>t()&&a(!0));for(let l of Object.values(i.instances??{}))c(l);i.on("instanceReady",l=>c(l.editor))}d(t())}}}};function cs(e){if(!e)return 16;let o=Number.parseFloat(e.ownerDocument.defaultView?.getComputedStyle?.(e)?.fontSize??"");return Number.isNaN(o)?16:o}var Xr={id:"font-size",globais:e=>({changeFontSize(o,t){let r=e.adaptador.getInstance(o);if(!r)return;let n=e.adaptador.getSelectedHtml(r);if(!n||n.trim()===""){Y(e.doc,"Selecione um texto para alterar o tamanho da fonte");return}let a=cs(e.adaptador.getSelectionElement(r)),s=t==="up"?a+2:a-2;s>7&&s<70&&e.adaptador.withEdit(r,()=>{e.adaptador.versao===4?e.adaptador.applyStyle(r,{element:"span",attributes:{style:`font-size: ${s}px`}}):e.adaptador.insertHtml(r,`<span style="font-size: ${s}px">${n}</span>`)})}})};var Mo=/^(p|span|a|div|section|font|strong|b|em|i|u|s|strike|sub|sup|br|hr|img|style|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|ul|ol|li|dl|dt|dd|blockquote|pre|code|h1|h2|h3|h4|h5|h6)$/,ds=[{name:Mo,attributes:!0},{name:Mo,classes:!0},{name:Mo,styles:!0}],mo=e=>e.split("").join("[\\t\\n\\r]*"),ft=new RegExp(`^[\\s\\x00-\\x20]*(${mo("javascript")}|${mo("vbscript")}|${mo("livescript")}|${mo("data")}[\\t\\n\\r\\s]*:[\\t\\n\\r\\s]*${mo("text/html")})`,"i"),us=[{name:/[\s\S]+/,attributes:[{key:/^on/i,value:!0}]},{name:/[\s\S]+/,attributes:[{key:/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,value:ft}]}];function Xe(e,o){console.log("%c[SEIPro/GHS]","color:#3f51b5;font-weight:bold;",e,o===void 0?"":o)}function fo(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}var ps=e=>!!(e?.model&&e.editing&&e.conversion),ms=e=>fo(e,"EstiloEditing")?.estilos??{},Zr=(e,o)=>Object.hasOwn(e,o);function on(e,o){let t=fo(e,"GeneralHtmlSupport");if(typeof t?.getGhsAttributeNameForElement=="function")try{return t.getGhsAttributeNameForElement(o)}catch{}return`html${o.charAt(0).toUpperCase()}${o.slice(1)}Attributes`}function fs(e,o){let t=e?.getAttribute?.(o)?.classes;return t?Array.isArray(t)?[...t]:Object.keys(t):[]}function gs(e,o,t){if(!o?.is?.("element"))return;let r=t.mapper.toViewElement(o);if(!r)return;let n=ms(e),a=o.getAttribute("estilo"),s=fs(o,on(e,"p")),d=t.writer,i=[];try{i=Array.from(r.getClassNames())}catch{}for(let c of i)c!==a&&Zr(n,c)&&d.removeClass(c,r);for(let c of s)Zr(n,c)||d.addClass(c,r);a&&d.addClass(a,r)}function bs(e){if(e.__seiProGhsConversor)return;e.__seiProGhsConversor=!0;let o=["attribute:estilo:paragraph",`attribute:${on(e,"p")}:paragraph`];e.conversion.for("downcast").add(t=>{for(let r of o)t.on(r,(n,a,s)=>{try{gs(e,a.item,s)}catch{}},{priority:"lowest"})})}function hs(e){try{return Array.from(e.model.markers).some(o=>/coment/i.test(o.name))}catch{return!1}}function tn(e){try{return e.model.document.selection.getFirstPosition()?.root?.rootName??null}catch{return null}}function vs(e,o){try{let t=o?e.ui.getEditableElement(o):null;return!!t&&!t.classList.contains("ck-read-only")&&!t.classList.contains("infra-editor__readonly")}catch{return!1}}function xs(e){try{return e.model.document.getRootNames().find(t=>{let r=e.ui.getEditableElement(t);return!!r&&(r.classList.contains("infra-editor__secao-principal")||r.getAttribute("aria-label")==="Corpo do Texto")})??null}catch{return null}}function ys(e,o){try{let t=vs(e,o)?o:xs(e);if(!t||tn(e)===t)return;let r=e.model.document.getRoot(t);r&&e.model.change(n=>n.setSelection(n.createPositionAt(r,0)))}catch{}}function Yr(e,o){let t=fo(o,"Salvar"),r=t?!!t.isDirty:!1;try{e()}finally{if(t&&!r)try{t.resetDirty()}catch{}}}function Es(e){try{return e.model.document.history.getOperations().some(o=>o.batch?.isUndoable)}catch{return!0}}function ks(e,o){let t=e.getFullData({seiProInterno:!0}),r=o.INFRA_EDITOR_CONFIG?.initialData;return!r||typeof r!="object"||Es(e)?t:Object.fromEntries(Object.keys(t).map(n=>[n,typeof r[n]=="string"?r[n]:t[n]]))}function ws(e,o,t){try{let r=t??e.adaptador.getSelectionParagraph(o);if(!r)return null;if(typeof r.is=="function"&&r.is("element"))return r;let n=r.jquery?r.get(0):r;if(n?.nodeType!==1)return null;let a=o.editing.view.domConverter.mapDomToView(n);return a?o.editing.mapper.toModelElement(a):null}catch{return null}}function Cs(e,o){try{return e.editing.mapper.toViewElement(o)?.name??null}catch{return null}}function en(e){let o=a=>a??e.adaptador.getInstance();function t(a){let s=o(a);if(!ps(s))return!1;if(s.__seiProGhsLiberado)return!0;let d=fo(s,"DataFilter");if(!d)return Xe("DataFilter (GHS) ausente neste editor; nada a liberar"),!1;try{d.allowElement({name:Mo,attributes:!0,classes:!0,styles:!0});for(let i of ds)d.allowAttributes(i);if(typeof d.disallowAttributes=="function")for(let i of us)d.disallowAttributes(i)}catch(i){return Xe("falha ao liberar o GHS",i),!1}return s.__seiProGhsLiberado=!0,bs(s),!0}function r(a){let s=o(a);if(!t(s)||typeof s.getFullData!="function")return!1;let d=!0,i=tn(s);return Yr(()=>{try{s.data.set(ks(s,e.win)),ys(s,i)}catch(c){Xe("falha ao reprocessar o conteudo",c),d=!1}},s),d}function n(a,s,d){let i=o(a);if(!t(i))return!1;let c=fo(i,"GeneralHtmlSupport"),l=ws(e,i,s),m=l?Cs(i,l):null;if(!c||!l||!m)return!1;try{return d(c,m,l),!0}catch(x){return Xe("falha ao aplicar no model",x),!1}}return{liberar:t,aplicarRegras:r,semSujar:(a,s)=>Yr(a,o(s)),estaLiberado:a=>!!o(a)?.__seiProGhsLiberado,addClasse:(a,s,d)=>n(d,a,(i,c,l)=>i.addModelHtmlClass(c,s,l)),removeClasse:(a,s,d)=>n(d,a,(i,c,l)=>i.removeModelHtmlClass(c,s,l)),setEstilos:(a,s,d)=>n(d,a,(i,c,l)=>i.setModelHtmlStyles(c,s,l)),setAtributos:(a,s,d)=>n(d,a,(i,c,l)=>i.setModelHtmlAttributes(c,s,l))}}var rn={id:"ghs-unlock",globais:e=>({SeiProGhs:en(e)}),iniciar(e){if(e.adaptador.versao!==5)return;let o=en(e),t=e.adaptador.getInstance();if(!(!t||!o.liberar(t))){if(e.win.SEIPRO_GHS_AUTO===!1||hs(t)){Xe("regras liberadas (ativacao no pr\xF3ximo data.set)");return}o.aplicarRegras(t)&&Xe("classes, estilos e atributos liberados no editor")}}};function nn(e,o=0,t=1.8){let r=e.map(([n,a])=>{let s=n==="circle"||n==="rect"||n==="path"&&/z/i.test(String(a.d??"")),d=o>0&&s&&!a.fill?` fill="#000" fill-opacity="${o}"`:"",i=Object.entries(a).map(([c,l])=>c==="fill"&&l==="currentColor"?'fill="#000"':c==="stroke"&&l==="none"?'stroke="none"':`${c}="${l}"`).join(" ");return`<${n} ${i}${d}/>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`}var an=e=>`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`;var Ge=24,As=20;function sn(e){let o=e.prefixo?`${e.prefixo} `:"",t=d=>an(nn(d,e.preenchido??0,e.traco)),r=(Ge-As)/-2,n=`width: ${Ge}px !important;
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
}`];for(let[d,i]of Object.entries(Ss)){let c=t(i);s.push(`${o}.ck.ck-toolbar button.cke_buttonPro.${d} > i {
  -webkit-mask-image: ${c};
  mask-image: ${c};
}`)}if(e.nativos)for(let d of Ps){let i=t(d.formas),c=d.seletor.split(",").map(l=>`${o}.ck.ck-toolbar ${l.trim()} > svg.ck-icon:not(.ck-dropdown__arrow)`);s.push(`${c.join(`,
`)} {
  ${n}
  background-color: currentColor;
  -webkit-mask-image: ${i};
  mask-image: ${i};
}`),s.push(`${c.map(l=>`${l} > *`).join(`,
`)} {
  display: none;
}`)}return s.join(`
`)}var Ss={getCopyStyleButtom:[["rect",{x:"4",y:"4",width:"14",height:"5.5",rx:"1.5"}],["path",{d:"M18 6.8h1.5a1 1 0 0 1 1 1V11a1.5 1.5 0 0 1-1.5 1.5H11v3"}],["rect",{x:"9.5",y:"15.5",width:"3",height:"5",rx:"1"}]],getAlignButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignLeftButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignCenterButtom:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],getAlignRightButtom:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],getAlignJustifyButtom:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]],getCapLetterButtom:[["path",{d:"M3.5 16 7.2 6.5 10.9 16M4.7 13.2h5"}],["path",{d:"M3.5 19h7.4"}],["circle",{cx:"17",cy:"13.5",r:"2.8"}],["path",{d:"M19.8 10.7v5.6"}]],getFontSizeUpButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 14V6.5M14.5 9.5 17.5 6.5l3 3"}]],getFontSizeDownButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 6.5V14M14.5 11l3 3 3-3"}]],getQuickTableButtom:[["rect",{x:"3.5",y:"4.5",width:"12.5",height:"12.5",rx:"2"}],["path",{d:"M3.5 10.5h12.5M9.75 4.5v12.5"}],["path",{d:"M18.5 14.5v6M15.5 17.5h6"}]],getTablestylesButtom:[["path",{d:"M4 6.5A2 2 0 0 1 6 4.5h10a2 2 0 0 1 2 2V11H4z",fill:"#000","fill-opacity":"0.22"}],["path",{d:"M4 11v6.5a2 2 0 0 0 2 2h4.5M10.5 11v8.5M4 15h6.5"}],["path",{d:"m14.5 19.5 5.5-5.5-2-2-5.5 5.5-.5 2.5z"}]],getBatchImgQualityButtom:[["rect",{x:"3.5",y:"5",width:"13.5",height:"11",rx:"2"}],["circle",{cx:"7.5",cy:"9",r:"1",fill:"#000",stroke:"none"}],["path",{d:"m4.5 14.5 3.5-3.2 2.5 2.2 2-1.8 3.5 2.8"}],["path",{d:"M19.5 13v7M17 17.5l2.5 2.5 2.5-2.5"}]],getInsertCheckboxButtom:[["rect",{x:"4.5",y:"4.5",width:"15",height:"15",rx:"2.5"}],["path",{d:"m8.5 12.2 2.4 2.4 4.8-5.2"}]],pageImageBackgroundButtom:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14.5h10V20H7z"}]],getMinutaWatermarkButton:[["path",{d:"M12 3.2C12 3.2 5.8 10.1 5.8 14.5a6.2 6.2 0 0 0 12.4 0C18.2 10.1 12 3.2 12 3.2z"}],["path",{d:"M9.4 14.8a2.7 2.7 0 0 0 2.6 2.6"}]],getPlataformAIButtom:[["path",{d:"M12 3.5 13.8 9.2 19.5 11 13.8 12.8 12 18.5 10.2 12.8 4.5 11 10.2 9.2z"}],["path",{d:"M18.5 4.5v2.5M17.25 5.75h2.5"}]],importDocButtom:[["path",{d:"M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"}],["path",{d:"M14 4v5h5"}],["path",{d:"M12 16v-5m-2.5 2.5L12 11l2.5 2.5"}]],getLinkLegisButtom:[["path",{d:"M12 4v16M6 20h12M5 8h14"}],["path",{d:"m7 8-2.5 5.5a2.8 2.8 0 0 0 5 0zM17 8l-2.5 5.5a2.8 2.8 0 0 0 5 0z"}]],getCitacaoDocumentoButtom:[["path",{d:"M6 4h7.5L18 8.5V19a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5.5A1.5 1.5 0 0 1 6 4z"}],["path",{d:"M13.5 4v4.5H18"}],["path",{d:"M8 14.5h5.5M11.5 12l2.5 2.5-2.5 2.5"}]],getNotaRodapeButtom:[["path",{d:"M5 5.5h14M5 9.5h10M4 14h16"}],["path",{d:"M5.5 19.5v-3.5l-1 .8"}],["path",{d:"M9 18h10"}]],getRefInternaButtom:[["path",{d:"M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"}],["path",{d:"M9.5 9.5h5"}]],getSumarioButtom:[["circle",{cx:"5",cy:"6.5",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 6.5h11"}],["circle",{cx:"7.5",cy:"11.5",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 11.5h8.5"}],["circle",{cx:"7.5",cy:"16",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 16h8.5"}],["circle",{cx:"5",cy:"20",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 20h7"}]],getDadosProcessoButtom:[["path",{d:"M3.5 7.5A1.5 1.5 0 0 1 5 6h4.2l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z"}],["path",{d:"M7.5 12.5h9M7.5 15.8h6"}]],getTinyUrlButtom:[["path",{d:"M9.5 14.5 14.5 9.5"}],["path",{d:"M10.5 7.5 12.6 5.4a3.3 3.3 0 1 1 4.7 4.7L15.2 12.2"}],["path",{d:"m13.5 16.5-2.1 2.1a3.3 3.3 0 1 1-4.7-4.7l2.1-2.1"}]],getQrCodeButtom:[["rect",{x:"4.5",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"14",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"4.5",y:"14",width:"5.5",height:"5.5",rx:"1"}],["path",{d:"M14 14h2v2h-2zM18 14h1.5M14 18.5h5.5M18 16.5v2"}]],getPageBreakButtom:[["path",{d:"M6 8.5V4.5h12v4M6 15.5v4h12v-4"}],["path",{d:"M3.5 12h3.5M10.25 12h3.5M17 12h3.5"}]],getSessionBreakButtom:[["path",{d:"M6 7.5V4.5h12v3M6 16.5v3h12v-3"}],["path",{d:"M4 10.7h16M4 13.3h16"}]],getLatexButtom:[["path",{d:"M17.5 6H7l5.5 6L7 18h10.5"}]],getProcessoPublicoButton:[["circle",{cx:"12",cy:"12",r:"8"}],["path",{d:"M4.5 9.5h15M4.5 14.5h15M12 4a11 11 0 0 1 0 16M12 4a11 11 0 0 0 0 16"}]],getLinkSeiLoteButtom:[["path",{d:"m14.5 4.5 5 5-9.5 9.5H5v-5z"}],["path",{d:"m12 7 5 5"}],["path",{d:"M5 4.5v3M3.5 6h3"}]],getMarkSigiloButton:[["rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2"}],["path",{d:"M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"}],["circle",{cx:"12",cy:"15.2",r:"1",fill:"#000",stroke:"none"}]],getBoxSigiloButton:[["path",{d:"M12 3.5 5 6.5v5.5c0 4.5 3 7.5 7 8.8 4-1.3 7-4.3 7-8.8V6.5z"}],["path",{d:"m9.5 12.2 1.8 1.8 3.5-3.8"}]],getReviewButton:[["path",{d:"M11 4.5H6.5A1.5 1.5 0 0 0 5 6v12.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"}],["path",{d:"M17.5 4.5a2 2 0 0 1 2.8 2.8l-7.5 7.5-3.3.8.8-3.3z"}]],getCtrReviewButton:[["path",{d:"M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5 19.5z"}],["path",{d:"m9 10.5 2 2 4-4"}]],getDitadoButton:[["rect",{x:"9",y:"4",width:"6",height:"10",rx:"3"}],["path",{d:"M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6"}]],getCtrDitadoButton:[["path",{d:"M4.5 7.5h15M4.5 12h15M4.5 16.5h15"}],["circle",{cx:"9",cy:"7.5",r:"2",fill:"#000"}],["circle",{cx:"15",cy:"12",r:"2",fill:"#000"}],["circle",{cx:"10.5",cy:"16.5",r:"2",fill:"#000"}]],getLegisButtom:[["path",{d:"M5 6.5h14M9 6.5V19M15 6.5V17a2 2 0 0 0 2 2h1"}]],helpLegisButtom:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M9.8 9.2a2.4 2.4 0 0 1 4.4 1.2c0 1.4-2.2 1.8-2.2 3.1"}],["circle",{cx:"12",cy:"16.7",r:"0.9",fill:"#000",stroke:"none"}]],getNewStyleButton:[["path",{d:"M12 4a8 8 0 1 0 0 16h1.2a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.4A2.5 2.5 0 0 0 20 10.8 7.5 7.5 0 0 0 12 4z"}],["circle",{cx:"8.5",cy:"10",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"11.5",cy:"7.8",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"15",cy:"9.5",r:"1",fill:"#000",stroke:"none"}]],getPaperViewButtom:[["rect",{x:"4.5",y:"3.5",width:"12",height:"15",rx:"1.5"}],["path",{d:"M7.5 8h6M7.5 11h6M7.5 14h3.5"}],["path",{d:"M19.5 6.5v12a2 2 0 0 1-2 2h-10"}]]},Ps=[{seletor:'button[data-cke-tooltip-text*="Cor da fonte" i], button[data-cke-tooltip-text*="Cor do texto" i], button[data-cke-tooltip-text*="Cor de fonte" i], button[aria-label*="Cor da fonte" i], button[aria-label*="Cor do texto" i], button[data-cke-tooltip-text*="Font Color" i]',formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2","stroke-width":"2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Cor de fundo" i], button[data-cke-tooltip-text*="Cor do fundo" i], button[data-cke-tooltip-text*="plano de fundo" i], button[data-cke-tooltip-text*="Realce" i], button[aria-label*="Cor de fundo" i], button[aria-label*="plano de fundo" i], button[data-cke-tooltip-text*="Font Background" i]',formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Salvar" i], button[aria-label*="Salvar" i]',formas:[["path",{d:"M5 5.5A1.5 1.5 0 0 1 6.5 4h9.4a1.5 1.5 0 0 1 1.06.44l1.6 1.6A1.5 1.5 0 0 1 19 7.1V18.5A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5z"}],["path",{d:"M8 4v4.5h6.5V4"}],["rect",{x:"8",y:"13.5",width:"8",height:"6.5",rx:"0.6"}]]}];var ln="seipro-icones-editor";function Ts(){return sn({cor:"var(--ck-color-text, #333)",corLigado:"var(--ck-color-button-on-color, var(--ck-color-text, #333))"})}var cn={id:"icones-pro",globais(){return{}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.doc;if(!o.head||o.querySelector(`style[data-style="${ln}"]`))return;let t=o.createElement("style");t.setAttribute("data-style",ln),t.textContent=Ts(),o.head.append(t)}};var dn="\u{1F5A8}\uFE0F * CONFIGURA\xC7\xD5ES DE IMPRESS\xC3O",Ms="Configura\xE7\xF5es de impress\xE3o (r\xF3tulo recuperado pelo SEI Pro)",un='style[data-style="seipro-imagebg-print"]',pn="dialogPageImageBackground",vn=[["landscape","Paisagem"],["portrait","Retrato"]],xn=[["A5","A5"],["A4","A4"],["A3","A3"],["tabloid","Tabloid"],["letter","Letter"],["legal","Legal"]],yn=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],En=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],kn=["Helvetica","Arial","Arial Black","Calibri","Verdana","Tahoma","Trebuchet MS","Impact","Gill Sans","Times New Roman","Georgia","Palatino","Baskerville","Andal\xE9 Mono","Courier","Lucida","Monaco","Bradley Hand","Brush Script MT","Luminari","Comic Sans MS"],wn=[["top center","Topo Centralizada \u2238"],["top right","Top Direito \u25F3"],["top left","Top Esquerdo \u25F0"],["bottom center","Inferior Centralizado \u2A66"],["bottom right","Inferior Direito \u25F2"],["bottom left","Inferior Esquerdo \u25F1"],["center center","Meio Direito \u27E5"],["center left","Meio Esquerdo \u27E4"]],Cn=[["cover","Capa (cover)"],["contain","Contida (contain)"]],An=[["no-repeat","Sem repeti\xE7\xE3o"],["repeat-x","Repeti\xE7\xE3o horizontal"],["repeat-y","Repeti\xE7\xE3o vertical"],["repeat","Repeti\xE7\xE3o vertical e horizontal"],["round","Comprimida ou estivada"],["space","Repeti\xE7\xE3o em corte"]],Sn=[["background","Imagem de fundo"],["page_cover","Imagem como capa de livro"]],ke={primeirapg:!1,cabecalho:"",rodape:"",visivel:!0,reducao:!0,layout:"portrait",papel:"A4",margem:"0cm",padding:"3cm 2cm 3cm 2cm",escala:"100",fonte:"Calibri",posicao:"top center",disposicao:"contain",utilizacao:"background",repeticao:"no-repeat"},mn={A5:[148,210],A4:[210,297],A3:[297,420],tabloid:[279,432],letter:[215.9,279.4],legal:[216,356]},Is={"A4 landscape":"21cm","A4 portrait":"29.7cm","letter landscape":"21.59cm","letter portrait":"27.94cm","legal landscape":"21.6cm","legal portrait":"35.6cm","tabloid landscape":"27.9cm","tabloid portrait":"43.2cm","A5 landscape":"14.8cm","A5 portrait":"21cm","A3 landscape":"29.7cm","A3 portrait":"42cm"},_s=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut mi lacus. Nulla et metus finibus, pretium enim at, ultrices dui. Aliquam ut mauris convallis, eleifend orci quis, pulvinar augue. Aenean ultrices malesuada ante, non tempor sem placerat in. Nunc ultrices odio ut lorem gravida volutpat. Praesent sed arcu sollicitudin, molestie urna eget, consectetur nulla. Ut sed orci mollis, consequat tortor sed, congue leo.","Donec ac auctor libero, eu rutrum libero. Nunc sollicitudin felis tempor, convallis augue vitae, tincidunt elit. In quis volutpat erat. Phasellus feugiat purus porta libero vehicula sodales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Interdum et malesuada fames ac ante ipsum primis in faucibus.","Sed convallis ante leo, eu rhoncus nisi dignissim a. Nullam convallis magna sed magna consectetur, nec gravida velit suscipit. Donec sit amet mi ut massa dapibus imperdiet nec quis eros. Vestibulum fringilla mattis metus at lobortis."],je=e=>e.map(o=>o[0]),Oe=(e,o,t)=>typeof e=="string"&&o.includes(e)?e:t;function Pn(e){let o=Number(String(e??"").trim());return Number.isFinite(o)&&o>0&&o<=1e3?String(o):ke.escala}function bt(e){let o=ke,t=(n,a)=>typeof n=="boolean"?n:a,r=n=>typeof n=="string"?n:typeof n=="number"?String(n):"";return{primeirapg:t(e.primeirapg,o.primeirapg),cabecalho:r(e.cabecalho),rodape:r(e.rodape),visivel:t(e.visivel,o.visivel),reducao:t(e.reducao,o.reducao),layout:Oe(e.layout,je(vn),o.layout),papel:Oe(e.papel,je(xn),o.papel),margem:Oe(e.margem,je(yn),o.margem),padding:Oe(e.padding,je(En),o.padding),escala:Pn(e.escala),fonte:Oe(e.fonte,kn,o.fonte),posicao:Oe(e.posicao,je(wn),o.posicao),disposicao:Oe(e.disposicao,je(Cn),o.disposicao),utilizacao:Oe(e.utilizacao,je(Sn),o.utilizacao),repeticao:Oe(e.repeticao,je(An),o.repeticao)}}function fn(e,o){let[t,r]=mn[e]??mn.A4;return o==="landscape"?[r,t]:[t,r]}function gn(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").replace(/</g,"\\3c ")}function gt(e){return/^(data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*[;,][^"'()<>\s\\]*|https?:\/\/[^"'()<>\s\\]+)$/i.test(e)}function Ls(e,o){let t=o.cabecalho===""?"":`body:before { display: block; position: fixed; text-align: center; content: "${gn(o.cabecalho)}"; top: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,r=o.rodape===""?"":`body:after { display: block; position: fixed; text-align: center; content: "${gn(o.rodape)}"; bottom: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,n="";if(o.utilizacao==="page_cover"){let a=Is[`${o.papel} ${o.layout}`];a&&(n=`padding-top: ${a} !important;`)}return`.imgBgAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; } html.dark-mode .imgBgAncora, html.dark-mode .imgBgAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; } body.cke_editable .imgBgAncora:after { content: " [delete isto para remover]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; } @media print {   @page${o.primeirapg?":first":""} { size: ${o.papel} ${o.layout}; margin: ${o.margem}; }`+(o.visivel?"":" }")+`   body p, body p * { font-size: ${o.escala}% !important; font-family: ${o.fonte} !important; }   .imgBgAncora { display: none; }   body { padding: ${o.padding}; ${n} background-position: ${o.posicao}; background-size: ${o.disposicao}; background-repeat: ${o.repeticao}; background-image: url("${e}"); }   ${t}   ${r}`+(o.visivel?" }":"")}function Rs(e){let o=[`Layout: ${e.layout==="portrait"?"Retrato":"Paisagem"}`,`Tamanho do Papel: ${e.papel}`,`Escala (%): ${e.escala}`,`Margens Externas: ${e.margem}`,`Margens Internas: ${e.padding}`,`Fonte: ${e.fonte}`,`Posi\xE7\xE3o da Imagem: ${e.posicao}`,`Disposi\xE7\xE3o da Imagem: ${e.disposicao}`,`Repeti\xE7\xE3o da Imagem: ${e.repeticao}`,`Utiliza\xE7\xE3o da Imagem: ${e.utilizacao==="page_cover"?"Imagem como capa de livro":"Imagem de fundo"}`];return e.cabecalho&&o.push(`Texto do Cabe\xE7alho: ${e.cabecalho}`),e.rodape&&o.push(`Texto do Rodap\xE9: ${e.rodape}`),o.push(`Vis\xEDvel apenas ao imprimir: ${e.visivel?"Sim":"N\xE3o"}`),o.push(`Aplicar apenas na primeira p\xE1gina: ${e.primeirapg?"Sim":"N\xE3o"}`),o.push(`Reduzir qualidade da imagem: ${e.reducao?"Sim":"N\xE3o"}`),o.join(`
`)}function bn(e){let o=r=>e.getAttribute(`data-${r}`)??void 0,t=r=>{let n=o(r);return n===void 0?void 0:n==="true"};return bt({primeirapg:t("primeirapg"),cabecalho:o("cabecalho"),rodape:o("rodape"),visivel:t("visivel"),reducao:t("reducao"),layout:o("layout"),papel:o("papel"),margem:o("margem"),padding:o("padding"),escala:o("escala"),fonte:o("fonte"),posicao:o("posicao"),disposicao:o("disposicao"),utilizacao:o("utilizacao"),repeticao:o("repeticao")})}function hn(e){if(!e?.querySelector||e.querySelector(".imgBgAncora")||!e.querySelector("style"))return!1;let o=e.cloneNode(!0);for(let t of Array.from(o.querySelectorAll("style")))t.remove();return(o.textContent??"").replace(/[\s\u00a0]/g,"")===""}var ht={id:"image-background",globais(e){let o=e.adaptador,t=e.win,r=k=>Y(e.doc,k),n=null,a=k=>k??e.doc.querySelector(`#${pn}`)??e.doc,s=(k,y)=>k.querySelector(`#${y}`),d=(k,y)=>s(k,y)?.value??"",i=(k,y,u)=>{let h=s(k,y);h&&(h.value=u)},c=(k,y)=>{let u=s(k,y);return!!u&&(typeof u.checked=="boolean"?u.checked:u.hasAttribute("checked"))},l=(k,y,u)=>{let h=s(k,y);h&&(h.checked=u,u?h.setAttribute("checked",""):h.removeAttribute("checked"))};function m(k,y,u){return g("select",{id:k,class:k},...y.map(([h,A])=>g("option",{value:h,selected:h===u},A)))}function x(){let[k,y]=fn(ke.papel,ke.layout),u=[];return _s.forEach((h,A)=>{A>0&&u.push(g("br")),u.push(h)}),g("div",{class:"spro-pagina-previa"},g("div",{class:"spro-previa papel"},g("div",{id:"boxBgPreview",style:`text-align:left;width:${k}px;height:${y}px;margin:18px auto;background:#fff;border:1px solid rgb(204,204,204);border-radius:5px;box-shadow:rgb(219,219,219) 0px 6px 5px -5px;overflow:hidden;font-size:100%;`},g("div",{id:"imgBgPreview",style:"padding:30px 20px;"},g("p",{style:"font-family:Calibri;color:rgb(119,119,119);font-size:100%;white-space:pre-line;"},...u)))))}function v(k){let y=s(k,"boxBgPreview"),u=s(k,"imgBgPreview");if(!y||!u)return;let[h,A]=fn(d(k,"tipoPapel"),d(k,"tipoLayout"));y.style.setProperty("width",`${h}px`),y.style.setProperty("height",`${A}px`);let T=y.querySelector("p");T&&(T.style.setProperty("font-size",`${Pn(d(k,"tipoEscala"))}%`),T.style.setProperty("font-family",d(k,"tipoFonte")),T.style.setProperty("visibility",d(k,"tipoUtilizacao")==="page_cover"?"hidden":"visible")),u.style.setProperty("background-position",d(k,"tipoPosicao")),u.style.setProperty("background-size",d(k,"tipoDisposicao")),u.style.setProperty("background-repeat",d(k,"tipoRepeticao"));let S=_=>_==="3cm 2cm 3cm 2cm"?"30px 20px":_==="1cm 1cm 1cm 1cm"?"10px":"0";u.style.setProperty("padding",S(d(k,"tipoPadding"))),u.style.setProperty("margin",S(d(k,"tipoMargem")))}function b(k,y){let u=a(k),h=s(u,"imgBgPreview");C(u,y,!1,A=>{h&&gt(A)&&h.style.setProperty("background-image",`url("${A}")`)})}function p(k,y){try{if(y){let h=y.querySelector("style");if(h||(h=y.closest("p")?.querySelector("style")??null),h)return h.textContent??""}let u=o.findInBody(k,un)[0];if(u)return u.textContent??""}catch{}return""}function f(k){return o.findInBody(k,".imgBgAncora")[0]}function w(k,y){let u=y??n??o.getInstance(),h=a(k),A=s(h,"imgBgPreview");if(!u)return A?.style.setProperty("background-image","none"),!1;let T=f(u),S=T?bn(T):null,_=p(u,T).match(/\((.*?)\)/),M=_?.[1]?_[1].replace(/('|")/g,""):"";return M&&gt(M)?(A?.style.setProperty("background-image",`url("${M}")`),S&&(A?.style.setProperty("background-position",S.posicao),A?.style.setProperty("background-size",S.disposicao),A?.style.setProperty("background-repeat",S.repeticao)),M):(A?.style.setProperty("background-image","none"),!1)}function E(k,y){let u=y??n??o.getInstance(),h=a(k),A=u?f(u):void 0,T=A?bn(A):ke,S=s(h,"fileInputImportImage");S&&(S.value=""),i(h,"tipoLayout",T.layout),i(h,"tipoPapel",T.papel),i(h,"tipoEscala",T.escala),i(h,"tipoMargem",T.margem),i(h,"tipoPadding",T.padding),i(h,"tipoFonte",T.fonte),i(h,"tipoPosicao",T.posicao),i(h,"tipoDisposicao",T.disposicao),i(h,"textoCabecalho",T.cabecalho),i(h,"textoRodape",T.rodape),l(h,"visibleOnPrint",T.visivel),l(h,"onlyFirst",T.primeirapg),l(h,"reduceQualityImg",T.reducao),i(h,"tipoRepeticao",T.repeticao),i(h,"tipoUtilizacao",T.utilizacao),v(h),u&&w(h,u),b(h,u)}function P(k){return bt({primeirapg:c(k,"onlyFirst"),cabecalho:d(k,"textoCabecalho"),rodape:d(k,"textoRodape"),visivel:c(k,"visibleOnPrint"),reducao:c(k,"reduceQualityImg"),layout:d(k,"tipoLayout"),papel:d(k,"tipoPapel"),margem:d(k,"tipoMargem"),padding:d(k,"tipoPadding"),escala:d(k,"tipoEscala"),fonte:d(k,"tipoFonte"),posicao:d(k,"tipoPosicao"),disposicao:d(k,"tipoDisposicao"),utilizacao:d(k,"tipoUtilizacao"),repeticao:d(k,"tipoRepeticao")})}function C(k,y,u=!1,h){let A=y??n??o.getInstance(),T=a(k),S=A?w(T,A):!1,_=s(T,"fileInputImportImage")?.files?.[0],M=P(T);return _?_.type&&!/^image\//i.test(_.type)?(r("Escolha um arquivo de imagem."),!1):(I(_,M,h||void 0),!0):u&&S?(q(S,M,A),!0):!u&&S&&typeof h=="function"?(h(S,M),!0):!1}function I(k,y,u){let h=new t.FileReader;h.onload=()=>{let A=String(h.result??"");if(!/^data:image\//i.test(A)){r("Escolha um arquivo de imagem.");return}if(Number(t.qualidadeImagens??0)>0&&y.reducao&&typeof t.qualityImages=="function"){let S=e.doc.createElement("img");S.className="img-base64",S.onload=()=>{try{t.qualityImages?.(S,S)}catch{}let _=0,M=()=>{_+=1;let L=S.getAttribute("src")??A;L!==A||_>=50?u?.(L,y):setTimeout(M,60)};setTimeout(M,60)},S.src=A}else setTimeout(()=>u?.(A,y),10)},h.onerror=()=>r("N\xE3o foi poss\xEDvel ler a imagem."),h.readAsDataURL(k)}function N(k){let y=e.win.DOMParser??globalThis.DOMParser;return new y().parseFromString(`<!doctype html><html><body>${k}</body></html>`,"text/html")}function B(k,y,u){let h=k.createElement("p");h.setAttribute("class","Tabela_Texto_Alinhado_Esquerda");let A=k.createElement("span");A.setAttribute("class","imgBgAncora"),A.setAttribute("title",Rs(u));let T=[["cabecalho",u.cabecalho],["rodape",u.rodape],["primeirapg",String(u.primeirapg)],["visivel",String(u.visivel)],["reducao",String(u.reducao)],["layout",u.layout],["papel",u.papel],["margem",u.margem],["padding",u.padding],["escala",u.escala],["fonte",u.fonte],["posicao",u.posicao],["disposicao",u.disposicao],["utilizacao",u.utilizacao],["repeticao",u.repeticao]];for(let[_,M]of T)A.setAttribute(`data-${_}`,M);A.append(k.createTextNode(dn));let S=k.createElement("style");return S.setAttribute("data-style","seipro-imagebg-print"),S.setAttribute("type","text/css"),S.append(k.createTextNode(Ls(y,u))),h.append(A,S),h}function O(k){let y=f(k);if(!y)return;let u=[0,1,0,1];y.style.setProperty("transition","opacity .1s"),u.forEach((h,A)=>{setTimeout(()=>{y.style.setProperty("opacity",String(h)),A===u.length-1&&(y.style.removeProperty("opacity"),y.style.removeProperty("transition"))},A*100)});try{y.scrollIntoView?.()}catch{}}function q(k,y,u){let h=u??n??o.getInstance();if(!h)return;if(!gt(k)){r("Imagem de fundo inv\xE1lida: use uma imagem do computador (PNG, JPG ou SVG).");return}if(o.somenteLeitura(h)){o.recusarEscrita();return}let A=bt(y);o.focus(h),o.saveSnapshot(h),o.transformBodyHtml(h,T=>{let S=N(T),_=S.body,M=_.querySelector(".imgBgAncora");M&&(M.closest("p")??M).remove();for(let L of Array.from(_.querySelectorAll(un)))(L.closest("p")??L).remove();return _.prepend(B(S,k,A)),_.innerHTML}),o.saveSnapshot(h),t.enableButtonSavePro?.(),setTimeout(()=>O(h),0)}function z(k){return o.findInBody(k,"style").some(y=>hn(y.closest("p")))}function G(k){let y=k??o.getInstance();if(!y||!z(y))return!1;let u=()=>{o.transformBodyHtml(y,h=>{let A=N(h);for(let T of Array.from(A.body.querySelectorAll("p > style"))){let S=T.parentElement;if(!S||!hn(S))continue;let _=A.createElement("span");_.setAttribute("class","imgBgAncora"),_.setAttribute("title",Ms),_.append(A.createTextNode(dn)),S.prepend(_)}return A.body.innerHTML})};return t.SeiProGhs?.semSujar?t.SeiProGhs.semSujar(u,y):u(),!0}function V(k){let y=k??n??o.getInstance();if(!y)return;n=y;let u=g("input",{type:"file",id:"fileInputImportImage",accept:"image/*"}),h=g("input",{type:"number",step:"10",id:"tipoEscala",class:"tipoEscala",value:ke.escala}),A=g("input",{type:"text",id:"textoCabecalho",class:"textoCabecalho",value:""}),T=g("input",{type:"text",id:"textoRodape",class:"textoRodape",value:""}),S=kn.map(Q=>[Q,Q]),_=Re("Restaurar padr\xF5es",()=>E(D,y),{id:"resetImgBgLink"}),M=g("button",{type:"button",id:"okImgBg",class:"spro-botao primario",onclick:()=>{if(o.somenteLeitura(y)){o.recusarEscrita();return}if(!C(D,y,!0,(X,oe)=>q(X,oe,y))){s(D,"fileInputImportImage")?.files?.[0]||r("Selecione uma imagem para usar como fundo da p\xE1gina.");return}H.fechar()}},"OK"),L=re(j("Importar imagem (PNG, JPG ou SVG)",{para:"fileInputImportImage"},u),le("tres",j("Layout",{para:"tipoLayout"},m("tipoLayout",vn,ke.layout)),j("Tamanho do Papel",{para:"tipoPapel"},m("tipoPapel",xn,ke.papel)),j("Escala (%)",{para:"tipoEscala"},so(h,"%"))),le("tres",j("Margens Externas",{para:"tipoMargem"},m("tipoMargem",yn,ke.margem)),j("Margens Internas",{para:"tipoPadding"},m("tipoPadding",En,ke.padding)),j("Fonte",{para:"tipoFonte"},m("tipoFonte",S,ke.fonte))),le("tres",j("Posi\xE7\xE3o da Imagem",{para:"tipoPosicao"},m("tipoPosicao",wn,ke.posicao)),j("Disposi\xE7\xE3o da Imagem",{para:"tipoDisposicao"},m("tipoDisposicao",Cn,ke.disposicao)),j("Repeti\xE7\xE3o da Imagem",{para:"tipoRepeticao"},m("tipoRepeticao",An,ke.repeticao))),le("tres",j("Utiliza\xE7\xE3o da Imagem",{para:"tipoUtilizacao"},m("tipoUtilizacao",Sn,ke.utilizacao)),j("Texto do Cabe\xE7alho",{para:"textoCabecalho"},A),j("Texto do Rodap\xE9",{para:"textoRodape"},T)),g("div",{class:"spro-checklist"},ge({id:"visibleOnPrint",class:"visibleOnPrint",checked:!0},"Vis\xEDvel apenas ao imprimir"),ge({id:"onlyFirst",class:"onlyFirst"},"Aplicar apenas na primeira p\xE1gina"),ge({id:"reduceQualityImg",class:"reduceQualityImg",checked:!0},"Reduzir qualidade da imagem")),g("div",{class:"spro-dialogo-rodape"},_,M)),D=g("div",{id:pn,class:"spro-lateral-imgbg"},L,x());for(let Q of Array.from(D.querySelectorAll("input, select")))Q.addEventListener("change",()=>{v(D),b(D,y)});h.addEventListener("input",()=>v(D));let H=te(e.doc,{titulo:"Adicionar Imagem de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",largura:960,conteudo:D});E(D,y)}function W(k){t.setParamEditor?.(k);let y=o.getInstance(k);if(!y){typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Aten\xE7\xE3o","exclamation-circle","Editor n\xE3o encontrado."):r("Editor n\xE3o encontrado.");return}n=y,V(y)}return{pageImageBackground:W,getDialogPageImageBackground:()=>{},openDialogPageImageBackground:V,getImagemBgOnEditor:w,resetOptionsImgBg:E,getPreviewImagePageBackground:b,getImagePageBackground:C,loadImagePageBackground:I,templateImagePageBackground:q,normalizeImgBgAncora:G}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.win,t=ht.globais(e),r=15,n=()=>{let a=e.adaptador.getInstance();if(a&&o.SeiProGhs?.estaLiberado?.(a)){t.normalizeImgBgAncora(a);return}r-=1,r>0&&setTimeout(n,200)};n()}};function Tn(e){return{onclick:e,onkeydown:o=>{let t=o.key;t!=="Enter"&&t!==" "||(o.preventDefault(),e(o))}}}function Io(e,o){return new Promise((t,r)=>{let n=new e.Image;n.crossOrigin="anonymous",n.onload=()=>{try{let a=e.document.createElement("canvas");a.width=n.width,a.height=n.height,a.getContext("2d")?.drawImage(n,0,0),t(a.toDataURL("image/png"))}catch(a){r(a)}},n.onerror=()=>r(new Error("imagem nao carregou")),n.src=o})}function xe(e){try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}}function vt(e){let o=Number.parseInt(String(e??""),10);return Number.isNaN(o)?60:Math.min(100,Math.max(1,o))}var Mn={id:"image-quality",globais(e){let o=e.adaptador,t=e.win;function r(n){let a=o.getInstance(n);if(!a)return;let s=lo({id:"batchImgQualityRange",min:1,max:100,step:1,value:vt(t.qualidadeImagens)});s.addEventListener("input",()=>Qe(i,"batchImgQualityRange",`${s.value}%`));let d=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let l=Number(s.value);o.withEdit(a,()=>{for(let m of o.findInBody(a,"img"))t.qualityImages?.(m,m,l*.01)}),c.fechar()}},"Aplicar"),i=re(j("Qualidade da imagem",{para:"batchImgQualityRange",valor:`${s.value}%`},s),ce("Qualidade menor deixa o arquivo mais leve, com mais perda de nitidez. Vale para todas as imagens do documento."),g("div",{class:"spro-dialogo-rodape"},d)),c=te(e.doc,{titulo:"Reduzir qualidade das imagens",largura:460,conteudo:i})}return{openDialogBatchImgQuality:r,getDialogBatchImgQuality:()=>{}}}};var Ds="Escolha um arquivo de imagem.",Ns="Escolha uma imagem ou informe a URL.",qs="Informe uma URL de imagem v\xE1lida (http ou https).",$s="N\xE3o foi poss\xEDvel converter a imagem da URL em base64 (o servidor da imagem n\xE3o permite a c\xF3pia). Baixe a imagem e envie o arquivo.",Os="Na imagem centralizada (em bloco) o SEI 5 guarda s\xF3 o tamanho e o texto alternativo. Para margens, borda, filtro e alinhamento, escolha antes \u201CTexto ao redor\u201D na barra da imagem.";function Hs(e){return e>1099511627776?`${Math.round(e/1099511627776*100)/100} Tb`:e>1073741824?`${Math.round(e/1073741824*100)/100} Gb`:e>1048576?`${Math.round(e/1048576*100)/100} Mb`:`${Math.round(e/1024*100)/100} Kb`}function Bs(e){let o=e.replace(/\s+/g,"");if(!/^[A-Za-z0-9+/]*={0,2}$/.test(o))return null;let t=o.endsWith("==")?2:o.endsWith("=")?1:0;return Math.floor(o.length*3/4)-t}function zs(e){let o=new Map;for(let t of(e.getAttribute("style")??"").split(";")){let r=t.indexOf(":");if(r<0)continue;let n=t.slice(0,r).trim().toLowerCase();n&&o.set(n,t.slice(r+1).trim())}return o}function In(e,o,t){let r=`<img src="${ne(e)}"`;for(let[n,a]of Object.entries(o)){if(a===""){n==="alt"&&(r+=' alt=""');continue}r+=` ${n}="${ne(a)}"`}return t&&(r+=` style="${ne(t)}"`),`${r}>`}var _o="data-cke-spro-comprimir",Fs=[{k:"width",attr:"width",css:"width:#;",minimo:1},{k:"height",attr:"height",css:"height:#;",minimo:1},{k:"maxwidth",attr:"maxwidth",css:"max-width:#;object-fit: contain;",minimo:1},{k:"maxheight",attr:"maxheight",css:"max-height:#;object-fit: contain;",minimo:1},{k:"vmargin",attr:"vspace",css:"margin-top:#;margin-bottom:#;",minimo:0},{k:"hmargin",attr:"hspace",css:"margin-left:#;margin-right:#;",minimo:0},{k:"align",attr:"align",css:""},{k:"filter",attr:"filter",css:""},{k:"border",attr:"border",css:"border:# solid black;",minimo:0}],_n={grayscale:"filter:grayscale(1);",blur:"filter:blur(3px);",shadow:"filter:drop-shadow(2px 4px 6px black);",invert:"filter:invert(1);",sepia:"filter:sepia(1);"},js=[["none","N\xE3o definido"],["top","Superior"],["bottom","Inferior"],["left","Esquerda"],["right","Direita"]],Qs=[["none","N\xE3o definido"],["grayscale","Escala de Cinza"],["blur","Borrado"],["shadow","Caixa Sombreada"],["invert","Cores Invertidas"],["sepia","Envelhecido"]],Us=e=>e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1,Ln={id:"image-base64",globais(e){let o=e.adaptador,t=e.win,r=u=>Y(e.doc,u),n=u=>{let h=Number.parseFloat(String(t.qualidadeImagens));return Number.isNaN(h)?u:h},a=()=>{let u=e.win.Image;return u?new u:e.doc.createElement("img")},s=u=>(e.imagemParaDataUri??(h=>Io(e.win,h)))(u),d=(u,h)=>u.querySelector(`#${h}`),i=(u,h)=>d(u,h)?.value??"",c=(u,h,A)=>{let T=d(u,h);T&&(T.value=A)},l=(u,h,A)=>{if(typeof A!="string"||A==="")return;let T=d(u,h);T&&(T.tagName==="SELECT"&&![...T.querySelectorAll("option")].some(S=>S.getAttribute("value")===A)||(T.value=A))},m=(u,h)=>{let A=u.querySelector("#b64_loading");A&&(A.textContent=h)};function x(u){let h=_=>i(u,_),A=_=>{let M=Number.parseInt(_,10);return Number.isNaN(M)?0:M},[T,S]=[h("b64_width"),h("b64_height")];return{w:A(T),h:A(S),uw:T.includes("%")?"%":"px",uh:S.includes("%")?"%":"px"}}function v(u,h,A){let T=x(u),S="px";A==="width"?(T.uw==="%"&&(S="%"),T.h=Math.round(T.w/h.imgScal)):(T.uh==="%"&&(S="%"),T.w=Math.round(T.h*h.imgScal)),c(u,"b64_width",S==="%"?`${T.w}%`:String(T.w)),c(u,"b64_height",S==="%"?`${T.h}%`:String(T.h))}function b(u,h){let A=i(u,h),T=Number.parseInt(A,10);c(u,h,`${Number.isNaN(T)?0:T}${A.includes("%")?"%":""}`)}function p(u,h,A){if(typeof A!="string"||!A){m(u,"");return}let T=u.querySelector("#b64_preview"),S=a();m(u,"Carregando..."),S.onload=()=>{m(u,"");let _=S.naturalWidth||S.width||0,M=S.naturalHeight||S.height||0,L=!i(u,"b64_width"),D=!i(u,"b64_height");L&&(c(u,"b64_width",String(_)),h.autoW=String(_)),D&&(c(u,"b64_height",String(M)),h.autoH=String(M)),L&&D&&_>0&&M>0&&(h.imgScal=_/M),S.classList.add("previewImage"),S.setAttribute("alt",""),S.getAttribute("data-width")||S.setAttribute("data-width",String(_)),S.getAttribute("data-height")||S.setAttribute("data-height",String(M)),T?.append(S)},S.onerror=()=>m(u,""),S.onabort=()=>m(u,""),S.src=A,/^data:/i.test(A)||s(A).then(_=>{S.setAttribute("src",_)},()=>{})}function f(u,h,A){if(!A?.length)return;m(u,"Carregando...");let T=e.win.FileReader,S=!1,_=!1;for(let M of Array.from(A)){if(M?.type&&!/image.*/.test(M.type)){_=!0;continue}if(!T)continue;S=!0;let L=new T;L.onload=()=>{m(u,""),p(u,h,String(L.result??""))},L.onerror=()=>m(u,""),L.onabort=()=>m(u,"");try{L.readAsDataURL(M)}catch{m(u,"")}}S||(m(u,""),_&&r(Ds))}function w(u){let h=o.getSelectionElement(u);return h?.tagName&&h.tagName.toLowerCase()==="img"?h:h?.querySelector?.("img")??null}function E(u,h,A){let T=A.getAttribute("src"),S=A;if(typeof T=="string"&&T.startsWith("data:")){let D=Bs(T.slice(T.indexOf(",")+1)),H=u.querySelector("#b64_imglength");D!==null&&H&&(H.textContent=`Tamanho da imagem: ${Hs(D)}`)}let _=A.getAttribute("width"),M=A.getAttribute("height");if((_===null||M===null)&&S.naturalWidth&&(_=String(S.width||S.naturalWidth),M=String(S.height||S.naturalHeight||"")),_!==null&&M!==null){c(u,"b64_width",_),c(u,"b64_height",M);let D=Number.parseInt(_,10),H=Number.parseInt(M,10);h.imgScal=!Number.isNaN(D)&&!Number.isNaN(H)&&H>0&&D>0?D/H:1}typeof T=="string"&&(T.startsWith("data:")?p(u,h,T):(c(u,"b64_url",T),h.ultimaUrl=T)),l(u,"b64_alt",A.getAttribute("alt")),l(u,"b64_hmargin",A.getAttribute("hspace")),l(u,"b64_vmargin",A.getAttribute("vspace")),l(u,"b64_border",A.getAttribute("border")),l(u,"b64_maxwidth",A.getAttribute("maxwidth")),l(u,"b64_maxheight",A.getAttribute("maxheight")),l(u,"b64_filter",A.getAttribute("filter"));let L=A.getAttribute("quality");if(typeof L=="string"&&L!==""){let D=Math.round(Number.parseFloat(L)*100);Number.isNaN(D)||c(u,"b64_quality",String(D))}switch(A.getAttribute("align")){case"top":case"text-top":c(u,"b64_align","top");break;case"baseline":case"bottom":case"text-bottom":c(u,"b64_align","bottom");break;case"left":c(u,"b64_align","left");break;case"right":c(u,"b64_align","right");break}}function P(u,h){let T=h.closest?.(".ck-widget")?.parentElement;if(T?.tagName!=="SPAN"||!T.getAttribute("style"))return;let S=zs(T),_=ie=>{let Z=Number.parseInt(ie??"",10);return Number.isNaN(Z)?"":String(Z)},M=S.get("border"),[L,D]=M?M.split(/\s+/):[S.get("border-top-width"),S.get("border-top-style")];D&&D!=="none"&&l(u,"b64_border",_(L)),l(u,"b64_hmargin",_(S.get("margin-left"))),l(u,"b64_vmargin",_(S.get("margin-top"))),l(u,"b64_maxwidth",_(S.get("max-width"))),l(u,"b64_maxheight",_(S.get("max-height")));let H=S.get("filter")??"",Q=/invert/.test(H)?"invert":/grayscale/.test(H)?"grayscale":/blur/.test(H)?"blur":/drop-shadow/.test(H)?"shadow":/sepia/.test(H)?"sepia":"";l(u,"b64_filter",Q);let X=S.get("float"),oe=S.get("vertical-align");l(u,"b64_align",X==="left"||X==="right"?X:oe==="top"||oe==="bottom"?oe:"")}function C(u,h,A,T){let S=A.getAttribute("src");if(typeof S!="string"||S==="")return null;let _=A.getAttribute("data-width"),M=A.getAttribute("data-height"),L={src:S,attrs:{alt:i(u,"b64_alt").trim()},css:[]},D=!1,H=!1;for(let{k:ie,attr:Z,css:me,minimo:ue}of Fs){let ae=i(u,`b64_${ie}`),R=ae,$=ae,F=ae,K=me;if(ie==="align"?ae==="top"||ae==="bottom"?K="vertical-align:#;":ae==="left"||ae==="right"?K="float:#;":R=null:ie==="filter"&&(_n[ae]?K=_n[ae]:R=null),ue!==void 0){let J=Number.parseInt(ae,10);Number.isNaN(J)||J<ue?R=null:ae.includes("%")?($=`${J}%`,F=`${J}%`):($=String(J),F=`${J}px`)}R!==null&&(ie==="width"&&_&&!T&&ae===h.autoW?L.attrs.width=_:ie==="height"&&M&&!T&&ae===h.autoH?L.attrs.height=M:(L.attrs[Z]=$,L.css.push(K.replace(/#/g,F)),ie==="maxwidth"&&(D=!0),ie==="maxheight"&&(H=!0)))}D&&delete L.attrs.height,H&&delete L.attrs.width;let Q=n(60),X=i(u,"b64_quality").trim(),oe=X!==""?Number.parseInt(X,10)*.01:Q*.01;return Number.isNaN(oe)&&(oe=Q*.01),oe=Math.round(Math.min(1,Math.max(0,oe))*100)/100,Q>0&&(L.attrs.quality=String(oe)),L}function I(u,h){let A=u.attrs.width,T=A?`width:${/%$/.test(A)?A:`${Number.parseInt(A,10)}px`};`:"",S=In(u.src,{alt:u.attrs.alt??""},T),_=u.css.filter(M=>!/^(width|height):/.test(M)&&!/^(border|margin)[^:]*:0(px|%)?[ ;]/.test(M)).map(M=>M.replace(/object-fit:\s*contain;?/g,"")).filter(M=>M);return!h||!_.length?{html:S,estilos:_}:(_.some(M=>/^(margin|border)/.test(M))&&_.unshift("display:inline-block;"),{html:`<span style="${ne(_.join(""))}">${S}</span>`,estilos:_})}function N(u,h){return new Promise(A=>{if(!/^data:image\/(png|jpe?g|webp|bmp)/i.test(u)||!(h>0&&h<1))return A(u);let T=a();T.onload=()=>{try{let S=e.doc.createElement("canvas");S.width=T.naturalWidth,S.height=T.naturalHeight;let _=S.getContext("2d");if(!_)return A(u);_.fillStyle="#fff",_.fillRect(0,0,S.width,S.height),_.drawImage(T,0,0);let M=S.toDataURL("image/jpeg",h);A(M.length<u.length?M:u)}catch{A(u)}},T.onerror=()=>A(u),T.onabort=()=>A(u),T.src=u})}function B(u,h){try{let A=h.closest?.(".ck-widget"),T=A?u.editing.view.domConverter.mapDomToView(A):null;return T?u.editing.mapper.toModelElement(T):null}catch{return null}}function O(u,h,A){try{let T=B(u,h);if(!T||!/^image/.test(T.name))return!1;let S=T.name==="imageBlock"?"$root":"$block",_=u.data.toModel(u.data.processor.toView(A),S),M=null,L=H=>{if(!(M||!H.is?.("element"))){if(/^image/.test(H.name)){M=H;return}for(let Q of H.getChildren())L(Q)}};for(let H of _.getChildren())L(H);let D=M;return D?(u.model.change(H=>{if(D.name!==T.name){u.model.insertContent(_,u.model.createRangeOn(T));return}let Q=new Set;for(let[X]of D.getAttributes())Q.add(X);for(let X of Array.from(T.getAttributeKeys()))Q.has(X)||H.removeAttribute(X,T);for(let[X,oe]of D.getAttributes())H.setAttribute(X,oe,T)}),!0):!1}catch(T){return console.warn("[SEIPro] Formatar imagem (SEI 5):",T instanceof Error?T.message:T),!1}}async function q(u,h,A){let T=u,_=(A?B(T,A):null)?.name==="imageBlock",L=!A||A.getAttribute("src")!==h.src?Number.parseFloat(h.attrs.quality??""):Number.NaN;h.src=await N(h.src,L);let D=I(h,!_);if(A&&O(T,A,D.html)){_&&D.estilos.length&&r(Os);return}o.withEdit(u,()=>o.insertHtml(u,D.html))}function z(u,h,A){let T=!A||A.getAttribute("src")!==h.src,S=n(0),_=T&&S>0&&typeof t.qualityImages=="function";o.withEdit(u,()=>{if(A&&typeof A.setAttribute=="function"){A.setAttribute("src",h.src);for(let[M,L]of Object.entries(h.attrs))L!==""&&A.setAttribute(M,L);h.css.length&&A.setAttribute("style",h.css.join("")),_&&A.setAttribute(_o,"1")}else{let M=_?{...h.attrs,[_o]:"1"}:h.attrs;o.insertElement(u,In(h.src,M,h.css.join("")))}}),_&&setTimeout(()=>{try{for(let M of o.findInBody(u,"img")){if(!M.getAttribute(_o))continue;M.removeAttribute(_o);let L=M.getAttribute("quality");t.qualityImages?.(M,M,L?Number.parseFloat(L):S*.01)}}catch{}},0)}async function G(u,h,A){o.versao===5&&"model"in u?await q(u,h,A):z(u,h,A)}async function V(u,h,A,T){if(o.somenteLeitura(A))return o.recusarEscrita(),!1;let S=[...u.querySelectorAll("#b64_preview img.previewImage")];if(!S.length){let M=i(u,"b64_url").trim();if(!M)return r(Ns),!1;if(!xe(M)&&!/^data:image\//i.test(M))return r(qs),!1;let L=e.doc.createElement("img");L.setAttribute("src",M);let D=C(u,h,L,T);return D&&await G(A,D,T),!0}let _=!1;for(let M of S){if(xe(M.getAttribute("src")??""))continue;let L=C(u,h,M,T);L&&(await G(A,L,T),_=!0)}return _?!0:(r($s),!1)}let W=(u,h={})=>g("input",{type:"text",id:u,autocomplete:"off",...h}),k=(u,h)=>g("select",{id:u},...h.map(([A,T])=>g("option",{value:A},T)));function y(u,h){let T=u!==null&&typeof u=="object"&&("model"in u||"insertElement"in u||"getSelection"in u)?u:o.getInstance(u??null);if(!T)return;let S=typeof e.win.FileReader<"u",M=(h&&h.nodeType===1?h:null)??w(T),L={imgScal:1,lock:!0,autoW:"",autoH:"",ultimaUrl:""},D=W("b64_url",{spellcheck:"false",placeholder:"https://\u2026"}),H=S?ge({id:"b64_urlcheckbox"},"URL da Imagem:"):null,Q=[],X=null,oe=null;if(S){oe=g("input",{type:"file",id:"b64_file",accept:"image/*",multiple:!0,style:"display:none;"});let U=oe;X=g("div",{id:"b64_dropzone",class:"spro-zona dropFilePro",role:"button",tabindex:"0",...Tn(ee=>{ee.target?.getAttribute?.("id")!=="b64_file"&&typeof U.click=="function"&&U.click()})},g("span",{},"Arraste arquivos para c\xE1 ou clique para selecionar"),oe),Q.push(j(null,{},ge({id:"b64_filecheckbox",checked:"checked"},"Navegar neste computador:"),X)),Q.push(j(null,{para:"b64_url"},H,D))}else Q.push(j("URL da Imagem:",{para:"b64_url"},D));let ie=re(...Q,g("div",{id:"b64_loading",class:"spro-dica",role:"status","aria-live":"polite"}),g("div",{id:"b64_preview",class:"spro-previa lista dropFilePro","data-vazio":"Nenhuma imagem selecionada"}));ie.id="b64TabSource";let Z=W("b64_width"),me=W("b64_height"),ue=g("input",{type:"number",id:"b64_quality",min:"1",max:"100",value:String(vt(t.qualidadeImagens))}),ae=re(j("Texto Alternativo",{para:"b64_alt",largo:!0},W("b64_alt")),le("tres",j("Largura",{para:"b64_width"},Z),j("Altura",{para:"b64_height"},me),j(null,{},ge({id:"b64_lock",checked:"checked"},"Travar Propor\xE7\xF5es"))),le("tres",j("Margem Vertical",{para:"b64_vmargin"},W("b64_vmargin",{value:"0"})),j("Margem Horizontal",{para:"b64_hmargin"},W("b64_hmargin",{value:"0"})),j("Borda",{para:"b64_border"},W("b64_border",{value:"0"}))),le("tres",j("Largura M\xE1xima",{para:"b64_maxwidth"},W("b64_maxwidth",{value:"0"})),j("Altura M\xE1xima",{para:"b64_maxheight"},W("b64_maxheight",{value:"0"})),j("Alinhamento",{para:"b64_align"},k("b64_align",js))),le("tres",j("Qualidade da Imagem (1 = baixa / 100 = alta)",{para:"b64_quality"},ue),j("Filtro",{para:"b64_filter"},k("b64_filter",Qs)),j(null,{},g("div",{id:"b64_imglength",class:"spro-dica"}))));ae.id="b64TabProps";let R=Ce("b64",[["source","Imagem"],["props","Propriedades"]],{source:ie,props:ae}),$=g("button",{type:"button",class:"spro-botao primario"},M?"Aplicar":"Inserir"),F=g("div",{id:"dialogUploadImgBase64Pro",class:"spro-form seipro-b64-dialog"},g("div",{id:"b64Tabs"},R.barra,g("div",{},...R.paineis)),g("div",{class:"spro-dialogo-rodape"},$));X&&oe&&(X.addEventListener("dragover",U=>{U.preventDefault(),U.stopPropagation()}),X.addEventListener("drop",U=>{U.preventDefault(),U.stopPropagation(),f(F,L,U.dataTransfer?.files)}),oe.addEventListener("change",()=>f(F,L,oe?.files)));let K=()=>{let U=D.value.trim();if(H){let ee=H.querySelector("input");ee&&(typeof ee.checked=="boolean"?ee.checked=!!U:U?ee.setAttribute("checked","checked"):ee.removeAttribute("checked"))}!U||U===L.ultimaUrl||(L.ultimaUrl=U,p(F,L,U))};D.addEventListener("change",K),D.addEventListener("blur",K),d(F,"b64_lock")?.addEventListener("change",()=>{L.lock=Us(d(F,"b64_lock")),L.lock&&v(F,L,"width")});for(let U of["input","keyup"]){Z.addEventListener(U,()=>L.lock&&v(F,L,"width")),me.addEventListener(U,()=>L.lock&&v(F,L,"height"));for(let ee of["b64_vmargin","b64_hmargin","b64_border","b64_maxwidth","b64_maxheight"])d(F,ee)?.addEventListener(U,()=>b(F,ee))}M&&(E(F,L,M),o.versao===5&&P(F,M)),$.addEventListener("click",()=>{$.hasAttribute("disabled")||($.setAttribute("disabled",""),V(F,L,T,M).then(U=>{U&&J.fechar()}).catch(U=>r(`N\xE3o foi poss\xEDvel inserir a imagem: ${U instanceof Error?U.message:String(U)}`)).finally(()=>$.removeAttribute("disabled")))});let J=te(e.doc,{titulo:"Imagem",largura:760,conteudo:F});R.selecionar(M?"props":"source")}return{initDialogUploadImgBase64:()=>{},getDialogUploadImgBase64:()=>{},openDialogUploadImgBase64:y}}};function Ie(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelElement(t):null}function Ze(e,o){let t=o?.root?.rootName;return!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[t]?.somenteLeitura}var Vs='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V8h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H8V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M16.4 9.6l1.99 2a.75.75 0 0 1 0 1.06l-5.3 5.3a.75.75 0 0 1-.4.2l-2.4.4a.5.5 0 0 1-.57-.57l.4-2.4a.75.75 0 0 1 .2-.4l5.3-5.3a.75.75 0 0 1 1.06 0zm-.53 1.6l-4.6 4.6-.2 1.13 1.13-.2 4.6-4.6-.93-.93z"/></svg>',Gs='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V9h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H9V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M11 11h8v1.5h-8zM11 14h8v1.5h-8zM11 17h8v1.5h-8z"/><path d="M13 10h1.5v3.5H13zM16.5 13h1.5v3.5h-1.5zM13.5 16h1.5v3.5h-1.5z"/></svg>',Ws=".ck-widget_selected img, .image_selected img, img.ck-widget_selected";function Rn(e){let o=e.adaptador,t=e.win,r=f=>Y(e.doc,f),n=[{nome:"seiProFormatarImagem",label:"Formatar imagem (SEI Pro)",rotuloMenu:"Formatar Imagem",icone:Gs,executar:(f,w)=>{typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(f,w)}},{nome:"seiProEditarImagem",label:"Editar imagem (SEI Pro)",rotuloMenu:"Editar Imagem",icone:Vs,executar:(f,w)=>i(null,w)}];function a(f){let w=o.getSelectionElement(f);if(w){if(w.tagName?.toLowerCase()==="img")return w;let E=w.querySelector?.("img");if(E)return E;let C=w.closest?.("figure, .image, .image-inline, .ck-widget")?.querySelector("img");if(C)return C}try{let E=o.findInBody(f,Ws);if(E.length)return E[0]}catch{}try{let E=o.findInBody(f,"img");if(E.length===1)return E[0]}catch{}return null}function s(f,w,E){try{let P=w.closest(".ck-widget"),C=P?Ie(f,P):null;if(C?.hasAttribute("src"))return f.model.change(I=>I.setAttribute("src",E,C)),!0}catch{}return!1}function d(f,w,E,P){if(!w||!P)return;if(o.versao!==5){o.withEdit(f,()=>w.setAttribute("src",P));return}let C=!1;if(o.withEdit(f,()=>{C=s(f,w,P)}),C)return;let I=!1;try{o.transformBodyHtml(f,N=>{if(typeof N!="string"||!E)return N;let B=N.indexOf(E);return B===-1?N:(I=!0,N.slice(0,B)+P+N.slice(B+E.length))})}catch{}if(!I){try{w.setAttribute("src",P)}catch{}r("A imagem foi editada, mas a grava\xE7\xE3o no SEI 5 pode n\xE3o persistir. Verifique antes de salvar.")}}function i(f,w){if(!e.checkOpcao("editarimagens"))return;let E=f,P=E&&typeof E=="object"&&E.nodeType===void 0?E:o.getInstance(E??null);if(!P)return;let C=w||a(P),I=C?.getAttribute("src");if(!C||typeof I!="string"){r("Selecione uma imagem para editar.");return}if(o.somenteLeitura(P)){o.recusarEscrita();return}let N=Math.max(320,Math.min((t.innerWidth||905)-5,900)),B=Math.max(320,Math.min((t.innerHeight||700)-170,900)),O=!1,q=null,z=()=>q?.fechar(),G=y=>{y&&(o.somenteLeitura(P)?o.recusarEscrita():d(P,C,I,y)),z()},V=g("div",{id:"ImageEditorPro",style:`width:100%;height:${B}px;`}),W=g("button",{type:"button",id:"ImageEditorProAplicar",class:"spro-botao primario",onclick:()=>{let y=t.imgEditor;if(!y||typeof y.getCurrentImgData!="function")return z();G(y.getCurrentImgData()?.imageData?.imageBase64)}},"Aplicar");q=te(e.doc,{titulo:"Editar Imagem",conteudo:g("div",{style:`width:min(${N}px,calc(100vw - 80px));`},V,g("div",{class:"spro-barra fim"},W)),aoFechar:()=>{O=!0;try{t.imgEditor?.terminate?.()}catch{}t.imgEditor=null}});let k=()=>{if(O)return;let y=t.FilerobotImageEditor;if(typeof y>"u"){z(),r("N\xE3o foi poss\xEDvel carregar o editor de imagem.");return}let{TABS:u,TOOLS:h}=y,A=new y(V,{source:I,onSave:T=>G(T?.imageBase64),annotationsCommon:{fill:"#ff0000"},Text:{text:`${t.NAMESPACE_SPRO??""}...`},translations:{"toolbar.adjust":"Ajustes"},language:"pt",useBackendTranslations:!1,tabsIds:[u.ADJUST,u.ANNOTATE,u.FINETUNE,u.FILTERS,u.RESIZE,u.WATERMARK],defaultTabId:u.ADJUST,defaultToolId:h.TEXT,loadableDesignState:!1,observePluginContainerSize:!0});A.render({onClose:()=>{try{A.terminate?.()}catch{}z()}}),t.imgEditor=A,setTimeout(()=>{V.style.height=`${B}px`},500)};typeof t.checkLoadFileRobot=="function"?t.checkLoadFileRobot(k):k()}function c(f,w){try{let E=w.closest(".ck-widget"),P=E?Ie(f,E):null;P&&f.model.change(C=>C.setSelection(P,"on"))}catch{}}function l(f){let w=f.model.document.selection.getSelectedElement();if(!w?.is("element")||!/^image/.test(w.name))return null;let E=f.editing.mapper.toViewElement(w),P=E?f.editing.view.domConverter.mapViewToDom(E):null;return P?P.tagName==="IMG"?P:P.querySelector("img"):null}function m(f){if(!f?.ui||!f.plugins?.has("WidgetToolbarRepository"))return!1;let E=f.plugins.get("WidgetToolbarRepository")._toolbarDefinitions?.get("image");if(!E)return!1;let P=f.ui.componentFactory,C=n[0];if(!C||P.has(C.nome))return!0;let I=null;try{I=P.create("imageTextAlternative").constructor}catch{}if(!I)return!1;for(let B of n)P.add(B.nome,O=>{let q=new I(O);return q.set({label:B.label,icon:B.icone,tooltip:!0,withText:!1}),q.bind("isEnabled").to(f,"isReadOnly",z=>!z),q.on("execute",()=>B.executar(f,l(f))),q});let N=n.map(B=>B.nome);if(Array.isArray(E.itemsConfig)&&!E.itemsConfig.includes(N[0])&&E.itemsConfig.push("|",...N),E.initialized&&E.view?.items){let B=null;for(let O of E.view.items)if(O.element?.classList.contains("ck-toolbar__separator")){B=O;break}if(B)try{E.view.items.add(new B.constructor(f.locale))}catch{}for(let O of N)E.view.items.add(P.create(O))}return!0}function x(f){f?.model&&o.addContextMenu(f,w=>{let E=w&&(w.nodeType===1?w:w.parentElement),P=E?.closest?.(".ck-widget"),C=E?.tagName==="IMG"?E:P?.querySelector("img")??null;return!C||f.isReadOnly?[]:n.map(I=>({label:I.rotuloMenu,action:()=>{c(f,C),I.executar(f,C)}}))})}function v(){}function b(){return{imgEditor:null,openImageEditorPro:i,initDialogImageEditorPro:()=>{e.checkOpcao("editarimagens")&&void 0},getDialogImageEditorPro:v,menuImagemCK5Pro:x}}function p(){o.waitReady(3e4).then(f=>{o.versao!==5||!e.checkOpcao("editarimagens")||m(f)}).catch(()=>{})}return{globais:b,iniciar:p}}var Dn={id:"image-editor",globais:e=>Rn(e).globais(),iniciar:e=>Rn(e).iniciar()};var Nn="Nenhum documento encontrado! Confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet e tente novamente.",Ks="https://docs.google.com/feeds/download/documents/export/Export?id=",Js="https://docs.google.com/spreadsheets/d/e/";function $n(e){for(let o of[...e.childNodes])o.nodeType===8?o.parentNode?.removeChild(o):$n(o)}function qn(e){for(;e.firstChild;)e.parentNode?.insertBefore(e.firstChild,e);e.parentNode?.removeChild(e)}function Xs(e,o){let t=o(`<!doctype html><html><body>${e}</body></html>`),r=t.body;for(let n of r.querySelectorAll("link, script, style, meta"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("o\\:p"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a.msocomanchor"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll('div[style="mso-element:comment-list"]'))n.parentNode?.removeChild(n);$n(r);for(let n of r.querySelectorAll("p.MsoNormal")){let a=n.getAttribute("align")==="center"?"Texto_Centralizado":"Texto_Justificado_Recuo_Primeira_Linha";n.classList.remove("MsoNormal"),n.removeAttribute("align"),n.removeAttribute("style"),n.classList.add(a);for(let d of[...n.querySelectorAll("span")])qn(d);let s=(d,i,c)=>{if((d.textContent??"").replace(/\u00a0/g," ").trim()!==""||d.querySelector("*")){let l=t.createElement("span");l.setAttribute("style",i);let m=t.createElement(c);for(;d.firstChild;)m.append(d.firstChild);l.append(m),d.parentNode?.insertBefore(l,d),d.parentNode?.insertBefore(t.createTextNode(" "),d)}d.parentNode?.removeChild(d)};for(let d of[...n.querySelectorAll("del")])s(d,"color:#FF0000;","s");for(let d of[...n.querySelectorAll("ins")])s(d,"color:#0000FF;","u")}for(let n of[...r.querySelectorAll(".WordSection1")])qn(n);return r.innerHTML}function Zs(e,o){let t=o(e),r=t.body??t.documentElement;for(let n of r.querySelectorAll("link, script, style, meta, title"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a[href]")){let a=n.getAttribute("href")??"";if(a.includes("https://www.google.com/url?q="))try{let s=new URL(a).searchParams.get("q");s&&(a=s)}catch{}n.setAttribute("href",a),n.setAttribute("target","_blank"),n.setAttribute("rel","noreferrer")}return r.innerHTML}var On={id:"importar-doc",globais(e){let o=e.adaptador,t=e.win,r=E=>Y(e.doc,E),n=E=>new e.win.DOMParser().parseFromString(E,"text/html"),a=E=>(e.fetch??e.win.fetch.bind(e.win))(E),s=null;function d(){return t.mammoth?Promise.resolve():(s??=new Promise(E=>{let P=e.doc.createElement("script");P.src=`${e.base}js/lib/mammoth.browser.min.js`,P.onload=()=>E(),P.onerror=()=>E(),e.doc.head.append(P)}),s)}async function i(){return ko(e.doc),rr(Eo())("Substituir todo o conte\xFAdo atual do documento pelo conte\xFAdo importado?","Substituir","Voltar")}function c(E,P,C){let I=C??o.getInstance();I&&(o.withEdit(I,()=>{if(P.substituir)o.setData(I,E);else{let N=o.getSelectionParagraph(I);N?o.insertHtmlBefore(I,N,E):o.insertHtml(I,E)}}),setTimeout(()=>{l(I),t.enableButtonSavePro?.()},0))}function l(E){let P=E,C=P&&(P.model||P.name)?P:o.getInstance();C&&o.transformBodyHtml(C,I=>Xs(I,n))}async function m(E,P){let C=await E.arrayBuffer();return new TextDecoder(P?"windows-1252":"utf-8").decode(C)}async function x(E){return await d(),t.mammoth?(await t.mammoth.convertToHtml({arrayBuffer:await E.arrayBuffer()})).value:(r("Conversor de Word n\xE3o carregado. Tente novamente em instantes."),null)}async function v(E,P,C){let I=E.name.split(".").pop()?.toLowerCase()??"";if(I!=="docx"&&I!=="html"&&I!=="htm")return r("Formato n\xE3o suportado. Use um arquivo .docx ou .html"),!1;if(P.substituir&&!await i())return!1;try{let N=I==="docx"?await x(E):await m(E,P.windows1252);return N===null?!1:(c(N,P,C),P.trocarCampos&&setTimeout(()=>t.replaceDadosEditor?.(null),500),!0)}catch{return r("N\xE3o foi poss\xEDvel ler o arquivo. Confira se ele n\xE3o est\xE1 corrompido."),!1}}async function b(E,P,C,I){let N=I??o.getInstance();if(o.versao===4&&typeof t.loadGoogleDocs=="function"&&t.iframeEditor)return t.loadGoogleDocs(E,t.iframeEditor,P),!0;if(!N)return r("Editor n\xE3o encontrado."),!1;if(C&&!await i())return!1;try{let B=await a(E),O=B.ok?await B.text():"";return O?(c(Zs(O,n),{substituir:C},N),!0):(r(Nn),!1)}catch{return r(Nn),!1}}function p(E,P,C){let I=/\/d\/(.*?)(\/|$)/.exec(E);return I?b(`${Ks}${I[1]}&exportFormat=html`,"docs",P,C):(r("Endere\xE7o do documento inv\xE1lido!"),Promise.resolve(!1))}function f(E,P,C){let I=/\/e\/(.*?)(\/|$)/.exec(E);return I?b(`${Js}${I[1]}/pubhtml`,"sheets",P,C):(r("Endere\xE7o da planilha inv\xE1lido!"),Promise.resolve(!1))}function w(E){try{t.setParamEditor?.(E)}catch{}let P=o.getInstance(E);if(!P)return;d();let C=g("input",{type:"file",id:"fileInputImportHTMLDocx",accept:".docx,.html,.htm"}),I=(u,h,A)=>ge({id:u,...A?{checked:"checked"}:{}},h),N=re(j("Arquivo do computador",{para:"fileInputImportHTMLDocx",dica:"Aceita Word (.docx) e HTML (.html)."},C),j("Op\xE7\xF5es",{},I("replaceText","Substituir todo o documento pelo conte\xFAdo externo",!0),I("replaceTags","Substituir campos din\xE2micos no documento (se dispon\xEDvel)",!0),I("importWord","Corrigir erros de codifica\xE7\xE3o de documentos Word (acentos quebrados em .html)",!1))),B=g("input",{type:"text",id:"urlGDocs",placeholder:"https://docs.google.com/document/d/\u2026",autocomplete:"off",spellcheck:"false"}),O=re(j("Endere\xE7o do Google Docs",{para:"urlGDocs"},B),I("replaceTextDocs","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRDOC.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),q=g("input",{type:"text",id:"urlGSheets",placeholder:"https://docs.google.com/spreadsheets/d/e/\u2026",autocomplete:"off",spellcheck:"false"}),z=re(j("Endere\xE7o do Google Planilhas (Publicar na Web)",{para:"urlGSheets"},q),I("replaceTextSheets","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se a planilha est\xE1 publicada na web. O endere\xE7o publicado \xE9 diferente do endere\xE7o da planilha. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRPLANILHA.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),G="arquivo",V=Ce("imp",[["arquivo","Word ou HTML"],["docs","Google Docs"],["sheets","Google Planilhas"]],{arquivo:N,docs:O,sheets:z},u=>{G=u}),W=u=>Hn(e.doc.querySelector(`#${u}`)),k=g("button",{type:"button",class:"spro-botao primario"},"Inserir");k.addEventListener("click",()=>{(async()=>{let u=!1;if(G==="arquivo"){let h=C.files?.[0];if(!h)return void r("Escolha um arquivo .docx ou .html.");u=await v(h,{substituir:W("replaceText"),trocarCampos:W("replaceTags"),windows1252:W("importWord")},P)}else if(G==="docs"){let h=B.value.trim();if(!h)return void r("Informe o endere\xE7o do Google Docs.");u=await p(h,W("replaceTextDocs"),P)}else{let h=q.value.trim();if(!h)return void r("Informe o endere\xE7o da planilha publicada.");u=await f(h,W("replaceTextSheets"),P)}u&&y.fechar()})()});let y=te(e.doc,{titulo:"Inserir conte\xFAdo externo",largura:640,conteudo:g("div",{class:"spro-form"},V.barra,g("div",{},...V.paineis),g("div",{class:"spro-dialogo-rodape"},k))});V.selecionar("arquivo"),C.focus({preventScroll:!0})}return{importDocPro:w,getGoogleDocs:(E,P,C)=>p(E,_e(e.doc,"replaceTextDocs"),C),getGoogleSheets:(E,P,C)=>f(E,_e(e.doc,"replaceTextSheets"),C),importGoogleByUrl:(E,P,C)=>b(E,P,_e(e.doc,P==="sheets"?"replaceTextSheets":"replaceTextDocs"),C),handleFileImport:(E,P,C)=>E[0]?v(E[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},C):Promise.resolve(!1),converterDocxParaHtml:(E,P,C)=>E[0]?v(E[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:!1,windows1252:!1},C):Promise.resolve(!1),loadFileImportHTML:(E,P,C)=>E[0]?v(E[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},C):Promise.resolve(!1),loadFileImportEditor:(E,P,C)=>c(E,{substituir:_e(e.doc,"replaceText")},C),wordToSEI:l}}};function Hn(e){return e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1}function _e(e,o){let t=e.querySelector(`#${o}`);return t?Hn(t):o.startsWith("replaceText")}var Ys="https://latex.codecogs.com/png.latex?",el="https://pt.wikipedia.org/wiki/Ajuda:Guia_de_edi%C3%A7%C3%A3o/F%C3%B3rmulas_TeX",ol="https://editor.codecogs.com/",Bn={id:"latex",globais(e){let o=null,t=e.imagemParaDataUri??(i=>Io(e.win,i)),r=i=>Y(e.doc,i);function n(){let i=o;if(!i)return;let c=i.texto.value;i.geracao+=1;let l=i.geracao;if(i.previa.replaceChildren(),i.pronta=!1,i.falhou=!1,c==="")return;let m=g("img",{src:`${Ys}${encodeURI(c)}`});i.previa.append(m),t(m.getAttribute("src")??"").then(x=>{o!==i||i.geracao!==l||(m.setAttribute("src",x),m.className="img-base64",i.pronta=!0)},()=>{o===i&&i.geracao===l&&(i.falhou=!0)})}function a(){let i=o;if(!i)return!1;let c=i.texto.value;if(c==="")return r("Digite a equa\xE7\xE3o"),!1;if(i.falhou)return r("N\xE3o foi poss\xEDvel carregar a imagem da equa\xE7\xE3o"),!1;let l=i.previa.querySelector("img");if(!i.pronta||!l)return r("Aguarde a equa\xE7\xE3o carregar e tente de novo"),!1;let m=i.ed,x=`<img class="img-base64" src="${ne(l.getAttribute("src")??"")}" alt="${ne(c)}">`;return e.adaptador.withEdit(m,()=>e.adaptador.insertHtml(m,x)),!0}function s(i){let c=e.adaptador.getInstance(i);if(!c)return;let l=g("textarea",{id:"MathText",rows:"4",placeholder:"\\frac{a}{b} + \\sqrt{x^2}",spellcheck:"false"});l.addEventListener("input",n);let m=$e({id:"latexPreview"},{vazio:"A equa\xE7\xE3o aparece aqui"});m.classList.add("papel");let x=te(e.doc,{titulo:"Inserir Equa\xE7\xE3o",aoFechar:()=>{o=null},conteudo:Fe(Se("Equa\xE7\xE3o em LaTeX",l),m,ce("Consulte o ",g("a",{href:el,target:"_blank",rel:"noopener noreferrer"},"Guia de edi\xE7\xE3o/F\xF3rmulas TeX")," para utilizar a linguagem LaTeX. Se preferir, utilize um ",g("a",{href:ol,target:"_blank",rel:"noopener noreferrer"},"editor visual de equa\xE7\xF5es LaTeX"),"."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{a()&&x.fechar()}},"Inserir")))});o={ed:c,texto:l,previa:m,geracao:0,pronta:!1,falhou:!1};let v=String(e.win.getSelection?.()??"").trim();v!==""&&(l.value=v,n())}function d(){}return{updatePreviewLatex:n,openDialogLatex:s,getDialogLatex:d}}};var go="https://legis.seipro.app/v1",tl=50,rl={lei:"Lei","lei.complementar":"LC",decreto:"Dec","decreto.lei":"DecLei","medida.provisoria":"Mp","emenda.constitucional":"Ec","decreto.legislativo":"DecLeg",resolucao:"Res"};function nl(e){let o=String(e??""),t=o.split(","),r=/(\d{4})\s*$/.exec(o);return t.length>1&&r?`${(t[0]??"").trim()}, de ${r[1]}`:o}function al(e){let o=String(e??"").replace(/\s+/g," ").trim();for(;/\s*\([^()]*\)$/.test(o);)o=o.replace(/\s*\([^()]*\)$/,"").trim();return!o||o===o.toUpperCase()?"":o}var il=e=>xe(e)?e:"";function zn(e){return{sigla:e.tipo==="constituicao"?"Cf":(rl[e.tipo??""]??String(e.tipo??"").replace(/[^A-Za-z]/g,""))+String(e.numero??"").replace(/[^0-9-]/g,""),titulo:e.titulo||e.titulo_curto||"",curto:e.titulo_curto||nl(e.titulo),apelido:al(e.apelido),url:il(e.url||(e.urn?`https://normas.leg.br/?urn=${e.urn}`:"")),ementa:e.ementa||"",revogada:e.situacao==="revogada"}}function Fn(e,o){let t=ne,r=o?t(e.curto||e.titulo):t(e.titulo)+(e.apelido?`&nbsp;(${t(e.apelido)})`:""),n=e.url?` href="${t(e.url)}" target="_blank"`:"";return`<a class="ancoraSei legisSeiPro" data-norma="${t(e.sigla)}" data-normafull="${t(e.titulo)}" data-index="0"${n}>${r}</a>`}async function xt(e,o,t){let r=new URLSearchParams({per_page:String(tl)});for(let[d,i]of Object.entries(t))i!==""&&i!==null&&i!==void 0&&r.set(d,String(i));let n=await e(`${o}/normas?${r}`);if(!n.ok)throw new Error(`HTTP ${n.status}`);let a=await n.json(),s=(a?.itens??[]).map(zn);return{total:a?.total??s.length,normas:s}}async function yt(e,o,t,r=!1){let n=[];for(let s of t){let d=String(s??"").trim().slice(0,60);d&&!n.includes(d)&&n.push(d)}let a={};if(!n.length)return a;try{let s=await e(`${o}/normas/resolver`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refs:n.slice(0,200)})});if(!s.ok){if(r)throw new Error(`HTTP ${s.status}`);return a}let d=await s.json();for(let[i,c]of Object.entries(d?.resultados??{}))c&&(a[i]=zn(c))}catch(s){if(r)throw s}return a}var Et=e=>({ano:"exato",ate:"ate",apos:"apos"})[e]??"exato";function kt(e){let o=String(e??"").split(/[/-]/)[0]?.replace(/[^0-9]+/g,"");return o?Number.parseInt(o,10):""}function jn(e){let o=String(e??"").toLowerCase();return/emenda constitucional|\bec\b/.test(o)?"emenda.constitucional":/decreto legislativo/.test(o)?"decreto.legislativo":/lei complementar|\blc\b/.test(o)?"lei.complementar":/decreto-lei|decreto lei|\bdl\b/.test(o)?"decreto.lei":/medida provis[o\u00f3]ria|\bmp\b/.test(o)?"medida.provisoria":/decreto|\bdec\b/.test(o)?"decreto":/\blei\b/.test(o)?"lei":""}var sl=[["",""],["Lei","lei"],["Lei Complementar","lei.complementar"],["Decreto","decreto"],["Decreto-Lei","decreto.lei"],["Medida Provis\xF3ria","medida.provisoria"],["Emenda Constitucional","emenda.constitucional"],["Decreto Legislativo","decreto.legislativo"]],ll=[["",""],["No ano","ano"],["At\xE9 o ano de...","ate"],["Ap\xF3s o ano de...","apos"]],cl=[["",""],["ANTAQ","Antaq"],["Cade","Cade"],["PRF","PRF"],["TSE","Tse"],["TRE RR","Trerr"],["TJ RR","TJRR"],["CNJ","CNJ"]],dl=[["",""],["Acordo/Plano/Ato/Nota","acord"],["Ata e Certid\xF5es de Julgamento","atas"],["Constitui\xE7\xE3o Estadual","ce"],["Decreto Estadual","decest"],["Edital","Edit"],["Enunciado Administrativo","enumadm"],["Emenda Constitucional","ec"],["Emenda Regimental","er"],["Emendas","Emenda"],["Instru\xE7\xE3o Normativa","in"],["Instru\xE7\xE3o Normativa Conjunta","resconj"],["Lei Complementar Estadual","lce"],["Lei Estadual","leiest"],["Lei Municipal","leimun"],["Nota T\xE9cnica","nt"],["Orienta\xE7\xE3o Normativa","on"],["Portaria","port"],["Portaria Conjunta","portconj"],["Portaria Interministerial","portinter"],["Portaria Interinstitucional","portinst"],["Provimento","prov"],["Recomenda\xE7\xE3o","Rec"],["Regimento Interno","regim"],["Resolu\xE7\xE3o Normativa","rn"],["Resolu\xE7\xE3o","res"],["Resolu\xE7\xE3o Conjunta","resconj"],["S\xFAmula Administrativa","sum"]],ul=[["",""],["C\xF3digo Brasileiro de Aeron\xE1utica","Lei7565/1986"],["C\xF3digo Brasileiro de Telecomunica\xE7\xF5es","Lei4117/1962"],["C\xF3digo Civil","Lei10406/2002"],["C\xF3digo Comercial","Lei556/1850"],["C\xF3digo de Defesa do Consumidor","Lei8078/1990"],["Constitui\xE7\xE3o Federal","Cf"],["C\xF3digo Florestal","Lei12651/2012"],["Consolida\xE7\xE3o das Leis do Trabalho","DecLei5452/1943"],["C\xF3digo de \xC1guas","Dec24643/1934"],["C\xF3digo Eleitoral","Lei4737/1965"],["C\xF3digo de Minas","DecLei227/1967"],["C\xF3digo Penal","DecLei2848/1940"],["C\xF3digo de Processo Civil","Lei13105/2015"],["C\xF3digo Penal Militar","DecLei1001/1969"],["C\xF3digo de Processo Penal","DecLei3689/1941"],["C\xF3digo de Processo Penal Militar","DecLei1002/1969"],["C\xF3digo de Tr\xE2nsito Brasileiro","Lei9503/1997"],["C\xF3digo Tribut\xE1rio Nacional","Lei5172/1966"],["Estatuto da Crian\xE7a e do Adolescente","Lei8069/1990"],["Estatuto da Cidade","Lei10257/2001"],["Estatuto do Desarmamento","Lei10826/2003"],["Estatuto do Idoso","Lei10741/2003"],["Estatuto da Igualdade Racial","Lei12288/2010"],["Estatuto do \xCDndio","Lei6001/1973"],["Estatuto da Juventude","Lei12852/2013"],["Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte","LC123/2006"],["Estatuto dos Militares","Lei6880/1980"],["Estatuto dos Museus","Lei11904/2009"],["Estatuto da Advocacia e da Ordem dos Advogados do Brasil (OAB)","Lei8906/1994"],["Estatuto da Pessoa com Defici\xEAncia","Lei13146/2015"],["Estatuto dos Refugiados","Lei9474/1997"],["Estatuto da Terra","Lei4504/1964"],["Estatuto de Defesa do Torcedor","Lei10671/2003"]],Qn="Servi\xE7o de legisla\xE7\xE3o indispon\xEDvel no momento. Tente novamente mais tarde.",Un="Nenhuma legisla\xE7\xE3o encontrada";function pl(e){let o=e.replace(/(\r\n|\n|\r)/gm," ").trim();/[A-Z]/.test(o)&&o===o.toUpperCase()&&(o=o.charAt(0)+o.toLocaleLowerCase().slice(1));let t=o.length>170;return{curta:t?`${o.replace(/^(.{170}\S*)[\s\S]*/,"$1")}...`:o,completa:o,longa:t}}var Vn={id:"legis",globais(e){let o=e.adaptador,t=O=>Y(e.doc,O),r=(O,q)=>(e.fetch??e.win.fetch.bind(e.win))(O,q),n=[],a=null,s=0,d=null;function i(O,q){yt(r,go,O??[]).then(q)}function c(O,q){let z=q??o.getInstance();if(!z||!O)return;let G=o.findInBody(z,"a").some(W=>O.url&&W.getAttribute("href")===O.url||W.getAttribute("data-norma")===O.sigla),V=o.saveSelection(z);o.focus(z),V&&o.restoreSelection(z,V),o.withEdit(z,()=>{o.insertElement(z,Fn(O,G))})}function l(O,q){let z=q??d??o.getInstance();z&&yt(r,go,[O],!0).then(G=>{let V=G[String(O??"").trim()];if(!V)return t(Un);c(V,z)},()=>t(Qn))}function m(O,q){let z=pl(O.ementa),G=O.url?g("a",{class:"spro-link",href:O.url,target:"_blank",rel:"noopener noreferrer"},O.titulo," \u2197"):g("span",{},O.titulo),V=g("button",{type:"button",class:"spro-botao pequeno","data-legis-idx":String(q),onclick:()=>P(V)},"Adicionar"),W=y=>g("button",{type:"button",class:"spro-botao-texto",onclick:u=>C(u.currentTarget)},y),k=g("div",{class:O.revogada?"searchLegis_linha spro-resultado revogada":"searchLegis_linha spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},G,O.apelido?g("span",{class:"spro-resultado-apelido"},` (${O.apelido})`):null,O.revogada?g("span",{class:"spro-selo"},"Revogada"):null),V));return z.completa&&k.append(g("p",{class:"searchLegis_ementa spro-ementa"},`${z.curta} `,z.longa?W("mais"):null),g("p",{class:"searchLegis_ementafull spro-ementa",style:"display:none;"},`${z.completa} `,W("menos"))),k}let x=O=>g("div",{class:"spro-aviso-inline spro-resultado-aviso"},O);function v(O,q,z,G){n=q;let V=O.querySelector("#searchLegis_result");if(!V)return;let W=[];G&&W.push(x(G)),W.push(...q.map((y,u)=>m(y,u))),z>q.length?W.push(x(`Mostrando ${q.length} de ${z} resultados. Restrinja sua pesquisa.`)):q.length||W.push(x("Nenhum resultado encontrado :(")),V.replaceChildren(...W),V.style.display="";let k=O.querySelector("#searchLegis_load");k&&(k.style.display="none")}function b(O){let q=O.querySelector("#searchLegis_load");q&&(q.style.display="none"),t(Qn)}let p=(O,q)=>O.querySelector(`#${q}`)?.value??"",f=(O,q)=>{let z=O.querySelector("#searchLegis_load");z&&(z.style.display=q?"":"none")};function w(O){let q=O?.closest(".spro-legis")??e.doc.querySelector(".spro-legis");if(!q)return;let z=p(q,"legis_anoNorma").trim();f(q,!0);let G=q.querySelector("#searchLegis_result");G&&(G.style.display="none"),s+=1;let V=s;xt(r,go,{q:p(q,"legis_termoNorma").trim(),tipo:p(q,"legis_tipoNorma"),numero:kt(p(q,"legis_numeroNorma")),ano:z,periodo:z?Et(p(q,"legis_periodoNorma")):""}).then(W=>V===s&&v(q,W.normas,W.total),()=>V===s&&b(q))}function E(O,q,z,G,V,W){f(O,!0),s+=1;let k=s;xt(r,go,{tipo:q,numero:z,ano:G,periodo:G?Et(V):""}).then(({normas:y,total:u})=>{k===s&&(f(O,!1),y.length===1&&u<=1?(a?.(),c(y[0],W)):y.length?v(O,y,u||y.length,`H\xE1 ${u||y.length} normas com esse n\xFAmero. Escolha abaixo ou informe o ano.`):t(Un))},()=>k===s&&b(O))}function P(O){let q=n[Number.parseInt(O?.getAttribute("data-legis-idx")??"",10)];if(!q)return;let z=d??void 0;a?.(),c(q,z)}function C(O){let q=O?.closest(".searchLegis_linha"),z=q?.querySelector(".searchLegis_ementa"),G=q?.querySelector(".searchLegis_ementafull");if(!z||!G)return;let V=z.style.display==="none";z.style.display=V?"":"none",G.style.display=V?"none":""}function I(O,q,z,G=!1){return j(O,{para:q,largo:G},g("select",{id:q},...z.map(([V,W])=>g("option",{value:W},V===""?"Selecione\u2026":V))))}function N(O,q,z="text",G=!1){return j(O,{para:q,largo:G},g("input",{type:z,id:q,autocomplete:"off"}))}function B(O){let q=O??o.getInstance();if(!q)return;n=[];let z=[["federal","Legisla\xE7\xE3o Federal"],["infra","Norma Infralegal"],["lista","Lista de Normas"]],G=g("span",{id:"searchLegis_load",class:"spro-dica",style:"display:none;"},"Pesquisando\u2026"),V={federal:g("div",{class:"spro-form"},le("duas",I("Tipo de legisla\xE7\xE3o","legis_tipoNorma",sl),N("N\xFAmero","legis_numeroNorma","number"),I("Per\xEDodo da publica\xE7\xE3o","legis_periodoNorma",ll),N("Ano da publica\xE7\xE3o","legis_anoNorma","number"),N("Palavras-chave do conte\xFAdo","legis_termoNorma","text",!0)),g("div",{class:"spro-barra fim"},G,g("button",{type:"button",id:"searchLegis_uiElement",class:"spro-botao",title:"Pesquisar",onclick:S=>w(S.currentTarget)},"Pesquisar")),g("div",{id:"searchLegis_result",class:"spro-resultados",style:"display:none;"})),infra:g("div",{class:"spro-form"},le("duas",I("Autoridade signat\xE1ria","legis_orgaoInfraNorma",cl),I("Tipo de legisla\xE7\xE3o","legis_tipoInfraNorma",dl),N("N\xFAmero da norma","legis_numeroInfraNorma","number"))),lista:g("div",{class:"spro-form"},I("Nome da legisla\xE7\xE3o","legis_nomeNorma",ul))},W=Ce("legis",z,V),k=W.selecionar,y=g("div",{class:"spro-form spro-legis"},W.barra,g("div",{},...W.paineis),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let S=p(y,"legis_tipoNorma"),_=kt(p(y,"legis_numeroNorma")),M=p(y,"legis_tipoInfraNorma"),L=p(y,"legis_numeroInfraNorma"),D=p(y,"legis_nomeNorma");if(S!==""&&_!=="")return E(y,S,_,p(y,"legis_anoNorma").trim(),p(y,"legis_periodoNorma"),q);if(M!==""&&L!==""){let H=(L.includes("/")?L.split("/")[0]??"":L).replace(/[^0-9-]+/g,"");l(p(y,"legis_orgaoInfraNorma")+M+H,q)}else if(D!=="")l(D,q);else return t("Informe o tipo e o n\xFAmero da norma, ou escolha uma norma da lista.");a?.()}},"Inserir")));d=q;let u=te(e.doc,{titulo:"Adicionar link de legisla\xE7\xE3o",largura:640,conteudo:y,aoFechar:()=>{s+=1,d=null}});a=()=>u.fechar(),k("federal"),y.querySelector("#legis_tipoNorma")?.focus({preventScroll:!0});let h=o.getSelectedText(q)||"",A=jn(h),T=y.querySelector("#legis_tipoNorma");if(A&&T&&(T.value=A),/\d/.test(h)){let S=h.includes("/")?h.split("/")[0]??"":h;S=h.includes(",")?h.split(",")[0]??"":S;let _=y.querySelector("#legis_numeroNorma");_&&(_.value=/\d/.test(S)?S.replace(/\D/g,""):"");let M=/(?:\/|\bde\s+)(\d{4})\b/.exec(h),L=y.querySelector("#legis_anoNorma");M&&L&&(L.value=M[1]??"")}try{let S=e.win;e.verifyOpcao("substituiselecao")&&typeof S.setChosenInCke=="function"&&S.setChosenInCke()}catch{}}return{resolverNormasLegisPro:i,sendLegisSEI:l,insertLegisSEI:P,getLegisSEI(O){let q=o.getInstance(O);q&&B(q)},getSearchLegisMore:C,getSearchLegis:w,getDialogLegisSEI:()=>{}}}};function wt(e,o){let t=e.adaptador;return t.versao===5?t.getInstance():t.getAllInstances().find(r=>t.getBodyContainer(r)?.ownerDocument===o.ownerDocument)??t.getInstance()}function Ct(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelRange(e.editing.view.createRangeOn(t)):null}function Ye(e,o,t,r){let n=e.adaptador.versao===5?!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[r?.root?.rootName]?.somenteLeitura:e.adaptador.somenteLeitura(o);return n&&e.adaptador.recusarEscrita(),n}function Gn(e,o){return o.isConnected?!0:(Y(e.doc,"O link n\xE3o est\xE1 mais no documento."),!1)}function Wn(e,o){if(!Gn(e,o))return!1;let t=wt(e,o);if(!t)return!1;if(e.adaptador.versao===5){let r=t,n=Ct(r,o);return n?Ye(e,t,o,n)?!1:(r.model.change(a=>a.setSelection(n)),r.execute("unlink"),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Ye(e,t,o,null)?!1:(e.adaptador.withEdit(t,()=>o.replaceWith(...Array.from(o.childNodes))),!0)}function Kn(e,o,t,r){if(!Gn(e,o))return!1;let n=wt(e,o);if(!n)return!1;if(e.adaptador.versao===5){let a=n,s=Ct(a,o);return s?Ye(e,n,o,s)?!1:(a.model.change(d=>{d.setSelection(s),a.model.insertContent(d.createText(t,{linkHref:r}))}),!0):(Y(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Ye(e,n,o,null)?!1:(e.adaptador.withEdit(n,()=>{o.setAttribute("href",r),o.setAttribute("data-cke-saved-href",r),o.textContent=t}),!0)}function ml(e,o){let t=[],r=s=>{for(let d of Array.from(s.childNodes))d.nodeType===3?t.push(d):r(d)};r(e);let[n,...a]=t;if(!n){e.textContent=o;return}n.textContent=o;for(let s of a)s.parentNode?.removeChild(s)}function At(e,o){let t=0,r=[];for(let{a,texto:s}of o){let d=wt(e,a);if(d)if(e.adaptador.versao===5){let i=Ct(d,a);if(!i||Ye(e,d,a,i))continue;r.push({a,texto:s,intervalo:i,ed:d})}else{if(Ye(e,d,a,null))continue;ml(a,s),t+=1}}let n=r[0]?.ed;return n&&n.model.change(a=>{for(let{a:s,texto:d,intervalo:i}of[...r].reverse()){let c={},l=[...i.getItems?.()??[]].find(m=>typeof m.getAttributes=="function");if(l)for(let[m,x]of l.getAttributes())c[m]=x;c.linkHref=s.getAttribute("href")??"",a.remove(i),a.insertText(d,c,i.start),t+=1}}),t}var fl="position:fixed;z-index:2147483000;display:flex;gap:10px;align-items:center;max-width:90%;padding:6px 12px;font:13px sans-serif;background:#fff;color:#1155cc;border:1px solid #ccc;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.2);",Jn=new WeakMap,gl=e=>{let o=Jn.get(e);if(o)return o;let t={balao:null};return Jn.set(e,t),t},bl=e=>e.length>50?`${e.replace(/^(.{50}[^\s]*).*/,"$1")}...`:e;function Xn(e){let o=gl(e),t=v=>Y(e.doc,v);function r(v){let b=o.balao;if(b){if(!v){let p=!1;try{p=b.el.matches(":hover")}catch{p=!1}if(p)return}b.el.remove(),o.balao=null}}function n(){if(o.balao)return o.balao.link;let v=e.adaptador.getInstance();return(v?e.adaptador.getSelectionElement(v):null)?.closest("a[href]")??null}async function a(v){try{await(e.areaDeTransferencia??e.win.navigator.clipboard).writeText(v),t("Link copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o link")}}function s(v,b){r(!0);let p=v?.closest?.("a[href]"),f=p?.getAttribute("href")??"";if(!p||!xe(f))return;let w=g("a",{href:f,target:"_blank",rel:"noopener noreferrer",title:p.textContent??"",style:"color:inherit;text-decoration:underline;"},g("strong",{},bl(f))),E=(I,N,B)=>g("button",{type:"button",class:I,title:N,style:"background:none;border:0;color:#777;cursor:pointer;font:inherit;padding:0 2px;text-decoration:underline;",onclick:B},N),P=g("div",{class:"linkDisplayPro",style:fl},w,E("spro-copiar","Copiar",()=>void a(f)),E("spro-editar","Editar",()=>l()),E("spro-remover","Remover",()=>d()));e.doc.body.append(P),o.balao={el:P,link:p};let C=p.getBoundingClientRect?.();if(C){let I=p.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),N=P.getBoundingClientRect?.().width??0,B=Math.max(8,Math.min(C.left+(I?.left??0),(e.win.innerWidth||0)-N-8));P.style.left=`${B}px`,P.style.top=`${C.bottom+(I?.top??0)+4}px`}}function d(v,b){let p=n();p&&(Wn(e,p),r(!0))}function i(v,b){let p=n()?.getAttribute("href");p&&xe(p)&&e.win.open(p,"_blank","noopener,noreferrer")}function c(v,b){let p=n()?.getAttribute("href");p&&a(p)}function l(){let v=n();if(!v)return;let b=g("input",{type:"text",id:"linkProNome",autocomplete:"off"}),p=g("input",{type:"text",id:"linkProUrl",placeholder:"https://",autocomplete:"off",spellcheck:"false"});b.value=v.textContent??"",p.value=v.getAttribute("href")??"";let f=te(e.doc,{titulo:"Editar link",conteudo:Fe(Se("Texto do link",b),Se("Endere\xE7o (URL)",p),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=p.value.trim(),E=b.value.trim()||w;if(w==="")return t("Digite um link");if(ft.test(w))return t("O link informado \xE9 inv\xE1lido.");Kn(e,v,E,w)&&(r(!0),f.fechar())}},"Salvar")))})}function m(){e.adaptador.versao===5&&e.doc.addEventListener("mousedown",v=>{let b=v.target;if(!b||o.balao?.el.contains(b))return;let p=b.closest?.("a[href]");p&&b.closest(".ck-editor__editable_inline")&&e.checkOpcao("editarlinks")?s(p):r(!1)},!0)}return{globais:{showLinkTips:s,hideLinkTips:v=>r(!1),openLinkPro:i,removeLinkPro:d,copyLinkPro:c,editLinkPro:v=>l(),openDialogLinkPro:l,getDialogLinkPro:()=>{}},iniciar:m}}var Zn={id:"link-pro",globais:e=>Xn(e).globais,iniciar:e=>Xn(e).iniciar()};var St=300,Lo={pausa:500,assentar:900,espia:150,limiteDialogo:8e3},hl="\\d[\\d.\\-]{3,}\\d\\/(?:19|20)\\d{2}-\\d{2}",vl="00000.000000/0000-00",Yn="Converter n\xFAmeros SEI em links";function xl(e){return String(e).replace(/\d+|\D/g,o=>/\d/.test(o)?`\\d{${o.length}}`:o.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"))}function yl(e){return new RegExp(`\\b(${e.map(o=>`\\d{${o}}`).join("|")})\\b`,"g")}function El(e){return new RegExp(`(?<![\\w./]|\\d-)(?:${e.join("|")})(?![\\w]|[./-]\\d)`,"g")}function kl(e,o){let t=[];o.processo.lastIndex=0;for(let n=o.processo.exec(e);n!==null;n=o.processo.exec(e))t.push({numero:n[0],tipo:"processo",proprio:n[0]===o.processoAtual,inicio:n.index,fim:n.index+n[0].length});let r=t.slice();o.documento.lastIndex=0;for(let n=o.documento.exec(e);n!==null;n=o.documento.exec(e)){let a=n.index,s=a+n[0].length;r.some(d=>a<d.fim&&s>d.inicio)||t.push({numero:n[0],tipo:"documento",proprio:!1,inicio:a,fim:s})}return t.sort((n,a)=>n.inicio-a.inicio)}function Pt(e){let o={};for(let t of e)o[t.numero]=(o[t.numero]??0)+1;return o}function wl(e,o,t){let r=e.slice(Math.max(0,o-40),o).replace(/\s+/g," "),n=e.slice(t,t+40).replace(/\s+/g," ");return`${o>40?"...":""}${r}\u2039${e.slice(o,t)}\u203A${n}${t+40<e.length?"...":""}`}function Cl(e){let o=[],t=n=>{let a=n.pai??n.no,s=o.indexOf(a);return s===-1&&(o.push(a),s=o.length-1),s};return e.map(n=>({oc:n,chave:t(n)})).sort((n,a)=>n.chave!==a.chave?n.chave-a.chave:a.oc.inicio-n.oc.inicio).map(n=>n.oc)}var ea=e=>e===1?"n\xFAmero":"n\xFAmeros";function oa(e){return typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked")}function ta(e,o){e.checked=o,o?e.setAttribute("checked","checked"):e.removeAttribute("checked")}var Tt=e=>new Promise(o=>setTimeout(o,e)),Ro=(e,o)=>String(e).slice(0,o),ra={id:"link-sei-lote",globais(e){let o=e.adaptador,t=e.win,r=k=>Y(e.doc,k),n=()=>o.versao===5,a=!1,s=()=>e.win.location?.search??"";function d(){let k=t.dadosProcessoPro??{};if(k.propProcesso)return k;try{let y=new URLSearchParams(s()).get("id_procedimento"),u=typeof t.sessionStorageRestorePro=="function"?t.sessionStorageRestorePro("dadosSessionProcessoPro"):null;if(y&&Array.isArray(u)){for(let h of u)if(h?.propProcesso&&String(h.propProcesso.hdnIdProcedimento)===y)return h}}catch{}return k}function i(){let k=[],y=d().listDocumentos;for(let u of Array.isArray(y)?y:[]){let h=String(u?.nr_sei??"").replace(/\D/g,"");h.length>=5&&h.length<=12&&!k.includes(h.length)&&k.push(h.length)}return k.length?k.sort((u,h)=>u-h):[7,8]}function c(){let k=d().propProcesso;return k?String(k.txtProtocoloExibir||k.hdnProtocoloFormatado||"").trim():""}function l(){let k=c(),y=[hl];k.replace(/\D/g,"").length>=8&&y.unshift(xl(k));let u=i();return{tamanhos:u,processoAtual:k,exemploProcesso:k||vl,documento:yl(u),processo:El(y)}}let m=(k,y)=>kl(k,y).map(u=>({...u,trecho:wl(k,u.inicio,u.fim)}));function x(k){let y=[];try{y=Array.from(k.model.document.getRootNames())}catch{return[]}let u=e.win.INFRA_EDITOR_CONFIG?.rootsAttributes;return y.filter(h=>{if(h==="$graveyard"||u?.[h]?.somenteLeitura)return!1;let A=null;try{A=k.ui?.getEditableElement?.(h)}catch{A=null}return A??=e.doc.getElementById(h),!A?.classList.contains("ck-read-only")})}function v(k,y){let u=[];for(let h of x(k)){let A=k.model.document.getRoot(h);if(!A)continue;let T=k.model.createRangeIn(A).getItems();for(let S=T.next();!S.done;S=T.next()){let _=S.value;if(!_.is?.("$textProxy"))continue;let M=_.textNode?.parent,L=_.startOffset??0;for(let D of m(String(_.data??""),y))u.push({...D,pai:M,inicio:L+D.inicio,fim:L+D.fim})}}return u}function b(k){let y=o.getAllInstances().filter(u=>!o.somenteLeitura(u)&&!!o.getBodyContainer(u));return y.length?y:o.somenteLeitura(k)?[]:[k]}function p(k,y){for(let u of Array.from(k.childNodes))if(u.nodeType===3)y.push(u);else if(u.nodeType===1){let h=u.tagName.toLowerCase();h!=="a"&&h!=="script"&&h!=="style"&&p(u,y)}}function f(k,y){let u=[];for(let h of b(k)){let A=o.getBodyContainer(h);if(!A?.ownerDocument)continue;let T=[];p(A,T);for(let S of T)for(let _ of m(S.nodeValue??"",y))u.push({..._,inst:h,no:S})}return u}let w=(k,y)=>n()?v(k,y):f(k,y);function E(k){return n()?x(k).length===0:b(k).length===0}async function P(k){let y=t.INFRA_EDITOR_CONFIG?.sei?.urlBuscarProtocoloSei;if(!y)return{erro:"O SEI n\xE3o exp\xF4s o endere\xE7o de consulta de protocolo"};try{let u=new URLSearchParams(s()),h=`idProtocoloDigitado=${encodeURIComponent(k)}&idProcedimento=${encodeURIComponent(u.get("id_procedimento")??"")}&idDocumento=${encodeURIComponent(u.get("id_documento")??"")}`,T=await(e.fetch??e.win.fetch.bind(e.win))(new URL(y,e.win.location.href).href,{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"},body:h}),S=new TextDecoder("iso-8859-1").decode(await T.arrayBuffer()),_=new e.win.DOMParser().parseFromString(S,"text/xml"),M=_.querySelector("erro");if(M)return{erro:M.getAttribute("descricao")||"Protocolo n\xE3o encontrado."};let L={};for(let D of Array.from(_.querySelectorAll("complemento")))L[D.getAttribute("nome")??""]=D.textContent??"";return L.IdProtocolo?{idProtocolo:L.IdProtocolo,formatado:L.ProtocoloFormatado||k,identificacao:L.Identificacao||""}:{erro:"Resposta do SEI sem o identificador do protocolo"}}catch(u){return{erro:`Falha ao consultar o SEI: ${Ro(u,80)}`}}}async function C(k,y){let u=await P(y.numero);return u.erro||k.model.change(h=>{let A=h.createRange(h.createPositionAt(y.pai,y.inicio),h.createPositionAt(y.pai,y.fim)),T=h.createElement("SEILink",{id:`lnkSei${u.idProtocolo}`,text:u.formatado??y.numero});h.remove(A),h.insert(T,h.createPositionAt(y.pai,y.inicio))}),u}function I(k,y){let u=y.inst??k,h=t.CKEDITOR?.dom;if(!h||!y.no)throw new Error("CKEditor 4 indispon\xEDvel");u.focus();let A=new h.range(u.document),T=new h.text(y.no);A.setStart(T,y.inicio),A.setEnd(T,y.fim),u.getSelection()?.selectRanges([A]),o.execCommand(y.inst??k,"linkseiDialog")}async function N(){let k=Date.now()+Lo.limiteDialogo,y=()=>{try{return t.CKEDITOR?.dialog?.getCurrent()??null}catch{return null}};for(;y()&&Date.now()<=k;)await Tt(Lo.espia);try{y()?.hide()}catch{}}async function B(k){let y=t.alert,u=[];t.alert=h=>{u.push(String(h))};try{return{resultado:await k(),avisos:u}}finally{t.alert=y}}function O(k,y,u,h,A){let T=Pt(w(k,l()));for(let L of Object.keys(A))T[L]&&(T[L]=Math.max(0,T[L]-(A[L]??0)));let S=new Set(u.map(L=>L.numero)),_=h.length?String(h[0]).replace(/\s+/g," ").trim():"O SEI n\xE3o converteu este n\xFAmero",M=0;for(let L of y)(T[L.numero]??0)>0&&(T[L.numero]=(T[L.numero]??0)-1,M++,S.has(L.numero)||(u.push({numero:L.numero,motivo:_}),S.add(L.numero)));return{total:y.length,falhas:u,semLink:M}}async function q(k,y,u){let h=Cl(y),A=[],T=async()=>{for(let S of h){if(n()){let _=await C(k,S);_.erro&&A.push({numero:S.numero,motivo:_.erro})}else try{I(k,S),await N()}catch(_){A.push({numero:S.numero,motivo:Ro(_,90)})}await Tt(Lo.pausa)}};try{let S=await B(T);return await Tt(Lo.assentar),O(k,h,A,S.avisos,u)}catch(S){return O(k,h,A.concat([{numero:"-",motivo:Ro(S,90)}]),[],u)}}function z(k,y){let u=0,h=0;for(let T of k)T.tipo==="processo"&&h++;u=k.length-h;let A=[];return u&&A.push(g("strong",{},String(u)),` de documento (${y.tamanhos.join(" ou ")} d\xEDgitos, como os documentos deste processo)`),h&&(A.length&&A.push(" e "),A.push(g("strong",{},String(h))," de processo")),A}function G(k){let y=k.total-k.semLink,u=A=>`${A} ${A===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}`;if(!k.falhas.length){r(`${u(y)} em link.`);return}let h=g("div",{class:"spro-resultados",id:"linkSeiLoteFalhas"},...k.falhas.map(A=>g("div",{class:"spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},A.numero,g("span",{class:"spro-selo aviso"},A.motivo))))));te(e.doc,{titulo:Yn,largura:560,conteudo:re(g("div",{id:"linkSeiLoteResumo"},ce(`${y} de ${k.total} ${k.total===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}.`)),g("p",{class:"spro-subtitulo"},"Ficaram sem link"),h)})}function V(k,y,u,h,A){let T=y.some(Z=>Z.proprio),S=y.map((Z,me)=>ge({class:"linkSeiLoteItem","data-i":String(me),...Z.proprio?{}:{checked:"checked"}},g("span",{class:"spro-item-corpo"},g("b",{},Z.numero),g("small",{},Z.proprio?"este processo":Z.tipo),g("span",{class:"spro-trecho"},Z.trecho)))),_=g("div",{class:"spro-checklist",id:"linkSeiLoteLista"},...S),M=()=>Array.from(_.querySelectorAll("input.linkSeiLoteItem")),L=g("span",{id:"linkSeiLoteContagem",class:"spro-dica"}),D=()=>{let Z=M().filter(oa).length;L.textContent=`${Z} de ${y.length} marcados`};_.addEventListener("change",D),D();let H=Re("Marcar todos",()=>{for(let Z of M())ta(Z,!0);D()},{id:"linkSeiLoteTodos"}),Q=Re("Desmarcar todos",()=>{for(let Z of M())ta(Z,!1);D()},{id:"linkSeiLoteNenhum"}),X=g("button",{type:"button",class:"spro-botao primario",id:"linkSeiLoteConverter"},"Converter"),oe=re(ce("Encontrei ",g("strong",{},String(y.length)),` ${ea(y.length)} neste texto: `,...z(y,u),"."),ce(`Desmarque o que n\xE3o for documento ou processo do SEI.${T?" O n\xFAmero deste pr\xF3prio processo vem desmarcado.":""} Cada n\xFAmero marcado \xE9 uma consulta ao servidor.`),A>0?ce(`Foram listadas as primeiras ${St} ocorr\xEAncias; converta e abra de novo para tratar as ${A} restantes.`):null,g("div",{class:"spro-barra"},g("div",{class:"spro-linha"},H,Q),L),_,g("div",{class:"spro-barra fim"},X));oe.id="linkSeiLoteBox";let ie=te(e.doc,{titulo:Yn,largura:620,conteudo:oe});X.addEventListener("click",()=>{let Z=M().filter(oa).map(ae=>y[Number.parseInt(ae.getAttribute("data-i")??"",10)]).filter(ae=>!!ae);if(ie.fechar(),!Z.length)return;let me=Pt(Z),ue={};for(let ae of Object.keys(h))ue[ae]=(h[ae]??0)-(me[ae]??0);a=!0,r(`Convertendo ${Z.length} ${ea(Z.length)}...`),q(k,Z,ue).then(G).catch(ae=>r(`N\xE3o foi poss\xEDvel converter: ${Ro(ae,90)}`)).finally(()=>{a=!1})})}function W(k){let y=o.getInstance(k);if(!y)return;if(a){r("J\xE1 h\xE1 uma convers\xE3o em andamento. Aguarde o fim para iniciar outra.");return}if(E(y)){o.recusarEscrita();return}let u=l(),h=w(y,u);if(!h.length){r(`Nenhum n\xFAmero de documento (${u.tamanhos.join(" ou ")} d\xEDgitos) ou de processo (como ${u.exemploProcesso}) foi encontrado no texto. Os que j\xE1 s\xE3o link n\xE3o entram na conta.`);return}let A=Pt(h),T=Math.max(0,h.length-St);T&&(h=h.slice(0,St)),V(y,h,u,A,T)}return{converterNumerosSeiEmLotePro:W}}};var na="spro_estilos_frequentes_v1";function eo(e){if(!e)return{};try{let o=e.getItem(na);if(!o)return{};let t=JSON.parse(o);if(!t||typeof t!="object"||Array.isArray(t))return{};let r={};for(let[n,a]of Object.entries(t))if(typeof a=="number"&&a>0)r[n]={count:Math.floor(a),last:0};else if(a&&typeof a=="object"){let s=a;typeof s.count=="number"&&s.count>0&&(r[n]={count:Math.floor(s.count),last:typeof s.last=="number"?s.last:0})}return r}catch{return{}}}function oo(e,o,t=Date.now()){let r=String(e??"").trim();if(!r||!o)return;let n=eo(o);n[r]={count:(n[r]?.count??0)+1,last:t};try{o.setItem(na,JSON.stringify(n))}catch{}}function bo(e,o,t=8){let r=[],n=new Set;for(let c of e){let l=String(c??"").trim();!l||n.has(l)||(n.add(l),r.push(l))}let a=new Map(r.map((c,l)=>[c,l])),s=t>0?r.filter(c=>(o[c]?.count??0)>0):[];s.sort((c,l)=>{let m=o[c],x=o[l];return x.count-m.count||x.last-m.last||(a.get(c)??0)-(a.get(l)??0)});let d=s.slice(0,t),i=new Set(d);return{frequentes:d,outros:r.filter(c=>!i.has(c))}}var de="spro-mini-toolbar",aa="seipro-mini-toolbar-css",to=8,ia=10,Al=160,Do={left:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],center:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],right:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],justify:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]]},ro={seta:{formas:[["path",{d:"m6 9 6 6 6-6"}]],traco:"2"},outdent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m7 9.5-3 2.5 3 2.5"}]]},indent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m4 9.5 3 2.5-3 2.5"}]]},numberedList:{formas:[["path",{d:"M10 6h10M10 12h10M10 18h10"}],["path",{d:"M4 6h1.5v4M4 10h3M4 15.5c0-.8.7-1.5 1.5-1.5s1.5.6 1.5 1.4c0 1-3 2.6-3 2.6h3"}]]},bulletedList:{formas:[["path",{d:"M9 6h11M9 12h11M9 18h11"}],["circle",{cx:"5",cy:"6",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"12",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"18",r:"1.1",fill:"currentColor",stroke:"none"}]]},bold:{formas:[["path",{d:"M7 5h6a3.5 3.5 0 0 1 0 7H7z"}],["path",{d:"M7 12h7a3.5 3.5 0 0 1 0 7H7z"}]],traco:"2.2"},italic:{formas:[["path",{d:"M10 5h8M6 19h8M14 5l-4 14"}]],traco:"1.9"},underline:{formas:[["path",{d:"M7 5v6a5 5 0 0 0 10 0V5"}],["path",{d:"M5 19h14"}]]},left:{formas:Do.left},center:{formas:Do.center},right:{formas:Do.right},justify:{formas:Do.justify},corTexto:{formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#cc0000",stroke:"none"}]],traco:"2"},corFundo:{formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#f1c232",stroke:"none"}]]}},Sl=[{nome:"Autom\xE1tico",valor:""},{nome:"Preto",valor:"#000000"},{nome:"Cinza escuro",valor:"#434343"},{nome:"Cinza",valor:"#666666"},{nome:"Vermelho escuro",valor:"#990000"},{nome:"Vermelho",valor:"#cc0000"},{nome:"Laranja",valor:"#e69138"},{nome:"Verde",valor:"#38761d"},{nome:"Azul",valor:"#1155cc"},{nome:"Azul escuro",valor:"#0b5394"},{nome:"Roxo",valor:"#674ea7"}],Pl=[{nome:"Sem cor",valor:""},{nome:"Amarelo",valor:"#ffff00"},{nome:"Amarelo suave",valor:"#fff2cc"},{nome:"Verde suave",valor:"#d9ead3"},{nome:"Ciano suave",valor:"#d0e0e3"},{nome:"Azul suave",valor:"#cfe2f3"},{nome:"Roxo suave",valor:"#d9d2e9"},{nome:"Rosa suave",valor:"#f4cccc"},{nome:"Cinza claro",valor:"#e6e6e6"}],ho={bold:{ck5:"bold",ck4:"bold",titulo:"Negrito"},italic:{ck5:"italic",ck4:"italic",titulo:"It\xE1lico"},underline:{ck5:"underline",ck4:"underline",titulo:"Sublinhado"},numberedList:{ck5:"numberedList",ck4:"numberedlist",titulo:"Lista numerada"},bulletedList:{ck5:"bulletedList",ck4:"bulletedlist",titulo:"Lista com marcadores"},outdent:{ck5:"outdent",ck4:"outdent",titulo:"Diminuir recuo"},indent:{ck5:"indent",ck4:"indent",titulo:"Aumentar recuo"}};function Tl(e,o,t,r,n){let a=o||260,s=t||70,d=e.left+e.width/2-a/2;d=Math.max(to,Math.min(d,Math.max(to,r-a-to)));let i=e.top-s-ia,c=i>=to?i:Math.min(e.bottom+ia,Math.max(to,n-s-to));return{left:Math.round(d),top:Math.round(c)}}var Ml=[`#${de} { --mb-fundo: var(--spro-fundo, #ffffff); --mb-hover: var(--spro-fundo-3, #edf2fa); --mb-ativo-fundo: var(--spro-destaque-medio, #d3e3fd); --mb-ativo-cor: var(--spro-destaque, #0b57d0); --mb-texto: var(--spro-texto, #202124); --mb-suave: var(--spro-suave, #5f6368); --mb-borda: var(--spro-borda, #dadce0); position: fixed; z-index: calc(var(--ck-z-panel, 1000) - 1); display: none; flex-direction: column; gap: 3px; padding: 5px 6px; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 12px; box-shadow: 0 6px 22px rgba(0,0,0,.16); font: 500 12px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; user-select: none; }`,`html.dark-mode #${de}, .dark-mode #${de}, [data-spro-tema="escuro"] #${de} { --mb-fundo: var(--spro-fundo, #1f242b); --mb-hover: var(--spro-fundo-3, #2d343e); --mb-ativo-fundo: var(--spro-destaque-medio, rgba(121,172,255,.22)); --mb-ativo-cor: var(--spro-destaque, #79acff); --mb-texto: var(--spro-texto, #e6edf3); --mb-suave: var(--spro-suave, #9aa4b2); --mb-borda: var(--spro-borda, #363e49); box-shadow: 0 8px 24px rgba(0,0,0,.45); }`,`#${de}.spro-mb-visivel { display: flex; }`,`#${de} .spro-mb-linha { display: flex; align-items: center; gap: 2px; }`,`#${de} .spro-mb-sep { width: 1px; height: 18px; background: var(--mb-borda); margin: 0 3px; flex: none; }`,`#${de} .spro-mb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 3px; height: 28px; min-width: 28px; padding: 0 5px; border: 1px solid transparent; border-radius: 7px; background: transparent; color: var(--mb-texto); cursor: pointer; font: inherit; }`,`#${de} .spro-mb-btn:hover:not(:disabled) { background: var(--mb-hover); }`,`#${de} .spro-mb-btn:disabled { opacity: .4; cursor: default; }`,`#${de} .spro-mb-btn.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${de} .spro-mb-btn svg { width: 16px; height: 16px; flex: none; }`,`#${de} .spro-mb-btn svg.spro-mb-caret { width: 11px; height: 11px; opacity: .75; }`,`#${de} .spro-mb-estilo { min-width: 118px; max-width: 156px; justify-content: space-between; padding: 0 7px; border-color: var(--mb-borda); border-radius: 8px; }`,`#${de} .spro-mb-estilo-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; flex: 1; }`,`#${de} .spro-mb-popover { position: absolute; top: calc(100% + 5px); left: 0; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.2); padding: 6px; }`,`#${de}.spro-mb-embaixo .spro-mb-popover { top: auto; bottom: calc(100% + 5px); }`,`#${de} .spro-mb-lista-estilos { width: 240px; max-height: 240px; overflow-y: auto; overscroll-behavior: contain; }`,`#${de} .spro-mb-grupo-titulo { display: block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--mb-suave); padding: 6px 8px 3px; }`,`#${de} .spro-mb-item-estilo { display: block; box-sizing: border-box; width: 100%; min-height: 28px; margin: 1px 0; text-align: left; border: 0; border-radius: 6px; background: transparent; color: var(--mb-texto); padding: 5px 8px; font: 400 12.5px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`,`#${de} .spro-mb-item-estilo:hover, #${de} .spro-mb-item-estilo:focus-visible { background: var(--mb-hover); }`,`#${de} .spro-mb-item-estilo.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${de} .spro-mb-grade-cores { display: grid; grid-template-columns: repeat(5, 22px); gap: 5px; }`,`#${de} .spro-mb-cor { width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--mb-borda); cursor: pointer; padding: 0; }`,`#${de} .spro-mb-cor-limpar { grid-column: 1 / -1; height: 24px; border-radius: 6px; border: 1px solid var(--mb-borda); background: transparent; color: var(--mb-texto); font-size: 11px; cursor: pointer; }`,`#${de} .spro-mb-alinhar { display: flex; gap: 3px; }`].join(`
`);function Il(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function sa(e,o,t){try{if(e===5){let n=o?.commands?.get?.(ho[t].ck5);return{habilitado:!!n?.isEnabled,ativo:!!n?.value}}let r=o?.getCommand?.(ho[t].ck4);return!r||o.readOnly?{habilitado:!1,ativo:!1}:{habilitado:r.state!==0,ativo:r.state===1}}catch{return{habilitado:!1,ativo:!1}}}function ua(e){let o=[];try{e?.getStylesSet?.(t=>{Array.isArray(t)&&(o=t)})}catch{}return o.filter(t=>typeof t?.name=="string"&&t.name.trim())}function la(e,o){let t={nomes:[],atual:"",habilitado:!1};try{if(e.adaptador.versao===5){let d=o?.commands?.get?.("estilo"),i=Il(o,"EstiloEditing");if(d&&i?.getEstilosPermitidos){let m=o.model.document.selection.anchor?.root?.rootName,x=i.getEstilosPermitidos(m).map(v=>v.nome);return{nomes:x,atual:typeof d.value=="string"?d.value:"",habilitado:!!d.isEnabled&&x.length>0}}let c=o?.commands?.get?.("style"),l=o?.config?.get?.("style.definitions");if(c&&Array.isArray(l)){let m=l.map(v=>v?.name).filter(v=>typeof v=="string"&&!!v),x=Array.isArray(c.value)&&typeof c.value[0]=="string"?c.value[0]:"";return{nomes:m,atual:x,habilitado:!!c.isEnabled&&m.length>0}}return t}let r=ua(o),a=(e.adaptador.getSelectionParagraph(o)?.getAttribute("class")??"").trim().split(/\s+/)[0]??"",s=a?r.find(d=>d.attributes?.class===a)?.name??a:"";return{nomes:r.map(d=>d.name),atual:s,habilitado:!o?.readOnly&&r.length>0}}catch{return t}}function _l(e,o,t){try{if(e.adaptador.versao===5){let s=o?.commands?.get?.("estilo");if(s)return s.isEnabled?(o.execute("estilo",t),o.editing?.view?.focus?.(),s.value===t):!1;let d=o?.commands?.get?.("style");return d?.isEnabled?(o.execute("style",{styleName:t}),o.editing?.view?.focus?.(),Array.isArray(d.value)&&d.value.includes(t)):!1}if(o?.readOnly)return!1;let r=ua(o).find(s=>s.name===t);if(!r)return!1;e.adaptador.withEdit(o,()=>e.adaptador.applyStyle(o,r));let n=r.attributes?.class,a=!n||(e.adaptador.getSelectionParagraph(o)?.classList.contains(n)??!1);return a&&e.verifyOpcao("estilosfrequentes")&&oo(t,e.win.localStorage),a}catch{return!1}}function Ll(e,o,t,r){if(e.adaptador.versao===5){if(!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled)return;o.execute(t==="fundo"?"fontBackgroundColor":"fontColor",r?{value:r}:{});return}let n=e.win.CKEDITOR?.style;if(!n||o?.readOnly)return;let a=t==="fundo"?"background-color":"color";e.adaptador.withEdit(o,()=>{r?o.applyStyle(new n({element:"span",styles:{[a]:r}})):o.removeStyle(new n({element:"span",styles:{[a]:"#(color)"}},{color:"inherit"}))})}function ca(e,o,t){try{if(e.adaptador.versao===5)return!!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled;let r=t==="fundo"?"BGColor":"TextColor";return!o?.readOnly&&!!e.win.CKEDITOR?.style&&!!(o?.ui?.items?.[r]??o?.ui?.get?.(r))}catch{return!1}}var da="http://www.w3.org/2000/svg";function Rl(e){let o=e.doc,t=e.adaptador,r=null,n=null,a=null,s=null,d=null,i=!1,c=[],l=new WeakSet,m=!1;function x(){!i||m||(m=!0,setTimeout(()=>{if(m=!1,!!i)try{C()}catch{}},0))}function v(k){if(!(!k||typeof k!="object"||l.has(k)))try{t.on(k,"change",x),l.add(k)}catch{}}function b(k,y){let u=o.createElementNS(da,"svg"),h={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":k.traco??"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false"};y&&(h.class=y);for(let[A,T]of Object.entries(h))u.setAttribute(A,T);for(let[A,T]of k.formas){let S=o.createElementNS(da,A);for(let[_,M]of Object.entries(T))S.setAttribute(_,M);u.appendChild(S)}return u}function p(k){k.addEventListener("mousedown",y=>{y.preventDefault(),y.stopPropagation()})}function f(k,y,u,h="",A=!1){let T=o.createElement("button");return T.type="button",T.className=`spro-mb-btn${h?` ${h}`:""}`,T.title=k,T.setAttribute("aria-label",k),p(T),T.addEventListener("click",S=>{S.preventDefault(),S.stopPropagation(),T.disabled||u(T)}),y&&T.appendChild(b(y)),A&&T.appendChild(b(ro.seta,"spro-mb-caret")),T}function w(){n?.remove(),n=null}function E(k,y){let u=n?.__ancora===k;if(w(),u||!r)return;let h=o.createElement("div");h.className="spro-mb-popover",h.__ancora=k,p(h),y(h),r.appendChild(h),n=h;let A=Math.max(0,(r.offsetWidth||0)-(h.offsetWidth||0));h.style.left=`${Math.min(k.offsetLeft||0,A)}px`}function P(){if(!a||!s)return;let k=la(e,d);a.textContent=k.atual||"Estilo",s.disabled=!k.habilitado}function C(){for(let k of c)k();P()}function I(k){w();let{habilitado:y}=sa(t.versao,d,k);if(y){try{t.versao===5?d.execute(ho[k].ck5):d.execCommand(ho[k].ck4)}catch(u){console.warn("[SEIPro] mini barra:",u)}C()}}function N(k){let y=f(ho[k].titulo,ro[k],()=>I(k));return y.dataset.comando=k,c.push(()=>{let u=sa(t.versao,d,k);y.disabled=!u.habilitado,y.classList.toggle("is-active",u.ativo),y.setAttribute("aria-pressed",String(u.ativo))}),y}function B(k){E(k,y=>{let u=o.createElement("div");u.className="spro-mb-lista-estilos",u.setAttribute("role","listbox");let{nomes:h,atual:A}=la(e,d),T=e.verifyOpcao("estilosfrequentes")?bo(h,eo(e.win.localStorage)):{frequentes:[],outros:h},S=(_,M)=>{if(M.length){if(_){let L=o.createElement("div");L.className="spro-mb-grupo-titulo",L.textContent=_,u.appendChild(L)}for(let L of M){let D=o.createElement("button");D.type="button",D.className=`spro-mb-item-estilo${L===A?" is-active":""}`,D.setAttribute("role","option"),D.textContent=L,D.title=L,p(D),D.addEventListener("click",H=>{H.preventDefault(),H.stopPropagation(),w(),_l(e,d,L)&&C()}),u.appendChild(D)}}};T.frequentes.length?(S("Mais usados",T.frequentes),S("Demais estilos",T.outros)):S("",T.outros),y.appendChild(u)})}function O(k,y){E(k,u=>{let h=o.createElement("div");h.className="spro-mb-grade-cores";for(let A of y==="fundo"?Pl:Sl){let T=o.createElement("button");T.type="button",A.valor?(T.className="spro-mb-cor",T.style.backgroundColor=A.valor,T.title=A.nome,T.setAttribute("aria-label",A.nome)):(T.className="spro-mb-cor-limpar",T.textContent=A.nome),p(T),T.addEventListener("click",S=>{S.preventDefault(),S.stopPropagation(),w(),Ll(e,d,y,A.valor)}),h.appendChild(T)}u.appendChild(h)})}function q(k){let y=[["left","Alinhar \xE0 esquerda"],["center","Centralizar"],["right","Alinhar \xE0 direita"],["justify","Justificar"]];E(k,u=>{let h=o.createElement("div");h.className="spro-mb-alinhar";for(let[A,T]of y)h.appendChild(f(T,ro[A],()=>{w(),e.win.setAlignText?.(null,A)}));u.appendChild(h)})}function z(){if(r?.isConnected)return r;if(!o.getElementById(aa)){let _=o.createElement("style");_.id=aa,_.textContent=Ml,(o.head||o.documentElement).appendChild(_)}c.length=0;let k=o.createElement("div");k.id=de,k.setAttribute("data-spro-ui",""),k.setAttribute("role","toolbar"),k.setAttribute("aria-label","Formata\xE7\xE3o r\xE1pida"),p(k);let y=()=>{let _=o.createElement("span");return _.className="spro-mb-sep",_},u=o.createElement("div");u.className="spro-mb-linha",s=f("Estilo do par\xE1grafo",null,_=>B(_),"spro-mb-estilo",!0),a=o.createElement("span"),a.className="spro-mb-estilo-txt",a.textContent="Estilo",s.insertBefore(a,s.firstChild),u.append(s,y(),N("outdent"),N("indent"),y(),N("numberedList"),N("bulletedList"));let h=o.createElement("div");h.className="spro-mb-linha";let A=f("Alinhar texto",ro.justify,_=>q(_),"",!0);c.push(()=>{A.disabled=typeof e.win.setAlignText!="function"});let T=f("Cor de fundo",ro.corFundo,_=>O(_,"fundo"),"",!0),S=f("Cor do texto",ro.corTexto,_=>O(_,"texto"),"",!0);return c.push(()=>{T.disabled=!ca(e,d,"fundo"),S.disabled=!ca(e,d,"texto")}),h.append(N("bold"),N("italic"),N("underline"),y(),A,y(),T,S),k.append(u,h),o.body.appendChild(k),r=k,k}function G(){w(),r?.classList.remove("spro-mb-visivel"),i=!1}function V(k,y){d=k,v(k);let u=z();w(),C(),u.classList.add("spro-mb-visivel");let h=e.win.innerWidth||1200,A=e.win.innerHeight||800,T=Tl(y,u.offsetWidth||268,u.offsetHeight||72,h,A);u.style.left=`${T.left}px`,u.style.top=`${T.top}px`,u.classList.toggle("spro-mb-embaixo",T.top>A/2),i=!0}function W(k){let y=k===o?e.win.getSelection?.():k.getSelection?.();if(!y||y.rangeCount===0||y.isCollapsed||!String(y).trim())return null;let u=y.anchorNode,h=u?.nodeType===1?u:u?.parentElement??null;if(!h)return null;let A=null,T=null;if(t.versao===5){if(!h.closest(".ck-editor__editable_inline")||h.closest(".ck-read-only, .infra-editor__readonly")||(A=t.getInstance(),!A||t.somenteLeitura(A)))return null}else{if(A=t.getAllInstances().find(D=>t.getBodyContainer(D)?.ownerDocument===k)??null,!A||t.somenteLeitura(A))return null;T=k.defaultView?.frameElement??null}let S=y.getRangeAt(0).getBoundingClientRect?.();if(!S||S.width===0&&S.height===0)return null;let _=T?.getBoundingClientRect?.(),M=_?.left??0,L=_?.top??0;return{ed:A,rect:{left:S.left+M,top:S.top+L,bottom:S.bottom+L,width:S.width,height:S.height}}}return{get elemento(){return r},get visivel(){return i},mostrar:V,ocultar:G,avaliar(k){let y=W(k);y?V(y.ed,y.rect):G()}}}function Dl(e,o,t){let r=n=>!!o.elemento&&!!n&&o.elemento.contains(n);e.addEventListener("mouseup",n=>{r(n.target)||t(e)},!0),e.addEventListener("keyup",n=>{let a=n;if(a.key==="Escape")return o.ocultar();a.shiftKey||(a.ctrlKey||a.metaKey)&&(a.key==="a"||a.key==="A")?t(e):o.visivel&&o.ocultar()},!0),e.addEventListener("mousedown",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0),e.defaultView?.addEventListener("scroll",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0)}var pa={id:"mini-toolbar",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("minibarraeditor"))return;let o=e.win;if(o.__sproMiniBarra)return;let t=Rl(e);o.__sproMiniBarra=t;let r=null,n=c=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{t.avaliar(c)}catch{t.ocultar()}},Al)},a=new WeakSet,s=c=>{!c||a.has(c)||(a.add(c),Dl(c,t,n))};if(s(e.doc),e.adaptador.versao===5)return;let d=new WeakSet,i=()=>{for(let c of e.adaptador.getAllInstances())s(e.adaptador.getBodyContainer(c)?.ownerDocument),!d.has(c)&&(d.add(c),e.adaptador.on(c,"contentDom",i))};i()}};function Nl(e,o){return`<p class="Texto_Alinhado_Esquerda">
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
`}var ma='style[data-style="seipro-watermark"]';function ql(e){return!(e.textContent??"").replace(/[\s\u00a0]/g,"")&&!e.querySelector("img, table, hr, .minutaAncora")}function Mt(e){if(e.querySelector(".minutaAncora"))return 0;let o=Array.from(e.querySelectorAll(ma));for(let t of o){let r=t.closest("p");t.remove(),r&&ql(r)&&r.remove()}return o.length}var fa={id:"minuta-watermark",iniciar(e){let o=e.adaptador,t=e.win,r=null,n=a=>{if(!(o.versao===4&&o.somenteLeitura(a)||o.findInBody(a,ma).length===0||o.findInBody(a,".minutaAncora").length>0)){if(o.versao===4){let s=o.getBodyContainer(a);s&&o.withEdit(a,()=>Mt(s))}else o.transformBodyHtml(a,s=>{let d=e.win.DOMParser??globalThis.DOMParser,i=new d().parseFromString(`<!doctype html><html><body>${s}</body></html>`,"text/html");return Mt(i.body),i.body.innerHTML});t.enableButtonSavePro?.()}};for(let a of o.getAllInstances())o.on(a,"change",()=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{n(a)}catch{}},300)})},globais(e){let o=e.adaptador,t=e.win;function r(l,m){let x=e.win.DOMParser??globalThis.DOMParser,v=new x().parseFromString(`<!doctype html><html><body>${l}</body></html>`,"text/html");return m(v.body),v.body.innerHTML}function n(l,m){o.transformBodyHtml(l,x=>r(x,v=>{for(let b of Array.from(v.querySelectorAll(m))){let p=b.closest("p");p?.parentNode?p.parentNode.removeChild(p):b.parentNode?.removeChild(b)}Mt(v)}))}function a(){try{let l=t.dadosProcessoPro?.listDocumentos;if(!Array.isArray(l))return null;let m=new URL(e.win.location.href).searchParams.get("id_documento"),x=l.find(v=>v.id_protocolo===m)?.documento;return typeof x=="string"?x:null}catch{return null}}function s(l,m,x="minuta"){let v=o.getInstance();if(!v)return;let p=(a()?.toLowerCase().includes("modelo")??!1)||x==="modelo"?"MODELO":"MINUTA",f=Nl(p,m);o.transformBodyHtml(v,w=>f+(w||"")),t.enableButtonSavePro?.()}function d(l){setTimeout(()=>{let m=o.findInBody(l,".minutaAncora")[0];if(!m)return;let x=[0,1,0,1];x.forEach((v,b)=>{setTimeout(()=>{m.style.opacity=String(v)},100*(b+1))}),setTimeout(()=>m.style.removeProperty("opacity"),100*(x.length+1)),m.scrollIntoView?.()},0)}function i(l){let m=o.getInstance(l);if(!m)return;let x=o.findInBody(m,".minutaAncora");if(x.length===0){s(null,"manual");return}let b=x.map(p=>p.textContent??"").join("").includes("MINUTA")?"modelo":"minuta";n(m,".minutaAncora"),s(null,"manual",b),d(m)}function c(){let l=o.getInstance();if(!l)return;a()?.toLowerCase().includes("minuta")?o.findInBody(l,".minutaAncora").length===0&&s(null,"auto"):o.findInBody(l,'.minutaAncora[data-type="auto"]').length>0&&n(l,'.minutaAncora[data-type="auto"]')}return{getMinutaWatermark:i,insertMinutaWatermark:s,insertAutomaticMinutaWatermark:c}}};var $l=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function ga(e){let o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!o)return"";let[t,r,n]=[Number(o[1]),Number(o[2]),Number(o[3])],a=new Date(t,r-1,n);return a.getFullYear()!==t||a.getMonth()!==r-1||a.getDate()!==n?"":`${n} de ${$l[r-1]} de ${t}`}function It(e){let o=f=>ne(f),t=f=>f!=="",r=t(e.nome)?`, ${o(Ve(e.nome.trim()))}`:"",n=o(e.sobrenome.toUpperCase()),a=t(e.titulo)?`. <strong>${o(Ve(e.titulo.trim()))}</strong>`:"",s=t(e.edicao)?`. ${o(e.edicao)}. ed.`:"",d=t(e.local)?`, ${o(Ve(e.local.trim()))}`:"",i=t(e.editora)?`: ${o(Ve(e.editora.trim()))}`:"",c=t(e.ano)?`, ${o(e.ano)}`:"",l=t(e.volume)?`, v. ${o(e.volume)}`:"",m=t(e.paginas)?`. p.${o(e.paginas)}`:"",x=t(e.link)&&xe(e.link)?`. Dispon\xEDvel em: <a href="${o(e.link)}" target="_blank">&lt;${o(e.link)}&gt;</a>`:"",v=ga(e.data),b=v?`. Acesso em: ${v}`:"",p=n+r+a+s+d+i+c+l+m+x+b;return p===""?"":`${p}.`}var Lt="ntRodape_item",We="ntRodape_footer",ha=".ntRodape_item, .ntRodape, .ntRodape_tr",va='<p class="Tabela_Texto_Alinhado_Esquerda ntRodape_tr">____________________________</p>';function xa(e,o){let t=ne(e);return`<p class="Tabela_Texto_Alinhado_Esquerda ntRodape"><a name="footer_${t}" href="#item_${t}" class="anchorRefInternaPro"><span class="ntRodape_footer ancoraSei" data-ntrodape-ref="${t}" data-ntrodape="?" contenteditable="false">[?]</span></a> ${o}</p>`}function ya(e){let o=ne(e);return`<sup><a href="#footer_${o}" name="item_${o}" class="anchorRefInternaPro"><span class="ntRodape_item ancoraSei" data-ntrodape="?" data-ntrodape-ref="${o}" contenteditable="false">[?]</span></a></sup> `}function Ea(e,o=new Set){let t=new Map,r=0;for(let s of e)s.tipo==="item"&&(r+=1,t.set(s.ref,r));let n=[],a=[];for(let s of e){if(s.tipo!=="footer")continue;let d=t.get(s.ref);d!==void 0?n.push({ref:s.ref,chave:d}):o.has(s.ref)?n.push({ref:s.ref,chave:Number.isFinite(s.numero)?s.numero:Number.MAX_SAFE_INTEGER}):a.push(s.ref)}return n.sort((s,d)=>s.chave-d.chave),{numeroDe:t,ordem:n.map(s=>s.ref),orfaos:a}}var _t=e=>e.getAttribute("data-ntrodape-ref")??"";function ka(e,o=new Set){let t=Array.from(e.querySelectorAll(`.${Lt}[data-ntrodape-ref]`)),r=Array.from(e.querySelectorAll("p.ntRodape")).filter(d=>d.querySelector(`.${We}[data-ntrodape-ref]`)),n=d=>Number.parseInt(d.querySelector(`.${We}`)?.getAttribute("data-ntrodape")??"",10),a=Ea([...t.map(d=>({tipo:"item",ref:_t(d)})),...r.map(d=>({tipo:"footer",ref:_t(d.querySelector(`.${We}`)),numero:n(d)}))],o);t.forEach((d,i)=>{d.setAttribute("data-ntrodape",String(i+1)),d.textContent=`[${i+1}]`});let s=new Map;for(let d of r){let i=_t(d.querySelector(`.${We}`)),c=a.numeroDe.get(i),l=d.querySelector(`.${We}`);c!==void 0&&(l.setAttribute("data-ntrodape",String(c)),l.textContent=`[${c}]`),d.remove(),s.set(i,d)}for(let d of a.ordem){let i=s.get(d);i&&e.append(i)}if(!a.ordem.length)for(let d of e.querySelectorAll(".ntRodape_tr"))d.remove();return a}function wa(e){for(let o of e.querySelectorAll(".ntRodape, .ntRodape_tr"))o.remove();for(let o of e.querySelectorAll(`.${Lt}[data-ntrodape-ref]`))(o.closest("sup")??o).remove();for(let o of e.querySelectorAll('a[href^="#footer_"], a[href^="#item_"]'))o.remove()}var ba=e=>e.getAttribute?.("htmlSpan")?.classes??[],Ol=e=>e.getAttribute?.("htmlPAttributes")?.classes??[];function Ca(e,o){let t={itens:[],textos:[],rodapes:[],separadores:[]};for(let r of e.createRangeIn(o).getItems())if(r.is("$textProxy")||r.is("$text")){let n=ba(r);n.includes(Lt)?(t.itens.push(r),t.textos.push({no:r,tipo:"item"})):n.includes(We)&&t.textos.push({no:r,tipo:"rodape"})}else if(r.is("element")&&r.parent===o){let n=Ol(r);if(n.includes("ntRodape_tr"))t.separadores.push(r);else if(n.includes("ntRodape")){let s=Array.from(e.createRangeIn(r).getItems()).find(d=>(d.is("$textProxy")||d.is("$text"))&&ba(d).includes(We))?.getAttribute("htmlSpan")?.attributes??{};s["data-ntrodape-ref"]&&t.rodapes.push({bloco:r,ref:s["data-ntrodape-ref"],numero:Number.parseInt(s["data-ntrodape"],10)})}}return t}function Hl(e,o,t){let r=o.getAttribute("htmlSpan")??{},n=`[${t}]`;if(o.data===n&&r.attributes?.["data-ntrodape"]===String(t))return;let a=Object.fromEntries(o.getAttributes());a.htmlSpan={...r,attributes:{...r.attributes,"data-ntrodape":String(t)}};let s=e.createRangeOn(o),d=s.start;e.remove(s),e.insertText(n,a,d)}function Aa(e,o,t=new Set){let r={numeroDe:new Map,ordem:[],orfaos:[]};return e.model.change(n=>{let a=Ca(n,o),s=c=>c.getAttribute("htmlSpan")?.attributes?.["data-ntrodape-ref"]??"";r=Ea([...a.itens.map(c=>({tipo:"item",ref:s(c)})),...a.rodapes.map(c=>({tipo:"footer",ref:c.ref,numero:c.numero}))],t);let d=[],i=0;for(let c of a.textos)if(c.tipo==="item")i+=1,d.push({no:c.no,n:i});else{let l=r.numeroDe.get(s(c.no));l!==void 0&&d.push({no:c.no,n:l})}for(let c of[...d].reverse())Hl(n,c.no,c.n);for(let c of r.orfaos){let l=a.rodapes.find(m=>m.ref===c);l&&n.remove(n.createRangeOn(l.bloco))}for(let c of r.ordem){let l=a.rodapes.find(m=>m.ref===c);l&&n.move(n.createRangeOn(l.bloco),n.createPositionAt(o,"end"))}if(!r.ordem.length)for(let c of a.separadores)n.remove(n.createRangeOn(c))}),r}function Sa(e,o){e.model.change(t=>{let r=Ca(t,o),n=[...r.itens,...r.rodapes.map(a=>a.bloco),...r.separadores];for(let a of[...n].reverse())t.remove(t.createRangeOn(a))})}function vo(e,o){if(!e?.model||!e.editing||!o)return null;for(let t of Array.from(e.model.document.roots??[]))if(!(!t||t.rootName==="$graveyard"))try{let r=e.editing.view.document.getRoot(t.rootName);if(r&&e.editing.view.domConverter.mapViewToDom(r)===o)return t}catch{}return null}function Pa(e,o,t){let r=new Set;for(let n of Array.from(e.model.document.roots??[]))if(!(!n||n===o||n.rootName==="$graveyard"))for(let a of t(e.data.get({rootName:n.rootName})))r.add(a);return r}var Bl='a[href^="#RefPro_"], a[href^="#footer_"], a[href^="#item_"]',Ta=new WeakSet,Ma=new WeakSet,Rt=e=>e.replace(/["\\]/g,"\\$&");function zl(e,o){let t=e.querySelector(`[name="${Rt(o)}"], [id="${Rt(o)}"]`);if(t)return t;let r=/^(item|footer)_(.+)$/.exec(o);return r?e.querySelector(`.ntRodape_${r[1]}[data-ntrodape-ref="${Rt(r[2]??"")}"]`):null}function qe(e){if(e.adaptador.versao!==5)for(let t of e.adaptador.getAllInstances())Ma.has(t)||(Ma.add(t),e.adaptador.on(t,"contentDom",()=>qe(e)));let o=e.adaptador.versao===5?[e.doc]:e.adaptador.getAllInstances().map(t=>e.adaptador.getBodyContainer(t)?.ownerDocument);for(let t of o)!t||Ta.has(t)||(Ta.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(Bl);if(!n)return;let a=zl(t,(n.getAttribute("href")??"").slice(1));(a?.closest("p")??a)?.scrollIntoView?.({behavior:"smooth",block:"center"})}))}var Fl=[["nome","nr_Nome"],["sobrenome","nr_Sobrenome"],["titulo","nr_Titulo"],["edicao","nr_Edicao"],["ano","nr_Ano"],["local","nr_Local"],["editora","nr_Editora"],["volume","nr_Volume"],["paginas","nr_Paginas"],["link","nr_Link"],["data","nr_Data"]],Ia={id:"nota-rodape",globais(e){let o=e.adaptador,t=p=>Y(e.doc,p),r=p=>o.getBodyContainer(p),n=p=>o.findInBody(p,ha).length>0;function a(p,f){let w=o.versao===5?Ze(e,f):o.somenteLeitura(p);return w&&o.recusarEscrita(),w}function s(p){let f=e.doc.createElement("div");return f.append(...Ee(e.doc,p)),Array.from(f.querySelectorAll(".ntRodape_item[data-ntrodape-ref]")).map(w=>w.getAttribute("data-ntrodape-ref")??"")}function d(p){if(o.versao===5){let f=vo(p,r(p));f&&Aa(p,f,Pa(p,f,s))}else{let f=r(p);f&&ka(f)}}function i(p){let w=typeof p=="object"&&p!==null&&("model"in p||o.getAllInstances().includes(p))?p:o.getInstance();if(!w)return!1;let E=o.versao===5?vo(w,r(w)):null;return o.versao===5&&!E?(t("N\xE3o foi poss\xEDvel localizar o corpo do documento para atualizar as notas."),!1):a(w,E)?!1:(o.withEdit(w,()=>d(w)),!0)}function c(p){let f=p??o.getInstance();if(f){if(!n(f)){t("O documento n\xE3o tem notas de rodap\xE9.");return}i(f)&&(qe(e),t("Notas de rodap\xE9 atualizadas com sucesso"))}}function l(p,f){let w=f??o.getInstance();if(!w)return;if(!n(w)){t("O documento n\xE3o tem notas de rodap\xE9.");return}let E=o.versao===5?vo(w,r(w)):null;if(o.versao===5&&!E){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para remover as notas.");return}a(w,E)||(o.withEdit(w,()=>{if(o.versao===5)Sa(w,E);else{let P=r(w);P&&wa(P)}}),t("Notas de rodap\xE9 removidas com sucesso"))}function m(p,f){let w=f??o.getInstance();if(!w||p.trim()==="")return;let E=o.versao===5?vo(w,r(w)):null;if(o.versao===5&&!E){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para inserir a nota.");return}if(a(w,E))return;let P=De(16);o.withEdit(w,()=>{if(o.versao===5){let C=w;C.model.document.selection.getFirstPosition()?.root!==E&&C.model.change(I=>I.setSelection(E,"end"))}o.findInBody(w,".ntRodape_tr").length||o.appendToBody(w,va),o.appendToBody(w,xa(P,p)),o.insertHtml(w,ya(P)),d(w)}),qe(e)}function x(p){let f=w=>(p.querySelector(`#${w}`)?.value??"").toString();return Object.fromEntries(Fl.map(([w,E])=>[w,f(E)]))}function v(p){let f=p??e.doc,w=f.querySelector("#nrABNTResult");w&&w.replaceChildren(...Ee(e.doc,It(x(f))))}function b(p){let f=p??o.getInstance();if(!f)return;let w=[["livre","Texto livre"],["abnt","Padr\xE3o ABNT"],["atualizar","Atualizar notas"],["remover","Remover notas"]],E=null,P=G=>{E&&(G==="livre"||G==="abnt"?E.removeAttribute("hidden"):E.setAttribute("hidden",""))},C=g("textarea",{id:"textNotaRodape",rows:"4",placeholder:"Digite o texto da nota de rodap\xE9"}),I=(G,V,W="text",k={})=>j(G,{para:V,largo:k.largo},g("input",{type:W,id:V,autocomplete:"off",...k.placeholder?{placeholder:k.placeholder}:{}})),N=$e({id:"nrABNTResult"},{vazio:"A nota formatada aparece aqui"});N.classList.add("texto");let B=re(le("duas",I("Nome do autor","nr_Nome"),I("Sobrenome do autor","nr_Sobrenome")),I("T\xEDtulo da publica\xE7\xE3o","nr_Titulo"),le("tres",I("Edi\xE7\xE3o","nr_Edicao","number"),I("Ano","nr_Ano","number"),I("Volume","nr_Volume","number")),le("duas",I("Local (cidade)","nr_Local"),I("Editora","nr_Editora")),le("duas",I("P\xE1ginas (inicial-final)","nr_Paginas"),I("Data do acesso","nr_Data","date")),I("Link da publica\xE7\xE3o","nr_Link","text",{placeholder:"https://"}),j("Nota formatada",{},N));B.classList.add("compacto");let O={livre:j("Texto da nota de rodap\xE9",{para:"textNotaRodape"},C),abnt:B,atualizar:g("div",{class:"spro-form"},ce("Atualiza a numera\xE7\xE3o e a ordem das notas de rodap\xE9 que j\xE1 existem no documento."),g("div",{},g("button",{type:"button",id:"btnNrUpdate",class:"spro-botao",onclick:()=>c(f)},"Atualizar notas"))),remover:g("div",{class:"spro-form"},ce("Remove todas as notas de rodap\xE9 do documento. Ctrl+Z desfaz."),g("div",{},g("button",{type:"button",id:"btnNrRemove",class:"spro-botao perigo",onclick:()=>{l(null,f),z.fechar()}},"Remover todas")))},q=Ce("nt",w,O,P);E=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let G=(N.textContent??"").trim()?It(x(B)):"",V=C.value.trim(),W=G||ne(V).replace(/\r?\n/g,"<br>");if(!W){t("Digite o texto da nota de rodap\xE9.");return}m(W,f),z.fechar()}},"Inserir");for(let G of B.querySelectorAll("input"))G.addEventListener("input",()=>v(B)),G.addEventListener("change",()=>v(B));let z=te(e.doc,{titulo:"Inserir nota de rodap\xE9",largura:640,conteudo:g("div",{class:"spro-form"},q.barra,g("div",{},...q.paineis),g("div",{class:"spro-dialogo-rodape"},E))});q.selecionar("livre"),C.focus({preventScroll:!0})}return{getNotaRodape(p){let f=o.getInstance(p);f&&b(f)},getDialogNotaRodape:()=>{},openDialogNotaRodape:b,removeNtRodape:l,updateNrABNT:v,insertNtRodape:m,updateNtRodape:c,reorderNtRodape:i}},iniciar(e){qe(e)}};function No(e,o,t,r){let n=e.adaptador.getInstance(o);if(!n)return;let a=e.adaptador.getSelectionParagraph(n);if(a){if(e.adaptador.somenteLeitura(n)){e.adaptador.recusarEscrita();return}e.adaptador.withEdit(n,()=>{e.adaptador.insertHtmlBefore(n,a,t),r?.(n,a)})}}var jl='<div class="pageBreakPro" style="page-break-after: always"></div>',_a={id:"page-break",globais:e=>({getPageBreak:o=>No(e,o,jl)})};var La="/sei/modulos/pesquisa/",Dt="frmCheckerProcessoPublicoPro",Ql=60,Ul=500;function Vl(e,o,t,r){let n=[];for(let s of e.querySelectorAll("#tblDocumentos tr.infraTrClara")){let d=[...s.querySelectorAll("td")].map(p=>(p.textContent??"").trim()),i=s.querySelector("a.ancoraPadraoAzul")?.getAttribute("onclick")??"",c=/'([^']+)'/.exec(i)?.[1],l=c?`${o}${La}${c}`:"",m=d[2]??"",x=d[1]??"",v=`${ne(m)}&nbsp;(${ne(r)}${ne(x)})`,b=l===""||!xe(l);n.push({html:b?v:`<a class="ancoraSei" href="${ne(l)}" target="_blank">${v}</a>`,rotulo:`${m} (${r}${x})${b?" [documento restrito]":""}`,restrito:b})}let a=(e.querySelector("#tblCabecalho tr.infraTrClara")?.querySelectorAll("td")[1]?.textContent??"").trim();return a&&n.push({html:xe(t)?`<a class="ancoraSei" href="${ne(t)}" target="_blank">${ne(a)}</a>`:ne(a),rotulo:`${a} (o processo)`,restrito:!1}),n}var Ra={id:"processo-publico",globais(e){let o=e.adaptador,t=e.win,r=x=>Y(e.doc,x),n=()=>e.win.location?.origin??"",a=()=>`${n()}/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`,s=x=>new Promise(v=>setTimeout(v,x)),d=x=>new e.win.DOMParser().parseFromString(x,"text/html");function i(){let x=e.doc.getElementById(Dt);return x||(x=e.doc.createElement("iframe"),x.id=Dt,x.setAttribute("style","width:1px;height:1px;position:absolute;top:-100px;display:none;"),x.setAttribute("tabindex","-1"),x.setAttribute("scrolling","no"),e.doc.body.append(x)),x}let c=()=>{try{return e.doc.getElementById(Dt)?.contentDocument??null}catch{return null}};async function l(x){for(let v=0;v<Ql;v+=1){let b=c(),p=b?x(b):null;if(p)return p;await s(Ul)}return null}function m(x){try{t.setParamEditor?.(x)}catch{}let v=o.getInstance(x);if(!v)return;let b=g("input",{type:"text",id:"processoPub",autocomplete:"off",placeholder:"N\xFAmero do processo"});b.value=t.dadosProcessoPro?.listAndamento?.processo??"";let p=g("input",{type:"text",id:"captchaPub",autocomplete:"off",placeholder:"C\xF3digo da imagem"}),f=$e({id:"searchPub_captcha"},{vazio:"Carregando o c\xF3digo\u2026"}),w=g("p",{id:"searchPub_result",class:"spro-dica",style:"flex:1;"}),E=g("div",{id:"listaDocPublico",class:"spro-checklist",role:"radiogroup","aria-label":"Documentos do processo"}),P=j("Documentos do processo",{largo:!0},E);P.setAttribute("hidden","");let C=[],I=0,N=g("button",{type:"button",id:"searchPub_search",class:"spro-botao"},he("busca",15),"Pesquisar"),B=g("button",{type:"button",class:"spro-botao primario",disabled:""},"Inserir"),O=(y,u="")=>{w.textContent=u,y?N.setAttribute("disabled",""):N.removeAttribute("disabled")},q=()=>{t.delayCrash=!1,O(!1,"N\xE3o foi poss\xEDvel usar a pesquisa p\xFAblica agora. Tente de novo.")};async function z(){I+=1;let y=I;f.replaceChildren(),p.value="",O(!0,"Carregando o c\xF3digo de verifica\xE7\xE3o\u2026");let u=i();u.src=a();let h=await l(T=>T.querySelector("#seiSearch")?T.querySelector("#lblCaptcha img")?.getAttribute("src")??T.querySelector("#imgCaptcha")?.getAttribute("src")??null:null);if(y!==I)return;if(!h){O(!1,"N\xE3o foi poss\xEDvel carregar a pesquisa p\xFAblica. Tente de novo.");return}let A=g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Outro c\xF3digo","aria-label":"Outro c\xF3digo",onclick:()=>void z()},he("atualizar",15));f.replaceChildren(g("img",{src:h,alt:"C\xF3digo de verifica\xE7\xE3o"}),A),O(!1,""),p.focus({preventScroll:!0})}async function G(){let y=b.value.trim(),u=p.value.trim();if(!y||!u){r("Digite o processo e o c\xF3digo da imagem.");return}t.delayCrash=!0,P.setAttribute("hidden",""),B.setAttribute("disabled",""),O(!0,"Pesquisando\u2026");let h=c();if(!h){O(!1,"A pesquisa p\xFAblica n\xE3o est\xE1 carregada."),t.delayCrash=!1;return}let A=h.querySelector("#txtCaptcha")??h.querySelector("#txtInfraCaptcha"),T=h.querySelector("#txtProtocoloPesquisa");T&&(T.value=y),A&&(A.value=u),h.querySelector("#sbmPesquisar")?.click(),await s(800);let S=await l(_=>_.querySelector("#conteudo a.protocoloNormal")?.getAttribute("href")??null);if(t.delayCrash=!1,!S){O(!1,"Processo n\xE3o encontrado ou c\xF3digo incorreto. Confira e tente com outro c\xF3digo."),z().catch(q);return}await V(`${n()}${La}${S}`)}async function V(y){try{let u=await(e.fetch??e.win.fetch.bind(e.win))(y),h=d(await u.text());C=Vl(h,n(),y,t.getCitacaoDoc?.()??"SEI n\xBA ")}catch{O(!1,"N\xE3o foi poss\xEDvel ler o processo. Tente de novo.");return}E.replaceChildren(...C.map((u,h)=>ge({name:"docPublico",value:String(h),...h===0?{checked:"checked"}:{}},u.rotulo,"radio"))),P.removeAttribute("hidden"),B.removeAttribute("disabled"),O(!1,C.length?`${C.length} ${C.length===1?"item encontrado":"itens encontrados"}.`:"O processo n\xE3o tem documentos p\xFAblicos.")}N.addEventListener("click",()=>void G().catch(q)),p.addEventListener("keydown",y=>{y.key==="Enter"&&(y.preventDefault(),G().catch(q))}),B.addEventListener("click",()=>{let y=[...E.querySelectorAll("input")].find(h=>typeof h.checked=="boolean"?h.checked:h.hasAttribute("checked")),u=y?C[Number(y.getAttribute("value"))]:void 0;if(!u){r("Escolha o documento a inserir.");return}o.withEdit(v,()=>o.insertHtml(v,u.html)),k.fechar()});let W=re(j("Processo",{para:"processoPub"},b),le("duas",j("Imagem de verifica\xE7\xE3o",{},f),j("Digite o c\xF3digo da imagem",{para:"captchaPub"},p)),g("div",{class:"spro-barra fim"},w,N),P,g("div",{class:"spro-dialogo-rodape"},B)),k=te(e.doc,{titulo:"Adicionar link de documento p\xFAblico",largura:640,conteudo:W,aoFechar:()=>{I+=1,t.delayCrash=!1}});z().catch(q)}return{getCheckerProcessoPublicoPro:i,openDialogProcessoPublicoPro:m}}};function Da(e,o,t){let r=e.jQuery,n=r?.(o).qrcode;if(!r||typeof n!="function")return null;o.replaceChildren();try{r(o).qrcode?.(t)}catch{return o.replaceChildren(),null}return o.querySelector("img, canvas")}var xo={"QrPro-size":"140","QrPro-fill":"#333333","QrPro-background":"#ffffff","QrPro-minversion":"6","QrPro-eclevel":"L","QrPro-quiet":"1","QrPro-radius":"50","QrPro-mode":"0","QrPro-msize":"20","QrPro-mposx":"50","QrPro-mposy":"50","QrPro-font":"Arial","QrPro-fontcolor":"#ff9818"},Gl=[["QrPro-size"," px"],["QrPro-minversion",""],["QrPro-quiet","m\xF3dulo"],["QrPro-radius","%"],["QrPro-msize","%"],["QrPro-mposx","%"],["QrPro-mposy","%"]],Wl=["Arial","Helvetica","Times","Times New Roman","Courier","Courier New","Verdana","Tahoma","Impact"],Kl=[["0","Normal"],["1","Etiqueta em faixa"],["2","Etiqueta em caixa"],["3","Imagem em faixa"],["4","Imagem em caixa"]],Jl=[["L","Baixo (7%)"],["M","M\xE9dio (15%)"],["Q","1/4 (25%)"],["H","Alto (30%)"]],Na={id:"qr-code",globais(e){let o=e.adaptador,t=C=>Y(e.doc,C),r=C=>e.doc.querySelector(C),n=C=>r(`#${C}`)?.value??"",a=()=>e.win.NAMESPACE_SPRO??"SEI Pro",s=()=>`${e.base}icons/menu/seipro.png`,d=(C,I,N,B)=>lo({id:C,min:I,max:N,step:B,value:xo[C]??""}),i=C=>g("p",{class:"spro-subtitulo"},C);function c(){let C=Yo({id:"optionsQrAdvanced",style:"display:none;"},i("Tamanho e margens"),le("duas",j("Tamanho do QR",{para:"QrPro-size",valor:"140 px"},d("QrPro-size",100,500,50)),j("Vers\xE3o",{para:"QrPro-minversion",valor:"6"},d("QrPro-minversion",1,10,1)),j("Margem de folga",{para:"QrPro-quiet",valor:"1 m\xF3dulo"},d("QrPro-quiet",0,4,1)),j("Raio de canto",{para:"QrPro-radius",valor:"50%"},d("QrPro-radius",0,50,10))),i("Cores"),le("duas",j("Preenchimento",{para:"QrPro-fill"},co({id:"QrPro-fill",value:xo["QrPro-fill"]??""})),j("Fundo",{para:"QrPro-background"},co({id:"QrPro-background",value:xo["QrPro-background"]??""}),ge({id:"QrPro-background-transparent"},"Fundo transparente"))),i("Corre\xE7\xE3o e modo"),le("duas",j("Corre\xE7\xE3o de erros",{para:"QrPro-eclevel"},g("select",{id:"QrPro-eclevel"},...Jl.map(([N,B])=>g("option",{value:N},B)))),j("Modo",{para:"QrPro-mode"},g("select",{id:"QrPro-mode"},...Kl.map(([N,B])=>g("option",{value:N},B))))),g("div",{class:"QrMode-etiqueta QrMode-imagem",style:"display:none;"},le("tres",j("Tamanho da etiqueta",{para:"QrPro-msize",valor:"20%"},d("QrPro-msize",0,40,1)),j("Posi\xE7\xE3o X",{para:"QrPro-mposx",valor:"50%"},d("QrPro-mposx",0,100,1)),j("Posi\xE7\xE3o Y",{para:"QrPro-mposy",valor:"50%"},d("QrPro-mposy",0,100,1)))),g("div",{class:"QrMode-etiqueta",style:"display:none;"},le("tres",j("Nome da fonte",{para:"QrPro-font"},g("select",{id:"QrPro-font"},...Wl.map(N=>g("option",{value:N},N)))),j("Cor da fonte",{para:"QrPro-fontcolor"},co({id:"QrPro-fontcolor",value:xo["QrPro-fontcolor"]??""})),j("Etiqueta",{para:"QrPro-label"},g("input",{id:"QrPro-label",type:"text",value:a()})))),g("div",{class:"QrMode-imagem",style:"display:none;"},j("Imagem",{para:"QrPro-image",dica:"A imagem entra no QR conforme o modo escolhido."},g("input",{id:"QrPro-image",type:"file",accept:"image/*"})),g("img",{id:"QrPro-img-buffer",style:"display:none",src:s(),alt:""}))),I=Re("Restaurar padr\xF5es",()=>m(),{id:"QrPro-reset"});return I.style.display="none",g("div",{id:"qrCodeLab",class:"spro-form spro-lateral"},$e({id:"qrCodeResult"},{vazio:"A pr\xE9via do QR aparece aqui",xadrez:!1}),g("div",{class:"spro-barra"},Re("Op\xE7\xF5es avan\xE7adas",()=>l(),{id:"toggleOptionsQR",expansivel:!0}),I),C)}function l(){let C=r("#optionsQrAdvanced");if(!C)return;C.style.display=C.style.display==="none"?"":"none";let I=r("#qrCodeLab");C.style.display===""?I?.setAttribute("data-aberto",""):I?.removeAttribute("data-aberto");let N=r("#QrPro-reset");N&&(N.style.display=C.style.display)}function m(){for(let[B,O]of Object.entries(xo)){let q=r(`#${B}`);q&&(q.value=O)}let C=r("#QrPro-label");C&&(C.value=a());let I=r("#QrPro-background-transparent");I&&(I.checked=!1,I.removeAttribute("checked")),r("#QrPro-img-buffer")?.setAttribute("src",s());let N=r("#qrCodeLab");N&&Ue(N),w()}function x(C){r("#tipQrCodeUrl")?.remove();let I=r("#qrCodeResult");if(C===""||!xe(C)||C.length<=50||!I)return;let N=g("div",{id:"tipQrCodeUrl",class:"spro-aviso-inline"},g("span",{},"Endere\xE7o longo deixa o QR denso e dif\xEDcil de ler."),Re("Gerar link curto",()=>b()));I.before(N)}function v(C){let I=r("#qrCodeText");I&&(I.value=C),w()}function b(){let C=n("qrCodeText").trim(),I=e.win.ajaxTinyUrl;if(typeof I!="function"){t("O servi\xE7o de link curto n\xE3o est\xE1 dispon\xEDvel.");return}Promise.resolve(I(C,"","setinput")).catch(()=>t("Erro: n\xE3o foi poss\xEDvel gerar o link curto"))}function p(){let C=r("#qrCodeLab");if(C)for(let[I,N]of Gl){let B=n(I);Qe(C,I,N==="m\xF3dulo"?`${B} ${B==="1"?"m\xF3dulo":"m\xF3dulos"}`:`${B}${N}`)}}function f(C){let I=N=>Number.parseInt(n(N),10);return{render:"image",ecLevel:n("QrPro-eclevel"),minVersion:I("QrPro-minversion"),fill:n("QrPro-fill"),background:r("#QrPro-background-transparent:checked")?null:n("QrPro-background"),text:C,size:I("QrPro-size"),radius:I("QrPro-radius")*.01,quiet:I("QrPro-quiet"),mode:I("QrPro-mode"),mSize:I("QrPro-msize")*.01,mPosX:I("QrPro-mposx")*.01,mPosY:I("QrPro-mposy")*.01,label:n("QrPro-label"),fontname:n("QrPro-font"),fontcolor:n("QrPro-fontcolor"),image:r("#QrPro-img-buffer")}}function w(){let C=r("#qrCodeResult");if(!C)return;C.replaceChildren(),C.classList.toggle("xadrez",r("#QrPro-background-transparent:checked")!==null);for(let B of e.doc.querySelectorAll(".QrMode-etiqueta, .QrMode-imagem"))B.style.display="none";p();let I=n("QrPro-mode");if(I==="1"||I==="2")for(let B of e.doc.querySelectorAll(".QrMode-etiqueta"))B.style.display="";else if(I==="3"||I==="4")for(let B of e.doc.querySelectorAll(".QrMode-imagem"))B.style.display="";let N=n("qrCodeText");N!==""&&!Da(e.win,C,f(N))&&t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),x(N)}function E(C,I){let N=I??o.getInstance();if(!N)return!1;let B=r("#qrCodeResult img")?.getAttribute("src")??"";return/^data:image\/(png|jpeg|gif|webp);base64,/i.test(B)?o.somenteLeitura(N)?(o.recusarEscrita(),!1):(o.withEdit(N,()=>o.insertHtml(N,`<img src="${ne(B)}" alt="${ne(C)}">`)),!0):(t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),!1)}function P(C){let I=C??o.getInstance();if(!I)return;let N=g("input",{type:"text",id:"qrCodeText",placeholder:"Endere\xE7o, texto ou qualquer dado",autocomplete:"off"}),B=(o.getSelectedText(I)||String(e.win.getSelection?.()??"")).trim();B&&(N.value=B),N.addEventListener("input",()=>w()),N.addEventListener("change",()=>w());let O=c();for(let z of["input","change"])O.querySelector("#optionsQrAdvanced")?.addEventListener(z,()=>w());O.querySelector("#QrPro-image")?.addEventListener("change",z=>{let G=z.target.files?.[0];if(!G)return;let V=new FileReader;V.onload=()=>{let W=String(V.result??"");if(!/^data:image\//i.test(W)){t("Escolha um arquivo de imagem.");return}r("#QrPro-img-buffer")?.setAttribute("src",W);let k=r("#QrPro-mode");k&&(k.value="4"),setTimeout(w,200)},V.readAsDataURL(G)});let q=te(e.doc,{titulo:"Gerar C\xF3digo QR",largura:760,conteudo:re(j("Texto a codificar",{para:"qrCodeText"},N),O,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let z=N.value.trim();if(!z){t("Digite o texto a codificar");return}E(z,I)&&q.fechar()}},"Inserir")))});B&&w()}return{getQrCode(C){let I=o.getInstance(C);I&&P(I)},getDialogQrCode:()=>{},openDialogQrCode:P,buildHtmlQrCodeLab:c,resetOptionsQR:m,toggleOptionsQR:l,tipQrCodeUrl:x,setInputTinyUrl:v,convertTinyURL:b,updateQrCode:w,setQrCode:E}}};var qa=5,$a=5,Oa=49,Pe=(e,o)=>Number.parseInt(e?.getAttribute(o)??"",10);function Xl(e,o){let t=e?.closest(".cke_toolgroup")?.querySelector(".divQuickTable");if(t)return t;let r=e?.closest(".ck-toolbar__items")?.querySelector(".divQuickTable");if(r)return r;for(let n=e?.previousElementSibling??null;n;n=n.previousElementSibling)if(n.classList.contains("divQuickTable"))return n;return o.querySelector(".divQuickTable")}var Ha={id:"quick-table",globais(e){let o=e.adaptador;function t(){for(let l of e.doc.querySelectorAll(".divQuickTable"))l.replaceChildren(),So(l);for(let l of e.doc.querySelectorAll(".getQuickTableButtom"))l.classList.add("cke_button_off"),l.classList.remove("cke_button_on")}function r(l){if(!l)return;let m=Pe(l,"data-row"),x=Pe(l,"data-col"),v=l.closest("table");if(!v)return;for(let f of v.querySelectorAll("td"))f.classList.remove("td_hover");let b=()=>[...v.querySelectorAll("tr")];if(m>=3&&Pe(b().at(-1)?.querySelector("td"),"data-row")>m+1&&(b().at(-1)?.remove(),v.setAttribute("data-row",String(Pe(v,"data-row")-1))),x>=3&&Pe(b().at(-1)?.lastElementChild,"data-col")>x+1){for(let f of b())f.lastElementChild?.remove();v.setAttribute("data-col",String(Pe(v,"data-col")-1))}for(let f of v.querySelectorAll("td"))Pe(f,"data-row")<=m&&Pe(f,"data-col")<=x&&f.classList.add("td_hover");let p=l.closest(".divQuickTable")?.querySelector(".quickTableInfo");if(p&&(p.textContent=`Tabela ${m+1}x${x+1}`),m===Pe(v,"data-row")&&m<Oa){let f=b().at(-1)?.cloneNode(!0);f&&(f.querySelectorAll("td").forEach((w,E)=>{w.setAttribute("data-row",String(m+1)),w.setAttribute("data-col",String(E)),w.classList.remove("td_hover")}),(v.querySelector("tbody")??v).append(f),v.setAttribute("data-row",String(m+1)))}if(x===Pe(v,"data-col")&&x<Oa){for(let f of b()){let w=f.lastElementChild?.cloneNode(!0);w&&(w.setAttribute("data-col",String(x+1)),w.classList.remove("td_hover"),f.append(w))}v.setAttribute("data-col",String(x+1))}}function n(){let l=e.doc,m=l.createDocumentFragment(),x=l.createElement("div");x.className="quickTableInfo",x.textContent="Inserir Tabela";let v=l.createElement("table");v.setAttribute("data-row",String(qa-1)),v.setAttribute("data-col",String($a-1));for(let p=0;p<qa;p+=1){let f=l.createElement("tr");for(let w=0;w<$a;w+=1){let E=l.createElement("td");E.setAttribute("data-row",String(p)),E.setAttribute("data-col",String(w)),f.append(E)}v.append(f)}let b=p=>r(p.target?.closest("td")??null);return v.addEventListener("mouseover",b),v.addEventListener("mouseout",b),v.addEventListener("click",p=>{let f=p.target?.closest("td");f&&c(f)}),m.append(x,v),m}function a(l){if(!l)return;let m=Xl(l,e.doc);l.classList.contains("cke_button_on")?(t(),l.classList.add("cke_button_off"),l.classList.remove("cke_button_on")):(m&&(m.replaceChildren(n()),Ao(m)),l.classList.remove("cke_button_off"),l.classList.add("cke_button_on"))}function s(l){let m=l?.closest(".ck-toolbar__items, .cke_toolbox, .cke"),x=m?[...m.querySelectorAll(".getTablestylesButtom")]:[];x.length||(x=[...e.doc.querySelectorAll(".getTablestylesButtom")]);for(let v of x)v.classList.remove("cke_button_disabled")}function d(l,m){let x='<table border="1" cellspacing="1" cellpadding="1" style="border-collapse:collapse; border-color:#646464;margin-left:auto; margin-right:auto; width:80%;">';x+="  <tbody>";for(let v=0;v<=l;v+=1){x+="      <tr>";for(let b=0;b<=m;b+=1)x+='          <td><p class="Tabela_Texto_Alinhado_Esquerda" ><br></p></td>';x+="      </tr>"}return`${x}  </tbody></table>`}function i(l,m){let x=m?m.nextElementSibling:o.getBodyContainer(l)?.lastElementChild,v=x?.tagName==="TABLE"?x.querySelector("td p"):null;if(!v)return;let b=v.ownerDocument,p=b.defaultView?.getSelection?.();if(!p)return;let f=b.createRange();f.setStart(v.firstChild??v,0),f.collapse(!0),p.removeAllRanges(),p.addRange(f)}function c(l){let m=o.getInstance(l);if(!m){t();return}let x=d(Pe(l,"data-row"),Pe(l,"data-col")),v=o.getSelectionParagraph(m);o.withEdit(m,()=>{if(!v)return o.insertHtml(m,x);let b=v.nextElementSibling;b?o.insertHtmlBefore(m,b,x):o.appendToBody(m,x)}),t(),s(l),i(m,v)}return{getQuickTable:a,quickTableOver:r,hideQuickTable:t,quickTableClick:c}}};function qo(e,o,t,r,n){let a=e.adaptador;if(a.versao===5){let d=Ie(o,t);return d&&Ze(e,d)?(a.recusarEscrita(),!1):t.id?!0:!!e.win.SeiProGhs?.setAtributos(t,{id:r},o)}if(a.somenteLeitura(o))return a.recusarEscrita(),!1;if(n)for(let d of t.querySelectorAll(`a.${n}`))d.remove();let s=t.ownerDocument.createElement("a");return s.setAttribute("name",r),n&&(s.className=n),t.prepend(s),!0}function $o(e,o,t=!1){if(t&&e.id)return e.id;let r=e.querySelector(`a[name^="${o}"]`);return r?r.getAttribute("name"):e.id?.startsWith(o)?e.id:null}var Zl=[1,2,3,4],Nt=["Paragrafo_Numerado_Nivel","Item_Nivel"];function Ba(e){let o=Nt.map(()=>[0,0,0,0]);return e.map(({classe:t})=>{if(t==="sessionBreakPro"){for(let r of o)r.fill(0);return{item:""}}for(let r=0;r<Nt.length;r+=1)for(let n of Zl){if(t!==`${Nt[r]}${n}`)continue;let a=o[r];a[n-1]=(a[n-1]??0)+1;for(let s=n;s<4;s+=1)a[s]=0;return{item:a.slice(0,n).join(".")}}return{item:""}})}var no="RefPro_",Yl="refpro",za=(e,o,t)=>`[${o||e.trim()===""?"":`${e.trim()} `}${t}]`,Fa={id:"ref-interna",globais(e){let o=e.adaptador,t=l=>Y(e.doc,l);function r(l){let m=l??o.getInstance();if(!m)return!1;let x=o.findInBody(m,"p");if(!x.length)return!1;let v=Ba(x.map(p=>({classe:(p.getAttribute("class")??"").trim()}))),b=[];return x.forEach((p,f)=>{let w=v[f]?.item;if(!w)return;let E=$o(p,no,o.versao===5),P=E?.startsWith(no)?E.slice(no.length):E??De(16);b.push({ref:P,nome:E??`${no}${P}`,item:w,text:p.textContent??"",ancorado:!!E,el:p})}),b}function n(l,m){let x=new Set(m.filter(v=>v.ancorado&&!v.nome.startsWith(no)).map(v=>v.nome));return o.findInBody(l,'a[href^="#"]').filter(v=>(v.getAttribute("href")??"").startsWith(`#${no}`)||x.has((v.getAttribute("href")??"").slice(1))&&/^\[[^\]]*\d[^\]]*\]$/.test((v.textContent??"").trim()))}function a(l,m,x){let v=r(l),b=[];if(!v)return{mudar:b,perdidas:0};let p=n(l,v);if(!p.length)return{mudar:b,perdidas:0};let f=new Map(v.filter(E=>E.ancorado).map(E=>[E.nome,E.item])),w=0;for(let E of p){let P=f.get((E.getAttribute("href")??"").slice(1));if(P===void 0){w+=1;continue}let C=za(m,x,P);(E.textContent??"")!==C&&b.push({a:E,texto:C})}return{mudar:b,perdidas:w}}function s(l,m,x){let{mudar:v,perdidas:b}=a(l,m,x),p=0;return v.length&&o.withEdit(l,()=>p=At(e,v)),{atualizadas:p,perdidas:b,recusadas:v.length-p}}function d(l,m,x){let v,b,p;typeof l=="string"||l===void 0?(v=o.getInstance(),b=l??"",p=m===!0):(v=l,b=typeof m=="string"?m:"",p=x===!0),v&&s(v,b,p)}function i(l){let m=o.getInstance(l);if(!m)return;let x=r(m);if(!x||x.length===0){t("O documento n\xE3o tem par\xE1grafos numerados para referenciar.");return}let v=g("input",{type:"text",id:"prefixo",placeholder:"ex.: item, par\xE1grafo, art.",autocomplete:"off"}),b=g("input",{type:"checkbox",id:"hidePrefix"}),p=g("label",{class:"spro-caixa"},b,g("span",{},"N\xE3o utilizar prefixo")),f=g("select",{id:"selectRef",multiple:"multiple",size:String(Math.min(8,Math.max(4,x.length)))},...x.map(P=>{let C=P.text.trim(),I=C.replace(/^(.{50}[^\s]*)[\s\S]*/,"$1");return g("option",{value:`${P.ref}-${P.item}`},`${P.item}. ${I}${I.length<C.length?"...":""}`)})),w=()=>b.matches(":checked")||v.value.trim()==="",E=te(e.doc,{titulo:"Inserir refer\xEAncia interna",largura:640,conteudo:re(j("Prefixo",{para:"prefixo"},v,p),j("Par\xE1grafos numerados",{para:"selectRef",dica:"Selecione um ou mais (Ctrl ou Shift para v\xE1rios)."},f),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>{let{perdidas:P,recusadas:C}=s(m,v.value,w());qe(e),!C&&t(P?`Refer\xEAncias atualizadas. ${P} apontam para par\xE1grafos que n\xE3o existem mais.`:"Refer\xEAncias atualizadas com sucesso")}},"Atualizar refer\xEAncias"),g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let P=x.filter(C=>[...f.querySelectorAll("option")].some(I=>I.value===`${C.ref}-${C.item}`&&I.selected));if(!P.length){t("Selecione ao menos um par\xE1grafo numerado.");return}c(m,P,v.value,w())&&E.fechar()}},"Inserir")))})}function c(l,m,x,v){if(o.somenteLeitura(l))return o.recusarEscrita(),!1;let b=m.filter(E=>E.el.isConnected);if(!b.length)return t("Os par\xE1grafos escolhidos n\xE3o existem mais no documento."),!1;let p=b.map(E=>`<a href="#${ne(E.nome)}" class="ancoraSei refInternaPro anchorRefInternaPro" contenteditable="false">${ne(za(x,v,E.item))}</a>`),f=p.length>1?`${p.slice(0,-1).join(", ")} e ${p.at(-1)}`:p[0]??"",w=!1;return o.withEdit(l,()=>{let{mudar:E}=a(l,x,v);E.length&&At(e,E);for(let P of b)if(!P.ancorado&&!qo(e,l,P.el,P.nome,Yl))return;o.insertHtml(l,` ${f} `),w=!0}),qe(e),w}return{getRefInterna:i,updateRefsInternas:d,getNiveisParagrafos:r,clickScroolToRef:()=>qe(e)}},iniciar(e){qe(e)}};var ec={fundo:"#F0F8FF",texto:"#0000FF",tag:"u"},oc={fundo:"#FFF0F5",texto:"#FF0000",tag:"s"},ao=e=>e==="add"?ec:oc,tc="position:fixed;z-index:2147483000;padding:10px;background:#fff;border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2);text-align:left;",rc=new Set(["Shift","Meta","Control","Alt","AltGraph","CapsLock","NumLock","ScrollLock","Escape","ContextMenu","Dead","Unidentified","Process","Home","End","PageUp","PageDown","Insert"]),nc="Nenhuma revis\xE3o identificada neste documento.",ac="Revis\xF5es realizadas com sucesso",ic="No editor do SEI 5, o rastreio autom\xE1tico de altera\xE7\xF5es ao digitar ainda n\xE3o est\xE1 dispon\xEDvel. Selecione um trecho antes de digitar para registrar a revis\xE3o, ou use o gerenciador de revis\xF5es.";function qt(){let e=new Date,o=t=>String(t).padStart(2,"0");return`${o(e.getDate())}/${o(e.getMonth()+1)}/${e.getFullYear()} ${o(e.getHours())}:${o(e.getMinutes())}`}function Oo(e){let o=e.parentNode;o&&(o.insertBefore(e.ownerDocument.createTextNode(e.textContent??""),e),o.removeChild(e))}function ja(e){let o=e.previousElementSibling;o?.classList?.contains("reviewSP")&&o.parentNode?.removeChild(o)}function Ke(e){e.parentNode?.removeChild(e)}function sc(e,o){for(let a of[...e.querySelectorAll(".reviewDisplayPro")])Ke(a);let t=o.mode;if(t==="acceptAll"||t==="rejectAll"){for(let a of[...e.querySelectorAll(".reviewSeiPro")]){let s=a.getAttribute("data-review");s==="add"?(ja(a),t==="acceptAll"?Oo(a):Ke(a)):s==="delete"&&(t==="acceptAll"?Ke(a):Oo(a))}return}if(t!=="accept"&&t!=="reject")return;let r=[...e.querySelectorAll("span[data-id-review]")].find(a=>a.getAttribute("data-id-review")===String(o.idReview));if(!r)return;let n=(r.getAttribute("data-review")??o.type)==="add";n&&ja(r),t==="accept"?n?Oo(r):Ke(r):n?Ke(r):Oo(r)}var lc=new Set(["P","SPAN","B","I","U","S","STRONG","EM","BR","SUB","SUP","DEL","INS"]),cc=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","BASE","FORM","SVG","MATH","TEMPLATE","NOSCRIPT"]),dc=new Set(["class","style"]);function uc(e){for(let o of[...e.querySelectorAll(".reviewDisplayPro")])Ke(o);for(let o of[...e.querySelectorAll("*")]){if(!o.parentNode)continue;let t=o.tagName.toUpperCase();cc.has(t)?Ke(o):lc.has(t)||o.replaceWith(...o.childNodes)}for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes]){let r=t.name.toLowerCase(),n=r==="style"&&/url\s*\(|expression|javascript:|@import/i.test(t.value);(!dc.has(r)||n)&&o.removeAttribute(t.name)}}var Qa=new WeakMap,pc=e=>{let o=Qa.get(e);if(o)return o;let t={balao:null,gerenciador:null,instrumentados:new WeakSet,avisouCk5:!1,mousedownLigado:!1};return Qa.set(e,t),t};function Ua(e){let o=e.adaptador,t=pc(e),r=e.win,n=e.doc,a=R=>Y(n,R),s=()=>{let R=r.getOptionsPro?.("usuarioSistema");return typeof R=="string"?R:""},d=R=>new e.win.DOMParser().parseFromString(`<!doctype html><html><body>${R}</body></html>`,"text/html");function i(R,$,F){let K=R.comment??"",J=String(R.id_review),U=String(R.type),ee=ao(U),se=R.html?typeof R.html=="string"?Ee(n,R.html):R.html:null,fe=(Te,we,Je,xi,yi)=>{let Qo=g("span",{class:"action",role:"button",tabindex:"0",style:`float:right;font-size:80%;margin-left:10px;cursor:pointer;color:${we};`,...F?{}:{"data-spro-click":"parent.removeReviewPro"},"data-readonly":String($),"data-id-review":J,"data-mode":Te,"data-type":U,title:xi},he(yi,14,n),` ${Je}`);return F&&(Qo.addEventListener("click",()=>F.decidir(Te,J,U,$)),Qo.addEventListener("keydown",Wt=>{let Kt=Wt.key;(Kt==="Enter"||Kt===" ")&&(Wt.preventDefault(),F.decidir(Te,J,U,$))})),Qo},ve=K===""?$?"Nenhum coment\xE1rio":"Adicionar coment\xE1rio":K,ye=Te=>{let we=g("span",{style:"color:#777;font-size:90%;display:block;font-style:italic;margin:10px 0 5px 0;padding:5px;border-radius:5px;",...Te?{"data-info":K===""?"new":"update",...F?{}:{"data-spro-click":"parent.addCommentReviewPro"}}:{}},he("nota",14,n)," ",g("span",{class:"commentReview info",style:"padding:3px;"},ve));return Te&&F&&we.addEventListener("click",()=>F.comentar(we)),we},ze=s()===R.user&&!$;return g("div",{class:"reviewDisplayPro",unselectable:"on"},g("span",{contenteditable:"false"},R.text?g("span",{style:"margin:5px;display:block;"},g("span",{style:`background-color:${ee.fundo};`},g(ee.tag,{style:`color:${ee.texto};`},R.text))):null,se?g("div",{class:"textReview","data-spro-tip":"Clique para rolar at\xE9 o texto",...F?{onclick:()=>F.rolar(J)}:{"data-spro-click":"scroolToReview","data-spro-args":JSON.stringify([J])}},...se):null,g("span",{style:"color:#777;font-size:90%;margin-left:5px;"},he("pessoa",14,n),g("span",{class:"info"})," ",g("strong",{class:"title-reviewtip",title:R.user},R.user)),g("span",{style:"color:#777;font-size:80%;margin-left:10px;font-style:italic;"},he("relogio",13,n),` ${R.date}`),fe("accept","#9CB639","Aceitar","Aceitar revis\xE3o","check"),fe("reject","#E46E64","Rejeitar","Rejeitar revis\xE3o","cancelar"),ze?ye(!0):K===""&&!$?null:ye(!1)))}function c(R){return{date:R.getAttribute("data-date-review")??"",id_review:R.getAttribute("data-id-review")??"",type:R.getAttribute("data-review")??"",user:R.getAttribute("data-user-review")??"",comment:R.getAttribute("data-comment")??"",text:!1}}function l(R,$){return o.somenteLeitura(R)?(o.recusarEscrita(),!1):(o.versao===4?o.withEdit(R,()=>o.transformBodyHtml(R,$)):o.transformBodyHtml(R,$),!0)}function m(R,$){let F=d(R).body;return $(F),F.innerHTML}function x(R){let $=t.balao;if($){if(!R){let F=!1;try{F=$.el.matches(":hover")}catch{F=!1}if(F)return}$.el.remove(),t.balao=null}}function v(R,$){x(!0);let F=R?.closest?.("span.reviewSeiPro");if(!F)return;let K={rolar:ee=>O(ee),decidir:(ee,se,fe,ve)=>I({mode:ee,idReview:se,type:fe,readonly:ve}),comentar:ee=>w(ee)},J=i(c(F),!1,K);J.setAttribute("style",tc),n.body.append(J),t.balao={el:J,marca:F};let U=F.getBoundingClientRect?.();if(U){let ee=F.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),se=J.getBoundingClientRect?.().width??0,fe=Math.max(8,Math.min(U.left+(ee?.left??0),(e.win.innerWidth||0)-se-8));J.style.left=`${fe}px`,J.style.top=`${U.bottom+(ee?.top??0)+4}px`,J.style.setProperty("margin","0","important")}}function b(R){x(!1)}function p(R,$){$!==""?(R.setAttribute("data-comment",$.replace(/(\r\n|\n|\r)/gm," ")),R.setAttribute("data-date-review",qt())):R.removeAttribute("data-comment")}function f(R){let $=o.getInstance(R);if(!$)return;if(o.versao!==5){o.saveSnapshot($);return}let F=R.getAttribute("data-id-review")??"",K=R.getAttribute("data-comment"),J=R.getAttribute("data-date-review");l($,U=>m(U,ee=>{let se=[...ee.querySelectorAll("span[data-id-review]")].find(fe=>fe.getAttribute("data-id-review")===F);se&&(K!==null?(se.setAttribute("data-comment",K),J!==null&&se.setAttribute("data-date-review",J)):se.removeAttribute("data-comment"))}))}function w(R){let $=R.querySelector(".commentReview");if(!$)return;let F=o.getInstance(R);if(F&&o.somenteLeitura(F)){o.recusarEscrita();return}let K=(t.balao?.el.contains(R)?t.balao.marca:null)??R.closest(".reviewSeiPro");if(!K||(R.getAttribute("data-info")==="new"&&($.textContent=""),$.setAttribute("contenteditable","true"),$.focus?.(),$.getAttribute("data-spro-edicao")))return;$.setAttribute("data-spro-edicao","sim");let J=()=>{let U=($.textContent??"").trim();R.setAttribute("data-info",U!==""?"update":"new"),p(K,U)};$.addEventListener("keydown",U=>{if(U.key==="Enter"){U.preventDefault(),$.blur?.();return}setTimeout(J,100)}),$.addEventListener("blur",()=>{J(),f(K)})}function E(R){R&&w(R)}function P(R){let $=n.querySelector("#boxReviews");$&&($.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R))),n.querySelector("#reviewBarra")?.setAttribute("hidden",""))}function C(R,$,F){let K=$??o.getInstance(R);if(!K)return;let J=F??{mode:R?.getAttribute("data-mode")??void 0,idReview:R?.getAttribute("data-id-review")??void 0,type:R?.getAttribute("data-type")??void 0,readonly:R?.getAttribute("data-readonly")==="true"};if(x(!0),!l(K,ee=>m(ee,se=>sc(se,J))))return;if(J.mode==="acceptAll"||J.mode==="rejectAll"){if(!n.querySelector("#boxReviews"))return;P(ac);let ee=t.gerenciador;setTimeout(()=>{ee&&t.gerenciador===ee&&ee.fechar()},3e3)}else J.readonly&&Z()}function I(R){let $=o.getInstance();$&&C(null,$,R)}function N(R){let $=o.getInstance(R);$&&C(R,$)}function B(R){for(let $ of o.getAllInstances()){let F=o.findInBody($,".reviewSeiPro").find(K=>K.getAttribute("data-id-review")===R);if(F)return F}return null}function O(R){let $=B(String(R));if(!$)return;let F=n.getElementById("divEditores");if(o.versao===4&&F?.scrollTo){let K=$.closest("p")??$,J=K.getBoundingClientRect?.();if(J){F.scrollTo({top:J.top+(K.ownerDocument.defaultView?.pageYOffset??0)+200,behavior:"smooth"});return}}$.scrollIntoView?.({behavior:"smooth",block:"center"})}function q(R,$,F,K=!0){let J=ao(R);return g("span",{"data-review":R,class:"reviewSeiPro","data-id-review":$,"data-date-review":qt(),"data-user-review":s(),style:`background-color:${J.fundo};`},...K?[g(J.tag,{style:`color:${J.texto};`},...F)]:F)}function z(R,$,F,K,J,U){let ee=De(8);if(F==="change"){if(o.versao===4){let Je={"data-review":$,"data-user-review":s(),"data-date-review":qt(),"data-id-review":ee,class:"reviewSeiPro"};o.applyStyle(R,{element:"span",attributes:{...Je,style:`background-color: ${ao($).fundo}`}}),o.applyStyle(R,{element:ao($).tag,attributes:{...Je,style:`color:${ao($).texto}`}});return}let ye=o.getSelectedHtml(R),ze=ao($),Te=ye?Ee(n,ye):[g(ze.tag,{style:`color:${ze.texto};`})],we=q($,ee,Te,!1);o.withEdit(R,()=>o.insertHtml(R,we.outerHTML));return}let se=q($,ee,[n.createTextNode(K)]),fe=J?'<span class="reviewSP">&nbsp;</span> ':"",ve=U?`${g("p",{class:U},se).outerHTML} `:se.outerHTML+fe;o.withEdit(R,()=>o.insertHtml(R,ve))}function G(R,$,F,K,J){let U=o.getInstance();U&&z(U,R==="delete"?"delete":"add",$==="change"?"change":"insert",F??"",K??!1,J??!1)}let V=()=>[...n.querySelectorAll(".getReviewButton")],W=()=>V().some(R=>R.classList.contains("cke_button_on"));function k(R){let $=R,F=typeof $.getSelection=="function"?$.getSelection():null;return F&&typeof F.getRanges=="function"&&typeof $.createRange=="function"?$:null}let y=()=>e.win.CKEDITOR??{};function u(R){let $=R.getSelection()?.getRanges()??[],F=$[$.length-1];if(!F||!R.createRange)return null;let K=R.createRange();return K.setStart(F.endContainer,F.endOffset),K.setEnd(F.endContainer,F.endOffset),K}function h(R,$){let F=R.getSelection()?.getRanges()[0];if(!F)return null;let K=F.startContainer,J=y(),U=J.NODE_TEXT??3,ee=$==="prev"?F.startOffset-1:F.startOffset;if(K.type===U&&F.startOffset)return K.getText()[ee]??null;let se=J.dom?.walker;if(!se||!R.editable)return null;F.collapse(!0),F.setStartAt(R.editable(),J.POSITION_AFTER_START??3);let fe=new se(F);for(let ve=fe.previous();ve;ve=fe.previous())if(ve.type===U)return ve.getText().slice(-1);return null}function A(R){let $=R.getSelection()?.getNative?.(),F=$?.focusNode?.parentElement??null,K=$?.anchorNode?.parentElement??null,J=[];for(let U=F;U&&(J.push(U.cloneNode(!0)),U!==K);U=U.nextElementSibling);return J}let T=R=>R?.closest("span")?.getAttribute("data-review")==="add";function S(R,$,F){let K=F.data?.keyCode,J=F.data?.domEvent?.$?.key??"",U=$.getSelection();if(!U)return;let ee=U.getStartElement()?.$??null,se=ee?.closest("span")??null,fe=U.getSelectedText();if(se?.classList.contains("commentReview"))return;let ve=ye=>ye===" "?"\xA0":ye;if(fe===""&&K===8&&se?.getAttribute("data-review")!=="add"){o.saveSnapshot(R);let ye=u($),ze=h($,"prev");ze&&z(R,"delete","insert",ve(ze),!1,!1),ye&&U.selectRanges([ye]),o.saveSnapshot(R)}else if(fe===""&&K===46){o.saveSnapshot(R),u($);let ye=h($,"next");ye&&z(R,"delete","insert",ve(ye),!1,!1),o.saveSnapshot(R)}else if(!_(J,F))if(fe!==""){o.saveSnapshot(R);let ye=L(K,J);if(fe.includes(`

`)){for(let we of A($))z(R,"delete","insert",we.textContent??"",!0,we.getAttribute("class")??!1);o.saveSnapshot(R)}else z(R,"delete","insert",fe,!0,!1),z(R,"add","insert",ye,!1,!1),o.saveSnapshot(R);let Te=($.getSelection()?.getStartElement()?.$??null)?.closest("span")??null;if(K!==8&&K!==46&&J.length===1&&Te?.getAttribute("data-review")==="add"){let we=u($);setTimeout(()=>{for(let Je of Te.querySelectorAll("u"))Je.textContent=J;we&&$.getSelection()?.selectRanges([we])})}}else T(ee)||(o.saveSnapshot(R),z(R,"add","change","",!1,!1),o.saveSnapshot(R))}let _=(R,$)=>R===""||rc.has(R)||R.startsWith("Arrow")||M($),M=R=>{let $=R.data?.domEvent?.$;return!!($&&($.ctrlKey||$.metaKey)&&!$.altKey)};function L(R,$){return R===8?" ":R===46||R===32?"":$.length===1?$:""}function D(R,$){let F=$.data?.keyCode,K=$.data?.domEvent?.$?.key??"";if(_(K,$))return;let J=o.getSelectedText(R);if(J!==""){let U=L(F,K);z(R,"delete","insert",J,!0,!1),U&&z(R,"add","insert",U,!1,!1);return}t.avisouCk5||(t.avisouCk5=!0,a(ic))}function H(R){let $=o.getInstance();$&&X($,R??{})}function Q(R){let $=o.getInstance(R??null);return!$||t.instrumentados.has($)?!1:(o.versao===4?o.on($,"key",F=>{W()&&X($,F)}):o.on($,"keydown",F=>{let K=F;W()&&X($,{data:{keyCode:K.keyCode,domEvent:{$:K}}})}),t.instrumentados.add($),!0)}function X(R,$){let F=o.versao===4?k(R):null;F?S(R,F,$):D(R,$)}function oe(R){let $=V(),F=!W();for(let K of $)K.classList.add(F?"cke_button_on":"cke_button_off"),K.classList.remove(F?"cke_button_off":"cke_button_on"),K.setAttribute("aria-pressed",String(F));F&&Q(R??null)}function ie(R){let $=o.findInBody(R,".reviewSeiPro"),F=new Set,K={rolar:U=>O(U),decidir:(U,ee,se,fe)=>I({mode:U,idReview:ee,type:se,readonly:fe}),comentar:()=>{}},J=[];for(let U of $){let ee=U.getAttribute("data-id-review")??"";if(ee!==""&&F.has(ee))continue;F.add(ee);let se=(U.closest("p")??U).cloneNode(!0);for(let ve of[se,...se.querySelectorAll(".reviewSeiPro")])ve.classList.contains("reviewSeiPro")&&(ve.getAttribute("data-id-review")??"")===ee&&ve.classList.add("reviewHighlights");uc(se);let fe=[...se.childNodes].map(ve=>n.importNode(ve,!0));J.push(i({...c(U),html:fe},!0,K))}return J}function Z(R){let $=n.querySelector("#boxReviews");if(!$)return;x(!0);let F=o.getInstance(),K=F?ie(F):[],J=n.querySelector("#reviewBarra");if(K.length===0){$.replaceChildren(g("div",{class:"spro-nota"},g("label",{},R??nc))),J?.setAttribute("hidden","");return}$.replaceChildren(...K),J?.removeAttribute("hidden");let U=n.querySelector("#reviewContagem");U&&(U.textContent=K.length===1?"1 revis\xE3o no documento":`${K.length} revis\xF5es no documento`)}function me(R){if(!o.getInstance(R??null))return;t.gerenciador?.fechar();let F=se=>()=>I({mode:se}),K=g("button",{type:"button",class:"spro-botao",id:"reviewRejectAll",title:"Rejeitar todas as revis\xF5es",onclick:F("rejectAll")},"Rejeitar todas"),J=g("button",{type:"button",class:"spro-botao primario",id:"reviewAcceptAll",title:"Aceitar todas as revis\xF5es",onclick:F("acceptAll")},"Aceitar todas"),U=re(ce("Altera\xE7\xF5es e coment\xE1rios marcados no texto. Aceitar mant\xE9m a altera\xE7\xE3o; rejeitar a desfaz. Clique no trecho para ir at\xE9 ele no documento."),g("div",{class:"spro-barra",id:"reviewBarra"},g("span",{class:"spro-nota",id:"reviewContagem"}),g("div",{style:"display:flex;gap:8px;"},K,J)),g("div",{id:"boxReviews"}));U.id="dialogReviewPro";let ee=te(n,{titulo:"Gerenciar Revis\xF5es",largura:700,conteudo:U,aoFechar:()=>{t.gerenciador===ee&&(t.gerenciador=null),x(!0)}});t.gerenciador=ee,Z()}return{globais:{setStyleReview:G,showReviewTips:v,hideReviewTips:b,scroolToReview:O,getHtmlReviewDisplayPro:(R,$)=>i(R,$??!1,null).outerHTML,addCommentReviewPro:E,removeReviewPro:N,setRemoveReviewPro:C,getBoxCtrReview:me,getDialogReview:()=>{},contentDialogReview:Z,getBoxReview:oe,initStyleReview:Q,getStyleReview:H},iniciar:()=>{o.versao!==5||t.mousedownLigado||(t.mousedownLigado=!0,n.addEventListener("mousedown",R=>{let $=R.target;if(!$||t.balao?.el.contains($))return;let F=$.closest?.("span.reviewSeiPro");F&&$.closest(".ck-editor__editable_inline")&&e.checkOpcao("revisaotexto")?v(F):x(!1)},!0))}}}var Va={id:"review",globais:e=>Ua(e).globais,iniciar:e=>Ua(e).iniciar()};var mc='<p class="sessionBreakPro" style="counter-reset: paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 "></p>',fc="paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 ",Ga={id:"session-break",globais:e=>({getSessionBreak:o=>No(e,o,mc,(t,r)=>{if(e.adaptador.versao!==5)return;let n=t,a=n.plugins?.has("GeneralHtmlSupport")?n.plugins.get("GeneralHtmlSupport"):null,s=Ie(n,r)?.previousSibling;a&&s?.name==="paragraph"&&a.setModelHtmlStyles("p",{"counter-reset":fc},s)})})};var gc="\u2588",Ae="sigiloSEI",Be="sigiloSEI_tarja",bc="https://seipro.app/pages/SIGILODOC.html",zo=e=>e,hc=e=>String(e).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Bo=(e,o)=>new RegExp(`\\b${hc(e)}\\b`,o),He=(e,o,t)=>e===1?o:t,vc=e=>e.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi)??[],xc=e=>e.match(/(([0-9]{3}.[0-9]{3}.[0-9]{3}-[0-9]{2}))/gi)??[],Wa=e=>[...e].sort().filter((o,t,r)=>!t||o!==r[t-1]);function $t(e){let o=e.parentNode;if(o){for(;e.firstChild;)o.insertBefore(e.firstChild,e);o.removeChild(e)}}function Ka(e,o){let t=Bo(o,"igm");for(let r of[...e.childNodes])if(r.nodeType===3){let n=r.nodeValue??"";if(t.lastIndex=0,!t.test(n))continue;t.lastIndex=0;let a=r.ownerDocument,s=a.createDocumentFragment(),d=0,i=t.exec(n);for(;i!==null;){if(i[0]==="")t.lastIndex++;else{i.index>d&&s.appendChild(a.createTextNode(n.slice(d,i.index)));let c=a.createElement("span");c.className=Ae,c.textContent=i[0],s.appendChild(c),d=i.index+i[0].length}i=t.exec(n)}d<n.length&&s.appendChild(a.createTextNode(n.slice(d))),r.parentNode?.insertBefore(s,r),r.parentNode?.removeChild(r)}else if(r.nodeType===1){let n=r;if(n.classList?.contains(Ae)||n.classList?.contains(Be))continue;Ka(n,o)}}function Ja(e){let o=e?.classes;if(!o)return[];if(typeof o=="string")return o.split(/\s+/);if(Array.isArray(o))return o.slice();let t=o;if(typeof t.forEach=="function"){let r=[];return t.forEach(n=>{r.push(n)}),r}return Object.keys(o)}function Ho(e){return!e||typeof e.is!="function"||!e.is("$text")?!1:Ja(e.getAttribute("htmlSpan")).includes(Ae)}function yc(e){let o={...e},t=Ja(e).filter(n=>n&&n!==Ae);t.length?o.classes=t:delete o.classes;let r=n=>!n||typeof n=="object"&&Object.keys(n).length===0;return r(o.classes)&&r(o.attributes)&&r(o.styles)?null:o}function Ec(e){try{let o=e.document.selection,t=o.getFirstPosition();if(!t)return null;let r=t.textNode;if(Ho(r)||(r=Ho(t.nodeAfter)?t.nodeAfter:o.isCollapsed&&Ho(t.nodeBefore)?t.nodeBefore:null),!r)return null;let n=r.getAttribute("htmlSpan"),a=JSON.stringify(n),s=c=>Ho(c)&&JSON.stringify(c.getAttribute("htmlSpan"))===a,d=r,i=r;for(;s(d.previousSibling);)d=d.previousSibling;for(;s(i.nextSibling);)i=i.nextSibling;return{range:e.createRange(e.createPositionBefore(d),e.createPositionAfter(i)),valor:n}}catch{return null}}function Ot(e){if(!e)return;let o=zo(e);if(o.model||o._saidaSigiloProRegistrada)return;let t=o.dataProcessor?.htmlFilter;!t||typeof t.addRules!="function"||(o._saidaSigiloProRegistrada=!0,t.addRules({elements:{span(r){let n=r.attributes;n&&/(^|\s)sigiloSEI_tarja(\s|$)/.test(n.class??"")&&delete n["data-text"]}}},{applyToAll:!0}))}function kc(e){if(!e)return!1;if(typeof e=="string")return/(^|\s)sigiloSEI_tarja(\s|$)/.test(e);let o=e;return typeof o.indexOf=="function"?o.indexOf(Be)!==-1:typeof o.has=="function"?o.has(Be):Object.hasOwn(e,Be)}function Ht(e){if(!e)return;let o=zo(e);if(!o.model||o._saidaSigiloCK5ProRegistrada)return;let t=o.data?.downcastDispatcher;!t||typeof t.on!="function"||(o._saidaSigiloCK5ProRegistrada=!0,t.on("attribute",(r,n,a)=>{if(a?.options?.seiProInterno)return;let s=n?.attributeNewValue;if(!s||typeof s!="object"||!s.attributes||!Object.hasOwn(s.attributes,"data-text")||!kc(s.classes))return;let d={};for(let i of Object.keys(s.attributes))i!=="data-text"&&(d[i]=s.attributes[i]);n.attributeNewValue={...s,attributes:d}},{priority:"high"}))}function wc(e){Ot(e),Ht(e)}function Le(e,...o){let t=e==="ok"?"check":e==="aviso"?"alerta":"nota",r=e==="ok"?"var(--spro-ok)":e==="aviso"?"var(--spro-aviso)":"var(--spro-destaque)",n=he(t,15);return n.setAttribute("style",`color:${r};vertical-align:-2px;margin-right:6px;`),g("label",{},n,...o)}var Cc=()=>g("br"),Xa={id:"sigilo",globais(e){let o=e.adaptador,t=e.win,r=C=>Y(e.doc,C);function n(C,I){let N=e.doc.defaultView?.DOMParser??globalThis.DOMParser,B=new N().parseFromString(`<!doctype html><html><body>${C}</body></html>`,"text/html");return I(B.body),B.body.innerHTML}function a(C){let I=null;return o.transformBodyHtml(C,N=>(I=N,N)),I}let s=(C,I)=>typeof t.randomNumber=="function"?t.randomNumber(C,I):Math.floor(Math.random()*(I-C+1)+C);function d(C,I){if(typeof t.hasSelection=="function"&&!t.hasSelection(C))return r(I),null;let N=o.getSelectedHtml(C);return N||(r(I),null)}function i(C){let I=o.getInstance(C);if(!I)return;if(o.somenteLeitura(I)){o.recusarEscrita();return}let N=zo(I).model;if(N){let z=Ec(N);if(z){N.change(G=>{let V=yc(z.valor);V?G.setAttribute("htmlSpan",V,z.range):G.removeAttribute("htmlSpan",z.range)});return}}let B=N?null:o.getSelectionElement(I),O=B?.closest?B.closest(`span.${Ae}`):null;if(O){let z=`seiProUnmark_${Date.now()}`;try{O.setAttribute("data-seipro-unmark",z)}catch{}o.transformBodyHtml(I,G=>n(G,V=>{let W=V.querySelector(`span.${Ae}[data-seipro-unmark="${z}"]`);W&&$t(W)}));return}let q=d(I,"Selecione um texto para adicionar a marca de sigilo.");q!==null&&o.withEdit(I,()=>o.insertHtml(I,`<span class="${Ae}">${q}</span>`))}function c(C){let I=o.getInstance(C);if(!I)return;if(o.somenteLeitura(I)){o.recusarEscrita();return}let N=d(I,"Selecione um texto para tarjar.");N!==null&&(o.withEdit(I,()=>o.insertHtml(I,`<span class="${Ae}">${N}</span>`)),setTimeout(()=>f(null,"apply",!1,!1,I),0))}let l=(C,I)=>C?.querySelector(`#${I}`)??null,m=(C,...I)=>{C&&(C.replaceChildren(...I),C.removeAttribute("hidden"))},x=C=>{C&&(C.replaceChildren(),C.setAttribute("hidden",""))},v=C=>C&&typeof C.querySelector=="function"?C:null;function b(C,I){let N=v(C);if(!N)return;let B=I??o.getInstance();if(!B)return;let O=o.getBodyContainer(B),q=O?O.querySelectorAll(`p span.${Ae}`).length:0;m(l(N,"tabSigilo1_result"),q===0?Le("info",'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o bot\xE3o de marca de sigilo da barra de ferramentas.'):Le("info",`${q} ${He(q,"marca","marcas")} de sigilo ${He(q,"encontrada","encontradas")} no documento!`))}function p(C){let I=C??o.getInstance();I&&o.transformBodyHtml(I,N=>n(N,B=>{let O=B.querySelectorAll(`.${Be}`).length;for(let q of B.querySelectorAll(".sigiloSEI_sigilo_mark"))q.parentNode?.removeChild(q);if(O>0){let q=B.ownerDocument.createElement("p");q.setAttribute("class","sigiloSEI_sigilo_mark"),q.setAttribute("contenteditable","false"),q.setAttribute("style","font-size: 6pt;color: #ccc;font-family: monospace;"),q.textContent=`#_contem_${O}_marcas_sigilo`,B.appendChild(q)}}))}function f(C,I,N=!1,B=!1,O){let q=O??o.getInstance();if(!q)return;let z=v(C),G=l(z,"tabSigilo1_result"),V=l(z,"tabSigilo2_result"),W=l(z,"tabSigilo3_result"),k=zo(q).model;if(I==="replace"){let y=l(z,"inputSigiloTexto"),u=N||(z?(y?.value??"").trim():""),h;if(u!==""){let A=0;B&&z&&(A=Number.parseInt(V?.querySelector(".count")?.textContent??"0",10)||0);let T=0,S=0;if(o.transformBodyHtml(q,_=>n(_,M=>{for(let D of M.querySelectorAll("p")){for(let H of D.querySelectorAll(`span.${Ae}`))Bo(u,"igm").test(H.textContent??"")&&$t(H);Ka(D,u)}T=[...M.querySelectorAll("p")].map(D=>D.textContent).join(" ").match(Bo(u,"igm"))?.length??0})),k&&T>0){let _=Bo(u,"i"),M=a(q);S=T,T=0,typeof M=="string"&&n(M,L=>{for(let D of L.querySelectorAll(`p span.${Ae}`))_.test(D.textContent??"")&&T++})}if(T===0&&S>0)h=Le("aviso","Texto encontrado, mas o editor n\xE3o manteve a marca de sigilo.");else if(T>0){let _=T+A;h=Le("ok",g("span",{class:"count"},String(_)),` ${He(_,"marca","marcas")} ${He(_,"adicionada","adicionadas")} com sucesso!`)}else h=Le("info","Nenhum texto encontrado!")}else h=Le("info","Digite um texto para adicionar a marca de sigilo");z&&(m(V,h),x(W),b(z,q))}else if(I==="remove"){let y=0;o.transformBodyHtml(q,h=>n(h,A=>{for(let T of A.querySelectorAll(`span.${Ae}`))$t(T),y++;for(let T of A.querySelectorAll(`span.${Be}`)){let S=T.getAttribute("data-text");if(typeof S!="string"||S==="")continue;let _=Ee(A.ownerDocument,`<div>${S}</div>`)[0];for(;_?.firstChild;)T.parentNode?.insertBefore(_.firstChild,T);T.parentNode?.removeChild(T),y++}}));let u=y===0?Le("info","Nenhuma marca encontrada!"):Le("ok",`${y} ${He(y,"marca","marcas")} ${He(y,"removida","removidas")} com sucesso!`);z&&(m(W,u),x(V),b(z,q)),p(q)}else if(I==="apply"){wc(q);let y=0,u=0;if(o.transformBodyHtml(q,h=>n(h,A=>{u=A.querySelectorAll(`span.${Be}`).length;for(let T of A.querySelectorAll(`span.${Ae}`))A.contains(T)&&(T.setAttribute("data-text",T.innerHTML),T.textContent=gc.repeat(s(8,15)),T.setAttribute("class",Be),y++)})),k&&y>0){let h=a(q);typeof h=="string"&&n(h,A=>{y=Math.min(y,Math.max(0,A.querySelectorAll(`span.${Be}`).length-u))})}y>0?m(G,Le("ok",`${y} ${He(y,"marca","marcas")} ${He(y,"tarjada","tarjadas")} com sucesso!`,Cc(),`${He(y,"Esta marca tarjada poder\xE1 ser revertida","Estas marcas tarjadas poder\xE3o ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`)):z&&b(z,q),z&&(x(V),x(W)),p(q)}else if(I==="email_cpf"){z&&x(V);let u=o.getBodyContainer(q)?.textContent??"",h=Wa(vc(u)),T=[...Wa(xc(u)),...h];if(T.length===0){z&&m(V,Le("info","Nenhum dado pessoal (e-mail ou CPF) encontrado!"));return}for(let S of T)f(z,"replace",S,!0,q)}}function w(C){let I=C??o.getInstance();if(!I)return;let N=o.getSelectedText(I)||"",B=g("input",{type:"text",id:"inputSigiloTexto",value:N,placeholder:"Texto a marcar",autocomplete:"off",spellcheck:"false"}),O=(h,A,T,S=!0)=>g("button",{type:"button",id:h,class:S?"spro-botao primario":"spro-botao",onclick:T},A),q=h=>g("div",{id:h,class:"spro-nota",hidden:""}),z=g("div",{id:"dialogSigiloPro",class:"spro-form"}),G=h=>()=>f(z,h,!1,!1,I),V=re(ce("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),j("Localizar texto e adicionar marca de sigilo",{para:"inputSigiloTexto",dica:"Cada ocorr\xEAncia do texto, no documento inteiro, recebe a marca de sigilo."},g("div",{class:"spro-linha"},B,O("btnSigiloReplace","Adicionar",G("replace")))),j("Localizar dados pessoais",{dica:"Procura e-mails e CPFs em todo o documento e adiciona a marca de sigilo a cada um."},g("div",{},O("btnSigiloEmailCpf","Localizar dados pessoais",G("email_cpf"),!1))),q("tabSigilo2_result")),W=re(ce("A tarja cobre com blocos pretos todo o texto que est\xE1 com marca de sigilo."),j("Aplicar tarja de sigilo no documento",{},g("div",{},O("btnSigiloApply","Aplicar tarja",G("apply")))),q("tabSigilo1_result")),k=re(ce("Tira as marcas de sigilo e devolve o texto original das tarjas."),j("Remover todas as marcas de sigilo do documento",{},g("div",{},O("btnSigiloRemove","Remover marcas",G("remove")))),q("tabSigilo3_result"),g("div",{id:"tabSigilo3_info",class:"spro-nota"},Le("aviso","Marcas de sigilo j\xE1 tarjadas n\xE3o poder\xE3o ser revertidas ap\xF3s salvar e abandonar este editor de documentos."))),y=re(ce("Acesse o guia r\xE1pido sobre como ",g("a",{href:bc,target:"_blank",rel:"noopener noreferrer",class:"linkDialog"},"adicionar marca de sigilo e tarjas pretas de confidencialidade"),".")),u=Ce("sigilo",[["localizar","1. Localizar texto e dados pessoais"],["tarjar","2. Tarjar marcas de sigilo"],["remover","Remover marcas"],["guia","Guia r\xE1pido"]],{localizar:V,tarjar:W,remover:k,guia:y});z.append(g("div",{id:"sigiloTabs"},u.barra,g("div",{},...u.paineis))),te(e.doc,{titulo:"Gerenciar marcas de sigilo do documento",largura:720,conteudo:z}),u.selecionar("localizar"),b(z,I)}function E(C){let I=o.getInstance(C);I&&w(I)}function P(){}return{getMarkSigilo:i,getTarjaSigilo:c,getBoxSigilo:E,getDialogSigilo:P,openDialogSigilo:w,actionsMarkSigilo:f,registrarSaidaSigiloCK4Pro:Ot,registrarSaidaSigiloCK5Pro:Ht,rodapeSigiloMark:p,htmlTabSigiloResult:b}},iniciar(e){if(e.adaptador.versao===5)Ht(e.adaptador.getInstance());else for(let o of e.adaptador.getAllInstances())Ot(o)}};var Za=["seiSlim","seiSlim_parent","seiSlim_view"],Fo="seiSlim_editor";function Ya(e,o){for(let t of e.doc.querySelectorAll(".getNewStyleButton"))t.classList.toggle("cke_button_on",o),t.classList.toggle("cke_button_off",!o)}function ei(e,o){if(o){for(let t of e.doc.head.querySelectorAll('link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]'))t.remove();e.win.insertFontIcon?.("head"),e.doc.body.classList.add(...Za),(e.win.localStorage?.getItem("darkModePro")||e.doc.documentElement.getAttribute("data-spro-tema")==="escuro")&&e.doc.body.classList.add("dark-mode")}else e.doc.body.classList.remove(...Za),e.win.localStorage?.getItem("seiSlim")||e.doc.body.classList.remove("dark-mode")}var oi={id:"style-editor",iniciar(e){e.win.addEventListener("storage",o=>{let t=o;if(t.key!==Fo)return;let r=!!t.newValue;Ya(e,r),ei(e,r)})},globais(e){function o(t){t==="set"?e.win.localStorage.setItem(Fo,"true"):e.win.localStorage.removeItem(Fo),ei(e,t==="set")}return{getBoxStyleEditor(t){let r=!e.win.localStorage.getItem(Fo);Ya(e,r),o(r?"set":"remove")},updateStyleEditor:o}}};var ti="seipro-estilos-frequentes-css",Bt="spro-estilo-frequente",zt="spro-estilo-frequente-ultimo",ri="Mais usados";function Ft(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function Ac(e,o){let t=Ft(e,"EstiloUI")?.estilosPermitidos;if(!t||typeof t.remove!="function"||typeof t.addMany!="function")return 0;let r=Array.from(t),n=r;try{let c=e.model.document.selection.anchor?.root?.rootName,l=Ft(e,"EstiloEditing")?.getEstilosPermitidos?.(c);Array.isArray(l)&&l.length===r.length&&l.every(m=>r.includes(m))&&(n=l)}catch{}let{frequentes:a}=bo(n.map(c=>c.nome),eo(o)),s=new Set(a),d=new Map(n.map(c=>[c.nome,c])),i=[...a.map(c=>d.get(c)).filter(c=>!!c),...n.filter(c=>!s.has(c.nome))];if(i.length!==r.length||i.some((c,l)=>c!==r[l])){for(;t.length;)t.remove(0);t.addMany(i)}return a.length}function Sc(e){if(e<=0)return"";let o=".ck.ck-dropdown.estilo .ck-dropdown__panel .ck-list";return[`${o} > li:nth-child(${e}) { border-bottom: 1px solid var(--ck-color-base-border, #c4c4c4); margin-bottom: 4px; padding-bottom: 4px; }`,`${o} > li:first-child::before { content: "${ri}"; display: block; padding: 4px 10px 2px; font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; opacity: .65; }`].join(`
`)}var Pc=[`li.${zt} { border-bottom: 1px solid #c4c4c4; margin-bottom: 3px; padding-bottom: 3px; }`,`ul.cke_panel_list > li.${Bt}:first-child::before { content: "${ri}"; display: block; padding: 4px 6px 2px; font: bold 10px/1.2 Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; color: #666; }`].join(`
`);function ni(e,o){if(!e)return;let t=e.getElementById(ti);if(!t){if(!o)return;t=e.createElement("style"),t.id=ti,(e.head||e.documentElement).appendChild(t)}t.textContent!==o&&(t.textContent=o)}function Tc(e,o){let t=e?._?.list,r=t?._?.items,n=t?.element?.$;if(!r||!n)return 0;let a=n.ownerDocument,s=Object.keys(r),{frequentes:d}=bo(s,eo(o)),i=new Set(d),c=[...d,...s.filter(x=>!i.has(x))],l=a.activeElement,m=new Map;for(let x of c){let v=a.getElementById(r[x]??"");v?.parentElement&&(v.classList.toggle(Bt,i.has(x)),v.classList.remove(zt),m.set(v.parentElement,[...m.get(v.parentElement)??[],v]))}for(let[x,v]of m){v.filter(f=>f.classList.contains(Bt)).at(-1)?.classList.add(zt);let p=Array.from(x.children).filter(f=>v.includes(f));if(!(p.length===v.length&&p.every((f,w)=>f===v[w])))for(let f of v)x.appendChild(f)}return l&&l!==a.activeElement&&n.contains(l)&&l.focus?.(),d.length&&ni(a,Pc),d.length}var ai={id:"styles-frequentes",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("estilosfrequentes"))return;let o=(()=>{try{return e.win.localStorage??null}catch{return null}})();if(e.adaptador.versao===5){let t=e.adaptador.getInstance();if(!t||t.__sproEstilosFrequentes)return;t.__sproEstilosFrequentes=!0;let r=()=>{try{ni(e.doc,Sc(Ac(t,o)))}catch{}},n=()=>Ft(t,"EstiloEditing")?.estilos??{};t.commands?.get?.("estilo")?.on?.("execute",(a,s)=>{let d=s?.[0];typeof d=="string"&&Object.hasOwn(n(),d)&&(oo(d,o),setTimeout(r,0))},{priority:"low"}),t.commands?.get?.("style")?.on?.("execute",(a,s)=>{let d=s?.[0]?.styleName;typeof d=="string"&&oo(d,o)},{priority:"low"}),t.model?.document?.selection?.on?.("change",r,{priority:"low"}),r();return}for(let t of e.adaptador.getAllInstances()){let r=t?.ui?.get?.("Styles");if(!r||r.__sproEstilosFrequentes)continue;r.__sproEstilosFrequentes=!0;let n=r.onOpen;r.onOpen=function(...s){let d=typeof n=="function"?n.apply(this,s):void 0;try{Tc(this,o)}catch{}return d};let a=r.onClick;r.onClick=function(s,...d){let i=typeof a=="function"?a.call(this,s,...d):void 0;return typeof s=="string"&&oo(s,o),i}}}};var Mc="seipro-bookmark",ii="bookmark-",Ic=e=>e.replace(/^\./,""),si={id:"sumario",globais(e){let o=e.adaptador,t=i=>Y(e.doc,i);function r(i){let c=new Set;for(let l of o.findInBody(i,"p")){let m=(l.getAttribute("class")??"").trim().split(/\s+/)[0];m&&c.add(m)}return[...c]}function n(i,c,l){let m=i.map(x=>g("option",{value:`.${x}`,...x===l?{selected:"selected"}:{}},x));return c?[g("option",{value:""},"(nenhum)"),...m]:m}function a(i,c,l){let m=e.doc.querySelector(`select#${c}`);m&&m.replaceChildren(...l.map(([x,v])=>g("option",{value:v},x)))}function s(i,c,l){let m=l??o.getInstance();if(!m)return!1;let x=new Set(c.map(Ic).filter(Boolean));if(!x.size)return!1;if(o.somenteLeitura(m))return o.recusarEscrita(),!1;let v=o.findInBody(m,"p").filter(f=>(f.textContent??"").trim()!==""&&[...f.classList].some(w=>x.has(w)));if(!v.length)return t("Nenhum par\xE1grafo do documento tem os estilos escolhidos."),!1;let b='<p class="Texto_Alinhado_Esquerda"><strong>SUM\xC1RIO</strong></p>',p=0;return o.withEdit(m,()=>{for(let w of v){let E=$o(w,ii,o.versao===5)??`${ii}${De(16)}`;qo(e,m,w,E,Mc)&&(b+=`<p class="Texto_Alinhado_Esquerda"><a href="#${ne(E)}">${ne((w.textContent??"").trim())}</a></p>`,p+=1)}if(!p)return;let f=o.versao===5?o.getSelectionParagraph(m):null;f?o.insertHtmlBefore(m,f,b):o.insertHtml(m,b)}),p?!0:(t("N\xE3o foi poss\xEDvel criar o sum\xE1rio: nenhum t\xEDtulo aceitou a \xE2ncora."),!1)}function d(i,c){let l=c??o.getInstance();if(!l)return;let m=r(l);if(!m.length){t("O documento n\xE3o tem par\xE1grafos com estilo para montar o sum\xE1rio.");return}let x=(w,E,P)=>g("select",{id:w},...n(m,E,P)),v=x("listStyle1",!1,"Item_Nivel1"),b=x("listStyle2",!0,"Item_Nivel2"),p=x("listStyle3",!0,"Item_Nivel3"),f=te(e.doc,{titulo:"Inserir sum\xE1rio",conteudo:Fe(Se("Estilo do T\xEDtulo 1",v,{dica:"Obrigat\xF3rio. Cada par\xE1grafo com este estilo vira um item do sum\xE1rio."}),Se("Estilo do T\xEDtulo 2",b,{opcional:!0}),Se("Estilo do T\xEDtulo 3",p,{opcional:!0}),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=[v.value,b.value,p.value].filter(E=>E!=="");if(!w.length){t("Escolha o estilo do T\xEDtulo 1.");return}s(null,[...new Set(w)],l)&&f.fechar()}},"Inserir")))});v.focus({preventScroll:!0})}return{getSumarioDocumento(i){let c=o.getInstance(i);c&&d(null,c)},getListStylesDocumento(i,c){let l=c??o.getInstance();return l?n(r(l),!1):[]},updateSelectDialog:(i,c)=>a(null,i,c),getDialogSumarioDocumento:i=>d(null,i),getDialogSumarioDocumento_:()=>d(null),insertSumarioDocumento:(i,c)=>s(null,i,c)}}};var io={color1:{light:"#dddddd",dark:"#646464"},color2:{light:"#e2daf1",dark:"#7b54c0"},color3:{light:"#eed7e9",dark:"#b1489c"},color4:{light:"#f2d7dc",dark:"#c2495e"},color5:{light:"#ecdacf",dark:"#a85723"},color6:{light:"#dfdfc8",dark:"#6e6b06"},color7:{light:"#d1e2cc",dark:"#2f7c16"},color8:{light:"#c9e4d7",dark:"#0a824a"},color9:{light:"#cae2e6",dark:"#0e7a8b"},color10:{light:"#d4def0",dark:"#3b68b9"}};function jt(e,o=80){return{tableStyle1:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle2:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light};`,tr:["",`background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle3:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle4:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle5:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:"border: none;",tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle6:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:`background-color: ${e.light}; border-left: none; border-top: none; border-bottom: none; border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle7:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle8:{table:`border-collapse:collapse; border-bottom: 1px solid ${e.dark}; border-left: none; border-right: none; border-top: none;margin-left: auto;margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:`border-left: 1px solid ${e.dark};`,tdPrimeira:"border-right: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle9:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle10:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle11:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important`,tr:"border: none;",tdCabecalho:`background-color: ${e.dark};`,td:`background-color: ${e.light}; border-bottom: 1px solid #fff; border-right: 1px solid #fff`,tdPrimeira:`color: #fff;background-color: ${e.dark}; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important;`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle12:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light}; border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle13:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto ;width:${o}%; border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle14:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle15:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border-left: none; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:`border-bottom: 1px solid ${e.dark};`,tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle16:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle17:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto;width:${o}%;`,trCabecalho:"color: #fff;",tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle18:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 3px solid #fff !important`,tr:[`border: none; background-color: ${e.light};`,`color: #fff; border: none; background-color: ${e.dark};`],tdCabecalho:`background-color: ${e.dark};`,td:"border:none;",tdPrimeira:"border: none; border-right: 3px solid #fff",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle19:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle20:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle21:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0}}}function jo(e){let o={};for(let t of e.split(";")){let r=t.indexOf(":");if(r<=0)continue;let n=t.slice(0,r).trim(),a=t.slice(r+1).trim();n&&a&&(o[n]=a)}return o}function _c(e,o,t){let r=[];for(let n=0;n<o;n+=1){let a=n===0,s=a?e.trCabecalho:Array.isArray(e.tr)?n%2===0?e.tr[1]:e.tr[0]:e.tr,d=Array.from({length:t},(i,c)=>({td:a?e.tdCabecalho:c===0?e.tdPrimeira:e.td,p:a?e.pCabecalho:e.p}));r.push({tr:s,celulas:d})}return{linhas:r}}var Qt=e=>Array.from(e.children).filter(o=>o.tagName==="TD"||o.tagName==="TH"),Lc=e=>Array.from(e.querySelectorAll("tr")).filter(o=>o.closest("table")===e);function li(e,o,t,r,n){let a=e.adaptador,s=Lc(t),d=_c(r,s.length,Math.max(0,...s.map(i=>Qt(i).length)));if(a.versao===5){let i=o,c=i.plugins?.has("GeneralHtmlSupport")?i.plugins.get("GeneralHtmlSupport"):null,l=Ie(i,t.closest("figure")??t);if(!c||!l)return Y(e.doc,"N\xE3o foi poss\xEDvel aplicar o estilo: a tabela n\xE3o foi reconhecida pelo editor."),!1;if(Ze(e,l))return a.recusarEscrita(),!1;let m=(x,v,b)=>{let p=Object.keys(jo(v.getAttribute("style")??""));p.length&&b&&typeof c.removeModelHtmlStyles=="function"&&c.removeModelHtmlStyles(x,p,b)};return a.withEdit(o,()=>{m("table",t,l),c.setModelHtmlStyles("table",jo(r.table),l),s.forEach((x,v)=>{let b=d.linhas[v];if(!b)return;let p=Ie(i,x);m("tr",x,p),p&&c.setModelHtmlStyles("tr",jo(b.tr),p),Qt(x).forEach((f,w)=>{let E=Ie(i,f);if(E){m("td",f,E),c.setModelHtmlStyles("td",jo(b.celulas[w]?.td??""),E);for(let P of E.getChildren())P.name==="paragraph"&&i.model.change(C=>C.setAttribute("estilo",b.celulas[w]?.p,P))}})}),r.cabecalho&&i.model.change(x=>x.setAttribute("headingRows",1,l))}),!0}return a.somenteLeitura(o)?(a.recusarEscrita(),!1):(a.withEdit(o,()=>{let i=t.ownerDocument;if(t.setAttribute("style",r.table),s.forEach((c,l)=>{let m=d.linhas[l];m&&(c.setAttribute("style",m.tr),Qt(c).forEach((x,v)=>{x.setAttribute("style",m.celulas[v]?.td??"");let b=m.celulas[v]?.p??"",p=Array.from(x.querySelectorAll("p")).filter(f=>f.closest("td, th")===x);if(p.length)for(let f of p)f.setAttribute("class",b);else{let f=i.createElement("p");f.setAttribute("class",b),f.append(...Array.from(x.childNodes)),x.append(f)}}))}),r.cabecalho&&s[0]&&!t.querySelector("thead")){let c=i.createElement("thead");c.append(s[0]),t.prepend(c)}n?.aoFinalCk4?.(t)}),!0)}var ci="color1",Rc="Clique na tabela que deseja aplicar o estilo!",Ut="dark-mode-color-";function Dc(e){let o=Number.parseInt(e.slice(1,7),16);return Math.round(((o>>16&255)*299+(o>>8&255)*587+(o&255)*114)/1e3)}function Nc(e){for(let o of e.querySelectorAll("tr, td")){let t=/background-color:\s*(#[0-9a-fA-F]{6})\b/.exec(o.getAttribute("style")??"")?.[1];t&&(o.classList.remove(`${Ut}black`,`${Ut}white`),o.classList.add(`${Ut}${Dc(t)>125?"black":"white"}`))}}var di={id:"table-styles",globais(e){let o=e.adaptador,t=i=>o.getSelectionElement(i)?.closest("table")??null;function r(i,c){let l=i.querySelector("#addEstiloTabela");l&&c&&/^color\d+$/.test(c)&&(l.className=`spro-opcoes grade ${c}`)}function n(i,c,l,m=!0,x){let v=l??o.getInstance();if(!v||!c)return;let[b,p,f]=c,w=io[p],E=Number(f),P=w&&Number.isFinite(E)?jt(w,E)[b]:void 0,C=x?.isConnected?x:x?null:t(v);if(P){if(!C){Y(e.doc,"A tabela n\xE3o est\xE1 mais no documento.");return}li(e,v,C,{...P,cabecalho:m},{aoFinalCk4:Nc})}}function a(){let i=Object.keys(io),c=Object.keys(jt(io[ci])),l=g("div",{id:"selectColorTabela",class:"spro-opcoes",role:"radiogroup","aria-label":"Cor da tabela"},...i.map((v,b)=>g("label",{class:"spro-opcao",for:`colorStyle${b+1}`,title:`Varia\xE7\xE3o ${b+1}`},g("input",{type:"radio",name:"colorStyle","data-colorid":v,id:`colorStyle${b+1}`,value:`colorStyle${b+1}`,...b===0?{checked:"checked"}:{}}),g("span",{class:"spro-amostra"},g("span",{style:`background-color: ${io[v]?.light}`}),g("span",{style:`background-color: ${io[v]?.dark}`}))))),m=g("div",{id:"addEstiloTabela",class:`spro-opcoes grade ${ci}`,role:"radiogroup","aria-label":"Estilo da tabela"},...c.map((v,b)=>{let p=b+1;return g("label",{class:"spro-opcao",for:`tableStyle${p}`,title:`Estilo ${p}`},g("input",{type:"radio",name:"tableStyle",id:`tableStyle${p}`,value:`tableStyle${p}`,...b===0?{checked:"checked"}:{}}),g("a",{class:"iconSelectStyleTable",style:`background-position-y: -${p*43}px`}))})),x=g("input",{type:"number",id:"addEstiloTableWidth",max:"100",step:"5",min:"5"});return re(j("Cor",{},l),j("Estilo",{},m),le("duas",j("Largura da tabela",{para:"addEstiloTableWidth"},so(x,"%")),j("Cabe\xE7alho",{},ge({id:"addEstiloTableHeader",checked:"checked"},"Primeira linha como cabe\xE7alho"))))}function s(i){try{let c=m=>Number.parseFloat(m?e.win.getComputedStyle(m).width:""),l=Math.round(100*c(i)/c(i?.parentElement??null));return Number.isFinite(l)?Math.min(100,Math.max(5,l)):80}catch{return 80}}function d(i,c){let l=c??o.getInstance();if(!l)return;let m=t(l),x=a(),v=x.querySelector("#addEstiloTableWidth");v&&(v.value=String(s(m)));for(let p of x.querySelectorAll('input[name="colorStyle"]'))p.addEventListener("change",()=>r(x,p.getAttribute("data-colorid")));let b=te(e.doc,{titulo:"Inserir estilo \xE0 tabela",largura:660,conteudo:g("div",{class:"spro-form"},x,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let p=x.querySelector('input[name="tableStyle"]:checked')?.value,f=x.querySelector('input[name="colorStyle"]:checked')?.getAttribute("data-colorid"),w=x.querySelector("#addEstiloTableWidth")?.value,E=x.querySelector("#addEstiloTableHeader:checked")!==null;!p||!f||!w||(n(null,[p,f,w],l,E,m),b.fechar())}},"Aplicar")))})}return{getSyleSelectedTable(i){let c=o.getInstance(i);c&&(t(c)?d(null,c):Y(e.doc,Rc))},changeColorTable(i){r(e.doc,i?.getAttribute("data-colorid")??null)},getDialogSyleTable(){},buildHtmlSyleTable:a,openDialogSyleTable:i=>d(null,i),getSyleTable(i){let c=o.getInstance(i);c&&o.withEdit(c,()=>{})},setSyleTable:(i,c)=>n(null,i,c)}}};var ui=/^[0-9A-Za-z-]+$/,qc="O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es!",$c=/^https?:\/\/tinyurl\.com\/[0-9A-Za-z-]+$/,pi={id:"tiny-url",globais(e){let o=s=>Y(e.doc,s),t=s=>(e.fetch??e.win.fetch.bind(e.win))(s);async function r(s,d,i,c){let l=new URLSearchParams({url:s});d!==""&&l.set("alias",d);let m;try{m=await t(`https://tinyurl.com/api-create.php?${l}`)}catch{return o("Erro: n\xE3o foi poss\xEDvel gerar o link curto"),!1}if(m.status===400)return o("Erro: Nenhuma link gerado"),!1;if(m.status===422)return o("Erro: O nome personalizado j\xE1 existe. Insira outro."),!1;let x=(await m.text()).trim();if(m.status!==200||!$c.test(x))return o("Erro: Nenhuma link gerado"),!1;if(i==="setinput")return e.win.setInputTinyUrl?.(x),!0;let v=c??e.adaptador.getInstance();if(!v)return!1;let b=`<a href="${ne(x)}" class="ancoraSei" target="_blank">${ne(x)}</a>`;return e.adaptador.withEdit(v,()=>e.adaptador.insertHtml(v,b)),!0}function n(s){let d=e.adaptador.getInstance(s);if(!d)return;let i=g("input",{type:"text",id:"urlTiny",placeholder:"https://exemplo.gov.br/endereco-muito-longo",autocomplete:"off"}),c=g("input",{type:"text",id:"aliasTiny",placeholder:"ex.: relatorio-2026",autocomplete:"off"}),l=g("p",{id:"tinyResult",class:"spro-dica"}),m=String(e.win.getSelection?.()??"").trim();m!==""&&xe(m)&&(i.value=m),c.addEventListener("input",()=>{l.replaceChildren();let v=c.value;v!==""&&(ui.test(v)?l.append(`Resultado: https://tinyurl.com/${v}`):l.append(g("span",{class:"spro-erro"},"O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es.")))});let x=te(e.doc,{titulo:"Gerar link curto do TinyURL",conteudo:Fe(Se("Link que deseja encurtar",i),Se("Nome personalizado",c,{opcional:!0,dica:"Letras, n\xFAmeros e travess\xF5es, com 5 caracteres ou mais."}),l,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:async()=>{let v=i.value.trim(),b=c.value.trim();if(v===""||!xe(v))return o("Digite um link v\xE1lido!");if(b!==""&&!ui.test(b))return o(qc);if(b!==""&&b.length<5)return o("O nome personalizado deve ter mais de 4 (quatro) caracteres");await r(v,b,"insert",d)&&x.fechar()}},"Inserir")))})}return{getTinyUrl:n,ajaxTinyUrl:(s,d,i)=>r(s,d,i)}}};var Vt=[rn,_a,Ga,Sr,Cr,fr,Xr,oi,Ha,Jr,pi,Bn,Dr,Zn,di,si,$r,On,Mr,Mn,Ra,Fa,Ia,Na,Vn,Hr,Dn,Xa,ra,Va,Ln,ht,fa,Lr,yr,Vr,ai,pa,cn];function mi(e,o,t){let r=e,n=[],a=[];for(let s of o){let d=!0;try{for(let[i,c]of Object.entries(s.globais(t))){if(r[i]!==void 0){d=!1,a.push({id:s.id,erro:new Error(`global ja definido: ${i}`)});continue}r[i]=c}}catch(i){d=!1,a.push({id:s.id,erro:i})}d&&n.push(s.id);try{r.SeiProEditorAdapter?.registerFeature?.({id:s.id})}catch{}}return{instalados:n,falhas:a}}function fi(e,o){let t=[];for(let r of e)try{r.iniciar?.(o)}catch(n){t.push({id:r.id,erro:n})}return t}var gi=`/*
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
`;var bi=`/*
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
`;Ko(`${gi}
${bi}`);var vi="__seiProEditorTs",Gt=window;if(!Gt[vi]){Gt[vi]=!0,Gt.SeiProUi={abrirHtml:t=>wo(window,document,t),ligar:ot};let e=Yt(window);e.aoRecusarEscrita(()=>Y(document,"Esta se\xE7\xE3o do documento \xE9 somente leitura."));let o={adaptador:e,doc:document,win:window,base:document.currentScript?.getAttribute(er)??"",checkOpcao:t=>dr(t),verifyOpcao:t=>ur(t)};!1;for(let t of mi(window,Vt,o).falhas)console.warn(`[SEIPro] recurso ${t.id} nao instalado:`,t.erro);e.waitReady(2e4).then(()=>{for(let t of fi(Vt,o))console.warn(`[SEIPro] recurso ${t.id} falhou ao iniciar:`,t.erro);!1}).catch(t=>console.warn("[SEIPro] editor nao detectado:",t))}})();
