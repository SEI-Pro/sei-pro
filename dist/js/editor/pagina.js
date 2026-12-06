/* GERADO por editor/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function Ee(e,o){let t=e.defaultView?.DOMParser??globalThis.DOMParser,r=new t().parseFromString(`<!doctype html><html><body>${o}</body></html>`,"text/html");return Array.from(r.body.childNodes).map(n=>e.importNode(n,!0))}function Co(e,o){if(!e||typeof o!="function")return;let t=e,r=t.__seiProCtxBuilders;if(!r){let n=[];r=t.__seiProCtxBuilders=n,e.addEventListener("contextmenu",a=>{let s=a;if(s.shiftKey)return;let d=[];for(let i of n)try{d=d.concat(i(s.target)||[])}catch{}d.length&&(s.preventDefault(),ws(e.ownerDocument,d,s.clientX,s.clientY))})}r.includes(o)||r.push(o)}function ws(e,o,t,r){e.getElementById("seiProCtxMenu")?.remove();let n=e.createElement("div");n.id="seiProCtxMenu",n.style.cssText="position:fixed;z-index:2147483647;background:#fff;border:1px solid #ccc;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:4px;padding:4px 0;min-width:160px;font:13px sans-serif;",n.style.left=`${t}px`,n.style.top=`${r}px`;for(let s of o){let d=e.createElement("div");d.textContent=s.label,d.style.cssText="padding:6px 14px;cursor:pointer;white-space:nowrap;",d.addEventListener("mouseenter",()=>{d.style.background="#eef"}),d.addEventListener("mouseleave",()=>{d.style.background=""}),d.addEventListener("click",()=>{n.remove(),s.action()}),n.append(d)}n.addEventListener("mousedown",s=>s.preventDefault()),e.body.append(n);let a=s=>{n.contains(s.target)||(n.remove(),e.removeEventListener("mousedown",a))};setTimeout(()=>e.addEventListener("mousedown",a),0)}function br(e,o,t){if(typeof t!="function")return;let r=e.__seiProCtx;if(!r){let n={acoes:{},construtores:[]};r=e.__seiProCtx=n;try{e.addMenuGroup("seiProGroup",5)}catch{}e.contextMenu.addListener(a=>{let s=a?.$??null,d=null;for(let i of n.construtores){let c=[];try{c=i(s)||[]}catch{c=[]}for(let l of c){let m=`seiPro_${String(l.label).replace(/[^A-Za-z0-9]/g,"_")}`;n.acoes[m]=l.action,e.getCommand(m)||e.addCommand(m,{exec:()=>(n.acoes[m]?.(),!0)}),e.getMenuItem(m)||e.addMenuItem(m,{label:l.label,command:m,group:"seiProGroup"}),d=d??{},d[m]=o}}return d})}r.construtores.includes(t)||r.construtores.push(t)}var be=e=>e;function hr(e,o={}){let t=()=>e.CKEDITOR,r=i=>!!i?.name&&t()?.instances[i.name]===i,n=i=>r(i)&&!i.readOnly,a=i=>be(i).document?.getBody()?.$??null,s=(i,c)=>{if(!i)return;let l=be(i);if(l.readOnly){o.fn?.();return}c(l)},d={versao:4,getInstance(i){let c=t();if(!c?.instances)return null;if(r(c.currentInstance))return c.currentInstance;let l=i?.closest?.("div.cke"),m=l?c.instances[l.id.replace("cke_","")]:void 0;if(n(m))return m;if(n(e.oEditor))return e.oEditor;let x=Object.values(c.instances);return x.find(v=>n(v))??x[0]??null},getAllInstances:()=>Object.values(t()?.instances??{}),focus:i=>be(i).focus(),saveSnapshot:i=>be(i).fire("saveSnapshot"),withEdit(i,c){let l=be(i);l.focus(),l.fire("saveSnapshot"),l.fire("lockSnapshot",{dontUpdate:!0});try{c()}finally{l.fire("unlockSnapshot"),l.fire("saveSnapshot")}},insertHtml:(i,c)=>s(i,l=>l.insertHtml(c)),insertText:(i,c)=>s(i,l=>l.insertText(c)),getSelectionElement:i=>be(i).getSelection()?.getStartElement()?.$??null,getSelectionParagraph(i){return d.getSelectionElement(i)?.closest("p")??null},insertHtmlBefore(i,c,l){s(i,()=>c.before(...Ee(c.ownerDocument,l)))},reordenarLinhas(i,c){d.withEdit(i,()=>{for(let l of c)l.parentElement?.appendChild(l)})},duplicarTabela(i,c,l){d.withEdit(i,()=>c.after(...Ee(c.ownerDocument,l),c.cloneNode(!0)))},getToolbarContainer:i=>be(i).container?.$.querySelector("span.cke_toolbox")??null,getBodyContainer:i=>a(i),findInBody(i,c){let l=a(i);return l?Array.from(l.querySelectorAll(c)):[]},appendToBody(i,c){s(i,l=>{let m=a(l);m&&m.append(...Ee(m.ownerDocument,c))})},transformBodyHtml(i,c){s(i,l=>{let m=a(l);if(!m)return;let x=m.innerHTML,v=c(x);typeof v=="string"&&v!==x&&m.replaceChildren(...Ee(m.ownerDocument,v))})},execCommand:(i,c,l)=>be(i).execCommand(c,l),applyStyle(i,c){let l=t()?.style;l&&be(i).applyStyle(new l(c))},getData:i=>be(i).getData(),setData:(i,c)=>s(i,l=>l.setData(c)),insertElement(i,c){s(i,l=>{let m=t()?.dom?.element.createFromHtml;m&&l.insertElement?l.insertElement(m(c,l.document)):l.insertHtml(c)})},saveSelection:i=>be(i).getSelection()?.createBookmarks(!0)??null,restoreSelection(i,c){let l=be(i).getSelection();l&&c&&l.selectBookmarks(c)},getSelectedText:i=>be(i).getSelection()?.getSelectedText()??"",temSelecao:i=>!!be(i).getSelection()?.getRanges?.().some(c=>!c.collapsed),getSelectedHtml(i){return be(i).getSelectedHtml?.()?.getHtml?.()??""},on:(i,c,l)=>be(i).on(c,l),off:(i,c,l)=>be(i).removeListener(c,l),fire:(i,c,l)=>be(i).fire(c,l),addContextMenu(i,c){let l=be(i),m=t();if(m&&l.contextMenu&&typeof l.addMenuItem=="function"){br(l,m.TRISTATE_OFF,c);return}Co(a(i),c)},waitReady(i){return new Promise((c,l)=>{let m=Date.now(),x=()=>{let v=Object.values(t()?.instances??{}).find(b=>b.status==="ready");if(v)return c(v);if(Date.now()-m>i)return l(new Error("Timeout aguardando CKEditor 4"));setTimeout(x,100)};x()})},somenteLeitura:i=>!!be(i).readOnly,aoRecusarEscrita(i){o.fn=i},recusarEscrita(){o.fn?.()}};return d}var pe=e=>e,Cs={strike:"strikethrough",strikethrough:"strikethrough"},As={strong:"bold",b:"bold",em:"italic",i:"italic",u:"underline",s:"strikethrough",strike:"strikethrough"},Ms=0;function vr(e,o={}){let t=e.document,r=b=>Array.from(b.model.document.roots??[]).filter(p=>p.isAttached()&&p.rootName!=="$graveyard"),n=b=>e.INFRA_EDITOR_CONFIG?.rootsAttributes?.[b],a=(b,p)=>{let f=b.editing.view.document.getRoot(p);return f?b.editing.view.domConverter.mapViewToDom(f):null},s=b=>{for(let w of r(b))if(n(w.rootName)?.principal){let k=a(b,w.rootName);if(k)return k}let p=t.querySelector('.ck-editor__editable_inline[aria-label="Corpo do Texto"]');return p||Array.from(t.querySelectorAll(".ck-editor__editable_inline")).reduce((w,k)=>k.childElementCount>(w?w.childElementCount:-1)?k:w,null)},d=b=>{let p=s(b);return p&&r(b).find(f=>a(b,f.rootName)===p)||null},i=b=>b.model.document.selection.getFirstPosition()?.root.rootName??null,c=b=>!!b&&!!n(b)?.somenteLeitura,l=(b,p)=>b.data.toModel(b.data.processor.toView(p)),m=(b,p,f)=>{for(let w=p;w;w=w.parentElement){let k=b.editing.view.domConverter.mapDomToView(w),S=k?b.editing.mapper.toModelElement(k):null;if(S?.name===f)return S}return null},x=(b,p)=>{let f=pe(b);if(c(i(f)))return o.fn?.();f.model.change(()=>f.model.insertContent(l(f,p),f.model.document.selection))},v={versao:5,getInstance(){let b=t.querySelector(".ck-editor__editable_inline")?.ckeditorInstance;return b&&b.state==="ready"?b:null},getAllInstances(){let b=v.getInstance();return b?[b]:[]},focus:b=>pe(b).focus(),saveSnapshot(){},withEdit(b,p){let f=pe(b);f.focus(),f.model.change(()=>p())},insertHtml:x,insertText(b,p){let f=pe(b);if(c(i(f)))return o.fn?.();f.model.change(w=>f.model.insertContent(w.createText(p)))},getSelectionElement(){let b=e.getSelection?.(),p=b&&b.rangeCount>0?b.anchorNode:null;return p?p.nodeType===1?p:p.parentElement:null},getSelectionParagraph:b=>v.getSelectionElement(b)?.closest("p")??null,insertHtmlBefore(b,p,f){let w=pe(b),k=w.editing.view.domConverter.mapDomToView(p),S=k?w.editing.mapper.toModelElement(k):null;if(S){if(c(S.root?.rootName))return o.fn?.();w.model.change(C=>w.model.insertContent(l(w,f),C.createPositionBefore(S)));return}x(b,f)},reordenarLinhas(b,p){let f=pe(b),w=p[0]?m(f,p[0],"table"):null,k=p.map(S=>m(f,S,"tableRow"));if(!(!w||k.some(S=>!S))){if(c(w.root?.rootName))return o.fn?.();f.model.change(S=>{for(let C of k)S.move(S.createRangeOn(C),S.createPositionAt(w,"end"))})}},duplicarTabela(b,p,f){let w=pe(b),k=m(w,p,"table");if(k){if(c(k.root?.rootName))return o.fn?.();w.model.change(S=>{S.insert(S.cloneElement(k),S.createPositionAfter(k)),w.model.insertContent(l(w,f),S.createPositionAfter(k))})}},getToolbarContainer(b){let p=pe(b).ui?.view?.toolbar?.element;return p?p.querySelector(".ck-toolbar__items")??p:null},getBodyContainer:b=>s(pe(b)),findInBody(b,p){let f=s(pe(b));return f?Array.from(f.querySelectorAll(p)):[]},appendToBody(b,p){let f=pe(b),w=d(f);if(!w)return x(b,p);if(c(w.rootName))return o.fn?.();f.model.change(k=>f.model.insertContent(l(f,p),k.createPositionAt(w,"end")))},transformBodyHtml(b,p){let f=pe(b),w=d(f);if(!w)return;let k=f.data.get({rootName:w.rootName,seiProInterno:!0}),S=p(k);if(typeof S!="string"||S===k)return;let C=f.model.document.selection.getFirstRange(),D=C&&C.start.root.rootName===C.end.root.rootName?{raiz:C.start.root,ps:[...C.start.path],pe:[...C.end.path]}:null,R=f.model.document.selection.isBackward;f.data.set({[w.rootName]:S}),D&&f.model.change(j=>{let q,O;try{q=f.model.createPositionFromPath(D.raiz,D.ps),O=f.model.createPositionFromPath(D.raiz,D.pe)}catch{q=O=j.createPositionAt(D.raiz,"end")}j.setSelection(j.createRange(q,O),{backward:R})})},execCommand(b,p,f){pe(b).execute(Cs[p]??p,f!==void 0?{value:f}:void 0)},applyStyle(b,p){let f=As[p.element.toLowerCase()];f&&pe(b).execute(f)},getData(b){let p=pe(b),f=d(p);return f?p.data.get({rootName:f.rootName}):p.data.get()},setData(b,p){let f=pe(b),w=d(f);w?f.data.set({[w.rootName]:p}):f.data.set(p)},insertElement:(b,p)=>v.insertHtml(b,p),saveSelection(b){let p=pe(b),f=`spro-ed:${Ms++}`;return p.model.change(w=>{let k=p.model.document.selection.getFirstRange();k&&w.addMarker(f,{range:k,usingOperation:!1})}),f},restoreSelection(b,p){let f=pe(b);if(typeof p!="string")return;let w=f.model.markers.get(p);w&&f.model.change(k=>k.setSelection(w.getRange())),f.model.change(k=>{f.model.markers.has(p)&&k.removeMarker(p)})},getSelectedText:()=>String(e.getSelection?.()??""),temSelecao:b=>!pe(b).model.document.selection.isCollapsed,getSelectedHtml(){let b=e.getSelection?.();if(!b||b.rangeCount===0)return"";let p=t.createElement("div");return p.append(b.getRangeAt(0).cloneContents()),p.innerHTML},on(b,p,f){if(p==="change")return pe(b).model.document.on("change:data",f);s(pe(b))?.addEventListener(p,f)},off(b,p,f){if(p==="change")return pe(b).model.document.off("change:data",f);s(pe(b))?.removeEventListener(p,f)},fire(b,p,f){s(pe(b))?.dispatchEvent(new CustomEvent(p,{detail:f}))},addContextMenu(b,p){Co(s(pe(b)),p)},waitReady(b){return new Promise((p,f)=>{let w=Date.now(),k=()=>{let S=v.getInstance();if(S)return p(S);if(Date.now()-w>b)return f(new Error("Timeout aguardando CKEditor 5"));setTimeout(k,100)};k()})},somenteLeitura:b=>c(i(pe(b))),aoRecusarEscrita(b){o.fn=b},recusarEscrita(){o.fn?.()}};return v}function Zo(e){return e.document.querySelector(".ck-editor__editable")?5:e.CKEDITOR?.instances?4:0}function xr(e){let o=null,t={},r=()=>{if(o)return o;let s=Zo(e);return s===5?o=vr(e,t):s===4&&(o=hr(e,t)),o},n=()=>{let s=r();if(!s)throw new Error("Editor ainda nao detectado (nem CK4 nem CK5)");return s},a=s=>((...d)=>n()[s](...d));return{get versao(){return r()?.versao??0},getInstance:s=>r()?.getInstance(s)??null,getAllInstances:()=>r()?.getAllInstances()??[],focus:a("focus"),saveSnapshot:a("saveSnapshot"),withEdit:a("withEdit"),insertHtml:a("insertHtml"),insertText:a("insertText"),getSelectionElement:a("getSelectionElement"),getSelectionParagraph:a("getSelectionParagraph"),insertHtmlBefore:a("insertHtmlBefore"),reordenarLinhas:a("reordenarLinhas"),duplicarTabela:a("duplicarTabela"),getToolbarContainer:a("getToolbarContainer"),getBodyContainer:a("getBodyContainer"),findInBody:a("findInBody"),appendToBody:a("appendToBody"),transformBodyHtml:a("transformBodyHtml"),execCommand:a("execCommand"),applyStyle:a("applyStyle"),getData:a("getData"),setData:a("setData"),insertElement:a("insertElement"),saveSelection:a("saveSelection"),restoreSelection:a("restoreSelection"),getSelectedText:a("getSelectedText"),getSelectedHtml:a("getSelectedHtml"),temSelecao:a("temSelecao"),on:a("on"),off:a("off"),fire:a("fire"),addContextMenu:a("addContextMenu"),somenteLeitura:a("somenteLeitura"),aoRecusarEscrita(s){t.fn=s},recusarEscrita(){t.fn?.()},waitReady(s){let d=Date.now();return new Promise((i,c)=>{let l=()=>{let m=r();if(m)return m.waitReady(Math.max(1,s-(Date.now()-d))).then(i,c);if(Date.now()-d>s)return c(new Error("Editor nao detectado (nem CK4 nem CK5)"));setTimeout(l,100)};l()})}}}var yr="data-base";function g(e,o={},...t){let r=document.createElement(e);for(let[n,a]of Object.entries(o))a===void 0||a===!1||(typeof a=="function"?r.addEventListener(n.replace(/^on/,""),a):a===!0?r.setAttribute(n,""):n==="class"?r.className=a:n==="value"&&e==="textarea"?r.value=a:r.setAttribute(n,a));for(let n of t)n!=null&&n!==!1&&r.append(n);return r}var De={fill:"currentColor",stroke:"none"},kr="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Er={estrela:[["path",{d:kr}]],estrelaCheia:[["path",{d:kr,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...De}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...De}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...De}],["circle",{cx:"12",cy:"12",r:"1.4",...De}],["circle",{cx:"19",cy:"12",r:"1.4",...De}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...De}],["circle",{cx:"15",cy:"6",r:"1.3",...De}],["circle",{cx:"9",cy:"12",r:"1.3",...De}],["circle",{cx:"15",cy:"12",r:"1.3",...De}],["circle",{cx:"9",cy:"18",r:"1.3",...De}],["circle",{cx:"15",cy:"18",r:"1.3",...De}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},Lu=Object.keys(Er);function he(e,o=18,t=document){let r="http://www.w3.org/2000/svg",n=t.createElementNS(r,"svg"),a={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,d]of Object.entries(a))n.setAttribute(s,d);for(let[s,d]of Er[e]){let i=t.createElementNS(r,s);for(let[c,l]of Object.entries(d))i.setAttribute(c,l);n.append(i)}return n}var Jo=e=>Math.max(0,Math.min(255,Number.isFinite(e)?e:0)).toString(16).padStart(2,"0");function wr(e){let o=/^\s*rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(e??"");return o?`#${Jo(Number(o[1]))}${Jo(Number(o[2]))}${Jo(Number(o[3]))}`:""}function Ss(e){let o=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return o?{r:Number.parseInt(o[1],16),g:Number.parseInt(o[2],16),b:Number.parseInt(o[3],16)}:null}function Cr(e){let o=Ss(e);return o?Math.round((o.r*299+o.g*587+o.b*114)/1e3):0}var Mr="seipro";function Sr(e){let{escuro:o,fonteIcones:t}=e;return[` 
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
`].join("")}function Ir(e,o){try{return e?.localStorage?.getItem(o)??null}catch{return null}}var Tr=e=>Ir(e,"seiSlim")?"Pro":"Free",Is=e=>!!Ir(e,"darkModePro"),Ts=`style[data-style="${Mr}"]`;function Xo(e,o){let t=e.head??e.documentElement;if(t.querySelector(Ts))return!1;let r=e.createElement("style");return r.setAttribute("type","text/css"),r.setAttribute("data-style",Mr),r.textContent=o,t.append(r),!0}function Ds(e){let o=(e??"").trim().toLowerCase();if(!o||o==="transparent")return null;let t="",r=/^rgba?\(([^)]*)\)$/.exec(o);if(r){let n=r[1].split(/[\s,/]+/).filter(Boolean);if(n.length===4&&Number(n[3])===0)return null;t=wr(o)}else{let n=/^#([a-f\d])([a-f\d])([a-f\d])$/.exec(o);t=n?`#${n[1]}${n[1]}${n[2]}${n[2]}${n[3]}${n[3]}`:/^#[a-f\d]{6}$/.test(o)?o:""}return t?Cr(t)>125?"black":"white":null}function Ls(e){for(let o of Array.from(e.querySelectorAll('span[style*="background-color"],tr[style*="background-color"],td[style*="background-color"]'))){let t=o.style.backgroundColor;if(!t)try{t=e.defaultView?.getComputedStyle(o).backgroundColor??""}catch{t=""}let r=Ds(t);r&&o.classList.add(`dark-mode-color-${r}`)}}function Ns(e){for(let o of Array.from(e.querySelectorAll("p"))){let t=o.getAttribute("class");t!==null&&(o.setAttribute("class",`_${t}`),o.setAttribute("class",t))}}function Dr(e){Xo(e,Sr({escuro:!1,fonteIcones:Tr(e.defaultView)}))}function et(e,o,t){let r=Is(e.win);if(Xo(o,Sr({escuro:r,fonteIcones:Tr(e.win)}))){if(r){o.documentElement.classList.add("dark-mode");let n=t,a=n?.checkDirty?n.checkDirty():!0;Ls(o),a||n?.resetDirty?.()}e.win.chrome&&Ns(o)}}var Ar=new WeakSet;function Lr(e,o){Ar.has(o)||(Ar.add(o),e.adaptador.on(o,"contentDom",()=>{let t=o.document?.$;!t||t===e.doc||et(e,t,o)}))}function Nr(e){Xo(e,[`
`,`  body { background-color: #202123 !important; }
`,`  .cke_panel_block * { background: #202123; border: none !important; color: #fff; box-shadow: none !important; text-shadow: none !important;}
`,`  .cke_panel_block a[onclick*="Fundo"] p { background-color: #6f7071; }
`,`  .cke_panel_block a:hover, .cke_panel_block a:hover p { background-color: #017fff !important; }
`,`  .cke_panel_block .cke_selected *  { background: transparent; color: #202123 !important; }
`].join(""))}var Ps="Texto_Justificado_Recuo_Primeira_Linha";function ot(e){let o=e;return typeof o.restrictConfigValue=="function"?!!o.restrictConfigValue("ferramentasia"):!1}function _e(e,o){if(!e)return null;let t=e.nodeType===1?e:e.parentElement;return t?.closest?t.closest(o):null}function Pr(e,o){let t=-1,r=e.childNodes;for(let n=0;n<r.length;n++)if(r[n]?.nodeType===1&&(t++,t===o))return n;return 0}var _r=e=>(e?.textContent??"").trim();function _s(e,o,t,r){let n=_r(e.childNodes[Pr(e,t)]),a=_r(o.childNodes[Pr(o,t)]);return n?a?r==="desc"?a.localeCompare(n,void 0,{numeric:!0}):n.localeCompare(a,void 0,{numeric:!0}):-1:a?1:0}var Rr={id:"context-menu",globais(e){let o=e.adaptador,t=e.win,r=b=>{if(typeof t.hasSelection=="function")try{return!!t.hasSelection(b)}catch{}return o.getSelectedText(b).length>0},n=b=>o.somenteLeitura(b)?(o.recusarEscrita(),!0):!1;function a(b){typeof t.openDialogSyleTable=="function"?t.openDialogSyleTable(b):typeof t.getSyleSelectedTable=="function"&&t.getSyleSelectedTable(null)}let s=(b,p)=>_e(p,"table")??_e(o.getSelectionElement(b),"table");function d(b,p){let f=s(b,p);!f||n(b)||o.duplicarTabela(b,f,`<p class="${Ps}"><br></p>`)}function i(b,p,f){let w=_e(p,"td,th")??_e(o.getSelectionElement(b),"td,th"),k=_e(p,"table")??_e(o.getSelectionElement(b),"table");if(!w||!k||n(b))return;let S=0;for(let R=w.previousElementSibling;R;R=R.previousElementSibling)S++;let C=k.querySelector("tbody")??k,D=Array.from(C.childNodes).filter(R=>R.localName==="tr");D.sort((R,j)=>_s(R,j,S,f)),o.reordenarLinhas(b,D)}function c(b,p){if(o.versao===5){typeof t.alertaBoxPro=="function"&&t.alertaBoxPro("Info","info-circle","Bloquear Edi\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel no editor do SEI 5.");return}let f=_e(p,"p")??o.getSelectionParagraph(b);if(!f||n(b))return;let w=f;try{let S=o.getBodyContainer(b)?.ownerDocument,C=S?.getSelection?.()??S?.defaultView?.getSelection?.()??null,D=_e(C?.focusNode,"p");D&&(w=D)}catch{}o.withEdit(b,()=>{let k=f;for(let S=0;k&&S<5e3;S++){let C=k.getAttribute("contenteditable")==="false";if(k.setAttribute("contenteditable",C?"true":"false"),k===w)break;k=k.nextElementSibling}})}function l(b){b&&o.addContextMenu(b,p=>o.versao===5?[]:_e(p,"p")&&r(b)?[{label:"Bloquear Edi\xE7\xE3o",action:()=>c(b,p)}]:[])}function m(b){b&&o.addContextMenu(b,p=>_e(p,"tr")?[{label:"Adicionar Estilo",action:()=>a(b)},{label:"Duplicar Tabela",action:()=>d(b,p)},{label:"Classificar A \u2192 Z",action:()=>i(b,p,"asc")},{label:"Classificar Z \u2192 A",action:()=>i(b,p,"desc")}]:[])}function x(b){let p=b;!p||p.__seiProCtxIniciado||(p.__seiProCtxIniciado=!0,m(p),typeof t.menuCopyStyle=="function"&&t.menuCopyStyle(p),l(p),ot(e.win)&&typeof t.menuPlataformAI=="function"&&t.menuPlataformAI(p),e.checkOpcao("editarimagens")&&typeof t.editImgPro=="function"&&t.editImgPro(p))}function v(){let b=(o.getAllInstances()||[]).filter(p=>p&&!p.readOnly);if(!b.length){let p=o.getInstance();p&&(b=[p])}for(let p of b)x(p)}return{menuBlockEdition:l,tableSorterPro:m,initContextMenuPro:v}}};var Or=e=>e.versao===5,zr=e=>e.temFrmEditor,tt=[{classe:"getQuickTableButtom",cke:"quicktable",titulo:"Tabela R\xE1pida",iconeCk5:"fab fa-bolt rosaColor",iconeCk4:"icons/menu/quicktable.png",grupo:"tabelas",acao:"getQuickTable"},{classe:"getTablestylesButtom",cke:"tablestyles",titulo:"Adicionar estilo \xE0 tabela",iconeCk5:"fab fa-paint-brush rosaColor",iconeCk4:"icons/menu/table.png",grupo:"tabelas",acao:"getSyleSelectedTable"},{classe:"getTabelaColunasButtom",cke:"tabelacolunas",titulo:"Tabela com colunas em %",iconeCk5:"fas fa-columns rosaColor",iconeCk4:"",grupo:"tabelas",acao:"getTabelaColunasButtom",quando:Or},{classe:"getBatchImgQualityButtom",cke:"batch_quality_pro",titulo:"Reduzir qualidade das imagens",iconeCk5:"fab fa-compress azulColor",iconeCk4:"icons/menu/batchimgquality.png",grupo:"depoisDaImagem",acao:"openDialogBatchImgQuality"},{classe:"getInsertCheckboxButtom",cke:"insert_checkbox_pro",titulo:"Inserir caixa de sele\xE7\xE3o",iconeCk5:"fab fa-check-square azulColor",iconeCk4:"icons/menu/insertcheckbox.png",grupo:"depoisDaImagem",acao:"getInsertCheckboxButtom"},{classe:"getCopyStyleButtom",cke:"copy_style_pro",titulo:"Copiar formata\xE7\xE3o",iconeCk5:"fab fa-brush rosaColor",iconeCk4:"icons/menu/copystyle.png",grupo:"antesDoRecortar",acao:"setCopyStyle"},{classe:"getAlignLeftButtom",cke:"align_left_pro",titulo:"Alinhar texto \xE0 esquerda",iconeCk5:"fab fa-align-left roxoColor",iconeCk4:"icons/menu/alignleft.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"left"},{classe:"getAlignCenterButtom",cke:"align_center_pro",titulo:"Alinhar texto ao centro",iconeCk5:"fab fa-align-center roxoColor",iconeCk4:"icons/menu/aligncenter.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"center"},{classe:"getAlignRightButtom",cke:"align_right_pro",titulo:"Alinhar texto \xE0 direita",iconeCk5:"fab fa-align-right roxoColor",iconeCk4:"icons/menu/alignright.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"right"},{classe:"getAlignJustifyButtom",cke:"align_justify_pro",titulo:"Alinhar texto justificadamente",iconeCk5:"fab fa-align-justify roxoColor",iconeCk4:"icons/menu/alignjustify.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"justify"},{classe:"getAlignButtom",cke:"align_pro",titulo:"Alinhar texto",iconeCk5:"fab fa-align-left roxoColor",iconeCk4:"icons/menu/aligncenter.png",grupo:"antesDaLista",acao:"openAlignText"},{classe:"getCapLetterButtom",cke:"capletter_pro",titulo:"Primeira Letra Mai\xFAscula (Exceto artigos e preposi\xE7\xF5es)",iconeCk5:"fab fa-font-case cianoColor",iconeCk4:"icons/menu/capletter.png",grupo:"depoisDasLetras",acao:"convertFirstLetter"},{classe:"getFontSizeUpButtom",cke:"fontsize_up_pro",titulo:"Aumentar tamanho da fonte",iconeCk5:"fab fa-sort-alpha-up cianoColor",iconeCk4:"icons/menu/fontsizeup.png",grupo:"depoisDasLetras",acao:"changeFontSize",argumento:"up"},{classe:"getFontSizeDownButtom",cke:"fontsize_down_pro",titulo:"Diminuir tamanho da fonte",iconeCk5:"fab fa-sort-alpha-down cianoColor",iconeCk4:"icons/menu/fontsizedown.png",grupo:"depoisDasLetras",acao:"changeFontSize",argumento:"down"},{classe:"getLinkSeiLoteButtom",cke:"linkseilote_pro",titulo:"Converter os n\xFAmeros de documentos e processos do texto em links",iconeCk5:"fab fa-magic azulColor",iconeCk4:"",grupo:"linkSeiLote",acao:"converterNumerosSeiEmLotePro",quando:Or},{classe:"getPlataformAIButtom",cke:"openai",titulo:"Agente de intelig\xEAncia artificial",iconeCk5:"fab fa-robot roxoColor",iconeCk4:"icons/menu/openai.png",grupo:"padrao",acao:{abrir:"agente"},quando:e=>e.ferramentasIA},{classe:"importDocButtom",cke:"externalfile",titulo:"Inserir conte\xFAdo externo",iconeCk5:"fab fa-upload vermelhoColor",iconeCk4:"icons/menu/import.png",grupo:"padrao",acao:"importDocPro"},{classe:"getLinkLegisButtom",cke:"linklegis",titulo:"Adicionar link de legisla\xE7\xE3o",iconeCk5:"fab fa-balance-scale-right verdeColor",iconeCk4:"icons/menu/legis.png",grupo:"padrao",acao:"getLegisSEI"},{classe:"getCitacaoDocumentoButtom",cke:"citacaodoc",titulo:"Inserir refer\xEAncia de documento do processo",iconeCk5:"fab fa-folder-tree amareloColor",iconeCk4:"icons/menu/citacao.png",grupo:"padrao",acao:"getCitacaoDocumento",quando:zr},{classe:"getNotaRodapeButtom",cke:"notarodape",titulo:"Inserir nota de rodap\xE9",iconeCk5:"fab fa-comment-alt-dots cianoColor",iconeCk4:"icons/menu/notarodape.png",grupo:"padrao",acao:"getNotaRodape"},{classe:"getRefInternaButtom",cke:"refinterna",titulo:"Inserir refer\xEAncia interna",iconeCk5:"fab fa-retweet cianoColor",iconeCk4:"icons/menu/refinterna.png",grupo:"padrao",acao:"getRefInterna"},{classe:"getSumarioButtom",cke:"sumario",titulo:"Inserir sum\xE1rio",iconeCk5:"fab fa-list-alt roxoColor",iconeCk4:"icons/menu/sumario.png",grupo:"padrao",acao:"getSumarioDocumento"},{classe:"getDadosProcessoButtom",cke:"dadosprocesso",titulo:"Inserir dados do processo",iconeCk5:"fab fa-book-spells rosaColor",iconeCk4:"icons/menu/dadosprocesso.png",grupo:"padrao",acao:"getDadosEditor",quando:zr},{classe:"getTinyUrlButtom",cke:"tinyurl",titulo:"Gerar link curto do TinyURL",iconeCk5:"fab fa-compress-arrows-alt azulColor",iconeCk4:"icons/menu/tinyurl.png",grupo:"padrao",acao:"getTinyUrl"},{classe:"getQrCodeButtom",cke:"qrcode",titulo:"Gerar C\xF3digo QR",iconeCk5:"fab fa-qrcode rosaColor",iconeCk4:"icons/menu/qrcode.png",grupo:"padrao",acao:"getQrCode"},{classe:"getPageBreakButtom",cke:"pagebreak",titulo:"Inserir Quebra de P\xE1gina",iconeCk5:"fab fa-page-break azulColor",iconeCk4:"icons/menu/pagebreak.png",grupo:"padrao",acao:"getPageBreak",important:!0},{classe:"getSessionBreakButtom",cke:"sessionbreak",titulo:"Inserir Quebra de Se\xE7\xE3o",iconeCk5:"fab fa-page-break verdeColor",iconeCk4:"icons/menu/sessionbreak.png",grupo:"padrao",acao:"getSessionBreak"},{classe:"getLatexButtom",cke:"latex",titulo:"Inserir Equa\xE7\xE3o",iconeCk5:"fab fa-sigma vermelhoColor",iconeCk4:"icons/menu/latex.png",grupo:"padrao",acao:"openDialogLatex"},{classe:"getProcessoPublicoButton",cke:"processopublico",titulo:"Adicionar Link de Documento P\xFAblico",iconeCk5:"fab fa-globe-americas azulColor",iconeCk4:"icons/menu/docpublico.png",grupo:"padrao",acao:"openDialogProcessoPublicoPro"},{classe:"getMinutaWatermarkButton",cke:"watermark",titulo:"Adicionar Marca D'\xE1gua de MINUTA/MODELO",iconeCk5:"fab fa-layer-plus verdeColor",iconeCk4:"icons/menu/watermark.png",grupo:"padrao",acao:"getMinutaWatermark"},{classe:"pageImageBackgroundButtom",cke:"pageimagebackground",titulo:"Adicionar Image de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",iconeCk5:"fab fa-print roxoColor",iconeCk4:"icons/menu/imagepage.png",grupo:"padrao",acao:"pageImageBackground"},{classe:"getMarkSigiloButton",cke:"mark_sigilo_pro",titulo:"Adicionar / Remover marca de sigilo no texto",iconeCk5:"fab fa-lock-open-alt azulColor",iconeCk4:"icons/menu/marksigilo.png",grupo:"novoBloco",acao:"getMarkSigilo"},{classe:"getBoxSigiloButton",cke:"boxsigilo",titulo:"Gerenciar marcas de sigilo do documento",iconeCk5:"fab fa-user-unlock azulColor",iconeCk4:"icons/menu/boxsigilo.png",grupo:"novoBloco",acao:"getBoxSigilo"},{classe:"getReviewButton",cke:"review",titulo:"Ativar revis\xE3o de texto",iconeCk5:"fab fa-user-edit azulColor",iconeCk4:"icons/menu/review.png",grupo:"novoBloco",acao:"getBoxReview",quando:e=>e.revisao},{classe:"getCtrReviewButton",cke:"ctr_review",titulo:"Gerenciar revis\xF5es de texto",iconeCk5:"fab fa-comments azulColor",iconeCk4:"icons/menu/ctrreview.png",grupo:"novoBloco",acao:"getBoxCtrReview",quando:e=>e.revisao},{classe:"getLegisButtom",cke:"legis",titulo:"Enumerar norma",iconeCk5:"fab fa-pi azulColor",iconeCk4:"icons/menu/seilegis.png",grupo:"novoBloco",acao:"initLegis"},{classe:"helpLegisButtom",cke:"legis_help",titulo:"Ajuda",iconeCk5:"fab fa-info-circle azulColor",iconeCk4:"/sei/editor/ck/skins/moonocolor/icons.png",grupo:"novoBloco",acao:{abrir:"ajudaLegis"},estiloExtra:";background-position: 0 -168px;"},{classe:"getDitadoButton",cke:"ditado",titulo:"Ativar ditado de texto",iconeCk5:"fab fa-microphone-alt rosaColor",iconeCk4:"icons/editor/webspeech.png",grupo:"novoBloco",acao:"getBoxDitado",quando:e=>e.ditado},{classe:"getCtrDitadoButton",cke:"ctr_ditado",titulo:"Gerenciar configura\xE7\xF5es do ditado",iconeCk5:"fab fa-cogs rosaColor",iconeCk4:"icons/editor/webspeech-settings.png",grupo:"novoBloco",acao:"getBoxCtrDitado",quando:e=>e.ditado},{classe:"getPaperViewButtom",cke:"folhapapel",titulo:"Ver o texto como folha de papel",iconeCk5:"fab fa-file-alt azulColor",iconeCk4:"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M4 1.5h5.5L13 5v9.5H4z%27 fill=%27%23fff%27 stroke=%27%234285f4%27 stroke-width=%271.3%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M9.5 1.5V5H13M6 8h5M6 10.5h5M6 13h3%27 fill=%27none%27 stroke=%27%234285f4%27 stroke-width=%271.1%27 stroke-linecap=%27round%27/%3E%3C/svg%3E",grupo:"novoBloco",acao:"getPaperViewButtom"},{classe:"getNewStyleButton",cke:"newstyle",titulo:"Ativar estilo avan\xE7ado",iconeCk5:"fab fa-palette azulColor",iconeCk4:"icons/menu/newstyle.png",grupo:"novoBloco",acao:"getBoxStyleEditor",quando:e=>e.seiNovo,inicial:"cke_button_off"}],$r={classe:"getTarjaSigiloButton",cke:"",titulo:"Adicionar tarja de sigilo no texto",iconeCk5:"",iconeCk4:"icons/menu/tarjasigilo.png",grupo:"novoBloco",acao:"getTarjaSigilo"};function jr(e,o){return tt.filter(t=>t.grupo===e&&(!t.quando||t.quando(o))).map(t=>t.inicial?{...t,inicial:o.estiloAvancadoEditor?"cke_button_on":"cke_button_off"}:t)}function qr(e,o){try{return!!e.localStorage?.getItem(o)}catch{return!1}}function rt(e){return!!e.doc.querySelector(".infra-editor__editor-completo, #frmEditor")}function Br(e){return{versao:e.adaptador.versao===5?5:4,temFrmEditor:rt(e),ferramentasIA:ot(e.win),revisao:e.checkOpcao("revisaotexto"),ditado:e.checkOpcao("ditado"),seiNovo:!!e.win.isNewSEI,estiloAvancadoEditor:qr(e.win,"seiSlim_editor"),seiSlim:qr(e.win,"seiSlim")}}var Hr="seipro-barra",Rs="   .divAlignText { display:none; background-image: -webkit-linear-gradient(top,#fff,#e4e4e4); position: absolute; display: initial; margin-top: 25px; box-shadow: 0 0 3px rgba(0,0,0,.15); border-radius: 3px; border: 1px solid #b6b6b6; }  .divQuickTable { display:none; position: absolute; background: #f1f1f1; display: initial; margin-top: 25px; box-shadow: 0 0 3px rgba(0,0,0,.15); border-radius: 3px; border: 1px solid #b6b6b6; }  .divQuickTable td { height: 15px; width: 15px; border: 1px solid #ccc; background: #fff; }  .divQuickTable .quickTableInfo { text-align: center; padding: 5px; color: #777; }  .divQuickTable .td_hover { background: #72bae2; }",Os=".ck.ck-toolbar .spro-grupo-tabela{display:inline-flex;flex-wrap:nowrap;align-items:center;position:relative;flex:none}.ck.ck-toolbar .spro-grupo-tabela>.ck-button{flex:none}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable{position:absolute;top:100%;left:0;margin-top:2px;z-index:1000;background:#f1f1f1;box-shadow:0 0 3px rgba(0,0,0,.15);border-radius:3px;border:1px solid #b6b6b6}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable td{height:15px;width:15px;border:1px solid #ccc;background:#fff}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable .quickTableInfo{text-align:center;padding:5px;color:#777}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable .td_hover{background:#72bae2}",Je="cke_button_disabled",Ao=500;function zs(e,o){let t=e.doc.head??e.doc.documentElement;if(t.querySelector(`style[data-style="${Hr}"]`))return;let r=e.doc.createElement("style");r.setAttribute("type","text/css"),r.setAttribute("data-style",Hr),r.textContent=o===5?Os:Rs,t.append(r)}function qs(e){let o=`ck-editor__aria-label_${e.classe}`;return g("button",{class:`ck ck-button ck-off cke_iconPro cke_buttonPro ${e.classe}${e.inicial?` ${e.inicial}`:""}`,type:"button","aria-labelledby":o,tabindex:"-1","aria-pressed":"false","data-cke-tooltip-text":e.titulo,"data-cke-tooltip-position":"s"},g("i",{class:e.iconeCk5}),g("span",{class:"ck ck-button__label",id:o},e.titulo))}function $s(e,o){return o.startsWith("icons/")?`${e.base}${o}`:o.startsWith("/")?`${e.win.location?.origin??""}${o}`:o}var Fr=e=>e.replace(/["']/g,"");function js(e,o,t){let r=`background: url('${$s(e,o.iconeCk4)}')`;return o.estiloExtra&&(r+=` ${o.estiloExtra}`),o.important&&!t.seiSlim&&(r+=" !important"),g("a",{class:`${o.classe} cke_iconPro cke_button cke_buttonPro ${o.inicial??"cke_button_off"}${t.desativado?` ${Je}`:""}`,href:"#",hidefocus:"true","data-spro-tip":Fr(o.titulo)},g("span",{class:o.cke?`cke_button_icon cke_button__${o.cke}_icon`:"cke_button_icon",style:r},"\xA0"),g("span",{class:"cke_button_label","aria-hidden":"false"},o.titulo))}function Ur(e,o,t){let r=jr(e,o);if(e==="tabelas")return[g("div",{class:"divQuickTable",style:"display:none;"}),...r.map(t)];if(e==="antesDaLista"){let n=r.filter(s=>s.acao==="setAlignText"),a=r.filter(s=>s.acao!=="setAlignText");return[g("div",{class:"divAlignText",style:"display:none;"},...n.map(t)),...a.map(t)]}return r.map(t)}function Bs(e,o){let t=e.doc.querySelector(".ck.ck-toolbar__items");if(!t)return;let r=i=>Ur(i,o,qs),n=(i,c)=>{if(!c.length)return;let l=e.doc.querySelector(i),m=l?.closest(".ck-toolbar__items");if(l&&m)for(;l.parentElement&&l.parentElement!==m;)l=l.parentElement;l?l.after(...c):t.append(...c)};t.append(...r("padrao"));let a=g("span",{class:"spro-grupo-tabela",role:"group","aria-label":"Tabela (SEI Pro)"},...r("tabelas")),s=e.doc.querySelector('button[data-cke-tooltip-text="Inserir tabela"]'),d=s?.closest(".ck-dropdown");d?d.after(a):s?s.after(a):t.append(a),n('button[data-cke-tooltip-text="Lista numerada"]',r("antesDaLista")),n("span.ck-file-dialog-button",r("depoisDaImagem")),n('button[data-cke-tooltip-text^="Transformar o texto"]',r("depoisDasLetras")),n('button[data-cke-tooltip-text^="Inserir link ou converter"]',r("linkSeiLote")),t.append(...r("novoBloco"))}var Hs=e=>e.name??"";function it(e,o){let t=Hs(o);return t?Array.from(e.doc.querySelectorAll(`div[id="cke_${t}"]`)):[]}function nt(e,o,t=!1){let r=`cke_iconPro cke_toolgroup${t?" cke_toolgroupPro":""}${o?` ${Je}`:""}`;return g("span",{class:r,role:"presentation"},...e)}function Qs(e,o){for(let t of e.adaptador.getAllInstances()){let r=e.adaptador.somenteLeitura(t),n=s=>js(e,s,{desativado:r,seiSlim:o.seiSlim}),a=s=>Ur(s,o,n);for(let s of it(e,t)){let d=s.querySelector("span.cke_toolbox");if(!d||d.querySelector(".cke_buttonPro"))continue;let i=c=>s.querySelector(`span.cke_toolgroup .cke_button__${c}`);o.estiloAvancadoEditor?d.append(nt([...a("padrao"),...a("novoBloco")],r,!0)):d.append(nt(a("padrao"),r)),i("table")?.before(...a("tabelas")),i("minuscula")?.after(...a("depoisDasLetras")),i("cut")?.before(...a("antesDoRecortar")),i("numberedlist")?.before(...a("antesDaLista")),i("base64image")?.after(...a("depoisDaImagem")),o.estiloAvancadoEditor||d.append(nt(a("novoBloco"),r));for(let c of Array.from(s.querySelectorAll("a.cke_button[title]"))){let l=Fr(c.getAttribute("title")??"");l&&c.setAttribute("data-spro-tip",l),c.removeAttribute("title")}}}}var Fs=new Map([...tt,$r].map(e=>[e.classe,e])),Qr=new WeakSet;function Us(e){return e.classList.contains(Je)||!!e.parentElement?.closest(`.cke_iconPro.${Je}`)}function Gs(e,o){try{return e.win.localStorage?.getItem(o)??null}catch{return null}}function Vs(e){if(Gs(e,"darkModePro"))for(let o of Array.from(e.doc.querySelectorAll("iframe.cke_panel_frame"))){let t=o.contentDocument;t&&Nr(t)}}function Ws(e,o,t){let r=e.win;if(typeof o.acao=="object"){o.acao.abrir==="agente"?e.win.top?.postMessage({__seiProAgente:"abrir"},"*"):e.win.open(`${r.URLPAGES_SPRO||"https://seipro.app"}/pages/LEGISTICA.html`,"_blank");return}let n=r[o.acao];typeof n=="function"&&(o.argumento===void 0?n.call(e.win,t):n.call(e.win,t,o.argumento))}function Ys(e){Qr.has(e.doc)||(Qr.add(e.doc),e.doc.addEventListener("click",o=>{let t=o.target;if(!t||typeof t.closest!="function")return;if(t.closest(".cke_combo_button")){e.win.setTimeout(()=>Vs(e),0);return}let r=t.closest(".cke_buttonPro");if(!r)return;let n=Array.from(r.classList).map(a=>Fs.get(a)).find(Boolean);n&&(r.tagName==="A"&&o.preventDefault(),!Us(r)&&Ws(e,n,r))},!0))}function Ks(e,o){e.doc.querySelector(".cke_buttonPro")||(zs(e,o.versao),Ys(e),o.versao===5?Bs(e,o):Qs(e,o))}function Mo(e,o,t,r,n=Ao,a){if(o()){t();return}if(r<=0){a?.();return}e.win.setTimeout(()=>Mo(e,o,t,r-1,n,a),n)}var st=e=>typeof e.win.restrictConfigValue=="function";function Gr(e,o,t=Ao){let r=e.adaptador.versao===5?".ck.ck-toolbar__items":"span.cke_toolbox",n=()=>!!e.doc.querySelector(r),a=()=>Ks(e,Br(e));Mo(e,()=>n()&&st(e),a,o,t,()=>{n()&&a()})}function at(e,o,t){for(let r of e)for(let n of Array.from(r.querySelectorAll(o)))n.classList.toggle(Je,t)}function lt(e,o){if(e.adaptador.versao!==4)return;let t=it(e,o);if(!t.length)return;let r=!!e.adaptador.getSelectionElement(o)?.closest("table");at(t,".getTablestylesButtom",!r);let n=e.adaptador.temSelecao(o);at(t,".getFontSizeUpButtom, .getFontSizeDownButtom, .getCapLetterButtom",!n);let a=e.win.checkHostLimit;typeof a=="function"&&a()&&at(t,".getCitacaoDocumentoButtom, .getDadosProcessoButtom",!0)}function Vr(e,o){if(e.adaptador.versao===4&&!(e.adaptador.somenteLeitura(o)&&rt(e)))for(let t of it(e,o))for(let r of Array.from(t.querySelectorAll(".cke_iconPro")))r.classList.remove(Je)}var Wr="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function Re(e){let o=new Uint32Array(Math.max(0,e));crypto.getRandomValues(o);let t="";for(let r of o)t+=Wr[r%Wr.length];return t}var Yr=/[\u2610\u2611]/;function Kr(e){for(let o of Array.from(e.childNodes)){if(o.nodeType===3&&Yr.test(o.nodeValue??""))return o;let t=Kr(o);if(t)return t}return null}function Zr(e,o){let t=o;if(t?.readOnly)return;let r=!e.classList.contains("checked"),n=r?"\u2611":"\u2610";t?.fire?.("saveSnapshot");let a=Kr(e);a?a.nodeValue=(a.nodeValue??"").replace(Yr,n):e.insertBefore(e.ownerDocument.createTextNode(n),e.firstChild),e.classList.toggle("checked",r),t?.fire?.("saveSnapshot")}var Zs=()=>`<span class="ancoraSei checkboxSEI" data-id="${Re(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`,Jr={id:"checkbox",globais:e=>({getInsertCheckboxButtom(o){let t=e.adaptador.getInstance(o);t&&e.adaptador.withEdit(t,()=>e.adaptador.insertHtml(t,Zs()))}})};var Js=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function So(e={}){return({titulo:o,conteudo:t,icone:r,largura:n,aoFechar:a})=>{let s=g("dialog",{class:"spro-dialogo","aria-label":o});n&&(s.style.width=`min(${n}px, calc(100vw - 24px))`);let d=()=>{s.open&&s.close()};return s.append(g("header",{},r?g("span",{class:"spro-dialogo-icone","aria-hidden":"true"},he(r,18)):null,g("h2",{},o),g("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:d},he("fechar",16))),g("div",{class:"spro-dialogo-corpo"},t)),s.addEventListener("close",()=>{s.remove(),e.aoFechar?.(),a?.()}),document.body.append(s),e.aoAbrir?.(),s.showModal(),s.querySelector(Js)?.focus({preventScroll:!0}),{fechar:d}}}function Xr(e){return(o,t="Confirmar",r="Cancelar")=>new Promise(n=>{let a=!1,s=null,d=g("div",{},g("p",{},o),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>s?.fechar()},r),g("button",{type:"button",class:"spro-botao perigo",onclick:()=>{a=!0,s?.fechar()}},t)));s=e({titulo:"Confirmar",icone:"alerta",conteudo:d,aoFechar:()=>n(a)})})}function en(e){let o=So();return(t,r)=>(dt(t,e),ct(t),o(r))}function ct(e){let o=e.documentElement.getAttribute("data-spro-tema")==="escuro";try{o||=!!e.defaultView?.localStorage?.getItem("darkModePro")}catch{}e.documentElement.setAttribute("data-tema",o?"escuro":"claro")}function dt(e,o){if(e.querySelector('style[data-seipro-editor="base"]'))return;let t=e.createElement("style");t.setAttribute("data-seipro-editor","base"),t.textContent=o,(e.head??e.documentElement).append(t)}var ut="";function pt(e){ut=e}var te=(e,o)=>en(ut)(e,o);function Io(e){dt(e,ut),ct(e)}function re(...e){return g("div",{class:"spro-form"},...e)}function le(e,...o){return g("div",{class:e==="auto"?"spro-grade":`spro-grade ${e}`},...o)}function ce(...e){return g("p",{class:"spro-dica"},...e)}var Xs=new Set(["text","number","date","url","search","password","email","tel","file",""]);function el(e){if(e.nodeType!==1)return e;let o=e,t=o.tagName;return t==="SELECT"?(o.classList.add("spro-campo"),o.hasAttribute("multiple")?o:g("div",{class:"spro-seletor"},o)):((t==="TEXTAREA"||t==="INPUT"&&Xs.has(o.getAttribute("type")??""))&&o.classList.add("spro-campo"),o)}function Q(e,o,...t){let r=[e??""];o.opcional&&r.push(" ",g("span",{class:"spro-opcional"},"(opcional)"));let n=e?g(o.para?"label":"div",{class:"spro-rotulo",...o.para?{for:o.para}:{}},g("span",{},...r),o.valor!==void 0?g("span",{class:"spro-valor",...o.para?{"data-valor-de":o.para}:{}},o.valor):null):null;return g("div",{class:o.largo?"spro-grupo spro-largo":"spro-grupo"},n,...t.map(el),o.dica?g("p",{class:"spro-dica"},o.dica):null)}function Ue(e,o,t){let r=e.querySelector(`[data-valor-de="${o}"]`);r&&(r.textContent=t)}function ft(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo spro-prefixo"},g("span",{},o),e)}function uo(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo"},e,g("span",{},o))}function mt(e){let o=Number(e.getAttribute("min")??0),t=Number(e.getAttribute("max")??100),r=t>o?(Number(e.value)-o)/(t-o)*100:0;e.style.setProperty("--p",`${Math.min(100,Math.max(0,r))}%`)}function po(e){let o=g("input",{type:"range",class:"spro-intervalo",id:e.id,min:String(e.min),max:String(e.max),step:String(e.step),...e.value!==void 0?{value:String(e.value)}:{}});return mt(o),o.addEventListener("input",()=>mt(o)),o}function fe(e,o,t="checkbox"){return g("label",{class:"spro-caixa"},g("input",{type:t,...e}),g("span",{},o))}function gt(e){let o=e.parentElement?.querySelector(".spro-cor-hex");o&&(o.textContent=e.value)}function mo(e){let o=g("input",{type:"color",...e}),t=g("label",{class:"spro-cor"},o,g("span",{class:"spro-cor-hex"},e.value));return o.addEventListener("input",()=>gt(o)),o.addEventListener("change",()=>gt(o)),t}function Ge(e){for(let o of e.querySelectorAll("input.spro-intervalo"))mt(o);for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))gt(o)}function Oe(e,o,t={}){let r=g("button",{type:"button",class:"spro-botao-texto",...t.id?{id:t.id}:{},...t.expansivel?{"aria-expanded":"false"}:{}},e,t.expansivel?he("chevron",14):null);return r.addEventListener("click",()=>{t.expansivel&&r.setAttribute("aria-expanded",String(r.getAttribute("aria-expanded")!=="true")),o()}),r}function bt(e,...o){return g("div",{class:"spro-painel",...e},...o)}function qe(e,o={}){return g("div",{class:o.xadrez?"spro-previa xadrez":"spro-previa",...o.vazio?{"data-vazio":o.vazio}:{},...e})}function Ae(e,o,t,r){let n=new Map,a=new Map,s=i=>{for(let[c]of o){let l=c===i;n.get(c)?.setAttribute("aria-selected",String(l)),n.get(c)?.setAttribute("tabindex",l?"0":"-1"),l?a.get(c)?.removeAttribute("hidden"):a.get(c)?.setAttribute("hidden","")}r?.(i)},d=g("div",{class:"spro-segmentado largo",role:"tablist"});return o.forEach(([i,c],l)=>{let m=g("button",{type:"button",role:"tab",id:`${e}Tab_${i}`,"aria-controls":`${e}Painel_${i}`,"aria-selected":"false",tabindex:"-1",onclick:()=>s(i),onkeydown:x=>{let v=x.key,b=v==="ArrowRight"?1:v==="ArrowLeft"?-1:0,p=o[(l+b+o.length)%o.length]?.[0];!b||!p||(x.preventDefault(),s(p),n.get(p)?.focus())}},c);n.set(i,m),d.append(m),a.set(i,g("div",{role:"tabpanel",id:`${e}Painel_${i}`,"aria-labelledby":`${e}Tab_${i}`,hidden:""},t[i]))}),{barra:d,paineis:[...a.values()],selecionar:s}}function Qe(...e){return re(...e)}function Se(e,o,t={}){return Q(e,{para:o.id||void 0,...t},o)}var ol=0,ht=new Map;function tl(e){return e?Array.isArray(e)?e:Object.entries(e).map(([o,t])=>({text:o,click:()=>t.call(null)})):[]}function rl(e){for(let o of[...e.querySelectorAll("script")])o.remove();for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes])/^on/i.test(t.name)&&o.removeAttribute(t.name)}function vt(e){Ge(e);for(let o of e.querySelectorAll("input.spro-intervalo"))o.getAttribute("data-spro-ligado")||(o.setAttribute("data-spro-ligado","1"),o.addEventListener("input",()=>Ge(o.parentElement??e)));for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))if(!o.getAttribute("data-spro-ligado")){o.setAttribute("data-spro-ligado","1");for(let t of["input","change"])o.addEventListener(t,()=>Ge(o.parentElement??e))}for(let o of e.querySelectorAll("[data-spro-abas]")){if(o.getAttribute("data-spro-ligado"))continue;o.setAttribute("data-spro-ligado","1");let t=[...o.querySelectorAll("[role='tab'][data-aba]")],r=[...o.querySelectorAll("[data-painel]")],n=s=>{for(let d of t){let i=d.getAttribute("data-aba")===s;d.setAttribute("aria-selected",String(i)),d.setAttribute("tabindex",i?"0":"-1")}for(let d of r)d.getAttribute("data-painel")===s?d.removeAttribute("hidden"):d.setAttribute("hidden","")};t.forEach((s,d)=>{s.addEventListener("click",()=>n(s.getAttribute("data-aba")??"")),s.addEventListener("keydown",i=>{let c=i.key,l=c==="ArrowRight"?1:c==="ArrowLeft"?-1:0,m=t[(d+l+t.length)%t.length];!l||!m||(i.preventDefault(),n(m.getAttribute("data-aba")??""),m.focus())})});let a=t.find(s=>s.getAttribute("aria-selected")==="true")??t[0];a&&n(a.getAttribute("data-aba")??"")}}function To(e,o,t){let r=t.id??`seiProDialog_${++ol}`;ht.get(r)?.fechar();let n=g("div",{id:r,class:"spro-form spro-legado"}),a=new e.DOMParser().parseFromString(`<!doctype html><html><body>${t.html??""}</body></html>`,"text/html");rl(a.body),n.append(...[...a.body.childNodes].map(v=>o.importNode(v,!0)));let s=e.jQuery??e.$,d=s?s(n):n,i=()=>x.fechar();d.dialog=v=>((v==="close"||v==="destroy")&&i(),d);let c=tl(t.buttons),l=c.length?g("div",{class:"spro-dialogo-rodape"},...c.map(v=>g("button",{type:"button",class:v.primary?"spro-botao primario":"spro-botao",onclick:()=>v.click?.call(n,d)},v.text??""))):null,m=typeof t.width=="number"?t.width:void 0,x=te(o,{titulo:t.title??"",...m?{largura:m}:{},conteudo:g("div",{},n,l),aoFechar:()=>{ht.delete(r),t.onClose?.()}});return ht.set(r,x),vt(n),t.onOpen?.(d),d}var nl=["infraTooltipMostrar","infraTooltipOcultar","infraAbrirJanela","infraArvoreAcao","infraArvoreNo","infraClientHeight","infraClientWidth","infraFormatarTamanhoBytes","infraMenuSistemaEsquema"],xt="tabela-colunas";function al(e){let o=[];return{get version(){return e.adaptador.versao},waitReady:t=>e.adaptador.waitReady(t??15e3),getInstance:t=>e.adaptador.getInstance(t),getAllInstances:()=>e.adaptador.getAllInstances(),openDialog:t=>To(e.win,e.doc,t??{}),addContextMenu:(t,r)=>e.adaptador.addContextMenu(t,r),registerFeature(t){if(!t?.id)return null;let r=o.findIndex(n=>n.id===t.id);return r>=0?o[r]=t:o.push(t),t},getFeatures:()=>o.slice()}}function Do(e){let o=e.win;for(let t of nl)typeof o[t]>"u"&&(o[t]=()=>{});if(e.doc.body.classList.add("seiEditor"),o.SeiProEditorAdapter||(o.SeiProEditorAdapter=al(e)),e.base&&!e.doc.querySelector(`script[data-seipro-editor="${xt}"]`)){let t=e.doc.createElement("script");t.setAttribute("data-seipro-editor",xt),t.src=`${e.base}js/modules/editor/${xt}.js`,(e.doc.head??e.doc.documentElement).append(t)}}function ve(e,o,...t){let r=e.win[o];return typeof r=="function"?r.apply(e.win,t):void 0}function on(e,o){if(e.adaptador.versao!==4)return;let t=o.name??"",r=e.win;r.oEditor=o,r.idEditor=t;let n=e.doc.getElementById("idEditor");n||(n=e.doc.createElement("input"),n.type="hidden",n.id="idEditor",(e.doc.getElementById("divComandos")??e.doc.body).append(n)),n.value=t}function Xe(e,o){let t=o.document?.$;return t&&t!==e.doc?t:null}function yt(e,o){let t=e.win,r=t.jQuery??t.$;typeof t.insertFontIcon!="function"||typeof r!="function"||ve(e,"insertFontIcon","head",r(o))}function ln(e){for(let o of e.adaptador.getAllInstances()){let t=e.adaptador.somenteLeitura(o)?null:Xe(e,o);t&&yt(e,t)}}var tn=new WeakSet;function rn(e,o){let t=e.body;!t||tn.has(t)||(tn.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(".checkboxSEI");n&&t.contains(n)&&Zr(n,o)}))}var nn=new WeakSet;function cn(e,o){if(nn.has(o))return;nn.add(o);let t=e.win.CKEDITOR?.ALT;typeof t=="number"&&o.setKeystroke?.(t+48,!1),ve(e,"registrarLimpezaAutomaticaPro",o);let r=Xe(e,o);r&&rn(r,o),Lr(e,o),e.adaptador.on(o,"contentDom",()=>{let n=Xe(e,o);n&&(rn(n,o),!e.adaptador.somenteLeitura(o)&&(yt(e,n),kt(e,n,o)))}),ve(e,"registrarSaidaSigiloCK4Pro",o),e.adaptador.on(o,"focus",()=>il(e,o))}function il(e,o){on(e,o),Vr(e,o);let t=Xe(e,o);t&&yt(e,t),ve(e,"instanceDitadoPro",o),lt(e,o)}function sl(e){for(let o of e.adaptador.getAllInstances()){if(e.adaptador.somenteLeitura(o))continue;let t=Xe(e,o);for(let r of Array.from(t?.querySelectorAll("img[data-cke-saved-src]")??[]))r.removeAttribute("data-cke-saved-src")}}var an=new WeakSet;function kt(e,o,t){let r=o.body;if(!r||an.has(r))return;an.add(r);let n=()=>{ve(e,"hideLinkTips",o),ve(e,"hideReviewTips",o)};r.addEventListener("mousedown",a=>{let s=a.target,d=s?.href;typeof d=="string"&&d.includes("http")&&e.checkOpcao("editarlinks")?ve(e,"showLinkTips",s,o):s?.closest?.("span")?.classList.contains("reviewSeiPro")&&e.checkOpcao("revisaotexto")?ve(e,"showReviewTips",s,o):n(),sl(e),ve(e,"hideQuickTable")}),r.addEventListener("mouseup",()=>{ve(e,"applyCopyStyle"),lt(e,t),ve(e,"closeAlignText")}),r.addEventListener("blur",()=>{n(),ve(e,"hideQuickTable"),ve(e,"removeCopyStyle"),ve(e,"closeAlignText")})}var ll=["saveSnapshot","key","afterCommandExec","tableResize"],sn=new WeakSet;function Et(e,o=!0){if(Array.from(e.doc.querySelectorAll(".cke_button.cke_button__save")).some(r=>r.classList.contains("cke_button_off"))){let r=e.win,n=r.habilitaSalvar;for(let a of e.adaptador.getAllInstances())if(e.adaptador.somenteLeitura(a)){let s=Xe(e,a)?.body;s&&typeof r.readOnlyColor=="string"&&(s.style.background=r.readOnlyColor)}else{if(typeof n!="function"||sn.has(a))continue;sn.add(a);for(let s of ll)e.adaptador.on(a,s,n)}ve(e,"redimensionar")}o&&e.win.setTimeout(()=>Et(e,!1),3e3)}var dn=90,cl=["initContextMenuPro","initFolhaEditorPro","getDialogPageImageBackground","initDialogUploadImgBase64","getDialogSigilo","getDialogReview","getDialogDitado","getDialogBatchImgQuality","initDialogImageEditorPro","reloadModalLink","getStylesOnEditor","checkLoadJqueryUI"],dl=/reading 'add'|reading 'replace'|CKEDITOR\.on is not a function|CKEDITOR\.dom/;function go(e,o,t){try{t()}catch(r){let n=r instanceof Error?r.message:String(r);if(e.adaptador.versao===5&&dl.test(n))return;console.warn(`[SEIPro] ${o} falhou:`,n)}}function ul(e){try{return new URL(String(e.win.location?.href??"")).searchParams.get("id_procedimento")||null}catch{return null}}function pl(e){for(let o of cl)go(e,o,()=>ve(e,o));go(e,"insertFontIcon",()=>ve(e,"insertFontIcon","head")),e.adaptador.versao===4&&(go(e,"insertFontIcon",()=>ln(e)),go(e,"repairSaveButtonBug",()=>Et(e))),go(e,"getDadosIframeProcessoPro",()=>{let o=ul(e),t=e.win.checkHostLimit;o&&typeof t=="function"&&!t()&&ve(e,"getDadosIframeProcessoPro",o,"editor")})}function un(e,o){return e.adaptador.getBodyContainer(o)?.ownerDocument??null}var pn=new WeakSet;function mn(e){Do(e);let t=e.adaptador.versao===4?e.adaptador.getAllInstances():[];e.adaptador.versao===5&&Dr(e.doc);for(let n of t){let a=un(e,n);a&&a!==e.doc&&et(e,a,n)}Gr(e,dn);for(let n of t)cn(e,n);for(let n of t){if(e.adaptador.somenteLeitura(n))continue;let a=un(e,n);a&&a!==e.doc&&kt(e,a,n)}if(pn.has(e.doc))return;pn.add(e.doc);let r=()=>pl(e);Mo(e,()=>st(e),r,dn,Ao,r)}function gn(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function fn(e,o){let t=gn(e,o);return!(t===!1||t===0||t==="")}function bn(e,o){let t=gn(e,o);return t===!0||t===1||t==="1"}function hn(e=localStorage){try{return e.getItem("configBasePro")}catch{return null}}function vn(e,o=localStorage){return fn(hn(o),e)}function xn(e,o=localStorage){return bn(hn(o),e)}function Lo(e){e.style.display="",e.ownerDocument.defaultView?.getComputedStyle?.(e)?.display==="none"&&(e.style.display="block")}function No(e){e.style.display="none"}var yn=e=>(e?.nodeType===1?e:e?.parentElement??null)?.closest("p")??null;function kn(e){let o=()=>e.adaptador.versao===5,t=(r,n)=>{let a=r.editing.view.domConverter.mapDomToView(n);return a?r.editing.mapper.toModelElement(a):null};return{selecionados(r){let n=()=>{let v=e.adaptador.getSelectionParagraph(r);return v?[v]:[]};if(o()){let v=r,p=[...v.model.document.selection.getSelectedBlocks()].map(f=>{let w=v.editing.mapper.toViewElement(f);return w?v.editing.view.domConverter.mapViewToDom(w):null}).filter(f=>!!f&&f.tagName==="P");return p.length?p:n()}let s=e.adaptador.getBodyContainer(r)?.ownerDocument?.getSelection?.();if(!s||s.rangeCount===0||!s.anchorNode)return n();let d=yn(s.anchorNode),i=yn(s.focusNode);if(!d&&!i||(d=d??i,i=i??d,!d||!i))return n();if(d===i)return[d];let c=d,l=i;d.compareDocumentPosition(i)&2&&(c=i,l=d);let m=[],x=c;for(let v=0;x&&v<5e3&&(x.tagName.toLowerCase()==="p"&&m.push(x),x!==l);v+=1)x=x.nextElementSibling;return m.length?m:[c]},classeDeEstilo(r,n){return o()?t(r,n)?.getAttribute("estilo")??"":n.getAttribute("class")??""},definirClasse(r,n,a){if(o()){let s=r,d=t(s,n);d&&s.model.change(i=>i.setAttribute("estilo",a,d)),e.win.SeiProGhs?.setEstilos(n,{"text-align":null},r);return}n.removeAttribute("style"),n.setAttribute("class",a)},definirTextAlign(r,n,a){if(o()){e.win.SeiProGhs?.setEstilos(n,{"text-align":a},r);return}n.removeAttribute("style"),n.style.textAlign=a}}}var ml=[{left:"Texto_Alinhado_Esquerda",center:"Texto_Centralizado",right:"Texto_Alinhado_Direita",justify:"Texto_Justificado"},{left:"Tabela_Texto_Alinhado_Esquerda",center:"Tabela_Texto_Centralizado",right:"Tabela_Texto_Alinhado_Direita",justify:"Tabela_Texto_Justificado"},{left:"Texto_Alinhado_Esquerda_Maiusc",center:"Texto_Centralizado_Maiusculas",right:"Texto_Alinhado_Direita_Maiusc",justify:"Texto_Justificado_Maiusculas"}];function gl(e,o){let t=ml.find(r=>Object.values(r).includes(e));return t?t[o]:null}function fl(e,o){let t=e?.closest(".cke_top")?.querySelector(".divAlignText");if(t)return t;for(let r=e?.parentElement??null;r;r=r.parentElement){let n=r.querySelector(".divAlignText");if(n)return n}return o.querySelector(".divAlignText")}var En={id:"align",globais(e){let o=kn(e);return{setAlignText(t,r){let n=e.adaptador.getInstance(t);if(!n||e.adaptador.somenteLeitura(n))return;let a=o.selecionados(n);a.length&&e.adaptador.withEdit(n,()=>{for(let s of a){let d=gl(o.classeDeEstilo(n,s),r);d?o.definirClasse(n,s,d):o.definirTextAlign(n,s,r)}})},openAlignText(t){if(!t)return;let r=fl(t,e.doc);t.classList.contains("cke_button_on")?(t.classList.replace("cke_button_on","cke_button_off"),r&&No(r)):(t.classList.remove("cke_button_off"),t.classList.add("cke_button_on"),r&&Lo(r))},closeAlignText(){for(let t of e.doc.querySelectorAll(".getAlignButtom"))t.classList.remove("cke_button_on"),t.classList.add("cke_button_off");for(let t of e.doc.querySelectorAll(".divAlignText"))t.style.display="none"}}}};var wt=["contenteditable","spellcheck","data-editor","data-processed","data-complete","data-hveid"],Ct=["data-cke-saved-","data-sfc-","data-copy-service"],At=["cke_","dark-mode-"],Cn=["contenteditable"],bl=/<[^>]*\s(on[a-z]+\s*=|(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)\s*=\s*["']?[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html))/i,hl=/^[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html)/i,vl=/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,Mt=(e,o)=>!!e&&e.indexOf(o)!==-1;function Po(e,o,t){let r=n=>{let a=(n&255).toString(16);return a.length===1?`0${a}`:a};return`#${r(e)}${r(o)}${r(t)}`}function An(e,o=Po){return e&&e.replace(/rgba?\(\s*(\d+)(?:\s*,\s*|\s+)(\d+)(?:\s*,\s*|\s+)(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/gi,(t,r,n,a,s,d)=>{let i=Number.parseInt(r,10),c=Number.parseInt(n,10),l=Number.parseInt(a,10),m=s?Number.parseFloat(s)/(d?100:1):1;if(Number.isNaN(m)||m>=1)return o(i,c,l);if(m<=0)return"transparent";let x=v=>Math.round(m*v+(1-m)*255);return o(x(i),x(c),x(l))})}function St(e,o){return/rgba?\(|cke_protected|data-cke-saved|data-sfc|data-copy-service|data-hveid|dark-mode-|\sspellcheck|\bcke_/i.test(e)||bl.test(e)?!0:!Mt(o,"contenteditable")&&/\scontenteditable/i.test(e)}function Mn(e,o){for(let t of Array.from(e.childNodes))t.nodeType===8?/cke_protected/.test(t.nodeValue??"")&&o.push(t):t.nodeType===1&&Mn(t,o)}function Sn(e,o,t=Po){let r=[];Mn(e,r);for(let a of r)a.parentNode?.removeChild(a);let n=e.querySelectorAll("*");for(let a=0;a<n.length;a++){let s=n[a];for(let i of wt)Mt(o,i)||s.hasAttribute(i)&&s.removeAttribute(i);for(let i of Array.from(s.attributes)){let c=i.name;if(/^on/i.test(c)||vl.test(c)&&hl.test(i.value||"")){s.removeAttribute(c);continue}for(let l of Ct)if(c.indexOf(l)===0){s.removeAttribute(c);break}}if(s.classList?.length){for(let i of Array.from(s.classList))for(let c of At)if(i.indexOf(c)===0){s.classList.remove(i);break}s.classList.length||s.removeAttribute("class")}let d=s.getAttribute("style");d&&/rgba?\(/i.test(d)&&s.setAttribute("style",An(d,t))}return e}function xl(e,o,t,r=Po){if(typeof e!="string"||e===""||!St(e,o))return e;let n=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return Sn(n.body,o,r),n.body.innerHTML}var fo=e=>e,yl='.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';function wn(e){let o=e.adaptador,t=e.win,r=()=>e.doc.defaultView?.DOMParser??globalThis.DOMParser,n=(p,f,w)=>typeof t.rgbToHex=="function"?t.rgbToHex(p,f,w):Po(p,f,w),a=()=>Cn,s=(p,f)=>xl(p,f,r(),n),d=p=>An(p,n),i=(p,f)=>Sn(p,f,n);function c(p){let f=p||o.getInstance();if(!f)return!1;let w=o.getData(f),k=s(w,a());return k===w?!1:(o.setData(f,k),typeof t.enableButtonSavePro=="function"&&t.enableButtonSavePro(),!0)}function l(p){let f=fo(p);if(!f._limpezaProEmAndamento){f._limpezaProEmAndamento=!0;try{o.transformBodyHtml(p,w=>s(w,a()))}catch{}setTimeout(()=>{f._limpezaProEmAndamento=!1},0)}}function m(p){let f=fo(p).dataProcessor;if(!f?.htmlFilter||typeof f.htmlFilter.addRules!="function")return!1;let w=a();return f.htmlFilter.addRules({elements:{$:k=>{let S=k.attributes;if(S){for(let C in S)if(!(!Object.hasOwn(S,C)||Mt(w,C))){if(wt.indexOf(C)!==-1){delete S[C];continue}for(let D of Ct)if(D!=="data-cke-saved-"&&C.indexOf(D)===0){delete S[C];break}}if(typeof S.class=="string"){let C=S.class.split(/\s+/).filter(D=>{if(!D)return!1;for(let R of At)if(D.indexOf(R)===0)return!1;return!0});C.length?S.class=C.join(" "):delete S.class}typeof S.style=="string"&&/rgba?\(/i.test(S.style)&&(S.style=d(S.style))}}}},{applyToAll:!0}),!0}function x(p){let f=fo(p).data;if(!f||typeof f.on!="function")return!1;let w=a();return f.on("get",(k,S)=>{S?.[0]?.seiProInterno||typeof k.return=="string"&&(k.return=s(k.return,w))},{priority:"low"}),!0}function v(p){let f=fo(p);f._limpezaProSalvarHook||(f._limpezaProSalvarHook=!0,e.doc.addEventListener("mousedown",w=>{let k=w.target,S=!1;try{S=!!k?.closest?.(yl)}catch{S=!1}S&&l(p)}))}function b(p){if(!p)return;let f=fo(p);if(f._limpezaProRegistrada||(f._limpezaProRegistrada=!0,f.model&&x(p)))return;if(!f.model&&m(p)){o.on(p,"paste",k=>{let S=k;S?.data&&typeof S.data.dataValue=="string"&&(S.data.dataValue=s(S.data.dataValue,a()))});return}o.on(p,"paste",k=>{let S=k;if(S?.data&&typeof S.data.dataValue=="string"){S.data.dataValue=s(S.data.dataValue,a());return}setTimeout(()=>l(p),0)}),v(p);let w=!1;o.on(p,"change",()=>{f._limpezaProEmAndamento||w||(w=!0,setTimeout(()=>{w=!1;let k=o.getData(p);typeof k=="string"&&St(k,a())&&l(p)},400))})}return{limparHtmlPro:s,rgbParaHexPro:d,limparRaizPro:i,limparEditorPro:c,registrarLimpezaAutomaticaPro:b}}var In={id:"auto-cleanup",globais(e){let o=wn(e);return{ATRIBUTOS_LIXO_PRO:wt,PREFIXOS_ATRIBUTO_LIXO_PRO:Ct,PREFIXOS_CLASSE_LIXO_PRO:At,ATRIBUTOS_PRESERVADOS_CK4_PRO:Cn,precisaLimparEditorPro:St,rgbParaHexPro:o.rgbParaHexPro,limparRaizEditorPro:o.limparRaizPro,limparHtmlEditorPro:o.limparHtmlPro,limparEditorPro:o.limparEditorPro,registrarLimpezaAutomaticaPro:o.registrarLimpezaAutomaticaPro}},iniciar(e){if(e.adaptador.versao===5)try{wn(e).registrarLimpezaAutomaticaPro(e.adaptador.getInstance())}catch{}}};function kl(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}function Tn(e){let o=[...e.querySelectorAll("dialog[open]")],t=!0;return o.filter(a=>{try{return a.matches(":modal")}catch{return t=!1,!1}}).at(-1)??(t?void 0:o.at(-1))??e.body??e.documentElement}function Dn(e,o,t,r,n){let a=e.body??e.documentElement;for(let m of[a,...e.querySelectorAll("dialog")])for(let x of[...m.children])x.classList.contains("spro-aviso")&&x.remove();let s=g("div",{class:"spro-aviso",role:"status"},he("check",16),g("span",{},o),...kl(t).map(m=>g("button",{type:"button",onclick:()=>{s.remove(),m.fazer()}},m.rotulo)));s.setAttribute("popover","manual");let d=()=>{try{s.showPopover?.()}catch{}},i=Date.now()+r,c=()=>{let m=Tn(e);m.append(s),d(),m.localName==="dialog"&&m.addEventListener("close",()=>{if(!(!l||!m.contains(s))){if(n&&Tn(e).localName!=="dialog"&&n(o,t,Math.max(0,i-Date.now()))){l=!1,s.remove();return}c()}},{once:!0})},l=!0;return c(),setTimeout(()=>{l=!1,s.remove()},r),s}function X(e,o){Io(e),Dn(e,o,void 0,7e3)}var El=new Set(["a","\xE0","algo","algu\xE9m","algum","alguma","algumas","alguns","ao","aos","aquela","aquelas","aquele","aqueles","aquilo","as","\xE0s","cada","certa","certas","certo","certos","com","comigo","como","conosco","consigo","contigo","convosco","cuja","cujas","cujo","cujos","da","das","de","dessa","dessas","desse","desses","desta","destas","do","dos","dum","duma","dumas","duns","e","\xE9","ela","elas","ele","eles","em","entre","essa","essas","esse","esses","esta","estas","este","estes","eu","isso","isto","la","las","lhe","lhes","lo","los","me","mesma","mesmas","mesmo","mesmos","meu","meus","mim","minha","minhas","muita","muitas","muito","muitos","na","nada","n\xE3o","nas","nenhum","nenhuma","nenhumas","nenhuns","ningu\xE9m","no","nos","n\xF3s","nossa","nossas","nosso","nossos","num","numa","numas","nuns","o","onde","os","ou","outra","outras","outrem","outro","outros","para","pela","pelas","pelo","por","pouca","poucas","pouco","poucos","quais","quaisquer","qual","qualquer","quando","quanta","quantas","quanto","quantos","que","quem","s\xE3o","se","seja","sem","seu","seus","si","sob","sobre","sua","suas","tanta","tantas","tanto","tantos","te","teu","teus","ti","toda","todas","todo","todos","tu","tua","tuas","tudo","um","uma","umas","uns","v\xE1ria","v\xE1rias","v\xE1rio","v\xE1rios","voc\xEA","voc\xEAs","vos","v\xF3s","vossa","vossas","vosso","vossos"," "," "," ","","0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"]),Ln=new Map([["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1e3]]);function wl(e){let o=0,t=e.split("");return t.forEach((r,n)=>{let a=Ln.get(r),s=Ln.get(t[n+1]);o+=a<s?-a:a}),o}function Ve(e){return!e||typeof e!="string"||e.trim()===""?"":e.includes(" ")?e.split(" ").map((o,t)=>o===""?o:El.has(o.toLowerCase())&&t!==0?o.toLowerCase():wl(o)>0?o.toUpperCase():o[0].toUpperCase()+o.substring(1).toLowerCase()).join(" "):e[0].toUpperCase()+e.substring(1).toLowerCase()}function ne(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Nn={id:"cap-letter",globais:e=>({convertFirstLetter(o){let t=e.adaptador.getInstance(o);if(!t)return;let r=e.adaptador.getSelectedText(t);if(!r||r.trim()===""){X(e.doc,"Selecione um texto para converter");return}e.adaptador.insertHtml(t,ne(Ve(r)))}})};function Pn(e){return e.nr_sei!==""?`${e.documento} (${e.nr_sei})`:e.documento}var _n=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Rn={id:"citacao",globais(e){let o=e.adaptador,t=e.win,r=i=>X(e.doc,i),n=()=>t.dadosProcessoPro?.listDocumentos??[];function a(i,c=9e3){if(t.checkProcessoSigiloso?.()){r("N\xE3o dispon\xEDvel para processos sigilosos"),o.getInstance(i);return}if(!(c<=0)){if(t.dadosProcessoPro?.listDocumentos!==void 0){o.getInstance(i),s(i);return}setTimeout(()=>a(i,c-100),500)}}function s(i){if(t.checkProcessoSigiloso?.())return;let c=o.getInstance(i);if(!c)return;let l=n().filter(C=>C.documento!==""),m=g("input",{type:"search",id:"filtroCitacao",placeholder:"Filtrar por tipo ou n\xFAmero SEI\u2026",autocomplete:"off"}),x=g("div",{id:"listaCitacao",class:"spro-checklist",role:"group","aria-label":"Documentos do processo"}),v=l.map(C=>{let D=fe({value:C.id_protocolo,name:"citacaoDocumento"},Pn(C));return D.setAttribute("data-busca",_n(Pn(C))),D});x.append(...v);let b=g("p",{class:"spro-dica",id:"resumoCitacao"}),p=()=>v.map(C=>C.querySelector("input")).filter(C=>typeof C.checked=="boolean"?C.checked:C.hasAttribute("checked")).map(C=>C.getAttribute("value")??""),f=()=>{let C=p().length;Ue(k,"filtroCitacao",`${C} ${C===1?"selecionado":"selecionados"}`);let D=_n(m.value.trim()),R=0;for(let j of v)D===""||(j.getAttribute("data-busca")??"").includes(D)?(j.removeAttribute("hidden"),R+=1):j.setAttribute("hidden","");b.textContent=l.length===0?"O processo ainda n\xE3o tem documentos para referenciar.":R===0?"Nenhum documento corresponde ao filtro.":""};m.addEventListener("input",f),x.addEventListener("change",f);let w=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let C=p();if(!C.length){r("Selecione ao menos um documento.");return}C.forEach((D,R)=>{let j=d(D,c);j&&R<C.length-2&&o.insertText(c,", "),j&&R===C.length-2&&o.insertText(c," e ")}),S.fechar()}},"Inserir"),k=re(Q("Documentos do processo",{para:"filtroCitacao",valor:"0 selecionados"},m),x,b,ce("Cada documento marcado entra no texto como refer\xEAncia, na ordem da lista, separados por v\xEDrgula e \u201Ce\u201D."),g("div",{class:"spro-dialogo-rodape"},w)),S=te(e.doc,{titulo:"Inserir refer\xEAncia de documento do processo",largura:600,conteudo:k});f(),m.focus({preventScroll:!0})}function d(i,c){let l=c??o.getInstance();if(!l)return!1;let m=n().find(w=>w.id_protocolo===i);if(!m?.documento)return!1;let x=t.textoParaHtmlPro??ne,v=m.nr_sei!==""?m.nr_sei:m.documento,b=t.getCitacaoDoc?.()??"SEI n\xBA ",p=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${x(m.id_protocolo)}" style="text-indent:0;">${x(v)}</a></span>`,f=m.nr_sei!==""||t.getConfigValue?.("citacaodoc")==="citacaodoc_4"?`${x(m.documento.trim())}&nbsp;(${b}${p})`:p;return t.htmlLinksProtocoloEditorPro&&(f=t.htmlLinksProtocoloEditorPro(f,l)),o.withEdit(l,()=>o.insertHtml(l,f)),!0}return{getCitacaoDocumento:a,getDialogCitacaoDocumento:s,insertCitacaoDocumento:d}}};var It="copyStylePro",Tt="cke_copyformatting_active",On=/^(?:#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}(?:\.\d+)?\s*(?:,\s*\d{1,3}(?:\.\d+)?\s*){2,3}\)|[a-z]{3,30})$/i,Cl="rgb(251, 251, 254)";function Al(e){let o=e.ownerDocument.defaultView?.getComputedStyle?.(e),t=Number.parseFloat(o?.fontSize??""),r=!!e.ownerDocument.documentElement.classList.contains("dark-mode"),n=!!e.closest("sub")||!!e.closest("sup");return{fontSize:Number.isNaN(t)||t===16&&n?!1:t,color:!o?.color||o.color==="rgb(0, 0, 0)"||o.color===Cl&&r?!1:o.color,backgroundColor:!o?.backgroundColor||o.backgroundColor==="rgba(0, 0, 0, 0)"?!1:o.backgroundColor,bold:!!e.closest("strong, b"),underline:!!e.closest("u"),italic:!!e.closest("em, i"),strike:!!e.closest("s, strike, del"),subscript:!!e.closest("sub"),superscript:!!e.closest("sup")}}var zn={id:"copy-style",globais(e){let o=e.adaptador,t=()=>e.win.sessionStorage,r=()=>{try{return JSON.parse(t().getItem(It)??"null")}catch{return null}},n=l=>o.getSelectedHtml(l).trim()!==""||o.getSelectedText(l).trim()!=="",a=l=>!!o.getBodyContainer(l)?.classList.contains(Tt),s=l=>{for(let m of e.doc.querySelectorAll(".getCopyStyleButtom"))l==="desabilitar"?m.classList.add("cke_button_disabled"):l==="habilitar"?m.classList.remove("cke_button_disabled"):(m.classList.toggle("cke_button_on",l),m.classList.toggle("cke_button_off",!l))};function d(){let l=o.getInstance();l&&o.getBodyContainer(l)?.classList.remove(Tt),t().removeItem(It),s(!1)}function i(l){let m=l??o.getInstance();if(!m)return;if(a(m)){d();return}let x=o.getSelectionElement(m);x&&(t().setItem(It,JSON.stringify(Al(x))),o.getBodyContainer(m)?.classList.add(Tt),s(!0))}function c(){let l=o.getInstance();if(!l)return;let m=n(l),x=a(l);s(m||x?"habilitar":"desabilitar");let v=r();if(!(v&&m&&x))return;o.withEdit(l,()=>{o.execCommand(l,"removeFormat");for(let[f,w]of[[v.bold,"bold"],[v.underline,"underline"],[v.italic,"italic"],[v.strike,"strike"],[v.subscript,"subscript"],[v.superscript,"superscript"]])f===!0&&o.execCommand(l,w);let p=[];if(typeof v.backgroundColor=="string"&&On.test(v.backgroundColor)&&p.push(`background-color: ${v.backgroundColor}`),typeof v.fontSize=="number"&&Number.isFinite(v.fontSize)&&v.fontSize>0&&v.fontSize<400&&p.push(`font-size: ${v.fontSize}px`),typeof v.color=="string"&&On.test(v.color)&&p.push(`color: ${v.color}`),p.length){let f=o.getSelectedHtml(l);f!==""&&o.insertHtml(l,`<span style="${p.join("; ")}">${f}</span>`)}}),!!e.win.event?.altKey||d()}return{setCopyStyle(l){let m=o.getInstance(l);m&&i(m)},actionCopyStyle:i,getCopyStyle:r,applyCopyStyle:c,removeCopyStyle:d,menuCopyStyle(l){l&&o.addContextMenu(l,m=>o.versao===5?[]:m?.closest("p")&&n(l)?[{label:"Copiar formata\xE7\xE3o",action:()=>i(l)}]:[])}}}};var qn=[["processo","N\xFAmero do processo","com link"],["processo_texto","N\xFAmero do processo","sem link"],["autuacao","Data de autua\xE7\xE3o do processo","formato DD/MM/AAAA"],["tipo","Tipo do processo"],["especificacao","Especifica\xE7\xE3o do processo"],["assuntos","Classifica\xE7\xE3o por assuntos do processo","separados por v\xEDrgula"],["assuntos_lista","Classifica\xE7\xE3o por assuntos do processo","em formato de lista"],["interessados","Interessados do processo","separados por v\xEDrgula"],["interessados_lista","Interessados do processo","em formato de lista"],["observacoes","Observa\xE7\xF5es do processo","separadas por v\xEDrgula"],["observacoes_lista","Observa\xE7\xF5es do processo","em formato de lista"],["observacao","Observa\xE7\xE3o da unidade atual"],["acesso","N\xEDvel de acesso do processo"],["acesso_texto","N\xEDvel de acesso do processo","sem \xEDcone"],["documentos","Lista de todos os documentos do processo","separados por v\xEDrgula"],["totaldocumentos","N\xFAmero de documentos do processo"],["documentos_lista","Lista de todos os documentos do processo","em formato de lista"],["hoje","Data de hoje","formato [dia] de [m\xEAs] de [ano]"],["ano","Ano corrente","4 d\xEDgitos [YYYY]"],["qrcode","QR Code do link para acesso ao processo (SEI interno)"]],$n=[["assunto1","Primeiro assunto do processo"],["assunto3","Terceiro assunto do processo"],["interessado1","Primeiro interessado do processo"],["interessado4","Quarto interessado do processo"],["observacao1","Primeira observa\xE7\xE3o do processo"],["observacao2","Segunda observa\xE7\xE3o do processo"],["documento1","Primeiro documento do processo"],["documento5","Quinto documento do processo"],["documento+1","Pr\xF3ximo documento do processo em rela\xE7\xE3o ao atual"],["documento+3","Terceiro documento do processo em rela\xE7\xE3o ao atual"],["documento-1","Primeiro documento do processo anterior ao atual"],["documento-6","Sexto documento do processo anterior ao atual"],["hoje+1","Amanh\xE3","formato [dia] de [m\xEAs] de [ano]"],["hoje-1","Ontem","formato [dia] de [m\xEAs] de [ano]"],["hoje+7","Data daqui a 7 dias","formato [dia] de [m\xEAs] de [ano]"],["hoje-5","Data de 5 dias atr\xE1s","formato [dia] de [m\xEAs] de [ano]"]],Ml=new Set([...qn,...$n].map(([e])=>e.replace(/[^a-zA-Z_]+/g,""))),Sl={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0"};function Il(e){return e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,(o,t,r,n)=>t?String.fromCodePoint(Number.parseInt(t,16)):r?String.fromCodePoint(Number(r)):n&&Sl[n.toLowerCase()]||o)}var Tl=/[\u0300-\u036f]/g,Dl=e=>e.normalize("NFD").replace(Tl,""),jn={id:"dados-processo",globais(e){let o=e.adaptador,t=e.win,r=c=>X(e.doc,c),n=()=>String(t.siglaUnidadeAtual??""),a=()=>{let c=t.dadosProcessoPro?.propProcesso?.txaTagsObservacoes??[];return c.find(l=>l.unidade===n())??c.find(l=>l.unidade==="")};function s(c,l=9e3){if(t.checkProcessoSigiloso?.()){o.getInstance(c),r("N\xE3o dispon\xEDvel para processos sigilosos");return}if(l<=0)return;let m=t.dadosProcessoPro;if(m?.propProcesso!==void 0&&m.listDocumentos!==void 0&&(t.arrayDadosEditor?.().length??0)>0){d(c);return}setTimeout(()=>{if(t.dadosProcessoPro?.propProcesso===void 0){let x=t.getDadosProcessoSession?.();x&&(t.dadosProcessoPro=x)}s(c,l-100)},500)}function d(c){if(c===void 0||t.checkProcessoSigiloso?.())return;let l=o.getInstance(c);if(!l)return;try{t.setParamEditor?.(c)}catch{}let m=t.arrayDadosEditor?.()??[],x=g("select",{id:"listDados"},...m.map(([T,N])=>g("option",{value:String(N??"")},Il(String(T??""))||"Selecione um dado\u2026"))),v=Q("Dado do processo",{para:"listDados",dica:"O valor escolhido entra no documento, no ponto do cursor."},x),p=o.findInBody(l,"p").map(T=>T.textContent??"").join(" "),f=t.getHashTagsPro?.(p).length??0,w=g("div",{id:"tabReplaceTag_result",class:"spro-nota"});w.append(g("label",{},`${f} ${f===1?"campo din\xE2mico detectado":"campos din\xE2micos detectados"} no documento.`));let k=g("button",{type:"button",class:"spro-botao",onclick:()=>t.replaceDadosEditor?.(k)},"Substituir campos din\xE2micos"),S=re(ce("Troca as #hashtags j\xE1 digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),g("div",{},k),w),C=g("input",{type:"text",id:"dinNome",placeholder:"ex.: gestor ou prazo_resposta",autocomplete:"off",spellcheck:"false"}),D=g("input",{type:"text",id:"dinValor",placeholder:"Texto que substitui o campo",autocomplete:"off"}),R=g("div",{id:"tabNewDynamicField_alert",class:"spro-nota",hidden:""}),j=g("div",{id:"tabNewDynamicField_result",class:"spro-lista-campos","data-vazio":"Nenhum campo personalizado nesta unidade ainda"}),q=T=>{R.replaceChildren(g("label",{},T)),R.removeAttribute("hidden")},O=(T,N)=>{let _=g("div",{class:"spro-linha-campo","data-tag":T,"data-valor":N});return _.append(g("b",{class:"spro-hash"},`#${T}`),g("span",{class:"spro-linha-valor"},N),g("div",{class:"spro-linha-acoes"},g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Editar","aria-label":`Editar #${T}`,onclick:()=>G(_)},he("lapis",15)),g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Remover","aria-label":`Remover #${T}`,onclick:()=>V(_)},he("lixeira",15)))),_};for(let T of a()?.tags??[])j.append(O(T.name,T.value));function B(){for(let F of[...x.querySelectorAll("option")])(F.textContent??"").trim().startsWith("Personalizado")&&F.remove();let T=[...j.querySelectorAll(".spro-linha-campo")].map(F=>({name:F.getAttribute("data-tag")??"",value:F.getAttribute("data-valor")??""})),N="";for(let{name:F,value:Z}of T){let oe=t.textoParaHtmlPro?t.textoParaHtmlPro(Z):Z;x.append(g("option",{value:oe},`Personalizado (${n()}) #${F}: ${Z}`)),N+=`#${F}: ${Z}
`}let _=t.dadosProcessoPro?.propProcesso;for(let F of _?.txaTagsObservacoes??[])F.unidade===n()&&(F.tags=T);let $=_?.txaObservacoes?.find(F=>F.unidade===n())?.observacao;t.updateDadosProcesso?.("txaObservacoes",$!=null?N+$:N)}function V(T){T.remove(),B(),q("Campo din\xE2mico exclu\xEDdo com sucesso.")}function G(T){C.value=T.getAttribute("data-tag")??"",D.value=T.getAttribute("data-valor")??"",D.focus()}function W(){R.setAttribute("hidden","");let T=Z=>t.removeAcentos?t.removeAcentos(Z):Dl(Z),N=C.value.trim(),_=N===""?"":T(N.split(":")[0]?.replace("#","")??"").replace(/ /g,"").toLowerCase().trim(),$=D.value.trim();if(_===""||$===""){q("Informe o nome e o valor do campo.");return}if(Ml.has(_)){q("Esse nome \xE9 reservado para uso interno (veja a aba Lista de campos). Escolha outro.");return}let F=[...j.querySelectorAll(".spro-linha-campo")].find(Z=>Z.getAttribute("data-tag")===_);F?F.replaceWith(O(_,$)):j.prepend(O(_,$)),C.value="",D.value="",B(),q("Campo din\xE2mico salvo com sucesso.")}let E=g("button",{type:"button",id:"buttonNewDynamicField",class:"spro-botao",onclick:W},"Salvar campo"),y=re(ce("Crie campos pr\xF3prios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observa\xE7\xF5es da unidade."),Q("Nome do campo",{para:"dinNome",dica:"Sem acentos nem espa\xE7os."},ft(C,"#")),Q("Valor do campo",{para:"dinValor"},D),g("div",{},E),R,Q("Campos salvos",{},j)),u=(T,N)=>Q(T,{},g("div",{class:"spro-lista-campos spro-referencia"},...N.map(([_,$,F])=>g("div",{class:"spro-linha-campo"},g("b",{class:"spro-hash"},`#${_}`),g("span",{class:"spro-linha-valor"},$,F?g("em",{},` (${F})`):null))))),h=re(u("Campos dispon\xEDveis",qn),u("Campos avan\xE7ados (posi\xE7\xE3o ou data relativa)",$n)),A=null,I=Ae("dados",[["inserir","Inserir dados"],["substituir","Substituir campos"],["personalizados","Personalizados"],["lista","Lista de campos"]],{inserir:v,substituir:S,personalizados:y,lista:h},T=>{A&&(T==="inserir"?A.removeAttribute("hidden"):A.setAttribute("hidden",""))}),M=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let T=x.value;if(!T){r("Escolha o dado a inserir.");return}i(T,l),L.fechar()}},"Inserir");A=g("div",{class:"spro-dialogo-rodape"},M);let L=te(e.doc,{titulo:"Dados do processo",largura:700,conteudo:g("div",{class:"spro-form"},I.barra,g("div",{},...I.paineis),A)});I.selecionar("inserir"),x.focus({preventScroll:!0})}function i(c,l){let m=l??o.getInstance();if(!m)return;let x=t.htmlLinksProtocoloEditorPro?t.htmlLinksProtocoloEditorPro(c,m):c;o.withEdit(m,()=>o.insertHtml(m,x))}return{getDadosEditor:s,getDialogDadosEditor:d,insertDadosEditor:i}}};var Ll=[["Afrikaans",["af-ZA"]],["Bahasa Indonesia",["id-ID"]],["Bahasa Melayu",["ms-MY"]],["Catal\xE0",["ca-ES"]],["\u010Ce\u0161tina",["cs-CZ"]],["Deutsch",["de-DE"]],["English",["en-AU","Australia"],["en-CA","Canada"],["en-IN","India"],["en-NZ","New Zealand"],["en-ZA","South Africa"],["en-GB","United Kingdom"],["en-US","United States"]],["Espa\xF1ol",["es-AR","Argentina"],["es-BO","Bolivia"],["es-CL","Chile"],["es-CO","Colombia"],["es-CR","Costa Rica"],["es-EC","Ecuador"],["es-SV","El Salvador"],["es-ES","Espa\xF1a"],["es-US","Estados Unidos"],["es-GT","Guatemala"],["es-HN","Honduras"],["es-MX","M\xE9xico"],["es-NI","Nicaragua"],["es-PA","Panam\xE1"],["es-PY","Paraguay"],["es-PE","Per\xFA"],["es-PR","Puerto Rico"],["es-DO","Rep\xFAblica Dominicana"],["es-UY","Uruguay"],["es-VE","Venezuela"]],["Euskara",["eu-ES"]],["Fran\xE7ais",["fr-FR"]],["Galego",["gl-ES"]],["Hrvatski",["hr_HR"]],["IsiZulu",["zu-ZA"]],["\xCDslenska",["is-IS"]],["Italiano",["it-IT","Italia"],["it-CH","Svizzera"]],["Magyar",["hu-HU"]],["Nederlands",["nl-NL"]],["Norsk bokm\xE5l",["nb-NO"]],["Polski",["pl-PL"]],["Portugu\xEAs",["pt-BR","Brasil"],["pt-PT","Portugal"]],["Rom\xE2n\u0103",["ro-RO"]],["Sloven\u010Dina",["sk-SK"]],["Suomi",["fi-FI"]],["Svenska",["sv-SE"]],["T\xFCrk\xE7e",["tr-TR"]],["\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",["bg-BG"]],["P\u0443\u0441\u0441\u043A\u0438\u0439",["ru-RU"]],["\u0421\u0440\u043F\u0441\u043A\u0438",["sr-RS"]],["\uD55C\uAD6D\uC5B4",["ko-KR"]],["\u4E2D\u6587",["cmn-Hans-CN","\u666E\u901A\u8BDD (\u4E2D\u56FD\u5927\u9646)"],["cmn-Hans-HK","\u666E\u901A\u8BDD (\u9999\u6E2F)"],["cmn-Hant-TW","\u4E2D\u6587 (\u53F0\u7063)"],["yue-Hant-HK","\u7CB5\u8A9E (\u9999\u6E2F)"]],["\u65E5\u672C\u8A9E",["ja-JP"]],["Lingua lat\u012Bna",["la"]]],Nl=[[" abre par\xEAnteses ","("],[" fecha par\xEAnteses ",")"],[" abre colchete ","["],[" fecha colchete ","]"],[" abre aspas ",'"'],[" fecha aspas ",'"'],[" espa\xE7o "," "],[" aspas ",'"'],[" travess\xE3o "," \u2013 "],[" tra\xE7o ","- "],[" ponto e v\xEDrgula ","; "],[" dois pontos ",": "],[" 2 pontos ",": "],[" ponto ",". "],[" v\xEDrgula ",", "]];function Bn(e){for(let[r,n]of Nl)e.includes(r)&&(e=e.replace(r,n));let o=Array.from(e.trim())[0];return(o===","||o===";"||o===":"||o==="-"||o==="."?"":" ")+e.trim()}var Pl=["nova linha","ponto final","novo par\xE1grafo"],Dt=class{constructor(o,t,r,n,a){this._langs=o;this.amb=r;this.A=n;this.editor=a;this.iniciarServico(),t!==void 0&&this.setDialectByCulture(t)}_currentCulture={val:"pt-BR",langVal:19};_recognizing=!1;_recognition=null;_start_timestamp=0;isUnlockedService(){return"webkitSpeechRecognition"in this.amb.win||"SpeechRecognition"in this.amb.win}iniciarServico(){if(!this.isUnlockedService())return;let o=this.amb.win,t=o.webkitSpeechRecognition??o.SpeechRecognition;if(!t)return;let r=new t;r.continuous=!0,r.interimResults=!1,r.onstart=()=>this.onStart(),r.onerror=()=>this.onError(),r.onend=()=>this.onEnd(),r.onresult=n=>this.onResult(n),r.onspeechstart=()=>{},r.onspeechend=()=>this.updateIcons(),this._recognition=r}updateIcons(){let{doc:o,base:t}=this.amb,r=this._recognizing,n=r?`url('${t}icons/editor/webspeech-enable.gif')`:`url('${t}icons/editor/webspeech.png')`;for(let a of o.querySelectorAll(".cke_button__ditado_icon"))a.style.setProperty("background",n);for(let a of o.querySelectorAll(".getDitadoButton"))a.classList.add(r?"cke_button_on":"cke_button_off"),a.classList.remove(r?"cke_button_off":"cke_button_on")}onStart(){this._recognizing=!0,this.updateIcons()}onError(){this.updateIcons()}onEnd(){this._recognizing=!1,this.updateIcons()}ed(){return this.editor??=this.A.getInstance(),this.editor}onResult(o){let t=this.ed();if(typeof o.results>"u"){this._recognizing=!1,this._recognition&&(this._recognition.onend=null,this._recognition.stop()),this.updateIcons();return}if(t)for(let r=o.resultIndex;r<o.results.length;++r){let n=o.results[r];n?.isFinal&&this.inserirTranscricao(t,` ${n[0]?.transcript??""} `)}}escrever(o,t){this.A.insertText(o,t)}comando(o,t){if(this.A.somenteLeitura(o)){this.A.recusarEscrita();return}this.A.execCommand(o,t)}inserirTranscricao(o,t){let r=Pl.filter(a=>t.includes(` ${a} `));if(r.length){let a=r[r.length-1],s=t.trim().split(a).filter(d=>d);if(!s.length){this.comando(o,"enter");return}s.forEach((d,i)=>{if(d.trim()==="")return;let c=i<s.length-1?".":"";this.escrever(o,Bn(d)+c),c!==""&&this.comando(o,"enter")});return}let n=t.trim().toLocaleLowerCase();n==="desfazer"?this.comando(o,"undo"):n==="refazer"?this.comando(o,"redo"):this.escrever(o,Bn(t))}toogleSpeech(){if(!this._recognition){this.amb.avisarIndisponivel();return}if(this._recognizing)this._recognition.stop();else{this._recognition.lang=this._currentCulture.val;try{this._recognition.start()}catch{}this._start_timestamp=Date.now()}}setDialectByCulture(o){for(let t=0;t<this._langs.length;t++){let r=this._langs[t];for(let n=1;n<r.length;n++){let a=r[n][0];if(a.toLowerCase()===o.toLowerCase())return this._currentCulture={val:a,langVal:t},this._currentCulture}}return this._currentCulture}setDialectByLanguage(o){let t=this._langs[o]?.[1]?.[0];t&&this.setDialectByCulture(t)}getLanguages(){return this._langs.map((o,t)=>[o[0],t])}getCultures(o=this._currentCulture.langVal){let t=this._langs[o];return t?t.slice(1).map(r=>[r[0]]):[]}nomeDaCultura(o,t){return this._langs[o]?.slice(1).find(a=>a[0]===t)?.[1]??""}},Hn={id:"ditado",globais(e){let o=e.adaptador,t=e.win,r={win:e.win,doc:e.doc,base:e.base,avisarIndisponivel(){let d="Seu navegador n\xE3o suporta reconhecimento de voz (webkitSpeechRecognition).";typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Ditado indispon\xEDvel","exclamation-triangle",d):X(e.doc,d)}};function n(d){if(!d)return null;let i=d;if(i.ckWebSpeech===void 0||i.ckWebSpeech===null){i.ckWebSpeech=new Dt(Ll,"pt-BR",r,o,d);try{o.addContextMenu(d,()=>o.versao===5?[]:e.checkOpcao("ditado")?[{label:"Ditado",action:()=>i.ckWebSpeech?.toogleSpeech()}]:[])}catch{}try{let c=o.getBodyContainer(d);c&&!c.__seiProDitadoKey&&(c.__seiProDitadoKey=!0,c.addEventListener("keydown",l=>{let m=l;m.ctrlKey&&m.shiftKey&&(m.code==="Space"||m.key===" "||m.keyCode===32)&&(m.preventDefault(),i.ckWebSpeech?.toogleSpeech())}))}catch{}}return i.ckWebSpeech??null}function a(d){let i=d._currentCulture,c=b=>{for(;b.firstChild;)b.removeChild(b.firstChild)},l=g("select",{id:"wslanguages"},...d.getLanguages().map(([b,p])=>g("option",{value:String(p),selected:p===i.langVal},b))),m=g("select",{id:"wscultures"}),x=(b,p)=>{c(m);for(let[f]of d.getCultures(b)){let w=d.nomeDaCultura(b,f);m.append(g("option",{value:f,selected:f===p},w?`${f} \u2013 ${w}`:f))}};x(i.langVal,i.val),l.addEventListener("change",()=>{let b=Number.parseInt(l.value,10);Number.isNaN(b)||x(b,d.getCultures(b)[0]?.[0]??"")});let v=te(e.doc,{titulo:"Configura\xE7\xF5es do Ditado",largura:460,conteudo:re(le("duas",Q("Idioma",{para:"wslanguages"},l),Q("Cultura",{para:"wscultures"},m)),ce("Atalho: ",g("strong",{},"Ctrl + Shift + Espa\xE7o")," liga/desliga o ditado."),ce("Comandos de voz: \u201Cnova linha\u201D, \u201Cnovo par\xE1grafo\u201D e \u201Cponto final\u201D quebram a linha; \u201Cv\xEDrgula\u201D, \u201Cponto\u201D, \u201Cdois pontos\u201D, \u201Cponto e v\xEDrgula\u201D, \u201Cabre/fecha par\xEAnteses\u201D e \u201Cabre/fecha aspas\u201D inserem a pontua\xE7\xE3o; \u201Cdesfazer\u201D e \u201Crefazer\u201D voltam e refazem."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",id:"dialogDitadoOk",class:"spro-botao primario",onclick:()=>{let b=m.value;b&&d.setDialectByCulture(b),v.fechar()}},"OK")))})}function s(){}return{instanceDitadoPro(d){n(d||o.getInstance())},getBoxDitado(d){let i=[...e.doc.querySelectorAll(".getDitadoButton")],c=i.some(m=>m.classList.contains("cke_button_off"));for(let m of i)m.classList.add(c?"cke_button_on":"cke_button_off"),m.classList.remove(c?"cke_button_off":"cke_button_on");let l=o.getInstance(d);l&&n(l)?.toogleSpeech()},getBoxCtrDitado(d){if(typeof t.setParamEditor=="function")try{t.setParamEditor(d)}catch{}let i=o.getInstance(d);if(!i)return;let c=n(i);c&&a(c)},getDialogDitado(){e.checkOpcao("revisaotexto")&&void 0},initDitadoPro:s}}};var Wn=40,_l=2,Qn=60,Lt=30,Rl=1e4;function bo(e){let o=String(e??"");try{o=o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{}return o.toLowerCase()}function Nt(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Ol=/[\s\u00a0([{"'\u201c\u2018\u00ab]/;function Fn(e,o=["#","@"]){let t=String(e??""),r=null;for(let n of o){let a=t.lastIndexOf(n);if(a<0||a>0&&!Ol.test(t.charAt(a-1)))continue;let s=t.slice(a+1);/[\r\n]/.test(s)||/^[\s\u00a0]/.test(s)||s.length>Wn||(!r||a>r.inicio)&&(r={marcador:n,consulta:s.replace(/\u00a0/g," "),inicio:a})}return r}function Un(e){return typeof e=="string"&&!/^[\s\u00a0]/.test(e)&&!/[\r\n]/.test(e)&&e.length<=Wn}var Gn=new WeakMap;function Vn(e,o={}){let t=Gn.get(e);if(t)return t;let r=zl(e,o);return Gn.set(e,r),r}function zl(e,o){let t=e.adaptador,r=e.doc,n=e.win,a=o.tempoLimiteUnidadesMs??Rl,s=()=>{try{return!!e.verifyOpcao("escrivainterativa")}catch{return!1}},d=M=>Ee(r,String(M??"")).map(L=>L.textContent??"").join("").replace(/\s+/g," ").trim();function i(){let M=[],L=(T,N,_)=>{if(!T||!N)return;let $=d(T);$&&M.push({rotulo:$,html:String(N),tipo:_,chave:bo($)})};try{if(typeof n.arrayDadosEditor=="function")for(let T of n.arrayDadosEditor()??[])T&&L(T[0],T[1],"dado")}catch(T){console.warn("[SEIPro] escrita interativa: dados do processo",T?.message)}try{let T=n.dadosProcessoPro?.listDocumentos??[],N=typeof n.getCitacaoDoc=="function"?n.getCitacaoDoc():"",_=typeof n.getConfigValue=="function"&&n.getConfigValue("citacaodoc")==="citacaodoc_4",$=F=>typeof n.textoParaHtmlPro=="function"?n.textoParaHtmlPro(String(F??"")):Nt(F);for(let F of T){if(!F?.documento)continue;let Z=(F.nr_sei??"")!=="",oe=Z?F.nr_sei:F.documento,ie=Z?`${F.documento} (${F.nr_sei})`:F.documento,J=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${$(F.id_protocolo)}" style="text-indent:0;">${$(oe)}</a></span>`,me=Z||_?`${$(String(F.documento).trim())}&nbsp;(${N}${J})`:J;L($(ie),me,"documento")}}catch(T){console.warn("[SEIPro] escrita interativa: documentos",T?.message)}return M}let c={marcador:"#",buscar(M){let L=bo(M),T=i(),N=L?T.filter(_=>_.chave.indexOf(L)!==-1):T;return L&&N.sort((_,$)=>(_.chave.indexOf(L)===0?0:1)-($.chave.indexOf(L)===0?0:1)),N.slice(0,Qn).map((_,$)=>({id:`#seipro${$}`,text:_.rotulo,seiPro:"campo",tipo:_.tipo,rotulo:_.rotulo,html:_.html}))}},l={},m=!1;function x(M){let L=bo(M),T=l[L];return T?Promise.resolve(T):new Promise(N=>{if(typeof n.getInteressadosProcesso!="function")return N([]);let _=!1,$=F=>{_||(_=!0,N(Array.isArray(F)?F:[]))};setTimeout(()=>$([]),a);try{n.getInteressadosProcesso(M,$)}catch{$([])}}).then(N=>(N.length&&(l[L]=N),N))}let b={"#":c,"@":{marcador:"@",buscar(M){if(M===""&&n.linkPesquisaInteressado===void 0&&!m&&typeof n.getInteressadosProcesso=="function"){m=!0;try{n.getInteressadosProcesso("",()=>{})}catch{}}if(!Un(M)||M.length<_l||M.indexOf("@")!==-1)return Promise.resolve([]);let L=bo(M);return x(M).then(T=>{let N=T.filter(_=>_?.id&&_.descricao).map(_=>{let $=String(_.descricao),F=$.indexOf(" - "),Z=F>0?$.slice(0,F):$,oe=F>0?$.slice(F+3):"",ie=bo(Z),J=ie===L?0:ie.indexOf(L)===0?1:ie.indexOf(L)!==-1?2:3;return{id:`@seipro${_.id}`,text:$,seiPro:"unidade",rank:J,idUnidade:String(_.id),sigla:Z,nome:oe,rotulo:$,html:`<span class="ancoraSei interessadoSeiPro" data-id="${Nt(_.id)}" style="text-indent:0px;">${Nt($)}</span>`}});return N.sort((_,$)=>(_.rank??0)-($.rank??0)||(_.sigla?.length??0)-($.sigla?.length??0)),N.slice(0,Lt)})}}};function p(M,L){let T=b[M];if(!T||!s()||!Un(L))return Promise.resolve([]);try{return Promise.resolve(T.buscar(L))}catch{return Promise.resolve([])}}function f(M){let L=r.createElement("span");L.className=`seipro-escrita-item seipro-escrita-${M.seiPro}`;let T=r.createElement("i");T.className=`fas ${M.seiPro==="unidade"?"fa-building":M.tipo==="documento"?"fa-file-alt":"fa-hashtag"}`,L.appendChild(T);let N=r.createElement("span");if(N.className="seipro-escrita-texto",M.seiPro==="unidade"){let _=r.createElement("b");_.textContent=M.sigla??"",N.appendChild(_),M.nome&&N.appendChild(r.createTextNode(` \u2014 ${M.nome}`))}else N.textContent=M.rotulo;return N.title=M.rotulo,L.appendChild(N),L}function w(){if(r.getElementById("seipro-escrita-css"))return;let M=r.createElement("style");M.id="seipro-escrita-css",M.textContent=[".seipro-escrita-item { display: flex !important; align-items: baseline; gap: 7px; max-width: 520px; width: 100%; text-align: left; cursor: pointer; }",".seipro-escrita-item i { width: 14px; flex: none; text-align: center; opacity: .6; font-size: 11px; }",'.seipro-escrita-item i.fas { font-family: "Font Awesome 5 Pro" !important; font-weight: 900 !important; font-style: normal !important; }',".seipro-escrita-texto { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }",".ck.ck-mentions .seipro-escrita-item { padding: 6px 10px; box-sizing: border-box; }",".seipro-escrita-lista { position: fixed; z-index: 99999; min-width: 260px; max-width: 540px; max-height: 300px; overflow-y: auto; margin: 0; padding: 4px 0; list-style: none; background: #fff; border: 1px solid #c4c4c4; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.18); font: 13px/1.4 Arial, sans-serif; color: #333; }",".seipro-escrita-lista li { padding: 5px 10px; }",".seipro-escrita-lista li.ativo { background: #3875d7; color: #fff; }",".seipro-escrita-lista li.vazio { color: #888; font-style: italic; cursor: default; }","html.dark-mode .seipro-escrita-lista { background: #3d3d3d; border-color: #555; color: #fbfbfe; }"].join(`
`),(r.head||r.documentElement).appendChild(M)}function k(M){let L=M;if(!L?.plugins?.has?.("MentionUI"))return!1;let T=L.plugins.get("MentionUI");if(T._seiProEscrita)return!0;if(!T._mentionsConfigurations||typeof T._setupTextWatcher!="function"||!T._mentionsView)return console.warn("[SEIPro] escrita interativa: MentionUI sem a API esperada"),!1;w();let N=$=>F=>F?.seiPro?f(F):typeof $=="function"?$(F):F.id,_=T._mentionsConfigurations.get("@");if(_){let $=_.feedCallback;_.feedCallback=F=>{let Z;try{Z=$?$(F):[]}catch{Z=[]}return Promise.resolve(Z).then(oe=>{let ie=Array.isArray(oe)?oe:[];return p("@",F).then(J=>ie.concat(J))})},_.itemRenderer=N(_.itemRenderer),_.dropdownLimit=Math.max(_.dropdownLimit||L.config?.get?.("mention.dropdownLimit")||10,Lt+10)}else T._mentionsConfigurations.set("@",{marker:"@",feedCallback:$=>p("@",$),itemRenderer:N(null),dropdownLimit:Lt});return T._mentionsConfigurations.set("#",{marker:"#",feedCallback:$=>p("#",$),itemRenderer:N(null),dropdownLimit:Qn}),T._setupTextWatcher([{marker:"@",minimumCharacters:0},{marker:"#",minimumCharacters:0}]),T._mentionsView.on("execute",($,F)=>{let Z=F?.item;if(!Z?.seiPro)return;$.stop();let oe=L.model,ie=oe.markers.get("mention");if(!ie)return;let J=oe.createRange(oe.createPositionAt(ie.getStart()),oe.createPositionAt(oe.document.selection.focus));T._hideUIAndRemoveMarker();let me=typeof n.htmlLinksProtocoloEditorPro=="function"?n.htmlLinksProtocoloEditorPro(Z.html,L):Z.html;try{oe.change(ue=>{let ae=L.data.toModel(L.data.processor.toView(me),"$block"),P=oe.insertContent(ae,J),z=oe.insertContent(ue.createText(" "),P.end);ue.setSelection(z.end)})}catch(ue){console.warn("[SEIPro] escrita interativa: falha ao inserir",ue?.message)}L.editing.view.focus()},{priority:"highest"}),T._seiProEscrita=!0,!0}let S={lista:null,itens:[],indice:0,gatilho:null,editor:null,seq:0,scrollJanelaLigado:!1},C=()=>e.win.CKEDITOR;function D(M){let T=M.getSelection()?.getRanges()[0];if(!T?.collapsed)return null;T=T.clone();let N=T.startPath(),_=N.block||N.blockLimit;return _?(T.setStartAt(_,C().POSITION_AFTER_START),T.cloneContents().$.textContent):null}function R(){S.lista&&(S.lista.remove(),S.lista=null),S.itens=[],S.indice=0,S.gatilho=null,S.seq++}function j(M){try{let L=M.window.$,T=L.getSelection();if(!T?.rangeCount)return null;let N=T.getRangeAt(0).cloneRange(),_=N.getClientRects(),$=_.length?_[_.length-1]:null;(!$||!$.width&&!$.height)&&N.startContainer.nodeType===3&&N.startOffset>0&&(N.setStart(N.startContainer,N.startOffset-1),_=N.getClientRects(),$=_.length?_[_.length-1]:null),$||($=N.startContainer.nodeType===1?N.startContainer.getBoundingClientRect():N.startContainer.parentNode.getBoundingClientRect());let F=L.frameElement?L.frameElement.getBoundingClientRect():{left:0,top:0};return{left:F.left+$.right,top:F.top+$.top,bottom:F.top+$.bottom}}catch{return null}}function q(M){if(!S.lista||!S.itens.length)return;let L=S.itens.length;S.indice=(M+L)%L;let T=S.lista.querySelectorAll("li[data-i]");Array.prototype.forEach.call(T,_=>_.classList.toggle("ativo",Number(_.getAttribute("data-i"))===S.indice));let N=T[S.indice];N?.scrollIntoView&&N.scrollIntoView({block:"nearest"})}let O=M=>M.target?.closest?.("li[data-i]")??null;function B(M,L){if(w(),!S.lista){let J=r.createElement("ul");J.className="seipro-escrita-lista",J.addEventListener("mousedown",me=>{me.preventDefault();let ue=O(me);ue&&G(Number(ue.getAttribute("data-i")))}),J.addEventListener("mouseover",me=>{let ue=O(me);ue&&q(Number(ue.getAttribute("data-i")))}),r.body.appendChild(J),S.lista=J}let T=S.lista;for(;T.firstChild;)T.removeChild(T.firstChild);if(S.itens=L,S.indice=0,!L.length){let J=r.createElement("li");J.className="vazio",J.textContent="Nenhum resultado encontrado",T.appendChild(J)}L.forEach((J,me)=>{let ue=r.createElement("li");ue.setAttribute("data-i",String(me)),ue.appendChild(f(J)),T.appendChild(ue)}),q(0);let N=j(M);if(!N){R();return}let _=T.offsetHeight||0,$=T.offsetWidth||0,F=e.win.innerHeight||Number.POSITIVE_INFINITY,Z=e.win.innerWidth||Number.POSITIVE_INFINITY,oe=N.bottom+4+_>F&&N.top-4-_>0?N.top-4-_:N.bottom+4,ie=Math.max(4,Math.min(N.left,Z-$-8));T.style.top=`${oe}px`,T.style.left=`${ie}px`}function V(M,L){let T=M.window.$,N=T.getSelection();if(!N?.rangeCount)return!1;let _=N.getRangeAt(0),$=_.startContainer,F=_.startOffset;if($.nodeType!==3){let ae=$,P=F>0?ae.childNodes[F-1]??null:null;for(;P&&P.nodeType!==3&&P.lastChild;)P=P.lastChild;if(P?.nodeType!==3)return!1;$=P,F=$.data.length}let Z=$.parentNode;for(;Z&&Z.nodeType===1&&!/^(P|DIV|LI|TD|TH|H[1-6]|BODY|BLOCKQUOTE)$/.test(Z.nodeName);)Z=Z.parentNode;let oe=T.document.createTreeWalker(Z||T.document.body,4,null);oe.currentNode=$;let ie=L;for(;ie>F;){ie-=F;let ae=oe.previousNode();if(!ae)return!1;$=ae,F=ae.data.length}let J=T.document.createRange();J.setStart($,F-ie),J.setEnd(_.endContainer,_.endOffset);let me=M.createRange(),ue=C().dom.node;return me.setStart(new ue(J.startContainer),J.startOffset),me.setEnd(new ue(J.endContainer),J.endOffset),me.select(),!0}function G(M){let L=S.itens[M],T=S.gatilho,N=S.editor;R(),!(!L||!T||!N)&&t.withEdit(N,()=>{V(N,1+T.consulta.length)&&t.insertHtml(N,`${L.html}&nbsp;`)})}function W(M){if(!(!M||M._seiProEscrita)){M._seiProEscrita=!0,M.on("blur",()=>R()),M.on("destroy",()=>R());try{M.window.$.addEventListener("scroll",R,!0)}catch{}S.scrollJanelaLigado||(S.scrollJanelaLigado=!0,e.win.addEventListener("scroll",()=>{S.lista&&R()},!0))}}function E(M,L){let T=M;return!S.lista||S.editor!==T?!1:L===40?(q(S.indice+1),!0):L===38?(q(S.indice-1),!0):L===27?(R(),!0):L===13||L===9?S.itens.length?(G(S.indice),!0):(R(),!1):!1}let y=M=>{try{return!!M.readOnly}catch{return!1}};function u(M){let L=M;if(!L||!s()||y(L)){R();return}W(L);let T;try{T=D(L)}catch{T=null}let N=T?Fn(T):null;if(!N){R();return}if(S.gatilho&&S.editor===L&&S.gatilho.marcador===N.marcador&&S.gatilho.consulta===N.consulta&&S.gatilho.inicio===N.inicio)return;let _=++S.seq;p(N.marcador,N.consulta).then($=>{if(_===S.seq){if(!$.length&&(N.marcador==="@"||!N.consulta)){R();return}S.gatilho=N,S.editor=L,B(L,$),S.seq=_}})}let h={detectarGatilho:Fn,buscar:p,provedores:b,instalarCK5:k,ck4Tecla:E,ck4AoDigitar:u,ck4Fechar:R},A=!1;return{api:h,iniciar:()=>{A||(A=!0,t.waitReady(3e4).then(()=>{if(t.versao!==5)return;let M=t.getInstance();k(M)||console.warn("[SEIPro] escrita interativa: CK5 sem plugin Mention")}).catch(()=>{}))}}}var Yn={id:"escrita-interativa",globais:e=>({SeiProEscritaInterativa:Vn(e).api}),iniciar:e=>Vn(e).iniciar()};var Pt="spro_editor_folha",Kn="seipro-folha-editor",_o="data-spro-folha-editor";function ql(e){return`html:root, html:root body, html:root body.cke_editable.cke_editable.cke_editable, html:root body[contenteditable] { background-color: ${e} !important; background-image: none !important; }
`}function $l(e){let o=`html[${_o}]`,t=`[${_o}]`,r=e?"#141619":"#f3f4f7",n=e?"#2a2d33":"#e3e6ee",a=e?"#202123":"#ffffff",s="rgba(20, 25, 50, .13)",d=`14px 0 24px -14px ${s}, -14px 0 24px -14px ${s}`,i=`0 14px 24px -14px ${s}`,c=`${o} .cke_contents[data-spro-folha]`;return`${o} #divEditores, ${o} .cke_inner, ${o} .cke { background-color: ${r} !important; }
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
`}function Zn(e,o){if(!e.head||(e.querySelector(`style[data-style="${Kn}"]`)?.remove(),!o))return;let t=e.createElement("style");t.setAttribute("data-style",Kn),t.textContent=o,e.head.append(t)}function Jn(e,o,t="#ffffff"){if(!e?.style)return;let r=e.getAttribute("data-spro-folha-bg");if(o)r===null&&e.setAttribute("data-spro-folha-bg",`${e.style.getPropertyValue("background-color")}|${e.style.getPropertyPriority("background-color")}`),e.style.setProperty("background-color",t,"important");else if(r!==null){let[n,a]=r.split("|");e.removeAttribute("data-spro-folha-bg"),e.style.removeProperty("background-color"),n&&e.style.setProperty("background-color",n,a||"")}}var Xn={id:"folha-papel",globais(e){let o=e.doc,t=()=>!!e.win.localStorage?.getItem(Pt),r=()=>!!e.win.localStorage?.getItem("darkModePro")||o.documentElement.getAttribute("data-spro-tema")==="escuro",n=!1;function a(i){for(let c of o.querySelectorAll("iframe.cke_wysiwyg_frame")){let l=c.contentDocument;if(!l?.head)continue;let m=r()?"#202123":"#ffffff";Zn(l,i?ql(m):null),Jn(l.documentElement,i,m),Jn(l.body,i,m)}}function s(i){let c=[...o.querySelectorAll(".cke_contents")];c.forEach((l,m)=>{if(!i){l.removeAttribute("data-spro-folha");return}let x=[m===0?"primeira":"",m===c.length-1?"ultima":""].filter(Boolean);l.setAttribute("data-spro-folha",x.join(" ")||"meio")})}function d(i){Zn(o,i?$l(r()):null),a(i),s(i),i?o.documentElement.setAttribute(_o,""):o.documentElement.removeAttribute(_o);for(let c of o.querySelectorAll(".getPaperViewButtom"))c.classList.toggle("cke_button_on",i),c.classList.toggle("cke_button_off",!i),c.setAttribute("aria-pressed",i?"true":"false")}return{aplicarFolhaEditorPro:d,getPaperViewButtom(i){let c=!t();c?e.win.localStorage.setItem(Pt,"1"):e.win.localStorage.removeItem(Pt),d(c)},initFolhaEditorPro(){let i=e.win.CKEDITOR;if(typeof i?.on=="function"&&!n){n=!0;let c=l=>l.on("contentDom",()=>t()&&a(!0));for(let l of Object.values(i.instances??{}))c(l);i.on("instanceReady",l=>c(l.editor))}d(t())}}}};function jl(e){if(!e)return 16;let o=Number.parseFloat(e.ownerDocument.defaultView?.getComputedStyle?.(e)?.fontSize??"");return Number.isNaN(o)?16:o}var ea={id:"font-size",globais:e=>({changeFontSize(o,t){let r=e.adaptador.getInstance(o);if(!r)return;let n=e.adaptador.getSelectedHtml(r);if(!n||n.trim()===""){X(e.doc,"Selecione um texto para alterar o tamanho da fonte");return}let a=jl(e.adaptador.getSelectionElement(r)),s=t==="up"?a+2:a-2;s>7&&s<70&&e.adaptador.withEdit(r,()=>{e.adaptador.versao===4?e.adaptador.applyStyle(r,{element:"span",attributes:{style:`font-size: ${s}px`}}):e.adaptador.insertHtml(r,`<span style="font-size: ${s}px">${n}</span>`)})}})};var Ro=/^(p|span|a|div|section|font|strong|b|em|i|u|s|strike|sub|sup|br|hr|img|style|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|ul|ol|li|dl|dt|dd|blockquote|pre|code|h1|h2|h3|h4|h5|h6)$/,Bl=[{name:Ro,attributes:!0},{name:Ro,classes:!0},{name:Ro,styles:!0}],ho=e=>e.split("").join("[\\t\\n\\r]*"),_t=new RegExp(`^[\\s\\x00-\\x20]*(${ho("javascript")}|${ho("vbscript")}|${ho("livescript")}|${ho("data")}[\\t\\n\\r\\s]*:[\\t\\n\\r\\s]*${ho("text/html")})`,"i"),Hl=[{name:/[\s\S]+/,attributes:[{key:/^on/i,value:!0}]},{name:/[\s\S]+/,attributes:[{key:/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,value:_t}]}];function eo(e,o){console.log("%c[SEIPro/GHS]","color:#3f51b5;font-weight:bold;",e,o===void 0?"":o)}function vo(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}var Ql=e=>!!(e?.model&&e.editing&&e.conversion),Fl=e=>vo(e,"EstiloEditing")?.estilos??{},oa=(e,o)=>Object.hasOwn(e,o);function na(e,o){let t=vo(e,"GeneralHtmlSupport");if(typeof t?.getGhsAttributeNameForElement=="function")try{return t.getGhsAttributeNameForElement(o)}catch{}return`html${o.charAt(0).toUpperCase()}${o.slice(1)}Attributes`}function Ul(e,o){let t=e?.getAttribute?.(o)?.classes;return t?Array.isArray(t)?[...t]:Object.keys(t):[]}function Gl(e,o,t){if(!o?.is?.("element"))return;let r=t.mapper.toViewElement(o);if(!r)return;let n=Fl(e),a=o.getAttribute("estilo"),s=Ul(o,na(e,"p")),d=t.writer,i=[];try{i=Array.from(r.getClassNames())}catch{}for(let c of i)c!==a&&oa(n,c)&&d.removeClass(c,r);for(let c of s)oa(n,c)||d.addClass(c,r);a&&d.addClass(a,r)}function Vl(e){if(e.__seiProGhsConversor)return;e.__seiProGhsConversor=!0;let o=["attribute:estilo:paragraph",`attribute:${na(e,"p")}:paragraph`];e.conversion.for("downcast").add(t=>{for(let r of o)t.on(r,(n,a,s)=>{try{Gl(e,a.item,s)}catch{}},{priority:"lowest"})})}function Wl(e){try{return Array.from(e.model.markers).some(o=>/coment/i.test(o.name))}catch{return!1}}function aa(e){try{return e.model.document.selection.getFirstPosition()?.root?.rootName??null}catch{return null}}function Yl(e,o){try{let t=o?e.ui.getEditableElement(o):null;return!!t&&!t.classList.contains("ck-read-only")&&!t.classList.contains("infra-editor__readonly")}catch{return!1}}function Kl(e){try{return e.model.document.getRootNames().find(t=>{let r=e.ui.getEditableElement(t);return!!r&&(r.classList.contains("infra-editor__secao-principal")||r.getAttribute("aria-label")==="Corpo do Texto")})??null}catch{return null}}function Zl(e,o){try{let t=Yl(e,o)?o:Kl(e);if(!t||aa(e)===t)return;let r=e.model.document.getRoot(t);r&&e.model.change(n=>n.setSelection(n.createPositionAt(r,0)))}catch{}}function ta(e,o){let t=vo(o,"Salvar"),r=t?!!t.isDirty:!1;try{e()}finally{if(t&&!r)try{t.resetDirty()}catch{}}}function Jl(e){try{return e.model.document.history.getOperations().some(o=>o.batch?.isUndoable)}catch{return!0}}function Xl(e,o){let t=e.getFullData({seiProInterno:!0}),r=o.INFRA_EDITOR_CONFIG?.initialData;return!r||typeof r!="object"||Jl(e)?t:Object.fromEntries(Object.keys(t).map(n=>[n,typeof r[n]=="string"?r[n]:t[n]]))}function ec(e,o,t){try{let r=t??e.adaptador.getSelectionParagraph(o);if(!r)return null;if(typeof r.is=="function"&&r.is("element"))return r;let n=r.jquery?r.get(0):r;if(n?.nodeType!==1)return null;let a=o.editing.view.domConverter.mapDomToView(n);return a?o.editing.mapper.toModelElement(a):null}catch{return null}}function oc(e,o){try{return e.editing.mapper.toViewElement(o)?.name??null}catch{return null}}function ra(e){let o=a=>a??e.adaptador.getInstance();function t(a){let s=o(a);if(!Ql(s))return!1;if(s.__seiProGhsLiberado)return!0;let d=vo(s,"DataFilter");if(!d)return eo("DataFilter (GHS) ausente neste editor; nada a liberar"),!1;try{d.allowElement({name:Ro,attributes:!0,classes:!0,styles:!0});for(let i of Bl)d.allowAttributes(i);if(typeof d.disallowAttributes=="function")for(let i of Hl)d.disallowAttributes(i)}catch(i){return eo("falha ao liberar o GHS",i),!1}return s.__seiProGhsLiberado=!0,Vl(s),!0}function r(a){let s=o(a);if(!t(s)||typeof s.getFullData!="function")return!1;let d=!0,i=aa(s);return ta(()=>{try{s.data.set(Xl(s,e.win)),Zl(s,i)}catch(c){eo("falha ao reprocessar o conteudo",c),d=!1}},s),d}function n(a,s,d){let i=o(a);if(!t(i))return!1;let c=vo(i,"GeneralHtmlSupport"),l=ec(e,i,s),m=l?oc(i,l):null;if(!c||!l||!m)return!1;try{return d(c,m,l),!0}catch(x){return eo("falha ao aplicar no model",x),!1}}return{liberar:t,aplicarRegras:r,semSujar:(a,s)=>ta(a,o(s)),estaLiberado:a=>!!o(a)?.__seiProGhsLiberado,addClasse:(a,s,d)=>n(d,a,(i,c,l)=>i.addModelHtmlClass(c,s,l)),removeClasse:(a,s,d)=>n(d,a,(i,c,l)=>i.removeModelHtmlClass(c,s,l)),setEstilos:(a,s,d)=>n(d,a,(i,c,l)=>i.setModelHtmlStyles(c,s,l)),setAtributos:(a,s,d)=>n(d,a,(i,c,l)=>i.setModelHtmlAttributes(c,s,l))}}var ia={id:"ghs-unlock",globais:e=>({SeiProGhs:ra(e)}),iniciar(e){if(e.adaptador.versao!==5)return;let o=ra(e),t=e.adaptador.getInstance();if(!(!t||!o.liberar(t))){if(e.win.SEIPRO_GHS_AUTO===!1||Wl(t)){eo("regras liberadas (ativacao no pr\xF3ximo data.set)");return}o.aplicarRegras(t)&&eo("classes, estilos e atributos liberados no editor")}}};function sa(e,o=0,t=1.8){let r=e.map(([n,a])=>{let s=n==="circle"||n==="rect"||n==="path"&&/z/i.test(String(a.d??"")),d=o>0&&s&&!a.fill?` fill="#000" fill-opacity="${o}"`:"",i=Object.entries(a).map(([c,l])=>c==="fill"&&l==="currentColor"?'fill="#000"':c==="stroke"&&l==="none"?'stroke="none"':`${c}="${l}"`).join(" ");return`<${n} ${i}${d}/>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`}var la=e=>`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`;var We=24,tc=20;function ca(e){let o=e.prefixo?`${e.prefixo} `:"",t=d=>la(sa(d,e.preenchido??0,e.traco)),r=(We-tc)/-2,n=`width: ${We}px !important;
  height: ${We}px !important;
  margin: ${r}px !important;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: ${We}px ${We}px;
  mask-size: ${We}px ${We}px;`,a=`${o}.ck.ck-toolbar button.cke_buttonPro > i`,s=[`${a} {
  display: inline-block !important;
  ${n}
  font-size: 0 !important;
  line-height: 0;
  background-color: ${e.cor};
}`,`${a}::before {
  content: "" !important;
}`,`${o}.ck.ck-toolbar button.cke_buttonPro:is(.ck-on, .cke_button_on, [aria-pressed="true"]) > i {
  background-color: ${e.corLigado};
}`];for(let[d,i]of Object.entries(rc)){let c=t(i);s.push(`${o}.ck.ck-toolbar button.cke_buttonPro.${d} > i {
  -webkit-mask-image: ${c};
  mask-image: ${c};
}`)}if(e.nativos)for(let d of nc){let i=t(d.formas),c=d.seletor.split(",").map(l=>`${o}.ck.ck-toolbar ${l.trim()} > svg.ck-icon:not(.ck-dropdown__arrow)`);s.push(`${c.join(`,
`)} {
  ${n}
  background-color: currentColor;
  -webkit-mask-image: ${i};
  mask-image: ${i};
}`),s.push(`${c.map(l=>`${l} > *`).join(`,
`)} {
  display: none;
}`)}return s.join(`
`)}var rc={getCopyStyleButtom:[["rect",{x:"4",y:"4",width:"14",height:"5.5",rx:"1.5"}],["path",{d:"M18 6.8h1.5a1 1 0 0 1 1 1V11a1.5 1.5 0 0 1-1.5 1.5H11v3"}],["rect",{x:"9.5",y:"15.5",width:"3",height:"5",rx:"1"}]],getAlignButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignLeftButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignCenterButtom:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],getAlignRightButtom:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],getAlignJustifyButtom:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]],getCapLetterButtom:[["path",{d:"M3.5 16 7.2 6.5 10.9 16M4.7 13.2h5"}],["path",{d:"M3.5 19h7.4"}],["circle",{cx:"17",cy:"13.5",r:"2.8"}],["path",{d:"M19.8 10.7v5.6"}]],getFontSizeUpButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 14V6.5M14.5 9.5 17.5 6.5l3 3"}]],getFontSizeDownButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 6.5V14M14.5 11l3 3 3-3"}]],getQuickTableButtom:[["rect",{x:"3.5",y:"4.5",width:"12.5",height:"12.5",rx:"2"}],["path",{d:"M3.5 10.5h12.5M9.75 4.5v12.5"}],["path",{d:"M18.5 14.5v6M15.5 17.5h6"}]],getTablestylesButtom:[["path",{d:"M4 6.5A2 2 0 0 1 6 4.5h10a2 2 0 0 1 2 2V11H4z",fill:"#000","fill-opacity":"0.22"}],["path",{d:"M4 11v6.5a2 2 0 0 0 2 2h4.5M10.5 11v8.5M4 15h6.5"}],["path",{d:"m14.5 19.5 5.5-5.5-2-2-5.5 5.5-.5 2.5z"}]],getBatchImgQualityButtom:[["rect",{x:"3.5",y:"5",width:"13.5",height:"11",rx:"2"}],["circle",{cx:"7.5",cy:"9",r:"1",fill:"#000",stroke:"none"}],["path",{d:"m4.5 14.5 3.5-3.2 2.5 2.2 2-1.8 3.5 2.8"}],["path",{d:"M19.5 13v7M17 17.5l2.5 2.5 2.5-2.5"}]],getInsertCheckboxButtom:[["rect",{x:"4.5",y:"4.5",width:"15",height:"15",rx:"2.5"}],["path",{d:"m8.5 12.2 2.4 2.4 4.8-5.2"}]],pageImageBackgroundButtom:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14.5h10V20H7z"}]],getMinutaWatermarkButton:[["path",{d:"M12 3.2C12 3.2 5.8 10.1 5.8 14.5a6.2 6.2 0 0 0 12.4 0C18.2 10.1 12 3.2 12 3.2z"}],["path",{d:"M9.4 14.8a2.7 2.7 0 0 0 2.6 2.6"}]],getPlataformAIButtom:[["path",{d:"M12 3.5 13.8 9.2 19.5 11 13.8 12.8 12 18.5 10.2 12.8 4.5 11 10.2 9.2z"}],["path",{d:"M18.5 4.5v2.5M17.25 5.75h2.5"}]],importDocButtom:[["path",{d:"M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"}],["path",{d:"M14 4v5h5"}],["path",{d:"M12 16v-5m-2.5 2.5L12 11l2.5 2.5"}]],getLinkLegisButtom:[["path",{d:"M12 4v16M6 20h12M5 8h14"}],["path",{d:"m7 8-2.5 5.5a2.8 2.8 0 0 0 5 0zM17 8l-2.5 5.5a2.8 2.8 0 0 0 5 0z"}]],getCitacaoDocumentoButtom:[["path",{d:"M6 4h7.5L18 8.5V19a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5.5A1.5 1.5 0 0 1 6 4z"}],["path",{d:"M13.5 4v4.5H18"}],["path",{d:"M8 14.5h5.5M11.5 12l2.5 2.5-2.5 2.5"}]],getNotaRodapeButtom:[["path",{d:"M5 5.5h14M5 9.5h10M4 14h16"}],["path",{d:"M5.5 19.5v-3.5l-1 .8"}],["path",{d:"M9 18h10"}]],getRefInternaButtom:[["path",{d:"M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"}],["path",{d:"M9.5 9.5h5"}]],getSumarioButtom:[["circle",{cx:"5",cy:"6.5",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 6.5h11"}],["circle",{cx:"7.5",cy:"11.5",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 11.5h8.5"}],["circle",{cx:"7.5",cy:"16",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 16h8.5"}],["circle",{cx:"5",cy:"20",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 20h7"}]],getDadosProcessoButtom:[["path",{d:"M3.5 7.5A1.5 1.5 0 0 1 5 6h4.2l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z"}],["path",{d:"M7.5 12.5h9M7.5 15.8h6"}]],getTinyUrlButtom:[["path",{d:"M9.5 14.5 14.5 9.5"}],["path",{d:"M10.5 7.5 12.6 5.4a3.3 3.3 0 1 1 4.7 4.7L15.2 12.2"}],["path",{d:"m13.5 16.5-2.1 2.1a3.3 3.3 0 1 1-4.7-4.7l2.1-2.1"}]],getQrCodeButtom:[["rect",{x:"4.5",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"14",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"4.5",y:"14",width:"5.5",height:"5.5",rx:"1"}],["path",{d:"M14 14h2v2h-2zM18 14h1.5M14 18.5h5.5M18 16.5v2"}]],getPageBreakButtom:[["path",{d:"M6 8.5V4.5h12v4M6 15.5v4h12v-4"}],["path",{d:"M3.5 12h3.5M10.25 12h3.5M17 12h3.5"}]],getSessionBreakButtom:[["path",{d:"M6 7.5V4.5h12v3M6 16.5v3h12v-3"}],["path",{d:"M4 10.7h16M4 13.3h16"}]],getLatexButtom:[["path",{d:"M17.5 6H7l5.5 6L7 18h10.5"}]],getProcessoPublicoButton:[["circle",{cx:"12",cy:"12",r:"8"}],["path",{d:"M4.5 9.5h15M4.5 14.5h15M12 4a11 11 0 0 1 0 16M12 4a11 11 0 0 0 0 16"}]],getLinkSeiLoteButtom:[["path",{d:"m14.5 4.5 5 5-9.5 9.5H5v-5z"}],["path",{d:"m12 7 5 5"}],["path",{d:"M5 4.5v3M3.5 6h3"}]],getMarkSigiloButton:[["rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2"}],["path",{d:"M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"}],["circle",{cx:"12",cy:"15.2",r:"1",fill:"#000",stroke:"none"}]],getBoxSigiloButton:[["path",{d:"M12 3.5 5 6.5v5.5c0 4.5 3 7.5 7 8.8 4-1.3 7-4.3 7-8.8V6.5z"}],["path",{d:"m9.5 12.2 1.8 1.8 3.5-3.8"}]],getReviewButton:[["path",{d:"M11 4.5H6.5A1.5 1.5 0 0 0 5 6v12.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"}],["path",{d:"M17.5 4.5a2 2 0 0 1 2.8 2.8l-7.5 7.5-3.3.8.8-3.3z"}]],getCtrReviewButton:[["path",{d:"M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5 19.5z"}],["path",{d:"m9 10.5 2 2 4-4"}]],getDitadoButton:[["rect",{x:"9",y:"4",width:"6",height:"10",rx:"3"}],["path",{d:"M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6"}]],getCtrDitadoButton:[["path",{d:"M4.5 7.5h15M4.5 12h15M4.5 16.5h15"}],["circle",{cx:"9",cy:"7.5",r:"2",fill:"#000"}],["circle",{cx:"15",cy:"12",r:"2",fill:"#000"}],["circle",{cx:"10.5",cy:"16.5",r:"2",fill:"#000"}]],getLegisButtom:[["path",{d:"M5 6.5h14M9 6.5V19M15 6.5V17a2 2 0 0 0 2 2h1"}]],helpLegisButtom:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M9.8 9.2a2.4 2.4 0 0 1 4.4 1.2c0 1.4-2.2 1.8-2.2 3.1"}],["circle",{cx:"12",cy:"16.7",r:"0.9",fill:"#000",stroke:"none"}]],getNewStyleButton:[["path",{d:"M12 4a8 8 0 1 0 0 16h1.2a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.4A2.5 2.5 0 0 0 20 10.8 7.5 7.5 0 0 0 12 4z"}],["circle",{cx:"8.5",cy:"10",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"11.5",cy:"7.8",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"15",cy:"9.5",r:"1",fill:"#000",stroke:"none"}]],getPaperViewButtom:[["rect",{x:"4.5",y:"3.5",width:"12",height:"15",rx:"1.5"}],["path",{d:"M7.5 8h6M7.5 11h6M7.5 14h3.5"}],["path",{d:"M19.5 6.5v12a2 2 0 0 1-2 2h-10"}]]},nc=[{seletor:'button[data-cke-tooltip-text*="Cor da fonte" i], button[data-cke-tooltip-text*="Cor do texto" i], button[data-cke-tooltip-text*="Cor de fonte" i], button[aria-label*="Cor da fonte" i], button[aria-label*="Cor do texto" i], button[data-cke-tooltip-text*="Font Color" i]',formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2","stroke-width":"2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Cor de fundo" i], button[data-cke-tooltip-text*="Cor do fundo" i], button[data-cke-tooltip-text*="plano de fundo" i], button[data-cke-tooltip-text*="Realce" i], button[aria-label*="Cor de fundo" i], button[aria-label*="plano de fundo" i], button[data-cke-tooltip-text*="Font Background" i]',formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Salvar" i], button[aria-label*="Salvar" i]',formas:[["path",{d:"M5 5.5A1.5 1.5 0 0 1 6.5 4h9.4a1.5 1.5 0 0 1 1.06.44l1.6 1.6A1.5 1.5 0 0 1 19 7.1V18.5A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5z"}],["path",{d:"M8 4v4.5h6.5V4"}],["rect",{x:"8",y:"13.5",width:"8",height:"6.5",rx:"0.6"}]]}];var da="seipro-icones-editor";function ac(){return ca({cor:"var(--ck-color-text, #333)",corLigado:"var(--ck-color-button-on-color, var(--ck-color-text, #333))"})}var ua={id:"icones-pro",globais(){return{}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.doc;if(!o.head||o.querySelector(`style[data-style="${da}"]`))return;let t=o.createElement("style");t.setAttribute("data-style",da),t.textContent=ac(),o.head.append(t)}};var pa="\u{1F5A8}\uFE0F * CONFIGURA\xC7\xD5ES DE IMPRESS\xC3O",ic="Configura\xE7\xF5es de impress\xE3o (r\xF3tulo recuperado pelo SEI Pro)",ma='style[data-style="seipro-imagebg-print"]',ga="dialogPageImageBackground",ya=[["landscape","Paisagem"],["portrait","Retrato"]],ka=[["A5","A5"],["A4","A4"],["A3","A3"],["tabloid","Tabloid"],["letter","Letter"],["legal","Legal"]],Ea=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],wa=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],Ca=["Helvetica","Arial","Arial Black","Calibri","Verdana","Tahoma","Trebuchet MS","Impact","Gill Sans","Times New Roman","Georgia","Palatino","Baskerville","Andal\xE9 Mono","Courier","Lucida","Monaco","Bradley Hand","Brush Script MT","Luminari","Comic Sans MS"],Aa=[["top center","Topo Centralizada \u2238"],["top right","Top Direito \u25F3"],["top left","Top Esquerdo \u25F0"],["bottom center","Inferior Centralizado \u2A66"],["bottom right","Inferior Direito \u25F2"],["bottom left","Inferior Esquerdo \u25F1"],["center center","Meio Direito \u27E5"],["center left","Meio Esquerdo \u27E4"]],Ma=[["cover","Capa (cover)"],["contain","Contida (contain)"]],Sa=[["no-repeat","Sem repeti\xE7\xE3o"],["repeat-x","Repeti\xE7\xE3o horizontal"],["repeat-y","Repeti\xE7\xE3o vertical"],["repeat","Repeti\xE7\xE3o vertical e horizontal"],["round","Comprimida ou estivada"],["space","Repeti\xE7\xE3o em corte"]],Ia=[["background","Imagem de fundo"],["page_cover","Imagem como capa de livro"]],we={primeirapg:!1,cabecalho:"",rodape:"",visivel:!0,reducao:!0,layout:"portrait",papel:"A4",margem:"0cm",padding:"3cm 2cm 3cm 2cm",escala:"100",fonte:"Calibri",posicao:"top center",disposicao:"contain",utilizacao:"background",repeticao:"no-repeat"},fa={A5:[148,210],A4:[210,297],A3:[297,420],tabloid:[279,432],letter:[215.9,279.4],legal:[216,356]},sc={"A4 landscape":"21cm","A4 portrait":"29.7cm","letter landscape":"21.59cm","letter portrait":"27.94cm","legal landscape":"21.6cm","legal portrait":"35.6cm","tabloid landscape":"27.9cm","tabloid portrait":"43.2cm","A5 landscape":"14.8cm","A5 portrait":"21cm","A3 landscape":"29.7cm","A3 portrait":"42cm"},lc=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut mi lacus. Nulla et metus finibus, pretium enim at, ultrices dui. Aliquam ut mauris convallis, eleifend orci quis, pulvinar augue. Aenean ultrices malesuada ante, non tempor sem placerat in. Nunc ultrices odio ut lorem gravida volutpat. Praesent sed arcu sollicitudin, molestie urna eget, consectetur nulla. Ut sed orci mollis, consequat tortor sed, congue leo.","Donec ac auctor libero, eu rutrum libero. Nunc sollicitudin felis tempor, convallis augue vitae, tincidunt elit. In quis volutpat erat. Phasellus feugiat purus porta libero vehicula sodales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Interdum et malesuada fames ac ante ipsum primis in faucibus.","Sed convallis ante leo, eu rhoncus nisi dignissim a. Nullam convallis magna sed magna consectetur, nec gravida velit suscipit. Donec sit amet mi ut massa dapibus imperdiet nec quis eros. Vestibulum fringilla mattis metus at lobortis."],Fe=e=>e.map(o=>o[0]),$e=(e,o,t)=>typeof e=="string"&&o.includes(e)?e:t;function Ta(e){let o=Number(String(e??"").trim());return Number.isFinite(o)&&o>0&&o<=1e3?String(o):we.escala}function Ot(e){let o=we,t=(n,a)=>typeof n=="boolean"?n:a,r=n=>typeof n=="string"?n:typeof n=="number"?String(n):"";return{primeirapg:t(e.primeirapg,o.primeirapg),cabecalho:r(e.cabecalho),rodape:r(e.rodape),visivel:t(e.visivel,o.visivel),reducao:t(e.reducao,o.reducao),layout:$e(e.layout,Fe(ya),o.layout),papel:$e(e.papel,Fe(ka),o.papel),margem:$e(e.margem,Fe(Ea),o.margem),padding:$e(e.padding,Fe(wa),o.padding),escala:Ta(e.escala),fonte:$e(e.fonte,Ca,o.fonte),posicao:$e(e.posicao,Fe(Aa),o.posicao),disposicao:$e(e.disposicao,Fe(Ma),o.disposicao),utilizacao:$e(e.utilizacao,Fe(Ia),o.utilizacao),repeticao:$e(e.repeticao,Fe(Sa),o.repeticao)}}function ba(e,o){let[t,r]=fa[e]??fa.A4;return o==="landscape"?[r,t]:[t,r]}function ha(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").replace(/</g,"\\3c ")}function Rt(e){return/^(data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*[;,][^"'()<>\s\\]*|https?:\/\/[^"'()<>\s\\]+)$/i.test(e)}function cc(e,o){let t=o.cabecalho===""?"":`body:before { display: block; position: fixed; text-align: center; content: "${ha(o.cabecalho)}"; top: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,r=o.rodape===""?"":`body:after { display: block; position: fixed; text-align: center; content: "${ha(o.rodape)}"; bottom: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,n="";if(o.utilizacao==="page_cover"){let a=sc[`${o.papel} ${o.layout}`];a&&(n=`padding-top: ${a} !important;`)}return`.imgBgAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; } html.dark-mode .imgBgAncora, html.dark-mode .imgBgAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; } body.cke_editable .imgBgAncora:after { content: " [delete isto para remover]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; } @media print {   @page${o.primeirapg?":first":""} { size: ${o.papel} ${o.layout}; margin: ${o.margem}; }`+(o.visivel?"":" }")+`   body p, body p * { font-size: ${o.escala}% !important; font-family: ${o.fonte} !important; }   .imgBgAncora { display: none; }   body { padding: ${o.padding}; ${n} background-position: ${o.posicao}; background-size: ${o.disposicao}; background-repeat: ${o.repeticao}; background-image: url("${e}"); }   ${t}   ${r}`+(o.visivel?" }":"")}function dc(e){let o=[`Layout: ${e.layout==="portrait"?"Retrato":"Paisagem"}`,`Tamanho do Papel: ${e.papel}`,`Escala (%): ${e.escala}`,`Margens Externas: ${e.margem}`,`Margens Internas: ${e.padding}`,`Fonte: ${e.fonte}`,`Posi\xE7\xE3o da Imagem: ${e.posicao}`,`Disposi\xE7\xE3o da Imagem: ${e.disposicao}`,`Repeti\xE7\xE3o da Imagem: ${e.repeticao}`,`Utiliza\xE7\xE3o da Imagem: ${e.utilizacao==="page_cover"?"Imagem como capa de livro":"Imagem de fundo"}`];return e.cabecalho&&o.push(`Texto do Cabe\xE7alho: ${e.cabecalho}`),e.rodape&&o.push(`Texto do Rodap\xE9: ${e.rodape}`),o.push(`Vis\xEDvel apenas ao imprimir: ${e.visivel?"Sim":"N\xE3o"}`),o.push(`Aplicar apenas na primeira p\xE1gina: ${e.primeirapg?"Sim":"N\xE3o"}`),o.push(`Reduzir qualidade da imagem: ${e.reducao?"Sim":"N\xE3o"}`),o.join(`
`)}function va(e){let o=r=>e.getAttribute(`data-${r}`)??void 0,t=r=>{let n=o(r);return n===void 0?void 0:n==="true"};return Ot({primeirapg:t("primeirapg"),cabecalho:o("cabecalho"),rodape:o("rodape"),visivel:t("visivel"),reducao:t("reducao"),layout:o("layout"),papel:o("papel"),margem:o("margem"),padding:o("padding"),escala:o("escala"),fonte:o("fonte"),posicao:o("posicao"),disposicao:o("disposicao"),utilizacao:o("utilizacao"),repeticao:o("repeticao")})}function xa(e){if(!e?.querySelector||e.querySelector(".imgBgAncora")||!e.querySelector("style"))return!1;let o=e.cloneNode(!0);for(let t of Array.from(o.querySelectorAll("style")))t.remove();return(o.textContent??"").replace(/[\s\u00a0]/g,"")===""}var zt={id:"image-background",globais(e){let o=e.adaptador,t=e.win,r=E=>X(e.doc,E),n=null,a=E=>E??e.doc.querySelector(`#${ga}`)??e.doc,s=(E,y)=>E.querySelector(`#${y}`),d=(E,y)=>s(E,y)?.value??"",i=(E,y,u)=>{let h=s(E,y);h&&(h.value=u)},c=(E,y)=>{let u=s(E,y);return!!u&&(typeof u.checked=="boolean"?u.checked:u.hasAttribute("checked"))},l=(E,y,u)=>{let h=s(E,y);h&&(h.checked=u,u?h.setAttribute("checked",""):h.removeAttribute("checked"))};function m(E,y,u){return g("select",{id:E,class:E},...y.map(([h,A])=>g("option",{value:h,selected:h===u},A)))}function x(){let[E,y]=ba(we.papel,we.layout),u=[];return lc.forEach((h,A)=>{A>0&&u.push(g("br")),u.push(h)}),g("div",{class:"spro-pagina-previa"},g("div",{class:"spro-previa papel"},g("div",{id:"boxBgPreview",style:`text-align:left;width:${E}px;height:${y}px;margin:18px auto;background:#fff;border:1px solid rgb(204,204,204);border-radius:5px;box-shadow:rgb(219,219,219) 0px 6px 5px -5px;overflow:hidden;font-size:100%;`},g("div",{id:"imgBgPreview",style:"padding:30px 20px;"},g("p",{style:"font-family:Calibri;color:rgb(119,119,119);font-size:100%;white-space:pre-line;"},...u)))))}function v(E){let y=s(E,"boxBgPreview"),u=s(E,"imgBgPreview");if(!y||!u)return;let[h,A]=ba(d(E,"tipoPapel"),d(E,"tipoLayout"));y.style.setProperty("width",`${h}px`),y.style.setProperty("height",`${A}px`);let I=y.querySelector("p");I&&(I.style.setProperty("font-size",`${Ta(d(E,"tipoEscala"))}%`),I.style.setProperty("font-family",d(E,"tipoFonte")),I.style.setProperty("visibility",d(E,"tipoUtilizacao")==="page_cover"?"hidden":"visible")),u.style.setProperty("background-position",d(E,"tipoPosicao")),u.style.setProperty("background-size",d(E,"tipoDisposicao")),u.style.setProperty("background-repeat",d(E,"tipoRepeticao"));let M=L=>L==="3cm 2cm 3cm 2cm"?"30px 20px":L==="1cm 1cm 1cm 1cm"?"10px":"0";u.style.setProperty("padding",M(d(E,"tipoPadding"))),u.style.setProperty("margin",M(d(E,"tipoMargem")))}function b(E,y){let u=a(E),h=s(u,"imgBgPreview");C(u,y,!1,A=>{h&&Rt(A)&&h.style.setProperty("background-image",`url("${A}")`)})}function p(E,y){try{if(y){let h=y.querySelector("style");if(h||(h=y.closest("p")?.querySelector("style")??null),h)return h.textContent??""}let u=o.findInBody(E,ma)[0];if(u)return u.textContent??""}catch{}return""}function f(E){return o.findInBody(E,".imgBgAncora")[0]}function w(E,y){let u=y??n??o.getInstance(),h=a(E),A=s(h,"imgBgPreview");if(!u)return A?.style.setProperty("background-image","none"),!1;let I=f(u),M=I?va(I):null,L=p(u,I).match(/\((.*?)\)/),T=L?.[1]?L[1].replace(/('|")/g,""):"";return T&&Rt(T)?(A?.style.setProperty("background-image",`url("${T}")`),M&&(A?.style.setProperty("background-position",M.posicao),A?.style.setProperty("background-size",M.disposicao),A?.style.setProperty("background-repeat",M.repeticao)),T):(A?.style.setProperty("background-image","none"),!1)}function k(E,y){let u=y??n??o.getInstance(),h=a(E),A=u?f(u):void 0,I=A?va(A):we,M=s(h,"fileInputImportImage");M&&(M.value=""),i(h,"tipoLayout",I.layout),i(h,"tipoPapel",I.papel),i(h,"tipoEscala",I.escala),i(h,"tipoMargem",I.margem),i(h,"tipoPadding",I.padding),i(h,"tipoFonte",I.fonte),i(h,"tipoPosicao",I.posicao),i(h,"tipoDisposicao",I.disposicao),i(h,"textoCabecalho",I.cabecalho),i(h,"textoRodape",I.rodape),l(h,"visibleOnPrint",I.visivel),l(h,"onlyFirst",I.primeirapg),l(h,"reduceQualityImg",I.reducao),i(h,"tipoRepeticao",I.repeticao),i(h,"tipoUtilizacao",I.utilizacao),v(h),u&&w(h,u),b(h,u)}function S(E){return Ot({primeirapg:c(E,"onlyFirst"),cabecalho:d(E,"textoCabecalho"),rodape:d(E,"textoRodape"),visivel:c(E,"visibleOnPrint"),reducao:c(E,"reduceQualityImg"),layout:d(E,"tipoLayout"),papel:d(E,"tipoPapel"),margem:d(E,"tipoMargem"),padding:d(E,"tipoPadding"),escala:d(E,"tipoEscala"),fonte:d(E,"tipoFonte"),posicao:d(E,"tipoPosicao"),disposicao:d(E,"tipoDisposicao"),utilizacao:d(E,"tipoUtilizacao"),repeticao:d(E,"tipoRepeticao")})}function C(E,y,u=!1,h){let A=y??n??o.getInstance(),I=a(E),M=A?w(I,A):!1,L=s(I,"fileInputImportImage")?.files?.[0],T=S(I);return L?L.type&&!/^image\//i.test(L.type)?(r("Escolha um arquivo de imagem."),!1):(D(L,T,h||void 0),!0):u&&M?(O(M,T,A),!0):!u&&M&&typeof h=="function"?(h(M,T),!0):!1}function D(E,y,u){let h=new t.FileReader;h.onload=()=>{let A=String(h.result??"");if(!/^data:image\//i.test(A)){r("Escolha um arquivo de imagem.");return}if(Number(t.qualidadeImagens??0)>0&&y.reducao&&typeof t.qualityImages=="function"){let M=e.doc.createElement("img");M.className="img-base64",M.onload=()=>{try{t.qualityImages?.(M,M)}catch{}let L=0,T=()=>{L+=1;let N=M.getAttribute("src")??A;N!==A||L>=50?u?.(N,y):setTimeout(T,60)};setTimeout(T,60)},M.src=A}else setTimeout(()=>u?.(A,y),10)},h.onerror=()=>r("N\xE3o foi poss\xEDvel ler a imagem."),h.readAsDataURL(E)}function R(E){let y=e.win.DOMParser??globalThis.DOMParser;return new y().parseFromString(`<!doctype html><html><body>${E}</body></html>`,"text/html")}function j(E,y,u){let h=E.createElement("p");h.setAttribute("class","Tabela_Texto_Alinhado_Esquerda");let A=E.createElement("span");A.setAttribute("class","imgBgAncora"),A.setAttribute("title",dc(u));let I=[["cabecalho",u.cabecalho],["rodape",u.rodape],["primeirapg",String(u.primeirapg)],["visivel",String(u.visivel)],["reducao",String(u.reducao)],["layout",u.layout],["papel",u.papel],["margem",u.margem],["padding",u.padding],["escala",u.escala],["fonte",u.fonte],["posicao",u.posicao],["disposicao",u.disposicao],["utilizacao",u.utilizacao],["repeticao",u.repeticao]];for(let[L,T]of I)A.setAttribute(`data-${L}`,T);A.append(E.createTextNode(pa));let M=E.createElement("style");return M.setAttribute("data-style","seipro-imagebg-print"),M.setAttribute("type","text/css"),M.append(E.createTextNode(cc(y,u))),h.append(A,M),h}function q(E){let y=f(E);if(!y)return;let u=[0,1,0,1];y.style.setProperty("transition","opacity .1s"),u.forEach((h,A)=>{setTimeout(()=>{y.style.setProperty("opacity",String(h)),A===u.length-1&&(y.style.removeProperty("opacity"),y.style.removeProperty("transition"))},A*100)});try{y.scrollIntoView?.()}catch{}}function O(E,y,u){let h=u??n??o.getInstance();if(!h)return;if(!Rt(E)){r("Imagem de fundo inv\xE1lida: use uma imagem do computador (PNG, JPG ou SVG).");return}if(o.somenteLeitura(h)){o.recusarEscrita();return}let A=Ot(y);o.focus(h),o.saveSnapshot(h),o.transformBodyHtml(h,I=>{let M=R(I),L=M.body,T=L.querySelector(".imgBgAncora");T&&(T.closest("p")??T).remove();for(let N of Array.from(L.querySelectorAll(ma)))(N.closest("p")??N).remove();return L.prepend(j(M,E,A)),L.innerHTML}),o.saveSnapshot(h),t.enableButtonSavePro?.(),setTimeout(()=>q(h),0)}function B(E){return o.findInBody(E,"style").some(y=>xa(y.closest("p")))}function V(E){let y=E??o.getInstance();if(!y||!B(y))return!1;let u=()=>{o.transformBodyHtml(y,h=>{let A=R(h);for(let I of Array.from(A.body.querySelectorAll("p > style"))){let M=I.parentElement;if(!M||!xa(M))continue;let L=A.createElement("span");L.setAttribute("class","imgBgAncora"),L.setAttribute("title",ic),L.append(A.createTextNode(pa)),M.prepend(L)}return A.body.innerHTML})};return t.SeiProGhs?.semSujar?t.SeiProGhs.semSujar(u,y):u(),!0}function G(E){let y=E??n??o.getInstance();if(!y)return;n=y;let u=g("input",{type:"file",id:"fileInputImportImage",accept:"image/*"}),h=g("input",{type:"number",step:"10",id:"tipoEscala",class:"tipoEscala",value:we.escala}),A=g("input",{type:"text",id:"textoCabecalho",class:"textoCabecalho",value:""}),I=g("input",{type:"text",id:"textoRodape",class:"textoRodape",value:""}),M=Ca.map(F=>[F,F]),L=Oe("Restaurar padr\xF5es",()=>k(_,y),{id:"resetImgBgLink"}),T=g("button",{type:"button",id:"okImgBg",class:"spro-botao primario",onclick:()=>{if(o.somenteLeitura(y)){o.recusarEscrita();return}if(!C(_,y,!0,(Z,oe)=>O(Z,oe,y))){s(_,"fileInputImportImage")?.files?.[0]||r("Selecione uma imagem para usar como fundo da p\xE1gina.");return}$.fechar()}},"OK"),N=re(Q("Importar imagem (PNG, JPG ou SVG)",{para:"fileInputImportImage"},u),le("tres",Q("Layout",{para:"tipoLayout"},m("tipoLayout",ya,we.layout)),Q("Tamanho do Papel",{para:"tipoPapel"},m("tipoPapel",ka,we.papel)),Q("Escala (%)",{para:"tipoEscala"},uo(h,"%"))),le("tres",Q("Margens Externas",{para:"tipoMargem"},m("tipoMargem",Ea,we.margem)),Q("Margens Internas",{para:"tipoPadding"},m("tipoPadding",wa,we.padding)),Q("Fonte",{para:"tipoFonte"},m("tipoFonte",M,we.fonte))),le("tres",Q("Posi\xE7\xE3o da Imagem",{para:"tipoPosicao"},m("tipoPosicao",Aa,we.posicao)),Q("Disposi\xE7\xE3o da Imagem",{para:"tipoDisposicao"},m("tipoDisposicao",Ma,we.disposicao)),Q("Repeti\xE7\xE3o da Imagem",{para:"tipoRepeticao"},m("tipoRepeticao",Sa,we.repeticao))),le("tres",Q("Utiliza\xE7\xE3o da Imagem",{para:"tipoUtilizacao"},m("tipoUtilizacao",Ia,we.utilizacao)),Q("Texto do Cabe\xE7alho",{para:"textoCabecalho"},A),Q("Texto do Rodap\xE9",{para:"textoRodape"},I)),g("div",{class:"spro-checklist"},fe({id:"visibleOnPrint",class:"visibleOnPrint",checked:!0},"Vis\xEDvel apenas ao imprimir"),fe({id:"onlyFirst",class:"onlyFirst"},"Aplicar apenas na primeira p\xE1gina"),fe({id:"reduceQualityImg",class:"reduceQualityImg",checked:!0},"Reduzir qualidade da imagem")),g("div",{class:"spro-dialogo-rodape"},L,T)),_=g("div",{id:ga,class:"spro-lateral-imgbg"},N,x());for(let F of Array.from(_.querySelectorAll("input, select")))F.addEventListener("change",()=>{v(_),b(_,y)});h.addEventListener("input",()=>v(_));let $=te(e.doc,{titulo:"Adicionar Imagem de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",largura:960,conteudo:_});k(_,y)}function W(E){t.setParamEditor?.(E);let y=o.getInstance(E);if(!y){typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Aten\xE7\xE3o","exclamation-circle","Editor n\xE3o encontrado."):r("Editor n\xE3o encontrado.");return}n=y,G(y)}return{pageImageBackground:W,getDialogPageImageBackground:()=>{},openDialogPageImageBackground:G,getImagemBgOnEditor:w,resetOptionsImgBg:k,getPreviewImagePageBackground:b,getImagePageBackground:C,loadImagePageBackground:D,templateImagePageBackground:O,normalizeImgBgAncora:V}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.win,t=zt.globais(e),r=15,n=()=>{let a=e.adaptador.getInstance();if(a&&o.SeiProGhs?.estaLiberado?.(a)){t.normalizeImgBgAncora(a);return}r-=1,r>0&&setTimeout(n,200)};n()}};function Da(e){return{onclick:e,onkeydown:o=>{let t=o.key;t!=="Enter"&&t!==" "||(o.preventDefault(),e(o))}}}function Oo(e,o){return new Promise((t,r)=>{let n=new e.Image;n.crossOrigin="anonymous",n.onload=()=>{try{let a=e.document.createElement("canvas");a.width=n.width,a.height=n.height,a.getContext("2d")?.drawImage(n,0,0),t(a.toDataURL("image/png"))}catch(a){r(a)}},n.onerror=()=>r(new Error("imagem nao carregou")),n.src=o})}function ye(e){try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}}function qt(e){let o=Number.parseInt(String(e??""),10);return Number.isNaN(o)?60:Math.min(100,Math.max(1,o))}var La={id:"image-quality",globais(e){let o=e.adaptador,t=e.win;function r(n){let a=o.getInstance(n);if(!a)return;let s=po({id:"batchImgQualityRange",min:1,max:100,step:1,value:qt(t.qualidadeImagens)});s.addEventListener("input",()=>Ue(i,"batchImgQualityRange",`${s.value}%`));let d=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let l=Number(s.value);o.withEdit(a,()=>{for(let m of o.findInBody(a,"img"))t.qualityImages?.(m,m,l*.01)}),c.fechar()}},"Aplicar"),i=re(Q("Qualidade da imagem",{para:"batchImgQualityRange",valor:`${s.value}%`},s),ce("Qualidade menor deixa o arquivo mais leve, com mais perda de nitidez. Vale para todas as imagens do documento."),g("div",{class:"spro-dialogo-rodape"},d)),c=te(e.doc,{titulo:"Reduzir qualidade das imagens",largura:460,conteudo:i})}return{openDialogBatchImgQuality:r,getDialogBatchImgQuality:()=>{}}}};var uc="Escolha um arquivo de imagem.",pc="Escolha uma imagem ou informe a URL.",mc="Informe uma URL de imagem v\xE1lida (http ou https).",gc="N\xE3o foi poss\xEDvel converter a imagem da URL em base64 (o servidor da imagem n\xE3o permite a c\xF3pia). Baixe a imagem e envie o arquivo.",fc="Na imagem centralizada (em bloco) o SEI 5 guarda s\xF3 o tamanho e o texto alternativo. Para margens, borda, filtro e alinhamento, escolha antes \u201CTexto ao redor\u201D na barra da imagem.";function bc(e){return e>1099511627776?`${Math.round(e/1099511627776*100)/100} Tb`:e>1073741824?`${Math.round(e/1073741824*100)/100} Gb`:e>1048576?`${Math.round(e/1048576*100)/100} Mb`:`${Math.round(e/1024*100)/100} Kb`}function hc(e){let o=e.replace(/\s+/g,"");if(!/^[A-Za-z0-9+/]*={0,2}$/.test(o))return null;let t=o.endsWith("==")?2:o.endsWith("=")?1:0;return Math.floor(o.length*3/4)-t}function vc(e){let o=new Map;for(let t of(e.getAttribute("style")??"").split(";")){let r=t.indexOf(":");if(r<0)continue;let n=t.slice(0,r).trim().toLowerCase();n&&o.set(n,t.slice(r+1).trim())}return o}function Na(e,o,t){let r=`<img src="${ne(e)}"`;for(let[n,a]of Object.entries(o)){if(a===""){n==="alt"&&(r+=' alt=""');continue}r+=` ${n}="${ne(a)}"`}return t&&(r+=` style="${ne(t)}"`),`${r}>`}var zo="data-cke-spro-comprimir",xc=[{k:"width",attr:"width",css:"width:#;",minimo:1},{k:"height",attr:"height",css:"height:#;",minimo:1},{k:"maxwidth",attr:"maxwidth",css:"max-width:#;object-fit: contain;",minimo:1},{k:"maxheight",attr:"maxheight",css:"max-height:#;object-fit: contain;",minimo:1},{k:"vmargin",attr:"vspace",css:"margin-top:#;margin-bottom:#;",minimo:0},{k:"hmargin",attr:"hspace",css:"margin-left:#;margin-right:#;",minimo:0},{k:"align",attr:"align",css:""},{k:"filter",attr:"filter",css:""},{k:"border",attr:"border",css:"border:# solid black;",minimo:0}],Pa={grayscale:"filter:grayscale(1);",blur:"filter:blur(3px);",shadow:"filter:drop-shadow(2px 4px 6px black);",invert:"filter:invert(1);",sepia:"filter:sepia(1);"},yc=[["none","N\xE3o definido"],["top","Superior"],["bottom","Inferior"],["left","Esquerda"],["right","Direita"]],kc=[["none","N\xE3o definido"],["grayscale","Escala de Cinza"],["blur","Borrado"],["shadow","Caixa Sombreada"],["invert","Cores Invertidas"],["sepia","Envelhecido"]],Ec=e=>e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1,_a={id:"image-base64",globais(e){let o=e.adaptador,t=e.win,r=u=>X(e.doc,u),n=u=>{let h=Number.parseFloat(String(t.qualidadeImagens));return Number.isNaN(h)?u:h},a=()=>{let u=e.win.Image;return u?new u:e.doc.createElement("img")},s=u=>(e.imagemParaDataUri??(h=>Oo(e.win,h)))(u),d=(u,h)=>u.querySelector(`#${h}`),i=(u,h)=>d(u,h)?.value??"",c=(u,h,A)=>{let I=d(u,h);I&&(I.value=A)},l=(u,h,A)=>{if(typeof A!="string"||A==="")return;let I=d(u,h);I&&(I.tagName==="SELECT"&&![...I.querySelectorAll("option")].some(M=>M.getAttribute("value")===A)||(I.value=A))},m=(u,h)=>{let A=u.querySelector("#b64_loading");A&&(A.textContent=h)};function x(u){let h=L=>i(u,L),A=L=>{let T=Number.parseInt(L,10);return Number.isNaN(T)?0:T},[I,M]=[h("b64_width"),h("b64_height")];return{w:A(I),h:A(M),uw:I.includes("%")?"%":"px",uh:M.includes("%")?"%":"px"}}function v(u,h,A){let I=x(u),M="px";A==="width"?(I.uw==="%"&&(M="%"),I.h=Math.round(I.w/h.imgScal)):(I.uh==="%"&&(M="%"),I.w=Math.round(I.h*h.imgScal)),c(u,"b64_width",M==="%"?`${I.w}%`:String(I.w)),c(u,"b64_height",M==="%"?`${I.h}%`:String(I.h))}function b(u,h){let A=i(u,h),I=Number.parseInt(A,10);c(u,h,`${Number.isNaN(I)?0:I}${A.includes("%")?"%":""}`)}function p(u,h,A){if(typeof A!="string"||!A){m(u,"");return}let I=u.querySelector("#b64_preview"),M=a();m(u,"Carregando..."),M.onload=()=>{m(u,"");let L=M.naturalWidth||M.width||0,T=M.naturalHeight||M.height||0,N=!i(u,"b64_width"),_=!i(u,"b64_height");N&&(c(u,"b64_width",String(L)),h.autoW=String(L)),_&&(c(u,"b64_height",String(T)),h.autoH=String(T)),N&&_&&L>0&&T>0&&(h.imgScal=L/T),M.classList.add("previewImage"),M.setAttribute("alt",""),M.getAttribute("data-width")||M.setAttribute("data-width",String(L)),M.getAttribute("data-height")||M.setAttribute("data-height",String(T)),I?.append(M)},M.onerror=()=>m(u,""),M.onabort=()=>m(u,""),M.src=A,/^data:/i.test(A)||s(A).then(L=>{M.setAttribute("src",L)},()=>{})}function f(u,h,A){if(!A?.length)return;m(u,"Carregando...");let I=e.win.FileReader,M=!1,L=!1;for(let T of Array.from(A)){if(T?.type&&!/image.*/.test(T.type)){L=!0;continue}if(!I)continue;M=!0;let N=new I;N.onload=()=>{m(u,""),p(u,h,String(N.result??""))},N.onerror=()=>m(u,""),N.onabort=()=>m(u,"");try{N.readAsDataURL(T)}catch{m(u,"")}}M||(m(u,""),L&&r(uc))}function w(u){let h=o.getSelectionElement(u);return h?.tagName&&h.tagName.toLowerCase()==="img"?h:h?.querySelector?.("img")??null}function k(u,h,A){let I=A.getAttribute("src"),M=A;if(typeof I=="string"&&I.startsWith("data:")){let _=hc(I.slice(I.indexOf(",")+1)),$=u.querySelector("#b64_imglength");_!==null&&$&&($.textContent=`Tamanho da imagem: ${bc(_)}`)}let L=A.getAttribute("width"),T=A.getAttribute("height");if((L===null||T===null)&&M.naturalWidth&&(L=String(M.width||M.naturalWidth),T=String(M.height||M.naturalHeight||"")),L!==null&&T!==null){c(u,"b64_width",L),c(u,"b64_height",T);let _=Number.parseInt(L,10),$=Number.parseInt(T,10);h.imgScal=!Number.isNaN(_)&&!Number.isNaN($)&&$>0&&_>0?_/$:1}typeof I=="string"&&(I.startsWith("data:")?p(u,h,I):(c(u,"b64_url",I),h.ultimaUrl=I)),l(u,"b64_alt",A.getAttribute("alt")),l(u,"b64_hmargin",A.getAttribute("hspace")),l(u,"b64_vmargin",A.getAttribute("vspace")),l(u,"b64_border",A.getAttribute("border")),l(u,"b64_maxwidth",A.getAttribute("maxwidth")),l(u,"b64_maxheight",A.getAttribute("maxheight")),l(u,"b64_filter",A.getAttribute("filter"));let N=A.getAttribute("quality");if(typeof N=="string"&&N!==""){let _=Math.round(Number.parseFloat(N)*100);Number.isNaN(_)||c(u,"b64_quality",String(_))}switch(A.getAttribute("align")){case"top":case"text-top":c(u,"b64_align","top");break;case"baseline":case"bottom":case"text-bottom":c(u,"b64_align","bottom");break;case"left":c(u,"b64_align","left");break;case"right":c(u,"b64_align","right");break}}function S(u,h){let I=h.closest?.(".ck-widget")?.parentElement;if(I?.tagName!=="SPAN"||!I.getAttribute("style"))return;let M=vc(I),L=ie=>{let J=Number.parseInt(ie??"",10);return Number.isNaN(J)?"":String(J)},T=M.get("border"),[N,_]=T?T.split(/\s+/):[M.get("border-top-width"),M.get("border-top-style")];_&&_!=="none"&&l(u,"b64_border",L(N)),l(u,"b64_hmargin",L(M.get("margin-left"))),l(u,"b64_vmargin",L(M.get("margin-top"))),l(u,"b64_maxwidth",L(M.get("max-width"))),l(u,"b64_maxheight",L(M.get("max-height")));let $=M.get("filter")??"",F=/invert/.test($)?"invert":/grayscale/.test($)?"grayscale":/blur/.test($)?"blur":/drop-shadow/.test($)?"shadow":/sepia/.test($)?"sepia":"";l(u,"b64_filter",F);let Z=M.get("float"),oe=M.get("vertical-align");l(u,"b64_align",Z==="left"||Z==="right"?Z:oe==="top"||oe==="bottom"?oe:"")}function C(u,h,A,I){let M=A.getAttribute("src");if(typeof M!="string"||M==="")return null;let L=A.getAttribute("data-width"),T=A.getAttribute("data-height"),N={src:M,attrs:{alt:i(u,"b64_alt").trim()},css:[]},_=!1,$=!1;for(let{k:ie,attr:J,css:me,minimo:ue}of xc){let ae=i(u,`b64_${ie}`),P=ae,z=ae,H=ae,Y=me;if(ie==="align"?ae==="top"||ae==="bottom"?Y="vertical-align:#;":ae==="left"||ae==="right"?Y="float:#;":P=null:ie==="filter"&&(Pa[ae]?Y=Pa[ae]:P=null),ue!==void 0){let K=Number.parseInt(ae,10);Number.isNaN(K)||K<ue?P=null:ae.includes("%")?(z=`${K}%`,H=`${K}%`):(z=String(K),H=`${K}px`)}P!==null&&(ie==="width"&&L&&!I&&ae===h.autoW?N.attrs.width=L:ie==="height"&&T&&!I&&ae===h.autoH?N.attrs.height=T:(N.attrs[J]=z,N.css.push(Y.replace(/#/g,H)),ie==="maxwidth"&&(_=!0),ie==="maxheight"&&($=!0)))}_&&delete N.attrs.height,$&&delete N.attrs.width;let F=n(60),Z=i(u,"b64_quality").trim(),oe=Z!==""?Number.parseInt(Z,10)*.01:F*.01;return Number.isNaN(oe)&&(oe=F*.01),oe=Math.round(Math.min(1,Math.max(0,oe))*100)/100,F>0&&(N.attrs.quality=String(oe)),N}function D(u,h){let A=u.attrs.width,I=A?`width:${/%$/.test(A)?A:`${Number.parseInt(A,10)}px`};`:"",M=Na(u.src,{alt:u.attrs.alt??""},I),L=u.css.filter(T=>!/^(width|height):/.test(T)&&!/^(border|margin)[^:]*:0(px|%)?[ ;]/.test(T)).map(T=>T.replace(/object-fit:\s*contain;?/g,"")).filter(T=>T);return!h||!L.length?{html:M,estilos:L}:(L.some(T=>/^(margin|border)/.test(T))&&L.unshift("display:inline-block;"),{html:`<span style="${ne(L.join(""))}">${M}</span>`,estilos:L})}function R(u,h){return new Promise(A=>{if(!/^data:image\/(png|jpe?g|webp|bmp)/i.test(u)||!(h>0&&h<1))return A(u);let I=a();I.onload=()=>{try{let M=e.doc.createElement("canvas");M.width=I.naturalWidth,M.height=I.naturalHeight;let L=M.getContext("2d");if(!L)return A(u);L.fillStyle="#fff",L.fillRect(0,0,M.width,M.height),L.drawImage(I,0,0);let T=M.toDataURL("image/jpeg",h);A(T.length<u.length?T:u)}catch{A(u)}},I.onerror=()=>A(u),I.onabort=()=>A(u),I.src=u})}function j(u,h){try{let A=h.closest?.(".ck-widget"),I=A?u.editing.view.domConverter.mapDomToView(A):null;return I?u.editing.mapper.toModelElement(I):null}catch{return null}}function q(u,h,A){try{let I=j(u,h);if(!I||!/^image/.test(I.name))return!1;let M=I.name==="imageBlock"?"$root":"$block",L=u.data.toModel(u.data.processor.toView(A),M),T=null,N=$=>{if(!(T||!$.is?.("element"))){if(/^image/.test($.name)){T=$;return}for(let F of $.getChildren())N(F)}};for(let $ of L.getChildren())N($);let _=T;return _?(u.model.change($=>{if(_.name!==I.name){u.model.insertContent(L,u.model.createRangeOn(I));return}let F=new Set;for(let[Z]of _.getAttributes())F.add(Z);for(let Z of Array.from(I.getAttributeKeys()))F.has(Z)||$.removeAttribute(Z,I);for(let[Z,oe]of _.getAttributes())$.setAttribute(Z,oe,I)}),!0):!1}catch(I){return console.warn("[SEIPro] Formatar imagem (SEI 5):",I instanceof Error?I.message:I),!1}}async function O(u,h,A){let I=u,L=(A?j(I,A):null)?.name==="imageBlock",N=!A||A.getAttribute("src")!==h.src?Number.parseFloat(h.attrs.quality??""):Number.NaN;h.src=await R(h.src,N);let _=D(h,!L);if(A&&q(I,A,_.html)){L&&_.estilos.length&&r(fc);return}o.withEdit(u,()=>o.insertHtml(u,_.html))}function B(u,h,A){let I=!A||A.getAttribute("src")!==h.src,M=n(0),L=I&&M>0&&typeof t.qualityImages=="function";o.withEdit(u,()=>{if(A&&typeof A.setAttribute=="function"){A.setAttribute("src",h.src);for(let[T,N]of Object.entries(h.attrs))N!==""&&A.setAttribute(T,N);h.css.length&&A.setAttribute("style",h.css.join("")),L&&A.setAttribute(zo,"1")}else{let T=L?{...h.attrs,[zo]:"1"}:h.attrs;o.insertElement(u,Na(h.src,T,h.css.join("")))}}),L&&setTimeout(()=>{try{for(let T of o.findInBody(u,"img")){if(!T.getAttribute(zo))continue;T.removeAttribute(zo);let N=T.getAttribute("quality");t.qualityImages?.(T,T,N?Number.parseFloat(N):M*.01)}}catch{}},0)}async function V(u,h,A){o.versao===5&&"model"in u?await O(u,h,A):B(u,h,A)}async function G(u,h,A,I){if(o.somenteLeitura(A))return o.recusarEscrita(),!1;let M=[...u.querySelectorAll("#b64_preview img.previewImage")];if(!M.length){let T=i(u,"b64_url").trim();if(!T)return r(pc),!1;if(!ye(T)&&!/^data:image\//i.test(T))return r(mc),!1;let N=e.doc.createElement("img");N.setAttribute("src",T);let _=C(u,h,N,I);return _&&await V(A,_,I),!0}let L=!1;for(let T of M){if(ye(T.getAttribute("src")??""))continue;let N=C(u,h,T,I);N&&(await V(A,N,I),L=!0)}return L?!0:(r(gc),!1)}let W=(u,h={})=>g("input",{type:"text",id:u,autocomplete:"off",...h}),E=(u,h)=>g("select",{id:u},...h.map(([A,I])=>g("option",{value:A},I)));function y(u,h){let I=u!==null&&typeof u=="object"&&("model"in u||"insertElement"in u||"getSelection"in u)?u:o.getInstance(u??null);if(!I)return;let M=typeof e.win.FileReader<"u",T=(h&&h.nodeType===1?h:null)??w(I),N={imgScal:1,lock:!0,autoW:"",autoH:"",ultimaUrl:""},_=W("b64_url",{spellcheck:"false",placeholder:"https://\u2026"}),$=M?fe({id:"b64_urlcheckbox"},"URL da Imagem:"):null,F=[],Z=null,oe=null;if(M){oe=g("input",{type:"file",id:"b64_file",accept:"image/*",multiple:!0,style:"display:none;"});let U=oe;Z=g("div",{id:"b64_dropzone",class:"spro-zona dropFilePro",role:"button",tabindex:"0",...Da(ee=>{ee.target?.getAttribute?.("id")!=="b64_file"&&typeof U.click=="function"&&U.click()})},g("span",{},"Arraste arquivos para c\xE1 ou clique para selecionar"),oe),F.push(Q(null,{},fe({id:"b64_filecheckbox",checked:"checked"},"Navegar neste computador:"),Z)),F.push(Q(null,{para:"b64_url"},$,_))}else F.push(Q("URL da Imagem:",{para:"b64_url"},_));let ie=re(...F,g("div",{id:"b64_loading",class:"spro-dica",role:"status","aria-live":"polite"}),g("div",{id:"b64_preview",class:"spro-previa lista dropFilePro","data-vazio":"Nenhuma imagem selecionada"}));ie.id="b64TabSource";let J=W("b64_width"),me=W("b64_height"),ue=g("input",{type:"number",id:"b64_quality",min:"1",max:"100",value:String(qt(t.qualidadeImagens))}),ae=re(Q("Texto Alternativo",{para:"b64_alt",largo:!0},W("b64_alt")),le("tres",Q("Largura",{para:"b64_width"},J),Q("Altura",{para:"b64_height"},me),Q(null,{},fe({id:"b64_lock",checked:"checked"},"Travar Propor\xE7\xF5es"))),le("tres",Q("Margem Vertical",{para:"b64_vmargin"},W("b64_vmargin",{value:"0"})),Q("Margem Horizontal",{para:"b64_hmargin"},W("b64_hmargin",{value:"0"})),Q("Borda",{para:"b64_border"},W("b64_border",{value:"0"}))),le("tres",Q("Largura M\xE1xima",{para:"b64_maxwidth"},W("b64_maxwidth",{value:"0"})),Q("Altura M\xE1xima",{para:"b64_maxheight"},W("b64_maxheight",{value:"0"})),Q("Alinhamento",{para:"b64_align"},E("b64_align",yc))),le("tres",Q("Qualidade da Imagem (1 = baixa / 100 = alta)",{para:"b64_quality"},ue),Q("Filtro",{para:"b64_filter"},E("b64_filter",kc)),Q(null,{},g("div",{id:"b64_imglength",class:"spro-dica"}))));ae.id="b64TabProps";let P=Ae("b64",[["source","Imagem"],["props","Propriedades"]],{source:ie,props:ae}),z=g("button",{type:"button",class:"spro-botao primario"},T?"Aplicar":"Inserir"),H=g("div",{id:"dialogUploadImgBase64Pro",class:"spro-form seipro-b64-dialog"},g("div",{id:"b64Tabs"},P.barra,g("div",{},...P.paineis)),g("div",{class:"spro-dialogo-rodape"},z));Z&&oe&&(Z.addEventListener("dragover",U=>{U.preventDefault(),U.stopPropagation()}),Z.addEventListener("drop",U=>{U.preventDefault(),U.stopPropagation(),f(H,N,U.dataTransfer?.files)}),oe.addEventListener("change",()=>f(H,N,oe?.files)));let Y=()=>{let U=_.value.trim();if($){let ee=$.querySelector("input");ee&&(typeof ee.checked=="boolean"?ee.checked=!!U:U?ee.setAttribute("checked","checked"):ee.removeAttribute("checked"))}!U||U===N.ultimaUrl||(N.ultimaUrl=U,p(H,N,U))};_.addEventListener("change",Y),_.addEventListener("blur",Y),d(H,"b64_lock")?.addEventListener("change",()=>{N.lock=Ec(d(H,"b64_lock")),N.lock&&v(H,N,"width")});for(let U of["input","keyup"]){J.addEventListener(U,()=>N.lock&&v(H,N,"width")),me.addEventListener(U,()=>N.lock&&v(H,N,"height"));for(let ee of["b64_vmargin","b64_hmargin","b64_border","b64_maxwidth","b64_maxheight"])d(H,ee)?.addEventListener(U,()=>b(H,ee))}T&&(k(H,N,T),o.versao===5&&S(H,T)),z.addEventListener("click",()=>{z.hasAttribute("disabled")||(z.setAttribute("disabled",""),G(H,N,I,T).then(U=>{U&&K.fechar()}).catch(U=>r(`N\xE3o foi poss\xEDvel inserir a imagem: ${U instanceof Error?U.message:String(U)}`)).finally(()=>z.removeAttribute("disabled")))});let K=te(e.doc,{titulo:"Imagem",largura:760,conteudo:H});P.selecionar(T?"props":"source")}return{initDialogUploadImgBase64:()=>{},getDialogUploadImgBase64:()=>{},openDialogUploadImgBase64:y}}};function Le(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelElement(t):null}function oo(e,o){let t=o?.root?.rootName;return!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[t]?.somenteLeitura}var wc='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V8h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H8V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M16.4 9.6l1.99 2a.75.75 0 0 1 0 1.06l-5.3 5.3a.75.75 0 0 1-.4.2l-2.4.4a.5.5 0 0 1-.57-.57l.4-2.4a.75.75 0 0 1 .2-.4l5.3-5.3a.75.75 0 0 1 1.06 0zm-.53 1.6l-4.6 4.6-.2 1.13 1.13-.2 4.6-4.6-.93-.93z"/></svg>',Cc='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V9h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H9V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M11 11h8v1.5h-8zM11 14h8v1.5h-8zM11 17h8v1.5h-8z"/><path d="M13 10h1.5v3.5H13zM16.5 13h1.5v3.5h-1.5zM13.5 16h1.5v3.5h-1.5z"/></svg>',Ac=".ck-widget_selected img, .image_selected img, img.ck-widget_selected";function Ra(e){let o=e.adaptador,t=e.win,r=f=>X(e.doc,f),n=[{nome:"seiProFormatarImagem",label:"Formatar imagem (SEI Pro)",rotuloMenu:"Formatar Imagem",icone:Cc,executar:(f,w)=>{typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(f,w)}},{nome:"seiProEditarImagem",label:"Editar imagem (SEI Pro)",rotuloMenu:"Editar Imagem",icone:wc,executar:(f,w)=>i(null,w)}];function a(f){let w=o.getSelectionElement(f);if(w){if(w.tagName?.toLowerCase()==="img")return w;let k=w.querySelector?.("img");if(k)return k;let C=w.closest?.("figure, .image, .image-inline, .ck-widget")?.querySelector("img");if(C)return C}try{let k=o.findInBody(f,Ac);if(k.length)return k[0]}catch{}try{let k=o.findInBody(f,"img");if(k.length===1)return k[0]}catch{}return null}function s(f,w,k){try{let S=w.closest(".ck-widget"),C=S?Le(f,S):null;if(C?.hasAttribute("src"))return f.model.change(D=>D.setAttribute("src",k,C)),!0}catch{}return!1}function d(f,w,k,S){if(!w||!S)return;if(o.versao!==5){o.withEdit(f,()=>w.setAttribute("src",S));return}let C=!1;if(o.withEdit(f,()=>{C=s(f,w,S)}),C)return;let D=!1;try{o.transformBodyHtml(f,R=>{if(typeof R!="string"||!k)return R;let j=R.indexOf(k);return j===-1?R:(D=!0,R.slice(0,j)+S+R.slice(j+k.length))})}catch{}if(!D){try{w.setAttribute("src",S)}catch{}r("A imagem foi editada, mas a grava\xE7\xE3o no SEI 5 pode n\xE3o persistir. Verifique antes de salvar.")}}function i(f,w){if(!e.checkOpcao("editarimagens"))return;let k=f,S=k&&typeof k=="object"&&k.nodeType===void 0?k:o.getInstance(k??null);if(!S)return;let C=w||a(S),D=C?.getAttribute("src");if(!C||typeof D!="string"){r("Selecione uma imagem para editar.");return}if(o.somenteLeitura(S)){o.recusarEscrita();return}let R=Math.max(320,Math.min((t.innerWidth||905)-5,900)),j=Math.max(320,Math.min((t.innerHeight||700)-170,900)),q=!1,O=null,B=()=>O?.fechar(),V=y=>{y&&(o.somenteLeitura(S)?o.recusarEscrita():d(S,C,D,y)),B()},G=g("div",{id:"ImageEditorPro",style:`width:100%;height:${j}px;`}),W=g("button",{type:"button",id:"ImageEditorProAplicar",class:"spro-botao primario",onclick:()=>{let y=t.imgEditor;if(!y||typeof y.getCurrentImgData!="function")return B();V(y.getCurrentImgData()?.imageData?.imageBase64)}},"Aplicar");O=te(e.doc,{titulo:"Editar Imagem",conteudo:g("div",{style:`width:min(${R}px,calc(100vw - 80px));`},G,g("div",{class:"spro-barra fim"},W)),aoFechar:()=>{q=!0;try{t.imgEditor?.terminate?.()}catch{}t.imgEditor=null}});let E=()=>{if(q)return;let y=t.FilerobotImageEditor;if(typeof y>"u"){B(),r("N\xE3o foi poss\xEDvel carregar o editor de imagem.");return}let{TABS:u,TOOLS:h}=y,A=new y(G,{source:D,onSave:I=>V(I?.imageBase64),annotationsCommon:{fill:"#ff0000"},Text:{text:`${t.NAMESPACE_SPRO??""}...`},translations:{"toolbar.adjust":"Ajustes"},language:"pt",useBackendTranslations:!1,tabsIds:[u.ADJUST,u.ANNOTATE,u.FINETUNE,u.FILTERS,u.RESIZE,u.WATERMARK],defaultTabId:u.ADJUST,defaultToolId:h.TEXT,loadableDesignState:!1,observePluginContainerSize:!0});A.render({onClose:()=>{try{A.terminate?.()}catch{}B()}}),t.imgEditor=A,setTimeout(()=>{G.style.height=`${j}px`},500)};typeof t.checkLoadFileRobot=="function"?t.checkLoadFileRobot(E):E()}function c(f,w){try{let k=w.closest(".ck-widget"),S=k?Le(f,k):null;S&&f.model.change(C=>C.setSelection(S,"on"))}catch{}}function l(f){let w=f.model.document.selection.getSelectedElement();if(!w?.is("element")||!/^image/.test(w.name))return null;let k=f.editing.mapper.toViewElement(w),S=k?f.editing.view.domConverter.mapViewToDom(k):null;return S?S.tagName==="IMG"?S:S.querySelector("img"):null}function m(f){if(!f?.ui||!f.plugins?.has("WidgetToolbarRepository"))return!1;let k=f.plugins.get("WidgetToolbarRepository")._toolbarDefinitions?.get("image");if(!k)return!1;let S=f.ui.componentFactory,C=n[0];if(!C||S.has(C.nome))return!0;let D=null;try{D=S.create("imageTextAlternative").constructor}catch{}if(!D)return!1;for(let j of n)S.add(j.nome,q=>{let O=new D(q);return O.set({label:j.label,icon:j.icone,tooltip:!0,withText:!1}),O.bind("isEnabled").to(f,"isReadOnly",B=>!B),O.on("execute",()=>j.executar(f,l(f))),O});let R=n.map(j=>j.nome);if(Array.isArray(k.itemsConfig)&&!k.itemsConfig.includes(R[0])&&k.itemsConfig.push("|",...R),k.initialized&&k.view?.items){let j=null;for(let q of k.view.items)if(q.element?.classList.contains("ck-toolbar__separator")){j=q;break}if(j)try{k.view.items.add(new j.constructor(f.locale))}catch{}for(let q of R)k.view.items.add(S.create(q))}return!0}function x(f){f?.model&&o.addContextMenu(f,w=>{let k=w&&(w.nodeType===1?w:w.parentElement),S=k?.closest?.(".ck-widget"),C=k?.tagName==="IMG"?k:S?.querySelector("img")??null;return!C||f.isReadOnly?[]:n.map(D=>({label:D.rotuloMenu,action:()=>{c(f,C),D.executar(f,C)}}))})}function v(){}function b(){return{imgEditor:null,openImageEditorPro:i,initDialogImageEditorPro:()=>{e.checkOpcao("editarimagens")&&void 0},getDialogImageEditorPro:v,menuImagemCK5Pro:x}}function p(){o.waitReady(3e4).then(f=>{o.versao!==5||!e.checkOpcao("editarimagens")||m(f)}).catch(()=>{})}return{globais:b,iniciar:p}}var Oa={id:"image-editor",globais:e=>Ra(e).globais(),iniciar:e=>Ra(e).iniciar()};var za="Nenhum documento encontrado! Confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet e tente novamente.",Mc="https://docs.google.com/feeds/download/documents/export/Export?id=",Sc="https://docs.google.com/spreadsheets/d/e/";function $a(e){for(let o of[...e.childNodes])o.nodeType===8?o.parentNode?.removeChild(o):$a(o)}function qa(e){for(;e.firstChild;)e.parentNode?.insertBefore(e.firstChild,e);e.parentNode?.removeChild(e)}function Ic(e,o){let t=o(`<!doctype html><html><body>${e}</body></html>`),r=t.body;for(let n of r.querySelectorAll("link, script, style, meta"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("o\\:p"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a.msocomanchor"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll('div[style="mso-element:comment-list"]'))n.parentNode?.removeChild(n);$a(r);for(let n of r.querySelectorAll("p.MsoNormal")){let a=n.getAttribute("align")==="center"?"Texto_Centralizado":"Texto_Justificado_Recuo_Primeira_Linha";n.classList.remove("MsoNormal"),n.removeAttribute("align"),n.removeAttribute("style"),n.classList.add(a);for(let d of[...n.querySelectorAll("span")])qa(d);let s=(d,i,c)=>{if((d.textContent??"").replace(/\u00a0/g," ").trim()!==""||d.querySelector("*")){let l=t.createElement("span");l.setAttribute("style",i);let m=t.createElement(c);for(;d.firstChild;)m.append(d.firstChild);l.append(m),d.parentNode?.insertBefore(l,d),d.parentNode?.insertBefore(t.createTextNode(" "),d)}d.parentNode?.removeChild(d)};for(let d of[...n.querySelectorAll("del")])s(d,"color:#FF0000;","s");for(let d of[...n.querySelectorAll("ins")])s(d,"color:#0000FF;","u")}for(let n of[...r.querySelectorAll(".WordSection1")])qa(n);return r.innerHTML}function Tc(e,o){let t=o(e),r=t.body??t.documentElement;for(let n of r.querySelectorAll("link, script, style, meta, title"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a[href]")){let a=n.getAttribute("href")??"";if(a.includes("https://www.google.com/url?q="))try{let s=new URL(a).searchParams.get("q");s&&(a=s)}catch{}n.setAttribute("href",a),n.setAttribute("target","_blank"),n.setAttribute("rel","noreferrer")}return r.innerHTML}var ja={id:"importar-doc",globais(e){let o=e.adaptador,t=e.win,r=k=>X(e.doc,k),n=k=>new e.win.DOMParser().parseFromString(k,"text/html"),a=k=>(e.fetch??e.win.fetch.bind(e.win))(k),s=null;function d(){return t.mammoth?Promise.resolve():(s??=new Promise(k=>{let S=e.doc.createElement("script");S.src=`${e.base}js/lib/mammoth.browser.min.js`,S.onload=()=>k(),S.onerror=()=>k(),e.doc.head.append(S)}),s)}async function i(){return Io(e.doc),Xr(So())("Substituir todo o conte\xFAdo atual do documento pelo conte\xFAdo importado?","Substituir","Voltar")}function c(k,S,C){let D=C??o.getInstance();D&&(o.withEdit(D,()=>{if(S.substituir)o.setData(D,k);else{let R=o.getSelectionParagraph(D);R?o.insertHtmlBefore(D,R,k):o.insertHtml(D,k)}}),setTimeout(()=>{l(D),t.enableButtonSavePro?.()},0))}function l(k){let S=k,C=S&&(S.model||S.name)?S:o.getInstance();C&&o.transformBodyHtml(C,D=>Ic(D,n))}async function m(k,S){let C=await k.arrayBuffer();return new TextDecoder(S?"windows-1252":"utf-8").decode(C)}async function x(k){return await d(),t.mammoth?(await t.mammoth.convertToHtml({arrayBuffer:await k.arrayBuffer()})).value:(r("Conversor de Word n\xE3o carregado. Tente novamente em instantes."),null)}async function v(k,S,C){let D=k.name.split(".").pop()?.toLowerCase()??"";if(D!=="docx"&&D!=="html"&&D!=="htm")return r("Formato n\xE3o suportado. Use um arquivo .docx ou .html"),!1;if(S.substituir&&!await i())return!1;try{let R=D==="docx"?await x(k):await m(k,S.windows1252);return R===null?!1:(c(R,S,C),S.trocarCampos&&setTimeout(()=>t.replaceDadosEditor?.(null),500),!0)}catch{return r("N\xE3o foi poss\xEDvel ler o arquivo. Confira se ele n\xE3o est\xE1 corrompido."),!1}}async function b(k,S,C,D){let R=D??o.getInstance();if(o.versao===4&&typeof t.loadGoogleDocs=="function"&&t.iframeEditor)return t.loadGoogleDocs(k,t.iframeEditor,S),!0;if(!R)return r("Editor n\xE3o encontrado."),!1;if(C&&!await i())return!1;try{let j=await a(k),q=j.ok?await j.text():"";return q?(c(Tc(q,n),{substituir:C},R),!0):(r(za),!1)}catch{return r(za),!1}}function p(k,S,C){let D=/\/d\/(.*?)(\/|$)/.exec(k);return D?b(`${Mc}${D[1]}&exportFormat=html`,"docs",S,C):(r("Endere\xE7o do documento inv\xE1lido!"),Promise.resolve(!1))}function f(k,S,C){let D=/\/e\/(.*?)(\/|$)/.exec(k);return D?b(`${Sc}${D[1]}/pubhtml`,"sheets",S,C):(r("Endere\xE7o da planilha inv\xE1lido!"),Promise.resolve(!1))}function w(k){try{t.setParamEditor?.(k)}catch{}let S=o.getInstance(k);if(!S)return;d();let C=g("input",{type:"file",id:"fileInputImportHTMLDocx",accept:".docx,.html,.htm"}),D=(u,h,A)=>fe({id:u,...A?{checked:"checked"}:{}},h),R=re(Q("Arquivo do computador",{para:"fileInputImportHTMLDocx",dica:"Aceita Word (.docx) e HTML (.html)."},C),Q("Op\xE7\xF5es",{},D("replaceText","Substituir todo o documento pelo conte\xFAdo externo",!0),D("replaceTags","Substituir campos din\xE2micos no documento (se dispon\xEDvel)",!0),D("importWord","Corrigir erros de codifica\xE7\xE3o de documentos Word (acentos quebrados em .html)",!1))),j=g("input",{type:"text",id:"urlGDocs",placeholder:"https://docs.google.com/document/d/\u2026",autocomplete:"off",spellcheck:"false"}),q=re(Q("Endere\xE7o do Google Docs",{para:"urlGDocs"},j),D("replaceTextDocs","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRDOC.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),O=g("input",{type:"text",id:"urlGSheets",placeholder:"https://docs.google.com/spreadsheets/d/e/\u2026",autocomplete:"off",spellcheck:"false"}),B=re(Q("Endere\xE7o do Google Planilhas (Publicar na Web)",{para:"urlGSheets"},O),D("replaceTextSheets","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se a planilha est\xE1 publicada na web. O endere\xE7o publicado \xE9 diferente do endere\xE7o da planilha. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRPLANILHA.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),V="arquivo",G=Ae("imp",[["arquivo","Word ou HTML"],["docs","Google Docs"],["sheets","Google Planilhas"]],{arquivo:R,docs:q,sheets:B},u=>{V=u}),W=u=>Ba(e.doc.querySelector(`#${u}`)),E=g("button",{type:"button",class:"spro-botao primario"},"Inserir");E.addEventListener("click",()=>{(async()=>{let u=!1;if(V==="arquivo"){let h=C.files?.[0];if(!h)return void r("Escolha um arquivo .docx ou .html.");u=await v(h,{substituir:W("replaceText"),trocarCampos:W("replaceTags"),windows1252:W("importWord")},S)}else if(V==="docs"){let h=j.value.trim();if(!h)return void r("Informe o endere\xE7o do Google Docs.");u=await p(h,W("replaceTextDocs"),S)}else{let h=O.value.trim();if(!h)return void r("Informe o endere\xE7o da planilha publicada.");u=await f(h,W("replaceTextSheets"),S)}u&&y.fechar()})()});let y=te(e.doc,{titulo:"Inserir conte\xFAdo externo",largura:640,conteudo:g("div",{class:"spro-form"},G.barra,g("div",{},...G.paineis),g("div",{class:"spro-dialogo-rodape"},E))});G.selecionar("arquivo"),C.focus({preventScroll:!0})}return{importDocPro:w,getGoogleDocs:(k,S,C)=>p(k,Ne(e.doc,"replaceTextDocs"),C),getGoogleSheets:(k,S,C)=>f(k,Ne(e.doc,"replaceTextSheets"),C),importGoogleByUrl:(k,S,C)=>b(k,S,Ne(e.doc,S==="sheets"?"replaceTextSheets":"replaceTextDocs"),C),handleFileImport:(k,S,C)=>k[0]?v(k[0],{substituir:Ne(e.doc,"replaceText"),trocarCampos:Ne(e.doc,"replaceTags"),windows1252:Ne(e.doc,"importWord")},C):Promise.resolve(!1),converterDocxParaHtml:(k,S,C)=>k[0]?v(k[0],{substituir:Ne(e.doc,"replaceText"),trocarCampos:!1,windows1252:!1},C):Promise.resolve(!1),loadFileImportHTML:(k,S,C)=>k[0]?v(k[0],{substituir:Ne(e.doc,"replaceText"),trocarCampos:Ne(e.doc,"replaceTags"),windows1252:Ne(e.doc,"importWord")},C):Promise.resolve(!1),loadFileImportEditor:(k,S,C)=>c(k,{substituir:Ne(e.doc,"replaceText")},C),wordToSEI:l}}};function Ba(e){return e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1}function Ne(e,o){let t=e.querySelector(`#${o}`);return t?Ba(t):o.startsWith("replaceText")}var Dc="https://latex.codecogs.com/png.latex?",Lc="https://pt.wikipedia.org/wiki/Ajuda:Guia_de_edi%C3%A7%C3%A3o/F%C3%B3rmulas_TeX",Nc="https://editor.codecogs.com/",Ha={id:"latex",globais(e){let o=null,t=e.imagemParaDataUri??(i=>Oo(e.win,i)),r=i=>X(e.doc,i);function n(){let i=o;if(!i)return;let c=i.texto.value;i.geracao+=1;let l=i.geracao;if(i.previa.replaceChildren(),i.pronta=!1,i.falhou=!1,c==="")return;let m=g("img",{src:`${Dc}${encodeURI(c)}`});i.previa.append(m),t(m.getAttribute("src")??"").then(x=>{o!==i||i.geracao!==l||(m.setAttribute("src",x),m.className="img-base64",i.pronta=!0)},()=>{o===i&&i.geracao===l&&(i.falhou=!0)})}function a(){let i=o;if(!i)return!1;let c=i.texto.value;if(c==="")return r("Digite a equa\xE7\xE3o"),!1;if(i.falhou)return r("N\xE3o foi poss\xEDvel carregar a imagem da equa\xE7\xE3o"),!1;let l=i.previa.querySelector("img");if(!i.pronta||!l)return r("Aguarde a equa\xE7\xE3o carregar e tente de novo"),!1;let m=i.ed,x=`<img class="img-base64" src="${ne(l.getAttribute("src")??"")}" alt="${ne(c)}">`;return e.adaptador.withEdit(m,()=>e.adaptador.insertHtml(m,x)),!0}function s(i){let c=e.adaptador.getInstance(i);if(!c)return;let l=g("textarea",{id:"MathText",rows:"4",placeholder:"\\frac{a}{b} + \\sqrt{x^2}",spellcheck:"false"});l.addEventListener("input",n);let m=qe({id:"latexPreview"},{vazio:"A equa\xE7\xE3o aparece aqui"});m.classList.add("papel");let x=te(e.doc,{titulo:"Inserir Equa\xE7\xE3o",aoFechar:()=>{o=null},conteudo:Qe(Se("Equa\xE7\xE3o em LaTeX",l),m,ce("Consulte o ",g("a",{href:Lc,target:"_blank",rel:"noopener noreferrer"},"Guia de edi\xE7\xE3o/F\xF3rmulas TeX")," para utilizar a linguagem LaTeX. Se preferir, utilize um ",g("a",{href:Nc,target:"_blank",rel:"noopener noreferrer"},"editor visual de equa\xE7\xF5es LaTeX"),"."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{a()&&x.fechar()}},"Inserir")))});o={ed:c,texto:l,previa:m,geracao:0,pronta:!1,falhou:!1};let v=String(e.win.getSelection?.()??"").trim();v!==""&&(l.value=v,n())}function d(){}return{updatePreviewLatex:n,openDialogLatex:s,getDialogLatex:d}}};var xo="https://legis.seipro.app/v1",Pc=50,_c={lei:"Lei","lei.complementar":"LC",decreto:"Dec","decreto.lei":"DecLei","medida.provisoria":"Mp","emenda.constitucional":"Ec","decreto.legislativo":"DecLeg",resolucao:"Res"};function Rc(e){let o=String(e??""),t=o.split(","),r=/(\d{4})\s*$/.exec(o);return t.length>1&&r?`${(t[0]??"").trim()}, de ${r[1]}`:o}function Oc(e){let o=String(e??"").replace(/\s+/g," ").trim();for(;/\s*\([^()]*\)$/.test(o);)o=o.replace(/\s*\([^()]*\)$/,"").trim();return!o||o===o.toUpperCase()?"":o}var zc=e=>ye(e)?e:"";function Qa(e){return{sigla:e.tipo==="constituicao"?"Cf":(_c[e.tipo??""]??String(e.tipo??"").replace(/[^A-Za-z]/g,""))+String(e.numero??"").replace(/[^0-9-]/g,""),titulo:e.titulo||e.titulo_curto||"",curto:e.titulo_curto||Rc(e.titulo),apelido:Oc(e.apelido),url:zc(e.url||(e.urn?`https://normas.leg.br/?urn=${e.urn}`:"")),ementa:e.ementa||"",revogada:e.situacao==="revogada"}}function Fa(e,o){let t=ne,r=o?t(e.curto||e.titulo):t(e.titulo)+(e.apelido?`&nbsp;(${t(e.apelido)})`:""),n=e.url?` href="${t(e.url)}" target="_blank"`:"";return`<a class="ancoraSei legisSeiPro" data-norma="${t(e.sigla)}" data-normafull="${t(e.titulo)}" data-index="0"${n}>${r}</a>`}async function $t(e,o,t){let r=new URLSearchParams({per_page:String(Pc)});for(let[d,i]of Object.entries(t))i!==""&&i!==null&&i!==void 0&&r.set(d,String(i));let n=await e(`${o}/normas?${r}`);if(!n.ok)throw new Error(`HTTP ${n.status}`);let a=await n.json(),s=(a?.itens??[]).map(Qa);return{total:a?.total??s.length,normas:s}}async function jt(e,o,t,r=!1){let n=[];for(let s of t){let d=String(s??"").trim().slice(0,60);d&&!n.includes(d)&&n.push(d)}let a={};if(!n.length)return a;try{let s=await e(`${o}/normas/resolver`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refs:n.slice(0,200)})});if(!s.ok){if(r)throw new Error(`HTTP ${s.status}`);return a}let d=await s.json();for(let[i,c]of Object.entries(d?.resultados??{}))c&&(a[i]=Qa(c))}catch(s){if(r)throw s}return a}var Bt=e=>({ano:"exato",ate:"ate",apos:"apos"})[e]??"exato";function Ht(e){let o=String(e??"").split(/[/-]/)[0]?.replace(/[^0-9]+/g,"");return o?Number.parseInt(o,10):""}function Ua(e){let o=String(e??"").toLowerCase();return/emenda constitucional|\bec\b/.test(o)?"emenda.constitucional":/decreto legislativo/.test(o)?"decreto.legislativo":/lei complementar|\blc\b/.test(o)?"lei.complementar":/decreto-lei|decreto lei|\bdl\b/.test(o)?"decreto.lei":/medida provis[o\u00f3]ria|\bmp\b/.test(o)?"medida.provisoria":/decreto|\bdec\b/.test(o)?"decreto":/\blei\b/.test(o)?"lei":""}var qc=[["",""],["Lei","lei"],["Lei Complementar","lei.complementar"],["Decreto","decreto"],["Decreto-Lei","decreto.lei"],["Medida Provis\xF3ria","medida.provisoria"],["Emenda Constitucional","emenda.constitucional"],["Decreto Legislativo","decreto.legislativo"]],$c=[["",""],["No ano","ano"],["At\xE9 o ano de...","ate"],["Ap\xF3s o ano de...","apos"]],jc=[["",""],["ANTAQ","Antaq"],["Cade","Cade"],["PRF","PRF"],["TSE","Tse"],["TRE RR","Trerr"],["TJ RR","TJRR"],["CNJ","CNJ"]],Bc=[["",""],["Acordo/Plano/Ato/Nota","acord"],["Ata e Certid\xF5es de Julgamento","atas"],["Constitui\xE7\xE3o Estadual","ce"],["Decreto Estadual","decest"],["Edital","Edit"],["Enunciado Administrativo","enumadm"],["Emenda Constitucional","ec"],["Emenda Regimental","er"],["Emendas","Emenda"],["Instru\xE7\xE3o Normativa","in"],["Instru\xE7\xE3o Normativa Conjunta","resconj"],["Lei Complementar Estadual","lce"],["Lei Estadual","leiest"],["Lei Municipal","leimun"],["Nota T\xE9cnica","nt"],["Orienta\xE7\xE3o Normativa","on"],["Portaria","port"],["Portaria Conjunta","portconj"],["Portaria Interministerial","portinter"],["Portaria Interinstitucional","portinst"],["Provimento","prov"],["Recomenda\xE7\xE3o","Rec"],["Regimento Interno","regim"],["Resolu\xE7\xE3o Normativa","rn"],["Resolu\xE7\xE3o","res"],["Resolu\xE7\xE3o Conjunta","resconj"],["S\xFAmula Administrativa","sum"]],Hc=[["",""],["C\xF3digo Brasileiro de Aeron\xE1utica","Lei7565/1986"],["C\xF3digo Brasileiro de Telecomunica\xE7\xF5es","Lei4117/1962"],["C\xF3digo Civil","Lei10406/2002"],["C\xF3digo Comercial","Lei556/1850"],["C\xF3digo de Defesa do Consumidor","Lei8078/1990"],["Constitui\xE7\xE3o Federal","Cf"],["C\xF3digo Florestal","Lei12651/2012"],["Consolida\xE7\xE3o das Leis do Trabalho","DecLei5452/1943"],["C\xF3digo de \xC1guas","Dec24643/1934"],["C\xF3digo Eleitoral","Lei4737/1965"],["C\xF3digo de Minas","DecLei227/1967"],["C\xF3digo Penal","DecLei2848/1940"],["C\xF3digo de Processo Civil","Lei13105/2015"],["C\xF3digo Penal Militar","DecLei1001/1969"],["C\xF3digo de Processo Penal","DecLei3689/1941"],["C\xF3digo de Processo Penal Militar","DecLei1002/1969"],["C\xF3digo de Tr\xE2nsito Brasileiro","Lei9503/1997"],["C\xF3digo Tribut\xE1rio Nacional","Lei5172/1966"],["Estatuto da Crian\xE7a e do Adolescente","Lei8069/1990"],["Estatuto da Cidade","Lei10257/2001"],["Estatuto do Desarmamento","Lei10826/2003"],["Estatuto do Idoso","Lei10741/2003"],["Estatuto da Igualdade Racial","Lei12288/2010"],["Estatuto do \xCDndio","Lei6001/1973"],["Estatuto da Juventude","Lei12852/2013"],["Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte","LC123/2006"],["Estatuto dos Militares","Lei6880/1980"],["Estatuto dos Museus","Lei11904/2009"],["Estatuto da Advocacia e da Ordem dos Advogados do Brasil (OAB)","Lei8906/1994"],["Estatuto da Pessoa com Defici\xEAncia","Lei13146/2015"],["Estatuto dos Refugiados","Lei9474/1997"],["Estatuto da Terra","Lei4504/1964"],["Estatuto de Defesa do Torcedor","Lei10671/2003"]],Ga="Servi\xE7o de legisla\xE7\xE3o indispon\xEDvel no momento. Tente novamente mais tarde.",Va="Nenhuma legisla\xE7\xE3o encontrada";function Qc(e){let o=e.replace(/(\r\n|\n|\r)/gm," ").trim();/[A-Z]/.test(o)&&o===o.toUpperCase()&&(o=o.charAt(0)+o.toLocaleLowerCase().slice(1));let t=o.length>170;return{curta:t?`${o.replace(/^(.{170}\S*)[\s\S]*/,"$1")}...`:o,completa:o,longa:t}}var Wa={id:"legis",globais(e){let o=e.adaptador,t=q=>X(e.doc,q),r=(q,O)=>(e.fetch??e.win.fetch.bind(e.win))(q,O),n=[],a=null,s=0,d=null;function i(q,O){jt(r,xo,q??[]).then(O)}function c(q,O){let B=O??o.getInstance();if(!B||!q)return;let V=o.findInBody(B,"a").some(W=>q.url&&W.getAttribute("href")===q.url||W.getAttribute("data-norma")===q.sigla),G=o.saveSelection(B);o.focus(B),G&&o.restoreSelection(B,G),o.withEdit(B,()=>{o.insertElement(B,Fa(q,V))})}function l(q,O){let B=O??d??o.getInstance();B&&jt(r,xo,[q],!0).then(V=>{let G=V[String(q??"").trim()];if(!G)return t(Va);c(G,B)},()=>t(Ga))}function m(q,O){let B=Qc(q.ementa),V=q.url?g("a",{class:"spro-link",href:q.url,target:"_blank",rel:"noopener noreferrer"},q.titulo," \u2197"):g("span",{},q.titulo),G=g("button",{type:"button",class:"spro-botao pequeno","data-legis-idx":String(O),onclick:()=>S(G)},"Adicionar"),W=y=>g("button",{type:"button",class:"spro-botao-texto",onclick:u=>C(u.currentTarget)},y),E=g("div",{class:q.revogada?"searchLegis_linha spro-resultado revogada":"searchLegis_linha spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},V,q.apelido?g("span",{class:"spro-resultado-apelido"},` (${q.apelido})`):null,q.revogada?g("span",{class:"spro-selo"},"Revogada"):null),G));return B.completa&&E.append(g("p",{class:"searchLegis_ementa spro-ementa"},`${B.curta} `,B.longa?W("mais"):null),g("p",{class:"searchLegis_ementafull spro-ementa",style:"display:none;"},`${B.completa} `,W("menos"))),E}let x=q=>g("div",{class:"spro-aviso-inline spro-resultado-aviso"},q);function v(q,O,B,V){n=O;let G=q.querySelector("#searchLegis_result");if(!G)return;let W=[];V&&W.push(x(V)),W.push(...O.map((y,u)=>m(y,u))),B>O.length?W.push(x(`Mostrando ${O.length} de ${B} resultados. Restrinja sua pesquisa.`)):O.length||W.push(x("Nenhum resultado encontrado :(")),G.replaceChildren(...W),G.style.display="";let E=q.querySelector("#searchLegis_load");E&&(E.style.display="none")}function b(q){let O=q.querySelector("#searchLegis_load");O&&(O.style.display="none"),t(Ga)}let p=(q,O)=>q.querySelector(`#${O}`)?.value??"",f=(q,O)=>{let B=q.querySelector("#searchLegis_load");B&&(B.style.display=O?"":"none")};function w(q){let O=q?.closest(".spro-legis")??e.doc.querySelector(".spro-legis");if(!O)return;let B=p(O,"legis_anoNorma").trim();f(O,!0);let V=O.querySelector("#searchLegis_result");V&&(V.style.display="none"),s+=1;let G=s;$t(r,xo,{q:p(O,"legis_termoNorma").trim(),tipo:p(O,"legis_tipoNorma"),numero:Ht(p(O,"legis_numeroNorma")),ano:B,periodo:B?Bt(p(O,"legis_periodoNorma")):""}).then(W=>G===s&&v(O,W.normas,W.total),()=>G===s&&b(O))}function k(q,O,B,V,G,W){f(q,!0),s+=1;let E=s;$t(r,xo,{tipo:O,numero:B,ano:V,periodo:V?Bt(G):""}).then(({normas:y,total:u})=>{E===s&&(f(q,!1),y.length===1&&u<=1?(a?.(),c(y[0],W)):y.length?v(q,y,u||y.length,`H\xE1 ${u||y.length} normas com esse n\xFAmero. Escolha abaixo ou informe o ano.`):t(Va))},()=>E===s&&b(q))}function S(q){let O=n[Number.parseInt(q?.getAttribute("data-legis-idx")??"",10)];if(!O)return;let B=d??void 0;a?.(),c(O,B)}function C(q){let O=q?.closest(".searchLegis_linha"),B=O?.querySelector(".searchLegis_ementa"),V=O?.querySelector(".searchLegis_ementafull");if(!B||!V)return;let G=B.style.display==="none";B.style.display=G?"":"none",V.style.display=G?"none":""}function D(q,O,B,V=!1){return Q(q,{para:O,largo:V},g("select",{id:O},...B.map(([G,W])=>g("option",{value:W},G===""?"Selecione\u2026":G))))}function R(q,O,B="text",V=!1){return Q(q,{para:O,largo:V},g("input",{type:B,id:O,autocomplete:"off"}))}function j(q){let O=q??o.getInstance();if(!O)return;n=[];let B=[["federal","Legisla\xE7\xE3o Federal"],["infra","Norma Infralegal"],["lista","Lista de Normas"]],V=g("span",{id:"searchLegis_load",class:"spro-dica",style:"display:none;"},"Pesquisando\u2026"),G={federal:g("div",{class:"spro-form"},le("duas",D("Tipo de legisla\xE7\xE3o","legis_tipoNorma",qc),R("N\xFAmero","legis_numeroNorma","number"),D("Per\xEDodo da publica\xE7\xE3o","legis_periodoNorma",$c),R("Ano da publica\xE7\xE3o","legis_anoNorma","number"),R("Palavras-chave do conte\xFAdo","legis_termoNorma","text",!0)),g("div",{class:"spro-barra fim"},V,g("button",{type:"button",id:"searchLegis_uiElement",class:"spro-botao",title:"Pesquisar",onclick:M=>w(M.currentTarget)},"Pesquisar")),g("div",{id:"searchLegis_result",class:"spro-resultados",style:"display:none;"})),infra:g("div",{class:"spro-form"},le("duas",D("Autoridade signat\xE1ria","legis_orgaoInfraNorma",jc),D("Tipo de legisla\xE7\xE3o","legis_tipoInfraNorma",Bc),R("N\xFAmero da norma","legis_numeroInfraNorma","number"))),lista:g("div",{class:"spro-form"},D("Nome da legisla\xE7\xE3o","legis_nomeNorma",Hc))},W=Ae("legis",B,G),E=W.selecionar,y=g("div",{class:"spro-form spro-legis"},W.barra,g("div",{},...W.paineis),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let M=p(y,"legis_tipoNorma"),L=Ht(p(y,"legis_numeroNorma")),T=p(y,"legis_tipoInfraNorma"),N=p(y,"legis_numeroInfraNorma"),_=p(y,"legis_nomeNorma");if(M!==""&&L!=="")return k(y,M,L,p(y,"legis_anoNorma").trim(),p(y,"legis_periodoNorma"),O);if(T!==""&&N!==""){let $=(N.includes("/")?N.split("/")[0]??"":N).replace(/[^0-9-]+/g,"");l(p(y,"legis_orgaoInfraNorma")+T+$,O)}else if(_!=="")l(_,O);else return t("Informe o tipo e o n\xFAmero da norma, ou escolha uma norma da lista.");a?.()}},"Inserir")));d=O;let u=te(e.doc,{titulo:"Adicionar link de legisla\xE7\xE3o",largura:640,conteudo:y,aoFechar:()=>{s+=1,d=null}});a=()=>u.fechar(),E("federal"),y.querySelector("#legis_tipoNorma")?.focus({preventScroll:!0});let h=o.getSelectedText(O)||"",A=Ua(h),I=y.querySelector("#legis_tipoNorma");if(A&&I&&(I.value=A),/\d/.test(h)){let M=h.includes("/")?h.split("/")[0]??"":h;M=h.includes(",")?h.split(",")[0]??"":M;let L=y.querySelector("#legis_numeroNorma");L&&(L.value=/\d/.test(M)?M.replace(/\D/g,""):"");let T=/(?:\/|\bde\s+)(\d{4})\b/.exec(h),N=y.querySelector("#legis_anoNorma");T&&N&&(N.value=T[1]??"")}try{let M=e.win;e.verifyOpcao("substituiselecao")&&typeof M.setChosenInCke=="function"&&M.setChosenInCke()}catch{}}return{resolverNormasLegisPro:i,sendLegisSEI:l,insertLegisSEI:S,getLegisSEI(q){let O=o.getInstance(q);O&&j(O)},getSearchLegisMore:C,getSearchLegis:w,getDialogLegisSEI:()=>{}}}};function Qt(e,o){let t=e.adaptador;return t.versao===5?t.getInstance():t.getAllInstances().find(r=>t.getBodyContainer(r)?.ownerDocument===o.ownerDocument)??t.getInstance()}function Ft(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelRange(e.editing.view.createRangeOn(t)):null}function to(e,o,t,r){let n=e.adaptador.versao===5?!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[r?.root?.rootName]?.somenteLeitura:e.adaptador.somenteLeitura(o);return n&&e.adaptador.recusarEscrita(),n}function Ya(e,o){return o.isConnected?!0:(X(e.doc,"O link n\xE3o est\xE1 mais no documento."),!1)}function Ka(e,o){if(!Ya(e,o))return!1;let t=Qt(e,o);if(!t)return!1;if(e.adaptador.versao===5){let r=t,n=Ft(r,o);return n?to(e,t,o,n)?!1:(r.model.change(a=>a.setSelection(n)),r.execute("unlink"),!0):(X(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return to(e,t,o,null)?!1:(e.adaptador.withEdit(t,()=>o.replaceWith(...Array.from(o.childNodes))),!0)}function Za(e,o,t,r){if(!Ya(e,o))return!1;let n=Qt(e,o);if(!n)return!1;if(e.adaptador.versao===5){let a=n,s=Ft(a,o);return s?to(e,n,o,s)?!1:(a.model.change(d=>{d.setSelection(s),a.model.insertContent(d.createText(t,{linkHref:r}))}),!0):(X(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return to(e,n,o,null)?!1:(e.adaptador.withEdit(n,()=>{o.setAttribute("href",r),o.setAttribute("data-cke-saved-href",r),o.textContent=t}),!0)}function Fc(e,o){let t=[],r=s=>{for(let d of Array.from(s.childNodes))d.nodeType===3?t.push(d):r(d)};r(e);let[n,...a]=t;if(!n){e.textContent=o;return}n.textContent=o;for(let s of a)s.parentNode?.removeChild(s)}function Ut(e,o){let t=0,r=[];for(let{a,texto:s}of o){let d=Qt(e,a);if(d)if(e.adaptador.versao===5){let i=Ft(d,a);if(!i||to(e,d,a,i))continue;r.push({a,texto:s,intervalo:i,ed:d})}else{if(to(e,d,a,null))continue;Fc(a,s),t+=1}}let n=r[0]?.ed;return n&&n.model.change(a=>{for(let{a:s,texto:d,intervalo:i}of[...r].reverse()){let c={},l=[...i.getItems?.()??[]].find(m=>typeof m.getAttributes=="function");if(l)for(let[m,x]of l.getAttributes())c[m]=x;c.linkHref=s.getAttribute("href")??"",a.remove(i),a.insertText(d,c,i.start),t+=1}}),t}var Uc="position:fixed;z-index:2147483000;display:flex;gap:10px;align-items:center;max-width:90%;padding:6px 12px;font:13px sans-serif;background:#fff;color:#1155cc;border:1px solid #ccc;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.2);",Ja=new WeakMap,Gc=e=>{let o=Ja.get(e);if(o)return o;let t={balao:null};return Ja.set(e,t),t},Vc=e=>e.length>50?`${e.replace(/^(.{50}[^\s]*).*/,"$1")}...`:e;function Xa(e){let o=Gc(e),t=v=>X(e.doc,v);function r(v){let b=o.balao;if(b){if(!v){let p=!1;try{p=b.el.matches(":hover")}catch{p=!1}if(p)return}b.el.remove(),o.balao=null}}function n(){if(o.balao)return o.balao.link;let v=e.adaptador.getInstance();return(v?e.adaptador.getSelectionElement(v):null)?.closest("a[href]")??null}async function a(v){try{await(e.areaDeTransferencia??e.win.navigator.clipboard).writeText(v),t("Link copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o link")}}function s(v,b){r(!0);let p=v?.closest?.("a[href]"),f=p?.getAttribute("href")??"";if(!p||!ye(f))return;let w=g("a",{href:f,target:"_blank",rel:"noopener noreferrer",title:p.textContent??"",style:"color:inherit;text-decoration:underline;"},g("strong",{},Vc(f))),k=(D,R,j)=>g("button",{type:"button",class:D,title:R,style:"background:none;border:0;color:#777;cursor:pointer;font:inherit;padding:0 2px;text-decoration:underline;",onclick:j},R),S=g("div",{class:"linkDisplayPro",style:Uc},w,k("spro-copiar","Copiar",()=>void a(f)),k("spro-editar","Editar",()=>l()),k("spro-remover","Remover",()=>d()));e.doc.body.append(S),o.balao={el:S,link:p};let C=p.getBoundingClientRect?.();if(C){let D=p.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),R=S.getBoundingClientRect?.().width??0,j=Math.max(8,Math.min(C.left+(D?.left??0),(e.win.innerWidth||0)-R-8));S.style.left=`${j}px`,S.style.top=`${C.bottom+(D?.top??0)+4}px`}}function d(v,b){let p=n();p&&(Ka(e,p),r(!0))}function i(v,b){let p=n()?.getAttribute("href");p&&ye(p)&&e.win.open(p,"_blank","noopener,noreferrer")}function c(v,b){let p=n()?.getAttribute("href");p&&a(p)}function l(){let v=n();if(!v)return;let b=g("input",{type:"text",id:"linkProNome",autocomplete:"off"}),p=g("input",{type:"text",id:"linkProUrl",placeholder:"https://",autocomplete:"off",spellcheck:"false"});b.value=v.textContent??"",p.value=v.getAttribute("href")??"";let f=te(e.doc,{titulo:"Editar link",conteudo:Qe(Se("Texto do link",b),Se("Endere\xE7o (URL)",p),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=p.value.trim(),k=b.value.trim()||w;if(w==="")return t("Digite um link");if(_t.test(w))return t("O link informado \xE9 inv\xE1lido.");Za(e,v,k,w)&&(r(!0),f.fechar())}},"Salvar")))})}function m(){e.adaptador.versao===5&&e.doc.addEventListener("mousedown",v=>{let b=v.target;if(!b||o.balao?.el.contains(b))return;let p=b.closest?.("a[href]");p&&b.closest(".ck-editor__editable_inline")&&e.checkOpcao("editarlinks")?s(p):r(!1)},!0)}return{globais:{showLinkTips:s,hideLinkTips:v=>r(!1),openLinkPro:i,removeLinkPro:d,copyLinkPro:c,editLinkPro:v=>l(),openDialogLinkPro:l,getDialogLinkPro:()=>{}},iniciar:m}}var ei={id:"link-pro",globais:e=>Xa(e).globais,iniciar:e=>Xa(e).iniciar()};var Gt=300,qo={pausa:500,assentar:900,espia:150,limiteDialogo:8e3},Wc="\\d[\\d.\\-]{3,}\\d\\/(?:19|20)\\d{2}-\\d{2}",Yc="00000.000000/0000-00",oi="Converter n\xFAmeros SEI em links";function Kc(e){return String(e).replace(/\d+|\D/g,o=>/\d/.test(o)?`\\d{${o.length}}`:o.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"))}function Zc(e){return new RegExp(`\\b(${e.map(o=>`\\d{${o}}`).join("|")})\\b`,"g")}function Jc(e){return new RegExp(`(?<![\\w./]|\\d-)(?:${e.join("|")})(?![\\w]|[./-]\\d)`,"g")}function Xc(e,o){let t=[];o.processo.lastIndex=0;for(let n=o.processo.exec(e);n!==null;n=o.processo.exec(e))t.push({numero:n[0],tipo:"processo",proprio:n[0]===o.processoAtual,inicio:n.index,fim:n.index+n[0].length});let r=t.slice();o.documento.lastIndex=0;for(let n=o.documento.exec(e);n!==null;n=o.documento.exec(e)){let a=n.index,s=a+n[0].length;r.some(d=>a<d.fim&&s>d.inicio)||t.push({numero:n[0],tipo:"documento",proprio:!1,inicio:a,fim:s})}return t.sort((n,a)=>n.inicio-a.inicio)}function Vt(e){let o={};for(let t of e)o[t.numero]=(o[t.numero]??0)+1;return o}function ed(e,o,t){let r=e.slice(Math.max(0,o-40),o).replace(/\s+/g," "),n=e.slice(t,t+40).replace(/\s+/g," ");return`${o>40?"...":""}${r}\u2039${e.slice(o,t)}\u203A${n}${t+40<e.length?"...":""}`}function od(e){let o=[],t=n=>{let a=n.pai??n.no,s=o.indexOf(a);return s===-1&&(o.push(a),s=o.length-1),s};return e.map(n=>({oc:n,chave:t(n)})).sort((n,a)=>n.chave!==a.chave?n.chave-a.chave:a.oc.inicio-n.oc.inicio).map(n=>n.oc)}var ti=e=>e===1?"n\xFAmero":"n\xFAmeros";function ri(e){return typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked")}function ni(e,o){e.checked=o,o?e.setAttribute("checked","checked"):e.removeAttribute("checked")}var Wt=e=>new Promise(o=>setTimeout(o,e)),$o=(e,o)=>String(e).slice(0,o),ai={id:"link-sei-lote",globais(e){let o=e.adaptador,t=e.win,r=E=>X(e.doc,E),n=()=>o.versao===5,a=!1,s=()=>e.win.location?.search??"";function d(){let E=t.dadosProcessoPro??{};if(E.propProcesso)return E;try{let y=new URLSearchParams(s()).get("id_procedimento"),u=typeof t.sessionStorageRestorePro=="function"?t.sessionStorageRestorePro("dadosSessionProcessoPro"):null;if(y&&Array.isArray(u)){for(let h of u)if(h?.propProcesso&&String(h.propProcesso.hdnIdProcedimento)===y)return h}}catch{}return E}function i(){let E=[],y=d().listDocumentos;for(let u of Array.isArray(y)?y:[]){let h=String(u?.nr_sei??"").replace(/\D/g,"");h.length>=5&&h.length<=12&&!E.includes(h.length)&&E.push(h.length)}return E.length?E.sort((u,h)=>u-h):[7,8]}function c(){let E=d().propProcesso;return E?String(E.txtProtocoloExibir||E.hdnProtocoloFormatado||"").trim():""}function l(){let E=c(),y=[Wc];E.replace(/\D/g,"").length>=8&&y.unshift(Kc(E));let u=i();return{tamanhos:u,processoAtual:E,exemploProcesso:E||Yc,documento:Zc(u),processo:Jc(y)}}let m=(E,y)=>Xc(E,y).map(u=>({...u,trecho:ed(E,u.inicio,u.fim)}));function x(E){let y=[];try{y=Array.from(E.model.document.getRootNames())}catch{return[]}let u=e.win.INFRA_EDITOR_CONFIG?.rootsAttributes;return y.filter(h=>{if(h==="$graveyard"||u?.[h]?.somenteLeitura)return!1;let A=null;try{A=E.ui?.getEditableElement?.(h)}catch{A=null}return A??=e.doc.getElementById(h),!A?.classList.contains("ck-read-only")})}function v(E,y){let u=[];for(let h of x(E)){let A=E.model.document.getRoot(h);if(!A)continue;let I=E.model.createRangeIn(A).getItems();for(let M=I.next();!M.done;M=I.next()){let L=M.value;if(!L.is?.("$textProxy"))continue;let T=L.textNode?.parent,N=L.startOffset??0;for(let _ of m(String(L.data??""),y))u.push({..._,pai:T,inicio:N+_.inicio,fim:N+_.fim})}}return u}function b(E){let y=o.getAllInstances().filter(u=>!o.somenteLeitura(u)&&!!o.getBodyContainer(u));return y.length?y:o.somenteLeitura(E)?[]:[E]}function p(E,y){for(let u of Array.from(E.childNodes))if(u.nodeType===3)y.push(u);else if(u.nodeType===1){let h=u.tagName.toLowerCase();h!=="a"&&h!=="script"&&h!=="style"&&p(u,y)}}function f(E,y){let u=[];for(let h of b(E)){let A=o.getBodyContainer(h);if(!A?.ownerDocument)continue;let I=[];p(A,I);for(let M of I)for(let L of m(M.nodeValue??"",y))u.push({...L,inst:h,no:M})}return u}let w=(E,y)=>n()?v(E,y):f(E,y);function k(E){return n()?x(E).length===0:b(E).length===0}async function S(E){let y=t.INFRA_EDITOR_CONFIG?.sei?.urlBuscarProtocoloSei;if(!y)return{erro:"O SEI n\xE3o exp\xF4s o endere\xE7o de consulta de protocolo"};try{let u=new URLSearchParams(s()),h=`idProtocoloDigitado=${encodeURIComponent(E)}&idProcedimento=${encodeURIComponent(u.get("id_procedimento")??"")}&idDocumento=${encodeURIComponent(u.get("id_documento")??"")}`,I=await(e.fetch??e.win.fetch.bind(e.win))(new URL(y,e.win.location.href).href,{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"},body:h}),M=new TextDecoder("iso-8859-1").decode(await I.arrayBuffer()),L=new e.win.DOMParser().parseFromString(M,"text/xml"),T=L.querySelector("erro");if(T)return{erro:T.getAttribute("descricao")||"Protocolo n\xE3o encontrado."};let N={};for(let _ of Array.from(L.querySelectorAll("complemento")))N[_.getAttribute("nome")??""]=_.textContent??"";return N.IdProtocolo?{idProtocolo:N.IdProtocolo,formatado:N.ProtocoloFormatado||E,identificacao:N.Identificacao||""}:{erro:"Resposta do SEI sem o identificador do protocolo"}}catch(u){return{erro:`Falha ao consultar o SEI: ${$o(u,80)}`}}}async function C(E,y){let u=await S(y.numero);return u.erro||E.model.change(h=>{let A=h.createRange(h.createPositionAt(y.pai,y.inicio),h.createPositionAt(y.pai,y.fim)),I=h.createElement("SEILink",{id:`lnkSei${u.idProtocolo}`,text:u.formatado??y.numero});h.remove(A),h.insert(I,h.createPositionAt(y.pai,y.inicio))}),u}function D(E,y){let u=y.inst??E,h=t.CKEDITOR?.dom;if(!h||!y.no)throw new Error("CKEditor 4 indispon\xEDvel");u.focus();let A=new h.range(u.document),I=new h.text(y.no);A.setStart(I,y.inicio),A.setEnd(I,y.fim),u.getSelection()?.selectRanges([A]),o.execCommand(y.inst??E,"linkseiDialog")}async function R(){let E=Date.now()+qo.limiteDialogo,y=()=>{try{return t.CKEDITOR?.dialog?.getCurrent()??null}catch{return null}};for(;y()&&Date.now()<=E;)await Wt(qo.espia);try{y()?.hide()}catch{}}async function j(E){let y=t.alert,u=[];t.alert=h=>{u.push(String(h))};try{return{resultado:await E(),avisos:u}}finally{t.alert=y}}function q(E,y,u,h,A){let I=Vt(w(E,l()));for(let N of Object.keys(A))I[N]&&(I[N]=Math.max(0,I[N]-(A[N]??0)));let M=new Set(u.map(N=>N.numero)),L=h.length?String(h[0]).replace(/\s+/g," ").trim():"O SEI n\xE3o converteu este n\xFAmero",T=0;for(let N of y)(I[N.numero]??0)>0&&(I[N.numero]=(I[N.numero]??0)-1,T++,M.has(N.numero)||(u.push({numero:N.numero,motivo:L}),M.add(N.numero)));return{total:y.length,falhas:u,semLink:T}}async function O(E,y,u){let h=od(y),A=[],I=async()=>{for(let M of h){if(n()){let L=await C(E,M);L.erro&&A.push({numero:M.numero,motivo:L.erro})}else try{D(E,M),await R()}catch(L){A.push({numero:M.numero,motivo:$o(L,90)})}await Wt(qo.pausa)}};try{let M=await j(I);return await Wt(qo.assentar),q(E,h,A,M.avisos,u)}catch(M){return q(E,h,A.concat([{numero:"-",motivo:$o(M,90)}]),[],u)}}function B(E,y){let u=0,h=0;for(let I of E)I.tipo==="processo"&&h++;u=E.length-h;let A=[];return u&&A.push(g("strong",{},String(u)),` de documento (${y.tamanhos.join(" ou ")} d\xEDgitos, como os documentos deste processo)`),h&&(A.length&&A.push(" e "),A.push(g("strong",{},String(h))," de processo")),A}function V(E){let y=E.total-E.semLink,u=A=>`${A} ${A===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}`;if(!E.falhas.length){r(`${u(y)} em link.`);return}let h=g("div",{class:"spro-resultados",id:"linkSeiLoteFalhas"},...E.falhas.map(A=>g("div",{class:"spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},A.numero,g("span",{class:"spro-selo aviso"},A.motivo))))));te(e.doc,{titulo:oi,largura:560,conteudo:re(g("div",{id:"linkSeiLoteResumo"},ce(`${y} de ${E.total} ${E.total===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}.`)),g("p",{class:"spro-subtitulo"},"Ficaram sem link"),h)})}function G(E,y,u,h,A){let I=y.some(J=>J.proprio),M=y.map((J,me)=>fe({class:"linkSeiLoteItem","data-i":String(me),...J.proprio?{}:{checked:"checked"}},g("span",{class:"spro-item-corpo"},g("b",{},J.numero),g("small",{},J.proprio?"este processo":J.tipo),g("span",{class:"spro-trecho"},J.trecho)))),L=g("div",{class:"spro-checklist",id:"linkSeiLoteLista"},...M),T=()=>Array.from(L.querySelectorAll("input.linkSeiLoteItem")),N=g("span",{id:"linkSeiLoteContagem",class:"spro-dica"}),_=()=>{let J=T().filter(ri).length;N.textContent=`${J} de ${y.length} marcados`};L.addEventListener("change",_),_();let $=Oe("Marcar todos",()=>{for(let J of T())ni(J,!0);_()},{id:"linkSeiLoteTodos"}),F=Oe("Desmarcar todos",()=>{for(let J of T())ni(J,!1);_()},{id:"linkSeiLoteNenhum"}),Z=g("button",{type:"button",class:"spro-botao primario",id:"linkSeiLoteConverter"},"Converter"),oe=re(ce("Encontrei ",g("strong",{},String(y.length)),` ${ti(y.length)} neste texto: `,...B(y,u),"."),ce(`Desmarque o que n\xE3o for documento ou processo do SEI.${I?" O n\xFAmero deste pr\xF3prio processo vem desmarcado.":""} Cada n\xFAmero marcado \xE9 uma consulta ao servidor.`),A>0?ce(`Foram listadas as primeiras ${Gt} ocorr\xEAncias; converta e abra de novo para tratar as ${A} restantes.`):null,g("div",{class:"spro-barra"},g("div",{class:"spro-linha"},$,F),N),L,g("div",{class:"spro-barra fim"},Z));oe.id="linkSeiLoteBox";let ie=te(e.doc,{titulo:oi,largura:620,conteudo:oe});Z.addEventListener("click",()=>{let J=T().filter(ri).map(ae=>y[Number.parseInt(ae.getAttribute("data-i")??"",10)]).filter(ae=>!!ae);if(ie.fechar(),!J.length)return;let me=Vt(J),ue={};for(let ae of Object.keys(h))ue[ae]=(h[ae]??0)-(me[ae]??0);a=!0,r(`Convertendo ${J.length} ${ti(J.length)}...`),O(E,J,ue).then(V).catch(ae=>r(`N\xE3o foi poss\xEDvel converter: ${$o(ae,90)}`)).finally(()=>{a=!1})})}function W(E){let y=o.getInstance(E);if(!y)return;if(a){r("J\xE1 h\xE1 uma convers\xE3o em andamento. Aguarde o fim para iniciar outra.");return}if(k(y)){o.recusarEscrita();return}let u=l(),h=w(y,u);if(!h.length){r(`Nenhum n\xFAmero de documento (${u.tamanhos.join(" ou ")} d\xEDgitos) ou de processo (como ${u.exemploProcesso}) foi encontrado no texto. Os que j\xE1 s\xE3o link n\xE3o entram na conta.`);return}let A=Vt(h),I=Math.max(0,h.length-Gt);I&&(h=h.slice(0,Gt)),G(y,h,u,A,I)}return{converterNumerosSeiEmLotePro:W}}};var ii="spro_estilos_frequentes_v1";function ro(e){if(!e)return{};try{let o=e.getItem(ii);if(!o)return{};let t=JSON.parse(o);if(!t||typeof t!="object"||Array.isArray(t))return{};let r={};for(let[n,a]of Object.entries(t))if(typeof a=="number"&&a>0)r[n]={count:Math.floor(a),last:0};else if(a&&typeof a=="object"){let s=a;typeof s.count=="number"&&s.count>0&&(r[n]={count:Math.floor(s.count),last:typeof s.last=="number"?s.last:0})}return r}catch{return{}}}function no(e,o,t=Date.now()){let r=String(e??"").trim();if(!r||!o)return;let n=ro(o);n[r]={count:(n[r]?.count??0)+1,last:t};try{o.setItem(ii,JSON.stringify(n))}catch{}}function yo(e,o,t=8){let r=[],n=new Set;for(let c of e){let l=String(c??"").trim();!l||n.has(l)||(n.add(l),r.push(l))}let a=new Map(r.map((c,l)=>[c,l])),s=t>0?r.filter(c=>(o[c]?.count??0)>0):[];s.sort((c,l)=>{let m=o[c],x=o[l];return x.count-m.count||x.last-m.last||(a.get(c)??0)-(a.get(l)??0)});let d=s.slice(0,t),i=new Set(d);return{frequentes:d,outros:r.filter(c=>!i.has(c))}}var de="spro-mini-toolbar",si="seipro-mini-toolbar-css",ao=8,li=10,td=160,jo={left:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],center:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],right:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],justify:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]]},io={seta:{formas:[["path",{d:"m6 9 6 6 6-6"}]],traco:"2"},outdent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m7 9.5-3 2.5 3 2.5"}]]},indent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m4 9.5 3 2.5-3 2.5"}]]},numberedList:{formas:[["path",{d:"M10 6h10M10 12h10M10 18h10"}],["path",{d:"M4 6h1.5v4M4 10h3M4 15.5c0-.8.7-1.5 1.5-1.5s1.5.6 1.5 1.4c0 1-3 2.6-3 2.6h3"}]]},bulletedList:{formas:[["path",{d:"M9 6h11M9 12h11M9 18h11"}],["circle",{cx:"5",cy:"6",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"12",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"18",r:"1.1",fill:"currentColor",stroke:"none"}]]},bold:{formas:[["path",{d:"M7 5h6a3.5 3.5 0 0 1 0 7H7z"}],["path",{d:"M7 12h7a3.5 3.5 0 0 1 0 7H7z"}]],traco:"2.2"},italic:{formas:[["path",{d:"M10 5h8M6 19h8M14 5l-4 14"}]],traco:"1.9"},underline:{formas:[["path",{d:"M7 5v6a5 5 0 0 0 10 0V5"}],["path",{d:"M5 19h14"}]]},left:{formas:jo.left},center:{formas:jo.center},right:{formas:jo.right},justify:{formas:jo.justify},corTexto:{formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#cc0000",stroke:"none"}]],traco:"2"},corFundo:{formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#f1c232",stroke:"none"}]]}},rd=[{nome:"Autom\xE1tico",valor:""},{nome:"Preto",valor:"#000000"},{nome:"Cinza escuro",valor:"#434343"},{nome:"Cinza",valor:"#666666"},{nome:"Vermelho escuro",valor:"#990000"},{nome:"Vermelho",valor:"#cc0000"},{nome:"Laranja",valor:"#e69138"},{nome:"Verde",valor:"#38761d"},{nome:"Azul",valor:"#1155cc"},{nome:"Azul escuro",valor:"#0b5394"},{nome:"Roxo",valor:"#674ea7"}],nd=[{nome:"Sem cor",valor:""},{nome:"Amarelo",valor:"#ffff00"},{nome:"Amarelo suave",valor:"#fff2cc"},{nome:"Verde suave",valor:"#d9ead3"},{nome:"Ciano suave",valor:"#d0e0e3"},{nome:"Azul suave",valor:"#cfe2f3"},{nome:"Roxo suave",valor:"#d9d2e9"},{nome:"Rosa suave",valor:"#f4cccc"},{nome:"Cinza claro",valor:"#e6e6e6"}],ko={bold:{ck5:"bold",ck4:"bold",titulo:"Negrito"},italic:{ck5:"italic",ck4:"italic",titulo:"It\xE1lico"},underline:{ck5:"underline",ck4:"underline",titulo:"Sublinhado"},numberedList:{ck5:"numberedList",ck4:"numberedlist",titulo:"Lista numerada"},bulletedList:{ck5:"bulletedList",ck4:"bulletedlist",titulo:"Lista com marcadores"},outdent:{ck5:"outdent",ck4:"outdent",titulo:"Diminuir recuo"},indent:{ck5:"indent",ck4:"indent",titulo:"Aumentar recuo"}};function ad(e,o,t,r,n){let a=o||260,s=t||70,d=e.left+e.width/2-a/2;d=Math.max(ao,Math.min(d,Math.max(ao,r-a-ao)));let i=e.top-s-li,c=i>=ao?i:Math.min(e.bottom+li,Math.max(ao,n-s-ao));return{left:Math.round(d),top:Math.round(c)}}var id=[`#${de} { --mb-fundo: var(--spro-fundo, #ffffff); --mb-hover: var(--spro-fundo-3, #edf2fa); --mb-ativo-fundo: var(--spro-destaque-medio, #d3e3fd); --mb-ativo-cor: var(--spro-destaque, #0b57d0); --mb-texto: var(--spro-texto, #202124); --mb-suave: var(--spro-suave, #5f6368); --mb-borda: var(--spro-borda, #dadce0); position: fixed; z-index: calc(var(--ck-z-panel, 1000) - 1); display: none; flex-direction: column; gap: 3px; padding: 5px 6px; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 12px; box-shadow: 0 6px 22px rgba(0,0,0,.16); font: 500 12px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; user-select: none; }`,`html.dark-mode #${de}, .dark-mode #${de}, [data-spro-tema="escuro"] #${de} { --mb-fundo: var(--spro-fundo, #1f242b); --mb-hover: var(--spro-fundo-3, #2d343e); --mb-ativo-fundo: var(--spro-destaque-medio, rgba(121,172,255,.22)); --mb-ativo-cor: var(--spro-destaque, #79acff); --mb-texto: var(--spro-texto, #e6edf3); --mb-suave: var(--spro-suave, #9aa4b2); --mb-borda: var(--spro-borda, #363e49); box-shadow: 0 8px 24px rgba(0,0,0,.45); }`,`#${de}.spro-mb-visivel { display: flex; }`,`#${de} .spro-mb-linha { display: flex; align-items: center; gap: 2px; }`,`#${de} .spro-mb-sep { width: 1px; height: 18px; background: var(--mb-borda); margin: 0 3px; flex: none; }`,`#${de} .spro-mb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 3px; height: 28px; min-width: 28px; padding: 0 5px; border: 1px solid transparent; border-radius: 7px; background: transparent; color: var(--mb-texto); cursor: pointer; font: inherit; }`,`#${de} .spro-mb-btn:hover:not(:disabled) { background: var(--mb-hover); }`,`#${de} .spro-mb-btn:disabled { opacity: .4; cursor: default; }`,`#${de} .spro-mb-btn.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${de} .spro-mb-btn svg { width: 16px; height: 16px; flex: none; }`,`#${de} .spro-mb-btn svg.spro-mb-caret { width: 11px; height: 11px; opacity: .75; }`,`#${de} .spro-mb-estilo { min-width: 118px; max-width: 156px; justify-content: space-between; padding: 0 7px; border-color: var(--mb-borda); border-radius: 8px; }`,`#${de} .spro-mb-estilo-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; flex: 1; }`,`#${de} .spro-mb-popover { position: absolute; top: calc(100% + 5px); left: 0; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.2); padding: 6px; }`,`#${de}.spro-mb-embaixo .spro-mb-popover { top: auto; bottom: calc(100% + 5px); }`,`#${de} .spro-mb-lista-estilos { width: 240px; max-height: 240px; overflow-y: auto; overscroll-behavior: contain; }`,`#${de} .spro-mb-grupo-titulo { display: block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--mb-suave); padding: 6px 8px 3px; }`,`#${de} .spro-mb-item-estilo { display: block; box-sizing: border-box; width: 100%; min-height: 28px; margin: 1px 0; text-align: left; border: 0; border-radius: 6px; background: transparent; color: var(--mb-texto); padding: 5px 8px; font: 400 12.5px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`,`#${de} .spro-mb-item-estilo:hover, #${de} .spro-mb-item-estilo:focus-visible { background: var(--mb-hover); }`,`#${de} .spro-mb-item-estilo.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${de} .spro-mb-grade-cores { display: grid; grid-template-columns: repeat(5, 22px); gap: 5px; }`,`#${de} .spro-mb-cor { width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--mb-borda); cursor: pointer; padding: 0; }`,`#${de} .spro-mb-cor-limpar { grid-column: 1 / -1; height: 24px; border-radius: 6px; border: 1px solid var(--mb-borda); background: transparent; color: var(--mb-texto); font-size: 11px; cursor: pointer; }`,`#${de} .spro-mb-alinhar { display: flex; gap: 3px; }`].join(`
`);function sd(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function ci(e,o,t){try{if(e===5){let n=o?.commands?.get?.(ko[t].ck5);return{habilitado:!!n?.isEnabled,ativo:!!n?.value}}let r=o?.getCommand?.(ko[t].ck4);return!r||o.readOnly?{habilitado:!1,ativo:!1}:{habilitado:r.state!==0,ativo:r.state===1}}catch{return{habilitado:!1,ativo:!1}}}function mi(e){let o=[];try{e?.getStylesSet?.(t=>{Array.isArray(t)&&(o=t)})}catch{}return o.filter(t=>typeof t?.name=="string"&&t.name.trim())}function di(e,o){let t={nomes:[],atual:"",habilitado:!1};try{if(e.adaptador.versao===5){let d=o?.commands?.get?.("estilo"),i=sd(o,"EstiloEditing");if(d&&i?.getEstilosPermitidos){let m=o.model.document.selection.anchor?.root?.rootName,x=i.getEstilosPermitidos(m).map(v=>v.nome);return{nomes:x,atual:typeof d.value=="string"?d.value:"",habilitado:!!d.isEnabled&&x.length>0}}let c=o?.commands?.get?.("style"),l=o?.config?.get?.("style.definitions");if(c&&Array.isArray(l)){let m=l.map(v=>v?.name).filter(v=>typeof v=="string"&&!!v),x=Array.isArray(c.value)&&typeof c.value[0]=="string"?c.value[0]:"";return{nomes:m,atual:x,habilitado:!!c.isEnabled&&m.length>0}}return t}let r=mi(o),a=(e.adaptador.getSelectionParagraph(o)?.getAttribute("class")??"").trim().split(/\s+/)[0]??"",s=a?r.find(d=>d.attributes?.class===a)?.name??a:"";return{nomes:r.map(d=>d.name),atual:s,habilitado:!o?.readOnly&&r.length>0}}catch{return t}}function ld(e,o,t){try{if(e.adaptador.versao===5){let s=o?.commands?.get?.("estilo");if(s)return s.isEnabled?(o.execute("estilo",t),o.editing?.view?.focus?.(),s.value===t):!1;let d=o?.commands?.get?.("style");return d?.isEnabled?(o.execute("style",{styleName:t}),o.editing?.view?.focus?.(),Array.isArray(d.value)&&d.value.includes(t)):!1}if(o?.readOnly)return!1;let r=mi(o).find(s=>s.name===t);if(!r)return!1;e.adaptador.withEdit(o,()=>e.adaptador.applyStyle(o,r));let n=r.attributes?.class,a=!n||(e.adaptador.getSelectionParagraph(o)?.classList.contains(n)??!1);return a&&e.verifyOpcao("estilosfrequentes")&&no(t,e.win.localStorage),a}catch{return!1}}function cd(e,o,t,r){if(e.adaptador.versao===5){if(!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled)return;o.execute(t==="fundo"?"fontBackgroundColor":"fontColor",r?{value:r}:{});return}let n=e.win.CKEDITOR?.style;if(!n||o?.readOnly)return;let a=t==="fundo"?"background-color":"color";e.adaptador.withEdit(o,()=>{r?o.applyStyle(new n({element:"span",styles:{[a]:r}})):o.removeStyle(new n({element:"span",styles:{[a]:"#(color)"}},{color:"inherit"}))})}function ui(e,o,t){try{if(e.adaptador.versao===5)return!!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled;let r=t==="fundo"?"BGColor":"TextColor";return!o?.readOnly&&!!e.win.CKEDITOR?.style&&!!(o?.ui?.items?.[r]??o?.ui?.get?.(r))}catch{return!1}}var pi="http://www.w3.org/2000/svg";function dd(e){let o=e.doc,t=e.adaptador,r=null,n=null,a=null,s=null,d=null,i=!1,c=[],l=new WeakSet,m=!1;function x(){!i||m||(m=!0,setTimeout(()=>{if(m=!1,!!i)try{C()}catch{}},0))}function v(E){if(!(!E||typeof E!="object"||l.has(E)))try{t.on(E,"change",x),l.add(E)}catch{}}function b(E,y){let u=o.createElementNS(pi,"svg"),h={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":E.traco??"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false"};y&&(h.class=y);for(let[A,I]of Object.entries(h))u.setAttribute(A,I);for(let[A,I]of E.formas){let M=o.createElementNS(pi,A);for(let[L,T]of Object.entries(I))M.setAttribute(L,T);u.appendChild(M)}return u}function p(E){E.addEventListener("mousedown",y=>{y.preventDefault(),y.stopPropagation()})}function f(E,y,u,h="",A=!1){let I=o.createElement("button");return I.type="button",I.className=`spro-mb-btn${h?` ${h}`:""}`,I.title=E,I.setAttribute("aria-label",E),p(I),I.addEventListener("click",M=>{M.preventDefault(),M.stopPropagation(),I.disabled||u(I)}),y&&I.appendChild(b(y)),A&&I.appendChild(b(io.seta,"spro-mb-caret")),I}function w(){n?.remove(),n=null}function k(E,y){let u=n?.__ancora===E;if(w(),u||!r)return;let h=o.createElement("div");h.className="spro-mb-popover",h.__ancora=E,p(h),y(h),r.appendChild(h),n=h;let A=Math.max(0,(r.offsetWidth||0)-(h.offsetWidth||0));h.style.left=`${Math.min(E.offsetLeft||0,A)}px`}function S(){if(!a||!s)return;let E=di(e,d);a.textContent=E.atual||"Estilo",s.disabled=!E.habilitado}function C(){for(let E of c)E();S()}function D(E){w();let{habilitado:y}=ci(t.versao,d,E);if(y){try{t.versao===5?d.execute(ko[E].ck5):d.execCommand(ko[E].ck4)}catch(u){console.warn("[SEIPro] mini barra:",u)}C()}}function R(E){let y=f(ko[E].titulo,io[E],()=>D(E));return y.dataset.comando=E,c.push(()=>{let u=ci(t.versao,d,E);y.disabled=!u.habilitado,y.classList.toggle("is-active",u.ativo),y.setAttribute("aria-pressed",String(u.ativo))}),y}function j(E){k(E,y=>{let u=o.createElement("div");u.className="spro-mb-lista-estilos",u.setAttribute("role","listbox");let{nomes:h,atual:A}=di(e,d),I=e.verifyOpcao("estilosfrequentes")?yo(h,ro(e.win.localStorage)):{frequentes:[],outros:h},M=(L,T)=>{if(T.length){if(L){let N=o.createElement("div");N.className="spro-mb-grupo-titulo",N.textContent=L,u.appendChild(N)}for(let N of T){let _=o.createElement("button");_.type="button",_.className=`spro-mb-item-estilo${N===A?" is-active":""}`,_.setAttribute("role","option"),_.textContent=N,_.title=N,p(_),_.addEventListener("click",$=>{$.preventDefault(),$.stopPropagation(),w(),ld(e,d,N)&&C()}),u.appendChild(_)}}};I.frequentes.length?(M("Mais usados",I.frequentes),M("Demais estilos",I.outros)):M("",I.outros),y.appendChild(u)})}function q(E,y){k(E,u=>{let h=o.createElement("div");h.className="spro-mb-grade-cores";for(let A of y==="fundo"?nd:rd){let I=o.createElement("button");I.type="button",A.valor?(I.className="spro-mb-cor",I.style.backgroundColor=A.valor,I.title=A.nome,I.setAttribute("aria-label",A.nome)):(I.className="spro-mb-cor-limpar",I.textContent=A.nome),p(I),I.addEventListener("click",M=>{M.preventDefault(),M.stopPropagation(),w(),cd(e,d,y,A.valor)}),h.appendChild(I)}u.appendChild(h)})}function O(E){let y=[["left","Alinhar \xE0 esquerda"],["center","Centralizar"],["right","Alinhar \xE0 direita"],["justify","Justificar"]];k(E,u=>{let h=o.createElement("div");h.className="spro-mb-alinhar";for(let[A,I]of y)h.appendChild(f(I,io[A],()=>{w(),e.win.setAlignText?.(null,A)}));u.appendChild(h)})}function B(){if(r?.isConnected)return r;if(!o.getElementById(si)){let L=o.createElement("style");L.id=si,L.textContent=id,(o.head||o.documentElement).appendChild(L)}c.length=0;let E=o.createElement("div");E.id=de,E.setAttribute("data-spro-ui",""),E.setAttribute("role","toolbar"),E.setAttribute("aria-label","Formata\xE7\xE3o r\xE1pida"),p(E);let y=()=>{let L=o.createElement("span");return L.className="spro-mb-sep",L},u=o.createElement("div");u.className="spro-mb-linha",s=f("Estilo do par\xE1grafo",null,L=>j(L),"spro-mb-estilo",!0),a=o.createElement("span"),a.className="spro-mb-estilo-txt",a.textContent="Estilo",s.insertBefore(a,s.firstChild),u.append(s,y(),R("outdent"),R("indent"),y(),R("numberedList"),R("bulletedList"));let h=o.createElement("div");h.className="spro-mb-linha";let A=f("Alinhar texto",io.justify,L=>O(L),"",!0);c.push(()=>{A.disabled=typeof e.win.setAlignText!="function"});let I=f("Cor de fundo",io.corFundo,L=>q(L,"fundo"),"",!0),M=f("Cor do texto",io.corTexto,L=>q(L,"texto"),"",!0);return c.push(()=>{I.disabled=!ui(e,d,"fundo"),M.disabled=!ui(e,d,"texto")}),h.append(R("bold"),R("italic"),R("underline"),y(),A,y(),I,M),E.append(u,h),o.body.appendChild(E),r=E,E}function V(){w(),r?.classList.remove("spro-mb-visivel"),i=!1}function G(E,y){d=E,v(E);let u=B();w(),C(),u.classList.add("spro-mb-visivel");let h=e.win.innerWidth||1200,A=e.win.innerHeight||800,I=ad(y,u.offsetWidth||268,u.offsetHeight||72,h,A);u.style.left=`${I.left}px`,u.style.top=`${I.top}px`,u.classList.toggle("spro-mb-embaixo",I.top>A/2),i=!0}function W(E){let y=E===o?e.win.getSelection?.():E.getSelection?.();if(!y||y.rangeCount===0||y.isCollapsed||!String(y).trim())return null;let u=y.anchorNode,h=u?.nodeType===1?u:u?.parentElement??null;if(!h)return null;let A=null,I=null;if(t.versao===5){if(!h.closest(".ck-editor__editable_inline")||h.closest(".ck-read-only, .infra-editor__readonly")||(A=t.getInstance(),!A||t.somenteLeitura(A)))return null}else{if(A=t.getAllInstances().find(_=>t.getBodyContainer(_)?.ownerDocument===E)??null,!A||t.somenteLeitura(A))return null;I=E.defaultView?.frameElement??null}let M=y.getRangeAt(0).getBoundingClientRect?.();if(!M||M.width===0&&M.height===0)return null;let L=I?.getBoundingClientRect?.(),T=L?.left??0,N=L?.top??0;return{ed:A,rect:{left:M.left+T,top:M.top+N,bottom:M.bottom+N,width:M.width,height:M.height}}}return{get elemento(){return r},get visivel(){return i},mostrar:G,ocultar:V,avaliar(E){let y=W(E);y?G(y.ed,y.rect):V()}}}function ud(e,o,t){let r=n=>!!o.elemento&&!!n&&o.elemento.contains(n);e.addEventListener("mouseup",n=>{r(n.target)||t(e)},!0),e.addEventListener("keyup",n=>{let a=n;if(a.key==="Escape")return o.ocultar();a.shiftKey||(a.ctrlKey||a.metaKey)&&(a.key==="a"||a.key==="A")?t(e):o.visivel&&o.ocultar()},!0),e.addEventListener("mousedown",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0),e.defaultView?.addEventListener("scroll",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0)}var gi={id:"mini-toolbar",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("minibarraeditor"))return;let o=e.win;if(o.__sproMiniBarra)return;let t=dd(e);o.__sproMiniBarra=t;let r=null,n=c=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{t.avaliar(c)}catch{t.ocultar()}},td)},a=new WeakSet,s=c=>{!c||a.has(c)||(a.add(c),ud(c,t,n))};if(s(e.doc),e.adaptador.versao===5)return;let d=new WeakSet,i=()=>{for(let c of e.adaptador.getAllInstances())s(e.adaptador.getBodyContainer(c)?.ownerDocument),!d.has(c)&&(d.add(c),e.adaptador.on(c,"contentDom",i))};i()}};function pd(e,o){return`<p class="Texto_Alinhado_Esquerda">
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
`}var fi='style[data-style="seipro-watermark"]';function md(e){return!(e.textContent??"").replace(/[\s\u00a0]/g,"")&&!e.querySelector("img, table, hr, .minutaAncora")}function Yt(e){if(e.querySelector(".minutaAncora"))return 0;let o=Array.from(e.querySelectorAll(fi));for(let t of o){let r=t.closest("p");t.remove(),r&&md(r)&&r.remove()}return o.length}var bi={id:"minuta-watermark",iniciar(e){let o=e.adaptador,t=e.win,r=null,n=a=>{if(!(o.versao===4&&o.somenteLeitura(a)||o.findInBody(a,fi).length===0||o.findInBody(a,".minutaAncora").length>0)){if(o.versao===4){let s=o.getBodyContainer(a);s&&o.withEdit(a,()=>Yt(s))}else o.transformBodyHtml(a,s=>{let d=e.win.DOMParser??globalThis.DOMParser,i=new d().parseFromString(`<!doctype html><html><body>${s}</body></html>`,"text/html");return Yt(i.body),i.body.innerHTML});t.enableButtonSavePro?.()}};for(let a of o.getAllInstances())o.on(a,"change",()=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{n(a)}catch{}},300)})},globais(e){let o=e.adaptador,t=e.win;function r(l,m){let x=e.win.DOMParser??globalThis.DOMParser,v=new x().parseFromString(`<!doctype html><html><body>${l}</body></html>`,"text/html");return m(v.body),v.body.innerHTML}function n(l,m){o.transformBodyHtml(l,x=>r(x,v=>{for(let b of Array.from(v.querySelectorAll(m))){let p=b.closest("p");p?.parentNode?p.parentNode.removeChild(p):b.parentNode?.removeChild(b)}Yt(v)}))}function a(){try{let l=t.dadosProcessoPro?.listDocumentos;if(!Array.isArray(l))return null;let m=new URL(e.win.location.href).searchParams.get("id_documento"),x=l.find(v=>v.id_protocolo===m)?.documento;return typeof x=="string"?x:null}catch{return null}}function s(l,m,x="minuta"){let v=o.getInstance();if(!v)return;let p=(a()?.toLowerCase().includes("modelo")??!1)||x==="modelo"?"MODELO":"MINUTA",f=pd(p,m);o.transformBodyHtml(v,w=>f+(w||"")),t.enableButtonSavePro?.()}function d(l){setTimeout(()=>{let m=o.findInBody(l,".minutaAncora")[0];if(!m)return;let x=[0,1,0,1];x.forEach((v,b)=>{setTimeout(()=>{m.style.opacity=String(v)},100*(b+1))}),setTimeout(()=>m.style.removeProperty("opacity"),100*(x.length+1)),m.scrollIntoView?.()},0)}function i(l){let m=o.getInstance(l);if(!m)return;let x=o.findInBody(m,".minutaAncora");if(x.length===0){s(null,"manual");return}let b=x.map(p=>p.textContent??"").join("").includes("MINUTA")?"modelo":"minuta";n(m,".minutaAncora"),s(null,"manual",b),d(m)}function c(){let l=o.getInstance();if(!l)return;a()?.toLowerCase().includes("minuta")?o.findInBody(l,".minutaAncora").length===0&&s(null,"auto"):o.findInBody(l,'.minutaAncora[data-type="auto"]').length>0&&n(l,'.minutaAncora[data-type="auto"]')}return{getMinutaWatermark:i,insertMinutaWatermark:s,insertAutomaticMinutaWatermark:c}}};var gd=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function hi(e){let o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!o)return"";let[t,r,n]=[Number(o[1]),Number(o[2]),Number(o[3])],a=new Date(t,r-1,n);return a.getFullYear()!==t||a.getMonth()!==r-1||a.getDate()!==n?"":`${n} de ${gd[r-1]} de ${t}`}function Kt(e){let o=f=>ne(f),t=f=>f!=="",r=t(e.nome)?`, ${o(Ve(e.nome.trim()))}`:"",n=o(e.sobrenome.toUpperCase()),a=t(e.titulo)?`. <strong>${o(Ve(e.titulo.trim()))}</strong>`:"",s=t(e.edicao)?`. ${o(e.edicao)}. ed.`:"",d=t(e.local)?`, ${o(Ve(e.local.trim()))}`:"",i=t(e.editora)?`: ${o(Ve(e.editora.trim()))}`:"",c=t(e.ano)?`, ${o(e.ano)}`:"",l=t(e.volume)?`, v. ${o(e.volume)}`:"",m=t(e.paginas)?`. p.${o(e.paginas)}`:"",x=t(e.link)&&ye(e.link)?`. Dispon\xEDvel em: <a href="${o(e.link)}" target="_blank">&lt;${o(e.link)}&gt;</a>`:"",v=hi(e.data),b=v?`. Acesso em: ${v}`:"",p=n+r+a+s+d+i+c+l+m+x+b;return p===""?"":`${p}.`}var Jt="ntRodape_item",Ye="ntRodape_footer",xi=".ntRodape_item, .ntRodape, .ntRodape_tr",yi='<p class="Tabela_Texto_Alinhado_Esquerda ntRodape_tr">____________________________</p>';function ki(e,o){let t=ne(e);return`<p class="Tabela_Texto_Alinhado_Esquerda ntRodape"><a name="footer_${t}" href="#item_${t}" class="anchorRefInternaPro"><span class="ntRodape_footer ancoraSei" data-ntrodape-ref="${t}" data-ntrodape="?" contenteditable="false">[?]</span></a> ${o}</p>`}function Ei(e){let o=ne(e);return`<sup><a href="#footer_${o}" name="item_${o}" class="anchorRefInternaPro"><span class="ntRodape_item ancoraSei" data-ntrodape="?" data-ntrodape-ref="${o}" contenteditable="false">[?]</span></a></sup> `}function wi(e,o=new Set){let t=new Map,r=0;for(let s of e)s.tipo==="item"&&(r+=1,t.set(s.ref,r));let n=[],a=[];for(let s of e){if(s.tipo!=="footer")continue;let d=t.get(s.ref);d!==void 0?n.push({ref:s.ref,chave:d}):o.has(s.ref)?n.push({ref:s.ref,chave:Number.isFinite(s.numero)?s.numero:Number.MAX_SAFE_INTEGER}):a.push(s.ref)}return n.sort((s,d)=>s.chave-d.chave),{numeroDe:t,ordem:n.map(s=>s.ref),orfaos:a}}var Zt=e=>e.getAttribute("data-ntrodape-ref")??"";function Ci(e,o=new Set){let t=Array.from(e.querySelectorAll(`.${Jt}[data-ntrodape-ref]`)),r=Array.from(e.querySelectorAll("p.ntRodape")).filter(d=>d.querySelector(`.${Ye}[data-ntrodape-ref]`)),n=d=>Number.parseInt(d.querySelector(`.${Ye}`)?.getAttribute("data-ntrodape")??"",10),a=wi([...t.map(d=>({tipo:"item",ref:Zt(d)})),...r.map(d=>({tipo:"footer",ref:Zt(d.querySelector(`.${Ye}`)),numero:n(d)}))],o);t.forEach((d,i)=>{d.setAttribute("data-ntrodape",String(i+1)),d.textContent=`[${i+1}]`});let s=new Map;for(let d of r){let i=Zt(d.querySelector(`.${Ye}`)),c=a.numeroDe.get(i),l=d.querySelector(`.${Ye}`);c!==void 0&&(l.setAttribute("data-ntrodape",String(c)),l.textContent=`[${c}]`),d.remove(),s.set(i,d)}for(let d of a.ordem){let i=s.get(d);i&&e.append(i)}if(!a.ordem.length)for(let d of e.querySelectorAll(".ntRodape_tr"))d.remove();return a}function Ai(e){for(let o of e.querySelectorAll(".ntRodape, .ntRodape_tr"))o.remove();for(let o of e.querySelectorAll(`.${Jt}[data-ntrodape-ref]`))(o.closest("sup")??o).remove();for(let o of e.querySelectorAll('a[href^="#footer_"], a[href^="#item_"]'))o.remove()}var vi=e=>e.getAttribute?.("htmlSpan")?.classes??[],fd=e=>e.getAttribute?.("htmlPAttributes")?.classes??[];function Mi(e,o){let t={itens:[],textos:[],rodapes:[],separadores:[]};for(let r of e.createRangeIn(o).getItems())if(r.is("$textProxy")||r.is("$text")){let n=vi(r);n.includes(Jt)?(t.itens.push(r),t.textos.push({no:r,tipo:"item"})):n.includes(Ye)&&t.textos.push({no:r,tipo:"rodape"})}else if(r.is("element")&&r.parent===o){let n=fd(r);if(n.includes("ntRodape_tr"))t.separadores.push(r);else if(n.includes("ntRodape")){let s=Array.from(e.createRangeIn(r).getItems()).find(d=>(d.is("$textProxy")||d.is("$text"))&&vi(d).includes(Ye))?.getAttribute("htmlSpan")?.attributes??{};s["data-ntrodape-ref"]&&t.rodapes.push({bloco:r,ref:s["data-ntrodape-ref"],numero:Number.parseInt(s["data-ntrodape"],10)})}}return t}function bd(e,o,t){let r=o.getAttribute("htmlSpan")??{},n=`[${t}]`;if(o.data===n&&r.attributes?.["data-ntrodape"]===String(t))return;let a=Object.fromEntries(o.getAttributes());a.htmlSpan={...r,attributes:{...r.attributes,"data-ntrodape":String(t)}};let s=e.createRangeOn(o),d=s.start;e.remove(s),e.insertText(n,a,d)}function Si(e,o,t=new Set){let r={numeroDe:new Map,ordem:[],orfaos:[]};return e.model.change(n=>{let a=Mi(n,o),s=c=>c.getAttribute("htmlSpan")?.attributes?.["data-ntrodape-ref"]??"";r=wi([...a.itens.map(c=>({tipo:"item",ref:s(c)})),...a.rodapes.map(c=>({tipo:"footer",ref:c.ref,numero:c.numero}))],t);let d=[],i=0;for(let c of a.textos)if(c.tipo==="item")i+=1,d.push({no:c.no,n:i});else{let l=r.numeroDe.get(s(c.no));l!==void 0&&d.push({no:c.no,n:l})}for(let c of[...d].reverse())bd(n,c.no,c.n);for(let c of r.orfaos){let l=a.rodapes.find(m=>m.ref===c);l&&n.remove(n.createRangeOn(l.bloco))}for(let c of r.ordem){let l=a.rodapes.find(m=>m.ref===c);l&&n.move(n.createRangeOn(l.bloco),n.createPositionAt(o,"end"))}if(!r.ordem.length)for(let c of a.separadores)n.remove(n.createRangeOn(c))}),r}function Ii(e,o){e.model.change(t=>{let r=Mi(t,o),n=[...r.itens,...r.rodapes.map(a=>a.bloco),...r.separadores];for(let a of[...n].reverse())t.remove(t.createRangeOn(a))})}function Eo(e,o){if(!e?.model||!e.editing||!o)return null;for(let t of Array.from(e.model.document.roots??[]))if(!(!t||t.rootName==="$graveyard"))try{let r=e.editing.view.document.getRoot(t.rootName);if(r&&e.editing.view.domConverter.mapViewToDom(r)===o)return t}catch{}return null}function Ti(e,o,t){let r=new Set;for(let n of Array.from(e.model.document.roots??[]))if(!(!n||n===o||n.rootName==="$graveyard"))for(let a of t(e.data.get({rootName:n.rootName})))r.add(a);return r}var hd='a[href^="#RefPro_"], a[href^="#footer_"], a[href^="#item_"]',Di=new WeakSet,Li=new WeakSet,Xt=e=>e.replace(/["\\]/g,"\\$&");function vd(e,o){let t=e.querySelector(`[name="${Xt(o)}"], [id="${Xt(o)}"]`);if(t)return t;let r=/^(item|footer)_(.+)$/.exec(o);return r?e.querySelector(`.ntRodape_${r[1]}[data-ntrodape-ref="${Xt(r[2]??"")}"]`):null}function ze(e){if(e.adaptador.versao!==5)for(let t of e.adaptador.getAllInstances())Li.has(t)||(Li.add(t),e.adaptador.on(t,"contentDom",()=>ze(e)));let o=e.adaptador.versao===5?[e.doc]:e.adaptador.getAllInstances().map(t=>e.adaptador.getBodyContainer(t)?.ownerDocument);for(let t of o)!t||Di.has(t)||(Di.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(hd);if(!n)return;let a=vd(t,(n.getAttribute("href")??"").slice(1));(a?.closest("p")??a)?.scrollIntoView?.({behavior:"smooth",block:"center"})}))}var xd=[["nome","nr_Nome"],["sobrenome","nr_Sobrenome"],["titulo","nr_Titulo"],["edicao","nr_Edicao"],["ano","nr_Ano"],["local","nr_Local"],["editora","nr_Editora"],["volume","nr_Volume"],["paginas","nr_Paginas"],["link","nr_Link"],["data","nr_Data"]],Ni={id:"nota-rodape",globais(e){let o=e.adaptador,t=p=>X(e.doc,p),r=p=>o.getBodyContainer(p),n=p=>o.findInBody(p,xi).length>0;function a(p,f){let w=o.versao===5?oo(e,f):o.somenteLeitura(p);return w&&o.recusarEscrita(),w}function s(p){let f=e.doc.createElement("div");return f.append(...Ee(e.doc,p)),Array.from(f.querySelectorAll(".ntRodape_item[data-ntrodape-ref]")).map(w=>w.getAttribute("data-ntrodape-ref")??"")}function d(p){if(o.versao===5){let f=Eo(p,r(p));f&&Si(p,f,Ti(p,f,s))}else{let f=r(p);f&&Ci(f)}}function i(p){let w=typeof p=="object"&&p!==null&&("model"in p||o.getAllInstances().includes(p))?p:o.getInstance();if(!w)return!1;let k=o.versao===5?Eo(w,r(w)):null;return o.versao===5&&!k?(t("N\xE3o foi poss\xEDvel localizar o corpo do documento para atualizar as notas."),!1):a(w,k)?!1:(o.withEdit(w,()=>d(w)),!0)}function c(p){let f=p??o.getInstance();if(f){if(!n(f)){t("O documento n\xE3o tem notas de rodap\xE9.");return}i(f)&&(ze(e),t("Notas de rodap\xE9 atualizadas com sucesso"))}}function l(p,f){let w=f??o.getInstance();if(!w)return;if(!n(w)){t("O documento n\xE3o tem notas de rodap\xE9.");return}let k=o.versao===5?Eo(w,r(w)):null;if(o.versao===5&&!k){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para remover as notas.");return}a(w,k)||(o.withEdit(w,()=>{if(o.versao===5)Ii(w,k);else{let S=r(w);S&&Ai(S)}}),t("Notas de rodap\xE9 removidas com sucesso"))}function m(p,f){let w=f??o.getInstance();if(!w||p.trim()==="")return;let k=o.versao===5?Eo(w,r(w)):null;if(o.versao===5&&!k){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para inserir a nota.");return}if(a(w,k))return;let S=Re(16);o.withEdit(w,()=>{if(o.versao===5){let C=w;C.model.document.selection.getFirstPosition()?.root!==k&&C.model.change(D=>D.setSelection(k,"end"))}o.findInBody(w,".ntRodape_tr").length||o.appendToBody(w,yi),o.appendToBody(w,ki(S,p)),o.insertHtml(w,Ei(S)),d(w)}),ze(e)}function x(p){let f=w=>(p.querySelector(`#${w}`)?.value??"").toString();return Object.fromEntries(xd.map(([w,k])=>[w,f(k)]))}function v(p){let f=p??e.doc,w=f.querySelector("#nrABNTResult");w&&w.replaceChildren(...Ee(e.doc,Kt(x(f))))}function b(p){let f=p??o.getInstance();if(!f)return;let w=[["livre","Texto livre"],["abnt","Padr\xE3o ABNT"],["atualizar","Atualizar notas"],["remover","Remover notas"]],k=null,S=V=>{k&&(V==="livre"||V==="abnt"?k.removeAttribute("hidden"):k.setAttribute("hidden",""))},C=g("textarea",{id:"textNotaRodape",rows:"4",placeholder:"Digite o texto da nota de rodap\xE9"}),D=(V,G,W="text",E={})=>Q(V,{para:G,largo:E.largo},g("input",{type:W,id:G,autocomplete:"off",...E.placeholder?{placeholder:E.placeholder}:{}})),R=qe({id:"nrABNTResult"},{vazio:"A nota formatada aparece aqui"});R.classList.add("texto");let j=re(le("duas",D("Nome do autor","nr_Nome"),D("Sobrenome do autor","nr_Sobrenome")),D("T\xEDtulo da publica\xE7\xE3o","nr_Titulo"),le("tres",D("Edi\xE7\xE3o","nr_Edicao","number"),D("Ano","nr_Ano","number"),D("Volume","nr_Volume","number")),le("duas",D("Local (cidade)","nr_Local"),D("Editora","nr_Editora")),le("duas",D("P\xE1ginas (inicial-final)","nr_Paginas"),D("Data do acesso","nr_Data","date")),D("Link da publica\xE7\xE3o","nr_Link","text",{placeholder:"https://"}),Q("Nota formatada",{},R));j.classList.add("compacto");let q={livre:Q("Texto da nota de rodap\xE9",{para:"textNotaRodape"},C),abnt:j,atualizar:g("div",{class:"spro-form"},ce("Atualiza a numera\xE7\xE3o e a ordem das notas de rodap\xE9 que j\xE1 existem no documento."),g("div",{},g("button",{type:"button",id:"btnNrUpdate",class:"spro-botao",onclick:()=>c(f)},"Atualizar notas"))),remover:g("div",{class:"spro-form"},ce("Remove todas as notas de rodap\xE9 do documento. Ctrl+Z desfaz."),g("div",{},g("button",{type:"button",id:"btnNrRemove",class:"spro-botao perigo",onclick:()=>{l(null,f),B.fechar()}},"Remover todas")))},O=Ae("nt",w,q,S);k=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let V=(R.textContent??"").trim()?Kt(x(j)):"",G=C.value.trim(),W=V||ne(G).replace(/\r?\n/g,"<br>");if(!W){t("Digite o texto da nota de rodap\xE9.");return}m(W,f),B.fechar()}},"Inserir");for(let V of j.querySelectorAll("input"))V.addEventListener("input",()=>v(j)),V.addEventListener("change",()=>v(j));let B=te(e.doc,{titulo:"Inserir nota de rodap\xE9",largura:640,conteudo:g("div",{class:"spro-form"},O.barra,g("div",{},...O.paineis),g("div",{class:"spro-dialogo-rodape"},k))});O.selecionar("livre"),C.focus({preventScroll:!0})}return{getNotaRodape(p){let f=o.getInstance(p);f&&b(f)},getDialogNotaRodape:()=>{},openDialogNotaRodape:b,removeNtRodape:l,updateNrABNT:v,insertNtRodape:m,updateNtRodape:c,reorderNtRodape:i}},iniciar(e){ze(e)}};function Bo(e,o,t,r){let n=e.adaptador.getInstance(o);if(!n)return;let a=e.adaptador.getSelectionParagraph(n);if(a){if(e.adaptador.somenteLeitura(n)){e.adaptador.recusarEscrita();return}e.adaptador.withEdit(n,()=>{e.adaptador.insertHtmlBefore(n,a,t),r?.(n,a)})}}var yd='<div class="pageBreakPro" style="page-break-after: always"></div>',Pi={id:"page-break",globais:e=>({getPageBreak:o=>Bo(e,o,yd)})};var _i="/sei/modulos/pesquisa/",er="frmCheckerProcessoPublicoPro",kd=60,Ed=500;function wd(e,o,t,r){let n=[];for(let s of e.querySelectorAll("#tblDocumentos tr.infraTrClara")){let d=[...s.querySelectorAll("td")].map(p=>(p.textContent??"").trim()),i=s.querySelector("a.ancoraPadraoAzul")?.getAttribute("onclick")??"",c=/'([^']+)'/.exec(i)?.[1],l=c?`${o}${_i}${c}`:"",m=d[2]??"",x=d[1]??"",v=`${ne(m)}&nbsp;(${ne(r)}${ne(x)})`,b=l===""||!ye(l);n.push({html:b?v:`<a class="ancoraSei" href="${ne(l)}" target="_blank">${v}</a>`,rotulo:`${m} (${r}${x})${b?" [documento restrito]":""}`,restrito:b})}let a=(e.querySelector("#tblCabecalho tr.infraTrClara")?.querySelectorAll("td")[1]?.textContent??"").trim();return a&&n.push({html:ye(t)?`<a class="ancoraSei" href="${ne(t)}" target="_blank">${ne(a)}</a>`:ne(a),rotulo:`${a} (o processo)`,restrito:!1}),n}var Ri={id:"processo-publico",globais(e){let o=e.adaptador,t=e.win,r=x=>X(e.doc,x),n=()=>e.win.location?.origin??"",a=()=>`${n()}/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`,s=x=>new Promise(v=>setTimeout(v,x)),d=x=>new e.win.DOMParser().parseFromString(x,"text/html");function i(){let x=e.doc.getElementById(er);return x||(x=e.doc.createElement("iframe"),x.id=er,x.setAttribute("style","width:1px;height:1px;position:absolute;top:-100px;display:none;"),x.setAttribute("tabindex","-1"),x.setAttribute("scrolling","no"),e.doc.body.append(x)),x}let c=()=>{try{return e.doc.getElementById(er)?.contentDocument??null}catch{return null}};async function l(x){for(let v=0;v<kd;v+=1){let b=c(),p=b?x(b):null;if(p)return p;await s(Ed)}return null}function m(x){try{t.setParamEditor?.(x)}catch{}let v=o.getInstance(x);if(!v)return;let b=g("input",{type:"text",id:"processoPub",autocomplete:"off",placeholder:"N\xFAmero do processo"});b.value=t.dadosProcessoPro?.listAndamento?.processo??"";let p=g("input",{type:"text",id:"captchaPub",autocomplete:"off",placeholder:"C\xF3digo da imagem"}),f=qe({id:"searchPub_captcha"},{vazio:"Carregando o c\xF3digo\u2026"}),w=g("p",{id:"searchPub_result",class:"spro-dica",style:"flex:1;"}),k=g("div",{id:"listaDocPublico",class:"spro-checklist",role:"radiogroup","aria-label":"Documentos do processo"}),S=Q("Documentos do processo",{largo:!0},k);S.setAttribute("hidden","");let C=[],D=0,R=g("button",{type:"button",id:"searchPub_search",class:"spro-botao"},he("busca",15),"Pesquisar"),j=g("button",{type:"button",class:"spro-botao primario",disabled:""},"Inserir"),q=(y,u="")=>{w.textContent=u,y?R.setAttribute("disabled",""):R.removeAttribute("disabled")},O=()=>{t.delayCrash=!1,q(!1,"N\xE3o foi poss\xEDvel usar a pesquisa p\xFAblica agora. Tente de novo.")};async function B(){D+=1;let y=D;f.replaceChildren(),p.value="",q(!0,"Carregando o c\xF3digo de verifica\xE7\xE3o\u2026");let u=i();u.src=a();let h=await l(I=>I.querySelector("#seiSearch")?I.querySelector("#lblCaptcha img")?.getAttribute("src")??I.querySelector("#imgCaptcha")?.getAttribute("src")??null:null);if(y!==D)return;if(!h){q(!1,"N\xE3o foi poss\xEDvel carregar a pesquisa p\xFAblica. Tente de novo.");return}let A=g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Outro c\xF3digo","aria-label":"Outro c\xF3digo",onclick:()=>void B()},he("atualizar",15));f.replaceChildren(g("img",{src:h,alt:"C\xF3digo de verifica\xE7\xE3o"}),A),q(!1,""),p.focus({preventScroll:!0})}async function V(){let y=b.value.trim(),u=p.value.trim();if(!y||!u){r("Digite o processo e o c\xF3digo da imagem.");return}t.delayCrash=!0,S.setAttribute("hidden",""),j.setAttribute("disabled",""),q(!0,"Pesquisando\u2026");let h=c();if(!h){q(!1,"A pesquisa p\xFAblica n\xE3o est\xE1 carregada."),t.delayCrash=!1;return}let A=h.querySelector("#txtCaptcha")??h.querySelector("#txtInfraCaptcha"),I=h.querySelector("#txtProtocoloPesquisa");I&&(I.value=y),A&&(A.value=u),h.querySelector("#sbmPesquisar")?.click(),await s(800);let M=await l(L=>L.querySelector("#conteudo a.protocoloNormal")?.getAttribute("href")??null);if(t.delayCrash=!1,!M){q(!1,"Processo n\xE3o encontrado ou c\xF3digo incorreto. Confira e tente com outro c\xF3digo."),B().catch(O);return}await G(`${n()}${_i}${M}`)}async function G(y){try{let u=await(e.fetch??e.win.fetch.bind(e.win))(y),h=d(await u.text());C=wd(h,n(),y,t.getCitacaoDoc?.()??"SEI n\xBA ")}catch{q(!1,"N\xE3o foi poss\xEDvel ler o processo. Tente de novo.");return}k.replaceChildren(...C.map((u,h)=>fe({name:"docPublico",value:String(h),...h===0?{checked:"checked"}:{}},u.rotulo,"radio"))),S.removeAttribute("hidden"),j.removeAttribute("disabled"),q(!1,C.length?`${C.length} ${C.length===1?"item encontrado":"itens encontrados"}.`:"O processo n\xE3o tem documentos p\xFAblicos.")}R.addEventListener("click",()=>void V().catch(O)),p.addEventListener("keydown",y=>{y.key==="Enter"&&(y.preventDefault(),V().catch(O))}),j.addEventListener("click",()=>{let y=[...k.querySelectorAll("input")].find(h=>typeof h.checked=="boolean"?h.checked:h.hasAttribute("checked")),u=y?C[Number(y.getAttribute("value"))]:void 0;if(!u){r("Escolha o documento a inserir.");return}o.withEdit(v,()=>o.insertHtml(v,u.html)),E.fechar()});let W=re(Q("Processo",{para:"processoPub"},b),le("duas",Q("Imagem de verifica\xE7\xE3o",{},f),Q("Digite o c\xF3digo da imagem",{para:"captchaPub"},p)),g("div",{class:"spro-barra fim"},w,R),S,g("div",{class:"spro-dialogo-rodape"},j)),E=te(e.doc,{titulo:"Adicionar link de documento p\xFAblico",largura:640,conteudo:W,aoFechar:()=>{D+=1,t.delayCrash=!1}});B().catch(O)}return{getCheckerProcessoPublicoPro:i,openDialogProcessoPublicoPro:m}}};function Oi(e,o,t){let r=e.jQuery,n=r?.(o).qrcode;if(!r||typeof n!="function")return null;o.replaceChildren();try{r(o).qrcode?.(t)}catch{return o.replaceChildren(),null}return o.querySelector("img, canvas")}var wo={"QrPro-size":"140","QrPro-fill":"#333333","QrPro-background":"#ffffff","QrPro-minversion":"6","QrPro-eclevel":"L","QrPro-quiet":"1","QrPro-radius":"50","QrPro-mode":"0","QrPro-msize":"20","QrPro-mposx":"50","QrPro-mposy":"50","QrPro-font":"Arial","QrPro-fontcolor":"#ff9818"},Cd=[["QrPro-size"," px"],["QrPro-minversion",""],["QrPro-quiet","m\xF3dulo"],["QrPro-radius","%"],["QrPro-msize","%"],["QrPro-mposx","%"],["QrPro-mposy","%"]],Ad=["Arial","Helvetica","Times","Times New Roman","Courier","Courier New","Verdana","Tahoma","Impact"],Md=[["0","Normal"],["1","Etiqueta em faixa"],["2","Etiqueta em caixa"],["3","Imagem em faixa"],["4","Imagem em caixa"]],Sd=[["L","Baixo (7%)"],["M","M\xE9dio (15%)"],["Q","1/4 (25%)"],["H","Alto (30%)"]],zi={id:"qr-code",globais(e){let o=e.adaptador,t=C=>X(e.doc,C),r=C=>e.doc.querySelector(C),n=C=>r(`#${C}`)?.value??"",a=()=>e.win.NAMESPACE_SPRO??"SEI Pro",s=()=>`${e.base}icons/menu/seipro.png`,d=(C,D,R,j)=>po({id:C,min:D,max:R,step:j,value:wo[C]??""}),i=C=>g("p",{class:"spro-subtitulo"},C);function c(){let C=bt({id:"optionsQrAdvanced",style:"display:none;"},i("Tamanho e margens"),le("duas",Q("Tamanho do QR",{para:"QrPro-size",valor:"140 px"},d("QrPro-size",100,500,50)),Q("Vers\xE3o",{para:"QrPro-minversion",valor:"6"},d("QrPro-minversion",1,10,1)),Q("Margem de folga",{para:"QrPro-quiet",valor:"1 m\xF3dulo"},d("QrPro-quiet",0,4,1)),Q("Raio de canto",{para:"QrPro-radius",valor:"50%"},d("QrPro-radius",0,50,10))),i("Cores"),le("duas",Q("Preenchimento",{para:"QrPro-fill"},mo({id:"QrPro-fill",value:wo["QrPro-fill"]??""})),Q("Fundo",{para:"QrPro-background"},mo({id:"QrPro-background",value:wo["QrPro-background"]??""}),fe({id:"QrPro-background-transparent"},"Fundo transparente"))),i("Corre\xE7\xE3o e modo"),le("duas",Q("Corre\xE7\xE3o de erros",{para:"QrPro-eclevel"},g("select",{id:"QrPro-eclevel"},...Sd.map(([R,j])=>g("option",{value:R},j)))),Q("Modo",{para:"QrPro-mode"},g("select",{id:"QrPro-mode"},...Md.map(([R,j])=>g("option",{value:R},j))))),g("div",{class:"QrMode-etiqueta QrMode-imagem",style:"display:none;"},le("tres",Q("Tamanho da etiqueta",{para:"QrPro-msize",valor:"20%"},d("QrPro-msize",0,40,1)),Q("Posi\xE7\xE3o X",{para:"QrPro-mposx",valor:"50%"},d("QrPro-mposx",0,100,1)),Q("Posi\xE7\xE3o Y",{para:"QrPro-mposy",valor:"50%"},d("QrPro-mposy",0,100,1)))),g("div",{class:"QrMode-etiqueta",style:"display:none;"},le("tres",Q("Nome da fonte",{para:"QrPro-font"},g("select",{id:"QrPro-font"},...Ad.map(R=>g("option",{value:R},R)))),Q("Cor da fonte",{para:"QrPro-fontcolor"},mo({id:"QrPro-fontcolor",value:wo["QrPro-fontcolor"]??""})),Q("Etiqueta",{para:"QrPro-label"},g("input",{id:"QrPro-label",type:"text",value:a()})))),g("div",{class:"QrMode-imagem",style:"display:none;"},Q("Imagem",{para:"QrPro-image",dica:"A imagem entra no QR conforme o modo escolhido."},g("input",{id:"QrPro-image",type:"file",accept:"image/*"})),g("img",{id:"QrPro-img-buffer",style:"display:none",src:s(),alt:""}))),D=Oe("Restaurar padr\xF5es",()=>m(),{id:"QrPro-reset"});return D.style.display="none",g("div",{id:"qrCodeLab",class:"spro-form spro-lateral"},qe({id:"qrCodeResult"},{vazio:"A pr\xE9via do QR aparece aqui",xadrez:!1}),g("div",{class:"spro-barra"},Oe("Op\xE7\xF5es avan\xE7adas",()=>l(),{id:"toggleOptionsQR",expansivel:!0}),D),C)}function l(){let C=r("#optionsQrAdvanced");if(!C)return;C.style.display=C.style.display==="none"?"":"none";let D=r("#qrCodeLab");C.style.display===""?D?.setAttribute("data-aberto",""):D?.removeAttribute("data-aberto");let R=r("#QrPro-reset");R&&(R.style.display=C.style.display)}function m(){for(let[j,q]of Object.entries(wo)){let O=r(`#${j}`);O&&(O.value=q)}let C=r("#QrPro-label");C&&(C.value=a());let D=r("#QrPro-background-transparent");D&&(D.checked=!1,D.removeAttribute("checked")),r("#QrPro-img-buffer")?.setAttribute("src",s());let R=r("#qrCodeLab");R&&Ge(R),w()}function x(C){r("#tipQrCodeUrl")?.remove();let D=r("#qrCodeResult");if(C===""||!ye(C)||C.length<=50||!D)return;let R=g("div",{id:"tipQrCodeUrl",class:"spro-aviso-inline"},g("span",{},"Endere\xE7o longo deixa o QR denso e dif\xEDcil de ler."),Oe("Gerar link curto",()=>b()));D.before(R)}function v(C){let D=r("#qrCodeText");D&&(D.value=C),w()}function b(){let C=n("qrCodeText").trim(),D=e.win.ajaxTinyUrl;if(typeof D!="function"){t("O servi\xE7o de link curto n\xE3o est\xE1 dispon\xEDvel.");return}Promise.resolve(D(C,"","setinput")).catch(()=>t("Erro: n\xE3o foi poss\xEDvel gerar o link curto"))}function p(){let C=r("#qrCodeLab");if(C)for(let[D,R]of Cd){let j=n(D);Ue(C,D,R==="m\xF3dulo"?`${j} ${j==="1"?"m\xF3dulo":"m\xF3dulos"}`:`${j}${R}`)}}function f(C){let D=R=>Number.parseInt(n(R),10);return{render:"image",ecLevel:n("QrPro-eclevel"),minVersion:D("QrPro-minversion"),fill:n("QrPro-fill"),background:r("#QrPro-background-transparent:checked")?null:n("QrPro-background"),text:C,size:D("QrPro-size"),radius:D("QrPro-radius")*.01,quiet:D("QrPro-quiet"),mode:D("QrPro-mode"),mSize:D("QrPro-msize")*.01,mPosX:D("QrPro-mposx")*.01,mPosY:D("QrPro-mposy")*.01,label:n("QrPro-label"),fontname:n("QrPro-font"),fontcolor:n("QrPro-fontcolor"),image:r("#QrPro-img-buffer")}}function w(){let C=r("#qrCodeResult");if(!C)return;C.replaceChildren(),C.classList.toggle("xadrez",r("#QrPro-background-transparent:checked")!==null);for(let j of e.doc.querySelectorAll(".QrMode-etiqueta, .QrMode-imagem"))j.style.display="none";p();let D=n("QrPro-mode");if(D==="1"||D==="2")for(let j of e.doc.querySelectorAll(".QrMode-etiqueta"))j.style.display="";else if(D==="3"||D==="4")for(let j of e.doc.querySelectorAll(".QrMode-imagem"))j.style.display="";let R=n("qrCodeText");R!==""&&!Oi(e.win,C,f(R))&&t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),x(R)}function k(C,D){let R=D??o.getInstance();if(!R)return!1;let j=r("#qrCodeResult img")?.getAttribute("src")??"";return/^data:image\/(png|jpeg|gif|webp);base64,/i.test(j)?o.somenteLeitura(R)?(o.recusarEscrita(),!1):(o.withEdit(R,()=>o.insertHtml(R,`<img src="${ne(j)}" alt="${ne(C)}">`)),!0):(t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),!1)}function S(C){let D=C??o.getInstance();if(!D)return;let R=g("input",{type:"text",id:"qrCodeText",placeholder:"Endere\xE7o, texto ou qualquer dado",autocomplete:"off"}),j=(o.getSelectedText(D)||String(e.win.getSelection?.()??"")).trim();j&&(R.value=j),R.addEventListener("input",()=>w()),R.addEventListener("change",()=>w());let q=c();for(let B of["input","change"])q.querySelector("#optionsQrAdvanced")?.addEventListener(B,()=>w());q.querySelector("#QrPro-image")?.addEventListener("change",B=>{let V=B.target.files?.[0];if(!V)return;let G=new FileReader;G.onload=()=>{let W=String(G.result??"");if(!/^data:image\//i.test(W)){t("Escolha um arquivo de imagem.");return}r("#QrPro-img-buffer")?.setAttribute("src",W);let E=r("#QrPro-mode");E&&(E.value="4"),setTimeout(w,200)},G.readAsDataURL(V)});let O=te(e.doc,{titulo:"Gerar C\xF3digo QR",largura:760,conteudo:re(Q("Texto a codificar",{para:"qrCodeText"},R),q,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let B=R.value.trim();if(!B){t("Digite o texto a codificar");return}k(B,D)&&O.fechar()}},"Inserir")))});j&&w()}return{getQrCode(C){let D=o.getInstance(C);D&&S(D)},getDialogQrCode:()=>{},openDialogQrCode:S,buildHtmlQrCodeLab:c,resetOptionsQR:m,toggleOptionsQR:l,tipQrCodeUrl:x,setInputTinyUrl:v,convertTinyURL:b,updateQrCode:w,setQrCode:k}}};var qi=5,$i=5,ji=49,Ie=(e,o)=>Number.parseInt(e?.getAttribute(o)??"",10);function Id(e,o){let t=e?.closest(".cke_toolgroup")?.querySelector(".divQuickTable");if(t)return t;let r=e?.closest(".ck-toolbar__items")?.querySelector(".divQuickTable");if(r)return r;for(let n=e?.previousElementSibling??null;n;n=n.previousElementSibling)if(n.classList.contains("divQuickTable"))return n;return o.querySelector(".divQuickTable")}var Bi={id:"quick-table",globais(e){let o=e.adaptador;function t(){for(let l of e.doc.querySelectorAll(".divQuickTable"))l.replaceChildren(),No(l);for(let l of e.doc.querySelectorAll(".getQuickTableButtom"))l.classList.add("cke_button_off"),l.classList.remove("cke_button_on")}function r(l){if(!l)return;let m=Ie(l,"data-row"),x=Ie(l,"data-col"),v=l.closest("table");if(!v)return;for(let f of v.querySelectorAll("td"))f.classList.remove("td_hover");let b=()=>[...v.querySelectorAll("tr")];if(m>=3&&Ie(b().at(-1)?.querySelector("td"),"data-row")>m+1&&(b().at(-1)?.remove(),v.setAttribute("data-row",String(Ie(v,"data-row")-1))),x>=3&&Ie(b().at(-1)?.lastElementChild,"data-col")>x+1){for(let f of b())f.lastElementChild?.remove();v.setAttribute("data-col",String(Ie(v,"data-col")-1))}for(let f of v.querySelectorAll("td"))Ie(f,"data-row")<=m&&Ie(f,"data-col")<=x&&f.classList.add("td_hover");let p=l.closest(".divQuickTable")?.querySelector(".quickTableInfo");if(p&&(p.textContent=`Tabela ${m+1}x${x+1}`),m===Ie(v,"data-row")&&m<ji){let f=b().at(-1)?.cloneNode(!0);f&&(f.querySelectorAll("td").forEach((w,k)=>{w.setAttribute("data-row",String(m+1)),w.setAttribute("data-col",String(k)),w.classList.remove("td_hover")}),(v.querySelector("tbody")??v).append(f),v.setAttribute("data-row",String(m+1)))}if(x===Ie(v,"data-col")&&x<ji){for(let f of b()){let w=f.lastElementChild?.cloneNode(!0);w&&(w.setAttribute("data-col",String(x+1)),w.classList.remove("td_hover"),f.append(w))}v.setAttribute("data-col",String(x+1))}}function n(){let l=e.doc,m=l.createDocumentFragment(),x=l.createElement("div");x.className="quickTableInfo",x.textContent="Inserir Tabela";let v=l.createElement("table");v.setAttribute("data-row",String(qi-1)),v.setAttribute("data-col",String($i-1));for(let p=0;p<qi;p+=1){let f=l.createElement("tr");for(let w=0;w<$i;w+=1){let k=l.createElement("td");k.setAttribute("data-row",String(p)),k.setAttribute("data-col",String(w)),f.append(k)}v.append(f)}let b=p=>r(p.target?.closest("td")??null);return v.addEventListener("mouseover",b),v.addEventListener("mouseout",b),v.addEventListener("click",p=>{let f=p.target?.closest("td");f&&c(f)}),m.append(x,v),m}function a(l){if(!l)return;let m=Id(l,e.doc);l.classList.contains("cke_button_on")?(t(),l.classList.add("cke_button_off"),l.classList.remove("cke_button_on")):(m&&(m.replaceChildren(n()),Lo(m)),l.classList.remove("cke_button_off"),l.classList.add("cke_button_on"))}function s(l){let m=l?.closest(".ck-toolbar__items, .cke_toolbox, .cke"),x=m?[...m.querySelectorAll(".getTablestylesButtom")]:[];x.length||(x=[...e.doc.querySelectorAll(".getTablestylesButtom")]);for(let v of x)v.classList.remove("cke_button_disabled")}function d(l,m){let x='<table border="1" cellspacing="1" cellpadding="1" style="border-collapse:collapse; border-color:#646464;margin-left:auto; margin-right:auto; width:80%;">';x+="  <tbody>";for(let v=0;v<=l;v+=1){x+="      <tr>";for(let b=0;b<=m;b+=1)x+='          <td><p class="Tabela_Texto_Alinhado_Esquerda" ><br></p></td>';x+="      </tr>"}return`${x}  </tbody></table>`}function i(l,m){let x=m?m.nextElementSibling:o.getBodyContainer(l)?.lastElementChild,v=x?.tagName==="TABLE"?x.querySelector("td p"):null;if(!v)return;let b=v.ownerDocument,p=b.defaultView?.getSelection?.();if(!p)return;let f=b.createRange();f.setStart(v.firstChild??v,0),f.collapse(!0),p.removeAllRanges(),p.addRange(f)}function c(l){let m=o.getInstance(l);if(!m){t();return}let x=d(Ie(l,"data-row"),Ie(l,"data-col")),v=o.getSelectionParagraph(m);o.withEdit(m,()=>{if(!v)return o.insertHtml(m,x);let b=v.nextElementSibling;b?o.insertHtmlBefore(m,b,x):o.appendToBody(m,x)}),t(),s(l),i(m,v)}return{getQuickTable:a,quickTableOver:r,hideQuickTable:t,quickTableClick:c}}};function Ho(e,o,t,r,n){let a=e.adaptador;if(a.versao===5){let d=Le(o,t);return d&&oo(e,d)?(a.recusarEscrita(),!1):t.id?!0:!!e.win.SeiProGhs?.setAtributos(t,{id:r},o)}if(a.somenteLeitura(o))return a.recusarEscrita(),!1;if(n)for(let d of t.querySelectorAll(`a.${n}`))d.remove();let s=t.ownerDocument.createElement("a");return s.setAttribute("name",r),n&&(s.className=n),t.prepend(s),!0}function Qo(e,o,t=!1){if(t&&e.id)return e.id;let r=e.querySelector(`a[name^="${o}"]`);return r?r.getAttribute("name"):e.id?.startsWith(o)?e.id:null}var Td=[1,2,3,4],or=["Paragrafo_Numerado_Nivel","Item_Nivel"];function Hi(e){let o=or.map(()=>[0,0,0,0]);return e.map(({classe:t})=>{if(t==="sessionBreakPro"){for(let r of o)r.fill(0);return{item:""}}for(let r=0;r<or.length;r+=1)for(let n of Td){if(t!==`${or[r]}${n}`)continue;let a=o[r];a[n-1]=(a[n-1]??0)+1;for(let s=n;s<4;s+=1)a[s]=0;return{item:a.slice(0,n).join(".")}}return{item:""}})}var so="RefPro_",Dd="refpro",Qi=(e,o,t)=>`[${o||e.trim()===""?"":`${e.trim()} `}${t}]`,Fi={id:"ref-interna",globais(e){let o=e.adaptador,t=l=>X(e.doc,l);function r(l){let m=l??o.getInstance();if(!m)return!1;let x=o.findInBody(m,"p");if(!x.length)return!1;let v=Hi(x.map(p=>({classe:(p.getAttribute("class")??"").trim()}))),b=[];return x.forEach((p,f)=>{let w=v[f]?.item;if(!w)return;let k=Qo(p,so,o.versao===5),S=k?.startsWith(so)?k.slice(so.length):k??Re(16);b.push({ref:S,nome:k??`${so}${S}`,item:w,text:p.textContent??"",ancorado:!!k,el:p})}),b}function n(l,m){let x=new Set(m.filter(v=>v.ancorado&&!v.nome.startsWith(so)).map(v=>v.nome));return o.findInBody(l,'a[href^="#"]').filter(v=>(v.getAttribute("href")??"").startsWith(`#${so}`)||x.has((v.getAttribute("href")??"").slice(1))&&/^\[[^\]]*\d[^\]]*\]$/.test((v.textContent??"").trim()))}function a(l,m,x){let v=r(l),b=[];if(!v)return{mudar:b,perdidas:0};let p=n(l,v);if(!p.length)return{mudar:b,perdidas:0};let f=new Map(v.filter(k=>k.ancorado).map(k=>[k.nome,k.item])),w=0;for(let k of p){let S=f.get((k.getAttribute("href")??"").slice(1));if(S===void 0){w+=1;continue}let C=Qi(m,x,S);(k.textContent??"")!==C&&b.push({a:k,texto:C})}return{mudar:b,perdidas:w}}function s(l,m,x){let{mudar:v,perdidas:b}=a(l,m,x),p=0;return v.length&&o.withEdit(l,()=>p=Ut(e,v)),{atualizadas:p,perdidas:b,recusadas:v.length-p}}function d(l,m,x){let v,b,p;typeof l=="string"||l===void 0?(v=o.getInstance(),b=l??"",p=m===!0):(v=l,b=typeof m=="string"?m:"",p=x===!0),v&&s(v,b,p)}function i(l){let m=o.getInstance(l);if(!m)return;let x=r(m);if(!x||x.length===0){t("O documento n\xE3o tem par\xE1grafos numerados para referenciar.");return}let v=g("input",{type:"text",id:"prefixo",placeholder:"ex.: item, par\xE1grafo, art.",autocomplete:"off"}),b=g("input",{type:"checkbox",id:"hidePrefix"}),p=g("label",{class:"spro-caixa"},b,g("span",{},"N\xE3o utilizar prefixo")),f=g("select",{id:"selectRef",multiple:"multiple",size:String(Math.min(8,Math.max(4,x.length)))},...x.map(S=>{let C=S.text.trim(),D=C.replace(/^(.{50}[^\s]*)[\s\S]*/,"$1");return g("option",{value:`${S.ref}-${S.item}`},`${S.item}. ${D}${D.length<C.length?"...":""}`)})),w=()=>b.matches(":checked")||v.value.trim()==="",k=te(e.doc,{titulo:"Inserir refer\xEAncia interna",largura:640,conteudo:re(Q("Prefixo",{para:"prefixo"},v,p),Q("Par\xE1grafos numerados",{para:"selectRef",dica:"Selecione um ou mais (Ctrl ou Shift para v\xE1rios)."},f),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>{let{perdidas:S,recusadas:C}=s(m,v.value,w());ze(e),!C&&t(S?`Refer\xEAncias atualizadas. ${S} apontam para par\xE1grafos que n\xE3o existem mais.`:"Refer\xEAncias atualizadas com sucesso")}},"Atualizar refer\xEAncias"),g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let S=x.filter(C=>[...f.querySelectorAll("option")].some(D=>D.value===`${C.ref}-${C.item}`&&D.selected));if(!S.length){t("Selecione ao menos um par\xE1grafo numerado.");return}c(m,S,v.value,w())&&k.fechar()}},"Inserir")))})}function c(l,m,x,v){if(o.somenteLeitura(l))return o.recusarEscrita(),!1;let b=m.filter(k=>k.el.isConnected);if(!b.length)return t("Os par\xE1grafos escolhidos n\xE3o existem mais no documento."),!1;let p=b.map(k=>`<a href="#${ne(k.nome)}" class="ancoraSei refInternaPro anchorRefInternaPro" contenteditable="false">${ne(Qi(x,v,k.item))}</a>`),f=p.length>1?`${p.slice(0,-1).join(", ")} e ${p.at(-1)}`:p[0]??"",w=!1;return o.withEdit(l,()=>{let{mudar:k}=a(l,x,v);k.length&&Ut(e,k);for(let S of b)if(!S.ancorado&&!Ho(e,l,S.el,S.nome,Dd))return;o.insertHtml(l,` ${f} `),w=!0}),ze(e),w}return{getRefInterna:i,updateRefsInternas:d,getNiveisParagrafos:r,clickScroolToRef:()=>ze(e)}},iniciar(e){ze(e)}};var Ld={fundo:"#F0F8FF",texto:"#0000FF",tag:"u"},Nd={fundo:"#FFF0F5",texto:"#FF0000",tag:"s"},lo=e=>e==="add"?Ld:Nd,Pd="position:fixed;z-index:2147483000;padding:10px;background:#fff;border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2);text-align:left;",_d=new Set(["Shift","Meta","Control","Alt","AltGraph","CapsLock","NumLock","ScrollLock","Escape","ContextMenu","Dead","Unidentified","Process","Home","End","PageUp","PageDown","Insert"]),Rd="Nenhuma revis\xE3o identificada neste documento.",Od="Revis\xF5es realizadas com sucesso",zd="No editor do SEI 5, o rastreio autom\xE1tico de altera\xE7\xF5es ao digitar ainda n\xE3o est\xE1 dispon\xEDvel. Selecione um trecho antes de digitar para registrar a revis\xE3o, ou use o gerenciador de revis\xF5es.";function tr(){let e=new Date,o=t=>String(t).padStart(2,"0");return`${o(e.getDate())}/${o(e.getMonth()+1)}/${e.getFullYear()} ${o(e.getHours())}:${o(e.getMinutes())}`}function Fo(e){let o=e.parentNode;o&&(o.insertBefore(e.ownerDocument.createTextNode(e.textContent??""),e),o.removeChild(e))}function Ui(e){let o=e.previousElementSibling;o?.classList?.contains("reviewSP")&&o.parentNode?.removeChild(o)}function Ke(e){e.parentNode?.removeChild(e)}function qd(e,o){for(let a of[...e.querySelectorAll(".reviewDisplayPro")])Ke(a);let t=o.mode;if(t==="acceptAll"||t==="rejectAll"){for(let a of[...e.querySelectorAll(".reviewSeiPro")]){let s=a.getAttribute("data-review");s==="add"?(Ui(a),t==="acceptAll"?Fo(a):Ke(a)):s==="delete"&&(t==="acceptAll"?Ke(a):Fo(a))}return}if(t!=="accept"&&t!=="reject")return;let r=[...e.querySelectorAll("span[data-id-review]")].find(a=>a.getAttribute("data-id-review")===String(o.idReview));if(!r)return;let n=(r.getAttribute("data-review")??o.type)==="add";n&&Ui(r),t==="accept"?n?Fo(r):Ke(r):n?Ke(r):Fo(r)}var $d=new Set(["P","SPAN","B","I","U","S","STRONG","EM","BR","SUB","SUP","DEL","INS"]),jd=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","BASE","FORM","SVG","MATH","TEMPLATE","NOSCRIPT"]),Bd=new Set(["class","style"]);function Hd(e){for(let o of[...e.querySelectorAll(".reviewDisplayPro")])Ke(o);for(let o of[...e.querySelectorAll("*")]){if(!o.parentNode)continue;let t=o.tagName.toUpperCase();jd.has(t)?Ke(o):$d.has(t)||o.replaceWith(...o.childNodes)}for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes]){let r=t.name.toLowerCase(),n=r==="style"&&/url\s*\(|expression|javascript:|@import/i.test(t.value);(!Bd.has(r)||n)&&o.removeAttribute(t.name)}}var Gi=new WeakMap,Qd=e=>{let o=Gi.get(e);if(o)return o;let t={balao:null,gerenciador:null,instrumentados:new WeakSet,avisouCk5:!1,mousedownLigado:!1};return Gi.set(e,t),t};function Vi(e){let o=e.adaptador,t=Qd(e),r=e.win,n=e.doc,a=P=>X(n,P),s=()=>{let P=r.getOptionsPro?.("usuarioSistema");return typeof P=="string"?P:""},d=P=>new e.win.DOMParser().parseFromString(`<!doctype html><html><body>${P}</body></html>`,"text/html");function i(P,z,H){let Y=P.comment??"",K=String(P.id_review),U=String(P.type),ee=lo(U),se=P.html?typeof P.html=="string"?Ee(n,P.html):P.html:null,ge=(Te,Ce,Ze,ks,Es)=>{let Ko=g("span",{class:"action",role:"button",tabindex:"0",style:`float:right;font-size:80%;margin-left:10px;cursor:pointer;color:${Ce};`,...H?{}:{"data-spro-click":"parent.removeReviewPro"},"data-readonly":String(z),"data-id-review":K,"data-mode":Te,"data-type":U,title:ks},he(Es,14,n),` ${Ze}`);return H&&(Ko.addEventListener("click",()=>H.decidir(Te,K,U,z)),Ko.addEventListener("keydown",gr=>{let fr=gr.key;(fr==="Enter"||fr===" ")&&(gr.preventDefault(),H.decidir(Te,K,U,z))})),Ko},xe=Y===""?z?"Nenhum coment\xE1rio":"Adicionar coment\xE1rio":Y,ke=Te=>{let Ce=g("span",{style:"color:#777;font-size:90%;display:block;font-style:italic;margin:10px 0 5px 0;padding:5px;border-radius:5px;",...Te?{"data-info":Y===""?"new":"update",...H?{}:{"data-spro-click":"parent.addCommentReviewPro"}}:{}},he("nota",14,n)," ",g("span",{class:"commentReview info",style:"padding:3px;"},xe));return Te&&H&&Ce.addEventListener("click",()=>H.comentar(Ce)),Ce},He=s()===P.user&&!z;return g("div",{class:"reviewDisplayPro",unselectable:"on"},g("span",{contenteditable:"false"},P.text?g("span",{style:"margin:5px;display:block;"},g("span",{style:`background-color:${ee.fundo};`},g(ee.tag,{style:`color:${ee.texto};`},P.text))):null,se?g("div",{class:"textReview","data-spro-tip":"Clique para rolar at\xE9 o texto",...H?{onclick:()=>H.rolar(K)}:{"data-spro-click":"scroolToReview","data-spro-args":JSON.stringify([K])}},...se):null,g("span",{style:"color:#777;font-size:90%;margin-left:5px;"},he("pessoa",14,n),g("span",{class:"info"})," ",g("strong",{class:"title-reviewtip",title:P.user},P.user)),g("span",{style:"color:#777;font-size:80%;margin-left:10px;font-style:italic;"},he("relogio",13,n),` ${P.date}`),ge("accept","#9CB639","Aceitar","Aceitar revis\xE3o","check"),ge("reject","#E46E64","Rejeitar","Rejeitar revis\xE3o","cancelar"),He?ke(!0):Y===""&&!z?null:ke(!1)))}function c(P){return{date:P.getAttribute("data-date-review")??"",id_review:P.getAttribute("data-id-review")??"",type:P.getAttribute("data-review")??"",user:P.getAttribute("data-user-review")??"",comment:P.getAttribute("data-comment")??"",text:!1}}function l(P,z){return o.somenteLeitura(P)?(o.recusarEscrita(),!1):(o.versao===4?o.withEdit(P,()=>o.transformBodyHtml(P,z)):o.transformBodyHtml(P,z),!0)}function m(P,z){let H=d(P).body;return z(H),H.innerHTML}function x(P){let z=t.balao;if(z){if(!P){let H=!1;try{H=z.el.matches(":hover")}catch{H=!1}if(H)return}z.el.remove(),t.balao=null}}function v(P,z){x(!0);let H=P?.closest?.("span.reviewSeiPro");if(!H)return;let Y={rolar:ee=>q(ee),decidir:(ee,se,ge,xe)=>D({mode:ee,idReview:se,type:ge,readonly:xe}),comentar:ee=>w(ee)},K=i(c(H),!1,Y);K.setAttribute("style",Pd),n.body.append(K),t.balao={el:K,marca:H};let U=H.getBoundingClientRect?.();if(U){let ee=H.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),se=K.getBoundingClientRect?.().width??0,ge=Math.max(8,Math.min(U.left+(ee?.left??0),(e.win.innerWidth||0)-se-8));K.style.left=`${ge}px`,K.style.top=`${U.bottom+(ee?.top??0)+4}px`,K.style.setProperty("margin","0","important")}}function b(P){x(!1)}function p(P,z){z!==""?(P.setAttribute("data-comment",z.replace(/(\r\n|\n|\r)/gm," ")),P.setAttribute("data-date-review",tr())):P.removeAttribute("data-comment")}function f(P){let z=o.getInstance(P);if(!z)return;if(o.versao!==5){o.saveSnapshot(z);return}let H=P.getAttribute("data-id-review")??"",Y=P.getAttribute("data-comment"),K=P.getAttribute("data-date-review");l(z,U=>m(U,ee=>{let se=[...ee.querySelectorAll("span[data-id-review]")].find(ge=>ge.getAttribute("data-id-review")===H);se&&(Y!==null?(se.setAttribute("data-comment",Y),K!==null&&se.setAttribute("data-date-review",K)):se.removeAttribute("data-comment"))}))}function w(P){let z=P.querySelector(".commentReview");if(!z)return;let H=o.getInstance(P);if(H&&o.somenteLeitura(H)){o.recusarEscrita();return}let Y=(t.balao?.el.contains(P)?t.balao.marca:null)??P.closest(".reviewSeiPro");if(!Y||(P.getAttribute("data-info")==="new"&&(z.textContent=""),z.setAttribute("contenteditable","true"),z.focus?.(),z.getAttribute("data-spro-edicao")))return;z.setAttribute("data-spro-edicao","sim");let K=()=>{let U=(z.textContent??"").trim();P.setAttribute("data-info",U!==""?"update":"new"),p(Y,U)};z.addEventListener("keydown",U=>{if(U.key==="Enter"){U.preventDefault(),z.blur?.();return}setTimeout(K,100)}),z.addEventListener("blur",()=>{K(),f(Y)})}function k(P){P&&w(P)}function S(P){let z=n.querySelector("#boxReviews");z&&(z.replaceChildren(g("div",{class:"spro-nota"},g("label",{},P))),n.querySelector("#reviewBarra")?.setAttribute("hidden",""))}function C(P,z,H){let Y=z??o.getInstance(P);if(!Y)return;let K=H??{mode:P?.getAttribute("data-mode")??void 0,idReview:P?.getAttribute("data-id-review")??void 0,type:P?.getAttribute("data-type")??void 0,readonly:P?.getAttribute("data-readonly")==="true"};if(x(!0),!l(Y,ee=>m(ee,se=>qd(se,K))))return;if(K.mode==="acceptAll"||K.mode==="rejectAll"){if(!n.querySelector("#boxReviews"))return;S(Od);let ee=t.gerenciador;setTimeout(()=>{ee&&t.gerenciador===ee&&ee.fechar()},3e3)}else K.readonly&&J()}function D(P){let z=o.getInstance();z&&C(null,z,P)}function R(P){let z=o.getInstance(P);z&&C(P,z)}function j(P){for(let z of o.getAllInstances()){let H=o.findInBody(z,".reviewSeiPro").find(Y=>Y.getAttribute("data-id-review")===P);if(H)return H}return null}function q(P){let z=j(String(P));if(!z)return;let H=n.getElementById("divEditores");if(o.versao===4&&H?.scrollTo){let Y=z.closest("p")??z,K=Y.getBoundingClientRect?.();if(K){H.scrollTo({top:K.top+(Y.ownerDocument.defaultView?.pageYOffset??0)+200,behavior:"smooth"});return}}z.scrollIntoView?.({behavior:"smooth",block:"center"})}function O(P,z,H,Y=!0){let K=lo(P);return g("span",{"data-review":P,class:"reviewSeiPro","data-id-review":z,"data-date-review":tr(),"data-user-review":s(),style:`background-color:${K.fundo};`},...Y?[g(K.tag,{style:`color:${K.texto};`},...H)]:H)}function B(P,z,H,Y,K,U){let ee=Re(8);if(H==="change"){if(o.versao===4){let Ze={"data-review":z,"data-user-review":s(),"data-date-review":tr(),"data-id-review":ee,class:"reviewSeiPro"};o.applyStyle(P,{element:"span",attributes:{...Ze,style:`background-color: ${lo(z).fundo}`}}),o.applyStyle(P,{element:lo(z).tag,attributes:{...Ze,style:`color:${lo(z).texto}`}});return}let ke=o.getSelectedHtml(P),He=lo(z),Te=ke?Ee(n,ke):[g(He.tag,{style:`color:${He.texto};`})],Ce=O(z,ee,Te,!1);o.withEdit(P,()=>o.insertHtml(P,Ce.outerHTML));return}let se=O(z,ee,[n.createTextNode(Y)]),ge=K?'<span class="reviewSP">&nbsp;</span> ':"",xe=U?`${g("p",{class:U},se).outerHTML} `:se.outerHTML+ge;o.withEdit(P,()=>o.insertHtml(P,xe))}function V(P,z,H,Y,K){let U=o.getInstance();U&&B(U,P==="delete"?"delete":"add",z==="change"?"change":"insert",H??"",Y??!1,K??!1)}let G=()=>[...n.querySelectorAll(".getReviewButton")],W=()=>G().some(P=>P.classList.contains("cke_button_on"));function E(P){let z=P,H=typeof z.getSelection=="function"?z.getSelection():null;return H&&typeof H.getRanges=="function"&&typeof z.createRange=="function"?z:null}let y=()=>e.win.CKEDITOR??{};function u(P){let z=P.getSelection()?.getRanges()??[],H=z[z.length-1];if(!H||!P.createRange)return null;let Y=P.createRange();return Y.setStart(H.endContainer,H.endOffset),Y.setEnd(H.endContainer,H.endOffset),Y}function h(P,z){let H=P.getSelection()?.getRanges()[0];if(!H)return null;let Y=H.startContainer,K=y(),U=K.NODE_TEXT??3,ee=z==="prev"?H.startOffset-1:H.startOffset;if(Y.type===U&&H.startOffset)return Y.getText()[ee]??null;let se=K.dom?.walker;if(!se||!P.editable)return null;H.collapse(!0),H.setStartAt(P.editable(),K.POSITION_AFTER_START??3);let ge=new se(H);for(let xe=ge.previous();xe;xe=ge.previous())if(xe.type===U)return xe.getText().slice(-1);return null}function A(P){let z=P.getSelection()?.getNative?.(),H=z?.focusNode?.parentElement??null,Y=z?.anchorNode?.parentElement??null,K=[];for(let U=H;U&&(K.push(U.cloneNode(!0)),U!==Y);U=U.nextElementSibling);return K}let I=P=>P?.closest("span")?.getAttribute("data-review")==="add";function M(P,z,H){let Y=H.data?.keyCode,K=H.data?.domEvent?.$?.key??"",U=z.getSelection();if(!U)return;let ee=U.getStartElement()?.$??null,se=ee?.closest("span")??null,ge=U.getSelectedText();if(se?.classList.contains("commentReview"))return;let xe=ke=>ke===" "?"\xA0":ke;if(ge===""&&Y===8&&se?.getAttribute("data-review")!=="add"){o.saveSnapshot(P);let ke=u(z),He=h(z,"prev");He&&B(P,"delete","insert",xe(He),!1,!1),ke&&U.selectRanges([ke]),o.saveSnapshot(P)}else if(ge===""&&Y===46){o.saveSnapshot(P),u(z);let ke=h(z,"next");ke&&B(P,"delete","insert",xe(ke),!1,!1),o.saveSnapshot(P)}else if(!L(K,H))if(ge!==""){o.saveSnapshot(P);let ke=N(Y,K);if(ge.includes(`

`)){for(let Ce of A(z))B(P,"delete","insert",Ce.textContent??"",!0,Ce.getAttribute("class")??!1);o.saveSnapshot(P)}else B(P,"delete","insert",ge,!0,!1),B(P,"add","insert",ke,!1,!1),o.saveSnapshot(P);let Te=(z.getSelection()?.getStartElement()?.$??null)?.closest("span")??null;if(Y!==8&&Y!==46&&K.length===1&&Te?.getAttribute("data-review")==="add"){let Ce=u(z);setTimeout(()=>{for(let Ze of Te.querySelectorAll("u"))Ze.textContent=K;Ce&&z.getSelection()?.selectRanges([Ce])})}}else I(ee)||(o.saveSnapshot(P),B(P,"add","change","",!1,!1),o.saveSnapshot(P))}let L=(P,z)=>P===""||_d.has(P)||P.startsWith("Arrow")||T(z),T=P=>{let z=P.data?.domEvent?.$;return!!(z&&(z.ctrlKey||z.metaKey)&&!z.altKey)};function N(P,z){return P===8?" ":P===46||P===32?"":z.length===1?z:""}function _(P,z){let H=z.data?.keyCode,Y=z.data?.domEvent?.$?.key??"";if(L(Y,z))return;let K=o.getSelectedText(P);if(K!==""){let U=N(H,Y);B(P,"delete","insert",K,!0,!1),U&&B(P,"add","insert",U,!1,!1);return}t.avisouCk5||(t.avisouCk5=!0,a(zd))}function $(P){let z=o.getInstance();z&&Z(z,P??{})}function F(P){let z=o.getInstance(P??null);return!z||t.instrumentados.has(z)?!1:(o.versao===4?o.on(z,"key",H=>{W()&&Z(z,H)}):o.on(z,"keydown",H=>{let Y=H;W()&&Z(z,{data:{keyCode:Y.keyCode,domEvent:{$:Y}}})}),t.instrumentados.add(z),!0)}function Z(P,z){let H=o.versao===4?E(P):null;H?M(P,H,z):_(P,z)}function oe(P){let z=G(),H=!W();for(let Y of z)Y.classList.add(H?"cke_button_on":"cke_button_off"),Y.classList.remove(H?"cke_button_off":"cke_button_on"),Y.setAttribute("aria-pressed",String(H));H&&F(P??null)}function ie(P){let z=o.findInBody(P,".reviewSeiPro"),H=new Set,Y={rolar:U=>q(U),decidir:(U,ee,se,ge)=>D({mode:U,idReview:ee,type:se,readonly:ge}),comentar:()=>{}},K=[];for(let U of z){let ee=U.getAttribute("data-id-review")??"";if(ee!==""&&H.has(ee))continue;H.add(ee);let se=(U.closest("p")??U).cloneNode(!0);for(let xe of[se,...se.querySelectorAll(".reviewSeiPro")])xe.classList.contains("reviewSeiPro")&&(xe.getAttribute("data-id-review")??"")===ee&&xe.classList.add("reviewHighlights");Hd(se);let ge=[...se.childNodes].map(xe=>n.importNode(xe,!0));K.push(i({...c(U),html:ge},!0,Y))}return K}function J(P){let z=n.querySelector("#boxReviews");if(!z)return;x(!0);let H=o.getInstance(),Y=H?ie(H):[],K=n.querySelector("#reviewBarra");if(Y.length===0){z.replaceChildren(g("div",{class:"spro-nota"},g("label",{},P??Rd))),K?.setAttribute("hidden","");return}z.replaceChildren(...Y),K?.removeAttribute("hidden");let U=n.querySelector("#reviewContagem");U&&(U.textContent=Y.length===1?"1 revis\xE3o no documento":`${Y.length} revis\xF5es no documento`)}function me(P){if(!o.getInstance(P??null))return;t.gerenciador?.fechar();let H=se=>()=>D({mode:se}),Y=g("button",{type:"button",class:"spro-botao",id:"reviewRejectAll",title:"Rejeitar todas as revis\xF5es",onclick:H("rejectAll")},"Rejeitar todas"),K=g("button",{type:"button",class:"spro-botao primario",id:"reviewAcceptAll",title:"Aceitar todas as revis\xF5es",onclick:H("acceptAll")},"Aceitar todas"),U=re(ce("Altera\xE7\xF5es e coment\xE1rios marcados no texto. Aceitar mant\xE9m a altera\xE7\xE3o; rejeitar a desfaz. Clique no trecho para ir at\xE9 ele no documento."),g("div",{class:"spro-barra",id:"reviewBarra"},g("span",{class:"spro-nota",id:"reviewContagem"}),g("div",{style:"display:flex;gap:8px;"},Y,K)),g("div",{id:"boxReviews"}));U.id="dialogReviewPro";let ee=te(n,{titulo:"Gerenciar Revis\xF5es",largura:700,conteudo:U,aoFechar:()=>{t.gerenciador===ee&&(t.gerenciador=null),x(!0)}});t.gerenciador=ee,J()}return{globais:{setStyleReview:V,showReviewTips:v,hideReviewTips:b,scroolToReview:q,getHtmlReviewDisplayPro:(P,z)=>i(P,z??!1,null).outerHTML,addCommentReviewPro:k,removeReviewPro:R,setRemoveReviewPro:C,getBoxCtrReview:me,getDialogReview:()=>{},contentDialogReview:J,getBoxReview:oe,initStyleReview:F,getStyleReview:$},iniciar:()=>{o.versao!==5||t.mousedownLigado||(t.mousedownLigado=!0,n.addEventListener("mousedown",P=>{let z=P.target;if(!z||t.balao?.el.contains(z))return;let H=z.closest?.("span.reviewSeiPro");H&&z.closest(".ck-editor__editable_inline")&&e.checkOpcao("revisaotexto")?v(H):x(!1)},!0))}}}var Wi={id:"review",globais:e=>Vi(e).globais,iniciar:e=>Vi(e).iniciar()};var Fd='<p class="sessionBreakPro" style="counter-reset: paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 "></p>',Ud="paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 ",Yi={id:"session-break",globais:e=>({getSessionBreak:o=>Bo(e,o,Fd,(t,r)=>{if(e.adaptador.versao!==5)return;let n=t,a=n.plugins?.has("GeneralHtmlSupport")?n.plugins.get("GeneralHtmlSupport"):null,s=Le(n,r)?.previousSibling;a&&s?.name==="paragraph"&&a.setModelHtmlStyles("p",{"counter-reset":Ud},s)})})};var Gd="\u2588",Me="sigiloSEI",Be="sigiloSEI_tarja",Vd="https://seipro.app/pages/SIGILODOC.html",Vo=e=>e,Wd=e=>String(e).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Go=(e,o)=>new RegExp(`\\b${Wd(e)}\\b`,o),je=(e,o,t)=>e===1?o:t,Yd=e=>e.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi)??[],Kd=e=>e.match(/(([0-9]{3}.[0-9]{3}.[0-9]{3}-[0-9]{2}))/gi)??[],Ki=e=>[...e].sort().filter((o,t,r)=>!t||o!==r[t-1]);function rr(e){let o=e.parentNode;if(o){for(;e.firstChild;)o.insertBefore(e.firstChild,e);o.removeChild(e)}}function Zi(e,o){let t=Go(o,"igm");for(let r of[...e.childNodes])if(r.nodeType===3){let n=r.nodeValue??"";if(t.lastIndex=0,!t.test(n))continue;t.lastIndex=0;let a=r.ownerDocument,s=a.createDocumentFragment(),d=0,i=t.exec(n);for(;i!==null;){if(i[0]==="")t.lastIndex++;else{i.index>d&&s.appendChild(a.createTextNode(n.slice(d,i.index)));let c=a.createElement("span");c.className=Me,c.textContent=i[0],s.appendChild(c),d=i.index+i[0].length}i=t.exec(n)}d<n.length&&s.appendChild(a.createTextNode(n.slice(d))),r.parentNode?.insertBefore(s,r),r.parentNode?.removeChild(r)}else if(r.nodeType===1){let n=r;if(n.classList?.contains(Me)||n.classList?.contains(Be))continue;Zi(n,o)}}function Ji(e){let o=e?.classes;if(!o)return[];if(typeof o=="string")return o.split(/\s+/);if(Array.isArray(o))return o.slice();let t=o;if(typeof t.forEach=="function"){let r=[];return t.forEach(n=>{r.push(n)}),r}return Object.keys(o)}function Uo(e){return!e||typeof e.is!="function"||!e.is("$text")?!1:Ji(e.getAttribute("htmlSpan")).includes(Me)}function Zd(e){let o={...e},t=Ji(e).filter(n=>n&&n!==Me);t.length?o.classes=t:delete o.classes;let r=n=>!n||typeof n=="object"&&Object.keys(n).length===0;return r(o.classes)&&r(o.attributes)&&r(o.styles)?null:o}function Jd(e){try{let o=e.document.selection,t=o.getFirstPosition();if(!t)return null;let r=t.textNode;if(Uo(r)||(r=Uo(t.nodeAfter)?t.nodeAfter:o.isCollapsed&&Uo(t.nodeBefore)?t.nodeBefore:null),!r)return null;let n=r.getAttribute("htmlSpan"),a=JSON.stringify(n),s=c=>Uo(c)&&JSON.stringify(c.getAttribute("htmlSpan"))===a,d=r,i=r;for(;s(d.previousSibling);)d=d.previousSibling;for(;s(i.nextSibling);)i=i.nextSibling;return{range:e.createRange(e.createPositionBefore(d),e.createPositionAfter(i)),valor:n}}catch{return null}}function nr(e){if(!e)return;let o=Vo(e);if(o.model||o._saidaSigiloProRegistrada)return;let t=o.dataProcessor?.htmlFilter;!t||typeof t.addRules!="function"||(o._saidaSigiloProRegistrada=!0,t.addRules({elements:{span(r){let n=r.attributes;n&&/(^|\s)sigiloSEI_tarja(\s|$)/.test(n.class??"")&&delete n["data-text"]}}},{applyToAll:!0}))}function Xd(e){if(!e)return!1;if(typeof e=="string")return/(^|\s)sigiloSEI_tarja(\s|$)/.test(e);let o=e;return typeof o.indexOf=="function"?o.indexOf(Be)!==-1:typeof o.has=="function"?o.has(Be):Object.hasOwn(e,Be)}function ar(e){if(!e)return;let o=Vo(e);if(!o.model||o._saidaSigiloCK5ProRegistrada)return;let t=o.data?.downcastDispatcher;!t||typeof t.on!="function"||(o._saidaSigiloCK5ProRegistrada=!0,t.on("attribute",(r,n,a)=>{if(a?.options?.seiProInterno)return;let s=n?.attributeNewValue;if(!s||typeof s!="object"||!s.attributes||!Object.hasOwn(s.attributes,"data-text")||!Xd(s.classes))return;let d={};for(let i of Object.keys(s.attributes))i!=="data-text"&&(d[i]=s.attributes[i]);n.attributeNewValue={...s,attributes:d}},{priority:"high"}))}function eu(e){nr(e),ar(e)}function Pe(e,...o){let t=e==="ok"?"check":e==="aviso"?"alerta":"nota",r=e==="ok"?"var(--spro-ok)":e==="aviso"?"var(--spro-aviso)":"var(--spro-destaque)",n=he(t,15);return n.setAttribute("style",`color:${r};vertical-align:-2px;margin-right:6px;`),g("label",{},n,...o)}var ou=()=>g("br"),Xi={id:"sigilo",globais(e){let o=e.adaptador,t=e.win,r=C=>X(e.doc,C);function n(C,D){let R=e.doc.defaultView?.DOMParser??globalThis.DOMParser,j=new R().parseFromString(`<!doctype html><html><body>${C}</body></html>`,"text/html");return D(j.body),j.body.innerHTML}function a(C){let D=null;return o.transformBodyHtml(C,R=>(D=R,R)),D}let s=(C,D)=>typeof t.randomNumber=="function"?t.randomNumber(C,D):Math.floor(Math.random()*(D-C+1)+C);function d(C,D){if(typeof t.hasSelection=="function"&&!t.hasSelection(C))return r(D),null;let R=o.getSelectedHtml(C);return R||(r(D),null)}function i(C){let D=o.getInstance(C);if(!D)return;if(o.somenteLeitura(D)){o.recusarEscrita();return}let R=Vo(D).model;if(R){let B=Jd(R);if(B){R.change(V=>{let G=Zd(B.valor);G?V.setAttribute("htmlSpan",G,B.range):V.removeAttribute("htmlSpan",B.range)});return}}let j=R?null:o.getSelectionElement(D),q=j?.closest?j.closest(`span.${Me}`):null;if(q){let B=`seiProUnmark_${Date.now()}`;try{q.setAttribute("data-seipro-unmark",B)}catch{}o.transformBodyHtml(D,V=>n(V,G=>{let W=G.querySelector(`span.${Me}[data-seipro-unmark="${B}"]`);W&&rr(W)}));return}let O=d(D,"Selecione um texto para adicionar a marca de sigilo.");O!==null&&o.withEdit(D,()=>o.insertHtml(D,`<span class="${Me}">${O}</span>`))}function c(C){let D=o.getInstance(C);if(!D)return;if(o.somenteLeitura(D)){o.recusarEscrita();return}let R=d(D,"Selecione um texto para tarjar.");R!==null&&(o.withEdit(D,()=>o.insertHtml(D,`<span class="${Me}">${R}</span>`)),setTimeout(()=>f(null,"apply",!1,!1,D),0))}let l=(C,D)=>C?.querySelector(`#${D}`)??null,m=(C,...D)=>{C&&(C.replaceChildren(...D),C.removeAttribute("hidden"))},x=C=>{C&&(C.replaceChildren(),C.setAttribute("hidden",""))},v=C=>C&&typeof C.querySelector=="function"?C:null;function b(C,D){let R=v(C);if(!R)return;let j=D??o.getInstance();if(!j)return;let q=o.getBodyContainer(j),O=q?q.querySelectorAll(`p span.${Me}`).length:0;m(l(R,"tabSigilo1_result"),O===0?Pe("info",'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o bot\xE3o de marca de sigilo da barra de ferramentas.'):Pe("info",`${O} ${je(O,"marca","marcas")} de sigilo ${je(O,"encontrada","encontradas")} no documento!`))}function p(C){let D=C??o.getInstance();D&&o.transformBodyHtml(D,R=>n(R,j=>{let q=j.querySelectorAll(`.${Be}`).length;for(let O of j.querySelectorAll(".sigiloSEI_sigilo_mark"))O.parentNode?.removeChild(O);if(q>0){let O=j.ownerDocument.createElement("p");O.setAttribute("class","sigiloSEI_sigilo_mark"),O.setAttribute("contenteditable","false"),O.setAttribute("style","font-size: 6pt;color: #ccc;font-family: monospace;"),O.textContent=`#_contem_${q}_marcas_sigilo`,j.appendChild(O)}}))}function f(C,D,R=!1,j=!1,q){let O=q??o.getInstance();if(!O)return;let B=v(C),V=l(B,"tabSigilo1_result"),G=l(B,"tabSigilo2_result"),W=l(B,"tabSigilo3_result"),E=Vo(O).model;if(D==="replace"){let y=l(B,"inputSigiloTexto"),u=R||(B?(y?.value??"").trim():""),h;if(u!==""){let A=0;j&&B&&(A=Number.parseInt(G?.querySelector(".count")?.textContent??"0",10)||0);let I=0,M=0;if(o.transformBodyHtml(O,L=>n(L,T=>{for(let _ of T.querySelectorAll("p")){for(let $ of _.querySelectorAll(`span.${Me}`))Go(u,"igm").test($.textContent??"")&&rr($);Zi(_,u)}I=[...T.querySelectorAll("p")].map(_=>_.textContent).join(" ").match(Go(u,"igm"))?.length??0})),E&&I>0){let L=Go(u,"i"),T=a(O);M=I,I=0,typeof T=="string"&&n(T,N=>{for(let _ of N.querySelectorAll(`p span.${Me}`))L.test(_.textContent??"")&&I++})}if(I===0&&M>0)h=Pe("aviso","Texto encontrado, mas o editor n\xE3o manteve a marca de sigilo.");else if(I>0){let L=I+A;h=Pe("ok",g("span",{class:"count"},String(L)),` ${je(L,"marca","marcas")} ${je(L,"adicionada","adicionadas")} com sucesso!`)}else h=Pe("info","Nenhum texto encontrado!")}else h=Pe("info","Digite um texto para adicionar a marca de sigilo");B&&(m(G,h),x(W),b(B,O))}else if(D==="remove"){let y=0;o.transformBodyHtml(O,h=>n(h,A=>{for(let I of A.querySelectorAll(`span.${Me}`))rr(I),y++;for(let I of A.querySelectorAll(`span.${Be}`)){let M=I.getAttribute("data-text");if(typeof M!="string"||M==="")continue;let L=Ee(A.ownerDocument,`<div>${M}</div>`)[0];for(;L?.firstChild;)I.parentNode?.insertBefore(L.firstChild,I);I.parentNode?.removeChild(I),y++}}));let u=y===0?Pe("info","Nenhuma marca encontrada!"):Pe("ok",`${y} ${je(y,"marca","marcas")} ${je(y,"removida","removidas")} com sucesso!`);B&&(m(W,u),x(G),b(B,O)),p(O)}else if(D==="apply"){eu(O);let y=0,u=0;if(o.transformBodyHtml(O,h=>n(h,A=>{u=A.querySelectorAll(`span.${Be}`).length;for(let I of A.querySelectorAll(`span.${Me}`))A.contains(I)&&(I.setAttribute("data-text",I.innerHTML),I.textContent=Gd.repeat(s(8,15)),I.setAttribute("class",Be),y++)})),E&&y>0){let h=a(O);typeof h=="string"&&n(h,A=>{y=Math.min(y,Math.max(0,A.querySelectorAll(`span.${Be}`).length-u))})}y>0?m(V,Pe("ok",`${y} ${je(y,"marca","marcas")} ${je(y,"tarjada","tarjadas")} com sucesso!`,ou(),`${je(y,"Esta marca tarjada poder\xE1 ser revertida","Estas marcas tarjadas poder\xE3o ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`)):B&&b(B,O),B&&(x(G),x(W)),p(O)}else if(D==="email_cpf"){B&&x(G);let u=o.getBodyContainer(O)?.textContent??"",h=Ki(Yd(u)),I=[...Ki(Kd(u)),...h];if(I.length===0){B&&m(G,Pe("info","Nenhum dado pessoal (e-mail ou CPF) encontrado!"));return}for(let M of I)f(B,"replace",M,!0,O)}}function w(C){let D=C??o.getInstance();if(!D)return;let R=o.getSelectedText(D)||"",j=g("input",{type:"text",id:"inputSigiloTexto",value:R,placeholder:"Texto a marcar",autocomplete:"off",spellcheck:"false"}),q=(h,A,I,M=!0)=>g("button",{type:"button",id:h,class:M?"spro-botao primario":"spro-botao",onclick:I},A),O=h=>g("div",{id:h,class:"spro-nota",hidden:""}),B=g("div",{id:"dialogSigiloPro",class:"spro-form"}),V=h=>()=>f(B,h,!1,!1,D),G=re(ce("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),Q("Localizar texto e adicionar marca de sigilo",{para:"inputSigiloTexto",dica:"Cada ocorr\xEAncia do texto, no documento inteiro, recebe a marca de sigilo."},g("div",{class:"spro-linha"},j,q("btnSigiloReplace","Adicionar",V("replace")))),Q("Localizar dados pessoais",{dica:"Procura e-mails e CPFs em todo o documento e adiciona a marca de sigilo a cada um."},g("div",{},q("btnSigiloEmailCpf","Localizar dados pessoais",V("email_cpf"),!1))),O("tabSigilo2_result")),W=re(ce("A tarja cobre com blocos pretos todo o texto que est\xE1 com marca de sigilo."),Q("Aplicar tarja de sigilo no documento",{},g("div",{},q("btnSigiloApply","Aplicar tarja",V("apply")))),O("tabSigilo1_result")),E=re(ce("Tira as marcas de sigilo e devolve o texto original das tarjas."),Q("Remover todas as marcas de sigilo do documento",{},g("div",{},q("btnSigiloRemove","Remover marcas",V("remove")))),O("tabSigilo3_result"),g("div",{id:"tabSigilo3_info",class:"spro-nota"},Pe("aviso","Marcas de sigilo j\xE1 tarjadas n\xE3o poder\xE3o ser revertidas ap\xF3s salvar e abandonar este editor de documentos."))),y=re(ce("Acesse o guia r\xE1pido sobre como ",g("a",{href:Vd,target:"_blank",rel:"noopener noreferrer",class:"linkDialog"},"adicionar marca de sigilo e tarjas pretas de confidencialidade"),".")),u=Ae("sigilo",[["localizar","1. Localizar texto e dados pessoais"],["tarjar","2. Tarjar marcas de sigilo"],["remover","Remover marcas"],["guia","Guia r\xE1pido"]],{localizar:G,tarjar:W,remover:E,guia:y});B.append(g("div",{id:"sigiloTabs"},u.barra,g("div",{},...u.paineis))),te(e.doc,{titulo:"Gerenciar marcas de sigilo do documento",largura:720,conteudo:B}),u.selecionar("localizar"),b(B,D)}function k(C){let D=o.getInstance(C);D&&w(D)}function S(){}return{getMarkSigilo:i,getTarjaSigilo:c,getBoxSigilo:k,getDialogSigilo:S,openDialogSigilo:w,actionsMarkSigilo:f,registrarSaidaSigiloCK4Pro:nr,registrarSaidaSigiloCK5Pro:ar,rodapeSigiloMark:p,htmlTabSigiloResult:b}},iniciar(e){if(e.adaptador.versao===5)ar(e.adaptador.getInstance());else for(let o of e.adaptador.getAllInstances())nr(o)}};var es=["seiSlim","seiSlim_parent","seiSlim_view"],Wo="seiSlim_editor";function os(e,o){for(let t of e.doc.querySelectorAll(".getNewStyleButton"))t.classList.toggle("cke_button_on",o),t.classList.toggle("cke_button_off",!o)}function ts(e,o){if(o){for(let t of e.doc.head.querySelectorAll('link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]'))t.remove();e.win.insertFontIcon?.("head"),e.doc.body.classList.add(...es),(e.win.localStorage?.getItem("darkModePro")||e.doc.documentElement.getAttribute("data-spro-tema")==="escuro")&&e.doc.body.classList.add("dark-mode")}else e.doc.body.classList.remove(...es),e.win.localStorage?.getItem("seiSlim")||e.doc.body.classList.remove("dark-mode")}var rs={id:"style-editor",iniciar(e){e.win.addEventListener("storage",o=>{let t=o;if(t.key!==Wo)return;let r=!!t.newValue;os(e,r),ts(e,r)})},globais(e){function o(t){t==="set"?e.win.localStorage.setItem(Wo,"true"):e.win.localStorage.removeItem(Wo),ts(e,t==="set")}return{getBoxStyleEditor(t){let r=!e.win.localStorage.getItem(Wo);os(e,r),o(r?"set":"remove")},updateStyleEditor:o}}};var ns="seipro-estilos-frequentes-css",ir="spro-estilo-frequente",sr="spro-estilo-frequente-ultimo",as="Mais usados";function lr(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function tu(e,o){let t=lr(e,"EstiloUI")?.estilosPermitidos;if(!t||typeof t.remove!="function"||typeof t.addMany!="function")return 0;let r=Array.from(t),n=r;try{let c=e.model.document.selection.anchor?.root?.rootName,l=lr(e,"EstiloEditing")?.getEstilosPermitidos?.(c);Array.isArray(l)&&l.length===r.length&&l.every(m=>r.includes(m))&&(n=l)}catch{}let{frequentes:a}=yo(n.map(c=>c.nome),ro(o)),s=new Set(a),d=new Map(n.map(c=>[c.nome,c])),i=[...a.map(c=>d.get(c)).filter(c=>!!c),...n.filter(c=>!s.has(c.nome))];if(i.length!==r.length||i.some((c,l)=>c!==r[l])){for(;t.length;)t.remove(0);t.addMany(i)}return a.length}function ru(e){if(e<=0)return"";let o=".ck.ck-dropdown.estilo .ck-dropdown__panel .ck-list";return[`${o} > li:nth-child(${e}) { border-bottom: 1px solid var(--ck-color-base-border, #c4c4c4); margin-bottom: 4px; padding-bottom: 4px; }`,`${o} > li:first-child::before { content: "${as}"; display: block; padding: 4px 10px 2px; font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; opacity: .65; }`].join(`
`)}var nu=[`li.${sr} { border-bottom: 1px solid #c4c4c4; margin-bottom: 3px; padding-bottom: 3px; }`,`ul.cke_panel_list > li.${ir}:first-child::before { content: "${as}"; display: block; padding: 4px 6px 2px; font: bold 10px/1.2 Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; color: #666; }`].join(`
`);function is(e,o){if(!e)return;let t=e.getElementById(ns);if(!t){if(!o)return;t=e.createElement("style"),t.id=ns,(e.head||e.documentElement).appendChild(t)}t.textContent!==o&&(t.textContent=o)}function au(e,o){let t=e?._?.list,r=t?._?.items,n=t?.element?.$;if(!r||!n)return 0;let a=n.ownerDocument,s=Object.keys(r),{frequentes:d}=yo(s,ro(o)),i=new Set(d),c=[...d,...s.filter(x=>!i.has(x))],l=a.activeElement,m=new Map;for(let x of c){let v=a.getElementById(r[x]??"");v?.parentElement&&(v.classList.toggle(ir,i.has(x)),v.classList.remove(sr),m.set(v.parentElement,[...m.get(v.parentElement)??[],v]))}for(let[x,v]of m){v.filter(f=>f.classList.contains(ir)).at(-1)?.classList.add(sr);let p=Array.from(x.children).filter(f=>v.includes(f));if(!(p.length===v.length&&p.every((f,w)=>f===v[w])))for(let f of v)x.appendChild(f)}return l&&l!==a.activeElement&&n.contains(l)&&l.focus?.(),d.length&&is(a,nu),d.length}var ss={id:"styles-frequentes",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("estilosfrequentes"))return;let o=(()=>{try{return e.win.localStorage??null}catch{return null}})();if(e.adaptador.versao===5){let t=e.adaptador.getInstance();if(!t||t.__sproEstilosFrequentes)return;t.__sproEstilosFrequentes=!0;let r=()=>{try{is(e.doc,ru(tu(t,o)))}catch{}},n=()=>lr(t,"EstiloEditing")?.estilos??{};t.commands?.get?.("estilo")?.on?.("execute",(a,s)=>{let d=s?.[0];typeof d=="string"&&Object.hasOwn(n(),d)&&(no(d,o),setTimeout(r,0))},{priority:"low"}),t.commands?.get?.("style")?.on?.("execute",(a,s)=>{let d=s?.[0]?.styleName;typeof d=="string"&&no(d,o)},{priority:"low"}),t.model?.document?.selection?.on?.("change",r,{priority:"low"}),r();return}for(let t of e.adaptador.getAllInstances()){let r=t?.ui?.get?.("Styles");if(!r||r.__sproEstilosFrequentes)continue;r.__sproEstilosFrequentes=!0;let n=r.onOpen;r.onOpen=function(...s){let d=typeof n=="function"?n.apply(this,s):void 0;try{au(this,o)}catch{}return d};let a=r.onClick;r.onClick=function(s,...d){let i=typeof a=="function"?a.call(this,s,...d):void 0;return typeof s=="string"&&no(s,o),i}}}};var iu="seipro-bookmark",ls="bookmark-",su=e=>e.replace(/^\./,""),cs={id:"sumario",globais(e){let o=e.adaptador,t=i=>X(e.doc,i);function r(i){let c=new Set;for(let l of o.findInBody(i,"p")){let m=(l.getAttribute("class")??"").trim().split(/\s+/)[0];m&&c.add(m)}return[...c]}function n(i,c,l){let m=i.map(x=>g("option",{value:`.${x}`,...x===l?{selected:"selected"}:{}},x));return c?[g("option",{value:""},"(nenhum)"),...m]:m}function a(i,c,l){let m=e.doc.querySelector(`select#${c}`);m&&m.replaceChildren(...l.map(([x,v])=>g("option",{value:v},x)))}function s(i,c,l){let m=l??o.getInstance();if(!m)return!1;let x=new Set(c.map(su).filter(Boolean));if(!x.size)return!1;if(o.somenteLeitura(m))return o.recusarEscrita(),!1;let v=o.findInBody(m,"p").filter(f=>(f.textContent??"").trim()!==""&&[...f.classList].some(w=>x.has(w)));if(!v.length)return t("Nenhum par\xE1grafo do documento tem os estilos escolhidos."),!1;let b='<p class="Texto_Alinhado_Esquerda"><strong>SUM\xC1RIO</strong></p>',p=0;return o.withEdit(m,()=>{for(let w of v){let k=Qo(w,ls,o.versao===5)??`${ls}${Re(16)}`;Ho(e,m,w,k,iu)&&(b+=`<p class="Texto_Alinhado_Esquerda"><a href="#${ne(k)}">${ne((w.textContent??"").trim())}</a></p>`,p+=1)}if(!p)return;let f=o.versao===5?o.getSelectionParagraph(m):null;f?o.insertHtmlBefore(m,f,b):o.insertHtml(m,b)}),p?!0:(t("N\xE3o foi poss\xEDvel criar o sum\xE1rio: nenhum t\xEDtulo aceitou a \xE2ncora."),!1)}function d(i,c){let l=c??o.getInstance();if(!l)return;let m=r(l);if(!m.length){t("O documento n\xE3o tem par\xE1grafos com estilo para montar o sum\xE1rio.");return}let x=(w,k,S)=>g("select",{id:w},...n(m,k,S)),v=x("listStyle1",!1,"Item_Nivel1"),b=x("listStyle2",!0,"Item_Nivel2"),p=x("listStyle3",!0,"Item_Nivel3"),f=te(e.doc,{titulo:"Inserir sum\xE1rio",conteudo:Qe(Se("Estilo do T\xEDtulo 1",v,{dica:"Obrigat\xF3rio. Cada par\xE1grafo com este estilo vira um item do sum\xE1rio."}),Se("Estilo do T\xEDtulo 2",b,{opcional:!0}),Se("Estilo do T\xEDtulo 3",p,{opcional:!0}),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=[v.value,b.value,p.value].filter(k=>k!=="");if(!w.length){t("Escolha o estilo do T\xEDtulo 1.");return}s(null,[...new Set(w)],l)&&f.fechar()}},"Inserir")))});v.focus({preventScroll:!0})}return{getSumarioDocumento(i){let c=o.getInstance(i);c&&d(null,c)},getListStylesDocumento(i,c){let l=c??o.getInstance();return l?n(r(l),!1):[]},updateSelectDialog:(i,c)=>a(null,i,c),getDialogSumarioDocumento:i=>d(null,i),getDialogSumarioDocumento_:()=>d(null),insertSumarioDocumento:(i,c)=>s(null,i,c)}}};var co={color1:{light:"#dddddd",dark:"#646464"},color2:{light:"#e2daf1",dark:"#7b54c0"},color3:{light:"#eed7e9",dark:"#b1489c"},color4:{light:"#f2d7dc",dark:"#c2495e"},color5:{light:"#ecdacf",dark:"#a85723"},color6:{light:"#dfdfc8",dark:"#6e6b06"},color7:{light:"#d1e2cc",dark:"#2f7c16"},color8:{light:"#c9e4d7",dark:"#0a824a"},color9:{light:"#cae2e6",dark:"#0e7a8b"},color10:{light:"#d4def0",dark:"#3b68b9"}};function cr(e,o=80){return{tableStyle1:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle2:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light};`,tr:["",`background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle3:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle4:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle5:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:"border: none;",tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle6:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:`background-color: ${e.light}; border-left: none; border-top: none; border-bottom: none; border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle7:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle8:{table:`border-collapse:collapse; border-bottom: 1px solid ${e.dark}; border-left: none; border-right: none; border-top: none;margin-left: auto;margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:`border-left: 1px solid ${e.dark};`,tdPrimeira:"border-right: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle9:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle10:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle11:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important`,tr:"border: none;",tdCabecalho:`background-color: ${e.dark};`,td:`background-color: ${e.light}; border-bottom: 1px solid #fff; border-right: 1px solid #fff`,tdPrimeira:`color: #fff;background-color: ${e.dark}; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important;`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle12:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light}; border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle13:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto ;width:${o}%; border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle14:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle15:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border-left: none; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:`border-bottom: 1px solid ${e.dark};`,tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle16:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle17:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto;width:${o}%;`,trCabecalho:"color: #fff;",tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle18:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 3px solid #fff !important`,tr:[`border: none; background-color: ${e.light};`,`color: #fff; border: none; background-color: ${e.dark};`],tdCabecalho:`background-color: ${e.dark};`,td:"border:none;",tdPrimeira:"border: none; border-right: 3px solid #fff",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle19:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle20:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle21:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0}}}function Yo(e){let o={};for(let t of e.split(";")){let r=t.indexOf(":");if(r<=0)continue;let n=t.slice(0,r).trim(),a=t.slice(r+1).trim();n&&a&&(o[n]=a)}return o}function lu(e,o,t){let r=[];for(let n=0;n<o;n+=1){let a=n===0,s=a?e.trCabecalho:Array.isArray(e.tr)?n%2===0?e.tr[1]:e.tr[0]:e.tr,d=Array.from({length:t},(i,c)=>({td:a?e.tdCabecalho:c===0?e.tdPrimeira:e.td,p:a?e.pCabecalho:e.p}));r.push({tr:s,celulas:d})}return{linhas:r}}var dr=e=>Array.from(e.children).filter(o=>o.tagName==="TD"||o.tagName==="TH"),cu=e=>Array.from(e.querySelectorAll("tr")).filter(o=>o.closest("table")===e);function ds(e,o,t,r,n){let a=e.adaptador,s=cu(t),d=lu(r,s.length,Math.max(0,...s.map(i=>dr(i).length)));if(a.versao===5){let i=o,c=i.plugins?.has("GeneralHtmlSupport")?i.plugins.get("GeneralHtmlSupport"):null,l=Le(i,t.closest("figure")??t);if(!c||!l)return X(e.doc,"N\xE3o foi poss\xEDvel aplicar o estilo: a tabela n\xE3o foi reconhecida pelo editor."),!1;if(oo(e,l))return a.recusarEscrita(),!1;let m=(x,v,b)=>{let p=Object.keys(Yo(v.getAttribute("style")??""));p.length&&b&&typeof c.removeModelHtmlStyles=="function"&&c.removeModelHtmlStyles(x,p,b)};return a.withEdit(o,()=>{m("table",t,l),c.setModelHtmlStyles("table",Yo(r.table),l),s.forEach((x,v)=>{let b=d.linhas[v];if(!b)return;let p=Le(i,x);m("tr",x,p),p&&c.setModelHtmlStyles("tr",Yo(b.tr),p),dr(x).forEach((f,w)=>{let k=Le(i,f);if(k){m("td",f,k),c.setModelHtmlStyles("td",Yo(b.celulas[w]?.td??""),k);for(let S of k.getChildren())S.name==="paragraph"&&i.model.change(C=>C.setAttribute("estilo",b.celulas[w]?.p,S))}})}),r.cabecalho&&i.model.change(x=>x.setAttribute("headingRows",1,l))}),!0}return a.somenteLeitura(o)?(a.recusarEscrita(),!1):(a.withEdit(o,()=>{let i=t.ownerDocument;if(t.setAttribute("style",r.table),s.forEach((c,l)=>{let m=d.linhas[l];m&&(c.setAttribute("style",m.tr),dr(c).forEach((x,v)=>{x.setAttribute("style",m.celulas[v]?.td??"");let b=m.celulas[v]?.p??"",p=Array.from(x.querySelectorAll("p")).filter(f=>f.closest("td, th")===x);if(p.length)for(let f of p)f.setAttribute("class",b);else{let f=i.createElement("p");f.setAttribute("class",b),f.append(...Array.from(x.childNodes)),x.append(f)}}))}),r.cabecalho&&s[0]&&!t.querySelector("thead")){let c=i.createElement("thead");c.append(s[0]),t.prepend(c)}n?.aoFinalCk4?.(t)}),!0)}var us="color1",du="Clique na tabela que deseja aplicar o estilo!",ur="dark-mode-color-";function uu(e){let o=Number.parseInt(e.slice(1,7),16);return Math.round(((o>>16&255)*299+(o>>8&255)*587+(o&255)*114)/1e3)}function pu(e){for(let o of e.querySelectorAll("tr, td")){let t=/background-color:\s*(#[0-9a-fA-F]{6})\b/.exec(o.getAttribute("style")??"")?.[1];t&&(o.classList.remove(`${ur}black`,`${ur}white`),o.classList.add(`${ur}${uu(t)>125?"black":"white"}`))}}var ps={id:"table-styles",globais(e){let o=e.adaptador,t=i=>o.getSelectionElement(i)?.closest("table")??null;function r(i,c){let l=i.querySelector("#addEstiloTabela");l&&c&&/^color\d+$/.test(c)&&(l.className=`spro-opcoes grade ${c}`)}function n(i,c,l,m=!0,x){let v=l??o.getInstance();if(!v||!c)return;let[b,p,f]=c,w=co[p],k=Number(f),S=w&&Number.isFinite(k)?cr(w,k)[b]:void 0,C=x?.isConnected?x:x?null:t(v);if(S){if(!C){X(e.doc,"A tabela n\xE3o est\xE1 mais no documento.");return}ds(e,v,C,{...S,cabecalho:m},{aoFinalCk4:pu})}}function a(){let i=Object.keys(co),c=Object.keys(cr(co[us])),l=g("div",{id:"selectColorTabela",class:"spro-opcoes",role:"radiogroup","aria-label":"Cor da tabela"},...i.map((v,b)=>g("label",{class:"spro-opcao",for:`colorStyle${b+1}`,title:`Varia\xE7\xE3o ${b+1}`},g("input",{type:"radio",name:"colorStyle","data-colorid":v,id:`colorStyle${b+1}`,value:`colorStyle${b+1}`,...b===0?{checked:"checked"}:{}}),g("span",{class:"spro-amostra"},g("span",{style:`background-color: ${co[v]?.light}`}),g("span",{style:`background-color: ${co[v]?.dark}`}))))),m=g("div",{id:"addEstiloTabela",class:`spro-opcoes grade ${us}`,role:"radiogroup","aria-label":"Estilo da tabela"},...c.map((v,b)=>{let p=b+1;return g("label",{class:"spro-opcao",for:`tableStyle${p}`,title:`Estilo ${p}`},g("input",{type:"radio",name:"tableStyle",id:`tableStyle${p}`,value:`tableStyle${p}`,...b===0?{checked:"checked"}:{}}),g("a",{class:"iconSelectStyleTable",style:`background-position-y: -${p*43}px`}))})),x=g("input",{type:"number",id:"addEstiloTableWidth",max:"100",step:"5",min:"5"});return re(Q("Cor",{},l),Q("Estilo",{},m),le("duas",Q("Largura da tabela",{para:"addEstiloTableWidth"},uo(x,"%")),Q("Cabe\xE7alho",{},fe({id:"addEstiloTableHeader",checked:"checked"},"Primeira linha como cabe\xE7alho"))))}function s(i){try{let c=m=>Number.parseFloat(m?e.win.getComputedStyle(m).width:""),l=Math.round(100*c(i)/c(i?.parentElement??null));return Number.isFinite(l)?Math.min(100,Math.max(5,l)):80}catch{return 80}}function d(i,c){let l=c??o.getInstance();if(!l)return;let m=t(l),x=a(),v=x.querySelector("#addEstiloTableWidth");v&&(v.value=String(s(m)));for(let p of x.querySelectorAll('input[name="colorStyle"]'))p.addEventListener("change",()=>r(x,p.getAttribute("data-colorid")));let b=te(e.doc,{titulo:"Inserir estilo \xE0 tabela",largura:660,conteudo:g("div",{class:"spro-form"},x,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let p=x.querySelector('input[name="tableStyle"]:checked')?.value,f=x.querySelector('input[name="colorStyle"]:checked')?.getAttribute("data-colorid"),w=x.querySelector("#addEstiloTableWidth")?.value,k=x.querySelector("#addEstiloTableHeader:checked")!==null;!p||!f||!w||(n(null,[p,f,w],l,k,m),b.fechar())}},"Aplicar")))})}return{getSyleSelectedTable(i){let c=o.getInstance(i);c&&(t(c)?d(null,c):X(e.doc,du))},changeColorTable(i){r(e.doc,i?.getAttribute("data-colorid")??null)},getDialogSyleTable(){},buildHtmlSyleTable:a,openDialogSyleTable:i=>d(null,i),getSyleTable(i){let c=o.getInstance(i);c&&o.withEdit(c,()=>{})},setSyleTable:(i,c)=>n(null,i,c)}}};var ms=/^[0-9A-Za-z-]+$/,mu="O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es!",gu=/^https?:\/\/tinyurl\.com\/[0-9A-Za-z-]+$/,gs={id:"tiny-url",globais(e){let o=s=>X(e.doc,s),t=s=>(e.fetch??e.win.fetch.bind(e.win))(s);async function r(s,d,i,c){let l=new URLSearchParams({url:s});d!==""&&l.set("alias",d);let m;try{m=await t(`https://tinyurl.com/api-create.php?${l}`)}catch{return o("Erro: n\xE3o foi poss\xEDvel gerar o link curto"),!1}if(m.status===400)return o("Erro: Nenhuma link gerado"),!1;if(m.status===422)return o("Erro: O nome personalizado j\xE1 existe. Insira outro."),!1;let x=(await m.text()).trim();if(m.status!==200||!gu.test(x))return o("Erro: Nenhuma link gerado"),!1;if(i==="setinput")return e.win.setInputTinyUrl?.(x),!0;let v=c??e.adaptador.getInstance();if(!v)return!1;let b=`<a href="${ne(x)}" class="ancoraSei" target="_blank">${ne(x)}</a>`;return e.adaptador.withEdit(v,()=>e.adaptador.insertHtml(v,b)),!0}function n(s){let d=e.adaptador.getInstance(s);if(!d)return;let i=g("input",{type:"text",id:"urlTiny",placeholder:"https://exemplo.gov.br/endereco-muito-longo",autocomplete:"off"}),c=g("input",{type:"text",id:"aliasTiny",placeholder:"ex.: relatorio-2026",autocomplete:"off"}),l=g("p",{id:"tinyResult",class:"spro-dica"}),m=String(e.win.getSelection?.()??"").trim();m!==""&&ye(m)&&(i.value=m),c.addEventListener("input",()=>{l.replaceChildren();let v=c.value;v!==""&&(ms.test(v)?l.append(`Resultado: https://tinyurl.com/${v}`):l.append(g("span",{class:"spro-erro"},"O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es.")))});let x=te(e.doc,{titulo:"Gerar link curto do TinyURL",conteudo:Qe(Se("Link que deseja encurtar",i),Se("Nome personalizado",c,{opcional:!0,dica:"Letras, n\xFAmeros e travess\xF5es, com 5 caracteres ou mais."}),l,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:async()=>{let v=i.value.trim(),b=c.value.trim();if(v===""||!ye(v))return o("Digite um link v\xE1lido!");if(b!==""&&!ms.test(b))return o(mu);if(b!==""&&b.length<5)return o("O nome personalizado deve ter mais de 4 (quatro) caracteres");await r(v,b,"insert",d)&&x.fechar()}},"Inserir")))})}return{getTinyUrl:n,ajaxTinyUrl:(s,d,i)=>r(s,d,i)}}};var pr=[ia,Pi,Yi,Jr,Nn,En,ea,rs,Bi,Xn,gs,Ha,zn,ei,ps,cs,jn,ja,Rn,La,Ri,Fi,Ni,zi,Wa,Hn,Oa,Xi,ai,Wi,_a,zt,bi,Rr,In,Yn,ss,gi,ua];function fs(e,o,t){let r=e,n=[],a=[];for(let s of o){let d=!0;try{for(let[i,c]of Object.entries(s.globais(t))){if(r[i]!==void 0){d=!1,a.push({id:s.id,erro:new Error(`global ja definido: ${i}`)});continue}r[i]=c}}catch(i){d=!1,a.push({id:s.id,erro:i})}d&&n.push(s.id);try{r.SeiProEditorAdapter?.registerFeature?.({id:s.id})}catch{}}return{instalados:n,falhas:a}}function bs(e,o){let t=[];for(let r of e)try{r.iniciar?.(o)}catch(n){t.push({id:r.id,erro:n})}return t}var hs=`/*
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
`;var vs=`/*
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
`;pt(`${hs}
${vs}`);var ys="__seiProEditorTs",mr=window;if(!mr[ys]){mr[ys]=!0,mr.SeiProUi={abrirHtml:t=>To(window,document,t),ligar:vt};let e=xr(window);e.aoRecusarEscrita(()=>X(document,"Esta se\xE7\xE3o do documento \xE9 somente leitura."));let o={adaptador:e,doc:document,win:window,base:document.currentScript?.getAttribute(yr)??"",checkOpcao:t=>vn(t),verifyOpcao:t=>xn(t)};!1;for(let t of fs(window,pr,o).falhas)console.warn(`[SEIPro] recurso ${t.id} nao instalado:`,t.erro);e.waitReady(2e4).then(()=>{for(let t of bs(pr,o))console.warn(`[SEIPro] recurso ${t.id} falhou ao iniciar:`,t.erro);!1}).catch(t=>console.warn("[SEIPro] editor nao detectado:",t))}})();
