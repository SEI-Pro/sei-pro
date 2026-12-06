/* GERADO por editor/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function Ee(e,o){let t=e.defaultView?.DOMParser??globalThis.DOMParser,r=new t().parseFromString(`<!doctype html><html><body>${o}</body></html>`,"text/html");return Array.from(r.body.childNodes).map(n=>e.importNode(n,!0))}function To(e,o){if(!e||typeof o!="function")return;let t=e,r=t.__seiProCtxBuilders;if(!r){let n=[];r=t.__seiProCtxBuilders=n,e.addEventListener("contextmenu",a=>{let i=a;if(i.shiftKey)return;let l=[];for(let s of n)try{l=l.concat(s(i.target)||[])}catch{}l.length&&(i.preventDefault(),il(e.ownerDocument,l,i.clientX,i.clientY))})}r.includes(o)||r.push(o)}function il(e,o,t,r){e.getElementById("seiProCtxMenu")?.remove();let n=e.createElement("div");n.id="seiProCtxMenu",n.style.cssText="position:fixed;z-index:2147483647;background:#fff;border:1px solid #ccc;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:4px;padding:4px 0;min-width:160px;font:13px sans-serif;",n.style.left=`${t}px`,n.style.top=`${r}px`;for(let i of o){let l=e.createElement("div");l.textContent=i.label,l.style.cssText="padding:6px 14px;cursor:pointer;white-space:nowrap;",l.addEventListener("mouseenter",()=>{l.style.background="#eef"}),l.addEventListener("mouseleave",()=>{l.style.background=""}),l.addEventListener("click",()=>{n.remove(),i.action()}),n.append(l)}n.addEventListener("mousedown",i=>i.preventDefault()),e.body.append(n);let a=i=>{n.contains(i.target)||(n.remove(),e.removeEventListener("mousedown",a))};setTimeout(()=>e.addEventListener("mousedown",a),0)}function Pr(e,o,t){if(typeof t!="function")return;let r=e.__seiProCtx;if(!r){let n={acoes:{},construtores:[]};r=e.__seiProCtx=n;try{e.addMenuGroup("seiProGroup",5)}catch{}e.contextMenu.addListener(a=>{let i=a?.$??null,l=null;for(let s of n.construtores){let d=[];try{d=s(i)||[]}catch{d=[]}for(let c of d){let m=`seiPro_${String(c.label).replace(/[^A-Za-z0-9]/g,"_")}`;n.acoes[m]=c.action,e.getCommand(m)||e.addCommand(m,{exec:()=>(n.acoes[m]?.(),!0)}),e.getMenuItem(m)||e.addMenuItem(m,{label:c.label,command:m,group:"seiProGroup"}),l=l??{},l[m]=o}}return l})}r.construtores.includes(t)||r.construtores.push(t)}var be=e=>e;function Nr(e,o={}){let t=()=>e.CKEDITOR,r=s=>!!s?.name&&t()?.instances[s.name]===s,n=s=>r(s)&&!s.readOnly,a=s=>be(s).document?.getBody()?.$??null,i=(s,d)=>{if(!s)return;let c=be(s);if(c.readOnly){o.fn?.();return}d(c)},l={versao:4,getInstance(s){let d=t();if(!d?.instances)return null;if(r(d.currentInstance))return d.currentInstance;let c=s?.closest?.("div.cke"),m=c?d.instances[c.id.replace("cke_","")]:void 0;if(n(m))return m;if(n(e.oEditor))return e.oEditor;let y=Object.values(d.instances);return y.find(x=>n(x))??y[0]??null},getAllInstances:()=>Object.values(t()?.instances??{}),focus:s=>be(s).focus(),saveSnapshot:s=>be(s).fire("saveSnapshot"),withEdit(s,d){let c=be(s);c.focus(),c.fire("saveSnapshot"),c.fire("lockSnapshot",{dontUpdate:!0});try{d()}finally{c.fire("unlockSnapshot"),c.fire("saveSnapshot")}},insertHtml:(s,d)=>i(s,c=>c.insertHtml(d)),insertText:(s,d)=>i(s,c=>c.insertText(d)),getSelectionElement:s=>be(s).getSelection()?.getStartElement()?.$??null,getSelectionParagraph(s){return l.getSelectionElement(s)?.closest("p")??null},insertHtmlBefore(s,d,c){i(s,()=>d.before(...Ee(d.ownerDocument,c)))},reordenarLinhas(s,d){l.withEdit(s,()=>{for(let c of d)c.parentElement?.appendChild(c)})},duplicarTabela(s,d,c){l.withEdit(s,()=>d.after(...Ee(d.ownerDocument,c),d.cloneNode(!0)))},getToolbarContainer:s=>be(s).container?.$.querySelector("span.cke_toolbox")??null,getBodyContainer:s=>a(s),findInBody(s,d){let c=a(s);return c?Array.from(c.querySelectorAll(d)):[]},appendToBody(s,d){i(s,c=>{let m=a(c);m&&m.append(...Ee(m.ownerDocument,d))})},transformBodyHtml(s,d){i(s,c=>{let m=a(c);if(!m)return;let y=m.innerHTML,x=d(y);typeof x=="string"&&x!==y&&m.replaceChildren(...Ee(m.ownerDocument,x))})},execCommand:(s,d,c)=>be(s).execCommand(d,c),applyStyle(s,d){let c=t()?.style;c&&be(s).applyStyle(new c(d))},getData:s=>be(s).getData(),setData:(s,d)=>i(s,c=>c.setData(d)),insertElement(s,d){i(s,c=>{let m=t()?.dom?.element.createFromHtml;m&&c.insertElement?c.insertElement(m(d,c.document)):c.insertHtml(d)})},saveSelection:s=>be(s).getSelection()?.createBookmarks(!0)??null,restoreSelection(s,d){let c=be(s).getSelection();c&&d&&c.selectBookmarks(d)},getSelectedText:s=>be(s).getSelection()?.getSelectedText()??"",temSelecao:s=>!!be(s).getSelection()?.getRanges?.().some(d=>!d.collapsed),getSelectedHtml(s){return be(s).getSelectedHtml?.()?.getHtml?.()??""},on:(s,d,c)=>be(s).on(d,c),off:(s,d,c)=>be(s).removeListener(d,c),fire:(s,d,c)=>be(s).fire(d,c),addContextMenu(s,d){let c=be(s),m=t();if(m&&c.contextMenu&&typeof c.addMenuItem=="function"){Pr(c,m.TRISTATE_OFF,d);return}To(a(s),d)},waitReady(s){return new Promise((d,c)=>{let m=Date.now(),y=()=>{let x=Object.values(t()?.instances??{}).find(f=>f.status==="ready");if(x)return d(x);if(Date.now()-m>s)return c(new Error("Timeout aguardando CKEditor 4"));setTimeout(y,100)};y()})},somenteLeitura:s=>!!be(s).readOnly,aoRecusarEscrita(s){o.fn=s},recusarEscrita(){o.fn?.()}};return l}var pe=e=>e,sl={strike:"strikethrough",strikethrough:"strikethrough"},ll={strong:"bold",b:"bold",em:"italic",i:"italic",u:"underline",s:"strikethrough",strike:"strikethrough"},cl=0;function _r(e,o={}){let t=e.document,r=f=>Array.from(f.model.document.roots??[]).filter(p=>p.isAttached()&&p.rootName!=="$graveyard"),n=f=>e.INFRA_EDITOR_CONFIG?.rootsAttributes?.[f],a=(f,p)=>{let v=f.editing.view.document.getRoot(p);return v?f.editing.view.domConverter.mapViewToDom(v):null},i=f=>{for(let k of r(f))if(n(k.rootName)?.principal){let E=a(f,k.rootName);if(E)return E}let p=t.querySelector('.ck-editor__editable_inline[aria-label="Corpo do Texto"]');return p||Array.from(t.querySelectorAll(".ck-editor__editable_inline")).reduce((k,E)=>E.childElementCount>(k?k.childElementCount:-1)?E:k,null)},l=f=>{let p=i(f);return p&&r(f).find(v=>a(f,v.rootName)===p)||null},s=f=>f.model.document.selection.getFirstPosition()?.root.rootName??null,d=f=>!!f&&!!n(f)?.somenteLeitura,c=(f,p)=>f.data.toModel(f.data.processor.toView(p)),m=(f,p,v)=>{for(let k=p;k;k=k.parentElement){let E=f.editing.view.domConverter.mapDomToView(k),C=E?f.editing.mapper.toModelElement(E):null;if(C?.name===v)return C}return null},y=(f,p)=>{let v=pe(f);if(d(s(v)))return o.fn?.();v.model.change(()=>v.model.insertContent(c(v,p),v.model.document.selection))},x={versao:5,getInstance(){let f=t.querySelector(".ck-editor__editable_inline")?.ckeditorInstance;return f&&f.state==="ready"?f:null},getAllInstances(){let f=x.getInstance();return f?[f]:[]},focus:f=>pe(f).focus(),saveSnapshot(){},withEdit(f,p){let v=pe(f);v.focus(),v.model.change(()=>p())},insertHtml:y,insertText(f,p){let v=pe(f);if(d(s(v)))return o.fn?.();v.model.change(k=>v.model.insertContent(k.createText(p)))},getSelectionElement(){let f=e.getSelection?.(),p=f&&f.rangeCount>0?f.anchorNode:null;return p?p.nodeType===1?p:p.parentElement:null},getSelectionParagraph:f=>x.getSelectionElement(f)?.closest("p")??null,insertHtmlBefore(f,p,v){let k=pe(f),E=k.editing.view.domConverter.mapDomToView(p),C=E?k.editing.mapper.toModelElement(E):null;if(C){if(d(C.root?.rootName))return o.fn?.();k.model.change(w=>k.model.insertContent(c(k,v),w.createPositionBefore(C)));return}y(f,v)},reordenarLinhas(f,p){let v=pe(f),k=p[0]?m(v,p[0],"table"):null,E=p.map(C=>m(v,C,"tableRow"));if(!(!k||E.some(C=>!C))){if(d(k.root?.rootName))return o.fn?.();v.model.change(C=>{for(let w of E)C.move(C.createRangeOn(w),C.createPositionAt(k,"end"))})}},duplicarTabela(f,p,v){let k=pe(f),E=m(k,p,"table");if(E){if(d(E.root?.rootName))return o.fn?.();k.model.change(C=>{C.insert(C.cloneElement(E),C.createPositionAfter(E)),k.model.insertContent(c(k,v),C.createPositionAfter(E))})}},getToolbarContainer(f){let p=pe(f).ui?.view?.toolbar?.element;return p?p.querySelector(".ck-toolbar__items")??p:null},getBodyContainer:f=>i(pe(f)),findInBody(f,p){let v=i(pe(f));return v?Array.from(v.querySelectorAll(p)):[]},appendToBody(f,p){let v=pe(f),k=l(v);if(!k)return y(f,p);if(d(k.rootName))return o.fn?.();v.model.change(E=>v.model.insertContent(c(v,p),E.createPositionAt(k,"end")))},transformBodyHtml(f,p){let v=pe(f),k=l(v);if(!k)return;let E=v.data.get({rootName:k.rootName,seiProInterno:!0}),C=p(E);if(typeof C!="string"||C===E)return;let w=v.model.document.selection.getFirstRange(),S=w&&w.start.root.rootName===w.end.root.rootName?{raiz:w.start.root,ps:[...w.start.path],pe:[...w.end.path]}:null,_=v.model.document.selection.isBackward;v.data.set({[k.rootName]:C}),S&&v.model.change(j=>{let q,z;try{q=v.model.createPositionFromPath(S.raiz,S.ps),z=v.model.createPositionFromPath(S.raiz,S.pe)}catch{q=z=j.createPositionAt(S.raiz,"end")}j.setSelection(j.createRange(q,z),{backward:_})})},execCommand(f,p,v){pe(f).execute(sl[p]??p,v!==void 0?{value:v}:void 0)},applyStyle(f,p){let v=ll[p.element.toLowerCase()];v&&pe(f).execute(v)},getData(f){let p=pe(f),v=l(p);return v?p.data.get({rootName:v.rootName}):p.data.get()},setData(f,p){let v=pe(f),k=l(v);k?v.data.set({[k.rootName]:p}):v.data.set(p)},insertElement:(f,p)=>x.insertHtml(f,p),saveSelection(f){let p=pe(f),v=`spro-ed:${cl++}`;return p.model.change(k=>{let E=p.model.document.selection.getFirstRange();E&&k.addMarker(v,{range:E,usingOperation:!1})}),v},restoreSelection(f,p){let v=pe(f);if(typeof p!="string")return;let k=v.model.markers.get(p);k&&v.model.change(E=>E.setSelection(k.getRange())),v.model.change(E=>{v.model.markers.has(p)&&E.removeMarker(p)})},getSelectedText:()=>String(e.getSelection?.()??""),temSelecao:f=>!pe(f).model.document.selection.isCollapsed,getSelectedHtml(){let f=e.getSelection?.();if(!f||f.rangeCount===0)return"";let p=t.createElement("div");return p.append(f.getRangeAt(0).cloneContents()),p.innerHTML},on(f,p,v){if(p==="change")return pe(f).model.document.on("change:data",v);i(pe(f))?.addEventListener(p,v)},off(f,p,v){if(p==="change")return pe(f).model.document.off("change:data",v);i(pe(f))?.removeEventListener(p,v)},fire(f,p,v){i(pe(f))?.dispatchEvent(new CustomEvent(p,{detail:v}))},addContextMenu(f,p){To(i(pe(f)),p)},waitReady(f){return new Promise((p,v)=>{let k=Date.now(),E=()=>{let C=x.getInstance();if(C)return p(C);if(Date.now()-k>f)return v(new Error("Timeout aguardando CKEditor 5"));setTimeout(E,100)};E()})},somenteLeitura:f=>d(s(pe(f))),aoRecusarEscrita(f){o.fn=f},recusarEscrita(){o.fn?.()}};return x}function it(e){return e.document.querySelector(".ck-editor__editable")?5:e.CKEDITOR?.instances?4:0}function Rr(e){let o=null,t={},r=()=>{if(o)return o;let i=it(e);return i===5?o=_r(e,t):i===4&&(o=Nr(e,t)),o},n=()=>{let i=r();if(!i)throw new Error("Editor ainda nao detectado (nem CK4 nem CK5)");return i},a=i=>((...l)=>n()[i](...l));return{get versao(){return r()?.versao??0},getInstance:i=>r()?.getInstance(i)??null,getAllInstances:()=>r()?.getAllInstances()??[],focus:a("focus"),saveSnapshot:a("saveSnapshot"),withEdit:a("withEdit"),insertHtml:a("insertHtml"),insertText:a("insertText"),getSelectionElement:a("getSelectionElement"),getSelectionParagraph:a("getSelectionParagraph"),insertHtmlBefore:a("insertHtmlBefore"),reordenarLinhas:a("reordenarLinhas"),duplicarTabela:a("duplicarTabela"),getToolbarContainer:a("getToolbarContainer"),getBodyContainer:a("getBodyContainer"),findInBody:a("findInBody"),appendToBody:a("appendToBody"),transformBodyHtml:a("transformBodyHtml"),execCommand:a("execCommand"),applyStyle:a("applyStyle"),getData:a("getData"),setData:a("setData"),insertElement:a("insertElement"),saveSelection:a("saveSelection"),restoreSelection:a("restoreSelection"),getSelectedText:a("getSelectedText"),getSelectedHtml:a("getSelectedHtml"),temSelecao:a("temSelecao"),on:a("on"),off:a("off"),fire:a("fire"),addContextMenu:a("addContextMenu"),somenteLeitura:a("somenteLeitura"),aoRecusarEscrita(i){t.fn=i},recusarEscrita(){t.fn?.()},waitReady(i){let l=Date.now();return new Promise((s,d)=>{let c=()=>{let m=r();if(m)return m.waitReady(Math.max(1,i-(Date.now()-l))).then(s,d);if(Date.now()-l>i)return d(new Error("Editor nao detectado (nem CK4 nem CK5)"));setTimeout(c,100)};c()})}}}var Or="data-base";function g(e,o={},...t){let r=document.createElement(e);for(let[n,a]of Object.entries(o))a===void 0||a===!1||(typeof a=="function"?r.addEventListener(n.replace(/^on/,""),a):a===!0?r.setAttribute(n,""):n==="class"?r.className=a:n==="value"&&e==="textarea"?r.value=a:r.setAttribute(n,a));for(let n of t)n!=null&&n!==!1&&r.append(n);return r}var De={fill:"currentColor",stroke:"none"},zr="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",qr={estrela:[["path",{d:zr}]],estrelaCheia:[["path",{d:zr,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...De}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...De}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...De}],["circle",{cx:"12",cy:"12",r:"1.4",...De}],["circle",{cx:"19",cy:"12",r:"1.4",...De}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...De}],["circle",{cx:"15",cy:"6",r:"1.3",...De}],["circle",{cx:"9",cy:"12",r:"1.3",...De}],["circle",{cx:"15",cy:"12",r:"1.3",...De}],["circle",{cx:"9",cy:"18",r:"1.3",...De}],["circle",{cx:"15",cy:"18",r:"1.3",...De}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},Op=Object.keys(qr);function he(e,o=18,t=document){let r="http://www.w3.org/2000/svg",n=t.createElementNS(r,"svg"),a={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,l]of Object.entries(a))n.setAttribute(i,l);for(let[i,l]of qr[e]){let s=t.createElementNS(r,i);for(let[d,c]of Object.entries(l))s.setAttribute(d,c);n.append(s)}return n}var st=e=>Math.max(0,Math.min(255,Number.isFinite(e)?e:0)).toString(16).padStart(2,"0");function $r(e){let o=/^\s*rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(e??"");return o?`#${st(Number(o[1]))}${st(Number(o[2]))}${st(Number(o[3]))}`:""}function dl(e){let o=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return o?{r:Number.parseInt(o[1],16),g:Number.parseInt(o[2],16),b:Number.parseInt(o[3],16)}:null}function jr(e){let o=dl(e);return o?Math.round((o.r*299+o.g*587+o.b*114)/1e3):0}var Hr="seipro";function Qr(e){let{escuro:o,fonteIcones:t}=e;return[` 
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
`].join("")}function Fr(e,o){try{return e?.localStorage?.getItem(o)??null}catch{return null}}var Ur=e=>Fr(e,"seiSlim")?"Pro":"Free",ul=e=>!!Fr(e,"darkModePro"),pl=`style[data-style="${Hr}"]`;function lt(e,o){let t=e.head??e.documentElement;if(t.querySelector(pl))return!1;let r=e.createElement("style");return r.setAttribute("type","text/css"),r.setAttribute("data-style",Hr),r.textContent=o,t.append(r),!0}function ml(e){let o=(e??"").trim().toLowerCase();if(!o||o==="transparent")return null;let t="",r=/^rgba?\(([^)]*)\)$/.exec(o);if(r){let n=r[1].split(/[\s,/]+/).filter(Boolean);if(n.length===4&&Number(n[3])===0)return null;t=$r(o)}else{let n=/^#([a-f\d])([a-f\d])([a-f\d])$/.exec(o);t=n?`#${n[1]}${n[1]}${n[2]}${n[2]}${n[3]}${n[3]}`:/^#[a-f\d]{6}$/.test(o)?o:""}return t?jr(t)>125?"black":"white":null}function gl(e){for(let o of Array.from(e.querySelectorAll('span[style*="background-color"],tr[style*="background-color"],td[style*="background-color"]'))){let t=o.style.backgroundColor;if(!t)try{t=e.defaultView?.getComputedStyle(o).backgroundColor??""}catch{t=""}let r=ml(t);r&&o.classList.add(`dark-mode-color-${r}`)}}function fl(e){for(let o of Array.from(e.querySelectorAll("p"))){let t=o.getAttribute("class");t!==null&&(o.setAttribute("class",`_${t}`),o.setAttribute("class",t))}}function Gr(e){lt(e,Qr({escuro:!1,fonteIcones:Ur(e.defaultView)}))}function ct(e,o,t){let r=ul(e.win);if(lt(o,Qr({escuro:r,fonteIcones:Ur(e.win)}))){if(r){o.documentElement.classList.add("dark-mode");let n=t,a=n?.checkDirty?n.checkDirty():!0;gl(o),a||n?.resetDirty?.()}e.win.chrome&&fl(o)}}var Br=new WeakSet;function Vr(e,o){Br.has(o)||(Br.add(o),e.adaptador.on(o,"contentDom",()=>{let t=o.document?.$;!t||t===e.doc||ct(e,t,o)}))}function Wr(e){lt(e,[`
`,`  body { background-color: #202123 !important; }
`,`  .cke_panel_block * { background: #202123; border: none !important; color: #fff; box-shadow: none !important; text-shadow: none !important;}
`,`  .cke_panel_block a[onclick*="Fundo"] p { background-color: #6f7071; }
`,`  .cke_panel_block a:hover, .cke_panel_block a:hover p { background-color: #017fff !important; }
`,`  .cke_panel_block .cke_selected *  { background: transparent; color: #202123 !important; }
`].join(""))}var bl=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function Do(e={}){return({titulo:o,conteudo:t,icone:r,largura:n,aoFechar:a})=>{let i=g("dialog",{class:"spro-dialogo","aria-label":o});n&&(i.style.width=`min(${n}px, calc(100vw - 24px))`);let l=()=>{i.open&&i.close()};return i.append(g("header",{},r?g("span",{class:"spro-dialogo-icone","aria-hidden":"true"},he(r,18)):null,g("h2",{},o),g("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:l},he("fechar",16))),g("div",{class:"spro-dialogo-corpo"},t)),i.addEventListener("close",()=>{i.remove(),e.aoFechar?.(),a?.()}),document.body.append(i),e.aoAbrir?.(),i.showModal(),i.querySelector(bl)?.focus({preventScroll:!0}),{fechar:l}}}function Yr(e){return(o,t="Confirmar",r="Cancelar")=>new Promise(n=>{let a=!1,i=null,l=g("div",{},g("p",{},o),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>i?.fechar()},r),g("button",{type:"button",class:"spro-botao perigo",onclick:()=>{a=!0,i?.fechar()}},t)));i=e({titulo:"Confirmar",icone:"alerta",conteudo:l,aoFechar:()=>n(a)})})}function Kr(e){let o=Do();return(t,r)=>(ut(t,e),dt(t),o(r))}function dt(e){let o=e.documentElement.getAttribute("data-spro-tema")==="escuro";try{o||=!!e.defaultView?.localStorage?.getItem("darkModePro")}catch{}e.documentElement.setAttribute("data-tema",o?"escuro":"claro")}function ut(e,o){if(e.querySelector('style[data-seipro-editor="base"]'))return;let t=e.createElement("style");t.setAttribute("data-seipro-editor","base"),t.textContent=o,(e.head??e.documentElement).append(t)}var pt="";function mt(e){pt=e}var ee=(e,o)=>Kr(pt)(e,o);function Lo(e){ut(e,pt),dt(e)}function hl(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}function Zr(e){let o=[...e.querySelectorAll("dialog[open]")],t=!0;return o.filter(a=>{try{return a.matches(":modal")}catch{return t=!1,!1}}).at(-1)??(t?void 0:o.at(-1))??e.body??e.documentElement}function Jr(e,o,t,r,n){let a=e.body??e.documentElement;for(let m of[a,...e.querySelectorAll("dialog")])for(let y of[...m.children])y.classList.contains("spro-aviso")&&y.remove();let i=g("div",{class:"spro-aviso",role:"status"},he("check",16),g("span",{},o),...hl(t).map(m=>g("button",{type:"button",onclick:()=>{i.remove(),m.fazer()}},m.rotulo)));i.setAttribute("popover","manual");let l=()=>{try{i.showPopover?.()}catch{}},s=Date.now()+r,d=()=>{let m=Zr(e);m.append(i),l(),m.localName==="dialog"&&m.addEventListener("close",()=>{if(!(!c||!m.contains(i))){if(n&&Zr(e).localName!=="dialog"&&n(o,t,Math.max(0,s-Date.now()))){c=!1,i.remove();return}d()}},{once:!0})},c=!0;return d(),setTimeout(()=>{c=!1,i.remove()},r),i}function X(e,o){Lo(e),Jr(e,o,void 0,7e3)}function Le(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelElement(t):null}function ro(e,o){let t=o?.root?.rootName;return!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[t]?.somenteLeitura}var vl='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V8h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H8V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M16.4 9.6l1.99 2a.75.75 0 0 1 0 1.06l-5.3 5.3a.75.75 0 0 1-.4.2l-2.4.4a.5.5 0 0 1-.57-.57l.4-2.4a.75.75 0 0 1 .2-.4l5.3-5.3a.75.75 0 0 1 1.06 0zm-.53 1.6l-4.6 4.6-.2 1.13 1.13-.2 4.6-4.6-.93-.93z"/></svg>',xl='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V9h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H9V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M11 11h8v1.5h-8zM11 14h8v1.5h-8zM11 17h8v1.5h-8z"/><path d="M13 10h1.5v3.5H13zM16.5 13h1.5v3.5h-1.5zM13.5 16h1.5v3.5h-1.5z"/></svg>',gt=new WeakSet,Xr=new WeakSet,yl=".ck-widget_selected img, .image_selected img, img.ck-widget_selected";function Po(e){let o=e.adaptador,t=e.win,r=k=>X(e.doc,k),n=[{nome:"seiProFormatarImagem",label:"Formatar imagem (SEI Pro)",rotuloMenu:"Formatar Imagem",icone:xl,executar:(k,E)=>{typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(k,E)}},{nome:"seiProEditarImagem",label:"Editar imagem (SEI Pro)",rotuloMenu:"Editar Imagem",icone:vl,executar:(k,E)=>s(null,E)}];function a(k){let E=o.getSelectionElement(k);if(E){if(E.tagName?.toLowerCase()==="img")return E;let C=E.querySelector?.("img");if(C)return C;let S=E.closest?.("figure, .image, .image-inline, .ck-widget")?.querySelector("img");if(S)return S}try{let C=o.findInBody(k,yl);if(C.length)return C[0]}catch{}try{let C=o.findInBody(k,"img");if(C.length===1)return C[0]}catch{}return null}function i(k,E,C){try{let w=E.closest(".ck-widget"),S=w?Le(k,w):null;if(S?.hasAttribute("src"))return k.model.change(_=>_.setAttribute("src",C,S)),!0}catch{}return!1}function l(k,E,C,w){if(!E||!w)return;if(o.versao!==5){o.withEdit(k,()=>E.setAttribute("src",w));return}let S=!1;if(o.withEdit(k,()=>{S=i(k,E,w)}),S)return;let _=!1;try{o.transformBodyHtml(k,j=>{if(typeof j!="string"||!C)return j;let q=j.indexOf(C);return q===-1?j:(_=!0,j.slice(0,q)+w+j.slice(q+C.length))})}catch{}if(!_){try{E.setAttribute("src",w)}catch{}r("A imagem foi editada, mas a grava\xE7\xE3o no SEI 5 pode n\xE3o persistir. Verifique antes de salvar.")}}function s(k,E){if(!e.checkOpcao("editarimagens"))return;let C=k,w=C&&typeof C=="object"&&C.nodeType===void 0?C:o.getInstance(C??null);if(!w)return;let S=E||a(w),_=S?.getAttribute("src");if(!S||typeof _!="string"){r("Selecione uma imagem para editar.");return}if(o.somenteLeitura(w)){o.recusarEscrita();return}let j=Math.max(320,Math.min((t.innerWidth||905)-5,900)),q=Math.max(320,Math.min((t.innerHeight||700)-170,900)),z=!1,$=null,V=()=>$?.fechar(),G=h=>{h&&(o.somenteLeitura(w)?o.recusarEscrita():l(w,S,_,h)),V()},Y=g("div",{id:"ImageEditorPro",style:`width:100%;height:${q}px;`}),A=g("button",{type:"button",id:"ImageEditorProAplicar",class:"spro-botao primario",onclick:()=>{let h=t.imgEditor;if(!h||typeof h.getCurrentImgData!="function")return V();G(h.getCurrentImgData()?.imageData?.imageBase64)}},"Aplicar");$=ee(e.doc,{titulo:"Editar Imagem",conteudo:g("div",{style:`width:min(${j}px,calc(100vw - 80px));`},Y,g("div",{class:"spro-barra fim"},A)),aoFechar:()=>{z=!0;try{t.imgEditor?.terminate?.()}catch{}t.imgEditor=null}});let u=()=>{if(z)return;let h=t.FilerobotImageEditor;if(typeof h>"u"){V(),r("N\xE3o foi poss\xEDvel carregar o editor de imagem.");return}let{TABS:b,TOOLS:M}=h,T=new h(Y,{source:_,onSave:I=>G(I?.imageBase64),annotationsCommon:{fill:"#ff0000"},Text:{text:`${t.NAMESPACE_SPRO??""}...`},translations:{"toolbar.adjust":"Ajustes"},language:"pt",useBackendTranslations:!1,tabsIds:[b.ADJUST,b.ANNOTATE,b.FINETUNE,b.FILTERS,b.RESIZE,b.WATERMARK],defaultTabId:b.ADJUST,defaultToolId:M.TEXT,loadableDesignState:!1,observePluginContainerSize:!0});T.render({onClose:()=>{try{T.terminate?.()}catch{}V()}}),t.imgEditor=T,setTimeout(()=>{Y.style.height=`${q}px`},500)};typeof t.checkLoadFileRobot=="function"?t.checkLoadFileRobot(u):u()}function d(k,E){try{let C=E.closest(".ck-widget"),w=C?Le(k,C):null;w&&k.model.change(S=>S.setSelection(w,"on"))}catch{}}function c(k){let E=k.model.document.selection.getSelectedElement();if(!E?.is("element")||!/^image/.test(E.name))return null;let C=k.editing.mapper.toViewElement(E),w=C?k.editing.view.domConverter.mapViewToDom(C):null;return w?w.tagName==="IMG"?w:w.querySelector("img"):null}function m(k){if(!k?.ui||!k.plugins?.has("WidgetToolbarRepository"))return!1;let C=k.plugins.get("WidgetToolbarRepository")._toolbarDefinitions?.get("image");if(!C)return!1;let w=k.ui.componentFactory,S=n[0];if(!S||w.has(S.nome))return!0;let _=null;try{_=w.create("imageTextAlternative").constructor}catch{}if(!_)return!1;for(let q of n)w.add(q.nome,z=>{let $=new _(z);return $.set({label:q.label,icon:q.icone,tooltip:!0,withText:!1}),$.bind("isEnabled").to(k,"isReadOnly",V=>!V),$.on("execute",()=>q.executar(k,c(k))),$});let j=n.map(q=>q.nome);if(Array.isArray(C.itemsConfig)&&!C.itemsConfig.includes(j[0])&&C.itemsConfig.push("|",...j),C.initialized&&C.view?.items){let q=null;for(let z of C.view.items)if(z.element?.classList.contains("ck-toolbar__separator")){q=z;break}if(q)try{C.view.items.add(new q.constructor(k.locale))}catch{}for(let z of j)C.view.items.add(w.create(z))}return!0}function y(k){!k?.model||Xr.has(k)||(Xr.add(k),o.addContextMenu(k,E=>{let C=E&&(E.nodeType===1?E:E.parentElement),w=C?.closest?.(".ck-widget"),S=C?.tagName==="IMG"?C:w?.querySelector("img")??null;return!S||k.isReadOnly?[]:n.map(_=>({label:_.rotuloMenu,action:()=>{d(k,S),_.executar(k,S)}}))}))}function x(k){let E=k;if(!E?.contextMenu||gt.has(E)||E.getMenuItem?.("ImageEditorPro")!==void 0)return;gt.add(E);let C=e.win.CKEDITOR?.TRISTATE_ON??1,w=S=>!!S&&S.getName?.()==="img";E.removeMenuItem?.("image"),E.addMenuGroup?.("base64imageGroup",30),E.addMenuItem?.("base64imageItem",{label:"Formatar Imagem",icon:`${e.base}icons/editor/formatarimagem.png`,command:"base64imageDialog",group:"base64imageGroup"}),E.contextMenu.addListener(S=>w(S)?(E.getSelection?.()?.selectElement?.(S),{base64imageItem:C}):null),E.addCommand?.("base64imageDialog",{exec:()=>(typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(E),!0)}),E.addMenuItem?.("ImageEditorPro",{label:"Editar Imagem",icon:`${e.base}icons/editor/editarimagem.png`,command:"ImageEditorPro",group:"base64imageGroup"}),E.contextMenu.addListener(S=>w(S)?(E.getSelection?.()?.selectElement?.(S),{ImageEditorPro:C}):null),E.addCommand?.("ImageEditorPro",{exec:()=>(s(E),!0)}),E.on?.("doubleclick",S=>{let _=S.data,j=_?.element;_&&j&&!j.isReadOnly?.()&&j.getName?.()==="img"&&(_.dialog="base64imageDialog",E.getSelection?.()?.selectElement?.(j))})}function f(){}function p(){return{imgEditor:null,openImageEditorPro:s,initDialogImageEditorPro:()=>{e.checkOpcao("editarimagens")&&void 0},getDialogImageEditorPro:f,menuImagemCK5Pro:y}}function v(){o.waitReady(3e4).then(k=>{o.versao!==5||!e.checkOpcao("editarimagens")||m(k)}).catch(()=>{})}return{globais:p,iniciar:v,menuImagemCk4:x,menuImagemCK5Pro:y}}var en={id:"image-editor",globais:e=>Po(e).globais(),iniciar:e=>Po(e).iniciar()};function No(e,o){!o||gt.has(o)||Po(e).menuImagemCk4(o)}function on(e,o){Po(e).menuImagemCK5Pro(o)}var kl="Texto_Justificado_Recuo_Primeira_Linha",El=5e3;function ft(e){let o=e;return typeof o.restrictConfigValue=="function"?!!o.restrictConfigValue("ferramentasia"):!1}function _e(e,o){if(!e)return null;let t=e.nodeType===1?e:e.parentElement;return t?.closest?t.closest(o):null}function tn(e,o){let t=-1,r=e.childNodes;for(let n=0;n<r.length;n++)if(r[n]?.nodeType===1&&(t++,t===o))return n;return 0}var rn=e=>(e?.textContent??"").trim();function wl(e,o,t,r){let n=rn(e.childNodes[tn(e,t)]),a=rn(o.childNodes[tn(o,t)]);return n?a?r==="desc"?a.localeCompare(n,void 0,{numeric:!0}):n.localeCompare(a,void 0,{numeric:!0}):-1:a?1:0}var nn={id:"context-menu",globais(e){let o=e.adaptador,t=e.win,r=f=>{if(typeof t.hasSelection=="function")try{return!!t.hasSelection(f)}catch{}return o.getSelectedText(f).length>0},n=f=>o.somenteLeitura(f)?(o.recusarEscrita(),!0):!1;function a(f){typeof t.openDialogSyleTable=="function"?t.openDialogSyleTable(f):typeof t.getSyleSelectedTable=="function"&&t.getSyleSelectedTable(null)}let i=(f,p)=>_e(p,"table")??_e(o.getSelectionElement(f),"table");function l(f,p){let v=i(f,p);!v||n(f)||o.duplicarTabela(f,v,`<p class="${kl}"><br></p>`)}function s(f,p,v){let k=_e(p,"td,th")??_e(o.getSelectionElement(f),"td,th"),E=_e(p,"table")??_e(o.getSelectionElement(f),"table");if(!k||!E||n(f))return;let C=0;for(let _=k.previousElementSibling;_;_=_.previousElementSibling)C++;let w=E.querySelector("tbody")??E,S=Array.from(w.childNodes).filter(_=>_.localName==="tr");S.sort((_,j)=>wl(_,j,C,v)),o.reordenarLinhas(f,S)}function d(f,p){if(o.versao===5){typeof t.alertaBoxPro=="function"&&t.alertaBoxPro("Info","info-circle","Bloquear Edi\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel no editor do SEI 5.");return}let v=_e(p,"p")??o.getSelectionParagraph(f);if(!v||n(f))return;let k=v;try{let C=o.getBodyContainer(f)?.ownerDocument,w=C?.getSelection?.()??C?.defaultView?.getSelection?.()??null,S=_e(w?.focusNode,"p");S&&(k=S)}catch{}o.withEdit(f,()=>{let E=v;for(let C=0;E&&C<El;C++){let w=E.getAttribute("contenteditable")==="false";if(E.setAttribute("contenteditable",w?"true":"false"),E===k)break;E=E.nextElementSibling}})}function c(f){f&&o.addContextMenu(f,p=>o.versao===5?[]:_e(p,"p")&&r(f)?[{label:"Bloquear Edi\xE7\xE3o",action:()=>d(f,p)}]:[])}function m(f){f&&o.addContextMenu(f,p=>_e(p,"tr")?[{label:"Adicionar Estilo",action:()=>a(f)},{label:"Duplicar Tabela",action:()=>l(f,p)},{label:"Classificar A \u2192 Z",action:()=>s(f,p,"asc")},{label:"Classificar Z \u2192 A",action:()=>s(f,p,"desc")}]:[])}function y(f){let p=f;if(!(!p||p.__seiProCtxIniciado)&&(p.__seiProCtxIniciado=!0,m(p),typeof t.menuCopyStyle=="function"&&t.menuCopyStyle(p),c(p),ft(e.win)&&typeof t.menuPlataformAI=="function"&&t.menuPlataformAI(p),e.checkOpcao("editarimagens"))){let v=p;!v.contextMenu&&v.model?on(e,p):No(e,p)}}function x(){let f=(o.getAllInstances()||[]).filter(p=>p&&!p.readOnly);if(!f.length){let p=o.getInstance();p&&(f=[p])}for(let p of f)y(p)}return{menuBlockEdition:c,tableSorterPro:m,initContextMenuPro:x}}};var an=e=>e.versao===5,sn=e=>e.temFrmEditor,bt=[{classe:"getQuickTableButtom",cke:"quicktable",titulo:"Tabela R\xE1pida",iconeCk5:"fab fa-bolt rosaColor",iconeCk4:"icons/menu/quicktable.png",grupo:"tabelas",acao:"getQuickTable"},{classe:"getTablestylesButtom",cke:"tablestyles",titulo:"Adicionar estilo \xE0 tabela",iconeCk5:"fab fa-paint-brush rosaColor",iconeCk4:"icons/menu/table.png",grupo:"tabelas",acao:"getSyleSelectedTable"},{classe:"getTabelaColunasButtom",cke:"tabelacolunas",titulo:"Tabela com colunas em %",iconeCk5:"fas fa-columns rosaColor",iconeCk4:"",grupo:"tabelas",acao:"getTabelaColunasButtom",quando:an},{classe:"getBatchImgQualityButtom",cke:"batch_quality_pro",titulo:"Reduzir qualidade das imagens",iconeCk5:"fab fa-compress azulColor",iconeCk4:"icons/menu/batchimgquality.png",grupo:"depoisDaImagem",acao:"openDialogBatchImgQuality"},{classe:"getInsertCheckboxButtom",cke:"insert_checkbox_pro",titulo:"Inserir caixa de sele\xE7\xE3o",iconeCk5:"fab fa-check-square azulColor",iconeCk4:"icons/menu/insertcheckbox.png",grupo:"depoisDaImagem",acao:"getInsertCheckboxButtom"},{classe:"getCopyStyleButtom",cke:"copy_style_pro",titulo:"Copiar formata\xE7\xE3o",iconeCk5:"fab fa-brush rosaColor",iconeCk4:"icons/menu/copystyle.png",grupo:"antesDoRecortar",acao:"setCopyStyle"},{classe:"getAlignLeftButtom",cke:"align_left_pro",titulo:"Alinhar texto \xE0 esquerda",iconeCk5:"fab fa-align-left roxoColor",iconeCk4:"icons/menu/alignleft.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"left"},{classe:"getAlignCenterButtom",cke:"align_center_pro",titulo:"Alinhar texto ao centro",iconeCk5:"fab fa-align-center roxoColor",iconeCk4:"icons/menu/aligncenter.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"center"},{classe:"getAlignRightButtom",cke:"align_right_pro",titulo:"Alinhar texto \xE0 direita",iconeCk5:"fab fa-align-right roxoColor",iconeCk4:"icons/menu/alignright.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"right"},{classe:"getAlignJustifyButtom",cke:"align_justify_pro",titulo:"Alinhar texto justificadamente",iconeCk5:"fab fa-align-justify roxoColor",iconeCk4:"icons/menu/alignjustify.png",grupo:"antesDaLista",acao:"setAlignText",argumento:"justify"},{classe:"getAlignButtom",cke:"align_pro",titulo:"Alinhar texto",iconeCk5:"fab fa-align-left roxoColor",iconeCk4:"icons/menu/aligncenter.png",grupo:"antesDaLista",acao:"openAlignText"},{classe:"getCapLetterButtom",cke:"capletter_pro",titulo:"Primeira Letra Mai\xFAscula (Exceto artigos e preposi\xE7\xF5es)",iconeCk5:"fab fa-font-case cianoColor",iconeCk4:"icons/menu/capletter.png",grupo:"depoisDasLetras",acao:"convertFirstLetter"},{classe:"getFontSizeUpButtom",cke:"fontsize_up_pro",titulo:"Aumentar tamanho da fonte",iconeCk5:"fab fa-sort-alpha-up cianoColor",iconeCk4:"icons/menu/fontsizeup.png",grupo:"depoisDasLetras",acao:"changeFontSize",argumento:"up"},{classe:"getFontSizeDownButtom",cke:"fontsize_down_pro",titulo:"Diminuir tamanho da fonte",iconeCk5:"fab fa-sort-alpha-down cianoColor",iconeCk4:"icons/menu/fontsizedown.png",grupo:"depoisDasLetras",acao:"changeFontSize",argumento:"down"},{classe:"getLinkSeiLoteButtom",cke:"linkseilote_pro",titulo:"Converter os n\xFAmeros de documentos e processos do texto em links",iconeCk5:"fab fa-magic azulColor",iconeCk4:"",grupo:"linkSeiLote",acao:"converterNumerosSeiEmLotePro",quando:an},{classe:"getPlataformAIButtom",cke:"openai",titulo:"Agente de intelig\xEAncia artificial",iconeCk5:"fab fa-robot roxoColor",iconeCk4:"icons/menu/openai.png",grupo:"padrao",acao:{abrir:"agente"},quando:e=>e.ferramentasIA},{classe:"importDocButtom",cke:"externalfile",titulo:"Inserir conte\xFAdo externo",iconeCk5:"fab fa-upload vermelhoColor",iconeCk4:"icons/menu/import.png",grupo:"padrao",acao:"importDocPro"},{classe:"getLinkLegisButtom",cke:"linklegis",titulo:"Adicionar link de legisla\xE7\xE3o",iconeCk5:"fab fa-balance-scale-right verdeColor",iconeCk4:"icons/menu/legis.png",grupo:"padrao",acao:"getLegisSEI"},{classe:"getCitacaoDocumentoButtom",cke:"citacaodoc",titulo:"Inserir refer\xEAncia de documento do processo",iconeCk5:"fab fa-folder-tree amareloColor",iconeCk4:"icons/menu/citacao.png",grupo:"padrao",acao:"getCitacaoDocumento",quando:sn},{classe:"getNotaRodapeButtom",cke:"notarodape",titulo:"Inserir nota de rodap\xE9",iconeCk5:"fab fa-comment-alt-dots cianoColor",iconeCk4:"icons/menu/notarodape.png",grupo:"padrao",acao:"getNotaRodape"},{classe:"getRefInternaButtom",cke:"refinterna",titulo:"Inserir refer\xEAncia interna",iconeCk5:"fab fa-retweet cianoColor",iconeCk4:"icons/menu/refinterna.png",grupo:"padrao",acao:"getRefInterna"},{classe:"getSumarioButtom",cke:"sumario",titulo:"Inserir sum\xE1rio",iconeCk5:"fab fa-list-alt roxoColor",iconeCk4:"icons/menu/sumario.png",grupo:"padrao",acao:"getSumarioDocumento"},{classe:"getDadosProcessoButtom",cke:"dadosprocesso",titulo:"Inserir dados do processo",iconeCk5:"fab fa-book-spells rosaColor",iconeCk4:"icons/menu/dadosprocesso.png",grupo:"padrao",acao:"getDadosEditor",quando:sn},{classe:"getTinyUrlButtom",cke:"tinyurl",titulo:"Gerar link curto do TinyURL",iconeCk5:"fab fa-compress-arrows-alt azulColor",iconeCk4:"icons/menu/tinyurl.png",grupo:"padrao",acao:"getTinyUrl"},{classe:"getQrCodeButtom",cke:"qrcode",titulo:"Gerar C\xF3digo QR",iconeCk5:"fab fa-qrcode rosaColor",iconeCk4:"icons/menu/qrcode.png",grupo:"padrao",acao:"getQrCode"},{classe:"getPageBreakButtom",cke:"pagebreak",titulo:"Inserir Quebra de P\xE1gina",iconeCk5:"fab fa-page-break azulColor",iconeCk4:"icons/menu/pagebreak.png",grupo:"padrao",acao:"getPageBreak",important:!0},{classe:"getSessionBreakButtom",cke:"sessionbreak",titulo:"Inserir Quebra de Se\xE7\xE3o",iconeCk5:"fab fa-page-break verdeColor",iconeCk4:"icons/menu/sessionbreak.png",grupo:"padrao",acao:"getSessionBreak"},{classe:"getLatexButtom",cke:"latex",titulo:"Inserir Equa\xE7\xE3o",iconeCk5:"fab fa-sigma vermelhoColor",iconeCk4:"icons/menu/latex.png",grupo:"padrao",acao:"openDialogLatex"},{classe:"getProcessoPublicoButton",cke:"processopublico",titulo:"Adicionar Link de Documento P\xFAblico",iconeCk5:"fab fa-globe-americas azulColor",iconeCk4:"icons/menu/docpublico.png",grupo:"padrao",acao:"openDialogProcessoPublicoPro"},{classe:"getMinutaWatermarkButton",cke:"watermark",titulo:"Adicionar Marca D'\xE1gua de MINUTA/MODELO",iconeCk5:"fab fa-layer-plus verdeColor",iconeCk4:"icons/menu/watermark.png",grupo:"padrao",acao:"getMinutaWatermark"},{classe:"pageImageBackgroundButtom",cke:"pageimagebackground",titulo:"Adicionar Image de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",iconeCk5:"fab fa-print roxoColor",iconeCk4:"icons/menu/imagepage.png",grupo:"padrao",acao:"pageImageBackground"},{classe:"getMarkSigiloButton",cke:"mark_sigilo_pro",titulo:"Adicionar / Remover marca de sigilo no texto",iconeCk5:"fab fa-lock-open-alt azulColor",iconeCk4:"icons/menu/marksigilo.png",grupo:"novoBloco",acao:"getMarkSigilo"},{classe:"getBoxSigiloButton",cke:"boxsigilo",titulo:"Gerenciar marcas de sigilo do documento",iconeCk5:"fab fa-user-unlock azulColor",iconeCk4:"icons/menu/boxsigilo.png",grupo:"novoBloco",acao:"getBoxSigilo"},{classe:"getReviewButton",cke:"review",titulo:"Ativar revis\xE3o de texto",iconeCk5:"fab fa-user-edit azulColor",iconeCk4:"icons/menu/review.png",grupo:"novoBloco",acao:"getBoxReview",quando:e=>e.revisao},{classe:"getCtrReviewButton",cke:"ctr_review",titulo:"Gerenciar revis\xF5es de texto",iconeCk5:"fab fa-comments azulColor",iconeCk4:"icons/menu/ctrreview.png",grupo:"novoBloco",acao:"getBoxCtrReview",quando:e=>e.revisao},{classe:"getLegisButtom",cke:"legis",titulo:"Enumerar norma",iconeCk5:"fab fa-pi azulColor",iconeCk4:"icons/menu/seilegis.png",grupo:"novoBloco",acao:"initLegis"},{classe:"helpLegisButtom",cke:"legis_help",titulo:"Ajuda",iconeCk5:"fab fa-info-circle azulColor",iconeCk4:"/sei/editor/ck/skins/moonocolor/icons.png",grupo:"novoBloco",acao:{abrir:"ajudaLegis"},estiloExtra:";background-position: 0 -168px;"},{classe:"getDitadoButton",cke:"ditado",titulo:"Ativar ditado de texto",iconeCk5:"fab fa-microphone-alt rosaColor",iconeCk4:"icons/editor/webspeech.png",grupo:"novoBloco",acao:"getBoxDitado",quando:e=>e.ditado},{classe:"getCtrDitadoButton",cke:"ctr_ditado",titulo:"Gerenciar configura\xE7\xF5es do ditado",iconeCk5:"fab fa-cogs rosaColor",iconeCk4:"icons/editor/webspeech-settings.png",grupo:"novoBloco",acao:"getBoxCtrDitado",quando:e=>e.ditado},{classe:"getPaperViewButtom",cke:"folhapapel",titulo:"Ver o texto como folha de papel",iconeCk5:"fab fa-file-alt azulColor",iconeCk4:"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M4 1.5h5.5L13 5v9.5H4z%27 fill=%27%23fff%27 stroke=%27%234285f4%27 stroke-width=%271.3%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M9.5 1.5V5H13M6 8h5M6 10.5h5M6 13h3%27 fill=%27none%27 stroke=%27%234285f4%27 stroke-width=%271.1%27 stroke-linecap=%27round%27/%3E%3C/svg%3E",grupo:"novoBloco",acao:"getPaperViewButtom"},{classe:"getNewStyleButton",cke:"newstyle",titulo:"Ativar estilo avan\xE7ado",iconeCk5:"fab fa-palette azulColor",iconeCk4:"icons/menu/newstyle.png",grupo:"novoBloco",acao:"getBoxStyleEditor",quando:e=>e.seiNovo,inicial:"cke_button_off"}],cn={classe:"getTarjaSigiloButton",cke:"",titulo:"Adicionar tarja de sigilo no texto",iconeCk5:"",iconeCk4:"icons/menu/tarjasigilo.png",grupo:"novoBloco",acao:"getTarjaSigilo"};function dn(e,o){return bt.filter(t=>t.grupo===e&&(!t.quando||t.quando(o))).map(t=>t.inicial?{...t,inicial:o.estiloAvancadoEditor?"cke_button_on":"cke_button_off"}:t)}function ln(e,o){try{return!!e.localStorage?.getItem(o)}catch{return!1}}function ht(e){return!!e.doc.querySelector(".infra-editor__editor-completo, #frmEditor")}function un(e){return{versao:e.adaptador.versao===5?5:4,temFrmEditor:ht(e),ferramentasIA:ft(e.win),revisao:e.checkOpcao("revisaotexto"),ditado:e.checkOpcao("ditado"),seiNovo:!!e.win.isNewSEI,estiloAvancadoEditor:ln(e.win,"seiSlim_editor"),seiSlim:ln(e.win,"seiSlim")}}var pn="seipro-barra",Cl="   .divAlignText { display:none; background-image: -webkit-linear-gradient(top,#fff,#e4e4e4); position: absolute; display: initial; margin-top: 25px; box-shadow: 0 0 3px rgba(0,0,0,.15); border-radius: 3px; border: 1px solid #b6b6b6; }  .divQuickTable { display:none; position: absolute; background: #f1f1f1; display: initial; margin-top: 25px; box-shadow: 0 0 3px rgba(0,0,0,.15); border-radius: 3px; border: 1px solid #b6b6b6; }  .divQuickTable td { height: 15px; width: 15px; border: 1px solid #ccc; background: #fff; }  .divQuickTable .quickTableInfo { text-align: center; padding: 5px; color: #777; }  .divQuickTable .td_hover { background: #72bae2; }",Al=".ck.ck-toolbar .spro-grupo-tabela{display:inline-flex;flex-wrap:nowrap;align-items:center;position:relative;flex:none}.ck.ck-toolbar .spro-grupo-tabela>.ck-button{flex:none}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable{position:absolute;top:100%;left:0;margin-top:2px;z-index:1000;background:#f1f1f1;box-shadow:0 0 3px rgba(0,0,0,.15);border-radius:3px;border:1px solid #b6b6b6}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable td{height:15px;width:15px;border:1px solid #ccc;background:#fff}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable .quickTableInfo{text-align:center;padding:5px;color:#777}.ck.ck-toolbar .spro-grupo-tabela>.divQuickTable .td_hover{background:#72bae2}",no="cke_button_disabled",_o=500;function Ml(e,o){let t=e.doc.head??e.doc.documentElement;if(t.querySelector(`style[data-style="${pn}"]`))return;let r=e.doc.createElement("style");r.setAttribute("type","text/css"),r.setAttribute("data-style",pn),r.textContent=o===5?Al:Cl,t.append(r)}function Sl(e){let o=`ck-editor__aria-label_${e.classe}`;return g("button",{class:`ck ck-button ck-off cke_iconPro cke_buttonPro ${e.classe}${e.inicial?` ${e.inicial}`:""}`,type:"button","aria-labelledby":o,tabindex:"-1","aria-pressed":"false","data-cke-tooltip-text":e.titulo,"data-cke-tooltip-position":"s"},g("i",{class:e.iconeCk5}),g("span",{class:"ck ck-button__label",id:o},e.titulo))}function Il(e,o){return o.startsWith("icons/")?`${e.base}${o}`:o.startsWith("/")?`${e.win.location?.origin??""}${o}`:o}var gn=e=>e.replace(/["']/g,"");function Tl(e,o,t){let r=`background: url('${Il(e,o.iconeCk4)}')`;return o.estiloExtra&&(r+=` ${o.estiloExtra}`),o.important&&!t.seiSlim&&(r+=" !important"),g("a",{class:`${o.classe} cke_iconPro cke_button cke_buttonPro ${o.inicial??"cke_button_off"}${t.desativado?` ${no}`:""}`,href:"#",hidefocus:"true","data-spro-tip":gn(o.titulo)},g("span",{class:o.cke?`cke_button_icon cke_button__${o.cke}_icon`:"cke_button_icon",style:r},"\xA0"),g("span",{class:"cke_button_label","aria-hidden":"false"},o.titulo))}function fn(e,o,t){let r=dn(e,o);if(e==="tabelas")return[g("div",{class:"divQuickTable",style:"display:none;"}),...r.map(t)];if(e==="antesDaLista"){let n=r.filter(i=>i.acao==="setAlignText"),a=r.filter(i=>i.acao!=="setAlignText");return[g("div",{class:"divAlignText",style:"display:none;"},...n.map(t)),...a.map(t)]}return r.map(t)}function Dl(e,o){let t=e.doc.querySelector(".ck.ck-toolbar__items");if(!t)return;let r=s=>fn(s,o,Sl),n=(s,d)=>{if(!d.length)return;let c=e.doc.querySelector(s),m=c?.closest(".ck-toolbar__items");if(c&&m)for(;c.parentElement&&c.parentElement!==m;)c=c.parentElement;c?c.after(...d):t.append(...d)};t.append(...r("padrao"));let a=g("span",{class:"spro-grupo-tabela",role:"group","aria-label":"Tabela (SEI Pro)"},...r("tabelas")),i=e.doc.querySelector('button[data-cke-tooltip-text="Inserir tabela"]'),l=i?.closest(".ck-dropdown");l?l.after(a):i?i.after(a):t.append(a),n('button[data-cke-tooltip-text="Lista numerada"]',r("antesDaLista")),n("span.ck-file-dialog-button",r("depoisDaImagem")),n('button[data-cke-tooltip-text^="Transformar o texto"]',r("depoisDasLetras")),n('button[data-cke-tooltip-text^="Inserir link ou converter"]',r("linkSeiLote")),t.append(...r("novoBloco"))}var Ll=e=>e.name??"";function yt(e,o){let t=Ll(o);return t?Array.from(e.doc.querySelectorAll(`div[id="cke_${t}"]`)):[]}function vt(e,o,t=!1){let r=`cke_iconPro cke_toolgroup${t?" cke_toolgroupPro":""}${o?` ${no}`:""}`;return g("span",{class:r,role:"presentation"},...e)}function Pl(e,o){for(let t of e.adaptador.getAllInstances()){let r=e.adaptador.somenteLeitura(t),n=i=>Tl(e,i,{desativado:r,seiSlim:o.seiSlim}),a=i=>fn(i,o,n);for(let i of yt(e,t)){let l=i.querySelector("span.cke_toolbox");if(!l||l.querySelector(".cke_buttonPro"))continue;let s=d=>i.querySelector(`span.cke_toolgroup .cke_button__${d}`);o.estiloAvancadoEditor?l.append(vt([...a("padrao"),...a("novoBloco")],r,!0)):l.append(vt(a("padrao"),r)),s("table")?.before(...a("tabelas")),s("minuscula")?.after(...a("depoisDasLetras")),s("cut")?.before(...a("antesDoRecortar")),s("numberedlist")?.before(...a("antesDaLista")),s("base64image")?.after(...a("depoisDaImagem")),o.estiloAvancadoEditor||l.append(vt(a("novoBloco"),r));for(let d of Array.from(i.querySelectorAll("a.cke_button[title]"))){let c=gn(d.getAttribute("title")??"");c&&d.setAttribute("data-spro-tip",c),d.removeAttribute("title")}}}}var Nl=new Map([...bt,cn].map(e=>[e.classe,e])),mn=new WeakSet;function _l(e){return e.classList.contains(no)||!!e.parentElement?.closest(`.cke_iconPro.${no}`)}function Rl(e,o){try{return e.win.localStorage?.getItem(o)??null}catch{return null}}function Ol(e){if(Rl(e,"darkModePro"))for(let o of Array.from(e.doc.querySelectorAll("iframe.cke_panel_frame"))){let t=o.contentDocument;t&&Wr(t)}}function zl(e,o,t){let r=e.win;if(typeof o.acao=="object"){o.acao.abrir==="agente"?e.win.top?.postMessage({__seiProAgente:"abrir"},"*"):e.win.open(`${r.URLPAGES_SPRO||"https://seipro.app"}/pages/LEGISTICA.html`,"_blank");return}let n=r[o.acao];typeof n=="function"&&(o.argumento===void 0?n.call(e.win,t):n.call(e.win,t,o.argumento))}function ql(e){mn.has(e.doc)||(mn.add(e.doc),e.doc.addEventListener("click",o=>{let t=o.target;if(!t||typeof t.closest!="function")return;if(t.closest(".cke_combo_button")){e.win.setTimeout(()=>Ol(e),0);return}let r=t.closest(".cke_buttonPro");if(!r)return;let n=Array.from(r.classList).map(a=>Nl.get(a)).find(Boolean);n&&(r.tagName==="A"&&o.preventDefault(),!_l(r)&&zl(e,n,r))},!0))}function $l(e,o){e.doc.querySelector(".cke_buttonPro")||(Ml(e,o.versao),ql(e),o.versao===5?Dl(e,o):Pl(e,o))}function Ro(e,o,t,r,n=_o,a){if(o()){t();return}if(r<=0){a?.();return}e.win.setTimeout(()=>Ro(e,o,t,r-1,n,a),n)}var kt=e=>typeof e.win.restrictConfigValue=="function";function bn(e,o,t=_o){let r=e.adaptador.versao===5?".ck.ck-toolbar__items":"span.cke_toolbox",n=()=>!!e.doc.querySelector(r),a=()=>$l(e,un(e));Ro(e,()=>n()&&kt(e),a,o,t,()=>{n()&&a()})}function xt(e,o,t){for(let r of e)for(let n of Array.from(r.querySelectorAll(o)))n.classList.toggle(no,t)}function Et(e,o){if(e.adaptador.versao!==4)return;let t=yt(e,o);if(!t.length)return;let r=!!e.adaptador.getSelectionElement(o)?.closest("table");xt(t,".getTablestylesButtom",!r);let n=e.adaptador.temSelecao(o);xt(t,".getFontSizeUpButtom, .getFontSizeDownButtom, .getCapLetterButtom",!n);let a=e.win.checkHostLimit;typeof a=="function"&&a()&&xt(t,".getCitacaoDocumentoButtom, .getDadosProcessoButtom",!0)}function hn(e,o){if(e.adaptador.versao===4&&!(e.adaptador.somenteLeitura(o)&&ht(e)))for(let t of yt(e,o))for(let r of Array.from(t.querySelectorAll(".cke_iconPro")))r.classList.remove(no)}var vn="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function Re(e){let o=new Uint32Array(Math.max(0,e));crypto.getRandomValues(o);let t="";for(let r of o)t+=vn[r%vn.length];return t}var xn=/[\u2610\u2611]/;function yn(e){for(let o of Array.from(e.childNodes)){if(o.nodeType===3&&xn.test(o.nodeValue??""))return o;let t=yn(o);if(t)return t}return null}function kn(e,o){let t=o;if(t?.readOnly)return;let r=!e.classList.contains("checked"),n=r?"\u2611":"\u2610";t?.fire?.("saveSnapshot");let a=yn(e);a?a.nodeValue=(a.nodeValue??"").replace(xn,n):e.insertBefore(e.ownerDocument.createTextNode(n),e.firstChild),e.classList.toggle("checked",r),t?.fire?.("saveSnapshot")}var jl=()=>`<span class="ancoraSei checkboxSEI" data-id="${Re(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`,En={id:"checkbox",globais:e=>({getInsertCheckboxButtom(o){let t=e.adaptador.getInstance(o);t&&e.adaptador.withEdit(t,()=>e.adaptador.insertHtml(t,jl()))}})};function te(...e){return g("div",{class:"spro-form"},...e)}function se(e,...o){return g("div",{class:e==="auto"?"spro-grade":`spro-grade ${e}`},...o)}function ce(...e){return g("p",{class:"spro-dica"},...e)}var Bl=new Set(["text","number","date","url","search","password","email","tel","file",""]);function Hl(e){if(e.nodeType!==1)return e;let o=e,t=o.tagName;return t==="SELECT"?(o.classList.add("spro-campo"),o.hasAttribute("multiple")?o:g("div",{class:"spro-seletor"},o)):((t==="TEXTAREA"||t==="INPUT"&&Bl.has(o.getAttribute("type")??""))&&o.classList.add("spro-campo"),o)}function F(e,o,...t){let r=[e??""];o.opcional&&r.push(" ",g("span",{class:"spro-opcional"},"(opcional)"));let n=e?g(o.para?"label":"div",{class:"spro-rotulo",...o.para?{for:o.para}:{}},g("span",{},...r),o.valor!==void 0?g("span",{class:"spro-valor",...o.para?{"data-valor-de":o.para}:{}},o.valor):null):null;return g("div",{class:o.largo?"spro-grupo spro-largo":"spro-grupo"},n,...t.map(Hl),o.dica?g("p",{class:"spro-dica"},o.dica):null)}function Ye(e,o,t){let r=e.querySelector(`[data-valor-de="${o}"]`);r&&(r.textContent=t)}function At(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo spro-prefixo"},g("span",{},o),e)}function ho(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo"},e,g("span",{},o))}function wt(e){let o=Number(e.getAttribute("min")??0),t=Number(e.getAttribute("max")??100),r=t>o?(Number(e.value)-o)/(t-o)*100:0;e.style.setProperty("--p",`${Math.min(100,Math.max(0,r))}%`)}function vo(e){let o=g("input",{type:"range",class:"spro-intervalo",id:e.id,min:String(e.min),max:String(e.max),step:String(e.step),...e.value!==void 0?{value:String(e.value)}:{}});return wt(o),o.addEventListener("input",()=>wt(o)),o}function fe(e,o,t="checkbox"){return g("label",{class:"spro-caixa"},g("input",{type:t,...e}),g("span",{},o))}function Ct(e){let o=e.parentElement?.querySelector(".spro-cor-hex");o&&(o.textContent=e.value)}function xo(e){let o=g("input",{type:"color",...e}),t=g("label",{class:"spro-cor"},o,g("span",{class:"spro-cor-hex"},e.value));return o.addEventListener("input",()=>Ct(o)),o.addEventListener("change",()=>Ct(o)),t}function Ke(e){for(let o of e.querySelectorAll("input.spro-intervalo"))wt(o);for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))Ct(o)}function Oe(e,o,t={}){let r=g("button",{type:"button",class:"spro-botao-texto",...t.id?{id:t.id}:{},...t.expansivel?{"aria-expanded":"false"}:{}},e,t.expansivel?he("chevron",14):null);return r.addEventListener("click",()=>{t.expansivel&&r.setAttribute("aria-expanded",String(r.getAttribute("aria-expanded")!=="true")),o()}),r}function Mt(e,...o){return g("div",{class:"spro-painel",...e},...o)}function je(e,o={}){return g("div",{class:o.xadrez?"spro-previa xadrez":"spro-previa",...o.vazio?{"data-vazio":o.vazio}:{},...e})}function Ae(e,o,t,r){let n=new Map,a=new Map,i=s=>{for(let[d]of o){let c=d===s;n.get(d)?.setAttribute("aria-selected",String(c)),n.get(d)?.setAttribute("tabindex",c?"0":"-1"),c?a.get(d)?.removeAttribute("hidden"):a.get(d)?.setAttribute("hidden","")}r?.(s)},l=g("div",{class:"spro-segmentado largo",role:"tablist"});return o.forEach(([s,d],c)=>{let m=g("button",{type:"button",role:"tab",id:`${e}Tab_${s}`,"aria-controls":`${e}Painel_${s}`,"aria-selected":"false",tabindex:"-1",onclick:()=>i(s),onkeydown:y=>{let x=y.key,f=x==="ArrowRight"?1:x==="ArrowLeft"?-1:0,p=o[(c+f+o.length)%o.length]?.[0];!f||!p||(y.preventDefault(),i(p),n.get(p)?.focus())}},d);n.set(s,m),l.append(m),a.set(s,g("div",{role:"tabpanel",id:`${e}Painel_${s}`,"aria-labelledby":`${e}Tab_${s}`,hidden:""},t[s]))}),{barra:l,paineis:[...a.values()],selecionar:i}}function Ge(...e){return te(...e)}function Se(e,o,t={}){return F(e,{para:o.id||void 0,...t},o)}var Ql=0,St=new Map;function Fl(e){return e?Array.isArray(e)?e:Object.entries(e).map(([o,t])=>({text:o,click:()=>t.call(null)})):[]}function Ul(e){for(let o of[...e.querySelectorAll("script")])o.remove();for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes])/^on/i.test(t.name)&&o.removeAttribute(t.name)}function It(e){Ke(e);for(let o of e.querySelectorAll("input.spro-intervalo"))o.getAttribute("data-spro-ligado")||(o.setAttribute("data-spro-ligado","1"),o.addEventListener("input",()=>Ke(o.parentElement??e)));for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))if(!o.getAttribute("data-spro-ligado")){o.setAttribute("data-spro-ligado","1");for(let t of["input","change"])o.addEventListener(t,()=>Ke(o.parentElement??e))}for(let o of e.querySelectorAll("[data-spro-abas]")){if(o.getAttribute("data-spro-ligado"))continue;o.setAttribute("data-spro-ligado","1");let t=[...o.querySelectorAll("[role='tab'][data-aba]")],r=[...o.querySelectorAll("[data-painel]")],n=i=>{for(let l of t){let s=l.getAttribute("data-aba")===i;l.setAttribute("aria-selected",String(s)),l.setAttribute("tabindex",s?"0":"-1")}for(let l of r)l.getAttribute("data-painel")===i?l.removeAttribute("hidden"):l.setAttribute("hidden","")};t.forEach((i,l)=>{i.addEventListener("click",()=>n(i.getAttribute("data-aba")??"")),i.addEventListener("keydown",s=>{let d=s.key,c=d==="ArrowRight"?1:d==="ArrowLeft"?-1:0,m=t[(l+c+t.length)%t.length];!c||!m||(s.preventDefault(),n(m.getAttribute("data-aba")??""),m.focus())})});let a=t.find(i=>i.getAttribute("aria-selected")==="true")??t[0];a&&n(a.getAttribute("data-aba")??"")}}function Oo(e,o,t){let r=t.id??`seiProDialog_${++Ql}`;St.get(r)?.fechar();let n=g("div",{id:r,class:"spro-form spro-legado"}),a=new e.DOMParser().parseFromString(`<!doctype html><html><body>${t.html??""}</body></html>`,"text/html");Ul(a.body),n.append(...[...a.body.childNodes].map(x=>o.importNode(x,!0)));let i=e.jQuery??e.$,l=i?i(n):n,s=()=>y.fechar();l.dialog=x=>((x==="close"||x==="destroy")&&s(),l);let d=Fl(t.buttons),c=d.length?g("div",{class:"spro-dialogo-rodape"},...d.map(x=>g("button",{type:"button",class:x.primary?"spro-botao primario":"spro-botao",onclick:()=>x.click?.call(n,l)},x.text??""))):null,m=typeof t.width=="number"?t.width:void 0,y=ee(o,{titulo:t.title??"",...m?{largura:m}:{},conteudo:g("div",{},n,c),aoFechar:()=>{St.delete(r),t.onClose?.()}});return St.set(r,y),It(n),t.onOpen?.(l),l}var Gl=["infraTooltipMostrar","infraTooltipOcultar","infraAbrirJanela","infraArvoreAcao","infraArvoreNo","infraClientHeight","infraClientWidth","infraFormatarTamanhoBytes","infraMenuSistemaEsquema"],Tt="tabela-colunas";function Vl(e){let o=[];return{get version(){return e.adaptador.versao},waitReady:t=>e.adaptador.waitReady(t??15e3),getInstance:t=>e.adaptador.getInstance(t),getAllInstances:()=>e.adaptador.getAllInstances(),openDialog:t=>Oo(e.win,e.doc,t??{}),addContextMenu:(t,r)=>e.adaptador.addContextMenu(t,r),registerFeature(t){if(!t?.id)return null;let r=o.findIndex(n=>n.id===t.id);return r>=0?o[r]=t:o.push(t),t},getFeatures:()=>o.slice()}}function zo(e){let o=e.win;for(let t of Gl)typeof o[t]>"u"&&(o[t]=()=>{});if(e.doc.body.classList.add("seiEditor"),o.SeiProEditorAdapter||(o.SeiProEditorAdapter=Vl(e)),e.base&&!e.doc.querySelector(`script[data-seipro-editor="${Tt}"]`)){let t=e.doc.createElement("script");t.setAttribute("data-seipro-editor",Tt),t.src=`${e.base}js/modules/editor/${Tt}.js`,(e.doc.head??e.doc.documentElement).append(t)}}function ve(e,o,...t){let r=e.win[o];return typeof r=="function"?r.apply(e.win,t):void 0}function wn(e,o){if(e.adaptador.versao!==4)return;let t=o.name??"",r=e.win;r.oEditor=o,r.idEditor=t;let n=e.doc.getElementById("idEditor");n||(n=e.doc.createElement("input"),n.type="hidden",n.id="idEditor",(e.doc.getElementById("divComandos")??e.doc.body).append(n)),n.value=t}var Cn="seipro-resizeimg",Wl="img::selection{color:transparent}img.ckimgrsz{outline:1px dashed #000}#ckimgrsz{position:absolute;margin:-8px -8px;width:0;height:0;cursor:default;z-index:10001}#ckimgrsz span{display:none;position:absolute;top:0;left:0;width:0;height:0;background-size:100% 100%;opacity:.65;outline:1px dashed #000}#ckimgrsz i{position:absolute;display:block;width:5px;height:5px;background:#fff;border:1px solid #000}#ckimgrsz i.active,#ckimgrsz i:hover{background:#000}#ckimgrsz i.br,#ckimgrsz i.tl{cursor:nwse-resize}#ckimgrsz i.bm,#ckimgrsz i.tm{cursor:ns-resize}#ckimgrsz i.bl,#ckimgrsz i.tr{cursor:nesw-resize}#ckimgrsz i.lm,#ckimgrsz i.rm{cursor:ew-resize}body.dragging-br,body.dragging-br *,body.dragging-tl,body.dragging-tl *{cursor:nwse-resize!important}body.dragging-bm,body.dragging-bm *,body.dragging-tm,body.dragging-tm *{cursor:ns-resize!important}body.dragging-bl,body.dragging-bl *,body.dragging-tr,body.dragging-tr *{cursor:nesw-resize!important}body.dragging-lm,body.dragging-lm *,body.dragging-rm,body.dragging-rm *{cursor:ew-resize!important}";function An(e){let o=e.head??e.documentElement;if(!o||o.querySelector(`style[data-style="${Cn}"]`))return;let t=e.createElement("style");t.setAttribute("type","text/css"),t.setAttribute("data-style",Cn),t.textContent=` ${Wl}`,o.append(t)}var ze=(e,o,t)=>{e.style.left=`${o}px`,e.style.top=`${t}px`},Mn=(e,o,t)=>{e.style.width=`${o}px`,e.style.height=`${t}px`},Dt=(e,o)=>{let t=o.getBoundingClientRect();return{left:t.left+e.pageXOffset,top:t.top+e.pageYOffset,width:t.width,height:t.height}},Lt=class{constructor(o){this.doc=o}alvo;atributo="";inicio={x:0,y:0};delta={x:0,y:0};teclas={shift:!1,ctrl:!1,alt:!1};aoIniciar;aoArrastar;aoLiberar;aoConcluir;eventos={mousemove:o=>this.mover(o),keydown:o=>{o.keyCode===27&&this.liberar()},mouseup:o=>{this.atualizar(o),this.liberar(),this.aoConcluir?.()}};iniciar(o){o.preventDefault(),o.stopPropagation(),this.alvo=o.target,this.atributo=this.alvo.className,this.inicio={x:o.clientX,y:o.clientY},this.atualizar(o),this.doc.addEventListener("mousemove",this.eventos.mousemove,!1),this.doc.addEventListener("keydown",this.eventos.keydown,!1),this.doc.addEventListener("mouseup",this.eventos.mouseup,!1),this.doc.body.classList.add(`dragging-${this.atributo}`),this.aoIniciar?.()}atualizar(o){this.delta={x:o.clientX-this.inicio.x,y:o.clientY-this.inicio.y},this.teclas={shift:o.shiftKey,ctrl:o.ctrlKey,alt:o.altKey}}mover(o){this.atualizar(o),this.aoArrastar?.(),o.which===0&&this.eventos.mouseup(o)}liberar(){this.doc.body.classList.remove(`dragging-${this.atributo}`),this.doc.removeEventListener("mousemove",this.eventos.mousemove,!1),this.doc.removeEventListener("keydown",this.eventos.keydown,!1),this.doc.removeEventListener("mouseup",this.eventos.mouseup,!1),this.aoLiberar?.()}},Yl=["tl","tm","tr","lm","rm","bl","bm","br"],Pt=class{constructor(o,t){this.editor=o;this.cfg=t;this.janela=o.window.$,this.doc=o.document.$,this.recipiente=this.doc.createElement("div"),this.recipiente.id="ckimgrsz",this.previa=this.doc.createElement("span"),this.recipiente.appendChild(this.previa);for(let r of Yl){let n=this.doc.createElement("i");n.classList.add(r),this.alcas[r]=n,this.recipiente.appendChild(n)}}janela;doc;recipiente;previa;alcas={};imagem=null;caixa={left:0,top:0,width:0,height:0};caixaPrevia={left:0,top:0,width:0,height:0};resultado={width:0,height:0};outras=[];arrastando=!1;ehAlca(o){return Object.values(this.alcas).includes(o)}mostrar(o){this.imagem=o,this.cfg.snapToSize&&(this.outras=Array.from(this.doc.getElementsByTagName("img")).filter(t=>t!==o)),this.caixa=Dt(this.janela,o),ze(this.recipiente,this.caixa.left,this.caixa.top),this.doc.body.appendChild(this.recipiente),o.classList.add("ckimgrsz"),this.mostrarAlcas()}esconder(){for(let o of Array.from(this.doc.getElementsByClassName("ckimgrsz")))o.classList.remove("ckimgrsz");this.esconderAlcas(),this.recipiente.parentNode?.removeChild(this.recipiente)}iniciarArrasto(o){if(o.button!==0)return;let t=new Lt(this.doc);t.aoIniciar=()=>{this.mostrarPrevia(),this.arrastando=!0,this.editor.getSelection()?.lock()},t.aoArrastar=()=>{this.calcular(t),this.atualizarPrevia();let r=this.caixaPrevia;this.atualizarAlcas(r,r.left,r.top)},t.aoLiberar=()=>{this.arrastando=!1,this.esconderPrevia(),this.esconder(),this.editor.getSelection()?.unlock(),this.editor.fire("saveSnapshot")},t.aoConcluir=()=>{this.imagem&&Mn(this.imagem,this.resultado.width,this.resultado.height),this.editor.fire("saveSnapshot")},t.iniciar(o)}atualizarAlcas(o,t=0,r=0){let n=this.alcas,a=Math.round(o.width/2)-3+t,i=Math.round(o.height/2)-3+r;ze(n.tl,-3+t,-3+r),ze(n.tm,a,-3+r),ze(n.tr,o.width-4+t,-3+r),ze(n.lm,-3+t,i),ze(n.rm,o.width-4+t,i),ze(n.bl,-3+t,o.height-4+r),ze(n.bm,a,o.height-4+r),ze(n.br,o.width-4+t,o.height-4+r)}mostrarAlcas(){this.atualizarAlcas(this.caixa);for(let o of Object.values(this.alcas))o.style.display="block"}esconderAlcas(){for(let o of Object.values(this.alcas))o.style.display="none"}mostrarPrevia(){this.previa.style.backgroundImage=`url("${this.imagem.src}")`,this.calcular(),this.atualizarPrevia(),this.previa.style.display="block"}atualizarPrevia(){let o=this.caixaPrevia;ze(this.previa,o.left,o.top),Mn(this.previa,o.width,o.height)}esconderPrevia(){let o=Dt(this.janela,this.previa);this.resultado={width:o.width,height:o.height},this.previa.style.display="none"}calcular(o){let t={top:0,left:0,width:this.caixa.width,height:this.caixa.height};if(this.caixaPrevia=t,!o)return;let r=o.atributo;if(r.includes("r")&&(t.width=Math.max(32,this.caixa.width+o.delta.x)),r.includes("b")&&(t.height=Math.max(32,this.caixa.height+o.delta.y)),r.includes("l")&&(t.width=Math.max(32,this.caixa.width-o.delta.x)),r.includes("t")&&(t.height=Math.max(32,this.caixa.height-o.delta.y)),!r.includes("m")&&!o.teclas.shift){let a=this.caixa.width/this.caixa.height;t.width/t.height>a?t.height=Math.round(t.width/a):t.width=Math.round(t.height*a)}let n=this.cfg.snapToSize;if(n)for(let a of this.outras){let i=Dt(this.janela,a);if(Math.abs(t.width-i.width)<=n&&Math.abs(t.height-i.height)<=n){t.width=i.width,t.height=i.height;break}}r.includes("l")&&(t.left=this.caixa.width-t.width),r.includes("t")&&(t.top=this.caixa.height-t.height)}},Sn=new WeakSet;function In(e,o,t){let r=o;if(!r||(An(t),Sn.has(r)))return;Sn.add(r);let n=e.win,a=typeof n.IMAGE_SNAP_TO_SIZE=="number"?n.IMAGE_SNAP_TO_SIZE:null,i=null,l,s=y=>{i?.ehAlca(y.target)&&i.iniciarArrasto(y)},d=()=>{e.win.clearTimeout?.(l),l=e.win.setTimeout(m,50)},c=()=>{!r.document?.$||!r.window?.$||(i=new Pt(r,{snapToSize:a}),r.document.$.addEventListener("mousedown",s,!1),r.window.$.addEventListener("resize",d,!1),An(r.document.$))},m=()=>{if(!i||!r.window)return;let y=r.getSelection();if(!y)return;let x=r.window.$.event,f=y.getType()!==1?y.getStartElement():null;f?.is("img")?x?.button||i.mostrar(f.$):i.esconder()};r.on("contentDom",c),c(),r.on("selectionChange",m),r.on("getData",y=>{let x=y.data.dataValue||"";x=x.replace(/<div id="ckimgrsz"([\s\S]*?)<\/div>/i,""),x=x.replace(/\b(ckimgrsz)\b/g,""),y.data.dataValue=x}),r.on("beforeUndoImage",()=>i?.esconder()),r.on("afterUndoImage",m),r.on("blur",()=>i?.esconder()),r.on("beforeModeUnload",()=>i?.esconder())}function ao(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function Tn(e,o){let t=ao(e,o);return!(t===!1||t===0||t==="")}function Dn(e,o){let t=ao(e,o);return t===!0||t===1||t==="1"}function io(e=localStorage){try{return e.getItem("configBasePro")}catch{return null}}function Ln(e,o=localStorage){return Tn(io(o),e)}function Pn(e,o=localStorage){return Dn(io(o),e)}function qo(e,o){return new Promise((t,r)=>{let n=new e.Image;n.crossOrigin="anonymous",n.onload=()=>{try{let a=e.document.createElement("canvas");a.width=n.width,a.height=n.height,a.getContext("2d")?.drawImage(n,0,0),t(a.toDataURL("image/png"))}catch(a){r(a)}},n.onerror=()=>r(new Error("imagem nao carregou")),n.src=o})}var Kl=60;function Be(e){let o=null;try{o=e.localStorage??null}catch{o=null}let t=ao(o?io(o):null,"qualidadeimagens");if(t==null||t===!1||t==="")return 0;let r=typeof t=="number"?t:Number.parseFloat(String(t));return Number.isNaN(r)?0:Math.min(100,Math.max(0,r))}function Ve(e,o,t,r="image/jpeg",n={}){let a=e.ownerDocument,i=a?.defaultView,l=e.src||e.getAttribute("src")||"",s=t||(i?Be(i):Kl)*.01,d=n.criarImagem?n.criarImagem():new(i?.Image??Image);d.onload=()=>{let c=d.naturalWidth,m=d.naturalHeight;if(!c||!m)return;let y=e.width||Number.parseFloat(e.getAttribute("width")??"")||c,x=Math.min(1,y*2/c),f=Math.max(1,Math.round(c*x)),p=Math.max(1,Math.round(m*x)),v=n.criarCanvas?n.criarCanvas():a.createElement("canvas");v.width=f,v.height=p;let k=v.getContext("2d");if(!k)return;r!=="image/png"&&(k.fillStyle="#fff",k.fillRect(0,0,f,p)),k.drawImage(d,0,0,f,p);let E=v.toDataURL(r,s);E.length>=l.length||(o.src=E,o.getAttribute?.("data-cke-saved-src")&&o.setAttribute("data-cke-saved-src",E))},d.src=l}var Zl=new RegExp("[\\s\\u00A0\\u200B\\uFEFF]","g"),Jl="table, ul, ol, hr, iframe, object, embed, video, audio, svg, canvas";function On(e,o,t){let r=Array.from(e.types??[]).filter(i=>i!=="application/x-moz-file");if(r.length===1&&String(r[0]).toLowerCase()==="files")return{substituir:!1};let n="";try{n=e.getData("text/html")||""}catch{n=""}let a=t??globalThis.DOMParser;if(!n||typeof a>"u")return!1;try{let i=new a().parseFromString(n,"text/html").body,l=i?i.getElementsByTagName("img"):[];if(l.length!==1||(i.textContent??"").replace(Zl,"")!==""||i.querySelector(Jl))return!1;let s=l[0]?.getAttribute("src")??"";if(/^((https?:)?\/\/|blob:)/i.test(s))return{substituir:s};if(/^file:/i.test(s)&&!o)return{substituir:!1}}catch{}return!1}var Xl=10;function Nn(e,o,t){let r=o.$.closest("p");if(r||(r=e.getSelection()?.getStartElement()?.$.closest("p")??null),!r)return!1;let n=Array.from(r.querySelectorAll("img")).filter(a=>!a.classList.contains("img-base64")&&(a.getAttribute("src")===t||a.getAttribute("data-cke-saved-src")===t));for(let a of n)a.remove();return n.length>0}function Nt(e,o,t,r=!1){if(!o||typeof o.getAsFile!="function")return;let n=o.getAsFile();if(!n)return;let a=t,i=e.win.FileReader,l=new i;l.onload=()=>{let s=a.document?.createElement("img",{attributes:{src:String(l.result??""),class:"img-base64"}});s&&(Be(e.win)>0&&(e.comprimirImagem??Ve)(s.$,s.$),e.win.setTimeout(()=>{a.insertElement(s),r&&(Nn(a,s,r)||typeof a.on!="function"||a.on("afterPaste",d=>{d.removeListener(),Nn(a,s,r)}))},Xl))},l.readAsDataURL(n)}function ec(e,o){let t=o.listenerData?.editor,r=o.data.$?.clipboardData;if(!t||!r?.items)return;let n=Array.from(r.items).find(l=>l.kind==="file"&&/^image/.test(l.type||""));if(!n)return;let a=!!e.win.CKEDITOR?.plugins?.pastetools,i=On(r,a,e.win.DOMParser);i&&Nt(e,n,t,i.substituir)}function oc(e){let o=e.data;if(o?.method!=="paste"||o.dataValue||!o.dataTransfer)return;let t=o.dataTransfer;if(!(typeof t.isFileTransfer!="function"||!t.isFileTransfer()||typeof t.getFilesCount!="function"))for(let r=0;r<t.getFilesCount();r++){let n=t.getFile?.(r);if(n&&/^image/.test(n.type||"")){e.cancel();return}}}var _n=new WeakSet;function zn(e,o){if(!o||_n.has(o))return;_n.add(o);let t=o;t.addFeature?.({allowedContent:"img[alt,id,!src]{width,height};"});let r=()=>{t.editable?.()?.on("paste",a=>ec(e,a),null,{editor:t})};typeof t.on=="function"&&(t.on("contentDom",r),t.on("paste",oc,null,null,0)),r()}var Rn=new WeakSet;function qn(e,o){let t=o;!t?.editing||Rn.has(t)||(Rn.add(t),t.editing.view.document.on("clipboardInput",(r,n)=>{let a=n?.dataTransfer;if(!a||n.method&&n.method!=="paste"||!t.commands?.get("uploadImage")||t.isReadOnly)return;let i=a._native??a,l=On(i,!1,e.win.DOMParser);if(l===!1||!l.substituir)return;let d=Array.from(a.files??[]).filter(c=>c&&/^image\//.test(c.type||""))[0];d&&(r.stop(),t.execute("uploadImage",{file:[d]}))},{priority:"high"}))}function tc(e,o){try{let t=e.win.CKEDITOR?.plugins?.clipboard;if(!t?.dragData?.sourceEditor||typeof t.dataTransfer!="function")return!1;let r=new t.dataTransfer(o.dataTransfer);return!!r.id&&r.id===t.dragData.id}catch{return!1}}var $n=new WeakSet;function $o(e,o,t){if(!e.checkOpcao("editarimagens"))return;let r=o.body;if(!r||$n.has(r))return;$n.add(r);let n=a=>{let i=a,l=i.dataTransfer?.items;if(typeof l>"u"||tc(e,i))return;let s=Array.from(l).filter(d=>d.type.includes("image"));if(s.length){i.preventDefault();try{let d=e.win,c=d.CKEDITOR?.dom?.event,m=d.CKEDITOR?.plugins?.clipboard;c&&m?.getRangeAtDropPosition&&m.getRangeAtDropPosition({data:new c(i)},t)?.select()}catch{}for(let d of s)Nt(e,d,t)}};r.addEventListener("drop",n),r.addEventListener("dragdrop",n)}var Fn=40,rc=2,jn=60,_t=30,nc=1e4;function yo(e){let o=String(e??"");try{o=o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{}return o.toLowerCase()}function Rt(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var ac=/[\s\u00a0([{"'\u201c\u2018\u00ab]/;function Bn(e,o=["#","@"]){let t=String(e??""),r=null;for(let n of o){let a=t.lastIndexOf(n);if(a<0||a>0&&!ac.test(t.charAt(a-1)))continue;let i=t.slice(a+1);/[\r\n]/.test(i)||/^[\s\u00a0]/.test(i)||i.length>Fn||(!r||a>r.inicio)&&(r={marcador:n,consulta:i.replace(/\u00a0/g," "),inicio:a})}return r}function Hn(e){return typeof e=="string"&&!/^[\s\u00a0]/.test(e)&&!/[\r\n]/.test(e)&&e.length<=Fn}var Qn=new WeakMap;function jo(e,o={}){let t=Qn.get(e);if(t)return t;let r=ic(e,o);return Qn.set(e,r),r}function ic(e,o){let t=e.adaptador,r=e.doc,n=e.win,a=o.tempoLimiteUnidadesMs??nc,i=()=>{try{return!!e.verifyOpcao("escrivainterativa")}catch{return!1}},l=I=>Ee(r,String(I??"")).map(D=>D.textContent??"").join("").replace(/\s+/g," ").trim();function s(){let I=[],D=(L,P,R)=>{if(!L||!P)return;let B=l(L);B&&I.push({rotulo:B,html:String(P),tipo:R,chave:yo(B)})};try{if(typeof n.arrayDadosEditor=="function")for(let L of n.arrayDadosEditor()??[])L&&D(L[0],L[1],"dado")}catch(L){console.warn("[SEIPro] escrita interativa: dados do processo",L?.message)}try{let L=n.dadosProcessoPro?.listDocumentos??[],P=typeof n.getCitacaoDoc=="function"?n.getCitacaoDoc():"",R=typeof n.getConfigValue=="function"&&n.getConfigValue("citacaodoc")==="citacaodoc_4",B=Q=>typeof n.textoParaHtmlPro=="function"?n.textoParaHtmlPro(String(Q??"")):Rt(Q);for(let Q of L){if(!Q?.documento)continue;let Z=(Q.nr_sei??"")!=="",oe=Z?Q.nr_sei:Q.documento,le=Z?`${Q.documento} (${Q.nr_sei})`:Q.documento,J=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${B(Q.id_protocolo)}" style="text-indent:0;">${B(oe)}</a></span>`,me=Z||R?`${B(String(Q.documento).trim())}&nbsp;(${P}${J})`:J;D(B(le),me,"documento")}}catch(L){console.warn("[SEIPro] escrita interativa: documentos",L?.message)}return I}let d={marcador:"#",buscar(I){let D=yo(I),L=s(),P=D?L.filter(R=>R.chave.indexOf(D)!==-1):L;return D&&P.sort((R,B)=>(R.chave.indexOf(D)===0?0:1)-(B.chave.indexOf(D)===0?0:1)),P.slice(0,jn).map((R,B)=>({id:`#seipro${B}`,text:R.rotulo,seiPro:"campo",tipo:R.tipo,rotulo:R.rotulo,html:R.html}))}},c={},m=!1;function y(I){let D=yo(I),L=c[D];return L?Promise.resolve(L):new Promise(P=>{if(typeof n.getInteressadosProcesso!="function")return P([]);let R=!1,B=Q=>{R||(R=!0,P(Array.isArray(Q)?Q:[]))};setTimeout(()=>B([]),a);try{n.getInteressadosProcesso(I,B)}catch{B([])}}).then(P=>(P.length&&(c[D]=P),P))}let f={"#":d,"@":{marcador:"@",buscar(I){if(I===""&&n.linkPesquisaInteressado===void 0&&!m&&typeof n.getInteressadosProcesso=="function"){m=!0;try{n.getInteressadosProcesso("",()=>{})}catch{}}if(!Hn(I)||I.length<rc||I.indexOf("@")!==-1)return Promise.resolve([]);let D=yo(I);return y(I).then(L=>{let P=L.filter(R=>R?.id&&R.descricao).map(R=>{let B=String(R.descricao),Q=B.indexOf(" - "),Z=Q>0?B.slice(0,Q):B,oe=Q>0?B.slice(Q+3):"",le=yo(Z),J=le===D?0:le.indexOf(D)===0?1:le.indexOf(D)!==-1?2:3;return{id:`@seipro${R.id}`,text:B,seiPro:"unidade",rank:J,idUnidade:String(R.id),sigla:Z,nome:oe,rotulo:B,html:`<span class="ancoraSei interessadoSeiPro" data-id="${Rt(R.id)}" style="text-indent:0px;">${Rt(B)}</span>`}});return P.sort((R,B)=>(R.rank??0)-(B.rank??0)||(R.sigla?.length??0)-(B.sigla?.length??0)),P.slice(0,_t)})}}};function p(I,D){let L=f[I];if(!L||!i()||!Hn(D))return Promise.resolve([]);try{return Promise.resolve(L.buscar(D))}catch{return Promise.resolve([])}}function v(I){let D=r.createElement("span");D.className=`seipro-escrita-item seipro-escrita-${I.seiPro}`;let L=r.createElement("i");L.className=`fas ${I.seiPro==="unidade"?"fa-building":I.tipo==="documento"?"fa-file-alt":"fa-hashtag"}`,D.appendChild(L);let P=r.createElement("span");if(P.className="seipro-escrita-texto",I.seiPro==="unidade"){let R=r.createElement("b");R.textContent=I.sigla??"",P.appendChild(R),I.nome&&P.appendChild(r.createTextNode(` \u2014 ${I.nome}`))}else P.textContent=I.rotulo;return P.title=I.rotulo,D.appendChild(P),D}function k(){if(r.getElementById("seipro-escrita-css"))return;let I=r.createElement("style");I.id="seipro-escrita-css",I.textContent=[".seipro-escrita-item { display: flex !important; align-items: baseline; gap: 7px; max-width: 520px; width: 100%; text-align: left; cursor: pointer; }",".seipro-escrita-item i { width: 14px; flex: none; text-align: center; opacity: .6; font-size: 11px; }",'.seipro-escrita-item i.fas { font-family: "Font Awesome 5 Pro" !important; font-weight: 900 !important; font-style: normal !important; }',".seipro-escrita-texto { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }",".ck.ck-mentions .seipro-escrita-item { padding: 6px 10px; box-sizing: border-box; }",".seipro-escrita-lista { position: fixed; z-index: 99999; min-width: 260px; max-width: 540px; max-height: 300px; overflow-y: auto; margin: 0; padding: 4px 0; list-style: none; background: #fff; border: 1px solid #c4c4c4; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.18); font: 13px/1.4 Arial, sans-serif; color: #333; }",".seipro-escrita-lista li { padding: 5px 10px; }",".seipro-escrita-lista li.ativo { background: #3875d7; color: #fff; }",".seipro-escrita-lista li.vazio { color: #888; font-style: italic; cursor: default; }","html.dark-mode .seipro-escrita-lista { background: #3d3d3d; border-color: #555; color: #fbfbfe; }"].join(`
`),(r.head||r.documentElement).appendChild(I)}function E(I){let D=I;if(!D?.plugins?.has?.("MentionUI"))return!1;let L=D.plugins.get("MentionUI");if(L._seiProEscrita)return!0;if(!L._mentionsConfigurations||typeof L._setupTextWatcher!="function"||!L._mentionsView)return console.warn("[SEIPro] escrita interativa: MentionUI sem a API esperada"),!1;k();let P=B=>Q=>Q?.seiPro?v(Q):typeof B=="function"?B(Q):Q.id,R=L._mentionsConfigurations.get("@");if(R){let B=R.feedCallback;R.feedCallback=Q=>{let Z;try{Z=B?B(Q):[]}catch{Z=[]}return Promise.resolve(Z).then(oe=>{let le=Array.isArray(oe)?oe:[];return p("@",Q).then(J=>le.concat(J))})},R.itemRenderer=P(R.itemRenderer),R.dropdownLimit=Math.max(R.dropdownLimit||D.config?.get?.("mention.dropdownLimit")||10,_t+10)}else L._mentionsConfigurations.set("@",{marker:"@",feedCallback:B=>p("@",B),itemRenderer:P(null),dropdownLimit:_t});return L._mentionsConfigurations.set("#",{marker:"#",feedCallback:B=>p("#",B),itemRenderer:P(null),dropdownLimit:jn}),L._setupTextWatcher([{marker:"@",minimumCharacters:0},{marker:"#",minimumCharacters:0}]),L._mentionsView.on("execute",(B,Q)=>{let Z=Q?.item;if(!Z?.seiPro)return;B.stop();let oe=D.model,le=oe.markers.get("mention");if(!le)return;let J=oe.createRange(oe.createPositionAt(le.getStart()),oe.createPositionAt(oe.document.selection.focus));L._hideUIAndRemoveMarker();let me=typeof n.htmlLinksProtocoloEditorPro=="function"?n.htmlLinksProtocoloEditorPro(Z.html,D):Z.html;try{oe.change(ae=>{let ue=D.data.toModel(D.data.processor.toView(me),"$block"),N=oe.insertContent(ue,J),O=oe.insertContent(ae.createText(" "),N.end);ae.setSelection(O.end)})}catch(ae){console.warn("[SEIPro] escrita interativa: falha ao inserir",ae?.message)}D.editing.view.focus()},{priority:"highest"}),L._seiProEscrita=!0,!0}let C={lista:null,itens:[],indice:0,gatilho:null,editor:null,seq:0,scrollJanelaLigado:!1},w=()=>e.win.CKEDITOR;function S(I){let L=I.getSelection()?.getRanges()[0];if(!L?.collapsed)return null;L=L.clone();let P=L.startPath(),R=P.block||P.blockLimit;return R?(L.setStartAt(R,w().POSITION_AFTER_START),L.cloneContents().$.textContent):null}function _(){C.lista&&(C.lista.remove(),C.lista=null),C.itens=[],C.indice=0,C.gatilho=null,C.seq++}function j(I){try{let D=I.window.$,L=D.getSelection();if(!L?.rangeCount)return null;let P=L.getRangeAt(0).cloneRange(),R=P.getClientRects(),B=R.length?R[R.length-1]:null;(!B||!B.width&&!B.height)&&P.startContainer.nodeType===3&&P.startOffset>0&&(P.setStart(P.startContainer,P.startOffset-1),R=P.getClientRects(),B=R.length?R[R.length-1]:null),B||(B=P.startContainer.nodeType===1?P.startContainer.getBoundingClientRect():P.startContainer.parentNode.getBoundingClientRect());let Q=D.frameElement?D.frameElement.getBoundingClientRect():{left:0,top:0};return{left:Q.left+B.right,top:Q.top+B.top,bottom:Q.top+B.bottom}}catch{return null}}function q(I){if(!C.lista||!C.itens.length)return;let D=C.itens.length;C.indice=(I+D)%D;let L=C.lista.querySelectorAll("li[data-i]");Array.prototype.forEach.call(L,R=>R.classList.toggle("ativo",Number(R.getAttribute("data-i"))===C.indice));let P=L[C.indice];P?.scrollIntoView&&P.scrollIntoView({block:"nearest"})}let z=I=>I.target?.closest?.("li[data-i]")??null;function $(I,D){if(k(),!C.lista){let J=r.createElement("ul");J.className="seipro-escrita-lista",J.addEventListener("mousedown",me=>{me.preventDefault();let ae=z(me);ae&&G(Number(ae.getAttribute("data-i")))}),J.addEventListener("mouseover",me=>{let ae=z(me);ae&&q(Number(ae.getAttribute("data-i")))}),r.body.appendChild(J),C.lista=J}let L=C.lista;for(;L.firstChild;)L.removeChild(L.firstChild);if(C.itens=D,C.indice=0,!D.length){let J=r.createElement("li");J.className="vazio",J.textContent="Nenhum resultado encontrado",L.appendChild(J)}D.forEach((J,me)=>{let ae=r.createElement("li");ae.setAttribute("data-i",String(me)),ae.appendChild(v(J)),L.appendChild(ae)}),q(0);let P=j(I);if(!P){_();return}let R=L.offsetHeight||0,B=L.offsetWidth||0,Q=e.win.innerHeight||Number.POSITIVE_INFINITY,Z=e.win.innerWidth||Number.POSITIVE_INFINITY,oe=P.bottom+4+R>Q&&P.top-4-R>0?P.top-4-R:P.bottom+4,le=Math.max(4,Math.min(P.left,Z-B-8));L.style.top=`${oe}px`,L.style.left=`${le}px`}function V(I,D){let L=I.window.$,P=L.getSelection();if(!P?.rangeCount)return!1;let R=P.getRangeAt(0),B=R.startContainer,Q=R.startOffset;if(B.nodeType!==3){let ue=B,N=Q>0?ue.childNodes[Q-1]??null:null;for(;N&&N.nodeType!==3&&N.lastChild;)N=N.lastChild;if(N?.nodeType!==3)return!1;B=N,Q=B.data.length}let Z=B.parentNode;for(;Z&&Z.nodeType===1&&!/^(P|DIV|LI|TD|TH|H[1-6]|BODY|BLOCKQUOTE)$/.test(Z.nodeName);)Z=Z.parentNode;let oe=L.document.createTreeWalker(Z||L.document.body,4,null);oe.currentNode=B;let le=D;for(;le>Q;){le-=Q;let ue=oe.previousNode();if(!ue)return!1;B=ue,Q=ue.data.length}let J=L.document.createRange();J.setStart(B,Q-le),J.setEnd(R.endContainer,R.endOffset);let me=I.createRange(),ae=w().dom.node;return me.setStart(new ae(J.startContainer),J.startOffset),me.setEnd(new ae(J.endContainer),J.endOffset),me.select(),!0}function G(I){let D=C.itens[I],L=C.gatilho,P=C.editor;_(),!(!D||!L||!P)&&t.withEdit(P,()=>{V(P,1+L.consulta.length)&&t.insertHtml(P,`${D.html}&nbsp;`)})}function Y(I){if(!(!I||I._seiProEscrita)){I._seiProEscrita=!0,I.on("blur",()=>_()),I.on("destroy",()=>_());try{I.window.$.addEventListener("scroll",_,!0)}catch{}C.scrollJanelaLigado||(C.scrollJanelaLigado=!0,e.win.addEventListener("scroll",()=>{C.lista&&_()},!0))}}function A(I,D){let L=I;return!C.lista||C.editor!==L?!1:D===40?(q(C.indice+1),!0):D===38?(q(C.indice-1),!0):D===27?(_(),!0):D===13||D===9?C.itens.length?(G(C.indice),!0):(_(),!1):!1}let u=I=>{try{return!!I.readOnly}catch{return!1}};function h(I){let D=I;if(!D||!i()||u(D)){_();return}Y(D);let L;try{L=S(D)}catch{L=null}let P=L?Bn(L):null;if(!P){_();return}if(C.gatilho&&C.editor===D&&C.gatilho.marcador===P.marcador&&C.gatilho.consulta===P.consulta&&C.gatilho.inicio===P.inicio)return;let R=++C.seq;p(P.marcador,P.consulta).then(B=>{if(R===C.seq){if(!B.length&&(P.marcador==="@"||!P.consulta)){_();return}C.gatilho=P,C.editor=D,$(D,B),C.seq=R}})}let b={detectarGatilho:Bn,buscar:p,provedores:f,instalarCK5:E,ck4Tecla:A,ck4AoDigitar:h,ck4Fechar:_},M=!1;return{api:b,iniciar:()=>{M||(M=!0,t.waitReady(3e4).then(()=>{if(t.versao!==5)return;let I=t.getInstance();E(I)||console.warn("[SEIPro] escrita interativa: CK5 sem plugin Mention")}).catch(()=>{}))}}}var Un={id:"escrita-interativa",globais:e=>({SeiProEscritaInterativa:jo(e).api}),iniciar:e=>jo(e).iniciar()};var sc=36,lc=10,cc=50,dc=".cke_panel_listItem a p { overflow: hidden; } .cke_panel_listItem a { padding-right: 160px; position: relative; } sup { position: absolute; right: 10px; font-family: monospace; background: #ccc; padding: 3px 5px; border-radius: 5px; opacity: 0.5; top: calc(50% - 10px); }";function Yn(e){let o=[];for(let t of Array.from(e.querySelectorAll("script"))){if(t.hasAttribute("src"))continue;let r=t.textContent??"";if(!r.includes("stylesheetParser_validSelectors")||(o=[],!r.includes("/")))continue;let n=[];for(let i of r.split("/")){if(!i.includes("("))continue;let l=i.replace("(p)","").match(/\(([^)]+)\)/);l&&n.push(l[0],l[1])}let a=n.map(i=>i.replace("(","").replace(")","")).join("|").replace(":before","").replace("||","|").replace(/\\r\\n/g,"");a.includes("|")&&(o=Array.from(new Set(a.split("|"))).sort().filter(i=>i!==""&&!i.includes("before")))}return o}var Kn=new WeakMap;function Zn(e,o){Kn.set(e.doc,o)}function Jn(e){return Kn.get(e.doc)??[]}function Xn(e){return e<0||e>=sc?null:e<=9?48+e:55+e}function uc(e,o){switch(e){case"combinacaoteclas_2":return o.CTRL+o.SHIFT;case"combinacaoteclas_3":return o.CTRL+o.ALT;case"combinacaoteclas_4":return o.ALT+o.SHIFT;default:return o.CTRL+o.ALT+o.SHIFT}}function pc(e,o){switch(e){case"combinacaoteclas_2":return o?"CMD + SHIFT":"CTRL + SHIFT";case"combinacaoteclas_3":return o?"CMD + OPTION":"CTRL + ALT";case"combinacaoteclas_4":return o?"OPTION + SHIFT":"ALT + SHIFT";default:return o?"CMD + OPTION + SHIFT":"CTRL + ALT + SHIFT"}}function ea(e){try{let o=ao(io(e.localStorage),"combinacaoteclas");return typeof o=="string"?o:""}catch{return""}}function mc(e){return String(e.navigator?.platform??"").toUpperCase().includes("MAC")}var Gn=new WeakSet;function oa(e,o,t){if(!e.checkOpcao("teclasatalho")||!t.length||Gn.has(o))return;let r=e.win.CKEDITOR;if(!r)return;Gn.add(o);let n=o,a=uc(ea(e.win),r);t.forEach((i,l)=>{n.addCommand(i,{exec(d){let c=d.getSelection()?.getStartElement()?.$;c&&c.tagName==="P"&&c.setAttribute("class",i)}});let s=Xn(l);s!==null&&n.setKeystroke(a+s,i)})}function gc(e,o,t,r){let n=e.head??e.documentElement;if(!e.querySelector('style[data-style="seipro-styleeditor"]')&&n){let l=e.createElement("style");l.setAttribute("data-style","seipro-styleeditor"),l.textContent=dc,n.append(l)}for(let l of Array.from(e.querySelectorAll("sup")))l.remove();let a=pc(t,r),i=Array.from(e.querySelectorAll("li.cke_panel_listItem a"));o.forEach((l,s)=>{let d=Xn(s);if(d===null)return;let c=e.createElement("sup"),m=e.createElement("strong");m.textContent=String.fromCharCode(d),c.append(e.createTextNode(`${a} + `),m);for(let y of i)y.getAttribute("title")===l&&y.prepend(c.cloneNode(!0))})}var Vn=new WeakSet;function ta(e,o){if(!e.checkOpcao("teclasatalho")||!o.length||Vn.has(e.doc))return;Vn.add(e.doc);let t=()=>{let r=ea(e.win),n=mc(e.win);for(let a of Array.from(e.doc.querySelectorAll("iframe.cke_panel_frame"))){let i=a.contentDocument;i&&gc(i,o,r,n)}};e.doc.addEventListener("click",r=>{r.target?.closest?.('a.cke_combo_button[href*="Estilos de Format"]')&&(t(),e.win.setTimeout(t,cc))},!0)}var Wn=new WeakSet;function ra(e,o,t=jo(e).api){Wn.has(o)||(Wn.add(o),e.adaptador.on(o,"key",function(n){let a=n;if(t.ck4Tecla(o,Number(a.data?.keyCode))){a.cancel(),a.stop();return}e.win.setTimeout(()=>t.ck4AoDigitar(o),lc)}))}function Ze(e,o){let t=o.document?.$;return t&&t!==e.doc?t:null}function Ot(e,o){let t=e.win,r=t.jQuery??t.$;typeof t.insertFontIcon!="function"||typeof r!="function"||ve(e,"insertFontIcon","head",r(o))}function ca(e){for(let o of e.adaptador.getAllInstances()){let t=e.adaptador.somenteLeitura(o)?null:Ze(e,o);t&&Ot(e,t)}}var na=new WeakSet;function aa(e,o){let t=e.body;!t||na.has(t)||(na.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(".checkboxSEI");n&&t.contains(n)&&kn(n,o)}))}var ia=new WeakSet;function da(e,o){if(ia.has(o))return;ia.add(o);let t=e.win.CKEDITOR?.ALT;typeof t=="number"&&o.setKeystroke?.(t+48,!1),ve(e,"registrarLimpezaAutomaticaPro",o);let r=Ze(e,o);r&&aa(r,o),Vr(e,o),e.adaptador.on(o,"contentDom",()=>{let n=Ze(e,o);n&&(aa(n,o),!e.adaptador.somenteLeitura(o)&&(Ot(e,n),qt(e,n,o),$o(e,n,o)))}),ve(e,"registrarSaidaSigiloCK4Pro",o),e.adaptador.on(o,"focus",()=>fc(e,o))}function fc(e,o){wn(e,o),hn(e,o),e.checkOpcao("editarimagens")&&!e.adaptador.somenteLeitura(o)&&No(e,o),zt(e),e.adaptador.somenteLeitura(o)||(oa(e,o,Jn(e)),ra(e,o));let t=Ze(e,o);t&&Ot(e,t),ve(e,"instanceDitadoPro",o),Et(e,o)}function zt(e){for(let o of e.adaptador.getAllInstances()){if(e.adaptador.somenteLeitura(o))continue;let t=Ze(e,o);t&&In(e,o,t)}}function bc(e){for(let o of e.adaptador.getAllInstances()){if(e.adaptador.somenteLeitura(o))continue;let t=Ze(e,o);for(let r of Array.from(t?.querySelectorAll("img[data-cke-saved-src]")??[]))r.removeAttribute("data-cke-saved-src")}}var sa=new WeakSet;function qt(e,o,t){let r=o.body;if(!r||sa.has(r))return;sa.add(r);let n=()=>{ve(e,"hideLinkTips",o),ve(e,"hideReviewTips",o)};r.addEventListener("mousedown",a=>{let i=a.target,l=i?.href;typeof l=="string"&&l.includes("http")&&e.checkOpcao("editarlinks")?ve(e,"showLinkTips",i,o):i?.closest?.("span")?.classList.contains("reviewSeiPro")&&e.checkOpcao("revisaotexto")?ve(e,"showReviewTips",i,o):n(),bc(e),ve(e,"hideQuickTable")}),r.addEventListener("mouseup",()=>{ve(e,"applyCopyStyle"),Et(e,t),ve(e,"closeAlignText")}),r.addEventListener("blur",()=>{n(),ve(e,"hideQuickTable"),ve(e,"removeCopyStyle"),ve(e,"closeAlignText")})}var hc=["saveSnapshot","key","afterCommandExec","tableResize"],la=new WeakSet;function $t(e,o=!0){if(Array.from(e.doc.querySelectorAll(".cke_button.cke_button__save")).some(r=>r.classList.contains("cke_button_off"))){let r=e.win,n=r.habilitaSalvar;for(let a of e.adaptador.getAllInstances())if(e.adaptador.somenteLeitura(a)){let i=Ze(e,a)?.body;i&&typeof r.readOnlyColor=="string"&&(i.style.background=r.readOnlyColor)}else{if(typeof n!="function"||la.has(a))continue;la.add(a);for(let i of hc)e.adaptador.on(a,i,n)}ve(e,"redimensionar")}o&&e.win.setTimeout(()=>$t(e,!1),3e3)}var ua=90,vc=["initContextMenuPro","initFolhaEditorPro","getDialogPageImageBackground","initDialogUploadImgBase64","getDialogSigilo","getDialogReview","getDialogDitado","getDialogBatchImgQuality","initDialogImageEditorPro","reloadModalLink","checkLoadJqueryUI"],xc=1e3,yc=/reading 'add'|reading 'replace'|CKEDITOR\.on is not a function|CKEDITOR\.dom/;function qe(e,o,t){try{t()}catch(r){let n=r instanceof Error?r.message:String(r);if(e.adaptador.versao===5&&yc.test(n))return;console.warn(`[SEIPro] ${o} falhou:`,n)}}function kc(e){try{return new URL(String(e.win.location?.href??"")).searchParams.get("id_procedimento")||null}catch{return null}}function Ec(e){for(let o of vc)qe(e,o,()=>ve(e,o));qe(e,"insertFontIcon",()=>ve(e,"insertFontIcon","head")),e.adaptador.versao===4&&(qe(e,"insertFontIcon",()=>ca(e)),qe(e,"repairSaveButtonBug",()=>$t(e))),qe(e,"getDadosIframeProcessoPro",()=>{let o=kc(e),t=e.win.checkHostLimit;o&&typeof t=="function"&&!t()&&ve(e,"getDadosIframeProcessoPro",o,"editor")})}function jt(e,o){return e.adaptador.getBodyContainer(o)?.ownerDocument??null}function wc(e,o){if(e.adaptador.versao===5){qe(e,"loadPasteImgToBase64",()=>qn(e,e.adaptador.getInstance()));return}for(let t of o)e.adaptador.somenteLeitura(t)||qe(e,"loadPasteImgToBase64",()=>zn(e,t));qe(e,"loadResizeImg",()=>zt(e))}function Cc(e){for(let o of e.adaptador.getAllInstances()){if(e.adaptador.somenteLeitura(o))continue;let t=jt(e,o);t&&t!==e.doc&&qe(e,"initDropImages",()=>$o(e,t,o))}}function Ac(e){let o=Yn(e.doc);Zn(e,o),ta(e,o)}var pa=new WeakSet;function ma(e){zo(e);let o=e.adaptador.versao===4,t=o?e.adaptador.getAllInstances():[];e.adaptador.versao===5&&Gr(e.doc);for(let n of t){let a=jt(e,n);a&&a!==e.doc&&ct(e,a,n)}o&&qe(e,"getStylesOnEditor",()=>Ac(e)),bn(e,ua);for(let n of t)da(e,n);for(let n of t){if(e.adaptador.somenteLeitura(n))continue;let a=jt(e,n);a&&a!==e.doc&&qt(e,a,n)}if(wc(e,t),pa.has(e.doc))return;pa.add(e.doc),o&&e.checkOpcao("editarimagens")&&e.win.setTimeout(()=>Cc(e),xc);let r=()=>Ec(e);Ro(e,()=>kt(e),r,ua,_o,r)}function Bo(e){e.style.display="",e.ownerDocument.defaultView?.getComputedStyle?.(e)?.display==="none"&&(e.style.display="block")}function Ho(e){e.style.display="none"}var ga=e=>(e?.nodeType===1?e:e?.parentElement??null)?.closest("p")??null;function fa(e){let o=()=>e.adaptador.versao===5,t=(r,n)=>{let a=r.editing.view.domConverter.mapDomToView(n);return a?r.editing.mapper.toModelElement(a):null};return{selecionados(r){let n=()=>{let x=e.adaptador.getSelectionParagraph(r);return x?[x]:[]};if(o()){let x=r,p=[...x.model.document.selection.getSelectedBlocks()].map(v=>{let k=x.editing.mapper.toViewElement(v);return k?x.editing.view.domConverter.mapViewToDom(k):null}).filter(v=>!!v&&v.tagName==="P");return p.length?p:n()}let i=e.adaptador.getBodyContainer(r)?.ownerDocument?.getSelection?.();if(!i||i.rangeCount===0||!i.anchorNode)return n();let l=ga(i.anchorNode),s=ga(i.focusNode);if(!l&&!s||(l=l??s,s=s??l,!l||!s))return n();if(l===s)return[l];let d=l,c=s;l.compareDocumentPosition(s)&2&&(d=s,c=l);let m=[],y=d;for(let x=0;y&&x<5e3&&(y.tagName.toLowerCase()==="p"&&m.push(y),y!==c);x+=1)y=y.nextElementSibling;return m.length?m:[d]},classeDeEstilo(r,n){return o()?t(r,n)?.getAttribute("estilo")??"":n.getAttribute("class")??""},definirClasse(r,n,a){if(o()){let i=r,l=t(i,n);l&&i.model.change(s=>s.setAttribute("estilo",a,l)),e.win.SeiProGhs?.setEstilos(n,{"text-align":null},r);return}n.removeAttribute("style"),n.setAttribute("class",a)},definirTextAlign(r,n,a){if(o()){e.win.SeiProGhs?.setEstilos(n,{"text-align":a},r);return}n.removeAttribute("style"),n.style.textAlign=a}}}var Mc=[{left:"Texto_Alinhado_Esquerda",center:"Texto_Centralizado",right:"Texto_Alinhado_Direita",justify:"Texto_Justificado"},{left:"Tabela_Texto_Alinhado_Esquerda",center:"Tabela_Texto_Centralizado",right:"Tabela_Texto_Alinhado_Direita",justify:"Tabela_Texto_Justificado"},{left:"Texto_Alinhado_Esquerda_Maiusc",center:"Texto_Centralizado_Maiusculas",right:"Texto_Alinhado_Direita_Maiusc",justify:"Texto_Justificado_Maiusculas"}];function Sc(e,o){let t=Mc.find(r=>Object.values(r).includes(e));return t?t[o]:null}function Ic(e,o){let t=e?.closest(".cke_top")?.querySelector(".divAlignText");if(t)return t;for(let r=e?.parentElement??null;r;r=r.parentElement){let n=r.querySelector(".divAlignText");if(n)return n}return o.querySelector(".divAlignText")}var ba={id:"align",globais(e){let o=fa(e);return{setAlignText(t,r){let n=e.adaptador.getInstance(t);if(!n||e.adaptador.somenteLeitura(n))return;let a=o.selecionados(n);a.length&&e.adaptador.withEdit(n,()=>{for(let i of a){let l=Sc(o.classeDeEstilo(n,i),r);l?o.definirClasse(n,i,l):o.definirTextAlign(n,i,r)}})},openAlignText(t){if(!t)return;let r=Ic(t,e.doc);t.classList.contains("cke_button_on")?(t.classList.replace("cke_button_on","cke_button_off"),r&&Ho(r)):(t.classList.remove("cke_button_off"),t.classList.add("cke_button_on"),r&&Bo(r))},closeAlignText(){for(let t of e.doc.querySelectorAll(".getAlignButtom"))t.classList.remove("cke_button_on"),t.classList.add("cke_button_off");for(let t of e.doc.querySelectorAll(".divAlignText"))t.style.display="none"}}}};var Bt=["contenteditable","spellcheck","data-editor","data-processed","data-complete","data-hveid"],Ht=["data-cke-saved-","data-sfc-","data-copy-service"],Qt=["cke_","dark-mode-"],va=["contenteditable"],Tc=/<[^>]*\s(on[a-z]+\s*=|(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)\s*=\s*["']?[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html))/i,Dc=/^[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html)/i,Lc=/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,Ft=(e,o)=>!!e&&e.indexOf(o)!==-1;function Qo(e,o,t){let r=n=>{let a=(n&255).toString(16);return a.length===1?`0${a}`:a};return`#${r(e)}${r(o)}${r(t)}`}function xa(e,o=Qo){return e&&e.replace(/rgba?\(\s*(\d+)(?:\s*,\s*|\s+)(\d+)(?:\s*,\s*|\s+)(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/gi,(t,r,n,a,i,l)=>{let s=Number.parseInt(r,10),d=Number.parseInt(n,10),c=Number.parseInt(a,10),m=i?Number.parseFloat(i)/(l?100:1):1;if(Number.isNaN(m)||m>=1)return o(s,d,c);if(m<=0)return"transparent";let y=x=>Math.round(m*x+(1-m)*255);return o(y(s),y(d),y(c))})}function Ut(e,o){return/rgba?\(|cke_protected|data-cke-saved|data-sfc|data-copy-service|data-hveid|dark-mode-|\sspellcheck|\bcke_/i.test(e)||Tc.test(e)?!0:!Ft(o,"contenteditable")&&/\scontenteditable/i.test(e)}function ya(e,o){for(let t of Array.from(e.childNodes))t.nodeType===8?/cke_protected/.test(t.nodeValue??"")&&o.push(t):t.nodeType===1&&ya(t,o)}function ka(e,o,t=Qo){let r=[];ya(e,r);for(let a of r)a.parentNode?.removeChild(a);let n=e.querySelectorAll("*");for(let a=0;a<n.length;a++){let i=n[a];for(let s of Bt)Ft(o,s)||i.hasAttribute(s)&&i.removeAttribute(s);for(let s of Array.from(i.attributes)){let d=s.name;if(/^on/i.test(d)||Lc.test(d)&&Dc.test(s.value||"")){i.removeAttribute(d);continue}for(let c of Ht)if(d.indexOf(c)===0){i.removeAttribute(d);break}}if(i.classList?.length){for(let s of Array.from(i.classList))for(let d of Qt)if(s.indexOf(d)===0){i.classList.remove(s);break}i.classList.length||i.removeAttribute("class")}let l=i.getAttribute("style");l&&/rgba?\(/i.test(l)&&i.setAttribute("style",xa(l,t))}return e}function Pc(e,o,t,r=Qo){if(typeof e!="string"||e===""||!Ut(e,o))return e;let n=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return ka(n.body,o,r),n.body.innerHTML}var ko=e=>e,Nc='.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';function ha(e){let o=e.adaptador,t=e.win,r=()=>e.doc.defaultView?.DOMParser??globalThis.DOMParser,n=(p,v,k)=>typeof t.rgbToHex=="function"?t.rgbToHex(p,v,k):Qo(p,v,k),a=()=>va,i=(p,v)=>Pc(p,v,r(),n),l=p=>xa(p,n),s=(p,v)=>ka(p,v,n);function d(p){let v=p||o.getInstance();if(!v)return!1;let k=o.getData(v),E=i(k,a());return E===k?!1:(o.setData(v,E),typeof t.enableButtonSavePro=="function"&&t.enableButtonSavePro(),!0)}function c(p){let v=ko(p);if(!v._limpezaProEmAndamento){v._limpezaProEmAndamento=!0;try{o.transformBodyHtml(p,k=>i(k,a()))}catch{}setTimeout(()=>{v._limpezaProEmAndamento=!1},0)}}function m(p){let v=ko(p).dataProcessor;if(!v?.htmlFilter||typeof v.htmlFilter.addRules!="function")return!1;let k=a();return v.htmlFilter.addRules({elements:{$:E=>{let C=E.attributes;if(C){for(let w in C)if(!(!Object.hasOwn(C,w)||Ft(k,w))){if(Bt.indexOf(w)!==-1){delete C[w];continue}for(let S of Ht)if(S!=="data-cke-saved-"&&w.indexOf(S)===0){delete C[w];break}}if(typeof C.class=="string"){let w=C.class.split(/\s+/).filter(S=>{if(!S)return!1;for(let _ of Qt)if(S.indexOf(_)===0)return!1;return!0});w.length?C.class=w.join(" "):delete C.class}typeof C.style=="string"&&/rgba?\(/i.test(C.style)&&(C.style=l(C.style))}}}},{applyToAll:!0}),!0}function y(p){let v=ko(p).data;if(!v||typeof v.on!="function")return!1;let k=a();return v.on("get",(E,C)=>{C?.[0]?.seiProInterno||typeof E.return=="string"&&(E.return=i(E.return,k))},{priority:"low"}),!0}function x(p){let v=ko(p);v._limpezaProSalvarHook||(v._limpezaProSalvarHook=!0,e.doc.addEventListener("mousedown",k=>{let E=k.target,C=!1;try{C=!!E?.closest?.(Nc)}catch{C=!1}C&&c(p)}))}function f(p){if(!p)return;let v=ko(p);if(v._limpezaProRegistrada||(v._limpezaProRegistrada=!0,v.model&&y(p)))return;if(!v.model&&m(p)){o.on(p,"paste",E=>{let C=E;C?.data&&typeof C.data.dataValue=="string"&&(C.data.dataValue=i(C.data.dataValue,a()))});return}o.on(p,"paste",E=>{let C=E;if(C?.data&&typeof C.data.dataValue=="string"){C.data.dataValue=i(C.data.dataValue,a());return}setTimeout(()=>c(p),0)}),x(p);let k=!1;o.on(p,"change",()=>{v._limpezaProEmAndamento||k||(k=!0,setTimeout(()=>{k=!1;let E=o.getData(p);typeof E=="string"&&Ut(E,a())&&c(p)},400))})}return{limparHtmlPro:i,rgbParaHexPro:l,limparRaizPro:s,limparEditorPro:d,registrarLimpezaAutomaticaPro:f}}var Ea={id:"auto-cleanup",globais(e){let o=ha(e);return{ATRIBUTOS_LIXO_PRO:Bt,PREFIXOS_ATRIBUTO_LIXO_PRO:Ht,PREFIXOS_CLASSE_LIXO_PRO:Qt,ATRIBUTOS_PRESERVADOS_CK4_PRO:va,precisaLimparEditorPro:Ut,rgbParaHexPro:o.rgbParaHexPro,limparRaizEditorPro:o.limparRaizPro,limparHtmlEditorPro:o.limparHtmlPro,limparEditorPro:o.limparEditorPro,registrarLimpezaAutomaticaPro:o.registrarLimpezaAutomaticaPro}},iniciar(e){if(e.adaptador.versao===5)try{ha(e).registrarLimpezaAutomaticaPro(e.adaptador.getInstance())}catch{}}};var _c=new Set(["a","\xE0","algo","algu\xE9m","algum","alguma","algumas","alguns","ao","aos","aquela","aquelas","aquele","aqueles","aquilo","as","\xE0s","cada","certa","certas","certo","certos","com","comigo","como","conosco","consigo","contigo","convosco","cuja","cujas","cujo","cujos","da","das","de","dessa","dessas","desse","desses","desta","destas","do","dos","dum","duma","dumas","duns","e","\xE9","ela","elas","ele","eles","em","entre","essa","essas","esse","esses","esta","estas","este","estes","eu","isso","isto","la","las","lhe","lhes","lo","los","me","mesma","mesmas","mesmo","mesmos","meu","meus","mim","minha","minhas","muita","muitas","muito","muitos","na","nada","n\xE3o","nas","nenhum","nenhuma","nenhumas","nenhuns","ningu\xE9m","no","nos","n\xF3s","nossa","nossas","nosso","nossos","num","numa","numas","nuns","o","onde","os","ou","outra","outras","outrem","outro","outros","para","pela","pelas","pelo","por","pouca","poucas","pouco","poucos","quais","quaisquer","qual","qualquer","quando","quanta","quantas","quanto","quantos","que","quem","s\xE3o","se","seja","sem","seu","seus","si","sob","sobre","sua","suas","tanta","tantas","tanto","tantos","te","teu","teus","ti","toda","todas","todo","todos","tu","tua","tuas","tudo","um","uma","umas","uns","v\xE1ria","v\xE1rias","v\xE1rio","v\xE1rios","voc\xEA","voc\xEAs","vos","v\xF3s","vossa","vossas","vosso","vossos"," "," "," ","","0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"]),wa=new Map([["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1e3]]);function Rc(e){let o=0,t=e.split("");return t.forEach((r,n)=>{let a=wa.get(r),i=wa.get(t[n+1]);o+=a<i?-a:a}),o}function Je(e){return!e||typeof e!="string"||e.trim()===""?"":e.includes(" ")?e.split(" ").map((o,t)=>o===""?o:_c.has(o.toLowerCase())&&t!==0?o.toLowerCase():Rc(o)>0?o.toUpperCase():o[0].toUpperCase()+o.substring(1).toLowerCase()).join(" "):e[0].toUpperCase()+e.substring(1).toLowerCase()}function re(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Ca={id:"cap-letter",globais:e=>({convertFirstLetter(o){let t=e.adaptador.getInstance(o);if(!t)return;let r=e.adaptador.getSelectedText(t);if(!r||r.trim()===""){X(e.doc,"Selecione um texto para converter");return}e.adaptador.insertHtml(t,re(Je(r)))}})};function Aa(e){return e.nr_sei!==""?`${e.documento} (${e.nr_sei})`:e.documento}var Ma=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Sa={id:"citacao",globais(e){let o=e.adaptador,t=e.win,r=s=>X(e.doc,s),n=()=>t.dadosProcessoPro?.listDocumentos??[];function a(s,d=9e3){if(t.checkProcessoSigiloso?.()){r("N\xE3o dispon\xEDvel para processos sigilosos"),o.getInstance(s);return}if(!(d<=0)){if(t.dadosProcessoPro?.listDocumentos!==void 0){o.getInstance(s),i(s);return}setTimeout(()=>a(s,d-100),500)}}function i(s){if(t.checkProcessoSigiloso?.())return;let d=o.getInstance(s);if(!d)return;let c=n().filter(w=>w.documento!==""),m=g("input",{type:"search",id:"filtroCitacao",placeholder:"Filtrar por tipo ou n\xFAmero SEI\u2026",autocomplete:"off"}),y=g("div",{id:"listaCitacao",class:"spro-checklist",role:"group","aria-label":"Documentos do processo"}),x=c.map(w=>{let S=fe({value:w.id_protocolo,name:"citacaoDocumento"},Aa(w));return S.setAttribute("data-busca",Ma(Aa(w))),S});y.append(...x);let f=g("p",{class:"spro-dica",id:"resumoCitacao"}),p=()=>x.map(w=>w.querySelector("input")).filter(w=>typeof w.checked=="boolean"?w.checked:w.hasAttribute("checked")).map(w=>w.getAttribute("value")??""),v=()=>{let w=p().length;Ye(E,"filtroCitacao",`${w} ${w===1?"selecionado":"selecionados"}`);let S=Ma(m.value.trim()),_=0;for(let j of x)S===""||(j.getAttribute("data-busca")??"").includes(S)?(j.removeAttribute("hidden"),_+=1):j.setAttribute("hidden","");f.textContent=c.length===0?"O processo ainda n\xE3o tem documentos para referenciar.":_===0?"Nenhum documento corresponde ao filtro.":""};m.addEventListener("input",v),y.addEventListener("change",v);let k=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=p();if(!w.length){r("Selecione ao menos um documento.");return}w.forEach((S,_)=>{let j=l(S,d);j&&_<w.length-2&&o.insertText(d,", "),j&&_===w.length-2&&o.insertText(d," e ")}),C.fechar()}},"Inserir"),E=te(F("Documentos do processo",{para:"filtroCitacao",valor:"0 selecionados"},m),y,f,ce("Cada documento marcado entra no texto como refer\xEAncia, na ordem da lista, separados por v\xEDrgula e \u201Ce\u201D."),g("div",{class:"spro-dialogo-rodape"},k)),C=ee(e.doc,{titulo:"Inserir refer\xEAncia de documento do processo",largura:600,conteudo:E});v(),m.focus({preventScroll:!0})}function l(s,d){let c=d??o.getInstance();if(!c)return!1;let m=n().find(k=>k.id_protocolo===s);if(!m?.documento)return!1;let y=t.textoParaHtmlPro??re,x=m.nr_sei!==""?m.nr_sei:m.documento,f=t.getCitacaoDoc?.()??"SEI n\xBA ",p=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${y(m.id_protocolo)}" style="text-indent:0;">${y(x)}</a></span>`,v=m.nr_sei!==""||t.getConfigValue?.("citacaodoc")==="citacaodoc_4"?`${y(m.documento.trim())}&nbsp;(${f}${p})`:p;return t.htmlLinksProtocoloEditorPro&&(v=t.htmlLinksProtocoloEditorPro(v,c)),o.withEdit(c,()=>o.insertHtml(c,v)),!0}return{getCitacaoDocumento:a,getDialogCitacaoDocumento:i,insertCitacaoDocumento:l}}};var Gt="copyStylePro",Vt="cke_copyformatting_active",Ia=/^(?:#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}(?:\.\d+)?\s*(?:,\s*\d{1,3}(?:\.\d+)?\s*){2,3}\)|[a-z]{3,30})$/i,Oc="rgb(251, 251, 254)";function zc(e){let o=e.ownerDocument.defaultView?.getComputedStyle?.(e),t=Number.parseFloat(o?.fontSize??""),r=!!e.ownerDocument.documentElement.classList.contains("dark-mode"),n=!!e.closest("sub")||!!e.closest("sup");return{fontSize:Number.isNaN(t)||t===16&&n?!1:t,color:!o?.color||o.color==="rgb(0, 0, 0)"||o.color===Oc&&r?!1:o.color,backgroundColor:!o?.backgroundColor||o.backgroundColor==="rgba(0, 0, 0, 0)"?!1:o.backgroundColor,bold:!!e.closest("strong, b"),underline:!!e.closest("u"),italic:!!e.closest("em, i"),strike:!!e.closest("s, strike, del"),subscript:!!e.closest("sub"),superscript:!!e.closest("sup")}}var Ta={id:"copy-style",globais(e){let o=e.adaptador,t=()=>e.win.sessionStorage,r=()=>{try{return JSON.parse(t().getItem(Gt)??"null")}catch{return null}},n=c=>o.getSelectedHtml(c).trim()!==""||o.getSelectedText(c).trim()!=="",a=c=>!!o.getBodyContainer(c)?.classList.contains(Vt),i=c=>{for(let m of e.doc.querySelectorAll(".getCopyStyleButtom"))c==="desabilitar"?m.classList.add("cke_button_disabled"):c==="habilitar"?m.classList.remove("cke_button_disabled"):(m.classList.toggle("cke_button_on",c),m.classList.toggle("cke_button_off",!c))};function l(){let c=o.getInstance();c&&o.getBodyContainer(c)?.classList.remove(Vt),t().removeItem(Gt),i(!1)}function s(c){let m=c??o.getInstance();if(!m)return;if(a(m)){l();return}let y=o.getSelectionElement(m);y&&(t().setItem(Gt,JSON.stringify(zc(y))),o.getBodyContainer(m)?.classList.add(Vt),i(!0))}function d(){let c=o.getInstance();if(!c)return;let m=n(c),y=a(c);i(m||y?"habilitar":"desabilitar");let x=r();if(!(x&&m&&y))return;o.withEdit(c,()=>{o.execCommand(c,"removeFormat");for(let[v,k]of[[x.bold,"bold"],[x.underline,"underline"],[x.italic,"italic"],[x.strike,"strike"],[x.subscript,"subscript"],[x.superscript,"superscript"]])v===!0&&o.execCommand(c,k);let p=[];if(typeof x.backgroundColor=="string"&&Ia.test(x.backgroundColor)&&p.push(`background-color: ${x.backgroundColor}`),typeof x.fontSize=="number"&&Number.isFinite(x.fontSize)&&x.fontSize>0&&x.fontSize<400&&p.push(`font-size: ${x.fontSize}px`),typeof x.color=="string"&&Ia.test(x.color)&&p.push(`color: ${x.color}`),p.length){let v=o.getSelectedHtml(c);v!==""&&o.insertHtml(c,`<span style="${p.join("; ")}">${v}</span>`)}}),!!e.win.event?.altKey||l()}return{setCopyStyle(c){let m=o.getInstance(c);m&&s(m)},actionCopyStyle:s,getCopyStyle:r,applyCopyStyle:d,removeCopyStyle:l,menuCopyStyle(c){c&&o.addContextMenu(c,m=>o.versao===5?[]:m?.closest("p")&&n(c)?[{label:"Copiar formata\xE7\xE3o",action:()=>s(c)}]:[])}}}};var Da=[["processo","N\xFAmero do processo","com link"],["processo_texto","N\xFAmero do processo","sem link"],["autuacao","Data de autua\xE7\xE3o do processo","formato DD/MM/AAAA"],["tipo","Tipo do processo"],["especificacao","Especifica\xE7\xE3o do processo"],["assuntos","Classifica\xE7\xE3o por assuntos do processo","separados por v\xEDrgula"],["assuntos_lista","Classifica\xE7\xE3o por assuntos do processo","em formato de lista"],["interessados","Interessados do processo","separados por v\xEDrgula"],["interessados_lista","Interessados do processo","em formato de lista"],["observacoes","Observa\xE7\xF5es do processo","separadas por v\xEDrgula"],["observacoes_lista","Observa\xE7\xF5es do processo","em formato de lista"],["observacao","Observa\xE7\xE3o da unidade atual"],["acesso","N\xEDvel de acesso do processo"],["acesso_texto","N\xEDvel de acesso do processo","sem \xEDcone"],["documentos","Lista de todos os documentos do processo","separados por v\xEDrgula"],["totaldocumentos","N\xFAmero de documentos do processo"],["documentos_lista","Lista de todos os documentos do processo","em formato de lista"],["hoje","Data de hoje","formato [dia] de [m\xEAs] de [ano]"],["ano","Ano corrente","4 d\xEDgitos [YYYY]"],["qrcode","QR Code do link para acesso ao processo (SEI interno)"]],La=[["assunto1","Primeiro assunto do processo"],["assunto3","Terceiro assunto do processo"],["interessado1","Primeiro interessado do processo"],["interessado4","Quarto interessado do processo"],["observacao1","Primeira observa\xE7\xE3o do processo"],["observacao2","Segunda observa\xE7\xE3o do processo"],["documento1","Primeiro documento do processo"],["documento5","Quinto documento do processo"],["documento+1","Pr\xF3ximo documento do processo em rela\xE7\xE3o ao atual"],["documento+3","Terceiro documento do processo em rela\xE7\xE3o ao atual"],["documento-1","Primeiro documento do processo anterior ao atual"],["documento-6","Sexto documento do processo anterior ao atual"],["hoje+1","Amanh\xE3","formato [dia] de [m\xEAs] de [ano]"],["hoje-1","Ontem","formato [dia] de [m\xEAs] de [ano]"],["hoje+7","Data daqui a 7 dias","formato [dia] de [m\xEAs] de [ano]"],["hoje-5","Data de 5 dias atr\xE1s","formato [dia] de [m\xEAs] de [ano]"]],qc=new Set([...Da,...La].map(([e])=>e.replace(/[^a-zA-Z_]+/g,""))),$c={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0"};function jc(e){return e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,(o,t,r,n)=>t?String.fromCodePoint(Number.parseInt(t,16)):r?String.fromCodePoint(Number(r)):n&&$c[n.toLowerCase()]||o)}var Bc=/[\u0300-\u036f]/g,Hc=e=>e.normalize("NFD").replace(Bc,""),Pa={id:"dados-processo",globais(e){let o=e.adaptador,t=e.win,r=d=>X(e.doc,d),n=()=>String(t.siglaUnidadeAtual??""),a=()=>{let d=t.dadosProcessoPro?.propProcesso?.txaTagsObservacoes??[];return d.find(c=>c.unidade===n())??d.find(c=>c.unidade==="")};function i(d,c=9e3){if(t.checkProcessoSigiloso?.()){o.getInstance(d),r("N\xE3o dispon\xEDvel para processos sigilosos");return}if(c<=0)return;let m=t.dadosProcessoPro;if(m?.propProcesso!==void 0&&m.listDocumentos!==void 0&&(t.arrayDadosEditor?.().length??0)>0){l(d);return}setTimeout(()=>{if(t.dadosProcessoPro?.propProcesso===void 0){let y=t.getDadosProcessoSession?.();y&&(t.dadosProcessoPro=y)}i(d,c-100)},500)}function l(d){if(d===void 0||t.checkProcessoSigiloso?.())return;let c=o.getInstance(d);if(!c)return;try{t.setParamEditor?.(d)}catch{}let m=t.arrayDadosEditor?.()??[],y=g("select",{id:"listDados"},...m.map(([L,P])=>g("option",{value:String(P??"")},jc(String(L??""))||"Selecione um dado\u2026"))),x=F("Dado do processo",{para:"listDados",dica:"O valor escolhido entra no documento, no ponto do cursor."},y),p=o.findInBody(c,"p").map(L=>L.textContent??"").join(" "),v=t.getHashTagsPro?.(p).length??0,k=g("div",{id:"tabReplaceTag_result",class:"spro-nota"});k.append(g("label",{},`${v} ${v===1?"campo din\xE2mico detectado":"campos din\xE2micos detectados"} no documento.`));let E=g("button",{type:"button",class:"spro-botao",onclick:()=>t.replaceDadosEditor?.(E)},"Substituir campos din\xE2micos"),C=te(ce("Troca as #hashtags j\xE1 digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),g("div",{},E),k),w=g("input",{type:"text",id:"dinNome",placeholder:"ex.: gestor ou prazo_resposta",autocomplete:"off",spellcheck:"false"}),S=g("input",{type:"text",id:"dinValor",placeholder:"Texto que substitui o campo",autocomplete:"off"}),_=g("div",{id:"tabNewDynamicField_alert",class:"spro-nota",hidden:""}),j=g("div",{id:"tabNewDynamicField_result",class:"spro-lista-campos","data-vazio":"Nenhum campo personalizado nesta unidade ainda"}),q=L=>{_.replaceChildren(g("label",{},L)),_.removeAttribute("hidden")},z=(L,P)=>{let R=g("div",{class:"spro-linha-campo","data-tag":L,"data-valor":P});return R.append(g("b",{class:"spro-hash"},`#${L}`),g("span",{class:"spro-linha-valor"},P),g("div",{class:"spro-linha-acoes"},g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Editar","aria-label":`Editar #${L}`,onclick:()=>G(R)},he("lapis",15)),g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Remover","aria-label":`Remover #${L}`,onclick:()=>V(R)},he("lixeira",15)))),R};for(let L of a()?.tags??[])j.append(z(L.name,L.value));function $(){for(let Q of[...y.querySelectorAll("option")])(Q.textContent??"").trim().startsWith("Personalizado")&&Q.remove();let L=[...j.querySelectorAll(".spro-linha-campo")].map(Q=>({name:Q.getAttribute("data-tag")??"",value:Q.getAttribute("data-valor")??""})),P="";for(let{name:Q,value:Z}of L){let oe=t.textoParaHtmlPro?t.textoParaHtmlPro(Z):Z;y.append(g("option",{value:oe},`Personalizado (${n()}) #${Q}: ${Z}`)),P+=`#${Q}: ${Z}
`}let R=t.dadosProcessoPro?.propProcesso;for(let Q of R?.txaTagsObservacoes??[])Q.unidade===n()&&(Q.tags=L);let B=R?.txaObservacoes?.find(Q=>Q.unidade===n())?.observacao;t.updateDadosProcesso?.("txaObservacoes",B!=null?P+B:P)}function V(L){L.remove(),$(),q("Campo din\xE2mico exclu\xEDdo com sucesso.")}function G(L){w.value=L.getAttribute("data-tag")??"",S.value=L.getAttribute("data-valor")??"",S.focus()}function Y(){_.setAttribute("hidden","");let L=Z=>t.removeAcentos?t.removeAcentos(Z):Hc(Z),P=w.value.trim(),R=P===""?"":L(P.split(":")[0]?.replace("#","")??"").replace(/ /g,"").toLowerCase().trim(),B=S.value.trim();if(R===""||B===""){q("Informe o nome e o valor do campo.");return}if(qc.has(R)){q("Esse nome \xE9 reservado para uso interno (veja a aba Lista de campos). Escolha outro.");return}let Q=[...j.querySelectorAll(".spro-linha-campo")].find(Z=>Z.getAttribute("data-tag")===R);Q?Q.replaceWith(z(R,B)):j.prepend(z(R,B)),w.value="",S.value="",$(),q("Campo din\xE2mico salvo com sucesso.")}let A=g("button",{type:"button",id:"buttonNewDynamicField",class:"spro-botao",onclick:Y},"Salvar campo"),u=te(ce("Crie campos pr\xF3prios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observa\xE7\xF5es da unidade."),F("Nome do campo",{para:"dinNome",dica:"Sem acentos nem espa\xE7os."},At(w,"#")),F("Valor do campo",{para:"dinValor"},S),g("div",{},A),_,F("Campos salvos",{},j)),h=(L,P)=>F(L,{},g("div",{class:"spro-lista-campos spro-referencia"},...P.map(([R,B,Q])=>g("div",{class:"spro-linha-campo"},g("b",{class:"spro-hash"},`#${R}`),g("span",{class:"spro-linha-valor"},B,Q?g("em",{},` (${Q})`):null))))),b=te(h("Campos dispon\xEDveis",Da),h("Campos avan\xE7ados (posi\xE7\xE3o ou data relativa)",La)),M=null,T=Ae("dados",[["inserir","Inserir dados"],["substituir","Substituir campos"],["personalizados","Personalizados"],["lista","Lista de campos"]],{inserir:x,substituir:C,personalizados:u,lista:b},L=>{M&&(L==="inserir"?M.removeAttribute("hidden"):M.setAttribute("hidden",""))}),I=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let L=y.value;if(!L){r("Escolha o dado a inserir.");return}s(L,c),D.fechar()}},"Inserir");M=g("div",{class:"spro-dialogo-rodape"},I);let D=ee(e.doc,{titulo:"Dados do processo",largura:700,conteudo:g("div",{class:"spro-form"},T.barra,g("div",{},...T.paineis),M)});T.selecionar("inserir"),y.focus({preventScroll:!0})}function s(d,c){let m=c??o.getInstance();if(!m)return;let y=t.htmlLinksProtocoloEditorPro?t.htmlLinksProtocoloEditorPro(d,m):d;o.withEdit(m,()=>o.insertHtml(m,y))}return{getDadosEditor:i,getDialogDadosEditor:l,insertDadosEditor:s}}};var Qc=[["Afrikaans",["af-ZA"]],["Bahasa Indonesia",["id-ID"]],["Bahasa Melayu",["ms-MY"]],["Catal\xE0",["ca-ES"]],["\u010Ce\u0161tina",["cs-CZ"]],["Deutsch",["de-DE"]],["English",["en-AU","Australia"],["en-CA","Canada"],["en-IN","India"],["en-NZ","New Zealand"],["en-ZA","South Africa"],["en-GB","United Kingdom"],["en-US","United States"]],["Espa\xF1ol",["es-AR","Argentina"],["es-BO","Bolivia"],["es-CL","Chile"],["es-CO","Colombia"],["es-CR","Costa Rica"],["es-EC","Ecuador"],["es-SV","El Salvador"],["es-ES","Espa\xF1a"],["es-US","Estados Unidos"],["es-GT","Guatemala"],["es-HN","Honduras"],["es-MX","M\xE9xico"],["es-NI","Nicaragua"],["es-PA","Panam\xE1"],["es-PY","Paraguay"],["es-PE","Per\xFA"],["es-PR","Puerto Rico"],["es-DO","Rep\xFAblica Dominicana"],["es-UY","Uruguay"],["es-VE","Venezuela"]],["Euskara",["eu-ES"]],["Fran\xE7ais",["fr-FR"]],["Galego",["gl-ES"]],["Hrvatski",["hr_HR"]],["IsiZulu",["zu-ZA"]],["\xCDslenska",["is-IS"]],["Italiano",["it-IT","Italia"],["it-CH","Svizzera"]],["Magyar",["hu-HU"]],["Nederlands",["nl-NL"]],["Norsk bokm\xE5l",["nb-NO"]],["Polski",["pl-PL"]],["Portugu\xEAs",["pt-BR","Brasil"],["pt-PT","Portugal"]],["Rom\xE2n\u0103",["ro-RO"]],["Sloven\u010Dina",["sk-SK"]],["Suomi",["fi-FI"]],["Svenska",["sv-SE"]],["T\xFCrk\xE7e",["tr-TR"]],["\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",["bg-BG"]],["P\u0443\u0441\u0441\u043A\u0438\u0439",["ru-RU"]],["\u0421\u0440\u043F\u0441\u043A\u0438",["sr-RS"]],["\uD55C\uAD6D\uC5B4",["ko-KR"]],["\u4E2D\u6587",["cmn-Hans-CN","\u666E\u901A\u8BDD (\u4E2D\u56FD\u5927\u9646)"],["cmn-Hans-HK","\u666E\u901A\u8BDD (\u9999\u6E2F)"],["cmn-Hant-TW","\u4E2D\u6587 (\u53F0\u7063)"],["yue-Hant-HK","\u7CB5\u8A9E (\u9999\u6E2F)"]],["\u65E5\u672C\u8A9E",["ja-JP"]],["Lingua lat\u012Bna",["la"]]],Fc=[[" abre par\xEAnteses ","("],[" fecha par\xEAnteses ",")"],[" abre colchete ","["],[" fecha colchete ","]"],[" abre aspas ",'"'],[" fecha aspas ",'"'],[" espa\xE7o "," "],[" aspas ",'"'],[" travess\xE3o "," \u2013 "],[" tra\xE7o ","- "],[" ponto e v\xEDrgula ","; "],[" dois pontos ",": "],[" 2 pontos ",": "],[" ponto ",". "],[" v\xEDrgula ",", "]];function Na(e){for(let[r,n]of Fc)e.includes(r)&&(e=e.replace(r,n));let o=Array.from(e.trim())[0];return(o===","||o===";"||o===":"||o==="-"||o==="."?"":" ")+e.trim()}var Uc=["nova linha","ponto final","novo par\xE1grafo"],Wt=class{constructor(o,t,r,n,a){this._langs=o;this.amb=r;this.A=n;this.editor=a;this.iniciarServico(),t!==void 0&&this.setDialectByCulture(t)}_currentCulture={val:"pt-BR",langVal:19};_recognizing=!1;_recognition=null;_start_timestamp=0;isUnlockedService(){return"webkitSpeechRecognition"in this.amb.win||"SpeechRecognition"in this.amb.win}iniciarServico(){if(!this.isUnlockedService())return;let o=this.amb.win,t=o.webkitSpeechRecognition??o.SpeechRecognition;if(!t)return;let r=new t;r.continuous=!0,r.interimResults=!1,r.onstart=()=>this.onStart(),r.onerror=()=>this.onError(),r.onend=()=>this.onEnd(),r.onresult=n=>this.onResult(n),r.onspeechstart=()=>{},r.onspeechend=()=>this.updateIcons(),this._recognition=r}updateIcons(){let{doc:o,base:t}=this.amb,r=this._recognizing,n=r?`url('${t}icons/editor/webspeech-enable.gif')`:`url('${t}icons/editor/webspeech.png')`;for(let a of o.querySelectorAll(".cke_button__ditado_icon"))a.style.setProperty("background",n);for(let a of o.querySelectorAll(".getDitadoButton"))a.classList.add(r?"cke_button_on":"cke_button_off"),a.classList.remove(r?"cke_button_off":"cke_button_on")}onStart(){this._recognizing=!0,this.updateIcons()}onError(){this.updateIcons()}onEnd(){this._recognizing=!1,this.updateIcons()}ed(){return this.editor??=this.A.getInstance(),this.editor}onResult(o){let t=this.ed();if(typeof o.results>"u"){this._recognizing=!1,this._recognition&&(this._recognition.onend=null,this._recognition.stop()),this.updateIcons();return}if(t)for(let r=o.resultIndex;r<o.results.length;++r){let n=o.results[r];n?.isFinal&&this.inserirTranscricao(t,` ${n[0]?.transcript??""} `)}}escrever(o,t){this.A.insertText(o,t)}comando(o,t){if(this.A.somenteLeitura(o)){this.A.recusarEscrita();return}this.A.execCommand(o,t)}inserirTranscricao(o,t){let r=Uc.filter(a=>t.includes(` ${a} `));if(r.length){let a=r[r.length-1],i=t.trim().split(a).filter(l=>l);if(!i.length){this.comando(o,"enter");return}i.forEach((l,s)=>{if(l.trim()==="")return;let d=s<i.length-1?".":"";this.escrever(o,Na(l)+d),d!==""&&this.comando(o,"enter")});return}let n=t.trim().toLocaleLowerCase();n==="desfazer"?this.comando(o,"undo"):n==="refazer"?this.comando(o,"redo"):this.escrever(o,Na(t))}toogleSpeech(){if(!this._recognition){this.amb.avisarIndisponivel();return}if(this._recognizing)this._recognition.stop();else{this._recognition.lang=this._currentCulture.val;try{this._recognition.start()}catch{}this._start_timestamp=Date.now()}}setDialectByCulture(o){for(let t=0;t<this._langs.length;t++){let r=this._langs[t];for(let n=1;n<r.length;n++){let a=r[n][0];if(a.toLowerCase()===o.toLowerCase())return this._currentCulture={val:a,langVal:t},this._currentCulture}}return this._currentCulture}setDialectByLanguage(o){let t=this._langs[o]?.[1]?.[0];t&&this.setDialectByCulture(t)}getLanguages(){return this._langs.map((o,t)=>[o[0],t])}getCultures(o=this._currentCulture.langVal){let t=this._langs[o];return t?t.slice(1).map(r=>[r[0]]):[]}nomeDaCultura(o,t){return this._langs[o]?.slice(1).find(a=>a[0]===t)?.[1]??""}},_a={id:"ditado",globais(e){let o=e.adaptador,t=e.win,r={win:e.win,doc:e.doc,base:e.base,avisarIndisponivel(){let l="Seu navegador n\xE3o suporta reconhecimento de voz (webkitSpeechRecognition).";typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Ditado indispon\xEDvel","exclamation-triangle",l):X(e.doc,l)}};function n(l){if(!l)return null;let s=l;if(s.ckWebSpeech===void 0||s.ckWebSpeech===null){s.ckWebSpeech=new Wt(Qc,"pt-BR",r,o,l);try{o.addContextMenu(l,()=>o.versao===5?[]:e.checkOpcao("ditado")?[{label:"Ditado",action:()=>s.ckWebSpeech?.toogleSpeech()}]:[])}catch{}try{let d=o.getBodyContainer(l);d&&!d.__seiProDitadoKey&&(d.__seiProDitadoKey=!0,d.addEventListener("keydown",c=>{let m=c;m.ctrlKey&&m.shiftKey&&(m.code==="Space"||m.key===" "||m.keyCode===32)&&(m.preventDefault(),s.ckWebSpeech?.toogleSpeech())}))}catch{}}return s.ckWebSpeech??null}function a(l){let s=l._currentCulture,d=f=>{for(;f.firstChild;)f.removeChild(f.firstChild)},c=g("select",{id:"wslanguages"},...l.getLanguages().map(([f,p])=>g("option",{value:String(p),selected:p===s.langVal},f))),m=g("select",{id:"wscultures"}),y=(f,p)=>{d(m);for(let[v]of l.getCultures(f)){let k=l.nomeDaCultura(f,v);m.append(g("option",{value:v,selected:v===p},k?`${v} \u2013 ${k}`:v))}};y(s.langVal,s.val),c.addEventListener("change",()=>{let f=Number.parseInt(c.value,10);Number.isNaN(f)||y(f,l.getCultures(f)[0]?.[0]??"")});let x=ee(e.doc,{titulo:"Configura\xE7\xF5es do Ditado",largura:460,conteudo:te(se("duas",F("Idioma",{para:"wslanguages"},c),F("Cultura",{para:"wscultures"},m)),ce("Atalho: ",g("strong",{},"Ctrl + Shift + Espa\xE7o")," liga/desliga o ditado."),ce("Comandos de voz: \u201Cnova linha\u201D, \u201Cnovo par\xE1grafo\u201D e \u201Cponto final\u201D quebram a linha; \u201Cv\xEDrgula\u201D, \u201Cponto\u201D, \u201Cdois pontos\u201D, \u201Cponto e v\xEDrgula\u201D, \u201Cabre/fecha par\xEAnteses\u201D e \u201Cabre/fecha aspas\u201D inserem a pontua\xE7\xE3o; \u201Cdesfazer\u201D e \u201Crefazer\u201D voltam e refazem."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",id:"dialogDitadoOk",class:"spro-botao primario",onclick:()=>{let f=m.value;f&&l.setDialectByCulture(f),x.fechar()}},"OK")))})}function i(){}return{instanceDitadoPro(l){n(l||o.getInstance())},getBoxDitado(l){let s=[...e.doc.querySelectorAll(".getDitadoButton")],d=s.some(m=>m.classList.contains("cke_button_off"));for(let m of s)m.classList.add(d?"cke_button_on":"cke_button_off"),m.classList.remove(d?"cke_button_off":"cke_button_on");let c=o.getInstance(l);c&&n(c)?.toogleSpeech()},getBoxCtrDitado(l){if(typeof t.setParamEditor=="function")try{t.setParamEditor(l)}catch{}let s=o.getInstance(l);if(!s)return;let d=n(s);d&&a(d)},getDialogDitado(){e.checkOpcao("revisaotexto")&&void 0},initDitadoPro:i}}};var Yt="spro_editor_folha",Ra="seipro-folha-editor",Fo="data-spro-folha-editor";function Gc(e){return`html:root, html:root body, html:root body.cke_editable.cke_editable.cke_editable, html:root body[contenteditable] { background-color: ${e} !important; background-image: none !important; }
`}function Vc(e){let o=`html[${Fo}]`,t=`[${Fo}]`,r=e?"#141619":"#f3f4f7",n=e?"#2a2d33":"#e3e6ee",a=e?"#202123":"#ffffff",i="rgba(20, 25, 50, .13)",l=`14px 0 24px -14px ${i}, -14px 0 24px -14px ${i}`,s=`0 14px 24px -14px ${i}`,d=`${o} .cke_contents[data-spro-folha]`;return`${o} #divEditores, ${o} .cke_inner, ${o} .cke { background-color: ${r} !important; }
${o} #divEditores { padding-bottom: 28px; }
${d} { max-width: 828px; margin: 0 auto; padding: 0 56px; background-color: ${a} !important; border: 0 solid ${n}; border-width: 0 1px; box-shadow: ${l}; clip-path: inset(0 -30px); }
${d}[data-spro-folha~="primeira"] { margin-top: 24px; padding-top: 40px; border-top-width: 1px; border-radius: 12px 12px 0 0; }
${d}[data-spro-folha~="ultima"] { padding-bottom: 40px; border-bottom-width: 1px; border-radius: 0 0 12px 12px; box-shadow: ${l}, ${s}; clip-path: inset(0 -30px -30px); }
${d}[data-spro-folha~="primeira"][data-spro-folha~="ultima"] { border-radius: 12px; }
@media (max-width: 1000px) { ${d} { padding-left: 20px; padding-right: 20px; } }
${o} .infra-editor__editor-completo { background-color: ${r} !important; }
${o} .infra-editor__editable-inner-container { box-sizing: border-box; width: min(940px, calc(100% - 24px)); margin: 28px auto; padding: 0; background-color: ${a} !important; border: 1px solid ${n}; border-radius: 12px; box-shadow: 0 1px 2px rgba(20, 25, 50, .08), 0 8px 28px rgba(20, 25, 50, .12); }
${o} .infra-editor__editable-inner-container > .ck-content { box-sizing: border-box; width: 100%; max-width: none; margin: 0 !important; padding: 12px 56px !important; background-color: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
${o} .infra-editor__editable-inner-container > .ck-content:first-child { padding-top: 40px !important; }
${o} .infra-editor__editable-inner-container > .ck-content:last-child { padding-bottom: 40px !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editor-completo { background-color: #141619 !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editable-inner-container { background-color: #202123 !important; border-color: #2a2d33; }
`}function Oa(e,o){if(!e.head||(e.querySelector(`style[data-style="${Ra}"]`)?.remove(),!o))return;let t=e.createElement("style");t.setAttribute("data-style",Ra),t.textContent=o,e.head.append(t)}function za(e,o,t="#ffffff"){if(!e?.style)return;let r=e.getAttribute("data-spro-folha-bg");if(o)r===null&&e.setAttribute("data-spro-folha-bg",`${e.style.getPropertyValue("background-color")}|${e.style.getPropertyPriority("background-color")}`),e.style.setProperty("background-color",t,"important");else if(r!==null){let[n,a]=r.split("|");e.removeAttribute("data-spro-folha-bg"),e.style.removeProperty("background-color"),n&&e.style.setProperty("background-color",n,a||"")}}var qa={id:"folha-papel",globais(e){let o=e.doc,t=()=>!!e.win.localStorage?.getItem(Yt),r=()=>!!e.win.localStorage?.getItem("darkModePro")||o.documentElement.getAttribute("data-spro-tema")==="escuro",n=!1;function a(s){for(let d of o.querySelectorAll("iframe.cke_wysiwyg_frame")){let c=d.contentDocument;if(!c?.head)continue;let m=r()?"#202123":"#ffffff";Oa(c,s?Gc(m):null),za(c.documentElement,s,m),za(c.body,s,m)}}function i(s){let d=[...o.querySelectorAll(".cke_contents")];d.forEach((c,m)=>{if(!s){c.removeAttribute("data-spro-folha");return}let y=[m===0?"primeira":"",m===d.length-1?"ultima":""].filter(Boolean);c.setAttribute("data-spro-folha",y.join(" ")||"meio")})}function l(s){Oa(o,s?Vc(r()):null),a(s),i(s),s?o.documentElement.setAttribute(Fo,""):o.documentElement.removeAttribute(Fo);for(let d of o.querySelectorAll(".getPaperViewButtom"))d.classList.toggle("cke_button_on",s),d.classList.toggle("cke_button_off",!s),d.setAttribute("aria-pressed",s?"true":"false")}return{aplicarFolhaEditorPro:l,getPaperViewButtom(s){let d=!t();d?e.win.localStorage.setItem(Yt,"1"):e.win.localStorage.removeItem(Yt),l(d)},initFolhaEditorPro(){let s=e.win.CKEDITOR;if(typeof s?.on=="function"&&!n){n=!0;let d=c=>c.on("contentDom",()=>t()&&a(!0));for(let c of Object.values(s.instances??{}))d(c);s.on("instanceReady",c=>d(c.editor))}l(t())}}}};function Wc(e){if(!e)return 16;let o=Number.parseFloat(e.ownerDocument.defaultView?.getComputedStyle?.(e)?.fontSize??"");return Number.isNaN(o)?16:o}var $a={id:"font-size",globais:e=>({changeFontSize(o,t){let r=e.adaptador.getInstance(o);if(!r)return;let n=e.adaptador.getSelectedHtml(r);if(!n||n.trim()===""){X(e.doc,"Selecione um texto para alterar o tamanho da fonte");return}let a=Wc(e.adaptador.getSelectionElement(r)),i=t==="up"?a+2:a-2;i>7&&i<70&&e.adaptador.withEdit(r,()=>{e.adaptador.versao===4?e.adaptador.applyStyle(r,{element:"span",attributes:{style:`font-size: ${i}px`}}):e.adaptador.insertHtml(r,`<span style="font-size: ${i}px">${n}</span>`)})}})};var Uo=/^(p|span|a|div|section|font|strong|b|em|i|u|s|strike|sub|sup|br|hr|img|style|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|ul|ol|li|dl|dt|dd|blockquote|pre|code|h1|h2|h3|h4|h5|h6)$/,Yc=[{name:Uo,attributes:!0},{name:Uo,classes:!0},{name:Uo,styles:!0}],Eo=e=>e.split("").join("[\\t\\n\\r]*"),Kt=new RegExp(`^[\\s\\x00-\\x20]*(${Eo("javascript")}|${Eo("vbscript")}|${Eo("livescript")}|${Eo("data")}[\\t\\n\\r\\s]*:[\\t\\n\\r\\s]*${Eo("text/html")})`,"i"),Kc=[{name:/[\s\S]+/,attributes:[{key:/^on/i,value:!0}]},{name:/[\s\S]+/,attributes:[{key:/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,value:Kt}]}];function so(e,o){console.log("%c[SEIPro/GHS]","color:#3f51b5;font-weight:bold;",e,o===void 0?"":o)}function wo(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}var Zc=e=>!!(e?.model&&e.editing&&e.conversion),Jc=e=>wo(e,"EstiloEditing")?.estilos??{},ja=(e,o)=>Object.hasOwn(e,o);function Qa(e,o){let t=wo(e,"GeneralHtmlSupport");if(typeof t?.getGhsAttributeNameForElement=="function")try{return t.getGhsAttributeNameForElement(o)}catch{}return`html${o.charAt(0).toUpperCase()}${o.slice(1)}Attributes`}function Xc(e,o){let t=e?.getAttribute?.(o)?.classes;return t?Array.isArray(t)?[...t]:Object.keys(t):[]}function ed(e,o,t){if(!o?.is?.("element"))return;let r=t.mapper.toViewElement(o);if(!r)return;let n=Jc(e),a=o.getAttribute("estilo"),i=Xc(o,Qa(e,"p")),l=t.writer,s=[];try{s=Array.from(r.getClassNames())}catch{}for(let d of s)d!==a&&ja(n,d)&&l.removeClass(d,r);for(let d of i)ja(n,d)||l.addClass(d,r);a&&l.addClass(a,r)}function od(e){if(e.__seiProGhsConversor)return;e.__seiProGhsConversor=!0;let o=["attribute:estilo:paragraph",`attribute:${Qa(e,"p")}:paragraph`];e.conversion.for("downcast").add(t=>{for(let r of o)t.on(r,(n,a,i)=>{try{ed(e,a.item,i)}catch{}},{priority:"lowest"})})}function td(e){try{return Array.from(e.model.markers).some(o=>/coment/i.test(o.name))}catch{return!1}}function Fa(e){try{return e.model.document.selection.getFirstPosition()?.root?.rootName??null}catch{return null}}function rd(e,o){try{let t=o?e.ui.getEditableElement(o):null;return!!t&&!t.classList.contains("ck-read-only")&&!t.classList.contains("infra-editor__readonly")}catch{return!1}}function nd(e){try{return e.model.document.getRootNames().find(t=>{let r=e.ui.getEditableElement(t);return!!r&&(r.classList.contains("infra-editor__secao-principal")||r.getAttribute("aria-label")==="Corpo do Texto")})??null}catch{return null}}function ad(e,o){try{let t=rd(e,o)?o:nd(e);if(!t||Fa(e)===t)return;let r=e.model.document.getRoot(t);r&&e.model.change(n=>n.setSelection(n.createPositionAt(r,0)))}catch{}}function Ba(e,o){let t=wo(o,"Salvar"),r=t?!!t.isDirty:!1;try{e()}finally{if(t&&!r)try{t.resetDirty()}catch{}}}function id(e){try{return e.model.document.history.getOperations().some(o=>o.batch?.isUndoable)}catch{return!0}}function sd(e,o){let t=e.getFullData({seiProInterno:!0}),r=o.INFRA_EDITOR_CONFIG?.initialData;return!r||typeof r!="object"||id(e)?t:Object.fromEntries(Object.keys(t).map(n=>[n,typeof r[n]=="string"?r[n]:t[n]]))}function ld(e,o,t){try{let r=t??e.adaptador.getSelectionParagraph(o);if(!r)return null;if(typeof r.is=="function"&&r.is("element"))return r;let n=r.jquery?r.get(0):r;if(n?.nodeType!==1)return null;let a=o.editing.view.domConverter.mapDomToView(n);return a?o.editing.mapper.toModelElement(a):null}catch{return null}}function cd(e,o){try{return e.editing.mapper.toViewElement(o)?.name??null}catch{return null}}function Ha(e){let o=a=>a??e.adaptador.getInstance();function t(a){let i=o(a);if(!Zc(i))return!1;if(i.__seiProGhsLiberado)return!0;let l=wo(i,"DataFilter");if(!l)return so("DataFilter (GHS) ausente neste editor; nada a liberar"),!1;try{l.allowElement({name:Uo,attributes:!0,classes:!0,styles:!0});for(let s of Yc)l.allowAttributes(s);if(typeof l.disallowAttributes=="function")for(let s of Kc)l.disallowAttributes(s)}catch(s){return so("falha ao liberar o GHS",s),!1}return i.__seiProGhsLiberado=!0,od(i),!0}function r(a){let i=o(a);if(!t(i)||typeof i.getFullData!="function")return!1;let l=!0,s=Fa(i);return Ba(()=>{try{i.data.set(sd(i,e.win)),ad(i,s)}catch(d){so("falha ao reprocessar o conteudo",d),l=!1}},i),l}function n(a,i,l){let s=o(a);if(!t(s))return!1;let d=wo(s,"GeneralHtmlSupport"),c=ld(e,s,i),m=c?cd(s,c):null;if(!d||!c||!m)return!1;try{return l(d,m,c),!0}catch(y){return so("falha ao aplicar no model",y),!1}}return{liberar:t,aplicarRegras:r,semSujar:(a,i)=>Ba(a,o(i)),estaLiberado:a=>!!o(a)?.__seiProGhsLiberado,addClasse:(a,i,l)=>n(l,a,(s,d,c)=>s.addModelHtmlClass(d,i,c)),removeClasse:(a,i,l)=>n(l,a,(s,d,c)=>s.removeModelHtmlClass(d,i,c)),setEstilos:(a,i,l)=>n(l,a,(s,d,c)=>s.setModelHtmlStyles(d,i,c)),setAtributos:(a,i,l)=>n(l,a,(s,d,c)=>s.setModelHtmlAttributes(d,i,c))}}var Ua={id:"ghs-unlock",globais:e=>({SeiProGhs:Ha(e)}),iniciar(e){if(e.adaptador.versao!==5)return;let o=Ha(e),t=e.adaptador.getInstance();if(!(!t||!o.liberar(t))){if(e.win.SEIPRO_GHS_AUTO===!1||td(t)){so("regras liberadas (ativacao no pr\xF3ximo data.set)");return}o.aplicarRegras(t)&&so("classes, estilos e atributos liberados no editor")}}};function Ga(e,o=0,t=1.8){let r=e.map(([n,a])=>{let i=n==="circle"||n==="rect"||n==="path"&&/z/i.test(String(a.d??"")),l=o>0&&i&&!a.fill?` fill="#000" fill-opacity="${o}"`:"",s=Object.entries(a).map(([d,c])=>d==="fill"&&c==="currentColor"?'fill="#000"':d==="stroke"&&c==="none"?'stroke="none"':`${d}="${c}"`).join(" ");return`<${n} ${s}${l}/>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`}var Va=e=>`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`;var Xe=24,dd=20;function Wa(e){let o=e.prefixo?`${e.prefixo} `:"",t=l=>Va(Ga(l,e.preenchido??0,e.traco)),r=(Xe-dd)/-2,n=`width: ${Xe}px !important;
  height: ${Xe}px !important;
  margin: ${r}px !important;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: ${Xe}px ${Xe}px;
  mask-size: ${Xe}px ${Xe}px;`,a=`${o}.ck.ck-toolbar button.cke_buttonPro > i`,i=[`${a} {
  display: inline-block !important;
  ${n}
  font-size: 0 !important;
  line-height: 0;
  background-color: ${e.cor};
}`,`${a}::before {
  content: "" !important;
}`,`${o}.ck.ck-toolbar button.cke_buttonPro:is(.ck-on, .cke_button_on, [aria-pressed="true"]) > i {
  background-color: ${e.corLigado};
}`];for(let[l,s]of Object.entries(ud)){let d=t(s);i.push(`${o}.ck.ck-toolbar button.cke_buttonPro.${l} > i {
  -webkit-mask-image: ${d};
  mask-image: ${d};
}`)}if(e.nativos)for(let l of pd){let s=t(l.formas),d=l.seletor.split(",").map(c=>`${o}.ck.ck-toolbar ${c.trim()} > svg.ck-icon:not(.ck-dropdown__arrow)`);i.push(`${d.join(`,
`)} {
  ${n}
  background-color: currentColor;
  -webkit-mask-image: ${s};
  mask-image: ${s};
}`),i.push(`${d.map(c=>`${c} > *`).join(`,
`)} {
  display: none;
}`)}return i.join(`
`)}var ud={getCopyStyleButtom:[["rect",{x:"4",y:"4",width:"14",height:"5.5",rx:"1.5"}],["path",{d:"M18 6.8h1.5a1 1 0 0 1 1 1V11a1.5 1.5 0 0 1-1.5 1.5H11v3"}],["rect",{x:"9.5",y:"15.5",width:"3",height:"5",rx:"1"}]],getAlignButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignLeftButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignCenterButtom:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],getAlignRightButtom:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],getAlignJustifyButtom:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]],getCapLetterButtom:[["path",{d:"M3.5 16 7.2 6.5 10.9 16M4.7 13.2h5"}],["path",{d:"M3.5 19h7.4"}],["circle",{cx:"17",cy:"13.5",r:"2.8"}],["path",{d:"M19.8 10.7v5.6"}]],getFontSizeUpButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 14V6.5M14.5 9.5 17.5 6.5l3 3"}]],getFontSizeDownButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 6.5V14M14.5 11l3 3 3-3"}]],getQuickTableButtom:[["rect",{x:"3.5",y:"4.5",width:"12.5",height:"12.5",rx:"2"}],["path",{d:"M3.5 10.5h12.5M9.75 4.5v12.5"}],["path",{d:"M18.5 14.5v6M15.5 17.5h6"}]],getTablestylesButtom:[["path",{d:"M4 6.5A2 2 0 0 1 6 4.5h10a2 2 0 0 1 2 2V11H4z",fill:"#000","fill-opacity":"0.22"}],["path",{d:"M4 11v6.5a2 2 0 0 0 2 2h4.5M10.5 11v8.5M4 15h6.5"}],["path",{d:"m14.5 19.5 5.5-5.5-2-2-5.5 5.5-.5 2.5z"}]],getBatchImgQualityButtom:[["rect",{x:"3.5",y:"5",width:"13.5",height:"11",rx:"2"}],["circle",{cx:"7.5",cy:"9",r:"1",fill:"#000",stroke:"none"}],["path",{d:"m4.5 14.5 3.5-3.2 2.5 2.2 2-1.8 3.5 2.8"}],["path",{d:"M19.5 13v7M17 17.5l2.5 2.5 2.5-2.5"}]],getInsertCheckboxButtom:[["rect",{x:"4.5",y:"4.5",width:"15",height:"15",rx:"2.5"}],["path",{d:"m8.5 12.2 2.4 2.4 4.8-5.2"}]],pageImageBackgroundButtom:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14.5h10V20H7z"}]],getMinutaWatermarkButton:[["path",{d:"M12 3.2C12 3.2 5.8 10.1 5.8 14.5a6.2 6.2 0 0 0 12.4 0C18.2 10.1 12 3.2 12 3.2z"}],["path",{d:"M9.4 14.8a2.7 2.7 0 0 0 2.6 2.6"}]],getPlataformAIButtom:[["path",{d:"M12 3.5 13.8 9.2 19.5 11 13.8 12.8 12 18.5 10.2 12.8 4.5 11 10.2 9.2z"}],["path",{d:"M18.5 4.5v2.5M17.25 5.75h2.5"}]],importDocButtom:[["path",{d:"M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"}],["path",{d:"M14 4v5h5"}],["path",{d:"M12 16v-5m-2.5 2.5L12 11l2.5 2.5"}]],getLinkLegisButtom:[["path",{d:"M12 4v16M6 20h12M5 8h14"}],["path",{d:"m7 8-2.5 5.5a2.8 2.8 0 0 0 5 0zM17 8l-2.5 5.5a2.8 2.8 0 0 0 5 0z"}]],getCitacaoDocumentoButtom:[["path",{d:"M6 4h7.5L18 8.5V19a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5.5A1.5 1.5 0 0 1 6 4z"}],["path",{d:"M13.5 4v4.5H18"}],["path",{d:"M8 14.5h5.5M11.5 12l2.5 2.5-2.5 2.5"}]],getNotaRodapeButtom:[["path",{d:"M5 5.5h14M5 9.5h10M4 14h16"}],["path",{d:"M5.5 19.5v-3.5l-1 .8"}],["path",{d:"M9 18h10"}]],getRefInternaButtom:[["path",{d:"M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"}],["path",{d:"M9.5 9.5h5"}]],getSumarioButtom:[["circle",{cx:"5",cy:"6.5",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 6.5h11"}],["circle",{cx:"7.5",cy:"11.5",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 11.5h8.5"}],["circle",{cx:"7.5",cy:"16",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 16h8.5"}],["circle",{cx:"5",cy:"20",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 20h7"}]],getDadosProcessoButtom:[["path",{d:"M3.5 7.5A1.5 1.5 0 0 1 5 6h4.2l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z"}],["path",{d:"M7.5 12.5h9M7.5 15.8h6"}]],getTinyUrlButtom:[["path",{d:"M9.5 14.5 14.5 9.5"}],["path",{d:"M10.5 7.5 12.6 5.4a3.3 3.3 0 1 1 4.7 4.7L15.2 12.2"}],["path",{d:"m13.5 16.5-2.1 2.1a3.3 3.3 0 1 1-4.7-4.7l2.1-2.1"}]],getQrCodeButtom:[["rect",{x:"4.5",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"14",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"4.5",y:"14",width:"5.5",height:"5.5",rx:"1"}],["path",{d:"M14 14h2v2h-2zM18 14h1.5M14 18.5h5.5M18 16.5v2"}]],getPageBreakButtom:[["path",{d:"M6 8.5V4.5h12v4M6 15.5v4h12v-4"}],["path",{d:"M3.5 12h3.5M10.25 12h3.5M17 12h3.5"}]],getSessionBreakButtom:[["path",{d:"M6 7.5V4.5h12v3M6 16.5v3h12v-3"}],["path",{d:"M4 10.7h16M4 13.3h16"}]],getLatexButtom:[["path",{d:"M17.5 6H7l5.5 6L7 18h10.5"}]],getProcessoPublicoButton:[["circle",{cx:"12",cy:"12",r:"8"}],["path",{d:"M4.5 9.5h15M4.5 14.5h15M12 4a11 11 0 0 1 0 16M12 4a11 11 0 0 0 0 16"}]],getLinkSeiLoteButtom:[["path",{d:"m14.5 4.5 5 5-9.5 9.5H5v-5z"}],["path",{d:"m12 7 5 5"}],["path",{d:"M5 4.5v3M3.5 6h3"}]],getMarkSigiloButton:[["rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2"}],["path",{d:"M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"}],["circle",{cx:"12",cy:"15.2",r:"1",fill:"#000",stroke:"none"}]],getBoxSigiloButton:[["path",{d:"M12 3.5 5 6.5v5.5c0 4.5 3 7.5 7 8.8 4-1.3 7-4.3 7-8.8V6.5z"}],["path",{d:"m9.5 12.2 1.8 1.8 3.5-3.8"}]],getReviewButton:[["path",{d:"M11 4.5H6.5A1.5 1.5 0 0 0 5 6v12.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"}],["path",{d:"M17.5 4.5a2 2 0 0 1 2.8 2.8l-7.5 7.5-3.3.8.8-3.3z"}]],getCtrReviewButton:[["path",{d:"M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5 19.5z"}],["path",{d:"m9 10.5 2 2 4-4"}]],getDitadoButton:[["rect",{x:"9",y:"4",width:"6",height:"10",rx:"3"}],["path",{d:"M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6"}]],getCtrDitadoButton:[["path",{d:"M4.5 7.5h15M4.5 12h15M4.5 16.5h15"}],["circle",{cx:"9",cy:"7.5",r:"2",fill:"#000"}],["circle",{cx:"15",cy:"12",r:"2",fill:"#000"}],["circle",{cx:"10.5",cy:"16.5",r:"2",fill:"#000"}]],getLegisButtom:[["path",{d:"M5 6.5h14M9 6.5V19M15 6.5V17a2 2 0 0 0 2 2h1"}]],helpLegisButtom:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M9.8 9.2a2.4 2.4 0 0 1 4.4 1.2c0 1.4-2.2 1.8-2.2 3.1"}],["circle",{cx:"12",cy:"16.7",r:"0.9",fill:"#000",stroke:"none"}]],getNewStyleButton:[["path",{d:"M12 4a8 8 0 1 0 0 16h1.2a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.4A2.5 2.5 0 0 0 20 10.8 7.5 7.5 0 0 0 12 4z"}],["circle",{cx:"8.5",cy:"10",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"11.5",cy:"7.8",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"15",cy:"9.5",r:"1",fill:"#000",stroke:"none"}]],getPaperViewButtom:[["rect",{x:"4.5",y:"3.5",width:"12",height:"15",rx:"1.5"}],["path",{d:"M7.5 8h6M7.5 11h6M7.5 14h3.5"}],["path",{d:"M19.5 6.5v12a2 2 0 0 1-2 2h-10"}]]},pd=[{seletor:'button[data-cke-tooltip-text*="Cor da fonte" i], button[data-cke-tooltip-text*="Cor do texto" i], button[data-cke-tooltip-text*="Cor de fonte" i], button[aria-label*="Cor da fonte" i], button[aria-label*="Cor do texto" i], button[data-cke-tooltip-text*="Font Color" i]',formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2","stroke-width":"2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Cor de fundo" i], button[data-cke-tooltip-text*="Cor do fundo" i], button[data-cke-tooltip-text*="plano de fundo" i], button[data-cke-tooltip-text*="Realce" i], button[aria-label*="Cor de fundo" i], button[aria-label*="plano de fundo" i], button[data-cke-tooltip-text*="Font Background" i]',formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Salvar" i], button[aria-label*="Salvar" i]',formas:[["path",{d:"M5 5.5A1.5 1.5 0 0 1 6.5 4h9.4a1.5 1.5 0 0 1 1.06.44l1.6 1.6A1.5 1.5 0 0 1 19 7.1V18.5A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5z"}],["path",{d:"M8 4v4.5h6.5V4"}],["rect",{x:"8",y:"13.5",width:"8",height:"6.5",rx:"0.6"}]]}];var Ya="seipro-icones-editor";function md(){return Wa({cor:"var(--ck-color-text, #333)",corLigado:"var(--ck-color-button-on-color, var(--ck-color-text, #333))"})}var Ka={id:"icones-pro",globais(){return{}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.doc;if(!o.head||o.querySelector(`style[data-style="${Ya}"]`))return;let t=o.createElement("style");t.setAttribute("data-style",Ya),t.textContent=md(),o.head.append(t)}};var Za="\u{1F5A8}\uFE0F * CONFIGURA\xC7\xD5ES DE IMPRESS\xC3O",gd="Configura\xE7\xF5es de impress\xE3o (r\xF3tulo recuperado pelo SEI Pro)",Ja='style[data-style="seipro-imagebg-print"]',Xa="dialogPageImageBackground",ai=[["landscape","Paisagem"],["portrait","Retrato"]],ii=[["A5","A5"],["A4","A4"],["A3","A3"],["tabloid","Tabloid"],["letter","Letter"],["legal","Legal"]],si=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],li=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],ci=["Helvetica","Arial","Arial Black","Calibri","Verdana","Tahoma","Trebuchet MS","Impact","Gill Sans","Times New Roman","Georgia","Palatino","Baskerville","Andal\xE9 Mono","Courier","Lucida","Monaco","Bradley Hand","Brush Script MT","Luminari","Comic Sans MS"],di=[["top center","Topo Centralizada \u2238"],["top right","Top Direito \u25F3"],["top left","Top Esquerdo \u25F0"],["bottom center","Inferior Centralizado \u2A66"],["bottom right","Inferior Direito \u25F2"],["bottom left","Inferior Esquerdo \u25F1"],["center center","Meio Direito \u27E5"],["center left","Meio Esquerdo \u27E4"]],ui=[["cover","Capa (cover)"],["contain","Contida (contain)"]],pi=[["no-repeat","Sem repeti\xE7\xE3o"],["repeat-x","Repeti\xE7\xE3o horizontal"],["repeat-y","Repeti\xE7\xE3o vertical"],["repeat","Repeti\xE7\xE3o vertical e horizontal"],["round","Comprimida ou estivada"],["space","Repeti\xE7\xE3o em corte"]],mi=[["background","Imagem de fundo"],["page_cover","Imagem como capa de livro"]],we={primeirapg:!1,cabecalho:"",rodape:"",visivel:!0,reducao:!0,layout:"portrait",papel:"A4",margem:"0cm",padding:"3cm 2cm 3cm 2cm",escala:"100",fonte:"Calibri",posicao:"top center",disposicao:"contain",utilizacao:"background",repeticao:"no-repeat"},ei={A5:[148,210],A4:[210,297],A3:[297,420],tabloid:[279,432],letter:[215.9,279.4],legal:[216,356]},fd={"A4 landscape":"21cm","A4 portrait":"29.7cm","letter landscape":"21.59cm","letter portrait":"27.94cm","legal landscape":"21.6cm","legal portrait":"35.6cm","tabloid landscape":"27.9cm","tabloid portrait":"43.2cm","A5 landscape":"14.8cm","A5 portrait":"21cm","A3 landscape":"29.7cm","A3 portrait":"42cm"},bd=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut mi lacus. Nulla et metus finibus, pretium enim at, ultrices dui. Aliquam ut mauris convallis, eleifend orci quis, pulvinar augue. Aenean ultrices malesuada ante, non tempor sem placerat in. Nunc ultrices odio ut lorem gravida volutpat. Praesent sed arcu sollicitudin, molestie urna eget, consectetur nulla. Ut sed orci mollis, consequat tortor sed, congue leo.","Donec ac auctor libero, eu rutrum libero. Nunc sollicitudin felis tempor, convallis augue vitae, tincidunt elit. In quis volutpat erat. Phasellus feugiat purus porta libero vehicula sodales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Interdum et malesuada fames ac ante ipsum primis in faucibus.","Sed convallis ante leo, eu rhoncus nisi dignissim a. Nullam convallis magna sed magna consectetur, nec gravida velit suscipit. Donec sit amet mi ut massa dapibus imperdiet nec quis eros. Vestibulum fringilla mattis metus at lobortis."],We=e=>e.map(o=>o[0]),He=(e,o,t)=>typeof e=="string"&&o.includes(e)?e:t;function gi(e){let o=Number(String(e??"").trim());return Number.isFinite(o)&&o>0&&o<=1e3?String(o):we.escala}function Jt(e){let o=we,t=(n,a)=>typeof n=="boolean"?n:a,r=n=>typeof n=="string"?n:typeof n=="number"?String(n):"";return{primeirapg:t(e.primeirapg,o.primeirapg),cabecalho:r(e.cabecalho),rodape:r(e.rodape),visivel:t(e.visivel,o.visivel),reducao:t(e.reducao,o.reducao),layout:He(e.layout,We(ai),o.layout),papel:He(e.papel,We(ii),o.papel),margem:He(e.margem,We(si),o.margem),padding:He(e.padding,We(li),o.padding),escala:gi(e.escala),fonte:He(e.fonte,ci,o.fonte),posicao:He(e.posicao,We(di),o.posicao),disposicao:He(e.disposicao,We(ui),o.disposicao),utilizacao:He(e.utilizacao,We(mi),o.utilizacao),repeticao:He(e.repeticao,We(pi),o.repeticao)}}function oi(e,o){let[t,r]=ei[e]??ei.A4;return o==="landscape"?[r,t]:[t,r]}function ti(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").replace(/</g,"\\3c ")}function Zt(e){return/^(data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*[;,][^"'()<>\s\\]*|https?:\/\/[^"'()<>\s\\]+)$/i.test(e)}function hd(e,o){let t=o.cabecalho===""?"":`body:before { display: block; position: fixed; text-align: center; content: "${ti(o.cabecalho)}"; top: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,r=o.rodape===""?"":`body:after { display: block; position: fixed; text-align: center; content: "${ti(o.rodape)}"; bottom: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,n="";if(o.utilizacao==="page_cover"){let a=fd[`${o.papel} ${o.layout}`];a&&(n=`padding-top: ${a} !important;`)}return`.imgBgAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; } html.dark-mode .imgBgAncora, html.dark-mode .imgBgAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; } body.cke_editable .imgBgAncora:after { content: " [delete isto para remover]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; } @media print {   @page${o.primeirapg?":first":""} { size: ${o.papel} ${o.layout}; margin: ${o.margem}; }`+(o.visivel?"":" }")+`   body p, body p * { font-size: ${o.escala}% !important; font-family: ${o.fonte} !important; }   .imgBgAncora { display: none; }   body { padding: ${o.padding}; ${n} background-position: ${o.posicao}; background-size: ${o.disposicao}; background-repeat: ${o.repeticao}; background-image: url("${e}"); }   ${t}   ${r}`+(o.visivel?" }":"")}function vd(e){let o=[`Layout: ${e.layout==="portrait"?"Retrato":"Paisagem"}`,`Tamanho do Papel: ${e.papel}`,`Escala (%): ${e.escala}`,`Margens Externas: ${e.margem}`,`Margens Internas: ${e.padding}`,`Fonte: ${e.fonte}`,`Posi\xE7\xE3o da Imagem: ${e.posicao}`,`Disposi\xE7\xE3o da Imagem: ${e.disposicao}`,`Repeti\xE7\xE3o da Imagem: ${e.repeticao}`,`Utiliza\xE7\xE3o da Imagem: ${e.utilizacao==="page_cover"?"Imagem como capa de livro":"Imagem de fundo"}`];return e.cabecalho&&o.push(`Texto do Cabe\xE7alho: ${e.cabecalho}`),e.rodape&&o.push(`Texto do Rodap\xE9: ${e.rodape}`),o.push(`Vis\xEDvel apenas ao imprimir: ${e.visivel?"Sim":"N\xE3o"}`),o.push(`Aplicar apenas na primeira p\xE1gina: ${e.primeirapg?"Sim":"N\xE3o"}`),o.push(`Reduzir qualidade da imagem: ${e.reducao?"Sim":"N\xE3o"}`),o.join(`
`)}function ri(e){let o=r=>e.getAttribute(`data-${r}`)??void 0,t=r=>{let n=o(r);return n===void 0?void 0:n==="true"};return Jt({primeirapg:t("primeirapg"),cabecalho:o("cabecalho"),rodape:o("rodape"),visivel:t("visivel"),reducao:t("reducao"),layout:o("layout"),papel:o("papel"),margem:o("margem"),padding:o("padding"),escala:o("escala"),fonte:o("fonte"),posicao:o("posicao"),disposicao:o("disposicao"),utilizacao:o("utilizacao"),repeticao:o("repeticao")})}function ni(e){if(!e?.querySelector||e.querySelector(".imgBgAncora")||!e.querySelector("style"))return!1;let o=e.cloneNode(!0);for(let t of Array.from(o.querySelectorAll("style")))t.remove();return(o.textContent??"").replace(/[\s\u00a0]/g,"")===""}var Xt={id:"image-background",globais(e){let o=e.adaptador,t=e.win,r=A=>X(e.doc,A),n=null,a=A=>A??e.doc.querySelector(`#${Xa}`)??e.doc,i=(A,u)=>A.querySelector(`#${u}`),l=(A,u)=>i(A,u)?.value??"",s=(A,u,h)=>{let b=i(A,u);b&&(b.value=h)},d=(A,u)=>{let h=i(A,u);return!!h&&(typeof h.checked=="boolean"?h.checked:h.hasAttribute("checked"))},c=(A,u,h)=>{let b=i(A,u);b&&(b.checked=h,h?b.setAttribute("checked",""):b.removeAttribute("checked"))};function m(A,u,h){return g("select",{id:A,class:A},...u.map(([b,M])=>g("option",{value:b,selected:b===h},M)))}function y(){let[A,u]=oi(we.papel,we.layout),h=[];return bd.forEach((b,M)=>{M>0&&h.push(g("br")),h.push(b)}),g("div",{class:"spro-pagina-previa"},g("div",{class:"spro-previa papel"},g("div",{id:"boxBgPreview",style:`text-align:left;width:${A}px;height:${u}px;margin:18px auto;background:#fff;border:1px solid rgb(204,204,204);border-radius:5px;box-shadow:rgb(219,219,219) 0px 6px 5px -5px;overflow:hidden;font-size:100%;`},g("div",{id:"imgBgPreview",style:"padding:30px 20px;"},g("p",{style:"font-family:Calibri;color:rgb(119,119,119);font-size:100%;white-space:pre-line;"},...h)))))}function x(A){let u=i(A,"boxBgPreview"),h=i(A,"imgBgPreview");if(!u||!h)return;let[b,M]=oi(l(A,"tipoPapel"),l(A,"tipoLayout"));u.style.setProperty("width",`${b}px`),u.style.setProperty("height",`${M}px`);let T=u.querySelector("p");T&&(T.style.setProperty("font-size",`${gi(l(A,"tipoEscala"))}%`),T.style.setProperty("font-family",l(A,"tipoFonte")),T.style.setProperty("visibility",l(A,"tipoUtilizacao")==="page_cover"?"hidden":"visible")),h.style.setProperty("background-position",l(A,"tipoPosicao")),h.style.setProperty("background-size",l(A,"tipoDisposicao")),h.style.setProperty("background-repeat",l(A,"tipoRepeticao"));let I=D=>D==="3cm 2cm 3cm 2cm"?"30px 20px":D==="1cm 1cm 1cm 1cm"?"10px":"0";h.style.setProperty("padding",I(l(A,"tipoPadding"))),h.style.setProperty("margin",I(l(A,"tipoMargem")))}function f(A,u){let h=a(A),b=i(h,"imgBgPreview");w(h,u,!1,M=>{b&&Zt(M)&&b.style.setProperty("background-image",`url("${M}")`)})}function p(A,u){try{if(u){let b=u.querySelector("style");if(b||(b=u.closest("p")?.querySelector("style")??null),b)return b.textContent??""}let h=o.findInBody(A,Ja)[0];if(h)return h.textContent??""}catch{}return""}function v(A){return o.findInBody(A,".imgBgAncora")[0]}function k(A,u){let h=u??n??o.getInstance(),b=a(A),M=i(b,"imgBgPreview");if(!h)return M?.style.setProperty("background-image","none"),!1;let T=v(h),I=T?ri(T):null,D=p(h,T).match(/\((.*?)\)/),L=D?.[1]?D[1].replace(/('|")/g,""):"";return L&&Zt(L)?(M?.style.setProperty("background-image",`url("${L}")`),I&&(M?.style.setProperty("background-position",I.posicao),M?.style.setProperty("background-size",I.disposicao),M?.style.setProperty("background-repeat",I.repeticao)),L):(M?.style.setProperty("background-image","none"),!1)}function E(A,u){let h=u??n??o.getInstance(),b=a(A),M=h?v(h):void 0,T=M?ri(M):we,I=i(b,"fileInputImportImage");I&&(I.value=""),s(b,"tipoLayout",T.layout),s(b,"tipoPapel",T.papel),s(b,"tipoEscala",T.escala),s(b,"tipoMargem",T.margem),s(b,"tipoPadding",T.padding),s(b,"tipoFonte",T.fonte),s(b,"tipoPosicao",T.posicao),s(b,"tipoDisposicao",T.disposicao),s(b,"textoCabecalho",T.cabecalho),s(b,"textoRodape",T.rodape),c(b,"visibleOnPrint",T.visivel),c(b,"onlyFirst",T.primeirapg),c(b,"reduceQualityImg",T.reducao),s(b,"tipoRepeticao",T.repeticao),s(b,"tipoUtilizacao",T.utilizacao),x(b),h&&k(b,h),f(b,h)}function C(A){return Jt({primeirapg:d(A,"onlyFirst"),cabecalho:l(A,"textoCabecalho"),rodape:l(A,"textoRodape"),visivel:d(A,"visibleOnPrint"),reducao:d(A,"reduceQualityImg"),layout:l(A,"tipoLayout"),papel:l(A,"tipoPapel"),margem:l(A,"tipoMargem"),padding:l(A,"tipoPadding"),escala:l(A,"tipoEscala"),fonte:l(A,"tipoFonte"),posicao:l(A,"tipoPosicao"),disposicao:l(A,"tipoDisposicao"),utilizacao:l(A,"tipoUtilizacao"),repeticao:l(A,"tipoRepeticao")})}function w(A,u,h=!1,b){let M=u??n??o.getInstance(),T=a(A),I=M?k(T,M):!1,D=i(T,"fileInputImportImage")?.files?.[0],L=C(T);return D?D.type&&!/^image\//i.test(D.type)?(r("Escolha um arquivo de imagem."),!1):(S(D,L,b||void 0),!0):h&&I?(z(I,L,M),!0):!h&&I&&typeof b=="function"?(b(I,L),!0):!1}function S(A,u,h){let b=new t.FileReader;b.onload=()=>{let M=String(b.result??"");if(!/^data:image\//i.test(M)){r("Escolha um arquivo de imagem.");return}let T=Be(e.win);if(T>0&&u.reducao){let I=e.doc.createElement("img");I.className="img-base64",I.onload=()=>{try{(e.comprimirImagem??Ve)(I,I,T*.01)}catch{}let D=0,L=()=>{D+=1;let P=I.getAttribute("src")??M;P!==M||D>=50?h?.(P,u):setTimeout(L,60)};setTimeout(L,60)},I.src=M}else setTimeout(()=>h?.(M,u),10)},b.onerror=()=>r("N\xE3o foi poss\xEDvel ler a imagem."),b.readAsDataURL(A)}function _(A){let u=e.win.DOMParser??globalThis.DOMParser;return new u().parseFromString(`<!doctype html><html><body>${A}</body></html>`,"text/html")}function j(A,u,h){let b=A.createElement("p");b.setAttribute("class","Tabela_Texto_Alinhado_Esquerda");let M=A.createElement("span");M.setAttribute("class","imgBgAncora"),M.setAttribute("title",vd(h));let T=[["cabecalho",h.cabecalho],["rodape",h.rodape],["primeirapg",String(h.primeirapg)],["visivel",String(h.visivel)],["reducao",String(h.reducao)],["layout",h.layout],["papel",h.papel],["margem",h.margem],["padding",h.padding],["escala",h.escala],["fonte",h.fonte],["posicao",h.posicao],["disposicao",h.disposicao],["utilizacao",h.utilizacao],["repeticao",h.repeticao]];for(let[D,L]of T)M.setAttribute(`data-${D}`,L);M.append(A.createTextNode(Za));let I=A.createElement("style");return I.setAttribute("data-style","seipro-imagebg-print"),I.setAttribute("type","text/css"),I.append(A.createTextNode(hd(u,h))),b.append(M,I),b}function q(A){let u=v(A);if(!u)return;let h=[0,1,0,1];u.style.setProperty("transition","opacity .1s"),h.forEach((b,M)=>{setTimeout(()=>{u.style.setProperty("opacity",String(b)),M===h.length-1&&(u.style.removeProperty("opacity"),u.style.removeProperty("transition"))},M*100)});try{u.scrollIntoView?.()}catch{}}function z(A,u,h){let b=h??n??o.getInstance();if(!b)return;if(!Zt(A)){r("Imagem de fundo inv\xE1lida: use uma imagem do computador (PNG, JPG ou SVG).");return}if(o.somenteLeitura(b)){o.recusarEscrita();return}let M=Jt(u);o.focus(b),o.saveSnapshot(b),o.transformBodyHtml(b,T=>{let I=_(T),D=I.body,L=D.querySelector(".imgBgAncora");L&&(L.closest("p")??L).remove();for(let P of Array.from(D.querySelectorAll(Ja)))(P.closest("p")??P).remove();return D.prepend(j(I,A,M)),D.innerHTML}),o.saveSnapshot(b),t.enableButtonSavePro?.(),setTimeout(()=>q(b),0)}function $(A){return o.findInBody(A,"style").some(u=>ni(u.closest("p")))}function V(A){let u=A??o.getInstance();if(!u||!$(u))return!1;let h=()=>{o.transformBodyHtml(u,b=>{let M=_(b);for(let T of Array.from(M.body.querySelectorAll("p > style"))){let I=T.parentElement;if(!I||!ni(I))continue;let D=M.createElement("span");D.setAttribute("class","imgBgAncora"),D.setAttribute("title",gd),D.append(M.createTextNode(Za)),I.prepend(D)}return M.body.innerHTML})};return t.SeiProGhs?.semSujar?t.SeiProGhs.semSujar(h,u):h(),!0}function G(A){let u=A??n??o.getInstance();if(!u)return;n=u;let h=g("input",{type:"file",id:"fileInputImportImage",accept:"image/*"}),b=g("input",{type:"number",step:"10",id:"tipoEscala",class:"tipoEscala",value:we.escala}),M=g("input",{type:"text",id:"textoCabecalho",class:"textoCabecalho",value:""}),T=g("input",{type:"text",id:"textoRodape",class:"textoRodape",value:""}),I=ci.map(Q=>[Q,Q]),D=Oe("Restaurar padr\xF5es",()=>E(R,u),{id:"resetImgBgLink"}),L=g("button",{type:"button",id:"okImgBg",class:"spro-botao primario",onclick:()=>{if(o.somenteLeitura(u)){o.recusarEscrita();return}if(!w(R,u,!0,(Z,oe)=>z(Z,oe,u))){i(R,"fileInputImportImage")?.files?.[0]||r("Selecione uma imagem para usar como fundo da p\xE1gina.");return}B.fechar()}},"OK"),P=te(F("Importar imagem (PNG, JPG ou SVG)",{para:"fileInputImportImage"},h),se("tres",F("Layout",{para:"tipoLayout"},m("tipoLayout",ai,we.layout)),F("Tamanho do Papel",{para:"tipoPapel"},m("tipoPapel",ii,we.papel)),F("Escala (%)",{para:"tipoEscala"},ho(b,"%"))),se("tres",F("Margens Externas",{para:"tipoMargem"},m("tipoMargem",si,we.margem)),F("Margens Internas",{para:"tipoPadding"},m("tipoPadding",li,we.padding)),F("Fonte",{para:"tipoFonte"},m("tipoFonte",I,we.fonte))),se("tres",F("Posi\xE7\xE3o da Imagem",{para:"tipoPosicao"},m("tipoPosicao",di,we.posicao)),F("Disposi\xE7\xE3o da Imagem",{para:"tipoDisposicao"},m("tipoDisposicao",ui,we.disposicao)),F("Repeti\xE7\xE3o da Imagem",{para:"tipoRepeticao"},m("tipoRepeticao",pi,we.repeticao))),se("tres",F("Utiliza\xE7\xE3o da Imagem",{para:"tipoUtilizacao"},m("tipoUtilizacao",mi,we.utilizacao)),F("Texto do Cabe\xE7alho",{para:"textoCabecalho"},M),F("Texto do Rodap\xE9",{para:"textoRodape"},T)),g("div",{class:"spro-checklist"},fe({id:"visibleOnPrint",class:"visibleOnPrint",checked:!0},"Vis\xEDvel apenas ao imprimir"),fe({id:"onlyFirst",class:"onlyFirst"},"Aplicar apenas na primeira p\xE1gina"),fe({id:"reduceQualityImg",class:"reduceQualityImg",checked:!0},"Reduzir qualidade da imagem")),g("div",{class:"spro-dialogo-rodape"},D,L)),R=g("div",{id:Xa,class:"spro-lateral-imgbg"},P,y());for(let Q of Array.from(R.querySelectorAll("input, select")))Q.addEventListener("change",()=>{x(R),f(R,u)});b.addEventListener("input",()=>x(R));let B=ee(e.doc,{titulo:"Adicionar Imagem de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",largura:960,conteudo:R});E(R,u)}function Y(A){t.setParamEditor?.(A);let u=o.getInstance(A);if(!u){typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Aten\xE7\xE3o","exclamation-circle","Editor n\xE3o encontrado."):r("Editor n\xE3o encontrado.");return}n=u,G(u)}return{pageImageBackground:Y,getDialogPageImageBackground:()=>{},openDialogPageImageBackground:G,getImagemBgOnEditor:k,resetOptionsImgBg:E,getPreviewImagePageBackground:f,getImagePageBackground:w,loadImagePageBackground:S,templateImagePageBackground:z,normalizeImgBgAncora:V}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.win,t=Xt.globais(e),r=15,n=()=>{let a=e.adaptador.getInstance();if(a&&o.SeiProGhs?.estaLiberado?.(a)){t.normalizeImgBgAncora(a);return}r-=1,r>0&&setTimeout(n,200)};n()}};function fi(e){return{onclick:e,onkeydown:o=>{let t=o.key;t!=="Enter"&&t!==" "||(o.preventDefault(),e(o))}}}function ye(e){try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}}function er(e){let o=Number.parseInt(String(e??""),10);return Number.isNaN(o)?60:Math.min(100,Math.max(1,o))}var bi={id:"image-quality",globais(e){let o=e.adaptador,t=e.comprimirImagem??Ve;function r(n){let a=o.getInstance(n);if(!a)return;let i=vo({id:"batchImgQualityRange",min:1,max:100,step:1,value:er(Be(e.win)||void 0)});i.addEventListener("input",()=>Ye(s,"batchImgQualityRange",`${i.value}%`));let l=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let c=Number(i.value);o.withEdit(a,()=>{for(let m of o.findInBody(a,"img"))t(m,m,c*.01)}),d.fechar()}},"Aplicar"),s=te(F("Qualidade da imagem",{para:"batchImgQualityRange",valor:`${i.value}%`},i),ce("Qualidade menor deixa o arquivo mais leve, com mais perda de nitidez. Vale para todas as imagens do documento."),g("div",{class:"spro-dialogo-rodape"},l)),d=ee(e.doc,{titulo:"Reduzir qualidade das imagens",largura:460,conteudo:s})}return{openDialogBatchImgQuality:r,getDialogBatchImgQuality:()=>{}}}};var xd="Escolha um arquivo de imagem.",yd="Escolha uma imagem ou informe a URL.",kd="Informe uma URL de imagem v\xE1lida (http ou https).",Ed="N\xE3o foi poss\xEDvel converter a imagem da URL em base64 (o servidor da imagem n\xE3o permite a c\xF3pia). Baixe a imagem e envie o arquivo.",wd="Na imagem centralizada (em bloco) o SEI 5 guarda s\xF3 o tamanho e o texto alternativo. Para margens, borda, filtro e alinhamento, escolha antes \u201CTexto ao redor\u201D na barra da imagem.";function Cd(e){return e>1099511627776?`${Math.round(e/1099511627776*100)/100} Tb`:e>1073741824?`${Math.round(e/1073741824*100)/100} Gb`:e>1048576?`${Math.round(e/1048576*100)/100} Mb`:`${Math.round(e/1024*100)/100} Kb`}function Ad(e){let o=e.replace(/\s+/g,"");if(!/^[A-Za-z0-9+/]*={0,2}$/.test(o))return null;let t=o.endsWith("==")?2:o.endsWith("=")?1:0;return Math.floor(o.length*3/4)-t}function Md(e){let o=new Map;for(let t of(e.getAttribute("style")??"").split(";")){let r=t.indexOf(":");if(r<0)continue;let n=t.slice(0,r).trim().toLowerCase();n&&o.set(n,t.slice(r+1).trim())}return o}function hi(e,o,t){let r=`<img src="${re(e)}"`;for(let[n,a]of Object.entries(o)){if(a===""){n==="alt"&&(r+=' alt=""');continue}r+=` ${n}="${re(a)}"`}return t&&(r+=` style="${re(t)}"`),`${r}>`}var Go="data-cke-spro-comprimir",Sd=[{k:"width",attr:"width",css:"width:#;",minimo:1},{k:"height",attr:"height",css:"height:#;",minimo:1},{k:"maxwidth",attr:"maxwidth",css:"max-width:#;object-fit: contain;",minimo:1},{k:"maxheight",attr:"maxheight",css:"max-height:#;object-fit: contain;",minimo:1},{k:"vmargin",attr:"vspace",css:"margin-top:#;margin-bottom:#;",minimo:0},{k:"hmargin",attr:"hspace",css:"margin-left:#;margin-right:#;",minimo:0},{k:"align",attr:"align",css:""},{k:"filter",attr:"filter",css:""},{k:"border",attr:"border",css:"border:# solid black;",minimo:0}],vi={grayscale:"filter:grayscale(1);",blur:"filter:blur(3px);",shadow:"filter:drop-shadow(2px 4px 6px black);",invert:"filter:invert(1);",sepia:"filter:sepia(1);"},Id=[["none","N\xE3o definido"],["top","Superior"],["bottom","Inferior"],["left","Esquerda"],["right","Direita"]],Td=[["none","N\xE3o definido"],["grayscale","Escala de Cinza"],["blur","Borrado"],["shadow","Caixa Sombreada"],["invert","Cores Invertidas"],["sepia","Envelhecido"]],Dd=e=>e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1,xi={id:"image-base64",globais(e){let o=e.adaptador,t=u=>X(e.doc,u),r=()=>Be(e.win),n=()=>{let u=e.win.Image;return u?new u:e.doc.createElement("img")},a=u=>(e.imagemParaDataUri??(h=>qo(e.win,h)))(u),i=(u,h)=>u.querySelector(`#${h}`),l=(u,h)=>i(u,h)?.value??"",s=(u,h,b)=>{let M=i(u,h);M&&(M.value=b)},d=(u,h,b)=>{if(typeof b!="string"||b==="")return;let M=i(u,h);M&&(M.tagName==="SELECT"&&![...M.querySelectorAll("option")].some(T=>T.getAttribute("value")===b)||(M.value=b))},c=(u,h)=>{let b=u.querySelector("#b64_loading");b&&(b.textContent=h)};function m(u){let h=I=>l(u,I),b=I=>{let D=Number.parseInt(I,10);return Number.isNaN(D)?0:D},[M,T]=[h("b64_width"),h("b64_height")];return{w:b(M),h:b(T),uw:M.includes("%")?"%":"px",uh:T.includes("%")?"%":"px"}}function y(u,h,b){let M=m(u),T="px";b==="width"?(M.uw==="%"&&(T="%"),M.h=Math.round(M.w/h.imgScal)):(M.uh==="%"&&(T="%"),M.w=Math.round(M.h*h.imgScal)),s(u,"b64_width",T==="%"?`${M.w}%`:String(M.w)),s(u,"b64_height",T==="%"?`${M.h}%`:String(M.h))}function x(u,h){let b=l(u,h),M=Number.parseInt(b,10);s(u,h,`${Number.isNaN(M)?0:M}${b.includes("%")?"%":""}`)}function f(u,h,b){if(typeof b!="string"||!b){c(u,"");return}let M=u.querySelector("#b64_preview"),T=n();c(u,"Carregando..."),T.onload=()=>{c(u,"");let I=T.naturalWidth||T.width||0,D=T.naturalHeight||T.height||0,L=!l(u,"b64_width"),P=!l(u,"b64_height");L&&(s(u,"b64_width",String(I)),h.autoW=String(I)),P&&(s(u,"b64_height",String(D)),h.autoH=String(D)),L&&P&&I>0&&D>0&&(h.imgScal=I/D),T.classList.add("previewImage"),T.setAttribute("alt",""),T.getAttribute("data-width")||T.setAttribute("data-width",String(I)),T.getAttribute("data-height")||T.setAttribute("data-height",String(D)),M?.append(T)},T.onerror=()=>c(u,""),T.onabort=()=>c(u,""),T.src=b,/^data:/i.test(b)||a(b).then(I=>{T.setAttribute("src",I)},()=>{})}function p(u,h,b){if(!b?.length)return;c(u,"Carregando...");let M=e.win.FileReader,T=!1,I=!1;for(let D of Array.from(b)){if(D?.type&&!/image.*/.test(D.type)){I=!0;continue}if(!M)continue;T=!0;let L=new M;L.onload=()=>{c(u,""),f(u,h,String(L.result??""))},L.onerror=()=>c(u,""),L.onabort=()=>c(u,"");try{L.readAsDataURL(D)}catch{c(u,"")}}T||(c(u,""),I&&t(xd))}function v(u){let h=o.getSelectionElement(u);return h?.tagName&&h.tagName.toLowerCase()==="img"?h:h?.querySelector?.("img")??null}function k(u,h,b){let M=b.getAttribute("src"),T=b;if(typeof M=="string"&&M.startsWith("data:")){let P=Ad(M.slice(M.indexOf(",")+1)),R=u.querySelector("#b64_imglength");P!==null&&R&&(R.textContent=`Tamanho da imagem: ${Cd(P)}`)}let I=b.getAttribute("width"),D=b.getAttribute("height");if((I===null||D===null)&&T.naturalWidth&&(I=String(T.width||T.naturalWidth),D=String(T.height||T.naturalHeight||"")),I!==null&&D!==null){s(u,"b64_width",I),s(u,"b64_height",D);let P=Number.parseInt(I,10),R=Number.parseInt(D,10);h.imgScal=!Number.isNaN(P)&&!Number.isNaN(R)&&R>0&&P>0?P/R:1}typeof M=="string"&&(M.startsWith("data:")?f(u,h,M):(s(u,"b64_url",M),h.ultimaUrl=M)),d(u,"b64_alt",b.getAttribute("alt")),d(u,"b64_hmargin",b.getAttribute("hspace")),d(u,"b64_vmargin",b.getAttribute("vspace")),d(u,"b64_border",b.getAttribute("border")),d(u,"b64_maxwidth",b.getAttribute("maxwidth")),d(u,"b64_maxheight",b.getAttribute("maxheight")),d(u,"b64_filter",b.getAttribute("filter"));let L=b.getAttribute("quality");if(typeof L=="string"&&L!==""){let P=Math.round(Number.parseFloat(L)*100);Number.isNaN(P)||s(u,"b64_quality",String(P))}switch(b.getAttribute("align")){case"top":case"text-top":s(u,"b64_align","top");break;case"baseline":case"bottom":case"text-bottom":s(u,"b64_align","bottom");break;case"left":s(u,"b64_align","left");break;case"right":s(u,"b64_align","right");break}}function E(u,h){let M=h.closest?.(".ck-widget")?.parentElement;if(M?.tagName!=="SPAN"||!M.getAttribute("style"))return;let T=Md(M),I=oe=>{let le=Number.parseInt(oe??"",10);return Number.isNaN(le)?"":String(le)},D=T.get("border"),[L,P]=D?D.split(/\s+/):[T.get("border-top-width"),T.get("border-top-style")];P&&P!=="none"&&d(u,"b64_border",I(L)),d(u,"b64_hmargin",I(T.get("margin-left"))),d(u,"b64_vmargin",I(T.get("margin-top"))),d(u,"b64_maxwidth",I(T.get("max-width"))),d(u,"b64_maxheight",I(T.get("max-height")));let R=T.get("filter")??"",B=/invert/.test(R)?"invert":/grayscale/.test(R)?"grayscale":/blur/.test(R)?"blur":/drop-shadow/.test(R)?"shadow":/sepia/.test(R)?"sepia":"";d(u,"b64_filter",B);let Q=T.get("float"),Z=T.get("vertical-align");d(u,"b64_align",Q==="left"||Q==="right"?Q:Z==="top"||Z==="bottom"?Z:"")}function C(u,h,b,M){let T=b.getAttribute("src");if(typeof T!="string"||T==="")return null;let I=b.getAttribute("data-width"),D=b.getAttribute("data-height"),L={src:T,attrs:{alt:l(u,"b64_alt").trim()},css:[]},P=!1,R=!1;for(let{k:oe,attr:le,css:J,minimo:me}of Sd){let ae=l(u,`b64_${oe}`),ue=ae,N=ae,O=ae,H=J;if(oe==="align"?ae==="top"||ae==="bottom"?H="vertical-align:#;":ae==="left"||ae==="right"?H="float:#;":ue=null:oe==="filter"&&(vi[ae]?H=vi[ae]:ue=null),me!==void 0){let W=Number.parseInt(ae,10);Number.isNaN(W)||W<me?ue=null:ae.includes("%")?(N=`${W}%`,O=`${W}%`):(N=String(W),O=`${W}px`)}ue!==null&&(oe==="width"&&I&&!M&&ae===h.autoW?L.attrs.width=I:oe==="height"&&D&&!M&&ae===h.autoH?L.attrs.height=D:(L.attrs[le]=N,L.css.push(H.replace(/#/g,O)),oe==="maxwidth"&&(P=!0),oe==="maxheight"&&(R=!0)))}P&&delete L.attrs.height,R&&delete L.attrs.width;let B=r(),Q=l(u,"b64_quality").trim(),Z=Q!==""?Number.parseInt(Q,10)*.01:B*.01;return Number.isNaN(Z)&&(Z=B*.01),Z=Math.round(Math.min(1,Math.max(0,Z))*100)/100,B>0&&(L.attrs.quality=String(Z)),L}function w(u,h){let b=u.attrs.width,M=b?`width:${/%$/.test(b)?b:`${Number.parseInt(b,10)}px`};`:"",T=hi(u.src,{alt:u.attrs.alt??""},M),I=u.css.filter(D=>!/^(width|height):/.test(D)&&!/^(border|margin)[^:]*:0(px|%)?[ ;]/.test(D)).map(D=>D.replace(/object-fit:\s*contain;?/g,"")).filter(D=>D);return!h||!I.length?{html:T,estilos:I}:(I.some(D=>/^(margin|border)/.test(D))&&I.unshift("display:inline-block;"),{html:`<span style="${re(I.join(""))}">${T}</span>`,estilos:I})}function S(u,h){return new Promise(b=>{if(!/^data:image\/(png|jpe?g|webp|bmp)/i.test(u)||!(h>0&&h<1))return b(u);let M=n();M.onload=()=>{try{let T=e.doc.createElement("canvas");T.width=M.naturalWidth,T.height=M.naturalHeight;let I=T.getContext("2d");if(!I)return b(u);I.fillStyle="#fff",I.fillRect(0,0,T.width,T.height),I.drawImage(M,0,0);let D=T.toDataURL("image/jpeg",h);b(D.length<u.length?D:u)}catch{b(u)}},M.onerror=()=>b(u),M.onabort=()=>b(u),M.src=u})}function _(u,h){try{let b=h.closest?.(".ck-widget"),M=b?u.editing.view.domConverter.mapDomToView(b):null;return M?u.editing.mapper.toModelElement(M):null}catch{return null}}function j(u,h,b){try{let M=_(u,h);if(!M||!/^image/.test(M.name))return!1;let T=M.name==="imageBlock"?"$root":"$block",I=u.data.toModel(u.data.processor.toView(b),T),D=null,L=R=>{if(!(D||!R.is?.("element"))){if(/^image/.test(R.name)){D=R;return}for(let B of R.getChildren())L(B)}};for(let R of I.getChildren())L(R);let P=D;return P?(u.model.change(R=>{if(P.name!==M.name){u.model.insertContent(I,u.model.createRangeOn(M));return}let B=new Set;for(let[Q]of P.getAttributes())B.add(Q);for(let Q of Array.from(M.getAttributeKeys()))B.has(Q)||R.removeAttribute(Q,M);for(let[Q,Z]of P.getAttributes())R.setAttribute(Q,Z,M)}),!0):!1}catch(M){return console.warn("[SEIPro] Formatar imagem (SEI 5):",M instanceof Error?M.message:M),!1}}async function q(u,h,b){let M=u,I=(b?_(M,b):null)?.name==="imageBlock",L=!b||b.getAttribute("src")!==h.src?Number.parseFloat(h.attrs.quality??""):Number.NaN;h.src=await S(h.src,L);let P=w(h,!I);if(b&&j(M,b,P.html)){I&&P.estilos.length&&t(wd);return}o.withEdit(u,()=>o.insertHtml(u,P.html))}function z(u,h,b){let M=!b||b.getAttribute("src")!==h.src,T=r(),I=M&&T>0;o.withEdit(u,()=>{if(b&&typeof b.setAttribute=="function"){b.setAttribute("src",h.src);for(let[D,L]of Object.entries(h.attrs))L!==""&&b.setAttribute(D,L);h.css.length&&b.setAttribute("style",h.css.join("")),I&&b.setAttribute(Go,"1")}else{let D=I?{...h.attrs,[Go]:"1"}:h.attrs;o.insertElement(u,hi(h.src,D,h.css.join("")))}}),I&&setTimeout(()=>{try{for(let D of o.findInBody(u,"img")){if(!D.getAttribute(Go))continue;D.removeAttribute(Go);let L=D.getAttribute("quality");(e.comprimirImagem??Ve)(D,D,L?Number.parseFloat(L):T*.01)}}catch{}},0)}async function $(u,h,b){o.versao===5&&"model"in u?await q(u,h,b):z(u,h,b)}async function V(u,h,b,M){if(o.somenteLeitura(b))return o.recusarEscrita(),!1;let T=[...u.querySelectorAll("#b64_preview img.previewImage")];if(!T.length){let D=l(u,"b64_url").trim();if(!D)return t(yd),!1;if(!ye(D)&&!/^data:image\//i.test(D))return t(kd),!1;let L=e.doc.createElement("img");L.setAttribute("src",D);let P=C(u,h,L,M);return P&&await $(b,P,M),!0}let I=!1;for(let D of T){if(ye(D.getAttribute("src")??""))continue;let L=C(u,h,D,M);L&&(await $(b,L,M),I=!0)}return I?!0:(t(Ed),!1)}let G=(u,h={})=>g("input",{type:"text",id:u,autocomplete:"off",...h}),Y=(u,h)=>g("select",{id:u},...h.map(([b,M])=>g("option",{value:b},M)));function A(u,h){let M=u!==null&&typeof u=="object"&&("model"in u||"insertElement"in u||"getSelection"in u)?u:o.getInstance(u??null);if(!M)return;let T=typeof e.win.FileReader<"u",D=(h&&h.nodeType===1?h:null)??v(M),L={imgScal:1,lock:!0,autoW:"",autoH:"",ultimaUrl:""},P=G("b64_url",{spellcheck:"false",placeholder:"https://\u2026"}),R=T?fe({id:"b64_urlcheckbox"},"URL da Imagem:"):null,B=[],Q=null,Z=null;if(T){Z=g("input",{type:"file",id:"b64_file",accept:"image/*",multiple:!0,style:"display:none;"});let U=Z;Q=g("div",{id:"b64_dropzone",class:"spro-zona dropFilePro",role:"button",tabindex:"0",...fi(K=>{K.target?.getAttribute?.("id")!=="b64_file"&&typeof U.click=="function"&&U.click()})},g("span",{},"Arraste arquivos para c\xE1 ou clique para selecionar"),Z),B.push(F(null,{},fe({id:"b64_filecheckbox",checked:"checked"},"Navegar neste computador:"),Q)),B.push(F(null,{para:"b64_url"},R,P))}else B.push(F("URL da Imagem:",{para:"b64_url"},P));let oe=te(...B,g("div",{id:"b64_loading",class:"spro-dica",role:"status","aria-live":"polite"}),g("div",{id:"b64_preview",class:"spro-previa lista dropFilePro","data-vazio":"Nenhuma imagem selecionada"}));oe.id="b64TabSource";let le=G("b64_width"),J=G("b64_height"),me=g("input",{type:"number",id:"b64_quality",min:"1",max:"100",value:String(er(r()||void 0))}),ae=te(F("Texto Alternativo",{para:"b64_alt",largo:!0},G("b64_alt")),se("tres",F("Largura",{para:"b64_width"},le),F("Altura",{para:"b64_height"},J),F(null,{},fe({id:"b64_lock",checked:"checked"},"Travar Propor\xE7\xF5es"))),se("tres",F("Margem Vertical",{para:"b64_vmargin"},G("b64_vmargin",{value:"0"})),F("Margem Horizontal",{para:"b64_hmargin"},G("b64_hmargin",{value:"0"})),F("Borda",{para:"b64_border"},G("b64_border",{value:"0"}))),se("tres",F("Largura M\xE1xima",{para:"b64_maxwidth"},G("b64_maxwidth",{value:"0"})),F("Altura M\xE1xima",{para:"b64_maxheight"},G("b64_maxheight",{value:"0"})),F("Alinhamento",{para:"b64_align"},Y("b64_align",Id))),se("tres",F("Qualidade da Imagem (1 = baixa / 100 = alta)",{para:"b64_quality"},me),F("Filtro",{para:"b64_filter"},Y("b64_filter",Td)),F(null,{},g("div",{id:"b64_imglength",class:"spro-dica"}))));ae.id="b64TabProps";let ue=Ae("b64",[["source","Imagem"],["props","Propriedades"]],{source:oe,props:ae}),N=g("button",{type:"button",class:"spro-botao primario"},D?"Aplicar":"Inserir"),O=g("div",{id:"dialogUploadImgBase64Pro",class:"spro-form seipro-b64-dialog"},g("div",{id:"b64Tabs"},ue.barra,g("div",{},...ue.paineis)),g("div",{class:"spro-dialogo-rodape"},N));Q&&Z&&(Q.addEventListener("dragover",U=>{U.preventDefault(),U.stopPropagation()}),Q.addEventListener("drop",U=>{U.preventDefault(),U.stopPropagation(),p(O,L,U.dataTransfer?.files)}),Z.addEventListener("change",()=>p(O,L,Z?.files)));let H=()=>{let U=P.value.trim();if(R){let K=R.querySelector("input");K&&(typeof K.checked=="boolean"?K.checked=!!U:U?K.setAttribute("checked","checked"):K.removeAttribute("checked"))}!U||U===L.ultimaUrl||(L.ultimaUrl=U,f(O,L,U))};P.addEventListener("change",H),P.addEventListener("blur",H),i(O,"b64_lock")?.addEventListener("change",()=>{L.lock=Dd(i(O,"b64_lock")),L.lock&&y(O,L,"width")});for(let U of["input","keyup"]){le.addEventListener(U,()=>L.lock&&y(O,L,"width")),J.addEventListener(U,()=>L.lock&&y(O,L,"height"));for(let K of["b64_vmargin","b64_hmargin","b64_border","b64_maxwidth","b64_maxheight"])i(O,K)?.addEventListener(U,()=>x(O,K))}D&&(k(O,L,D),o.versao===5&&E(O,D)),N.addEventListener("click",()=>{N.hasAttribute("disabled")||(N.setAttribute("disabled",""),V(O,L,M,D).then(U=>{U&&W.fechar()}).catch(U=>t(`N\xE3o foi poss\xEDvel inserir a imagem: ${U instanceof Error?U.message:String(U)}`)).finally(()=>N.removeAttribute("disabled")))});let W=ee(e.doc,{titulo:"Imagem",largura:760,conteudo:O});ue.selecionar(D?"props":"source")}return{initDialogUploadImgBase64:()=>{},getDialogUploadImgBase64:()=>{},openDialogUploadImgBase64:A}}};var yi="Nenhum documento encontrado! Confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet e tente novamente.",Ld="https://docs.google.com/feeds/download/documents/export/Export?id=",Pd="https://docs.google.com/spreadsheets/d/e/";function Ei(e){for(let o of[...e.childNodes])o.nodeType===8?o.parentNode?.removeChild(o):Ei(o)}function ki(e){for(;e.firstChild;)e.parentNode?.insertBefore(e.firstChild,e);e.parentNode?.removeChild(e)}function Nd(e,o){let t=o(`<!doctype html><html><body>${e}</body></html>`),r=t.body;for(let n of r.querySelectorAll("link, script, style, meta"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("o\\:p"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a.msocomanchor"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll('div[style="mso-element:comment-list"]'))n.parentNode?.removeChild(n);Ei(r);for(let n of r.querySelectorAll("p.MsoNormal")){let a=n.getAttribute("align")==="center"?"Texto_Centralizado":"Texto_Justificado_Recuo_Primeira_Linha";n.classList.remove("MsoNormal"),n.removeAttribute("align"),n.removeAttribute("style"),n.classList.add(a);for(let l of[...n.querySelectorAll("span")])ki(l);let i=(l,s,d)=>{if((l.textContent??"").replace(/\u00a0/g," ").trim()!==""||l.querySelector("*")){let c=t.createElement("span");c.setAttribute("style",s);let m=t.createElement(d);for(;l.firstChild;)m.append(l.firstChild);c.append(m),l.parentNode?.insertBefore(c,l),l.parentNode?.insertBefore(t.createTextNode(" "),l)}l.parentNode?.removeChild(l)};for(let l of[...n.querySelectorAll("del")])i(l,"color:#FF0000;","s");for(let l of[...n.querySelectorAll("ins")])i(l,"color:#0000FF;","u")}for(let n of[...r.querySelectorAll(".WordSection1")])ki(n);return r.innerHTML}function _d(e,o){let t=o(e),r=t.body??t.documentElement;for(let n of r.querySelectorAll("link, script, style, meta, title"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a[href]")){let a=n.getAttribute("href")??"";if(a.includes("https://www.google.com/url?q="))try{let i=new URL(a).searchParams.get("q");i&&(a=i)}catch{}n.setAttribute("href",a),n.setAttribute("target","_blank"),n.setAttribute("rel","noreferrer")}return r.innerHTML}var wi={id:"importar-doc",globais(e){let o=e.adaptador,t=e.win,r=E=>X(e.doc,E),n=E=>new e.win.DOMParser().parseFromString(E,"text/html"),a=E=>(e.fetch??e.win.fetch.bind(e.win))(E),i=null;function l(){return t.mammoth?Promise.resolve():(i??=new Promise(E=>{let C=e.doc.createElement("script");C.src=`${e.base}js/lib/mammoth.browser.min.js`,C.onload=()=>E(),C.onerror=()=>E(),e.doc.head.append(C)}),i)}async function s(){return Lo(e.doc),Yr(Do())("Substituir todo o conte\xFAdo atual do documento pelo conte\xFAdo importado?","Substituir","Voltar")}function d(E,C,w){let S=w??o.getInstance();S&&(o.withEdit(S,()=>{if(C.substituir)o.setData(S,E);else{let _=o.getSelectionParagraph(S);_?o.insertHtmlBefore(S,_,E):o.insertHtml(S,E)}}),setTimeout(()=>{c(S),t.enableButtonSavePro?.()},0))}function c(E){let C=E,w=C&&(C.model||C.name)?C:o.getInstance();w&&o.transformBodyHtml(w,S=>Nd(S,n))}async function m(E,C){let w=await E.arrayBuffer();return new TextDecoder(C?"windows-1252":"utf-8").decode(w)}async function y(E){return await l(),t.mammoth?(await t.mammoth.convertToHtml({arrayBuffer:await E.arrayBuffer()})).value:(r("Conversor de Word n\xE3o carregado. Tente novamente em instantes."),null)}async function x(E,C,w){let S=E.name.split(".").pop()?.toLowerCase()??"";if(S!=="docx"&&S!=="html"&&S!=="htm")return r("Formato n\xE3o suportado. Use um arquivo .docx ou .html"),!1;if(C.substituir&&!await s())return!1;try{let _=S==="docx"?await y(E):await m(E,C.windows1252);return _===null?!1:(d(_,C,w),C.trocarCampos&&setTimeout(()=>t.replaceDadosEditor?.(null),500),!0)}catch{return r("N\xE3o foi poss\xEDvel ler o arquivo. Confira se ele n\xE3o est\xE1 corrompido."),!1}}async function f(E,C,w,S){let _=S??o.getInstance();if(o.versao===4&&typeof t.loadGoogleDocs=="function"&&t.iframeEditor)return t.loadGoogleDocs(E,t.iframeEditor,C),!0;if(!_)return r("Editor n\xE3o encontrado."),!1;if(w&&!await s())return!1;try{let j=await a(E),q=j.ok?await j.text():"";return q?(d(_d(q,n),{substituir:w},_),!0):(r(yi),!1)}catch{return r(yi),!1}}function p(E,C,w){let S=/\/d\/(.*?)(\/|$)/.exec(E);return S?f(`${Ld}${S[1]}&exportFormat=html`,"docs",C,w):(r("Endere\xE7o do documento inv\xE1lido!"),Promise.resolve(!1))}function v(E,C,w){let S=/\/e\/(.*?)(\/|$)/.exec(E);return S?f(`${Pd}${S[1]}/pubhtml`,"sheets",C,w):(r("Endere\xE7o da planilha inv\xE1lido!"),Promise.resolve(!1))}function k(E){try{t.setParamEditor?.(E)}catch{}let C=o.getInstance(E);if(!C)return;l();let w=g("input",{type:"file",id:"fileInputImportHTMLDocx",accept:".docx,.html,.htm"}),S=(h,b,M)=>fe({id:h,...M?{checked:"checked"}:{}},b),_=te(F("Arquivo do computador",{para:"fileInputImportHTMLDocx",dica:"Aceita Word (.docx) e HTML (.html)."},w),F("Op\xE7\xF5es",{},S("replaceText","Substituir todo o documento pelo conte\xFAdo externo",!0),S("replaceTags","Substituir campos din\xE2micos no documento (se dispon\xEDvel)",!0),S("importWord","Corrigir erros de codifica\xE7\xE3o de documentos Word (acentos quebrados em .html)",!1))),j=g("input",{type:"text",id:"urlGDocs",placeholder:"https://docs.google.com/document/d/\u2026",autocomplete:"off",spellcheck:"false"}),q=te(F("Endere\xE7o do Google Docs",{para:"urlGDocs"},j),S("replaceTextDocs","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRDOC.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),z=g("input",{type:"text",id:"urlGSheets",placeholder:"https://docs.google.com/spreadsheets/d/e/\u2026",autocomplete:"off",spellcheck:"false"}),$=te(F("Endere\xE7o do Google Planilhas (Publicar na Web)",{para:"urlGSheets"},z),S("replaceTextSheets","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se a planilha est\xE1 publicada na web. O endere\xE7o publicado \xE9 diferente do endere\xE7o da planilha. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRPLANILHA.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),V="arquivo",G=Ae("imp",[["arquivo","Word ou HTML"],["docs","Google Docs"],["sheets","Google Planilhas"]],{arquivo:_,docs:q,sheets:$},h=>{V=h}),Y=h=>Ci(e.doc.querySelector(`#${h}`)),A=g("button",{type:"button",class:"spro-botao primario"},"Inserir");A.addEventListener("click",()=>{(async()=>{let h=!1;if(V==="arquivo"){let b=w.files?.[0];if(!b)return void r("Escolha um arquivo .docx ou .html.");h=await x(b,{substituir:Y("replaceText"),trocarCampos:Y("replaceTags"),windows1252:Y("importWord")},C)}else if(V==="docs"){let b=j.value.trim();if(!b)return void r("Informe o endere\xE7o do Google Docs.");h=await p(b,Y("replaceTextDocs"),C)}else{let b=z.value.trim();if(!b)return void r("Informe o endere\xE7o da planilha publicada.");h=await v(b,Y("replaceTextSheets"),C)}h&&u.fechar()})()});let u=ee(e.doc,{titulo:"Inserir conte\xFAdo externo",largura:640,conteudo:g("div",{class:"spro-form"},G.barra,g("div",{},...G.paineis),g("div",{class:"spro-dialogo-rodape"},A))});G.selecionar("arquivo"),w.focus({preventScroll:!0})}return{importDocPro:k,getGoogleDocs:(E,C,w)=>p(E,Pe(e.doc,"replaceTextDocs"),w),getGoogleSheets:(E,C,w)=>v(E,Pe(e.doc,"replaceTextSheets"),w),importGoogleByUrl:(E,C,w)=>f(E,C,Pe(e.doc,C==="sheets"?"replaceTextSheets":"replaceTextDocs"),w),handleFileImport:(E,C,w)=>E[0]?x(E[0],{substituir:Pe(e.doc,"replaceText"),trocarCampos:Pe(e.doc,"replaceTags"),windows1252:Pe(e.doc,"importWord")},w):Promise.resolve(!1),converterDocxParaHtml:(E,C,w)=>E[0]?x(E[0],{substituir:Pe(e.doc,"replaceText"),trocarCampos:!1,windows1252:!1},w):Promise.resolve(!1),loadFileImportHTML:(E,C,w)=>E[0]?x(E[0],{substituir:Pe(e.doc,"replaceText"),trocarCampos:Pe(e.doc,"replaceTags"),windows1252:Pe(e.doc,"importWord")},w):Promise.resolve(!1),loadFileImportEditor:(E,C,w)=>d(E,{substituir:Pe(e.doc,"replaceText")},w),wordToSEI:c}}};function Ci(e){return e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1}function Pe(e,o){let t=e.querySelector(`#${o}`);return t?Ci(t):o.startsWith("replaceText")}var Rd="https://latex.codecogs.com/png.latex?",Od="https://pt.wikipedia.org/wiki/Ajuda:Guia_de_edi%C3%A7%C3%A3o/F%C3%B3rmulas_TeX",zd="https://editor.codecogs.com/",Ai={id:"latex",globais(e){let o=null,t=e.imagemParaDataUri??(s=>qo(e.win,s)),r=s=>X(e.doc,s);function n(){let s=o;if(!s)return;let d=s.texto.value;s.geracao+=1;let c=s.geracao;if(s.previa.replaceChildren(),s.pronta=!1,s.falhou=!1,d==="")return;let m=g("img",{src:`${Rd}${encodeURI(d)}`});s.previa.append(m),t(m.getAttribute("src")??"").then(y=>{o!==s||s.geracao!==c||(m.setAttribute("src",y),m.className="img-base64",s.pronta=!0)},()=>{o===s&&s.geracao===c&&(s.falhou=!0)})}function a(){let s=o;if(!s)return!1;let d=s.texto.value;if(d==="")return r("Digite a equa\xE7\xE3o"),!1;if(s.falhou)return r("N\xE3o foi poss\xEDvel carregar a imagem da equa\xE7\xE3o"),!1;let c=s.previa.querySelector("img");if(!s.pronta||!c)return r("Aguarde a equa\xE7\xE3o carregar e tente de novo"),!1;let m=s.ed,y=`<img class="img-base64" src="${re(c.getAttribute("src")??"")}" alt="${re(d)}">`;return e.adaptador.withEdit(m,()=>e.adaptador.insertHtml(m,y)),!0}function i(s){let d=e.adaptador.getInstance(s);if(!d)return;let c=g("textarea",{id:"MathText",rows:"4",placeholder:"\\frac{a}{b} + \\sqrt{x^2}",spellcheck:"false"});c.addEventListener("input",n);let m=je({id:"latexPreview"},{vazio:"A equa\xE7\xE3o aparece aqui"});m.classList.add("papel");let y=ee(e.doc,{titulo:"Inserir Equa\xE7\xE3o",aoFechar:()=>{o=null},conteudo:Ge(Se("Equa\xE7\xE3o em LaTeX",c),m,ce("Consulte o ",g("a",{href:Od,target:"_blank",rel:"noopener noreferrer"},"Guia de edi\xE7\xE3o/F\xF3rmulas TeX")," para utilizar a linguagem LaTeX. Se preferir, utilize um ",g("a",{href:zd,target:"_blank",rel:"noopener noreferrer"},"editor visual de equa\xE7\xF5es LaTeX"),"."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{a()&&y.fechar()}},"Inserir")))});o={ed:d,texto:c,previa:m,geracao:0,pronta:!1,falhou:!1};let x=String(e.win.getSelection?.()??"").trim();x!==""&&(c.value=x,n())}function l(){}return{updatePreviewLatex:n,openDialogLatex:i,getDialogLatex:l}}};var Co="https://legis.seipro.app/v1",qd=50,$d={lei:"Lei","lei.complementar":"LC",decreto:"Dec","decreto.lei":"DecLei","medida.provisoria":"Mp","emenda.constitucional":"Ec","decreto.legislativo":"DecLeg",resolucao:"Res"};function jd(e){let o=String(e??""),t=o.split(","),r=/(\d{4})\s*$/.exec(o);return t.length>1&&r?`${(t[0]??"").trim()}, de ${r[1]}`:o}function Bd(e){let o=String(e??"").replace(/\s+/g," ").trim();for(;/\s*\([^()]*\)$/.test(o);)o=o.replace(/\s*\([^()]*\)$/,"").trim();return!o||o===o.toUpperCase()?"":o}var Hd=e=>ye(e)?e:"";function Mi(e){return{sigla:e.tipo==="constituicao"?"Cf":($d[e.tipo??""]??String(e.tipo??"").replace(/[^A-Za-z]/g,""))+String(e.numero??"").replace(/[^0-9-]/g,""),titulo:e.titulo||e.titulo_curto||"",curto:e.titulo_curto||jd(e.titulo),apelido:Bd(e.apelido),url:Hd(e.url||(e.urn?`https://normas.leg.br/?urn=${e.urn}`:"")),ementa:e.ementa||"",revogada:e.situacao==="revogada"}}function Si(e,o){let t=re,r=o?t(e.curto||e.titulo):t(e.titulo)+(e.apelido?`&nbsp;(${t(e.apelido)})`:""),n=e.url?` href="${t(e.url)}" target="_blank"`:"";return`<a class="ancoraSei legisSeiPro" data-norma="${t(e.sigla)}" data-normafull="${t(e.titulo)}" data-index="0"${n}>${r}</a>`}async function or(e,o,t){let r=new URLSearchParams({per_page:String(qd)});for(let[l,s]of Object.entries(t))s!==""&&s!==null&&s!==void 0&&r.set(l,String(s));let n=await e(`${o}/normas?${r}`);if(!n.ok)throw new Error(`HTTP ${n.status}`);let a=await n.json(),i=(a?.itens??[]).map(Mi);return{total:a?.total??i.length,normas:i}}async function tr(e,o,t,r=!1){let n=[];for(let i of t){let l=String(i??"").trim().slice(0,60);l&&!n.includes(l)&&n.push(l)}let a={};if(!n.length)return a;try{let i=await e(`${o}/normas/resolver`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refs:n.slice(0,200)})});if(!i.ok){if(r)throw new Error(`HTTP ${i.status}`);return a}let l=await i.json();for(let[s,d]of Object.entries(l?.resultados??{}))d&&(a[s]=Mi(d))}catch(i){if(r)throw i}return a}var rr=e=>({ano:"exato",ate:"ate",apos:"apos"})[e]??"exato";function nr(e){let o=String(e??"").split(/[/-]/)[0]?.replace(/[^0-9]+/g,"");return o?Number.parseInt(o,10):""}function Ii(e){let o=String(e??"").toLowerCase();return/emenda constitucional|\bec\b/.test(o)?"emenda.constitucional":/decreto legislativo/.test(o)?"decreto.legislativo":/lei complementar|\blc\b/.test(o)?"lei.complementar":/decreto-lei|decreto lei|\bdl\b/.test(o)?"decreto.lei":/medida provis[o\u00f3]ria|\bmp\b/.test(o)?"medida.provisoria":/decreto|\bdec\b/.test(o)?"decreto":/\blei\b/.test(o)?"lei":""}var Qd=[["",""],["Lei","lei"],["Lei Complementar","lei.complementar"],["Decreto","decreto"],["Decreto-Lei","decreto.lei"],["Medida Provis\xF3ria","medida.provisoria"],["Emenda Constitucional","emenda.constitucional"],["Decreto Legislativo","decreto.legislativo"]],Fd=[["",""],["No ano","ano"],["At\xE9 o ano de...","ate"],["Ap\xF3s o ano de...","apos"]],Ud=[["",""],["ANTAQ","Antaq"],["Cade","Cade"],["PRF","PRF"],["TSE","Tse"],["TRE RR","Trerr"],["TJ RR","TJRR"],["CNJ","CNJ"]],Gd=[["",""],["Acordo/Plano/Ato/Nota","acord"],["Ata e Certid\xF5es de Julgamento","atas"],["Constitui\xE7\xE3o Estadual","ce"],["Decreto Estadual","decest"],["Edital","Edit"],["Enunciado Administrativo","enumadm"],["Emenda Constitucional","ec"],["Emenda Regimental","er"],["Emendas","Emenda"],["Instru\xE7\xE3o Normativa","in"],["Instru\xE7\xE3o Normativa Conjunta","resconj"],["Lei Complementar Estadual","lce"],["Lei Estadual","leiest"],["Lei Municipal","leimun"],["Nota T\xE9cnica","nt"],["Orienta\xE7\xE3o Normativa","on"],["Portaria","port"],["Portaria Conjunta","portconj"],["Portaria Interministerial","portinter"],["Portaria Interinstitucional","portinst"],["Provimento","prov"],["Recomenda\xE7\xE3o","Rec"],["Regimento Interno","regim"],["Resolu\xE7\xE3o Normativa","rn"],["Resolu\xE7\xE3o","res"],["Resolu\xE7\xE3o Conjunta","resconj"],["S\xFAmula Administrativa","sum"]],Vd=[["",""],["C\xF3digo Brasileiro de Aeron\xE1utica","Lei7565/1986"],["C\xF3digo Brasileiro de Telecomunica\xE7\xF5es","Lei4117/1962"],["C\xF3digo Civil","Lei10406/2002"],["C\xF3digo Comercial","Lei556/1850"],["C\xF3digo de Defesa do Consumidor","Lei8078/1990"],["Constitui\xE7\xE3o Federal","Cf"],["C\xF3digo Florestal","Lei12651/2012"],["Consolida\xE7\xE3o das Leis do Trabalho","DecLei5452/1943"],["C\xF3digo de \xC1guas","Dec24643/1934"],["C\xF3digo Eleitoral","Lei4737/1965"],["C\xF3digo de Minas","DecLei227/1967"],["C\xF3digo Penal","DecLei2848/1940"],["C\xF3digo de Processo Civil","Lei13105/2015"],["C\xF3digo Penal Militar","DecLei1001/1969"],["C\xF3digo de Processo Penal","DecLei3689/1941"],["C\xF3digo de Processo Penal Militar","DecLei1002/1969"],["C\xF3digo de Tr\xE2nsito Brasileiro","Lei9503/1997"],["C\xF3digo Tribut\xE1rio Nacional","Lei5172/1966"],["Estatuto da Crian\xE7a e do Adolescente","Lei8069/1990"],["Estatuto da Cidade","Lei10257/2001"],["Estatuto do Desarmamento","Lei10826/2003"],["Estatuto do Idoso","Lei10741/2003"],["Estatuto da Igualdade Racial","Lei12288/2010"],["Estatuto do \xCDndio","Lei6001/1973"],["Estatuto da Juventude","Lei12852/2013"],["Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte","LC123/2006"],["Estatuto dos Militares","Lei6880/1980"],["Estatuto dos Museus","Lei11904/2009"],["Estatuto da Advocacia e da Ordem dos Advogados do Brasil (OAB)","Lei8906/1994"],["Estatuto da Pessoa com Defici\xEAncia","Lei13146/2015"],["Estatuto dos Refugiados","Lei9474/1997"],["Estatuto da Terra","Lei4504/1964"],["Estatuto de Defesa do Torcedor","Lei10671/2003"]],Ti="Servi\xE7o de legisla\xE7\xE3o indispon\xEDvel no momento. Tente novamente mais tarde.",Di="Nenhuma legisla\xE7\xE3o encontrada";function Wd(e){let o=e.replace(/(\r\n|\n|\r)/gm," ").trim();/[A-Z]/.test(o)&&o===o.toUpperCase()&&(o=o.charAt(0)+o.toLocaleLowerCase().slice(1));let t=o.length>170;return{curta:t?`${o.replace(/^(.{170}\S*)[\s\S]*/,"$1")}...`:o,completa:o,longa:t}}var Li={id:"legis",globais(e){let o=e.adaptador,t=q=>X(e.doc,q),r=(q,z)=>(e.fetch??e.win.fetch.bind(e.win))(q,z),n=[],a=null,i=0,l=null;function s(q,z){tr(r,Co,q??[]).then(z)}function d(q,z){let $=z??o.getInstance();if(!$||!q)return;let V=o.findInBody($,"a").some(Y=>q.url&&Y.getAttribute("href")===q.url||Y.getAttribute("data-norma")===q.sigla),G=o.saveSelection($);o.focus($),G&&o.restoreSelection($,G),o.withEdit($,()=>{o.insertElement($,Si(q,V))})}function c(q,z){let $=z??l??o.getInstance();$&&tr(r,Co,[q],!0).then(V=>{let G=V[String(q??"").trim()];if(!G)return t(Di);d(G,$)},()=>t(Ti))}function m(q,z){let $=Wd(q.ementa),V=q.url?g("a",{class:"spro-link",href:q.url,target:"_blank",rel:"noopener noreferrer"},q.titulo," \u2197"):g("span",{},q.titulo),G=g("button",{type:"button",class:"spro-botao pequeno","data-legis-idx":String(z),onclick:()=>C(G)},"Adicionar"),Y=u=>g("button",{type:"button",class:"spro-botao-texto",onclick:h=>w(h.currentTarget)},u),A=g("div",{class:q.revogada?"searchLegis_linha spro-resultado revogada":"searchLegis_linha spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},V,q.apelido?g("span",{class:"spro-resultado-apelido"},` (${q.apelido})`):null,q.revogada?g("span",{class:"spro-selo"},"Revogada"):null),G));return $.completa&&A.append(g("p",{class:"searchLegis_ementa spro-ementa"},`${$.curta} `,$.longa?Y("mais"):null),g("p",{class:"searchLegis_ementafull spro-ementa",style:"display:none;"},`${$.completa} `,Y("menos"))),A}let y=q=>g("div",{class:"spro-aviso-inline spro-resultado-aviso"},q);function x(q,z,$,V){n=z;let G=q.querySelector("#searchLegis_result");if(!G)return;let Y=[];V&&Y.push(y(V)),Y.push(...z.map((u,h)=>m(u,h))),$>z.length?Y.push(y(`Mostrando ${z.length} de ${$} resultados. Restrinja sua pesquisa.`)):z.length||Y.push(y("Nenhum resultado encontrado :(")),G.replaceChildren(...Y),G.style.display="";let A=q.querySelector("#searchLegis_load");A&&(A.style.display="none")}function f(q){let z=q.querySelector("#searchLegis_load");z&&(z.style.display="none"),t(Ti)}let p=(q,z)=>q.querySelector(`#${z}`)?.value??"",v=(q,z)=>{let $=q.querySelector("#searchLegis_load");$&&($.style.display=z?"":"none")};function k(q){let z=q?.closest(".spro-legis")??e.doc.querySelector(".spro-legis");if(!z)return;let $=p(z,"legis_anoNorma").trim();v(z,!0);let V=z.querySelector("#searchLegis_result");V&&(V.style.display="none"),i+=1;let G=i;or(r,Co,{q:p(z,"legis_termoNorma").trim(),tipo:p(z,"legis_tipoNorma"),numero:nr(p(z,"legis_numeroNorma")),ano:$,periodo:$?rr(p(z,"legis_periodoNorma")):""}).then(Y=>G===i&&x(z,Y.normas,Y.total),()=>G===i&&f(z))}function E(q,z,$,V,G,Y){v(q,!0),i+=1;let A=i;or(r,Co,{tipo:z,numero:$,ano:V,periodo:V?rr(G):""}).then(({normas:u,total:h})=>{A===i&&(v(q,!1),u.length===1&&h<=1?(a?.(),d(u[0],Y)):u.length?x(q,u,h||u.length,`H\xE1 ${h||u.length} normas com esse n\xFAmero. Escolha abaixo ou informe o ano.`):t(Di))},()=>A===i&&f(q))}function C(q){let z=n[Number.parseInt(q?.getAttribute("data-legis-idx")??"",10)];if(!z)return;let $=l??void 0;a?.(),d(z,$)}function w(q){let z=q?.closest(".searchLegis_linha"),$=z?.querySelector(".searchLegis_ementa"),V=z?.querySelector(".searchLegis_ementafull");if(!$||!V)return;let G=$.style.display==="none";$.style.display=G?"":"none",V.style.display=G?"none":""}function S(q,z,$,V=!1){return F(q,{para:z,largo:V},g("select",{id:z},...$.map(([G,Y])=>g("option",{value:Y},G===""?"Selecione\u2026":G))))}function _(q,z,$="text",V=!1){return F(q,{para:z,largo:V},g("input",{type:$,id:z,autocomplete:"off"}))}function j(q){let z=q??o.getInstance();if(!z)return;n=[];let $=[["federal","Legisla\xE7\xE3o Federal"],["infra","Norma Infralegal"],["lista","Lista de Normas"]],V=g("span",{id:"searchLegis_load",class:"spro-dica",style:"display:none;"},"Pesquisando\u2026"),G={federal:g("div",{class:"spro-form"},se("duas",S("Tipo de legisla\xE7\xE3o","legis_tipoNorma",Qd),_("N\xFAmero","legis_numeroNorma","number"),S("Per\xEDodo da publica\xE7\xE3o","legis_periodoNorma",Fd),_("Ano da publica\xE7\xE3o","legis_anoNorma","number"),_("Palavras-chave do conte\xFAdo","legis_termoNorma","text",!0)),g("div",{class:"spro-barra fim"},V,g("button",{type:"button",id:"searchLegis_uiElement",class:"spro-botao",title:"Pesquisar",onclick:I=>k(I.currentTarget)},"Pesquisar")),g("div",{id:"searchLegis_result",class:"spro-resultados",style:"display:none;"})),infra:g("div",{class:"spro-form"},se("duas",S("Autoridade signat\xE1ria","legis_orgaoInfraNorma",Ud),S("Tipo de legisla\xE7\xE3o","legis_tipoInfraNorma",Gd),_("N\xFAmero da norma","legis_numeroInfraNorma","number"))),lista:g("div",{class:"spro-form"},S("Nome da legisla\xE7\xE3o","legis_nomeNorma",Vd))},Y=Ae("legis",$,G),A=Y.selecionar,u=g("div",{class:"spro-form spro-legis"},Y.barra,g("div",{},...Y.paineis),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let I=p(u,"legis_tipoNorma"),D=nr(p(u,"legis_numeroNorma")),L=p(u,"legis_tipoInfraNorma"),P=p(u,"legis_numeroInfraNorma"),R=p(u,"legis_nomeNorma");if(I!==""&&D!=="")return E(u,I,D,p(u,"legis_anoNorma").trim(),p(u,"legis_periodoNorma"),z);if(L!==""&&P!==""){let B=(P.includes("/")?P.split("/")[0]??"":P).replace(/[^0-9-]+/g,"");c(p(u,"legis_orgaoInfraNorma")+L+B,z)}else if(R!=="")c(R,z);else return t("Informe o tipo e o n\xFAmero da norma, ou escolha uma norma da lista.");a?.()}},"Inserir")));l=z;let h=ee(e.doc,{titulo:"Adicionar link de legisla\xE7\xE3o",largura:640,conteudo:u,aoFechar:()=>{i+=1,l=null}});a=()=>h.fechar(),A("federal"),u.querySelector("#legis_tipoNorma")?.focus({preventScroll:!0});let b=o.getSelectedText(z)||"",M=Ii(b),T=u.querySelector("#legis_tipoNorma");if(M&&T&&(T.value=M),/\d/.test(b)){let I=b.includes("/")?b.split("/")[0]??"":b;I=b.includes(",")?b.split(",")[0]??"":I;let D=u.querySelector("#legis_numeroNorma");D&&(D.value=/\d/.test(I)?I.replace(/\D/g,""):"");let L=/(?:\/|\bde\s+)(\d{4})\b/.exec(b),P=u.querySelector("#legis_anoNorma");L&&P&&(P.value=L[1]??"")}try{let I=e.win;e.verifyOpcao("substituiselecao")&&typeof I.setChosenInCke=="function"&&I.setChosenInCke()}catch{}}return{resolverNormasLegisPro:s,sendLegisSEI:c,insertLegisSEI:C,getLegisSEI(q){let z=o.getInstance(q);z&&j(z)},getSearchLegisMore:w,getSearchLegis:k,getDialogLegisSEI:()=>{}}}};function ar(e,o){let t=e.adaptador;return t.versao===5?t.getInstance():t.getAllInstances().find(r=>t.getBodyContainer(r)?.ownerDocument===o.ownerDocument)??t.getInstance()}function ir(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelRange(e.editing.view.createRangeOn(t)):null}function lo(e,o,t,r){let n=e.adaptador.versao===5?!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[r?.root?.rootName]?.somenteLeitura:e.adaptador.somenteLeitura(o);return n&&e.adaptador.recusarEscrita(),n}function Pi(e,o){return o.isConnected?!0:(X(e.doc,"O link n\xE3o est\xE1 mais no documento."),!1)}function Ni(e,o){if(!Pi(e,o))return!1;let t=ar(e,o);if(!t)return!1;if(e.adaptador.versao===5){let r=t,n=ir(r,o);return n?lo(e,t,o,n)?!1:(r.model.change(a=>a.setSelection(n)),r.execute("unlink"),!0):(X(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return lo(e,t,o,null)?!1:(e.adaptador.withEdit(t,()=>o.replaceWith(...Array.from(o.childNodes))),!0)}function _i(e,o,t,r){if(!Pi(e,o))return!1;let n=ar(e,o);if(!n)return!1;if(e.adaptador.versao===5){let a=n,i=ir(a,o);return i?lo(e,n,o,i)?!1:(a.model.change(l=>{l.setSelection(i),a.model.insertContent(l.createText(t,{linkHref:r}))}),!0):(X(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return lo(e,n,o,null)?!1:(e.adaptador.withEdit(n,()=>{o.setAttribute("href",r),o.setAttribute("data-cke-saved-href",r),o.textContent=t}),!0)}function Yd(e,o){let t=[],r=i=>{for(let l of Array.from(i.childNodes))l.nodeType===3?t.push(l):r(l)};r(e);let[n,...a]=t;if(!n){e.textContent=o;return}n.textContent=o;for(let i of a)i.parentNode?.removeChild(i)}function sr(e,o){let t=0,r=[];for(let{a,texto:i}of o){let l=ar(e,a);if(l)if(e.adaptador.versao===5){let s=ir(l,a);if(!s||lo(e,l,a,s))continue;r.push({a,texto:i,intervalo:s,ed:l})}else{if(lo(e,l,a,null))continue;Yd(a,i),t+=1}}let n=r[0]?.ed;return n&&n.model.change(a=>{for(let{a:i,texto:l,intervalo:s}of[...r].reverse()){let d={},c=[...s.getItems?.()??[]].find(m=>typeof m.getAttributes=="function");if(c)for(let[m,y]of c.getAttributes())d[m]=y;d.linkHref=i.getAttribute("href")??"",a.remove(s),a.insertText(l,d,s.start),t+=1}}),t}var Kd="position:fixed;z-index:2147483000;display:flex;gap:10px;align-items:center;max-width:90%;padding:6px 12px;font:13px sans-serif;background:#fff;color:#1155cc;border:1px solid #ccc;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.2);",Ri=new WeakMap,Zd=e=>{let o=Ri.get(e);if(o)return o;let t={balao:null};return Ri.set(e,t),t},Jd=e=>e.length>50?`${e.replace(/^(.{50}[^\s]*).*/,"$1")}...`:e;function Oi(e){let o=Zd(e),t=x=>X(e.doc,x);function r(x){let f=o.balao;if(f){if(!x){let p=!1;try{p=f.el.matches(":hover")}catch{p=!1}if(p)return}f.el.remove(),o.balao=null}}function n(){if(o.balao)return o.balao.link;let x=e.adaptador.getInstance();return(x?e.adaptador.getSelectionElement(x):null)?.closest("a[href]")??null}async function a(x){try{await(e.areaDeTransferencia??e.win.navigator.clipboard).writeText(x),t("Link copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o link")}}function i(x,f){r(!0);let p=x?.closest?.("a[href]"),v=p?.getAttribute("href")??"";if(!p||!ye(v))return;let k=g("a",{href:v,target:"_blank",rel:"noopener noreferrer",title:p.textContent??"",style:"color:inherit;text-decoration:underline;"},g("strong",{},Jd(v))),E=(S,_,j)=>g("button",{type:"button",class:S,title:_,style:"background:none;border:0;color:#777;cursor:pointer;font:inherit;padding:0 2px;text-decoration:underline;",onclick:j},_),C=g("div",{class:"linkDisplayPro",style:Kd},k,E("spro-copiar","Copiar",()=>void a(v)),E("spro-editar","Editar",()=>c()),E("spro-remover","Remover",()=>l()));e.doc.body.append(C),o.balao={el:C,link:p};let w=p.getBoundingClientRect?.();if(w){let S=p.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),_=C.getBoundingClientRect?.().width??0,j=Math.max(8,Math.min(w.left+(S?.left??0),(e.win.innerWidth||0)-_-8));C.style.left=`${j}px`,C.style.top=`${w.bottom+(S?.top??0)+4}px`}}function l(x,f){let p=n();p&&(Ni(e,p),r(!0))}function s(x,f){let p=n()?.getAttribute("href");p&&ye(p)&&e.win.open(p,"_blank","noopener,noreferrer")}function d(x,f){let p=n()?.getAttribute("href");p&&a(p)}function c(){let x=n();if(!x)return;let f=g("input",{type:"text",id:"linkProNome",autocomplete:"off"}),p=g("input",{type:"text",id:"linkProUrl",placeholder:"https://",autocomplete:"off",spellcheck:"false"});f.value=x.textContent??"",p.value=x.getAttribute("href")??"";let v=ee(e.doc,{titulo:"Editar link",conteudo:Ge(Se("Texto do link",f),Se("Endere\xE7o (URL)",p),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let k=p.value.trim(),E=f.value.trim()||k;if(k==="")return t("Digite um link");if(Kt.test(k))return t("O link informado \xE9 inv\xE1lido.");_i(e,x,E,k)&&(r(!0),v.fechar())}},"Salvar")))})}function m(){e.adaptador.versao===5&&e.doc.addEventListener("mousedown",x=>{let f=x.target;if(!f||o.balao?.el.contains(f))return;let p=f.closest?.("a[href]");p&&f.closest(".ck-editor__editable_inline")&&e.checkOpcao("editarlinks")?i(p):r(!1)},!0)}return{globais:{showLinkTips:i,hideLinkTips:x=>r(!1),openLinkPro:s,removeLinkPro:l,copyLinkPro:d,editLinkPro:x=>c(),openDialogLinkPro:c,getDialogLinkPro:()=>{}},iniciar:m}}var zi={id:"link-pro",globais:e=>Oi(e).globais,iniciar:e=>Oi(e).iniciar()};var lr=300,Vo={pausa:500,assentar:900,espia:150,limiteDialogo:8e3},Xd="\\d[\\d.\\-]{3,}\\d\\/(?:19|20)\\d{2}-\\d{2}",eu="00000.000000/0000-00",qi="Converter n\xFAmeros SEI em links";function ou(e){return String(e).replace(/\d+|\D/g,o=>/\d/.test(o)?`\\d{${o.length}}`:o.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"))}function tu(e){return new RegExp(`\\b(${e.map(o=>`\\d{${o}}`).join("|")})\\b`,"g")}function ru(e){return new RegExp(`(?<![\\w./]|\\d-)(?:${e.join("|")})(?![\\w]|[./-]\\d)`,"g")}function nu(e,o){let t=[];o.processo.lastIndex=0;for(let n=o.processo.exec(e);n!==null;n=o.processo.exec(e))t.push({numero:n[0],tipo:"processo",proprio:n[0]===o.processoAtual,inicio:n.index,fim:n.index+n[0].length});let r=t.slice();o.documento.lastIndex=0;for(let n=o.documento.exec(e);n!==null;n=o.documento.exec(e)){let a=n.index,i=a+n[0].length;r.some(l=>a<l.fim&&i>l.inicio)||t.push({numero:n[0],tipo:"documento",proprio:!1,inicio:a,fim:i})}return t.sort((n,a)=>n.inicio-a.inicio)}function cr(e){let o={};for(let t of e)o[t.numero]=(o[t.numero]??0)+1;return o}function au(e,o,t){let r=e.slice(Math.max(0,o-40),o).replace(/\s+/g," "),n=e.slice(t,t+40).replace(/\s+/g," ");return`${o>40?"...":""}${r}\u2039${e.slice(o,t)}\u203A${n}${t+40<e.length?"...":""}`}function iu(e){let o=[],t=n=>{let a=n.pai??n.no,i=o.indexOf(a);return i===-1&&(o.push(a),i=o.length-1),i};return e.map(n=>({oc:n,chave:t(n)})).sort((n,a)=>n.chave!==a.chave?n.chave-a.chave:a.oc.inicio-n.oc.inicio).map(n=>n.oc)}var $i=e=>e===1?"n\xFAmero":"n\xFAmeros";function ji(e){return typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked")}function Bi(e,o){e.checked=o,o?e.setAttribute("checked","checked"):e.removeAttribute("checked")}var dr=e=>new Promise(o=>setTimeout(o,e)),Wo=(e,o)=>String(e).slice(0,o),Hi={id:"link-sei-lote",globais(e){let o=e.adaptador,t=e.win,r=A=>X(e.doc,A),n=()=>o.versao===5,a=!1,i=()=>e.win.location?.search??"";function l(){let A=t.dadosProcessoPro??{};if(A.propProcesso)return A;try{let u=new URLSearchParams(i()).get("id_procedimento"),h=typeof t.sessionStorageRestorePro=="function"?t.sessionStorageRestorePro("dadosSessionProcessoPro"):null;if(u&&Array.isArray(h)){for(let b of h)if(b?.propProcesso&&String(b.propProcesso.hdnIdProcedimento)===u)return b}}catch{}return A}function s(){let A=[],u=l().listDocumentos;for(let h of Array.isArray(u)?u:[]){let b=String(h?.nr_sei??"").replace(/\D/g,"");b.length>=5&&b.length<=12&&!A.includes(b.length)&&A.push(b.length)}return A.length?A.sort((h,b)=>h-b):[7,8]}function d(){let A=l().propProcesso;return A?String(A.txtProtocoloExibir||A.hdnProtocoloFormatado||"").trim():""}function c(){let A=d(),u=[Xd];A.replace(/\D/g,"").length>=8&&u.unshift(ou(A));let h=s();return{tamanhos:h,processoAtual:A,exemploProcesso:A||eu,documento:tu(h),processo:ru(u)}}let m=(A,u)=>nu(A,u).map(h=>({...h,trecho:au(A,h.inicio,h.fim)}));function y(A){let u=[];try{u=Array.from(A.model.document.getRootNames())}catch{return[]}let h=e.win.INFRA_EDITOR_CONFIG?.rootsAttributes;return u.filter(b=>{if(b==="$graveyard"||h?.[b]?.somenteLeitura)return!1;let M=null;try{M=A.ui?.getEditableElement?.(b)}catch{M=null}return M??=e.doc.getElementById(b),!M?.classList.contains("ck-read-only")})}function x(A,u){let h=[];for(let b of y(A)){let M=A.model.document.getRoot(b);if(!M)continue;let T=A.model.createRangeIn(M).getItems();for(let I=T.next();!I.done;I=T.next()){let D=I.value;if(!D.is?.("$textProxy"))continue;let L=D.textNode?.parent,P=D.startOffset??0;for(let R of m(String(D.data??""),u))h.push({...R,pai:L,inicio:P+R.inicio,fim:P+R.fim})}}return h}function f(A){let u=o.getAllInstances().filter(h=>!o.somenteLeitura(h)&&!!o.getBodyContainer(h));return u.length?u:o.somenteLeitura(A)?[]:[A]}function p(A,u){for(let h of Array.from(A.childNodes))if(h.nodeType===3)u.push(h);else if(h.nodeType===1){let b=h.tagName.toLowerCase();b!=="a"&&b!=="script"&&b!=="style"&&p(h,u)}}function v(A,u){let h=[];for(let b of f(A)){let M=o.getBodyContainer(b);if(!M?.ownerDocument)continue;let T=[];p(M,T);for(let I of T)for(let D of m(I.nodeValue??"",u))h.push({...D,inst:b,no:I})}return h}let k=(A,u)=>n()?x(A,u):v(A,u);function E(A){return n()?y(A).length===0:f(A).length===0}async function C(A){let u=t.INFRA_EDITOR_CONFIG?.sei?.urlBuscarProtocoloSei;if(!u)return{erro:"O SEI n\xE3o exp\xF4s o endere\xE7o de consulta de protocolo"};try{let h=new URLSearchParams(i()),b=`idProtocoloDigitado=${encodeURIComponent(A)}&idProcedimento=${encodeURIComponent(h.get("id_procedimento")??"")}&idDocumento=${encodeURIComponent(h.get("id_documento")??"")}`,T=await(e.fetch??e.win.fetch.bind(e.win))(new URL(u,e.win.location.href).href,{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"},body:b}),I=new TextDecoder("iso-8859-1").decode(await T.arrayBuffer()),D=new e.win.DOMParser().parseFromString(I,"text/xml"),L=D.querySelector("erro");if(L)return{erro:L.getAttribute("descricao")||"Protocolo n\xE3o encontrado."};let P={};for(let R of Array.from(D.querySelectorAll("complemento")))P[R.getAttribute("nome")??""]=R.textContent??"";return P.IdProtocolo?{idProtocolo:P.IdProtocolo,formatado:P.ProtocoloFormatado||A,identificacao:P.Identificacao||""}:{erro:"Resposta do SEI sem o identificador do protocolo"}}catch(h){return{erro:`Falha ao consultar o SEI: ${Wo(h,80)}`}}}async function w(A,u){let h=await C(u.numero);return h.erro||A.model.change(b=>{let M=b.createRange(b.createPositionAt(u.pai,u.inicio),b.createPositionAt(u.pai,u.fim)),T=b.createElement("SEILink",{id:`lnkSei${h.idProtocolo}`,text:h.formatado??u.numero});b.remove(M),b.insert(T,b.createPositionAt(u.pai,u.inicio))}),h}function S(A,u){let h=u.inst??A,b=t.CKEDITOR?.dom;if(!b||!u.no)throw new Error("CKEditor 4 indispon\xEDvel");h.focus();let M=new b.range(h.document),T=new b.text(u.no);M.setStart(T,u.inicio),M.setEnd(T,u.fim),h.getSelection()?.selectRanges([M]),o.execCommand(u.inst??A,"linkseiDialog")}async function _(){let A=Date.now()+Vo.limiteDialogo,u=()=>{try{return t.CKEDITOR?.dialog?.getCurrent()??null}catch{return null}};for(;u()&&Date.now()<=A;)await dr(Vo.espia);try{u()?.hide()}catch{}}async function j(A){let u=t.alert,h=[];t.alert=b=>{h.push(String(b))};try{return{resultado:await A(),avisos:h}}finally{t.alert=u}}function q(A,u,h,b,M){let T=cr(k(A,c()));for(let P of Object.keys(M))T[P]&&(T[P]=Math.max(0,T[P]-(M[P]??0)));let I=new Set(h.map(P=>P.numero)),D=b.length?String(b[0]).replace(/\s+/g," ").trim():"O SEI n\xE3o converteu este n\xFAmero",L=0;for(let P of u)(T[P.numero]??0)>0&&(T[P.numero]=(T[P.numero]??0)-1,L++,I.has(P.numero)||(h.push({numero:P.numero,motivo:D}),I.add(P.numero)));return{total:u.length,falhas:h,semLink:L}}async function z(A,u,h){let b=iu(u),M=[],T=async()=>{for(let I of b){if(n()){let D=await w(A,I);D.erro&&M.push({numero:I.numero,motivo:D.erro})}else try{S(A,I),await _()}catch(D){M.push({numero:I.numero,motivo:Wo(D,90)})}await dr(Vo.pausa)}};try{let I=await j(T);return await dr(Vo.assentar),q(A,b,M,I.avisos,h)}catch(I){return q(A,b,M.concat([{numero:"-",motivo:Wo(I,90)}]),[],h)}}function $(A,u){let h=0,b=0;for(let T of A)T.tipo==="processo"&&b++;h=A.length-b;let M=[];return h&&M.push(g("strong",{},String(h)),` de documento (${u.tamanhos.join(" ou ")} d\xEDgitos, como os documentos deste processo)`),b&&(M.length&&M.push(" e "),M.push(g("strong",{},String(b))," de processo")),M}function V(A){let u=A.total-A.semLink,h=M=>`${M} ${M===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}`;if(!A.falhas.length){r(`${h(u)} em link.`);return}let b=g("div",{class:"spro-resultados",id:"linkSeiLoteFalhas"},...A.falhas.map(M=>g("div",{class:"spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},M.numero,g("span",{class:"spro-selo aviso"},M.motivo))))));ee(e.doc,{titulo:qi,largura:560,conteudo:te(g("div",{id:"linkSeiLoteResumo"},ce(`${u} de ${A.total} ${A.total===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}.`)),g("p",{class:"spro-subtitulo"},"Ficaram sem link"),b)})}function G(A,u,h,b,M){let T=u.some(J=>J.proprio),I=u.map((J,me)=>fe({class:"linkSeiLoteItem","data-i":String(me),...J.proprio?{}:{checked:"checked"}},g("span",{class:"spro-item-corpo"},g("b",{},J.numero),g("small",{},J.proprio?"este processo":J.tipo),g("span",{class:"spro-trecho"},J.trecho)))),D=g("div",{class:"spro-checklist",id:"linkSeiLoteLista"},...I),L=()=>Array.from(D.querySelectorAll("input.linkSeiLoteItem")),P=g("span",{id:"linkSeiLoteContagem",class:"spro-dica"}),R=()=>{let J=L().filter(ji).length;P.textContent=`${J} de ${u.length} marcados`};D.addEventListener("change",R),R();let B=Oe("Marcar todos",()=>{for(let J of L())Bi(J,!0);R()},{id:"linkSeiLoteTodos"}),Q=Oe("Desmarcar todos",()=>{for(let J of L())Bi(J,!1);R()},{id:"linkSeiLoteNenhum"}),Z=g("button",{type:"button",class:"spro-botao primario",id:"linkSeiLoteConverter"},"Converter"),oe=te(ce("Encontrei ",g("strong",{},String(u.length)),` ${$i(u.length)} neste texto: `,...$(u,h),"."),ce(`Desmarque o que n\xE3o for documento ou processo do SEI.${T?" O n\xFAmero deste pr\xF3prio processo vem desmarcado.":""} Cada n\xFAmero marcado \xE9 uma consulta ao servidor.`),M>0?ce(`Foram listadas as primeiras ${lr} ocorr\xEAncias; converta e abra de novo para tratar as ${M} restantes.`):null,g("div",{class:"spro-barra"},g("div",{class:"spro-linha"},B,Q),P),D,g("div",{class:"spro-barra fim"},Z));oe.id="linkSeiLoteBox";let le=ee(e.doc,{titulo:qi,largura:620,conteudo:oe});Z.addEventListener("click",()=>{let J=L().filter(ji).map(ue=>u[Number.parseInt(ue.getAttribute("data-i")??"",10)]).filter(ue=>!!ue);if(le.fechar(),!J.length)return;let me=cr(J),ae={};for(let ue of Object.keys(b))ae[ue]=(b[ue]??0)-(me[ue]??0);a=!0,r(`Convertendo ${J.length} ${$i(J.length)}...`),z(A,J,ae).then(V).catch(ue=>r(`N\xE3o foi poss\xEDvel converter: ${Wo(ue,90)}`)).finally(()=>{a=!1})})}function Y(A){let u=o.getInstance(A);if(!u)return;if(a){r("J\xE1 h\xE1 uma convers\xE3o em andamento. Aguarde o fim para iniciar outra.");return}if(E(u)){o.recusarEscrita();return}let h=c(),b=k(u,h);if(!b.length){r(`Nenhum n\xFAmero de documento (${h.tamanhos.join(" ou ")} d\xEDgitos) ou de processo (como ${h.exemploProcesso}) foi encontrado no texto. Os que j\xE1 s\xE3o link n\xE3o entram na conta.`);return}let M=cr(b),T=Math.max(0,b.length-lr);T&&(b=b.slice(0,lr)),G(u,b,h,M,T)}return{converterNumerosSeiEmLotePro:Y}}};var Qi="spro_estilos_frequentes_v1";function co(e){if(!e)return{};try{let o=e.getItem(Qi);if(!o)return{};let t=JSON.parse(o);if(!t||typeof t!="object"||Array.isArray(t))return{};let r={};for(let[n,a]of Object.entries(t))if(typeof a=="number"&&a>0)r[n]={count:Math.floor(a),last:0};else if(a&&typeof a=="object"){let i=a;typeof i.count=="number"&&i.count>0&&(r[n]={count:Math.floor(i.count),last:typeof i.last=="number"?i.last:0})}return r}catch{return{}}}function uo(e,o,t=Date.now()){let r=String(e??"").trim();if(!r||!o)return;let n=co(o);n[r]={count:(n[r]?.count??0)+1,last:t};try{o.setItem(Qi,JSON.stringify(n))}catch{}}function Ao(e,o,t=8){let r=[],n=new Set;for(let d of e){let c=String(d??"").trim();!c||n.has(c)||(n.add(c),r.push(c))}let a=new Map(r.map((d,c)=>[d,c])),i=t>0?r.filter(d=>(o[d]?.count??0)>0):[];i.sort((d,c)=>{let m=o[d],y=o[c];return y.count-m.count||y.last-m.last||(a.get(d)??0)-(a.get(c)??0)});let l=i.slice(0,t),s=new Set(l);return{frequentes:l,outros:r.filter(d=>!s.has(d))}}var de="spro-mini-toolbar",Fi="seipro-mini-toolbar-css",po=8,Ui=10,su=160,Yo={left:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],center:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],right:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],justify:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]]},mo={seta:{formas:[["path",{d:"m6 9 6 6 6-6"}]],traco:"2"},outdent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m7 9.5-3 2.5 3 2.5"}]]},indent:{formas:[["path",{d:"M4 6h16M10 10h10M10 14h10M4 18h16"}],["path",{d:"m4 9.5 3 2.5-3 2.5"}]]},numberedList:{formas:[["path",{d:"M10 6h10M10 12h10M10 18h10"}],["path",{d:"M4 6h1.5v4M4 10h3M4 15.5c0-.8.7-1.5 1.5-1.5s1.5.6 1.5 1.4c0 1-3 2.6-3 2.6h3"}]]},bulletedList:{formas:[["path",{d:"M9 6h11M9 12h11M9 18h11"}],["circle",{cx:"5",cy:"6",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"12",r:"1.1",fill:"currentColor",stroke:"none"}],["circle",{cx:"5",cy:"18",r:"1.1",fill:"currentColor",stroke:"none"}]]},bold:{formas:[["path",{d:"M7 5h6a3.5 3.5 0 0 1 0 7H7z"}],["path",{d:"M7 12h7a3.5 3.5 0 0 1 0 7H7z"}]],traco:"2.2"},italic:{formas:[["path",{d:"M10 5h8M6 19h8M14 5l-4 14"}]],traco:"1.9"},underline:{formas:[["path",{d:"M7 5v6a5 5 0 0 0 10 0V5"}],["path",{d:"M5 19h14"}]]},left:{formas:Yo.left},center:{formas:Yo.center},right:{formas:Yo.right},justify:{formas:Yo.justify},corTexto:{formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#cc0000",stroke:"none"}]],traco:"2"},corFundo:{formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#f1c232",stroke:"none"}]]}},lu=[{nome:"Autom\xE1tico",valor:""},{nome:"Preto",valor:"#000000"},{nome:"Cinza escuro",valor:"#434343"},{nome:"Cinza",valor:"#666666"},{nome:"Vermelho escuro",valor:"#990000"},{nome:"Vermelho",valor:"#cc0000"},{nome:"Laranja",valor:"#e69138"},{nome:"Verde",valor:"#38761d"},{nome:"Azul",valor:"#1155cc"},{nome:"Azul escuro",valor:"#0b5394"},{nome:"Roxo",valor:"#674ea7"}],cu=[{nome:"Sem cor",valor:""},{nome:"Amarelo",valor:"#ffff00"},{nome:"Amarelo suave",valor:"#fff2cc"},{nome:"Verde suave",valor:"#d9ead3"},{nome:"Ciano suave",valor:"#d0e0e3"},{nome:"Azul suave",valor:"#cfe2f3"},{nome:"Roxo suave",valor:"#d9d2e9"},{nome:"Rosa suave",valor:"#f4cccc"},{nome:"Cinza claro",valor:"#e6e6e6"}],Mo={bold:{ck5:"bold",ck4:"bold",titulo:"Negrito"},italic:{ck5:"italic",ck4:"italic",titulo:"It\xE1lico"},underline:{ck5:"underline",ck4:"underline",titulo:"Sublinhado"},numberedList:{ck5:"numberedList",ck4:"numberedlist",titulo:"Lista numerada"},bulletedList:{ck5:"bulletedList",ck4:"bulletedlist",titulo:"Lista com marcadores"},outdent:{ck5:"outdent",ck4:"outdent",titulo:"Diminuir recuo"},indent:{ck5:"indent",ck4:"indent",titulo:"Aumentar recuo"}};function du(e,o,t,r,n){let a=o||260,i=t||70,l=e.left+e.width/2-a/2;l=Math.max(po,Math.min(l,Math.max(po,r-a-po)));let s=e.top-i-Ui,d=s>=po?s:Math.min(e.bottom+Ui,Math.max(po,n-i-po));return{left:Math.round(l),top:Math.round(d)}}var uu=[`#${de} { --mb-fundo: var(--spro-fundo, #ffffff); --mb-hover: var(--spro-fundo-3, #edf2fa); --mb-ativo-fundo: var(--spro-destaque-medio, #d3e3fd); --mb-ativo-cor: var(--spro-destaque, #0b57d0); --mb-texto: var(--spro-texto, #202124); --mb-suave: var(--spro-suave, #5f6368); --mb-borda: var(--spro-borda, #dadce0); position: fixed; z-index: calc(var(--ck-z-panel, 1000) - 1); display: none; flex-direction: column; gap: 3px; padding: 5px 6px; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 12px; box-shadow: 0 6px 22px rgba(0,0,0,.16); font: 500 12px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; user-select: none; }`,`html.dark-mode #${de}, .dark-mode #${de}, [data-spro-tema="escuro"] #${de} { --mb-fundo: var(--spro-fundo, #1f242b); --mb-hover: var(--spro-fundo-3, #2d343e); --mb-ativo-fundo: var(--spro-destaque-medio, rgba(121,172,255,.22)); --mb-ativo-cor: var(--spro-destaque, #79acff); --mb-texto: var(--spro-texto, #e6edf3); --mb-suave: var(--spro-suave, #9aa4b2); --mb-borda: var(--spro-borda, #363e49); box-shadow: 0 8px 24px rgba(0,0,0,.45); }`,`#${de}.spro-mb-visivel { display: flex; }`,`#${de} .spro-mb-linha { display: flex; align-items: center; gap: 2px; }`,`#${de} .spro-mb-sep { width: 1px; height: 18px; background: var(--mb-borda); margin: 0 3px; flex: none; }`,`#${de} .spro-mb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 3px; height: 28px; min-width: 28px; padding: 0 5px; border: 1px solid transparent; border-radius: 7px; background: transparent; color: var(--mb-texto); cursor: pointer; font: inherit; }`,`#${de} .spro-mb-btn:hover:not(:disabled) { background: var(--mb-hover); }`,`#${de} .spro-mb-btn:disabled { opacity: .4; cursor: default; }`,`#${de} .spro-mb-btn.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${de} .spro-mb-btn svg { width: 16px; height: 16px; flex: none; }`,`#${de} .spro-mb-btn svg.spro-mb-caret { width: 11px; height: 11px; opacity: .75; }`,`#${de} .spro-mb-estilo { min-width: 118px; max-width: 156px; justify-content: space-between; padding: 0 7px; border-color: var(--mb-borda); border-radius: 8px; }`,`#${de} .spro-mb-estilo-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; flex: 1; }`,`#${de} .spro-mb-popover { position: absolute; top: calc(100% + 5px); left: 0; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.2); padding: 6px; }`,`#${de}.spro-mb-embaixo .spro-mb-popover { top: auto; bottom: calc(100% + 5px); }`,`#${de} .spro-mb-lista-estilos { width: 240px; max-height: 240px; overflow-y: auto; overscroll-behavior: contain; }`,`#${de} .spro-mb-grupo-titulo { display: block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--mb-suave); padding: 6px 8px 3px; }`,`#${de} .spro-mb-item-estilo { display: block; box-sizing: border-box; width: 100%; min-height: 28px; margin: 1px 0; text-align: left; border: 0; border-radius: 6px; background: transparent; color: var(--mb-texto); padding: 5px 8px; font: 400 12.5px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`,`#${de} .spro-mb-item-estilo:hover, #${de} .spro-mb-item-estilo:focus-visible { background: var(--mb-hover); }`,`#${de} .spro-mb-item-estilo.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,`#${de} .spro-mb-grade-cores { display: grid; grid-template-columns: repeat(5, 22px); gap: 5px; }`,`#${de} .spro-mb-cor { width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--mb-borda); cursor: pointer; padding: 0; }`,`#${de} .spro-mb-cor-limpar { grid-column: 1 / -1; height: 24px; border-radius: 6px; border: 1px solid var(--mb-borda); background: transparent; color: var(--mb-texto); font-size: 11px; cursor: pointer; }`,`#${de} .spro-mb-alinhar { display: flex; gap: 3px; }`].join(`
`);function pu(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function Gi(e,o,t){try{if(e===5){let n=o?.commands?.get?.(Mo[t].ck5);return{habilitado:!!n?.isEnabled,ativo:!!n?.value}}let r=o?.getCommand?.(Mo[t].ck4);return!r||o.readOnly?{habilitado:!1,ativo:!1}:{habilitado:r.state!==0,ativo:r.state===1}}catch{return{habilitado:!1,ativo:!1}}}function Ki(e){let o=[];try{e?.getStylesSet?.(t=>{Array.isArray(t)&&(o=t)})}catch{}return o.filter(t=>typeof t?.name=="string"&&t.name.trim())}function Vi(e,o){let t={nomes:[],atual:"",habilitado:!1};try{if(e.adaptador.versao===5){let l=o?.commands?.get?.("estilo"),s=pu(o,"EstiloEditing");if(l&&s?.getEstilosPermitidos){let m=o.model.document.selection.anchor?.root?.rootName,y=s.getEstilosPermitidos(m).map(x=>x.nome);return{nomes:y,atual:typeof l.value=="string"?l.value:"",habilitado:!!l.isEnabled&&y.length>0}}let d=o?.commands?.get?.("style"),c=o?.config?.get?.("style.definitions");if(d&&Array.isArray(c)){let m=c.map(x=>x?.name).filter(x=>typeof x=="string"&&!!x),y=Array.isArray(d.value)&&typeof d.value[0]=="string"?d.value[0]:"";return{nomes:m,atual:y,habilitado:!!d.isEnabled&&m.length>0}}return t}let r=Ki(o),a=(e.adaptador.getSelectionParagraph(o)?.getAttribute("class")??"").trim().split(/\s+/)[0]??"",i=a?r.find(l=>l.attributes?.class===a)?.name??a:"";return{nomes:r.map(l=>l.name),atual:i,habilitado:!o?.readOnly&&r.length>0}}catch{return t}}function mu(e,o,t){try{if(e.adaptador.versao===5){let i=o?.commands?.get?.("estilo");if(i)return i.isEnabled?(o.execute("estilo",t),o.editing?.view?.focus?.(),i.value===t):!1;let l=o?.commands?.get?.("style");return l?.isEnabled?(o.execute("style",{styleName:t}),o.editing?.view?.focus?.(),Array.isArray(l.value)&&l.value.includes(t)):!1}if(o?.readOnly)return!1;let r=Ki(o).find(i=>i.name===t);if(!r)return!1;e.adaptador.withEdit(o,()=>e.adaptador.applyStyle(o,r));let n=r.attributes?.class,a=!n||(e.adaptador.getSelectionParagraph(o)?.classList.contains(n)??!1);return a&&e.verifyOpcao("estilosfrequentes")&&uo(t,e.win.localStorage),a}catch{return!1}}function gu(e,o,t,r){if(e.adaptador.versao===5){if(!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled)return;o.execute(t==="fundo"?"fontBackgroundColor":"fontColor",r?{value:r}:{});return}let n=e.win.CKEDITOR?.style;if(!n||o?.readOnly)return;let a=t==="fundo"?"background-color":"color";e.adaptador.withEdit(o,()=>{r?o.applyStyle(new n({element:"span",styles:{[a]:r}})):o.removeStyle(new n({element:"span",styles:{[a]:"#(color)"}},{color:"inherit"}))})}function Wi(e,o,t){try{if(e.adaptador.versao===5)return!!o?.commands?.get?.(t==="fundo"?"fontBackgroundColor":"fontColor")?.isEnabled;let r=t==="fundo"?"BGColor":"TextColor";return!o?.readOnly&&!!e.win.CKEDITOR?.style&&!!(o?.ui?.items?.[r]??o?.ui?.get?.(r))}catch{return!1}}var Yi="http://www.w3.org/2000/svg";function fu(e){let o=e.doc,t=e.adaptador,r=null,n=null,a=null,i=null,l=null,s=!1,d=[],c=new WeakSet,m=!1;function y(){!s||m||(m=!0,setTimeout(()=>{if(m=!1,!!s)try{w()}catch{}},0))}function x(A){if(!(!A||typeof A!="object"||c.has(A)))try{t.on(A,"change",y),c.add(A)}catch{}}function f(A,u){let h=o.createElementNS(Yi,"svg"),b={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":A.traco??"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false"};u&&(b.class=u);for(let[M,T]of Object.entries(b))h.setAttribute(M,T);for(let[M,T]of A.formas){let I=o.createElementNS(Yi,M);for(let[D,L]of Object.entries(T))I.setAttribute(D,L);h.appendChild(I)}return h}function p(A){A.addEventListener("mousedown",u=>{u.preventDefault(),u.stopPropagation()})}function v(A,u,h,b="",M=!1){let T=o.createElement("button");return T.type="button",T.className=`spro-mb-btn${b?` ${b}`:""}`,T.title=A,T.setAttribute("aria-label",A),p(T),T.addEventListener("click",I=>{I.preventDefault(),I.stopPropagation(),T.disabled||h(T)}),u&&T.appendChild(f(u)),M&&T.appendChild(f(mo.seta,"spro-mb-caret")),T}function k(){n?.remove(),n=null}function E(A,u){let h=n?.__ancora===A;if(k(),h||!r)return;let b=o.createElement("div");b.className="spro-mb-popover",b.__ancora=A,p(b),u(b),r.appendChild(b),n=b;let M=Math.max(0,(r.offsetWidth||0)-(b.offsetWidth||0));b.style.left=`${Math.min(A.offsetLeft||0,M)}px`}function C(){if(!a||!i)return;let A=Vi(e,l);a.textContent=A.atual||"Estilo",i.disabled=!A.habilitado}function w(){for(let A of d)A();C()}function S(A){k();let{habilitado:u}=Gi(t.versao,l,A);if(u){try{t.versao===5?l.execute(Mo[A].ck5):l.execCommand(Mo[A].ck4)}catch(h){console.warn("[SEIPro] mini barra:",h)}w()}}function _(A){let u=v(Mo[A].titulo,mo[A],()=>S(A));return u.dataset.comando=A,d.push(()=>{let h=Gi(t.versao,l,A);u.disabled=!h.habilitado,u.classList.toggle("is-active",h.ativo),u.setAttribute("aria-pressed",String(h.ativo))}),u}function j(A){E(A,u=>{let h=o.createElement("div");h.className="spro-mb-lista-estilos",h.setAttribute("role","listbox");let{nomes:b,atual:M}=Vi(e,l),T=e.verifyOpcao("estilosfrequentes")?Ao(b,co(e.win.localStorage)):{frequentes:[],outros:b},I=(D,L)=>{if(L.length){if(D){let P=o.createElement("div");P.className="spro-mb-grupo-titulo",P.textContent=D,h.appendChild(P)}for(let P of L){let R=o.createElement("button");R.type="button",R.className=`spro-mb-item-estilo${P===M?" is-active":""}`,R.setAttribute("role","option"),R.textContent=P,R.title=P,p(R),R.addEventListener("click",B=>{B.preventDefault(),B.stopPropagation(),k(),mu(e,l,P)&&w()}),h.appendChild(R)}}};T.frequentes.length?(I("Mais usados",T.frequentes),I("Demais estilos",T.outros)):I("",T.outros),u.appendChild(h)})}function q(A,u){E(A,h=>{let b=o.createElement("div");b.className="spro-mb-grade-cores";for(let M of u==="fundo"?cu:lu){let T=o.createElement("button");T.type="button",M.valor?(T.className="spro-mb-cor",T.style.backgroundColor=M.valor,T.title=M.nome,T.setAttribute("aria-label",M.nome)):(T.className="spro-mb-cor-limpar",T.textContent=M.nome),p(T),T.addEventListener("click",I=>{I.preventDefault(),I.stopPropagation(),k(),gu(e,l,u,M.valor)}),b.appendChild(T)}h.appendChild(b)})}function z(A){let u=[["left","Alinhar \xE0 esquerda"],["center","Centralizar"],["right","Alinhar \xE0 direita"],["justify","Justificar"]];E(A,h=>{let b=o.createElement("div");b.className="spro-mb-alinhar";for(let[M,T]of u)b.appendChild(v(T,mo[M],()=>{k(),e.win.setAlignText?.(null,M)}));h.appendChild(b)})}function $(){if(r?.isConnected)return r;if(!o.getElementById(Fi)){let D=o.createElement("style");D.id=Fi,D.textContent=uu,(o.head||o.documentElement).appendChild(D)}d.length=0;let A=o.createElement("div");A.id=de,A.setAttribute("data-spro-ui",""),A.setAttribute("role","toolbar"),A.setAttribute("aria-label","Formata\xE7\xE3o r\xE1pida"),p(A);let u=()=>{let D=o.createElement("span");return D.className="spro-mb-sep",D},h=o.createElement("div");h.className="spro-mb-linha",i=v("Estilo do par\xE1grafo",null,D=>j(D),"spro-mb-estilo",!0),a=o.createElement("span"),a.className="spro-mb-estilo-txt",a.textContent="Estilo",i.insertBefore(a,i.firstChild),h.append(i,u(),_("outdent"),_("indent"),u(),_("numberedList"),_("bulletedList"));let b=o.createElement("div");b.className="spro-mb-linha";let M=v("Alinhar texto",mo.justify,D=>z(D),"",!0);d.push(()=>{M.disabled=typeof e.win.setAlignText!="function"});let T=v("Cor de fundo",mo.corFundo,D=>q(D,"fundo"),"",!0),I=v("Cor do texto",mo.corTexto,D=>q(D,"texto"),"",!0);return d.push(()=>{T.disabled=!Wi(e,l,"fundo"),I.disabled=!Wi(e,l,"texto")}),b.append(_("bold"),_("italic"),_("underline"),u(),M,u(),T,I),A.append(h,b),o.body.appendChild(A),r=A,A}function V(){k(),r?.classList.remove("spro-mb-visivel"),s=!1}function G(A,u){l=A,x(A);let h=$();k(),w(),h.classList.add("spro-mb-visivel");let b=e.win.innerWidth||1200,M=e.win.innerHeight||800,T=du(u,h.offsetWidth||268,h.offsetHeight||72,b,M);h.style.left=`${T.left}px`,h.style.top=`${T.top}px`,h.classList.toggle("spro-mb-embaixo",T.top>M/2),s=!0}function Y(A){let u=A===o?e.win.getSelection?.():A.getSelection?.();if(!u||u.rangeCount===0||u.isCollapsed||!String(u).trim())return null;let h=u.anchorNode,b=h?.nodeType===1?h:h?.parentElement??null;if(!b)return null;let M=null,T=null;if(t.versao===5){if(!b.closest(".ck-editor__editable_inline")||b.closest(".ck-read-only, .infra-editor__readonly")||(M=t.getInstance(),!M||t.somenteLeitura(M)))return null}else{if(M=t.getAllInstances().find(R=>t.getBodyContainer(R)?.ownerDocument===A)??null,!M||t.somenteLeitura(M))return null;T=A.defaultView?.frameElement??null}let I=u.getRangeAt(0).getBoundingClientRect?.();if(!I||I.width===0&&I.height===0)return null;let D=T?.getBoundingClientRect?.(),L=D?.left??0,P=D?.top??0;return{ed:M,rect:{left:I.left+L,top:I.top+P,bottom:I.bottom+P,width:I.width,height:I.height}}}return{get elemento(){return r},get visivel(){return s},mostrar:G,ocultar:V,avaliar(A){let u=Y(A);u?G(u.ed,u.rect):V()}}}function bu(e,o,t){let r=n=>!!o.elemento&&!!n&&o.elemento.contains(n);e.addEventListener("mouseup",n=>{r(n.target)||t(e)},!0),e.addEventListener("keyup",n=>{let a=n;if(a.key==="Escape")return o.ocultar();a.shiftKey||(a.ctrlKey||a.metaKey)&&(a.key==="a"||a.key==="A")?t(e):o.visivel&&o.ocultar()},!0),e.addEventListener("mousedown",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0),e.defaultView?.addEventListener("scroll",n=>{o.visivel&&!r(n.target)&&o.ocultar()},!0)}var Zi={id:"mini-toolbar",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("minibarraeditor"))return;let o=e.win;if(o.__sproMiniBarra)return;let t=fu(e);o.__sproMiniBarra=t;let r=null,n=d=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{t.avaliar(d)}catch{t.ocultar()}},su)},a=new WeakSet,i=d=>{!d||a.has(d)||(a.add(d),bu(d,t,n))};if(i(e.doc),e.adaptador.versao===5)return;let l=new WeakSet,s=()=>{for(let d of e.adaptador.getAllInstances())i(e.adaptador.getBodyContainer(d)?.ownerDocument),!l.has(d)&&(l.add(d),e.adaptador.on(d,"contentDom",s))};s()}};function hu(e,o){return`<p class="Texto_Alinhado_Esquerda">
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
`}var Ji='style[data-style="seipro-watermark"]';function vu(e){return!(e.textContent??"").replace(/[\s\u00a0]/g,"")&&!e.querySelector("img, table, hr, .minutaAncora")}function ur(e){if(e.querySelector(".minutaAncora"))return 0;let o=Array.from(e.querySelectorAll(Ji));for(let t of o){let r=t.closest("p");t.remove(),r&&vu(r)&&r.remove()}return o.length}var Xi={id:"minuta-watermark",iniciar(e){let o=e.adaptador,t=e.win,r=null,n=a=>{if(!(o.versao===4&&o.somenteLeitura(a)||o.findInBody(a,Ji).length===0||o.findInBody(a,".minutaAncora").length>0)){if(o.versao===4){let i=o.getBodyContainer(a);i&&o.withEdit(a,()=>ur(i))}else o.transformBodyHtml(a,i=>{let l=e.win.DOMParser??globalThis.DOMParser,s=new l().parseFromString(`<!doctype html><html><body>${i}</body></html>`,"text/html");return ur(s.body),s.body.innerHTML});t.enableButtonSavePro?.()}};for(let a of o.getAllInstances())o.on(a,"change",()=>{r&&clearTimeout(r),r=setTimeout(()=>{r=null;try{n(a)}catch{}},300)})},globais(e){let o=e.adaptador,t=e.win;function r(c,m){let y=e.win.DOMParser??globalThis.DOMParser,x=new y().parseFromString(`<!doctype html><html><body>${c}</body></html>`,"text/html");return m(x.body),x.body.innerHTML}function n(c,m){o.transformBodyHtml(c,y=>r(y,x=>{for(let f of Array.from(x.querySelectorAll(m))){let p=f.closest("p");p?.parentNode?p.parentNode.removeChild(p):f.parentNode?.removeChild(f)}ur(x)}))}function a(){try{let c=t.dadosProcessoPro?.listDocumentos;if(!Array.isArray(c))return null;let m=new URL(e.win.location.href).searchParams.get("id_documento"),y=c.find(x=>x.id_protocolo===m)?.documento;return typeof y=="string"?y:null}catch{return null}}function i(c,m,y="minuta"){let x=o.getInstance();if(!x)return;let p=(a()?.toLowerCase().includes("modelo")??!1)||y==="modelo"?"MODELO":"MINUTA",v=hu(p,m);o.transformBodyHtml(x,k=>v+(k||"")),t.enableButtonSavePro?.()}function l(c){setTimeout(()=>{let m=o.findInBody(c,".minutaAncora")[0];if(!m)return;let y=[0,1,0,1];y.forEach((x,f)=>{setTimeout(()=>{m.style.opacity=String(x)},100*(f+1))}),setTimeout(()=>m.style.removeProperty("opacity"),100*(y.length+1)),m.scrollIntoView?.()},0)}function s(c){let m=o.getInstance(c);if(!m)return;let y=o.findInBody(m,".minutaAncora");if(y.length===0){i(null,"manual");return}let f=y.map(p=>p.textContent??"").join("").includes("MINUTA")?"modelo":"minuta";n(m,".minutaAncora"),i(null,"manual",f),l(m)}function d(){let c=o.getInstance();if(!c)return;a()?.toLowerCase().includes("minuta")?o.findInBody(c,".minutaAncora").length===0&&i(null,"auto"):o.findInBody(c,'.minutaAncora[data-type="auto"]').length>0&&n(c,'.minutaAncora[data-type="auto"]')}return{getMinutaWatermark:s,insertMinutaWatermark:i,insertAutomaticMinutaWatermark:d}}};var xu=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function es(e){let o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!o)return"";let[t,r,n]=[Number(o[1]),Number(o[2]),Number(o[3])],a=new Date(t,r-1,n);return a.getFullYear()!==t||a.getMonth()!==r-1||a.getDate()!==n?"":`${n} de ${xu[r-1]} de ${t}`}function pr(e){let o=v=>re(v),t=v=>v!=="",r=t(e.nome)?`, ${o(Je(e.nome.trim()))}`:"",n=o(e.sobrenome.toUpperCase()),a=t(e.titulo)?`. <strong>${o(Je(e.titulo.trim()))}</strong>`:"",i=t(e.edicao)?`. ${o(e.edicao)}. ed.`:"",l=t(e.local)?`, ${o(Je(e.local.trim()))}`:"",s=t(e.editora)?`: ${o(Je(e.editora.trim()))}`:"",d=t(e.ano)?`, ${o(e.ano)}`:"",c=t(e.volume)?`, v. ${o(e.volume)}`:"",m=t(e.paginas)?`. p.${o(e.paginas)}`:"",y=t(e.link)&&ye(e.link)?`. Dispon\xEDvel em: <a href="${o(e.link)}" target="_blank">&lt;${o(e.link)}&gt;</a>`:"",x=es(e.data),f=x?`. Acesso em: ${x}`:"",p=n+r+a+i+l+s+d+c+m+y+f;return p===""?"":`${p}.`}var gr="ntRodape_item",eo="ntRodape_footer",ts=".ntRodape_item, .ntRodape, .ntRodape_tr",rs='<p class="Tabela_Texto_Alinhado_Esquerda ntRodape_tr">____________________________</p>';function ns(e,o){let t=re(e);return`<p class="Tabela_Texto_Alinhado_Esquerda ntRodape"><a name="footer_${t}" href="#item_${t}" class="anchorRefInternaPro"><span class="ntRodape_footer ancoraSei" data-ntrodape-ref="${t}" data-ntrodape="?" contenteditable="false">[?]</span></a> ${o}</p>`}function as(e){let o=re(e);return`<sup><a href="#footer_${o}" name="item_${o}" class="anchorRefInternaPro"><span class="ntRodape_item ancoraSei" data-ntrodape="?" data-ntrodape-ref="${o}" contenteditable="false">[?]</span></a></sup> `}function is(e,o=new Set){let t=new Map,r=0;for(let i of e)i.tipo==="item"&&(r+=1,t.set(i.ref,r));let n=[],a=[];for(let i of e){if(i.tipo!=="footer")continue;let l=t.get(i.ref);l!==void 0?n.push({ref:i.ref,chave:l}):o.has(i.ref)?n.push({ref:i.ref,chave:Number.isFinite(i.numero)?i.numero:Number.MAX_SAFE_INTEGER}):a.push(i.ref)}return n.sort((i,l)=>i.chave-l.chave),{numeroDe:t,ordem:n.map(i=>i.ref),orfaos:a}}var mr=e=>e.getAttribute("data-ntrodape-ref")??"";function ss(e,o=new Set){let t=Array.from(e.querySelectorAll(`.${gr}[data-ntrodape-ref]`)),r=Array.from(e.querySelectorAll("p.ntRodape")).filter(l=>l.querySelector(`.${eo}[data-ntrodape-ref]`)),n=l=>Number.parseInt(l.querySelector(`.${eo}`)?.getAttribute("data-ntrodape")??"",10),a=is([...t.map(l=>({tipo:"item",ref:mr(l)})),...r.map(l=>({tipo:"footer",ref:mr(l.querySelector(`.${eo}`)),numero:n(l)}))],o);t.forEach((l,s)=>{l.setAttribute("data-ntrodape",String(s+1)),l.textContent=`[${s+1}]`});let i=new Map;for(let l of r){let s=mr(l.querySelector(`.${eo}`)),d=a.numeroDe.get(s),c=l.querySelector(`.${eo}`);d!==void 0&&(c.setAttribute("data-ntrodape",String(d)),c.textContent=`[${d}]`),l.remove(),i.set(s,l)}for(let l of a.ordem){let s=i.get(l);s&&e.append(s)}if(!a.ordem.length)for(let l of e.querySelectorAll(".ntRodape_tr"))l.remove();return a}function ls(e){for(let o of e.querySelectorAll(".ntRodape, .ntRodape_tr"))o.remove();for(let o of e.querySelectorAll(`.${gr}[data-ntrodape-ref]`))(o.closest("sup")??o).remove();for(let o of e.querySelectorAll('a[href^="#footer_"], a[href^="#item_"]'))o.remove()}var os=e=>e.getAttribute?.("htmlSpan")?.classes??[],yu=e=>e.getAttribute?.("htmlPAttributes")?.classes??[];function cs(e,o){let t={itens:[],textos:[],rodapes:[],separadores:[]};for(let r of e.createRangeIn(o).getItems())if(r.is("$textProxy")||r.is("$text")){let n=os(r);n.includes(gr)?(t.itens.push(r),t.textos.push({no:r,tipo:"item"})):n.includes(eo)&&t.textos.push({no:r,tipo:"rodape"})}else if(r.is("element")&&r.parent===o){let n=yu(r);if(n.includes("ntRodape_tr"))t.separadores.push(r);else if(n.includes("ntRodape")){let i=Array.from(e.createRangeIn(r).getItems()).find(l=>(l.is("$textProxy")||l.is("$text"))&&os(l).includes(eo))?.getAttribute("htmlSpan")?.attributes??{};i["data-ntrodape-ref"]&&t.rodapes.push({bloco:r,ref:i["data-ntrodape-ref"],numero:Number.parseInt(i["data-ntrodape"],10)})}}return t}function ku(e,o,t){let r=o.getAttribute("htmlSpan")??{},n=`[${t}]`;if(o.data===n&&r.attributes?.["data-ntrodape"]===String(t))return;let a=Object.fromEntries(o.getAttributes());a.htmlSpan={...r,attributes:{...r.attributes,"data-ntrodape":String(t)}};let i=e.createRangeOn(o),l=i.start;e.remove(i),e.insertText(n,a,l)}function ds(e,o,t=new Set){let r={numeroDe:new Map,ordem:[],orfaos:[]};return e.model.change(n=>{let a=cs(n,o),i=d=>d.getAttribute("htmlSpan")?.attributes?.["data-ntrodape-ref"]??"";r=is([...a.itens.map(d=>({tipo:"item",ref:i(d)})),...a.rodapes.map(d=>({tipo:"footer",ref:d.ref,numero:d.numero}))],t);let l=[],s=0;for(let d of a.textos)if(d.tipo==="item")s+=1,l.push({no:d.no,n:s});else{let c=r.numeroDe.get(i(d.no));c!==void 0&&l.push({no:d.no,n:c})}for(let d of[...l].reverse())ku(n,d.no,d.n);for(let d of r.orfaos){let c=a.rodapes.find(m=>m.ref===d);c&&n.remove(n.createRangeOn(c.bloco))}for(let d of r.ordem){let c=a.rodapes.find(m=>m.ref===d);c&&n.move(n.createRangeOn(c.bloco),n.createPositionAt(o,"end"))}if(!r.ordem.length)for(let d of a.separadores)n.remove(n.createRangeOn(d))}),r}function us(e,o){e.model.change(t=>{let r=cs(t,o),n=[...r.itens,...r.rodapes.map(a=>a.bloco),...r.separadores];for(let a of[...n].reverse())t.remove(t.createRangeOn(a))})}function So(e,o){if(!e?.model||!e.editing||!o)return null;for(let t of Array.from(e.model.document.roots??[]))if(!(!t||t.rootName==="$graveyard"))try{let r=e.editing.view.document.getRoot(t.rootName);if(r&&e.editing.view.domConverter.mapViewToDom(r)===o)return t}catch{}return null}function ps(e,o,t){let r=new Set;for(let n of Array.from(e.model.document.roots??[]))if(!(!n||n===o||n.rootName==="$graveyard"))for(let a of t(e.data.get({rootName:n.rootName})))r.add(a);return r}var Eu='a[href^="#RefPro_"], a[href^="#footer_"], a[href^="#item_"]',ms=new WeakSet,gs=new WeakSet,fr=e=>e.replace(/["\\]/g,"\\$&");function wu(e,o){let t=e.querySelector(`[name="${fr(o)}"], [id="${fr(o)}"]`);if(t)return t;let r=/^(item|footer)_(.+)$/.exec(o);return r?e.querySelector(`.ntRodape_${r[1]}[data-ntrodape-ref="${fr(r[2]??"")}"]`):null}function $e(e){if(e.adaptador.versao!==5)for(let t of e.adaptador.getAllInstances())gs.has(t)||(gs.add(t),e.adaptador.on(t,"contentDom",()=>$e(e)));let o=e.adaptador.versao===5?[e.doc]:e.adaptador.getAllInstances().map(t=>e.adaptador.getBodyContainer(t)?.ownerDocument);for(let t of o)!t||ms.has(t)||(ms.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(Eu);if(!n)return;let a=wu(t,(n.getAttribute("href")??"").slice(1));(a?.closest("p")??a)?.scrollIntoView?.({behavior:"smooth",block:"center"})}))}var Cu=[["nome","nr_Nome"],["sobrenome","nr_Sobrenome"],["titulo","nr_Titulo"],["edicao","nr_Edicao"],["ano","nr_Ano"],["local","nr_Local"],["editora","nr_Editora"],["volume","nr_Volume"],["paginas","nr_Paginas"],["link","nr_Link"],["data","nr_Data"]],fs={id:"nota-rodape",globais(e){let o=e.adaptador,t=p=>X(e.doc,p),r=p=>o.getBodyContainer(p),n=p=>o.findInBody(p,ts).length>0;function a(p,v){let k=o.versao===5?ro(e,v):o.somenteLeitura(p);return k&&o.recusarEscrita(),k}function i(p){let v=e.doc.createElement("div");return v.append(...Ee(e.doc,p)),Array.from(v.querySelectorAll(".ntRodape_item[data-ntrodape-ref]")).map(k=>k.getAttribute("data-ntrodape-ref")??"")}function l(p){if(o.versao===5){let v=So(p,r(p));v&&ds(p,v,ps(p,v,i))}else{let v=r(p);v&&ss(v)}}function s(p){let k=typeof p=="object"&&p!==null&&("model"in p||o.getAllInstances().includes(p))?p:o.getInstance();if(!k)return!1;let E=o.versao===5?So(k,r(k)):null;return o.versao===5&&!E?(t("N\xE3o foi poss\xEDvel localizar o corpo do documento para atualizar as notas."),!1):a(k,E)?!1:(o.withEdit(k,()=>l(k)),!0)}function d(p){let v=p??o.getInstance();if(v){if(!n(v)){t("O documento n\xE3o tem notas de rodap\xE9.");return}s(v)&&($e(e),t("Notas de rodap\xE9 atualizadas com sucesso"))}}function c(p,v){let k=v??o.getInstance();if(!k)return;if(!n(k)){t("O documento n\xE3o tem notas de rodap\xE9.");return}let E=o.versao===5?So(k,r(k)):null;if(o.versao===5&&!E){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para remover as notas.");return}a(k,E)||(o.withEdit(k,()=>{if(o.versao===5)us(k,E);else{let C=r(k);C&&ls(C)}}),t("Notas de rodap\xE9 removidas com sucesso"))}function m(p,v){let k=v??o.getInstance();if(!k||p.trim()==="")return;let E=o.versao===5?So(k,r(k)):null;if(o.versao===5&&!E){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para inserir a nota.");return}if(a(k,E))return;let C=Re(16);o.withEdit(k,()=>{if(o.versao===5){let w=k;w.model.document.selection.getFirstPosition()?.root!==E&&w.model.change(S=>S.setSelection(E,"end"))}o.findInBody(k,".ntRodape_tr").length||o.appendToBody(k,rs),o.appendToBody(k,ns(C,p)),o.insertHtml(k,as(C)),l(k)}),$e(e)}function y(p){let v=k=>(p.querySelector(`#${k}`)?.value??"").toString();return Object.fromEntries(Cu.map(([k,E])=>[k,v(E)]))}function x(p){let v=p??e.doc,k=v.querySelector("#nrABNTResult");k&&k.replaceChildren(...Ee(e.doc,pr(y(v))))}function f(p){let v=p??o.getInstance();if(!v)return;let k=[["livre","Texto livre"],["abnt","Padr\xE3o ABNT"],["atualizar","Atualizar notas"],["remover","Remover notas"]],E=null,C=V=>{E&&(V==="livre"||V==="abnt"?E.removeAttribute("hidden"):E.setAttribute("hidden",""))},w=g("textarea",{id:"textNotaRodape",rows:"4",placeholder:"Digite o texto da nota de rodap\xE9"}),S=(V,G,Y="text",A={})=>F(V,{para:G,largo:A.largo},g("input",{type:Y,id:G,autocomplete:"off",...A.placeholder?{placeholder:A.placeholder}:{}})),_=je({id:"nrABNTResult"},{vazio:"A nota formatada aparece aqui"});_.classList.add("texto");let j=te(se("duas",S("Nome do autor","nr_Nome"),S("Sobrenome do autor","nr_Sobrenome")),S("T\xEDtulo da publica\xE7\xE3o","nr_Titulo"),se("tres",S("Edi\xE7\xE3o","nr_Edicao","number"),S("Ano","nr_Ano","number"),S("Volume","nr_Volume","number")),se("duas",S("Local (cidade)","nr_Local"),S("Editora","nr_Editora")),se("duas",S("P\xE1ginas (inicial-final)","nr_Paginas"),S("Data do acesso","nr_Data","date")),S("Link da publica\xE7\xE3o","nr_Link","text",{placeholder:"https://"}),F("Nota formatada",{},_));j.classList.add("compacto");let q={livre:F("Texto da nota de rodap\xE9",{para:"textNotaRodape"},w),abnt:j,atualizar:g("div",{class:"spro-form"},ce("Atualiza a numera\xE7\xE3o e a ordem das notas de rodap\xE9 que j\xE1 existem no documento."),g("div",{},g("button",{type:"button",id:"btnNrUpdate",class:"spro-botao",onclick:()=>d(v)},"Atualizar notas"))),remover:g("div",{class:"spro-form"},ce("Remove todas as notas de rodap\xE9 do documento. Ctrl+Z desfaz."),g("div",{},g("button",{type:"button",id:"btnNrRemove",class:"spro-botao perigo",onclick:()=>{c(null,v),$.fechar()}},"Remover todas")))},z=Ae("nt",k,q,C);E=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let V=(_.textContent??"").trim()?pr(y(j)):"",G=w.value.trim(),Y=V||re(G).replace(/\r?\n/g,"<br>");if(!Y){t("Digite o texto da nota de rodap\xE9.");return}m(Y,v),$.fechar()}},"Inserir");for(let V of j.querySelectorAll("input"))V.addEventListener("input",()=>x(j)),V.addEventListener("change",()=>x(j));let $=ee(e.doc,{titulo:"Inserir nota de rodap\xE9",largura:640,conteudo:g("div",{class:"spro-form"},z.barra,g("div",{},...z.paineis),g("div",{class:"spro-dialogo-rodape"},E))});z.selecionar("livre"),w.focus({preventScroll:!0})}return{getNotaRodape(p){let v=o.getInstance(p);v&&f(v)},getDialogNotaRodape:()=>{},openDialogNotaRodape:f,removeNtRodape:c,updateNrABNT:x,insertNtRodape:m,updateNtRodape:d,reorderNtRodape:s}},iniciar(e){$e(e)}};function Ko(e,o,t,r){let n=e.adaptador.getInstance(o);if(!n)return;let a=e.adaptador.getSelectionParagraph(n);if(a){if(e.adaptador.somenteLeitura(n)){e.adaptador.recusarEscrita();return}e.adaptador.withEdit(n,()=>{e.adaptador.insertHtmlBefore(n,a,t),r?.(n,a)})}}var Au='<div class="pageBreakPro" style="page-break-after: always"></div>',bs={id:"page-break",globais:e=>({getPageBreak:o=>Ko(e,o,Au)})};var hs="/sei/modulos/pesquisa/",br="frmCheckerProcessoPublicoPro",Mu=60,Su=500;function Iu(e,o,t,r){let n=[];for(let i of e.querySelectorAll("#tblDocumentos tr.infraTrClara")){let l=[...i.querySelectorAll("td")].map(p=>(p.textContent??"").trim()),s=i.querySelector("a.ancoraPadraoAzul")?.getAttribute("onclick")??"",d=/'([^']+)'/.exec(s)?.[1],c=d?`${o}${hs}${d}`:"",m=l[2]??"",y=l[1]??"",x=`${re(m)}&nbsp;(${re(r)}${re(y)})`,f=c===""||!ye(c);n.push({html:f?x:`<a class="ancoraSei" href="${re(c)}" target="_blank">${x}</a>`,rotulo:`${m} (${r}${y})${f?" [documento restrito]":""}`,restrito:f})}let a=(e.querySelector("#tblCabecalho tr.infraTrClara")?.querySelectorAll("td")[1]?.textContent??"").trim();return a&&n.push({html:ye(t)?`<a class="ancoraSei" href="${re(t)}" target="_blank">${re(a)}</a>`:re(a),rotulo:`${a} (o processo)`,restrito:!1}),n}var vs={id:"processo-publico",globais(e){let o=e.adaptador,t=e.win,r=y=>X(e.doc,y),n=()=>e.win.location?.origin??"",a=()=>`${n()}/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`,i=y=>new Promise(x=>setTimeout(x,y)),l=y=>new e.win.DOMParser().parseFromString(y,"text/html");function s(){let y=e.doc.getElementById(br);return y||(y=e.doc.createElement("iframe"),y.id=br,y.setAttribute("style","width:1px;height:1px;position:absolute;top:-100px;display:none;"),y.setAttribute("tabindex","-1"),y.setAttribute("scrolling","no"),e.doc.body.append(y)),y}let d=()=>{try{return e.doc.getElementById(br)?.contentDocument??null}catch{return null}};async function c(y){for(let x=0;x<Mu;x+=1){let f=d(),p=f?y(f):null;if(p)return p;await i(Su)}return null}function m(y){try{t.setParamEditor?.(y)}catch{}let x=o.getInstance(y);if(!x)return;let f=g("input",{type:"text",id:"processoPub",autocomplete:"off",placeholder:"N\xFAmero do processo"});f.value=t.dadosProcessoPro?.listAndamento?.processo??"";let p=g("input",{type:"text",id:"captchaPub",autocomplete:"off",placeholder:"C\xF3digo da imagem"}),v=je({id:"searchPub_captcha"},{vazio:"Carregando o c\xF3digo\u2026"}),k=g("p",{id:"searchPub_result",class:"spro-dica",style:"flex:1;"}),E=g("div",{id:"listaDocPublico",class:"spro-checklist",role:"radiogroup","aria-label":"Documentos do processo"}),C=F("Documentos do processo",{largo:!0},E);C.setAttribute("hidden","");let w=[],S=0,_=g("button",{type:"button",id:"searchPub_search",class:"spro-botao"},he("busca",15),"Pesquisar"),j=g("button",{type:"button",class:"spro-botao primario",disabled:""},"Inserir"),q=(u,h="")=>{k.textContent=h,u?_.setAttribute("disabled",""):_.removeAttribute("disabled")},z=()=>{t.delayCrash=!1,q(!1,"N\xE3o foi poss\xEDvel usar a pesquisa p\xFAblica agora. Tente de novo.")};async function $(){S+=1;let u=S;v.replaceChildren(),p.value="",q(!0,"Carregando o c\xF3digo de verifica\xE7\xE3o\u2026");let h=s();h.src=a();let b=await c(T=>T.querySelector("#seiSearch")?T.querySelector("#lblCaptcha img")?.getAttribute("src")??T.querySelector("#imgCaptcha")?.getAttribute("src")??null:null);if(u!==S)return;if(!b){q(!1,"N\xE3o foi poss\xEDvel carregar a pesquisa p\xFAblica. Tente de novo.");return}let M=g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Outro c\xF3digo","aria-label":"Outro c\xF3digo",onclick:()=>void $()},he("atualizar",15));v.replaceChildren(g("img",{src:b,alt:"C\xF3digo de verifica\xE7\xE3o"}),M),q(!1,""),p.focus({preventScroll:!0})}async function V(){let u=f.value.trim(),h=p.value.trim();if(!u||!h){r("Digite o processo e o c\xF3digo da imagem.");return}t.delayCrash=!0,C.setAttribute("hidden",""),j.setAttribute("disabled",""),q(!0,"Pesquisando\u2026");let b=d();if(!b){q(!1,"A pesquisa p\xFAblica n\xE3o est\xE1 carregada."),t.delayCrash=!1;return}let M=b.querySelector("#txtCaptcha")??b.querySelector("#txtInfraCaptcha"),T=b.querySelector("#txtProtocoloPesquisa");T&&(T.value=u),M&&(M.value=h),b.querySelector("#sbmPesquisar")?.click(),await i(800);let I=await c(D=>D.querySelector("#conteudo a.protocoloNormal")?.getAttribute("href")??null);if(t.delayCrash=!1,!I){q(!1,"Processo n\xE3o encontrado ou c\xF3digo incorreto. Confira e tente com outro c\xF3digo."),$().catch(z);return}await G(`${n()}${hs}${I}`)}async function G(u){try{let h=await(e.fetch??e.win.fetch.bind(e.win))(u),b=l(await h.text());w=Iu(b,n(),u,t.getCitacaoDoc?.()??"SEI n\xBA ")}catch{q(!1,"N\xE3o foi poss\xEDvel ler o processo. Tente de novo.");return}E.replaceChildren(...w.map((h,b)=>fe({name:"docPublico",value:String(b),...b===0?{checked:"checked"}:{}},h.rotulo,"radio"))),C.removeAttribute("hidden"),j.removeAttribute("disabled"),q(!1,w.length?`${w.length} ${w.length===1?"item encontrado":"itens encontrados"}.`:"O processo n\xE3o tem documentos p\xFAblicos.")}_.addEventListener("click",()=>void V().catch(z)),p.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),V().catch(z))}),j.addEventListener("click",()=>{let u=[...E.querySelectorAll("input")].find(b=>typeof b.checked=="boolean"?b.checked:b.hasAttribute("checked")),h=u?w[Number(u.getAttribute("value"))]:void 0;if(!h){r("Escolha o documento a inserir.");return}o.withEdit(x,()=>o.insertHtml(x,h.html)),A.fechar()});let Y=te(F("Processo",{para:"processoPub"},f),se("duas",F("Imagem de verifica\xE7\xE3o",{},v),F("Digite o c\xF3digo da imagem",{para:"captchaPub"},p)),g("div",{class:"spro-barra fim"},k,_),C,g("div",{class:"spro-dialogo-rodape"},j)),A=ee(e.doc,{titulo:"Adicionar link de documento p\xFAblico",largura:640,conteudo:Y,aoFechar:()=>{S+=1,t.delayCrash=!1}});$().catch(z)}return{getCheckerProcessoPublicoPro:s,openDialogProcessoPublicoPro:m}}};function xs(e,o,t){let r=e.jQuery,n=r?.(o).qrcode;if(!r||typeof n!="function")return null;o.replaceChildren();try{r(o).qrcode?.(t)}catch{return o.replaceChildren(),null}return o.querySelector("img, canvas")}var Io={"QrPro-size":"140","QrPro-fill":"#333333","QrPro-background":"#ffffff","QrPro-minversion":"6","QrPro-eclevel":"L","QrPro-quiet":"1","QrPro-radius":"50","QrPro-mode":"0","QrPro-msize":"20","QrPro-mposx":"50","QrPro-mposy":"50","QrPro-font":"Arial","QrPro-fontcolor":"#ff9818"},Tu=[["QrPro-size"," px"],["QrPro-minversion",""],["QrPro-quiet","m\xF3dulo"],["QrPro-radius","%"],["QrPro-msize","%"],["QrPro-mposx","%"],["QrPro-mposy","%"]],Du=["Arial","Helvetica","Times","Times New Roman","Courier","Courier New","Verdana","Tahoma","Impact"],Lu=[["0","Normal"],["1","Etiqueta em faixa"],["2","Etiqueta em caixa"],["3","Imagem em faixa"],["4","Imagem em caixa"]],Pu=[["L","Baixo (7%)"],["M","M\xE9dio (15%)"],["Q","1/4 (25%)"],["H","Alto (30%)"]],ys={id:"qr-code",globais(e){let o=e.adaptador,t=w=>X(e.doc,w),r=w=>e.doc.querySelector(w),n=w=>r(`#${w}`)?.value??"",a=()=>e.win.NAMESPACE_SPRO??"SEI Pro",i=()=>`${e.base}icons/menu/seipro.png`,l=(w,S,_,j)=>vo({id:w,min:S,max:_,step:j,value:Io[w]??""}),s=w=>g("p",{class:"spro-subtitulo"},w);function d(){let w=Mt({id:"optionsQrAdvanced",style:"display:none;"},s("Tamanho e margens"),se("duas",F("Tamanho do QR",{para:"QrPro-size",valor:"140 px"},l("QrPro-size",100,500,50)),F("Vers\xE3o",{para:"QrPro-minversion",valor:"6"},l("QrPro-minversion",1,10,1)),F("Margem de folga",{para:"QrPro-quiet",valor:"1 m\xF3dulo"},l("QrPro-quiet",0,4,1)),F("Raio de canto",{para:"QrPro-radius",valor:"50%"},l("QrPro-radius",0,50,10))),s("Cores"),se("duas",F("Preenchimento",{para:"QrPro-fill"},xo({id:"QrPro-fill",value:Io["QrPro-fill"]??""})),F("Fundo",{para:"QrPro-background"},xo({id:"QrPro-background",value:Io["QrPro-background"]??""}),fe({id:"QrPro-background-transparent"},"Fundo transparente"))),s("Corre\xE7\xE3o e modo"),se("duas",F("Corre\xE7\xE3o de erros",{para:"QrPro-eclevel"},g("select",{id:"QrPro-eclevel"},...Pu.map(([_,j])=>g("option",{value:_},j)))),F("Modo",{para:"QrPro-mode"},g("select",{id:"QrPro-mode"},...Lu.map(([_,j])=>g("option",{value:_},j))))),g("div",{class:"QrMode-etiqueta QrMode-imagem",style:"display:none;"},se("tres",F("Tamanho da etiqueta",{para:"QrPro-msize",valor:"20%"},l("QrPro-msize",0,40,1)),F("Posi\xE7\xE3o X",{para:"QrPro-mposx",valor:"50%"},l("QrPro-mposx",0,100,1)),F("Posi\xE7\xE3o Y",{para:"QrPro-mposy",valor:"50%"},l("QrPro-mposy",0,100,1)))),g("div",{class:"QrMode-etiqueta",style:"display:none;"},se("tres",F("Nome da fonte",{para:"QrPro-font"},g("select",{id:"QrPro-font"},...Du.map(_=>g("option",{value:_},_)))),F("Cor da fonte",{para:"QrPro-fontcolor"},xo({id:"QrPro-fontcolor",value:Io["QrPro-fontcolor"]??""})),F("Etiqueta",{para:"QrPro-label"},g("input",{id:"QrPro-label",type:"text",value:a()})))),g("div",{class:"QrMode-imagem",style:"display:none;"},F("Imagem",{para:"QrPro-image",dica:"A imagem entra no QR conforme o modo escolhido."},g("input",{id:"QrPro-image",type:"file",accept:"image/*"})),g("img",{id:"QrPro-img-buffer",style:"display:none",src:i(),alt:""}))),S=Oe("Restaurar padr\xF5es",()=>m(),{id:"QrPro-reset"});return S.style.display="none",g("div",{id:"qrCodeLab",class:"spro-form spro-lateral"},je({id:"qrCodeResult"},{vazio:"A pr\xE9via do QR aparece aqui",xadrez:!1}),g("div",{class:"spro-barra"},Oe("Op\xE7\xF5es avan\xE7adas",()=>c(),{id:"toggleOptionsQR",expansivel:!0}),S),w)}function c(){let w=r("#optionsQrAdvanced");if(!w)return;w.style.display=w.style.display==="none"?"":"none";let S=r("#qrCodeLab");w.style.display===""?S?.setAttribute("data-aberto",""):S?.removeAttribute("data-aberto");let _=r("#QrPro-reset");_&&(_.style.display=w.style.display)}function m(){for(let[j,q]of Object.entries(Io)){let z=r(`#${j}`);z&&(z.value=q)}let w=r("#QrPro-label");w&&(w.value=a());let S=r("#QrPro-background-transparent");S&&(S.checked=!1,S.removeAttribute("checked")),r("#QrPro-img-buffer")?.setAttribute("src",i());let _=r("#qrCodeLab");_&&Ke(_),k()}function y(w){r("#tipQrCodeUrl")?.remove();let S=r("#qrCodeResult");if(w===""||!ye(w)||w.length<=50||!S)return;let _=g("div",{id:"tipQrCodeUrl",class:"spro-aviso-inline"},g("span",{},"Endere\xE7o longo deixa o QR denso e dif\xEDcil de ler."),Oe("Gerar link curto",()=>f()));S.before(_)}function x(w){let S=r("#qrCodeText");S&&(S.value=w),k()}function f(){let w=n("qrCodeText").trim(),S=e.win.ajaxTinyUrl;if(typeof S!="function"){t("O servi\xE7o de link curto n\xE3o est\xE1 dispon\xEDvel.");return}Promise.resolve(S(w,"","setinput")).catch(()=>t("Erro: n\xE3o foi poss\xEDvel gerar o link curto"))}function p(){let w=r("#qrCodeLab");if(w)for(let[S,_]of Tu){let j=n(S);Ye(w,S,_==="m\xF3dulo"?`${j} ${j==="1"?"m\xF3dulo":"m\xF3dulos"}`:`${j}${_}`)}}function v(w){let S=_=>Number.parseInt(n(_),10);return{render:"image",ecLevel:n("QrPro-eclevel"),minVersion:S("QrPro-minversion"),fill:n("QrPro-fill"),background:r("#QrPro-background-transparent:checked")?null:n("QrPro-background"),text:w,size:S("QrPro-size"),radius:S("QrPro-radius")*.01,quiet:S("QrPro-quiet"),mode:S("QrPro-mode"),mSize:S("QrPro-msize")*.01,mPosX:S("QrPro-mposx")*.01,mPosY:S("QrPro-mposy")*.01,label:n("QrPro-label"),fontname:n("QrPro-font"),fontcolor:n("QrPro-fontcolor"),image:r("#QrPro-img-buffer")}}function k(){let w=r("#qrCodeResult");if(!w)return;w.replaceChildren(),w.classList.toggle("xadrez",r("#QrPro-background-transparent:checked")!==null);for(let j of e.doc.querySelectorAll(".QrMode-etiqueta, .QrMode-imagem"))j.style.display="none";p();let S=n("QrPro-mode");if(S==="1"||S==="2")for(let j of e.doc.querySelectorAll(".QrMode-etiqueta"))j.style.display="";else if(S==="3"||S==="4")for(let j of e.doc.querySelectorAll(".QrMode-imagem"))j.style.display="";let _=n("qrCodeText");_!==""&&!xs(e.win,w,v(_))&&t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),y(_)}function E(w,S){let _=S??o.getInstance();if(!_)return!1;let j=r("#qrCodeResult img")?.getAttribute("src")??"";return/^data:image\/(png|jpeg|gif|webp);base64,/i.test(j)?o.somenteLeitura(_)?(o.recusarEscrita(),!1):(o.withEdit(_,()=>o.insertHtml(_,`<img src="${re(j)}" alt="${re(w)}">`)),!0):(t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),!1)}function C(w){let S=w??o.getInstance();if(!S)return;let _=g("input",{type:"text",id:"qrCodeText",placeholder:"Endere\xE7o, texto ou qualquer dado",autocomplete:"off"}),j=(o.getSelectedText(S)||String(e.win.getSelection?.()??"")).trim();j&&(_.value=j),_.addEventListener("input",()=>k()),_.addEventListener("change",()=>k());let q=d();for(let $ of["input","change"])q.querySelector("#optionsQrAdvanced")?.addEventListener($,()=>k());q.querySelector("#QrPro-image")?.addEventListener("change",$=>{let V=$.target.files?.[0];if(!V)return;let G=new FileReader;G.onload=()=>{let Y=String(G.result??"");if(!/^data:image\//i.test(Y)){t("Escolha um arquivo de imagem.");return}r("#QrPro-img-buffer")?.setAttribute("src",Y);let A=r("#QrPro-mode");A&&(A.value="4"),setTimeout(k,200)},G.readAsDataURL(V)});let z=ee(e.doc,{titulo:"Gerar C\xF3digo QR",largura:760,conteudo:te(F("Texto a codificar",{para:"qrCodeText"},_),q,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let $=_.value.trim();if(!$){t("Digite o texto a codificar");return}E($,S)&&z.fechar()}},"Inserir")))});j&&k()}return{getQrCode(w){let S=o.getInstance(w);S&&C(S)},getDialogQrCode:()=>{},openDialogQrCode:C,buildHtmlQrCodeLab:d,resetOptionsQR:m,toggleOptionsQR:c,tipQrCodeUrl:y,setInputTinyUrl:x,convertTinyURL:f,updateQrCode:k,setQrCode:E}}};var ks=5,Es=5,ws=49,Ie=(e,o)=>Number.parseInt(e?.getAttribute(o)??"",10);function Nu(e,o){let t=e?.closest(".cke_toolgroup")?.querySelector(".divQuickTable");if(t)return t;let r=e?.closest(".ck-toolbar__items")?.querySelector(".divQuickTable");if(r)return r;for(let n=e?.previousElementSibling??null;n;n=n.previousElementSibling)if(n.classList.contains("divQuickTable"))return n;return o.querySelector(".divQuickTable")}var Cs={id:"quick-table",globais(e){let o=e.adaptador;function t(){for(let c of e.doc.querySelectorAll(".divQuickTable"))c.replaceChildren(),Ho(c);for(let c of e.doc.querySelectorAll(".getQuickTableButtom"))c.classList.add("cke_button_off"),c.classList.remove("cke_button_on")}function r(c){if(!c)return;let m=Ie(c,"data-row"),y=Ie(c,"data-col"),x=c.closest("table");if(!x)return;for(let v of x.querySelectorAll("td"))v.classList.remove("td_hover");let f=()=>[...x.querySelectorAll("tr")];if(m>=3&&Ie(f().at(-1)?.querySelector("td"),"data-row")>m+1&&(f().at(-1)?.remove(),x.setAttribute("data-row",String(Ie(x,"data-row")-1))),y>=3&&Ie(f().at(-1)?.lastElementChild,"data-col")>y+1){for(let v of f())v.lastElementChild?.remove();x.setAttribute("data-col",String(Ie(x,"data-col")-1))}for(let v of x.querySelectorAll("td"))Ie(v,"data-row")<=m&&Ie(v,"data-col")<=y&&v.classList.add("td_hover");let p=c.closest(".divQuickTable")?.querySelector(".quickTableInfo");if(p&&(p.textContent=`Tabela ${m+1}x${y+1}`),m===Ie(x,"data-row")&&m<ws){let v=f().at(-1)?.cloneNode(!0);v&&(v.querySelectorAll("td").forEach((k,E)=>{k.setAttribute("data-row",String(m+1)),k.setAttribute("data-col",String(E)),k.classList.remove("td_hover")}),(x.querySelector("tbody")??x).append(v),x.setAttribute("data-row",String(m+1)))}if(y===Ie(x,"data-col")&&y<ws){for(let v of f()){let k=v.lastElementChild?.cloneNode(!0);k&&(k.setAttribute("data-col",String(y+1)),k.classList.remove("td_hover"),v.append(k))}x.setAttribute("data-col",String(y+1))}}function n(){let c=e.doc,m=c.createDocumentFragment(),y=c.createElement("div");y.className="quickTableInfo",y.textContent="Inserir Tabela";let x=c.createElement("table");x.setAttribute("data-row",String(ks-1)),x.setAttribute("data-col",String(Es-1));for(let p=0;p<ks;p+=1){let v=c.createElement("tr");for(let k=0;k<Es;k+=1){let E=c.createElement("td");E.setAttribute("data-row",String(p)),E.setAttribute("data-col",String(k)),v.append(E)}x.append(v)}let f=p=>r(p.target?.closest("td")??null);return x.addEventListener("mouseover",f),x.addEventListener("mouseout",f),x.addEventListener("click",p=>{let v=p.target?.closest("td");v&&d(v)}),m.append(y,x),m}function a(c){if(!c)return;let m=Nu(c,e.doc);c.classList.contains("cke_button_on")?(t(),c.classList.add("cke_button_off"),c.classList.remove("cke_button_on")):(m&&(m.replaceChildren(n()),Bo(m)),c.classList.remove("cke_button_off"),c.classList.add("cke_button_on"))}function i(c){let m=c?.closest(".ck-toolbar__items, .cke_toolbox, .cke"),y=m?[...m.querySelectorAll(".getTablestylesButtom")]:[];y.length||(y=[...e.doc.querySelectorAll(".getTablestylesButtom")]);for(let x of y)x.classList.remove("cke_button_disabled")}function l(c,m){let y='<table border="1" cellspacing="1" cellpadding="1" style="border-collapse:collapse; border-color:#646464;margin-left:auto; margin-right:auto; width:80%;">';y+="  <tbody>";for(let x=0;x<=c;x+=1){y+="      <tr>";for(let f=0;f<=m;f+=1)y+='          <td><p class="Tabela_Texto_Alinhado_Esquerda" ><br></p></td>';y+="      </tr>"}return`${y}  </tbody></table>`}function s(c,m){let y=m?m.nextElementSibling:o.getBodyContainer(c)?.lastElementChild,x=y?.tagName==="TABLE"?y.querySelector("td p"):null;if(!x)return;let f=x.ownerDocument,p=f.defaultView?.getSelection?.();if(!p)return;let v=f.createRange();v.setStart(x.firstChild??x,0),v.collapse(!0),p.removeAllRanges(),p.addRange(v)}function d(c){let m=o.getInstance(c);if(!m){t();return}let y=l(Ie(c,"data-row"),Ie(c,"data-col")),x=o.getSelectionParagraph(m);o.withEdit(m,()=>{if(!x)return o.insertHtml(m,y);let f=x.nextElementSibling;f?o.insertHtmlBefore(m,f,y):o.appendToBody(m,y)}),t(),i(c),s(m,x)}return{getQuickTable:a,quickTableOver:r,hideQuickTable:t,quickTableClick:d}}};function Zo(e,o,t,r,n){let a=e.adaptador;if(a.versao===5){let l=Le(o,t);return l&&ro(e,l)?(a.recusarEscrita(),!1):t.id?!0:!!e.win.SeiProGhs?.setAtributos(t,{id:r},o)}if(a.somenteLeitura(o))return a.recusarEscrita(),!1;if(n)for(let l of t.querySelectorAll(`a.${n}`))l.remove();let i=t.ownerDocument.createElement("a");return i.setAttribute("name",r),n&&(i.className=n),t.prepend(i),!0}function Jo(e,o,t=!1){if(t&&e.id)return e.id;let r=e.querySelector(`a[name^="${o}"]`);return r?r.getAttribute("name"):e.id?.startsWith(o)?e.id:null}var _u=[1,2,3,4],hr=["Paragrafo_Numerado_Nivel","Item_Nivel"];function As(e){let o=hr.map(()=>[0,0,0,0]);return e.map(({classe:t})=>{if(t==="sessionBreakPro"){for(let r of o)r.fill(0);return{item:""}}for(let r=0;r<hr.length;r+=1)for(let n of _u){if(t!==`${hr[r]}${n}`)continue;let a=o[r];a[n-1]=(a[n-1]??0)+1;for(let i=n;i<4;i+=1)a[i]=0;return{item:a.slice(0,n).join(".")}}return{item:""}})}var go="RefPro_",Ru="refpro",Ms=(e,o,t)=>`[${o||e.trim()===""?"":`${e.trim()} `}${t}]`,Ss={id:"ref-interna",globais(e){let o=e.adaptador,t=c=>X(e.doc,c);function r(c){let m=c??o.getInstance();if(!m)return!1;let y=o.findInBody(m,"p");if(!y.length)return!1;let x=As(y.map(p=>({classe:(p.getAttribute("class")??"").trim()}))),f=[];return y.forEach((p,v)=>{let k=x[v]?.item;if(!k)return;let E=Jo(p,go,o.versao===5),C=E?.startsWith(go)?E.slice(go.length):E??Re(16);f.push({ref:C,nome:E??`${go}${C}`,item:k,text:p.textContent??"",ancorado:!!E,el:p})}),f}function n(c,m){let y=new Set(m.filter(x=>x.ancorado&&!x.nome.startsWith(go)).map(x=>x.nome));return o.findInBody(c,'a[href^="#"]').filter(x=>(x.getAttribute("href")??"").startsWith(`#${go}`)||y.has((x.getAttribute("href")??"").slice(1))&&/^\[[^\]]*\d[^\]]*\]$/.test((x.textContent??"").trim()))}function a(c,m,y){let x=r(c),f=[];if(!x)return{mudar:f,perdidas:0};let p=n(c,x);if(!p.length)return{mudar:f,perdidas:0};let v=new Map(x.filter(E=>E.ancorado).map(E=>[E.nome,E.item])),k=0;for(let E of p){let C=v.get((E.getAttribute("href")??"").slice(1));if(C===void 0){k+=1;continue}let w=Ms(m,y,C);(E.textContent??"")!==w&&f.push({a:E,texto:w})}return{mudar:f,perdidas:k}}function i(c,m,y){let{mudar:x,perdidas:f}=a(c,m,y),p=0;return x.length&&o.withEdit(c,()=>p=sr(e,x)),{atualizadas:p,perdidas:f,recusadas:x.length-p}}function l(c,m,y){let x,f,p;typeof c=="string"||c===void 0?(x=o.getInstance(),f=c??"",p=m===!0):(x=c,f=typeof m=="string"?m:"",p=y===!0),x&&i(x,f,p)}function s(c){let m=o.getInstance(c);if(!m)return;let y=r(m);if(!y||y.length===0){t("O documento n\xE3o tem par\xE1grafos numerados para referenciar.");return}let x=g("input",{type:"text",id:"prefixo",placeholder:"ex.: item, par\xE1grafo, art.",autocomplete:"off"}),f=g("input",{type:"checkbox",id:"hidePrefix"}),p=g("label",{class:"spro-caixa"},f,g("span",{},"N\xE3o utilizar prefixo")),v=g("select",{id:"selectRef",multiple:"multiple",size:String(Math.min(8,Math.max(4,y.length)))},...y.map(C=>{let w=C.text.trim(),S=w.replace(/^(.{50}[^\s]*)[\s\S]*/,"$1");return g("option",{value:`${C.ref}-${C.item}`},`${C.item}. ${S}${S.length<w.length?"...":""}`)})),k=()=>f.matches(":checked")||x.value.trim()==="",E=ee(e.doc,{titulo:"Inserir refer\xEAncia interna",largura:640,conteudo:te(F("Prefixo",{para:"prefixo"},x,p),F("Par\xE1grafos numerados",{para:"selectRef",dica:"Selecione um ou mais (Ctrl ou Shift para v\xE1rios)."},v),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>{let{perdidas:C,recusadas:w}=i(m,x.value,k());$e(e),!w&&t(C?`Refer\xEAncias atualizadas. ${C} apontam para par\xE1grafos que n\xE3o existem mais.`:"Refer\xEAncias atualizadas com sucesso")}},"Atualizar refer\xEAncias"),g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let C=y.filter(w=>[...v.querySelectorAll("option")].some(S=>S.value===`${w.ref}-${w.item}`&&S.selected));if(!C.length){t("Selecione ao menos um par\xE1grafo numerado.");return}d(m,C,x.value,k())&&E.fechar()}},"Inserir")))})}function d(c,m,y,x){if(o.somenteLeitura(c))return o.recusarEscrita(),!1;let f=m.filter(E=>E.el.isConnected);if(!f.length)return t("Os par\xE1grafos escolhidos n\xE3o existem mais no documento."),!1;let p=f.map(E=>`<a href="#${re(E.nome)}" class="ancoraSei refInternaPro anchorRefInternaPro" contenteditable="false">${re(Ms(y,x,E.item))}</a>`),v=p.length>1?`${p.slice(0,-1).join(", ")} e ${p.at(-1)}`:p[0]??"",k=!1;return o.withEdit(c,()=>{let{mudar:E}=a(c,y,x);E.length&&sr(e,E);for(let C of f)if(!C.ancorado&&!Zo(e,c,C.el,C.nome,Ru))return;o.insertHtml(c,` ${v} `),k=!0}),$e(e),k}return{getRefInterna:s,updateRefsInternas:l,getNiveisParagrafos:r,clickScroolToRef:()=>$e(e)}},iniciar(e){$e(e)}};var Ou={fundo:"#F0F8FF",texto:"#0000FF",tag:"u"},zu={fundo:"#FFF0F5",texto:"#FF0000",tag:"s"},fo=e=>e==="add"?Ou:zu,qu="position:fixed;z-index:2147483000;padding:10px;background:#fff;border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2);text-align:left;",$u=new Set(["Shift","Meta","Control","Alt","AltGraph","CapsLock","NumLock","ScrollLock","Escape","ContextMenu","Dead","Unidentified","Process","Home","End","PageUp","PageDown","Insert"]),ju="Nenhuma revis\xE3o identificada neste documento.",Bu="Revis\xF5es realizadas com sucesso",Hu="No editor do SEI 5, o rastreio autom\xE1tico de altera\xE7\xF5es ao digitar ainda n\xE3o est\xE1 dispon\xEDvel. Selecione um trecho antes de digitar para registrar a revis\xE3o, ou use o gerenciador de revis\xF5es.";function vr(){let e=new Date,o=t=>String(t).padStart(2,"0");return`${o(e.getDate())}/${o(e.getMonth()+1)}/${e.getFullYear()} ${o(e.getHours())}:${o(e.getMinutes())}`}function Xo(e){let o=e.parentNode;o&&(o.insertBefore(e.ownerDocument.createTextNode(e.textContent??""),e),o.removeChild(e))}function Is(e){let o=e.previousElementSibling;o?.classList?.contains("reviewSP")&&o.parentNode?.removeChild(o)}function oo(e){e.parentNode?.removeChild(e)}function Qu(e,o){for(let a of[...e.querySelectorAll(".reviewDisplayPro")])oo(a);let t=o.mode;if(t==="acceptAll"||t==="rejectAll"){for(let a of[...e.querySelectorAll(".reviewSeiPro")]){let i=a.getAttribute("data-review");i==="add"?(Is(a),t==="acceptAll"?Xo(a):oo(a)):i==="delete"&&(t==="acceptAll"?oo(a):Xo(a))}return}if(t!=="accept"&&t!=="reject")return;let r=[...e.querySelectorAll("span[data-id-review]")].find(a=>a.getAttribute("data-id-review")===String(o.idReview));if(!r)return;let n=(r.getAttribute("data-review")??o.type)==="add";n&&Is(r),t==="accept"?n?Xo(r):oo(r):n?oo(r):Xo(r)}var Fu=new Set(["P","SPAN","B","I","U","S","STRONG","EM","BR","SUB","SUP","DEL","INS"]),Uu=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","BASE","FORM","SVG","MATH","TEMPLATE","NOSCRIPT"]),Gu=new Set(["class","style"]);function Vu(e){for(let o of[...e.querySelectorAll(".reviewDisplayPro")])oo(o);for(let o of[...e.querySelectorAll("*")]){if(!o.parentNode)continue;let t=o.tagName.toUpperCase();Uu.has(t)?oo(o):Fu.has(t)||o.replaceWith(...o.childNodes)}for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes]){let r=t.name.toLowerCase(),n=r==="style"&&/url\s*\(|expression|javascript:|@import/i.test(t.value);(!Gu.has(r)||n)&&o.removeAttribute(t.name)}}var Ts=new WeakMap,Wu=e=>{let o=Ts.get(e);if(o)return o;let t={balao:null,gerenciador:null,instrumentados:new WeakSet,avisouCk5:!1,mousedownLigado:!1};return Ts.set(e,t),t};function Ds(e){let o=e.adaptador,t=Wu(e),r=e.win,n=e.doc,a=N=>X(n,N),i=()=>{let N=r.getOptionsPro?.("usuarioSistema");return typeof N=="string"?N:""},l=N=>new e.win.DOMParser().parseFromString(`<!doctype html><html><body>${N}</body></html>`,"text/html");function s(N,O,H){let W=N.comment??"",U=String(N.id_review),K=String(N.type),ne=fo(K),ie=N.html?typeof N.html=="string"?Ee(n,N.html):N.html:null,ge=(Te,Ce,to,nl,al)=>{let at=g("span",{class:"action",role:"button",tabindex:"0",style:`float:right;font-size:80%;margin-left:10px;cursor:pointer;color:${Ce};`,...H?{}:{"data-spro-click":"parent.removeReviewPro"},"data-readonly":String(O),"data-id-review":U,"data-mode":Te,"data-type":K,title:nl},he(al,14,n),` ${to}`);return H&&(at.addEventListener("click",()=>H.decidir(Te,U,K,O)),at.addEventListener("keydown",Dr=>{let Lr=Dr.key;(Lr==="Enter"||Lr===" ")&&(Dr.preventDefault(),H.decidir(Te,U,K,O))})),at},xe=W===""?O?"Nenhum coment\xE1rio":"Adicionar coment\xE1rio":W,ke=Te=>{let Ce=g("span",{style:"color:#777;font-size:90%;display:block;font-style:italic;margin:10px 0 5px 0;padding:5px;border-radius:5px;",...Te?{"data-info":W===""?"new":"update",...H?{}:{"data-spro-click":"parent.addCommentReviewPro"}}:{}},he("nota",14,n)," ",g("span",{class:"commentReview info",style:"padding:3px;"},xe));return Te&&H&&Ce.addEventListener("click",()=>H.comentar(Ce)),Ce},Ue=i()===N.user&&!O;return g("div",{class:"reviewDisplayPro",unselectable:"on"},g("span",{contenteditable:"false"},N.text?g("span",{style:"margin:5px;display:block;"},g("span",{style:`background-color:${ne.fundo};`},g(ne.tag,{style:`color:${ne.texto};`},N.text))):null,ie?g("div",{class:"textReview","data-spro-tip":"Clique para rolar at\xE9 o texto",...H?{onclick:()=>H.rolar(U)}:{"data-spro-click":"scroolToReview","data-spro-args":JSON.stringify([U])}},...ie):null,g("span",{style:"color:#777;font-size:90%;margin-left:5px;"},he("pessoa",14,n),g("span",{class:"info"})," ",g("strong",{class:"title-reviewtip",title:N.user},N.user)),g("span",{style:"color:#777;font-size:80%;margin-left:10px;font-style:italic;"},he("relogio",13,n),` ${N.date}`),ge("accept","#9CB639","Aceitar","Aceitar revis\xE3o","check"),ge("reject","#E46E64","Rejeitar","Rejeitar revis\xE3o","cancelar"),Ue?ke(!0):W===""&&!O?null:ke(!1)))}function d(N){return{date:N.getAttribute("data-date-review")??"",id_review:N.getAttribute("data-id-review")??"",type:N.getAttribute("data-review")??"",user:N.getAttribute("data-user-review")??"",comment:N.getAttribute("data-comment")??"",text:!1}}function c(N,O){return o.somenteLeitura(N)?(o.recusarEscrita(),!1):(o.versao===4?o.withEdit(N,()=>o.transformBodyHtml(N,O)):o.transformBodyHtml(N,O),!0)}function m(N,O){let H=l(N).body;return O(H),H.innerHTML}function y(N){let O=t.balao;if(O){if(!N){let H=!1;try{H=O.el.matches(":hover")}catch{H=!1}if(H)return}O.el.remove(),t.balao=null}}function x(N,O){y(!0);let H=N?.closest?.("span.reviewSeiPro");if(!H)return;let W={rolar:ne=>q(ne),decidir:(ne,ie,ge,xe)=>S({mode:ne,idReview:ie,type:ge,readonly:xe}),comentar:ne=>k(ne)},U=s(d(H),!1,W);U.setAttribute("style",qu),n.body.append(U),t.balao={el:U,marca:H};let K=H.getBoundingClientRect?.();if(K){let ne=H.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),ie=U.getBoundingClientRect?.().width??0,ge=Math.max(8,Math.min(K.left+(ne?.left??0),(e.win.innerWidth||0)-ie-8));U.style.left=`${ge}px`,U.style.top=`${K.bottom+(ne?.top??0)+4}px`,U.style.setProperty("margin","0","important")}}function f(N){y(!1)}function p(N,O){O!==""?(N.setAttribute("data-comment",O.replace(/(\r\n|\n|\r)/gm," ")),N.setAttribute("data-date-review",vr())):N.removeAttribute("data-comment")}function v(N){let O=o.getInstance(N);if(!O)return;if(o.versao!==5){o.saveSnapshot(O);return}let H=N.getAttribute("data-id-review")??"",W=N.getAttribute("data-comment"),U=N.getAttribute("data-date-review");c(O,K=>m(K,ne=>{let ie=[...ne.querySelectorAll("span[data-id-review]")].find(ge=>ge.getAttribute("data-id-review")===H);ie&&(W!==null?(ie.setAttribute("data-comment",W),U!==null&&ie.setAttribute("data-date-review",U)):ie.removeAttribute("data-comment"))}))}function k(N){let O=N.querySelector(".commentReview");if(!O)return;let H=o.getInstance(N);if(H&&o.somenteLeitura(H)){o.recusarEscrita();return}let W=(t.balao?.el.contains(N)?t.balao.marca:null)??N.closest(".reviewSeiPro");if(!W||(N.getAttribute("data-info")==="new"&&(O.textContent=""),O.setAttribute("contenteditable","true"),O.focus?.(),O.getAttribute("data-spro-edicao")))return;O.setAttribute("data-spro-edicao","sim");let U=()=>{let K=(O.textContent??"").trim();N.setAttribute("data-info",K!==""?"update":"new"),p(W,K)};O.addEventListener("keydown",K=>{if(K.key==="Enter"){K.preventDefault(),O.blur?.();return}setTimeout(U,100)}),O.addEventListener("blur",()=>{U(),v(W)})}function E(N){N&&k(N)}function C(N){let O=n.querySelector("#boxReviews");O&&(O.replaceChildren(g("div",{class:"spro-nota"},g("label",{},N))),n.querySelector("#reviewBarra")?.setAttribute("hidden",""))}function w(N,O,H){let W=O??o.getInstance(N);if(!W)return;let U=H??{mode:N?.getAttribute("data-mode")??void 0,idReview:N?.getAttribute("data-id-review")??void 0,type:N?.getAttribute("data-type")??void 0,readonly:N?.getAttribute("data-readonly")==="true"};if(y(!0),!c(W,ne=>m(ne,ie=>Qu(ie,U))))return;if(U.mode==="acceptAll"||U.mode==="rejectAll"){if(!n.querySelector("#boxReviews"))return;C(Bu);let ne=t.gerenciador;setTimeout(()=>{ne&&t.gerenciador===ne&&ne.fechar()},3e3)}else U.readonly&&J()}function S(N){let O=o.getInstance();O&&w(null,O,N)}function _(N){let O=o.getInstance(N);O&&w(N,O)}function j(N){for(let O of o.getAllInstances()){let H=o.findInBody(O,".reviewSeiPro").find(W=>W.getAttribute("data-id-review")===N);if(H)return H}return null}function q(N){let O=j(String(N));if(!O)return;let H=n.getElementById("divEditores");if(o.versao===4&&H?.scrollTo){let W=O.closest("p")??O,U=W.getBoundingClientRect?.();if(U){H.scrollTo({top:U.top+(W.ownerDocument.defaultView?.pageYOffset??0)+200,behavior:"smooth"});return}}O.scrollIntoView?.({behavior:"smooth",block:"center"})}function z(N,O,H,W=!0){let U=fo(N);return g("span",{"data-review":N,class:"reviewSeiPro","data-id-review":O,"data-date-review":vr(),"data-user-review":i(),style:`background-color:${U.fundo};`},...W?[g(U.tag,{style:`color:${U.texto};`},...H)]:H)}function $(N,O,H,W,U,K){let ne=Re(8);if(H==="change"){if(o.versao===4){let to={"data-review":O,"data-user-review":i(),"data-date-review":vr(),"data-id-review":ne,class:"reviewSeiPro"};o.applyStyle(N,{element:"span",attributes:{...to,style:`background-color: ${fo(O).fundo}`}}),o.applyStyle(N,{element:fo(O).tag,attributes:{...to,style:`color:${fo(O).texto}`}});return}let ke=o.getSelectedHtml(N),Ue=fo(O),Te=ke?Ee(n,ke):[g(Ue.tag,{style:`color:${Ue.texto};`})],Ce=z(O,ne,Te,!1);o.withEdit(N,()=>o.insertHtml(N,Ce.outerHTML));return}let ie=z(O,ne,[n.createTextNode(W)]),ge=U?'<span class="reviewSP">&nbsp;</span> ':"",xe=K?`${g("p",{class:K},ie).outerHTML} `:ie.outerHTML+ge;o.withEdit(N,()=>o.insertHtml(N,xe))}function V(N,O,H,W,U){let K=o.getInstance();K&&$(K,N==="delete"?"delete":"add",O==="change"?"change":"insert",H??"",W??!1,U??!1)}let G=()=>[...n.querySelectorAll(".getReviewButton")],Y=()=>G().some(N=>N.classList.contains("cke_button_on"));function A(N){let O=N,H=typeof O.getSelection=="function"?O.getSelection():null;return H&&typeof H.getRanges=="function"&&typeof O.createRange=="function"?O:null}let u=()=>e.win.CKEDITOR??{};function h(N){let O=N.getSelection()?.getRanges()??[],H=O[O.length-1];if(!H||!N.createRange)return null;let W=N.createRange();return W.setStart(H.endContainer,H.endOffset),W.setEnd(H.endContainer,H.endOffset),W}function b(N,O){let H=N.getSelection()?.getRanges()[0];if(!H)return null;let W=H.startContainer,U=u(),K=U.NODE_TEXT??3,ne=O==="prev"?H.startOffset-1:H.startOffset;if(W.type===K&&H.startOffset)return W.getText()[ne]??null;let ie=U.dom?.walker;if(!ie||!N.editable)return null;H.collapse(!0),H.setStartAt(N.editable(),U.POSITION_AFTER_START??3);let ge=new ie(H);for(let xe=ge.previous();xe;xe=ge.previous())if(xe.type===K)return xe.getText().slice(-1);return null}function M(N){let O=N.getSelection()?.getNative?.(),H=O?.focusNode?.parentElement??null,W=O?.anchorNode?.parentElement??null,U=[];for(let K=H;K&&(U.push(K.cloneNode(!0)),K!==W);K=K.nextElementSibling);return U}let T=N=>N?.closest("span")?.getAttribute("data-review")==="add";function I(N,O,H){let W=H.data?.keyCode,U=H.data?.domEvent?.$?.key??"",K=O.getSelection();if(!K)return;let ne=K.getStartElement()?.$??null,ie=ne?.closest("span")??null,ge=K.getSelectedText();if(ie?.classList.contains("commentReview"))return;let xe=ke=>ke===" "?"\xA0":ke;if(ge===""&&W===8&&ie?.getAttribute("data-review")!=="add"){o.saveSnapshot(N);let ke=h(O),Ue=b(O,"prev");Ue&&$(N,"delete","insert",xe(Ue),!1,!1),ke&&K.selectRanges([ke]),o.saveSnapshot(N)}else if(ge===""&&W===46){o.saveSnapshot(N),h(O);let ke=b(O,"next");ke&&$(N,"delete","insert",xe(ke),!1,!1),o.saveSnapshot(N)}else if(!D(U,H))if(ge!==""){o.saveSnapshot(N);let ke=P(W,U);if(ge.includes(`

`)){for(let Ce of M(O))$(N,"delete","insert",Ce.textContent??"",!0,Ce.getAttribute("class")??!1);o.saveSnapshot(N)}else $(N,"delete","insert",ge,!0,!1),$(N,"add","insert",ke,!1,!1),o.saveSnapshot(N);let Te=(O.getSelection()?.getStartElement()?.$??null)?.closest("span")??null;if(W!==8&&W!==46&&U.length===1&&Te?.getAttribute("data-review")==="add"){let Ce=h(O);setTimeout(()=>{for(let to of Te.querySelectorAll("u"))to.textContent=U;Ce&&O.getSelection()?.selectRanges([Ce])})}}else T(ne)||(o.saveSnapshot(N),$(N,"add","change","",!1,!1),o.saveSnapshot(N))}let D=(N,O)=>N===""||$u.has(N)||N.startsWith("Arrow")||L(O),L=N=>{let O=N.data?.domEvent?.$;return!!(O&&(O.ctrlKey||O.metaKey)&&!O.altKey)};function P(N,O){return N===8?" ":N===46||N===32?"":O.length===1?O:""}function R(N,O){let H=O.data?.keyCode,W=O.data?.domEvent?.$?.key??"";if(D(W,O))return;let U=o.getSelectedText(N);if(U!==""){let K=P(H,W);$(N,"delete","insert",U,!0,!1),K&&$(N,"add","insert",K,!1,!1);return}t.avisouCk5||(t.avisouCk5=!0,a(Hu))}function B(N){let O=o.getInstance();O&&Z(O,N??{})}function Q(N){let O=o.getInstance(N??null);return!O||t.instrumentados.has(O)?!1:(o.versao===4?o.on(O,"key",H=>{Y()&&Z(O,H)}):o.on(O,"keydown",H=>{let W=H;Y()&&Z(O,{data:{keyCode:W.keyCode,domEvent:{$:W}}})}),t.instrumentados.add(O),!0)}function Z(N,O){let H=o.versao===4?A(N):null;H?I(N,H,O):R(N,O)}function oe(N){let O=G(),H=!Y();for(let W of O)W.classList.add(H?"cke_button_on":"cke_button_off"),W.classList.remove(H?"cke_button_off":"cke_button_on"),W.setAttribute("aria-pressed",String(H));H&&Q(N??null)}function le(N){let O=o.findInBody(N,".reviewSeiPro"),H=new Set,W={rolar:K=>q(K),decidir:(K,ne,ie,ge)=>S({mode:K,idReview:ne,type:ie,readonly:ge}),comentar:()=>{}},U=[];for(let K of O){let ne=K.getAttribute("data-id-review")??"";if(ne!==""&&H.has(ne))continue;H.add(ne);let ie=(K.closest("p")??K).cloneNode(!0);for(let xe of[ie,...ie.querySelectorAll(".reviewSeiPro")])xe.classList.contains("reviewSeiPro")&&(xe.getAttribute("data-id-review")??"")===ne&&xe.classList.add("reviewHighlights");Vu(ie);let ge=[...ie.childNodes].map(xe=>n.importNode(xe,!0));U.push(s({...d(K),html:ge},!0,W))}return U}function J(N){let O=n.querySelector("#boxReviews");if(!O)return;y(!0);let H=o.getInstance(),W=H?le(H):[],U=n.querySelector("#reviewBarra");if(W.length===0){O.replaceChildren(g("div",{class:"spro-nota"},g("label",{},N??ju))),U?.setAttribute("hidden","");return}O.replaceChildren(...W),U?.removeAttribute("hidden");let K=n.querySelector("#reviewContagem");K&&(K.textContent=W.length===1?"1 revis\xE3o no documento":`${W.length} revis\xF5es no documento`)}function me(N){if(!o.getInstance(N??null))return;t.gerenciador?.fechar();let H=ie=>()=>S({mode:ie}),W=g("button",{type:"button",class:"spro-botao",id:"reviewRejectAll",title:"Rejeitar todas as revis\xF5es",onclick:H("rejectAll")},"Rejeitar todas"),U=g("button",{type:"button",class:"spro-botao primario",id:"reviewAcceptAll",title:"Aceitar todas as revis\xF5es",onclick:H("acceptAll")},"Aceitar todas"),K=te(ce("Altera\xE7\xF5es e coment\xE1rios marcados no texto. Aceitar mant\xE9m a altera\xE7\xE3o; rejeitar a desfaz. Clique no trecho para ir at\xE9 ele no documento."),g("div",{class:"spro-barra",id:"reviewBarra"},g("span",{class:"spro-nota",id:"reviewContagem"}),g("div",{style:"display:flex;gap:8px;"},W,U)),g("div",{id:"boxReviews"}));K.id="dialogReviewPro";let ne=ee(n,{titulo:"Gerenciar Revis\xF5es",largura:700,conteudo:K,aoFechar:()=>{t.gerenciador===ne&&(t.gerenciador=null),y(!0)}});t.gerenciador=ne,J()}return{globais:{setStyleReview:V,showReviewTips:x,hideReviewTips:f,scroolToReview:q,getHtmlReviewDisplayPro:(N,O)=>s(N,O??!1,null).outerHTML,addCommentReviewPro:E,removeReviewPro:_,setRemoveReviewPro:w,getBoxCtrReview:me,getDialogReview:()=>{},contentDialogReview:J,getBoxReview:oe,initStyleReview:Q,getStyleReview:B},iniciar:()=>{o.versao!==5||t.mousedownLigado||(t.mousedownLigado=!0,n.addEventListener("mousedown",N=>{let O=N.target;if(!O||t.balao?.el.contains(O))return;let H=O.closest?.("span.reviewSeiPro");H&&O.closest(".ck-editor__editable_inline")&&e.checkOpcao("revisaotexto")?x(H):y(!1)},!0))}}}var Ls={id:"review",globais:e=>Ds(e).globais,iniciar:e=>Ds(e).iniciar()};var Yu='<p class="sessionBreakPro" style="counter-reset: paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 "></p>',Ku="paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 ",Ps={id:"session-break",globais:e=>({getSessionBreak:o=>Ko(e,o,Yu,(t,r)=>{if(e.adaptador.versao!==5)return;let n=t,a=n.plugins?.has("GeneralHtmlSupport")?n.plugins.get("GeneralHtmlSupport"):null,i=Le(n,r)?.previousSibling;a&&i?.name==="paragraph"&&a.setModelHtmlStyles("p",{"counter-reset":Ku},i)})})};var Zu="\u2588",Me="sigiloSEI",Fe="sigiloSEI_tarja",Ju="https://seipro.app/pages/SIGILODOC.html",tt=e=>e,Xu=e=>String(e).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),ot=(e,o)=>new RegExp(`\\b${Xu(e)}\\b`,o),Qe=(e,o,t)=>e===1?o:t,ep=e=>e.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi)??[],op=e=>e.match(/(([0-9]{3}.[0-9]{3}.[0-9]{3}-[0-9]{2}))/gi)??[],Ns=e=>[...e].sort().filter((o,t,r)=>!t||o!==r[t-1]);function xr(e){let o=e.parentNode;if(o){for(;e.firstChild;)o.insertBefore(e.firstChild,e);o.removeChild(e)}}function _s(e,o){let t=ot(o,"igm");for(let r of[...e.childNodes])if(r.nodeType===3){let n=r.nodeValue??"";if(t.lastIndex=0,!t.test(n))continue;t.lastIndex=0;let a=r.ownerDocument,i=a.createDocumentFragment(),l=0,s=t.exec(n);for(;s!==null;){if(s[0]==="")t.lastIndex++;else{s.index>l&&i.appendChild(a.createTextNode(n.slice(l,s.index)));let d=a.createElement("span");d.className=Me,d.textContent=s[0],i.appendChild(d),l=s.index+s[0].length}s=t.exec(n)}l<n.length&&i.appendChild(a.createTextNode(n.slice(l))),r.parentNode?.insertBefore(i,r),r.parentNode?.removeChild(r)}else if(r.nodeType===1){let n=r;if(n.classList?.contains(Me)||n.classList?.contains(Fe))continue;_s(n,o)}}function Rs(e){let o=e?.classes;if(!o)return[];if(typeof o=="string")return o.split(/\s+/);if(Array.isArray(o))return o.slice();let t=o;if(typeof t.forEach=="function"){let r=[];return t.forEach(n=>{r.push(n)}),r}return Object.keys(o)}function et(e){return!e||typeof e.is!="function"||!e.is("$text")?!1:Rs(e.getAttribute("htmlSpan")).includes(Me)}function tp(e){let o={...e},t=Rs(e).filter(n=>n&&n!==Me);t.length?o.classes=t:delete o.classes;let r=n=>!n||typeof n=="object"&&Object.keys(n).length===0;return r(o.classes)&&r(o.attributes)&&r(o.styles)?null:o}function rp(e){try{let o=e.document.selection,t=o.getFirstPosition();if(!t)return null;let r=t.textNode;if(et(r)||(r=et(t.nodeAfter)?t.nodeAfter:o.isCollapsed&&et(t.nodeBefore)?t.nodeBefore:null),!r)return null;let n=r.getAttribute("htmlSpan"),a=JSON.stringify(n),i=d=>et(d)&&JSON.stringify(d.getAttribute("htmlSpan"))===a,l=r,s=r;for(;i(l.previousSibling);)l=l.previousSibling;for(;i(s.nextSibling);)s=s.nextSibling;return{range:e.createRange(e.createPositionBefore(l),e.createPositionAfter(s)),valor:n}}catch{return null}}function yr(e){if(!e)return;let o=tt(e);if(o.model||o._saidaSigiloProRegistrada)return;let t=o.dataProcessor?.htmlFilter;!t||typeof t.addRules!="function"||(o._saidaSigiloProRegistrada=!0,t.addRules({elements:{span(r){let n=r.attributes;n&&/(^|\s)sigiloSEI_tarja(\s|$)/.test(n.class??"")&&delete n["data-text"]}}},{applyToAll:!0}))}function np(e){if(!e)return!1;if(typeof e=="string")return/(^|\s)sigiloSEI_tarja(\s|$)/.test(e);let o=e;return typeof o.indexOf=="function"?o.indexOf(Fe)!==-1:typeof o.has=="function"?o.has(Fe):Object.hasOwn(e,Fe)}function kr(e){if(!e)return;let o=tt(e);if(!o.model||o._saidaSigiloCK5ProRegistrada)return;let t=o.data?.downcastDispatcher;!t||typeof t.on!="function"||(o._saidaSigiloCK5ProRegistrada=!0,t.on("attribute",(r,n,a)=>{if(a?.options?.seiProInterno)return;let i=n?.attributeNewValue;if(!i||typeof i!="object"||!i.attributes||!Object.hasOwn(i.attributes,"data-text")||!np(i.classes))return;let l={};for(let s of Object.keys(i.attributes))s!=="data-text"&&(l[s]=i.attributes[s]);n.attributeNewValue={...i,attributes:l}},{priority:"high"}))}function ap(e){yr(e),kr(e)}function Ne(e,...o){let t=e==="ok"?"check":e==="aviso"?"alerta":"nota",r=e==="ok"?"var(--spro-ok)":e==="aviso"?"var(--spro-aviso)":"var(--spro-destaque)",n=he(t,15);return n.setAttribute("style",`color:${r};vertical-align:-2px;margin-right:6px;`),g("label",{},n,...o)}var ip=()=>g("br"),Os={id:"sigilo",globais(e){let o=e.adaptador,t=e.win,r=w=>X(e.doc,w);function n(w,S){let _=e.doc.defaultView?.DOMParser??globalThis.DOMParser,j=new _().parseFromString(`<!doctype html><html><body>${w}</body></html>`,"text/html");return S(j.body),j.body.innerHTML}function a(w){let S=null;return o.transformBodyHtml(w,_=>(S=_,_)),S}let i=(w,S)=>typeof t.randomNumber=="function"?t.randomNumber(w,S):Math.floor(Math.random()*(S-w+1)+w);function l(w,S){if(typeof t.hasSelection=="function"&&!t.hasSelection(w))return r(S),null;let _=o.getSelectedHtml(w);return _||(r(S),null)}function s(w){let S=o.getInstance(w);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let _=tt(S).model;if(_){let $=rp(_);if($){_.change(V=>{let G=tp($.valor);G?V.setAttribute("htmlSpan",G,$.range):V.removeAttribute("htmlSpan",$.range)});return}}let j=_?null:o.getSelectionElement(S),q=j?.closest?j.closest(`span.${Me}`):null;if(q){let $=`seiProUnmark_${Date.now()}`;try{q.setAttribute("data-seipro-unmark",$)}catch{}o.transformBodyHtml(S,V=>n(V,G=>{let Y=G.querySelector(`span.${Me}[data-seipro-unmark="${$}"]`);Y&&xr(Y)}));return}let z=l(S,"Selecione um texto para adicionar a marca de sigilo.");z!==null&&o.withEdit(S,()=>o.insertHtml(S,`<span class="${Me}">${z}</span>`))}function d(w){let S=o.getInstance(w);if(!S)return;if(o.somenteLeitura(S)){o.recusarEscrita();return}let _=l(S,"Selecione um texto para tarjar.");_!==null&&(o.withEdit(S,()=>o.insertHtml(S,`<span class="${Me}">${_}</span>`)),setTimeout(()=>v(null,"apply",!1,!1,S),0))}let c=(w,S)=>w?.querySelector(`#${S}`)??null,m=(w,...S)=>{w&&(w.replaceChildren(...S),w.removeAttribute("hidden"))},y=w=>{w&&(w.replaceChildren(),w.setAttribute("hidden",""))},x=w=>w&&typeof w.querySelector=="function"?w:null;function f(w,S){let _=x(w);if(!_)return;let j=S??o.getInstance();if(!j)return;let q=o.getBodyContainer(j),z=q?q.querySelectorAll(`p span.${Me}`).length:0;m(c(_,"tabSigilo1_result"),z===0?Ne("info",'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o bot\xE3o de marca de sigilo da barra de ferramentas.'):Ne("info",`${z} ${Qe(z,"marca","marcas")} de sigilo ${Qe(z,"encontrada","encontradas")} no documento!`))}function p(w){let S=w??o.getInstance();S&&o.transformBodyHtml(S,_=>n(_,j=>{let q=j.querySelectorAll(`.${Fe}`).length;for(let z of j.querySelectorAll(".sigiloSEI_sigilo_mark"))z.parentNode?.removeChild(z);if(q>0){let z=j.ownerDocument.createElement("p");z.setAttribute("class","sigiloSEI_sigilo_mark"),z.setAttribute("contenteditable","false"),z.setAttribute("style","font-size: 6pt;color: #ccc;font-family: monospace;"),z.textContent=`#_contem_${q}_marcas_sigilo`,j.appendChild(z)}}))}function v(w,S,_=!1,j=!1,q){let z=q??o.getInstance();if(!z)return;let $=x(w),V=c($,"tabSigilo1_result"),G=c($,"tabSigilo2_result"),Y=c($,"tabSigilo3_result"),A=tt(z).model;if(S==="replace"){let u=c($,"inputSigiloTexto"),h=_||($?(u?.value??"").trim():""),b;if(h!==""){let M=0;j&&$&&(M=Number.parseInt(G?.querySelector(".count")?.textContent??"0",10)||0);let T=0,I=0;if(o.transformBodyHtml(z,D=>n(D,L=>{for(let R of L.querySelectorAll("p")){for(let B of R.querySelectorAll(`span.${Me}`))ot(h,"igm").test(B.textContent??"")&&xr(B);_s(R,h)}T=[...L.querySelectorAll("p")].map(R=>R.textContent).join(" ").match(ot(h,"igm"))?.length??0})),A&&T>0){let D=ot(h,"i"),L=a(z);I=T,T=0,typeof L=="string"&&n(L,P=>{for(let R of P.querySelectorAll(`p span.${Me}`))D.test(R.textContent??"")&&T++})}if(T===0&&I>0)b=Ne("aviso","Texto encontrado, mas o editor n\xE3o manteve a marca de sigilo.");else if(T>0){let D=T+M;b=Ne("ok",g("span",{class:"count"},String(D)),` ${Qe(D,"marca","marcas")} ${Qe(D,"adicionada","adicionadas")} com sucesso!`)}else b=Ne("info","Nenhum texto encontrado!")}else b=Ne("info","Digite um texto para adicionar a marca de sigilo");$&&(m(G,b),y(Y),f($,z))}else if(S==="remove"){let u=0;o.transformBodyHtml(z,b=>n(b,M=>{for(let T of M.querySelectorAll(`span.${Me}`))xr(T),u++;for(let T of M.querySelectorAll(`span.${Fe}`)){let I=T.getAttribute("data-text");if(typeof I!="string"||I==="")continue;let D=Ee(M.ownerDocument,`<div>${I}</div>`)[0];for(;D?.firstChild;)T.parentNode?.insertBefore(D.firstChild,T);T.parentNode?.removeChild(T),u++}}));let h=u===0?Ne("info","Nenhuma marca encontrada!"):Ne("ok",`${u} ${Qe(u,"marca","marcas")} ${Qe(u,"removida","removidas")} com sucesso!`);$&&(m(Y,h),y(G),f($,z)),p(z)}else if(S==="apply"){ap(z);let u=0,h=0;if(o.transformBodyHtml(z,b=>n(b,M=>{h=M.querySelectorAll(`span.${Fe}`).length;for(let T of M.querySelectorAll(`span.${Me}`))M.contains(T)&&(T.setAttribute("data-text",T.innerHTML),T.textContent=Zu.repeat(i(8,15)),T.setAttribute("class",Fe),u++)})),A&&u>0){let b=a(z);typeof b=="string"&&n(b,M=>{u=Math.min(u,Math.max(0,M.querySelectorAll(`span.${Fe}`).length-h))})}u>0?m(V,Ne("ok",`${u} ${Qe(u,"marca","marcas")} ${Qe(u,"tarjada","tarjadas")} com sucesso!`,ip(),`${Qe(u,"Esta marca tarjada poder\xE1 ser revertida","Estas marcas tarjadas poder\xE3o ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`)):$&&f($,z),$&&(y(G),y(Y)),p(z)}else if(S==="email_cpf"){$&&y(G);let h=o.getBodyContainer(z)?.textContent??"",b=Ns(ep(h)),T=[...Ns(op(h)),...b];if(T.length===0){$&&m(G,Ne("info","Nenhum dado pessoal (e-mail ou CPF) encontrado!"));return}for(let I of T)v($,"replace",I,!0,z)}}function k(w){let S=w??o.getInstance();if(!S)return;let _=o.getSelectedText(S)||"",j=g("input",{type:"text",id:"inputSigiloTexto",value:_,placeholder:"Texto a marcar",autocomplete:"off",spellcheck:"false"}),q=(b,M,T,I=!0)=>g("button",{type:"button",id:b,class:I?"spro-botao primario":"spro-botao",onclick:T},M),z=b=>g("div",{id:b,class:"spro-nota",hidden:""}),$=g("div",{id:"dialogSigiloPro",class:"spro-form"}),V=b=>()=>v($,b,!1,!1,S),G=te(ce("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),F("Localizar texto e adicionar marca de sigilo",{para:"inputSigiloTexto",dica:"Cada ocorr\xEAncia do texto, no documento inteiro, recebe a marca de sigilo."},g("div",{class:"spro-linha"},j,q("btnSigiloReplace","Adicionar",V("replace")))),F("Localizar dados pessoais",{dica:"Procura e-mails e CPFs em todo o documento e adiciona a marca de sigilo a cada um."},g("div",{},q("btnSigiloEmailCpf","Localizar dados pessoais",V("email_cpf"),!1))),z("tabSigilo2_result")),Y=te(ce("A tarja cobre com blocos pretos todo o texto que est\xE1 com marca de sigilo."),F("Aplicar tarja de sigilo no documento",{},g("div",{},q("btnSigiloApply","Aplicar tarja",V("apply")))),z("tabSigilo1_result")),A=te(ce("Tira as marcas de sigilo e devolve o texto original das tarjas."),F("Remover todas as marcas de sigilo do documento",{},g("div",{},q("btnSigiloRemove","Remover marcas",V("remove")))),z("tabSigilo3_result"),g("div",{id:"tabSigilo3_info",class:"spro-nota"},Ne("aviso","Marcas de sigilo j\xE1 tarjadas n\xE3o poder\xE3o ser revertidas ap\xF3s salvar e abandonar este editor de documentos."))),u=te(ce("Acesse o guia r\xE1pido sobre como ",g("a",{href:Ju,target:"_blank",rel:"noopener noreferrer",class:"linkDialog"},"adicionar marca de sigilo e tarjas pretas de confidencialidade"),".")),h=Ae("sigilo",[["localizar","1. Localizar texto e dados pessoais"],["tarjar","2. Tarjar marcas de sigilo"],["remover","Remover marcas"],["guia","Guia r\xE1pido"]],{localizar:G,tarjar:Y,remover:A,guia:u});$.append(g("div",{id:"sigiloTabs"},h.barra,g("div",{},...h.paineis))),ee(e.doc,{titulo:"Gerenciar marcas de sigilo do documento",largura:720,conteudo:$}),h.selecionar("localizar"),f($,S)}function E(w){let S=o.getInstance(w);S&&k(S)}function C(){}return{getMarkSigilo:s,getTarjaSigilo:d,getBoxSigilo:E,getDialogSigilo:C,openDialogSigilo:k,actionsMarkSigilo:v,registrarSaidaSigiloCK4Pro:yr,registrarSaidaSigiloCK5Pro:kr,rodapeSigiloMark:p,htmlTabSigiloResult:f}},iniciar(e){if(e.adaptador.versao===5)kr(e.adaptador.getInstance());else for(let o of e.adaptador.getAllInstances())yr(o)}};var zs=["seiSlim","seiSlim_parent","seiSlim_view"],rt="seiSlim_editor";function qs(e,o){for(let t of e.doc.querySelectorAll(".getNewStyleButton"))t.classList.toggle("cke_button_on",o),t.classList.toggle("cke_button_off",!o)}function $s(e,o){if(o){for(let t of e.doc.head.querySelectorAll('link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]'))t.remove();e.win.insertFontIcon?.("head"),e.doc.body.classList.add(...zs),(e.win.localStorage?.getItem("darkModePro")||e.doc.documentElement.getAttribute("data-spro-tema")==="escuro")&&e.doc.body.classList.add("dark-mode")}else e.doc.body.classList.remove(...zs),e.win.localStorage?.getItem("seiSlim")||e.doc.body.classList.remove("dark-mode")}var js={id:"style-editor",iniciar(e){e.win.addEventListener("storage",o=>{let t=o;if(t.key!==rt)return;let r=!!t.newValue;qs(e,r),$s(e,r)})},globais(e){function o(t){t==="set"?e.win.localStorage.setItem(rt,"true"):e.win.localStorage.removeItem(rt),$s(e,t==="set")}return{getBoxStyleEditor(t){let r=!e.win.localStorage.getItem(rt);qs(e,r),o(r?"set":"remove")},updateStyleEditor:o}}};var Bs="seipro-estilos-frequentes-css",Er="spro-estilo-frequente",wr="spro-estilo-frequente-ultimo",Hs="Mais usados";function Cr(e,o){try{return e?.plugins?.has?.(o)?e.plugins.get(o):null}catch{return null}}function sp(e,o){let t=Cr(e,"EstiloUI")?.estilosPermitidos;if(!t||typeof t.remove!="function"||typeof t.addMany!="function")return 0;let r=Array.from(t),n=r;try{let d=e.model.document.selection.anchor?.root?.rootName,c=Cr(e,"EstiloEditing")?.getEstilosPermitidos?.(d);Array.isArray(c)&&c.length===r.length&&c.every(m=>r.includes(m))&&(n=c)}catch{}let{frequentes:a}=Ao(n.map(d=>d.nome),co(o)),i=new Set(a),l=new Map(n.map(d=>[d.nome,d])),s=[...a.map(d=>l.get(d)).filter(d=>!!d),...n.filter(d=>!i.has(d.nome))];if(s.length!==r.length||s.some((d,c)=>d!==r[c])){for(;t.length;)t.remove(0);t.addMany(s)}return a.length}function lp(e){if(e<=0)return"";let o=".ck.ck-dropdown.estilo .ck-dropdown__panel .ck-list";return[`${o} > li:nth-child(${e}) { border-bottom: 1px solid var(--ck-color-base-border, #c4c4c4); margin-bottom: 4px; padding-bottom: 4px; }`,`${o} > li:first-child::before { content: "${Hs}"; display: block; padding: 4px 10px 2px; font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; opacity: .65; }`].join(`
`)}var cp=[`li.${wr} { border-bottom: 1px solid #c4c4c4; margin-bottom: 3px; padding-bottom: 3px; }`,`ul.cke_panel_list > li.${Er}:first-child::before { content: "${Hs}"; display: block; padding: 4px 6px 2px; font: bold 10px/1.2 Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; color: #666; }`].join(`
`);function Qs(e,o){if(!e)return;let t=e.getElementById(Bs);if(!t){if(!o)return;t=e.createElement("style"),t.id=Bs,(e.head||e.documentElement).appendChild(t)}t.textContent!==o&&(t.textContent=o)}function dp(e,o){let t=e?._?.list,r=t?._?.items,n=t?.element?.$;if(!r||!n)return 0;let a=n.ownerDocument,i=Object.keys(r),{frequentes:l}=Ao(i,co(o)),s=new Set(l),d=[...l,...i.filter(y=>!s.has(y))],c=a.activeElement,m=new Map;for(let y of d){let x=a.getElementById(r[y]??"");x?.parentElement&&(x.classList.toggle(Er,s.has(y)),x.classList.remove(wr),m.set(x.parentElement,[...m.get(x.parentElement)??[],x]))}for(let[y,x]of m){x.filter(v=>v.classList.contains(Er)).at(-1)?.classList.add(wr);let p=Array.from(y.children).filter(v=>x.includes(v));if(!(p.length===x.length&&p.every((v,k)=>v===x[k])))for(let v of x)y.appendChild(v)}return c&&c!==a.activeElement&&n.contains(c)&&c.focus?.(),l.length&&Qs(a,cp),l.length}var Fs={id:"styles-frequentes",globais:()=>({}),iniciar(e){if(!e.verifyOpcao("estilosfrequentes"))return;let o=(()=>{try{return e.win.localStorage??null}catch{return null}})();if(e.adaptador.versao===5){let t=e.adaptador.getInstance();if(!t||t.__sproEstilosFrequentes)return;t.__sproEstilosFrequentes=!0;let r=()=>{try{Qs(e.doc,lp(sp(t,o)))}catch{}},n=()=>Cr(t,"EstiloEditing")?.estilos??{};t.commands?.get?.("estilo")?.on?.("execute",(a,i)=>{let l=i?.[0];typeof l=="string"&&Object.hasOwn(n(),l)&&(uo(l,o),setTimeout(r,0))},{priority:"low"}),t.commands?.get?.("style")?.on?.("execute",(a,i)=>{let l=i?.[0]?.styleName;typeof l=="string"&&uo(l,o)},{priority:"low"}),t.model?.document?.selection?.on?.("change",r,{priority:"low"}),r();return}for(let t of e.adaptador.getAllInstances()){let r=t?.ui?.get?.("Styles");if(!r||r.__sproEstilosFrequentes)continue;r.__sproEstilosFrequentes=!0;let n=r.onOpen;r.onOpen=function(...i){let l=typeof n=="function"?n.apply(this,i):void 0;try{dp(this,o)}catch{}return l};let a=r.onClick;r.onClick=function(i,...l){let s=typeof a=="function"?a.call(this,i,...l):void 0;return typeof i=="string"&&uo(i,o),s}}}};var up="seipro-bookmark",Us="bookmark-",pp=e=>e.replace(/^\./,""),Gs={id:"sumario",globais(e){let o=e.adaptador,t=s=>X(e.doc,s);function r(s){let d=new Set;for(let c of o.findInBody(s,"p")){let m=(c.getAttribute("class")??"").trim().split(/\s+/)[0];m&&d.add(m)}return[...d]}function n(s,d,c){let m=s.map(y=>g("option",{value:`.${y}`,...y===c?{selected:"selected"}:{}},y));return d?[g("option",{value:""},"(nenhum)"),...m]:m}function a(s,d,c){let m=e.doc.querySelector(`select#${d}`);m&&m.replaceChildren(...c.map(([y,x])=>g("option",{value:x},y)))}function i(s,d,c){let m=c??o.getInstance();if(!m)return!1;let y=new Set(d.map(pp).filter(Boolean));if(!y.size)return!1;if(o.somenteLeitura(m))return o.recusarEscrita(),!1;let x=o.findInBody(m,"p").filter(v=>(v.textContent??"").trim()!==""&&[...v.classList].some(k=>y.has(k)));if(!x.length)return t("Nenhum par\xE1grafo do documento tem os estilos escolhidos."),!1;let f='<p class="Texto_Alinhado_Esquerda"><strong>SUM\xC1RIO</strong></p>',p=0;return o.withEdit(m,()=>{for(let k of x){let E=Jo(k,Us,o.versao===5)??`${Us}${Re(16)}`;Zo(e,m,k,E,up)&&(f+=`<p class="Texto_Alinhado_Esquerda"><a href="#${re(E)}">${re((k.textContent??"").trim())}</a></p>`,p+=1)}if(!p)return;let v=o.versao===5?o.getSelectionParagraph(m):null;v?o.insertHtmlBefore(m,v,f):o.insertHtml(m,f)}),p?!0:(t("N\xE3o foi poss\xEDvel criar o sum\xE1rio: nenhum t\xEDtulo aceitou a \xE2ncora."),!1)}function l(s,d){let c=d??o.getInstance();if(!c)return;let m=r(c);if(!m.length){t("O documento n\xE3o tem par\xE1grafos com estilo para montar o sum\xE1rio.");return}let y=(k,E,C)=>g("select",{id:k},...n(m,E,C)),x=y("listStyle1",!1,"Item_Nivel1"),f=y("listStyle2",!0,"Item_Nivel2"),p=y("listStyle3",!0,"Item_Nivel3"),v=ee(e.doc,{titulo:"Inserir sum\xE1rio",conteudo:Ge(Se("Estilo do T\xEDtulo 1",x,{dica:"Obrigat\xF3rio. Cada par\xE1grafo com este estilo vira um item do sum\xE1rio."}),Se("Estilo do T\xEDtulo 2",f,{opcional:!0}),Se("Estilo do T\xEDtulo 3",p,{opcional:!0}),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let k=[x.value,f.value,p.value].filter(E=>E!=="");if(!k.length){t("Escolha o estilo do T\xEDtulo 1.");return}i(null,[...new Set(k)],c)&&v.fechar()}},"Inserir")))});x.focus({preventScroll:!0})}return{getSumarioDocumento(s){let d=o.getInstance(s);d&&l(null,d)},getListStylesDocumento(s,d){let c=d??o.getInstance();return c?n(r(c),!1):[]},updateSelectDialog:(s,d)=>a(null,s,d),getDialogSumarioDocumento:s=>l(null,s),getDialogSumarioDocumento_:()=>l(null),insertSumarioDocumento:(s,d)=>i(null,s,d)}}};var bo={color1:{light:"#dddddd",dark:"#646464"},color2:{light:"#e2daf1",dark:"#7b54c0"},color3:{light:"#eed7e9",dark:"#b1489c"},color4:{light:"#f2d7dc",dark:"#c2495e"},color5:{light:"#ecdacf",dark:"#a85723"},color6:{light:"#dfdfc8",dark:"#6e6b06"},color7:{light:"#d1e2cc",dark:"#2f7c16"},color8:{light:"#c9e4d7",dark:"#0a824a"},color9:{light:"#cae2e6",dark:"#0e7a8b"},color10:{light:"#d4def0",dark:"#3b68b9"}};function Ar(e,o=80){return{tableStyle1:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle2:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light};`,tr:["",`background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle3:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle4:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle5:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:"border: none;",tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle6:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:`background-color: ${e.light}; border-left: none; border-top: none; border-bottom: none; border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle7:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle8:{table:`border-collapse:collapse; border-bottom: 1px solid ${e.dark}; border-left: none; border-right: none; border-top: none;margin-left: auto;margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:`border-left: 1px solid ${e.dark};`,tdPrimeira:"border-right: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle9:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle10:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle11:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important`,tr:"border: none;",tdCabecalho:`background-color: ${e.dark};`,td:`background-color: ${e.light}; border-bottom: 1px solid #fff; border-right: 1px solid #fff`,tdPrimeira:`color: #fff;background-color: ${e.dark}; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important;`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle12:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light}; border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle13:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto ;width:${o}%; border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle14:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle15:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border-left: none; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:`border-bottom: 1px solid ${e.dark};`,tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle16:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle17:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto;width:${o}%;`,trCabecalho:"color: #fff;",tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle18:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 3px solid #fff !important`,tr:[`border: none; background-color: ${e.light};`,`color: #fff; border: none; background-color: ${e.dark};`],tdCabecalho:`background-color: ${e.dark};`,td:"border:none;",tdPrimeira:"border: none; border-right: 3px solid #fff",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle19:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle20:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle21:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0}}}function nt(e){let o={};for(let t of e.split(";")){let r=t.indexOf(":");if(r<=0)continue;let n=t.slice(0,r).trim(),a=t.slice(r+1).trim();n&&a&&(o[n]=a)}return o}function mp(e,o,t){let r=[];for(let n=0;n<o;n+=1){let a=n===0,i=a?e.trCabecalho:Array.isArray(e.tr)?n%2===0?e.tr[1]:e.tr[0]:e.tr,l=Array.from({length:t},(s,d)=>({td:a?e.tdCabecalho:d===0?e.tdPrimeira:e.td,p:a?e.pCabecalho:e.p}));r.push({tr:i,celulas:l})}return{linhas:r}}var Mr=e=>Array.from(e.children).filter(o=>o.tagName==="TD"||o.tagName==="TH"),gp=e=>Array.from(e.querySelectorAll("tr")).filter(o=>o.closest("table")===e);function Vs(e,o,t,r,n){let a=e.adaptador,i=gp(t),l=mp(r,i.length,Math.max(0,...i.map(s=>Mr(s).length)));if(a.versao===5){let s=o,d=s.plugins?.has("GeneralHtmlSupport")?s.plugins.get("GeneralHtmlSupport"):null,c=Le(s,t.closest("figure")??t);if(!d||!c)return X(e.doc,"N\xE3o foi poss\xEDvel aplicar o estilo: a tabela n\xE3o foi reconhecida pelo editor."),!1;if(ro(e,c))return a.recusarEscrita(),!1;let m=(y,x,f)=>{let p=Object.keys(nt(x.getAttribute("style")??""));p.length&&f&&typeof d.removeModelHtmlStyles=="function"&&d.removeModelHtmlStyles(y,p,f)};return a.withEdit(o,()=>{m("table",t,c),d.setModelHtmlStyles("table",nt(r.table),c),i.forEach((y,x)=>{let f=l.linhas[x];if(!f)return;let p=Le(s,y);m("tr",y,p),p&&d.setModelHtmlStyles("tr",nt(f.tr),p),Mr(y).forEach((v,k)=>{let E=Le(s,v);if(E){m("td",v,E),d.setModelHtmlStyles("td",nt(f.celulas[k]?.td??""),E);for(let C of E.getChildren())C.name==="paragraph"&&s.model.change(w=>w.setAttribute("estilo",f.celulas[k]?.p,C))}})}),r.cabecalho&&s.model.change(y=>y.setAttribute("headingRows",1,c))}),!0}return a.somenteLeitura(o)?(a.recusarEscrita(),!1):(a.withEdit(o,()=>{let s=t.ownerDocument;if(t.setAttribute("style",r.table),i.forEach((d,c)=>{let m=l.linhas[c];m&&(d.setAttribute("style",m.tr),Mr(d).forEach((y,x)=>{y.setAttribute("style",m.celulas[x]?.td??"");let f=m.celulas[x]?.p??"",p=Array.from(y.querySelectorAll("p")).filter(v=>v.closest("td, th")===y);if(p.length)for(let v of p)v.setAttribute("class",f);else{let v=s.createElement("p");v.setAttribute("class",f),v.append(...Array.from(y.childNodes)),y.append(v)}}))}),r.cabecalho&&i[0]&&!t.querySelector("thead")){let d=s.createElement("thead");d.append(i[0]),t.prepend(d)}n?.aoFinalCk4?.(t)}),!0)}var Ws="color1",fp="Clique na tabela que deseja aplicar o estilo!",Sr="dark-mode-color-";function bp(e){let o=Number.parseInt(e.slice(1,7),16);return Math.round(((o>>16&255)*299+(o>>8&255)*587+(o&255)*114)/1e3)}function hp(e){for(let o of e.querySelectorAll("tr, td")){let t=/background-color:\s*(#[0-9a-fA-F]{6})\b/.exec(o.getAttribute("style")??"")?.[1];t&&(o.classList.remove(`${Sr}black`,`${Sr}white`),o.classList.add(`${Sr}${bp(t)>125?"black":"white"}`))}}var Ys={id:"table-styles",globais(e){let o=e.adaptador,t=s=>o.getSelectionElement(s)?.closest("table")??null;function r(s,d){let c=s.querySelector("#addEstiloTabela");c&&d&&/^color\d+$/.test(d)&&(c.className=`spro-opcoes grade ${d}`)}function n(s,d,c,m=!0,y){let x=c??o.getInstance();if(!x||!d)return;let[f,p,v]=d,k=bo[p],E=Number(v),C=k&&Number.isFinite(E)?Ar(k,E)[f]:void 0,w=y?.isConnected?y:y?null:t(x);if(C){if(!w){X(e.doc,"A tabela n\xE3o est\xE1 mais no documento.");return}Vs(e,x,w,{...C,cabecalho:m},{aoFinalCk4:hp})}}function a(){let s=Object.keys(bo),d=Object.keys(Ar(bo[Ws])),c=g("div",{id:"selectColorTabela",class:"spro-opcoes",role:"radiogroup","aria-label":"Cor da tabela"},...s.map((x,f)=>g("label",{class:"spro-opcao",for:`colorStyle${f+1}`,title:`Varia\xE7\xE3o ${f+1}`},g("input",{type:"radio",name:"colorStyle","data-colorid":x,id:`colorStyle${f+1}`,value:`colorStyle${f+1}`,...f===0?{checked:"checked"}:{}}),g("span",{class:"spro-amostra"},g("span",{style:`background-color: ${bo[x]?.light}`}),g("span",{style:`background-color: ${bo[x]?.dark}`}))))),m=g("div",{id:"addEstiloTabela",class:`spro-opcoes grade ${Ws}`,role:"radiogroup","aria-label":"Estilo da tabela"},...d.map((x,f)=>{let p=f+1;return g("label",{class:"spro-opcao",for:`tableStyle${p}`,title:`Estilo ${p}`},g("input",{type:"radio",name:"tableStyle",id:`tableStyle${p}`,value:`tableStyle${p}`,...f===0?{checked:"checked"}:{}}),g("a",{class:"iconSelectStyleTable",style:`background-position-y: -${p*43}px`}))})),y=g("input",{type:"number",id:"addEstiloTableWidth",max:"100",step:"5",min:"5"});return te(F("Cor",{},c),F("Estilo",{},m),se("duas",F("Largura da tabela",{para:"addEstiloTableWidth"},ho(y,"%")),F("Cabe\xE7alho",{},fe({id:"addEstiloTableHeader",checked:"checked"},"Primeira linha como cabe\xE7alho"))))}function i(s){try{let d=m=>Number.parseFloat(m?e.win.getComputedStyle(m).width:""),c=Math.round(100*d(s)/d(s?.parentElement??null));return Number.isFinite(c)?Math.min(100,Math.max(5,c)):80}catch{return 80}}function l(s,d){let c=d??o.getInstance();if(!c)return;let m=t(c),y=a(),x=y.querySelector("#addEstiloTableWidth");x&&(x.value=String(i(m)));for(let p of y.querySelectorAll('input[name="colorStyle"]'))p.addEventListener("change",()=>r(y,p.getAttribute("data-colorid")));let f=ee(e.doc,{titulo:"Inserir estilo \xE0 tabela",largura:660,conteudo:g("div",{class:"spro-form"},y,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let p=y.querySelector('input[name="tableStyle"]:checked')?.value,v=y.querySelector('input[name="colorStyle"]:checked')?.getAttribute("data-colorid"),k=y.querySelector("#addEstiloTableWidth")?.value,E=y.querySelector("#addEstiloTableHeader:checked")!==null;!p||!v||!k||(n(null,[p,v,k],c,E,m),f.fechar())}},"Aplicar")))})}return{getSyleSelectedTable(s){let d=o.getInstance(s);d&&(t(d)?l(null,d):X(e.doc,fp))},changeColorTable(s){r(e.doc,s?.getAttribute("data-colorid")??null)},getDialogSyleTable(){},buildHtmlSyleTable:a,openDialogSyleTable:s=>l(null,s),getSyleTable(s){let d=o.getInstance(s);d&&o.withEdit(d,()=>{})},setSyleTable:(s,d)=>n(null,s,d)}}};var Ks=/^[0-9A-Za-z-]+$/,vp="O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es!",xp=/^https?:\/\/tinyurl\.com\/[0-9A-Za-z-]+$/,Zs={id:"tiny-url",globais(e){let o=i=>X(e.doc,i),t=i=>(e.fetch??e.win.fetch.bind(e.win))(i);async function r(i,l,s,d){let c=new URLSearchParams({url:i});l!==""&&c.set("alias",l);let m;try{m=await t(`https://tinyurl.com/api-create.php?${c}`)}catch{return o("Erro: n\xE3o foi poss\xEDvel gerar o link curto"),!1}if(m.status===400)return o("Erro: Nenhuma link gerado"),!1;if(m.status===422)return o("Erro: O nome personalizado j\xE1 existe. Insira outro."),!1;let y=(await m.text()).trim();if(m.status!==200||!xp.test(y))return o("Erro: Nenhuma link gerado"),!1;if(s==="setinput")return e.win.setInputTinyUrl?.(y),!0;let x=d??e.adaptador.getInstance();if(!x)return!1;let f=`<a href="${re(y)}" class="ancoraSei" target="_blank">${re(y)}</a>`;return e.adaptador.withEdit(x,()=>e.adaptador.insertHtml(x,f)),!0}function n(i){let l=e.adaptador.getInstance(i);if(!l)return;let s=g("input",{type:"text",id:"urlTiny",placeholder:"https://exemplo.gov.br/endereco-muito-longo",autocomplete:"off"}),d=g("input",{type:"text",id:"aliasTiny",placeholder:"ex.: relatorio-2026",autocomplete:"off"}),c=g("p",{id:"tinyResult",class:"spro-dica"}),m=String(e.win.getSelection?.()??"").trim();m!==""&&ye(m)&&(s.value=m),d.addEventListener("input",()=>{c.replaceChildren();let x=d.value;x!==""&&(Ks.test(x)?c.append(`Resultado: https://tinyurl.com/${x}`):c.append(g("span",{class:"spro-erro"},"O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es.")))});let y=ee(e.doc,{titulo:"Gerar link curto do TinyURL",conteudo:Ge(Se("Link que deseja encurtar",s),Se("Nome personalizado",d,{opcional:!0,dica:"Letras, n\xFAmeros e travess\xF5es, com 5 caracteres ou mais."}),c,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:async()=>{let x=s.value.trim(),f=d.value.trim();if(x===""||!ye(x))return o("Digite um link v\xE1lido!");if(f!==""&&!Ks.test(f))return o(vp);if(f!==""&&f.length<5)return o("O nome personalizado deve ter mais de 4 (quatro) caracteres");await r(x,f,"insert",l)&&y.fechar()}},"Inserir")))})}return{getTinyUrl:n,ajaxTinyUrl:(i,l,s)=>r(i,l,s)}}};var Ir=[Ua,bs,Ps,En,Ca,ba,$a,js,Cs,qa,Zs,Ai,Ta,zi,Ys,Gs,Pa,wi,Sa,bi,vs,Ss,fs,ys,Li,_a,en,Os,Hi,Ls,xi,Xt,Xi,nn,Ea,Un,Fs,Zi,Ka];function Js(e,o,t){let r=e,n=[],a=[];for(let i of o){let l=!0;try{for(let[s,d]of Object.entries(i.globais(t))){if(r[s]!==void 0){l=!1,a.push({id:i.id,erro:new Error(`global ja definido: ${s}`)});continue}r[s]=d}}catch(s){l=!1,a.push({id:i.id,erro:s})}l&&n.push(i.id);try{r.SeiProEditorAdapter?.registerFeature?.({id:i.id})}catch{}}return{instalados:n,falhas:a}}function Xs(e,o){let t=[];for(let r of e)try{r.iniciar?.(o)}catch(n){t.push({id:r.id,erro:n})}return t}var el=`/*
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
`;var ol=`/*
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
`;mt(`${el}
${ol}`);var rl="__seiProEditorTs",Tr=window;if(!Tr[rl]){Tr[rl]=!0,Tr.SeiProUi={abrirHtml:t=>Oo(window,document,t),ligar:It};let e=Rr(window);e.aoRecusarEscrita(()=>X(document,"Esta se\xE7\xE3o do documento \xE9 somente leitura."));let o={adaptador:e,doc:document,win:window,base:document.currentScript?.getAttribute(Or)??"",checkOpcao:t=>Ln(t),verifyOpcao:t=>Pn(t)};!1;for(let t of Js(window,Ir,o).falhas)console.warn(`[SEIPro] recurso ${t.id} nao instalado:`,t.erro);e.waitReady(2e4).then(()=>{for(let t of Xs(Ir,o))console.warn(`[SEIPro] recurso ${t.id} falhou ao iniciar:`,t.erro);!1}).catch(t=>console.warn("[SEIPro] editor nao detectado:",t))}})();
