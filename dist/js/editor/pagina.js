/* GERADO por editor/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function we(e,o){let t=e.defaultView?.DOMParser??globalThis.DOMParser,r=new t().parseFromString(`<!doctype html><html><body>${o}</body></html>`,"text/html");return Array.from(r.body.childNodes).map(n=>e.importNode(n,!0))}function No(e,o){if(!e||typeof o!="function")return;let t=e,r=t.__seiProCtxBuilders;if(!r){let n=[];r=t.__seiProCtxBuilders=n,e.addEventListener("contextmenu",a=>{let i=a;if(i.shiftKey)return;let l=[];for(let s of n)try{l=l.concat(s(i.target)||[])}catch{}l.length&&(i.preventDefault(),Sl(e.ownerDocument,l,i.clientX,i.clientY))})}r.includes(o)||r.push(o)}function Sl(e,o,t,r){e.getElementById("seiProCtxMenu")?.remove();let n=e.createElement("div");n.id="seiProCtxMenu",n.style.cssText="position:fixed;z-index:2147483647;background:#fff;border:1px solid #ccc;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:4px;padding:4px 0;min-width:160px;font:13px sans-serif;",n.style.left=`${t}px`,n.style.top=`${r}px`;for(let i of o){let l=e.createElement("div");l.textContent=i.label,l.style.cssText="padding:6px 14px;cursor:pointer;white-space:nowrap;",l.addEventListener("mouseenter",()=>{l.style.background="#eef"}),l.addEventListener("mouseleave",()=>{l.style.background=""}),l.addEventListener("click",()=>{n.remove(),i.action()}),n.append(l)}n.addEventListener("mousedown",i=>i.preventDefault()),e.body.append(n);let a=i=>{n.contains(i.target)||(n.remove(),e.removeEventListener("mousedown",a))};setTimeout(()=>e.addEventListener("mousedown",a),0)}function Ur(e,o,t){if(typeof t!="function")return;let r=e.__seiProCtx;if(!r){let n={acoes:{},construtores:[]};r=e.__seiProCtx=n;try{e.addMenuGroup("seiProGroup",5)}catch{}e.contextMenu.addListener(a=>{let i=a?.$??null,l=null;for(let s of n.construtores){let c=[];try{c=s(i)||[]}catch{c=[]}for(let d of c){let m=`seiPro_${String(d.label).replace(/[^A-Za-z0-9]/g,"_")}`;n.acoes[m]=d.action,e.getCommand(m)||e.addCommand(m,{exec:()=>(n.acoes[m]?.(),!0)}),e.getMenuItem(m)||e.addMenuItem(m,{label:d.label,command:m,group:"seiProGroup"}),l=l??{},l[m]=o}}return l})}r.construtores.includes(t)||r.construtores.push(t)}var ve=e=>e;function Gr(e,o={}){let t=()=>e.CKEDITOR,r=s=>!!s?.name&&t()?.instances[s.name]===s,n=s=>r(s)&&!s.readOnly,a=s=>ve(s).document?.getBody()?.$??null,i=(s,c)=>{if(!s)return;let d=ve(s);if(d.readOnly){o.fn?.();return}c(d)},l={versao:4,getInstance(s){let c=t();if(!c?.instances)return null;if(r(c.currentInstance))return c.currentInstance;let d=s?.closest?.("div.cke"),m=d?c.instances[d.id.replace("cke_","")]:void 0;if(n(m))return m;if(n(e.oEditor))return e.oEditor;let y=Object.values(c.instances);return y.find(v=>n(v))??y[0]??null},getAllInstances:()=>Object.values(t()?.instances??{}),focus:s=>ve(s).focus(),saveSnapshot:s=>ve(s).fire("saveSnapshot"),withEdit(s,c){let d=ve(s);d.focus(),d.fire("saveSnapshot"),d.fire("lockSnapshot",{dontUpdate:!0});try{c()}finally{d.fire("unlockSnapshot"),d.fire("saveSnapshot")}},insertHtml:(s,c)=>i(s,d=>d.insertHtml(c)),insertText:(s,c)=>i(s,d=>d.insertText(c)),getSelectionElement:s=>ve(s).getSelection()?.getStartElement()?.$??null,getSelectionParagraph(s){return l.getSelectionElement(s)?.closest("p")??null},insertHtmlBefore(s,c,d){i(s,()=>c.before(...we(c.ownerDocument,d)))},reordenarLinhas(s,c){l.withEdit(s,()=>{for(let d of c)d.parentElement?.appendChild(d)})},duplicarTabela(s,c,d){l.withEdit(s,()=>c.after(...we(c.ownerDocument,d),c.cloneNode(!0)))},getToolbarContainer:s=>ve(s).container?.$.querySelector("span.cke_toolbox")??null,getBodyContainer:s=>a(s),findInBody(s,c){let d=a(s);return d?Array.from(d.querySelectorAll(c)):[]},appendToBody(s,c){i(s,d=>{let m=a(d);m&&m.append(...we(m.ownerDocument,c))})},transformBodyHtml(s,c){i(s,d=>{let m=a(d);if(!m)return;let y=m.innerHTML,v=c(y);typeof v=="string"&&v!==y&&m.replaceChildren(...we(m.ownerDocument,v))})},execCommand:(s,c,d)=>ve(s).execCommand(c,d),applyStyle(s,c){let d=t()?.style;d&&ve(s).applyStyle(new d(c))},getData:s=>ve(s).getData(),setData:(s,c)=>i(s,d=>d.setData(c)),insertElement(s,c){i(s,d=>{let m=t()?.dom?.element.createFromHtml;m&&d.insertElement?d.insertElement(m(c,d.document)):d.insertHtml(c)})},saveSelection:s=>ve(s).getSelection()?.createBookmarks(!0)??null,restoreSelection(s,c){let d=ve(s).getSelection();d&&c&&d.selectBookmarks(c)},getSelectedText:s=>ve(s).getSelection()?.getSelectedText()??"",temSelecao:s=>!!ve(s).getSelection()?.getRanges?.().some(c=>!c.collapsed),getSelectedHtml(s){return ve(s).getSelectedHtml?.()?.getHtml?.()??""},on:(s,c,d)=>ve(s).on(c,d),off:(s,c,d)=>ve(s).removeListener(c,d),fire:(s,c,d)=>ve(s).fire(c,d),addContextMenu(s,c){let d=ve(s),m=t();if(m&&d.contextMenu&&typeof d.addMenuItem=="function"){Ur(d,m.TRISTATE_OFF,c);return}No(a(s),c)},waitReady(s){return new Promise((c,d)=>{let m=Date.now(),y=()=>{let v=Object.values(t()?.instances??{}).find(g=>g.status==="ready");if(v)return c(v);if(Date.now()-m>s)return d(new Error("Timeout aguardando CKEditor 4"));setTimeout(y,100)};y()})},somenteLeitura:s=>!!ve(s).readOnly,aoRecusarEscrita(s){o.fn=s},recusarEscrita(){o.fn?.()}};return l}var me=e=>e,Il={strike:"strikethrough",strikethrough:"strikethrough"},Tl={strong:"bold",b:"bold",em:"italic",i:"italic",u:"underline",s:"strikethrough",strike:"strikethrough"},Dl=0;function Vr(e,o={}){let t=e.document,r=g=>Array.from(g.model.document.roots??[]).filter(u=>u.isAttached()&&u.rootName!=="$graveyard"),n=g=>e.INFRA_EDITOR_CONFIG?.rootsAttributes?.[g],a=(g,u)=>{let x=g.editing.view.document.getRoot(u);return x?g.editing.view.domConverter.mapViewToDom(x):null},i=g=>{for(let E of r(g))if(n(E.rootName)?.principal){let k=a(g,E.rootName);if(k)return k}let u=t.querySelector('.ck-editor__editable_inline[aria-label="Corpo do Texto"]');return u||Array.from(t.querySelectorAll(".ck-editor__editable_inline")).reduce((E,k)=>k.childElementCount>(E?E.childElementCount:-1)?k:E,null)},l=g=>{let u=i(g);return u&&r(g).find(x=>a(g,x.rootName)===u)||null},s=g=>g.model.document.selection.getFirstPosition()?.root.rootName??null,c=g=>!!g&&!!n(g)?.somenteLeitura,d=(g,u)=>g.data.toModel(g.data.processor.toView(u)),m=(g,u,x)=>{for(let E=u;E;E=E.parentElement){let k=g.editing.view.domConverter.mapDomToView(E),w=k?g.editing.mapper.toModelElement(k):null;if(w?.name===x)return w}return null},y=(g,u)=>{let x=me(g);if(c(s(x)))return o.fn?.();x.model.change(()=>x.model.insertContent(d(x,u),x.model.document.selection))},v={versao:5,getInstance(){let g=t.querySelector(".ck-editor__editable_inline")?.ckeditorInstance;return g&&g.state==="ready"?g:null},getAllInstances(){let g=v.getInstance();return g?[g]:[]},focus:g=>me(g).focus(),saveSnapshot(){},withEdit(g,u){let x=me(g);x.focus(),x.model.change(()=>u())},insertHtml:y,insertText(g,u){let x=me(g);if(c(s(x)))return o.fn?.();x.model.change(E=>x.model.insertContent(E.createText(u)))},getSelectionElement(){let g=e.getSelection?.(),u=g&&g.rangeCount>0?g.anchorNode:null;return u?u.nodeType===1?u:u.parentElement:null},getSelectionParagraph:g=>v.getSelectionElement(g)?.closest("p")??null,insertHtmlBefore(g,u,x){let E=me(g),k=E.editing.view.domConverter.mapDomToView(u),w=k?E.editing.mapper.toModelElement(k):null;if(w){if(c(w.root?.rootName))return o.fn?.();E.model.change(C=>E.model.insertContent(d(E,x),C.createPositionBefore(w)));return}y(g,x)},reordenarLinhas(g,u){let x=me(g),E=u[0]?m(x,u[0],"table"):null,k=u.map(w=>m(x,w,"tableRow"));if(!(!E||k.some(w=>!w))){if(c(E.root?.rootName))return o.fn?.();x.model.change(w=>{for(let C of k)w.move(w.createRangeOn(C),w.createPositionAt(E,"end"))})}},duplicarTabela(g,u,x){let E=me(g),k=m(E,u,"table");if(k){if(c(k.root?.rootName))return o.fn?.();E.model.change(w=>{w.insert(w.cloneElement(k),w.createPositionAfter(k)),E.model.insertContent(d(E,x),w.createPositionAfter(k))})}},getToolbarContainer(g){let u=me(g).ui?.view?.toolbar?.element;return u?u.querySelector(".ck-toolbar__items")??u:null},getBodyContainer:g=>i(me(g)),findInBody(g,u){let x=i(me(g));return x?Array.from(x.querySelectorAll(u)):[]},appendToBody(g,u){let x=me(g),E=l(x);if(!E)return y(g,u);if(c(E.rootName))return o.fn?.();x.model.change(k=>x.model.insertContent(d(x,u),k.createPositionAt(E,"end")))},transformBodyHtml(g,u){let x=me(g),E=l(x);if(!E)return;let k=x.data.get({rootName:E.rootName,seiProInterno:!0}),w=u(k);if(typeof w!="string"||w===k)return;let C=x.model.document.selection.getFirstRange(),S=C&&C.start.root.rootName===C.end.root.rootName?{raiz:C.start.root,ps:[...C.start.path],pe:[...C.end.path]}:null,_=x.model.document.selection.isBackward;x.data.set({[E.rootName]:w},{batchType:{isUndoable:!0}}),S&&x.model.change(q=>{let $,z;try{$=x.model.createPositionFromPath(S.raiz,S.ps),z=x.model.createPositionFromPath(S.raiz,S.pe)}catch{$=z=q.createPositionAt(S.raiz,"end")}q.setSelection(q.createRange($,z),{backward:_})})},execCommand(g,u,x){me(g).execute(Il[u]??u,x!==void 0?{value:x}:void 0)},applyStyle(g,u){let x=Tl[u.element.toLowerCase()];x&&me(g).execute(x)},getData(g){let u=me(g),x=l(u);return x?u.data.get({rootName:x.rootName}):u.data.get()},setData(g,u){let x=me(g),E=l(x);E?x.data.set({[E.rootName]:u}):x.data.set(u)},insertElement:(g,u)=>v.insertHtml(g,u),saveSelection(g){let u=me(g),x=`spro-ed:${Dl++}`;return u.model.change(E=>{let k=u.model.document.selection.getFirstRange();k&&E.addMarker(x,{range:k,usingOperation:!1})}),x},restoreSelection(g,u){let x=me(g);if(typeof u!="string")return;let E=x.model.markers.get(u);E&&x.model.change(k=>k.setSelection(E.getRange())),x.model.change(k=>{x.model.markers.has(u)&&k.removeMarker(u)})},getSelectedText:()=>String(e.getSelection?.()??""),temSelecao:g=>!me(g).model.document.selection.isCollapsed,getSelectedHtml(){let g=e.getSelection?.();if(!g||g.rangeCount===0)return"";let u=t.createElement("div");return u.append(g.getRangeAt(0).cloneContents()),u.innerHTML},on(g,u,x){if(u==="change")return me(g).model.document.on("change:data",x);i(me(g))?.addEventListener(u,x)},off(g,u,x){if(u==="change")return me(g).model.document.off("change:data",x);i(me(g))?.removeEventListener(u,x)},fire(g,u,x){i(me(g))?.dispatchEvent(new CustomEvent(u,{detail:x}))},addContextMenu(g,u){No(i(me(g)),u)},waitReady(g){return new Promise((u,x)=>{let E=Date.now(),k=()=>{let w=v.getInstance();if(w)return u(w);if(Date.now()-E>g)return x(new Error("Timeout aguardando CKEditor 5"));setTimeout(k,100)};k()})},somenteLeitura:g=>c(s(me(g))),aoRecusarEscrita(g){o.fn=g},recusarEscrita(){o.fn?.()}};return v}function ft(e){return e.document.querySelector(".ck-editor__editable")?5:e.CKEDITOR?.instances?4:0}function Wr(e){let o=null,t={},r=()=>{if(o)return o;let i=ft(e);return i===5?o=Vr(e,t):i===4&&(o=Gr(e,t)),o},n=()=>{let i=r();if(!i)throw new Error("Editor ainda nao detectado (nem CK4 nem CK5)");return i},a=i=>((...l)=>n()[i](...l));return{get versao(){return r()?.versao??0},getInstance:i=>r()?.getInstance(i)??null,getAllInstances:()=>r()?.getAllInstances()??[],focus:a("focus"),saveSnapshot:a("saveSnapshot"),withEdit:a("withEdit"),insertHtml:a("insertHtml"),insertText:a("insertText"),getSelectionElement:a("getSelectionElement"),getSelectionParagraph:a("getSelectionParagraph"),insertHtmlBefore:a("insertHtmlBefore"),reordenarLinhas:a("reordenarLinhas"),duplicarTabela:a("duplicarTabela"),getToolbarContainer:a("getToolbarContainer"),getBodyContainer:a("getBodyContainer"),findInBody:a("findInBody"),appendToBody:a("appendToBody"),transformBodyHtml:a("transformBodyHtml"),execCommand:a("execCommand"),applyStyle:a("applyStyle"),getData:a("getData"),setData:a("setData"),insertElement:a("insertElement"),saveSelection:a("saveSelection"),restoreSelection:a("restoreSelection"),getSelectedText:a("getSelectedText"),getSelectedHtml:a("getSelectedHtml"),temSelecao:a("temSelecao"),on:a("on"),off:a("off"),fire:a("fire"),addContextMenu:a("addContextMenu"),somenteLeitura:a("somenteLeitura"),aoRecusarEscrita(i){t.fn=i},recusarEscrita(){t.fn?.()},waitReady(i){let l=Date.now();return new Promise((s,c)=>{let d=()=>{let m=r();if(m)return m.waitReady(Math.max(1,i-(Date.now()-l))).then(s,c);if(Date.now()-l>i)return c(new Error("Editor nao detectado (nem CK4 nem CK5)"));setTimeout(d,100)};d()})}}}var Yr="data-base";function f(e,o={},...t){let r=document.createElement(e);for(let[n,a]of Object.entries(o))a===void 0||a===!1||(typeof a=="function"?r.addEventListener(n.replace(/^on/,""),a):a===!0?r.setAttribute(n,""):n==="class"?r.className=a:n==="value"&&e==="textarea"?r.value=a:r.setAttribute(n,a));for(let n of t)n!=null&&n!==!1&&r.append(n);return r}var Le={fill:"currentColor",stroke:"none"},Kr="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Zr={estrela:[["path",{d:Kr}]],estrelaCheia:[["path",{d:Kr,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Le}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Le}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Le}],["circle",{cx:"12",cy:"12",r:"1.4",...Le}],["circle",{cx:"19",cy:"12",r:"1.4",...Le}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Le}],["circle",{cx:"15",cy:"6",r:"1.3",...Le}],["circle",{cx:"9",cy:"12",r:"1.3",...Le}],["circle",{cx:"15",cy:"12",r:"1.3",...Le}],["circle",{cx:"9",cy:"18",r:"1.3",...Le}],["circle",{cx:"15",cy:"18",r:"1.3",...Le}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},bm=Object.keys(Zr);function xe(e,o=18,t=document){let r="http://www.w3.org/2000/svg",n=t.createElementNS(r,"svg"),a={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,l]of Object.entries(a))n.setAttribute(i,l);for(let[i,l]of Zr[e]){let s=t.createElementNS(r,i);for(let[c,d]of Object.entries(l))s.setAttribute(c,d);n.append(s)}return n}var bt=e=>Math.max(0,Math.min(255,Number.isFinite(e)?e:0)).toString(16).padStart(2,"0");function Jr(e){let o=/^\s*rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(e??"");return o?`#${bt(Number(o[1]))}${bt(Number(o[2]))}${bt(Number(o[3]))}`:""}function Pl(e){let o=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return o?{r:Number.parseInt(o[1],16),g:Number.parseInt(o[2],16),b:Number.parseInt(o[3],16)}:null}function Xr(e){let o=Pl(e);return o?Math.round((o.r*299+o.g*587+o.b*114)/1e3):0}var on="seipro";function tn(e){let{escuro:o,fonteIcones:t}=e;return[` 
`,o?`   * { color: #fbfbfe; } 
`:"",`   span.checkboxSEI {cursor: pointer;} 
`,`   p .ancoraSei { background: #e4e4e4; } 
`,`   html.dark-mode body[contenteditable="false"], 
`,`   html.dark-mode p.Texto_Fundo_Cinza_Maiusculas_Negrito, 
`,`   html.dark-mode p.Texto_Fundo_Cinza_Negrito, 
`,`   html.dark-mode p .ancoraSei, 
`,`   html.dark-mode p.Item_Nivel1 { 
`,`       background-color: #e5e5e566 !important;  
`,`   } 
`,`   html.dark-mode p .legis, html.dark-mode p .legis *, 
`,`   html.dark-mode p[contenteditable="false"], html.dark-mode p[contenteditable="false"] *, 
`,`   html.dark-mode span.sigiloSEI, html.dark-mode span.sigiloSEI *, 
`,`   html.dark-mode p .alert, html.dark-mode p .alert *, 
`,`   html.dark-mode p .error, html.dark-mode p .error * { 
`,`       color: #202123;  
`,`   } 
`,`   html.dark-mode .dark-mode-color-black, 
`,`   html.dark-mode .dark-mode-color-black * { 
`,`       color: #000 !important;  
`,`   } 
`,`   html.dark-mode .dark-mode-color-white, 
`,`   html.dark-mode .dark-mode-color-white * { 
`,`       color: #fff !important;  
`,`   } 
`,`   .dot-flashing,.dot-flashing::after,.dot-flashing::before{width:7px;height:7px;background-color:#4285f4;color:#4285f4}.dot-flashing{position:relative;border-radius:50%;animation:1s linear .5s infinite alternate dot-flashing}.dot-flashing::after,.dot-flashing::before{content:"";display:inline-block;position:absolute;top:0}.dot-flashing::before{left:-13px;border-radius:5px;animation:1s infinite alternate dot-flashing}.dot-flashing::after{left:13px;border-radius:50%;animation:1s 1s infinite alternate dot-flashing}@keyframes dot-flashing{0%{background-color:#4285f4}100%,50%{background-color:rgba(152,128,255,.2)}} 
`,`   p[contenteditable="false"] { background-color: #f3f3f3; position: relative; } 
`,`   p[contenteditable="false"]::after { content: "\\f023"; font-family: "Font Awesome 5 Pro"; right: 0; position: absolute; color: #747474; opacity: 0.5;} 
`,`   a.anchorRefInternaPro { cursor: pointer; } 
`,`   p .legis { background: #f1f1f1; } 
`,`   p .error { background-color: #ffd2d2; } 
`,"   p .alert { cursor: pointer; background: #fffbc9; border-left: 3px solid #ffe52a; padding-left: 4px; } ","   span.tooltips { position: absolute; text-align: left; background: #fffbc9; text-indent: 0; border-left: 3px solid #ffe52a; margin: -46px 0px 0px -7px; width: 500px; font-size: 10pt; padding: 5px; color: #636363; height: 36px; }","   span.tooltips .ignoretext { background: #ecdc89; padding: 3px 5px; margin: 3px; font-size: 8pt; text-transform: uppercase; border-radius: 5px; float: right; }",`   span.sigiloSEI { background-color: #ececec; border-bottom: 2px solid #d79d23; } 
`,'   span.sigiloSEI::before { content: "\\f023"; font-family: "Font Awesome 5 '+t+`"; color: #d79d23; margin: 0 5px; font-size: 80%; font-weight: 600; } 
`,`   html.dark-mode .pageBreakPro, html.dark-mode .sessionBreakPro { background: #6f7071; height: 15px; } 
`,`   .pageBreakPro, .sessionBreakPro { background: #f1f1f1; height: 15px; } 
`,`   .pageBreakPro::before, .sessionBreakPro::before { border-bottom: 2px dashed #bfbfbf; display: block; content: ''; height: 7px; } 
`,`   .pageBreakPro::after, .sessionBreakPro::after { content: '\u21B3 Quebra de p\xE1gina'; font-family: Calibri; text-align: center; display: block; margin-top: -10px; color: #585858; text-shadow: -1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff; font-size: 10pt; font-style: italic; } 
`,`   .sessionBreakPro::after { content: '\u21B3 Quebra de se\xE7\xE3o' !important; } 
`,`   .linkDisplayPro, .reviewDisplayPro { max-width: 90% !important; user-select: none; position: absolute; display: inline-block; padding: 8px; box-shadow: 0 1px 3px 1px rgba(60,64,67,.35); background: #fff; border-color: #dadce0; border-radius: 8px; margin-top: 16px; text-align: left; text-indent: initial; font-size: 12pt; text-transform: initial; font-weight: initial; letter-spacing: initial; text-decoration: initial; white-space: nowrap; } 
`,`   .linkDisplayPro a, .reviewDisplayPro a { padding: 0 8px; cursor: pointer; text-decoration: underline; color:#1155cc; } 
`,`   .linkDisplayPro strong.title-linktip { width: calc(100% - 160px); display: inline-flex; overflow: hidden; } 
`,`   .linkDisplayPro ul { margin: 0;padding: 0;max-height: 207px;overflow-y: scroll; } 
`,`   .linkDisplayPro li { padding: 5px; cursor:pointer; } 
`,`   .linkDisplayPro li.highlighted, .linkDisplayPro li:hover { background-color: #3875d7; background-image: linear-gradient(#3875d7 20%, #2a62bc 90%); color: #ffffff; } 
`,`   html.dark-mode .linkDisplayPro, html.dark-mode .reviewDisplayPro { background-color:#3D3D3D !important; } 
`,`   html.dark-mode .linkDisplayPro a, html.dark-mode .reviewDisplayPro a { color:#fbfbfe !important; } 
`,`   span.reviewSeiPro[data-comment][data-review="delete"]:before { content: "\\f075";font-family: 'Font Awesome 5 `+t+`';color: #e9af68;font-size: 80%;font-weight: bold;margin: -8px 0px 0 -13px;position: absolute;transform: scale(-1, 1);} 
`,`   span.reviewSeiPro[data-comment][data-review="add"]:before { content: "\\f075";font-family: 'Font Awesome 5 `+t+`';color: #e9af68;font-size: 80%;font-weight: bold;margin: -8px 0px 0 -13px;position: absolute;transform: scale(-1, 1);} 
`,`   html.dark-mode .cke_copyformatting_active { cursor: url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIiA/Pgo8IURPQ1RZUEUgc3ZnIFBVQkxJQyAiLS8vVzNDLy9EVEQgU1ZHIDEuMS8vRU4iICJodHRwOi8vd3d3LnczLm9yZy9HcmFwaGljcy9TVkcvMS4xL0RURC9zdmcxMS5kdGQiPgo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHZlcnNpb249IjEuMSIgd2lkdGg9IjEzLjY0MDMyODc0MzE5OTIzNCIgaGVpZ2h0PSIxNi4xMjAwMDAwMDAwMDAwMDUiIHZpZXdCb3g9IjMxNC42Njk2NzEyNTY4MDA3NyAzMTEuOTQgMTMuNjQwMzI4NzQzMTk5MjM0IDE2LjEyMDAwMDAwMDAwMDAwNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+CjxkZXNjPkNyZWF0ZWQgd2l0aCBGYWJyaWMuanMgNC42LjA8L2Rlc2M+CjxkZWZzPgo8L2RlZnM+CjxnIHRyYW5zZm9ybT0ibWF0cml4KDAuMDYgMCAwIDAuMDYgMzI0LjU3IDMyMCkiIGlkPSJ3MGQwNHhBNjhSaG1qYldBZWQyTmgiICA+CjxwYXRoIHN0eWxlPSJzdHJva2U6IG5vbmU7IHN0cm9rZS13aWR0aDogMTsgc3Ryb2tlLWRhc2hhcnJheTogbm9uZTsgc3Ryb2tlLWxpbmVjYXA6IGJ1dHQ7IHN0cm9rZS1kYXNob2Zmc2V0OiAwOyBzdHJva2UtbGluZWpvaW46IG1pdGVyOyBzdHJva2UtbWl0ZXJsaW1pdDogNDsgZmlsbDogcmdiKDI1NSwyNTUsMjU1KTsgZmlsbC1ydWxlOiBldmVub2RkOyBvcGFjaXR5OiAxOyIgdmVjdG9yLWVmZmVjdD0ibm9uLXNjYWxpbmctc3Ryb2tlIiAgdHJhbnNmb3JtPSIgdHJhbnNsYXRlKC0xNTEsIC0xMjYpIiBkPSJNIDE3MCAxNCBMIDIwMC4wMDc1MzcgMTQgQyAyMDIuNzY5MDU3IDE0IDIwNSAxMS43NjM2NDkzIDIwNSA5LjAwNDk3MDkyIEwgMjA1IDQuOTk1MDI5MDggQyAyMDUgMi4yMzM4MjIxMiAyMDIuNzY0Nzk4IDAgMjAwLjAwNzUzNyAwIEwgMTAxLjk5MjQ2MyAwIEMgOTkuMjMwOTQzMSAwIDk3IDIuMjM2MzUwNjkgOTcgNC45OTUwMjkwOCBMIDk3IDkuMDA0OTcwOTIgQyA5NyAxMS43NjYxNzc5IDk5LjIzNTIwMTcgMTQgMTAxLjk5MjQ2MyAxNCBMIDEzMyAxNCBMIDEzMyAyMzggTCAxMDEuOTkyNDYzIDIzOCBDIDk5LjIzMDk0MzEgMjM4IDk3IDI0MC4yMzYzNTEgOTcgMjQyLjk5NTAyOSBMIDk3IDI0Ny4wMDQ5NzEgQyA5NyAyNDkuNzY2MTc4IDk5LjIzNTIwMTcgMjUyIDEwMS45OTI0NjMgMjUyIEwgMjAwLjAwNzUzNyAyNTIgQyAyMDIuNzY5MDU3IDI1MiAyMDUgMjQ5Ljc2MzY0OSAyMDUgMjQ3LjAwNDk3MSBMIDIwNSAyNDIuOTk1MDI5IEMgMjA1IDI0MC4yMzM4MjIgMjAyLjc2NDc5OCAyMzggMjAwLjAwNzUzNyAyMzggTCAxNzAgMjM4IEwgMTcwIDE0IFoiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgLz4KPC9nPgo8ZyB0cmFuc2Zvcm09Im1hdHJpeCgwLjA2IDAgMCAwLjA2IDMxOCAzMTkuNDgpIiBpZD0iNjlfbUZlWUc0MzlsTGM2X3FqUHlhIiAgPgo8cGF0aCBzdHlsZT0ic3Ryb2tlOiBub25lOyBzdHJva2Utd2lkdGg6IDE7IHN0cm9rZS1kYXNoYXJyYXk6IG5vbmU7IHN0cm9rZS1saW5lY2FwOiBidXR0OyBzdHJva2UtZGFzaG9mZnNldDogMDsgc3Ryb2tlLWxpbmVqb2luOiBtaXRlcjsgc3Ryb2tlLW1pdGVybGltaXQ6IDQ7IGZpbGw6IHJnYigyNTUsMjU1LDI1NSk7IGZpbGwtcnVsZTogZXZlbm9kZDsgb3BhY2l0eTogMTsiIHZlY3Rvci1lZmZlY3Q9Im5vbi1zY2FsaW5nLXN0cm9rZSIgIHRyYW5zZm9ybT0iIHRyYW5zbGF0ZSgtNDcuNTcsIC0xMTcuNzgpIiBkPSJNIDY1IDIyMi4yODA4MjkgQyA2MC42MTMxMTc2IDIyMi4yODA4MjkgNTYuMzc0MjE2MiAyMjIuMjgwODI4IDUyLjk5OTk5OTUgMjIyLjI4MDgyOCBMIDUzIDE3MCBMIDQyIDE3MCBMIDQyIDIyMi41NjA1OTMgQyAzOC42MTMwMjQ2IDIyMi41NjA1OTMgMzQuMzc2MzMwOCAyMjIuNTYwNTkzIDMwLjAwMDAwMDUgMjIyLjU2MDU5NCBMIDMwIDE3MCBMIDE5IDE3MCBMIDE5IDIyMi41NjA1OTUgQyAxNi4zMjQ4NjUgMjIyLjU2MDU5NSAxMy44NDYzMzY5IDIyMi41NjA1OTUgMTEuNzYxMjcyNSAyMjIuNTYwNTk2IEMgLTAuMzY5NTg2NDM4IDIyMi41NjA1OTkgMS4yODM4MTc0NiAyMTEuNTA5MzEzIDEuMjgzODE3NDYgMjExLjUwOTMxMyBDIDEuMjgzODE3NDYgMjExLjUwOTMxMyAwLjM4OTY4OTk0NCAxNzcuNzU2IDAuMzk2NTcxMjc3IDE1OCBMIDk0Ljc0MDgyMzIgMTU4IEMgOTQuNzM5MjczNiAxNzcuNzkzMDg5IDkzLjg1MzUzOTYgMjExLjIyOTU0OCA5My44NTM1Mzk2IDIxMS4yMjk1NDggQyA5My44NTM1Mzk2IDIxMS4yMjk1NDggOTUuNTA2OTQzNSAyMjIuMjgwODM0IDgzLjM3NjA4NDUgMjIyLjI4MDgzMSBDIDgxLjI1NTM3ODIgMjIyLjI4MDgzIDc4LjcyNzY0MTUgMjIyLjI4MDgzIDc2LjAwMDAwMDIgMjIyLjI4MDgzIEwgNzYgMTcwIEwgNjUgMTcwIEwgNjUgMjIyLjI4MDgyOSBaIE0gMC41NzQ1MzQwMzYgMTQ3IEMgMC41Nzk3NjgzODcgMTQ2Ljg5NjE0OSAwLjU4NTEzMTYzOCAxNDYuNzk0NzU1IDAuNTkwNjI1NTE0IDE0Ni42OTU4NjYgQyAxLjI4MzgxNzQ4IDEzNC4yMTg0MDkgLTAuNzk3MTEyMjg2IDEyMi40MzQxNDYgMTYuODc5MjgxNiAxMTYuMTk1NDIyIEMgMzQuNTU1Njc1NSAxMDkuOTU2Njk4IDI4LjY2NjI1MzYgMTA3LjUzMDUyMiAzMC4zOTc4NzkyIDk1Ljc0NjI1NzYgQyAzMi4xMjk1MDQ4IDgzLjk2MTk5MyAyNS44OTIxMjk4IDc4LjA2OTg2MyAyNS44OTIxMzE1IDQ0Ljc5NjY0OTYgQyAyNS44OTIxMzMgMTcuOTYwNzIwNiAzOC41MTY5NDY3IDEzLjkyMjAxNzMgNDUuNTIyMDkzOSAxMy4zNjM3NjE3IEMgNDUuNjA4OTgxNCAxMy4xMzQwNzI3IDQ1LjcwMDI1MDYgMTMuMDE2NDM5MSA0NS43OTYwNjMxIDEzLjAxNjQzOTEgQyA0OS44MzcyMDU2IDEzLjAxNjQzODkgNjkuMjQ1MjIzNyAxMS4yNDM2NzEzIDY5LjI0NTIyNTUgNDQuNTE2ODg0NyBDIDY5LjI0NTIyNzMgNzcuNzkwMDk4MiA2My4wMDc4NTIzIDgzLjY4MjIyODEgNjQuNzM5NDc3OCA5NS40NjY0OTI4IEMgNjYuNDcxMTAzNCAxMDcuMjUwNzU3IDYwLjU4MTY4MTUgMTA5LjY3NjkzMyA3OC4yNTgwNzU0IDExNS45MTU2NTcgQyA5NS45MzQ0NjkzIDEyMi4xNTQzODEgOTMuODUzNTM5NSAxMzMuOTM4NjQ0IDk0LjU0NjczMTUgMTQ2LjQxNjEwMSBDIDk0LjU1NzA1ODYgMTQ2LjYwMTk4OSA5NC41NjY5MjQyIDE0Ni43OTY3MjQgOTQuNTc2MzM5NyAxNDcgTCAwLjU3NDUzNDAzNiAxNDcgWiBNIDQ3LjUgNDEgQyA1Mi4xOTQ0MjA0IDQxIDU2IDM3LjE5NDQyMDQgNTYgMzIuNSBDIDU2IDI3LjgwNTU3OTYgNTIuMTk0NDIwNCAyNCA0Ny41IDI0IEMgNDIuODA1NTc5NiAyNCAzOSAyNy44MDU1Nzk2IDM5IDMyLjUgQyAzOSAzNy4xOTQ0MjA0IDQyLjgwNTU3OTYgNDEgNDcuNSA0MSBaIiBzdHJva2UtbGluZWNhcD0icm91bmQiIC8+CjwvZz4KPC9zdmc+") 12 1, auto !important; } 
`,`   .cke_copyformatting_active { cursor: url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjE2cHgiIGhlaWdodD0iMTZweCIgdmlld0JveD0iMCAwIDIwNSAyNTIiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+Y3Vyc29yPC90aXRsZT4KICAgIDxkZXNjPjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJBcnRib2FyZC0xIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNDkuMDAwMDAwLCAtMi4wMDAwMDApIiBmaWxsPSIjMDAwMDAwIj4KICAgICAgICAgICAgPGcgaWQ9ImN1cnNvciIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDkuMDAwMDAwLCAyLjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPHBhdGggZD0iTTE3MCwxNCBMMjAwLjAwNzUzNywxNCBDMjAyLjc2OTA1NywxNCAyMDUsMTEuNzYzNjQ5MyAyMDUsOS4wMDQ5NzA5MiBMMjA1LDQuOTk1MDI5MDggQzIwNSwyLjIzMzgyMjEyIDIwMi43NjQ3OTgsMCAyMDAuMDA3NTM3LDAgTDEwMS45OTI0NjMsMCBDOTkuMjMwOTQzMSwwIDk3LDIuMjM2MzUwNjkgOTcsNC45OTUwMjkwOCBMOTcsOS4wMDQ5NzA5MiBDOTcsMTEuNzY2MTc3OSA5OS4yMzUyMDE3LDE0IDEwMS45OTI0NjMsMTQgTDEzMywxNCBMMTMzLDIzOCBMMTAxLjk5MjQ2MywyMzggQzk5LjIzMDk0MzEsMjM4IDk3LDI0MC4yMzYzNTEgOTcsMjQyLjk5NTAyOSBMOTcsMjQ3LjAwNDk3MSBDOTcsMjQ5Ljc2NjE3OCA5OS4yMzUyMDE3LDI1MiAxMDEuOTkyNDYzLDI1MiBMMjAwLjAwNzUzNywyNTIgQzIwMi43NjkwNTcsMjUyIDIwNSwyNDkuNzYzNjQ5IDIwNSwyNDcuMDA0OTcxIEwyMDUsMjQyLjk5NTAyOSBDMjA1LDI0MC4yMzM4MjIgMjAyLjc2NDc5OCwyMzggMjAwLjAwNzUzNywyMzggTDE3MCwyMzggTDE3MCwxNCBaIiBpZD0iQ29tYmluZWQtU2hhcGUiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik02NSwyMjIuMjgwODI5IEM2MC42MTMxMTc2LDIyMi4yODA4MjkgNTYuMzc0MjE2MiwyMjIuMjgwODI4IDUyLjk5OTk5OTUsMjIyLjI4MDgyOCBMNTMsMTcwIEw0MiwxNzAgTDQyLDIyMi41NjA1OTMgQzM4LjYxMzAyNDYsMjIyLjU2MDU5MyAzNC4zNzYzMzA4LDIyMi41NjA1OTMgMzAuMDAwMDAwNSwyMjIuNTYwNTk0IEwzMCwxNzAgTDE5LDE3MCBMMTksMjIyLjU2MDU5NSBDMTYuMzI0ODY1LDIyMi41NjA1OTUgMTMuODQ2MzM2OSwyMjIuNTYwNTk1IDExLjc2MTI3MjUsMjIyLjU2MDU5NiBDLTAuMzY5NTg2NDM4LDIyMi41NjA1OTkgMS4yODM4MTc0NiwyMTEuNTA5MzEzIDEuMjgzODE3NDYsMjExLjUwOTMxMyBDMS4yODM4MTc0NiwyMTEuNTA5MzEzIDAuMzg5Njg5OTQ0LDE3Ny43NTYgMC4zOTY1NzEyNzcsMTU4IEw5NC43NDA4MjMyLDE1OCBDOTQuNzM5MjczNiwxNzcuNzkzMDg5IDkzLjg1MzUzOTYsMjExLjIyOTU0OCA5My44NTM1Mzk2LDIxMS4yMjk1NDggQzkzLjg1MzUzOTYsMjExLjIyOTU0OCA5NS41MDY5NDM1LDIyMi4yODA4MzQgODMuMzc2MDg0NSwyMjIuMjgwODMxIEM4MS4yNTUzNzgyLDIyMi4yODA4MyA3OC43Mjc2NDE1LDIyMi4yODA4MyA3Ni4wMDAwMDAyLDIyMi4yODA4MyBMNzYsMTcwIEw2NSwxNzAgTDY1LDIyMi4yODA4MjkgWiBNMC41NzQ1MzQwMzYsMTQ3IEMwLjU3OTc2ODM4NywxNDYuODk2MTQ5IDAuNTg1MTMxNjM4LDE0Ni43OTQ3NTUgMC41OTA2MjU1MTQsMTQ2LjY5NTg2NiBDMS4yODM4MTc0OCwxMzQuMjE4NDA5IC0wLjc5NzExMjI4NiwxMjIuNDM0MTQ2IDE2Ljg3OTI4MTYsMTE2LjE5NTQyMiBDMzQuNTU1Njc1NSwxMDkuOTU2Njk4IDI4LjY2NjI1MzYsMTA3LjUzMDUyMiAzMC4zOTc4NzkyLDk1Ljc0NjI1NzYgQzMyLjEyOTUwNDgsODMuOTYxOTkzIDI1Ljg5MjEyOTgsNzguMDY5ODYzIDI1Ljg5MjEzMTUsNDQuNzk2NjQ5NiBDMjUuODkyMTMzLDE3Ljk2MDcyMDYgMzguNTE2OTQ2NywxMy45MjIwMTczIDQ1LjUyMjA5MzksMTMuMzYzNzYxNyBDNDUuNjA4OTgxNCwxMy4xMzQwNzI3IDQ1LjcwMDI1MDYsMTMuMDE2NDM5MSA0NS43OTYwNjMxLDEzLjAxNjQzOTEgQzQ5LjgzNzIwNTYsMTMuMDE2NDM4OSA2OS4yNDUyMjM3LDExLjI0MzY3MTMgNjkuMjQ1MjI1NSw0NC41MTY4ODQ3IEM2OS4yNDUyMjczLDc3Ljc5MDA5ODIgNjMuMDA3ODUyMyw4My42ODIyMjgxIDY0LjczOTQ3NzgsOTUuNDY2NDkyOCBDNjYuNDcxMTAzNCwxMDcuMjUwNzU3IDYwLjU4MTY4MTUsMTA5LjY3NjkzMyA3OC4yNTgwNzU0LDExNS45MTU2NTcgQzk1LjkzNDQ2OTMsMTIyLjE1NDM4MSA5My44NTM1Mzk1LDEzMy45Mzg2NDQgOTQuNTQ2NzMxNSwxNDYuNDE2MTAxIEM5NC41NTcwNTg2LDE0Ni42MDE5ODkgOTQuNTY2OTI0MiwxNDYuNzk2NzI0IDk0LjU3NjMzOTcsMTQ3IEwwLjU3NDUzNDAzNiwxNDcgWiBNNDcuNSw0MSBDNTIuMTk0NDIwNCw0MSA1NiwzNy4xOTQ0MjA0IDU2LDMyLjUgQzU2LDI3LjgwNTU3OTYgNTIuMTk0NDIwNCwyNCA0Ny41LDI0IEM0Mi44MDU1Nzk2LDI0IDM5LDI3LjgwNTU3OTYgMzksMzIuNSBDMzksMzcuMTk0NDIwNCA0Mi44MDU1Nzk2LDQxIDQ3LjUsNDEgWiIgaWQ9IkNvbWJpbmVkLVNoYXBlIj48L3BhdGg+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPgo=") 12 1, auto !important; } 
`].join("")}function rn(e,o){try{return e?.localStorage?.getItem(o)??null}catch{return null}}var nn=e=>rn(e,"seiSlim")?"Pro":"Free",Ll=e=>!!rn(e,"darkModePro"),Nl=`style[data-style="${on}"]`;function ht(e,o){let t=e.head??e.documentElement;if(t.querySelector(Nl))return!1;let r=e.createElement("style");return r.setAttribute("type","text/css"),r.setAttribute("data-style",on),r.textContent=o,t.append(r),!0}function _l(e){let o=(e??"").trim().toLowerCase();if(!o||o==="transparent")return null;let t="",r=/^rgba?\(([^)]*)\)$/.exec(o);if(r){let n=r[1].split(/[\s,/]+/).filter(Boolean);if(n.length===4&&Number(n[3])===0)return null;t=Jr(o)}else{let n=/^#([a-f\d])([a-f\d])([a-f\d])$/.exec(o);t=n?`#${n[1]}${n[1]}${n[2]}${n[2]}${n[3]}${n[3]}`:/^#[a-f\d]{6}$/.test(o)?o:""}return t?Xr(t)>125?"black":"white":null}function Rl(e){for(let o of Array.from(e.querySelectorAll('span[style*="background-color"],tr[style*="background-color"],td[style*="background-color"]'))){let t=o.style.backgroundColor;if(!t)try{t=e.defaultView?.getComputedStyle(o).backgroundColor??""}catch{t=""}let r=_l(t);r&&o.classList.add(`dark-mode-color-${r}`)}}function Ol(e){for(let o of Array.from(e.querySelectorAll("p"))){let t=o.getAttribute("class");t!==null&&(o.setAttribute("class",`_${t}`),o.setAttribute("class",t))}}function an(e){ht(e,tn({escuro:!1,fonteIcones:nn(e.defaultView)}))}function vt(e,o,t){let r=Ll(e.win);if(ht(o,tn({escuro:r,fonteIcones:nn(e.win)}))){if(r){o.documentElement.classList.add("dark-mode");let n=t,a=n?.checkDirty?n.checkDirty():!0;Rl(o),a||n?.resetDirty?.()}e.win.chrome&&Ol(o)}}var en=new WeakSet;function sn(e,o){en.has(o)||(en.add(o),e.adaptador.on(o,"contentDom",()=>{let t=o.document?.$;!t||t===e.doc||vt(e,t,o)}))}function ln(e){ht(e,[`
`,`  body { background-color: #202123 !important; }
`,`  .cke_panel_block * { background: #202123; border: none !important; color: #fff; box-shadow: none !important; text-shadow: none !important;}
`,`  .cke_panel_block a[onclick*="Fundo"] p { background-color: #6f7071; }
`,`  .cke_panel_block a:hover, .cke_panel_block a:hover p { background-color: #017fff !important; }
`,`  .cke_panel_block .cke_selected *  { background: transparent; color: #202123 !important; }
`].join(""))}var zl=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function _o(e={}){return({titulo:o,conteudo:t,icone:r,largura:n,aoFechar:a})=>{let i=f("dialog",{class:"spro-dialogo","aria-label":o});n&&(i.style.width=`min(${n}px, calc(100vw - 24px))`);let l=()=>{i.open&&i.close()};return i.append(f("header",{},r?f("span",{class:"spro-dialogo-icone","aria-hidden":"true"},xe(r,18)):null,f("h2",{},o),f("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:l},xe("fechar",16))),f("div",{class:"spro-dialogo-corpo"},t)),i.addEventListener("close",()=>{i.remove(),e.aoFechar?.(),a?.()}),document.body.append(i),e.aoAbrir?.(),i.showModal(),i.querySelector(zl)?.focus({preventScroll:!0}),{fechar:l}}}function cn(e){return(o,t="Confirmar",r="Cancelar")=>new Promise(n=>{let a=!1,i=null,l=f("div",{},f("p",{},o),f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",class:"spro-botao",onclick:()=>i?.fechar()},r),f("button",{type:"button",class:"spro-botao perigo",onclick:()=>{a=!0,i?.fechar()}},t)));i=e({titulo:"Confirmar",icone:"alerta",conteudo:l,aoFechar:()=>n(a)})})}function dn(e){let o=_o();return(t,r)=>(yt(t,e),xt(t),o(r))}function xt(e){let o=e.documentElement.getAttribute("data-spro-tema")==="escuro";try{o||=!!e.defaultView?.localStorage?.getItem("darkModePro")}catch{}e.documentElement.setAttribute("data-tema",o?"escuro":"claro")}function yt(e,o){if(e.querySelector('style[data-seipro-editor="base"]'))return;let t=e.createElement("style");t.setAttribute("data-seipro-editor","base"),t.textContent=o,(e.head??e.documentElement).append(t)}var kt="";function Et(e){kt=e}var ee=(e,o)=>dn(kt)(e,o);function Ro(e){yt(e,kt),xt(e)}function $l(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}function un(e){let o=[...e.querySelectorAll("dialog[open]")],t=!0;return o.filter(a=>{try{return a.matches(":modal")}catch{return t=!1,!1}}).at(-1)??(t?void 0:o.at(-1))??e.body??e.documentElement}function pn(e,o,t,r,n){let a=e.body??e.documentElement;for(let m of[a,...e.querySelectorAll("dialog")])for(let y of[...m.children])y.classList.contains("spro-aviso")&&y.remove();let i=f("div",{class:"spro-aviso",role:"status"},xe("check",16),f("span",{},o),...$l(t).map(m=>f("button",{type:"button",onclick:()=>{i.remove(),m.fazer()}},m.rotulo)));i.setAttribute("popover","manual");let l=()=>{try{i.showPopover?.()}catch{}},s=Date.now()+r,c=()=>{let m=un(e);m.append(i),l(),m.localName==="dialog"&&m.addEventListener("close",()=>{if(!(!d||!m.contains(i))){if(n&&un(e).localName!=="dialog"&&n(o,t,Math.max(0,s-Date.now()))){d=!1,i.remove();return}c()}},{once:!0})},d=!0;return c(),setTimeout(()=>{d=!1,i.remove()},r),i}function X(e,o){Ro(e),pn(e,o,void 0,7e3)}function Ne(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelElement(t):null}function ao(e,o){let t=o?.root?.rootName;return!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[t]?.somenteLeitura}var ql='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V8h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H8V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M16.4 9.6l1.99 2a.75.75 0 0 1 0 1.06l-5.3 5.3a.75.75 0 0 1-.4.2l-2.4.4a.5.5 0 0 1-.57-.57l.4-2.4a.75.75 0 0 1 .2-.4l5.3-5.3a.75.75 0 0 1 1.06 0zm-.53 1.6l-4.6 4.6-.2 1.13 1.13-.2 4.6-4.6-.93-.93z"/></svg>',jl='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V9h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H9V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M11 11h8v1.5h-8zM11 14h8v1.5h-8zM11 17h8v1.5h-8z"/><path d="M13 10h1.5v3.5H13zM16.5 13h1.5v3.5h-1.5zM13.5 16h1.5v3.5h-1.5z"/></svg>',Ct=new WeakSet,mn=new WeakSet,Bl=".ck-widget_selected img, .image_selected img, img.ck-widget_selected";function Oo(e){let o=e.adaptador,t=e.win,r=E=>X(e.doc,E),n=[{nome:"seiProFormatarImagem",label:"Formatar imagem (SEI Pro)",rotuloMenu:"Formatar Imagem",icone:jl,executar:(E,k)=>{typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(E,k)}},{nome:"seiProEditarImagem",label:"Editar imagem (SEI Pro)",rotuloMenu:"Editar Imagem",icone:ql,executar:(E,k)=>s(null,k)}];function a(E){let k=o.getSelectionElement(E);if(k){if(k.tagName?.toLowerCase()==="img")return k;let w=k.querySelector?.("img");if(w)return w;let S=k.closest?.("figure, .image, .image-inline, .ck-widget")?.querySelector("img");if(S)return S}try{let w=o.findInBody(E,Bl);if(w.length)return w[0]}catch{}try{let w=o.findInBody(E,"img");if(w.length===1)return w[0]}catch{}return null}function i(E,k,w){try{let C=k.closest(".ck-widget"),S=C?Ne(E,C):null;if(S?.hasAttribute("src"))return E.model.change(_=>_.setAttribute("src",w,S)),!0}catch{}return!1}function l(E,k,w,C){if(!k||!C)return;if(o.versao!==5){o.withEdit(E,()=>k.setAttribute("src",C));return}let S=!1;if(o.withEdit(E,()=>{S=i(E,k,C)}),S)return;let _=!1;try{o.transformBodyHtml(E,q=>{if(typeof q!="string"||!w)return q;let $=q.indexOf(w);return $===-1?q:(_=!0,q.slice(0,$)+C+q.slice($+w.length))})}catch{}if(!_){try{k.setAttribute("src",C)}catch{}r("A imagem foi editada, mas a grava\xE7\xE3o no SEI 5 pode n\xE3o persistir. Verifique antes de salvar.")}}function s(E,k){if(!e.checkOpcao("editarimagens"))return;let w=E,C=w&&typeof w=="object"&&w.nodeType===void 0?w:o.getInstance(w??null);if(!C)return;let S=k||a(C),_=S?.getAttribute("src");if(!S||typeof _!="string"){r("Selecione uma imagem para editar.");return}if(o.somenteLeitura(C)){o.recusarEscrita();return}let q=Math.max(320,Math.min((t.innerWidth||905)-5,900)),$=Math.max(320,Math.min((t.innerHeight||700)-170,900)),z=!1,j=null,V=()=>j?.fechar(),G=h=>{h&&(o.somenteLeitura(C)?o.recusarEscrita():l(C,S,_,h)),V()},Y=f("div",{id:"ImageEditorPro",style:`width:100%;height:${$}px;`}),A=f("button",{type:"button",id:"ImageEditorProAplicar",class:"spro-botao primario",onclick:()=>{let h=t.imgEditor;if(!h||typeof h.getCurrentImgData!="function")return V();G(h.getCurrentImgData()?.imageData?.imageBase64)}},"Aplicar");j=ee(e.doc,{titulo:"Editar Imagem",conteudo:f("div",{style:`width:min(${q}px,calc(100vw - 80px));`},Y,f("div",{class:"spro-barra fim"},A)),aoFechar:()=>{z=!0;try{t.imgEditor?.terminate?.()}catch{}t.imgEditor=null}});let p=()=>{if(z)return;let h=t.FilerobotImageEditor;if(typeof h>"u"){V(),r("N\xE3o foi poss\xEDvel carregar o editor de imagem.");return}let{TABS:b,TOOLS:M}=h,T=new h(Y,{source:_,onSave:I=>G(I?.imageBase64),annotationsCommon:{fill:"#ff0000"},Text:{text:`${t.NAMESPACE_SPRO??""}...`},translations:{"toolbar.adjust":"Ajustes"},language:"pt",useBackendTranslations:!1,tabsIds:[b.ADJUST,b.ANNOTATE,b.FINETUNE,b.FILTERS,b.RESIZE,b.WATERMARK],defaultTabId:b.ADJUST,defaultToolId:M.TEXT,loadableDesignState:!1,observePluginContainerSize:!0});T.render({onClose:()=>{try{T.terminate?.()}catch{}V()}}),t.imgEditor=T,setTimeout(()=>{Y.style.height=`${$}px`},500)};typeof t.checkLoadFileRobot=="function"?t.checkLoadFileRobot(p):p()}function c(E,k){try{let w=k.closest(".ck-widget"),C=w?Ne(E,w):null;C&&E.model.change(S=>S.setSelection(C,"on"))}catch{}}function d(E){let k=E.model.document.selection.getSelectedElement();if(!k?.is("element")||!/^image/.test(k.name))return null;let w=E.editing.mapper.toViewElement(k),C=w?E.editing.view.domConverter.mapViewToDom(w):null;return C?C.tagName==="IMG"?C:C.querySelector("img"):null}function m(E){if(!E?.ui||!E.plugins?.has("WidgetToolbarRepository"))return!1;let w=E.plugins.get("WidgetToolbarRepository")._toolbarDefinitions?.get("image");if(!w)return!1;let C=E.ui.componentFactory,S=n[0];if(!S||C.has(S.nome))return!0;let _=null;try{_=C.create("imageTextAlternative").constructor}catch{}if(!_)return!1;for(let $ of n)C.add($.nome,z=>{let j=new _(z);return j.set({label:$.label,icon:$.icone,tooltip:!0,withText:!1}),j.bind("isEnabled").to(E,"isReadOnly",V=>!V),j.on("execute",()=>$.executar(E,d(E))),j});let q=n.map($=>$.nome);if(Array.isArray(w.itemsConfig)&&!w.itemsConfig.includes(q[0])&&w.itemsConfig.push("|",...q),w.initialized&&w.view?.items){let $=null;for(let z of w.view.items)if(z.element?.classList.contains("ck-toolbar__separator")){$=z;break}if($)try{w.view.items.add(new $.constructor(E.locale))}catch{}for(let z of q)w.view.items.add(C.create(z))}return!0}function y(E){!E?.model||mn.has(E)||(mn.add(E),o.addContextMenu(E,k=>{let w=k&&(k.nodeType===1?k:k.parentElement),C=w?.closest?.(".ck-widget"),S=w?.tagName==="IMG"?w:C?.querySelector("img")??null;return!S||E.isReadOnly?[]:n.map(_=>({label:_.rotuloMenu,action:()=>{c(E,S),_.executar(E,S)}}))}))}function v(E){let k=E;if(!k?.contextMenu||Ct.has(k)||k.getMenuItem?.("ImageEditorPro")!==void 0)return;Ct.add(k);let w=e.win.CKEDITOR?.TRISTATE_ON??1,C=S=>!!S&&S.getName?.()==="img";k.removeMenuItem?.("image"),k.addMenuGroup?.("base64imageGroup",30),k.addMenuItem?.("base64imageItem",{label:"Formatar Imagem",icon:`${e.base}icons/editor/formatarimagem.png`,command:"base64imageDialog",group:"base64imageGroup"}),k.contextMenu.addListener(S=>C(S)?(k.getSelection?.()?.selectElement?.(S),{base64imageItem:w}):null),k.addCommand?.("base64imageDialog",{exec:()=>(typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(k),!0)}),k.addMenuItem?.("ImageEditorPro",{label:"Editar Imagem",icon:`${e.base}icons/editor/editarimagem.png`,command:"ImageEditorPro",group:"base64imageGroup"}),k.contextMenu.addListener(S=>C(S)?(k.getSelection?.()?.selectElement?.(S),{ImageEditorPro:w}):null),k.addCommand?.("ImageEditorPro",{exec:()=>(s(k),!0)}),k.on?.("doubleclick",S=>{let _=S.data,q=_?.element;_&&q&&!q.isReadOnly?.()&&q.getName?.()==="img"&&(_.dialog="base64imageDialog",k.getSelection?.()?.selectElement?.(q))})}function g(){}function u(){return{imgEditor:null,openImageEditorPro:s,initDialogImageEditorPro:()=>{e.checkOpcao("editarimagens")&&void 0},getDialogImageEditorPro:g,menuImagemCK5Pro:y}}function x(){o.waitReady(3e4).then(E=>{o.versao!==5||!e.checkOpcao("editarimagens")||m(E)}).catch(()=>{})}return{globais:u,iniciar:x,menuImagemCk4:v,menuImagemCK5Pro:y}}var gn={id:"image-editor",globais:e=>Oo(e).globais(),iniciar:e=>Oo(e).iniciar()};function zo(e,o){!o||Ct.has(o)||Oo(e).menuImagemCk4(o)}function fn(e,o){Oo(e).menuImagemCK5Pro(o)}var Hl="Texto_Justificado_Recuo_Primeira_Linha",Ql=5e3;function wt(e){let o=e;return typeof o.restrictConfigValue=="function"?!!o.restrictConfigValue("ferramentasia"):!1}function Oe(e,o){if(!e)return null;let t=e.nodeType===1?e:e.parentElement;return t?.closest?t.closest(o):null}function bn(e,o){let t=-1,r=e.childNodes;for(let n=0;n<r.length;n++)if(r[n]?.nodeType===1&&(t++,t===o))return n;return 0}var hn=e=>(e?.textContent??"").trim();function Fl(e,o,t,r){let n=hn(e.childNodes[bn(e,t)]),a=hn(o.childNodes[bn(o,t)]);return n?a?r==="desc"?a.localeCompare(n,void 0,{numeric:!0}):n.localeCompare(a,void 0,{numeric:!0}):-1:a?1:0}var vn={id:"context-menu",globais(e){let o=e.adaptador,t=e.win,r=g=>{if(typeof t.hasSelection=="function")try{return!!t.hasSelection(g)}catch{}return o.getSelectedText(g).length>0},n=g=>o.somenteLeitura(g)?(o.recusarEscrita(),!0):!1;function a(g){typeof t.openDialogSyleTable=="function"?t.openDialogSyleTable(g):typeof t.getSyleSelectedTable=="function"&&t.getSyleSelectedTable(null)}let i=(g,u)=>Oe(u,"table")??Oe(o.getSelectionElement(g),"table");function l(g,u){let x=i(g,u);!x||n(g)||o.duplicarTabela(g,x,`<p class="${Hl}"><br></p>`)}function s(g,u,x){let E=Oe(u,"td,th")??Oe(o.getSelectionElement(g),"td,th"),k=Oe(u,"table")??Oe(o.getSelectionElement(g),"table");if(!E||!k||n(g))return;let w=0;for(let _=E.previousElementSibling;_;_=_.previousElementSibling)w++;let C=k.querySelector("tbody")??k,S=Array.from(C.childNodes).filter(_=>_.localName==="tr");S.sort((_,q)=>Fl(_,q,w,x)),o.reordenarLinhas(g,S)}function c(g,u){if(o.versao===5){typeof t.alertaBoxPro=="function"&&t.alertaBoxPro("Info","info-circle","Bloquear Edi\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel no editor do SEI 5.");return}let x=Oe(u,"p")??o.getSelectionParagraph(g);if(!x||n(g))return;let E=x;try{let w=o.getBodyContainer(g)?.ownerDocument,C=w?.getSelection?.()??w?.defaultView?.getSelection?.()??null,S=Oe(C?.focusNode,"p");S&&(E=S)}catch{}o.withEdit(g,()=>{let k=x;for(let w=0;k&&w<Ql;w++){let C=k.getAttribute("contenteditable")==="false";if(k.setAttribute("contenteditable",C?"true":"false"),k===E)break;k=k.nextElementSibling}})}function d(g){g&&o.addContextMenu(g,u=>o.versao===5?[]:Oe(u,"p")&&r(g)?[{label:"Bloquear Edi\xE7\xE3o",action:()=>c(g,u)}]:[])}function m(g){g&&o.addContextMenu(g,u=>Oe(u,"tr")?[{label:"Adicionar Estilo",action:()=>a(g)},{label:"Duplicar Tabela",action:()=>l(g,u)},{label:"Classificar A \u2192 Z",action:()=>s(g,u,"asc")},{label:"Classificar Z \u2192 A",action:()=>s(g,u,"desc")}]:[])}function y(g){let u=g;if(!(!u||u.__seiProCtxIniciado)&&(u.__seiProCtxIniciado=!0,m(u),typeof t.menuCopyStyle=="function"&&t.menuCopyStyle(u),d(u),wt(e.win)&&typeof t.menuPlataformAI=="function"&&t.menuPlataformAI(u),e.checkOpcao("editarimagens"))){let x=u;!x.contextMenu&&x.model?fn(e,u):zo(e,u)}}function v(){let g=(o.getAllInstances()||[]).filter(u=>u&&!u.readOnly);if(!g.length){let u=o.getInstance();u&&(g=[u])}for(let u of g)y(u)}return{menuBlockEdition:d,tableSorterPro:m,initContextMenuPro:v}}};var xn=e=>e.versao===5,yn=e=>e.temFrmEditor,At=[{classe:"getQuickTableButtom",cke:"quicktable",titulo:"Tabela R\xE1pida",iconeCk5:"fab fa-bolt rosaColor",iconeCk4:"icons/menu/quicktable.png",grupo:"tabelas",acao:"getQuickTable"},{classe:"getTablestylesButtom",cke:"tablestyles",titulo:"Adicionar estilo \xE0 tabela",iconeCk5:"fab fa-paint-brush rosaColor",iconeCk4:"icons/menu/table.png",grupo:"tabelas",acao:"getSyleSelectedTable"},{classe:"getTabelaColunasButtom",cke:"tabelacolunas",titulo:"Tabela com colunas em %",iconeCk5:"fas fa-columns rosaColor",iconeCk4:"",grupo:"tabelas",acao:"getTabelaColunasButtom",quando:xn},{classe:"getBatchImgQualityButtom",cke:"batch_quality_pro",titulo:"Reduzir qualidade das imagens",iconeCk5:"fab fa-compress azulColor",iconeCk4:"icons/menu/batchimgquality.png",grupo:"depoisDaImagem",acao:"openDialogBatchImgQuality"},{classe:"getInsertCheckboxButtom",cke:"insert_checkbox_pro",titulo:"Inserir caixa de sele\xE7\xE3o",iconeCk5:"fab fa-check-square azulColor",iconeCk4:"icons/menu/insertcheckbox.png",grupo:"depoisDaImagem",acao:"getInsertCheckboxButtom"},{classe:"getCopyStyleButtom",cke:"copy_style_pro",titulo:"Copiar formata\xE7\xE3o",iconeCk5:"fab fa-brush rosaColor",iconeCk4:"icons/menu/copystyle.png",grupo:"antesDoRecortar",acao:"setCopyStyle"},{classe:"getAlignLeftButtom",cke:"align_left_pro",titulo:"Alinhar texto \xE0 esquerda",iconeCk5:"fab fa-align-left roxoColor",iconeCk4:"icons/menu/alignleft.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"left"},{classe:"getAlignCenterButtom",cke:"align_center_pro",titulo:"Alinhar texto ao centro",iconeCk5:"fab fa-align-center roxoColor",iconeCk4:"icons/menu/aligncenter.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"center"},{classe:"getAlignRightButtom",cke:"align_right_pro",titulo:"Alinhar texto \xE0 direita",iconeCk5:"fab fa-align-right roxoColor",iconeCk4:"icons/menu/alignright.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"right"},{classe:"getAlignJustifyButtom",cke:"align_justify_pro",titulo:"Alinhar texto justificadamente",iconeCk5:"fab fa-align-justify roxoColor",iconeCk4:"icons/menu/alignjustify.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"justify"},{classe:"getAlignButtom",cke:"align_pro",titulo:"Alinhar texto",iconeCk5:"fab fa-align-left roxoColor",iconeCk4:"icons/menu/aligncenter.png",grupo:"antesDaLista",acao:"openAlignText"},{classe:"getCapLetterButtom",cke:"capletter_pro",titulo:"Primeira Letra Mai\xFAscula (Exceto artigos e preposi\xE7\xF5es)",iconeCk5:"fab fa-font-case cianoColor",iconeCk4:"icons/menu/capletter.png",grupo:"depoisDasLetras",acao:"convertFirstLetter"},{classe:"getFontSizeUpButtom",cke:"fontsize_up_pro",titulo:"Aumentar tamanho da fonte",iconeCk5:"fab fa-sort-alpha-up cianoColor",iconeCk4:"icons/menu/fontsizeup.png",grupo:"depoisDasLetras",acao:"changeFontSize",argumento:"up"},{classe:"getFontSizeDownButtom",cke:"fontsize_down_pro",titulo:"Diminuir tamanho da fonte",iconeCk5:"fab fa-sort-alpha-down cianoColor",iconeCk4:"icons/menu/fontsizedown.png",grupo:"depoisDasLetras",acao:"changeFontSize",argumento:"down"},{classe:"getLinkSeiLoteButtom",cke:"linkseilote_pro",titulo:"Converter os n\xFAmeros de documentos e processos do texto em links",iconeCk5:"fab fa-magic azulColor",iconeCk4:"",grupo:"linkSeiLote",acao:"converterNumerosSeiEmLotePro",quando:xn},{classe:"getPlataformAIButtom",cke:"openai",titulo:"Agente de intelig\xEAncia artificial",iconeCk5:"fab fa-robot roxoColor",iconeCk4:"icons/menu/openai.png",grupo:"padrao",acao:{abrir:"agente"},quando:e=>e.ferramentasIA},{classe:"importDocButtom",cke:"externalfile",titulo:"Inserir conte\xFAdo externo",iconeCk5:"fab fa-upload vermelhoColor",iconeCk4:"icons/menu/import.png",grupo:"padrao",acao:"importDocPro"},{classe:"getLinkLegisButtom",cke:"linklegis",titulo:"Adicionar link de legisla\xE7\xE3o",iconeCk5:"fab fa-balance-scale-right verdeColor",iconeCk4:"icons/menu/legis.png",grupo:"padrao",acao:"getLegisSEI"},{classe:"getCitacaoDocumentoButtom",cke:"citacaodoc",titulo:"Inserir refer\xEAncia de documento do processo",iconeCk5:"fab fa-folder-tree amareloColor",iconeCk4:"icons/menu/citacao.png",grupo:"padrao",acao:"getCitacaoDocumento",quando:yn},{classe:"getNotaRodapeButtom",cke:"notarodape",titulo:"Inserir nota de rodap\xE9",iconeCk5:"fab fa-comment-alt-dots cianoColor",iconeCk4:"icons/menu/notarodape.png",grupo:"padrao",acao:"getNotaRodape"},{classe:"getRefInternaButtom",cke:"refinterna",titulo:"Inserir refer\xEAncia interna",iconeCk5:"fab fa-retweet cianoColor",iconeCk4:"icons/menu/refinterna.png",grupo:"padrao",acao:"getRefInterna"},{classe:"getSumarioButtom",cke:"sumario",titulo:"Inserir sum\xE1rio",iconeCk5:"fab fa-list-alt roxoColor",iconeCk4:"icons/menu/sumario.png",grupo:"padrao",acao:"getSumarioDocumento"},{classe:"getDadosProcessoButtom",cke:"dadosprocesso",titulo:"Inserir dados do processo",iconeCk5:"fab fa-book-spells rosaColor",iconeCk4:"icons/menu/dadosprocesso.png",grupo:"padrao",acao:"getDadosEditor",quando:yn},{classe:"getTinyUrlButtom",cke:"tinyurl",titulo:"Gerar link curto do TinyURL",iconeCk5:"fab fa-compress-arrows-alt azulColor",iconeCk4:"icons/menu/tinyurl.png",grupo:"padrao",acao:"getTinyUrl"},{classe:"getQrCodeButtom",cke:"qrcode",titulo:"Gerar C\xF3digo QR",iconeCk5:"fab fa-qrcode rosaColor",iconeCk4:"icons/menu/qrcode.png",grupo:"padrao",acao:"getQrCode"},{classe:"getPageBreakButtom",cke:"pagebreak",titulo:"Inserir Quebra de P\xE1gina",iconeCk5:"fab fa-page-break azulColor",iconeCk4:"icons/menu/pagebreak.png",grupo:"padrao",acao:"getPageBreak",important:!0},{classe:"getSessionBreakButtom",cke:"sessionbreak",titulo:"Inserir Quebra de Se\xE7\xE3o",iconeCk5:"fab fa-page-break verdeColor",iconeCk4:"icons/menu/sessionbreak.png",grupo:"padrao",acao:"getSessionBreak"},{classe:"getLatexButtom",cke:"latex",titulo:"Inserir Equa\xE7\xE3o",iconeCk5:"fab fa-sigma vermelhoColor",iconeCk4:"icons/menu/latex.png",grupo:"padrao",acao:"openDialogLatex"},{classe:"getProcessoPublicoButton",cke:"processopublico",titulo:"Adicionar Link de Documento P\xFAblico",iconeCk5:"fab fa-globe-americas azulColor",iconeCk4:"icons/menu/docpublico.png",grupo:"padrao",acao:"openDialogProcessoPublicoPro"},{classe:"getMinutaWatermarkButton",cke:"watermark",titulo:"Adicionar Marca D'\xE1gua de MINUTA/MODELO",iconeCk5:"fab fa-layer-plus verdeColor",iconeCk4:"icons/menu/watermark.png",grupo:"padrao",acao:"getMinutaWatermark"},{classe:"pageImageBackgroundButtom",cke:"pageimagebackground",titulo:"Adicionar Image de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",iconeCk5:"fab fa-print roxoColor",iconeCk4:"icons/menu/imagepage.png",grupo:"padrao",acao:"pageImageBackground"},{classe:"getMarkSigiloButton",cke:"mark_sigilo_pro",titulo:"Adicionar / Remover marca de sigilo no texto",iconeCk5:"fab fa-lock-open-alt azulColor",iconeCk4:"icons/menu/marksigilo.png",grupo:"novoBloco",acao:"getMarkSigilo"},{classe:"getBoxSigiloButton",cke:"boxsigilo",titulo:"Gerenciar marcas de sigilo do documento",iconeCk5:"fab fa-user-unlock azulColor",iconeCk4:"icons/menu/boxsigilo.png",grupo:"novoBloco",acao:"getBoxSigilo"},{classe:"getReviewButton",cke:"review",titulo:"Ativar revis\xE3o de texto",iconeCk5:"fab fa-user-edit azulColor",iconeCk4:"icons/menu/review.png",grupo:"novoBloco",acao:"getBoxReview",quando:e=>e.revisao},{classe:"getCtrReviewButton",cke:"ctr_review",titulo:"Gerenciar revis\xF5es de texto",iconeCk5:"fab fa-comments azulColor",iconeCk4:"icons/menu/ctrreview.png",grupo:"novoBloco",acao:"getBoxCtrReview",quando:e=>e.revisao},{classe:"getLegisButtom",cke:"legis",titulo:"Enumerar norma",iconeCk5:"fab fa-pi azulColor",iconeCk4:"icons/menu/seilegis.png",grupo:"novoBloco",acao:"initLegis"},{classe:"helpLegisButtom",cke:"legis_help",titulo:"Ajuda",iconeCk5:"fab fa-info-circle azulColor",iconeCk4:"/sei/editor/ck/skins/moonocolor/icons.png",grupo:"novoBloco",acao:{abrir:"ajudaLegis"},estiloExtra:";background-position: 0 -168px;"},{classe:"getDitadoButton",cke:"ditado",titulo:"Ativar ditado de texto",iconeCk5:"fab fa-microphone-alt rosaColor",iconeCk4:"icons/editor/webspeech.png",grupo:"novoBloco",acao:"getBoxDitado",quando:e=>e.ditado},{classe:"getCtrDitadoButton",cke:"ctr_ditado",titulo:"Gerenciar configura\xE7\xF5es do ditado",iconeCk5:"fab fa-cogs rosaColor",iconeCk4:"icons/editor/webspeech-settings.png",grupo:"novoBloco",acao:"getBoxCtrDitado",quando:e=>e.ditado},{classe:"getPaperViewButtom",cke:"folhapapel",titulo:"Ver o texto como folha de papel",iconeCk5:"fab fa-file-alt azulColor",iconeCk4:"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M4 1.5h5.5L13 5v9.5H4z%27 fill=%27%23fff%27 stroke=%27%234285f4%27 stroke-width=%271.3%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M9.5 1.5V5H13M6 8h5M6 10.5h5M6 13h3%27 fill=%27none%27 stroke=%27%234285f4%27 stroke-width=%271.1%27 stroke-linecap=%27round%27/%3E%3C/svg%3E",grupo:"novoBloco",acao:"getPaperViewButtom"},{classe:"getNewStyleButton",cke:"newstyle",titulo:"Ativar estilo avan\xE7ado",iconeCk5:"fab fa-palette azulColor",iconeCk4:"icons/menu/newstyle.png",grupo:"novoBloco",acao:"getBoxStyleEditor",quando:e=>e.seiNovo,inicial:"cke_button_off"}],En={classe:"getTarjaSigiloButton",cke:"",titulo:"Adicionar tarja de sigilo no texto",iconeCk5:"",iconeCk4:"icons/menu/tarjasigilo.png",grupo:"novoBloco",acao:"getTarjaSigilo"};function Cn(e,o){return At.filter(t=>t.grupo===e&&(!t.quando||t.quando(o))).map(t=>t.inicial?{...t,inicial:o.estiloAvancadoEditor?"cke_button_on":"cke_button_off"}:t)}function kn(e,o){try{return!!e.localStorage?.getItem(o)}catch{return!1}}function Mt(e){return!!e.doc.querySelector(".infra-editor__editor-completo, #frmEditor")}function wn(e){return{versao:e.adaptador.versao===5?5:4,temFrmEditor:Mt(e),ferramentasIA:wt(e.win),revisao:e.checkOpcao("revisaotexto"),ditado:e.checkOpcao("ditado"),seiNovo:!!e.win.isNewSEI,estiloAvancadoEditor:kn(e.win,"seiSlim_editor"),seiSlim:kn(e.win,"seiSlim")}}var An="seipro-barra",Ul="   .divAlignText { display:none; background-image: -webkit-linear-gradient(top,#fff,#e4e4e4); position: absolute; display: initial; margin-top: 25px; box-shadow: 0 0 3px rgba(0,0,0,.15); border-radius: 3px; border: 1px solid #b6b6b6; }  .divQuickTable { display:none; position: absolute; background: #f1f1f1; display: initial; margin-top: 25px; box-shadow: 0 0 3px rgba(0,0,0,.15); border-radius: 3px; border: 1px solid #b6b6b6; }  .divQuickTable td { height: 15px; width: 15px; border: 1px solid #ccc; background: #fff; }  .divQuickTable .quickTableInfo { text-align: center; padding: 5px; color: #777; }  .divQuickTable .td_hover { background: #72bae2; }",Gl=".ck.ck-toolbar .spro-grupo-tabela{display:inline-flex;flex-wrap:nowrap;align-items:center;position:relative;flex:none}.ck.ck-toolbar .spro-grupo-tabela>.ck-button{flex:none}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable{position:absolute;top:100%;left:0;margin-top:2px;z-index:1000;background:#f1f1f1;box-shadow:0 0 3px rgba(0,0,0,.15);border-radius:3px;border:1px solid #b6b6b6}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable td{height:15px;width:15px;border:1px solid #ccc;background:#fff}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable .quickTableInfo{text-align:center;padding:5px;color:#777}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable .td_hover{background:#72bae2}",io="cke_button_disabled",$o=500;function Vl(e,o){let t=e.doc.head??e.doc.documentElement;if(t.querySelector(`style[data-style="${An}"]`))return;let r=e.doc.createElement("style");r.setAttribute("type","text/css"),r.setAttribute("data-style",An),r.textContent=o===5?Gl:Ul,t.append(r)}function Wl(e){let o=`ck-editor__aria-label_${e.classe}`;return f("button",{class:`ck ck-button ck-off cke_iconPro cke_buttonPro ${e.classe}${e.inicial?` ${e.inicial}`:""}`,type:"button","aria-labelledby":o,tabindex:"-1","aria-pressed":"false","data-cke-tooltip-text":e.titulo,"data-cke-tooltip-position":"s"},f("i",{class:e.iconeCk5}),f("span",{class:"ck ck-button__label",id:o},e.titulo))}function Yl(e,o){return o.startsWith("icons/")?`${e.base}${o}`:o.startsWith("/")?`${e.win.location?.origin??""}${o}`:o}var Sn=e=>e.replace(/["']/g,"");function Kl(e,o,t){let r=`background: url('${Yl(e,o.iconeCk4)}')`;return o.estiloExtra&&(r+=` ${o.estiloExtra}`),o.important&&!t.seiSlim&&(r+=" !important"),f("a",{class:`${o.classe} cke_iconPro cke_button cke_buttonPro ${o.inicial??"cke_button_off"}${t.desativado?` ${io}`:""}`,href:"#",hidefocus:"true","data-spro-tip":Sn(o.titulo)},f("span",{class:o.cke?`cke_button_icon cke_button__${o.cke}_icon`:"cke_button_icon",style:r},"\xA0"),f("span",{class:"cke_button_label","aria-hidden":"false"},o.titulo))}function In(e,o,t){let r=Cn(e,o);if(e==="tabelas")return[f("div",{class:"divQuickTable",style:"display:none;"}),...r.map(t)];if(e==="antesDaLista"){let n=r.filter(i=>i.acao==="setAlignText"),a=r.filter(i=>i.acao!=="setAlignText");return[f("div",{class:"divAlignText",style:"display:none;"},...n.map(t)),...a.map(t)]}return r.map(t)}function Zl(e,o){let t=e.doc.querySelector(".ck.ck-toolbar__items");if(!t)return;let r=s=>In(s,o,Wl),n=(s,c)=>{if(!c.length)return;let d=e.doc.querySelector(s),m=d?.closest(".ck-toolbar__items");if(d&&m)for(;d.parentElement&&d.parentElement!==m;)d=d.parentElement;d?d.after(...c):t.append(...c)};t.append(...r("padrao"));let a=f("span",{class:"spro-grupo-tabela",role:"group","aria-label":"Tabela (SEI Pro)"},...r("tabelas")),i=e.doc.querySelector('button[data-cke-tooltip-text="Inserir tabela"]'),l=i?.closest(".ck-dropdown");l?l.after(a):i?i.after(a):t.append(a),n('button[data-cke-tooltip-text="Lista numerada"]',r("antesDaLista")),n("span.ck-file-dialog-button",r("depoisDaImagem")),n('button[data-cke-tooltip-text^="Transformar o texto"]',r("depoisDasLetras")),n('button[data-cke-tooltip-text^="Inserir link ou converter"]',r("linkSeiLote")),t.append(...r("novoBloco"))}var Jl=e=>e.name??"";function Tt(e,o){let t=Jl(o);return t?Array.from(e.doc.querySelectorAll(`div[id="cke_${t}"]`)):[]}function St(e,o,t=!1){let r=`cke_iconPro cke_toolgroup${t?" cke_toolgroupPro":""}${o?` ${io}`:""}`;return f("span",{class:r,role:"presentation"},...e)}function Xl(e,o){for(let t of e.adaptador.getAllInstances()){let r=e.adaptador.somenteLeitura(t),n=i=>Kl(e,i,{desativado:r,seiSlim:o.seiSlim}),a=i=>In(i,o,n);for(let i of Tt(e,t)){let l=i.querySelector("span.cke_toolbox");if(!l||l.querySelector(".cke_buttonPro"))continue;let s=c=>i.querySelector(`span.cke_toolgroup .cke_button__${c}`);o.estiloAvancadoEditor?l.append(St([...a("padrao"),...a("novoBloco")],r,!0)):l.append(St(a("padrao"),r)),s("table")?.before(...a("tabelas")),s("minuscula")?.after(...a("depoisDasLetras")),s("cut")?.before(...a("antesDoRecortar")),s("numberedlist")?.before(...a("antesDaLista")),s("base64image")?.after(...a("depoisDaImagem")),o.estiloAvancadoEditor||l.append(St(a("novoBloco"),r));for(let c of Array.from(i.querySelectorAll("a.cke_button[title]"))){let d=Sn(c.getAttribute("title")??"");d&&c.setAttribute("data-spro-tip",d),c.removeAttribute("title")}}}}var ec=new Map([...At,En].map(e=>[e.classe,e])),Mn=new WeakSet;function oc(e){return e.classList.contains(io)||!!e.parentElement?.closest(`.cke_iconPro.${io}`)}function tc(e,o){try{return e.win.localStorage?.getItem(o)??null}catch{return null}}function rc(e){if(tc(e,"darkModePro"))for(let o of Array.from(e.doc.querySelectorAll("iframe.cke_panel_frame"))){let t=o.contentDocument;t&&ln(t)}}function nc(e,o,t){let r=e.win;if(typeof o.acao=="object"){o.acao.abrir==="agente"?e.win.top?.postMessage({__seiProAgente:"abrir"},"*"):e.win.open(`${r.URLPAGES_SPRO||"https://seipro.app"}/pages/LEGISTICA.html`,"_blank");return}let n=r[o.acao];typeof n=="function"&&(o.argumento===void 0?n.call(e.win,t):n.call(e.win,t,o.argumento))}function ac(e){Mn.has(e.doc)||(Mn.add(e.doc),e.doc.addEventListener("click",o=>{let t=o.target;if(!t||typeof t.closest!="function")return;if(t.closest(".cke_combo_button")){e.win.setTimeout(()=>rc(e),0);return}let r=t.closest(".cke_buttonPro");if(!r)return;let n=Array.from(r.classList).map(a=>ec.get(a)).find(Boolean);n&&(r.tagName==="A"&&o.preventDefault(),!oc(r)&&nc(e,n,r))},!0))}function ic(e,o){e.doc.querySelector(".cke_buttonPro")||(Vl(e,o.versao),ac(e),o.versao===5?Zl(e,o):Xl(e,o))}function qo(e,o,t,r,n=$o,a){if(o()){t();return}if(r<=0){a?.();return}e.win.setTimeout(()=>qo(e,o,t,r-1,n,a),n)}var Dt=e=>typeof e.win.restrictConfigValue=="function";function Tn(e,o,t=$o){let r=e.adaptador.versao===5?".ck.ck-toolbar__items":"span.cke_toolbox",n=()=>!!e.doc.querySelector(r),a=()=>ic(e,wn(e));qo(e,()=>n()&&Dt(e),a,o,t,()=>{n()&&a()})}function It(e,o,t){for(let r of e)for(let n of Array.from(r.querySelectorAll(o)))n.classList.toggle(io,t)}function Pt(e,o){if(e.adaptador.versao!==4)return;let t=Tt(e,o);if(!t.length)return;let r=!!e.adaptador.getSelectionElement(o)?.closest("table");It(t,".getTablestylesButtom",!r);let n=e.adaptador.temSelecao(o);It(t,".getFontSizeUpButtom, .getFontSizeDownButtom, .getCapLetterButtom",!n);let a=e.win.checkHostLimit;typeof a=="function"&&a()&&It(t,".getCitacaoDocumentoButtom, .getDadosProcessoButtom",!0)}function Dn(e,o){if(e.adaptador.versao===4&&!(e.adaptador.somenteLeitura(o)&&Mt(e)))for(let t of Tt(e,o))for(let r of Array.from(t.querySelectorAll(".cke_iconPro")))r.classList.remove(io)}var Pn="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function ze(e){let o=new Uint32Array(Math.max(0,e));crypto.getRandomValues(o);let t="";for(let r of o)t+=Pn[r%Pn.length];return t}var Ln=/[\u2610\u2611]/;function Nn(e){for(let o of Array.from(e.childNodes)){if(o.nodeType===3&&Ln.test(o.nodeValue??""))return o;let t=Nn(o);if(t)return t}return null}function _n(e,o){let t=o;if(t?.readOnly)return;let r=!e.classList.contains("checked"),n=r?"\u2611":"\u2610";t?.fire?.("saveSnapshot");let a=Nn(e);a?a.nodeValue=(a.nodeValue??"").replace(Ln,n):e.insertBefore(e.ownerDocument.createTextNode(n),e.firstChild),e.classList.toggle("checked",r),t?.fire?.("saveSnapshot")}var sc=()=>`<span class="ancoraSei checkboxSEI" data-id="${ze(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`,Rn={id:"checkbox",globais:e=>({getInsertCheckboxButtom(o){let t=e.adaptador.getInstance(o);t&&e.adaptador.withEdit(t,()=>e.adaptador.insertHtml(t,sc()))}})};function ne(...e){return f("div",{class:"spro-form"},...e)}function le(e,...o){return f("div",{class:e==="auto"?"spro-grade":`spro-grade ${e}`},...o)}function de(...e){return f("p",{class:"spro-dica"},...e)}var lc=new Set(["text","number","date","url","search","password","email","tel","file",""]);function cc(e){if(e.nodeType!==1)return e;let o=e,t=o.tagName;return t==="SELECT"?(o.classList.add("spro-campo"),o.hasAttribute("multiple")?o:f("div",{class:"spro-seletor"},o)):((t==="TEXTAREA"||t==="INPUT"&&lc.has(o.getAttribute("type")??""))&&o.classList.add("spro-campo"),o)}function F(e,o,...t){let r=[e??""];o.opcional&&r.push(" ",f("span",{class:"spro-opcional"},"(opcional)"));let n=e?f(o.para?"label":"div",{class:"spro-rotulo",...o.para?{for:o.para}:{}},f("span",{},...r),o.valor!==void 0?f("span",{class:"spro-valor",...o.para?{"data-valor-de":o.para}:{}},o.valor):null):null;return f("div",{class:o.largo?"spro-grupo spro-largo":"spro-grupo"},n,...t.map(cc),o.dica?f("p",{class:"spro-dica"},o.dica):null)}function Ze(e,o,t){let r=e.querySelector(`[data-valor-de="${o}"]`);r&&(r.textContent=t)}function _t(e,o){return e.classList.add("spro-campo"),f("div",{class:"spro-sufixo spro-prefixo"},f("span",{},o),e)}function yo(e,o){return e.classList.add("spro-campo"),f("div",{class:"spro-sufixo"},e,f("span",{},o))}function Lt(e){let o=Number(e.getAttribute("min")??0),t=Number(e.getAttribute("max")??100),r=t>o?(Number(e.value)-o)/(t-o)*100:0;e.style.setProperty("--p",`${Math.min(100,Math.max(0,r))}%`)}function ko(e){let o=f("input",{type:"range",class:"spro-intervalo",id:e.id,min:String(e.min),max:String(e.max),step:String(e.step),...e.value!==void 0?{value:String(e.value)}:{}});return Lt(o),o.addEventListener("input",()=>Lt(o)),o}function be(e,o,t="checkbox"){return f("label",{class:"spro-caixa"},f("input",{type:t,...e}),f("span",{},o))}function Nt(e){let o=e.parentElement?.querySelector(".spro-cor-hex");o&&(o.textContent=e.value)}function Eo(e){let o=f("input",{type:"color",...e}),t=f("label",{class:"spro-cor"},o,f("span",{class:"spro-cor-hex"},e.value));return o.addEventListener("input",()=>Nt(o)),o.addEventListener("change",()=>Nt(o)),t}function Je(e){for(let o of e.querySelectorAll("input.spro-intervalo"))Lt(o);for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))Nt(o)}function $e(e,o,t={}){let r=f("button",{type:"button",class:"spro-botao-texto",...t.id?{id:t.id}:{},...t.expansivel?{"aria-expanded":"false"}:{}},e,t.expansivel?xe("chevron",14):null);return r.addEventListener("click",()=>{t.expansivel&&r.setAttribute("aria-expanded",String(r.getAttribute("aria-expanded")!=="true")),o()}),r}function Rt(e,...o){return f("div",{class:"spro-painel",...e},...o)}function He(e,o={}){return f("div",{class:o.xadrez?"spro-previa xadrez":"spro-previa",...o.vazio?{"data-vazio":o.vazio}:{},...e})}function Se(e,o,t,r){let n=new Map,a=new Map,i=s=>{for(let[c]of o){let d=c===s;n.get(c)?.setAttribute("aria-selected",String(d)),n.get(c)?.setAttribute("tabindex",d?"0":"-1"),d?a.get(c)?.removeAttribute("hidden"):a.get(c)?.setAttribute("hidden","")}r?.(s)},l=f("div",{class:"spro-segmentado largo",role:"tablist"});return o.forEach(([s,c],d)=>{let m=f("button",{type:"button",role:"tab",id:`${e}Tab_${s}`,"aria-controls":`${e}Painel_${s}`,"aria-selected":"false",tabindex:"-1",onclick:()=>i(s),onkeydown:y=>{let v=y.key,g=v==="ArrowRight"?1:v==="ArrowLeft"?-1:0,u=o[(d+g+o.length)%o.length]?.[0];!g||!u||(y.preventDefault(),i(u),n.get(u)?.focus())}},c);n.set(s,m),l.append(m),a.set(s,f("div",{role:"tabpanel",id:`${e}Painel_${s}`,"aria-labelledby":`${e}Tab_${s}`,hidden:""},t[s]))}),{barra:l,paineis:[...a.values()],selecionar:i}}function We(...e){return ne(...e)}function Te(e,o,t={}){return F(e,{para:o.id||void 0,...t},o)}var dc=0,Ot=new Map;function uc(e){return e?Array.isArray(e)?e:Object.entries(e).map(([o,t])=>({text:o,click:()=>t.call(null)})):[]}function pc(e){for(let o of[...e.querySelectorAll("script")])o.remove();for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes])/^on/i.test(t.name)&&o.removeAttribute(t.name)}function zt(e){Je(e);for(let o of e.querySelectorAll("input.spro-intervalo"))o.getAttribute("data-spro-ligado")||(o.setAttribute("data-spro-ligado","1"),o.addEventListener("input",()=>Je(o.parentElement??e)));for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))if(!o.getAttribute("data-spro-ligado")){o.setAttribute("data-spro-ligado","1");for(let t of["input","change"])o.addEventListener(t,()=>Je(o.parentElement??e))}for(let o of e.querySelectorAll("[data-spro-abas]")){if(o.getAttribute("data-spro-ligado"))continue;o.setAttribute("data-spro-ligado","1");let t=[...o.querySelectorAll("[role='tab'][data-aba]")],r=[...o.querySelectorAll("[data-painel]")],n=i=>{for(let l of t){let s=l.getAttribute("data-aba")===i;l.setAttribute("aria-selected",String(s)),l.setAttribute("tabindex",s?"0":"-1")}for(let l of r)l.getAttribute("data-painel")===i?l.removeAttribute("hidden"):l.setAttribute("hidden","")};t.forEach((i,l)=>{i.addEventListener("click",()=>n(i.getAttribute("data-aba")??"")),i.addEventListener("keydown",s=>{let c=s.key,d=c==="ArrowRight"?1:c==="ArrowLeft"?-1:0,m=t[(l+d+t.length)%t.length];!d||!m||(s.preventDefault(),n(m.getAttribute("data-aba")??""),m.focus())})});let a=t.find(i=>i.getAttribute("aria-selected")==="true")??t[0];a&&n(a.getAttribute("data-aba")??"")}}function jo(e,o,t){let r=t.id??`seiProDialog_${++dc}`;Ot.get(r)?.fechar();let n=f("div",{id:r,class:"spro-form spro-legado"}),a=new e.DOMParser().parseFromString(`<!doctype html><html><body>${t.html??""}</body></html>`,"text/html");pc(a.body),n.append(...[...a.body.childNodes].map(v=>o.importNode(v,!0)));let i=e.jQuery??e.$,l=i?i(n):n,s=()=>y.fechar();l.dialog=v=>((v==="close"||v==="destroy")&&s(),l);let c=uc(t.buttons),d=c.length?f("div",{class:"spro-dialogo-rodape"},...c.map(v=>f("button",{type:"button",class:v.primary?"spro-botao primario":"spro-botao",onclick:()=>v.click?.call(n,l)},v.text??""))):null,m=typeof t.width=="number"?t.width:void 0,y=ee(o,{titulo:t.title??"",...m?{largura:m}:{},conteudo:f("div",{},n,d),aoFechar:()=>{Ot.delete(r),t.onClose?.()}});return Ot.set(r,y),zt(n),t.onOpen?.(l),l}var mc=["infraTooltipMostrar","infraTooltipOcultar","infraAbrirJanela","infraArvoreAcao","infraArvoreNo","infraClientHeight","infraClientWidth","infraFormatarTamanhoBytes","infraMenuSistemaEsquema"],$t="tabela-colunas";function gc(e){let o=[];return{get version(){return e.adaptador.versao},waitReady:t=>e.adaptador.waitReady(t??15e3),getInstance:t=>e.adaptador.getInstance(t),getAllInstances:()=>e.adaptador.getAllInstances(),openDialog:t=>jo(e.win,e.doc,t??{}),addContextMenu:(t,r)=>e.adaptador.addContextMenu(t,r),registerFeature(t){if(!t?.id)return null;let r=o.findIndex(n=>n.id===t.id);return r>=0?o[r]=t:o.push(t),t},getFeatures:()=>o.slice()}}function Bo(e){let o=e.win;for(let t of mc)typeof o[t]>"u"&&(o[t]=()=>{});if(e.doc.body.classList.add("seiEditor"),o.SeiProEditorAdapter||(o.SeiProEditorAdapter=gc(e)),e.base&&!e.doc.querySelector(`script[data-seipro-editor="${$t}"]`)){let t=e.doc.createElement("script");t.setAttribute("data-seipro-editor",$t),t.src=`${e.base}js/modules/editor/${$t}.js`,(e.doc.head??e.doc.documentElement).append(t)}}function ye(e,o,...t){let r=e.win[o];return typeof r=="function"?r.apply(e.win,t):void 0}function On(e,o){if(e.adaptador.versao!==4)return;let t=o.name??"",r=e.win;r.oEditor=o,r.idEditor=t;let n=e.doc.getElementById("idEditor");n||(n=e.doc.createElement("input"),n.type="hidden",n.id="idEditor",(e.doc.getElementById("divComandos")??e.doc.body).append(n)),n.value=t}var zn="seipro-resizeimg",fc="img::selection{color:transparent}img.ckimgrsz{outline:1px dashed #000}#ckimgrsz{position:absolute;margin:-8px -8px;width:0;height:0;cursor:default;z-index:10001}#ckimgrsz span{display:none;position:absolute;top:0;left:0;width:0;height:0;background-size:100% 100%;opacity:.65;outline:1px dashed #000}#ckimgrsz i{position:absolute;display:block;width:5px;height:5px;background:#fff;border:1px solid #000}#ckimgrsz i.active,#ckimgrsz i:hover{background:#000}#ckimgrsz i.br,#ckimgrsz i.tl{cursor:nwse-resize}#ckimgrsz i.bm,#ckimgrsz i.tm{cursor:ns-resize}#ckimgrsz i.bl,#ckimgrsz i.tr{cursor:nesw-resize}#ckimgrsz i.lm,#ckimgrsz i.rm{cursor:ew-resize}body.dragging-br,body.dragging-br *,body.dragging-tl,body.dragging-tl *{cursor:nwse-resize!important}body.dragging-bm,body.dragging-bm *,body.dragging-tm,body.dragging-tm *{cursor:ns-resize!important}body.dragging-bl,body.dragging-bl *,body.dragging-tr,body.dragging-tr *{cursor:nesw-resize!important}body.dragging-lm,body.dragging-lm *,body.dragging-rm,body.dragging-rm *{cursor:ew-resize!important}";function $n(e){let o=e.head??e.documentElement;if(!o||o.querySelector(`style[data-style="${zn}"]`))return;let t=e.createElement("style");t.setAttribute("type","text/css"),t.setAttribute("data-style",zn),t.textContent=` ${fc}`,o.append(t)}var qe=(e,o,t)=>{e.style.left=`${o}px`,e.style.top=`${t}px`},qn=(e,o,t)=>{e.style.width=`${o}px`,e.style.height=`${t}px`},qt=(e,o)=>{let t=o.getBoundingClientRect();return{left:t.left+e.pageXOffset,top:t.top+e.pageYOffset,width:t.width,height:t.height}},jt=class{constructor(o){this.doc=o}alvo;atributo="";inicio={x:0,y:0};delta={x:0,y:0};teclas={shift:!1,ctrl:!1,alt:!1};aoIniciar;aoArrastar;aoLiberar;aoConcluir;eventos={mousemove:o=>this.mover(o),keydown:o=>{o.keyCode===27&&this.liberar()},mouseup:o=>{this.atualizar(o),this.liberar(),this.aoConcluir?.()}};iniciar(o){o.preventDefault(),o.stopPropagation(),this.alvo=o.target,this.atributo=this.alvo.className,this.inicio={x:o.clientX,y:o.clientY},this.atualizar(o),this.doc.addEventListener("mousemove",this.eventos.mousemove,!1),this.doc.addEventListener("keydown",this.eventos.keydown,!1),this.doc.addEventListener("mouseup",this.eventos.mouseup,!1),this.doc.body.classList.add(`dragging-${this.atributo}`),this.aoIniciar?.()}atualizar(o){this.delta={x:o.clientX-this.inicio.x,y:o.clientY-this.inicio.y},this.teclas={shift:o.shiftKey,ctrl:o.ctrlKey,alt:o.altKey}}mover(o){this.atualizar(o),this.aoArrastar?.(),o.which===0&&this.eventos.mouseup(o)}liberar(){this.doc.body.classList.remove(`dragging-${this.atributo}`),this.doc.removeEventListener("mousemove",this.eventos.mousemove,!1),this.doc.removeEventListener("keydown",this.eventos.keydown,!1),this.doc.removeEventListener("mouseup",this.eventos.mouseup,!1),this.aoLiberar?.()}},bc=["tl","tm","tr","lm","rm","bl","bm","br"],Bt=class{constructor(o,t){this.editor=o;this.cfg=t;this.janela=o.window.$,this.doc=o.document.$,this.recipiente=this.doc.createElement("div"),this.recipiente.id="ckimgrsz",this.previa=this.doc.createElement("span"),this.recipiente.appendChild(this.previa);for(let r of bc){let n=this.doc.createElement("i");n.classList.add(r),this.alcas[r]=n,this.recipiente.appendChild(n)}}janela;doc;recipiente;previa;alcas={};imagem=null;caixa={left:0,top:0,width:0,height:0};caixaPrevia={left:0,top:0,width:0,height:0};resultado={width:0,height:0};outras=[];arrastando=!1;ehAlca(o){return Object.values(this.alcas).includes(o)}mostrar(o){this.imagem=o,this.cfg.snapToSize&&(this.outras=Array.from(this.doc.getElementsByTagName("img")).filter(t=>t!==o)),this.caixa=qt(this.janela,o),qe(this.recipiente,this.caixa.left,this.caixa.top),this.doc.body.appendChild(this.recipiente),o.classList.add("ckimgrsz"),this.mostrarAlcas()}esconder(){for(let o of Array.from(this.doc.getElementsByClassName("ckimgrsz")))o.classList.remove("ckimgrsz");this.esconderAlcas(),this.recipiente.parentNode?.removeChild(this.recipiente)}iniciarArrasto(o){if(o.button!==0)return;let t=new jt(this.doc);t.aoIniciar=()=>{this.mostrarPrevia(),this.arrastando=!0,this.editor.getSelection()?.lock()},t.aoArrastar=()=>{this.calcular(t),this.atualizarPrevia();let r=this.caixaPrevia;this.atualizarAlcas(r,r.left,r.top)},t.aoLiberar=()=>{this.arrastando=!1,this.esconderPrevia(),this.esconder(),this.editor.getSelection()?.unlock(),this.editor.fire("saveSnapshot")},t.aoConcluir=()=>{this.imagem&&qn(this.imagem,this.resultado.width,this.resultado.height),this.editor.fire("saveSnapshot")},t.iniciar(o)}atualizarAlcas(o,t=0,r=0){let n=this.alcas,a=Math.round(o.width/2)-3+t,i=Math.round(o.height/2)-3+r;qe(n.tl,-3+t,-3+r),qe(n.tm,a,-3+r),qe(n.tr,o.width-4+t,-3+r),qe(n.lm,-3+t,i),qe(n.rm,o.width-4+t,i),qe(n.bl,-3+t,o.height-4+r),qe(n.bm,a,o.height-4+r),qe(n.br,o.width-4+t,o.height-4+r)}mostrarAlcas(){this.atualizarAlcas(this.caixa);for(let o of Object.values(this.alcas))o.style.display="block"}esconderAlcas(){for(let o of Object.values(this.alcas))o.style.display="none"}mostrarPrevia(){this.previa.style.backgroundImage=`url("${this.imagem.src}")`,this.calcular(),this.atualizarPrevia(),this.previa.style.display="block"}atualizarPrevia(){let o=this.caixaPrevia;qe(this.previa,o.left,o.top),qn(this.previa,o.width,o.height)}esconderPrevia(){let o=qt(this.janela,this.previa);this.resultado={width:o.width,height:o.height},this.previa.style.display="none"}calcular(o){let t={top:0,left:0,width:this.caixa.width,height:this.caixa.height};if(this.caixaPrevia=t,!o)return;let r=o.atributo;if(r.includes("r")&&(t.width=Math.max(32,this.caixa.width+o.delta.x)),r.includes("b")&&(t.height=Math.max(32,this.caixa.height+o.delta.y)),r.includes("l")&&(t.width=Math.max(32,this.caixa.width-o.delta.x)),r.includes("t")&&(t.height=Math.max(32,this.caixa.height-o.delta.y)),!r.includes("m")&&!o.teclas.shift){let a=this.caixa.width/this.caixa.height;t.width/t.height>a?t.height=Math.round(t.width/a):t.width=Math.round(t.height*a)}let n=this.cfg.snapToSize;if(n)for(let a of this.outras){let i=qt(this.janela,a);if(Math.abs(t.width-i.width)<=n&&Math.abs(t.height-i.height)<=n){t.width=i.width,t.height=i.height;break}}r.includes("l")&&(t.left=this.caixa.width-t.width),r.includes("t")&&(t.top=this.caixa.height-t.height)}},jn=new WeakSet;function Bn(e,o,t){let r=o;if(!r||($n(t),jn.has(r)))return;jn.add(r);let n=e.win,a=typeof n.IMAGE_SNAP_TO_SIZE=="number"?n.IMAGE_SNAP_TO_SIZE:null,i=null,l,s=y=>{i?.ehAlca(y.target)&&i.iniciarArrasto(y)},c=()=>{e.win.clearTimeout?.(l),l=e.win.setTimeout(m,50)},d=()=>{!r.document?.$||!r.window?.$||(i=new Bt(r,{snapToSize:a}),r.document.$.addEventListener("mousedown",s,!1),r.window.$.addEventListener("resize",c,!1),$n(r.document.$))},m=()=>{if(!i||!r.window)return;let y=r.getSelection();if(!y)return;let v=r.window.$.event,g=y.getType()!==1?y.getStartElement():null;g?.is("img")?v?.button||i.mostrar(g.$):i.esconder()};r.on("contentDom",d),d(),r.on("selectionChange",m),r.on("getData",y=>{let v=y.data.dataValue||"";v=v.replace(/<div id="ckimgrsz"([\s\S]*?)<\/div>/i,""),v=v.replace(/\b(ckimgrsz)\b/g,""),y.data.dataValue=v}),r.on("beforeUndoImage",()=>i?.esconder()),r.on("afterUndoImage",m),r.on("blur",()=>i?.esconder()),r.on("beforeModeUnload",()=>i?.esconder())}function so(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function Hn(e,o){let t=so(e,o);return!(t===!1||t===0||t==="")}function Qn(e,o){let t=so(e,o);return t===!0||t===1||t==="1"}function lo(e=localStorage){try{return e.getItem("configBasePro")}catch{return null}}function Fn(e,o=localStorage){return Hn(lo(o),e)}function Un(e,o=localStorage){return Qn(lo(o),e)}function Ho(e,o){return new Promise((t,r)=>{let n=new e.Image;n.crossOrigin="anonymous",n.onload=()=>{try{let a=e.document.createElement("canvas");a.width=n.width,a.height=n.height,a.getContext("2d")?.drawImage(n,0,0),t(a.toDataURL("image/png"))}catch(a){r(a)}},n.onerror=()=>r(new Error("imagem nao carregou")),n.src=o})}var hc=60;function Qe(e){let o=null;try{o=e.localStorage??null}catch{o=null}let t=so(o?lo(o):null,"qualidadeimagens");if(t==null||t===!1||t==="")return 0;let r=typeof t=="number"?t:Number.parseFloat(String(t));return Number.isNaN(r)?0:Math.min(100,Math.max(0,r))}function Ye(e,o,t,r="image/jpeg",n={}){let a=e.ownerDocument,i=a?.defaultView,l=e.src||e.getAttribute("src")||"",s=t||(i?Qe(i):hc)*.01,c=n.criarImagem?n.criarImagem():new(i?.Image??Image);c.onload=()=>{let d=c.naturalWidth,m=c.naturalHeight;if(!d||!m)return;let y=e.width||Number.parseFloat(e.getAttribute("width")??"")||d,v=Math.min(1,y*2/d),g=Math.max(1,Math.round(d*v)),u=Math.max(1,Math.round(m*v)),x=n.criarCanvas?n.criarCanvas():a.createElement("canvas");x.width=g,x.height=u;let E=x.getContext("2d");if(!E)return;r!=="image/png"&&(E.fillStyle="#fff",E.fillRect(0,0,g,u)),E.drawImage(c,0,0,g,u);let k=x.toDataURL(r,s);k.length>=l.length||(o.src=k,o.getAttribute?.("data-cke-saved-src")&&o.setAttribute("data-cke-saved-src",k))},c.src=l}var vc=new RegExp("[\\s\\u00A0\\u200B\\uFEFF]","g"),xc="table, ul, ol, hr, iframe, object, embed, video, audio, svg, canvas";function Yn(e,o,t){let r=Array.from(e.types??[]).filter(i=>i!=="application/x-moz-file");if(r.length===1&&String(r[0]).toLowerCase()==="files")return{substituir:!1};let n="";try{n=e.getData("text/html")||""}catch{n=""}let a=t??globalThis.DOMParser;if(!n||typeof a>"u")return!1;try{let i=new a().parseFromString(n,"text/html").body,l=i?i.getElementsByTagName("img"):[];if(l.length!==1||(i.textContent??"").replace(vc,"")!==""||i.querySelector(xc))return!1;let s=l[0]?.getAttribute("src")??"";if(/^((https?:)?\/\/|blob:)/i.test(s))return{substituir:s};if(/^file:/i.test(s)&&!o)return{substituir:!1}}catch{}return!1}var yc=10;function Gn(e,o,t){let r=o.$.closest("p");if(r||(r=e.getSelection()?.getStartElement()?.$.closest("p")??null),!r)return!1;let n=Array.from(r.querySelectorAll("img")).filter(a=>!a.classList.contains("img-base64")&&(a.getAttribute("src")===t||a.getAttribute("data-cke-saved-src")===t));for(let a of n)a.remove();return n.length>0}function Ht(e,o,t,r=!1){if(!o||typeof o.getAsFile!="function")return;let n=o.getAsFile();if(!n)return;let a=t,i=e.win.FileReader,l=new i;l.onload=()=>{let s=a.document?.createElement("img",{attributes:{src:String(l.result??""),class:"img-base64"}});s&&(Qe(e.win)>0&&(e.comprimirImagem??Ye)(s.$,s.$),e.win.setTimeout(()=>{a.insertElement(s),r&&(Gn(a,s,r)||typeof a.on!="function"||a.on("afterPaste",c=>{c.removeListener(),Gn(a,s,r)}))},yc))},l.readAsDataURL(n)}function kc(e,o){let t=o.listenerData?.editor,r=o.data.$?.clipboardData;if(!t||!r?.items)return;let n=Array.from(r.items).find(l=>l.kind==="file"&&/^image/.test(l.type||""));if(!n)return;let a=!!e.win.CKEDITOR?.plugins?.pastetools,i=Yn(r,a,e.win.DOMParser);i&&Ht(e,n,t,i.substituir)}function Ec(e){let o=e.data;if(o?.method!=="paste"||o.dataValue||!o.dataTransfer)return;let t=o.dataTransfer;if(!(typeof t.isFileTransfer!="function"||!t.isFileTransfer()||typeof t.getFilesCount!="function"))for(let r=0;r<t.getFilesCount();r++){let n=t.getFile?.(r);if(n&&/^image/.test(n.type||"")){e.cancel();return}}}var Vn=new WeakSet;function Kn(e,o){if(!o||Vn.has(o))return;Vn.add(o);let t=o;t.addFeature?.({allowedContent:"img[alt,id,!src]{width,height};"});let r=()=>{t.editable?.()?.on("paste",a=>kc(e,a),null,{editor:t})};typeof t.on=="function"&&(t.on("contentDom",r),t.on("paste",Ec,null,null,0)),r()}var Wn=new WeakSet;function Zn(e,o){let t=o;!t?.editing||Wn.has(t)||(Wn.add(t),t.editing.view.document.on("clipboardInput",(r,n)=>{let a=n?.dataTransfer;if(!a||n.method&&n.method!=="paste"||!t.commands?.get("uploadImage")||t.isReadOnly)return;let i=a._native??a,l=Yn(i,!1,e.win.DOMParser);if(l===!1||!l.substituir)return;let c=Array.from(a.files??[]).filter(d=>d&&/^image\//.test(d.type||""))[0];c&&(r.stop(),t.execute("uploadImage",{file:[c]}))},{priority:"high"}))}function Cc(e,o){try{let t=e.win.CKEDITOR?.plugins?.clipboard;if(!t?.dragData?.sourceEditor||typeof t.dataTransfer!="function")return!1;let r=new t.dataTransfer(o.dataTransfer);return!!r.id&&r.id===t.dragData.id}catch{return!1}}var Jn=new WeakSet;function Qo(e,o,t){if(!e.checkOpcao("editarimagens"))return;let r=o.body;if(!r||Jn.has(r))return;Jn.add(r);let n=a=>{let i=a,l=i.dataTransfer?.items;if(typeof l>"u"||Cc(e,i))return;let s=Array.from(l).filter(c=>c.type.includes("image"));if(s.length){i.preventDefault();try{let c=e.win,d=c.CKEDITOR?.dom?.event,m=c.CKEDITOR?.plugins?.clipboard;d&&m?.getRangeAtDropPosition&&m.getRangeAtDropPosition({data:new d(i)},t)?.select()}catch{}for(let c of s)Ht(e,c,t)}};r.addEventListener("drop",n),r.addEventListener("dragdrop",n)}var wc=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function Xn(e){let o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!o)return"";let[t,r,n]=[Number(o[1]),Number(o[2]),Number(o[3])],a=new Date(t,r-1,n);return a.getFullYear()!==t||a.getMonth()!==r-1||a.getDate()!==n?"":`${n} de ${wc[r-1]} de ${t}`}var Ac=["janeiro","fevereiro","mar\xE7o","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];function Fo(e){return`${e.getDate()} de ${Ac[e.getMonth()]} de ${e.getFullYear()}`}function te(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Uo(e,o,t){let r=e.jQuery,n=r?.(o).qrcode;if(!r||typeof n!="function")return null;o.replaceChildren();try{r(o).qrcode?.(t)}catch{return o.replaceChildren(),null}return o.querySelector("img, canvas")}var Ut={citacao:"SEI n\xBA ",cita4:!1,idDocumentoAtual:null};function oe(e){return te(e==null?"":String(e)).replace(/'/g,"&#39;")}var he=e=>`<span class="ancoraSei dynamicField">${e}</span>`;function Qt(e){return e.length===1?e[0]:`${e.slice(0,-1).join(", ")} e ${String(e.slice(-1))}`}var Ft=e=>e.length>100?`${e.replace(/^(.{100}[^\s]*).*/,"$1")}...`:e,ta=e=>/\d/.test(e);function Mc(e,o){return new Date(e.getFullYear(),e.getMonth(),e.getDate()+o,e.getHours(),e.getMinutes())}function ra(e,o){return`<span contenteditable="false" data-cke-linksei="1" style="text-indent:0px;"><a id="lnkSei${oe(e)}" class="ancoraSei" style="text-indent:0px;">${oe(o)}</a></span>`}var na=e=>e.txtProtocoloExibir===void 0?e.hdnProtocoloFormatado:e.txtProtocoloExibir,aa=e=>e.txtDtaGeracaoExibir===void 0?e.hdnDtaGeracao:e.txtDtaGeracaoExibir,Sc={0:{nome:"P\xFAblico",icone:"&#127760;"},1:{nome:"Restrito",icone:"&#128274;"},2:{nome:"Sigiloso",icone:"&#9940;"}};function ia(e){let o=e.rdoNivelAcesso;return o==null?null:Sc[Number(o)]??null}function Go(e,o){if(!e)return"";let t=e.nr_sei!==""?e.nr_sei:e.documento,r=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${oe(e.id_protocolo)}" style="text-indent:0;">${oe(t)}</a></span>`;return e.nr_sei!==""||o.cita4?`${oe(String(e.documento??"").trim())}&nbsp;(${o.citacao}${r})`:r}var Ic=new RegExp("\\u00a0","g");function Gt(e){return e.filter(o=>!o.classList.contains("sigiloSEI_sigilo_mark")).map(o=>{let t=o.cloneNode(!0);for(let r of[...t.querySelectorAll("style, script")])r.remove();return(t.textContent??"").replace(Ic," ")}).join(" ")}function Tc(e,o,t){let r=/<(style|script)\b[\s\S]*?<\/\1\s*>/gi,n="",a=0,i=!1,l=s=>i?s:s.replace(o,()=>(i=!0,t()));for(let s=r.exec(e);s;s=r.exec(e))n+=l(e.slice(a,s.index))+s[0],a=r.lastIndex;return n+l(e.slice(a))}function sa(e){for(let o of[...e.querySelectorAll('a.ancoraSei[id^="lnkSei"]')]){o.setAttribute("class","ancora_sei");let t=o.parentNode;t&&t.nodeName==="SPAN"&&t.hasAttribute("data-cke-linksei")&&t.childNodes.length===1&&(t.parentNode?.insertBefore(o,t),t.parentNode?.removeChild(t))}}function co(e,o,t=globalThis.DOMParser){if(o!==5||typeof e!="string"||!e.includes("lnkSei")||!t)return e;let r=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return sa(r.body),r.body.innerHTML}function Vo(e,o,t=""){let r=e.propProcesso,n=[["",""]],a=na(r),i=aa(r);n.push([`Processo: ${oe(a)}`,ra(r.hdnIdProcedimento,a)]),n.push([`Data de Autua\xE7\xE3o: ${oe(i)}`,oe(i)]),n.push([`Tipo: ${oe(r.hdnNomeTipoProcedimento)}`,oe(r.hdnNomeTipoProcedimento)]),n.push([`Especifica\xE7\xE3o: ${oe(r.txtDescricao)}`,oe(r.txtDescricao)]);let l=ia(r);l&&n.push([`N\xEDvel de Acesso: ${l.nome}`,l.nome]);for(let c of r.selInteressadosProcedimento??[])n.push([`Interessado: ${oe(c)}`,oe(c)]);for(let c of r.selAssuntos_select??[])n.push([`Assunto: ${oe(Ft(String(c)))}`,oe(c)]);for(let c of r.txaObservacoes??[])n.push([`Observa\xE7\xE3o (${oe(c.unidade)}): ${oe(Ft(String(c.observacao??"")))}`,oe(c.observacao)]);let s=Fo(o);n.push([`Hoje: ${s}`,s]),n.push([`Ano: ${o.getFullYear()}`,String(o.getFullYear())]),n.push(["QRCode do Processo",t]);for(let c of r.txaTagsObservacoes??[])for(let d of c.tags??[])n.push([`Personalizado (${oe(c.unidade)}) #${oe(d.name)}: ${oe(Ft(String(d.value??"")))}`,oe(d.value)]);if(e.listAtribuicaoProcesso!==void 0)for(let c of e.listAtribuicaoProcesso??[])n.push([`Respons\xE1vel: ${oe(c.name)}`,oe(c.name)]);return n}function Dc(e,o,t,r,n={}){let a=o.propProcesso,i=o.listDocumentos,l=n.docs??Ut,s=q=>e.includes(q),c=na(a),d=c!==void 0?ra(a.hdnIdProcedimento,c):null;d!==null&&s("processo_texto")&&(d=he(oe(a.hdnProtocoloFormatado||a.txtProtocoloExibir)));let m=aa(a),y=a.hdnNomeTipoProcedimento!==void 0&&String(a.hdnNomeTipoProcedimento).trim()!==""?he(oe(a.hdnNomeTipoProcedimento)):null,v=(q,$)=>q?.length?$?q.map(z=>`${he(oe(z))}<br>`).join(""):he(Qt(q.map(oe))):null,g=a.txaObservacoes,u=(g??[]).find(q=>q.unidade===t),x=g!==void 0&&g.length>0&&u&&u.observacao!==""?he(`${oe(u.unidade)}: ${oe(u.observacao)}`):null,E=q=>`${oe(q.unidade)}: ${oe(q.observacao)}`,k=g!==void 0&&g.length>0?he(s("observacoes_lista")?g.map(q=>`${E(q)}<br>`).join(""):Qt(g.map(E))):null,w=ia(a),C=w?s("acesso_texto")?w.nome:he(`${w.icone}&nbsp; <span>${w.nome}</span>`):null,S=i!==void 0?he(s("documentos_lista")?(i??[]).map(q=>`${Go(q,l)}<br>`).join(""):Qt((i??[]).map(q=>Go(q,l)))):null,_=i!=null&&s("totaldocumentos")?he(String(i.length)):null;return{processo:d,autuacao:m!==void 0?he(oe(m)):null,tipo:y,especificacao:a.txtDescricao!==void 0?he(oe(a.txtDescricao)):null,hoje:he(Fo(r)),ano:he(String(r.getFullYear())),interessados:v(a.selInteressadosProcedimento,s("interessados_lista")),assuntos:v(a.selAssuntos_select,s("assuntos_lista")),acesso:C,documentos:S,totaldocumentos:_,observacoes:k,observacao:x,qrcode:he(n.qr??"")}}function Pc(e,o,t,r=Ut){let n=o.propProcesso,a=o.listDocumentos===void 0?o.listDocumentosAssinados:o.listDocumentos,i=Number.parseInt(e.replace(/[^0-9.]+/g,""),10);e.includes("-")&&(i=-i),i-=1;let l=s=>s[i+1>s.length?s.length-1:i];if(e.includes("hoje"))return he(Fo(Mc(t,Number.isNaN(i)?0:i+1)));if(e.includes("ano"))return he(String(t.getFullYear()));if(e.includes("assunto"))return he(oe(l(n.selAssuntos_select??[])));if(e.includes("interessado"))return he(oe(l(n.selInteressadosProcedimento??[])));if(e.includes("observacao")){let s=l(n.txaObservacoes??[]);return he(s?`${oe(s.unidade)}: ${oe(s.observacao)}`:"")}if(e.includes("documento")){let s=a??[],c="";if(e.includes("+")||e.includes("-")){let d=s.findIndex(g=>!!g&&r.idDocumentoAtual!=null&&String(g.id_protocolo)===String(r.idDocumentoAtual)),y=(d===-1?s.length:d)+(i+1);s.length<=y&&(y=s.length-1);let v=e.split("-")[1];e.includes("-")&&v==="ultimo"&&(y=s.length-1),e.includes("-")&&v==="atual"&&(y=d),c=Go(s[y],r)}else ta(e)&&(c=Go(s[i],r));return he(c)}return oe(e)}var Lc={render:"image",ecLevel:"L",minVersion:6,fill:"#333333",background:"#ffffff",size:150,radius:.5,quiet:1,mode:0,mSize:.2,mPosX:.5,mPosY:.5,label:"SEI Pro Lab",fontname:"Arial",fontcolor:"#ff9818",image:null};function la(e,o){try{return new URL(String(e.location?.href??"")).searchParams.get(o)}catch{return null}}function Co(e,o){let t=String(o.location?.href??""),r=la(o,"id_procedimento")??e.propProcesso?.hdnIdProcedimento??"",n=o.document.createElement("div"),a=Uo(o,n,{...Lc,text:`${t.split("?")[0]}?acao=procedimento_trabalhar&id_procedimento=${r}`}),i=a?.tagName==="IMG"?a.getAttribute("src"):null;return i?`<img src="${oe(i)}">`:""}function Nc(e){let o=e.win,t=Ut.citacao;try{typeof o.getCitacaoDoc=="function"&&(t=String(o.getCitacaoDoc()))}catch{}let r=!1;try{r=o.getConfigValue?.("citacaodoc")==="citacaodoc_4"}catch{}return{citacao:t,cita4:r,idDocumentoAtual:la(e.win,"id_documento")}}var _c=e=>[...e].sort().filter((o,t,r)=>t===0||o!==r[t-1]);function ea(e){for(let o of[...e.querySelectorAll("span.hashField")]){for(;o.firstChild;)o.parentNode?.insertBefore(o.firstChild,o);o.remove()}}function oa(e,o){let t=0;for(let r of o.tags){let n=o.personalizados.has(r),a=r.includes("_")&&!n?`_${r.split("_")[1]}`:"",i=n?r:r.includes("_")?r.split("_")[0]:r,l=i.includes("+")?`#${i.replace("+","\\+")}`:`#${i}`,s=`<span class="ancoraSei hashField" data-hash="${oe(i)}">#${oe(i)}</span>`,c=o.valores.get(i)??s;(i.includes("+")||i.includes("-")||ta(i)&&!n)&&(c=Pc(i,o.d,o.hoje,o.docs));let d=c!==s,m=`${c}&nbsp;`,y;try{y=new RegExp(l+a,"i")}catch{continue}for(let v of[...e.querySelectorAll("p")]){if(v.classList.contains("sigiloSEI_sigilo_mark"))continue;let g=v.innerHTML,u=Tc(g,y,()=>(d&&(t+=1),m));u!==g&&v.replaceChildren(...o.nos(v,u))}}return{substituidos:t,naoSubstituidos:e.querySelectorAll(".hashField").length}}function Rc(e){try{let o=e.model.document.selection.getFirstPosition();return o?.root?.rootName&&Array.isArray(o.path)?{raiz:o.root.rootName,caminho:[...o.path]}:null}catch{return null}}function Oc(e,o){if(o?.caminho.length)try{let t=e.model,r=t.document.getRoot(o.raiz);if(!r)return;let n=r,a=0;for(;a<o.caminho.length-1;a++){let l=o.caminho[a],s=n.childCount>l?n.getChild(l):null;if(!s?.is("element"))break;n=s}let i=a===o.caminho.length-1?Math.min(o.caminho[a],n.maxOffset):n.maxOffset;t.change(l=>l.setSelection(l.createPositionAt(n,i)))}catch{}}function Wo(e,o,t=new Date){let r=e.adaptador,n=e.win,a=n.dadosProcessoPro;if(!a?.propProcesso)return{substituidos:0,naoSubstituidos:0};if(r.versao!==5&&r.somenteLeitura(o))return r.recusarEscrita(),{substituidos:0,naoSubstituidos:0,recusado:!0};let i=Gt(r.findInBody(o,"p")),l=_c(typeof n.getHashTagsPro=="function"?n.getHashTagsPro(i):[]),s=String(n.siglaUnidadeAtual??""),c=Nc(e),d=l.includes("qrcode")?Co(a,e.win):"",m=new Map(Object.entries(Dc(l,a,s,t,{qr:d,docs:c}))),y=new Set,v=a.propProcesso.txaTagsObservacoes??[];for(let k of[!1,!0])for(let w of v)if(w.unidade===s===k)for(let C of w.tags??[])m.set(C.name,he(oe(C.value))),y.add(C.name);let g=n.DOMParser??globalThis.DOMParser,u=k=>new g().parseFromString(`<!doctype html><html><body>${k}</body></html>`,"text/html"),x={tags:l,valores:m,personalizados:y,d:a,hoje:t,docs:c,nos:(k,w)=>Array.from(u(w).body.childNodes).map(C=>k.ownerDocument.importNode(C,!0))},E={substituidos:0,naoSubstituidos:0};if(r.versao===5){r.focus(o);let k=Rc(o),w=!1;try{r.transformBodyHtml(o,C=>{let S=u(C);ea(S.body),E=oa(S.body,x),sa(S.body);let _=S.body.innerHTML;return w=!0,_})}catch(C){w?Oc(o,k):(console.warn("[SEIPro] campos dinamicos: falha ao substituir no corpo",C),E={substituidos:0,naoSubstituidos:0})}return E}return r.withEdit(o,()=>{let k=r.getBodyContainer(o);k&&(ea(k),E=oa(k,x))}),E}var ma=40,zc=2,ca=60,Vt=30,$c=1e4;function wo(e){let o=String(e??"");try{o=o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{}return o.toLowerCase()}function Wt(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var qc=/[\s\u00a0([{"'\u201c\u2018\u00ab]/;function da(e,o=["#","@"]){let t=String(e??""),r=null;for(let n of o){let a=t.lastIndexOf(n);if(a<0||a>0&&!qc.test(t.charAt(a-1)))continue;let i=t.slice(a+1);/[\r\n]/.test(i)||/^[\s\u00a0]/.test(i)||i.length>ma||(!r||a>r.inicio)&&(r={marcador:n,consulta:i.replace(/\u00a0/g," "),inicio:a})}return r}function ua(e){return typeof e=="string"&&!/^[\s\u00a0]/.test(e)&&!/[\r\n]/.test(e)&&e.length<=ma}var pa=new WeakMap;function Yo(e,o={}){let t=pa.get(e);if(t)return t;let r=jc(e,o);return pa.set(e,r),r}function jc(e,o){let t=e.adaptador,r=e.doc,n=e.win,a=o.tempoLimiteUnidadesMs??$c,i=()=>{try{return!!e.verifyOpcao("escrivainterativa")}catch{return!1}},l=I=>we(r,String(I??"")).map(D=>D.textContent??"").join("").replace(/\s+/g," ").trim();function s(){let I=[],D=(P,L,R)=>{if(!P||!L)return;let B=l(P);B&&I.push({rotulo:B,html:String(L),tipo:R,chave:wo(B)})};try{let P=n.dadosProcessoPro;if(P?.propProcesso){let L=P;for(let R of Vo(L,new Date,Co(L,e.win)))D(R[0],R[1],"dado")}}catch(P){console.warn("[SEIPro] escrita interativa: dados do processo",P?.message)}try{let P=n.dadosProcessoPro?.listDocumentos??[],L=typeof n.getCitacaoDoc=="function"?n.getCitacaoDoc():"",R=typeof n.getConfigValue=="function"&&n.getConfigValue("citacaodoc")==="citacaodoc_4",B=Q=>typeof n.textoParaHtmlPro=="function"?n.textoParaHtmlPro(String(Q??"")):Wt(Q);for(let Q of P){if(!Q?.documento)continue;let Z=(Q.nr_sei??"")!=="",re=Z?Q.nr_sei:Q.documento,ce=Z?`${Q.documento} (${Q.nr_sei})`:Q.documento,J=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${B(Q.id_protocolo)}" style="text-indent:0;">${B(re)}</a></span>`,ge=Z||R?`${B(String(Q.documento).trim())}&nbsp;(${L}${J})`:J;D(B(ce),ge,"documento")}}catch(P){console.warn("[SEIPro] escrita interativa: documentos",P?.message)}return I}let c={marcador:"#",buscar(I){let D=wo(I),P=s(),L=D?P.filter(R=>R.chave.indexOf(D)!==-1):P;return D&&L.sort((R,B)=>(R.chave.indexOf(D)===0?0:1)-(B.chave.indexOf(D)===0?0:1)),L.slice(0,ca).map((R,B)=>({id:`#seipro${B}`,text:R.rotulo,seiPro:"campo",tipo:R.tipo,rotulo:R.rotulo,html:R.html}))}},d={},m=!1;function y(I){let D=wo(I),P=d[D];return P?Promise.resolve(P):new Promise(L=>{if(typeof n.getInteressadosProcesso!="function")return L([]);let R=!1,B=Q=>{R||(R=!0,L(Array.isArray(Q)?Q:[]))};setTimeout(()=>B([]),a);try{n.getInteressadosProcesso(I,B)}catch{B([])}}).then(L=>(L.length&&(d[D]=L),L))}let g={"#":c,"@":{marcador:"@",buscar(I){if(I===""&&n.linkPesquisaInteressado===void 0&&!m&&typeof n.getInteressadosProcesso=="function"){m=!0;try{n.getInteressadosProcesso("",()=>{})}catch{}}if(!ua(I)||I.length<zc||I.indexOf("@")!==-1)return Promise.resolve([]);let D=wo(I);return y(I).then(P=>{let L=P.filter(R=>R?.id&&R.descricao).map(R=>{let B=String(R.descricao),Q=B.indexOf(" - "),Z=Q>0?B.slice(0,Q):B,re=Q>0?B.slice(Q+3):"",ce=wo(Z),J=ce===D?0:ce.indexOf(D)===0?1:ce.indexOf(D)!==-1?2:3;return{id:`@seipro${R.id}`,text:B,seiPro:"unidade",rank:J,idUnidade:String(R.id),sigla:Z,nome:re,rotulo:B,html:`<span class="ancoraSei interessadoSeiPro" data-id="${Wt(R.id)}" style="text-indent:0px;">${Wt(B)}</span>`}});return L.sort((R,B)=>(R.rank??0)-(B.rank??0)||(R.sigla?.length??0)-(B.sigla?.length??0)),L.slice(0,Vt)})}}};function u(I,D){let P=g[I];if(!P||!i()||!ua(D))return Promise.resolve([]);try{return Promise.resolve(P.buscar(D))}catch{return Promise.resolve([])}}function x(I){let D=r.createElement("span");D.className=`seipro-escrita-item seipro-escrita-${I.seiPro}`;let P=r.createElement("i");P.className=`fas ${I.seiPro==="unidade"?"fa-building":I.tipo==="documento"?"fa-file-alt":"fa-hashtag"}`,D.appendChild(P);let L=r.createElement("span");if(L.className="seipro-escrita-texto",I.seiPro==="unidade"){let R=r.createElement("b");R.textContent=I.sigla??"",L.appendChild(R),I.nome&&L.appendChild(r.createTextNode(` \u2014 ${I.nome}`))}else L.textContent=I.rotulo;return L.title=I.rotulo,D.appendChild(L),D}function E(){if(r.getElementById("seipro-escrita-css"))return;let I=r.createElement("style");I.id="seipro-escrita-css",I.textContent=[".seipro-escrita-item { display: flex !important; align-items: baseline; gap: 7px; max-width: 520px; width: 100%; text-align: left; cursor: pointer; }",".seipro-escrita-item i { width: 14px; flex: none; text-align: center; opacity: .6; font-size: 11px; }",'.seipro-escrita-item i.fas { font-family: "Font Awesome 5 Pro" !important; font-weight: 900 !important; font-style: normal !important; }',".seipro-escrita-texto { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }",".ck.ck-mentions .seipro-escrita-item { padding: 6px 10px; box-sizing: border-box; }",".seipro-escrita-lista { position: fixed; z-index: 99999; min-width: 260px; max-width: 540px; max-height: 300px; overflow-y: auto; margin: 0; padding: 4px 0; list-style: none; background: #fff; border: 1px solid #c4c4c4; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.18); font: 13px/1.4 Arial, sans-serif; color: #333; }",".seipro-escrita-lista li { padding: 5px 10px; }",".seipro-escrita-lista li.ativo { background: #3875d7; color: #fff; }",".seipro-escrita-lista li.vazio { color: #888; font-style: italic; cursor: default; }","html.dark-mode .seipro-escrita-lista { background: #3d3d3d; border-color: #555; color: #fbfbfe; }"].join(`
`),(r.head||r.documentElement).appendChild(I)}function k(I){let D=I;if(!D?.plugins?.has?.("MentionUI"))return!1;let P=D.plugins.get("MentionUI");if(P._seiProEscrita)return!0;if(!P._mentionsConfigurations||typeof P._setupTextWatcher!="function"||!P._mentionsView)return console.warn("[SEIPro] escrita interativa: MentionUI sem a API esperada"),!1;E();let L=B=>Q=>Q?.seiPro?x(Q):typeof B=="function"?B(Q):Q.id,R=P._mentionsConfigurations.get("@");if(R){let B=R.feedCallback;R.feedCallback=Q=>{let Z;try{Z=B?B(Q):[]}catch{Z=[]}return Promise.resolve(Z).then(re=>{let ce=Array.isArray(re)?re:[];return u("@",Q).then(J=>ce.concat(J))})},R.itemRenderer=L(R.itemRenderer),R.dropdownLimit=Math.max(R.dropdownLimit||D.config?.get?.("mention.dropdownLimit")||10,Vt+10)}else P._mentionsConfigurations.set("@",{marker:"@",feedCallback:B=>u("@",B),itemRenderer:L(null),dropdownLimit:Vt});return P._mentionsConfigurations.set("#",{marker:"#",feedCallback:B=>u("#",B),itemRenderer:L(null),dropdownLimit:ca}),P._setupTextWatcher([{marker:"@",minimumCharacters:0},{marker:"#",minimumCharacters:0}]),P._mentionsView.on("execute",(B,Q)=>{let Z=Q?.item;if(!Z?.seiPro)return;B.stop();let re=D.model,ce=re.markers.get("mention");if(!ce)return;let J=re.createRange(re.createPositionAt(ce.getStart()),re.createPositionAt(re.document.selection.focus));P._hideUIAndRemoveMarker();let ge=co(Z.html,5,n.DOMParser);try{re.change(ie=>{let pe=D.data.toModel(D.data.processor.toView(ge),"$block"),N=re.insertContent(pe,J),O=re.insertContent(ie.createText(" "),N.end);ie.setSelection(O.end)})}catch(ie){console.warn("[SEIPro] escrita interativa: falha ao inserir",ie?.message)}D.editing.view.focus()},{priority:"highest"}),P._seiProEscrita=!0,!0}let w={lista:null,itens:[],indice:0,gatilho:null,editor:null,seq:0,scrollJanelaLigado:!1},C=()=>e.win.CKEDITOR;function S(I){let P=I.getSelection()?.getRanges()[0];if(!P?.collapsed)return null;P=P.clone();let L=P.startPath(),R=L.block||L.blockLimit;return R?(P.setStartAt(R,C().POSITION_AFTER_START),P.cloneContents().$.textContent):null}function _(){w.lista&&(w.lista.remove(),w.lista=null),w.itens=[],w.indice=0,w.gatilho=null,w.seq++}function q(I){try{let D=I.window.$,P=D.getSelection();if(!P?.rangeCount)return null;let L=P.getRangeAt(0).cloneRange(),R=L.getClientRects(),B=R.length?R[R.length-1]:null;(!B||!B.width&&!B.height)&&L.startContainer.nodeType===3&&L.startOffset>0&&(L.setStart(L.startContainer,L.startOffset-1),R=L.getClientRects(),B=R.length?R[R.length-1]:null),B||(B=L.startContainer.nodeType===1?L.startContainer.getBoundingClientRect():L.startContainer.parentNode.getBoundingClientRect());let Q=D.frameElement?D.frameElement.getBoundingClientRect():{left:0,top:0};return{left:Q.left+B.right,top:Q.top+B.top,bottom:Q.top+B.bottom}}catch{return null}}function $(I){if(!w.lista||!w.itens.length)return;let D=w.itens.length;w.indice=(I+D)%D;let P=w.lista.querySelectorAll("li[data-i]");Array.prototype.forEach.call(P,R=>R.classList.toggle("ativo",Number(R.getAttribute("data-i"))===w.indice));let L=P[w.indice];L?.scrollIntoView&&L.scrollIntoView({block:"nearest"})}let z=I=>I.target?.closest?.("li[data-i]")??null;function j(I,D){if(E(),!w.lista){let J=r.createElement("ul");J.className="seipro-escrita-lista",J.addEventListener("mousedown",ge=>{ge.preventDefault();let ie=z(ge);ie&&G(Number(ie.getAttribute("data-i")))}),J.addEventListener("mouseover",ge=>{let ie=z(ge);ie&&$(Number(ie.getAttribute("data-i")))}),r.body.appendChild(J),w.lista=J}let P=w.lista;for(;P.firstChild;)P.removeChild(P.firstChild);if(w.itens=D,w.indice=0,!D.length){let J=r.createElement("li");J.className="vazio",J.textContent="Nenhum resultado encontrado",P.appendChild(J)}D.forEach((J,ge)=>{let ie=r.createElement("li");ie.setAttribute("data-i",String(ge)),ie.appendChild(x(J)),P.appendChild(ie)}),$(0);let L=q(I);if(!L){_();return}let R=P.offsetHeight||0,B=P.offsetWidth||0,Q=e.win.innerHeight||Number.POSITIVE_INFINITY,Z=e.win.innerWidth||Number.POSITIVE_INFINITY,re=L.bottom+4+R>Q&&L.top-4-R>0?L.top-4-R:L.bottom+4,ce=Math.max(4,Math.min(L.left,Z-B-8));P.style.top=`${re}px`,P.style.left=`${ce}px`}function V(I,D){let P=I.window.$,L=P.getSelection();if(!L?.rangeCount)return!1;let R=L.getRangeAt(0),B=R.startContainer,Q=R.startOffset;if(B.nodeType!==3){let pe=B,N=Q>0?pe.childNodes[Q-1]??null:null;for(;N&&N.nodeType!==3&&N.lastChild;)N=N.lastChild;if(N?.nodeType!==3)return!1;B=N,Q=B.data.length}let Z=B.parentNode;for(;Z&&Z.nodeType===1&&!/^(P|DIV|LI|TD|TH|H[1-6]|BODY|BLOCKQUOTE)$/.test(Z.nodeName);)Z=Z.parentNode;let re=P.document.createTreeWalker(Z||P.document.body,4,null);re.currentNode=B;let ce=D;for(;ce>Q;){ce-=Q;let pe=re.previousNode();if(!pe)return!1;B=pe,Q=pe.data.length}let J=P.document.createRange();J.setStart(B,Q-ce),J.setEnd(R.endContainer,R.endOffset);let ge=I.createRange(),ie=C().dom.node;return ge.setStart(new ie(J.startContainer),J.startOffset),ge.setEnd(new ie(J.endContainer),J.endOffset),ge.select(),!0}function G(I){let D=w.itens[I],P=w.gatilho,L=w.editor;_(),!(!D||!P||!L)&&t.withEdit(L,()=>{V(L,1+P.consulta.length)&&t.insertHtml(L,`${D.html}&nbsp;`)})}function Y(I){if(!(!I||I._seiProEscrita)){I._seiProEscrita=!0,I.on("blur",()=>_()),I.on("destroy",()=>_());try{I.window.$.addEventListener("scroll",_,!0)}catch{}w.scrollJanelaLigado||(w.scrollJanelaLigado=!0,e.win.addEventListener("scroll",()=>{w.lista&&_()},!0))}}function A(I,D){let P=I;return!w.lista||w.editor!==P?!1:D===40?($(w.indice+1),!0):D===38?($(w.indice-1),!0):D===27?(_(),!0):D===13||D===9?w.itens.length?(G(w.indice),!0):(_(),!1):!1}let p=I=>{try{return!!I.readOnly}catch{return!1}};function h(I){let D=I;if(!D||!i()||p(D)){_();return}Y(D);let P;try{P=S(D)}catch{P=null}let L=P?da(P):null;if(!L){_();return}if(w.gatilho&&w.editor===D&&w.gatilho.marcador===L.marcador&&w.gatilho.consulta===L.consulta&&w.gatilho.inicio===L.inicio)return;let R=++w.seq;u(L.marcador,L.consulta).then(B=>{if(R===w.seq){if(!B.length&&(L.marcador==="@"||!L.consulta)){_();return}w.gatilho=L,w.editor=D,j(D,B),w.seq=R}})}let b={detectarGatilho:da,buscar:u,provedores:g,instalarCK5:k,ck4Tecla:A,ck4AoDigitar:h,ck4Fechar:_},M=!1;return{api:b,iniciar:()=>{M||(M=!0,t.waitReady(3e4).then(()=>{if(t.versao!==5)return;let I=t.getInstance();k(I)||console.warn("[SEIPro] escrita interativa: CK5 sem plugin Mention")}).catch(()=>{}))}}}var ga={id:"escrita-interativa",globais:e=>({SeiProEscritaInterativa:Yo(e).api}),iniciar:e=>Yo(e).iniciar()};var Bc=36,Hc=10,Qc=50,Fc=".cke_panel_listItem a p { overflow: hidden; } .cke_panel_listItem a { padding-right: 160px; position: relative; } sup { position: absolute; right: 10px; font-family: monospace; background: #ccc; padding: 3px 5px; border-radius: 5px; opacity: 0.5; top: calc(50% - 10px); }";function va(e){let o=[];for(let t of Array.from(e.querySelectorAll("script"))){if(t.hasAttribute("src"))continue;let r=t.textContent??"";if(!r.includes("stylesheetParser_validSelectors")||(o=[],!r.includes("/")))continue;let n=[];for(let i of r.split("/")){if(!i.includes("("))continue;let l=i.replace("(p)","").match(/\(([^)]+)\)/);l&&n.push(l[0],l[1])}let a=n.map(i=>i.replace("(","").replace(")","")).join("|").replace(":before","").replace("||","|").replace(/\\r\\n/g,"");a.includes("|")&&(o=Array.from(new Set(a.split("|"))).sort().filter(i=>i!==""&&!i.includes("before")))}return o}var xa=new WeakMap;function ya(e,o){xa.set(e.doc,o)}function ka(e){return xa.get(e.doc)??[]}function Ea(e){return e<0||e>=Bc?null:e<=9?48+e:55+e}function Uc(e,o){switch(e){case"combinacaoteclas_2":return o.CTRL+o.SHIFT;case"combinacaoteclas_3":return o.CTRL+o.ALT;case"combinacaoteclas_4":return o.ALT+o.SHIFT;default:return o.CTRL+o.ALT+o.SHIFT}}function Gc(e,o){switch(e){case"combinacaoteclas_2":return o?"CMD + SHIFT":"CTRL + SHIFT";case"combinacaoteclas_3":return o?"CMD + OPTION":"CTRL + ALT";case"combinacaoteclas_4":return o?"OPTION + SHIFT":"ALT + SHIFT";default:return o?"CMD + OPTION + SHIFT":"CTRL + ALT + SHIFT"}}function Ca(e){try{let o=so(lo(e.localStorage),"combinacaoteclas");return typeof o=="string"?o:""}catch{return""}}function Vc(e){return String(e.navigator?.platform??"").toUpperCase().includes("MAC")}var fa=new WeakSet;function wa(e,o,t){if(!e.checkOpcao("teclasatalho")||!t.length||fa.has(o))return;let r=e.win.CKEDITOR;if(!r)return;fa.add(o);let n=o,a=Uc(Ca(e.win),r);t.forEach((i,l)=>{n.addCommand(i,{exec(c){let d=c.getSelection()?.getStartElement()?.$;d&&d.tagName==="P"&&d.setAttribute("class",i)}});let s=Ea(l);s!==null&&n.setKeystroke(a+s,i)})}function Wc(e,o,t,r){let n=e.head??e.documentElement;if(!e.querySelector('style[data-style="seipro-styleeditor"]')&&n){let l=e.createElement("style");l.setAttribute("data-style","seipro-styleeditor"),l.textContent=Fc,n.append(l)}for(let l of Array.from(e.querySelectorAll("sup")))l.remove();let a=Gc(t,r),i=Array.from(e.querySelectorAll("li.cke_panel_listItem a"));o.forEach((l,s)=>{let c=Ea(s);if(c===null)return;let d=e.createElement("sup"),m=e.createElement("strong");m.textContent=String.fromCharCode(c),d.append(e.createTextNode(`${a} + `),m);for(let y of i)y.getAttribute("title")===l&&y.prepend(d.cloneNode(!0))})}var ba=new WeakSet;function Aa(e,o){if(!e.checkOpcao("teclasatalho")||!o.length||ba.has(e.doc))return;ba.add(e.doc);let t=()=>{let r=Ca(e.win),n=Vc(e.win);for(let a of Array.from(e.doc.querySelectorAll("iframe.cke_panel_frame"))){let i=a.contentDocument;i&&Wc(i,o,r,n)}};e.doc.addEventListener("click",r=>{r.target?.closest?.('a.cke_combo_button[href*="Estilos de Format"]')&&(t(),e.win.setTimeout(t,Qc))},!0)}var ha=new WeakSet;function Ma(e,o,t=Yo(e).api){ha.has(o)||(ha.add(o),e.adaptador.on(o,"key",function(n){let a=n;if(t.ck4Tecla(o,Number(a.data?.keyCode))){a.cancel(),a.stop();return}e.win.setTimeout(()=>t.ck4AoDigitar(o),Hc)}))}function Xe(e,o){let t=o.document?.$;return t&&t!==e.doc?t:null}function Yt(e,o){let t=e.win,r=t.jQuery??t.$;typeof t.insertFontIcon!="function"||typeof r!="function"||ye(e,"insertFontIcon","head",r(o))}function La(e){for(let o of e.adaptador.getAllInstances()){let t=e.adaptador.somenteLeitura(o)?null:Xe(e,o);t&&Yt(e,t)}}var Sa=new WeakSet;function Ia(e,o){let t=e.body;!t||Sa.has(t)||(Sa.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(".checkboxSEI");n&&t.contains(n)&&_n(n,o)}))}var Ta=new WeakSet;function Na(e,o){if(Ta.has(o))return;Ta.add(o);let t=e.win.CKEDITOR?.ALT;typeof t=="number"&&o.setKeystroke?.(t+48,!1),ye(e,"registrarLimpezaAutomaticaPro",o);let r=Xe(e,o);r&&Ia(r,o),sn(e,o),e.adaptador.on(o,"contentDom",()=>{let n=Xe(e,o);n&&(Ia(n,o),!e.adaptador.somenteLeitura(o)&&(Yt(e,n),Zt(e,n,o),Qo(e,n,o)))}),ye(e,"registrarSaidaSigiloCK4Pro",o),e.adaptador.on(o,"focus",()=>Yc(e,o))}function Yc(e,o){On(e,o),Dn(e,o),e.checkOpcao("editarimagens")&&!e.adaptador.somenteLeitura(o)&&zo(e,o),Kt(e),e.adaptador.somenteLeitura(o)||(wa(e,o,ka(e)),Ma(e,o));let t=Xe(e,o);t&&Yt(e,t),ye(e,"instanceDitadoPro",o),Pt(e,o)}function Kt(e){for(let o of e.adaptador.getAllInstances()){if(e.adaptador.somenteLeitura(o))continue;let t=Xe(e,o);t&&Bn(e,o,t)}}function Kc(e){for(let o of e.adaptador.getAllInstances()){if(e.adaptador.somenteLeitura(o))continue;let t=Xe(e,o);for(let r of Array.from(t?.querySelectorAll("img[data-cke-saved-src]")??[]))r.removeAttribute("data-cke-saved-src")}}var Da=new WeakSet;function Zt(e,o,t){let r=o.body;if(!r||Da.has(r))return;Da.add(r);let n=()=>{ye(e,"hideLinkTips",o),ye(e,"hideReviewTips",o)};r.addEventListener("mousedown",a=>{let i=a.target,l=i?.href;typeof l=="string"&&l.includes("http")&&e.checkOpcao("editarlinks")?ye(e,"showLinkTips",i,o):i?.closest?.("span")?.classList.contains("reviewSeiPro")&&e.checkOpcao("revisaotexto")?ye(e,"showReviewTips",i,o):n(),Kc(e),ye(e,"hideQuickTable")}),r.addEventListener("mouseup",()=>{ye(e,"applyCopyStyle"),Pt(e,t),ye(e,"closeAlignText")}),r.addEventListener("blur",()=>{n(),ye(e,"hideQuickTable"),ye(e,"removeCopyStyle"),ye(e,"closeAlignText")})}var Zc=["saveSnapshot","key","afterCommandExec","tableResize"],Pa=new WeakSet;function Jt(e,o=!0){if(Array.from(e.doc.querySelectorAll(".cke_button.cke_button__save")).some(r=>r.classList.contains("cke_button_off"))){let r=e.win,n=r.habilitaSalvar;for(let a of e.adaptador.getAllInstances())if(e.adaptador.somenteLeitura(a)){let i=Xe(e,a)?.body;i&&typeof r.readOnlyColor=="string"&&(i.style.background=r.readOnlyColor)}else{if(typeof n!="function"||Pa.has(a))continue;Pa.add(a);for(let i of Zc)e.adaptador.on(a,i,n)}ye(e,"redimensionar")}o&&e.win.setTimeout(()=>Jt(e,!1),3e3)}var _a=90,Jc=["initContextMenuPro","initFolhaEditorPro","getDialogPageImageBackground","initDialogUploadImgBase64","getDialogSigilo","getDialogReview","getDialogDitado","getDialogBatchImgQuality","initDialogImageEditorPro","reloadModalLink","checkLoadJqueryUI"],Xc=1e3,ed=/reading 'add'|reading 'replace'|CKEDITOR\.on is not a function|CKEDITOR\.dom/;function je(e,o,t){try{t()}catch(r){let n=r instanceof Error?r.message:String(r);if(e.adaptador.versao===5&&ed.test(n))return;console.warn(`[SEIPro] ${o} falhou:`,n)}}function od(e){try{return new URL(String(e.win.location?.href??"")).searchParams.get("id_procedimento")||null}catch{return null}}function td(e){for(let o of Jc)je(e,o,()=>ye(e,o));je(e,"insertFontIcon",()=>ye(e,"insertFontIcon","head")),e.adaptador.versao===4&&(je(e,"insertFontIcon",()=>La(e)),je(e,"repairSaveButtonBug",()=>Jt(e))),je(e,"getDadosIframeProcessoPro",()=>{let o=od(e),t=e.win.checkHostLimit;o&&typeof t=="function"&&!t()&&ye(e,"getDadosIframeProcessoPro",o,"editor")})}function Xt(e,o){return e.adaptador.getBodyContainer(o)?.ownerDocument??null}function rd(e,o){if(e.adaptador.versao===5){je(e,"loadPasteImgToBase64",()=>Zn(e,e.adaptador.getInstance()));return}for(let t of o)e.adaptador.somenteLeitura(t)||je(e,"loadPasteImgToBase64",()=>Kn(e,t));je(e,"loadResizeImg",()=>Kt(e))}function nd(e){for(let o of e.adaptador.getAllInstances()){if(e.adaptador.somenteLeitura(o))continue;let t=Xt(e,o);t&&t!==e.doc&&je(e,"initDropImages",()=>Qo(e,t,o))}}function ad(e){let o=va(e.doc);ya(e,o),Aa(e,o)}var Ra=new WeakSet;function Oa(e){Bo(e);let o=e.adaptador.versao===4,t=o?e.adaptador.getAllInstances():[];e.adaptador.versao===5&&an(e.doc);for(let n of t){let a=Xt(e,n);a&&a!==e.doc&&vt(e,a,n)}o&&je(e,"getStylesOnEditor",()=>ad(e)),Tn(e,_a);for(let n of t)Na(e,n);for(let n of t){if(e.adaptador.somenteLeitura(n))continue;let a=Xt(e,n);a&&a!==e.doc&&Zt(e,a,n)}if(rd(e,t),Ra.has(e.doc))return;Ra.add(e.doc),o&&e.checkOpcao("editarimagens")&&e.win.setTimeout(()=>nd(e),Xc);let r=()=>td(e);qo(e,()=>Dt(e),r,_a,$o,r)}function Ko(e){e.style.display="",e.ownerDocument.defaultView?.getComputedStyle?.(e)?.display==="none"&&(e.style.display="block")}function Zo(e){e.style.display="none"}var za=e=>(e?.nodeType===1?e:e?.parentElement??null)?.closest("p")??null;function $a(e){let o=()=>e.adaptador.versao===5,t=(r,n)=>{let a=r.editing.view.domConverter.mapDomToView(n);return a?r.editing.mapper.toModelElement(a):null};return{selecionados(r){let n=()=>{let v=e.adaptador.getSelectionParagraph(r);return v?[v]:[]};if(o()){let v=r,u=[...v.model.document.selection.getSelectedBlocks()].map(x=>{let E=v.editing.mapper.toViewElement(x);return E?v.editing.view.domConverter.mapViewToDom(E):null}).filter(x=>!!x&&x.tagName==="P");return u.length?u:n()}let i=e.adaptador.getBodyContainer(r)?.ownerDocument?.getSelection?.();if(!i||i.rangeCount===0||!i.anchorNode)return n();let l=za(i.anchorNode),s=za(i.focusNode);if(!l&&!s||(l=l??s,s=s??l,!l||!s))return n();if(l===s)return[l];let c=l,d=s;l.compareDocumentPosition(s)&2&&(c=s,d=l);let m=[],y=c;for(let v=0;y&&v<5e3&&(y.tagName.toLowerCase()==="p"&&m.push(y),y!==d);v+=1)y=y.nextElementSibling;return m.length?m:[c]},classeDeEstilo(r,n){return o()?t(r,n)?.getAttribute("estilo")??"":n.getAttribute("class")??""},definirClasse(r,n,a){if(o()){let i=r,l=t(i,n);l&&i.model.change(s=>s.setAttribute("estilo",a,l)),e.win.SeiProGhs?.setEstilos(n,{"text-align":null},r);return}n.removeAttribute("style"),n.setAttribute("class",a)},definirTextAlign(r,n,a){if(o()){e.win.SeiProGhs?.setEstilos(n,{"text-align":a},r);return}n.removeAttribute("style"),n.style.textAlign=a}}}var id=[{left:"Texto_Alinhado_Esquerda",center:"Texto_Centralizado",right:"Texto_Alinhado_Direita",justify:"Texto_Justificado"},{left:"Tabela_Texto_Alinhado_Esquerda",center:"Tabela_Texto_Centralizado",right:"Tabela_Texto_Alinhado_Direita",justify:"Tabela_Texto_Justificado"},{left:"Texto_Alinhado_Esquerda_Maiusc",center:"Texto_Centralizado_Maiusculas",right:"Texto_Alinhado_Direita_Maiusc",justify:"Texto_Justificado_Maiusculas"}];function sd(e,o){let t=id.find(r=>Object.values(r).includes(e));return t?t[o]:null}function ld(e,o){let t=e?.closest(".cke_top")?.querySelector(".divAlignText");if(t)return t;for(let r=e?.parentElement??null;r;r=r.parentElement){let n=r.querySelector(".divAlignText");if(n)return n}return o.querySelector(".divAlignText")}var qa={id:"align",globais(e){let o=$a(e);return{setAlignText(t,r){let n=e.adaptador.getInstance(t);if(!n||e.adaptador.somenteLeitura(n))return;let a=o.selecionados(n);a.length&&e.adaptador.withEdit(n,()=>{for(let i of a){let l=sd(o.classeDeEstilo(n,i),r);l?o.definirClasse(n,i,l):o.definirTextAlign(n,i,r)}})},openAlignText(t){if(!t)return;let r=ld(t,e.doc);t.classList.contains("cke_button_on")?(t.classList.replace("cke_button_on","cke_button_off"),r&&Zo(r)):(t.classList.remove("cke_button_off"),t.classList.add("cke_button_on"),r&&Ko(r))},closeAlignText(){for(let t of e.doc.querySelectorAll(".getAlignButtom"))t.classList.remove("cke_button_on"),t.classList.add("cke_button_off");for(let t of e.doc.querySelectorAll(".divAlignText"))t.style.display="none"}}}};var er=["contenteditable","spellcheck","data-editor","data-processed","data-complete","data-hveid"],or=["data-cke-saved-","data-sfc-","data-copy-service"],tr=["cke_","dark-mode-"],Ba=["contenteditable"],cd=/<[^>]*\s(on[a-z]+\s*=|(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)\s*=\s*["']?[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html))/i,dd=/^[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html)/i,ud=/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,rr=(e,o)=>!!e&&e.indexOf(o)!==-1;function Jo(e,o,t){let r=n=>{let a=(n&255).toString(16);return a.length===1?`0${a}`:a};return`#${r(e)}${r(o)}${r(t)}`}function Ha(e,o=Jo){return e&&e.replace(/rgba?\(\s*(\d+)(?:\s*,\s*|\s+)(\d+)(?:\s*,\s*|\s+)(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/gi,(t,r,n,a,i,l)=>{let s=Number.parseInt(r,10),c=Number.parseInt(n,10),d=Number.parseInt(a,10),m=i?Number.parseFloat(i)/(l?100:1):1;if(Number.isNaN(m)||m>=1)return o(s,c,d);if(m<=0)return"transparent";let y=v=>Math.round(m*v+(1-m)*255);return o(y(s),y(c),y(d))})}function nr(e,o){return/rgba?\(|cke_protected|data-cke-saved|data-sfc|data-copy-service|data-hveid|dark-mode-|\sspellcheck|\bcke_/i.test(e)||cd.test(e)?!0:!rr(o,"contenteditable")&&/\scontenteditable/i.test(e)}function Qa(e,o){for(let t of Array.from(e.childNodes))t.nodeType===8?/cke_protected/.test(t.nodeValue??"")&&o.push(t):t.nodeType===1&&Qa(t,o)}function Fa(e,o,t=Jo){let r=[];Qa(e,r);for(let a of r)a.parentNode?.removeChild(a);let n=e.querySelectorAll("*");for(let a=0;a<n.length;a++){let i=n[a];for(let s of er)rr(o,s)||i.hasAttribute(s)&&i.removeAttribute(s);for(let s of Array.from(i.attributes)){let c=s.name;if(/^on/i.test(c)||ud.test(c)&&dd.test(s.value||"")){i.removeAttribute(c);continue}for(let d of or)if(c.indexOf(d)===0){i.removeAttribute(c);break}}if(i.classList?.length){for(let s of Array.from(i.classList))for(let c of tr)if(s.indexOf(c)===0){i.classList.remove(s);break}i.classList.length||i.removeAttribute("class")}let l=i.getAttribute("style");l&&/rgba?\(/i.test(l)&&i.setAttribute("style",Ha(l,t))}return e}function pd(e,o,t,r=Jo){if(typeof e!="string"||e===""||!nr(e,o))return e;let n=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return Fa(n.body,o,r),n.body.innerHTML}var Ao=e=>e,md='.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';function ja(e){let o=e.adaptador,t=e.win,r=()=>e.doc.defaultView?.DOMParser??globalThis.DOMParser,n=(u,x,E)=>typeof t.rgbToHex=="function"?t.rgbToHex(u,x,E):Jo(u,x,E),a=()=>Ba,i=(u,x)=>pd(u,x,r(),n),l=u=>Ha(u,n),s=(u,x)=>Fa(u,x,n);function c(u){let x=u||o.getInstance();if(!x)return!1;let E=o.getData(x),k=i(E,a());return k===E?!1:(o.setData(x,k),typeof t.enableButtonSavePro=="function"&&t.enableButtonSavePro(),!0)}function d(u){let x=Ao(u);if(!x._limpezaProEmAndamento){x._limpezaProEmAndamento=!0;try{o.transformBodyHtml(u,E=>i(E,a()))}catch{}setTimeout(()=>{x._limpezaProEmAndamento=!1},0)}}function m(u){let x=Ao(u).dataProcessor;if(!x?.htmlFilter||typeof x.htmlFilter.addRules!="function")return!1;let E=a();return x.htmlFilter.addRules({elements:{$:k=>{let w=k.attributes;if(w){for(let C in w)if(!(!Object.hasOwn(w,C)||rr(E,C))){if(er.indexOf(C)!==-1){delete w[C];continue}for(let S of or)if(S!=="data-cke-saved-"&&C.indexOf(S)===0){delete w[C];break}}if(typeof w.class=="string"){let C=w.class.split(/\s+/).filter(S=>{if(!S)return!1;for(let _ of tr)if(S.indexOf(_)===0)return!1;return!0});C.length?w.class=C.join(" "):delete w.class}typeof w.style=="string"&&/rgba?\(/i.test(w.style)&&(w.style=l(w.style))}}}},{applyToAll:!0}),!0}function y(u){let x=Ao(u).data;if(!x||typeof x.on!="function")return!1;let E=a();return x.on("get",(k,w)=>{w?.[0]?.seiProInterno||typeof k.return=="string"&&(k.return=i(k.return,E))},{priority:"low"}),!0}function v(u){let x=Ao(u);x._limpezaProSalvarHook||(x._limpezaProSalvarHook=!0,e.doc.addEventListener("mousedown",E=>{let k=E.target,w=!1;try{w=!!k?.closest?.(md)}catch{w=!1}w&&d(u)}))}function g(u){if(!u)return;let x=Ao(u);if(x._limpezaProRegistrada||(x._limpezaProRegistrada=!0,x.model&&y(u)))return;if(!x.model&&m(u)){o.on(u,"paste",k=>{let w=k;w?.data&&typeof w.data.dataValue=="string"&&(w.data.dataValue=i(w.data.dataValue,a()))});return}o.on(u,"paste",k=>{let w=k;if(w?.data&&typeof w.data.dataValue=="string"){w.data.dataValue=i(w.data.dataValue,a());return}setTimeout(()=>d(u),0)}),v(u);let E=!1;o.on(u,"change",()=>{x._limpezaProEmAndamento||E||(E=!0,setTimeout(()=>{E=!1;let k=o.getData(u);typeof k=="string"&&nr(k,a())&&d(u)},400))})}return{limparHtmlPro:i,rgbParaHexPro:l,limparRaizPro:s,limparEditorPro:c,registrarLimpezaAutomaticaPro:g}}var Ua={id:"auto-cleanup",globais(e){let o=ja(e);return{ATRIBUTOS_LIXO_PRO:er,PREFIXOS_ATRIBUTO_LIXO_PRO:or,PREFIXOS_CLASSE_LIXO_PRO:tr,ATRIBUTOS_PRESERVADOS_CK4_PRO:Ba,precisaLimparEditorPro:nr,rgbParaHexPro:o.rgbParaHexPro,limparRaizEditorPro:o.limparRaizPro,limparHtmlEditorPro:o.limparHtmlPro,limparEditorPro:o.limparEditorPro,registrarLimpezaAutomaticaPro:o.registrarLimpezaAutomaticaPro}},iniciar(e){if(e.adaptador.versao===5)try{ja(e).registrarLimpezaAutomaticaPro(e.adaptador.getInstance())}catch{}}};var gd=new Set(["a","\xE0","algo","algu\xE9m","algum","alguma","algumas","alguns","ao","aos","aquela","aquelas","aquele","aqueles","aquilo","as","\xE0s","cada","certa","certas","certo","certos","com","comigo","como","conosco","consigo","contigo","convosco","cuja","cujas","cujo","cujos","da","das","de","dessa","dessas","desse","desses","desta","destas","do","dos","dum","duma","dumas","duns","e","\xE9","ela","elas","ele","eles","em","entre","essa","essas","esse","esses","esta","estas","este","estes","eu","isso","isto","la","las","lhe","lhes","lo","los","me","mesma","mesmas","mesmo","mesmos","meu","meus","mim","minha","minhas","muita","muitas","muito","muitos","na","nada","n\xE3o","nas","nenhum","nenhuma","nenhumas","nenhuns","ningu\xE9m","no","nos","n\xF3s","nossa","nossas","nosso","nossos","num","numa","numas","nuns","o","onde","os","ou","outra","outras","outrem","outro","outros","para","pela","pelas","pelo","por","pouca","poucas","pouco","poucos","quais","quaisquer","qual","qualquer","quando","quanta","quantas","quanto","quantos","que","quem","s\xE3o","se","seja","sem","seu","seus","si","sob","sobre","sua","suas","tanta","tantas","tanto","tantos","te","teu","teus","ti","toda","todas","todo","todos","tu","tua","tuas","tudo","um","uma","umas","uns","v\xE1ria","v\xE1rias","v\xE1rio","v\xE1rios","voc\xEA","voc\xEAs","vos","v\xF3s","vossa","vossas","vosso","vossos"," "," "," ","","0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"]),Ga=new Map([["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1e3]]);function fd(e){let o=0,t=e.split("");return t.forEach((r,n)=>{let a=Ga.get(r),i=Ga.get(t[n+1]);o+=a<i?-a:a}),o}function eo(e){return!e||typeof e!="string"||e.trim()===""?"":e.includes(" ")?e.split(" ").map((o,t)=>o===""?o:gd.has(o.toLowerCase())&&t!==0?o.toLowerCase():fd(o)>0?o.toUpperCase():o[0].toUpperCase()+o.substring(1).toLowerCase()).join(" "):e[0].toUpperCase()+e.substring(1).toLowerCase()}var Va={id:"cap-letter",globais:e=>({convertFirstLetter(o){let t=e.adaptador.getInstance(o);if(!t)return;let r=e.adaptador.getSelectedText(t);if(!r||r.trim()===""){X(e.doc,"Selecione um texto para converter");return}e.adaptador.insertHtml(t,te(eo(r)))}})};function Wa(e){return e.nr_sei!==""?`${e.documento} (${e.nr_sei})`:e.documento}var Ya=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ka={id:"citacao",globais(e){let o=e.adaptador,t=e.win,r=s=>X(e.doc,s),n=()=>t.dadosProcessoPro?.listDocumentos??[];function a(s,c=9e3){if(t.checkProcessoSigiloso?.()){r("N\xE3o dispon\xEDvel para processos sigilosos"),o.getInstance(s);return}if(!(c<=0)){if(t.dadosProcessoPro?.listDocumentos!==void 0){o.getInstance(s),i(s);return}setTimeout(()=>a(s,c-100),500)}}function i(s){if(t.checkProcessoSigiloso?.())return;let c=o.getInstance(s);if(!c)return;let d=n().filter(C=>C.documento!==""),m=f("input",{type:"search",id:"filtroCitacao",placeholder:"Filtrar por tipo ou n\xFAmero SEI\u2026",autocomplete:"off"}),y=f("div",{id:"listaCitacao",class:"spro-checklist",role:"group","aria-label":"Documentos do processo"}),v=d.map(C=>{let S=be({value:C.id_protocolo,name:"citacaoDocumento"},Wa(C));return S.setAttribute("data-busca",Ya(Wa(C))),S});y.append(...v);let g=f("p",{class:"spro-dica",id:"resumoCitacao"}),u=()=>v.map(C=>C.querySelector("input")).filter(C=>typeof C.checked=="boolean"?C.checked:C.hasAttribute("checked")).map(C=>C.getAttribute("value")??""),x=()=>{let C=u().length;Ze(k,"filtroCitacao",`${C} ${C===1?"selecionado":"selecionados"}`);let S=Ya(m.value.trim()),_=0;for(let q of v)S===""||(q.getAttribute("data-busca")??"").includes(S)?(q.removeAttribute("hidden"),_+=1):q.setAttribute("hidden","");g.textContent=d.length===0?"O processo ainda n\xE3o tem documentos para referenciar.":_===0?"Nenhum documento corresponde ao filtro.":""};m.addEventListener("input",x),y.addEventListener("change",x);let E=f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let C=u();if(!C.length){r("Selecione ao menos um documento.");return}C.forEach((S,_)=>{let q=l(S,c);q&&_<C.length-2&&o.insertText(c,", "),q&&_===C.length-2&&o.insertText(c," e ")}),w.fechar()}},"Inserir"),k=ne(F("Documentos do processo",{para:"filtroCitacao",valor:"0 selecionados"},m),y,g,de("Cada documento marcado entra no texto como refer\xEAncia, na ordem da lista, separados por v\xEDrgula e \u201Ce\u201D."),f("div",{class:"spro-dialogo-rodape"},E)),w=ee(e.doc,{titulo:"Inserir refer\xEAncia de documento do processo",largura:600,conteudo:k});x(),m.focus({preventScroll:!0})}function l(s,c){let d=c??o.getInstance();if(!d)return!1;let m=n().find(E=>E.id_protocolo===s);if(!m?.documento)return!1;let y=t.textoParaHtmlPro??te,v=m.nr_sei!==""?m.nr_sei:m.documento,g=t.getCitacaoDoc?.()??"SEI n\xBA ",u=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${y(m.id_protocolo)}" style="text-indent:0;">${y(v)}</a></span>`,x=m.nr_sei!==""||t.getConfigValue?.("citacaodoc")==="citacaodoc_4"?`${y(m.documento.trim())}&nbsp;(${g}${u})`:u;return x=co(x,o.versao===5?5:4,t.DOMParser),o.withEdit(d,()=>o.insertHtml(d,x)),!0}return{getCitacaoDocumento:a,getDialogCitacaoDocumento:i,insertCitacaoDocumento:l}}};var ar="copyStylePro",ir="cke_copyformatting_active",Za=/^(?:#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}(?:\.\d+)?\s*(?:,\s*\d{1,3}(?:\.\d+)?\s*){2,3}\)|[a-z]{3,30})$/i,bd="rgb(251, 251, 254)";function hd(e){let o=e.ownerDocument.defaultView?.getComputedStyle?.(e),t=Number.parseFloat(o?.fontSize??""),r=!!e.ownerDocument.documentElement.classList.contains("dark-mode"),n=!!e.closest("sub")||!!e.closest("sup");return{fontSize:Number.isNaN(t)||t===16&&n?!1:t,color:!o?.color||o.color==="rgb(0, 0, 0)"||o.color===bd&&r?!1:o.color,backgroundColor:!o?.backgroundColor||o.backgroundColor==="rgba(0, 0, 0, 0)"?!1:o.backgroundColor,bold:!!e.closest("strong, b"),underline:!!e.closest("u"),italic:!!e.closest("em, i"),strike:!!e.closest("s, strike, del"),subscript:!!e.closest("sub"),superscript:!!e.closest("sup")}}var Ja={id:"copy-style",globais(e){let o=e.adaptador,t=()=>e.win.sessionStorage,r=()=>{try{return JSON.parse(t().getItem(ar)??"null")}catch{return null}},n=d=>o.getSelectedHtml(d).trim()!==""||o.getSelectedText(d).trim()!=="",a=d=>!!o.getBodyContainer(d)?.classList.contains(ir),i=d=>{for(let m of e.doc.querySelectorAll(".getCopyStyleButtom"))d==="desabilitar"?m.classList.add("cke_button_disabled"):d==="habilitar"?m.classList.remove("cke_button_disabled"):(m.classList.toggle("cke_button_on",d),m.classList.toggle("cke_button_off",!d))};function l(){let d=o.getInstance();d&&o.getBodyContainer(d)?.classList.remove(ir),t().removeItem(ar),i(!1)}function s(d){let m=d??o.getInstance();if(!m)return;if(a(m)){l();return}let y=o.getSelectionElement(m);y&&(t().setItem(ar,JSON.stringify(hd(y))),o.getBodyContainer(m)?.classList.add(ir),i(!0))}function c(){let d=o.getInstance();if(!d)return;let m=n(d),y=a(d);i(m||y?"habilitar":"desabilitar");let v=r();if(!(v&&m&&y))return;o.withEdit(d,()=>{o.execCommand(d,"removeFormat");for(let[x,E]of[[v.bold,"bold"],[v.underline,"underline"],[v.italic,"italic"],[v.strike,"strike"],[v.subscript,"subscript"],[v.superscript,"superscript"]])x===!0&&o.execCommand(d,E);let u=[];if(typeof v.backgroundColor=="string"&&Za.test(v.backgroundColor)&&u.push(`background-color: ${v.backgroundColor}`),typeof v.fontSize=="number"&&Number.isFinite(v.fontSize)&&v.fontSize>0&&v.fontSize<400&&u.push(`font-size: ${v.fontSize}px`),typeof v.color=="string"&&Za.test(v.color)&&u.push(`color: ${v.color}`),u.length){let x=o.getSelectedHtml(d);x!==""&&o.insertHtml(d,`<span style="${u.join("; ")}">${x}</span>`)}}),!!e.win.event?.altKey||l()}return{setCopyStyle(d){let m=o.getInstance(d);m&&s(m)},actionCopyStyle:s,getCopyStyle:r,applyCopyStyle:c,removeCopyStyle:l,menuCopyStyle(d){d&&o.addContextMenu(d,m=>o.versao===5?[]:m?.closest("p")&&n(d)?[{label:"Copiar formata\xE7\xE3o",action:()=>s(d)}]:[])}}}};var Xa=[["processo","N\xFAmero do processo","com link"],["processo_texto","N\xFAmero do processo","sem link"],["autuacao","Data de autua\xE7\xE3o do processo","formato DD/MM/AAAA"],["tipo","Tipo do processo"],["especificacao","Especifica\xE7\xE3o do processo"],["assuntos","Classifica\xE7\xE3o por assuntos do processo","separados por v\xEDrgula"],["assuntos_lista","Classifica\xE7\xE3o por assuntos do processo","em formato de lista"],["interessados","Interessados do processo","separados por v\xEDrgula"],["interessados_lista","Interessados do processo","em formato de lista"],["observacoes","Observa\xE7\xF5es do processo","separadas por v\xEDrgula"],["observacoes_lista","Observa\xE7\xF5es do processo","em formato de lista"],["observacao","Observa\xE7\xE3o da unidade atual"],["acesso","N\xEDvel de acesso do processo"],["acesso_texto","N\xEDvel de acesso do processo","sem \xEDcone"],["documentos","Lista de todos os documentos do processo","separados por v\xEDrgula"],["totaldocumentos","N\xFAmero de documentos do processo"],["documentos_lista","Lista de todos os documentos do processo","em formato de lista"],["hoje","Data de hoje","formato [dia] de [m\xEAs] de [ano]"],["ano","Ano corrente","4 d\xEDgitos [YYYY]"],["qrcode","QR Code do link para acesso ao processo (SEI interno)"]],ei=[["assunto1","Primeiro assunto do processo"],["assunto3","Terceiro assunto do processo"],["interessado1","Primeiro interessado do processo"],["interessado4","Quarto interessado do processo"],["observacao1","Primeira observa\xE7\xE3o do processo"],["observacao2","Segunda observa\xE7\xE3o do processo"],["documento1","Primeiro documento do processo"],["documento5","Quinto documento do processo"],["documento+1","Pr\xF3ximo documento do processo em rela\xE7\xE3o ao atual"],["documento+3","Terceiro documento do processo em rela\xE7\xE3o ao atual"],["documento-1","Primeiro documento do processo anterior ao atual"],["documento-6","Sexto documento do processo anterior ao atual"],["hoje+1","Amanh\xE3","formato [dia] de [m\xEAs] de [ano]"],["hoje-1","Ontem","formato [dia] de [m\xEAs] de [ano]"],["hoje+7","Data daqui a 7 dias","formato [dia] de [m\xEAs] de [ano]"],["hoje-5","Data de 5 dias atr\xE1s","formato [dia] de [m\xEAs] de [ano]"]],vd=new Set([...Xa,...ei].map(([e])=>e.replace(/[^a-zA-Z_]+/g,""))),xd={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0"};function yd(e){return e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,(o,t,r,n)=>t?String.fromCodePoint(Number.parseInt(t,16)):r?String.fromCodePoint(Number(r)):n&&xd[n.toLowerCase()]||o)}var kd=/[\u0300-\u036f]/g,Ed=e=>e.normalize("NFD").replace(kd,"");function Cd(e,o){let t=o.substituidos,r=f("label",{class:"cke_dialog_ui_labeled_label"},f("i",{class:"fas fa-check-circle verdeColor"}),` ${t} ${t===1?"campo din\xE2mico substitu\xEDdo":"campos din\xE2micos substitu\xEDdos"} com sucesso!`,f("br")),n=o.naoSubstituidos;n>0&&r.append("  ",f("i",{class:"fas fa-exclamation-triangle laranjaColor"}),` ${n} ${n===1?"campo din\xE2mico n\xE3o substitu\xEDdo":"campos n\xE3o din\xE2micos substitu\xEDdos"}.`),e.replaceChildren(r),e.removeAttribute("hidden")}var oi={id:"dados-processo",globais(e){let o=e.adaptador,t=e.win,r=c=>X(e.doc,c),n=()=>String(t.siglaUnidadeAtual??""),a=()=>{let c=t.dadosProcessoPro?.propProcesso?.txaTagsObservacoes??[];return c.find(d=>d.unidade===n())??c.find(d=>d.unidade==="")};function i(c,d=9e3){if(t.checkProcessoSigiloso?.()){o.getInstance(c),r("N\xE3o dispon\xEDvel para processos sigilosos");return}if(d<=0)return;let m=t.dadosProcessoPro;if(m?.propProcesso!==void 0&&m.listDocumentos!==void 0){l(c);return}setTimeout(()=>{if(t.dadosProcessoPro?.propProcesso===void 0){let y=t.getDadosProcessoSession?.();y&&(t.dadosProcessoPro=y)}i(c,d-100)},500)}function l(c){if(c===void 0||t.checkProcessoSigiloso?.())return;let d=o.getInstance(c);if(!d)return;let m=t.dadosProcessoPro,y=m?.propProcesso?Vo(m,new Date,Co(m,e.win)):[],v=f("select",{id:"listDados"},...y.map(([P,L])=>f("option",{value:String(L??"")},yd(String(P??""))||"Selecione um dado\u2026"))),g=F("Dado do processo",{para:"listDados",dica:"O valor escolhido entra no documento, no ponto do cursor."},v),u=Gt(o.findInBody(d,"p")),x=t.getHashTagsPro?.(u).length??0,E=f("div",{id:"tabReplaceTag_result",class:"spro-nota"});E.append(f("label",{},`${x} ${x===1?"campo din\xE2mico detectado":"campos din\xE2micos detectados"} no documento.`));let k=f("button",{type:"button",class:"spro-botao",onclick:()=>{let P=Wo(e,d);P.recusado||Cd(E,P),k.focus({preventScroll:!0})}},"Substituir campos din\xE2micos"),w=ne(de("Troca as #hashtags j\xE1 digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),f("div",{},k),E),C=f("input",{type:"text",id:"dinNome",placeholder:"ex.: gestor ou prazo_resposta",autocomplete:"off",spellcheck:"false"}),S=f("input",{type:"text",id:"dinValor",placeholder:"Texto que substitui o campo",autocomplete:"off"}),_=f("div",{id:"tabNewDynamicField_alert",class:"spro-nota",hidden:""}),q=f("div",{id:"tabNewDynamicField_result",class:"spro-lista-campos","data-vazio":"Nenhum campo personalizado nesta unidade ainda"}),$=P=>{_.replaceChildren(f("label",{},P)),_.removeAttribute("hidden")},z=(P,L)=>{let R=f("div",{class:"spro-linha-campo","data-tag":P,"data-valor":L});return R.append(f("b",{class:"spro-hash"},`#${P}`),f("span",{class:"spro-linha-valor"},L),f("div",{class:"spro-linha-acoes"},f("button",{type:"button",class:"spro-botao-icone pequeno",title:"Editar","aria-label":`Editar #${P}`,onclick:()=>G(R)},xe("lapis",15)),f("button",{type:"button",class:"spro-botao-icone pequeno",title:"Remover","aria-label":`Remover #${P}`,onclick:()=>V(R)},xe("lixeira",15)))),R};for(let P of a()?.tags??[])q.append(z(P.name,P.value));function j(){for(let Q of[...v.querySelectorAll("option")])(Q.textContent??"").trim().startsWith("Personalizado")&&Q.remove();let P=[...q.querySelectorAll(".spro-linha-campo")].map(Q=>({name:Q.getAttribute("data-tag")??"",value:Q.getAttribute("data-valor")??""})),L="";for(let{name:Q,value:Z}of P){let re=t.textoParaHtmlPro?t.textoParaHtmlPro(Z):Z;v.append(f("option",{value:re},`Personalizado (${n()}) #${Q}: ${Z}`)),L+=`#${Q}: ${Z}
`}let R=t.dadosProcessoPro?.propProcesso;for(let Q of R?.txaTagsObservacoes??[])Q.unidade===n()&&(Q.tags=P);let B=R?.txaObservacoes?.find(Q=>Q.unidade===n())?.observacao;t.updateDadosProcesso?.("txaObservacoes",B!=null?L+B:L)}function V(P){P.remove(),j(),$("Campo din\xE2mico exclu\xEDdo com sucesso.")}function G(P){C.value=P.getAttribute("data-tag")??"",S.value=P.getAttribute("data-valor")??"",S.focus()}function Y(){_.setAttribute("hidden","");let P=Z=>t.removeAcentos?t.removeAcentos(Z):Ed(Z),L=C.value.trim(),R=L===""?"":P(L.split(":")[0]?.replace("#","")??"").replace(/ /g,"").toLowerCase().trim(),B=S.value.trim();if(R===""||B===""){$("Informe o nome e o valor do campo.");return}if(vd.has(R)){$("Esse nome \xE9 reservado para uso interno (veja a aba Lista de campos). Escolha outro.");return}let Q=[...q.querySelectorAll(".spro-linha-campo")].find(Z=>Z.getAttribute("data-tag")===R);Q?Q.replaceWith(z(R,B)):q.prepend(z(R,B)),C.value="",S.value="",j(),$("Campo din\xE2mico salvo com sucesso.")}let A=f("button",{type:"button",id:"buttonNewDynamicField",class:"spro-botao",onclick:Y},"Salvar campo"),p=ne(de("Crie campos pr\xF3prios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observa\xE7\xF5es da unidade."),F("Nome do campo",{para:"dinNome",dica:"Sem acentos nem espa\xE7os."},_t(C,"#")),F("Valor do campo",{para:"dinValor"},S),f("div",{},A),_,F("Campos salvos",{},q)),h=(P,L)=>F(P,{},f("div",{class:"spro-lista-campos spro-referencia"},...L.map(([R,B,Q])=>f("div",{class:"spro-linha-campo"},f("b",{class:"spro-hash"},`#${R}`),f("span",{class:"spro-linha-valor"},B,Q?f("em",{},` (${Q})`):null))))),b=ne(h("Campos dispon\xEDveis",Xa),h("Campos avan\xE7ados (posi\xE7\xE3o ou data relativa)",ei)),M=null,T=Se("dados",[["inserir","Inserir dados"],["substituir","Substituir campos"],["personalizados","Personalizados"],["lista","Lista de campos"]],{inserir:g,substituir:w,personalizados:p,lista:b},P=>{M&&(P==="inserir"?M.removeAttribute("hidden"):M.setAttribute("hidden",""))}),I=f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let P=v.value;if(!P){r("Escolha o dado a inserir.");return}s(P,d),D.fechar()}},"Inserir");M=f("div",{class:"spro-dialogo-rodape"},I);let D=ee(e.doc,{titulo:"Dados do processo",largura:700,conteudo:f("div",{class:"spro-form"},T.barra,f("div",{},...T.paineis),M)});T.selecionar("inserir"),v.focus({preventScroll:!0})}function s(c,d){let m=d??o.getInstance();if(!m)return;let y=co(c,o.versao===5?5:4,t.DOMParser);o.withEdit(m,()=>o.insertHtml(m,y))}return{getDadosEditor:i,getDialogDadosEditor:l,insertDadosEditor:s}}};var wd=[["Afrikaans",["af-ZA"]],["Bahasa Indonesia",["id-ID"]],["Bahasa Melayu",["ms-MY"]],["Catal\xE0",["ca-ES"]],["\u010Ce\u0161tina",["cs-CZ"]],["Deutsch",["de-DE"]],["English",["en-AU","Australia"],["en-CA","Canada"],["en-IN","India"],["en-NZ","New Zealand"],["en-ZA","South Africa"],["en-GB","United Kingdom"],["en-US","United States"]],["Espa\xF1ol",["es-AR","Argentina"],["es-BO","Bolivia"],["es-CL","Chile"],["es-CO","Colombia"],["es-CR","Costa Rica"],["es-EC","Ecuador"],["es-SV","El Salvador"],["es-ES","Espa\xF1a"],["es-US","Estados Unidos"],["es-GT","Guatemala"],["es-HN","Honduras"],["es-MX","M\xE9xico"],["es-NI","Nicaragua"],["es-PA","Panam\xE1"],["es-PY","Paraguay"],["es-PE","Per\xFA"],["es-PR","Puerto Rico"],["es-DO","Rep\xFAblica Dominicana"],["es-UY","Uruguay"],["es-VE","Venezuela"]],["Euskara",["eu-ES"]],["Fran\xE7ais",["fr-FR"]],["Galego",["gl-ES"]],["Hrvatski",["hr_HR"]],["IsiZulu",["zu-ZA"]],["\xCDslenska",["is-IS"]],["Italiano",["it-IT","Italia"],["it-CH","Svizzera"]],["Magyar",["hu-HU"]],["Nederlands",["nl-NL"]],["Norsk bokm\xE5l",["nb-NO"]],["Polski",["pl-PL"]],["Portugu\xEAs",["pt-BR","Brasil"],["pt-PT","Portugal"]],["Rom\xE2n\u0103",["ro-RO"]],["Sloven\u010Dina",["sk-SK"]],["Suomi",["fi-FI"]],["Svenska",["sv-SE"]],["T\xFCrk\xE7e",["tr-TR"]],["\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",["bg-BG"]],["P\u0443\u0441\u0441\u043A\u0438\u0439",["ru-RU"]],["\u0421\u0440\u043F\u0441\u043A\u0438",["sr-RS"]],["\uD55C\uAD6D\uC5B4",["ko-KR"]],["\u4E2D\u6587",["cmn-Hans-CN","\u666E\u901A\u8BDD (\u4E2D\u56FD\u5927\u9646)"],["cmn-Hans-HK","\u666E\u901A\u8BDD (\u9999\u6E2F)"],["cmn-Hant-TW","\u4E2D\u6587 (\u53F0\u7063)"],["yue-Hant-HK","\u7CB5\u8A9E (\u9999\u6E2F)"]],["\u65E5\u672C\u8A9E",["ja-JP"]],["Lingua lat\u012Bna",["la"]]],Ad=[[" abre par\xEAnteses ","("],[" fecha par\xEAnteses ",")"],[" abre colchete ","["],[" fecha colchete ","]"],[" abre aspas ",'"'],[" fecha aspas ",'"'],[" espa\xE7o "," "],[" aspas ",'"'],[" travess\xE3o "," \u2013 "],[" tra\xE7o ","- "],[" ponto e v\xEDrgula ","; "],[" dois pontos ",": "],[" 2 pontos ",": "],[" ponto ",". "],[" v\xEDrgula ",", "]];function ti(e){for(let[r,n]of Ad)e.includes(r)&&(e=e.replace(r,n));let o=Array.from(e.trim())[0];return(o===","||o===";"||o===":"||o==="-"||o==="."?"":" ")+e.trim()}var Md=["nova linha","ponto final","novo par\xE1grafo"],sr=class{constructor(o,t,r,n,a){this._langs=o;this.amb=r;this.A=n;this.editor=a;this.iniciarServico(),t!==void 0&&this.setDialectByCulture(t)}_currentCulture={val:"pt-BR",langVal:19};_recognizing=!1;_recognition=null;_start_timestamp=0;isUnlockedService(){return"webkitSpeechRecognition"in this.amb.win||"SpeechRecognition"in this.amb.win}iniciarServico(){if(!this.isUnlockedService())return;let o=this.amb.win,t=o.webkitSpeechRecognition??o.SpeechRecognition;if(!t)return;let r=new t;r.continuous=!0,r.interimResults=!1,r.onstart=()=>this.onStart(),r.onerror=()=>this.onError(),r.onend=()=>this.onEnd(),r.onresult=n=>this.onResult(n),r.onspeechstart=()=>{},r.onspeechend=()=>this.updateIcons(),this._recognition=r}updateIcons(){let{doc:o,base:t}=this.amb,r=this._recognizing,n=r?`url('${t}icons/editor/webspeech-enable.gif')`:`url('${t}icons/editor/webspeech.png')`;for(let a of o.querySelectorAll(".cke_button__ditado_icon"))a.style.setProperty("background",n);for(let a of o.querySelectorAll(".getDitadoButton"))a.classList.add(r?"cke_button_on":"cke_button_off"),a.classList.remove(r?"cke_button_off":"cke_button_on")}onStart(){this._recognizing=!0,this.updateIcons()}onError(){this.updateIcons()}onEnd(){this._recognizing=!1,this.updateIcons()}ed(){return this.editor??=this.A.getInstance(),this.editor}onResult(o){let t=this.ed();if(typeof o.results>"u"){this._recognizing=!1,this._recognition&&(this._recognition.onend=null,this._recognition.stop()),this.updateIcons();return}if(t)for(let r=o.resultIndex;r<o.results.length;++r){let n=o.results[r];n?.isFinal&&this.inserirTranscricao(t,` ${n[0]?.transcript??""} `)}}escrever(o,t){this.A.insertText(o,t)}comando(o,t){if(this.A.somenteLeitura(o)){this.A.recusarEscrita();return}this.A.execCommand(o,t)}inserirTranscricao(o,t){let r=Md.filter(a=>t.includes(` ${a} `));if(r.length){let a=r[r.length-1],i=t.trim().split(a).filter(l=>l);if(!i.length){this.comando(o,"enter");return}i.forEach((l,s)=>{if(l.trim()==="")return;let c=s<i.length-1?".":"";this.escrever(o,ti(l)+c),c!==""&&this.comando(o,"enter")});return}let n=t.trim().toLocaleLowerCase();n==="desfazer"?this.comando(o,"undo"):n==="refazer"?this.comando(o,"redo"):this.escrever(o,ti(t))}toogleSpeech(){if(!this._recognition){this.amb.avisarIndisponivel();return}if(this._recognizing)this._recognition.stop();else{this._recognition.lang=this._currentCulture.val;try{this._recognition.start()}catch{}this._start_timestamp=Date.now()}}setDialectByCulture(o){for(let t=0;t<this._langs.length;t++){let r=this._langs[t];for(let n=1;n<r.length;n++){let a=r[n][0];if(a.toLowerCase()===o.toLowerCase())return this._currentCulture={val:a,langVal:t},this._currentCulture}}return this._currentCulture}setDialectByLanguage(o){let t=this._langs[o]?.[1]?.[0];t&&this.setDialectByCulture(t)}getLanguages(){return this._langs.map((o,t)=>[o[0],t])}getCultures(o=this._currentCulture.langVal){let t=this._langs[o];return t?t.slice(1).map(r=>[r[0]]):[]}nomeDaCultura(o,t){return this._langs[o]?.slice(1).find(a=>a[0]===t)?.[1]??""}},ri={id:"ditado",globais(e){let o=e.adaptador,t=e.win,r={win:e.win,doc:e.doc,base:e.base,avisarIndisponivel(){let l="Seu navegador n\xE3o suporta reconhecimento de voz (webkitSpeechRecognition).";typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Ditado indispon\xEDvel","exclamation-triangle",l):X(e.doc,l)}};function n(l){if(!l)return null;let s=l;if(s.ckWebSpeech===void 0||s.ckWebSpeech===null){s.ckWebSpeech=new sr(wd,"pt-BR",r,o,l);try{o.addContextMenu(l,()=>o.versao===5?[]:e.checkOpcao("ditado")?[{label:"Ditado",action:()=>s.ckWebSpeech?.toogleSpeech()}]:[])}catch{}try{let c=o.getBodyContainer(l);c&&!c.__seiProDitadoKey&&(c.__seiProDitadoKey=!0,c.addEventListener("keydown",d=>{let m=d;m.ctrlKey&&m.shiftKey&&(m.code==="Space"||m.key===" "||m.keyCode===32)&&(m.preventDefault(),s.ckWebSpeech?.toogleSpeech())}))}catch{}}return s.ckWebSpeech??null}function a(l){let s=l._currentCulture,c=g=>{for(;g.firstChild;)g.removeChild(g.firstChild)},d=f("select",{id:"wslanguages"},...l.getLanguages().map(([g,u])=>f("option",{value:String(u),selected:u===s.langVal},g))),m=f("select",{id:"wscultures"}),y=(g,u)=>{c(m);for(let[x]of l.getCultures(g)){let E=l.nomeDaCultura(g,x);m.append(f("option",{value:x,selected:x===u},E?`${x} \u2013 ${E}`:x))}};y(s.langVal,s.val),d.addEventListener("change",()=>{let g=Number.parseInt(d.value,10);Number.isNaN(g)||y(g,l.getCultures(g)[0]?.[0]??"")});let v=ee(e.doc,{titulo:"Configura\xE7\xF5es do Ditado",largura:460,conteudo:ne(le("duas",F("Idioma",{para:"wslanguages"},d),F("Cultura",{para:"wscultures"},m)),de("Atalho: ",f("strong",{},"Ctrl + Shift + Espa\xE7o")," liga/desliga o ditado."),de("Comandos de voz: \u201Cnova linha\u201D, \u201Cnovo par\xE1grafo\u201D e \u201Cponto final\u201D quebram a linha; \u201Cv\xEDrgula\u201D, \u201Cponto\u201D, \u201Cdois pontos\u201D, \u201Cponto e v\xEDrgula\u201D, \u201Cabre/fecha par\xEAnteses\u201D e \u201Cabre/fecha aspas\u201D inserem a pontua\xE7\xE3o; \u201Cdesfazer\u201D e \u201Crefazer\u201D voltam e refazem."),f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",id:"dialogDitadoOk",class:"spro-botao primario",onclick:()=>{let g=m.value;g&&l.setDialectByCulture(g),v.fechar()}},"OK")))})}function i(){}return{instanceDitadoPro(l){n(l||o.getInstance())},getBoxDitado(l){let s=[...e.doc.querySelectorAll(".getDitadoButton")],c=s.some(m=>m.classList.contains("cke_button_off"));for(let m of s)m.classList.add(c?"cke_button_on":"cke_button_off"),m.classList.remove(c?"cke_button_off":"cke_button_on");let d=o.getInstance(l);d&&n(d)?.toogleSpeech()},getBoxCtrDitado(l){if(typeof t.setParamEditor=="function")try{t.setParamEditor(l)}catch{}let s=o.getInstance(l);if(!s)return;let c=n(s);c&&a(c)},getDialogDitado(){e.checkOpcao("revisaotexto")&&void 0},initDitadoPro:i}}};var lr="spro_editor_folha",ni="seipro-folha-editor",Xo="data-spro-folha-editor";function Sd(e){return`html:root, html:root body, html:root body.cke_editable.cke_editable.cke_editable, html:root body[contenteditable] { background-color: ${e} !important; background-image: none !important; }
`}function Id(e){let o=`html[${Xo}]`,t=`[${Xo}]`,r=e?"#141619":"#f3f4f7",n=e?"#2a2d33":"#e3e6ee",a=e?"#202123":"#ffffff",i="rgba(20, 25, 50, .13)",l=`14px 0 24px -14px ${i}, -14px 0 24px -14px ${i}`,s=`0 14px 24px -14px ${i}`,c=`${o} .cke_contents[data-spro-folha]`;return`${o} #divEditores, ${o} .cke_inner, ${o} .cke { background-color: ${r} !important; }
${o} #divEditores { padding-bottom: 28px; }
${c} { max-width: 828px; margin: 0 auto; padding: 0 56px; background-color: ${a} !important; border: 0 solid ${n}; border-width: 0 1px; box-shadow: ${l}; clip-path: inset(0 -30px); }
${c}[data-spro-folha~="primeira"] { margin-top: 24px; padding-top: 40px; border-top-width: 1px; border-radius: 12px 12px 0 0; }
${c}[data-spro-folha~="ultima"] { padding-bottom: 40px; border-bottom-width: 1px; border-radius: 0 0 12px 12px; box-shadow: ${l}, ${s}; clip-path: inset(0 -30px -30px); }
${c}[data-spro-folha~="primeira"][data-spro-folha~="ultima"] { border-radius: 12px; }
@media (max-width: 1000px) { ${c} { padding-left: 20px; padding-right: 20px; } }
${o} .infra-editor__editor-completo { background-color: ${r} !important; }
${o} .infra-editor__editable-inner-container { box-sizing: border-box; width: min(940px, calc(100% - 24px)); margin: 28px auto; padding: 0; background-color: ${a} !important; border: 1px solid ${n}; border-radius: 12px; box-shadow: 0 1px 2px rgba(20, 25, 50, .08), 0 8px 28px rgba(20, 25, 50, .12); }
${o} .infra-editor__editable-inner-container > .ck-content { box-sizing: border-box; width: 100%; max-width: none; margin: 0 !important; padding: 12px 56px !important; background-color: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
${o} .infra-editor__editable-inner-container > .ck-content:first-child { padding-top: 40px !important; }
${o} .infra-editor__editable-inner-container > .ck-content:last-child { padding-bottom: 40px !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editor-completo { background-color: #141619 !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editable-inner-container { background-color: #202123 !important; border-color: #2a2d33; }
`}function ai(e,o){if(!e.head||(e.querySelector(`style[data-style="${ni}"]`)?.remove(),!o))return;let t=e.createElement("style");t.setAttribute("data-style",ni),t.textContent=o,e.head.append(t)}function ii(e,o,t="#ffffff"){if(!e?.style)return;let r=e.getAttribute("data-spro-folha-bg");if(o)r===null&&e.setAttribute("data-spro-folha-bg",`${e.style.getPropertyValue("background-color")}|${e.style.getPropertyPriority("background-color")}`),e.style.setProperty("background-color",t,"important");else if(r!==null){let[n,a]=r.split("|");e.removeAttribute("data-spro-folha-bg"),e.style.removeProperty("background-color"),n&&e.style.setProperty("background-color",n,a||"")}}var si={id:"folha-papel",globais(e){let o=e.doc,t=()=>!!e.win.localStorage?.getItem(lr),r=()=>!!e.win.localStorage?.getItem("darkModePro")||o.documentElement.getAttribute("data-spro-tema")==="escuro",n=!1;function a(s){for(let c of o.querySelectorAll("iframe.cke_wysiwyg_frame")){let d=c.contentDocument;if(!d?.head)continue;let m=r()?"#202123":"#ffffff";ai(d,s?Sd(m):null),ii(d.documentElement,s,m),ii(d.body,s,m)}}function i(s){let c=[...o.querySelectorAll(".cke_contents")];c.forEach((d,m)=>{if(!s){d.removeAttribute("data-spro-folha");return}let y=[m===0?"primeira":"",m===c.length-1?"ultima":""].filter(Boolean);d.setAttribute("data-spro-folha",y.join(" ")||"meio")})}function l(s){ai(o,s?Id(r()):null),a(s),i(s),s?o.documentElement.setAttribute(Xo,""):o.documentElement.removeAttribute(Xo);for(let c of o.querySelectorAll(".getPaperViewButtom"))c.classList.toggle("cke_button_on",s),c.classList.toggle("cke_button_off",!s),c.setAttribute("aria-pressed",s?"true":"false")}return{aplicarFolhaEditorPro:l,getPaperViewButtom(s){let c=!t();c?e.win.localStorage.setItem(lr,"1"):e.win.localStorage.removeItem(lr),l(c)},initFolhaEditorPro(){let s=e.win.CKEDITOR;if(typeof s?.on=="function"&&!n){n=!0;let c=d=>d.on("contentDom",()=>t()&&a(!0));for(let d of Object.values(s.instances??{}))c(d);s.on("instanceReady",d=>c(d.editor))}l(t())}}}};function Td(e){if(!e)return 16;let o=Number.parseFloat(e.ownerDocument.defaultView?.getComputedStyle?.(e)?.fontSize??"");return Number.isNaN(o)?16:o}var li={id:"font-size",globais:e=>({changeFontSize(o,t){let r=e.adaptador.getInstance(o);if(!r)return;let n=e.adaptador.getSelectedHtml(r);if(!n||n.trim()===""){X(e.doc,"Selecione um texto para alterar o tamanho da fonte");return}let a=Td(e.adaptador.getSelectionElement(r)),i=t==="up"?a+2:a-2;i>7&&i<70&&e.adaptador.withEdit(r,()=>{e.adaptador.versao===4?e.adaptador.applyStyle(r,{element:"span",attributes:{style:`font-size: ${i}px`}}):e.adaptador.insertHtml(r,`<span style="font-size: ${i}px">${n}</span>`)})}})};var et=/^(p|span|a|div|section|font|strong|b|em|i|u|s|strike|sub|sup|br|hr|img|style|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|ul|ol|li|dl|dt|dd|blockquote|pre|code|h1|h2|h3|h4|h5|h6)$/,Dd=[{name:et,attributes:!0},{name:et,classes:!0},{name:et,styles:!0}],Mo=e=>e.split("").join("[\\t\\n\\r]*"),cr=new RegExp(`^[\\s\\x00-\\x20]*(${Mo("javascript")}|${Mo("vbscript")}|${Mo("livescript")}|${Mo("data")}[\\t\\n\\r\\s]*:[\\t\\n\\r\\s]*${Mo("text/html")})`,"i"),Pd=[{name:/[\s\S]+/,attributes:[{key:/^on/i,value:!0}]},{name:/[\s\S]+/,attributes:[{key:/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,value:cr}]}];function uo(e,o){console.log("%c[SEIPro/GHS]","color:#3f51b5;font-weight:bold;",e,o===void 0?"":o)}function So(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}var Ld=e=>!!(e?.model&&e.editing&&e.conversion),Nd=e=>So(e,"EstiloEditing")?.estilos??{},ci=(e,o)=>Object.hasOwn(e,o);function pi(e,o){let t=So(e,"GeneralHtmlSupport");if(typeof t?.getGhsAttributeNameForElement=="function")try{return t.getGhsAttributeNameForElement(o)}catch{}return`html${o.charAt(0).toUpperCase()}${o.slice(1)}Attributes`}function _d(e,o){let t=e?.getAttribute?.(o)?.classes;return t?Array.isArray(t)?[...t]:Object.keys(t):[]}function Rd(e,o,t){if(!o?.is?.("element"))return;let r=t.mapper.toViewElement(o);if(!r)return;let n=Nd(e),a=o.getAttribute("estilo"),i=_d(o,pi(e,"p")),l=t.writer,s=[];try{s=Array.from(r.getClassNames())}catch{}for(let c of s)c!==a&&ci(n,c)&&l.removeClass(c,r);for(let c of i)ci(n,c)||l.addClass(c,r);a&&l.addClass(a,r)}function Od(e){if(e.__seiProGhsConversor)return;e.__seiProGhsConversor=!0;let o=["attribute:estilo:paragraph",`attribute:${pi(e,"p")}:paragraph`];e.conversion.for("downcast").add(t=>{for(let r of o)t.on(r,(n,a,i)=>{try{Rd(e,a.item,i)}catch{}},{priority:"lowest"})})}function zd(e){try{return Array.from(e.model.markers).some(o=>/coment/i.test(o.name))}catch{return!1}}function mi(e){try{return e.model.document.selection.getFirstPosition()?.root?.rootName??null}catch{return null}}function $d(e,o){try{let t=o?e.ui.getEditableElement(o):null;return!!t&&!t.classList.contains("ck-read-only")&&!t.classList.contains("infra-editor__readonly")}catch{return!1}}function qd(e){try{return e.model.document.getRootNames().find(t=>{let r=e.ui.getEditableElement(t);return!!r&&(r.classList.contains("infra-editor__secao-principal")||r.getAttribute("aria-label")==="Corpo do Texto")})??null}catch{return null}}function jd(e,o){try{let t=$d(e,o)?o:qd(e);if(!t||mi(e)===t)return;let r=e.model.document.getRoot(t);r&&e.model.change(n=>n.setSelection(n.createPositionAt(r,0)))}catch{}}function di(e,o){let t=So(o,"Salvar"),r=t?!!t.isDirty:!1;try{e()}finally{if(t&&!r)try{t.resetDirty()}catch{}}}function Bd(e){try{return e.model.document.history.getOperations().some(o=>o.batch?.isUndoable)}catch{return!0}}function Hd(e,o){let t=e.getFullData({seiProInterno:!0}),r=o.INFRA_EDITOR_CONFIG?.initialData;return!r||typeof r!="object"||Bd(e)?t:Object.fromEntries(Object.keys(t).map(n=>[n,typeof r[n]=="string"?r[n]:t[n]]))}function Qd(e,o,t){try{let r=t??e.adaptador.getSelectionParagraph(o);if(!r)return null;if(typeof r.is=="function"&&r.is("element"))return r;let n=r.jquery?r.get(0):r;if(n?.nodeType!==1)return null;let a=o.editing.view.domConverter.mapDomToView(n);return a?o.editing.mapper.toModelElement(a):null}catch{return null}}function Fd(e,o){try{return e.editing.mapper.toViewElement(o)?.name??null}catch{return null}}function ui(e){let o=a=>a??e.adaptador.getInstance();function t(a){let i=o(a);if(!Ld(i))return!1;if(i.__seiProGhsLiberado)return!0;let l=So(i,"DataFilter");if(!l)return uo("DataFilter (GHS) ausente neste editor; nada a liberar"),!1;try{l.allowElement({name:et,attributes:!0,classes:!0,styles:!0});for(let s of Dd)l.allowAttributes(s);if(typeof l.disallowAttributes=="function")for(let s of Pd)l.disallowAttributes(s)}catch(s){return uo("falha ao liberar o GHS",s),!1}return i.__seiProGhsLiberado=!0,Od(i),!0}function r(a){let i=o(a);if(!t(i)||typeof i.getFullData!="function")return!1;let l=!0,s=mi(i);return di(()=>{try{i.data.set(Hd(i,e.win)),jd(i,s)}catch(c){uo("falha ao reprocessar o conteudo",c),l=!1}},i),l}function n(a,i,l){let s=o(a);if(!t(s))return!1;let c=So(s,"GeneralHtmlSupport"),d=Qd(e,s,i),m=d?Fd(s,d):null;if(!c||!d||!m)return!1;try{return l(c,m,d),!0}catch(y){return uo("falha ao aplicar no model",y),!1}}return{liberar:t,aplicarRegras:r,semSujar:(a,i)=>di(a,o(i)),estaLiberado:a=>!!o(a)?.__seiProGhsLiberado,addClasse:(a,i,l)=>n(l,a,(s,c,d)=>s.addModelHtmlClass(c,i,d)),removeClasse:(a,i,l)=>n(l,a,(s,c,d)=>s.removeModelHtmlClass(c,i,d)),setEstilos:(a,i,l)=>n(l,a,(s,c,d)=>s.setModelHtmlStyles(c,i,d)),setAtributos:(a,i,l)=>n(l,a,(s,c,d)=>s.setModelHtmlAttributes(c,i,d))}}var gi={id:"ghs-unlock",globais:e=>({SeiProGhs:ui(e)}),iniciar(e){if(e.adaptador.versao!==5)return;let o=ui(e),t=e.adaptador.getInstance();if(!(!t||!o.liberar(t))){if(e.win.SEIPRO_GHS_AUTO===!1||zd(t)){uo("regras liberadas (ativacao no pr\xF3ximo data.set)");return}o.aplicarRegras(t)&&uo("classes, estilos e atributos liberados no editor")}}};function fi(e,o=0,t=1.8){let r=e.map(([n,a])=>{let i=n==="circle"||n==="rect"||n==="path"&&/z/i.test(String(a.d??"")),l=o>0&&i&&!a.fill?` fill="#000" fill-opacity="${o}"`:"",s=Object.entries(a).map(([c,d])=>c==="fill"&&d==="currentColor"?'fill="#000"':c==="stroke"&&d==="none"?'stroke="none"':`${c}="${d}"`).join(" ");return`<${n} ${s}${l}/>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`}var bi=e=>`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`;var oo=24,Ud=20;function hi(e){let o=e.prefixo?`${e.prefixo} `:"",t=l=>bi(fi(l,e.preenchido??0,e.traco)),r=(oo-Ud)/-2,n=`width: ${oo}px !important;
  height: ${oo}px !important;
  margin: ${r}px !important;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: ${oo}px ${oo}px;
  mask-size: ${oo}px ${oo}px;`,a=`${o}.ck.ck-toolbar button.cke_buttonPro > i`,i=[`${a} {
  display: inline-block !important;
  ${n}
  font-size: 0 !important;
  line-height: 0;
  background-color: ${e.cor};
}`,`${a}::before {
  content: "" !important;
}`,`${o}.ck.ck-toolbar button.cke_buttonPro:is(.ck-on, .cke_button_on, [aria-pressed="true"]) > i {
  background-color: ${e.corLigado};
}`];for(let[l,s]of Object.entries(Gd)){let c=t(s);i.push(`${o}.ck.ck-toolbar button.cke_buttonPro.${l} > i {
  -webkit-mask-image: ${c};
  mask-image: ${c};
}`)}if(e.nativos)for(let l of Vd){let s=t(l.formas),c=l.seletor.split(",").map(d=>`${o}.ck.ck-toolbar ${d.trim()} > svg.ck-icon:not(.ck-dropdown__arrow)`);i.push(`${c.join(`,
`)} {
  ${n}
  background-color: currentColor;
  -webkit-mask-image: ${s};
  mask-image: ${s};
}`),i.push(`${c.map(d=>`${d} > *`).join(`,
`)} {
  display: none;
}`)}return i.join(`
`)}var Gd={getCopyStyleButtom:[["rect",{x:"4",y:"4",width:"14",height:"5.5",rx:"1.5"}],["path",{d:"M18 6.8h1.5a1 1 0 0 1 1 1V11a1.5 1.5 0 0 1-1.5 1.5H11v3"}],["rect",{x:"9.5",y:"15.5",width:"3",height:"5",rx:"1"}]],getAlignButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignLeftButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignCenterButtom:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],getAlignRightButtom:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],getAlignJustifyButtom:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]],getCapLetterButtom:[["path",{d:"M3.5 16 7.2 6.5 10.9 16M4.7 13.2h5"}],["path",{d:"M3.5 19h7.4"}],["circle",{cx:"17",cy:"13.5",r:"2.8"}],["path",{d:"M19.8 10.7v5.6"}]],getFontSizeUpButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 14V6.5M14.5 9.5 17.5 6.5l3 3"}]],getFontSizeDownButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 6.5V14M14.5 11l3 3 3-3"}]],getQuickTableButtom:[["rect",{x:"3.5",y:"4.5",width:"12.5",height:"12.5",rx:"2"}],["path",{d:"M3.5 10.5h12.5M9.75 4.5v12.5"}],["path",{d:"M18.5 14.5v6M15.5 17.5h6"}]],getTablestylesButtom:[["path",{d:"M4 6.5A2 2 0 0 1 6 4.5h10a2 2 0 0 1 2 2V11H4z",fill:"#000","fill-opacity":"0.22"}],["path",{d:"M4 11v6.5a2 2 0 0 0 2 2h4.5M10.5 11v8.5M4 15h6.5"}],["path",{d:"m14.5 19.5 5.5-5.5-2-2-5.5 5.5-.5 2.5z"}]],getBatchImgQualityButtom:[["rect",{x:"3.5",y:"5",width:"13.5",height:"11",rx:"2"}],["circle",{cx:"7.5",cy:"9",r:"1",fill:"#000",stroke:"none"}],["path",{d:"m4.5 14.5 3.5-3.2 2.5 2.2 2-1.8 3.5 2.8"}],["path",{d:"M19.5 13v7M17 17.5l2.5 2.5 2.5-2.5"}]],getInsertCheckboxButtom:[["rect",{x:"4.5",y:"4.5",width:"15",height:"15",rx:"2.5"}],["path",{d:"m8.5 12.2 2.4 2.4 4.8-5.2"}]],pageImageBackgroundButtom:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14.5h10V20H7z"}]],getMinutaWatermarkButton:[["path",{d:"M12 3.2C12 3.2 5.8 10.1 5.8 14.5a6.2 6.2 0 0 0 12.4 0C18.2 10.1 12 3.2 12 3.2z"}],["path",{d:"M9.4 14.8a2.7 2.7 0 0 0 2.6 2.6"}]],getPlataformAIButtom:[["path",{d:"M12 3.5 13.8 9.2 19.5 11 13.8 12.8 12 18.5 10.2 12.8 4.5 11 10.2 9.2z"}],["path",{d:"M18.5 4.5v2.5M17.25 5.75h2.5"}]],importDocButtom:[["path",{d:"M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"}],["path",{d:"M14 4v5h5"}],["path",{d:"M12 16v-5m-2.5 2.5L12 11l2.5 2.5"}]],getLinkLegisButtom:[["path",{d:"M12 4v16M6 20h12M5 8h14"}],["path",{d:"m7 8-2.5 5.5a2.8 2.8 0 0 0 5 0zM17 8l-2.5 5.5a2.8 2.8 0 0 0 5 0z"}]],getCitacaoDocumentoButtom:[["path",{d:"M6 4h7.5L18 8.5V19a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5.5A1.5 1.5 0 0 1 6 4z"}],["path",{d:"M13.5 4v4.5H18"}],["path",{d:"M8 14.5h5.5M11.5 12l2.5 2.5-2.5 2.5"}]],getNotaRodapeButtom:[["path",{d:"M5 5.5h14M5 9.5h10M4 14h16"}],["path",{d:"M5.5 19.5v-3.5l-1 .8"}],["path",{d:"M9 18h10"}]],getRefInternaButtom:[["path",{d:"M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"}],["path",{d:"M9.5 9.5h5"}]],getSumarioButtom:[["circle",{cx:"5",cy:"6.5",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 6.5h11"}],["circle",{cx:"7.5",cy:"11.5",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 11.5h8.5"}],["circle",{cx:"7.5",cy:"16",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 16h8.5"}],["circle",{cx:"5",cy:"20",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 20h7"}]],getDadosProcessoButtom:[["path",{d:"M3.5 7.5A1.5 1.5 0 0 1 5 6h4.2l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z"}],["path",{d:"M7.5 12.5h9M7.5 15.8h6"}]],getTinyUrlButtom:[["path",{d:"M9.5 14.5 14.5 9.5"}],["path",{d:"M10.5 7.5 12.6 5.4a3.3 3.3 0 1 1 4.7 4.7L15.2 12.2"}],["path",{d:"m13.5 16.5-2.1 2.1a3.3 3.3 0 1 1-4.7-4.7l2.1-2.1"}]],getQrCodeButtom:[["rect",{x:"4.5",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"14",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"4.5",y:"14",width:"5.5",height:"5.5",rx:"1"}],["path",{d:"M14 14h2v2h-2zM18 14h1.5M14 18.5h5.5M18 16.5v2"}]],getPageBreakButtom:[["path",{d:"M6 8.5V4.5h12v4M6 15.5v4h12v-4"}],["path",{d:"M3.5 12h3.5M10.25 12h3.5M17 12h3.5"}]],getSessionBreakButtom:[["path",{d:"M6 7.5V4.5h12v3M6 16.5v3h12v-3"}],["path",{d:"M4 10.7h16M4 13.3h16"}]],getLatexButtom:[["path",{d:"M17.5 6H7l5.5 6L7 18h10.5"}]],getProcessoPublicoButton:[["circle",{cx:"12",cy:"12",r:"8"}],["path",{d:"M4.5 9.5h15M4.5 14.5h15M12 4a11 11 0 0 1 0 16M12 4a11 11 0 0 0 0 16"}]],getLinkSeiLoteButtom:[["path",{d:"m14.5 4.5 5 5-9.5 9.5H5v-5z"}],["path",{d:"m12 7 5 5"}],["path",{d:"M5 4.5v3M3.5 6h3"}]],getMarkSigiloButton:[["rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2"}],["path",{d:"M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"}],["circle",{cx:"12",cy:"15.2",r:"1",fill:"#000",stroke:"none"}]],getBoxSigiloButton:[["path",{d:"M12 3.5 5 6.5v5.5c0 4.5 3 7.5 7 8.8 4-1.3 7-4.3 7-8.8V6.5z"}],["path",{d:"m9.5 12.2 1.8 1.8 3.5-3.8"}]],getReviewButton:[["path",{d:"M11 4.5H6.5A1.5 1.5 0 0 0 5 6v12.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"}],["path",{d:"M17.5 4.5a2 2 0 0 1 2.8 2.8l-7.5 7.5-3.3.8.8-3.3z"}]],getCtrReviewButton:[["path",{d:"M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5 19.5z"}],["path",{d:"m9 10.5 2 2 4-4"}]],getDitadoButton:[["rect",{x:"9",y:"4",width:"6",height:"10",rx:"3"}],["path",{d:"M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6"}]],getCtrDitadoButton:[["path",{d:"M4.5 7.5h15M4.5 12h15M4.5 16.5h15"}],["circle",{cx:"9",cy:"7.5",r:"2",fill:"#000"}],["circle",{cx:"15",cy:"12",r:"2",fill:"#000"}],["circle",{cx:"10.5",cy:"16.5",r:"2",fill:"#000"}]],getLegisButtom:[["path",{d:"M5 6.5h14M9 6.5V19M15 6.5V17a2 2 0 0 0 2 2h1"}]],helpLegisButtom:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M9.8 9.2a2.4 2.4 0 0 1 4.4 1.2c0 1.4-2.2 1.8-2.2 3.1"}],["circle",{cx:"12",cy:"16.7",r:"0.9",fill:"#000",stroke:"none"}]],getNewStyleButton:[["path",{d:"M12 4a8 8 0 1 0 0 16h1.2a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.4A2.5 2.5 0 0 0 20 10.8 7.5 7.5 0 0 0 12 4z"}],["circle",{cx:"8.5",cy:"10",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"11.5",cy:"7.8",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"15",cy:"9.5",r:"1",fill:"#000",stroke:"none"}]],getPaperViewButtom:[["rect",{x:"4.5",y:"3.5",width:"12",height:"15",rx:"1.5"}],["path",{d:"M7.5 8h6M7.5 11h6M7.5 14h3.5"}],["path",{d:"M19.5 6.5v12a2 2 0 0 1-2 2h-10"}]]},Vd=[{seletor:'button[data-cke-tooltip-text*="Cor da fonte" i], button[data-cke-tooltip-text*="Cor do texto" i], button[data-cke-tooltip-text*="Cor de fonte" i], button[aria-label*="Cor da fonte" i], button[aria-label*="Cor do texto" i], button[data-cke-tooltip-text*="Font Color" i]',formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2","stroke-width":"2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Cor de fundo" i], button[data-cke-tooltip-text*="Cor do fundo" i], button[data-cke-tooltip-text*="plano de fundo" i], button[data-cke-tooltip-text*="Realce" i], button[aria-label*="Cor de fundo" i], button[aria-label*="plano de fundo" i], button[data-cke-tooltip-text*="Font Background" i]',formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Salvar" i], button[aria-label*="Salvar" i]',formas:[["path",{d:"M5 5.5A1.5 1.5 0 0 1 6.5 4h9.4a1.5 1.5 0 0 1 1.06.44l1.6 1.6A1.5 1.5 0 0 1 19 7.1V18.5A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5z"}],["path",{d:"M8 4v4.5h6.5V4"}],["rect",{x:"8",y:"13.5",width:"8",height:"6.5",rx:"0.6"}]]}];var vi="seipro-icones-editor";function Wd(){return hi({cor:"var(--ck-color-text, #333)",corLigado:"var(--ck-color-button-on-color, var(--ck-color-text, #333))"})}var xi={id:"icones-pro",globais(){return{}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.doc;if(!o.head||o.querySelector(`style[data-style="${vi}"]`))return;let t=o.createElement("style");t.setAttribute("data-style",vi),t.textContent=Wd(),o.head.append(t)}};var yi="\u{1F5A8}\uFE0F * CONFIGURA\xC7\xD5ES DE IMPRESS\xC3O",Yd="Configura\xE7\xF5es de impress\xE3o (r\xF3tulo recuperado pelo SEI Pro)",ki='style[data-style="seipro-imagebg-print"]',Ei="dialogPageImageBackground",Ii=[["landscape","Paisagem"],["portrait","Retrato"]],Ti=[["A5","A5"],["A4","A4"],["A3","A3"],["tabloid","Tabloid"],["letter","Letter"],["legal","Legal"]],Di=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],Pi=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],Li=["Helvetica","Arial","Arial Black","Calibri","Verdana","Tahoma","Trebuchet MS","Impact","Gill Sans","Times New Roman","Georgia","Palatino","Baskerville","Andal\xE9 Mono","Courier","Lucida","Monaco","Bradley Hand","Brush Script MT","Luminari","Comic Sans MS"],Ni=[["top center","Topo Centralizada \u2238"],["top right","Top Direito \u25F3"],["top left","Top Esquerdo \u25F0"],["bottom center","Inferior Centralizado \u2A66"],["bottom right","Inferior Direito \u25F2"],["bottom left","Inferior Esquerdo \u25F1"],["center center","Meio Direito \u27E5"],["center left","Meio Esquerdo \u27E4"]],_i=[["cover","Capa (cover)"],["contain","Contida (contain)"]],Ri=[["no-repeat","Sem repeti\xE7\xE3o"],["repeat-x","Repeti\xE7\xE3o horizontal"],["repeat-y","Repeti\xE7\xE3o vertical"],["repeat","Repeti\xE7\xE3o vertical e horizontal"],["round","Comprimida ou estivada"],["space","Repeti\xE7\xE3o em corte"]],Oi=[["background","Imagem de fundo"],["page_cover","Imagem como capa de livro"]],Ae={primeirapg:!1,cabecalho:"",rodape:"",visivel:!0,reducao:!0,layout:"portrait",papel:"A4",margem:"0cm",padding:"3cm 2cm 3cm 2cm",escala:"100",fonte:"Calibri",posicao:"top center",disposicao:"contain",utilizacao:"background",repeticao:"no-repeat"},Ci={A5:[148,210],A4:[210,297],A3:[297,420],tabloid:[279,432],letter:[215.9,279.4],legal:[216,356]},Kd={"A4 landscape":"21cm","A4 portrait":"29.7cm","letter landscape":"21.59cm","letter portrait":"27.94cm","legal landscape":"21.6cm","legal portrait":"35.6cm","tabloid landscape":"27.9cm","tabloid portrait":"43.2cm","A5 landscape":"14.8cm","A5 portrait":"21cm","A3 landscape":"29.7cm","A3 portrait":"42cm"},Zd=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut mi lacus. Nulla et metus finibus, pretium enim at, ultrices dui. Aliquam ut mauris convallis, eleifend orci quis, pulvinar augue. Aenean ultrices malesuada ante, non tempor sem placerat in. Nunc ultrices odio ut lorem gravida volutpat. Praesent sed arcu sollicitudin, molestie urna eget, consectetur nulla. Ut sed orci mollis, consequat tortor sed, congue leo.","Donec ac auctor libero, eu rutrum libero. Nunc sollicitudin felis tempor, convallis augue vitae, tincidunt elit. In quis volutpat erat. Phasellus feugiat purus porta libero vehicula sodales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Interdum et malesuada fames ac ante ipsum primis in faucibus.","Sed convallis ante leo, eu rhoncus nisi dignissim a. Nullam convallis magna sed magna consectetur, nec gravida velit suscipit. Donec sit amet mi ut massa dapibus imperdiet nec quis eros. Vestibulum fringilla mattis metus at lobortis."],Ke=e=>e.map(o=>o[0]),Fe=(e,o,t)=>typeof e=="string"&&o.includes(e)?e:t;function zi(e){let o=Number(String(e??"").trim());return Number.isFinite(o)&&o>0&&o<=1e3?String(o):Ae.escala}function ur(e){let o=Ae,t=(n,a)=>typeof n=="boolean"?n:a,r=n=>typeof n=="string"?n:typeof n=="number"?String(n):"";return{primeirapg:t(e.primeirapg,o.primeirapg),cabecalho:r(e.cabecalho),rodape:r(e.rodape),visivel:t(e.visivel,o.visivel),reducao:t(e.reducao,o.reducao),layout:Fe(e.layout,Ke(Ii),o.layout),papel:Fe(e.papel,Ke(Ti),o.papel),margem:Fe(e.margem,Ke(Di),o.margem),padding:Fe(e.padding,Ke(Pi),o.padding),escala:zi(e.escala),fonte:Fe(e.fonte,Li,o.fonte),posicao:Fe(e.posicao,Ke(Ni),o.posicao),disposicao:Fe(e.disposicao,Ke(_i),o.disposicao),utilizacao:Fe(e.utilizacao,Ke(Oi),o.utilizacao),repeticao:Fe(e.repeticao,Ke(Ri),o.repeticao)}}function wi(e,o){let[t,r]=Ci[e]??Ci.A4;return o==="landscape"?[r,t]:[t,r]}function Ai(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").replace(/</g,"\\3c ")}function dr(e){return/^(data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*[;,][^"'()<>\s\\]*|https?:\/\/[^"'()<>\s\\]+)$/i.test(e)}function Jd(e,o){let t=o.cabecalho===""?"":`body:before { display: block; position: fixed; text-align: center; content: "${Ai(o.cabecalho)}"; top: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,r=o.rodape===""?"":`body:after { display: block; position: fixed; text-align: center; content: "${Ai(o.rodape)}"; bottom: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,n="";if(o.utilizacao==="page_cover"){let a=Kd[`${o.papel} ${o.layout}`];a&&(n=`padding-top: ${a} !important;`)}return`.imgBgAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; } html.dark-mode .imgBgAncora, html.dark-mode .imgBgAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; } body.cke_editable .imgBgAncora:after { content: " [delete isto para remover]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; } @media print {   @page${o.primeirapg?":first":""} { size: ${o.papel} ${o.layout}; margin: ${o.margem}; }`+(o.visivel?"":" }")+`   body p, body p * { font-size: ${o.escala}% !important; font-family: ${o.fonte} !important; }   .imgBgAncora { display: none; }   body { padding: ${o.padding}; ${n} background-position: ${o.posicao}; background-size: ${o.disposicao}; background-repeat: ${o.repeticao}; background-image: url("${e}"); }   ${t}   ${r}`+(o.visivel?" }":"")}function Xd(e){let o=[`Layout: ${e.layout==="portrait"?"Retrato":"Paisagem"}`,`Tamanho do Papel: ${e.papel}`,`Escala (%): ${e.escala}`,`Margens Externas: ${e.margem}`,`Margens Internas: ${e.padding}`,`Fonte: ${e.fonte}`,`Posi\xE7\xE3o da Imagem: ${e.posicao}`,`Disposi\xE7\xE3o da Imagem: ${e.disposicao}`,`Repeti\xE7\xE3o da Imagem: ${e.repeticao}`,`Utiliza\xE7\xE3o da Imagem: ${e.utilizacao==="page_cover"?"Imagem como capa de livro":"Imagem de fundo"}`];return e.cabecalho&&o.push(`Texto do Cabe\xE7alho: ${e.cabecalho}`),e.rodape&&o.push(`Texto do Rodap\xE9: ${e.rodape}`),o.push(`Vis\xEDvel apenas ao imprimir: ${e.visivel?"Sim":"N\xE3o"}`),o.push(`Aplicar apenas na primeira p\xE1gina: ${e.primeirapg?"Sim":"N\xE3o"}`),o.push(`Reduzir qualidade da imagem: ${e.reducao?"Sim":"N\xE3o"}`),o.join(`
`)}function Mi(e){let o=r=>e.getAttribute(`data-${r}`)??void 0,t=r=>{let n=o(r);return n===void 0?void 0:n==="true"};return ur({primeirapg:t("primeirapg"),cabecalho:o("cabecalho"),rodape:o("rodape"),visivel:t("visivel"),reducao:t("reducao"),layout:o("layout"),papel:o("papel"),margem:o("margem"),padding:o("padding"),escala:o("escala"),fonte:o("fonte"),posicao:o("posicao"),disposicao:o("disposicao"),utilizacao:o("utilizacao"),repeticao:o("repeticao")})}function Si(e){if(!e?.querySelector||e.querySelector(".imgBgAncora")||!e.querySelector("style"))return!1;let o=e.cloneNode(!0);for(let t of Array.from(o.querySelectorAll("style")))t.remove();return(o.textContent??"").replace(/[\s\u00a0]/g,"")===""}var pr={id:"image-background",globais(e){let o=e.adaptador,t=e.win,r=A=>X(e.doc,A),n=null,a=A=>A??e.doc.querySelector(`#${Ei}`)??e.doc,i=(A,p)=>A.querySelector(`#${p}`),l=(A,p)=>i(A,p)?.value??"",s=(A,p,h)=>{let b=i(A,p);b&&(b.value=h)},c=(A,p)=>{let h=i(A,p);return!!h&&(typeof h.checked=="boolean"?h.checked:h.hasAttribute("checked"))},d=(A,p,h)=>{let b=i(A,p);b&&(b.checked=h,h?b.setAttribute("checked",""):b.removeAttribute("checked"))};function m(A,p,h){return f("select",{id:A,class:A},...p.map(([b,M])=>f("option",{value:b,selected:b===h},M)))}function y(){let[A,p]=wi(Ae.papel,Ae.layout),h=[];return Zd.forEach((b,M)=>{M>0&&h.push(f("br")),h.push(b)}),f("div",{class:"spro-pagina-previa"},f("div",{class:"spro-previa papel"},f("div",{id:"boxBgPreview",style:`text-align:left;width:${A}px;height:${p}px;margin:18px auto;background:#fff;border:1px solid rgb(204,204,204);border-radius:5px;box-shadow:rgb(219,219,219) 0px 6px 5px -5px;overflow:hidden;font-size:100%;`},f("div",{id:"imgBgPreview",style:"padding:30px 20px;"},f("p",{style:"font-family:Calibri;color:rgb(119,119,119);font-size:100%;white-space:pre-line;"},...h)))))}function v(A){let p=i(A,"boxBgPreview"),h=i(A,"imgBgPreview");if(!p||!h)return;let[b,M]=wi(l(A,"tipoPapel"),l(A,"tipoLayout"));p.style.setProperty("width",`${b}px`),p.style.setProperty("height",`${M}px`);let T=p.querySelector("p");T&&(T.style.setProperty("font-size",`${zi(l(A,"tipoEscala"))}%`),T.style.setProperty("font-family",l(A,"tipoFonte")),T.style.setProperty("visibility",l(A,"tipoUtilizacao")==="page_cover"?"hidden":"visible")),h.style.setProperty("background-position",l(A,"tipoPosicao")),h.style.setProperty("background-size",l(A,"tipoDisposicao")),h.style.setProperty("background-repeat",l(A,"tipoRepeticao"));let I=D=>D==="3cm 2cm 3cm 2cm"?"30px 20px":D==="1cm 1cm 1cm 1cm"?"10px":"0";h.style.setProperty("padding",I(l(A,"tipoPadding"))),h.style.setProperty("margin",I(l(A,"tipoMargem")))}function g(A,p){let h=a(A),b=i(h,"imgBgPreview");C(h,p,!1,M=>{b&&dr(M)&&b.style.setProperty("background-image",`url("${M}")`)})}function u(A,p){try{if(p){let b=p.querySelector("style");if(b||(b=p.closest("p")?.querySelector("style")??null),b)return b.textContent??""}let h=o.findInBody(A,ki)[0];if(h)return h.textContent??""}catch{}return""}function x(A){return o.findInBody(A,".imgBgAncora")[0]}function E(A,p){let h=p??n??o.getInstance(),b=a(A),M=i(b,"imgBgPreview");if(!h)return M?.style.setProperty("background-image","none"),!1;let T=x(h),I=T?Mi(T):null,D=u(h,T).match(/\((.*?)\)/),P=D?.[1]?D[1].replace(/('|")/g,""):"";return P&&dr(P)?(M?.style.setProperty("background-image",`url("${P}")`),I&&(M?.style.setProperty("background-position",I.posicao),M?.style.setProperty("background-size",I.disposicao),M?.style.setProperty("background-repeat",I.repeticao)),P):(M?.style.setProperty("background-image","none"),!1)}function k(A,p){let h=p??n??o.getInstance(),b=a(A),M=h?x(h):void 0,T=M?Mi(M):Ae,I=i(b,"fileInputImportImage");I&&(I.value=""),s(b,"tipoLayout",T.layout),s(b,"tipoPapel",T.papel),s(b,"tipoEscala",T.escala),s(b,"tipoMargem",T.margem),s(b,"tipoPadding",T.padding),s(b,"tipoFonte",T.fonte),s(b,"tipoPosicao",T.posicao),s(b,"tipoDisposicao",T.disposicao),s(b,"textoCabecalho",T.cabecalho),s(b,"textoRodape",T.rodape),d(b,"visibleOnPrint",T.visivel),d(b,"onlyFirst",T.primeirapg),d(b,"reduceQualityImg",T.reducao),s(b,"tipoRepeticao",T.repeticao),s(b,"tipoUtilizacao",T.utilizacao),v(b),h&&E(b,h),g(b,h)}function w(A){return ur({primeirapg:c(A,"onlyFirst"),cabecalho:l(A,"textoCabecalho"),rodape:l(A,"textoRodape"),visivel:c(A,"visibleOnPrint"),reducao:c(A,"reduceQualityImg"),layout:l(A,"tipoLayout"),papel:l(A,"tipoPapel"),margem:l(A,"tipoMargem"),padding:l(A,"tipoPadding"),escala:l(A,"tipoEscala"),fonte:l(A,"tipoFonte"),posicao:l(A,"tipoPosicao"),disposicao:l(A,"tipoDisposicao"),utilizacao:l(A,"tipoUtilizacao"),repeticao:l(A,"tipoRepeticao")})}function C(A,p,h=!1,b){let M=p??n??o.getInstance(),T=a(A),I=M?E(T,M):!1,D=i(T,"fileInputImportImage")?.files?.[0],P=w(T);return D?D.type&&!/^image\//i.test(D.type)?(r("Escolha um arquivo de imagem."),!1):(S(D,P,b||void 0),!0):h&&I?(z(I,P,M),!0):!h&&I&&typeof b=="function"?(b(I,P),!0):!1}function S(A,p,h){let b=new t.FileReader;b.onload=()=>{let M=String(b.result??"");if(!/^data:image\//i.test(M)){r("Escolha um arquivo de imagem.");return}let T=Qe(e.win);if(T>0&&p.reducao){let I=e.doc.createElement("img");I.className="img-base64",I.onload=()=>{try{(e.comprimirImagem??Ye)(I,I,T*.01)}catch{}let D=0,P=()=>{D+=1;let L=I.getAttribute("src")??M;L!==M||D>=50?h?.(L,p):setTimeout(P,60)};setTimeout(P,60)},I.src=M}else setTimeout(()=>h?.(M,p),10)},b.onerror=()=>r("N\xE3o foi poss\xEDvel ler a imagem."),b.readAsDataURL(A)}function _(A){let p=e.win.DOMParser??globalThis.DOMParser;return new p().parseFromString(`<!doctype html><html><body>${A}</body></html>`,"text/html")}function q(A,p,h){let b=A.createElement("p");b.setAttribute("class","Tabela_Texto_Alinhado_Esquerda");let M=A.createElement("span");M.setAttribute("class","imgBgAncora"),M.setAttribute("title",Xd(h));let T=[["cabecalho",h.cabecalho],["rodape",h.rodape],["primeirapg",String(h.primeirapg)],["visivel",String(h.visivel)],["reducao",String(h.reducao)],["layout",h.layout],["papel",h.papel],["margem",h.margem],["padding",h.padding],["escala",h.escala],["fonte",h.fonte],["posicao",h.posicao],["disposicao",h.disposicao],["utilizacao",h.utilizacao],["repeticao",h.repeticao]];for(let[D,P]of T)M.setAttribute(`data-${D}`,P);M.append(A.createTextNode(yi));let I=A.createElement("style");return I.setAttribute("data-style","seipro-imagebg-print"),I.setAttribute("type","text/css"),I.append(A.createTextNode(Jd(p,h))),b.append(M,I),b}function $(A){let p=x(A);if(!p)return;let h=[0,1,0,1];p.style.setProperty("transition","opacity .1s"),h.forEach((b,M)=>{setTimeout(()=>{p.style.setProperty("opacity",String(b)),M===h.length-1&&(p.style.removeProperty("opacity"),p.style.removeProperty("transition"))},M*100)});try{p.scrollIntoView?.()}catch{}}function z(A,p,h){let b=h??n??o.getInstance();if(!b)return;if(!dr(A)){r("Imagem de fundo inv\xE1lida: use uma imagem do computador (PNG, JPG ou SVG).");return}if(o.somenteLeitura(b)){o.recusarEscrita();return}let M=ur(p);o.focus(b),o.saveSnapshot(b),o.transformBodyHtml(b,T=>{let I=_(T),D=I.body,P=D.querySelector(".imgBgAncora");P&&(P.closest("p")??P).remove();for(let L of Array.from(D.querySelectorAll(ki)))(L.closest("p")??L).remove();return D.prepend(q(I,A,M)),D.innerHTML}),o.saveSnapshot(b),t.enableButtonSavePro?.(),setTimeout(()=>$(b),0)}function j(A){return o.findInBody(A,"style").some(p=>Si(p.closest("p")))}function V(A){let p=A??o.getInstance();if(!p||!j(p))return!1;let h=()=>{o.transformBodyHtml(p,b=>{let M=_(b);for(let T of Array.from(M.body.querySelectorAll("p > style"))){let I=T.parentElement;if(!I||!Si(I))continue;let D=M.createElement("span");D.setAttribute("class","imgBgAncora"),D.setAttribute("title",Yd),D.append(M.createTextNode(yi)),I.prepend(D)}return M.body.innerHTML})};return t.SeiProGhs?.semSujar?t.SeiProGhs.semSujar(h,p):h(),!0}function G(A){let p=A??n??o.getInstance();if(!p)return;n=p;let h=f("input",{type:"file",id:"fileInputImportImage",accept:"image/*"}),b=f("input",{type:"number",step:"10",id:"tipoEscala",class:"tipoEscala",value:Ae.escala}),M=f("input",{type:"text",id:"textoCabecalho",class:"textoCabecalho",value:""}),T=f("input",{type:"text",id:"textoRodape",class:"textoRodape",value:""}),I=Li.map(Q=>[Q,Q]),D=$e("Restaurar padr\xF5es",()=>k(R,p),{id:"resetImgBgLink"}),P=f("button",{type:"button",id:"okImgBg",class:"spro-botao primario",onclick:()=>{if(o.somenteLeitura(p)){o.recusarEscrita();return}if(!C(R,p,!0,(Z,re)=>z(Z,re,p))){i(R,"fileInputImportImage")?.files?.[0]||r("Selecione uma imagem para usar como fundo da p\xE1gina.");return}B.fechar()}},"OK"),L=ne(F("Importar imagem (PNG, JPG ou SVG)",{para:"fileInputImportImage"},h),le("tres",F("Layout",{para:"tipoLayout"},m("tipoLayout",Ii,Ae.layout)),F("Tamanho do Papel",{para:"tipoPapel"},m("tipoPapel",Ti,Ae.papel)),F("Escala (%)",{para:"tipoEscala"},yo(b,"%"))),le("tres",F("Margens Externas",{para:"tipoMargem"},m("tipoMargem",Di,Ae.margem)),F("Margens Internas",{para:"tipoPadding"},m("tipoPadding",Pi,Ae.padding)),F("Fonte",{para:"tipoFonte"},m("tipoFonte",I,Ae.fonte))),le("tres",F("Posi\xE7\xE3o da Imagem",{para:"tipoPosicao"},m("tipoPosicao",Ni,Ae.posicao)),F("Disposi\xE7\xE3o da Imagem",{para:"tipoDisposicao"},m("tipoDisposicao",_i,Ae.disposicao)),F("Repeti\xE7\xE3o da Imagem",{para:"tipoRepeticao"},m("tipoRepeticao",Ri,Ae.repeticao))),le("tres",F("Utiliza\xE7\xE3o da Imagem",{para:"tipoUtilizacao"},m("tipoUtilizacao",Oi,Ae.utilizacao)),F("Texto do Cabe\xE7alho",{para:"textoCabecalho"},M),F("Texto do Rodap\xE9",{para:"textoRodape"},T)),f("div",{class:"spro-checklist"},be({id:"visibleOnPrint",class:"visibleOnPrint",checked:!0},"Vis\xEDvel apenas ao imprimir"),be({id:"onlyFirst",class:"onlyFirst"},"Aplicar apenas na primeira p\xE1gina"),be({id:"reduceQualityImg",class:"reduceQualityImg",checked:!0},"Reduzir qualidade da imagem")),f("div",{class:"spro-dialogo-rodape"},D,P)),R=f("div",{id:Ei,class:"spro-lateral-imgbg"},L,y());for(let Q of Array.from(R.querySelectorAll("input, select")))Q.addEventListener("change",()=>{v(R),g(R,p)});b.addEventListener("input",()=>v(R));let B=ee(e.doc,{titulo:"Adicionar Imagem de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",largura:960,conteudo:R});k(R,p)}function Y(A){t.setParamEditor?.(A);let p=o.getInstance(A);if(!p){typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Aten\xE7\xE3o","exclamation-circle","Editor n\xE3o encontrado."):r("Editor n\xE3o encontrado.");return}n=p,G(p)}return{pageImageBackground:Y,getDialogPageImageBackground:()=>{},openDialogPageImageBackground:G,getImagemBgOnEditor:E,resetOptionsImgBg:k,getPreviewImagePageBackground:g,getImagePageBackground:C,loadImagePageBackground:S,templateImagePageBackground:z,normalizeImgBgAncora:V}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.win,t=pr.globais(e),r=15,n=()=>{let a=e.adaptador.getInstance();if(a&&o.SeiProGhs?.estaLiberado?.(a)){t.normalizeImgBgAncora(a);return}r-=1,r>0&&setTimeout(n,200)};n()}};function $i(e){return{onclick:e,onkeydown:o=>{let t=o.key;t!=="Enter"&&t!==" "||(o.preventDefault(),e(o))}}}function Ee(e){try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}}function mr(e){let o=Number.parseInt(String(e??""),10);return Number.isNaN(o)?60:Math.min(100,Math.max(1,o))}var qi={id:"image-quality",globais(e){let o=e.adaptador,t=e.comprimirImagem??Ye;function r(n){let a=o.getInstance(n);if(!a)return;let i=ko({id:"batchImgQualityRange",min:1,max:100,step:1,value:mr(Qe(e.win)||void 0)});i.addEventListener("input",()=>Ze(s,"batchImgQualityRange",`${i.value}%`));let l=f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let d=Number(i.value);o.withEdit(a,()=>{for(let m of o.findInBody(a,"img"))t(m,m,d*.01)}),c.fechar()}},"Aplicar"),s=ne(F("Qualidade da imagem",{para:"batchImgQualityRange",valor:`${i.value}%`},i),de("Qualidade menor deixa o arquivo mais leve, com mais perda de nitidez. Vale para todas as imagens do documento."),f("div",{class:"spro-dialogo-rodape"},l)),c=ee(e.doc,{titulo:"Reduzir qualidade das imagens",largura:460,conteudo:s})}return{openDialogBatchImgQuality:r,getDialogBatchImgQuality:()=>{}}}};var eu="Escolha um arquivo de imagem.",ou="Escolha uma imagem ou informe a URL.",tu="Informe uma URL de imagem v\xE1lida (http ou https).",ru="N\xE3o foi poss\xEDvel converter a imagem da URL em base64 (o servidor da imagem n\xE3o permite a c\xF3pia). Baixe a imagem e envie o arquivo.",nu="Na imagem centralizada (em bloco) o SEI 5 guarda s\xF3 o tamanho e o texto alternativo. Para margens, borda, filtro e alinhamento, escolha antes \u201CTexto ao redor\u201D na barra da imagem.";function au(e){return e>1099511627776?`${Math.round(e/1099511627776*100)/100} Tb`:e>1073741824?`${Math.round(e/1073741824*100)/100} Gb`:e>1048576?`${Math.round(e/1048576*100)/100} Mb`:`${Math.round(e/1024*100)/100} Kb`}function iu(e){let o=e.replace(/\s+/g,"");if(!/^[A-Za-z0-9+/]*={0,2}$/.test(o))return null;let t=o.endsWith("==")?2:o.endsWith("=")?1:0;return Math.floor(o.length*3/4)-t}function su(e){let o=new Map;for(let t of(e.getAttribute("style")??"").split(";")){let r=t.indexOf(":");if(r<0)continue;let n=t.slice(0,r).trim().toLowerCase();n&&o.set(n,t.slice(r+1).trim())}return o}function ji(e,o,t){let r=`<img src="${te(e)}"`;for(let[n,a]of Object.entries(o)){if(a===""){n==="alt"&&(r+=' alt=""');continue}r+=` ${n}="${te(a)}"`}return t&&(r+=` style="${te(t)}"`),`${r}>`}var ot="data-cke-spro-comprimir",lu=[{k:"width",attr:"width",css:"width:#;",minimo:1},{k:"height",attr:"height",css:"height:#;",minimo:1},{k:"maxwidth",attr:"maxwidth",css:"max-width:#;object-fit: contain;",minimo:1},{k:"maxheight",attr:"maxheight",css:"max-height:#;object-fit: contain;",minimo:1},{k:"vmargin",attr:"vspace",css:"margin-top:#;margin-bottom:#;",minimo:0},{k:"hmargin",attr:"hspace",css:"margin-left:#;margin-right:#;",minimo:0},{k:"align",attr:"align",css:""},{k:"filter",attr:"filter",css:""},{k:"border",attr:"border",css:"border:# solid black;",minimo:0}],Bi={grayscale:"filter:grayscale(1);",blur:"filter:blur(3px);",shadow:"filter:drop-shadow(2px 4px 6px black);",invert:"filter:invert(1);",sepia:"filter:sepia(1);"},cu=[["none","N\xE3o definido"],["top","Superior"],["bottom","Inferior"],["left","Esquerda"],["right","Direita"]],du=[["none","N\xE3o definido"],["grayscale","Escala de Cinza"],["blur","Borrado"],["shadow","Caixa Sombreada"],["invert","Cores Invertidas"],["sepia","Envelhecido"]],uu=e=>e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1,Hi={id:"image-base64",globais(e){let o=e.adaptador,t=p=>X(e.doc,p),r=()=>Qe(e.win),n=()=>{let p=e.win.Image;return p?new p:e.doc.createElement("img")},a=p=>(e.imagemParaDataUri??(h=>Ho(e.win,h)))(p),i=(p,h)=>p.querySelector(`#${h}`),l=(p,h)=>i(p,h)?.value??"",s=(p,h,b)=>{let M=i(p,h);M&&(M.value=b)},c=(p,h,b)=>{if(typeof b!="string"||b==="")return;let M=i(p,h);M&&(M.tagName==="SELECT"&&![...M.querySelectorAll("option")].some(T=>T.getAttribute("value")===b)||(M.value=b))},d=(p,h)=>{let b=p.querySelector("#b64_loading");b&&(b.textContent=h)};function m(p){let h=I=>l(p,I),b=I=>{let D=Number.parseInt(I,10);return Number.isNaN(D)?0:D},[M,T]=[h("b64_width"),h("b64_height")];return{w:b(M),h:b(T),uw:M.includes("%")?"%":"px",uh:T.includes("%")?"%":"px"}}function y(p,h,b){let M=m(p),T="px";b==="width"?(M.uw==="%"&&(T="%"),M.h=Math.round(M.w/h.imgScal)):(M.uh==="%"&&(T="%"),M.w=Math.round(M.h*h.imgScal)),s(p,"b64_width",T==="%"?`${M.w}%`:String(M.w)),s(p,"b64_height",T==="%"?`${M.h}%`:String(M.h))}function v(p,h){let b=l(p,h),M=Number.parseInt(b,10);s(p,h,`${Number.isNaN(M)?0:M}${b.includes("%")?"%":""}`)}function g(p,h,b){if(typeof b!="string"||!b){d(p,"");return}let M=p.querySelector("#b64_preview"),T=n();d(p,"Carregando..."),T.onload=()=>{d(p,"");let I=T.naturalWidth||T.width||0,D=T.naturalHeight||T.height||0,P=!l(p,"b64_width"),L=!l(p,"b64_height");P&&(s(p,"b64_width",String(I)),h.autoW=String(I)),L&&(s(p,"b64_height",String(D)),h.autoH=String(D)),P&&L&&I>0&&D>0&&(h.imgScal=I/D),T.classList.add("previewImage"),T.setAttribute("alt",""),T.getAttribute("data-width")||T.setAttribute("data-width",String(I)),T.getAttribute("data-height")||T.setAttribute("data-height",String(D)),M?.append(T)},T.onerror=()=>d(p,""),T.onabort=()=>d(p,""),T.src=b,/^data:/i.test(b)||a(b).then(I=>{T.setAttribute("src",I)},()=>{})}function u(p,h,b){if(!b?.length)return;d(p,"Carregando...");let M=e.win.FileReader,T=!1,I=!1;for(let D of Array.from(b)){if(D?.type&&!/image.*/.test(D.type)){I=!0;continue}if(!M)continue;T=!0;let P=new M;P.onload=()=>{d(p,""),g(p,h,String(P.result??""))},P.onerror=()=>d(p,""),P.onabort=()=>d(p,"");try{P.readAsDataURL(D)}catch{d(p,"")}}T||(d(p,""),I&&t(eu))}function x(p){let h=o.getSelectionElement(p);return h?.tagName&&h.tagName.toLowerCase()==="img"?h:h?.querySelector?.("img")??null}function E(p,h,b){let M=b.getAttribute("src"),T=b;if(typeof M=="string"&&M.startsWith("data:")){let L=iu(M.slice(M.indexOf(",")+1)),R=p.querySelector("#b64_imglength");L!==null&&R&&(R.textContent=`Tamanho da imagem: ${au(L)}`)}let I=b.getAttribute("width"),D=b.getAttribute("height");if((I===null||D===null)&&T.naturalWidth&&(I=String(T.width||T.naturalWidth),D=String(T.height||T.naturalHeight||"")),I!==null&&D!==null){s(p,"b64_width",I),s(p,"b64_height",D);let L=Number.parseInt(I,10),R=Number.parseInt(D,10);h.imgScal=!Number.isNaN(L)&&!Number.isNaN(R)&&R>0&&L>0?L/R:1}typeof M=="string"&&(M.startsWith("data:")?g(p,h,M):(s(p,"b64_url",M),h.ultimaUrl=M)),c(p,"b64_alt",b.getAttribute("alt")),c(p,"b64_hmargin",b.getAttribute("hspace")),c(p,"b64_vmargin",b.getAttribute("vspace")),c(p,"b64_border",b.getAttribute("border")),c(p,"b64_maxwidth",b.getAttribute("maxwidth")),c(p,"b64_maxheight",b.getAttribute("maxheight")),c(p,"b64_filter",b.getAttribute("filter"));let P=b.getAttribute("quality");if(typeof P=="string"&&P!==""){let L=Math.round(Number.parseFloat(P)*100);Number.isNaN(L)||s(p,"b64_quality",String(L))}switch(b.getAttribute("align")){case"top":case"text-top":s(p,"b64_align","top");break;case"baseline":case"bottom":case"text-bottom":s(p,"b64_align","bottom");break;case"left":s(p,"b64_align","left");break;case"right":s(p,"b64_align","right");break}}function k(p,h){let M=h.closest?.(".ck-widget")?.parentElement;if(M?.tagName!=="SPAN"||!M.getAttribute("style"))return;let T=su(M),I=re=>{let ce=Number.parseInt(re??"",10);return Number.isNaN(ce)?"":String(ce)},D=T.get("border"),[P,L]=D?D.split(/\s+/):[T.get("border-top-width"),T.get("border-top-style")];L&&L!=="none"&&c(p,"b64_border",I(P)),c(p,"b64_hmargin",I(T.get("margin-left"))),c(p,"b64_vmargin",I(T.get("margin-top"))),c(p,"b64_maxwidth",I(T.get("max-width"))),c(p,"b64_maxheight",I(T.get("max-height")));let R=T.get("filter")??"",B=/invert/.test(R)?"invert":/grayscale/.test(R)?"grayscale":/blur/.test(R)?"blur":/drop-shadow/.test(R)?"shadow":/sepia/.test(R)?"sepia":"";c(p,"b64_filter",B);let Q=T.get("float"),Z=T.get("vertical-align");c(p,"b64_align",Q==="left"||Q==="right"?Q:Z==="top"||Z==="bottom"?Z:"")}function w(p,h,b,M){let T=b.getAttribute("src");if(typeof T!="string"||T==="")return null;let I=b.getAttribute("data-width"),D=b.getAttribute("data-height"),P={src:T,attrs:{alt:l(p,"b64_alt").trim()},css:[]},L=!1,R=!1;for(let{k:re,attr:ce,css:J,minimo:ge}of lu){let ie=l(p,`b64_${re}`),pe=ie,N=ie,O=ie,H=J;if(re==="align"?ie==="top"||ie==="bottom"?H="vertical-align:#;":ie==="left"||ie==="right"?H="float:#;":pe=null:re==="filter"&&(Bi[ie]?H=Bi[ie]:pe=null),ge!==void 0){let W=Number.parseInt(ie,10);Number.isNaN(W)||W<ge?pe=null:ie.includes("%")?(N=`${W}%`,O=`${W}%`):(N=String(W),O=`${W}px`)}pe!==null&&(re==="width"&&I&&!M&&ie===h.autoW?P.attrs.width=I:re==="height"&&D&&!M&&ie===h.autoH?P.attrs.height=D:(P.attrs[ce]=N,P.css.push(H.replace(/#/g,O)),re==="maxwidth"&&(L=!0),re==="maxheight"&&(R=!0)))}L&&delete P.attrs.height,R&&delete P.attrs.width;let B=r(),Q=l(p,"b64_quality").trim(),Z=Q!==""?Number.parseInt(Q,10)*.01:B*.01;return Number.isNaN(Z)&&(Z=B*.01),Z=Math.round(Math.min(1,Math.max(0,Z))*100)/100,B>0&&(P.attrs.quality=String(Z)),P}function C(p,h){let b=p.attrs.width,M=b?`width:${/%$/.test(b)?b:`${Number.parseInt(b,10)}px`};`:"",T=ji(p.src,{alt:p.attrs.alt??""},M),I=p.css.filter(D=>!/^(width|height):/.test(D)&&!/^(border|margin)[^:]*:0(px|%)?[ ;]/.test(D)).map(D=>D.replace(/object-fit:\s*contain;?/g,"")).filter(D=>D);return!h||!I.length?{html:T,estilos:I}:(I.some(D=>/^(margin|border)/.test(D))&&I.unshift("display:inline-block;"),{html:`<span style="${te(I.join(""))}">${T}</span>`,estilos:I})}function S(p,h){return new Promise(b=>{if(!/^data:image\/(png|jpe?g|webp|bmp)/i.test(p)||!(h>0&&h<1))return b(p);let M=n();M.onload=()=>{try{let T=e.doc.createElement("canvas");T.width=M.naturalWidth,T.height=M.naturalHeight;let I=T.getContext("2d");if(!I)return b(p);I.fillStyle="#fff",I.fillRect(0,0,T.width,T.height),I.drawImage(M,0,0);let D=T.toDataURL("image/jpeg",h);b(D.length<p.length?D:p)}catch{b(p)}},M.onerror=()=>b(p),M.onabort=()=>b(p),M.src=p})}function _(p,h){try{let b=h.closest?.(".ck-widget"),M=b?p.editing.view.domConverter.mapDomToView(b):null;return M?p.editing.mapper.toModelElement(M):null}catch{return null}}function q(p,h,b){try{let M=_(p,h);if(!M||!/^image/.test(M.name))return!1;let T=M.name==="imageBlock"?"$root":"$block",I=p.data.toModel(p.data.processor.toView(b),T),D=null,P=R=>{if(!(D||!R.is?.("element"))){if(/^image/.test(R.name)){D=R;return}for(let B of R.getChildren())P(B)}};for(let R of I.getChildren())P(R);let L=D;return L?(p.model.change(R=>{if(L.name!==M.name){p.model.insertContent(I,p.model.createRangeOn(M));return}let B=new Set;for(let[Q]of L.getAttributes())B.add(Q);for(let Q of Array.from(M.getAttributeKeys()))B.has(Q)||R.removeAttribute(Q,M);for(let[Q,Z]of L.getAttributes())R.setAttribute(Q,Z,M)}),!0):!1}catch(M){return console.warn("[SEIPro] Formatar imagem (SEI 5):",M instanceof Error?M.message:M),!1}}async function $(p,h,b){let M=p,I=(b?_(M,b):null)?.name==="imageBlock",P=!b||b.getAttribute("src")!==h.src?Number.parseFloat(h.attrs.quality??""):Number.NaN;h.src=await S(h.src,P);let L=C(h,!I);if(b&&q(M,b,L.html)){I&&L.estilos.length&&t(nu);return}o.withEdit(p,()=>o.insertHtml(p,L.html))}function z(p,h,b){let M=!b||b.getAttribute("src")!==h.src,T=r(),I=M&&T>0;o.withEdit(p,()=>{if(b&&typeof b.setAttribute=="function"){b.setAttribute("src",h.src);for(let[D,P]of Object.entries(h.attrs))P!==""&&b.setAttribute(D,P);h.css.length&&b.setAttribute("style",h.css.join("")),I&&b.setAttribute(ot,"1")}else{let D=I?{...h.attrs,[ot]:"1"}:h.attrs;o.insertElement(p,ji(h.src,D,h.css.join("")))}}),I&&setTimeout(()=>{try{for(let D of o.findInBody(p,"img")){if(!D.getAttribute(ot))continue;D.removeAttribute(ot);let P=D.getAttribute("quality");(e.comprimirImagem??Ye)(D,D,P?Number.parseFloat(P):T*.01)}}catch{}},0)}async function j(p,h,b){o.versao===5&&"model"in p?await $(p,h,b):z(p,h,b)}async function V(p,h,b,M){if(o.somenteLeitura(b))return o.recusarEscrita(),!1;let T=[...p.querySelectorAll("#b64_preview img.previewImage")];if(!T.length){let D=l(p,"b64_url").trim();if(!D)return t(ou),!1;if(!Ee(D)&&!/^data:image\//i.test(D))return t(tu),!1;let P=e.doc.createElement("img");P.setAttribute("src",D);let L=w(p,h,P,M);return L&&await j(b,L,M),!0}let I=!1;for(let D of T){if(Ee(D.getAttribute("src")??""))continue;let P=w(p,h,D,M);P&&(await j(b,P,M),I=!0)}return I?!0:(t(ru),!1)}let G=(p,h={})=>f("input",{type:"text",id:p,autocomplete:"off",...h}),Y=(p,h)=>f("select",{id:p},...h.map(([b,M])=>f("option",{value:b},M)));function A(p,h){let M=p!==null&&typeof p=="object"&&("model"in p||"insertElement"in p||"getSelection"in p)?p:o.getInstance(p??null);if(!M)return;let T=typeof e.win.FileReader<"u",D=(h&&h.nodeType===1?h:null)??x(M),P={imgScal:1,lock:!0,autoW:"",autoH:"",ultimaUrl:""},L=G("b64_url",{spellcheck:"false",placeholder:"https://\u2026"}),R=T?be({id:"b64_urlcheckbox"},"URL da Imagem:"):null,B=[],Q=null,Z=null;if(T){Z=f("input",{type:"file",id:"b64_file",accept:"image/*",multiple:!0,style:"display:none;"});let U=Z;Q=f("div",{id:"b64_dropzone",class:"spro-zona dropFilePro",role:"button",tabindex:"0",...$i(K=>{K.target?.getAttribute?.("id")!=="b64_file"&&typeof U.click=="function"&&U.click()})},f("span",{},"Arraste arquivos para c\xE1 ou clique para selecionar"),Z),B.push(F(null,{},be({id:"b64_filecheckbox",checked:"checked"},"Navegar neste computador:"),Q)),B.push(F(null,{para:"b64_url"},R,L))}else B.push(F("URL da Imagem:",{para:"b64_url"},L));let re=ne(...B,f("div",{id:"b64_loading",class:"spro-dica",role:"status","aria-live":"polite"}),f("div",{id:"b64_preview",class:"spro-previa lista dropFilePro","data-vazio":"Nenhuma imagem selecionada"}));re.id="b64TabSource";let ce=G("b64_width"),J=G("b64_height"),ge=f("input",{type:"number",id:"b64_quality",min:"1",max:"100",value:String(mr(r()||void 0))}),ie=ne(F("Texto Alternativo",{para:"b64_alt",largo:!0},G("b64_alt")),le("tres",F("Largura",{para:"b64_width"},ce),F("Altura",{para:"b64_height"},J),F(null,{},be({id:"b64_lock",checked:"checked"},"Travar Propor\xE7\xF5es"))),le("tres",F("Margem Vertical",{para:"b64_vmargin"},G("b64_vmargin",{value:"0"})),F("Margem Horizontal",{para:"b64_hmargin"},G("b64_hmargin",{value:"0"})),F("Borda",{para:"b64_border"},G("b64_border",{value:"0"}))),le("tres",F("Largura M\xE1xima",{para:"b64_maxwidth"},G("b64_maxwidth",{value:"0"})),F("Altura M\xE1xima",{para:"b64_maxheight"},G("b64_maxheight",{value:"0"})),F("Alinhamento",{para:"b64_align"},Y("b64_align",cu))),le("tres",F("Qualidade da Imagem (1 = baixa / 100 = alta)",{para:"b64_quality"},ge),F("Filtro",{para:"b64_filter"},Y("b64_filter",du)),F(null,{},f("div",{id:"b64_imglength",class:"spro-dica"}))));ie.id="b64TabProps";let pe=Se("b64",[["source","Imagem"],["props","Propriedades"]],{source:re,props:ie}),N=f("button",{type:"button",class:"spro-botao primario"},D?"Aplicar":"Inserir"),O=f("div",{id:"dialogUploadImgBase64Pro",class:"spro-form seipro-b64-dialog"},f("div",{id:"b64Tabs"},pe.barra,f("div",{},...pe.paineis)),f("div",{class:"spro-dialogo-rodape"},N));Q&&Z&&(Q.addEventListener("dragover",U=>{U.preventDefault(),U.stopPropagation()}),Q.addEventListener("drop",U=>{U.preventDefault(),U.stopPropagation(),u(O,P,U.dataTransfer?.files)}),Z.addEventListener("change",()=>u(O,P,Z?.files)));let H=()=>{let U=L.value.trim();if(R){let K=R.querySelector("input");K&&(typeof K.checked=="boolean"?K.checked=!!U:U?K.setAttribute("checked","checked"):K.removeAttribute("checked"))}!U||U===P.ultimaUrl||(P.ultimaUrl=U,g(O,P,U))};L.addEventListener("change",H),L.addEventListener("blur",H),i(O,"b64_lock")?.addEventListener("change",()=>{P.lock=uu(i(O,"b64_lock")),P.lock&&y(O,P,"width")});for(let U of["input","keyup"]){ce.addEventListener(U,()=>P.lock&&y(O,P,"width")),J.addEventListener(U,()=>P.lock&&y(O,P,"height"));for(let K of["b64_vmargin","b64_hmargin","b64_border","b64_maxwidth","b64_maxheight"])i(O,K)?.addEventListener(U,()=>v(O,K))}D&&(E(O,P,D),o.versao===5&&k(O,D)),N.addEventListener("click",()=>{N.hasAttribute("disabled")||(N.setAttribute("disabled",""),V(O,P,M,D).then(U=>{U&&W.fechar()}).catch(U=>t(`N\xE3o foi poss\xEDvel inserir a imagem: ${U instanceof Error?U.message:String(U)}`)).finally(()=>N.removeAttribute("disabled")))});let W=ee(e.doc,{titulo:"Imagem",largura:760,conteudo:O});pe.selecionar(D?"props":"source")}return{initDialogUploadImgBase64:()=>{},getDialogUploadImgBase64:()=>{},openDialogUploadImgBase64:A}}};var Qi="Nenhum documento encontrado! Confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet e tente novamente.",pu="https://docs.google.com/feeds/download/documents/export/Export?id=",mu="https://docs.google.com/spreadsheets/d/e/";function Ui(e){for(let o of[...e.childNodes])o.nodeType===8?o.parentNode?.removeChild(o):Ui(o)}function Fi(e){for(;e.firstChild;)e.parentNode?.insertBefore(e.firstChild,e);e.parentNode?.removeChild(e)}function gu(e,o){let t=o(`<!doctype html><html><body>${e}</body></html>`),r=t.body;for(let n of r.querySelectorAll("link, script, style, meta"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("o\\:p"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a.msocomanchor"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll('div[style="mso-element:comment-list"]'))n.parentNode?.removeChild(n);Ui(r);for(let n of r.querySelectorAll("p.MsoNormal")){let a=n.getAttribute("align")==="center"?"Texto_Centralizado":"Texto_Justificado_Recuo_Primeira_Linha";n.classList.remove("MsoNormal"),n.removeAttribute("align"),n.removeAttribute("style"),n.classList.add(a);for(let l of[...n.querySelectorAll("span")])Fi(l);let i=(l,s,c)=>{if((l.textContent??"").replace(/\u00a0/g," ").trim()!==""||l.querySelector("*")){let d=t.createElement("span");d.setAttribute("style",s);let m=t.createElement(c);for(;l.firstChild;)m.append(l.firstChild);d.append(m),l.parentNode?.insertBefore(d,l),l.parentNode?.insertBefore(t.createTextNode(" "),l)}l.parentNode?.removeChild(l)};for(let l of[...n.querySelectorAll("del")])i(l,"color:#FF0000;","s");for(let l of[...n.querySelectorAll("ins")])i(l,"color:#0000FF;","u")}for(let n of[...r.querySelectorAll(".WordSection1")])Fi(n);return r.innerHTML}function fu(e,o){let t=o(e),r=t.body??t.documentElement;for(let n of r.querySelectorAll("link, script, style, meta, title"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a[href]")){let a=n.getAttribute("href")??"";if(a.includes("https://www.google.com/url?q="))try{let i=new URL(a).searchParams.get("q");i&&(a=i)}catch{}n.setAttribute("href",a),n.setAttribute("target","_blank"),n.setAttribute("rel","noreferrer")}return r.innerHTML}var Gi={id:"importar-doc",globais(e){let o=e.adaptador,t=e.win,r=k=>X(e.doc,k),n=k=>new e.win.DOMParser().parseFromString(k,"text/html"),a=k=>(e.fetch??e.win.fetch.bind(e.win))(k),i=null;function l(){return t.mammoth?Promise.resolve():(i??=new Promise(k=>{let w=e.doc.createElement("script");w.src=`${e.base}js/lib/mammoth.browser.min.js`,w.onload=()=>k(),w.onerror=()=>k(),e.doc.head.append(w)}),i)}async function s(){return Ro(e.doc),cn(_o())("Substituir todo o conte\xFAdo atual do documento pelo conte\xFAdo importado?","Substituir","Voltar")}function c(k,w,C){let S=C??o.getInstance();S&&(o.withEdit(S,()=>{if(w.substituir)o.setData(S,k);else{let _=o.getSelectionParagraph(S);_?o.insertHtmlBefore(S,_,k):o.insertHtml(S,k)}}),setTimeout(()=>{d(S),t.enableButtonSavePro?.()},0))}function d(k){let w=k,C=w&&(w.model||w.name)?w:o.getInstance();C&&o.transformBodyHtml(C,S=>gu(S,n))}async function m(k,w){let C=await k.arrayBuffer();return new TextDecoder(w?"windows-1252":"utf-8").decode(C)}async function y(k){return await l(),t.mammoth?(await t.mammoth.convertToHtml({arrayBuffer:await k.arrayBuffer()})).value:(r("Conversor de Word n\xE3o carregado. Tente novamente em instantes."),null)}async function v(k,w,C){let S=k.name.split(".").pop()?.toLowerCase()??"";if(S!=="docx"&&S!=="html"&&S!=="htm")return r("Formato n\xE3o suportado. Use um arquivo .docx ou .html"),!1;if(w.substituir&&!await s())return!1;try{let _=S==="docx"?await y(k):await m(k,w.windows1252);return _===null?!1:(c(_,w,C),w.trocarCampos&&setTimeout(()=>{let q=C??o.getInstance();q&&Wo(e,q)},500),!0)}catch{return r("N\xE3o foi poss\xEDvel ler o arquivo. Confira se ele n\xE3o est\xE1 corrompido."),!1}}async function g(k,w,C,S){let _=S??o.getInstance(),q=o.versao===4&&_?o.getBodyContainer(_)?.ownerDocument:null;if(q&&typeof t.loadGoogleDocs=="function")return t.loadGoogleDocs(k,typeof t.jQuery=="function"?t.jQuery(q):q,w),!0;if(!_)return r("Editor n\xE3o encontrado."),!1;if(C&&!await s())return!1;try{let $=await a(k),z=$.ok?await $.text():"";return z?(c(fu(z,n),{substituir:C},_),!0):(r(Qi),!1)}catch{return r(Qi),!1}}function u(k,w,C){let S=/\/d\/(.*?)(\/|$)/.exec(k);return S?g(`${pu}${S[1]}&exportFormat=html`,"docs",w,C):(r("Endere\xE7o do documento inv\xE1lido!"),Promise.resolve(!1))}function x(k,w,C){let S=/\/e\/(.*?)(\/|$)/.exec(k);return S?g(`${mu}${S[1]}/pubhtml`,"sheets",w,C):(r("Endere\xE7o da planilha inv\xE1lido!"),Promise.resolve(!1))}function E(k){let w=o.getInstance(k);if(!w)return;l();let C=f("input",{type:"file",id:"fileInputImportHTMLDocx",accept:".docx,.html,.htm"}),S=(h,b,M)=>be({id:h,...M?{checked:"checked"}:{}},b),_=ne(F("Arquivo do computador",{para:"fileInputImportHTMLDocx",dica:"Aceita Word (.docx) e HTML (.html)."},C),F("Op\xE7\xF5es",{},S("replaceText","Substituir todo o documento pelo conte\xFAdo externo",!0),S("replaceTags","Substituir campos din\xE2micos no documento (se dispon\xEDvel)",!0),S("importWord","Corrigir erros de codifica\xE7\xE3o de documentos Word (acentos quebrados em .html)",!1))),q=f("input",{type:"text",id:"urlGDocs",placeholder:"https://docs.google.com/document/d/\u2026",autocomplete:"off",spellcheck:"false"}),$=ne(F("Endere\xE7o do Google Docs",{para:"urlGDocs"},q),S("replaceTextDocs","Substituir todo o documento pelo conte\xFAdo externo",!0),f("div",{class:"spro-aviso-inline"},f("span",{},"Antes de importar, confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet. ",f("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRDOC.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),z=f("input",{type:"text",id:"urlGSheets",placeholder:"https://docs.google.com/spreadsheets/d/e/\u2026",autocomplete:"off",spellcheck:"false"}),j=ne(F("Endere\xE7o do Google Planilhas (Publicar na Web)",{para:"urlGSheets"},z),S("replaceTextSheets","Substituir todo o documento pelo conte\xFAdo externo",!0),f("div",{class:"spro-aviso-inline"},f("span",{},"Antes de importar, confira se a planilha est\xE1 publicada na web. O endere\xE7o publicado \xE9 diferente do endere\xE7o da planilha. ",f("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRPLANILHA.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),V="arquivo",G=Se("imp",[["arquivo","Word ou HTML"],["docs","Google Docs"],["sheets","Google Planilhas"]],{arquivo:_,docs:$,sheets:j},h=>{V=h}),Y=h=>Vi(e.doc.querySelector(`#${h}`)),A=f("button",{type:"button",class:"spro-botao primario"},"Inserir");A.addEventListener("click",()=>{(async()=>{let h=!1;if(V==="arquivo"){let b=C.files?.[0];if(!b)return void r("Escolha um arquivo .docx ou .html.");h=await v(b,{substituir:Y("replaceText"),trocarCampos:Y("replaceTags"),windows1252:Y("importWord")},w)}else if(V==="docs"){let b=q.value.trim();if(!b)return void r("Informe o endere\xE7o do Google Docs.");h=await u(b,Y("replaceTextDocs"),w)}else{let b=z.value.trim();if(!b)return void r("Informe o endere\xE7o da planilha publicada.");h=await x(b,Y("replaceTextSheets"),w)}h&&p.fechar()})()});let p=ee(e.doc,{titulo:"Inserir conte\xFAdo externo",largura:640,conteudo:f("div",{class:"spro-form"},G.barra,f("div",{},...G.paineis),f("div",{class:"spro-dialogo-rodape"},A))});G.selecionar("arquivo"),C.focus({preventScroll:!0})}return{importDocPro:E,getGoogleDocs:(k,w,C)=>u(k,_e(e.doc,"replaceTextDocs"),C),getGoogleSheets:(k,w,C)=>x(k,_e(e.doc,"replaceTextSheets"),C),importGoogleByUrl:(k,w,C)=>g(k,w,_e(e.doc,w==="sheets"?"replaceTextSheets":"replaceTextDocs"),C),handleFileImport:(k,w,C)=>k[0]?v(k[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},C):Promise.resolve(!1),converterDocxParaHtml:(k,w,C)=>k[0]?v(k[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:!1,windows1252:!1},C):Promise.resolve(!1),loadFileImportHTML:(k,w,C)=>k[0]?v(k[0],{substituir:_e(e.doc,"replaceText"),trocarCampos:_e(e.doc,"replaceTags"),windows1252:_e(e.doc,"importWord")},C):Promise.resolve(!1),loadFileImportEditor:(k,w,C)=>c(k,{substituir:_e(e.doc,"replaceText")},C),wordToSEI:d}}};function Vi(e){return e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1}function _e(e,o){let t=e.querySelector(`#${o}`);return t?Vi(t):o.startsWith("replaceText")}var bu="https://latex.codecogs.com/png.latex?",hu="https://pt.wikipedia.org/wiki/Ajuda:Guia_de_edi%C3%A7%C3%A3o/F%C3%B3rmulas_TeX",vu="https://editor.codecogs.com/",Wi={id:"latex",globais(e){let o=null,t=e.imagemParaDataUri??(s=>Ho(e.win,s)),r=s=>X(e.doc,s);function n(){let s=o;if(!s)return;let c=s.texto.value;s.geracao+=1;let d=s.geracao;if(s.previa.replaceChildren(),s.pronta=!1,s.falhou=!1,c==="")return;let m=f("img",{src:`${bu}${encodeURI(c)}`});s.previa.append(m),t(m.getAttribute("src")??"").then(y=>{o!==s||s.geracao!==d||(m.setAttribute("src",y),m.className="img-base64",s.pronta=!0)},()=>{o===s&&s.geracao===d&&(s.falhou=!0)})}function a(){let s=o;if(!s)return!1;let c=s.texto.value;if(c==="")return r("Digite a equa\xE7\xE3o"),!1;if(s.falhou)return r("N\xE3o foi poss\xEDvel carregar a imagem da equa\xE7\xE3o"),!1;let d=s.previa.querySelector("img");if(!s.pronta||!d)return r("Aguarde a equa\xE7\xE3o carregar e tente de novo"),!1;let m=s.ed,y=`<img class="img-base64" src="${te(d.getAttribute("src")??"")}" alt="${te(c)}">`;return e.adaptador.withEdit(m,()=>e.adaptador.insertHtml(m,y)),!0}function i(s){let c=e.adaptador.getInstance(s);if(!c)return;let d=f("textarea",{id:"MathText",rows:"4",placeholder:"\\frac{a}{b} + \\sqrt{x^2}",spellcheck:"false"});d.addEventListener("input",n);let m=He({id:"latexPreview"},{vazio:"A equa\xE7\xE3o aparece aqui"});m.classList.add("papel");let y=ee(e.doc,{titulo:"Inserir Equa\xE7\xE3o",aoFechar:()=>{o=null},conteudo:We(Te("Equa\xE7\xE3o em LaTeX",d),m,de("Consulte o ",f("a",{href:hu,target:"_blank",rel:"noopener noreferrer"},"Guia de edi\xE7\xE3o/F\xF3rmulas TeX")," para utilizar a linguagem LaTeX. Se preferir, utilize um ",f("a",{href:vu,target:"_blank",rel:"noopener noreferrer"},"editor visual de equa\xE7\xF5es LaTeX"),"."),f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",class:"spro-botao primario",onclick:()=>{a()&&y.fechar()}},"Inserir")))});o={ed:c,texto:d,previa:m,geracao:0,pronta:!1,falhou:!1};let v=String(e.win.getSelection?.()??"").trim();v!==""&&(d.value=v,n())}function l(){}return{updatePreviewLatex:n,openDialogLatex:i,getDialogLatex:l}}};var Io="https://legis.seipro.app/v1",xu=50,yu={lei:"Lei","lei.complementar":"LC",decreto:"Dec","decreto.lei":"DecLei","medida.provisoria":"Mp","emenda.constitucional":"Ec","decreto.legislativo":"DecLeg",resolucao:"Res"};function ku(e){let o=String(e??""),t=o.split(","),r=/(\d{4})\s*$/.exec(o);return t.length>1&&r?`${(t[0]??"").trim()}, de ${r[1]}`:o}function Eu(e){let o=String(e??"").replace(/\s+/g," ").trim();for(;/\s*\([^()]*\)$/.test(o);)o=o.replace(/\s*\([^()]*\)$/,"").trim();return!o||o===o.toUpperCase()?"":o}var Cu=e=>Ee(e)?e:"";function Yi(e){return{sigla:e.tipo==="constituicao"?"Cf":(yu[e.tipo??""]??String(e.tipo??"").replace(/[^A-Za-z]/g,""))+String(e.numero??"").replace(/[^0-9-]/g,""),titulo:e.titulo||e.titulo_curto||"",curto:e.titulo_curto||ku(e.titulo),apelido:Eu(e.apelido),url:Cu(e.url||(e.urn?`https://normas.leg.br/?urn=${e.urn}`:"")),ementa:e.ementa||"",revogada:e.situacao==="revogada"}}function Ki(e,o){let t=te,r=o?t(e.curto||e.titulo):t(e.titulo)+(e.apelido?`&nbsp;(${t(e.apelido)})`:""),n=e.url?` href="${t(e.url)}" target="_blank"`:"";return`<a class="ancoraSei legisSeiPro" data-norma="${t(e.sigla)}" data-normafull="${t(e.titulo)}" data-index="0"${n}>${r}</a>`}async function gr(e,o,t){let r=new URLSearchParams({per_page:String(xu)});for(let[l,s]of Object.entries(t))s!==""&&s!==null&&s!==void 0&&r.set(l,String(s));let n=await e(`${o}/normas?${r}`);if(!n.ok)throw new Error(`HTTP ${n.status}`);let a=await n.json(),i=(a?.itens??[]).map(Yi);return{total:a?.total??i.length,normas:i}}async function fr(e,o,t,r=!1){let n=[];for(let i of t){let l=String(i??"").trim().slice(0,60);l&&!n.includes(l)&&n.push(l)}let a={};if(!n.length)return a;try{let i=await e(`${o}/normas/resolver`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refs:n.slice(0,200)})});if(!i.ok){if(r)throw new Error(`HTTP ${i.status}`);return a}let l=await i.json();for(let[s,c]of Object.entries(l?.resultados??{}))c&&(a[s]=Yi(c))}catch(i){if(r)throw i}return a}var br=e=>({ano:"exato",ate:"ate",apos:"apos"})[e]??"exato";function hr(e){let o=String(e??"").split(/[/-]/)[0]?.replace(/[^0-9]+/g,"");return o?Number.parseInt(o,10):""}function Zi(e){let o=String(e??"").toLowerCase();return/emenda constitucional|\bec\b/.test(o)?"emenda.constitucional":/decreto legislativo/.test(o)?"decreto.legislativo":/lei complementar|\blc\b/.test(o)?"lei.complementar":/decreto-lei|decreto lei|\bdl\b/.test(o)?"decreto.lei":/medida provis[o\u00f3]ria|\bmp\b/.test(o)?"medida.provisoria":/decreto|\bdec\b/.test(o)?"decreto":/\blei\b/.test(o)?"lei":""}var wu=[["",""],["Lei","lei"],["Lei Complementar","lei.complementar"],["Decreto","decreto"],["Decreto-Lei","decreto.lei"],["Medida Provis\xF3ria","medida.provisoria"],["Emenda Constitucional","emenda.constitucional"],["Decreto Legislativo","decreto.legislativo"]],Au=[["",""],["No ano","ano"],["At\xE9 o ano de...","ate"],["Ap\xF3s o ano de...","apos"]],Mu=[["",""],["ANTAQ","Antaq"],["Cade","Cade"],["PRF","PRF"],["TSE","Tse"],["TRE RR","Trerr"],["TJ RR","TJRR"],["CNJ","CNJ"]],Su=[["",""],["Acordo/Plano/Ato/Nota","acord"],["Ata e Certid\xF5es de Julgamento","atas"],["Constitui\xE7\xE3o Estadual","ce"],["Decreto Estadual","decest"],["Edital","Edit"],["Enunciado Administrativo","enumadm"],["Emenda Constitucional","ec"],["Emenda Regimental","er"],["Emendas","Emenda"],["Instru\xE7\xE3o Normativa","in"],["Instru\xE7\xE3o Normativa Conjunta","resconj"],["Lei Complementar Estadual","lce"],["Lei Estadual","leiest"],["Lei Municipal","leimun"],["Nota T\xE9cnica","nt"],["Orienta\xE7\xE3o Normativa","on"],["Portaria","port"],["Portaria Conjunta","portconj"],["Portaria Interministerial","portinter"],["Portaria Interinstitucional","portinst"],["Provimento","prov"],["Recomenda\xE7\xE3o","Rec"],["Regimento Interno","regim"],["Resolu\xE7\xE3o Normativa","rn"],["Resolu\xE7\xE3o","res"],["Resolu\xE7\xE3o Conjunta","resconj"],["S\xFAmula Administrativa","sum"]],Iu=[["",""],["C\xF3digo Brasileiro de Aeron\xE1utica","Lei7565/1986"],["C\xF3digo Brasileiro de Telecomunica\xE7\xF5es","Lei4117/1962"],["C\xF3digo Civil","Lei10406/2002"],["C\xF3digo Comercial","Lei556/1850"],["C\xF3digo de Defesa do Consumidor","Lei8078/1990"],["Constitui\xE7\xE3o Federal","Cf"],["C\xF3digo Florestal","Lei12651/2012"],["Consolida\xE7\xE3o das Leis do Trabalho","DecLei5452/1943"],["C\xF3digo de \xC1guas","Dec24643/1934"],["C\xF3digo Eleitoral","Lei4737/1965"],["C\xF3digo de Minas","DecLei227/1967"],["C\xF3digo Penal","DecLei2848/1940"],["C\xF3digo de Processo Civil","Lei13105/2015"],["C\xF3digo Penal Militar","DecLei1001/1969"],["C\xF3digo de Processo Penal","DecLei3689/1941"],["C\xF3digo de Processo Penal Militar","DecLei1002/1969"],["C\xF3digo de Tr\xE2nsito Brasileiro","Lei9503/1997"],["C\xF3digo Tribut\xE1rio Nacional","Lei5172/1966"],["Estatuto da Crian\xE7a e do Adolescente","Lei8069/1990"],["Estatuto da Cidade","Lei10257/2001"],["Estatuto do Desarmamento","Lei10826/2003"],["Estatuto do Idoso","Lei10741/2003"],["Estatuto da Igualdade Racial","Lei12288/2010"],["Estatuto do \xCDndio","Lei6001/1973"],["Estatuto da Juventude","Lei12852/2013"],["Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte","LC123/2006"],["Estatuto dos Militares","Lei6880/1980"],["Estatuto dos Museus","Lei11904/2009"],["Estatuto da Advocacia e da Ordem dos Advogados do Brasil (OAB)","Lei8906/1994"],["Estatuto da Pessoa com Defici\xEAncia","Lei13146/2015"],["Estatuto dos Refugiados","Lei9474/1997"],["Estatuto da Terra","Lei4504/1964"],["Estatuto de Defesa do Torcedor","Lei10671/2003"]],Ji="Servi\xE7o de legisla\xE7\xE3o indispon\xEDvel no momento. Tente novamente mais tarde.",Xi="Nenhuma legisla\xE7\xE3o encontrada";function Tu(e){let o=e.replace(/(\r\n|\n|\r)/gm," ").trim();/[A-Z]/.test(o)&&o===o.toUpperCase()&&(o=o.charAt(0)+o.toLocaleLowerCase().slice(1));let t=o.length>170;return{curta:t?`${o.replace(/^(.{170}\S*)[\s\S]*/,"$1")}...`:o,completa:o,longa:t}}var es={id:"legis",globais(e){let o=e.adaptador,t=$=>X(e.doc,$),r=($,z)=>(e.fetch??e.win.fetch.bind(e.win))($,z),n=[],a=null,i=0,l=null;function s($,z){fr(r,Io,$??[]).then(z)}function c($,z){let j=z??o.getInstance();if(!j||!$)return;let V=o.findInBody(j,"a").some(Y=>$.url&&Y.getAttribute("href")===$.url||Y.getAttribute("data-norma")===$.sigla),G=o.saveSelection(j);o.focus(j),G&&o.restoreSelection(j,G),o.withEdit(j,()=>{o.insertElement(j,Ki($,V))})}function d($,z){let j=z??l??o.getInstance();j&&fr(r,Io,[$],!0).then(V=>{let G=V[String($??"").trim()];if(!G)return t(Xi);c(G,j)},()=>t(Ji))}function m($,z){let j=Tu($.ementa),V=$.url?f("a",{class:"spro-link",href:$.url,target:"_blank",rel:"noopener noreferrer"},$.titulo," \u2197"):f("span",{},$.titulo),G=f("button",{type:"button",class:"spro-botao pequeno","data-legis-idx":String(z),onclick:()=>w(G)},"Adicionar"),Y=p=>f("button",{type:"button",class:"spro-botao-texto",onclick:h=>C(h.currentTarget)},p),A=f("div",{class:$.revogada?"searchLegis_linha spro-resultado revogada":"searchLegis_linha spro-resultado"},f("div",{class:"spro-resultado-topo"},f("div",{class:"spro-resultado-titulo"},V,$.apelido?f("span",{class:"spro-resultado-apelido"},` (${$.apelido})`):null,$.revogada?f("span",{class:"spro-selo"},"Revogada"):null),G));return j.completa&&A.append(f("p",{class:"searchLegis_ementa spro-ementa"},`${j.curta} `,j.longa?Y("mais"):null),f("p",{class:"searchLegis_ementafull spro-ementa",style:"display:none;"},`${j.completa} `,Y("menos"))),A}let y=$=>f("div",{class:"spro-aviso-inline spro-resultado-aviso"},$);function v($,z,j,V){n=z;let G=$.querySelector("#searchLegis_result");if(!G)return;let Y=[];V&&Y.push(y(V)),Y.push(...z.map((p,h)=>m(p,h))),j>z.length?Y.push(y(`Mostrando ${z.length} de ${j} resultados. Restrinja sua pesquisa.`)):z.length||Y.push(y("Nenhum resultado encontrado :(")),G.replaceChildren(...Y),G.style.display="";let A=$.querySelector("#searchLegis_load");A&&(A.style.display="none")}function g($){let z=$.querySelector("#searchLegis_load");z&&(z.style.display="none"),t(Ji)}let u=($,z)=>$.querySelector(`#${z}`)?.value??"",x=($,z)=>{let j=$.querySelector("#searchLegis_load");j&&(j.style.display=z?"":"none")};function E($){let z=$?.closest(".spro-legis")??e.doc.querySelector(".spro-legis");if(!z)return;let j=u(z,"legis_anoNorma").trim();x(z,!0);let V=z.querySelector("#searchLegis_result");V&&(V.style.display="none"),i+=1;let G=i;gr(r,Io,{q:u(z,"legis_termoNorma").trim(),tipo:u(z,"legis_tipoNorma"),numero:hr(u(z,"legis_numeroNorma")),ano:j,periodo:j?br(u(z,"legis_periodoNorma")):""}).then(Y=>G===i&&v(z,Y.normas,Y.total),()=>G===i&&g(z))}function k($,z,j,V,G,Y){x($,!0),i+=1;let A=i;gr(r,Io,{tipo:z,numero:j,ano:V,periodo:V?br(G):""}).then(({normas:p,total:h})=>{A===i&&(x($,!1),p.length===1&&h<=1?(a?.(),c(p[0],Y)):p.length?v($,p,h||p.length,`H\xE1 ${h||p.length} normas com esse n\xFAmero. Escolha abaixo ou informe o ano.`):t(Xi))},()=>A===i&&g($))}function w($){let z=n[Number.parseInt($?.getAttribute("data-legis-idx")??"",10)];if(!z)return;let j=l??void 0;a?.(),c(z,j)}function C($){let z=$?.closest(".searchLegis_linha"),j=z?.querySelector(".searchLegis_ementa"),V=z?.querySelector(".searchLegis_ementafull");if(!j||!V)return;let G=j.style.display==="none";j.style.display=G?"":"none",V.style.display=G?"none":""}function S($,z,j,V=!1){return F($,{para:z,largo:V},f("select",{id:z},...j.map(([G,Y])=>f("option",{value:Y},G===""?"Selecione\u2026":G))))}function _($,z,j="text",V=!1){return F($,{para:z,largo:V},f("input",{type:j,id:z,autocomplete:"off"}))}function q($){let z=$??o.getInstance();if(!z)return;n=[];let j=[["federal","Legisla\xE7\xE3o Federal"],["infra","Norma Infralegal"],["lista","Lista de Normas"]],V=f("span",{id:"searchLegis_load",class:"spro-dica",style:"display:none;"},"Pesquisando\u2026"),G={federal:f("div",{class:"spro-form"},le("duas",S("Tipo de legisla\xE7\xE3o","legis_tipoNorma",wu),_("N\xFAmero","legis_numeroNorma","number"),S("Per\xEDodo da publica\xE7\xE3o","legis_periodoNorma",Au),_("Ano da publica\xE7\xE3o","legis_anoNorma","number"),_("Palavras-chave do conte\xFAdo","legis_termoNorma","text",!0)),f("div",{class:"spro-barra fim"},V,f("button",{type:"button",id:"searchLegis_uiElement",class:"spro-botao",title:"Pesquisar",onclick:I=>E(I.currentTarget)},"Pesquisar")),f("div",{id:"searchLegis_result",class:"spro-resultados",style:"display:none;"})),infra:f("div",{class:"spro-form"},le("duas",S("Autoridade signat\xE1ria","legis_orgaoInfraNorma",Mu),S("Tipo de legisla\xE7\xE3o","legis_tipoInfraNorma",Su),_("N\xFAmero da norma","legis_numeroInfraNorma","number"))),lista:f("div",{class:"spro-form"},S("Nome da legisla\xE7\xE3o","legis_nomeNorma",Iu))},Y=Se("legis",j,G),A=Y.selecionar,p=f("div",{class:"spro-form spro-legis"},Y.barra,f("div",{},...Y.paineis),f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let I=u(p,"legis_tipoNorma"),D=hr(u(p,"legis_numeroNorma")),P=u(p,"legis_tipoInfraNorma"),L=u(p,"legis_numeroInfraNorma"),R=u(p,"legis_nomeNorma");if(I!==""&&D!=="")return k(p,I,D,u(p,"legis_anoNorma").trim(),u(p,"legis_periodoNorma"),z);if(P!==""&&L!==""){let B=(L.includes("/")?L.split("/")[0]??"":L).replace(/[^0-9-]+/g,"");d(u(p,"legis_orgaoInfraNorma")+P+B,z)}else if(R!=="")d(R,z);else return t("Informe o tipo e o n\xFAmero da norma, ou escolha uma norma da lista.");a?.()}},"Inserir")));l=z;let h=ee(e.doc,{titulo:"Adicionar link de legisla\xE7\xE3o",largura:640,conteudo:p,aoFechar:()=>{i+=1,l=null}});a=()=>h.fechar(),A("federal"),p.querySelector("#legis_tipoNorma")?.focus({preventScroll:!0});let b=o.getSelectedText(z)||"",M=Zi(b),T=p.querySelector("#legis_tipoNorma");if(M&&T&&(T.value=M),/\d/.test(b)){let I=b.includes("/")?b.split("/")[0]??"":b;I=b.includes(",")?b.split(",")[0]??"":I;let D=p.querySelector("#legis_numeroNorma");D&&(D.value=/\d/.test(I)?I.replace(/\D/g,""):"");let P=/(?:\/|\bde\s+)(\d{4})\b/.exec(b),L=p.querySelector("#legis_anoNorma");P&&L&&(L.value=P[1]??"")}try{let I=e.win;e.verifyOpcao("substituiselecao")&&typeof I.setChosenInCke=="function"&&I.setChosenInCke()}catch{}}return{resolverNormasLegisPro:s,sendLegisSEI:d,insertLegisSEI:w,getLegisSEI($){let z=o.getInstance($);z&&q(z)},getSearchLegisMore:C,getSearchLegis:E,getDialogLegisSEI:()=>{}}}};function vr(e,o){let t=e.adaptador;return t.versao===5?t.getInstance():t.getAllInstances().find(r=>t.getBodyContainer(r)?.ownerDocument===o.ownerDocument)??t.getInstance()}function xr(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelRange(e.editing.view.createRangeOn(t)):null}function po(e,o,t,r){let n=e.adaptador.versao===5?!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[r?.root?.rootName]?.somenteLeitura:e.adaptador.somenteLeitura(o);return n&&e.adaptador.recusarEscrita(),n}function os(e,o){return o.isConnected?!0:(X(e.doc,"O link n\xE3o est\xE1 mais no documento."),!1)}function ts(e,o){if(!os(e,o))return!1;let t=vr(e,o);if(!t)return!1;if(e.adaptador.versao===5){let r=t,n=xr(r,o);return n?po(e,t,o,n)?!1:(r.model.change(a=>a.setSelection(n)),r.execute("unlink"),!0):(X(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return po(e,t,o,null)?!1:(e.adaptador.withEdit(t,()=>o.replaceWith(...Array.from(o.childNodes))),!0)}function rs(e,o,t,r){if(!os(e,o))return!1;let n=vr(e,o);if(!n)return!1;if(e.adaptador.versao===5){let a=n,i=xr(a,o);return i?po(e,n,o,i)?!1:(a.model.change(l=>{l.setSelection(i),a.model.insertContent(l.createText(t,{linkHref:r}))}),!0):(X(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return po(e,n,o,null)?!1:(e.adaptador.withEdit(n,()=>{o.setAttribute("href",r),o.setAttribute("data-cke-saved-href",r),o.textContent=t}),!0)}function Du(e,o){let t=[],r=i=>{for(let l of Array.from(i.childNodes))l.nodeType===3?t.push(l):r(l)};r(e);let[n,...a]=t;if(!n){e.textContent=o;return}n.textContent=o;for(let i of a)i.parentNode?.removeChild(i)}function yr(e,o){let t=0,r=[];for(let{a,texto:i}of o){let l=vr(e,a);if(l)if(e.adaptador.versao===5){let s=xr(l,a);if(!s||po(e,l,a,s))continue;r.push({a,texto:i,intervalo:s,ed:l})}else{if(po(e,l,a,null))continue;Du(a,i),t+=1}}let n=r[0]?.ed;return n&&n.model.change(a=>{for(let{a:i,texto:l,intervalo:s}of[...r].reverse()){let c={},d=[...s.getItems?.()??[]].find(m=>typeof m.getAttributes=="function");if(d)for(let[m,y]of d.getAttributes())c[m]=y;c.linkHref=i.getAttribute("href")??"",a.remove(s),a.insertText(l,c,s.start),t+=1}}),t}var Pu="position:fixed;z-index:2147483000;display:flex;gap:10px;align-items:center;max-width:90%;padding:6px 12px;font:13px sans-serif;background:#fff;color:#1155cc;border:1px solid #ccc;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.2);",ns=new WeakMap,Lu=e=>{let o=ns.get(e);if(o)return o;let t={balao:null};return ns.set(e,t),t},Nu=e=>e.length>50?`${e.replace(/^(.{50}[^\s]*).*/,"$1")}...`:e;function as(e){let o=Lu(e),t=v=>X(e.doc,v);function r(v){let g=o.balao;if(g){if(!v){let u=!1;try{u=g.el.matches(":hover")}catch{u=!1}if(u)return}g.el.remove(),o.balao=null}}function n(){if(o.balao)return o.balao.link;let v=e.adaptador.getInstance();return(v?e.adaptador.getSelectionElement(v):null)?.closest("a[href]")??null}async function a(v){try{await(e.areaDeTransferencia??e.win.navigator.clipboard).writeText(v),t("Link copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o link")}}function i(v,g){r(!0);let u=v?.closest?.("a[href]"),x=u?.getAttribute("href")??"";if(!u||!Ee(x))return;let E=f("a",{href:x,target:"_blank",rel:"noopener noreferrer",title:u.textContent??"",style:"color:inherit;text-decoration:underline;"},f("strong",{},Nu(x))),k=(S,_,q)=>f("button",{type:"button",class:S,title:_,style:"background:none;border:0;color:#777;cursor:pointer;font:inherit;padding:0 2px;text-decoration:underline;",onclick:q},_),w=f("div",{class:"linkDisplayPro",style:Pu},E,k("spro-copiar","Copiar",()=>void a(x)),k("spro-editar","Editar",()=>d()),k("spro-remover","Remover",()=>l()));e.doc.body.append(w),o.balao={el:w,link:u};let C=u.getBoundingClientRect?.();if(C){let S=u.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),_=w.getBoundingClientRect?.().width??0,q=Math.max(8,Math.min(C.left+(S?.left??0),(e.win.innerWidth||0)-_-8));w.style.left=`${q}px`,w.style.top=`${C.bottom+(S?.top??0)+4}px`}}function l(v,g){let u=n();u&&(ts(e,u),r(!0))}function s(v,g){let u=n()?.getAttribute("href");u&&Ee(u)&&e.win.open(u,"_blank","noopener,noreferrer")}function c(v,g){let u=n()?.getAttribute("href");u&&a(u)}function d(){let v=n();if(!v)return;let g=f("input",{type:"text",id:"linkProNome",autocomplete:"off"}),u=f("input",{type:"text",id:"linkProUrl",placeholder:"https://",autocomplete:"off",spellcheck:"false"});g.value=v.textContent??"",u.value=v.getAttribute("href")??"";let x=ee(e.doc,{titulo:"Editar link",conteudo:We(Te("Texto do link",g),Te("Endere\xE7o (URL)",u),f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let E=u.value.trim(),k=g.value.trim()||E;if(E==="")return t("Digite um link");if(cr.test(E))return t("O link informado \xE9 inv\xE1lido.");rs(e,v,k,E)&&(r(!0),x.fechar())}},"Salvar")))})}function m(){e.adaptador.versao===5&&e.doc.addEventListener("mousedown",v=>{let g=v.target;if(!g||o.balao?.el.contains(g))return;let u=g.closest?.("a[href]");u&&g.closest(".ck-editor__editable_inline")&&e.checkOpcao("editarlinks")?i(u):r(!1)},!0)}return{globais:{showLinkTips:i,hideLinkTips:v=>r(!1),openLinkPro:s,removeLinkPro:l,copyLinkPro:c,editLinkPro:v=>d(),openDialogLinkPro:d,getDialogLinkPro:()=>{}},iniciar:m}}var is={id:"link-pro",globais:e=>as(e).globais,iniciar:e=>as(e).iniciar()};var kr=300,tt={pausa:500,assentar:900,espia:150,limiteDialogo:8e3},_u="\\d[\\d.\\-]{3,}\\d\\/(?:19|20)\\d{2}-\\d{2}",Ru="00000.000000/0000-00",ss="Converter n\xFAmeros SEI em links";function Ou(e){return String(e).replace(/\d+|\D/g,o=>/\d/.test(o)?`\\d{${o.length}}`:o.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"))}function zu(e){return new RegExp(`\\b(${e.map(o=>`\\d{${o}}`).join("|")})\\b`,"g")}function $u(e){return new RegExp(`(?<![\\w./]|\\d-)(?:${e.join("|")})(?![\\w]|[./-]\\d)`,"g")}function qu(e,o){let t=[];o.processo.lastIndex=0;for(let n=o.processo.exec(e);n!==null;n=o.processo.exec(e))t.push({numero:n[0],tipo:"processo",proprio:n[0]===o.processoAtual,inicio:n.index,fim:n.index+n[0].length});let r=t.slice();o.documento.lastIndex=0;for(let n=o.documento.exec(e);n!==null;n=o.documento.exec(e)){let a=n.index,i=a+n[0].length;r.some(l=>a<l.fim&&i>l.inicio)||t.push({numero:n[0],tipo:"documento",proprio:!1,inicio:a,fim:i})}return t.sort((n,a)=>n.inicio-a.inicio)}function Er(e){let o={};for(let t of e)o[t.numero]=(o[t.numero]??0)+1;return o}function ju(e,o,t){let r=e.slice(Math.max(0,o-40),o).replace(/\s+/g," "),n=e.slice(t,t+40).replace(/\s+/g," ");return`${o>40?"...":""}${r}\u2039${e.slice(o,t)}\u203A${n}${t+40<e.length?"...":""}`}function Bu(e){let o=[],t=n=>{let a=n.pai??n.no,i=o.indexOf(a);return i===-1&&(o.push(a),i=o.length-1),i};return e.map(n=>({oc:n,chave:t(n)})).sort((n,a)=>n.chave!==a.chave?n.chave-a.chave:a.oc.inicio-n.oc.inicio).map(n=>n.oc)}var ls=e=>e===1?"n\xFAmero":"n\xFAmeros";function cs(e){return typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked")}function ds(e,o){e.checked=o,o?e.setAttribute("checked","checked"):e.removeAttribute("checked")}var Cr=e=>new Promise(o=>setTimeout(o,e)),rt=(e,o)=>String(e).slice(0,o),us={id:"link-sei-lote",globais(e){let o=e.adaptador,t=e.win,r=A=>X(e.doc,A),n=()=>o.versao===5,a=!1,i=()=>e.win.location?.search??"";function l(){let A=t.dadosProcessoPro??{};if(A.propProcesso)return A;try{let p=new URLSearchParams(i()).get("id_procedimento"),h=typeof t.sessionStorageRestorePro=="function"?t.sessionStorageRestorePro("dadosSessionProcessoPro"):null;if(p&&Array.isArray(h)){for(let b of h)if(b?.propProcesso&&String(b.propProcesso.hdnIdProcedimento)===p)return b}}catch{}return A}function s(){let A=[],p=l().listDocumentos;for(let h of Array.isArray(p)?p:[]){let b=String(h?.nr_sei??"").replace(/\D/g,"");b.length>=5&&b.length<=12&&!A.includes(b.length)&&A.push(b.length)}return A.length?A.sort((h,b)=>h-b):[7,8]}function c(){let A=l().propProcesso;return A?String(A.txtProtocoloExibir||A.hdnProtocoloFormatado||"").trim():""}function d(){let A=c(),p=[_u];A.replace(/\D/g,"").length>=8&&p.unshift(Ou(A));let h=s();return{tamanhos:h,processoAtual:A,exemploProcesso:A||Ru,documento:zu(h),processo:$u(p)}}let m=(A,p)=>qu(A,p).map(h=>({...h,trecho:ju(A,h.inicio,h.fim)}));function y(A){let p=[];try{p=Array.from(A.model.document.getRootNames())}catch{return[]}let h=e.win.INFRA_EDITOR_CONFIG?.rootsAttributes;return p.filter(b=>{if(b==="$graveyard"||h?.[b]?.somenteLeitura)return!1;let M=null;try{M=A.ui?.getEditableElement?.(b)}catch{M=null}return M??=e.doc.getElementById(b),!M?.classList.contains("ck-read-only")})}function v(A,p){let h=[];for(let b of y(A)){let M=A.model.document.getRoot(b);if(!M)continue;let T=A.model.createRangeIn(M).getItems();for(let I=T.next();!I.done;I=T.next()){let D=I.value;if(!D.is?.("$textProxy"))continue;let P=D.textNode?.parent,L=D.startOffset??0;for(let R of m(String(D.data??""),p))h.push({...R,pai:P,inicio:L+R.inicio,fim:L+R.fim})}}return h}function g(A){let p=o.getAllInstances().filter(h=>!o.somenteLeitura(h)&&!!o.getBodyContainer(h));return p.length?p:o.somenteLeitura(A)?[]:[A]}function u(A,p){for(let h of Array.from(A.childNodes))if(h.nodeType===3)p.push(h);else if(h.nodeType===1){let b=h.tagName.toLowerCase();b!=="a"&&b!=="script"&&b!=="style"&&u(h,p)}}function x(A,p){let h=[];for(let b of g(A)){let M=o.getBodyContainer(b);if(!M?.ownerDocument)continue;let T=[];u(M,T);for(let I of T)for(let D of m(I.nodeValue??"",p))h.push({...D,inst:b,no:I})}return h}let E=(A,p)=>n()?v(A,p):x(A,p);function k(A){return n()?y(A).length===0:g(A).length===0}async function w(A){let p=t.INFRA_EDITOR_CONFIG?.sei?.urlBuscarProtocoloSei;if(!p)return{erro:"O SEI n\xE3o exp\xF4s o endere\xE7o de consulta de protocolo"};try{let h=new URLSearchParams(i()),b=`idProtocoloDigitado=${encodeURIComponent(A)}&idProcedimento=${encodeURIComponent(h.get("id_procedimento")??"")}&idDocumento=${encodeURIComponent(h.get("id_documento")??"")}`,T=await(e.fetch??e.win.fetch.bind(e.win))(new URL(p,e.win.location.href).href,{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"},body:b}),I=new TextDecoder("iso-8859-1").decode(await T.arrayBuffer()),D=new e.win.DOMParser().parseFromString(I,"text/xml"),P=D.querySelector("erro");if(P)return{erro:P.getAttribute("descricao")||"Protocolo n\xE3o encontrado."};let L={};for(let R of Array.from(D.querySelectorAll("complemento")))L[R.getAttribute("nome")??""]=R.textContent??"";return L.IdProtocolo?{idProtocolo:L.IdProtocolo,formatado:L.ProtocoloFormatado||A,identificacao:L.Identificacao||""}:{erro:"Resposta do SEI sem o identificador do protocolo"}}catch(h){return{erro:`Falha ao consultar o SEI: ${rt(h,80)}`}}}async function C(A,p){let h=await w(p.numero);return h.erro||A.model.change(b=>{let M=b.createRange(b.createPositionAt(p.pai,p.inicio),b.createPositionAt(p.pai,p.fim)),T=b.createElement("SEILink",{id:`lnkSei${h.idProtocolo}`,text:h.formatado??p.numero});b.remove(M),b.insert(T,b.createPositionAt(p.pai,p.inicio))}),h}function S(A,p){let h=p.inst??A,b=t.CKEDITOR?.dom;if(!b||!p.no)throw new Error("CKEditor 4 indispon\xEDvel");h.focus();let M=new b.range(h.document),T=new b.text(p.no);M.setStart(T,p.inicio),M.setEnd(T,p.fim),h.getSelection()?.selectRanges([M]),o.execCommand(p.inst??A,"linkseiDialog")}async function _(){let A=Date.now()+tt.limiteDialogo,p=()=>{try{return t.CKEDITOR?.dialog?.getCurrent()??null}catch{return null}};for(;p()&&Date.now()<=A;)await Cr(tt.espia);try{p()?.hide()}catch{}}async function q(A){let p=t.alert,h=[];t.alert=b=>{h.push(String(b))};try{return{resultado:await A(),avisos:h}}finally{t.alert=p}}function $(A,p,h,b,M){let T=Er(E(A,d()));for(let L of Object.keys(M))T[L]&&(T[L]=Math.max(0,T[L]-(M[L]??0)));let I=new Set(h.map(L=>L.numero)),D=b.length?String(b[0]).replace(/\s+/g," ").trim():"O SEI n\xE3o converteu este n\xFAmero",P=0;for(let L of p)(T[L.numero]??0)>0&&(T[L.numero]=(T[L.numero]??0)-1,P++,I.has(L.numero)||(h.push({numero:L.numero,motivo:D}),I.add(L.numero)));return{total:p.length,falhas:h,semLink:P}}async function z(A,p,h){let b=Bu(p),M=[],T=async()=>{for(let I of b){if(n()){let D=await C(A,I);D.erro&&M.push({numero:I.numero,motivo:D.erro})}else try{S(A,I),await _()}catch(D){M.push({numero:I.numero,motivo:rt(D,90)})}await Cr(tt.pausa)}};try{let I=await q(T);return await Cr(tt.assentar),$(A,b,M,I.avisos,h)}catch(I){return $(A,b,M.concat([{numero:"-",motivo:rt(I,90)}]),[],h)}}function j(A,p){let h=0,b=0;for(let T of A)T.tipo==="processo"&&b++;h=A.length-b;let M=[];return h&&M.push(f("strong",{},String(h)),` de documento (${p.tamanhos.join(" ou ")} d\xEDgitos, como os documentos deste processo)`),b&&(M.length&&M.push(" e "),M.push(f("strong",{},String(b))," de processo")),M}function V(A){let p=A.total-A.semLink,h=M=>`${M} ${M===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}`;if(!A.falhas.length){r(`${h(p)} em link.`);return}let b=f("div",{class:"spro-resultados",id:"linkSeiLoteFalhas"},...A.falhas.map(M=>f("div",{class:"spro-resultado"},f("div",{class:"spro-resultado-topo"},f("div",{class:"spro-resultado-titulo"},M.numero,f("span",{class:"spro-selo aviso"},M.motivo))))));ee(e.doc,{titulo:ss,largura:560,conteudo:ne(f("div",{id:"linkSeiLoteResumo"},de(`${p} de ${A.total} ${A.total===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}.`)),f("p",{class:"spro-subtitulo"},"Ficaram sem link"),b)})}function G(A,p,h,b,M){let T=p.some(J=>J.proprio),I=p.map((J,ge)=>be({class:"linkSeiLoteItem","data-i":String(ge),...J.proprio?{}:{checked:"checked"}},f("span",{class:"spro-item-corpo"},f("b",{},J.numero),f("small",{},J.proprio?"este processo":J.tipo),f("span",{class:"spro-trecho"},J.trecho)))),D=f("div",{class:"spro-checklist",id:"linkSeiLoteLista"},...I),P=()=>Array.from(D.querySelectorAll("input.linkSeiLoteItem")),L=f("span",{id:"linkSeiLoteContagem",class:"spro-dica"}),R=()=>{let J=P().filter(cs).length;L.textContent=`${J} de ${p.length} marcados`};D.addEventListener("change",R),R();let B=$e("Marcar todos",()=>{for(let J of P())ds(J,!0);R()},{id:"linkSeiLoteTodos"}),Q=$e("Desmarcar todos",()=>{for(let J of P())ds(J,!1);R()},{id:"linkSeiLoteNenhum"}),Z=f("button",{type:"button",class:"spro-botao primario",id:"linkSeiLoteConverter"},"Converter"),re=ne(de("Encontrei ",f("strong",{},String(p.length)),` ${ls(p.length)} neste texto: `,...j(p,h),"."),de(`Desmarque o que n\xE3o for documento ou processo do SEI.${T?" O n\xFAmero deste pr\xF3prio processo vem desmarcado.":""} Cada n\xFAmero marcado \xE9 uma consulta ao servidor.`),M>0?de(`Foram listadas as primeiras ${kr} ocorr\xEAncias; converta e abra de novo para tratar as ${M} restantes.`):null,f("div",{class:"spro-barra"},f("div",{class:"spro-linha"},B,Q),L),D,f("div",{class:"spro-barra fim"},Z));re.id="linkSeiLoteBox";let ce=ee(e.doc,{titulo:ss,largura:620,conteudo:re});Z.addEventListener("click",()=>{let J=P().filter(cs).map(pe=>p[Number.parseInt(pe.getAttribute("data-i")??"",10)]).filter(pe=>!!pe);if(ce.fechar(),!J.length)return;let ge=Er(J),ie={};for(let pe of Object.keys(b))ie[pe]=(b[pe]??0)-(ge[pe]??0);a=!0,r(`Convertendo ${J.length} ${ls(J.length)}...`),z(A,J,ie).then(V).catch(pe=>r(`N\xE3o foi poss\xEDvel converter: ${rt(pe,90)}`)).finally(()=>{a=!1})})}function Y(A){let p=o.getInstance(A);if(!p)return;if(a){r("J\xE1 h\xE1 uma convers\xE3o em andamento. Aguarde o fim para iniciar outra.");return}if(k(p)){o.recusarEscrita();return}let h=d(),b=E(p,h);if(!b.length){r(`Nenhum n\xFAmero de documento (${h.tamanhos.join(" ou ")} d\xEDgitos) ou de processo (como ${h.exemploProcesso}) foi encontrado no texto. Os que j\xE1 s\xE3o link n\xE3o entram na conta.`);return}let M=Er(b),T=Math.max(0,b.length-kr);T&&(b=b.slice(0,kr)),G(p,b,h,M,T)}return{converterNumerosSeiEmLotePro:Y}}};var ps="spro_estilos_frequentes_v1";function mo(e){if(!e)return{};try{let o=e.getItem(ps);if(!o)return{};let t=JSON.parse(o);if(!t||typeof t!="object"||Array.isArray(t))return{};let r={};for(let[n,a]of Object.entries(t))if(typeof a=="number"&&a>0)r[n]={count:Math.floor(a),last:0};else if(a&&typeof a=="object"){let i=a;typeof i.count=="number"&&i.count>0&&(r[n]={count:Math.floor(i.count),last:typeof i.last=="number"?i.last:0})}return r}catch{return{}}}function go(e,o,t=Date.now()){let r=String(e??"").trim();if(!r||!o)return;let n=mo(o);n[r]={count:(n[r]?.count??0)+1,last:t};try{o.setItem(ps,JSON.stringify(n))}catch{}}function To(e,o,t=8){let r=[],n=new Set;for(let c of e){let d=String(c??"").trim();!d||n.has(d)||(n.add(d),r.push(d))}let a=new Map(r.map((c,d)=>[c,d])),i=t>0?r.filter(c=>(o[c]?.count??0)>0):[];i.sort((c,d)=>{let m=o[c],y=o[d];return y.count-m.count||y.last-m.last||(a.get(c)??0)-(a.get(d)??0)});let l=i.slice(0,t),s=new Set(l);return{frequentes:l,outros:r.filter(c=>!s.has(c))}}var ue="spro-mini-toolbar",ms="seipro-mini-toolbar-css",fo=8,gs=10,Hu=160,nt={left:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],center:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],right:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],justify:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]]},bo={seta:{formas:[["path",{d:"m6 9 6 6 6-6"}]],traco:"2"},outdent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m7 9.5-3 2.5 3 2.5"}]]},indent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m4 9.5 3 2.5-3 2.5"}]]},numberedList:{formas:[["path",{d:"M10 6h10M10 12h10M10 18h10"}],["path",{d:"M4 6h1.5v4M4 10h3M4 15.5c0-.8.7-1.5 1.5-1.5s1.5.6 1.5 1.4c0 1-3 2.6-3 2.6h3"}]]},bulletedList:{formas:[["path",{d:"M9 6h11M9 12h11M9 18h11"}],["circle",{cx:"5",cy:"6",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"12",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"18",r:"1.1",fill:"currentColor",stroke:"none"}]]},bold:{formas:[["path",{d:"M7 5h6a3.5 3.5 0 0 1 0 7H7z"}],["path",{d:"M7 12h7a3.5 3.5 0 0 1 0 7H7z"}]],traco:"2.2"},italic:{formas:[["path",{d:"M10 5h8M6 19h8M14 5l-4 14"}]],traco:"1.9"},underline:{formas:[["path",{d:"M7 5v6a5 5 0 0 0 10 0V5"}],["path",{d:"M5 19h14"}]]},left:{formas:nt.left},center:{formas:nt.center},right:{formas:nt.right},justify:{formas:nt.justify},corTexto:{formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#cc0000",stroke:"none"}]],traco:"2"},corFundo:{formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#f1c232",stroke:"none"}]]}},Qu=[{nome:"Autom\xE1tico",valor:""},{nome:"Preto",valor:"#000000"},{nome:"Cinza escuro",valor:"#434343"},{nome:"Cinza",valor:"#666666"},{nome:"Vermelho escuro",valor:"#990000"},{nome:"Vermelho",valor:"#cc0000"},{nome:"Laranja",valor:"#e69138"},{nome:"Verde",valor:"#38761d"},{nome:"Azul",valor:"#1155cc"},{nome:"Azul escuro",valor:"#0b5394"},{nome:"Roxo",valor:"#674ea7"}],Fu=[{nome:"Sem cor",valor:""},{nome:"Amarelo",valor:"#ffff00"},{nome:"Amarelo suave",valor:"#fff2cc"},{nome:"Verde suave",valor:"#d9ead3"},{nome:"Ciano suave",valor:"#d0e0e3"},{nome:"Azul suave",valor:"#cfe2f3"},{nome:"Roxo suave",valor:"#d9d2e9"},{nome:"Rosa suave",valor:"#f4cccc"},{nome:"Cinza claro",valor:"#e6e6e6"}],Do={bold:{ck5:"bold",ck4:"bold",titulo:"Negrito"},italic:{ck5:"italic",ck4:"italic",titulo:"It\xE1lico"},underline:{ck5:"underline",ck4:"underline",titulo:"Sublinhado"},numberedList:{ck5:"numberedList",ck4:"numberedlist",titulo:"Lista numerada"},bulletedList:{ck5:"bulletedList",ck4:"bulletedlist",titulo:"Lista com marcadores"},outdent:{ck5:"outdent",ck4:"outdent",titulo:"Diminuir recuo"},indent:{ck5:"indent",ck4:"indent",titulo:"Aumentar recuo"}};function Uu(e,o,t,r,n){let a=o||260,i=t||70,l=e.left+e.width/2-a/2;l=Math.max(fo,Math.min(l,Math.max(fo,r-a-fo)));let s=e.top-i-gs,c=s>=fo?s:Math.min(e.bottom+gs,Math.max(fo,n-i-fo));return{left:Math.round(l),top:Math.round(c)}}var Gu=[`#${ue} { --mb-fundo: var(--spro-fundo, #ffffff); --mb-hover: var(--spro-fundo-3, #edf2fa); --mb-ativo-fundo: var(--spro-destaque-medio, #d3e3fd); --mb-ativo-cor: var(--spro-destaque, #0b57d0); --mb-texto: var(--spro-texto, #202124); --mb-suave: var(--spro-suave, #5f6368); --mb-borda: var(--spro-borda, #dadce0); position: fixed; z-index: calc(var(--ck-z-panel, 1000) - 1); display: none; flex-direction: column; gap: 3px; padding: 5px 6px; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 12px; box-shadow: 0 6px 22px rgba(0,0,0,.16); font: 500 12px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; user-select: none; }`,`html.dark-mode #${ue}, .dark-mode #${ue}, [data-spro-tema="escuro"] #${ue} { --mb-fundo: var(--spro-fundo, #1f242b); --mb-hover: var(--spro-fundo-3, #2d343e); --mb-ativo-fundo: var(--spro-destaque-medio, rgba(121,172,255,.22)); --mb-ativo-cor: var(--spro-destaque, #79acff); --mb-texto: var(--spro-texto, #e6edf3); --mb-suave: var(--spro-suave, #9aa4b2); --mb-borda: var(--spro-borda, #363e49); box-shadow: 0 8px 24px rgba(0,0,0,.45); }`,`#${ue}.spro-mb-visivel { display: flex; }`,`#${ue} .spro-mb-linha { display: flex; align-items: center; gap: 2px; }`,`#${ue} .spro-mb-sep { width: 1px; height: 18px; background: var(--mb-borda); margin: 0 3px; flex: none; }`,`#${ue} .spro-mb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 3px; height: 28px; min-width: 28px; padding: 0 5px; border: 1px solid transparent; border-radius: 7px; background: transparent; color: var(--mb-texto); cursor: pointer; font: inherit; }`,`#${ue} .spro-mb-btn:hover:not(:disabled) { background: var(--mb-hover); }`,`#${ue} .spro-mb-btn:disabled { opacity: .4; cursor: default; }`,`#${ue} .spro-mb-btn.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${ue} .spro-mb-btn svg { width: 16px; height: 16px; flex: none; }`,`#${ue} .spro-mb-btn svg.spro-mb-caret { width: 11px; height: 11px; opacity: .75; }`,`#${ue} .spro-mb-estilo { min-width: 118px; max-width: 156px; justify-content: space-between; padding: 0 7px; border-color: var(--mb-borda); border-radius: 8px; }`,`#${ue} .spro-mb-estilo-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; flex: 1; }`,`#${ue} .spro-mb-popover { position: absolute; top: calc(100% + 5px); left: 0; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.2); padding: 6px; }`,`#${ue}.spro-mb-embaixo .spro-mb-popover { top: auto; bottom: calc(100% + 5px); }`,`#${ue} .spro-mb-lista-estilos { width: 240px; max-height: 240px; overflow-y: auto; overscroll-behavior: contain; }`,`#${ue} .spro-mb-grupo-titulo { display: block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--mb-suave); padding: 6px 8px 3px; }`,`#${ue} .spro-mb-item-estilo { display: block; box-sizing: border-box; width: 100%; min-height: 28px; margin: 1px 0; text-align: left; border: 0; border-radius: 6px; background: transparent; color: var(--mb-texto); padding: 5px 8px; font: 400 12.5px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`,`#${ue} .spro-mb-item-estilo:hover, #${ue} .spro-mb-item-estilo:focus-visible { background: var(--mb-hover); }`,`#${ue} .spro-mb-item-estilo.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${ue} .spro-mb-grade-cores { display: grid; grid-template-columns: repeat(5, 22px); gap: 5px; }`,`#${ue} .spro-mb-cor { width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--mb-borda); cursor: pointer; padding: 0; }`,`#${ue} .spro-mb-cor-limpar { grid-column: 1 / -1; height: 24px; border-radius: 6px; border: 1px solid var(--mb-borda); background: transparent; color: var(--mb-texto); font-size: 11px; cursor: pointer; }`,`#${ue} .spro-mb-alinhar { display: flex; gap: 3px; }`].join(`
`);function Vu(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function fs(e,o,t){try{if(e===5){let n=o?.commands?.get?.(Do[t].ck5);return{habilitado:!!n?.isEnabled,ativo:!!n?.value}}let r=o?.getCommand?.(Do[t].ck4);return!r||o.readOnly?{habilitado:!1,ativo:!1}:{habilitado:r.state!==0,ativo:r.state===1}}catch{return{habilitado:!1,ativo:!1}}}function xs(e){let o=[];try{e?.getStylesSet?.(t=>{Array.isArray(t)&&(o=t)})}catch{}return o.filter(t=>typeof t?.name=="string"&&t.name.trim())}function bs(e,o){let t={nomes:[],atual:"",habilitado:!1};try{if(e.adaptador.versao===5){let l=o?.commands?.get?.("estilo"),s=Vu(o,"EstiloEditing");if(l&&s?.getEstilosPermitidos){let m=o.model.document.selection.anchor?.root?.rootName,y=s.getEstilosPermitidos(m).map(v=>v.nome);return{nomes:y,atual:typeof l.value=="string"?l.value:"",habilitado:!!l.isEnabled&&y.length>0}}let c=o?.commands?.get?.("style"),d=o?.config?.get?.("style.definitions");if(c&&Array.isArray(d)){let m=d.map(v=>v?.name).filter(v=>typeof v=="string"&&!!v),y=Array.isArray(c.value)&&typeof c.value[0]=="string"?c.value[0]:"";return{nomes:m,atual:y,habilitado:!!c.isEnabled&&m.length>0}}return t}let r=xs(o),a=(e.adaptador.getSelectionParagraph(o)?.getAttribute("class")??"").trim().split(/\s+/)[0]??"",i=a?r.find(l=>l.attributes?.class===a)?.name??a:"";return{nomes:r.map(l=>l.name),atual:i,habilitado:!o?.readOnly&&r.length>0}}catch{return t}}function Wu(e,o,t){try{if(e.adaptador.versao===5){let i=o?.commands?.get?.("estilo");if(i)return i.isEnabled?(o.execute("estilo",t),o.editing?.view?.focus?.(),i.value===t):!1;let l=o?.commands?.get?.("style");return l?.isEnabled?(o.execute("style",{styleName:t}),o.editing?.view?.focus?.(),Array.isArray(l.value)&&l.value.includes(t)):!1}if(o?.readOnly)return!1;let r=xs(o).find(i=>i.name===t);if(!r)return!1;e.adaptador.withEdit(o,()=>e.adaptador.applyStyle(o,r));let n=r.attributes?.class,a=!n||(e.adaptador.getSelectionParagraph(o)?.classList.contains(n)??!1);return a&&e.verifyOpcao("estilosfrequentes")&&go(t,e.win.localStorage),a}catch{return!1}}function Yu(e,o,t,r){if(e.adaptador.versao===5){if(!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled)return;o.execute(t==="fundo"?"fontBackgroundColor":"fontColor",r?{value:r}:{});return}let n=e.win.CKEDITOR?.style;if(!n||o?.readOnly)return;let a=t==="fundo"?"background-color":"color";e.adaptador.withEdit(o,()=>{r?o.applyStyle(new n({element:"span",styles:{[a]:r}})):o.removeStyle(new n({element:"span",styles:{[a]:"#(color)"}},{color:"inherit"}))})}function hs(e,o,t){try{if(e.adaptador.versao===5)return!!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled;let r=t==="fundo"?"BGColor":"TextColor";return!o?.readOnly&&!!e.win.CKEDITOR?.style&&!!(o?.ui?.items?.[r]??o?.ui?.get?.(r))}catch{return!1}}var vs="http://www.w3.org/2000/svg";function Ku(e){let o=e.doc,t=e.adaptador,r=null,n=null,a=null,i=null,l=null,s=!1,c=[],d=new WeakSet,m=!1;function y(){!s||m||(m=!0,setTimeout(()=>{if(m=!1,!!s)try{C()}catch{}},0))}function v(A){if(!(!A||typeof A!="object"||d.has(A)))try{t.on(A,"change",y),d.add(A)}catch{}}function g(A,p){let h=o.createElementNS(vs,"svg"),b={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":A.traco??"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false"};p&&(b.class=p);for(let[M,T]of Object.entries(b))h.setAttribute(M,T);for(let[M,T]of A.formas){let I=o.createElementNS(vs,M);for(let[D,P]of Object.entries(T))I.setAttribute(D,P);h.appendChild(I)}return h}function u(A){A.addEventListener("mousedown",p=>{p.preventDefault(),p.stopPropagation()})}function x(A,p,h,b="",M=!1){let T=o.createElement("button");return T.type="button",T.className=`spro-mb-btn${b?` ${b}`:""}`,T.title=A,T.setAttribute("aria-label",A),u(T),T.addEventListener("click",I=>{I.preventDefault(),I.stopPropagation(),T.disabled||h(T)}),p&&T.appendChild(g(p)),M&&T.appendChild(g(bo.seta,"spro-mb-caret")),T}function E(){n?.remove(),n=null}function k(A,p){let h=n?.__ancora===A;if(E(),h||!r)return;let b=o.createElement("div");b.className="spro-mb-popover",b.__ancora=A,u(b),p(b),r.appendChild(b),n=b;let M=Math.max(0,(r.offsetWidth||0)-(b.offsetWidth||0));b.style.left=`${Math.min(A.offsetLeft||0,M)}px`}function w(){if(!a||!i)return;let A=bs(e,l);a.textContent=A.atual||"Estilo",i.disabled=!A.habilitado}function C(){for(let A of c)A();w()}function S(A){E();let{habilitado:p}=fs(t.versao,l,A);if(p){try{t.versao===5?l.execute(Do[A].ck5):l.execCommand(Do[A].ck4)}catch(h){console.warn("[SEIPro] mini barra:",h)}C()}}function _(A){let p=x(Do[A].titulo,bo[A],()=>S(A));return p.dataset.comando=A,c.push(()=>{let h=fs(t.versao,l,A);p.disabled=!h.habilitado,p.classList.toggle("is-active",h.ativo),p.setAttribute("aria-pressed",String(h.ativo))}),p}function q(A){k(A,p=>{let h=o.createElement("div");h.className="spro-mb-lista-estilos",h.setAttribute("role","listbox");let{nomes:b,atual:M}=bs(e,l),T=e.verifyOpcao("estilosfrequentes")?To(b,mo(e.win.localStorage)):{frequentes:[],outros:b},I=(D,P)=>{if(P.length){if(D){let L=o.createElement("div");L.className="spro-mb-grupo-titulo",L.textContent=D,h.appendChild(L)}for(let L of P){let R=o.createElement("button");R.type="button",R.className=`spro-mb-item-estilo${L===M?" is-active":""}`,R.setAttribute("role","option"),R.textContent=L,R.title=L,u(R),R.addEventListener("click",B=>{B.preventDefault(),B.stopPropagation(),E(),Wu(e,l,L)&&C()}),h.appendChild(R)}}};T.frequentes.length?(I("Mais usados",T.frequentes),I("Demais estilos",T.outros)):I("",T.outros),p.appendChild(h)})}function $(A,p){k(A,h=>{let b=o.createElement("div");b.className="spro-mb-grade-cores";for(let M of p==="fundo"?Fu:Qu){let T=o.createElement("button");T.type="button",M.valor?(T.className="spro-mb-cor",T.style.backgroundColor=M.valor,T.title=M.nome,T.setAttribute("aria-label",M.nome)):(T.className="spro-mb-cor-limpar",T.textContent=M.nome),u(T),T.addEventListener("click",I=>{I.preventDefault(),I.stopPropagation(),E(),Yu(e,l,p,M.valor)}),b.appendChild(T)}h.appendChild(b)})}function z(A){let p=[["left","Alinhar \xE0 esquerda"],["center","Centralizar"],["right","Alinhar \xE0 direita"],["justify","Justificar"]];k(A,h=>{let b=o.createElement("div");b.className="spro-mb-alinhar";for(let[M,T]of p)b.appendChild(x(T,bo[M],()=>{E(),e.win.setAlignText?.(null,M)}));h.appendChild(b)})}function j(){if(r?.isConnected)return r;if(!o.getElementById(ms)){let D=o.createElement("style");D.id=ms,D.textContent=Gu,(o.head||o.documentElement).appendChild(D)}c.length=0;let A=o.createElement("div");A.id=ue,A.setAttribute("data-spro-ui",""),A.setAttribute("role","toolbar"),A.setAttribute("aria-label","Formata\xE7\xE3o r\xE1pida"),u(A);let p=()=>{let D=o.createElement("span");return D.className="spro-mb-sep",D},h=o.createElement("div");h.className="spro-mb-linha",i=x("Estilo do par\xE1grafo",null,D=>q(D),"spro-mb-estilo",!0),a=o.createElement("span"),a.className="spro-mb-estilo-txt",a.textContent="Estilo",i.insertBefore(a,i.firstChild),h.append(i,p(),_("outdent"),_("indent"),p(),_("numberedList"),_("bulletedList"));let b=o.createElement("div");b.className="spro-mb-linha";let M=x("Alinhar texto",bo.justify,D=>z(D),"",!0);c.push(()=>{M.disabled=typeof e.win.setAlignText!="function"});let T=x("Cor de fundo",bo.corFundo,D=>$(D,"fundo"),"",!0),I=x("Cor do texto",bo.corTexto,D=>$(D,"texto"),"",!0);return c.push(()=>{T.disabled=!hs(e,l,"fundo"),I.disabled=!hs(e,l,"texto")}),b.append(_("bold"),_("italic"),_("underline"),p(),M,p(),T,I),A.append(h,b),o.body.appendChild(A),r=A,A}function V(){E(),r?.classList.remove("spro-mb-visivel"),s=!1}function G(A,p){l=A,v(A);let h=j();E(),C(),h.classList.add("spro-mb-visivel");let b=e.win.innerWidth||1200,M=e.win.innerHeight||800,T=Uu(p,h.offsetWidth||268,h.offsetHeight||72,b,M);h.style.left=`${T.left}px`,h.style.top=`${T.top}px`,h.classList.toggle("spro-mb-embaixo",T.top>M/2),s=!0}function Y(A){let p=A===o?e.win.getSelection?.():A.getSelection?.();if(!p||p.rangeCount===0||p.isCollapsed||!String(p).trim())return null;let h=p.anchorNode,b=h?.nodeType===1?h:h?.parentElement??null;if(!b)return null;let M=null,T=null;if(t.versao===5){if(!b.closest(".ck-editor__editable_inline")||b.closest(".ck-read-only, .infra-editor__readonly")||(M=t.getInstance(),!M||t.somenteLeitura(M)))return null}else{if(M=t.getAllInstances().find(R=>t.getBodyContainer(R)?.ownerDocument===A)??null,!M||t.somenteLeitura(M))return null;T=A.defaultView?.frameElement??null}let I=p.getRangeAt(0).getBoundingClientRect?.();if(!I||I.width===0&&I.height===0)return null;let D=T?.getBoundingClientRect?.(),P=D?.left??0,L=D?.top??0;return{ed:M,rect:{left:I.left+P,top:I.top+L,bottom:I.bottom+L,width:I.width,height:I.height}}}return{get elemento(){return r},get visivel(){return s},mostrar:G,ocultar:V,avaliar(A){let p=Y(A);p?G(p.ed,p.rect):V()}}}function Zu(e,o,t){let r=n=>!!o.elemento&&!!n&&o.elemento.contains(n);e.addEventListener("mouseup",n=>{r(n.target)||t(e)},!0),e.addEventListener("keyup",n=>{let a=n;if(a.key==="Escape")return o.ocultar();a.shiftKey||(a.ctrlKey||a.metaKey)&&(a.key==="a"||a.key==="A")?t(e):o.visivel&&o.ocultar()},!0),e.addEventListener("mousedown",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0),e.defaultView?.addEventListener("scroll",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0)}var ys={id:"mini-toolbar",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("minibarraeditor"))return;let o=e.win;if(o.__sproMiniBarra)return;let t=Ku(e);o.__sproMiniBarra=t;let r=null,n=c=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{t.avaliar(c)}catch{t.ocultar()}},Hu)},a=new WeakSet,i=c=>{!c||a.has(c)||(a.add(c),Zu(c,t,n))};if(i(e.doc),e.adaptador.versao===5)return;let l=new WeakSet,s=()=>{for(let c of e.adaptador.getAllInstances())i(e.adaptador.getBodyContainer(c)?.ownerDocument),!l.has(c)&&(l.add(c),e.adaptador.on(c,"contentDom",s))};s()}};function Ju(e,o){return`<p class="Texto_Alinhado_Esquerda">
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
`}var ks='style[data-style="seipro-watermark"]';function Xu(e){return!(e.textContent??"").replace(/[\s\u00a0]/g,"")&&!e.querySelector("img, table, hr, .minutaAncora")}function wr(e){if(e.querySelector(".minutaAncora"))return 0;let o=Array.from(e.querySelectorAll(ks));for(let t of o){let r=t.closest("p");t.remove(),r&&Xu(r)&&r.remove()}return o.length}var Es={id:"minuta-watermark",iniciar(e){let o=e.adaptador,t=e.win,r=null,n=a=>{if(!(o.versao===4&&o.somenteLeitura(a)||o.findInBody(a,ks).length===0||o.findInBody(a,".minutaAncora").length>0)){if(o.versao===4){let i=o.getBodyContainer(a);i&&o.withEdit(a,()=>wr(i))}else o.transformBodyHtml(a,i=>{let l=e.win.DOMParser??globalThis.DOMParser,s=new l().parseFromString(`<!doctype html><html><body>${i}</body></html>`,"text/html");return wr(s.body),s.body.innerHTML});t.enableButtonSavePro?.()}};for(let a of o.getAllInstances())o.on(a,"change",()=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{n(a)}catch{}},300)})},globais(e){let o=e.adaptador,t=e.win;function r(d,m){let y=e.win.DOMParser??globalThis.DOMParser,v=new y().parseFromString(`<!doctype html><html><body>${d}</body></html>`,"text/html");return m(v.body),v.body.innerHTML}function n(d,m){o.transformBodyHtml(d,y=>r(y,v=>{for(let g of Array.from(v.querySelectorAll(m))){let u=g.closest("p");u?.parentNode?u.parentNode.removeChild(u):g.parentNode?.removeChild(g)}wr(v)}))}function a(){try{let d=t.dadosProcessoPro?.listDocumentos;if(!Array.isArray(d))return null;let m=new URL(e.win.location.href).searchParams.get("id_documento"),y=d.find(v=>v.id_protocolo===m)?.documento;return typeof y=="string"?y:null}catch{return null}}function i(d,m,y="minuta"){let v=o.getInstance();if(!v)return;let u=(a()?.toLowerCase().includes("modelo")??!1)||y==="modelo"?"MODELO":"MINUTA",x=Ju(u,m);o.transformBodyHtml(v,E=>x+(E||"")),t.enableButtonSavePro?.()}function l(d){setTimeout(()=>{let m=o.findInBody(d,".minutaAncora")[0];if(!m)return;let y=[0,1,0,1];y.forEach((v,g)=>{setTimeout(()=>{m.style.opacity=String(v)},100*(g+1))}),setTimeout(()=>m.style.removeProperty("opacity"),100*(y.length+1)),m.scrollIntoView?.()},0)}function s(d){let m=o.getInstance(d);if(!m)return;let y=o.findInBody(m,".minutaAncora");if(y.length===0){i(null,"manual");return}let g=y.map(u=>u.textContent??"").join("").includes("MINUTA")?"modelo":"minuta";n(m,".minutaAncora"),i(null,"manual",g),l(m)}function c(){let d=o.getInstance();if(!d)return;a()?.toLowerCase().includes("minuta")?o.findInBody(d,".minutaAncora").length===0&&i(null,"auto"):o.findInBody(d,'.minutaAncora[data-type="auto"]').length>0&&n(d,'.minutaAncora[data-type="auto"]')}return{getMinutaWatermark:s,insertMinutaWatermark:i,insertAutomaticMinutaWatermark:c}}};function Ar(e){let o=x=>te(x),t=x=>x!=="",r=t(e.nome)?`, ${o(eo(e.nome.trim()))}`:"",n=o(e.sobrenome.toUpperCase()),a=t(e.titulo)?`. <strong>${o(eo(e.titulo.trim()))}</strong>`:"",i=t(e.edicao)?`. ${o(e.edicao)}. ed.`:"",l=t(e.local)?`, ${o(eo(e.local.trim()))}`:"",s=t(e.editora)?`: ${o(eo(e.editora.trim()))}`:"",c=t(e.ano)?`, ${o(e.ano)}`:"",d=t(e.volume)?`, v. ${o(e.volume)}`:"",m=t(e.paginas)?`. p.${o(e.paginas)}`:"",y=t(e.link)&&Ee(e.link)?`. Dispon\xEDvel em: <a href="${o(e.link)}" target="_blank">&lt;${o(e.link)}&gt;</a>`:"",v=Xn(e.data),g=v?`. Acesso em: ${v}`:"",u=n+r+a+i+l+s+c+d+m+y+g;return u===""?"":`${u}.`}var Sr="ntRodape_item",to="ntRodape_footer",ws=".ntRodape_item, .ntRodape, .ntRodape_tr",As='<p class="Tabela_Texto_Alinhado_Esquerda ntRodape_tr">____________________________</p>';function Ms(e,o){let t=te(e);return`<p class="Tabela_Texto_Alinhado_Esquerda ntRodape"><a name="footer_${t}" href="#item_${t}" class="anchorRefInternaPro"><span class="ntRodape_footer ancoraSei" data-ntrodape-ref="${t}" data-ntrodape="?" contenteditable="false">[?]</span></a> ${o}</p>`}function Ss(e){let o=te(e);return`<sup><a href="#footer_${o}" name="item_${o}" class="anchorRefInternaPro"><span class="ntRodape_item ancoraSei" data-ntrodape="?" data-ntrodape-ref="${o}" contenteditable="false">[?]</span></a></sup> `}function Is(e,o=new Set){let t=new Map,r=0;for(let i of e)i.tipo==="item"&&(r+=1,t.set(i.ref,r));let n=[],a=[];for(let i of e){if(i.tipo!=="footer")continue;let l=t.get(i.ref);l!==void 0?n.push({ref:i.ref,chave:l}):o.has(i.ref)?n.push({ref:i.ref,chave:Number.isFinite(i.numero)?i.numero:Number.MAX_SAFE_INTEGER}):a.push(i.ref)}return n.sort((i,l)=>i.chave-l.chave),{numeroDe:t,ordem:n.map(i=>i.ref),orfaos:a}}var Mr=e=>e.getAttribute("data-ntrodape-ref")??"";function Ts(e,o=new Set){let t=Array.from(e.querySelectorAll(`.${Sr}[data-ntrodape-ref]`)),r=Array.from(e.querySelectorAll("p.ntRodape")).filter(l=>l.querySelector(`.${to}[data-ntrodape-ref]`)),n=l=>Number.parseInt(l.querySelector(`.${to}`)?.getAttribute("data-ntrodape")??"",10),a=Is([...t.map(l=>({tipo:"item",ref:Mr(l)})),...r.map(l=>({tipo:"footer",ref:Mr(l.querySelector(`.${to}`)),numero:n(l)}))],o);t.forEach((l,s)=>{l.setAttribute("data-ntrodape",String(s+1)),l.textContent=`[${s+1}]`});let i=new Map;for(let l of r){let s=Mr(l.querySelector(`.${to}`)),c=a.numeroDe.get(s),d=l.querySelector(`.${to}`);c!==void 0&&(d.setAttribute("data-ntrodape",String(c)),d.textContent=`[${c}]`),l.remove(),i.set(s,l)}for(let l of a.ordem){let s=i.get(l);s&&e.append(s)}if(!a.ordem.length)for(let l of e.querySelectorAll(".ntRodape_tr"))l.remove();return a}function Ds(e){for(let o of e.querySelectorAll(".ntRodape, .ntRodape_tr"))o.remove();for(let o of e.querySelectorAll(`.${Sr}[data-ntrodape-ref]`))(o.closest("sup")??o).remove();for(let o of e.querySelectorAll('a[href^="#footer_"], a[href^="#item_"]'))o.remove()}var Cs=e=>e.getAttribute?.("htmlSpan")?.classes??[],ep=e=>e.getAttribute?.("htmlPAttributes")?.classes??[];function Ps(e,o){let t={itens:[],textos:[],rodapes:[],separadores:[]};for(let r of e.createRangeIn(o).getItems())if(r.is("$textProxy")||r.is("$text")){let n=Cs(r);n.includes(Sr)?(t.itens.push(r),t.textos.push({no:r,tipo:"item"})):n.includes(to)&&t.textos.push({no:r,tipo:"rodape"})}else if(r.is("element")&&r.parent===o){let n=ep(r);if(n.includes("ntRodape_tr"))t.separadores.push(r);else if(n.includes("ntRodape")){let i=Array.from(e.createRangeIn(r).getItems()).find(l=>(l.is("$textProxy")||l.is("$text"))&&Cs(l).includes(to))?.getAttribute("htmlSpan")?.attributes??{};i["data-ntrodape-ref"]&&t.rodapes.push({bloco:r,ref:i["data-ntrodape-ref"],numero:Number.parseInt(i["data-ntrodape"],10)})}}return t}function op(e,o,t){let r=o.getAttribute("htmlSpan")??{},n=`[${t}]`;if(o.data===n&&r.attributes?.["data-ntrodape"]===String(t))return;let a=Object.fromEntries(o.getAttributes());a.htmlSpan={...r,attributes:{...r.attributes,"data-ntrodape":String(t)}};let i=e.createRangeOn(o),l=i.start;e.remove(i),e.insertText(n,a,l)}function Ls(e,o,t=new Set){let r={numeroDe:new Map,ordem:[],orfaos:[]};return e.model.change(n=>{let a=Ps(n,o),i=c=>c.getAttribute("htmlSpan")?.attributes?.["data-ntrodape-ref"]??"";r=Is([...a.itens.map(c=>({tipo:"item",ref:i(c)})),...a.rodapes.map(c=>({tipo:"footer",ref:c.ref,numero:c.numero}))],t);let l=[],s=0;for(let c of a.textos)if(c.tipo==="item")s+=1,l.push({no:c.no,n:s});else{let d=r.numeroDe.get(i(c.no));d!==void 0&&l.push({no:c.no,n:d})}for(let c of[...l].reverse())op(n,c.no,c.n);for(let c of r.orfaos){let d=a.rodapes.find(m=>m.ref===c);d&&n.remove(n.createRangeOn(d.bloco))}for(let c of r.ordem){let d=a.rodapes.find(m=>m.ref===c);d&&n.move(n.createRangeOn(d.bloco),n.createPositionAt(o,"end"))}if(!r.ordem.length)for(let c of a.separadores)n.remove(n.createRangeOn(c))}),r}function Ns(e,o){e.model.change(t=>{let r=Ps(t,o),n=[...r.itens,...r.rodapes.map(a=>a.bloco),...r.separadores];for(let a of[...n].reverse())t.remove(t.createRangeOn(a))})}function Po(e,o){if(!e?.model||!e.editing||!o)return null;for(let t of Array.from(e.model.document.roots??[]))if(!(!t||t.rootName==="$graveyard"))try{let r=e.editing.view.document.getRoot(t.rootName);if(r&&e.editing.view.domConverter.mapViewToDom(r)===o)return t}catch{}return null}function _s(e,o,t){let r=new Set;for(let n of Array.from(e.model.document.roots??[]))if(!(!n||n===o||n.rootName==="$graveyard"))for(let a of t(e.data.get({rootName:n.rootName})))r.add(a);return r}var tp='a[href^="#RefPro_"], a[href^="#footer_"], a[href^="#item_"]',Rs=new WeakSet,Os=new WeakSet,Ir=e=>e.replace(/["\\]/g,"\\$&");function rp(e,o){let t=e.querySelector(`[name="${Ir(o)}"], [id="${Ir(o)}"]`);if(t)return t;let r=/^(item|footer)_(.+)$/.exec(o);return r?e.querySelector(`.ntRodape_${r[1]}[data-ntrodape-ref="${Ir(r[2]??"")}"]`):null}function Be(e){if(e.adaptador.versao!==5)for(let t of e.adaptador.getAllInstances())Os.has(t)||(Os.add(t),e.adaptador.on(t,"contentDom",()=>Be(e)));let o=e.adaptador.versao===5?[e.doc]:e.adaptador.getAllInstances().map(t=>e.adaptador.getBodyContainer(t)?.ownerDocument);for(let t of o)!t||Rs.has(t)||(Rs.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(tp);if(!n)return;let a=rp(t,(n.getAttribute("href")??"").slice(1));(a?.closest("p")??a)?.scrollIntoView?.({behavior:"smooth",block:"center"})}))}var np=[["nome","nr_Nome"],["sobrenome","nr_Sobrenome"],["titulo","nr_Titulo"],["edicao","nr_Edicao"],["ano","nr_Ano"],["local","nr_Local"],["editora","nr_Editora"],["volume","nr_Volume"],["paginas","nr_Paginas"],["link","nr_Link"],["data","nr_Data"]],zs={id:"nota-rodape",globais(e){let o=e.adaptador,t=u=>X(e.doc,u),r=u=>o.getBodyContainer(u),n=u=>o.findInBody(u,ws).length>0;function a(u,x){let E=o.versao===5?ao(e,x):o.somenteLeitura(u);return E&&o.recusarEscrita(),E}function i(u){let x=e.doc.createElement("div");return x.append(...we(e.doc,u)),Array.from(x.querySelectorAll(".ntRodape_item[data-ntrodape-ref]")).map(E=>E.getAttribute("data-ntrodape-ref")??"")}function l(u){if(o.versao===5){let x=Po(u,r(u));x&&Ls(u,x,_s(u,x,i))}else{let x=r(u);x&&Ts(x)}}function s(u){let E=typeof u=="object"&&u!==null&&("model"in u||o.getAllInstances().includes(u))?u:o.getInstance();if(!E)return!1;let k=o.versao===5?Po(E,r(E)):null;return o.versao===5&&!k?(t("N\xE3o foi poss\xEDvel localizar o corpo do documento para atualizar as notas."),!1):a(E,k)?!1:(o.withEdit(E,()=>l(E)),!0)}function c(u){let x=u??o.getInstance();if(x){if(!n(x)){t("O documento n\xE3o tem notas de rodap\xE9.");return}s(x)&&(Be(e),t("Notas de rodap\xE9 atualizadas com sucesso"))}}function d(u,x){let E=x??o.getInstance();if(!E)return;if(!n(E)){t("O documento n\xE3o tem notas de rodap\xE9.");return}let k=o.versao===5?Po(E,r(E)):null;if(o.versao===5&&!k){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para remover as notas.");return}a(E,k)||(o.withEdit(E,()=>{if(o.versao===5)Ns(E,k);else{let w=r(E);w&&Ds(w)}}),t("Notas de rodap\xE9 removidas com sucesso"))}function m(u,x){let E=x??o.getInstance();if(!E||u.trim()==="")return;let k=o.versao===5?Po(E,r(E)):null;if(o.versao===5&&!k){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para inserir a nota.");return}if(a(E,k))return;let w=ze(16);o.withEdit(E,()=>{if(o.versao===5){let C=E;C.model.document.selection.getFirstPosition()?.root!==k&&C.model.change(S=>S.setSelection(k,"end"))}o.findInBody(E,".ntRodape_tr").length||o.appendToBody(E,As),o.appendToBody(E,Ms(w,u)),o.insertHtml(E,Ss(w)),l(E)}),Be(e)}function y(u){let x=E=>(u.querySelector(`#${E}`)?.value??"").toString();return Object.fromEntries(np.map(([E,k])=>[E,x(k)]))}function v(u){let x=u??e.doc,E=x.querySelector("#nrABNTResult");E&&E.replaceChildren(...we(e.doc,Ar(y(x))))}function g(u){let x=u??o.getInstance();if(!x)return;let E=[["livre","Texto livre"],["abnt","Padr\xE3o ABNT"],["atualizar","Atualizar notas"],["remover","Remover notas"]],k=null,w=V=>{k&&(V==="livre"||V==="abnt"?k.removeAttribute("hidden"):k.setAttribute("hidden",""))},C=f("textarea",{id:"textNotaRodape",rows:"4",placeholder:"Digite o texto da nota de rodap\xE9"}),S=(V,G,Y="text",A={})=>F(V,{para:G,largo:A.largo},f("input",{type:Y,id:G,autocomplete:"off",...A.placeholder?{placeholder:A.placeholder}:{}})),_=He({id:"nrABNTResult"},{vazio:"A nota formatada aparece aqui"});_.classList.add("texto");let q=ne(le("duas",S("Nome do autor","nr_Nome"),S("Sobrenome do autor","nr_Sobrenome")),S("T\xEDtulo da publica\xE7\xE3o","nr_Titulo"),le("tres",S("Edi\xE7\xE3o","nr_Edicao","number"),S("Ano","nr_Ano","number"),S("Volume","nr_Volume","number")),le("duas",S("Local (cidade)","nr_Local"),S("Editora","nr_Editora")),le("duas",S("P\xE1ginas (inicial-final)","nr_Paginas"),S("Data do acesso","nr_Data","date")),S("Link da publica\xE7\xE3o","nr_Link","text",{placeholder:"https://"}),F("Nota formatada",{},_));q.classList.add("compacto");let $={livre:F("Texto da nota de rodap\xE9",{para:"textNotaRodape"},C),abnt:q,atualizar:f("div",{class:"spro-form"},de("Atualiza a numera\xE7\xE3o e a ordem das notas de rodap\xE9 que j\xE1 existem no documento."),f("div",{},f("button",{type:"button",id:"btnNrUpdate",class:"spro-botao",onclick:()=>c(x)},"Atualizar notas"))),remover:f("div",{class:"spro-form"},de("Remove todas as notas de rodap\xE9 do documento. Ctrl+Z desfaz."),f("div",{},f("button",{type:"button",id:"btnNrRemove",class:"spro-botao perigo",onclick:()=>{d(null,x),j.fechar()}},"Remover todas")))},z=Se("nt",E,$,w);k=f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let V=(_.textContent??"").trim()?Ar(y(q)):"",G=C.value.trim(),Y=V||te(G).replace(/\r?\n/g,"<br>");if(!Y){t("Digite o texto da nota de rodap\xE9.");return}m(Y,x),j.fechar()}},"Inserir");for(let V of q.querySelectorAll("input"))V.addEventListener("input",()=>v(q)),V.addEventListener("change",()=>v(q));let j=ee(e.doc,{titulo:"Inserir nota de rodap\xE9",largura:640,conteudo:f("div",{class:"spro-form"},z.barra,f("div",{},...z.paineis),f("div",{class:"spro-dialogo-rodape"},k))});z.selecionar("livre"),C.focus({preventScroll:!0})}return{getNotaRodape(u){let x=o.getInstance(u);x&&g(x)},getDialogNotaRodape:()=>{},openDialogNotaRodape:g,removeNtRodape:d,updateNrABNT:v,insertNtRodape:m,updateNtRodape:c,reorderNtRodape:s}},iniciar(e){Be(e)}};function at(e,o,t,r){let n=e.adaptador.getInstance(o);if(!n)return;let a=e.adaptador.getSelectionParagraph(n);if(a){if(e.adaptador.somenteLeitura(n)){e.adaptador.recusarEscrita();return}e.adaptador.withEdit(n,()=>{e.adaptador.insertHtmlBefore(n,a,t),r?.(n,a)})}}var ap='<div class="pageBreakPro" style="page-break-after: always"></div>',$s={id:"page-break",globais:e=>({getPageBreak:o=>at(e,o,ap)})};var qs="/sei/modulos/pesquisa/",Tr="frmCheckerProcessoPublicoPro",ip=60,sp=500;function lp(e,o,t,r){let n=[];for(let i of e.querySelectorAll("#tblDocumentos tr.infraTrClara")){let l=[...i.querySelectorAll("td")].map(u=>(u.textContent??"").trim()),s=i.querySelector("a.ancoraPadraoAzul")?.getAttribute("onclick")??"",c=/'([^']+)'/.exec(s)?.[1],d=c?`${o}${qs}${c}`:"",m=l[2]??"",y=l[1]??"",v=`${te(m)}&nbsp;(${te(r)}${te(y)})`,g=d===""||!Ee(d);n.push({html:g?v:`<a class="ancoraSei" href="${te(d)}" target="_blank">${v}</a>`,rotulo:`${m} (${r}${y})${g?" [documento restrito]":""}`,restrito:g})}let a=(e.querySelector("#tblCabecalho tr.infraTrClara")?.querySelectorAll("td")[1]?.textContent??"").trim();return a&&n.push({html:Ee(t)?`<a class="ancoraSei" href="${te(t)}" target="_blank">${te(a)}</a>`:te(a),rotulo:`${a} (o processo)`,restrito:!1}),n}var js={id:"processo-publico",globais(e){let o=e.adaptador,t=e.win,r=y=>X(e.doc,y),n=()=>e.win.location?.origin??"",a=()=>`${n()}/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`,i=y=>new Promise(v=>setTimeout(v,y)),l=y=>new e.win.DOMParser().parseFromString(y,"text/html");function s(){let y=e.doc.getElementById(Tr);return y||(y=e.doc.createElement("iframe"),y.id=Tr,y.setAttribute("style","width:1px;height:1px;position:absolute;top:-100px;display:none;"),y.setAttribute("tabindex","-1"),y.setAttribute("scrolling","no"),e.doc.body.append(y)),y}let c=()=>{try{return e.doc.getElementById(Tr)?.contentDocument??null}catch{return null}};async function d(y){for(let v=0;v<ip;v+=1){let g=c(),u=g?y(g):null;if(u)return u;await i(sp)}return null}function m(y){try{t.setParamEditor?.(y)}catch{}let v=o.getInstance(y);if(!v)return;let g=f("input",{type:"text",id:"processoPub",autocomplete:"off",placeholder:"N\xFAmero do processo"});g.value=t.dadosProcessoPro?.listAndamento?.processo??"";let u=f("input",{type:"text",id:"captchaPub",autocomplete:"off",placeholder:"C\xF3digo da imagem"}),x=He({id:"searchPub_captcha"},{vazio:"Carregando o c\xF3digo\u2026"}),E=f("p",{id:"searchPub_result",class:"spro-dica",style:"flex:1;"}),k=f("div",{id:"listaDocPublico",class:"spro-checklist",role:"radiogroup","aria-label":"Documentos do processo"}),w=F("Documentos do processo",{largo:!0},k);w.setAttribute("hidden","");let C=[],S=0,_=f("button",{type:"button",id:"searchPub_search",class:"spro-botao"},xe("busca",15),"Pesquisar"),q=f("button",{type:"button",class:"spro-botao primario",disabled:""},"Inserir"),$=(p,h="")=>{E.textContent=h,p?_.setAttribute("disabled",""):_.removeAttribute("disabled")},z=()=>{t.delayCrash=!1,$(!1,"N\xE3o foi poss\xEDvel usar a pesquisa p\xFAblica agora. Tente de novo.")};async function j(){S+=1;let p=S;x.replaceChildren(),u.value="",$(!0,"Carregando o c\xF3digo de verifica\xE7\xE3o\u2026");let h=s();h.src=a();let b=await d(T=>T.querySelector("#seiSearch")?T.querySelector("#lblCaptcha img")?.getAttribute("src")??T.querySelector("#imgCaptcha")?.getAttribute("src")??null:null);if(p!==S)return;if(!b){$(!1,"N\xE3o foi poss\xEDvel carregar a pesquisa p\xFAblica. Tente de novo.");return}let M=f("button",{type:"button",class:"spro-botao-icone pequeno",title:"Outro c\xF3digo","aria-label":"Outro c\xF3digo",onclick:()=>void j()},xe("atualizar",15));x.replaceChildren(f("img",{src:b,alt:"C\xF3digo de verifica\xE7\xE3o"}),M),$(!1,""),u.focus({preventScroll:!0})}async function V(){let p=g.value.trim(),h=u.value.trim();if(!p||!h){r("Digite o processo e o c\xF3digo da imagem.");return}t.delayCrash=!0,w.setAttribute("hidden",""),q.setAttribute("disabled",""),$(!0,"Pesquisando\u2026");let b=c();if(!b){$(!1,"A pesquisa p\xFAblica n\xE3o est\xE1 carregada."),t.delayCrash=!1;return}let M=b.querySelector("#txtCaptcha")??b.querySelector("#txtInfraCaptcha"),T=b.querySelector("#txtProtocoloPesquisa");T&&(T.value=p),M&&(M.value=h),b.querySelector("#sbmPesquisar")?.click(),await i(800);let I=await d(D=>D.querySelector("#conteudo a.protocoloNormal")?.getAttribute("href")??null);if(t.delayCrash=!1,!I){$(!1,"Processo n\xE3o encontrado ou c\xF3digo incorreto. Confira e tente com outro c\xF3digo."),j().catch(z);return}await G(`${n()}${qs}${I}`)}async function G(p){try{let h=await(e.fetch??e.win.fetch.bind(e.win))(p),b=l(await h.text());C=lp(b,n(),p,t.getCitacaoDoc?.()??"SEI n\xBA ")}catch{$(!1,"N\xE3o foi poss\xEDvel ler o processo. Tente de novo.");return}k.replaceChildren(...C.map((h,b)=>be({name:"docPublico",value:String(b),...b===0?{checked:"checked"}:{}},h.rotulo,"radio"))),w.removeAttribute("hidden"),q.removeAttribute("disabled"),$(!1,C.length?`${C.length} ${C.length===1?"item encontrado":"itens encontrados"}.`:"O processo n\xE3o tem documentos p\xFAblicos.")}_.addEventListener("click",()=>void V().catch(z)),u.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),V().catch(z))}),q.addEventListener("click",()=>{let p=[...k.querySelectorAll("input")].find(b=>typeof b.checked=="boolean"?b.checked:b.hasAttribute("checked")),h=p?C[Number(p.getAttribute("value"))]:void 0;if(!h){r("Escolha o documento a inserir.");return}o.withEdit(v,()=>o.insertHtml(v,h.html)),A.fechar()});let Y=ne(F("Processo",{para:"processoPub"},g),le("duas",F("Imagem de verifica\xE7\xE3o",{},x),F("Digite o c\xF3digo da imagem",{para:"captchaPub"},u)),f("div",{class:"spro-barra fim"},E,_),w,f("div",{class:"spro-dialogo-rodape"},q)),A=ee(e.doc,{titulo:"Adicionar link de documento p\xFAblico",largura:640,conteudo:Y,aoFechar:()=>{S+=1,t.delayCrash=!1}});j().catch(z)}return{getCheckerProcessoPublicoPro:s,openDialogProcessoPublicoPro:m}}};var Lo={"QrPro-size":"140","QrPro-fill":"#333333","QrPro-background":"#ffffff","QrPro-minversion":"6","QrPro-eclevel":"L","QrPro-quiet":"1","QrPro-radius":"50","QrPro-mode":"0","QrPro-msize":"20","QrPro-mposx":"50","QrPro-mposy":"50","QrPro-font":"Arial","QrPro-fontcolor":"#ff9818"},cp=[["QrPro-size"," px"],["QrPro-minversion",""],["QrPro-quiet","m\xF3dulo"],["QrPro-radius","%"],["QrPro-msize","%"],["QrPro-mposx","%"],["QrPro-mposy","%"]],dp=["Arial","Helvetica","Times","Times New Roman","Courier","Courier New","Verdana","Tahoma","Impact"],up=[["0","Normal"],["1","Etiqueta em faixa"],["2","Etiqueta em caixa"],["3","Imagem em faixa"],["4","Imagem em caixa"]],pp=[["L","Baixo (7%)"],["M","M\xE9dio (15%)"],["Q","1/4 (25%)"],["H","Alto (30%)"]],Bs={id:"qr-code",globais(e){let o=e.adaptador,t=C=>X(e.doc,C),r=C=>e.doc.querySelector(C),n=C=>r(`#${C}`)?.value??"",a=()=>e.win.NAMESPACE_SPRO??"SEI Pro",i=()=>`${e.base}icons/menu/seipro.png`,l=(C,S,_,q)=>ko({id:C,min:S,max:_,step:q,value:Lo[C]??""}),s=C=>f("p",{class:"spro-subtitulo"},C);function c(){let C=Rt({id:"optionsQrAdvanced",style:"display:none;"},s("Tamanho e margens"),le("duas",F("Tamanho do QR",{para:"QrPro-size",valor:"140 px"},l("QrPro-size",100,500,50)),F("Vers\xE3o",{para:"QrPro-minversion",valor:"6"},l("QrPro-minversion",1,10,1)),F("Margem de folga",{para:"QrPro-quiet",valor:"1 m\xF3dulo"},l("QrPro-quiet",0,4,1)),F("Raio de canto",{para:"QrPro-radius",valor:"50%"},l("QrPro-radius",0,50,10))),s("Cores"),le("duas",F("Preenchimento",{para:"QrPro-fill"},Eo({id:"QrPro-fill",value:Lo["QrPro-fill"]??""})),F("Fundo",{para:"QrPro-background"},Eo({id:"QrPro-background",value:Lo["QrPro-background"]??""}),be({id:"QrPro-background-transparent"},"Fundo transparente"))),s("Corre\xE7\xE3o e modo"),le("duas",F("Corre\xE7\xE3o de erros",{para:"QrPro-eclevel"},f("select",{id:"QrPro-eclevel"},...pp.map(([_,q])=>f("option",{value:_},q)))),F("Modo",{para:"QrPro-mode"},f("select",{id:"QrPro-mode"},...up.map(([_,q])=>f("option",{value:_},q))))),f("div",{class:"QrMode-etiqueta QrMode-imagem",style:"display:none;"},le("tres",F("Tamanho da etiqueta",{para:"QrPro-msize",valor:"20%"},l("QrPro-msize",0,40,1)),F("Posi\xE7\xE3o X",{para:"QrPro-mposx",valor:"50%"},l("QrPro-mposx",0,100,1)),F("Posi\xE7\xE3o Y",{para:"QrPro-mposy",valor:"50%"},l("QrPro-mposy",0,100,1)))),f("div",{class:"QrMode-etiqueta",style:"display:none;"},le("tres",F("Nome da fonte",{para:"QrPro-font"},f("select",{id:"QrPro-font"},...dp.map(_=>f("option",{value:_},_)))),F("Cor da fonte",{para:"QrPro-fontcolor"},Eo({id:"QrPro-fontcolor",value:Lo["QrPro-fontcolor"]??""})),F("Etiqueta",{para:"QrPro-label"},f("input",{id:"QrPro-label",type:"text",value:a()})))),f("div",{class:"QrMode-imagem",style:"display:none;"},F("Imagem",{para:"QrPro-image",dica:"A imagem entra no QR conforme o modo escolhido."},f("input",{id:"QrPro-image",type:"file",accept:"image/*"})),f("img",{id:"QrPro-img-buffer",style:"display:none",src:i(),alt:""}))),S=$e("Restaurar padr\xF5es",()=>m(),{id:"QrPro-reset"});return S.style.display="none",f("div",{id:"qrCodeLab",class:"spro-form spro-lateral"},He({id:"qrCodeResult"},{vazio:"A pr\xE9via do QR aparece aqui",xadrez:!1}),f("div",{class:"spro-barra"},$e("Op\xE7\xF5es avan\xE7adas",()=>d(),{id:"toggleOptionsQR",expansivel:!0}),S),C)}function d(){let C=r("#optionsQrAdvanced");if(!C)return;C.style.display=C.style.display==="none"?"":"none";let S=r("#qrCodeLab");C.style.display===""?S?.setAttribute("data-aberto",""):S?.removeAttribute("data-aberto");let _=r("#QrPro-reset");_&&(_.style.display=C.style.display)}function m(){for(let[q,$]of Object.entries(Lo)){let z=r(`#${q}`);z&&(z.value=$)}let C=r("#QrPro-label");C&&(C.value=a());let S=r("#QrPro-background-transparent");S&&(S.checked=!1,S.removeAttribute("checked")),r("#QrPro-img-buffer")?.setAttribute("src",i());let _=r("#qrCodeLab");_&&Je(_),E()}function y(C){r("#tipQrCodeUrl")?.remove();let S=r("#qrCodeResult");if(C===""||!Ee(C)||C.length<=50||!S)return;let _=f("div",{id:"tipQrCodeUrl",class:"spro-aviso-inline"},f("span",{},"Endere\xE7o longo deixa o QR denso e dif\xEDcil de ler."),$e("Gerar link curto",()=>g()));S.before(_)}function v(C){let S=r("#qrCodeText");S&&(S.value=C),E()}function g(){let C=n("qrCodeText").trim(),S=e.win.ajaxTinyUrl;if(typeof S!="function"){t("O servi\xE7o de link curto n\xE3o est\xE1 dispon\xEDvel.");return}Promise.resolve(S(C,"","setinput")).catch(()=>t("Erro: n\xE3o foi poss\xEDvel gerar o link curto"))}function u(){let C=r("#qrCodeLab");if(C)for(let[S,_]of cp){let q=n(S);Ze(C,S,_==="m\xF3dulo"?`${q} ${q==="1"?"m\xF3dulo":"m\xF3dulos"}`:`${q}${_}`)}}function x(C){let S=_=>Number.parseInt(n(_),10);return{render:"image",ecLevel:n("QrPro-eclevel"),minVersion:S("QrPro-minversion"),fill:n("QrPro-fill"),background:r("#QrPro-background-transparent:checked")?null:n("QrPro-background"),text:C,size:S("QrPro-size"),radius:S("QrPro-radius")*.01,quiet:S("QrPro-quiet"),mode:S("QrPro-mode"),mSize:S("QrPro-msize")*.01,mPosX:S("QrPro-mposx")*.01,mPosY:S("QrPro-mposy")*.01,label:n("QrPro-label"),fontname:n("QrPro-font"),fontcolor:n("QrPro-fontcolor"),image:r("#QrPro-img-buffer")}}function E(){let C=r("#qrCodeResult");if(!C)return;C.replaceChildren(),C.classList.toggle("xadrez",r("#QrPro-background-transparent:checked")!==null);for(let q of e.doc.querySelectorAll(".QrMode-etiqueta, .QrMode-imagem"))q.style.display="none";u();let S=n("QrPro-mode");if(S==="1"||S==="2")for(let q of e.doc.querySelectorAll(".QrMode-etiqueta"))q.style.display="";else if(S==="3"||S==="4")for(let q of e.doc.querySelectorAll(".QrMode-imagem"))q.style.display="";let _=n("qrCodeText");_!==""&&!Uo(e.win,C,x(_))&&t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),y(_)}function k(C,S){let _=S??o.getInstance();if(!_)return!1;let q=r("#qrCodeResult img")?.getAttribute("src")??"";return/^data:image\/(png|jpeg|gif|webp);base64,/i.test(q)?o.somenteLeitura(_)?(o.recusarEscrita(),!1):(o.withEdit(_,()=>o.insertHtml(_,`<img src="${te(q)}" alt="${te(C)}">`)),!0):(t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),!1)}function w(C){let S=C??o.getInstance();if(!S)return;let _=f("input",{type:"text",id:"qrCodeText",placeholder:"Endere\xE7o, texto ou qualquer dado",autocomplete:"off"}),q=(o.getSelectedText(S)||String(e.win.getSelection?.()??"")).trim();q&&(_.value=q),_.addEventListener("input",()=>E()),_.addEventListener("change",()=>E());let $=c();for(let j of["input","change"])$.querySelector("#optionsQrAdvanced")?.addEventListener(j,()=>E());$.querySelector("#QrPro-image")?.addEventListener("change",j=>{let V=j.target.files?.[0];if(!V)return;let G=new FileReader;G.onload=()=>{let Y=String(G.result??"");if(!/^data:image\//i.test(Y)){t("Escolha um arquivo de imagem.");return}r("#QrPro-img-buffer")?.setAttribute("src",Y);let A=r("#QrPro-mode");A&&(A.value="4"),setTimeout(E,200)},G.readAsDataURL(V)});let z=ee(e.doc,{titulo:"Gerar C\xF3digo QR",largura:760,conteudo:ne(F("Texto a codificar",{para:"qrCodeText"},_),$,f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let j=_.value.trim();if(!j){t("Digite o texto a codificar");return}k(j,S)&&z.fechar()}},"Inserir")))});q&&E()}return{getQrCode(C){let S=o.getInstance(C);S&&w(S)},getDialogQrCode:()=>{},openDialogQrCode:w,buildHtmlQrCodeLab:c,resetOptionsQR:m,toggleOptionsQR:d,tipQrCodeUrl:y,setInputTinyUrl:v,convertTinyURL:g,updateQrCode:E,setQrCode:k}}};var Hs=5,Qs=5,Fs=49,De=(e,o)=>Number.parseInt(e?.getAttribute(o)??"",10);function mp(e,o){let t=e?.closest(".cke_toolgroup")?.querySelector(".divQuickTable");if(t)return t;let r=e?.closest(".ck-toolbar__items")?.querySelector(".divQuickTable");if(r)return r;for(let n=e?.previousElementSibling??null;n;n=n.previousElementSibling)if(n.classList.contains("divQuickTable"))return n;return o.querySelector(".divQuickTable")}var Us={id:"quick-table",globais(e){let o=e.adaptador;function t(){for(let d of e.doc.querySelectorAll(".divQuickTable"))d.replaceChildren(),Zo(d);for(let d of e.doc.querySelectorAll(".getQuickTableButtom"))d.classList.add("cke_button_off"),d.classList.remove("cke_button_on")}function r(d){if(!d)return;let m=De(d,"data-row"),y=De(d,"data-col"),v=d.closest("table");if(!v)return;for(let x of v.querySelectorAll("td"))x.classList.remove("td_hover");let g=()=>[...v.querySelectorAll("tr")];if(m>=3&&De(g().at(-1)?.querySelector("td"),"data-row")>m+1&&(g().at(-1)?.remove(),v.setAttribute("data-row",String(De(v,"data-row")-1))),y>=3&&De(g().at(-1)?.lastElementChild,"data-col")>y+1){for(let x of g())x.lastElementChild?.remove();v.setAttribute("data-col",String(De(v,"data-col")-1))}for(let x of v.querySelectorAll("td"))De(x,"data-row")<=m&&De(x,"data-col")<=y&&x.classList.add("td_hover");let u=d.closest(".divQuickTable")?.querySelector(".quickTableInfo");if(u&&(u.textContent=`Tabela ${m+1}x${y+1}`),m===De(v,"data-row")&&m<Fs){let x=g().at(-1)?.cloneNode(!0);x&&(x.querySelectorAll("td").forEach((E,k)=>{E.setAttribute("data-row",String(m+1)),E.setAttribute("data-col",String(k)),E.classList.remove("td_hover")}),(v.querySelector("tbody")??v).append(x),v.setAttribute("data-row",String(m+1)))}if(y===De(v,"data-col")&&y<Fs){for(let x of g()){let E=x.lastElementChild?.cloneNode(!0);E&&(E.setAttribute("data-col",String(y+1)),E.classList.remove("td_hover"),x.append(E))}v.setAttribute("data-col",String(y+1))}}function n(){let d=e.doc,m=d.createDocumentFragment(),y=d.createElement("div");y.className="quickTableInfo",y.textContent="Inserir Tabela";let v=d.createElement("table");v.setAttribute("data-row",String(Hs-1)),v.setAttribute("data-col",String(Qs-1));for(let u=0;u<Hs;u+=1){let x=d.createElement("tr");for(let E=0;E<Qs;E+=1){let k=d.createElement("td");k.setAttribute("data-row",String(u)),k.setAttribute("data-col",String(E)),x.append(k)}v.append(x)}let g=u=>r(u.target?.closest("td")??null);return v.addEventListener("mouseover",g),v.addEventListener("mouseout",g),v.addEventListener("click",u=>{let x=u.target?.closest("td");x&&c(x)}),m.append(y,v),m}function a(d){if(!d)return;let m=mp(d,e.doc);d.classList.contains("cke_button_on")?(t(),d.classList.add("cke_button_off"),d.classList.remove("cke_button_on")):(m&&(m.replaceChildren(n()),Ko(m)),d.classList.remove("cke_button_off"),d.classList.add("cke_button_on"))}function i(d){let m=d?.closest(".ck-toolbar__items, .cke_toolbox, .cke"),y=m?[...m.querySelectorAll(".getTablestylesButtom")]:[];y.length||(y=[...e.doc.querySelectorAll(".getTablestylesButtom")]);for(let v of y)v.classList.remove("cke_button_disabled")}function l(d,m){let y='<table border="1" cellspacing="1" cellpadding="1" style="border-collapse:collapse; border-color:#646464;margin-left:auto; margin-right:auto; width:80%;">';y+="  <tbody>";for(let v=0;v<=d;v+=1){y+="      <tr>";for(let g=0;g<=m;g+=1)y+='          <td><p class="Tabela_Texto_Alinhado_Esquerda" ><br></p></td>';y+="      </tr>"}return`${y}  </tbody></table>`}function s(d,m){let y=m?m.nextElementSibling:o.getBodyContainer(d)?.lastElementChild,v=y?.tagName==="TABLE"?y.querySelector("td p"):null;if(!v)return;let g=v.ownerDocument,u=g.defaultView?.getSelection?.();if(!u)return;let x=g.createRange();x.setStart(v.firstChild??v,0),x.collapse(!0),u.removeAllRanges(),u.addRange(x)}function c(d){let m=o.getInstance(d);if(!m){t();return}let y=l(De(d,"data-row"),De(d,"data-col")),v=o.getSelectionParagraph(m);o.withEdit(m,()=>{if(!v)return o.insertHtml(m,y);let g=v.nextElementSibling;g?o.insertHtmlBefore(m,g,y):o.appendToBody(m,y)}),t(),i(d),s(m,v)}return{getQuickTable:a,quickTableOver:r,hideQuickTable:t,quickTableClick:c}}};function it(e,o,t,r,n){let a=e.adaptador;if(a.versao===5){let l=Ne(o,t);return l&&ao(e,l)?(a.recusarEscrita(),!1):t.id?!0:!!e.win.SeiProGhs?.setAtributos(t,{id:r},o)}if(a.somenteLeitura(o))return a.recusarEscrita(),!1;if(n)for(let l of t.querySelectorAll(`a.${n}`))l.remove();let i=t.ownerDocument.createElement("a");return i.setAttribute("name",r),n&&(i.className=n),t.prepend(i),!0}function st(e,o,t=!1){if(t&&e.id)return e.id;let r=e.querySelector(`a[name^="${o}"]`);return r?r.getAttribute("name"):e.id?.startsWith(o)?e.id:null}var gp=[1,2,3,4],Dr=["Paragrafo_Numerado_Nivel","Item_Nivel"];function Gs(e){let o=Dr.map(()=>[0,0,0,0]);return e.map(({classe:t})=>{if(t==="sessionBreakPro"){for(let r of o)r.fill(0);return{item:""}}for(let r=0;r<Dr.length;r+=1)for(let n of gp){if(t!==`${Dr[r]}${n}`)continue;let a=o[r];a[n-1]=(a[n-1]??0)+1;for(let i=n;i<4;i+=1)a[i]=0;return{item:a.slice(0,n).join(".")}}return{item:""}})}var ho="RefPro_",fp="refpro",Vs=(e,o,t)=>`[${o||e.trim()===""?"":`${e.trim()} `}${t}]`,Ws={id:"ref-interna",globais(e){let o=e.adaptador,t=d=>X(e.doc,d);function r(d){let m=d??o.getInstance();if(!m)return!1;let y=o.findInBody(m,"p");if(!y.length)return!1;let v=Gs(y.map(u=>({classe:(u.getAttribute("class")??"").trim()}))),g=[];return y.forEach((u,x)=>{let E=v[x]?.item;if(!E)return;let k=st(u,ho,o.versao===5),w=k?.startsWith(ho)?k.slice(ho.length):k??ze(16);g.push({ref:w,nome:k??`${ho}${w}`,item:E,text:u.textContent??"",ancorado:!!k,el:u})}),g}function n(d,m){let y=new Set(m.filter(v=>v.ancorado&&!v.nome.startsWith(ho)).map(v=>v.nome));return o.findInBody(d,'a[href^="#"]').filter(v=>(v.getAttribute("href")??"").startsWith(`#${ho}`)||y.has((v.getAttribute("href")??"").slice(1))&&/^\[[^\]]*\d[^\]]*\]$/.test((v.textContent??"").trim()))}function a(d,m,y){let v=r(d),g=[];if(!v)return{mudar:g,perdidas:0};let u=n(d,v);if(!u.length)return{mudar:g,perdidas:0};let x=new Map(v.filter(k=>k.ancorado).map(k=>[k.nome,k.item])),E=0;for(let k of u){let w=x.get((k.getAttribute("href")??"").slice(1));if(w===void 0){E+=1;continue}let C=Vs(m,y,w);(k.textContent??"")!==C&&g.push({a:k,texto:C})}return{mudar:g,perdidas:E}}function i(d,m,y){let{mudar:v,perdidas:g}=a(d,m,y),u=0;return v.length&&o.withEdit(d,()=>u=yr(e,v)),{atualizadas:u,perdidas:g,recusadas:v.length-u}}function l(d,m,y){let v,g,u;typeof d=="string"||d===void 0?(v=o.getInstance(),g=d??"",u=m===!0):(v=d,g=typeof m=="string"?m:"",u=y===!0),v&&i(v,g,u)}function s(d){let m=o.getInstance(d);if(!m)return;let y=r(m);if(!y||y.length===0){t("O documento n\xE3o tem par\xE1grafos numerados para referenciar.");return}let v=f("input",{type:"text",id:"prefixo",placeholder:"ex.: item, par\xE1grafo, art.",autocomplete:"off"}),g=f("input",{type:"checkbox",id:"hidePrefix"}),u=f("label",{class:"spro-caixa"},g,f("span",{},"N\xE3o utilizar prefixo")),x=f("select",{id:"selectRef",multiple:"multiple",size:String(Math.min(8,Math.max(4,y.length)))},...y.map(w=>{let C=w.text.trim(),S=C.replace(/^(.{50}[^\s]*)[\s\S]*/,"$1");return f("option",{value:`${w.ref}-${w.item}`},`${w.item}. ${S}${S.length<C.length?"...":""}`)})),E=()=>g.matches(":checked")||v.value.trim()==="",k=ee(e.doc,{titulo:"Inserir refer\xEAncia interna",largura:640,conteudo:ne(F("Prefixo",{para:"prefixo"},v,u),F("Par\xE1grafos numerados",{para:"selectRef",dica:"Selecione um ou mais (Ctrl ou Shift para v\xE1rios)."},x),f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",class:"spro-botao",onclick:()=>{let{perdidas:w,recusadas:C}=i(m,v.value,E());Be(e),!C&&t(w?`Refer\xEAncias atualizadas. ${w} apontam para par\xE1grafos que n\xE3o existem mais.`:"Refer\xEAncias atualizadas com sucesso")}},"Atualizar refer\xEAncias"),f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=y.filter(C=>[...x.querySelectorAll("option")].some(S=>S.value===`${C.ref}-${C.item}`&&S.selected));if(!w.length){t("Selecione ao menos um par\xE1grafo numerado.");return}c(m,w,v.value,E())&&k.fechar()}},"Inserir")))})}function c(d,m,y,v){if(o.somenteLeitura(d))return o.recusarEscrita(),!1;let g=m.filter(k=>k.el.isConnected);if(!g.length)return t("Os par\xE1grafos escolhidos n\xE3o existem mais no documento."),!1;let u=g.map(k=>`<a href="#${te(k.nome)}" class="ancoraSei refInternaPro anchorRefInternaPro" contenteditable="false">${te(Vs(y,v,k.item))}</a>`),x=u.length>1?`${u.slice(0,-1).join(", ")} e ${u.at(-1)}`:u[0]??"",E=!1;return o.withEdit(d,()=>{let{mudar:k}=a(d,y,v);k.length&&yr(e,k);for(let w of g)if(!w.ancorado&&!it(e,d,w.el,w.nome,fp))return;o.insertHtml(d,` ${x} `),E=!0}),Be(e),E}return{getRefInterna:s,updateRefsInternas:l,getNiveisParagrafos:r,clickScroolToRef:()=>Be(e)}},iniciar(e){Be(e)}};var bp={fundo:"#F0F8FF",texto:"#0000FF",tag:"u"},hp={fundo:"#FFF0F5",texto:"#FF0000",tag:"s"},vo=e=>e==="add"?bp:hp,vp="position:fixed;z-index:2147483000;padding:10px;background:#fff;border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2);text-align:left;",xp=new Set(["Shift","Meta","Control","Alt","AltGraph","CapsLock","NumLock","ScrollLock","Escape","ContextMenu","Dead","Unidentified","Process","Home","End","PageUp","PageDown","Insert"]),yp="Nenhuma revis\xE3o identificada neste documento.",kp="Revis\xF5es realizadas com sucesso",Ep="No editor do SEI 5, o rastreio autom\xE1tico de altera\xE7\xF5es ao digitar ainda n\xE3o est\xE1 dispon\xEDvel. Selecione um trecho antes de digitar para registrar a revis\xE3o, ou use o gerenciador de revis\xF5es.";function Pr(){let e=new Date,o=t=>String(t).padStart(2,"0");return`${o(e.getDate())}/${o(e.getMonth()+1)}/${e.getFullYear()} ${o(e.getHours())}:${o(e.getMinutes())}`}function lt(e){let o=e.parentNode;o&&(o.insertBefore(e.ownerDocument.createTextNode(e.textContent??""),e),o.removeChild(e))}function Ys(e){let o=e.previousElementSibling;o?.classList?.contains("reviewSP")&&o.parentNode?.removeChild(o)}function ro(e){e.parentNode?.removeChild(e)}function Cp(e,o){for(let a of[...e.querySelectorAll(".reviewDisplayPro")])ro(a);let t=o.mode;if(t==="acceptAll"||t==="rejectAll"){for(let a of[...e.querySelectorAll(".reviewSeiPro")]){let i=a.getAttribute("data-review");i==="add"?(Ys(a),t==="acceptAll"?lt(a):ro(a)):i==="delete"&&(t==="acceptAll"?ro(a):lt(a))}return}if(t!=="accept"&&t!=="reject")return;let r=[...e.querySelectorAll("span[data-id-review]")].find(a=>a.getAttribute("data-id-review")===String(o.idReview));if(!r)return;let n=(r.getAttribute("data-review")??o.type)==="add";n&&Ys(r),t==="accept"?n?lt(r):ro(r):n?ro(r):lt(r)}var wp=new Set(["P","SPAN","B","I","U","S","STRONG","EM","BR","SUB","SUP","DEL","INS"]),Ap=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","BASE","FORM","SVG","MATH","TEMPLATE","NOSCRIPT"]),Mp=new Set(["class","style"]);function Sp(e){for(let o of[...e.querySelectorAll(".reviewDisplayPro")])ro(o);for(let o of[...e.querySelectorAll("*")]){if(!o.parentNode)continue;let t=o.tagName.toUpperCase();Ap.has(t)?ro(o):wp.has(t)||o.replaceWith(...o.childNodes)}for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes]){let r=t.name.toLowerCase(),n=r==="style"&&/url\s*\(|expression|javascript:|@import/i.test(t.value);(!Mp.has(r)||n)&&o.removeAttribute(t.name)}}var Ks=new WeakMap,Ip=e=>{let o=Ks.get(e);if(o)return o;let t={balao:null,gerenciador:null,instrumentados:new WeakSet,avisouCk5:!1,mousedownLigado:!1};return Ks.set(e,t),t};function Zs(e){let o=e.adaptador,t=Ip(e),r=e.win,n=e.doc,a=N=>X(n,N),i=()=>{let N=r.getOptionsPro?.("usuarioSistema");return typeof N=="string"?N:""},l=N=>new e.win.DOMParser().parseFromString(`<!doctype html><html><body>${N}</body></html>`,"text/html");function s(N,O,H){let W=N.comment??"",U=String(N.id_review),K=String(N.type),ae=vo(K),se=N.html?typeof N.html=="string"?we(n,N.html):N.html:null,fe=(Pe,Me,no,Al,Ml)=>{let gt=f("span",{class:"action",role:"button",tabindex:"0",style:`float:right;font-size:80%;margin-left:10px;cursor:pointer;color:${Me};`,...H?{}:{"data-spro-click":"parent.removeReviewPro"},"data-readonly":String(O),"data-id-review":U,"data-mode":Pe,"data-type":K,title:Al},xe(Ml,14,n),` ${no}`);return H&&(gt.addEventListener("click",()=>H.decidir(Pe,U,K,O)),gt.addEventListener("keydown",Qr=>{let Fr=Qr.key;(Fr==="Enter"||Fr===" ")&&(Qr.preventDefault(),H.decidir(Pe,U,K,O))})),gt},ke=W===""?O?"Nenhum coment\xE1rio":"Adicionar coment\xE1rio":W,Ce=Pe=>{let Me=f("span",{style:"color:#777;font-size:90%;display:block;font-style:italic;margin:10px 0 5px 0;padding:5px;border-radius:5px;",...Pe?{"data-info":W===""?"new":"update",...H?{}:{"data-spro-click":"parent.addCommentReviewPro"}}:{}},xe("nota",14,n)," ",f("span",{class:"commentReview info",style:"padding:3px;"},ke));return Pe&&H&&Me.addEventListener("click",()=>H.comentar(Me)),Me},Ve=i()===N.user&&!O;return f("div",{class:"reviewDisplayPro",unselectable:"on"},f("span",{contenteditable:"false"},N.text?f("span",{style:"margin:5px;display:block;"},f("span",{style:`background-color:${ae.fundo};`},f(ae.tag,{style:`color:${ae.texto};`},N.text))):null,se?f("div",{class:"textReview","data-spro-tip":"Clique para rolar at\xE9 o texto",...H?{onclick:()=>H.rolar(U)}:{"data-spro-click":"scroolToReview","data-spro-args":JSON.stringify([U])}},...se):null,f("span",{style:"color:#777;font-size:90%;margin-left:5px;"},xe("pessoa",14,n),f("span",{class:"info"})," ",f("strong",{class:"title-reviewtip",title:N.user},N.user)),f("span",{style:"color:#777;font-size:80%;margin-left:10px;font-style:italic;"},xe("relogio",13,n),` ${N.date}`),fe("accept","#9CB639","Aceitar","Aceitar revis\xE3o","check"),fe("reject","#E46E64","Rejeitar","Rejeitar revis\xE3o","cancelar"),Ve?Ce(!0):W===""&&!O?null:Ce(!1)))}function c(N){return{date:N.getAttribute("data-date-review")??"",id_review:N.getAttribute("data-id-review")??"",type:N.getAttribute("data-review")??"",user:N.getAttribute("data-user-review")??"",comment:N.getAttribute("data-comment")??"",text:!1}}function d(N,O){return o.somenteLeitura(N)?(o.recusarEscrita(),!1):(o.versao===4?o.withEdit(N,()=>o.transformBodyHtml(N,O)):o.transformBodyHtml(N,O),!0)}function m(N,O){let H=l(N).body;return O(H),H.innerHTML}function y(N){let O=t.balao;if(O){if(!N){let H=!1;try{H=O.el.matches(":hover")}catch{H=!1}if(H)return}O.el.remove(),t.balao=null}}function v(N,O){y(!0);let H=N?.closest?.("span.reviewSeiPro");if(!H)return;let W={rolar:ae=>$(ae),decidir:(ae,se,fe,ke)=>S({mode:ae,idReview:se,type:fe,readonly:ke}),comentar:ae=>E(ae)},U=s(c(H),!1,W);U.setAttribute("style",vp),n.body.append(U),t.balao={el:U,marca:H};let K=H.getBoundingClientRect?.();if(K){let ae=H.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),se=U.getBoundingClientRect?.().width??0,fe=Math.max(8,Math.min(K.left+(ae?.left??0),(e.win.innerWidth||0)-se-8));U.style.left=`${fe}px`,U.style.top=`${K.bottom+(ae?.top??0)+4}px`,U.style.setProperty("margin","0","important")}}function g(N){y(!1)}function u(N,O){O!==""?(N.setAttribute("data-comment",O.replace(/(\r\n|\n|\r)/gm," ")),N.setAttribute("data-date-review",Pr())):N.removeAttribute("data-comment")}function x(N){let O=o.getInstance(N);if(!O)return;if(o.versao!==5){o.saveSnapshot(O);return}let H=N.getAttribute("data-id-review")??"",W=N.getAttribute("data-comment"),U=N.getAttribute("data-date-review");d(O,K=>m(K,ae=>{let se=[...ae.querySelectorAll("span[data-id-review]")].find(fe=>fe.getAttribute("data-id-review")===H);se&&(W!==null?(se.setAttribute("data-comment",W),U!==null&&se.setAttribute("data-date-review",U)):se.removeAttribute("data-comment"))}))}function E(N){let O=N.querySelector(".commentReview");if(!O)return;let H=o.getInstance(N);if(H&&o.somenteLeitura(H)){o.recusarEscrita();return}let W=(t.balao?.el.contains(N)?t.balao.marca:null)??N.closest(".reviewSeiPro");if(!W||(N.getAttribute("data-info")==="new"&&(O.textContent=""),O.setAttribute("contenteditable","true"),O.focus?.(),O.getAttribute("data-spro-edicao")))return;O.setAttribute("data-spro-edicao","sim");let U=()=>{let K=(O.textContent??"").trim();N.setAttribute("data-info",K!==""?"update":"new"),u(W,K)};O.addEventListener("keydown",K=>{if(K.key==="Enter"){K.preventDefault(),O.blur?.();return}setTimeout(U,100)}),O.addEventListener("blur",()=>{U(),x(W)})}function k(N){N&&E(N)}function w(N){let O=n.querySelector("#boxReviews");O&&(O.replaceChildren(f("div",{class:"spro-nota"},f("label",{},N))),n.querySelector("#reviewBarra")?.setAttribute("hidden",""))}function C(N,O,H){let W=O??o.getInstance(N);if(!W)return;let U=H??{mode:N?.getAttribute("data-mode")??void 0,idReview:N?.getAttribute("data-id-review")??void 0,type:N?.getAttribute("data-type")??void 0,readonly:N?.getAttribute("data-readonly")==="true"};if(y(!0),!d(W,ae=>m(ae,se=>Cp(se,U))))return;if(U.mode==="acceptAll"||U.mode==="rejectAll"){if(!n.querySelector("#boxReviews"))return;w(kp);let ae=t.gerenciador;setTimeout(()=>{ae&&t.gerenciador===ae&&ae.fechar()},3e3)}else U.readonly&&J()}function S(N){let O=o.getInstance();O&&C(null,O,N)}function _(N){let O=o.getInstance(N);O&&C(N,O)}function q(N){for(let O of o.getAllInstances()){let H=o.findInBody(O,".reviewSeiPro").find(W=>W.getAttribute("data-id-review")===N);if(H)return H}return null}function $(N){let O=q(String(N));if(!O)return;let H=n.getElementById("divEditores");if(o.versao===4&&H?.scrollTo){let W=O.closest("p")??O,U=W.getBoundingClientRect?.();if(U){H.scrollTo({top:U.top+(W.ownerDocument.defaultView?.pageYOffset??0)+200,behavior:"smooth"});return}}O.scrollIntoView?.({behavior:"smooth",block:"center"})}function z(N,O,H,W=!0){let U=vo(N);return f("span",{"data-review":N,class:"reviewSeiPro","data-id-review":O,"data-date-review":Pr(),"data-user-review":i(),style:`background-color:${U.fundo};`},...W?[f(U.tag,{style:`color:${U.texto};`},...H)]:H)}function j(N,O,H,W,U,K){let ae=ze(8);if(H==="change"){if(o.versao===4){let no={"data-review":O,"data-user-review":i(),"data-date-review":Pr(),"data-id-review":ae,class:"reviewSeiPro"};o.applyStyle(N,{element:"span",attributes:{...no,style:`background-color: ${vo(O).fundo}`}}),o.applyStyle(N,{element:vo(O).tag,attributes:{...no,style:`color:${vo(O).texto}`}});return}let Ce=o.getSelectedHtml(N),Ve=vo(O),Pe=Ce?we(n,Ce):[f(Ve.tag,{style:`color:${Ve.texto};`})],Me=z(O,ae,Pe,!1);o.withEdit(N,()=>o.insertHtml(N,Me.outerHTML));return}let se=z(O,ae,[n.createTextNode(W)]),fe=U?'<span class="reviewSP">&nbsp;</span> ':"",ke=K?`${f("p",{class:K},se).outerHTML} `:se.outerHTML+fe;o.withEdit(N,()=>o.insertHtml(N,ke))}function V(N,O,H,W,U){let K=o.getInstance();K&&j(K,N==="delete"?"delete":"add",O==="change"?"change":"insert",H??"",W??!1,U??!1)}let G=()=>[...n.querySelectorAll(".getReviewButton")],Y=()=>G().some(N=>N.classList.contains("cke_button_on"));function A(N){let O=N,H=typeof O.getSelection=="function"?O.getSelection():null;return H&&typeof H.getRanges=="function"&&typeof O.createRange=="function"?O:null}let p=()=>e.win.CKEDITOR??{};function h(N){let O=N.getSelection()?.getRanges()??[],H=O[O.length-1];if(!H||!N.createRange)return null;let W=N.createRange();return W.setStart(H.endContainer,H.endOffset),W.setEnd(H.endContainer,H.endOffset),W}function b(N,O){let H=N.getSelection()?.getRanges()[0];if(!H)return null;let W=H.startContainer,U=p(),K=U.NODE_TEXT??3,ae=O==="prev"?H.startOffset-1:H.startOffset;if(W.type===K&&H.startOffset)return W.getText()[ae]??null;let se=U.dom?.walker;if(!se||!N.editable)return null;H.collapse(!0),H.setStartAt(N.editable(),U.POSITION_AFTER_START??3);let fe=new se(H);for(let ke=fe.previous();ke;ke=fe.previous())if(ke.type===K)return ke.getText().slice(-1);return null}function M(N){let O=N.getSelection()?.getNative?.(),H=O?.focusNode?.parentElement??null,W=O?.anchorNode?.parentElement??null,U=[];for(let K=H;K&&(U.push(K.cloneNode(!0)),K!==W);K=K.nextElementSibling);return U}let T=N=>N?.closest("span")?.getAttribute("data-review")==="add";function I(N,O,H){let W=H.data?.keyCode,U=H.data?.domEvent?.$?.key??"",K=O.getSelection();if(!K)return;let ae=K.getStartElement()?.$??null,se=ae?.closest("span")??null,fe=K.getSelectedText();if(se?.classList.contains("commentReview"))return;let ke=Ce=>Ce===" "?"\xA0":Ce;if(fe===""&&W===8&&se?.getAttribute("data-review")!=="add"){o.saveSnapshot(N);let Ce=h(O),Ve=b(O,"prev");Ve&&j(N,"delete","insert",ke(Ve),!1,!1),Ce&&K.selectRanges([Ce]),o.saveSnapshot(N)}else if(fe===""&&W===46){o.saveSnapshot(N),h(O);let Ce=b(O,"next");Ce&&j(N,"delete","insert",ke(Ce),!1,!1),o.saveSnapshot(N)}else if(!D(U,H))if(fe!==""){o.saveSnapshot(N);let Ce=L(W,U);if(fe.includes(`

`)){for(let Me of M(O))j(N,"delete","insert",Me.textContent??"",!0,Me.getAttribute("class")??!1);o.saveSnapshot(N)}else j(N,"delete","insert",fe,!0,!1),j(N,"add","insert",Ce,!1,!1),o.saveSnapshot(N);let Pe=(O.getSelection()?.getStartElement()?.$??null)?.closest("span")??null;if(W!==8&&W!==46&&U.length===1&&Pe?.getAttribute("data-review")==="add"){let Me=h(O);setTimeout(()=>{for(let no of Pe.querySelectorAll("u"))no.textContent=U;Me&&O.getSelection()?.selectRanges([Me])})}}else T(ae)||(o.saveSnapshot(N),j(N,"add","change","",!1,!1),o.saveSnapshot(N))}let D=(N,O)=>N===""||xp.has(N)||N.startsWith("Arrow")||P(O),P=N=>{let O=N.data?.domEvent?.$;return!!(O&&(O.ctrlKey||O.metaKey)&&!O.altKey)};function L(N,O){return N===8?" ":N===46||N===32?"":O.length===1?O:""}function R(N,O){let H=O.data?.keyCode,W=O.data?.domEvent?.$?.key??"";if(D(W,O))return;let U=o.getSelectedText(N);if(U!==""){let K=L(H,W);j(N,"delete","insert",U,!0,!1),K&&j(N,"add","insert",K,!1,!1);return}t.avisouCk5||(t.avisouCk5=!0,a(Ep))}function B(N){let O=o.getInstance();O&&Z(O,N??{})}function Q(N){let O=o.getInstance(N??null);return!O||t.instrumentados.has(O)?!1:(o.versao===4?o.on(O,"key",H=>{Y()&&Z(O,H)}):o.on(O,"keydown",H=>{let W=H;Y()&&Z(O,{data:{keyCode:W.keyCode,domEvent:{$:W}}})}),t.instrumentados.add(O),!0)}function Z(N,O){let H=o.versao===4?A(N):null;H?I(N,H,O):R(N,O)}function re(N){let O=G(),H=!Y();for(let W of O)W.classList.add(H?"cke_button_on":"cke_button_off"),W.classList.remove(H?"cke_button_off":"cke_button_on"),W.setAttribute("aria-pressed",String(H));H&&Q(N??null)}function ce(N){let O=o.findInBody(N,".reviewSeiPro"),H=new Set,W={rolar:K=>$(K),decidir:(K,ae,se,fe)=>S({mode:K,idReview:ae,type:se,readonly:fe}),comentar:()=>{}},U=[];for(let K of O){let ae=K.getAttribute("data-id-review")??"";if(ae!==""&&H.has(ae))continue;H.add(ae);let se=(K.closest("p")??K).cloneNode(!0);for(let ke of[se,...se.querySelectorAll(".reviewSeiPro")])ke.classList.contains("reviewSeiPro")&&(ke.getAttribute("data-id-review")??"")===ae&&ke.classList.add("reviewHighlights");Sp(se);let fe=[...se.childNodes].map(ke=>n.importNode(ke,!0));U.push(s({...c(K),html:fe},!0,W))}return U}function J(N){let O=n.querySelector("#boxReviews");if(!O)return;y(!0);let H=o.getInstance(),W=H?ce(H):[],U=n.querySelector("#reviewBarra");if(W.length===0){O.replaceChildren(f("div",{class:"spro-nota"},f("label",{},N??yp))),U?.setAttribute("hidden","");return}O.replaceChildren(...W),U?.removeAttribute("hidden");let K=n.querySelector("#reviewContagem");K&&(K.textContent=W.length===1?"1 revis\xE3o no documento":`${W.length} revis\xF5es no documento`)}function ge(N){if(!o.getInstance(N??null))return;t.gerenciador?.fechar();let H=se=>()=>S({mode:se}),W=f("button",{type:"button",class:"spro-botao",id:"reviewRejectAll",title:"Rejeitar todas as revis\xF5es",onclick:H("rejectAll")},"Rejeitar todas"),U=f("button",{type:"button",class:"spro-botao primario",id:"reviewAcceptAll",title:"Aceitar todas as revis\xF5es",onclick:H("acceptAll")},"Aceitar todas"),K=ne(de("Altera\xE7\xF5es e coment\xE1rios marcados no texto. Aceitar mant\xE9m a altera\xE7\xE3o; rejeitar a desfaz. Clique no trecho para ir at\xE9 ele no documento."),f("div",{class:"spro-barra",id:"reviewBarra"},f("span",{class:"spro-nota",id:"reviewContagem"}),f("div",{style:"display:flex;gap:8px;"},W,U)),f("div",{id:"boxReviews"}));K.id="dialogReviewPro";let ae=ee(n,{titulo:"Gerenciar Revis\xF5es",largura:700,conteudo:K,aoFechar:()=>{t.gerenciador===ae&&(t.gerenciador=null),y(!0)}});t.gerenciador=ae,J()}return{globais:{setStyleReview:V,showReviewTips:v,hideReviewTips:g,scroolToReview:$,getHtmlReviewDisplayPro:(N,O)=>s(N,O??!1,null).outerHTML,addCommentReviewPro:k,removeReviewPro:_,setRemoveReviewPro:C,getBoxCtrReview:ge,getDialogReview:()=>{},contentDialogReview:J,getBoxReview:re,initStyleReview:Q,getStyleReview:B},iniciar:()=>{o.versao!==5||t.mousedownLigado||(t.mousedownLigado=!0,n.addEventListener("mousedown",N=>{let O=N.target;if(!O||t.balao?.el.contains(O))return;let H=O.closest?.("span.reviewSeiPro");H&&O.closest(".ck-editor__editable_inline")&&e.checkOpcao("revisaotexto")?v(H):y(!1)},!0))}}}var Js={id:"review",globais:e=>Zs(e).globais,iniciar:e=>Zs(e).iniciar()};var Tp='<p class="sessionBreakPro" style="counter-reset: paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 "></p>',Dp="paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 ",Xs={id:"session-break",globais:e=>({getSessionBreak:o=>at(e,o,Tp,(t,r)=>{if(e.adaptador.versao!==5)return;let n=t,a=n.plugins?.has("GeneralHtmlSupport")?n.plugins.get("GeneralHtmlSupport"):null,i=Ne(n,r)?.previousSibling;a&&i?.name==="paragraph"&&a.setModelHtmlStyles("p",{"counter-reset":Dp},i)})})};var Pp="\u2588",Ie="sigiloSEI",Ge="sigiloSEI_tarja",Lp="https://seipro.app/pages/SIGILODOC.html",ut=e=>e,Np=e=>String(e).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),dt=(e,o)=>new RegExp(`\\b${Np(e)}\\b`,o),Ue=(e,o,t)=>e===1?o:t,_p=e=>e.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi)??[],Rp=e=>e.match(/(([0-9]{3}.[0-9]{3}.[0-9]{3}-[0-9]{2}))/gi)??[],el=e=>[...e].sort().filter((o,t,r)=>!t||o!==r[t-1]);function Lr(e){let o=e.parentNode;if(o){for(;e.firstChild;)o.insertBefore(e.firstChild,e);o.removeChild(e)}}function ol(e,o){let t=dt(o,"igm");for(let r of[...e.childNodes])if(r.nodeType===3){let n=r.nodeValue??"";if(t.lastIndex=0,!t.test(n))continue;t.lastIndex=0;let a=r.ownerDocument,i=a.createDocumentFragment(),l=0,s=t.exec(n);for(;s!==null;){if(s[0]==="")t.lastIndex++;else{s.index>l&&i.appendChild(a.createTextNode(n.slice(l,s.index)));let c=a.createElement("span");c.className=Ie,c.textContent=s[0],i.appendChild(c),l=s.index+s[0].length}s=t.exec(n)}l<n.length&&i.appendChild(a.createTextNode(n.slice(l))),r.parentNode?.insertBefore(i,r),r.parentNode?.removeChild(r)}else if(r.nodeType===1){let n=r;if(n.classList?.contains(Ie)||n.classList?.contains(Ge))continue;ol(n,o)}}function tl(e){let o=e?.classes;if(!o)return[];if(typeof o=="string")return o.split(/\s+/);if(Array.isArray(o))return o.slice();let t=o;if(typeof t.forEach=="function"){let r=[];return t.forEach(n=>{r.push(n)}),r}return Object.keys(o)}function ct(e){return!e||typeof e.is!="function"||!e.is("$text")?!1:tl(e.getAttribute("htmlSpan")).includes(Ie)}function Op(e){let o={...e},t=tl(e).filter(n=>n&&n!==Ie);t.length?o.classes=t:delete o.classes;let r=n=>!n||typeof n=="object"&&Object.keys(n).length===0;return r(o.classes)&&r(o.attributes)&&r(o.styles)?null:o}function zp(e){try{let o=e.document.selection,t=o.getFirstPosition();if(!t)return null;let r=t.textNode;if(ct(r)||(r=ct(t.nodeAfter)?t.nodeAfter:o.isCollapsed&&ct(t.nodeBefore)?t.nodeBefore:null),!r)return null;let n=r.getAttribute("htmlSpan"),a=JSON.stringify(n),i=c=>ct(c)&&JSON.stringify(c.getAttribute("htmlSpan"))===a,l=r,s=r;for(;i(l.previousSibling);)l=l.previousSibling;for(;i(s.nextSibling);)s=s.nextSibling;return{range:e.createRange(e.createPositionBefore(l),e.createPositionAfter(s)),valor:n}}catch{return null}}function Nr(e){if(!e)return;let o=ut(e);if(o.model||o._saidaSigiloProRegistrada)return;let t=o.dataProcessor?.htmlFilter;!t||typeof t.addRules!="function"||(o._saidaSigiloProRegistrada=!0,t.addRules({elements:{span(r){let n=r.attributes;n&&/(^|\s)sigiloSEI_tarja(\s|$)/.test(n.class??"")&&delete n["data-text"]}}},{applyToAll:!0}))}function $p(e){if(!e)return!1;if(typeof e=="string")return/(^|\s)sigiloSEI_tarja(\s|$)/.test(e);let o=e;return typeof o.indexOf=="function"?o.indexOf(Ge)!==-1:typeof o.has=="function"?o.has(Ge):Object.hasOwn(e,Ge)}function _r(e){if(!e)return;let o=ut(e);if(!o.model||o._saidaSigiloCK5ProRegistrada)return;let t=o.data?.downcastDispatcher;!t||typeof t.on!="function"||(o._saidaSigiloCK5ProRegistrada=!0,t.on("attribute",(r,n,a)=>{if(a?.options?.seiProInterno)return;let i=n?.attributeNewValue;if(!i||typeof i!="object"||!i.attributes||!Object.hasOwn(i.attributes,"data-text")||!$p(i.classes))return;let l={};for(let s of Object.keys(i.attributes))s!=="data-text"&&(l[s]=i.attributes[s]);n.attributeNewValue={...i,attributes:l}},{priority:"high"}))}function qp(e){Nr(e),_r(e)}function Re(e,...o){let t=e==="ok"?"check":e==="aviso"?"alerta":"nota",r=e==="ok"?"var(--spro-ok)":e==="aviso"?"var(--spro-aviso)":"var(--spro-destaque)",n=xe(t,15);return n.setAttribute("style",`color:${r};vertical-align:-2px;margin-right:6px;`),f("label",{},n,...o)}var jp=()=>f("br"),rl={id:"sigilo",globais(e){let o=e.adaptador,t=e.win,r=C=>X(e.doc,C);function n(C,S){let _=e.doc.defaultView?.DOMParser??globalThis.DOMParser,q=new _().parseFromString(`<!doctype html><html><body>${C}</body></html>`,"text/html");return S(q.body),q.body.innerHTML}function a(C){let S=null;return o.transformBodyHtml(C,_=>(S=_,_)),S}let i=(C,S)=>typeof t.randomNumber=="function"?t.randomNumber(C,S):Math.floor(Math.random()*(S-C+1)+C);function l(C,S){if(typeof t.hasSelection=="function"&&!t.hasSelection(C))return r(S),null;let _=o.getSelectedHtml(C);return _||(r(S),null)}function s(C){let S=o.getInstance(C);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let _=ut(S).model;if(_){let j=zp(_);if(j){_.change(V=>{let G=Op(j.valor);G?V.setAttribute("htmlSpan",G,j.range):V.removeAttribute("htmlSpan",j.range)});return}}let q=_?null:o.getSelectionElement(S),$=q?.closest?q.closest(`span.${Ie}`):null;if($){let j=`seiProUnmark_${Date.now()}`;try{$.setAttribute("data-seipro-unmark",j)}catch{}o.transformBodyHtml(S,V=>n(V,G=>{let Y=G.querySelector(`span.${Ie}[data-seipro-unmark="${j}"]`);Y&&Lr(Y)}));return}let z=l(S,"Selecione um texto para adicionar a marca de sigilo.");z!==null&&o.withEdit(S,()=>o.insertHtml(S,`<span class="${Ie}">${z}</span>`))}function c(C){let S=o.getInstance(C);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let _=l(S,"Selecione um texto para tarjar.");_!==null&&(o.withEdit(S,()=>o.insertHtml(S,`<span class="${Ie}">${_}</span>`)),setTimeout(()=>x(null,"apply",!1,!1,S),0))}let d=(C,S)=>C?.querySelector(`#${S}`)??null,m=(C,...S)=>{C&&(C.replaceChildren(...S),C.removeAttribute("hidden"))},y=C=>{C&&(C.replaceChildren(),C.setAttribute("hidden",""))},v=C=>C&&typeof C.querySelector=="function"?C:null;function g(C,S){let _=v(C);if(!_)return;let q=S??o.getInstance();if(!q)return;let $=o.getBodyContainer(q),z=$?$.querySelectorAll(`p span.${Ie}`).length:0;m(d(_,"tabSigilo1_result"),z===0?Re("info",'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o bot\xE3o de marca de sigilo da barra de ferramentas.'):Re("info",`${z} ${Ue(z,"marca","marcas")} de sigilo ${Ue(z,"encontrada","encontradas")} no documento!`))}function u(C){let S=C??o.getInstance();S&&o.transformBodyHtml(S,_=>n(_,q=>{let $=q.querySelectorAll(`.${Ge}`).length;for(let z of q.querySelectorAll(".sigiloSEI_sigilo_mark"))z.parentNode?.removeChild(z);if($>0){let z=q.ownerDocument.createElement("p");z.setAttribute("class","sigiloSEI_sigilo_mark"),z.setAttribute("contenteditable","false"),z.setAttribute("style","font-size: 6pt;color: #ccc;font-family: monospace;"),z.textContent=`#_contem_${$}_marcas_sigilo`,q.appendChild(z)}}))}function x(C,S,_=!1,q=!1,$){let z=$??o.getInstance();if(!z)return;let j=v(C),V=d(j,"tabSigilo1_result"),G=d(j,"tabSigilo2_result"),Y=d(j,"tabSigilo3_result"),A=ut(z).model;if(S==="replace"){let p=d(j,"inputSigiloTexto"),h=_||(j?(p?.value??"").trim():""),b;if(h!==""){let M=0;q&&j&&(M=Number.parseInt(G?.querySelector(".count")?.textContent??"0",10)||0);let T=0,I=0;if(o.transformBodyHtml(z,D=>n(D,P=>{for(let R of P.querySelectorAll("p")){for(let B of R.querySelectorAll(`span.${Ie}`))dt(h,"igm").test(B.textContent??"")&&Lr(B);ol(R,h)}T=[...P.querySelectorAll("p")].map(R=>R.textContent).join(" ").match(dt(h,"igm"))?.length??0})),A&&T>0){let D=dt(h,"i"),P=a(z);I=T,T=0,typeof P=="string"&&n(P,L=>{for(let R of L.querySelectorAll(`p span.${Ie}`))D.test(R.textContent??"")&&T++})}if(T===0&&I>0)b=Re("aviso","Texto encontrado, mas o editor n\xE3o manteve a marca de sigilo.");else if(T>0){let D=T+M;b=Re("ok",f("span",{class:"count"},String(D)),` ${Ue(D,"marca","marcas")} ${Ue(D,"adicionada","adicionadas")} com sucesso!`)}else b=Re("info","Nenhum texto encontrado!")}else b=Re("info","Digite um texto para adicionar a marca de sigilo");j&&(m(G,b),y(Y),g(j,z))}else if(S==="remove"){let p=0;o.transformBodyHtml(z,b=>n(b,M=>{for(let T of M.querySelectorAll(`span.${Ie}`))Lr(T),p++;for(let T of M.querySelectorAll(`span.${Ge}`)){let I=T.getAttribute("data-text");if(typeof I!="string"||I==="")continue;let D=we(M.ownerDocument,`<div>${I}</div>`)[0];for(;D?.firstChild;)T.parentNode?.insertBefore(D.firstChild,T);T.parentNode?.removeChild(T),p++}}));let h=p===0?Re("info","Nenhuma marca encontrada!"):Re("ok",`${p} ${Ue(p,"marca","marcas")} ${Ue(p,"removida","removidas")} com sucesso!`);j&&(m(Y,h),y(G),g(j,z)),u(z)}else if(S==="apply"){qp(z);let p=0,h=0;if(o.transformBodyHtml(z,b=>n(b,M=>{h=M.querySelectorAll(`span.${Ge}`).length;for(let T of M.querySelectorAll(`span.${Ie}`))M.contains(T)&&(T.setAttribute("data-text",T.innerHTML),T.textContent=Pp.repeat(i(8,15)),T.setAttribute("class",Ge),p++)})),A&&p>0){let b=a(z);typeof b=="string"&&n(b,M=>{p=Math.min(p,Math.max(0,M.querySelectorAll(`span.${Ge}`).length-h))})}p>0?m(V,Re("ok",`${p} ${Ue(p,"marca","marcas")} ${Ue(p,"tarjada","tarjadas")} com sucesso!`,jp(),`${Ue(p,"Esta marca tarjada poder\xE1 ser revertida","Estas marcas tarjadas poder\xE3o ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`)):j&&g(j,z),j&&(y(G),y(Y)),u(z)}else if(S==="email_cpf"){j&&y(G);let h=o.getBodyContainer(z)?.textContent??"",b=el(_p(h)),T=[...el(Rp(h)),...b];if(T.length===0){j&&m(G,Re("info","Nenhum dado pessoal (e-mail ou CPF) encontrado!"));return}for(let I of T)x(j,"replace",I,!0,z)}}function E(C){let S=C??o.getInstance();if(!S)return;let _=o.getSelectedText(S)||"",q=f("input",{type:"text",id:"inputSigiloTexto",value:_,placeholder:"Texto a marcar",autocomplete:"off",spellcheck:"false"}),$=(b,M,T,I=!0)=>f("button",{type:"button",id:b,class:I?"spro-botao primario":"spro-botao",onclick:T},M),z=b=>f("div",{id:b,class:"spro-nota",hidden:""}),j=f("div",{id:"dialogSigiloPro",class:"spro-form"}),V=b=>()=>x(j,b,!1,!1,S),G=ne(de("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),F("Localizar texto e adicionar marca de sigilo",{para:"inputSigiloTexto",dica:"Cada ocorr\xEAncia do texto, no documento inteiro, recebe a marca de sigilo."},f("div",{class:"spro-linha"},q,$("btnSigiloReplace","Adicionar",V("replace")))),F("Localizar dados pessoais",{dica:"Procura e-mails e CPFs em todo o documento e adiciona a marca de sigilo a cada um."},f("div",{},$("btnSigiloEmailCpf","Localizar dados pessoais",V("email_cpf"),!1))),z("tabSigilo2_result")),Y=ne(de("A tarja cobre com blocos pretos todo o texto que est\xE1 com marca de sigilo."),F("Aplicar tarja de sigilo no documento",{},f("div",{},$("btnSigiloApply","Aplicar tarja",V("apply")))),z("tabSigilo1_result")),A=ne(de("Tira as marcas de sigilo e devolve o texto original das tarjas."),F("Remover todas as marcas de sigilo do documento",{},f("div",{},$("btnSigiloRemove","Remover marcas",V("remove")))),z("tabSigilo3_result"),f("div",{id:"tabSigilo3_info",class:"spro-nota"},Re("aviso","Marcas de sigilo j\xE1 tarjadas n\xE3o poder\xE3o ser revertidas ap\xF3s salvar e abandonar este editor de documentos."))),p=ne(de("Acesse o guia r\xE1pido sobre como ",f("a",{href:Lp,target:"_blank",rel:"noopener noreferrer",class:"linkDialog"},"adicionar marca de sigilo e tarjas pretas de confidencialidade"),".")),h=Se("sigilo",[["localizar","1. Localizar texto e dados pessoais"],["tarjar","2. Tarjar marcas de sigilo"],["remover","Remover marcas"],["guia","Guia r\xE1pido"]],{localizar:G,tarjar:Y,remover:A,guia:p});j.append(f("div",{id:"sigiloTabs"},h.barra,f("div",{},...h.paineis))),ee(e.doc,{titulo:"Gerenciar marcas de sigilo do documento",largura:720,conteudo:j}),h.selecionar("localizar"),g(j,S)}function k(C){let S=o.getInstance(C);S&&E(S)}function w(){}return{getMarkSigilo:s,getTarjaSigilo:c,getBoxSigilo:k,getDialogSigilo:w,openDialogSigilo:E,actionsMarkSigilo:x,registrarSaidaSigiloCK4Pro:Nr,registrarSaidaSigiloCK5Pro:_r,rodapeSigiloMark:u,htmlTabSigiloResult:g}},iniciar(e){if(e.adaptador.versao===5)_r(e.adaptador.getInstance());else for(let o of e.adaptador.getAllInstances())Nr(o)}};var nl=["seiSlim","seiSlim_parent","seiSlim_view"],pt="seiSlim_editor";function al(e,o){for(let t of e.doc.querySelectorAll(".getNewStyleButton"))t.classList.toggle("cke_button_on",o),t.classList.toggle("cke_button_off",!o)}function il(e,o){if(o){for(let t of e.doc.head.querySelectorAll('link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]'))t.remove();e.win.insertFontIcon?.("head"),e.doc.body.classList.add(...nl),(e.win.localStorage?.getItem("darkModePro")||e.doc.documentElement.getAttribute("data-spro-tema")==="escuro")&&e.doc.body.classList.add("dark-mode")}else e.doc.body.classList.remove(...nl),e.win.localStorage?.getItem("seiSlim")||e.doc.body.classList.remove("dark-mode")}var sl={id:"style-editor",iniciar(e){e.win.addEventListener("storage",o=>{let t=o;if(t.key!==pt)return;let r=!!t.newValue;al(e,r),il(e,r)})},globais(e){function o(t){t==="set"?e.win.localStorage.setItem(pt,"true"):e.win.localStorage.removeItem(pt),il(e,t==="set")}return{getBoxStyleEditor(t){let r=!e.win.localStorage.getItem(pt);al(e,r),o(r?"set":"remove")},updateStyleEditor:o}}};var ll="seipro-estilos-frequentes-css",Rr="spro-estilo-frequente",Or="spro-estilo-frequente-ultimo",cl="Mais usados";function zr(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function Bp(e,o){let t=zr(e,"EstiloUI")?.estilosPermitidos;if(!t||typeof t.remove!="function"||typeof t.addMany!="function")return 0;let r=Array.from(t),n=r;try{let c=e.model.document.selection.anchor?.root?.rootName,d=zr(e,"EstiloEditing")?.getEstilosPermitidos?.(c);Array.isArray(d)&&d.length===r.length&&d.every(m=>r.includes(m))&&(n=d)}catch{}let{frequentes:a}=To(n.map(c=>c.nome),mo(o)),i=new Set(a),l=new Map(n.map(c=>[c.nome,c])),s=[...a.map(c=>l.get(c)).filter(c=>!!c),...n.filter(c=>!i.has(c.nome))];if(s.length!==r.length||s.some((c,d)=>c!==r[d])){for(;t.length;)t.remove(0);t.addMany(s)}return a.length}function Hp(e){if(e<=0)return"";let o=".ck.ck-dropdown.estilo .ck-dropdown__panel .ck-list";return[`${o} > li:nth-child(${e}) { border-bottom: 1px solid var(--ck-color-base-border, #c4c4c4); margin-bottom: 4px; padding-bottom: 4px; }`,`${o} > li:first-child::before { content: "${cl}"; display: block; padding: 4px 10px 2px; font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; opacity: .65; }`].join(`
`)}var Qp=[`li.${Or} { border-bottom: 1px solid #c4c4c4; margin-bottom: 3px; padding-bottom: 3px; }`,`ul.cke_panel_list > li.${Rr}:first-child::before { content: "${cl}"; display: block; padding: 4px 6px 2px; font: bold 10px/1.2 Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; color: #666; }`].join(`
`);function dl(e,o){if(!e)return;let t=e.getElementById(ll);if(!t){if(!o)return;t=e.createElement("style"),t.id=ll,(e.head||e.documentElement).appendChild(t)}t.textContent!==o&&(t.textContent=o)}function Fp(e,o){let t=e?._?.list,r=t?._?.items,n=t?.element?.$;if(!r||!n)return 0;let a=n.ownerDocument,i=Object.keys(r),{frequentes:l}=To(i,mo(o)),s=new Set(l),c=[...l,...i.filter(y=>!s.has(y))],d=a.activeElement,m=new Map;for(let y of c){let v=a.getElementById(r[y]??"");v?.parentElement&&(v.classList.toggle(Rr,s.has(y)),v.classList.remove(Or),m.set(v.parentElement,[...m.get(v.parentElement)??[],v]))}for(let[y,v]of m){v.filter(x=>x.classList.contains(Rr)).at(-1)?.classList.add(Or);let u=Array.from(y.children).filter(x=>v.includes(x));if(!(u.length===v.length&&u.every((x,E)=>x===v[E])))for(let x of v)y.appendChild(x)}return d&&d!==a.activeElement&&n.contains(d)&&d.focus?.(),l.length&&dl(a,Qp),l.length}var ul={id:"styles-frequentes",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("estilosfrequentes"))return;let o=(()=>{try{return e.win.localStorage??null}catch{return null}})();if(e.adaptador.versao===5){let t=e.adaptador.getInstance();if(!t||t.__sproEstilosFrequentes)return;t.__sproEstilosFrequentes=!0;let r=()=>{try{dl(e.doc,Hp(Bp(t,o)))}catch{}},n=()=>zr(t,"EstiloEditing")?.estilos??{};t.commands?.get?.("estilo")?.on?.("execute",(a,i)=>{let l=i?.[0];typeof l=="string"&&Object.hasOwn(n(),l)&&(go(l,o),setTimeout(r,0))},{priority:"low"}),t.commands?.get?.("style")?.on?.("execute",(a,i)=>{let l=i?.[0]?.styleName;typeof l=="string"&&go(l,o)},{priority:"low"}),t.model?.document?.selection?.on?.("change",r,{priority:"low"}),r();return}for(let t of e.adaptador.getAllInstances()){let r=t?.ui?.get?.("Styles");if(!r||r.__sproEstilosFrequentes)continue;r.__sproEstilosFrequentes=!0;let n=r.onOpen;r.onOpen=function(...i){let l=typeof n=="function"?n.apply(this,i):void 0;try{Fp(this,o)}catch{}return l};let a=r.onClick;r.onClick=function(i,...l){let s=typeof a=="function"?a.call(this,i,...l):void 0;return typeof i=="string"&&go(i,o),s}}}};var Up="seipro-bookmark",pl="bookmark-",Gp=e=>e.replace(/^\./,""),ml={id:"sumario",globais(e){let o=e.adaptador,t=s=>X(e.doc,s);function r(s){let c=new Set;for(let d of o.findInBody(s,"p")){let m=(d.getAttribute("class")??"").trim().split(/\s+/)[0];m&&c.add(m)}return[...c]}function n(s,c,d){let m=s.map(y=>f("option",{value:`.${y}`,...y===d?{selected:"selected"}:{}},y));return c?[f("option",{value:""},"(nenhum)"),...m]:m}function a(s,c,d){let m=e.doc.querySelector(`select#${c}`);m&&m.replaceChildren(...d.map(([y,v])=>f("option",{value:v},y)))}function i(s,c,d){let m=d??o.getInstance();if(!m)return!1;let y=new Set(c.map(Gp).filter(Boolean));if(!y.size)return!1;if(o.somenteLeitura(m))return o.recusarEscrita(),!1;let v=o.findInBody(m,"p").filter(x=>(x.textContent??"").trim()!==""&&[...x.classList].some(E=>y.has(E)));if(!v.length)return t("Nenhum par\xE1grafo do documento tem os estilos escolhidos."),!1;let g='<p class="Texto_Alinhado_Esquerda"><strong>SUM\xC1RIO</strong></p>',u=0;return o.withEdit(m,()=>{for(let E of v){let k=st(E,pl,o.versao===5)??`${pl}${ze(16)}`;it(e,m,E,k,Up)&&(g+=`<p class="Texto_Alinhado_Esquerda"><a href="#${te(k)}">${te((E.textContent??"").trim())}</a></p>`,u+=1)}if(!u)return;let x=o.versao===5?o.getSelectionParagraph(m):null;x?o.insertHtmlBefore(m,x,g):o.insertHtml(m,g)}),u?!0:(t("N\xE3o foi poss\xEDvel criar o sum\xE1rio: nenhum t\xEDtulo aceitou a \xE2ncora."),!1)}function l(s,c){let d=c??o.getInstance();if(!d)return;let m=r(d);if(!m.length){t("O documento n\xE3o tem par\xE1grafos com estilo para montar o sum\xE1rio.");return}let y=(E,k,w)=>f("select",{id:E},...n(m,k,w)),v=y("listStyle1",!1,"Item_Nivel1"),g=y("listStyle2",!0,"Item_Nivel2"),u=y("listStyle3",!0,"Item_Nivel3"),x=ee(e.doc,{titulo:"Inserir sum\xE1rio",conteudo:We(Te("Estilo do T\xEDtulo 1",v,{dica:"Obrigat\xF3rio. Cada par\xE1grafo com este estilo vira um item do sum\xE1rio."}),Te("Estilo do T\xEDtulo 2",g,{opcional:!0}),Te("Estilo do T\xEDtulo 3",u,{opcional:!0}),f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let E=[v.value,g.value,u.value].filter(k=>k!=="");if(!E.length){t("Escolha o estilo do T\xEDtulo 1.");return}i(null,[...new Set(E)],d)&&x.fechar()}},"Inserir")))});v.focus({preventScroll:!0})}return{getSumarioDocumento(s){let c=o.getInstance(s);c&&l(null,c)},getListStylesDocumento(s,c){let d=c??o.getInstance();return d?n(r(d),!1):[]},updateSelectDialog:(s,c)=>a(null,s,c),getDialogSumarioDocumento:s=>l(null,s),getDialogSumarioDocumento_:()=>l(null),insertSumarioDocumento:(s,c)=>i(null,s,c)}}};var xo={color1:{light:"#dddddd",dark:"#646464"},color2:{light:"#e2daf1",dark:"#7b54c0"},color3:{light:"#eed7e9",dark:"#b1489c"},color4:{light:"#f2d7dc",dark:"#c2495e"},color5:{light:"#ecdacf",dark:"#a85723"},color6:{light:"#dfdfc8",dark:"#6e6b06"},color7:{light:"#d1e2cc",dark:"#2f7c16"},color8:{light:"#c9e4d7",dark:"#0a824a"},color9:{light:"#cae2e6",dark:"#0e7a8b"},color10:{light:"#d4def0",dark:"#3b68b9"}};function $r(e,o=80){return{tableStyle1:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle2:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light};`,tr:["",`background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle3:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle4:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle5:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:"border: none;",tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle6:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:`background-color: ${e.light}; border-left: none; border-top: none; border-bottom: none; border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle7:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle8:{table:`border-collapse:collapse; border-bottom: 1px solid ${e.dark}; border-left: none; border-right: none; border-top: none;margin-left: auto;margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:`border-left: 1px solid ${e.dark};`,tdPrimeira:"border-right: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle9:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle10:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle11:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important`,tr:"border: none;",tdCabecalho:`background-color: ${e.dark};`,td:`background-color: ${e.light}; border-bottom: 1px solid #fff; border-right: 1px solid #fff`,tdPrimeira:`color: #fff;background-color: ${e.dark}; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important;`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle12:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light}; border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle13:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto ;width:${o}%; border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle14:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle15:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border-left: none; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:`border-bottom: 1px solid ${e.dark};`,tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle16:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle17:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto;width:${o}%;`,trCabecalho:"color: #fff;",tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle18:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 3px solid #fff !important`,tr:[`border: none; background-color: ${e.light};`,`color: #fff; border: none; background-color: ${e.dark};`],tdCabecalho:`background-color: ${e.dark};`,td:"border:none;",tdPrimeira:"border: none; border-right: 3px solid #fff",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle19:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle20:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle21:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0}}}function mt(e){let o={};for(let t of e.split(";")){let r=t.indexOf(":");if(r<=0)continue;let n=t.slice(0,r).trim(),a=t.slice(r+1).trim();n&&a&&(o[n]=a)}return o}function Vp(e,o,t){let r=[];for(let n=0;n<o;n+=1){let a=n===0,i=a?e.trCabecalho:Array.isArray(e.tr)?n%2===0?e.tr[1]:e.tr[0]:e.tr,l=Array.from({length:t},(s,c)=>({td:a?e.tdCabecalho:c===0?e.tdPrimeira:e.td,p:a?e.pCabecalho:e.p}));r.push({tr:i,celulas:l})}return{linhas:r}}var qr=e=>Array.from(e.children).filter(o=>o.tagName==="TD"||o.tagName==="TH"),Wp=e=>Array.from(e.querySelectorAll("tr")).filter(o=>o.closest("table")===e);function gl(e,o,t,r,n){let a=e.adaptador,i=Wp(t),l=Vp(r,i.length,Math.max(0,...i.map(s=>qr(s).length)));if(a.versao===5){let s=o,c=s.plugins?.has("GeneralHtmlSupport")?s.plugins.get("GeneralHtmlSupport"):null,d=Ne(s,t.closest("figure")??t);if(!c||!d)return X(e.doc,"N\xE3o foi poss\xEDvel aplicar o estilo: a tabela n\xE3o foi reconhecida pelo editor."),!1;if(ao(e,d))return a.recusarEscrita(),!1;let m=(y,v,g)=>{let u=Object.keys(mt(v.getAttribute("style")??""));u.length&&g&&typeof c.removeModelHtmlStyles=="function"&&c.removeModelHtmlStyles(y,u,g)};return a.withEdit(o,()=>{m("table",t,d),c.setModelHtmlStyles("table",mt(r.table),d),i.forEach((y,v)=>{let g=l.linhas[v];if(!g)return;let u=Ne(s,y);m("tr",y,u),u&&c.setModelHtmlStyles("tr",mt(g.tr),u),qr(y).forEach((x,E)=>{let k=Ne(s,x);if(k){m("td",x,k),c.setModelHtmlStyles("td",mt(g.celulas[E]?.td??""),k);for(let w of k.getChildren())w.name==="paragraph"&&s.model.change(C=>C.setAttribute("estilo",g.celulas[E]?.p,w))}})}),r.cabecalho&&s.model.change(y=>y.setAttribute("headingRows",1,d))}),!0}return a.somenteLeitura(o)?(a.recusarEscrita(),!1):(a.withEdit(o,()=>{let s=t.ownerDocument;if(t.setAttribute("style",r.table),i.forEach((c,d)=>{let m=l.linhas[d];m&&(c.setAttribute("style",m.tr),qr(c).forEach((y,v)=>{y.setAttribute("style",m.celulas[v]?.td??"");let g=m.celulas[v]?.p??"",u=Array.from(y.querySelectorAll("p")).filter(x=>x.closest("td, th")===y);if(u.length)for(let x of u)x.setAttribute("class",g);else{let x=s.createElement("p");x.setAttribute("class",g),x.append(...Array.from(y.childNodes)),y.append(x)}}))}),r.cabecalho&&i[0]&&!t.querySelector("thead")){let c=s.createElement("thead");c.append(i[0]),t.prepend(c)}n?.aoFinalCk4?.(t)}),!0)}var fl="color1",Yp="Clique na tabela que deseja aplicar o estilo!",jr="dark-mode-color-";function Kp(e){let o=Number.parseInt(e.slice(1,7),16);return Math.round(((o>>16&255)*299+(o>>8&255)*587+(o&255)*114)/1e3)}function Zp(e){for(let o of e.querySelectorAll("tr, td")){let t=/background-color:\s*(#[0-9a-fA-F]{6})\b/.exec(o.getAttribute("style")??"")?.[1];t&&(o.classList.remove(`${jr}black`,`${jr}white`),o.classList.add(`${jr}${Kp(t)>125?"black":"white"}`))}}var bl={id:"table-styles",globais(e){let o=e.adaptador,t=s=>o.getSelectionElement(s)?.closest("table")??null;function r(s,c){let d=s.querySelector("#addEstiloTabela");d&&c&&/^color\d+$/.test(c)&&(d.className=`spro-opcoes grade ${c}`)}function n(s,c,d,m=!0,y){let v=d??o.getInstance();if(!v||!c)return;let[g,u,x]=c,E=xo[u],k=Number(x),w=E&&Number.isFinite(k)?$r(E,k)[g]:void 0,C=y?.isConnected?y:y?null:t(v);if(w){if(!C){X(e.doc,"A tabela n\xE3o est\xE1 mais no documento.");return}gl(e,v,C,{...w,cabecalho:m},{aoFinalCk4:Zp})}}function a(){let s=Object.keys(xo),c=Object.keys($r(xo[fl])),d=f("div",{id:"selectColorTabela",class:"spro-opcoes",role:"radiogroup","aria-label":"Cor da tabela"},...s.map((v,g)=>f("label",{class:"spro-opcao",for:`colorStyle${g+1}`,title:`Varia\xE7\xE3o ${g+1}`},f("input",{type:"radio",name:"colorStyle","data-colorid":v,id:`colorStyle${g+1}`,value:`colorStyle${g+1}`,...g===0?{checked:"checked"}:{}}),f("span",{class:"spro-amostra"},f("span",{style:`background-color: ${xo[v]?.light}`}),f("span",{style:`background-color: ${xo[v]?.dark}`}))))),m=f("div",{id:"addEstiloTabela",class:`spro-opcoes grade ${fl}`,role:"radiogroup","aria-label":"Estilo da tabela"},...c.map((v,g)=>{let u=g+1;return f("label",{class:"spro-opcao",for:`tableStyle${u}`,title:`Estilo ${u}`},f("input",{type:"radio",name:"tableStyle",id:`tableStyle${u}`,value:`tableStyle${u}`,...g===0?{checked:"checked"}:{}}),f("a",{class:"iconSelectStyleTable",style:`background-position-y: -${u*43}px`}))})),y=f("input",{type:"number",id:"addEstiloTableWidth",max:"100",step:"5",min:"5"});return ne(F("Cor",{},d),F("Estilo",{},m),le("duas",F("Largura da tabela",{para:"addEstiloTableWidth"},yo(y,"%")),F("Cabe\xE7alho",{},be({id:"addEstiloTableHeader",checked:"checked"},"Primeira linha como cabe\xE7alho"))))}function i(s){try{let c=m=>Number.parseFloat(m?e.win.getComputedStyle(m).width:""),d=Math.round(100*c(s)/c(s?.parentElement??null));return Number.isFinite(d)?Math.min(100,Math.max(5,d)):80}catch{return 80}}function l(s,c){let d=c??o.getInstance();if(!d)return;let m=t(d),y=a(),v=y.querySelector("#addEstiloTableWidth");v&&(v.value=String(i(m)));for(let u of y.querySelectorAll('input[name="colorStyle"]'))u.addEventListener("change",()=>r(y,u.getAttribute("data-colorid")));let g=ee(e.doc,{titulo:"Inserir estilo \xE0 tabela",largura:660,conteudo:f("div",{class:"spro-form"},y,f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",class:"spro-botao primario",onclick:()=>{let u=y.querySelector('input[name="tableStyle"]:checked')?.value,x=y.querySelector('input[name="colorStyle"]:checked')?.getAttribute("data-colorid"),E=y.querySelector("#addEstiloTableWidth")?.value,k=y.querySelector("#addEstiloTableHeader:checked")!==null;!u||!x||!E||(n(null,[u,x,E],d,k,m),g.fechar())}},"Aplicar")))})}return{getSyleSelectedTable(s){let c=o.getInstance(s);c&&(t(c)?l(null,c):X(e.doc,Yp))},changeColorTable(s){r(e.doc,s?.getAttribute("data-colorid")??null)},getDialogSyleTable(){},buildHtmlSyleTable:a,openDialogSyleTable:s=>l(null,s),getSyleTable(s){let c=o.getInstance(s);c&&o.withEdit(c,()=>{})},setSyleTable:(s,c)=>n(null,s,c)}}};var hl=/^[0-9A-Za-z-]+$/,Jp="O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es!",Xp=/^https?:\/\/tinyurl\.com\/[0-9A-Za-z-]+$/,vl={id:"tiny-url",globais(e){let o=i=>X(e.doc,i),t=i=>(e.fetch??e.win.fetch.bind(e.win))(i);async function r(i,l,s,c){let d=new URLSearchParams({url:i});l!==""&&d.set("alias",l);let m;try{m=await t(`https://tinyurl.com/api-create.php?${d}`)}catch{return o("Erro: n\xE3o foi poss\xEDvel gerar o link curto"),!1}if(m.status===400)return o("Erro: Nenhuma link gerado"),!1;if(m.status===422)return o("Erro: O nome personalizado j\xE1 existe. Insira outro."),!1;let y=(await m.text()).trim();if(m.status!==200||!Xp.test(y))return o("Erro: Nenhuma link gerado"),!1;if(s==="setinput")return e.win.setInputTinyUrl?.(y),!0;let v=c??e.adaptador.getInstance();if(!v)return!1;let g=`<a href="${te(y)}" class="ancoraSei" target="_blank">${te(y)}</a>`;return e.adaptador.withEdit(v,()=>e.adaptador.insertHtml(v,g)),!0}function n(i){let l=e.adaptador.getInstance(i);if(!l)return;let s=f("input",{type:"text",id:"urlTiny",placeholder:"https://exemplo.gov.br/endereco-muito-longo",autocomplete:"off"}),c=f("input",{type:"text",id:"aliasTiny",placeholder:"ex.: relatorio-2026",autocomplete:"off"}),d=f("p",{id:"tinyResult",class:"spro-dica"}),m=String(e.win.getSelection?.()??"").trim();m!==""&&Ee(m)&&(s.value=m),c.addEventListener("input",()=>{d.replaceChildren();let v=c.value;v!==""&&(hl.test(v)?d.append(`Resultado: https://tinyurl.com/${v}`):d.append(f("span",{class:"spro-erro"},"O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es.")))});let y=ee(e.doc,{titulo:"Gerar link curto do TinyURL",conteudo:We(Te("Link que deseja encurtar",s),Te("Nome personalizado",c,{opcional:!0,dica:"Letras, n\xFAmeros e travess\xF5es, com 5 caracteres ou mais."}),d,f("div",{class:"spro-dialogo-rodape"},f("button",{type:"button",class:"spro-botao primario",onclick:async()=>{let v=s.value.trim(),g=c.value.trim();if(v===""||!Ee(v))return o("Digite um link v\xE1lido!");if(g!==""&&!hl.test(g))return o(Jp);if(g!==""&&g.length<5)return o("O nome personalizado deve ter mais de 4 (quatro) caracteres");await r(v,g,"insert",l)&&y.fechar()}},"Inserir")))})}return{getTinyUrl:n,ajaxTinyUrl:(i,l,s)=>r(i,l,s)}}};var Br=[gi,$s,Xs,Rn,Va,qa,li,sl,Us,si,vl,Wi,Ja,is,bl,ml,oi,Gi,Ka,qi,js,Ws,zs,Bs,es,ri,gn,rl,us,Js,Hi,pr,Es,vn,Ua,ga,ul,ys,xi];function xl(e,o,t){let r=e,n=[],a=[];for(let i of o){let l=!0;try{for(let[s,c]of Object.entries(i.globais(t))){if(r[s]!==void 0){l=!1,a.push({id:i.id,erro:new Error(`global ja definido: ${s}`)});continue}r[s]=c}}catch(s){l=!1,a.push({id:i.id,erro:s})}l&&n.push(i.id);try{r.SeiProEditorAdapter?.registerFeature?.({id:i.id})}catch{}}return{instalados:n,falhas:a}}function yl(e,o){let t=[];for(let r of e)try{r.iniciar?.(o)}catch(n){t.push({id:r.id,erro:n})}return t}var kl=`/*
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
`;var El=`/*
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
`;Et(`${kl}
${El}`);var wl="__seiProEditorTs",Hr=window;if(!Hr[wl]){Hr[wl]=!0,Hr.SeiProUi={abrirHtml:t=>jo(window,document,t),ligar:zt};let e=Wr(window);e.aoRecusarEscrita(()=>X(document,"Esta se\xE7\xE3o do documento \xE9 somente leitura."));let o={adaptador:e,doc:document,win:window,base:document.currentScript?.getAttribute(Yr)??"",checkOpcao:t=>Fn(t),verifyOpcao:t=>Un(t)};!1;for(let t of xl(window,Br,o).falhas)console.warn(`[SEIPro] recurso ${t.id} nao instalado:`,t.erro);e.waitReady(2e4).then(()=>{for(let t of yl(Br,o))console.warn(`[SEIPro] recurso ${t.id} falhou ao iniciar:`,t.erro);!1}).catch(t=>console.warn("[SEIPro] editor nao detectado:",t))}})();
