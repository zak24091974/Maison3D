var af=Object.defineProperty;var lf=(o,e)=>{for(var t in e)af(o,t,{get:e[t],enumerable:!0})};Array.prototype.at||Object.defineProperty(Array.prototype,"at",{configurable:!0,writable:!0,value:function(e){let t=Math.trunc(e)||0;return this[t<0?this.length+t:t]}});typeof globalThis.structuredClone!="function"&&(globalThis.structuredClone=o=>o===void 0?o:JSON.parse(JSON.stringify(o)));var bl=new URL(import.meta.url),fl=bl.searchParams.get("v"),gl=o=>new URL(`./fonts/${o}${fl?`?v=${fl}`:""}`,bl).href,_l="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";function vl(){if(typeof document>"u"||document.getElementById("m3d-fonts"))return;let o=document.createElement("style");o.id="m3d-fonts",o.textContent=`
@font-face{font-family:"Figtree";font-style:normal;font-display:swap;font-weight:300 900;src:url(${gl("figtree.woff2")}) format("woff2");unicode-range:${_l}}
@font-face{font-family:"Bricolage Grotesque";font-style:normal;font-display:swap;font-weight:200 800;src:url(${gl("bricolage-grotesque.woff2")}) format("woff2");unicode-range:${_l}}`,document.head.append(o)}var Ko=globalThis,Go=Ko.ShadowRoot&&(Ko.ShadyCSS===void 0||Ko.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,$r=Symbol(),wl=new WeakMap,Zn=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==$r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Go&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=wl.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&wl.set(t,e))}return e}toString(){return this.cssText}},yl=o=>new Zn(typeof o=="string"?o:o+"",void 0,$r),se=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((n,i,r)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[r+1],o[0]);return new Zn(t,o,$r)},xl=(o,e)=>{if(Go)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),i=Ko.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=t.cssText,o.appendChild(n)}},Sr=Go?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return yl(t)})(o):o;var{is:df,defineProperty:cf,getOwnPropertyDescriptor:uf,getOwnPropertyNames:hf,getOwnPropertySymbols:mf,getPrototypeOf:pf}=Object,Uo=globalThis,kl=Uo.trustedTypes,ff=kl?kl.emptyScript:"",gf=Uo.reactiveElementPolyfillSupport,Yn=(o,e)=>o,Mr={toAttribute(o,e){switch(e){case Boolean:o=o?ff:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Sl=(o,e)=>!df(o,e),$l={attribute:!0,type:String,converter:Mr,reflect:!1,useDefault:!1,hasChanged:Sl};Symbol.metadata??=Symbol("metadata"),Uo.litPropertyMetadata??=new WeakMap;var it=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$l){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(e,n,t);i!==void 0&&cf(this.prototype,e,i)}}static getPropertyDescriptor(e,t,n){let{get:i,set:r}=uf(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:i,set(s){let a=i?.call(this);r?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$l}static _$Ei(){if(this.hasOwnProperty(Yn("elementProperties")))return;let e=pf(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Yn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Yn("properties"))){let t=this.properties,n=[...hf(t),...mf(t)];for(let i of n)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,i]of t)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let i=this._$Eu(t,n);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let i of n)t.unshift(Sr(i))}else e!==void 0&&t.push(Sr(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xl(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:Mr).toAttribute(t,n.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){let n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Mr;this._$Em=i;let a=s.fromAttribute(t,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,t,n,i=!1,r){if(e!==void 0){let s=this.constructor;if(i===!1&&(r=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??Sl)(r,t)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:i,wrapped:r},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,r]of n){let{wrapped:s}=r,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};it.elementStyles=[],it.shadowRootOptions={mode:"open"},it[Yn("elementProperties")]=new Map,it[Yn("finalized")]=new Map,gf?.({ReactiveElement:it}),(Uo.reactiveElementVersions??=[]).push("2.1.2");var Rr=globalThis,Ml=o=>o,jo=Rr.trustedTypes,Tl=jo?jo.createPolicy("lit-html",{createHTML:o=>o}):void 0,Rl="$lit$",vt=`lit$${Math.random().toFixed(9).slice(2)}$`,Fl="?"+vt,_f=`<${Fl}>`,Kt=document,Xn=()=>Kt.createComment(""),Jn=o=>o===null||typeof o!="object"&&typeof o!="function",Fr=Array.isArray,bf=o=>Fr(o)||typeof o?.[Symbol.iterator]=="function",Tr=`[ 	
\f\r]`,Qn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Il=/-->/g,Pl=/>/g,Bt=RegExp(`>|${Tr}(?:([^\\s"'>=/]+)(${Tr}*=${Tr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),El=/'/g,zl=/"/g,Hl=/^(?:script|style|textarea|title)$/i,Hr=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),p=Hr(1),Te=Hr(2),gv=Hr(3),Gt=Symbol.for("lit-noChange"),w=Symbol.for("lit-nothing"),Al=new WeakMap,Vt=Kt.createTreeWalker(Kt,129);function Dl(o,e){if(!Fr(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Tl!==void 0?Tl.createHTML(e):e}var vf=(o,e)=>{let t=o.length-1,n=[],i,r=e===2?"<svg>":e===3?"<math>":"",s=Qn;for(let a=0;a<t;a++){let l=o[a],d,c,u=-1,h=0;for(;h<l.length&&(s.lastIndex=h,c=s.exec(l),c!==null);)h=s.lastIndex,s===Qn?c[1]==="!--"?s=Il:c[1]!==void 0?s=Pl:c[2]!==void 0?(Hl.test(c[2])&&(i=RegExp("</"+c[2],"g")),s=Bt):c[3]!==void 0&&(s=Bt):s===Bt?c[0]===">"?(s=i??Qn,u=-1):c[1]===void 0?u=-2:(u=s.lastIndex-c[2].length,d=c[1],s=c[3]===void 0?Bt:c[3]==='"'?zl:El):s===zl||s===El?s=Bt:s===Il||s===Pl?s=Qn:(s=Bt,i=void 0);let m=s===Bt&&o[a+1].startsWith("/>")?" ":"";r+=s===Qn?l+_f:u>=0?(n.push(d),l.slice(0,u)+Rl+l.slice(u)+vt+m):l+vt+(u===-2?a:m)}return[Dl(o,r+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},eo=class o{constructor({strings:e,_$litType$:t},n){let i;this.parts=[];let r=0,s=0,a=e.length-1,l=this.parts,[d,c]=vf(e,t);if(this.el=o.createElement(d,n),Vt.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=Vt.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(Rl)){let h=c[s++],m=i.getAttribute(u).split(vt),_=/([.?@])?(.*)/.exec(h);l.push({type:1,index:r,name:_[2],strings:m,ctor:_[1]==="."?Pr:_[1]==="?"?Er:_[1]==="@"?zr:_n}),i.removeAttribute(u)}else u.startsWith(vt)&&(l.push({type:6,index:r}),i.removeAttribute(u));if(Hl.test(i.tagName)){let u=i.textContent.split(vt),h=u.length-1;if(h>0){i.textContent=jo?jo.emptyScript:"";for(let m=0;m<h;m++)i.append(u[m],Xn()),Vt.nextNode(),l.push({type:2,index:++r});i.append(u[h],Xn())}}}else if(i.nodeType===8)if(i.data===Fl)l.push({type:2,index:r});else{let u=-1;for(;(u=i.data.indexOf(vt,u+1))!==-1;)l.push({type:7,index:r}),u+=vt.length-1}r++}}static createElement(e,t){let n=Kt.createElement("template");return n.innerHTML=e,n}};function gn(o,e,t=o,n){if(e===Gt)return e;let i=n!==void 0?t._$Co?.[n]:t._$Cl,r=Jn(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(o),i._$AT(o,t,n)),n!==void 0?(t._$Co??=[])[n]=i:t._$Cl=i),i!==void 0&&(e=gn(o,i._$AS(o,e.values),i,n)),e}var Ir=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,i=(e?.creationScope??Kt).importNode(t,!0);Vt.currentNode=i;let r=Vt.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let d;l.type===2?d=new to(r,r.nextSibling,this,e):l.type===1?d=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(d=new Ar(r,this,e)),this._$AV.push(d),l=n[++a]}s!==l?.index&&(r=Vt.nextNode(),s++)}return Vt.currentNode=Kt,i}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},to=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,i){this.type=2,this._$AH=w,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=gn(this,e,t),Jn(e)?e===w||e==null||e===""?(this._$AH!==w&&this._$AR(),this._$AH=w):e!==this._$AH&&e!==Gt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):bf(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==w&&Jn(this._$AH)?this._$AA.nextSibling.data=e:this.T(Kt.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=eo.createElement(Dl(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new Ir(i,this),s=r.u(this.options);r.p(t),this.T(s),this._$AH=r}}_$AC(e){let t=Al.get(e.strings);return t===void 0&&Al.set(e.strings,t=new eo(e)),t}k(e){Fr(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,i=0;for(let r of e)i===t.length?t.push(n=new o(this.O(Xn()),this.O(Xn()),this,this.options)):n=t[i],n._$AI(r),i++;i<t.length&&(this._$AR(n&&n._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=Ml(e).nextSibling;Ml(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},_n=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,i,r){this.type=1,this._$AH=w,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=w}_$AI(e,t=this,n,i){let r=this.strings,s=!1;if(r===void 0)e=gn(this,e,t,0),s=!Jn(e)||e!==this._$AH&&e!==Gt,s&&(this._$AH=e);else{let a=e,l,d;for(e=r[0],l=0;l<r.length-1;l++)d=gn(this,a[n+l],t,l),d===Gt&&(d=this._$AH[l]),s||=!Jn(d)||d!==this._$AH[l],d===w?e=w:e!==w&&(e+=(d??"")+r[l+1]),this._$AH[l]=d}s&&!i&&this.j(e)}j(e){e===w?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Pr=class extends _n{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===w?void 0:e}},Er=class extends _n{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==w)}},zr=class extends _n{constructor(e,t,n,i,r){super(e,t,n,i,r),this.type=5}_$AI(e,t=this){if((e=gn(this,e,t,0)??w)===Gt)return;let n=this._$AH,i=e===w&&n!==w||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==w&&(n===w||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ar=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){gn(this,e)}};var wf=Rr.litHtmlPolyfillSupport;wf?.(eo,to),(Rr.litHtmlVersions??=[]).push("3.3.3");var Cl=(o,e,t)=>{let n=t?.renderBefore??e,i=n._$litPart$;if(i===void 0){let r=t?.renderBefore??null;n._$litPart$=i=new to(e.insertBefore(Xn(),r),r,void 0,t??{})}return i._$AI(o),i};var Dr=globalThis,ie=class extends it{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Cl(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Gt}};ie._$litElement$=!0,ie.finalized=!0,Dr.litElementHydrateSupport?.({LitElement:ie});var yf=Dr.litElementPolyfillSupport;yf?.({LitElement:ie});(Dr.litElementVersions??=[]).push("4.2.2");var Lr={};lf(Lr,{EXTRA_LANGUAGES:()=>Ll,addTexts:()=>Sf,formatNumber:()=>ne,languageCode:()=>qo,languageReady:()=>Ut,loadLanguage:()=>oo,translate:()=>P});var xf={view:"3D",editor:"Editor",all_floors:"Alle Etagen",no_building:"Noch kein Grundriss vorhanden.",no_building_admin:"Noch kein Grundriss vorhanden. Im Editor zeichnest du deine erste Etage.",open_editor:"Editor \xF6ffnen",phone_hint:"Zeichnen geht am besten am PC oder Tablet \u2013 auf dem Handy kannst du ansehen und bedienen.",loading:"L\xE4dt \u2026",mirror_wait:"Warte auf den Editor \u2026 Tippe im Editor auf \u201E3D in eigenem Fenster\u201C.",mirror_gone:"Der Editor ist geschlossen. Dieses Fenster zeigt den letzten Stand.",mirror_fullscreen:"Vollbild",mirror_fullscreen_hint:"Die 3D-Ansicht f\xFCllt den ganzen Bildschirm (Esc beendet das)",load_error:"Laden fehlgeschlagen",saving:"Speichert \u2026",saved:"Gespeichert",save_error:"Speichern fehlgeschlagen",save_failed_detail:"Speichern fehlgeschlagen: {error}. Deine \xC4nderungen bleiben in diesem Browser erhalten.",needs_restart:"Eine neue Version von NeonPlan 3D ({frontend}) ist installiert, aber Home Assistant l\xE4uft noch mit {version}. Bitte Home Assistant neu starten \u2013 bis dahin kann das Speichern fehlschlagen.",needs_reload:"Diese Seite zeigt noch NeonPlan 3D {frontend}, Home Assistant hat schon {backend}. Bitte die Seite neu laden; in der Companion-App: Einstellungen \u2192 Companion-App \u2192 Frontend-Cache zur\xFCcksetzen.",reload_page:"Neu laden",needs_restart_old:"Eine neue Version von NeonPlan 3D ist installiert, aber Home Assistant l\xE4uft noch mit einer \xE4lteren. Bitte Home Assistant neu starten \u2013 bis dahin schl\xE4gt das Speichern fehl.",draft_found:"Nicht gespeicherte \xC4nderungen vom {time} gefunden.",zoom_style:"Beim Hineinzoomen",zoom_late_early:"fr\xFCh",zoom_scope_all:"Alle R\xE4ume",zoom_scope_room:"Nur der Raum",zoom_scope_hint:"Was beim Hineinzoomen in den Stil \xFCbergeht: alle R\xE4ume oder nur der Raum, in den du zoomst oder den du antippst \u2013 der Rest des Hauses bleibt im eingestellten Look",zoom_late_late:"sp\xE4t",zoom_late_hint:"Wann der Stil beim Hineinzoomen einsetzt: fr\xFCh (schon bei einer ge\xF6ffneten Etage) bis sp\xE4t (erst nah im Raum)",zoom_style_off:"Beim Hineinzoomen: bleibt",zoom_style_hint:"Von weitem bleibt das Haus im eingestellten Look, beim Hineinzoomen in eine Etage oder einen Raum geht es flie\xDFend in diesen Stil \xFCber \u2013 ohne Neuladen. Wirkt, wenn oben Neon, Blueprint oder Tag gew\xE4hlt ist.",holo_more:"mehr",holo_less:"weniger",draft_conflict:"Der Plan wurde inzwischen auf einem anderen Ger\xE4t gespeichert \u2013 hier steht jetzt dieser neuere Stand. Deine \xC4nderung von {time} beruhte auf dem \xE4lteren und ist nicht gespeichert.",draft_restore:"\xDCbernehmen und speichern",draft_discard:"Verwerfen",walls_auto:"W\xE4nde hoch",walls_cut:"Schnitt",plain_off:"Mit M\xF6beln",plain_on:"Nur Grundriss",plain_hint:"Nur Grundriss: W\xE4nde, T\xFCren, Fenster und Treppen ohne M\xF6bel \u2013 die Ger\xE4te bleiben.",reset_view:"\xDCbersicht",back:"Zur\xFCck",floor:"Etage",floors:"Etagen",floor_from_ha:"Etagen aus Home Assistant:",level:"Ebene {n}",elevation:"H\xF6he \xFCber Boden (m)",height:"Raumh\xF6he (m)",cut_height:"Schnitth\xF6he (m)",show_menu:"Anzeige",tool_menu:"Werkzeug",view_menu:"Ansicht",fit:"Grundriss komplett",room:"Raum",rooms:"R\xE4ume",room_id:"ID (Karten-Option room:)",area:"Bereich",x:"X (m)",z:"Y (m)",width:"Breite (m)",depth:"Tiefe (m)",points:"Eckpunkte",feed_drain:"Bodenablauf",hp_side_right:"rechts",hp_side_left:"links",hp_side_back:"hinten",wv_cat_base:"Unterschr\xE4nke & Boards",wv_cat_hang:"H\xE4ngend",wv_cat_tall:"Hochschr\xE4nke",wv_cat_living:"Sitzen & Liegen",wv_cat_light:"Leuchten",wv_cat_pack:"Aus deinen Packs",wv_cat_energy:"Energie",delete:"L\xF6schen",settings:"Einstellungen",furn_extra:"Zusatzwert am Symbol (Sensor, z. B. Wassertemperatur)",roof_basics:"Dachform",pendant_shade:"Schirm",pendant_globe:"Kugel",pendant_cone:"Kegel",pendant_drum:"Trommel",pkg_kitchen_row:"K\xFCchenzeile",pkg_kitchen_row_desc:"Zeile an der R\xFCckwand mit K\xFChlschrank, Backofen, Sp\xFCle, Sp\xFClmaschine und Herd, Oberschrank, Esstisch mit Pendelleuchte",pkg_kitchen_l:"K\xFCche in L-Form",pkg_kitchen_l_desc:"Zeile hinten und links, Kochinsel mit Barhockern",pkg_bath:"Bad",pkg_bath_desc:"Waschtisch, WC, Badewanne, Waschmaschine, Einbauspot",pkg_bedroom:"Schlafzimmer",pkg_bedroom_desc:"Doppelbett mit zwei Nachttischen, Schrank, Kommode, Deckenleuchte",pkg_living:"Wohnzimmer",pkg_living_desc:"TV-Board, Sofa, Couchtisch, Teppich, Sessel, Regal, Stehlampe, Pflanze",pkg_dining:"Esszimmer",pkg_dining_desc:"Esstisch mit vier St\xFChlen, Sideboard, Pendelleuchte",pkg_office:"B\xFCro",pkg_office_desc:"Schreibtisch mit B\xFCrostuhl, zwei Regale, Deckenleuchte",pkg_kids:"Kinderzimmer",pkg_kids_desc:"Einzelbett, Schreibtisch, Regal, Teppich",pkg_hall:"Flur",pkg_hall_desc:"Garderobe, zwei Einbauspots",cancel:"Abbrechen",confirm_switch:"{name} wirklich schalten?",grid:"Raster (m)",background_edit_hint:"Solange der Modus an ist: Bild ziehen verschiebt es, der Griff unten rechts zieht es gr\xF6\xDFer oder kleiner. Erst das Bild an den Ma\xDFstab anpassen, dann drehen.",hint_select:"Raum antippen zum Ausw\xE4hlen \xB7 Ecken ziehen \xB7 \u201E+\u201C auf einer Kante f\xFCgt einen Punkt ein \xB7 Pfeiltasten verschieben \xB7 Entf l\xF6scht \xB7 Strg+Z",hint_rect:"Ziehen, um ein Rechteck zu zeichnen",hint_polygon:"Punkte setzen \xB7 auf den ersten Punkt tippen oder Enter schlie\xDFt \xB7 Esc bricht ab",area_m2:"{a} m\xB2",mat_wood:"Holz",mat_oak:"Eiche",mat_tiles:"Fliesen",mat_carpet:"Teppich",mat_stone:"Stein",mat_concrete:"Beton",card_name:"Maison 3D",card_description:"Deine Wohnung in 3D (Neon).",stats:"{calls} Draw-Calls \xB7 {tris} Dreiecke",stats_fps:"{fps} B/s (langsamstes Bild {ms} ms)",stats_idle:"Ruhe (0 B/s)",stats_busy_camera:"Kamera",stats_busy_floors:"Etagen",stats_busy_openings:"T\xFCren/Fenster",stats_busy_flash:"Blitz",stats_busy_roof:"Dach",stats_busy_flow:"Stromfluss",stats_busy_effect:"Farbeffekt",stats_busy_robot:"Roboter",stats_busy_orbit:"Kamerafahrt",stats_busy_tint:"Raumfarbe",stats_busy_solar:"Solarmodule",stats_busy_sound:"Musik",stats_low:"Stufe Tablet, Pixeldichte {r}",stats_full:"volle Stufe, Pixeldichte {r}",floors_apart:"Auseinander",floors_stacked:"Gestapelt",roof_keep:"Dach bleibt",roof_keep_hint:"Das Dach bleibt beim Heranzoomen auf dem Haus, statt sich zu heben und auszublenden",floor_rooms_one:"1 Raum",floor_rooms:"{n} R\xE4ume",plan_main:"Zuhause",plan_pick:"Grundriss w\xE4hlen",plan_all:"Alle Grundrisse",plan_new:"Neuer Grundriss",plan_manage:"Grundrisse verwalten",plan_alerts_elsewhere:"{n} Warnung(en) in einem anderen Grundriss",card_plan:"Grundriss",plan_lights_on:"Lichter an",plan_open_now:"Fenster und T\xFCren offen",plan_open_n:"{n} offen",plan_site:"Grundst\xFCck",plan_alert:"{plan}: {text}",plan_alert_go:"Ansehen",card_rooms:"Nur diese R\xE4ume",card_rooms_hint:"Tippe R\xE4ume auf dem Plan an: Die Karte zeigt dann nur sie, mit ihren M\xF6beln und Ger\xE4ten \u2013 etwa f\xFCrs Kinderzimmer-Tablet oder eine Ferienwohnung. Ein einzelner Raum \xF6ffnet sich mit seinen Ger\xE4ten daneben. Leer: das ganze Haus.",card_rooms_leave:"Andere R\xE4ume d\xFCrfen ge\xF6ffnet werden",card_rooms_leave_hint:"Ohne Haken bleibt das Tablet in diesen R\xE4umen.",quality:"Qualit\xE4t",quality_auto:"Auto",quality_low:"Tablet",quality_high:"Hoch",state_on:"An",state_off:"Aus",state_open:"Offen",state_closed:"Zu",state_opening:"\xD6ffnet",state_closing:"Schlie\xDFt",state_playing:"Spielt",state_paused:"Pause",state_idle:"Bereit",state_locked:"Verriegelt",state_unlocked:"Entriegelt",state_detected:"Erkannt",state_clear:"Frei",state_unavailable:"Nicht verf\xFCgbar",state_heat:"Heizen",state_cool:"K\xFChlen",state_auto:"Automatik",state_heat_cool:"Heizen/K\xFChlen",state_dry:"Entfeuchten",state_fan_only:"L\xFCften",devices:"Ger\xE4te",panel_lights:"Licht",panel_covers:"Rolll\xE4den",panel_climate:"Heizung",panel_media:"Medien",panel_switches:"Schalter",panel_sensors:"Sensoren",panel_scenes:"Szenen & Skripte",panel_cameras:"Kameras",camera_live:"Livebild \xF6ffnen",through_camera:"Durch die Kamera schauen",through_blend:"\xDCberblendung",through_back:"Zur\xFCck zur Ansicht",through_full:"Vollbild",through_full_hint:"Das Kamerabild auf dem ganzen Bildschirm (Esc oder Zur\xFCck beendet es). Wo der Browser das nicht kann, \xF6ffnet sich die Kameraansicht von Home Assistant \u2013 dort auch mit Ton.",camera_mount:"Montage",camera_mount_wall:"Wand (Blickrichtung = Drehung)",camera_mount_ceiling:"Decke (Dome, rundum)",camera_fov_short:"Winkel \xB0",camera_reach_short:"Reichweite m",camera_tilt_short:"Neigung \xB0",camera_popup_open:"Durch die Kamera schauen",state_recording:"Nimmt auf",state_streaming:"Streamt",room_cleaning:"Reinigung (Saugroboter)",panel_clean:"Saugen",panel_everything_off:"Alles aus ({n})",panel_fold_open:"Ger\xE4te zeigen",panel_fold_close:"Einklappen",panel_fold_lights:"\u{1F4A1} {n} an",voice_clean_started:"Der Saugroboter f\xE4hrt los: {room}.",voice_clean_none:"F\xFCr {room} ist keine Reinigung eingestellt (Editor \u2192 Raum \u2192 Reinigung).",voice_off_done:"{room}: {n} Ger\xE4te aus.",voice_off_nothing:"{room}: Es ist schon alles aus.",voice_noroom:"Welcher Raum? Sag zum Beispiel \u201ESaug die K\xFCche\u201C, oder stell beim Tablet ein, wo es h\xE4ngt.",voice_noroom_open:"Tippe zuerst einen Raum an, dann gilt \u201Eda\u201C f\xFCr ihn.",panel_all_off:"Alle aus",panel_all_on:"Alle an",view_options:"Ansicht: Qualit\xE4t, Look, Symbole, FPS",panel_all_open:"Alle auf",panel_all_close:"Alle zu",central:"Zentral: alle Lichter, Rolll\xE4den und Favoriten",central_house:"Ganzes Haus",central_lights:"Lichter",central_covers:"Rolll\xE4den",central_on:"An",central_off:"Aus",central_open:"Auf",central_close:"Zu",central_sure:"Sicher?",central_favorites:"Favoriten",central_no_favorites:"Noch keine Favoriten. Im Editor unter \u201EFavoriten\u201C legst du Szenen, Skripte und Schalter fest.",view_settings:"Einstellungen",view_settings_admin:"Nur Administratoren k\xF6nnen diese Einstellungen \xE4ndern \u2013 sie gelten f\xFCr das ganze Haus.",view_settings_look:"Darstellung",glass_size:"Gr\xF6\xDFe der Glas-Kacheln",glass_size_hint:"Energie, W\xE4rmepumpe, Auto, Ger\xE4te und die anderen Glas-Kacheln in der 3D-Ansicht",view_settings_alerts:"Warnungen",view_settings_control:"Bedienung",view_settings_more:"Alle weiteren Einstellungen findest du im Editor unter \u2699 Einstellungen.",lines_add:"Hinzuf\xFCgen",lines_new:"Neuer Eintrag \u2026",sheet_mic:"Sprechen",sheet_listening:"Ich h\xF6re zu \u2026",sheet_mic_failed:"Nichts verstanden \u2013 das Mikrofon braucht HTTPS und eine Sprach-Pipeline mit Spracherkennung.",card_central:"Stern mit Zentral-Men\xFC",card_central_hint:"Alle Lichter und Rolll\xE4den der Etage oder des Hauses und die Favoriten aus dem Editor.",bg_map_1:"Tippe im Bild auf eine Au\xDFenecke des Hauses.",bg_map_2:"Jetzt im Bild auf die n\xE4chste Ecke derselben Au\xDFenwand.",bg_map_3:"Jetzt dieselbe erste Ecke am gelben Umriss der Karte antippen.",bg_map_4:"Und die zweite Ecke am Umriss \u2013 das Bild wird passend gedreht, skaliert und verschoben.",thumbs_fold:"Etagenbilder zu Kn\xF6pfen einklappen",thumbs_show:"Etagenbilder wieder zeigen",media_play_head:"Abspielen",own_action_navigate:"Seite \xF6ffnen",own_action_more_info:"Details einer Entit\xE4t",own_action_service:"Dienst aufrufen",own_action_fire_dom_event:"fire-dom-event (browser_mod)",own_target_navigate:"Pfad",own_target_more_info:"Entit\xE4t",own_target_service:"Dienst (domain.service)",panel_no_area:"Dieser Raum ist mit keinem Bereich verkn\xFCpft. Im Editor kannst du ihn verkn\xFCpfen.",panel_empty:"F\xFCr diesen Raum sind keine Ger\xE4te im Grundriss. Im Editor lassen sich Ger\xE4te platzieren oder mit \u2606 f\xFCrs Raumfenster ausw\xE4hlen.",close:"Schlie\xDFen",walk_start:"Rundgang durchs Haus",walk_title:"Rundgang",walk_end:"Beenden",walk_hint:"Ziehen: umsehen \xB7 Tippen auf den Boden: hinlaufen \xB7 W A S D / Pfeiltasten oder der Kn\xFCppel: laufen \xB7 Esc: beenden",card_next:"n\xE4chster Schritt \u2026",card_step_hole:"Durch ein Loch",card_step_fit:"Einbauen",card_step_end:"Oder ans Ziel",card_lay:"Verlegen",card_hole_out:"nach au\xDFen",card_hole_in:"nach innen",card_to:"Verbinden mit",card_through:"\xDCber (in Reihenfolge, wenn n\xF6tig)",card_group_pool:"Am Pool",card_group_tech:"Technik",card_group_joints:"T- und Y-St\xFCcke",card_group_holes:"L\xF6cher",card_open:"Anschl\xFCsse",card_open_other:"Karte dieses Teils \xF6ffnen",card_port:"Anschluss",card_via:"\xFCber",card_reroute:"Neu verlegen",card_disconnect:"Trennen",card_with:"verbinden mit \u2026",card_connect:"Verbinden",card_connect_with:"Verbinden mit \u2026",card_status:"{a} von {b} verbunden",card_show_plan:"Im Grundriss zeigen",card_show_wall:"In der Wandansicht zeigen",port_suction:"Saugseite",port_pressure:"Druckseite",port_pump:"Von der Pumpe",port_return:"R\xFCcklauf",port_waste:"Abwasser",port_in:"Eingang",port_out:"Ausgang",port_out1:"Ausgang 1",port_out2:"Ausgang 2",port_used:"belegt",joint_tee:"T-St\xFCck {n}",joint_y:"Y-St\xFCck {n}",joint_wall:"Loch {n} (Wand)",joint_floor:"Loch {n} (Boden)",wall_kit_hole_wall:"Loch in der Wand",wall_kit_hole_floor:"Loch im Boden",wall_kit_tee:"T-St\xFCck",wall_kit_y:"Y-St\xFCck",valve_top6:"6-Wege-Ventil oben",valve_side6:"6-Wege-Ventil seitlich",valve_four:"4-Wege-Ventil",conn_add:"Rohr hinzuf\xFCgen",conn_from:"Von",conn_via:"\xDCber (in Reihenfolge)",conn_add_via:"+ Loch, Kugelhahn, Sichtglas \u2026",conn_to:"Nach",conn_and:"Und nach (zweites Ziel, mit T-St\xFCck davor)",conn_choose:"w\xE4hlen \u2026",conn_create:"Anlegen",conn_hint:"Der Weg wird automatisch gelegt \u2013 drinnen an den Anschl\xFCssen entlang, drau\xDFen rechtwinklig unter der Erde. Feinverlegen in der Wandansicht und im Grundriss.",brightness:"Helligkeit",color_temp:"Farbtemperatur",color:"Farbe",position:"Position",cover_open:"Auf",cover_stop:"Stopp",cover_tilt:"Lamellen",cover_tilt_open:"Lamellen auf",cover_tilt_close:"Lamellen zu",cover_close:"Zu",target_temp:"Soll",current_temp:"Ist",temp_down:"K\xE4lter",temp_up:"W\xE4rmer",volume:"Lautst\xE4rke",play_pause:"Wiedergabe/Pause",previous:"Zur\xFCck",next:"Weiter",run:"Ausf\xFChren",details:"Details",hold_hint:"Antippen schaltet \xB7 lange dr\xFCcken \xF6ffnet Details",qm_off:"Aus",find:"Suchen",find_placeholder:"Wo ist \u2026? Ger\xE4t oder Raum",find_none:"Nichts gefunden",swipe_off:"Aus",card_section_view:"Ansicht",card_size:"Gr\xF6\xDFe",card_size_fixed:"Feste H\xF6he",card_size_fill:"Bildschirm f\xFCllen",card_fill_hint:"Am besten in einer Dashboard-Ansicht vom Typ \u201EPanel (1 Karte)\u201C \u2013 dann nimmt die Karte den ganzen Platz ein.",card_controls:"Schalter in der Karte",card_floor_thumbs:"Etagen als Mini-Ansichten",card_floor_thumbs_hint:"Kleine Bilder der Etagen am Rand \u2013 antippen wechselt die Etage",card_floor_thumbs_hint_start:"Die gew\xE4hlte Etage ist dann die Start-Etage \u2013 mit den Bildern am Rand wechselt man zu den anderen",card_room_names:"Raumnamen anzeigen",card_surroundings:"Umgebung aus der Karte zeigen",card_surroundings_hint:"Aus: Diese Karte zeigt das Haus ohne Nachbarh\xE4user, Stra\xDFen und B\xE4ume \u2013 ruhiger auf einem kleinen Bildschirm und leichter f\xFCr schwache Ger\xE4te.",card_section_kiosk:"Wandtablet (Kiosk)",card_section_features:"Funktionen",card_weather_plan:"wie im Plan eingestellt",card_pro_hint:"Bewegungsspur und Wetter sind Pro-Erweiterungen: ohne die passende Erweiterung bleiben die Schalter wirkungslos.",card_idle_return:"Zur\xFCck zur Startansicht nach",card_idle_off:"Nie",card_idle_min:"{n} min ohne Bedienung",card_idle_hint:"Nach der Wartezeit schlie\xDFt die Karte den Raum und zeigt wieder die Startansicht.",card_night:"Nachtdimmung",card_night_off:"Aus",card_night_sun:"Nach Sonnenstand",card_night_time:"Zeitraum",card_night_range:"Zeitraum (z. B. 22:00-06:00)",card_idle_orbit:"Kamerafahrt als Bildschirmschoner",card_idle_orbit_hint:"Nach der R\xFCckkehr dreht sich die Ansicht langsam, bis jemand das Tablet ber\xFChrt",card_dashboard:"Knopf zu einem Dashboard (Pfad)",card_dashboard_label:"Beschriftung des Knopfs",card_dashboard_hint:"Ein Knopf oben rechts in der Karte \xF6ffnet das Dashboard oder die Ansicht mit diesem Pfad, z. B. /lovelace/home oder /dashboard-haus/0. Ohne Beschriftung zeigt er \u2302.",card_alerts:"Warnungen anzeigen",card_alerts_hint:"Rauch, Gas, CO, Wasser, Alarmanlage und offene Fenster bei Regen: der Raum pulsiert, oben erscheint ein Hinweis",card_alert_jump:"Bei neuer Warnung zum Raum springen",card_alert_jump_hint:"Die Ansicht wechselt selbst zur Etage und zum Raum der Warnung",director:"Live-Regie",director_motion_off:"Aus",director_motion_person:"Nur Personen",director_motion_all:"Jede Bewegung",voice:"Sprachsteuerung",aliases:"Weitere Namen f\xFCr die Sprache",voice_showing:"Ich zeige {name}.",screen_name:"Bildschirmname (f\xFCr Assist)",screen_name_placeholder:"z. B. K\xFCche",screen_name_hint:"Fragst du Assist (\u201EZeig das Wohnzimmer\u201C) oder ruft eine Automation den Dienst maison3d.ask, reagiert jede offene NeonPlan-Ansicht. Nennt der Dienst einen Bildschirm, reagiert nur die Ansicht mit diesem Namen.",card_voice_area:"Raum f\xFCr \u201Ehier\u201C",card_voice_area_none:"Keiner (Einstellung des Ger\xE4ts)",card_voice_area_hint:"H\xE4ngt das Tablet mit diesem Dashboard in einem Raum, gelten S\xE4tze ohne Raumnamen (\u201ELicht an\u201C, \u201EMach hier das Licht aus\u201C) f\xFCr diesen Bereich. Ohne Auswahl gilt der Raum, der auf dem Ger\xE4t selbst eingestellt ist.",voice_button:"Sprechen",voice_listen:"Ich h\xF6re zu \u2026",voice_none:"Nichts verstanden",voice_silent:"Das Mikrofon liefert nur Stille. Meist h\xE4lt eine andere App es fest \u2013 in Fully Kiosk die Bewegungserkennung per Ger\xE4usch ausschalten (Motion Detection \u2192 Acoustic Detection) und neu laden.",voice_no_pipeline:"Keine Spracherkennung in Assist eingerichtet (Einstellungen \u2192 Sprachassistenten).",voice_denied:"Mikrofon nicht freigegeben \u2013 nur \xFCber https und mit Freigabe im Browser bzw. in Fully Kiosk.",voice_error:"Sprachsteuerung: {msg}",error_webgl:"Der Browser stellt gerade keine 3D-Grafik (WebGL) bereit \u2013 am Grundriss liegt es nicht. Browser oder App ganz schlie\xDFen und neu starten; hilft das nicht, in den Browser-Einstellungen die Hardware-Beschleunigung einschalten oder den Rechner neu starten.",card_voice:"Sprachsteuerung (Mikrofon-Knopf)",card_voice_hint:"\u201EZeig das Wohnzimmer\u201C zeigt den Raum, andere S\xE4tze gehen an Assist. Braucht https und ein freigegebenes Mikrofon",voice_sentences_distinct:"Nur eindeutige (\u201EZeig \u2026\u201C, \u201EFrag das Haus \u2026\u201C, \u201ENeonPlan, \u2026\u201C)",voice_sentences_all:"Alle Fragen (f\xE4ngt auch S\xE4tze ab, die Home Assistant selbst beantwortet)",voice_sentences_off:"Keine (Standard \u2013 keine Satzdatei)",backdrop:"Hintergrund",backdrop_look:"Himmel des Looks (Standard)",backdrop_gradient:"Farbverlauf",backdrop_image:"Bild",card_director:"Live-Regie (Kamera-Cockpit)",card_director_hint:"Die Karte zeigt von selbst, was passiert. Welche Ereignisse, legst du im Editor unter \u201ELive-Regie\u201C fest.",card_scenes:"Szenen-Kn\xF6pfe im Raum",card_scenes_hint:"Szenen und Skripte des Bereichs als Kn\xF6pfe unter der 3D-Ansicht, wenn ein Raum gew\xE4hlt ist",card_motion_trail:"Bewegungsspur",card_camera_wall:"Knopf \u201EKameras\u201C (Kamera-Wand)",card_camera_wall_hint:"Ein Knopf unten in der Karte \xF6ffnet die Kamera-Wand mit allen Livebildern (Pro: Kamera-Cockpit).",card_motion_trail_hint:"Wo in den letzten 30 Minuten Bewegung gemeldet wurde, mit Uhrzeit (Bewegungs-, Pr\xE4senz- und Kamerasensoren)",trail_short:"Spur",cameras_short:"Kameras",camera_wall_title:"Kamera-Wand",camera_wall_hint:"Kamera-Wand: alle Livebilder auf einmal; Antippen zeigt ein Bild gro\xDF, ein roter Rahmen zeigt Bewegung",camera_wall_all:"Alle Kameras",camera_still:"Standbild, alle {s} s neu",camera_wall_big:"Bild gro\xDF zeigen",detect_person:"Person",detect_car:"Fahrzeug",detect_pet:"Tier",detect_motion:"Bewegung",weather_short:"Wetter",weather_entity:"Wetter-Entit\xE4t",weather_effect_rain:"Regen",weather_effect_snow:"Schnee",weather_effect_fog:"Nebel (graut die Szene ein)",weather_effect_clouds:"Wolken dunkeln Himmel und Sonne ab",weather_effect_lightning:"Blitze bei Gewitter",weather_effect_sky:"Sonne und Mond am Himmel",rain_warning:"Warnung: Fenster offen bei Regen",sun_patches:"Sonnenlicht durch die Fenster",sun_shadow:"Sonnenbahn und Hausschatten",tap_in_room:"Ger\xE4te nur im ge\xF6ffneten Raum schalten",tap_in_room_hint:"In der Haus- und Etagenansicht \xF6ffnet ein Tipp auf ein Ger\xE4t seinen Raum, statt es zu schalten \u2013 so l\xF6st ein Tipp auf die Etage nicht aus Versehen einen Rollladen aus. Im ge\xF6ffneten Raum bleibt alles wie gewohnt; langes Dr\xFCcken \xF6ffnet \xFCberall das Men\xFC.",right_click_back:"Rechtsklick geht eine Ebene zur\xFCck",right_click_back_hint:"Ein kurzer Rechtsklick in der 3D-Ansicht schlie\xDFt den Raum bzw. geht vom Stockwerk zum Haus zur\xFCck. Aus: Ein Rechtsklick wirkt wie ein Klick.",sun_shadow_hint:"\xDCber dem Haus zeigt ein Bogen den Weg der Sonne heute mit Auf- und Untergang, auf dem Boden liegt der Schatten des Hauses und wandert mit der Sonne. Braucht die Nordrichtung; auf der Stufe \u201ETablet\u201C nur der Bogen.",sky:"Echter Himmel",sky_hint:"Hinter dem Haus ein Himmel nach dem echten Sonnenstand: Abendrot, Sterne, die mit der Nacht wandern, und der Mond in seiner echten Phase. Mit \u201EWetter drau\xDFen\u201C ziehen Wolken mit dem Wind. Aus bei eigenem Hintergrund und im Bauplan-Look; auf der Stufe \u201ETablet\u201C ein ruhiges Standbild.",flyin:"Anflug aus dem All",flyin_hint:"Beim \xD6ffnen dreht sich ein Neon-Globus zu deinem Zuhause und taucht hinein, die Kamera fliegt von hoch oben aufs Haus. Einmal pro Laden der Seite; ein Tipp \xFCberspringt es. Nicht im Editor und nicht auf der Stufe \u201ETablet\u201C.",sun_arc:"Sonnenbogen um",sun_arc_house:"das Haus",sun_arc_plot:"das ganze Grundst\xFCck",sun_arc_hint:"Wo Sonnenbogen und Kompassring stehen: um das Haus (Standard) oder um alles Gezeichnete \u2013 R\xE4ume, Au\xDFenfl\xE4chen, Z\xE4une und freie W\xE4nde.",window_glow:"Fenster leuchten nachts nach drau\xDFen",window_glow_hint:"Ist es drau\xDFen dunkel, f\xE4llt das Licht beleuchteter R\xE4ume durch die Fenster als warmer Schein auf Rasen und Terrasse davor \u2013 in der Lichtfarbe des Raums, schw\xE4cher hinter heruntergelassenen Rolll\xE4den.",gpu_safe_note:"In diesem Browser sind Sonnenbahn, Hausschatten und der Fensterschein bei Nacht aus: Gleich nach dem Start ging die Grafik verloren. Die n\xE4chste NeonPlan-Version versucht es wieder.",weather_hint:"Wetter drau\xDFen: Regen, Schnee, Nebel und Wolken aus der Wetter-Entit\xE4t, Sonne und Mond nach sun.sun",card_weather:"Wetter drau\xDFen",card_weather_hint:"Regen, Schnee, Nebel und Wolken aus der ersten Wetter-Entit\xE4t (weather_entity w\xE4hlt eine andere); auf Stufe Tablet nur die Bew\xF6lkung",trail_hint:"Bewegungsspur: wo in den letzten 30 Minuten Bewegung gemeldet wurde, mit Uhrzeit",alerts:"Warnungen",alert_smoke:"Rauch: {name}",alert_gas:"Gas: {name}",alert_co:"Kohlenmonoxid: {name}",alert_water:"Wasser: {name}",alert_alarm:"Alarm ausgel\xF6st",alert_alarm_pending:"Alarm wird ausgel\xF6st",alert_window_rain:"Fenster offen bei Regen: {name}",alert_power_outage:"Stromausfall: {name}",alert_contact_unavailable:"Kontakt nicht verf\xFCgbar: {name}",alert_short_contact_unavailable:"Kontakt nicht verf\xFCgbar",alert_unavailable:"Warnen, wenn ein Fenster- oder T\xFCrkontakt nicht verf\xFCgbar ist",alert_unavailable_hint:"Ist ein Kontakt 10 Minuten lang \u201Enicht verf\xFCgbar\u201C (leere Batterie, au\xDFer Funkreichweite), sieht das Fenster in 3D zu aus, obwohl es niemand wei\xDF. Dann kommt eine Warnung.",alert_names:"Ger\xE4tenamen in Warnungen zeigen",alert_names_hint:"An: \u201EK\xFCche \xB7 Rauch: Rauchmelder K\xFCche\u201C. Aus: nur \u201EK\xFCche \xB7 Rauch\u201C \u2013 k\xFCrzer auf dem Wandtablet. Ohne Raum bleibt der Ger\xE4tename stehen.",alert_short_smoke:"Rauch",alert_short_gas:"Gas",alert_short_co:"Kohlenmonoxid",alert_short_water:"Wasser",alert_short_alarm:"Alarm ausgel\xF6st",alert_short_alarm_pending:"Alarm wird ausgel\xF6st",alert_short_window_rain:"Fenster offen bei Regen",alert_short_power_outage:"Stromausfall",power_outage:"Stromausfall",room_names_short:"Raumnamen",floor_stack_short_dim:"Abgedunkelt",floor_stack_short_stacked:"Gestapelt",floor_stack_short_single:"Einzeln",size_short_w:"B",size_short_d:"T",size_short_h:"H",card_floor_stack:"Etagen darunter",floor_stack_dim:"Abgedunkelt",floor_stack_stacked:"Gestapelt (ganzes Haus bis hier)",floor_stack_single:"Ausgeblendet (nur diese Etage)",card_control_walls:"W\xE4nde hoch/Schnitt",card_control_floors:"Etagen auseinander",card_control_temperature:"Temperatur",card_control_humidity:"Feuchte",card_control_co2:"CO\u2082",card_controls_hint:"W\xE4nde hoch/Schnitt, Etagen auseinander und Temperatur, Feuchte, CO\u2082 zum Umschalten",controls_hide:"Bedienelemente ausblenden \u2013 nur die 3D-Ansicht bleibt",nav_wrap:"Leiste umbrechen: alle Etagen und R\xE4ume auf mehreren Zeilen",nav_row:"Leiste in einer Zeile (seitlich scrollen)",controls_show:"Bedienelemente wieder einblenden",card_controls_hidden:"Mit ausgeblendeten Bedienelementen starten",card_pets:"Haustiere zeigen",card_ghost:"Halloween-Geist zeigen",card_ghost_hint:"Fun-Pack Halloween: der Geist schwebt auch durch das Haus dieser Karte (z. B. am Wandtablet ausschalten)",card_pets_hint:"Fun-Pack Haustiere: die angelegten Tiere in dieser Karte zeigen (z. B. am Wandtablet ausschalten)",news_later:"Sp\xE4ter",news_never:"Nicht mehr anzeigen",gift_title:"\u{1F381} Zwei Geschenke f\xFCr dich: Winter und Haustiere",gift_text:"Die Fun-Packs Winter & Weihnachten (Lichterketten am Dach, Schnee, Weihnachtsbaum, Adventskranz und ein Silvester-Feuerwerk) und Haustiere (Katze, Hund und Kaninchen, die durch dein Haus laufen) liegen gratis in deinem Kundenkonto. Unter Erweiterungen installierst du sie mit einem Klick.",gift_install:"Zu den Erweiterungen",gift_title_free:"\u{1F381} Gratis: Winter und Haustiere",gift_text_free:"Lichterketten am Dach, Schnee, Weihnachtsbaum, Adventskranz und ein Silvester-Feuerwerk \u2013 dazu Katze, Hund und Kaninchen, die in deinem 3D-Haus leben. Beide Fun-Packs gibt es kostenlos mit einem Kundenkonto: Konto anlegen, E-Mail best\xE4tigen, den Schl\xFCssel aus der Mail unter Erweiterungen \u2192 Shop-Verbindung einf\xFCgen. Danach siehst du neue Packs direkt hier.",gift_register:"Kostenloses Konto anlegen",card_controls_hidden_hint:"Nur die 3D-Ansicht; ein Auge unten links holt Leisten, Werte und Schalter zur\xFCck",card_controls_hide_after:"Bedienelemente ausblenden nach",card_hide_after_s:"{n} s ohne Ber\xFChrung",card_fullscreen_button:"Vollbild-Taste",card_fullscreen_button_hint:"Blendet das Dashboard drumherum aus (z. B. am Wandtablet)",fullscreen:"Vollbild",fullscreen_exit:"Vollbild beenden",card_section_show:"Anzeigen",card_floor:"Etage",card_floor_house:"Ganzes Haus (Etage antippen zum \xD6ffnen)",card_height:"H\xF6he (Pixel)",card_walls:"W\xE4nde",card_quality_hint:"\u201ETablet\u201C ist die sparsamste Stufe \u2013 ideal f\xFCr Fire-Tablets und andere Wandtablets.",card_flows_switch:"Schalter in der Karte",card_flows_on:"Immer an",card_flows_off:"Immer aus",holos:"Hologramme",holos_hint:"Hologramme der Anlage und der Ger\xE4te ein- oder ausblenden",card_energy:"Energiewerte oben anzeigen (Energie Pro)",card_room_panel:"Raum-Details beim Antippen",card_room_panel_hint:"Lichter, Rolll\xE4den und Kameras des Raums in einem Seitenfenster",card_explode:"Etagen in der Hausansicht auseinanderziehen",card_roof:"Dach zeigen",card_roof_hint:"Aus: Das Haus erscheint ohne Dach, als h\xE4tte es keins \u2013 die R\xE4ume liegen offen (Solarfelder auf dem Dach entfallen mit)",card_roof_fade:"Dach beim Heranzoomen ausblenden",card_roof_fade_hint:"Aus: Das Dach bleibt auf dem Haus, auch wenn die Kamera nah herankommt.",card_templates:"Karten-Vorlagen",card_templates_intro:"Stell eine Dashboard-Karte einmal hier ein, zum Beispiel \u201EK\xFCche Fire-Tablet\u201C. Auf dem Tablet w\xE4hlst du im Kartenformular nur noch die Vorlage. \xC4nderst du sie hier, \xFCbernimmt jedes Tablet mit dieser Vorlage sie von selbst.",card_templates_empty:"Noch keine Vorlage. Leg mit \u201E+ Neue Vorlage\u201C die erste an.",card_templates_no_editor:"Das Kartenformular lie\xDF sich nicht laden. Lade die Seite neu (Strg+F5).",card_template_new:"Neue Vorlage",card_template_new_name:"Neue Vorlage",card_template_copy_name:"{name} (Kopie)",card_template_delete_ask:"Vorlage \u201E{name}\u201C l\xF6schen? Karten, die sie nutzen, laufen dann mit ihren eigenen Einstellungen weiter.",card_template_reloaded:"Neu laden geschickt: die offenen Bildschirme laden in den n\xE4chsten Sekunden neu.",card_template_reload_failed:"Neu laden ging nicht. L\xE4uft NeonPlan in Home Assistant schon in dieser Version (nach einem Update neu starten)?",card_template_reload_all:"Alle Bildschirme neu laden",card_template_reload_hint:"L\xE4dt jede offene NeonPlan-Ansicht neu, etwa nach einem Update. In Automationen: Aktion \u201Emaison3d.reload_screens\u201C.",card_template_name:"Name",card_template_duplicate:"Duplizieren",card_template_preview:"Vorschau",card_template_preview_off:"Vorschau aus",card_template_preview_on:"Vorschau zeigen",card_template_where:"Wo h\xE4ngt das Tablet?",card_template_where_hint:"Der Raum f\xFCr \u201Ehier\u201C: \u201EMach hier das Licht an\u201C gilt dann f\xFCr diesen Bereich, auch wenn die Karte immer das Erdgeschoss zeigt.",card_template_reloading:"Wird neu geladen \u2026 (ein paar Sekunden)",screen_reloading:"L\xE4dt neu \u2026",card_template_open:"Im NeonPlan-Editor bearbeiten",card_template_make:"Vorlage im NeonPlan-Editor anlegen",card_template_screen:"Bildschirm",card_template_screen_tablet:"Tablet 10\u2033 quer (Fire HD 10)",card_template_screen_small:"Tablet 7\u2033 quer (Fire 7)",card_template_screen_upright:"Tablet hochkant",card_template_screen_phone:"Handy",card_tab_for:"Allgemein",card_templates_screens:"Bildschirme",card_templates_phones:"Handys",card_templates_none:"Noch keine",card_template_use_title:"So nutzt du die Vorlage im Dashboard",nav_lights:"Licht",nav_climate:"Heizung",nav_page:"Seite",nav_all_on:"Alle an",nav_all_off:"Alle aus",nav_dev_on:"An",nav_dev_off:"Aus",card_phone_place:"Eigener Platz {n}",card_phone_place_none:"Keiner",card_phone_place_lights:"Licht \u2013 alle Lampen nach Etage",card_phone_place_climate:"Heizung \u2013 alle Thermostate nach Etage",card_phone_place_action:"Szene oder Skript ausf\xFChren",card_phone_place_link:"Seite eines Dashboards \xF6ffnen",card_phone_place_name:"Name in der Leiste (leer: automatisch)",card_phone_place_icon:"Symbol (ein Emoji, leer: automatisch)",card_phone_place_entity:"Szene oder Skript",card_phone_place_path:"Pfad in Home Assistant",card_phone_place_hint:"Bis zu zwei eigene Pl\xE4tze stehen in der Leiste vor \u201EMehr\u201C. Ein Platz ohne passende Ger\xE4te im Haus bleibt weg.",card_for:"Wof\xFCr ist die Karte?",card_for_large:"Tablet oder gro\xDFer Bildschirm",card_for_phone:"Handy",card_for_large_hint:"Das Haus gro\xDF im Bild, mit Schaltern, Raumleiste und Etagenbildern nach Wahl \u2013 f\xFCr Wandtablet, PC und Fernseher.",card_for_phone_hint:"Die Karte f\xFCllt den Bildschirm und bekommt unten eine Leiste f\xFCr den Daumen: Jetzt, R\xE4ume, Rolll\xE4den, Mehr. Die eigenen Schalter, die Raumleiste und die Etagenbilder der Karte entfallen. Am besten auf einer eigenen Ansicht des Dashboards.",card_section_phone:"Die Leiste am Handy",card_phone_rooms:"R\xE4ume",card_phone_rooms_hint:"Die R\xE4ume nach Etage als Kacheln mit Lichtern, offenen Fenstern und Musik; ein Tipp springt in den Raum.",card_phone_covers:"Rolll\xE4den",card_phone_covers_hint:"Alle Rolll\xE4den des Hauses auf einer Seite, mit \u201EAlle auf\u201C und \u201EAlle zu\u201C.",card_phone_favorites:"Favoriten oben in der Liste",card_phone_favorites_hint:"Die Favoriten des Hauses als Kn\xF6pfe \xFCber \u201EWas ist los?\u201C.",card_phone_solo_hint:"Ein Raum, in den du springst, steht allein im Bild. Jedes Ger\xE4t kann das unter \u201EMehr\u201C f\xFCr sich umstellen.",card_phone_start_now:"Mit der Liste starten",card_phone_start_now_hint:"Die Karte \xF6ffnet mit \u201EWas ist los?\u201C statt mit dem Haus.",card_template_new_large:"F\xFCr Tablet / gro\xDFen Bildschirm",card_template_new_phone:"F\xFCrs Handy",card_template_new_name_phone:"Handy",card_template_preview_look:"Drehen, zoomen und R\xE4ume \xF6ffnen geht wie auf der Karte. Geschaltet wird in der Vorschau nichts.",card_template_where_other:"Weitere Bereiche",card_template_voice_off:"Der Mikrofon-Knopf ist in dieser Vorlage aus. Ohne ihn h\xF6rt das Tablet nicht zu.",card_template_voice_on:"Mikrofon-Knopf einschalten",card_template_own:"Diese Karte hat noch alte Einstellungen, die mit der Vorlage nicht mehr gelten: {list}.",card_template_own_clear:"Aufr\xE4umen (nur die Vorlage behalten)",card_template_mode:"\xC4nderungen:",card_template_live:"Sofort auf die Tablets",card_template_manual:"Erst mit Knopf \xFCbertragen",card_template_pending:"Noch nicht \xFCbertragen: Die Tablets zeigen den alten Stand, die Vorschau schon den neuen.",card_template_publish:"Auf Tablets \xFCbertragen",card_template_discard:"Verwerfen",card_template_published:"\xDCbertragen: Die Tablets zeigen jetzt den neuen Stand.",card_template_preview_big:"Gro\xDF",card_template_preview_small:"Klein",card_template_use:"So nutzt du sie: Auf dem Tablet die NeonPlan-Karte hinzuf\xFCgen und oben die Vorlage w\xE4hlen, oder im YAML:",card_template_copy:"Kopieren",card_template_copied:"Kopiert.",card_template_reload:"Bildschirme mit dieser Vorlage neu laden",card_template:"Vorlage",card_template_none:"Keine \u2013 hier einstellen",card_template_hint:"Karten-Vorlagen baust du im NeonPlan-Editor unter \u2699 Einstellungen \u2192 Karten-Vorlagen. Dann w\xE4hlst du hier nur noch eine aus.",card_template_on:"Diese Karte wird von der Vorlage gesteuert. \xC4ndere sie im NeonPlan-Editor unter \u2699 Einstellungen \u2192 Karten-Vorlagen, jedes Tablet \xFCbernimmt das von selbst.",card_template_missing:"Die Karten-Vorlage \u201E{name}\u201C gibt es im Plan nicht mehr. Die Karte nutzt ihre eigenen Einstellungen.",card_plain:"Nur Grundriss (ohne M\xF6bel)",room_bar:"Raum-Leiste",room_bar_hint:"Unten eine Karte pro Raum: Temperatur, offene Fenster, was l\xE4uft und ein Licht-Schalter. Tippen fliegt in den Raum. Oben stehen dann nur noch die Etagen; das Auge l\xE4sst die Leiste stehen.",room_bar_none:"Ohne Raum-Leiste",room_bar_rooms:"Raum-Leiste",room_bar_all:"+ Favoriten",room_bar_hide:"Raum-Leiste einklappen",room_bar_on:"An",room_bar_off:"Aus",room_bar_light:"Licht",room_bar_activate:"Aktivieren",room_bar_lights:"{n} an",room_bar_lights_off:"Lichter im Raum ausschalten",room_bar_open:"offen",room_bar_playing:"l\xE4uft",card_room_bar:"Raum-Leiste unten",card_room_bar_favorites:"Favoriten in der Raum-Leiste",card_room_bar_favorites_hint:"Szenen, Skripte und Schalter aus den Favoriten (Einstellungen \u2192 Favoriten) vorne in der Leiste.",show_if:"Nur zeigen, wenn \u2026",card_stats:"Leistungsanzeige (Bilder pro Sekunde)",card_stats_hint:"Zum Pr\xFCfen, wie fl\xFCssig die Karte auf dem Ger\xE4t l\xE4uft",packs:"M\xF6bel-Packs",lib_badge_light:"Leuchte: l\xE4sst sich mit einem Licht verkn\xFCpfen und in 3D schalten",lib_badge_electric:"Elektrisch: l\xE4sst sich mit Entit\xE4t und Leistungssensor verkn\xFCpfen (schalten, Bild, Verbrauch)",lib_badge_hint:"M\xF6bel mit Symbol lassen sich mit Entit\xE4ten verkn\xFCpfen: Leuchten schalten, Bildschirme zeigen Bilder, Ger\xE4te ihren Verbrauch.",pack_error_wrong_instance:"Dieses Pack ist f\xFCr eine andere Home-Assistant-Installation signiert. Im Shop-Konto l\xE4sst es sich f\xFCr diese Installation neu laden.",license_error_invalid_key:"Diesen Schl\xFCssel kennt der Shop nicht. Er sieht so aus: NP-XXXX-XXXX-XXXX-XXXX.",license_error_activation_limit:"Dieser Schl\xFCssel ist schon mit der erlaubten Zahl von Installationen verbunden.",license_error_shop_unreachable:"Der Shop ist gerade nicht erreichbar. Installierte Packs funktionieren weiter.",license_error_not_owned:"Dieses Pack geh\xF6rt nicht zu diesem Konto.",license_error_no_key:"Zuerst den Lizenzschl\xFCssel eintragen.",license_error_wrong_instance:"Der Shop hat das Pack f\xFCr eine andere Installation signiert.",license_error_rate_limit:"Der Shop ist gerade ausgelastet. Bitte in einer Minute noch einmal versuchen.",pro_title:"NeonPlan Pro",pro_feature_camera_cockpit:"Kamera-Cockpit: durch die Kamera schauen, Bewegungsspur, Kamera-Wand und Erkennungs-Pins (Person, Fahrzeug, Tier)",pro_name_camera_cockpit:"Kamera-Cockpit",pro_name_weather:"Wetter drau\xDFen",pro_name_screens:"Bildschirme live",ext_tab:"Erweiterungen",offers_kind_pack:"M\xF6bel-Pack",offers_kind_pro:"Pro-Erweiterung",offers_pass_only:"Nur im Supporter-Pass",offers_kind_bundle:"Bundle",offers_kind_fun:"Fun-Pack \xB7 kostenlos f\xFCr Kunden",offers_dot:"Neues im Shop",ext_badge_new:"{n} neu",ext_badge_ready:"{n} bereit",ext_badge_ready_hint:"Packs zum Installieren oder Aktualisieren \u2013 ein Klick unter Erweiterungen",fun_intro:"Kostenlose Extras zum Spa\xDF \u2013 f\xFCr jeden mit Kundenkonto. Mit verbundenem Schl\xFCssel liegen sie oben bei deinen Packs zum Installieren; hier schaltest du sie ein und aus.",pet_kind_cat:"\u{1F431} Katze",pet_kind_dog:"\u{1F436} Hund",pet_kind_rabbit:"\u{1F430} Kaninchen",pet_fur_orange:"Rot",pet_fur_tabby:"Getigert",pet_fur_black:"Schwarz",pet_fur_white:"Wei\xDF",pet_fur_grey:"Grau",pet_fur_brown:"Braun",pet_fur_calico:"Gl\xFCckskatze",pet_fur_golden:"Golden",pet_fur_cream:"Creme",pet_breed_dachshund:"Dackel",pet_breed_pug:"Mops",pet_breed_terrier:"Terrier",pet_breed_labrador:"Labrador",pet_breed_shepherd:"Sch\xE4ferhund",pet_floor_auto:"Erdgeschoss",print_dot:"Neu",print_dot_hint:"Neu f\xFCr Supporter: NeonPlan Print",beta_bar:"Beta \u2013 du testest als Supporter zuerst. Feedback gern auf Discord (#beta-feedback).",manual:"Anleitung",manual_more:"Mehr erfahren",pro_feature_weather:"Wetter drau\xDFen: Regen, Schnee, Wolken, Sonne und Mond",pro_feature_screens:"Bildschirme live: App-Farbe und Cover des Media Players, Bildregeln, Kamera-Livebild auf Bildschirmen",pro_feature_energy_pro:"Energie Pro: Stromfluss-Leitungen durchs Haus, lebende Solarmodule, Glas-Hologramme f\xFCr Anlage und Ger\xE4te, Gas- und Wasserverbrauch von heute \u2013 W\xE4rme folgt als Update",pro_name_sound:"Klang & Kino",pro_feature_sound:"Klang & Kino: Lautsprecher zeigen Cover, Titel und Lautst\xE4rke als Glaskarte, Schallringe um spielende Lautsprecher, Multiroom-Gruppen als Linien, Schnellmen\xFC mit Play, Pause, Titelwechsel und Lautst\xE4rke",pro_feature_auto_pro:"Auto Pro: Das Auto auf dem Stellplatz zeigt Ladestand, Reichweite, Laden, Verriegelung und Klima aus seiner Integration \u2013 Lichtband in der Ladestandsfarbe, Pin mit Prozent und Kilometern, Schnellmen\xFC mit Verriegeln, Klima und Laden, \u201Eunterwegs\u201C mit Standort",pro_name_time_travel:"Zeitreise",pro_name_pool:"Pool Pro",pro_feature_pool:"Pool Pro (Modul): Das Wasser leuchtet in der Farbe der Poolbeleuchtung und bewegt sich, wenn die Filterpumpe l\xE4uft; die Glaskarte zeigt Wassertemperatur, W\xE4rmepumpe mit Solltemperatur, pH, Chlor/Redox und Salz mit Ampel; die Abdeckung f\xE4hrt \xFCber das Wasser; Warnungen bei pH, Chlor, Salz und Frost; die Pooltechnik baut sich auf Knopfdruck auf, das Wasser flie\xDFt sichtbar durch die Rohre",pool_pump:"Filterpumpe",pool_ph:"pH-Wert",pool_shape:"Form",pool_shape_rect:"Eckig",pool_shape_round:"Rund",pool_shape_oval:"Oval",pool_shape_free:"Frei",hint_pool:"Form w\xE4hlen und den Pool aufziehen \xB7 Pool antippen zum Ausw\xE4hlen",pool_port_skimmer:"Skimmer",pool_port_drain:"Bodenablauf",pool_port_inlet:"Einlass",pool_port_waste:"Abwasser",furn_pool_pump:"Filterpumpe",furn_pool_filter:"Sandfilter",furn_pool_heat_pump:"W\xE4rmepumpe",furn_pool_dosing:"Dosieranlage",furn_pool_valve:"Kugelhahn",valve_filter:"Filtern",valve_backwash:"R\xFCcksp\xFClen",valve_rinse:"Nachsp\xFClen",valve_waste:"Entleeren",valve_recirculate:"Zirkulieren",valve_closed:"Geschlossen",pro_feature_time_travel:"Zeitreise: Ein Zeitregler spielt bis zu 7 Tage im Haus ab \u2013 Lichter, T\xFCren, Fenster, Rolll\xE4den, Bewegung, Heizung, Wetter und Sonne, mit Ereignis-Markern. Nur ansehen, nichts wird geschaltet",tt_chip:"Zeitreise",tt_hint:"Bis zu 7 Tage im Haus abspielen (nur ansehen, nichts wird geschaltet)",tt_badge:"ZEITREISE",tt_live:"Live",tt_live_hint:"Zur\xFCck zur Gegenwart",tt_play:"Abspielen",tt_pause:"Anhalten",tt_prev:"Voriges Ereignis",tt_next:"N\xE4chstes Ereignis",tt_speed:"Tempo: 1 Stunde in {s}",tt_now:"jetzt",tt_ago:"vor {d}",tt_since:"seit {time}",tt_loading:"Lade Verlauf \u2026",tt_error:"Verlauf nicht geladen: {error}",tt_retry:"Erneut",tt_no_recorder:"Ohne den Recorder von Home Assistant gibt es keinen Verlauf.",tt_restart:"Bitte Home Assistant neu starten \u2013 erst dann kennt es die Zeitreise.",tt_locked:"Die Zeitreise ist eine Pro-Erweiterung.",tt_readonly:"Zeitreise: nur ansehen \u2013 nichts wird geschaltet",tt_ev_door:"{name} ge\xF6ffnet",tt_ev_garage:"{name} ge\xF6ffnet",tt_ev_lock:"{name} entriegelt",tt_ev_alarm:"Alarm: {name}",tt_ev_smoke:"Rauch: {name}",tt_ev_outage:"Stromausfall",tt_ev_camera:"Kamera erkennt Bewegung: {name}",tt_ev_gas:"Gas: {name}",tt_ev_co:"Kohlenmonoxid: {name}",tt_ev_water:"Wasser: {name}",tt_ev_rain:"Fenster offen bei Regen: {name}",tt_ev_motion:"Bewegung in der Nacht: {name}",tt_ev_washer:"{name} fertig",tt_ev_robot_start:"{name} startet",tt_ev_robot_done:"{name} fertig",card_time_travel:"Knopf \u201EZeitreise\u201C",card_time_travel_hint:"Ein Knopf unten in der Karte spielt die letzten Stunden und Tage ab (Pro: Zeitreise).",card_room:"Start-Raum",card_room_none:"Keiner (Etage oder Haus)",card_walk:"Rundgang erlaubt",card_walk_hint:"Der Knopf f\xFCr den Rundgang auf Augenh\xF6he durchs Haus",card_tt_range:"Zeitreise beginnt",card_tt_range_24h:"vor 24 Stunden",card_tt_range_7d:"vor einer Woche",card_tt_speed:"Abspieltempo",card_tt_speed_day:"1 Tag in 6 s",car_charging:"Laden (Leistung, Zustand oder Schalter)",car_climate:"Klima / Vorheizen",car_away:"unterwegs",car_charging_short:"l\xE4dt",car_lock_btn:"Verriegeln",car_unlock_btn:"Entriegeln",car_unlock_confirm:"Fahrzeug wirklich entriegeln?",car_climate_on:"Klima an",car_climate_off:"Klima aus",car_charge_start:"Laden starten",car_charge_stop:"Laden stoppen",car_no_controls:"Keine schaltbaren Entit\xE4ten am Fahrzeug gefunden (Schloss, Klima, Lade-Schalter).",holo_media_playing:"l\xE4uft",holo_media_paused:"Pause",pro_locked:"Diese Funktion ist eine Pro-Erweiterung. Nach dem Kauf erscheint sie unter Erweiterungen \u203A Shop-Verbindung und l\xE4sst sich dort installieren.",pro_shop:"Zum Shop",trial_try:"{days} Tage alle Erweiterungen kostenlos testen",trial_note_ending:"Dein Test aller Erweiterungen endet am {date}. Deine Einstellungen bleiben danach erhalten.",trial_note_ended:"Dein Test ist vorbei \u2013 deine Einstellungen bleiben. Was dir gefallen hat, bekommst du einzeln, mit Pro komplett oder dem Supporter-Pass.",pack_missing_item:"M\xF6bel aus entferntem Pack",pack_error_bad_signature:"Das Pack wurde ver\xE4ndert oder seine Unterschrift ist ung\xFCltig.",pack_error_unknown_publisher:"Dieses Pack stammt nicht von einem bekannten Herausgeber.",pack_error_unsigned:"Das Pack ist nicht unterschrieben.",pack_error_not_a_pack:"Das ist keine M\xF6bel-Pack-Datei.",pack_error_invalid_content:"Das Pack enth\xE4lt ung\xFCltige M\xF6bel: {detail}",pack_error_too_large:"Die Datei ist zu gro\xDF.",pack_error_needs_update:"Diese Erweiterung braucht eine neuere Version von NeonPlan 3D. Bitte zuerst aktualisieren (Einstellungen \u203A System \u203A Updates), Home Assistant neu starten und dann noch einmal installieren.",license_error_needs_update:"Diese Erweiterung braucht eine neuere Version von NeonPlan 3D. Bitte zuerst aktualisieren (Einstellungen \u203A System \u203A Updates), Home Assistant neu starten und dann noch einmal installieren.",hint_furniture:"Raum antippen, dann rechts ein M\xF6belst\xFCck w\xE4hlen \xB7 M\xF6bel ziehen, an den Ecken die Gr\xF6\xDFe \xE4ndern",flows:"Stromfluss",flows_hint:"Leuchtende Leitungen vom Z\xE4hler zu den Verbrauchern ein- oder ausblenden",holo_title:"Solar & Energie",holo_live:"live",holo_pv_now:"PV jetzt",holo_today:"Heute",holo_peak:"Spitze",holo_battery:"Akku",holo_grid:"Netz",holo_house:"Haus",holo_wallbox:"Wallbox",holo_autarky:"Autarkie jetzt",holo_house_now:"Haus jetzt",furn_name:"Name (optional)",furn_mirror:"Spiegeln",furn_mirror_hint:"Links und rechts vertauschen \u2013 das L-Sofa andersherum, der Schrank mit der T\xFCr auf der anderen Seite, die K\xFCchenzeile gespiegelt.",furn_plant_card:"Anlagenkarte (Hologramm) zeigen",furn_plant_card_hint:"Energie Pro: Jede Anlage (Wechselrichter mit eigenen Feldern) bekommt eine Glaskarte \xFCber ihrem Feld \u2013 Leistung, Tageskurve, Akku. Hier schaltest du sie f\xFCr diese Anlage ab.",furn_cable_to_grid:"Kabel endet am Netzanschluss",furn_cable_to_grid_hint:"Energie Pro: Das Kabel dieses Wechselrichters l\xE4uft zum Netzanschluss statt zum Z\xE4hler \u2013 etwa wenn Wechselrichter und Netzanschluss weit vom Hausverteiler entfernt sind.",flow_on:"an",flow_off:"aus",hint_opening:"Auf eine Wand tippen, um eine T\xFCr oder ein Fenster einzusetzen \u2013 die Art w\xE4hlst du danach rechts",preset_door:"T\xFCr",preset_door_double:"Doppelt\xFCr",preset_window:"Fenster",preset_window_double:"Fenster 2-fl\xFCgelig",preset_terrace:"Terrassent\xFCr",preset_terrace_double:"Terrassent\xFCr 2-fl\xFCgelig",preset_garage:"Garagentor",preset_front:"Haust\xFCr",opening_style:"Stil",sidelight_hinge:"Seitenteil an der Anschlagseite",sidelight_width:"Breite Seitenteil (m)",style_auto:"Automatisch ({style})",style_interior:"Zimmert\xFCr",style_front:"Haust\xFCr",style_front_glass:"Haust\xFCr mit Glasausschnitt",style_sidelight:"Haust\xFCr mit Seitenteil",style_sidelights:"Haust\xFCr mit 2 Seitenteilen",style_glass:"Glast\xFCr",style_sliding:"Schiebet\xFCr",style_passage:"Durchbruch (ohne T\xFCr)",style_standard:"Standard",style_bars:"Mit Sprossen",style_glass_wall:"Glaswand (feststehend)",preset_glass_wall:"Glaswand",style_slide:"Schiebe (eine Scheibe f\xE4hrt vor die feste)",preset_terrace_slide:"Hebe-Schiebet\xFCr",preset_window_slide:"Schiebefenster",hint_measure:"Startpunkt antippen, dann rechts die Wandl\xE4ngen mit Richtung eingeben",dir_up:"Nach oben",dir_down:"Nach unten",dir_left:"Nach links",dir_right:"Nach rechts",hint_outdoor:"Ziehen, um eine Au\xDFenfl\xE4che (Rasen, Terrasse, Pool \u2026) aufzuziehen",outdoor_draw_type:"Zeichnen:",outdoor_draw_type_hint:"Was du als N\xE4chstes aufziehst: Rasen, Terrasse, Weg, Pool \u2026 Die Art l\xE4sst sich danach im Formular noch \xE4ndern.",outdoor:"Au\xDFenfl\xE4che",out_lawn:"Rasen",out_terrace:"Terrasse",out_path:"Weg",out_driveway:"Einfahrt",out_bed:"Beet",out_hedge:"Hecke",out_fence:"Zaun",out_wild:"Wildfl\xE4che",out_pergola:"Pergola / Rahmen",out_balcony:"Balkon",gate_kind_swing:"Pforte (ein Fl\xFCgel)",gate_kind_double:"Fl\xFCgeltor (zwei Fl\xFCgel)",gate_kind_slide:"Schiebetor",slope_x:"rechts (+X)",slope_nx:"links (\u2212X)",slope_z:"unten (+Z)",slope_nz:"oben (\u2212Z)",roof:"Dach",roof_none:"Kein Dach",roof_flat:"Flachdach",roof_gable:"Satteldach",roof_custom:"Dachfl\xE4chen (frei)",roof_sections:"Dachfl\xE4chen",roof_sections_hint:"Jede Dachfl\xE4che deckt ein Rechteck des Hauses ab, etwa das Wohnhaus, die Scheune oder einen Anbau \u2013 jede mit eigener Form, Firstrichtung, Traufh\xF6he und Neigung. Eine neue Fl\xE4che ziehst du im Plan auf; antippen w\xE4hlt sie aus, ziehen verschiebt sie, die Ecken \xE4ndern die Gr\xF6\xDFe.",roof_sections_start:"Dachfl\xE4chen aus den R\xE4umen erzeugen",roof_sections_regen:"Neu aus den R\xE4umen erzeugen",roof_sections_off:"Zur\xFCck zu einem Dach",roof_regen_confirm:"Alle Dachfl\xE4chen durch einen neuen Vorschlag aus den R\xE4umen ersetzen?",roof_section:"Dachfl\xE4che",roof_section_hint:"H\xF6hen z\xE4hlen vom Boden. Eine Seite mit tieferer Traufe zieht weiter herunter (Abschleppdach); Pultd\xE4cher steigen von der ersten Seite an.",roof_shape_gable:"Sattel",roof_shape_hip:"Walm",roof_shape_pent:"Pult",roof_shape_flat:"Flach",roof_shape_halfhip:"Kr\xFCppelwalm",roof_shape_pyramid:"Zelt",roof_shape_mansard:"Mansard",roof_shape_parapet:"Attika",roof_shape:"Form",roof_axis_x:"First \u2194",roof_axis_z:"First \u2195",roof_eave:"Traufe (m)",roof_pitch_short:"Neigung (\xB0)",roof_pitch_upper:"Neigung Oberdach (\xB0)",roof_height:"H\xF6he (m)",roof_base:"Wandoberkante (m)",roof_on_floor:"Sitzt auf Etage",roof_on_floor_hint:"Setzt den Abschnitt auf die Wandoberkante dieser Etage; Grundh\xF6he und Traufen wandern mit. In der 3D-Ansicht geh\xF6rt das Dach zu dieser Etage.",roof_base_hint:"Liegt sie unter der Deckenh\xF6he des Geschosses darunter, enden dessen W\xE4nde an der Dachunterseite: Kniestock an der Traufe, Giebel bis zum First, Innenw\xE4nde an der Schr\xE4ge. Im Grundriss zeigen gestrichelte Linien, wo 1,5 m und 2 m Kopfh\xF6he bleiben.",roof_ridge_height:"Firsth\xF6he",roof_side_top:"oben",roof_side_bottom:"unten",roof_side_left:"links",roof_side_right:"rechts",roof_end:"Ende",roof_end_auto:"wie die Form",roof_end_gable:"Giebel",roof_end_hint:"Wie der First an diesem Ende endet: Giebel (senkrechte Wand), Walm oder Kr\xFCppelwalm \u2013 so geht zum Beispiel ein Walm nur an einer Seite.",roof_swap:"Seiten tauschen",roof_turn:"Drehung",roof_turn_hint:"Dreht diesen Dachteil im Plan (im Uhrzeigersinn), z. B. f\xFCr einen Anbau im Winkel. Gauben und Zwerchgiebel darauf drehen mit. 0\xB0 = wie bisher.",roof_open:"\xDCberdachung (Pfosten statt W\xE4nde, durchsichtig)",roof_open_short:"\xDCberdachung",roof_dormer:"Gaube",roof_dormer_hint:"Eine Gaube auf dieser Dachseite: 2 m breit, Front an der Traufwand, Traufe 1,4 m \xFCber der Dachtraufe, Satteldach. Danach verschieben, Breite und H\xF6hen \xE4ndern wie bei jeder Dachfl\xE4che; die Hauptfl\xE4che \xF6ffnet sich darunter, die Wand des Dachgeschosses steigt bis zur Gaube \u2013 dort passt ein Fenster.",roof_outline:"Umriss des Geschosses \xFCbernehmen",roof_outline_hint:"Ein Flachdach als freie Form: \xFCbernimmt den Umriss der R\xE4ume des angezeigten Geschosses (auch L- oder Z-f\xF6rmig) als eine Fl\xE4che ohne Kanten. Die Ecken lassen sich danach ziehen.",roof_points_hint:"Freie Form: Ziehe die Ecken im Plan. Zur\xFCck zum Rechteck l\xF6scht die Form.",roof_rect:"Zur\xFCck zum Rechteck",roof_open_hint:"F\xFCr Terrassendach oder Carport: Statt W\xE4nden tragen Pfosten und Balken das Dach, die Fl\xE4che ist durchsichtig. Wo die \xDCberdachung an die Hauswand st\xF6\xDFt, liegt sie auf der Wand auf.",roof_swap_hint:"Dreht das Dach um: Die beiden Seiten tauschen Traufe und Neigung, ein Pultdach steigt in die andere Richtung.",roof_pitch:"Dachneigung (\xB0)",roof_overhang:"Dach\xFCberstand (m)",roof_overhang_sides:"\xDCberstand je Seite",roof_overhang_sides_hint:"Den Dach\xFCberstand f\xFCr jede Seite selbst festlegen. Aus: automatisch \u2013 kein \xDCberstand, wo die Dachfl\xE4che an einen h\xF6heren Teil des Hauses st\xF6\xDFt.",roof_ridge:"First",roof_ridge_long:"Entlang der langen Seite",roof_ridge_short:"Entlang der kurzen Seite (z. B. Reihenhaus)",device:"Ger\xE4t",lamp_mount:"Lampe",lamp_ceiling:"Deckenleuchte",lamp_floor:"Stehlampe",lamp_table:"Tischlampe",lamp_wall:"Wandleuchte",marker_height:"H\xF6he des Symbols (m)",height_auto:"H\xF6he automatisch",panel_more:"Weitere Ger\xE4te des Bereichs ({n})",panel_less:"Weniger anzeigen",fps:"FPS",controls_side:"Wo Etagenbilder, Stern, Suche und Auge sitzen",controls_left:"Bedienleiste links",controls_right:"Bedienleiste rechts",keep_view:"Ansicht halten",angle_lock:"3D-Sperre",angle_lock_hint:"Der Blickwinkel bleibt fest: Ziehen verschiebt die Ansicht, Zoomen geht weiter \u2013 niemand dreht das Haus aus Versehen.",keep_view_hint:"Beim Wechsel zwischen Haus und Etagen bleibt die Kamera, wo sie ist \u2013 nur die H\xF6he wandert mit.",fps_title:"Leistungsanzeige (Bilder pro Sekunde)",hint_garage:"Auf eine Wand tippen, um ein Garagentor einzusetzen",opening_garage:"Garagentor",hint_door:"Auf eine Wand tippen, um eine T\xFCr einzusetzen",hint_window:"Auf eine Wand tippen, um ein Fenster einzusetzen",opening_door:"T\xFCr",opening_window:"Fenster",opening_type:"Art",opening_position:"Mitte ab Ecke (m)",sill:"Br\xFCstung (m)",surround_err_busy:"Die Kartenserver sind gerade ausgelastet. Bitte in ein paar Minuten noch einmal versuchen.",surround_err_empty:"F\xFCr diesen Ort enth\xE4lt die Karte noch keine H\xE4user und Stra\xDFen.",sill_board_auto:"automatisch",sill_board_none:"keine",sill_board_inside:"nur innen",sill_board_outside:"nur au\xDFen",opening_height:"H\xF6he (m)",blind_side:"Rollladen sitzt",sensor_kind_contact:"Fensterkontakt (offen/zu)",sensor_kind_handle:"Griff-Sensor (offen/gekippt/zu)",sensor_kind_contact_tilt:"Kontakt + Kipp-Sensor",handle_main:"Griff-Sensor Hauptfl\xFCgel",entity_auto:"Automatisch ({name})",opening_hint:"Sensor-Art: Fensterkontakt (meldet offen/zu), Griff-Sensor (meldet offen, gekippt und zu \u2013 z. B. Homematic-Fenstergriff) oder Kontakt + Kipp-Sensor (ein zweiter Sensor, der nur \u201Egekippt\u201C meldet). Automatisch nimmt Rolll\xE4den und Kontakte aus dem Bereich des Raums. Positions-Sensor: eine Entit\xE4t, die die Rollladen-Position auch w\xE4hrend der Fahrt meldet (z. B. Homematic \u201ELevel\u201C, 0\u2013100 % oder 0\u20131, offen = hoch) \u2013 dann f\xE4hrt der Rollladen in 3D live.",furniture:"M\xF6bel",lib_room_living:"Wohnen",lib_room_dining:"Essen",lib_room_kitchen:"K\xFCche",lib_room_bedroom:"Schlafen",lib_room_kids:"Kinder",lib_room_bath:"Bad",lib_room_office:"B\xFCro",lib_room_hall:"Flur",lib_room_utility:"Hauswirtschaft",lib_room_garage:"Garage",lib_room_garden:"Garten",lib_room_hobby:"Hobby & Fitness",lib_kind_mine:"Meine M\xF6bel",lib_kind_sofa:"Sofas",lib_kind_seating:"Sitzm\xF6bel",lib_kind_table:"Tische",lib_kind_storage:"Schr\xE4nke & Regale",lib_kind_bed:"Betten",lib_kind_kitchen:"K\xFCche",lib_kind_appliance:"Ger\xE4te",lib_kind_bath:"Bad",lib_kind_lamp:"Leuchten",lib_kind_media:"TV & Audio",lib_kind_office:"B\xFCro",lib_kind_tech:"Technik & Smart Home",lib_kind_heating:"Heizen & Klima",lib_kind_energy:"Energie",lib_kind_household:"Haushalt",lib_kind_deco:"Deko",lib_kind_plant:"Pflanzen",lib_kind_outdoor:"Garten & Au\xDFen",lib_kind_kids:"Kinder",lib_kind_sport:"Fitness",lib_kind_pets:"Haustiere",lib_kind_vehicle:"Fahrzeuge",lib_kind_stairs:"Treppen & Gel\xE4nder",lib_kind_architecture:"Architektur",rotation:"Drehung (\xB0)",furn_sofa:"Sofa",furn_sofa_l:"Ecksofa (L-Form)",furn_sofa_u:"Wohnlandschaft (U-Form)",furn_armchair:"Sessel",furn_table:"Tisch",furn_chair:"Stuhl",furn_bed:"Bett",furn_nightstand:"Nachttisch",furn_wardrobe:"Schrank",furn_shelf:"Regal",furn_kitchen:"K\xFCchenzeile",furn_worktop:"Arbeitsplatte",furn_fridge:"K\xFChlschrank",furn_fridge_smart:"Smart-K\xFChlschrank (Side-by-Side)",furn_door_left:"T\xFCrsensor links (Gefrierseite)",furn_door_right:"T\xFCrsensor rechts (K\xFChlseite)",furn_stove:"Herd",furn_sink:"Sp\xFCle",furn_bathtub:"Badewanne",furn_shower:"Dusche",furn_wc:"WC",furn_washbasin:"Waschtisch",furn_desk:"Schreibtisch",furn_tv_board:"TV-Board",furn_plant:"Pflanze",furn_rug:"Teppich",furn_stairs:"Treppe",furn_stairs_u:"U-Treppe mit Podest",furn_stairwell:"Boden\xF6ffnung",hint_wall:"Ziehen, um eine einzelne Wand zu zeichnen (Raumteiler, halbe Wand) \xB7 Umschalt h\xE4lt sie gerade \xB7 Alt ohne Fangen",wall_heights:"Wandh\xF6hen",style_group_custom:"Eigene Stile",style_new:"Als eigenen Stil anlegen",style_own_suffix:"(eigener)",style_delete:"Stil l\xF6schen",style_name:"Name",style_builtin_hint:"Ein fertiger Stil. Zum Anpassen \u201EAls eigenen Stil anlegen\u201C \u2013 dann sind alle Regler da, und dein Stil steht in jeder Stil-Liste.",style_show_beside:"In \u201E3D daneben\u201C zeigen",style_natural:"Echte Materialien (Holz, Fliesen, Wandfarben)",style_dark:"Dunkler Stil \u2013 Linien leuchten",style_line:"Linien",style_surface_dark:"Fl\xE4chen dunkel",style_surface_light:"Fl\xE4chen hell",style_hue:"Farbanteil",style_lift:"Grundhelligkeit",style_contrast:"Kontrast",style_signal:"Aktive Ger\xE4te farbig",style_sun:"Licht nach Richtung",style_ao:"Raumecken",style_shadows:"Kontaktschatten unter M\xF6beln",style_floors:"Bodenstruktur",style_cut:"Schnittkanten dunkel",style_dim:"Abendstimmung",style_bg_top:"Hintergrund oben",style_bg_bottom:"Hintergrund unten",style_times:"Tageszeiten (Hausplan)",wall_exterior_short:"Au\xDFenwand",hint_hole:"Ziehen, um eine Boden\xF6ffnung aufzuziehen (Treppenaufgang, Galerie)",hint_roof:"Dachfl\xE4che aufziehen \xB7 antippen w\xE4hlt aus \xB7 ziehen verschiebt \xB7 Ecken \xE4ndern die Gr\xF6\xDFe",hint_energy:"Solarfeld antippen w\xE4hlt aus \xB7 ziehen verschiebt, auch auf eine andere Dachfl\xE4che \xB7 neue Felder rechts mit + Solarfeld",furn_parking:"Stellplatz",furn_group_vehicles:"Stellpl\xE4tze",furn_lamp_ceiling:"Deckenleuchte",furn_lamp_downlight:"Einbauspot",furn_lamp_spot:"Aufbau-Spot",furn_lamp_panel:"LED-Panel",furn_lamp_uplight:"Deckenfluter",furn_lamp_bollard:"Wegleuchte",furn_lamp_garden:"Garten-Spot",furn_radiator:"Heizk\xF6rper",furn_robot_vacuum:"Saugroboter",furn_entity_vacuum:"Saugroboter",furn_robot_room:"Aktueller Raum (Sensor)",furn_lamp_pendant:"Pendelleuchte",furn_lamp_floor:"Stehlampe",furn_lamp_table:"Tischlampe",furn_lamp_wall:"Wandleuchte",furn_led_strip:"LED-Streifen",furn_group_lights:"Leuchten",furn_entity_light:"Licht oder Schalter",furn_color_entity:"Farbe und Helligkeit von (optional)",furn_color_entity_hint:"F\xFCr Lampen, die ein Relais (Shelly, Schaltaktor) ein- und ausschaltet, w\xE4hrend die Leuchte selbst Farbe und Helligkeit kennt: An/Aus kommt vom Schalter oben, Farbe und Helligkeit von dieser Entit\xE4t.",furn_entity_climate:"Heizung (Thermostat)",lamp_hint:"Antippen in 3D schaltet die Leuchte, lange dr\xFCcken \xF6ffnet das Schnellmen\xFC. Auch Schalter (z. B. ein Relais f\xFCrs Deckenlicht) sind m\xF6glich \u2013 die Leuchte strahlt dann, solange er an ist. Tischlampen stehen automatisch auf dem M\xF6bel darunter.",lamp_hint_pendant:"H\xF6he = Abh\xE4ngung unter der Decke. Antippen in 3D schaltet, lange dr\xFCcken \xF6ffnet die Details.",theme:"Look",version_hint:"Installierte Version von NeonPlan 3D \u2013 Oberfl\xE4che; die Integration in Home Assistant meldet {backend}",accent:"Akzentfarbe",accent_hint:"Eigene Akzentfarbe: Linien und Leuchtkanten im Neon-Look, Kn\xF6pfe und Pins \u2013 \u21BA setzt das Neon-Cyan zur\xFCck",accent_reset:"Zur\xFCck zu Cyan",theme_neon:"Neon",theme_blueprint:"Blueprint",theme_day:"Tag",theme_auto:"Auto (Tag/Neon nach Sonne)",style:"Stil",style_neon:"Neon",style_blueprint:"Blueprint",style_day:"Tag",style_focus:"Nacht / Fokus",style_synth:"Synthwave",style_cozy:"Wohnlich",style_evening:"Wohnlich Abend",style_winter:"Winterabend",style_model:"Architekturmodell",style_pastel:"Pastell",style_warm:"Warm / Holz & Papier",style_house:"Hausplan (Tag / Abend / Nacht)",style_group_neon:"Neon & Klassik",style_group_homely:"Wohnlich \u2013 echte Materialien",style_group_designed:"Gestaltet",style_group_auto:"Automatisch",style_set:"Stil \u201E{name}\u201C ist an.",style_reset:"Stil wieder wie eingestellt.",style_none:"\u2013 keiner \u2013",style_day_label:"Tags\xFCber",style_evening_label:"Abends",style_night_label:"Nachts",style_switch:"Umschalten",style_switch_sun:"nach Sonne",style_switch_time:"nach Uhrzeit",style_morning_at:"Tag ab",style_evening_at:"Abend ab",style_night_at:"Nacht ab",style_switch_hint:"Nach Sonne: Tag, solange die Sonne scheint, dann Abend bis \u201ENacht ab\u201C. Nach Uhrzeit: die drei Zeiten.",style_entity:"Stil aus Helfer-Entit\xE4t",style_entity_hint:"Ein input_select oder input_text, dessen Zustand einen Stil nennt (z. B. \u201EWohnlich\u201C). Solange er einen Stil nennt, gilt dieser \u2013 Automationen k\xF6nnen so umschalten.",theme_evening:"Stil abends",theme_night:"Stil nachts",theme_schedule_hint:"Leer = den ganzen Tag derselbe Stil. Umgeschaltet wird wie im Hausplan eingestellt (nach Sonne oder Uhrzeit).",persons:"Personen",locate:"Ortung",persons_figure:"Figur",persons_pin:"Pin",persons_off:"aus",furnish:"Einrichten",mount_height:"H\xF6he \xFCber Boden (m)",size_w:"Breite (m)",size_d:"Tiefe (m)",size_h:"H\xF6he (m)",furnish_hint:"M\xF6bel, Leuchten und Ger\xE4te mit dem Finger ziehen \xB7 M\xF6bel rasten an W\xE4nden ein \xB7 antippen zum Drehen, f\xFCr H\xF6he und Montage",done:"Fertig",heatmap:"Heatmap",heat_off:"Normal",heat_short_temperature:"Temp.",heat_short_humidity:"Feuchte",heat_short_co2:"CO\u2082",heat_short_values:"Werte",heat_temperature:"Temperatur",heat_humidity:"Luftfeuchtigkeit",heat_co2:"CO\u2082",heat_values:"Werte am Raumnamen",heat_none_found:"Keine passenden Sensoren in den Bereichen der R\xE4ume.",markers:"Symbole",markers_none:"Keine",markers_important:"Wichtige",markers_all:"Alle",markers_room:"Im Raum",pin_size:"Symbolgr\xF6\xDFe",pin_size_small:"Klein",pin_size_normal:"Normal",pin_size_large:"Gro\xDF",furn_stool:"Hocker",furn_coffee_table:"Couchtisch",furn_tv_wall:"Fernseher (Wand)",furn_ac_unit:"Klimager\xE4t (Wand)",furn_awning:"Markise",furn_group_outdoor:"Terrasse & Balkon",bin_out:"Rausgestellt (Helfer)",bin_out_done:"rausgestellt \u2713",bin_out_mark:"Als rausgestellt markieren",bin_next_only:"Nur die n\xE4chste Abholung beschriften",bin_days:"Schilder erst \u2026 Tage vorher zeigen",hh_service2:"{name}: {what} f\xE4llig",bin_none:"Keine Abholung in Sicht",hh_title:"Heute im Haushalt",heat_sensor:"Heizt (Sensor)",heat_sensor_hint:"Sagt der Thermostat nicht, ob er heizt (Tuya-Ventile melden einen \u201EWork state\u201C), nimm hier den Sensor: ein/opened/heating oder eine \xD6ffnung \xFCber 0 % l\xE4sst den Heizk\xF6rper gl\xFChen.",door_lock_btn:"Abschlie\xDFen",door_unlock_btn:"Aufschlie\xDFen",door_lock_confirm:"{name} wirklich abschlie\xDFen?",door_unlock_confirm:"{name} wirklich aufschlie\xDFen?",clock:"Uhr",clock_off:"Aus",clock_tl:"\u2196 Uhr",clock_tr:"\u2197 Uhr",clock_bl:"\u2199 Uhr",clock_br:"\u2198 Uhr",hh_left:"noch {t}",hh_done:"Fertig!",hh_finished:"{name} ist fertig",hh_thirsty:"Durst",hh_plant:"{name} braucht Wasser",hh_service:"{name}: Wartung f\xE4llig",hh_fridge_open:"{name} steht offen",alert_fridge_door:"K\xFChlschrank offen: {name}",alert_short_fridge_door:"K\xFChlschrank offen",card_household:"Heute im Haushalt",card_household_hint:"Haushalt Pro: Glaskarte mit Tonnen, Post, fertigen Ger\xE4ten, durstigen Pflanzen und f\xE4lliger Wartung",furn_waste_bin:"M\xFClltonne",furn_mailbox:"Briefkasten",furn_neon_sign:"Neon-Schild",sign_color:"Farbe der R\xF6hren",furn_wifi_ap:"WLAN-Access-Point",furn_water_heater:"Warmwasserspeicher",wifi_ap_std:"An der Decke",wifi_ap_wall:"An der Wand",water_heater_std:"Standspeicher",water_heater_wall:"Flachspeicher an der Wand",ap_clients:"{n} Ger\xE4te",ap_offline:"Offline",pin_standby:"Standby",furn_lamp_fan:"Deckenventilator mit Licht",furn_wall_switch:"Lichtschalter",furn_wall_socket:"Steckdose",furn_group_switches:"Haustechnik",wv_cat_switches:"Schalter",furn_group_household:"Haushalt",bin_shape_bin120:"Rolltonne 120 l",bin_shape_bin240:"Rolltonne 240 l",bin_shape_bin1100:"Container 1100 l",bin_shape_multi:"Mehrkammer-Tonne",bin_shape_bag:"Sack",bin_shape_caddy:"Eimer / Caddy",bin_shape_underground:"Unterflur-Container",bin_kind:"Abfallart",bin_kind_rest:"Restm\xFCll",bin_kind_bio:"Bio",bin_kind_paper:"Papier",bin_kind_plastic:"Verpackung (Gelbe Tonne / Sack)",bin_kind_glass:"Glas",bin_kind_garden:"Garten / Gr\xFCnschnitt",bin_kind_recycling:"Recycling / Wertstoffe",bin_kind_other:"Sonstiges",bin_color:"Farbe",bin_lid:"Deckel",bin_source:"Abfallkalender oder Sensor",bin_match:"Stichwort im Kalender (leer: nach Abfallart)",bin_today:"Heute",bin_tomorrow:"Morgen",bin_in_days:"in {n} Tagen",mailbox_shape_wall:"Wandbriefkasten",mailbox_shape_pole:"Briefkasten auf Pfosten (mit F\xE4hnchen)",mailbox_shape_pillar:"Standbriefkasten mit Zeitungsfach",mailbox_shape_parcel:"Paketbox",mailbox_shape_bank:"Briefkastenanlage",mailbox_door:"Sensor der Entnahmet\xFCr (optional)",mailbox_post:"Post da",pro_feature_household:"Haushalt Pro: M\xFClltonnen leuchten am Vorabend der Abholung (Abfallkalender oder Sensor), der Briefkasten bei Post, Pflanzen bei Durst; Waschmaschine, Trockner und Sp\xFCler zeigen Restzeit und \u201EFertig!\u201C; f\xE4llige Filter und Verbrauchsteile leuchten gelb; offene K\xFChlschrankt\xFCren warnen; Glaskarte \u201EHeute im Haushalt\u201C; dazu der Smart-K\xFChlschrank (Side-by-Side, T\xFCren mit Sensoren)",pro_name_frames:"Digitale Bilderrahmen",pro_feature_frames:"Digitale Bilderrahmen: Bilderrahmen an der Wand zeigen eine Diashow, den Kalender, eine Pinnwand, Listen oder ein Kamerabild \u2013 antippen \xF6ffnet es gro\xDF",curtain_side_both:"beiden Seiten",curtain_side_left:"links (von vorn gesehen)",curtain_side_right:"rechts (von vorn gesehen)",awning_pitch:"Neigung (\xB0)",awning_valance:"Volant (Stoffkante vorne)",awning_kind_arm:"Gelenkarm-Markise (Terrasse)",awning_kind_drop:"Fallarm-Markise (Balkon, Fenster)",awning_kind_vertical:"Senkrechtmarkise / ZIP (Fenster, Balkon)",awning_kind_pergola:"Pergola- / Wintergartenmarkise",awning_kind_side:"Seitenmarkise (Sichtschutz)",awning_kind_arm_hint:"Die Klassiker \xFCber der Terrasse: Gelenkarme schieben das Tuch mit leichtem Gef\xE4lle hinaus. Tiefe = Ausfall.",awning_kind_drop_hint:"Die Arme schwenken von der Wand nach vorn und unten, das Tuch spannt sich schr\xE4g davor. Tiefe = Arml\xE4nge, Neigung = wie weit die Arme unter die Waagerechte gehen.",awning_kind_vertical_hint:"Das Tuch f\xE4hrt senkrecht in Seitenschienen bis zum Boden herunter \u2013 vor ein Fenster, eine Balkonbr\xFCstung oder die Front einer Pergola. H\xF6he \xFCber Boden = Unterkante des Kastens.",awning_kind_pergola_hint:"Ein fester Rahmen mit Pfosten vorne; das Tuch f\xE4hrt oben auf den Schienen aus. Tiefe = bis zu den Pfosten, Neigung = Gef\xE4lle des Dachs.",awning_kind_side_hint:"Ein Pfosten mit dem aufgerollten Tuch links, das Tuch zieht sich waagerecht nach rechts bis zum Gegenpfosten. Breite = Auszug, H\xF6he \xFCber Boden = H\xF6he des Tuchs.",furn_glow_color:"Feste Farbe in 3D",furn_glow_color_hint:"Die Lampe leuchtet im Plan immer in dieser Farbe, egal welche Farbe das Licht meldet \u2013 an/aus und Helligkeit kommen weiter vom Licht.",furn_only_color:"Nur leuchten, wenn das Licht diese Farbe zeigt",furn_only_color_pick:"Farbe",furn_only_color_hint:"Die Lampe leuchtet nur, solange das Licht ungef\xE4hr diese Farbe zeigt \u2013 z. B. gelb f\xFCr \u201EWasser\u201C am Waschbecken. Andere Farben desselben Lichts bleiben hier dunkel.",furn_run_w:"L\xE4uft ab (Watt)",furn_run_w_hint:"Ab wie viel Watt am Leistungssensor das Ger\xE4t als laufend gilt und leuchtet (leer: 10 W). F\xFCr Ger\xE4te hinter einer Steckdose, die im Standby ein paar Watt ziehen, z. B. 100.",furn_sideboard:"Sideboard",furn_table_round:"Runder Tisch",furn_bench:"Sitzbank",furn_corner_bench:"Eckbank",furn_bar_stool:"Barhocker",furn_kitchen_wall:"Oberschrank",furn_kitchen_tall:"Hochschrank mit Backofen",furn_island:"Kochinsel",furn_dishwasher:"Sp\xFClmaschine",furn_bunk_bed:"Etagenbett",furn_dresser:"Kommode",furn_washer:"Waschmaschine",furn_dryer:"Trockner",furn_office_chair:"B\xFCrostuhl",furn_tall_cabinet:"Hochschrank",furn_coat_rack:"Garderobe",furn_group_living:"Wohnen",furn_group_dining:"Essen",furn_group_kitchen:"K\xFCche",furn_group_sleeping:"Schlafen",furn_group_bath:"Bad & Hauswirtschaft",furn_group_work:"Arbeiten & Sonstiges",furn_group_energy:"Energie & Solar",solar_pro_soon:"bald verf\xFCgbar",wallbox_charging:"l\xE4dt",wallbox_plugged:"angesteckt",furn_soc:"Ladestand (%)",furn_export:"Einspeiseleistung (W, separater Sensor, optional)",furn_export_hint:"Meldet dein Z\xE4hler Bezug und Einspeisung in zwei Sensoren (z. B. Growatt, Tibber Pulse), nimm oben den Bezugs-Sensor als Leistung und hier den Einspeise-Sensor. Ein Sensor mit Vorzeichen braucht das nicht.",furn_charge:"Ladeleistung (W, separater Sensor, optional)",furn_charge_hint:"Meldet dein Speicher Laden und Entladen in zwei Sensoren (z. B. Anker Solix), nimm oben den Entlade-Sensor als Leistung und hier den Lade-Sensor. Ein Sensor mit Vorzeichen braucht das nicht.",furn_wallbox_status:"Status (l\xE4dt, angesteckt)",roof_only_note:"\u{1F3E0} Dach: Hier lassen sich nur Dachfl\xE4chen und Dachfenster verschieben, R\xE4ume und M\xF6bel sind gesperrt.",roof_windows:"Dachfenster",roof_window:"Dachfenster",roof_windows_hint:"Dachfenster liegen in der Dachfl\xE4che, mit Rollladen und Kontakt wie normale Fenster. Im Grundriss lassen sie sich verschieben, auch auf eine andere Dachfl\xE4che.",roof_window_tilt:"Kippkontakt",roof_window_name:"Name (optional)",roof_window_motor:"Fenstermotor (Cover, optional)",roof_window_float:"Ohne Dach \xFCber dem Raum zeigen",roof_window_float_hint:"Blendet das Dach beim Heranzoomen an eine Etage oder einen Raum aus, bleibt das Fenster an seiner Stelle \xFCber dem Raum stehen \u2013 offen, gekippt, mit dem Rollladen. Das geht \xFCber R\xE4umen der Etage, auf der das Dach sitzt; reicht die Schr\xE4ge \xFCber eine tiefere Etage, bleiben die Fenster dort im Dach. Aus: Es ist nur im Dach zu sehen.",roof_window_motor_hint:"Ein Fenstermotor (Velux, Roto, Fakro) meldet seine Position als Cover: Der Fl\xFCgel \xF6ffnet in 3D so weit, wie der Motor steht. Ein Kontakt oder Kippkontakt geht weiterhin ohne Motor.",roof_window_hint:"Offen klappt der Fl\xFCgel oben angeschlagen nach au\xDFen, gekippt ein St\xFCck, und der Rahmen leuchtet warm; der Rollladen f\xE4hrt von oben \xFCber die Scheibe. In einer Dachfl\xE4che schneidet das Fenster ein Loch in die Schr\xE4ge, so sieht das Dachgeschoss hinaus.",solar_align_left:"Links",solar_align_center:"Mitte",solar_align_right:"Rechts",compass_n:"Nord",compass_ne:"Nordost",compass_e:"Ost",compass_se:"S\xFCdost",compass_s:"S\xFCd",compass_sw:"S\xFCdwest",compass_w:"West",compass_nw:"Nordwest",furn_meter:"Stromz\xE4hler",furn_grid_point:"Netzanschluss",furn_model:"Modell",inverter_std:"Standard (Wandger\xE4t mit Display)",inverter_slim:"Schmal und hoch (Lichtleiste)",inverter_hybrid:"Hybrid (Rund-Display, L\xFCfter)",battery_std:"Turm (gestapelte Module)",battery_wall:"Wandspeicher (flach, h\xE4ngend)",battery_cube:"Kompakt (Balkonspeicher)",furn_inverter:"Wechselrichter",furn_home_battery:"Stromspeicher",furn_wallbox:"Wallbox",furn_entity:"Ger\xE4t (Schalter, Steckdose \u2026)",furn_state_entity:"Zustand von (optional)",furn_state_entity2:"Zweiter Zustand (andere H\xE4lfte)",furn_state_split:"H\xE4lften",furn_state_left_right:"Links / rechts",furn_state_top_bottom:"Unten / oben (Hochbett)",furn_state_hint:"Das M\xF6bel leuchtet, solange die Entit\xE4t an, belegt oder zu Hause meldet \u2013 ein Bett mit Belegungsmatte, ein Sessel, die Sauna. Zwei Entit\xE4ten beleuchten die H\xE4lften: links und rechts, beim Hochbett unten und oben.",furn_entity_tv:"Fernseher (Media-Player oder Steckdose)",fix:"Fixieren",lock_plan:"\u{1F512} Grundriss",start_view:"Startansicht",start_view_hint:"Mit dieser Ansicht \xF6ffnen 3D-Ansicht, Karte und Kiosk das Haus, zum Beispiel von der Gartenseite. Drehe, zoome und verschiebe das Haus in der 3D-Ansicht rechts, bis es passt, und merke sie dir dann.",start_view_card:"Soll eine Karte eine andere Ansicht haben: diese Zeile in ihre YAML-Konfiguration \xFCbernehmen.",start_view_set:"Aktuelle 3D-Ansicht als Start merken",start_view_reset:"Standard",start_view_saved:"Eine eigene Startansicht ist gespeichert.",climate:"Raumklima",opening_mark:"Markieren in 3D",opening_mark_open:"Wenn offen",opening_mark_closed:"Wenn geschlossen (z. B. WC)",opening_mark_hint:"Ein markiertes Fenster oder eine markierte T\xFCr leuchtet warm. \u201EWenn geschlossen\u201C braucht einen Kontakt; ohne Sensor wird nichts markiert.",marker_show_always:"Immer zeigen",marker_show_active:"Nur wenn aktiv",marker_show_no_power:"Ohne Watt",marker_show_never:"Ausblenden",card_marker_names:"Eigene Namen an den Symbolen",card_marker_names_hint:"Jedes Ger\xE4t mit eigenem Namen zeigt ihn klein unter seinem Symbol \u2013 drei Thermometer im Garten bleiben unterscheidbar.",card_view_only:"Nur ansehen",card_view_only_hint:"Die Karte zeigt alles, schaltet aber nichts: Ein Tippen am Wandtablet kann nichts versehentlich ein- oder ausschalten.",furn_power:"Leistungssensor (W)",furn_meter_reading:"Z\xE4hlerstand (m\xB3 oder Liter)",furn_holo:"Hologramm \xFCber dem Ger\xE4t (Energie Pro)",furn_holo_hint:"Eine Glaskarte \xFCber dem Ger\xE4t mit Leistung jetzt, Verbrauch heute und Tageskurve \u2013 in der Haus- und in der Etagenansicht. Braucht einen Leistungssensor.",holo_dev_now:"jetzt",furn_links_hint:"Mit Leistungssensor zeigt das M\xF6bel seine Watt und bekommt eine Energie-Leitung.",furn_links_hint_tv:"Der Bildschirm leuchtet, solange der Fernseher an ist, in der Farbe der App (Netflix, YouTube \u2026); das Schild zeigt App oder Titel.",floor_lights:"{n} Licht an",now_title:"Was ist los?",now_open_one:"1 Fenster oder T\xFCr offen",now_open:"{n} Fenster und T\xFCren offen",now_tilted:"gekippt",now_unlocked_one:"1 T\xFCr nicht abgeschlossen",now_unlocked:"{n} T\xFCren nicht abgeschlossen",now_home:"Zu Hause",now_away:"Unterwegs",now_nobody:"Niemand zu Hause",now_lights_one:"1 Licht an",now_lights:"{n} Lichter an",now_battery:"Akku",now_car_away:"unterwegs",now_calm:"Alles in Ordnung",now_calm_away:"Du bist unterwegs \u2013 zu Hause ist alles in Ordnung",now_calm_detail:"Keine Warnung, nichts offen, nichts zu tun.",now_try:"Neu f\xFCrs Handy: \u201EWas ist los?\u201C \u2013 dein Zuhause auf einen Blick.",now_try_yes:"Ausprobieren",now_try_no:"Nein danke",now_lights_off:"Alle aus",now_lock:"Abschlie\xDFen",now_check:"Haus-Check",now_check_hint:"Vor dem Gehen oder Schlafen: alles Offene und Eingeschaltete nacheinander ansehen und ausschalten.",now_next:"Weiter",now_done:"Fertig",now_check_done:"Haus-Check fertig",now_check_nothing:"Alles zu, alles aus.",now_window_hint:"von Hand schlie\xDFen",now_all_lights_off:"Alle {n} Lichter aus",nav_now:"Jetzt",nav_rooms:"R\xE4ume",nav_covers:"Rolll\xE4den",nav_more:"Mehr",nav_whole_floor:"Ganze Etage",nav_all_up:"Alle auf",nav_all_down:"Alle zu",nav_house:"Ganzes Haus",nav_solo:"Raum einzeln",nav_solo_hint:"Ein Raum, in den du springst, steht allein im Bild, ohne den Rest des Hauses.",nav_off:"Handy-Ansicht aus",now_setting:"Handy-Ansicht",now_setting_hint:"Das Haus ohne Kopfzeile, unten eine Leiste: Jetzt (was los ist, mit \u201EAlle aus\u201C und dem Haus-Check), die R\xE4ume je Etage, die Rolll\xE4den und Mehr.",floor_open:"{n} offen",floor_persons:"{n} Pers.",energy_consumption:"Verbrauch",energy_grid_import:"Netzbezug",energy_grid_export:"Einspeisung",energy_solar:"Solar",energy_battery:"Akku",energy_tariff:"Tarif",energy:"Energie",holo_gas:"Gas",holo_water:"Wasser",holo_today_short:"heute",tool_meter:"Z\xE4hler",hint_meter:"Auf die Stelle des Z\xE4hlers tippen",presence:"Anwesenheit",m3d_section:"Maison 3D: Farben und Etagen",m3d_state_colors:"T\xFCren, Fenster und Rolll\xE4den mit Sensor: geschlossen gr\xFCn, offen rot",m3d_color_closed:"Geschlossen",m3d_color_open:"Offen",m3d_below_opacity:"Etagen darunter",m3d_above_opacity:"Etagen dar\xFCber (Geist)",m3d_off:"aus",m3d_opacity_hint:"Wie deckend die anderen Etagen bleiben, wenn eine Etage gezeigt wird (100 % = ganz deckend). Dar\xFCber aus: sie fliegen weg wie bisher.",m3d_frame_color:"Rahmenfarbe",m3d_leaf_color:"T\xFCrblattfarbe",m3d_door_face:"T\xFCrblatt",m3d_face_flat:"Glatt",m3d_face_panels:"2 Kassetten",m3d_face_panels4:"4 Kassetten",m3d_face_grooves:"Rillen",m3d_face_half_glass:"Oben verglast",m3d_face_glass_strip:"Glasstreifen",m3d_bars_v:"Sprossen senkrecht",m3d_bars_h:"Sprossen waagerecht",style_origami:"Origami hell",style_origami_dark:"Origami dunkel",furn_hob:"Induktionskochfeld",furn_wood_stove:"Kaminofen",heat_pm25:"Feinstaub",furn_sofa_kivik:"KIVIK Ecksofa mit R\xE9camiere",furn_besta:"BEST\xC5 TV-Wand",furn_oven_column:"Backofen- und Mikrowellenschrank",m3d_var_sofa_kivik_std:"5-Sitzer mit R\xE9camiere",m3d_var_sofa_kivik_no_chaise:"Ecksofa ohne R\xE9camiere",m3d_var_besta_std:"Hochschrank rechts",m3d_var_besta_tall_left:"Hochschrank links",m3d_var_besta_low:"Nur niedrig",m3d_var_oven_column_std:"Backofen + Mikrowelle",m3d_var_oven_column_micro:"Nur Mikrowelle",m3d_var_oven_column_under:"Backofen unter der Arbeitsplatte",m3d_var_wood_stove_std:"Standofen",m3d_var_wood_stove_aduro15:"Aduro h\xE4ngend (Serie 15)",m3d_var_radiator_std:"Standard",m3d_var_radiator_san_marco:"De'Longhi San Marco",m3d_var_radiator_panel:"Flachheizk\xF6rper",m3d_var_ac_unit_std:"Standard",m3d_var_ac_unit_airton:"Airton",furn_model3d:"Eigenes 3D-Modell (GLB)",m3d_model_url:"Adresse der GLB-Datei",m3d_model_size:"Echte Gr\xF6\xDFe des Modells",m3d_model_failed:"Modell nicht geladen",m3d_model_hint:"SketchUp: Datei \u203A Exportieren \u203A 3D-Modell \u203A glTF Binary (.glb), dann hier hochladen. Vorderseite des Modells = Vorderseite in SketchUp; sonst drehen.",m3d_model_upload:"GLB-Datei hochladen \u2026",m3d_model_pick:"Bereits hochgeladen",m3d_pane_width:"Scheibenbreite (cm)",m3d_panes:"Scheiben",m3d_open_as:"Ge\xF6ffnet anzeigen als",m3d_open_turn:"Drehfl\xFCgel (offen)",m3d_open_tilt:"Gekippt (Dreh-Kipp, nur Kontakt)",m3d_prayers_none:"Keine Gebetszeiten-Sensoren gefunden",m3d_prayer_in:"in",m3d_prayer_iqama:"Iqama",m3d_prayer_fajr:"Fadschr",m3d_prayer_dhuhr:"Dhuhr",m3d_prayer_asr:"Asr",m3d_prayer_maghrib:"Maghrib",m3d_prayer_isha:"Ischa",m3d_prayers:"Gebetszeiten",m3d_prayers_off:"Aus",m3d_prayers_next:"N\xE4chstes",m3d_prayers_all:"Alle f\xFCnf",m3d_look_blend:"Bild \xFCberblenden",m3d_look_back:"Zur\xFCck zur Ansicht",m3d_cameras:"Kameras",m3d_weather:"Wetter drau\xDFen",m3d_weather_entity:"Wetter-Entit\xE4t",m3d_trail:"Bewegungsspur",m3d_wall:"Kamerawand",m3d_det_person:"Person",m3d_det_vehicle:"Fahrzeug",m3d_det_animal:"Tier",m3d_det_motion:"Bewegung",m3d_det_sound:"Ger\xE4usch",m3d_det_ring:"Klingel",m3d_director:"Regie",m3d_director_ring:"Bei Klingeln zur Kamera",m3d_director_person:"Person erkannt: zur Kamera",m3d_director_back:"Zur\xFCck nach (s)",m3d_director_here:"Auf diesem Ger\xE4t",m3d_battery_warn:"Akku: gelb ab (%)",m3d_battery_low:"Akku: rot ab (%)",m3d_cam_battery:"Akkusensor",m3d_cam_detectors:"Erkennungssensoren (leer = automatisch)",m3d_cam_doorbell:"Klingel",m3d_auto:"automatisch",m3d_none:"keiner",m3d_cameras_section:"Maison 3D: Kameras",m3d_tt_title:"Zeitreise",m3d_tt_range_6h:"6 Stunden",m3d_tt_range_24h:"24 Stunden",m3d_tt_range_7d:"7 Tage",m3d_tt_loading:"Verlauf wird geladen \u2026",m3d_tt_error:"Verlauf nicht verf\xFCgbar:",m3d_tt_prev:"Vorheriges Ereignis",m3d_tt_next:"N\xE4chstes Ereignis",m3d_tt_speed:"Geschwindigkeit",m3d_tt_readonly:"nur ansehen",m3d_tt_now:"Jetzt",m3d_shell_from:"Vom Umriss eines Geschosses (Au\xDFenw\xE4nde, ohne Innenw\xE4nde und R\xE4ume):",m3d_shell_below:"darunter",m3d_shell_above:"oben drauf",m3d_shell_below_hint:"Neues Geschoss unter dem Haus (Keller) mit diesem Umriss",m3d_shell_above_hint:"Neues Geschoss oben auf dem Haus mit diesem Umriss",m3d_basement:"Keller",m3d_shell_none:"Die Au\xDFenw\xE4nde dieses Geschosses bilden keinen geschlossenen Umriss.",m3d_outer_walls:"Au\xDFenw\xE4nde zur Kamera",m3d_outer_walls_glass:"durchsichtig (Standard)",m3d_outer_walls_house:"deckend in der Hausansicht, durchsichtig in einem Geschoss",m3d_outer_walls_solid:"immer deckend",m3d_model_colour:"Farben",m3d_model_colour_own:"die des Modells",m3d_model_colour_fabric:"Stil: Stoff (wie die Sofas)",m3d_model_colour_wood:"Stil: Holz",m3d_model_colour_white:"Stil: Korpus / wei\xDF (wie die Schr\xE4nke)",m3d_model_colour_metal:"Stil: Metall",m3d_model_colour_dark:"Stil: dunkel",m3d_laid:"Verlegter Boden (Fliesen, Parkett)",m3d_laid_kind:"Boden",m3d_laid_none:"keiner (nur das Material oben)",m3d_laid_own:"eigener",m3d_laid_tile60:"Fliesen 60 \xD7 60",m3d_laid_tile30x60:"Fliesen 30 \xD7 60, halber Verband",m3d_laid_tile120x60:"Gro\xDFformat 120 \xD7 60, Drittelverband",m3d_laid_tile_diag:"Fliesen 45 \xD7 45, diagonal",m3d_laid_terracotta:"Terrakotta 20 \xD7 20",m3d_laid_oak_planks:"Eichendielen, wilder Verband",m3d_laid_oak_herringbone:"Eiche Fischgr\xE4t",m3d_laid_oak_chevron:"Eiche Ungarischer Punkt",m3d_laid_pattern:"Verlegemuster",m3d_pattern_straight:"gerade (Kreuzfuge)",m3d_pattern_offset:"halber Verband",m3d_pattern_offset_third:"Drittelverband",m3d_pattern_diagonal:"diagonal",m3d_pattern_herringbone:"Fischgr\xE4t",m3d_pattern_chevron:"Ungarischer Punkt",m3d_laid_w:"Breite (cm)",m3d_laid_l:"L\xE4nge (cm)",m3d_laid_joint:"Fuge (mm)",m3d_laid_joint_color:"Fugenfarbe",m3d_laid_color:"Farbe",m3d_laid_angle:"Drehung (\xB0)",m3d_laid_vary:"Unterschiede von St\xFCck zu St\xFCck",m3d_laid_upload:"Bild einer Fliese / Diele hochladen \u2026",m3d_laid_image:"Bild",m3d_laid_no_image:"keins (nur die Farbe)",m3d_laid_hint:"Das Bild zeigt EINE Fliese oder Diele; es wird auf jedes St\xFCck gelegt, Fugen dazwischen. Zu sehen in den wohnlichen Stilen.",style_pocket:"Schiebet\xFCr in der Wand",m3d_lamp_section:"Maison 3D: Leuchte",m3d_lamp_kind:"Art der Leuchte",m3d_lamp_model_hint:"Eigenes Modell (GLB, z. B. aus SketchUp): es ersetzt die Leuchte und leuchtet mit dem Licht \u2013 die Teile, deren Material wie Licht, Glas, Schirm, Birne hei\xDFt (sonst die hellsten).",m3d_door_model:"Eigenes T\xFCrblatt (GLB)",m3d_model_none:"keins (gezeichnet)",m3d_flat_on:"2D-Ansicht (Plan von oben)",m3d_flat_off:"Zur\xFCck zur 3D-Ansicht",m3d_stair_section:"Maison 3D: Treppe nach Ma\xDF",m3d_stair_shape:"Form",m3d_stair_plain:"einfache Treppe",m3d_stair_shape_straight:"gerade",m3d_stair_shape_l:"L mit Podest",m3d_stair_shape_winder:"viertelgewendelt",m3d_stair_shape_u:"U mit Podest",m3d_stair_shape_spiral:"Wendeltreppe",m3d_stair_steps:"Stufen",m3d_stair_open:"offene Stufen (ohne Setzstufen)",m3d_stair_stringer:"Tragwerk",m3d_stair_stringer_closed:"Wangen",m3d_stair_stringer_central:"Mittelholm",m3d_stair_stringer_wall:"in der Wand (schwebend)",m3d_stair_rail:"Gel\xE4nder",m3d_stair_rail_none:"keins",m3d_stair_rail_left:"links",m3d_stair_rail_right:"rechts",m3d_stair_rail_both:"beidseitig",m3d_stair_rail_style:"Art des Gel\xE4nders",m3d_stair_rail_style_bars:"St\xE4be",m3d_stair_rail_style_glass:"Glas",m3d_stair_rail_style_cable:"Seile",m3d_stair_tread:"Stufen",m3d_stair_structure:"Tragwerk",m3d_stair_rail_color:"Gel\xE4nder",m3d_stair_model:"Eigenes Treppenmodell (GLB)",m3d_stair_hint:"Gr\xF6\xDFe = Grundfl\xE4che; die Treppe steigt von vorn nach hinten, Spiegeln dreht die Richtung. Die Decken\xF6ffnung folgt der Grundfl\xE4che.",m3d_tour:"Rundgang",m3d_tour_hint:"Nach einigen Minuten ohne Ber\xFChrung zeigt der Bildschirm einen Raum nach dem anderen (Bildschirmschoner); eine Ber\xFChrung beendet ihn.",m3d_snapshot:"Bild in hoher Aufl\xF6sung speichern",heat_power:"Verbrauch (W)",heat_short_power:"Watt",heat_short_pm25:"PM2.5",card_control_power:"Verbrauch",card_control_pm25:"Feinstaub",m3d_walls_section:"W\xE4nde: Sockelleisten und Fliesen",m3d_plinth_h:"Sockelleiste (cm)",m3d_plinth_color:"Farbe der Leiste",m3d_wall_tiles:"Wandfliesen",m3d_wtile_metro:"Metro 7,5 \xD7 15",m3d_wtile_zellige:"Zellige 10 \xD7 10",m3d_wtile_square20:"20 \xD7 20",m3d_wtile_large30x60:"30 \xD7 60 versetzt",m3d_wtile_chevron_tile:"Fischgr\xE4t-Fliesen",m3d_tile_from:"ab H\xF6he (cm)",m3d_tile_h:"bis H\xF6he (cm)",m3d_tile_edges:"Auf den W\xE4nden:",m3d_wall_n:"Wand {n}",m3d_curtains:"Vorh\xE4nge",m3d_curtain_kind:"Vorh\xE4nge",m3d_curtain_pair:"Paar (zur Mitte)",m3d_curtain_one:"einer (zur Seite)",m3d_curtain_length:"L\xE4nge",m3d_curtain_floor:"bis zum Boden",m3d_curtain_sill:"bis zur Fensterbank",m3d_curtain_entity:"Antrieb (cover, Schalter; leer = offen)",m3d_car_open:"{n} offen",m3d_car_closed:"alles zu",m3d_car_actions:"Tasten des Autobildschirms",m3d_car_hint:"Autobildschirm: das Panel mit \u2026/maison3d?car=1 \xF6ffnen (2D-Plan, gro\xDFe Tasten, wenig Grafiklast).",m3d_print:"Bema\xDFter Plan (PDF)",m3d_print_title:"Grundriss",m3d_print_hint:"Eine Seite je Geschoss mit Ma\xDFen; im Druckdialog \u201EAls PDF speichern\u201C.",m3d_part_motion:"Bewegliches Teil",m3d_part_none:"keins",m3d_part_left:"T\xFCr, Scharnier links",m3d_part_right:"T\xFCr, Scharnier rechts",m3d_part_down:"Klappe nach unten (Ofen)",m3d_part_up:"Klappe nach oben",m3d_part_drawer:"Schublade",m3d_part_entity:"\xD6ffnet mit",m3d_part_hint:"Im Modell (SketchUp) die Gruppe oder das Material des Teils \u201ET\xFCr\u201C, \u201EPorte\u201C, \u201ETiroir\u201C, \u201EDrawer\u201C oder \u201ELid\u201C nennen.",m3d_lamp_watts:"Leistung (W, Gl\xFChlampe)",m3d_lamp_white:"Lichtfarbe",m3d_white_auto:"vom Licht (Farbe/Temperatur)",m3d_white_amber:"Bernstein 2200 K",m3d_white_warm:"Warmwei\xDF 2700 K",m3d_white_neutral:"Neutralwei\xDF 4000 K",m3d_white_cool:"Kaltwei\xDF 6000 K",m3d_lit:"Leuchtende Teile des Modells",m3d_lit_auto:"automatisch (Glas, Schirm, Birne \u2026)",m3d_lit_top:"oben",m3d_lit_bottom:"unten",m3d_lit_ends:"oben und unten",m3d_lit_all:"alles",m3d_make_lamp:"Ist eine Leuchte (mit einem Licht verbinden)",m3d_lib_own_lamp:"Eigene Leuchte (GLB) \u2026",m3d_car_running:"{n} in Betrieb",m3d_map:"Hauskarte",m3d_map_empty:"Noch keine R\xE4ume gezeichnet.",m3d_shell_empty:"Zeichne zuerst die Au\xDFenw\xE4nde eines Geschosses (R\xE4ume oder einzelne W\xE4nde), dann kannst du von seinem Umriss ausgehen.",tool_roomwall:"Raum in W\xE4nden",hint_roomwall:"In einen geschlossenen Raum zwischen W\xE4nden tippen: der Raum entsteht an den Innenseiten der W\xE4nde",m3d_roomwall_none:"Hier ist kein von W\xE4nden geschlossener Raum \u2013 schlie\xDFe die W\xE4nde, dann noch einmal tippen.",m3d_roomwall_all:"Alle geschlossenen R\xE4ume ({n})",m3d_zone_on:"In die W\xE4nde gelegt: der Raum macht keine W\xE4nde, W\xE4nde verschieben \xE4ndert ihn nicht.",m3d_zone_refit:"An W\xE4nde anpassen",m3d_zone_refit_hint:"Den Raum wieder an die Innenseiten der umgebenden W\xE4nde anlegen (nach dem Verschieben einer Wand)",m3d_zone_off:"Eigene W\xE4nde",m3d_zone_off_hint:"Der Raum zeichnet wieder seine eigenen W\xE4nde (alte Methode)",m3d_zone_set:"In die W\xE4nde legen",m3d_zone_set_hint:"Der Raum \xFCbernimmt die Form des Raums zwischen den W\xE4nden und macht keine eigenen W\xE4nde mehr",m3d_walls_first:"W\xE4nde zuerst",m3d_walls_first_hint:"Alle W\xE4nde dieses Geschosses werden einzelne W\xE4nde, die R\xE4ume werden in sie gelegt: R\xE4ume \xE4ndern verschiebt keine W\xE4nde mehr",m3d_walls_first_confirm:"Alle W\xE4nde dieses Geschosses in einzelne W\xE4nde umwandeln? T\xFCren und Fenster bleiben an ihrem Platz. (R\xFCckg\xE4ngig mit \u21B6)",m3d_model_flip:"Modell umdrehen (Scharniere auf der anderen Seite)",m3d_model_flip_hint:"Die Scharniere geh\xF6ren auf die Seite, zu der die T\xFCr aufgeht: ist das Modell andersherum gezeichnet, hier umdrehen"},kf={view:"3D",editor:"Editor",all_floors:"All floors",no_building:"No floor plan yet.",no_building_admin:"No floor plan yet. Draw your first floor in the editor.",open_editor:"Open editor",phone_hint:"Drawing works best on a PC or tablet \u2013 on a phone you can look around and control your home.",loading:"Loading \u2026",mirror_wait:"Waiting for the editor \u2026 In the editor, tap \u201C3D in its own window\u201D.",mirror_gone:"The editor is closed. This window shows the last state.",mirror_fullscreen:"Full screen",mirror_fullscreen_hint:"The 3D view fills the whole screen (Esc ends it)",load_error:"Loading failed",saving:"Saving \u2026",saved:"Saved",save_error:"Saving failed",save_failed_detail:"Saving failed: {error}. Your changes are kept in this browser.",needs_restart:"A new version of NeonPlan 3D ({frontend}) is installed, but Home Assistant still runs {version}. Please restart Home Assistant \u2013 until then saving may fail.",needs_reload:"This page still shows NeonPlan 3D {frontend}, Home Assistant already has {backend}. Please reload the page; in the companion app: Settings \u2192 Companion app \u2192 Reset frontend cache.",reload_page:"Reload",needs_restart_old:"A new version of NeonPlan 3D is installed, but Home Assistant still runs an older one. Please restart Home Assistant \u2013 until then saving fails.",draft_found:"Unsaved changes from {time} found.",zoom_style:"When zooming in",zoom_late_early:"early",zoom_scope_all:"All rooms",zoom_scope_room:"Only the room",zoom_scope_hint:"What turns into the style while zooming in: every room, or only the room you zoom into or tap \u2013 the rest of the house keeps the look set",zoom_late_late:"late",zoom_late_hint:"When the style sets in while zooming in: early (already on an opened floor) to late (only close up in a room)",zoom_style_off:"When zooming in: stays",zoom_style_hint:"From afar the house keeps the look set, zooming into a floor or a room blends it into this style \u2013 without reloading. Works when Neon, Blueprint or Day is chosen above.",holo_more:"more",holo_less:"less",draft_conflict:"The plan was saved on another device meanwhile \u2013 this newer plan is shown now. Your change from {time} was made on the older one and is not saved.",draft_restore:"Restore and save",draft_discard:"Discard",walls_auto:"Tall walls",walls_cut:"Cut",plain_off:"With furniture",plain_on:"Floor plan only",plain_hint:"Floor plan only: walls, doors, windows and stairs without furniture \u2013 the devices stay.",reset_view:"Overview",back:"Back",floor:"Floor",floors:"Floors",floor_from_ha:"Floors from Home Assistant:",level:"Level {n}",elevation:"Elevation (m)",height:"Ceiling height (m)",cut_height:"Cut height (m)",show_menu:"Show",tool_menu:"Tool",view_menu:"View",fit:"Whole plan",room:"Room",rooms:"Rooms",room_id:"ID (card option room:)",area:"Area",x:"X (m)",z:"Y (m)",width:"Width (m)",depth:"Depth (m)",points:"Corners",feed_drain:"Bottom drain",hp_side_right:"right",hp_side_left:"left",hp_side_back:"back",wv_cat_base:"Base cabinets & boards",wv_cat_hang:"Hanging",wv_cat_tall:"Tall cabinets",wv_cat_living:"Seating & beds",wv_cat_light:"Lights",wv_cat_pack:"From your packs",wv_cat_energy:"Energy",delete:"Delete",settings:"Settings",furn_extra:"Extra value at the symbol (sensor, e.g. water temperature)",roof_basics:"Roof shape",pendant_shade:"Shade",pendant_globe:"Globe",pendant_cone:"Cone",pendant_drum:"Drum",pkg_kitchen_row:"Kitchen row",pkg_kitchen_row_desc:"Row on the back wall with fridge, oven, sink, dishwasher and stove, wall cabinet, dining table with pendant",pkg_kitchen_l:"L-shaped kitchen",pkg_kitchen_l_desc:"Rows at the back and left, kitchen island with bar stools",pkg_bath:"Bathroom",pkg_bath_desc:"Washbasin, WC, bathtub, washing machine, downlight",pkg_bedroom:"Bedroom",pkg_bedroom_desc:"Double bed with two nightstands, wardrobe, chest of drawers, ceiling light",pkg_living:"Living room",pkg_living_desc:"TV board, sofa, coffee table, rug, armchair, shelf, floor lamp, plant",pkg_dining:"Dining room",pkg_dining_desc:"Table with four chairs, sideboard, pendant",pkg_office:"Office",pkg_office_desc:"Desk with office chair, two shelves, ceiling light",pkg_kids:"Kids' room",pkg_kids_desc:"Single bed, desk, shelf, rug",pkg_hall:"Hall",pkg_hall_desc:"Coat rack, two downlights",cancel:"Cancel",confirm_switch:"Really switch {name}?",grid:"Grid (m)",background_edit_hint:"While the mode is on: dragging the picture moves it, the handle at the bottom right scales it. Fit the picture to the scale first, then turn it.",hint_select:"Tap a room to select \xB7 drag corners \xB7 \u201C+\u201D on an edge inserts a corner \xB7 arrow keys nudge \xB7 Del deletes \xB7 Ctrl+Z",hint_rect:"Drag to draw a rectangle",hint_polygon:"Place corners \xB7 tap the first corner or press Enter to close \xB7 Esc cancels",area_m2:"{a} m\xB2",mat_wood:"Wood",mat_oak:"Oak",mat_tiles:"Tiles",mat_carpet:"Carpet",mat_stone:"Stone",mat_concrete:"Concrete",card_name:"Maison 3D",card_description:"Your home in 3D (neon).",stats:"{calls} draw calls \xB7 {tris} triangles",stats_fps:"{fps} fps (slowest frame {ms} ms)",stats_idle:"At rest (0 fps)",stats_busy_camera:"camera",stats_busy_floors:"floors",stats_busy_openings:"doors/windows",stats_busy_flash:"flash",stats_busy_roof:"roof",stats_busy_flow:"power flow",stats_busy_effect:"colour effect",stats_busy_robot:"robot",stats_busy_orbit:"camera turn",stats_busy_tint:"room tint",stats_busy_solar:"solar modules",stats_busy_sound:"music",stats_low:"tablet level, pixel ratio {r}",stats_full:"full level, pixel ratio {r}",floors_apart:"Apart",floors_stacked:"Stacked",roof_keep:"Roof stays",roof_keep_hint:"The roof stays on the house while zooming in instead of lifting and fading out",floor_rooms_one:"1 room",floor_rooms:"{n} rooms",plan_main:"Home",plan_pick:"Choose floor plan",plan_all:"All floor plans",plan_new:"New floor plan",plan_manage:"Manage floor plans",plan_alerts_elsewhere:"{n} warning(s) in another floor plan",card_plan:"Floor plan",plan_lights_on:"Lights on",plan_open_now:"Windows and doors open",plan_open_n:"{n} open",plan_site:"Property",plan_alert:"{plan}: {text}",plan_alert_go:"Show",card_rooms:"Only these rooms",card_rooms_hint:"Tap rooms on the plan: the card then shows only them, with their furniture and devices \u2013 for the kids' tablet or a holiday flat, say. A single room opens with its devices beside it. Empty: the whole house.",card_rooms_leave:"Other rooms may be opened",card_rooms_leave_hint:"Unticked, the tablet stays in these rooms.",quality:"Quality",quality_auto:"Auto",quality_low:"Tablet",quality_high:"High",state_on:"On",state_off:"Off",state_open:"Open",state_closed:"Closed",state_opening:"Opening",state_closing:"Closing",state_playing:"Playing",state_paused:"Paused",state_idle:"Idle",state_locked:"Locked",state_unlocked:"Unlocked",state_detected:"Detected",state_clear:"Clear",state_unavailable:"Unavailable",state_heat:"Heat",state_cool:"Cool",state_auto:"Auto",state_heat_cool:"Heat/cool",state_dry:"Dry",state_fan_only:"Fan",devices:"Devices",panel_lights:"Lights",panel_covers:"Covers",panel_climate:"Heating",panel_media:"Media",panel_switches:"Switches",panel_sensors:"Sensors",panel_scenes:"Scenes & scripts",panel_cameras:"Cameras",camera_live:"Open live view",through_camera:"Look through the camera",through_blend:"Blend",through_back:"Back to the view",through_full:"Full screen",through_full_hint:"The camera picture on the whole screen (Esc or Back ends it). Where the browser cannot do this, Home Assistant's camera view opens \u2013 with sound there too.",camera_mount:"Mount",camera_mount_wall:"Wall (looks along its rotation)",camera_mount_ceiling:"Ceiling (dome, all round)",camera_fov_short:"Angle \xB0",camera_reach_short:"Reach m",camera_tilt_short:"Tilt \xB0",camera_popup_open:"Look through the camera",state_recording:"Recording",state_streaming:"Streaming",room_cleaning:"Cleaning (robot vacuum)",panel_clean:"Vacuum",panel_everything_off:"Everything off ({n})",panel_fold_open:"Show devices",panel_fold_close:"Fold",panel_fold_lights:"\u{1F4A1} {n} on",voice_clean_started:"The robot vacuum is on its way: {room}.",voice_clean_none:"{room} has no cleaning set (editor \u2192 room \u2192 Cleaning).",voice_off_done:"{room}: {n} devices off.",voice_off_nothing:"{room}: everything is off already.",voice_noroom:"Which room? Say e.g. \u201Cvacuum the kitchen\u201D, or set where the tablet hangs.",voice_noroom_open:"Tap into a room first, then \u201Cthere\u201D means it.",panel_all_off:"All off",panel_all_on:"All on",view_options:"View: quality, look, markers, FPS",panel_all_open:"All up",panel_all_close:"All down",central:"Central: all lights, blinds and favourites",central_house:"Whole house",central_lights:"Lights",central_covers:"Blinds",central_on:"On",central_off:"Off",central_open:"Up",central_close:"Down",central_sure:"Sure?",central_favorites:"Favourites",central_no_favorites:'No favourites yet. Set scenes, scripts and switches in the editor under "Favourites".',view_settings:"Settings",view_settings_admin:"Only administrators can change these settings \u2013 they apply to the whole house.",view_settings_look:"Look",glass_size:"Size of the glass cards",glass_size_hint:"Energy, heat pump, car, devices and the other glass cards in the 3D view",view_settings_alerts:"Warnings",view_settings_control:"Controls",view_settings_more:"Every other setting is in the editor under \u2699 Settings.",lines_add:"Add",lines_new:"New entry \u2026",sheet_mic:"Speak",sheet_listening:"Listening \u2026",sheet_mic_failed:"Nothing understood \u2013 the microphone needs HTTPS and a voice pipeline with speech-to-text.",card_central:"Star with the central menu",card_central_hint:"All lights and blinds of the floor or the house and the favourites from the editor.",bg_map_1:"Tap an outer corner of the house in the picture.",bg_map_2:"Now tap the next corner of the same outer wall in the picture.",bg_map_3:"Now tap the same first corner on the map's yellow outline.",bg_map_4:"And the second corner on the outline \u2013 the picture is turned, scaled and moved to fit.",thumbs_fold:"Fold the floor pictures into buttons",thumbs_show:"Show the floor pictures again",media_play_head:"Play",own_action_navigate:"Open a path",own_action_more_info:"Entity details",own_action_service:"Call a service",own_action_fire_dom_event:"fire-dom-event (browser_mod)",own_target_navigate:"Path",own_target_more_info:"Entity",own_target_service:"Service (domain.service)",panel_no_area:"This room is not linked to an area. You can link it in the editor.",panel_empty:"No devices of this room are in the plan. In the editor, place devices or pick them for the room panel with \u2606.",close:"Close",walk_start:"Walk through the house",walk_title:"Walk",walk_end:"End",walk_hint:"Drag: look around \xB7 tap the floor: walk there \xB7 W A S D / arrow keys or the stick: walk \xB7 Esc: end",card_next:"next step \u2026",card_step_hole:"Through a hole",card_step_fit:"Put in",card_step_end:"Or to its end",card_lay:"Lay it",card_hole_out:"outwards",card_hole_in:"inwards",card_to:"Connect to",card_through:"Through (in order, if needed)",card_group_pool:"At the pool",card_group_tech:"Equipment",card_group_joints:"T- and Y-pieces",card_group_holes:"Holes",card_open:"Connections",card_open_other:"Open this part's card",card_port:"Connection",card_via:"through",card_reroute:"Lay anew",card_disconnect:"Disconnect",card_with:"connect to \u2026",card_connect:"Connect",card_connect_with:"Connect to \u2026",card_status:"{a} of {b} connected",card_show_plan:"Show in the plan",card_show_wall:"Show in the wall view",port_suction:"suction side",port_pressure:"pressure side",port_pump:"from the pump",port_return:"return",port_waste:"waste",port_in:"in",port_out:"out",port_out1:"out 1",port_out2:"out 2",port_used:"in use",joint_tee:"T-piece {n}",joint_y:"Y-piece {n}",joint_wall:"Hole {n} (wall)",joint_floor:"Hole {n} (floor)",wall_kit_hole_wall:"Hole in the wall",wall_kit_hole_floor:"Hole in the floor",wall_kit_tee:"T-piece",wall_kit_y:"Y-piece",valve_top6:"Six-way valve on top",valve_side6:"Six-way valve at the side",valve_four:"Four-way valve",conn_add:"Add a pipe",conn_from:"From",conn_via:"Through (in order)",conn_add_via:"+ hole, ball valve, sight glass \u2026",conn_to:"To",conn_and:"And to (a second end, with a T-piece before)",conn_choose:"choose \u2026",conn_create:"Lay it",conn_hint:"The way is laid by itself \u2013 inside from connection to connection, outside at right angles under the ground. Fine-tune it in the wall view and the plan.",brightness:"Brightness",color_temp:"Colour temperature",color:"Colour",position:"Position",cover_open:"Open",cover_stop:"Stop",cover_tilt:"Slats",cover_tilt_open:"Slats open",cover_tilt_close:"Slats closed",cover_close:"Close",target_temp:"Target",current_temp:"Current",temp_down:"Cooler",temp_up:"Warmer",volume:"Volume",play_pause:"Play/pause",previous:"Previous",next:"Next",run:"Run",details:"Details",hold_hint:"Tap toggles \xB7 long press opens details",qm_off:"Off",find:"Search",find_placeholder:"Where is \u2026? Device or room",find_none:"Nothing found",swipe_off:"Off",card_section_view:"View",card_size:"Size",card_size_fixed:"Fixed height",card_size_fill:"Fill the screen",card_fill_hint:"Works best in a dashboard view of the type \u201CPanel (single card)\u201D \u2013 the card then takes all the space.",card_controls:"Switches in the card",card_floor_thumbs:"Floors as miniatures",card_floor_thumbs_hint:"Small pictures of the floors at the side \u2013 tap one to switch",card_floor_thumbs_hint_start:"The chosen floor is then where the card starts \u2013 the pictures at the side switch to the others",card_room_names:"Show room names",card_surroundings:"Show the surroundings from the map",card_surroundings_hint:"Off: this card shows the house without the neighbours' houses, streets and trees \u2013 calmer on a small screen and lighter for weak devices.",card_section_kiosk:"Wall tablet (kiosk)",card_section_features:"Features",card_weather_plan:"as set in the plan",card_pro_hint:"Motion trail and weather are Pro add-ons: without the matching add-on these switches have no effect.",card_idle_return:"Back to the start view after",card_idle_off:"Never",card_idle_min:"{n} min without a touch",card_idle_hint:"After the wait the card closes the room and shows the start view again.",card_night:"Night dimming",card_night_off:"Off",card_night_sun:"By the sun",card_night_time:"Time range",card_night_range:"Time range (e.g. 22:00-06:00)",card_idle_orbit:"Camera turn as screensaver",card_idle_orbit_hint:"After the return the view turns slowly until someone touches the tablet",card_dashboard:"Button to a dashboard (path)",card_dashboard_label:"Label of the button",card_dashboard_hint:"A button at the top right of the card opens the dashboard or view with this path, e.g. /lovelace/home or /dashboard-house/0. Without a label it shows \u2302.",card_alerts:"Show warnings",card_alerts_hint:"Smoke, gas, CO, water, alarm panel and windows open in the rain: the room pulses, a note appears at the top",card_alert_jump:"Jump to the room of a new warning",card_alert_jump_hint:"The view switches to the floor and room of the warning by itself",director:"Live director",director_motion_off:"Off",director_motion_person:"People only",director_motion_all:"Any motion",voice:"Voice control",aliases:"Further names for the voice",voice_showing:"Showing {name}.",screen_name:"Screen name (for Assist)",screen_name_placeholder:"e.g. Kitchen",screen_name_hint:'Asking Assist ("Show the living room") or an automation calling the service maison3d.ask reaches every open NeonPlan view. When the service names a screen, only the view with that name reacts.',card_voice_area:'Room for "here"',card_voice_area_none:"None (the device's setting)",card_voice_area_hint:'When the tablet with this dashboard hangs in a room, sentences without a room name ("Lights on", "Turn off the lights here") apply to this area. Without a choice, the room set on the device itself counts.',voice_button:"Speak",voice_listen:"Listening \u2026",voice_none:"Nothing understood",voice_silent:"The microphone gives only silence. Usually another app holds it \u2013 in Fully Kiosk switch off the acoustic motion detection (Motion Detection \u2192 Acoustic Detection) and reload.",voice_no_pipeline:"No speech to text set up in Assist (Settings \u2192 Voice assistants).",voice_denied:"Microphone not allowed \u2013 only over https and with the permission in the browser or in Fully Kiosk.",voice_error:"Voice control: {msg}",error_webgl:"The browser is not providing 3D graphics (WebGL) right now \u2013 your plan is fine. Close the browser or app completely and start it again; if that does not help, turn on hardware acceleration in the browser settings or restart the computer.",card_voice:"Voice control (microphone button)",card_voice_hint:"\u201CShow the living room\u201D shows the room, other sentences go to Assist. Needs https and an allowed microphone",voice_sentences_distinct:'Only distinct ones ("Show \u2026", "Ask the house \u2026", "NeonPlan, \u2026")',voice_sentences_all:"All questions (also takes sentences Home Assistant answers itself)",voice_sentences_off:"None (default \u2013 no sentence file)",backdrop:"Background",backdrop_look:"The look's sky (default)",backdrop_gradient:"Gradient",backdrop_image:"Picture",card_director:"Live director (Camera Cockpit)",card_director_hint:"The card shows by itself what happens. Which events, you choose in the editor under \u201CLive director\u201D.",card_scenes:"Scene buttons in the room",card_scenes_hint:"Scenes and scripts of the area as buttons under the 3D view while a room is selected",card_motion_trail:"Motion trail",card_camera_wall:'"Cameras" button (camera wall)',card_camera_wall_hint:"A button at the bottom of the card opens the camera wall with every live picture (Pro: camera cockpit).",card_motion_trail_hint:"Where motion was reported in the last 30 minutes, with times (motion, presence and camera sensors)",trail_short:"Trail",cameras_short:"Cameras",camera_wall_title:"Camera wall",camera_wall_hint:"Camera wall: every live picture at once; a tap shows one picture big, a red frame shows motion",camera_wall_all:"All cameras",camera_still:"still, refreshed every {s} s",camera_wall_big:"Show the picture big",detect_person:"Person",detect_car:"Vehicle",detect_pet:"Animal",detect_motion:"Motion",weather_short:"Weather",weather_entity:"Weather entity",rain_warning:"Warning: window open while it rains",sun_patches:"Sunlight through the windows",sun_shadow:"Sun arc and house shadow",tap_in_room:"Switch devices only in the opened room",tap_in_room_hint:"In the house and floor views a tap on a device opens its room instead of switching it \u2013 so a tap meant for the floor does not move a blind by accident. In the opened room nothing changes; a long press opens the menu everywhere.",right_click_back:"Right click goes one step back",right_click_back_hint:"A short right click in the 3D view closes the room or goes from the floor back to the house. Off: a right click works like a click.",sun_shadow_hint:`An arc over the house shows the sun's way today with sunrise and sunset, and the house's shadow lies on the ground and moves with the sun. Needs the north direction; on the "Tablet" level only the arc.`,sky:"Real sky",sky_hint:"A sky behind the house that follows the real sun: sunset colours, stars that move through the night and the moon in its real phase. With \u201CWeather outside\u201D clouds drift with the wind. Off with an own background and in the blueprint look; a still picture on the \u201CTablet\u201D level.",flyin:"Fly in from space",flyin_hint:"When the view opens, a neon globe turns to your home and dives in while the camera comes down onto the house. Once per page load; a tap skips it. Not in the editor and not on the \u201CTablet\u201D level.",sun_arc:"Sun arc around",sun_arc_house:"the house",sun_arc_plot:"the whole plot",sun_arc_hint:"Where the sun arc and the compass ring stand: around the house (default) or around everything drawn \u2013 rooms, outdoor areas, fences and free walls.",window_glow:"Windows glow outside at night",window_glow_hint:"When it is dark outside, the light of lit rooms falls out of the windows as a warm glow onto the lawn and terrace in front \u2013 in the room's light colour, fainter behind lowered blinds.",gpu_safe_note:"In this browser the sun arc, the house shadow and the window glow at night are off: the graphics were lost right after the start. The next NeonPlan version tries again.",weather_effect_rain:"Rain",weather_effect_snow:"Snow",weather_effect_fog:"Fog (greys the scene)",weather_effect_clouds:"Clouds dim the sky and the sun",weather_effect_lightning:"Lightning in storms",weather_effect_sky:"Sun and moon in the sky",weather_hint:"Weather outside: rain, snow, fog and clouds from the weather entity, sun and moon from sun.sun",card_weather:"Weather outside",card_weather_hint:"Rain, snow, fog and clouds from the first weather entity (weather_entity picks another); only the clouds on the tablet level",trail_hint:"Motion trail: where motion was reported in the last 30 minutes, with times",alerts:"Warnings",alert_smoke:"Smoke: {name}",alert_gas:"Gas: {name}",alert_co:"Carbon monoxide: {name}",alert_water:"Water: {name}",alert_alarm:"Alarm triggered",alert_alarm_pending:"Alarm pending",alert_window_rain:"Window open in the rain: {name}",alert_power_outage:"Power outage: {name}",alert_contact_unavailable:"Contact unavailable: {name}",alert_short_contact_unavailable:"Contact unavailable",alert_unavailable:"Warn when a window or door contact is unavailable",alert_unavailable_hint:'When a contact has been "unavailable" for 10 minutes (empty battery, out of radio reach), the window looks shut in 3D although nobody knows. Then a warning shows.',alert_names:"Show device names in warnings",alert_names_hint:'On: "Kitchen \xB7 Smoke: Kitchen smoke detector". Off: just "Kitchen \xB7 Smoke" \u2013 shorter on a wall tablet. Without a room the device name stays.',alert_short_smoke:"Smoke",alert_short_gas:"Gas",alert_short_co:"Carbon monoxide",alert_short_water:"Water",alert_short_alarm:"Alarm triggered",alert_short_alarm_pending:"Alarm about to trigger",alert_short_window_rain:"Window open in the rain",alert_short_power_outage:"Power outage",power_outage:"Power outage",room_names_short:"Room names",floor_stack_short_dim:"Dimmed",floor_stack_short_stacked:"Stacked",floor_stack_short_single:"Alone",size_short_w:"W",size_short_d:"D",size_short_h:"H",card_floor_stack:"Floors below",floor_stack_dim:"Dimmed",floor_stack_stacked:"Stacked (the house up to here)",floor_stack_single:"Hidden (only this floor)",card_control_walls:"Tall walls/cut",card_control_floors:"Floors apart",card_control_temperature:"Temperature",card_control_humidity:"Humidity",card_control_co2:"CO\u2082",card_controls_hint:"Tall walls/cut, floors apart and temperature, humidity, CO\u2082 to switch",controls_hide:"Hide the controls \u2013 only the 3D view remains",nav_wrap:"Wrap the bar: every floor and room on several lines",nav_row:"Bar in one line (scrolls sideways)",controls_show:"Show the controls again",card_controls_hidden:"Start with the controls hidden",card_pets:"Show the pets",card_ghost:"Show the Halloween ghost",card_ghost_hint:"Fun pack Halloween: the ghost floats through this card's house too (e.g. switch it off on the wall tablet)",card_pets_hint:"Fun pack Pets: show the animals set up in this card (e.g. switch them off on the wall tablet)",news_later:"Later",news_never:"Don't show again",gift_title:"\u{1F381} Two presents for you: winter and pets",gift_text:"The fun packs Winter & Christmas (fairy lights along the roof, snow, a Christmas tree, an Advent wreath and a New Year's Eve firework) and Pets (a cat, a dog and a rabbit walking through your house) are free in your customer account. Install them with one click under Extensions.",gift_install:"To the extensions",gift_title_free:"\u{1F381} Free: winter and pets",gift_text_free:"Fairy lights along the roof, snow, a Christmas tree, an Advent wreath and a New Year's Eve firework \u2013 plus a cat, a dog and a rabbit living in your 3D house. Both fun packs are free with a customer account: create the account, confirm your e-mail, paste the key from the mail under Extensions \u2192 Shop connection. New packs then show up right here.",gift_register:"Create a free account",card_controls_hidden_hint:"Only the 3D view; an eye at the bottom left brings bars, values and switches back",card_controls_hide_after:"Hide the controls after",card_hide_after_s:"{n} s without a touch",card_fullscreen_button:"Full screen button",card_fullscreen_button_hint:"Hides the dashboard around the card (e.g. on a wall tablet)",fullscreen:"Full screen",fullscreen_exit:"Exit full screen",card_section_show:"Show",card_floor:"Floor",card_floor_house:"Whole house (tap a floor to open it)",card_height:"Height (pixels)",card_walls:"Walls",card_quality_hint:"\u201CTablet\u201D is the lightest setting \u2013 ideal for Fire tablets and other wall tablets.",card_flows_switch:"Switch in the card",card_flows_on:"Always on",card_flows_off:"Always off",holos:"Holograms",holos_hint:"Show or hide the holograms of the plant and the devices",card_energy:"Show energy values at the top (Energy Pro)",card_room_panel:"Room details on tap",card_room_panel_hint:"The room's lights, blinds and cameras in a side panel",card_explode:"Pull floors apart in the house view",card_roof:"Show the roof",card_roof_hint:"Off: the house shows without its roof, as if it had none \u2013 the rooms lie open (solar fields on the roof go with it)",card_roof_fade:"Fade the roof out while zooming in",card_roof_fade_hint:"Off: the roof stays on the house even when the camera comes close.",card_templates:"Card templates",card_templates_intro:"Set up a dashboard card here once, e.g. \u201CKitchen Fire tablet\u201D. On the tablet you only pick the template in the card dialog. When you change it here, every tablet with this template follows by itself.",card_templates_empty:"No template yet. Create the first one with \u201C+ New template\u201D.",card_templates_no_editor:"The card editor could not be loaded. Reload the page (Ctrl+F5).",card_template_new:"New template",card_template_new_name:"New template",card_template_copy_name:"{name} (copy)",card_template_delete_ask:"Delete the template \u201C{name}\u201D? Cards using it then carry on with their own settings.",card_template_reloaded:"Reload sent: the open screens reload within the next seconds.",card_template_reload_failed:"Reload failed. Does NeonPlan in Home Assistant run this version yet (restart after an update)?",card_template_reload_all:"Reload all screens",card_template_reload_hint:"Reloads every open NeonPlan view, e.g. after an update. In automations: the action \u201Cmaison3d.reload_screens\u201D.",card_template_name:"Name",card_template_duplicate:"Duplicate",card_template_preview:"Preview",card_template_preview_off:"Preview off",card_template_preview_on:"Show preview",card_template_where:"Where does the tablet hang?",card_template_where_hint:"The room for \u201Chere\u201D: \u201CTurn on the lights here\u201D then applies to this area, even when the card always shows the ground floor.",card_template_reloading:"Reloading \u2026 (a few seconds)",screen_reloading:"Reloading \u2026",card_template_open:"Edit in the NeonPlan editor",card_template_make:"Create a template in the NeonPlan editor",card_template_screen:"Screen",card_template_screen_tablet:"Tablet 10\u2033 landscape (Fire HD 10)",card_template_screen_small:"Tablet 7\u2033 landscape (Fire 7)",card_template_screen_upright:"Tablet upright",card_template_screen_phone:"Phone",card_tab_for:"General",card_templates_screens:"Screens",card_templates_phones:"Phones",card_templates_none:"None yet",card_template_use_title:"How to use the template on a dashboard",nav_lights:"Lights",nav_climate:"Heating",nav_page:"Page",nav_all_on:"All on",nav_all_off:"All off",nav_dev_on:"On",nav_dev_off:"Off",card_phone_place:"Own place {n}",card_phone_place_none:"None",card_phone_place_lights:"Lights \u2013 all lamps by floor",card_phone_place_climate:"Heating \u2013 all thermostats by floor",card_phone_place_action:"Run a scene or script",card_phone_place_link:"Open a dashboard page",card_phone_place_name:"Name in the bar (empty: automatic)",card_phone_place_icon:"Symbol (an emoji, empty: automatic)",card_phone_place_entity:"Scene or script",card_phone_place_path:"Path inside Home Assistant",card_phone_place_hint:'Up to two places of your own stand in the bar before "More". A place with no matching devices in the house stays away.',card_for:"What is the card for?",card_for_large:"Tablet or large screen",card_for_phone:"Phone",card_for_large_hint:"The house large in the picture, with the switches, room bar and floor pictures you choose \u2013 for a wall tablet, a PC or a TV.",card_for_phone_hint:"The card fills the screen and gets a bar at the bottom for the thumb: Now, Rooms, Blinds, More. The card's own switches, room bar and floor pictures make way. Best on a dashboard view of its own.",card_section_phone:"The bar on the phone",card_phone_rooms:"Rooms",card_phone_rooms_hint:"The rooms by floor as tiles with lights, open windows and music; a tap jumps into the room.",card_phone_covers:"Blinds",card_phone_covers_hint:'All blinds of the house on one page, with "All up" and "All down".',card_phone_favorites:"Favourites on top of the list",card_phone_favorites_hint:`The house's favourites as buttons above "What's going on?".`,card_phone_solo_hint:'A room you jump into stands alone in the picture. Each device can change this for itself under "More".',card_phone_start_now:"Start with the list",card_phone_start_now_hint:`The card opens with "What's going on?" instead of the house.`,card_template_new_large:"For a tablet / large screen",card_template_new_phone:"For a phone",card_template_new_name_phone:"Phone",card_template_preview_look:"Turn, zoom and open rooms as on the card. The preview switches nothing.",card_template_where_other:"Other areas",card_template_voice_off:"The microphone button is off in this template. Without it the tablet does not listen.",card_template_voice_on:"Turn on the microphone button",card_template_own:"This card still has old settings that no longer apply with the template: {list}.",card_template_own_clear:"Tidy up (keep only the template)",card_template_mode:"Changes:",card_template_live:"Straight to the tablets",card_template_manual:"Send with a button",card_template_pending:"Not sent yet: the tablets show the old state, the preview the new one.",card_template_publish:"Send to the tablets",card_template_discard:"Discard",card_template_published:"Sent: the tablets show the new state now.",card_template_preview_big:"Large",card_template_preview_small:"Small",card_template_use:"How to use it: add the NeonPlan card on the tablet and pick the template at the top, or in YAML:",card_template_copy:"Copy",card_template_copied:"Copied.",card_template_reload:"Reload screens with this template",card_template:"Template",card_template_none:"None \u2013 set it up here",card_template_hint:"Card templates are made in the NeonPlan editor under \u2699 Settings \u2192 Card templates. Then you only pick one here.",card_template_on:"This card follows its template. Change it in the NeonPlan editor under \u2699 Settings \u2192 Card templates; every tablet takes it over by itself.",card_template_missing:"The card template \u201C{name}\u201D is no longer in the plan. The card uses its own settings.",card_plain:"Floor plan only (no furniture)",room_bar:"Room bar",room_bar_hint:"A card per room at the bottom: temperature, open windows, what plays and a light switch. A tap flies into the room. The top then keeps only the floors; the eye leaves the bar in place.",room_bar_none:"No room bar",room_bar_rooms:"Room bar",room_bar_all:"+ favourites",room_bar_hide:"Fold the room bar away",room_bar_on:"On",room_bar_off:"Off",room_bar_light:"Light",room_bar_activate:"Activate",room_bar_lights:"{n} on",room_bar_lights_off:"Switch the room's lights off",room_bar_open:"open",room_bar_playing:"playing",card_room_bar:"Room bar at the bottom",card_room_bar_favorites:"Favourites in the room bar",card_room_bar_favorites_hint:"Scenes, scripts and switches from the favourites (Settings \u2192 Favourites) at the front of the bar.",show_if:"Only show while \u2026",card_stats:"Performance display (frames per second)",card_stats_hint:"To check how smoothly the card runs on the device",packs:"Furniture packs",lib_badge_light:"Lamp: links to a light and switches in 3D",lib_badge_electric:"Electric: links to an entity and a power sensor (switching, pictures, consumption)",lib_badge_hint:"Items with a symbol link to entities: lamps switch, screens show pictures, appliances show their consumption.",pack_error_wrong_instance:"This pack is signed for another Home Assistant installation. The shop account can deliver it for this one.",license_error_invalid_key:"The shop does not know this key. It looks like NP-XXXX-XXXX-XXXX-XXXX.",license_error_activation_limit:"This key is already bound to the allowed number of installations.",license_error_shop_unreachable:"The shop cannot be reached right now. Installed packs keep working.",license_error_not_owned:"This pack is not in this account.",license_error_no_key:"Enter the licence key first.",license_error_wrong_instance:"The shop signed the pack for another installation.",license_error_rate_limit:"The shop is busy right now. Please try again in a minute.",pro_title:"NeonPlan Pro",pro_feature_camera_cockpit:"Camera cockpit: look through the camera, motion trail, camera wall and detection pins (person, vehicle, animal)",pro_name_camera_cockpit:"Camera cockpit",pro_name_weather:"Weather outside",pro_name_screens:"Live screens",ext_tab:"Extensions",offers_kind_pack:"Furniture pack",offers_kind_pro:"Pro add-on",offers_pass_only:"Only with the Supporter Pass",offers_kind_bundle:"Bundle",offers_kind_fun:"Fun pack \xB7 free for customers",offers_dot:"New in the shop",ext_badge_new:"{n} new",ext_badge_ready:"{n} ready",ext_badge_ready_hint:"Packs to install or update \u2013 one click under Extensions",fun_intro:"Free extras just for fun \u2013 for everyone with a customer account. With a connected key they wait among your packs above to install; switch them on and off here.",pet_kind_cat:"\u{1F431} Cat",pet_kind_dog:"\u{1F436} Dog",pet_kind_rabbit:"\u{1F430} Rabbit",pet_fur_orange:"Ginger",pet_fur_tabby:"Tabby",pet_fur_black:"Black",pet_fur_white:"White",pet_fur_grey:"Grey",pet_fur_brown:"Brown",pet_fur_calico:"Calico",pet_fur_golden:"Golden",pet_fur_cream:"Cream",pet_breed_dachshund:"Dachshund",pet_breed_pug:"Pug",pet_breed_terrier:"Terrier",pet_breed_labrador:"Labrador",pet_breed_shepherd:"Shepherd",pet_floor_auto:"Ground floor",print_dot:"New",print_dot_hint:"New for supporters: NeonPlan Print",beta_bar:"Beta \u2013 as a supporter you test this first. Feedback welcome on Discord (#beta-feedback).",manual:"Manual",manual_more:"Learn more",pro_feature_weather:"Weather outside: rain, snow, clouds, sun and moon",pro_feature_screens:"Live screens: the media player's app colour and artwork, picture rules, camera live pictures on screens",pro_feature_energy_pro:"Energy Pro: power-flow lines through the house, living solar modules, glass holograms for the plant and for devices, today's gas and water use \u2013 heat follows as an update",pro_name_sound:"Sound & Cinema",pro_feature_sound:"Sound & Cinema: speakers show cover, title and volume as a glass card, sound rings around playing speakers, multiroom groups as lines, a quick menu with play, pause, track change and volume",pro_feature_auto_pro:'Car Pro: the car in its parking spot shows charge, range, charging, lock and climate from its integration \u2013 a light band in the charge colour, a pin with percent and kilometres, a quick menu with lock, climate and charging, "away" with its location',pro_name_time_travel:"Time travel",pro_name_pool:"Pool Pro",pro_feature_pool:"Pool Pro (module): the water glows in the colour of the pool light and moves while the filter pump runs; the glass card shows water temperature, heat pump with target, pH, chlorine/redox and salt with a traffic light; the cover slides over the water; warnings for pH, chlorine, salt and frost; the pool plant sets itself up at a tap and the water flows visibly through the pipes",pool_pump:"Filter pump",pool_ph:"pH value",pool_shape:"Shape",pool_shape_rect:"Rectangular",pool_shape_round:"Round",pool_shape_oval:"Oval",pool_shape_free:"Free",hint_pool:"Choose a shape and draw the pool \xB7 tap a pool to select it",pool_port_skimmer:"Skimmer",pool_port_drain:"Bottom drain",pool_port_inlet:"Inlet",pool_port_waste:"Waste drain",furn_pool_pump:"Filter pump",furn_pool_filter:"Sand filter",furn_pool_heat_pump:"Heat pump",furn_pool_dosing:"Dosing unit",furn_pool_valve:"Ball valve",valve_filter:"Filter",valve_backwash:"Backwash",valve_rinse:"Rinse",valve_waste:"Waste",valve_recirculate:"Recirculate",valve_closed:"Closed",pro_feature_time_travel:"Time travel: a time slider replays up to 7 days in the house \u2013 lights, doors, windows, blinds, motion, heating, weather and the sun, with event markers. View only, nothing is switched",tt_chip:"Time travel",tt_hint:"Replay up to 7 days in the house (view only, nothing is switched)",tt_badge:"TIME TRAVEL",tt_live:"Live",tt_live_hint:"Back to the present",tt_play:"Play",tt_pause:"Pause",tt_prev:"Previous event",tt_next:"Next event",tt_speed:"Speed: 1 hour in {s}",tt_now:"now",tt_ago:"{d} ago",tt_since:"since {time}",tt_loading:"Loading history \u2026",tt_error:"History not loaded: {error}",tt_retry:"Retry",tt_no_recorder:"Without Home Assistant's recorder there is no history.",tt_restart:"Please restart Home Assistant \u2013 only then does it know time travel.",tt_locked:"Time travel is a Pro add-on.",tt_readonly:"Time travel: view only \u2013 nothing is switched",tt_ev_door:"{name} opened",tt_ev_garage:"{name} opened",tt_ev_lock:"{name} unlocked",tt_ev_alarm:"Alarm: {name}",tt_ev_smoke:"Smoke: {name}",tt_ev_outage:"Power outage",tt_ev_camera:"Camera detects motion: {name}",tt_ev_gas:"Gas: {name}",tt_ev_co:"Carbon monoxide: {name}",tt_ev_water:"Water: {name}",tt_ev_rain:"Window open in the rain: {name}",tt_ev_motion:"Motion at night: {name}",tt_ev_washer:"{name} done",tt_ev_robot_start:"{name} starts",tt_ev_robot_done:"{name} done",card_time_travel:'"Time travel" button',card_time_travel_hint:"A button at the bottom of the card replays the last hours and days (Pro: time travel).",card_room:"Start room",card_room_none:"None (floor or house)",card_walk:"Allow the walk",card_walk_hint:"The button for the walk through the house at eye height",card_tt_range:"Time travel starts",card_tt_range_24h:"24 hours ago",card_tt_range_7d:"a week ago",card_tt_speed:"Replay speed",card_tt_speed_day:"1 day in 6 s",car_charging:"Charging (power, state or switch)",car_climate:"Climate / preheating",car_away:"away",car_charging_short:"charging",car_lock_btn:"Lock",car_unlock_btn:"Unlock",car_unlock_confirm:"Really unlock the car?",car_climate_on:"Climate on",car_climate_off:"Climate off",car_charge_start:"Start charging",car_charge_stop:"Stop charging",car_no_controls:"No switchable entities found on the car (lock, climate, charge switch).",holo_media_playing:"playing",holo_media_paused:"paused",pro_locked:"This feature is a Pro add-on. After the purchase it appears under Extensions \u203A Shop connection and installs from there.",pro_shop:"To the shop",trial_try:"Try all extensions free for {days} days",trial_note_ending:"Your trial of all extensions ends on {date}. Your settings stay afterwards.",trial_note_ended:"Your trial is over \u2013 your settings stay. What you liked you can get on its own, with the complete Pro bundle or the Supporter Pass.",pack_missing_item:"Furniture of a removed pack",pack_error_bad_signature:"The pack was changed or its signature is invalid.",pack_error_unknown_publisher:"This pack is not from a known publisher.",pack_error_unsigned:"The pack is not signed.",pack_error_not_a_pack:"This is not a furniture pack file.",pack_error_invalid_content:"The pack contains invalid furniture: {detail}",pack_error_too_large:"The file is too large.",pack_error_needs_update:"This add-on needs a newer version of NeonPlan 3D. Please update first (Settings \u203A System \u203A Updates), restart Home Assistant, then install again.",license_error_needs_update:"This add-on needs a newer version of NeonPlan 3D. Please update first (Settings \u203A System \u203A Updates), restart Home Assistant, then install again.",hint_furniture:"Tap a room, then pick an item on the right \xB7 drag items, resize them by their corners",flows:"Power flow",flows_hint:"Show or hide glowing lines from the meter to the consumers",holo_title:"Solar & Energy",holo_live:"live",holo_pv_now:"PV now",holo_today:"Today",holo_peak:"Peak",holo_battery:"Battery",holo_grid:"Grid",holo_house:"House",holo_wallbox:"Wallbox",holo_autarky:"Self-sufficiency now",holo_house_now:"House now",furn_name:"Name (optional)",furn_mirror:"Mirror",furn_mirror_hint:"Swap left and right \u2013 the L-sofa the other way round, the cabinet with its door on the other side, the kitchen run mirrored.",furn_plant_card:"Show the plant card (hologram)",furn_plant_card_hint:"Energy Pro: every plant (an inverter with fields of its own) gets a glass card over its field \u2013 power, day curve, battery. Switch it off for this plant here.",furn_cable_to_grid:"Cable ends at the grid point",furn_cable_to_grid_hint:"Energy Pro: this inverter's cable runs to the grid point instead of the meter \u2013 for instance when the inverter and the grid connection are far from the house board.",flow_on:"on",flow_off:"off",hint_opening:"Tap a wall to add a door or window \u2013 choose its kind on the right afterwards",preset_door:"Door",preset_door_double:"Double door",preset_window:"Window",preset_window_double:"Double window",preset_terrace:"Terrace door",preset_terrace_double:"French doors",preset_garage:"Garage door",preset_front:"Front door",opening_style:"Style",sidelight_hinge:"Sidelight on the hinge side",sidelight_width:"Sidelight width (m)",style_auto:"Automatic ({style})",style_interior:"Room door",style_front:"Front door",style_front_glass:"Front door with glass",style_sidelight:"Front door with sidelight",style_sidelights:"Front door with two sidelights",style_glass:"Glass door",style_sliding:"Sliding door",style_passage:"Opening (no door)",style_standard:"Standard",style_bars:"With glazing bars",style_glass_wall:"Glass wall (fixed)",preset_glass_wall:"Glass wall",style_slide:"Sliding (one pane slides in front of the fixed one)",preset_terrace_slide:"Lift-and-slide door",preset_window_slide:"Sliding window",hint_measure:"Tap the starting point, then type the wall lengths with their direction on the right",dir_up:"Up",dir_down:"Down",dir_left:"Left",dir_right:"Right",hint_outdoor:"Drag to draw an outdoor area (lawn, terrace, pool \u2026)",outdoor_draw_type:"Draw:",outdoor_draw_type_hint:"What you draw next: lawn, terrace, path, pool \u2026 The type can still be changed in the form afterwards.",outdoor:"Outdoor area",out_lawn:"Lawn",out_terrace:"Terrace",out_path:"Path",out_driveway:"Driveway",out_bed:"Flower bed",out_hedge:"Hedge",out_fence:"Fence",out_wild:"Wild patch",out_pergola:"Pergola / frame",out_balcony:"Balcony",gate_kind_swing:"Garden gate (one leaf)",gate_kind_double:"Double gate (two leaves)",gate_kind_slide:"Sliding gate",slope_x:"right (+X)",slope_nx:"left (\u2212X)",slope_z:"down (+Z)",slope_nz:"up (\u2212Z)",roof:"Roof",roof_none:"No roof",roof_flat:"Flat roof",roof_gable:"Gable roof",roof_custom:"Roof sections (custom)",roof_sections:"Roof sections",roof_sections_hint:"Each roof section covers a rectangle of the house, e.g. the house, the barn or an extension \u2013 each with its own shape, ridge direction, eave height and pitch. Drag in the plan to draw a new one; tap selects it, dragging moves it, the corners resize it.",roof_sections_start:"Create roof sections from the rooms",roof_sections_regen:"Create again from the rooms",roof_sections_off:"Back to one roof",roof_regen_confirm:"Replace all roof sections with a new proposal from the rooms?",roof_section:"Roof section",roof_section_hint:"Heights count from the ground. A side with a lower eave reaches further down (catslide); pent roofs rise from the first side.",roof_shape_gable:"Gable",roof_shape_hip:"Hip",roof_shape_pent:"Pent",roof_shape_flat:"Flat",roof_shape_halfhip:"Half-hip",roof_shape_pyramid:"Pyramid",roof_shape_mansard:"Mansard",roof_shape_parapet:"Parapet",roof_shape:"Shape",roof_axis_x:"Ridge \u2194",roof_axis_z:"Ridge \u2195",roof_eave:"Eave (m)",roof_pitch_short:"Pitch (\xB0)",roof_pitch_upper:"Upper roof pitch (\xB0)",roof_height:"Height (m)",roof_base:"Top of walls (m)",roof_on_floor:"Sits on floor",roof_on_floor_hint:"Puts the section on this floor's wall tops; base and eaves move along. In the 3D view the roof belongs to this floor.",roof_base_hint:"Below the ceiling height of the floor underneath, that floor's walls end under the roof: knee walls at the eaves, gables up to the ridge, inner walls cut by the slope. Dashed lines in the plan show where 1.5 m and 2 m of headroom remain.",roof_ridge_height:"Ridge height",roof_side_top:"top",roof_side_bottom:"bottom",roof_side_left:"left",roof_side_right:"right",roof_end:"End",roof_end_auto:"as the shape",roof_end_gable:"Gable",roof_end_hint:"How the ridge ends at this end: a gable (an upright wall), a hip or a half-hip \u2013 a hip at one end only, for example.",roof_swap:"Swap sides",roof_turn:"Turn",roof_turn_hint:"Turns this roof part in the plan (clockwise), e.g. for a wing at an angle. Dormers and cross gables on it turn along. 0\xB0 = as before.",roof_open:"Canopy (posts instead of walls, see-through)",roof_open_short:"Canopy",roof_dormer:"Dormer",roof_dormer_hint:"A dormer on this side of the roof: 2 m wide, its front at the eave wall, eaves 1.4 m above the roof's eave, gable roof. Then move it and change its width and heights like any section; the main slope opens under it and the attic wall rises up to the dormer \u2013 a window fits there.",roof_outline:"Take the floor's outline",roof_outline_hint:"A flat roof as a free shape: takes the outline of the shown floor's rooms (L- or Z-shaped too) as one surface without seams. The corners can be dragged afterwards.",roof_points_hint:"Free shape: drag the corners in the plan. Back to the rectangle drops the shape.",roof_rect:"Back to the rectangle",roof_open_hint:"For a terrace roof or a carport: posts and beams carry the roof instead of walls, and it is see-through. Where the canopy meets the house wall, it rests on the wall.",roof_swap_hint:"Turns the roof round: the two sides swap eave and pitch, a pent roof rises the other way.",roof_pitch:"Roof pitch (\xB0)",roof_overhang:"Roof overhang (m)",roof_overhang_sides:"Overhang per side",roof_overhang_sides_hint:"Set the roof overhang for each side yourself. Off: automatic \u2013 no overhang where the section meets a taller part of the house.",roof_ridge:"Ridge",roof_ridge_long:"Along the long side",roof_ridge_short:"Along the short side (e.g. terraced house)",device:"Device",lamp_mount:"Lamp",lamp_ceiling:"Ceiling light",lamp_floor:"Floor lamp",lamp_table:"Table lamp",lamp_wall:"Wall light",marker_height:"Marker height (m)",height_auto:"Automatic height",panel_more:"More devices of the area ({n})",panel_less:"Show less",fps:"FPS",controls_side:"Where the floor pictures, star, search and eye sit",controls_left:"Controls on the left",controls_right:"Controls on the right",keep_view:"Keep view",angle_lock:"3D lock",angle_lock_hint:"The angle stays fixed: a drag moves the view, zooming still works \u2013 nobody turns the house by accident.",keep_view_hint:"Switching between the house and the floors keeps the camera where it is \u2013 only its height follows.",fps_title:"Performance display (frames per second)",hint_garage:"Tap a wall to add a garage door",opening_garage:"Garage door",hint_door:"Tap a wall to add a door",hint_window:"Tap a wall to add a window",opening_door:"Door",opening_window:"Window",opening_type:"Type",opening_position:"Centre from corner (m)",sill:"Sill height (m)",surround_err_busy:"The map servers are busy right now. Please try again in a few minutes.",surround_err_empty:"The map has no houses or streets for this place yet.",sill_board_auto:"automatic",sill_board_none:"none",sill_board_inside:"inside only",sill_board_outside:"outside only",opening_height:"Height (m)",blind_side:"Blind sits",sensor_kind_contact:"Window contact (open/closed)",sensor_kind_handle:"Handle sensor (open/tilted/closed)",sensor_kind_contact_tilt:"Contact + tilt sensor",handle_main:"Handle sensor main leaf",entity_auto:"Automatic ({name})",opening_hint:`Sensor type: window contact (reports open/closed), handle sensor (reports open, tilted and closed \u2013 e.g. a Homematic window handle) or contact + tilt sensor (a second sensor that only reports tilted). Automatic uses the blinds and contacts of the room's area. Position sensor: an entity reporting the blind's position while it moves (e.g. a Homematic "level", 0\u2013100 % or 0\u20131, open = high) \u2013 the blind then moves live in 3D.`,furniture:"Furniture",lib_room_living:"Living",lib_room_dining:"Dining",lib_room_kitchen:"Kitchen",lib_room_bedroom:"Bedroom",lib_room_kids:"Kids",lib_room_bath:"Bathroom",lib_room_office:"Office",lib_room_hall:"Hall",lib_room_utility:"Utility",lib_room_garage:"Garage",lib_room_garden:"Garden",lib_room_hobby:"Hobby & fitness",lib_kind_mine:"My furniture",lib_kind_sofa:"Sofas",lib_kind_seating:"Seating",lib_kind_table:"Tables",lib_kind_storage:"Cabinets & shelves",lib_kind_bed:"Beds",lib_kind_kitchen:"Kitchen",lib_kind_appliance:"Appliances",lib_kind_bath:"Bathroom",lib_kind_lamp:"Lights",lib_kind_media:"TV & audio",lib_kind_office:"Office",lib_kind_tech:"Tech & smart home",lib_kind_heating:"Heating & climate",lib_kind_energy:"Energy",lib_kind_household:"Household",lib_kind_deco:"Decoration",lib_kind_plant:"Plants",lib_kind_outdoor:"Garden & outdoors",lib_kind_kids:"Kids",lib_kind_sport:"Fitness",lib_kind_pets:"Pets",lib_kind_vehicle:"Vehicles",lib_kind_stairs:"Stairs & railings",lib_kind_architecture:"Architecture",rotation:"Rotation (\xB0)",furn_sofa:"Sofa",furn_sofa_l:"Corner sofa (L-shaped)",furn_sofa_u:"U-shaped sofa",furn_armchair:"Armchair",furn_table:"Table",furn_chair:"Chair",furn_bed:"Bed",furn_nightstand:"Nightstand",furn_wardrobe:"Wardrobe",furn_shelf:"Shelf",furn_kitchen:"Kitchen unit",furn_worktop:"Worktop",furn_fridge:"Fridge",furn_fridge_smart:"Smart fridge (side by side)",furn_door_left:"Door sensor left (freezer side)",furn_door_right:"Door sensor right (fridge side)",furn_stove:"Stove",furn_sink:"Sink",furn_bathtub:"Bathtub",furn_shower:"Shower",furn_wc:"WC",furn_washbasin:"Washbasin",furn_desk:"Desk",furn_tv_board:"TV board",furn_plant:"Plant",furn_rug:"Rug",furn_stairs:"Stairs",furn_stairs_u:"U-stair with landing",furn_stairwell:"Floor opening",hint_wall:"Drag to draw a single wall (partition, half wall) \xB7 Shift keeps it straight \xB7 Alt without snapping",wall_heights:"Wall heights",style_group_custom:"Own styles",style_new:"Make an own style from it",style_own_suffix:"(own)",style_delete:"Delete style",style_name:"Name",style_builtin_hint:"A ready style. To adjust it, \u201CMake an own style from it\u201D \u2013 then every setting is there, and your style is in every style list.",style_show_beside:"Show in \u201C3D beside\u201D",style_natural:"Real materials (wood, tiles, wall colours)",style_dark:"Dark style \u2013 lines glow",style_line:"Lines",style_surface_dark:"Surfaces dark",style_surface_light:"Surfaces light",style_hue:"Share of colour",style_lift:"Base brightness",style_contrast:"Contrast",style_signal:"Active devices in colour",style_sun:"Light by direction",style_ao:"Room corners",style_shadows:"Contact shadows under furniture",style_floors:"Floor structure",style_cut:"Dark cut edges",style_dim:"Evening mood",style_bg_top:"Background top",style_bg_bottom:"Background bottom",style_times:"Times of day (house plan)",wall_exterior_short:"exterior wall",hint_hole:"Drag to draw a floor opening (stairwell, gallery)",hint_roof:"Drag to draw a roof section \xB7 tap selects \xB7 drag moves \xB7 corners resize",hint_energy:"Tap a solar field to select it \xB7 drag to move it, also onto another roof face \xB7 new fields with + Solar field on the right",furn_parking:"Parking spot",furn_group_vehicles:"Parking",furn_lamp_ceiling:"Ceiling light",furn_lamp_downlight:"Downlight",furn_lamp_spot:"Surface spot",furn_lamp_panel:"LED panel",furn_lamp_uplight:"Floor uplight",furn_lamp_bollard:"Path light",furn_lamp_garden:"Garden spot",furn_radiator:"Radiator",furn_robot_vacuum:"Robot vacuum",furn_entity_vacuum:"Robot vacuum",furn_robot_room:"Current room (sensor)",furn_lamp_pendant:"Pendant light",furn_lamp_floor:"Floor lamp",furn_lamp_table:"Table lamp",furn_lamp_wall:"Wall light",furn_led_strip:"LED strip",furn_group_lights:"Lights",furn_entity_light:"Light or switch",furn_color_entity:"Colour and brightness from (optional)",furn_color_entity_hint:"For lights that a relay (Shelly, switch actuator) turns on and off while the bulb itself knows its colour and brightness: on/off comes from the switch above, colour and brightness from this entity.",furn_entity_climate:"Heating (thermostat)",lamp_hint:"Tap the lamp in 3D to switch it, long press for the quick menu. Switches work too (e.g. a relay for the ceiling light) \u2013 the lamp shines while it is on. Table lamps stand on the furniture below them.",lamp_hint_pendant:"Height = drop below the ceiling. Tap in 3D to switch, long press for details.",theme:"Look",version_hint:"Installed version of NeonPlan 3D \u2013 the frontend; the integration in Home Assistant reports {backend}",accent:"Accent colour",accent_hint:"An accent colour of your own: lines and glowing edges in the neon look, buttons and pins \u2013 \u21BA brings the neon cyan back",accent_reset:"Back to cyan",theme_neon:"Neon",theme_blueprint:"Blueprint",theme_day:"Day",theme_auto:"Auto (Day/Neon by the sun)",style:"Style",style_neon:"Neon",style_blueprint:"Blueprint",style_day:"Day",style_focus:"Night / Focus",style_synth:"Synthwave",style_cozy:"Homely",style_evening:"Homely evening",style_winter:"Winter evening",style_model:"Architect's model",style_pastel:"Pastel",style_warm:"Warm / Wood & paper",style_house:"House plan (day / evening / night)",style_group_neon:"Neon & classic",style_group_homely:"Homely \u2013 real materials",style_group_designed:"Designed",style_group_auto:"Automatic",style_set:"Style \u201C{name}\u201D is on.",style_reset:"Style back to the setting.",style_none:"\u2013 none \u2013",style_day_label:"By day",style_evening_label:"In the evening",style_night_label:"At night",style_switch:"Switch",style_switch_sun:"by the sun",style_switch_time:"by the clock",style_morning_at:"Day from",style_evening_at:"Evening from",style_night_at:"Night from",style_switch_hint:"By the sun: day while the sun is up, then evening until \u201CNight from\u201D. By the clock: the three times.",style_entity:"Style from a helper entity",style_entity_hint:"An input_select or input_text whose state names a style (e.g. \u201CHomely\u201D). While it names one, that style applies \u2013 automations can switch it.",theme_evening:"Style in the evening",theme_night:"Style at night",theme_schedule_hint:"Empty = the same style all day. It switches as set in the house plan (by the sun or the clock).",persons:"People",locate:"Locating",persons_figure:"Figure",persons_pin:"Pin",persons_off:"off",furnish:"Furnish",mount_height:"Height above the floor (m)",size_w:"Width (m)",size_d:"Depth (m)",size_h:"Height (m)",furnish_hint:"Drag furniture, lamps and devices \xB7 furniture snaps to walls \xB7 tap one to turn it, set its height and mount",done:"Done",heatmap:"Heatmap",heat_off:"Normal",heat_short_temperature:"Temp.",heat_short_humidity:"Humidity",heat_short_co2:"CO\u2082",heat_short_values:"Values",heat_temperature:"Temperature",heat_humidity:"Humidity",heat_co2:"CO\u2082",heat_values:"Values at the room names",heat_none_found:"No matching sensors in the rooms' areas.",markers:"Markers",markers_none:"None",markers_important:"Important",markers_all:"All",markers_room:"In the room",pin_size:"Symbol size",pin_size_small:"Small",pin_size_normal:"Normal",pin_size_large:"Large",furn_stool:"Stool",furn_coffee_table:"Coffee table",furn_tv_wall:"TV (wall)",furn_ac_unit:"Air conditioner (wall)",furn_awning:"Awning",furn_group_outdoor:"Terrace & balcony",bin_out:"Put out (helper)",bin_out_done:"put out \u2713",bin_out_mark:"Mark as put out",bin_next_only:"Label only the next pickup",bin_days:"Show tags only \u2026 days before",hh_service2:"{name}: {what} due",bin_none:"No pickup in sight",hh_title:"Today in the household",heat_sensor:"Heating (sensor)",heat_sensor_hint:'When the thermostat does not say whether it heats (Tuya valves report a "work state"), pick that sensor here: on/opened/heating or an opening above 0 % makes the radiator glow.',door_lock_btn:"Lock",door_unlock_btn:"Unlock",door_lock_confirm:"Really lock {name}?",door_unlock_confirm:"Really unlock {name}?",clock:"Clock",clock_off:"Off",clock_tl:"\u2196 clock",clock_tr:"\u2197 clock",clock_bl:"\u2199 clock",clock_br:"\u2198 clock",hh_left:"{t} left",hh_done:"Done!",hh_finished:"{name} is done",hh_thirsty:"Thirsty",hh_plant:"{name} needs water",hh_service:"{name}: service due",hh_fridge_open:"{name} is open",alert_fridge_door:"Fridge open: {name}",alert_short_fridge_door:"Fridge open",card_household:"Today in the household",card_household_hint:"Household Pro: glass card with bins, post, finished appliances, thirsty plants and service due",furn_waste_bin:"Waste bin",furn_mailbox:"Mailbox",furn_neon_sign:"Neon sign",sign_color:"Colour of the tubes",furn_wifi_ap:"Wi-Fi access point",furn_water_heater:"Water heater",wifi_ap_std:"On the ceiling",wifi_ap_wall:"On the wall",water_heater_std:"Standing tank",water_heater_wall:"Slim tank on the wall",ap_clients:"{n} clients",ap_offline:"Offline",pin_standby:"Standby",furn_lamp_fan:"Ceiling fan with light",furn_wall_switch:"Light switch",furn_wall_socket:"Socket",furn_group_switches:"Home technology",wv_cat_switches:"Switches",furn_group_household:"Household",bin_shape_bin120:"Wheelie bin 120 l",bin_shape_bin240:"Wheelie bin 240 l",bin_shape_bin1100:"Container 1100 l",bin_shape_multi:"Multi-compartment bin",bin_shape_bag:"Bag",bin_shape_caddy:"Caddy / pail",bin_shape_underground:"Underground container",bin_kind:"Waste",bin_kind_rest:"General waste",bin_kind_bio:"Food / organic",bin_kind_paper:"Paper",bin_kind_plastic:"Packaging / plastic",bin_kind_glass:"Glass",bin_kind_garden:"Garden waste",bin_kind_recycling:"Recycling",bin_kind_other:"Other",bin_color:"Colour",bin_lid:"Lid",bin_source:"Waste calendar or sensor",bin_match:"Word in the calendar (empty: by its waste)",bin_today:"Today",bin_tomorrow:"Tomorrow",bin_in_days:"in {n} days",mailbox_shape_wall:"Wall mailbox",mailbox_shape_pole:"Mailbox on a post (with flag)",mailbox_shape_pillar:"Post box with newspaper holder",mailbox_shape_parcel:"Parcel box",mailbox_shape_bank:"Mailbox bank",mailbox_door:"Sensor of the emptying door (optional)",mailbox_post:"Post",pro_feature_household:'Household Pro: bins glow the evening before their pickup (waste calendar or sensor), the mailbox while post is in it, plants when thirsty; washer, dryer and dishwasher show their time left and "Done!"; filters and consumables due glow yellow; open fridge doors warn; glass card "Today in the household"; plus the smart fridge (side-by-side, doors with sensors)',pro_name_frames:"Digital Picture Frames",pro_feature_frames:"Digital Picture Frames: frames on the wall show a slideshow, the calendar, a pin board, lists or a camera picture \u2013 a tap opens it large",curtain_side_both:"both sides",curtain_side_left:"left (seen from the front)",curtain_side_right:"right (seen from the front)",awning_pitch:"Fall (\xB0)",awning_valance:"Valance (fabric edge at the front)",awning_kind_arm:"Folding-arm awning (terrace)",awning_kind_drop:"Drop-arm awning (balcony, window)",awning_kind_vertical:"Vertical screen / ZIP (window, balcony)",awning_kind_pergola:"Pergola / conservatory awning",awning_kind_side:"Side awning (privacy screen)",awning_kind_arm_hint:"The classic over a terrace: folding arms push the fabric out with a slight fall. Depth = projection.",awning_kind_drop_hint:"The arms swing out and down from the wall, the fabric stretches at a slant in front. Depth = arm length, fall = how far the arms go below the horizontal.",awning_kind_vertical_hint:"The fabric runs straight down in side rails to the floor \u2013 in front of a window, a balcony railing or the front of a pergola. Height above the floor = the box's underside.",awning_kind_pergola_hint:"A fixed frame with posts at the front; the fabric runs out on top of its rails. Depth = to the posts, fall = the roof's slope.",awning_kind_side_hint:"A post with the rolled fabric on the left, the fabric pulls out sideways to the right up to the other post. Width = how far it pulls out, height above the floor = the fabric's height.",furn_glow_color:"Fixed colour in 3D",furn_glow_color_hint:"The lamp always glows in this colour in the plan, whatever colour the light reports \u2013 on/off and brightness still come from the light.",furn_only_color:"Glow only while the light shows this colour",furn_only_color_pick:"Colour",furn_only_color_hint:`The lamp only glows while the light shows about this colour \u2013 e.g. yellow for "water" at the washbasin. The same light's other colours stay dark here.`,furn_run_w:"Running from (watts)",furn_run_w_hint:"From how many watts at the power sensor the appliance counts as running and glows (empty: 10 W). For appliances behind a smart plug that draw a few watts on standby, e.g. 100.",furn_sideboard:"Sideboard",furn_table_round:"Round table",furn_bench:"Bench",furn_corner_bench:"Corner bench",furn_bar_stool:"Bar stool",furn_kitchen_wall:"Wall cabinet",furn_kitchen_tall:"Tall unit with oven",furn_island:"Kitchen island",furn_dishwasher:"Dishwasher",furn_bunk_bed:"Bunk bed",furn_dresser:"Chest of drawers",furn_washer:"Washing machine",furn_dryer:"Dryer",furn_office_chair:"Office chair",furn_tall_cabinet:"Tall cabinet",furn_coat_rack:"Coat rack",furn_group_living:"Living",furn_group_dining:"Dining",furn_group_energy:"Energy & solar",solar_pro_soon:"coming soon",wallbox_charging:"charging",wallbox_plugged:"plugged in",furn_soc:"State of charge (%)",furn_export:"Export power (W, separate sensor, optional)",furn_export_hint:"If your meter reports import and export in two sensors (e.g. Growatt, Tibber Pulse), take the import sensor as power above and the export sensor here. A signed sensor does not need this.",furn_charge:"Charging power (W, separate sensor, optional)",furn_charge_hint:"If your battery reports charging and discharging in two sensors (e.g. Anker Solix), take the discharging sensor as power above and the charging sensor here. A signed sensor does not need this.",furn_wallbox_status:"Status (charging, plugged in)",roof_only_note:"\u{1F3E0} Roof: only roof sections and roof windows can be moved here; rooms and furniture are locked.",roof_windows:"Roof windows",roof_window:"Roof window",roof_windows_hint:"Roof windows lie in the roof face, with a blind and contacts like windows. Drag them in the plan, also onto another roof face.",roof_window_tilt:"Tilt contact",roof_window_name:"Name (optional)",roof_window_motor:"Window motor (cover, optional)",roof_window_float:"Show over the room without the roof",roof_window_float_hint:"When the roof fades out as you zoom in on a floor or a room, the window stays where it is over the room \u2013 open, tilted, with its blind. This works over rooms of the floor the roof sits on; where the slope reaches down over a lower floor, the windows stay in the roof. Off: it shows in the roof only.",roof_window_motor_hint:"A window motor (Velux, Roto, Fakro) reports its position as a cover: the sash opens in 3D as far as the motor stands. A contact or tilt contact still works without a motor.",roof_window_hint:"Open, the sash swings out, hinged at the top; tilted, a little; and the frame glows warm; the blind comes down over the glass from the top. In a roof section the window cuts a hole into the slope, so the attic looks out through it.",solar_align_left:"Left",solar_align_center:"Centre",solar_align_right:"Right",compass_n:"north",compass_ne:"north-east",compass_e:"east",compass_se:"south-east",compass_s:"south",compass_sw:"south-west",compass_w:"west",compass_nw:"north-west",furn_meter:"Electricity meter",furn_grid_point:"Grid connection",furn_model:"Model",inverter_std:"Standard (wall unit with display)",inverter_slim:"Slim and tall (light strip)",inverter_hybrid:"Hybrid (round dial, fans)",battery_std:"Tower (stacked modules)",battery_wall:"Wall battery (flat, hanging)",battery_cube:"Compact (balcony battery)",furn_inverter:"Solar inverter",furn_home_battery:"Home battery",furn_wallbox:"Wallbox",furn_group_kitchen:"Kitchen",furn_group_sleeping:"Sleeping",furn_group_bath:"Bath & laundry",furn_group_work:"Work & other",furn_entity:"Device (switch, plug \u2026)",furn_state_entity:"State from (optional)",furn_state_entity2:"Second state (the other half)",furn_state_split:"Halves",furn_state_left_right:"Left / right",furn_state_top_bottom:"Bottom / top (bunk bed)",furn_state_hint:"The item glows while the entity reports on, occupied or home \u2013 a bed with an occupancy mat, an armchair, the sauna. Two entities light the halves: left and right, bottom and top for a bunk bed.",furn_entity_tv:"TV (media player or smart plug)",fix:"Fix",lock_plan:"\u{1F512} Floor plan",start_view:"Start view",start_view_hint:"The 3D view, the card and the kiosk open the house with this view, e.g. from the garden side. Turn, zoom and move the house in the 3D pane on the right until it fits, then remember it.",start_view_card:"If a card should open with a different view, put this line into its YAML configuration.",start_view_set:"Remember the current 3D view as the start",start_view_reset:"Default",start_view_saved:"An own start view is saved.",climate:"Room climate",opening_mark:"Highlight in 3D",opening_mark_open:"When open",opening_mark_closed:"When closed (e.g. WC)",opening_mark_hint:"A highlighted window or door glows warm. \u201CWhen closed\u201D needs a contact; without a sensor nothing is highlighted.",marker_show_always:"Always show",marker_show_active:"Only while active",marker_show_no_power:"Without watts",marker_show_never:"Hide",card_marker_names:"Own names at the markers",card_marker_names_hint:"Every device with an own name shows it small under its marker \u2013 three thermometers in the garden stay apart.",card_view_only:"View only",card_view_only_hint:"The card shows everything but switches nothing: a touch on a wall tablet cannot turn anything on or off by accident.",furn_power:"Power sensor (W)",furn_meter_reading:"Meter reading (m\xB3 or litres)",furn_holo:"Hologram over the device (Energy Pro)",furn_holo_hint:"A glass card over the device with its power now, today's consumption and the day curve \u2013 in the house and the floor view. Needs a power sensor.",holo_dev_now:"now",furn_links_hint:"With a power sensor the item shows its watts and gets an energy cable.",furn_links_hint_tv:"The screen glows while the TV is on, in the colour of the app (Netflix, YouTube \u2026); the label shows the app or title.",floor_lights:"{n} lights on",now_title:"What's going on?",now_open_one:"1 window or door open",now_open:"{n} windows and doors open",now_tilted:"tilted",now_unlocked_one:"1 door not locked",now_unlocked:"{n} doors not locked",now_home:"At home",now_away:"Away",now_nobody:"Nobody at home",now_lights_one:"1 light on",now_lights:"{n} lights on",now_battery:"Battery",now_car_away:"away",now_calm:"All is well",now_calm_away:"You are away \u2013 all is well at home",now_calm_detail:"No warning, nothing open, nothing to do.",now_try:"New for phones: \u201CWhat's going on?\u201D \u2013 your home at a glance.",now_try_yes:"Try it",now_try_no:"No thanks",now_lights_off:"All off",now_lock:"Lock",now_check:"House check",now_check_hint:"Before leaving or going to bed: look at everything open or switched on, one after another, and switch it off.",now_next:"Next",now_done:"Done",now_check_done:"House check done",now_check_nothing:"All shut, all off.",now_window_hint:"shut it by hand",now_all_lights_off:"All {n} lights off",nav_now:"Now",nav_rooms:"Rooms",nav_covers:"Blinds",nav_more:"More",nav_whole_floor:"Whole floor",nav_all_up:"All up",nav_all_down:"All down",nav_house:"Whole house",nav_solo:"Room on its own",nav_solo_hint:"A room you jump into stands alone in the picture, without the rest of the house.",nav_off:"Phone view off",now_setting:"Phone view",now_setting_hint:"The house without its header, and a bar at the bottom: Now (what is going on, with \u201CAll off\u201D and the house check), the rooms by floor, the blinds and More.",floor_open:"{n} open",floor_persons:"{n} people",energy_consumption:"Consumption",energy_grid_import:"Grid import",energy_grid_export:"Export",energy_solar:"Solar",energy_battery:"Battery",energy_tariff:"Tariff",energy:"Energy",holo_gas:"Gas",holo_water:"Water",holo_today_short:"today",tool_meter:"Meter",hint_meter:"Tap the spot of the meter",presence:"Presence",m3d_section:"Maison 3D: colours and floors",m3d_state_colors:"Doors, windows and blinds with a sensor: green when shut, red when open",m3d_color_closed:"Shut",m3d_color_open:"Open",m3d_below_opacity:"Floors below",m3d_above_opacity:"Floors above (ghost)",m3d_off:"off",m3d_opacity_hint:"How solid the other floors stay while one floor is shown (100 % = fully solid). Above off: they fly away as before.",m3d_frame_color:"Frame colour",m3d_leaf_color:"Leaf colour",m3d_door_face:"Door leaf",m3d_face_flat:"Flat",m3d_face_panels:"2 raised panels",m3d_face_panels4:"4 raised panels",m3d_face_grooves:"Grooves",m3d_face_half_glass:"Glazed upper half",m3d_face_glass_strip:"Glass strip",m3d_bars_v:"Vertical bars",m3d_bars_h:"Horizontal bars",style_origami:"Origami light",style_origami_dark:"Origami dark",furn_hob:"Induction hob",furn_wood_stove:"Wood stove",heat_pm25:"PM2.5",furn_sofa_kivik:"KIVIK corner sofa with chaise longue",furn_besta:"BEST\xC5 TV storage",furn_oven_column:"Oven and microwave column",m3d_var_sofa_kivik_std:"5 seats with chaise longue",m3d_var_sofa_kivik_no_chaise:"Corner without chaise longue",m3d_var_besta_std:"Tall unit right",m3d_var_besta_tall_left:"Tall unit left",m3d_var_besta_low:"Low units only",m3d_var_oven_column_std:"Oven + microwave",m3d_var_oven_column_micro:"Microwave only",m3d_var_oven_column_under:"Oven under the worktop",m3d_var_wood_stove_std:"Standing stove",m3d_var_wood_stove_aduro15:"Aduro hanging (15 series)",m3d_var_radiator_std:"Standard",m3d_var_radiator_san_marco:"De'Longhi San Marco",m3d_var_radiator_panel:"Flat panel",m3d_var_ac_unit_std:"Standard",m3d_var_ac_unit_airton:"Airton",furn_model3d:"Own 3D model (GLB)",m3d_model_url:"Address of the GLB file",m3d_model_size:"The model's real size",m3d_model_failed:"Model not loaded",m3d_model_hint:"SketchUp: File \u203A Export \u203A 3D Model \u203A glTF Binary (.glb), then upload it here. The model's front is its front in SketchUp; otherwise turn it.",m3d_model_upload:"Upload a GLB file \u2026",m3d_model_pick:"Already uploaded",m3d_pane_width:"Pane width (cm)",m3d_panes:"Panes",m3d_open_as:"Show open as",m3d_open_turn:"Turned (open)",m3d_open_tilt:"Tilted (tilt-and-turn, contact only)",m3d_prayers_none:"No prayer time sensors found",m3d_prayer_in:"in",m3d_prayer_iqama:"Iqama",m3d_prayer_fajr:"Fajr",m3d_prayer_dhuhr:"Dhuhr",m3d_prayer_asr:"Asr",m3d_prayer_maghrib:"Maghrib",m3d_prayer_isha:"Isha",m3d_prayers:"Prayer times",m3d_prayers_off:"Off",m3d_prayers_next:"Next one",m3d_prayers_all:"All five",m3d_look_blend:"Blend the picture",m3d_look_back:"Back to the view",m3d_cameras:"Cameras",m3d_weather:"Weather outside",m3d_weather_entity:"Weather entity",m3d_trail:"Motion trail",m3d_wall:"Camera wall",m3d_det_person:"Person",m3d_det_vehicle:"Vehicle",m3d_det_animal:"Animal",m3d_det_motion:"Motion",m3d_det_sound:"Sound",m3d_det_ring:"Doorbell",m3d_director:"Director",m3d_director_ring:"Doorbell: show its camera",m3d_director_person:"Person seen: show the camera",m3d_director_back:"Back after (s)",m3d_director_here:"On this device",m3d_battery_warn:"Battery amber at (%)",m3d_battery_low:"Battery red at (%)",m3d_cam_battery:"Battery sensor",m3d_cam_detectors:"Detection sensors (empty = automatic)",m3d_cam_doorbell:"Doorbell",m3d_auto:"automatic",m3d_none:"none",m3d_cameras_section:"Maison 3D: cameras",m3d_tt_title:"Time travel",m3d_tt_range_6h:"6 hours",m3d_tt_range_24h:"24 hours",m3d_tt_range_7d:"7 days",m3d_tt_loading:"Loading the history \u2026",m3d_tt_error:"History unavailable:",m3d_tt_prev:"Previous event",m3d_tt_next:"Next event",m3d_tt_speed:"Speed",m3d_tt_readonly:"view only",m3d_tt_now:"Now",m3d_shell_from:"From a floor's outline (outer walls, no inner walls or rooms):",m3d_shell_below:"below",m3d_shell_above:"on top",m3d_shell_below_hint:"New floor under the house (basement) with this outline",m3d_shell_above_hint:"New floor on top of the house with this outline",m3d_basement:"Basement",m3d_shell_none:"This floor's outer walls do not form a closed outline.",m3d_outer_walls:"Outer walls facing the camera",m3d_outer_walls_glass:"see-through (default)",m3d_outer_walls_house:"solid in the house view, see-through on a floor",m3d_outer_walls_solid:"always solid",m3d_model_colour:"Colours",m3d_model_colour_own:"the model's own",m3d_model_colour_fabric:"Look: fabric (like the sofas)",m3d_model_colour_wood:"Look: wood",m3d_model_colour_white:"Look: carcass / white (like the cabinets)",m3d_model_colour_metal:"Look: metal",m3d_model_colour_dark:"Look: dark",m3d_laid:"Laid floor (tiles, parquet)",m3d_laid_kind:"Floor",m3d_laid_none:"none (the material above only)",m3d_laid_own:"own",m3d_laid_tile60:"Tiles 60 \xD7 60",m3d_laid_tile30x60:"Tiles 30 \xD7 60, half offset",m3d_laid_tile120x60:"Large 120 \xD7 60, third offset",m3d_laid_tile_diag:"Tiles 45 \xD7 45, diagonal",m3d_laid_terracotta:"Terracotta 20 \xD7 20",m3d_laid_oak_planks:"Oak planks, staggered",m3d_laid_oak_herringbone:"Oak herringbone",m3d_laid_oak_chevron:"Oak chevron",m3d_laid_pattern:"Pattern",m3d_pattern_straight:"straight (grid)",m3d_pattern_offset:"half offset",m3d_pattern_offset_third:"third offset",m3d_pattern_diagonal:"diagonal",m3d_pattern_herringbone:"herringbone",m3d_pattern_chevron:"chevron",m3d_laid_w:"Width (cm)",m3d_laid_l:"Length (cm)",m3d_laid_joint:"Joint (mm)",m3d_laid_joint_color:"Joint colour",m3d_laid_color:"Colour",m3d_laid_angle:"Turn (\xB0)",m3d_laid_vary:"Difference piece to piece",m3d_laid_upload:"Upload a picture of one tile / plank \u2026",m3d_laid_image:"Picture",m3d_laid_no_image:"none (the colour only)",m3d_laid_hint:"The picture shows ONE tile or plank; it is put on every piece, joints between. Shown in the homely styles.",style_pocket:"Pocket door (slides into the wall)",m3d_lamp_section:"Maison 3D: lamp",m3d_lamp_kind:"Kind of lamp",m3d_lamp_model_hint:"Own model (GLB, e.g. from SketchUp): it replaces the lamp and glows with the light \u2013 the parts whose material is named like light, glass, shade, bulb (else the brightest).",m3d_door_model:"Own door leaf (GLB)",m3d_model_none:"none (drawn)",m3d_flat_on:"2D view (plan from above)",m3d_flat_off:"Back to the 3D view",m3d_stair_section:"Maison 3D: stair made to measure",m3d_stair_shape:"Shape",m3d_stair_plain:"plain stair",m3d_stair_shape_straight:"straight",m3d_stair_shape_l:"L with a landing",m3d_stair_shape_winder:"quarter turn (winders)",m3d_stair_shape_u:"U with a landing",m3d_stair_shape_spiral:"spiral",m3d_stair_steps:"Steps",m3d_stair_open:"open treads (no risers)",m3d_stair_stringer:"Structure",m3d_stair_stringer_closed:"stringers",m3d_stair_stringer_central:"central beam",m3d_stair_stringer_wall:"in the wall (floating)",m3d_stair_rail:"Railing",m3d_stair_rail_none:"none",m3d_stair_rail_left:"left",m3d_stair_rail_right:"right",m3d_stair_rail_both:"both sides",m3d_stair_rail_style:"Railing kind",m3d_stair_rail_style_bars:"bars",m3d_stair_rail_style_glass:"glass",m3d_stair_rail_style_cable:"cables",m3d_stair_tread:"Treads",m3d_stair_structure:"Structure",m3d_stair_rail_color:"Railing",m3d_stair_model:"Own stair model (GLB)",m3d_stair_hint:"Size = footprint; the stair rises from the front to the back, mirroring turns it. The ceiling opening follows the footprint.",m3d_tour:"Tour",m3d_tour_hint:"After a few minutes without a touch the screen shows one room after another (screensaver); a touch ends it.",m3d_snapshot:"Save a high-definition picture",heat_power:"Power use (W)",heat_short_power:"Watts",heat_short_pm25:"PM2.5",card_control_power:"Power use",card_control_pm25:"Fine particles",m3d_walls_section:"Walls: skirting boards and tiles",m3d_plinth_h:"Skirting board (cm)",m3d_plinth_color:"Board colour",m3d_wall_tiles:"Wall tiles",m3d_wtile_metro:"Metro 7.5 \xD7 15",m3d_wtile_zellige:"Zellige 10 \xD7 10",m3d_wtile_square20:"20 \xD7 20",m3d_wtile_large30x60:"30 \xD7 60 offset",m3d_wtile_chevron_tile:"Chevron tiles",m3d_tile_from:"From height (cm)",m3d_tile_h:"Up to (cm)",m3d_tile_edges:"On the walls:",m3d_wall_n:"Wall {n}",m3d_curtains:"Curtains",m3d_curtain_kind:"Curtains",m3d_curtain_pair:"a pair (to the middle)",m3d_curtain_one:"one (to the side)",m3d_curtain_length:"Length",m3d_curtain_floor:"to the floor",m3d_curtain_sill:"to the sill",m3d_curtain_entity:"Drive (cover, switch; empty = open)",m3d_car_open:"{n} open",m3d_car_closed:"all shut",m3d_car_actions:"Car screen buttons",m3d_car_hint:"Car screen: open the panel at \u2026/maison3d?car=1 (2D plan, big buttons, light on graphics).",m3d_print:"Dimensioned plan (PDF)",m3d_print_title:"Floor plan",m3d_print_hint:"One page per floor with dimensions; choose \u201CSave as PDF\u201D in the print dialog.",m3d_part_motion:"Moving part",m3d_part_none:"none",m3d_part_left:"door, hinge left",m3d_part_right:"door, hinge right",m3d_part_down:"flap down (oven)",m3d_part_up:"flap up",m3d_part_drawer:"drawer",m3d_part_entity:"Opens with",m3d_part_hint:"In the model (SketchUp), name the part's group or material \u201Cdoor\u201D, \u201Cdrawer\u201D, \u201Clid\u201D (or porte, tiroir).",m3d_lamp_watts:"Power (W, bulb equivalent)",m3d_lamp_white:"Light colour",m3d_white_auto:"from the light (colour/temperature)",m3d_white_amber:"amber 2200 K",m3d_white_warm:"warm white 2700 K",m3d_white_neutral:"neutral white 4000 K",m3d_white_cool:"cool white 6000 K",m3d_lit:"Lit parts of the model",m3d_lit_auto:"automatic (glass, shade, bulb \u2026)",m3d_lit_top:"top",m3d_lit_bottom:"bottom",m3d_lit_ends:"top and bottom",m3d_lit_all:"all of it",m3d_make_lamp:"It is a lamp (link it to a light)",m3d_lib_own_lamp:"My own lamp (GLB) \u2026",m3d_car_running:"{n} running",m3d_map:"House map",m3d_map_empty:"No rooms drawn yet.",m3d_shell_empty:"Draw a floor's outer walls first (rooms or single walls), then you can start from its outline.",tool_roomwall:"Room in walls",hint_roomwall:"Tap inside a space closed by walls: the room is made at the walls' inner faces",m3d_roomwall_none:"No space closed by walls here \u2013 close the walls, then tap again.",m3d_roomwall_all:"All closed spaces ({n})",m3d_zone_on:"Laid inside the walls: the room makes no walls, moving a wall leaves it as it is.",m3d_zone_refit:"Fit to the walls",m3d_zone_refit_hint:"Fit the room to the inner faces of the walls around it again (after a wall moved)",m3d_zone_off:"Own walls",m3d_zone_off_hint:"The room draws its own walls again (former method)",m3d_zone_set:"Lay inside the walls",m3d_zone_set_hint:"The room takes the shape of the space between the walls and makes no walls of its own",m3d_walls_first:"Walls first",m3d_walls_first_hint:"Every wall of this floor becomes a wall of its own and the rooms are laid inside: changing a room no longer moves walls",m3d_walls_first_confirm:"Turn every wall of this floor into walls of their own? Doors and windows stay where they are. (Undo with \u21B6)",m3d_model_flip:"Turn the model round (hinges on the other side)",m3d_model_flip_hint:"Hinges belong on the side the door opens to: if the model was drawn the other way round, turn it here"},Ll=["fr","es","nl","it","hu","da","sv","nb","nn","fi","cs","pl","ro","sl","sk","zh","zh-hant","pt","tr"],no=new Map,Cr=new Map;function qo(o){let e=(o??navigator.language).toLowerCase(),t=e.startsWith("no")?"nb":/^zh[-_](hant|tw|hk|mo)/.test(e)?"zh-hant":e.slice(0,2);return Ll.includes(t)?t:null}function Ut(o){let e=qo(o);return!e||no.has(e)}function oo(o){let e=qo(o);if(!e||no.has(e))return Promise.resolve();let t=Cr.get(e);if(!t){let n=new URL(`./lang/${e}.json?v=b74c3ddb4164`,import.meta.url).href;t=fetch(n).then(i=>i.ok?i.json():{}).then(i=>{no.set(e,i&&typeof i=="object"?i:{})}).catch(()=>{no.set(e,{})}).finally(()=>Cr.delete(e)),Cr.set(e,t)}return t}var $f=globalThis,bn=$f.__fp3dMoreTexts??={de:{},en:{}};function Sf(o,e){Object.assign(bn.de,o),Object.assign(bn.en,e)}function P(o,e,t={}){let n=o?.language??navigator.language,i=n.startsWith("de")?null:qo(n),r=xf,s=kf,a=i?no.get(i):void 0,d=(n.startsWith("de")?r[e]??bn.de[e]:a?a[e]:s[e]??bn.en[e])??s[e]??bn.en[e]??r[e]??bn.de[e]??e;for(let[c,u]of Object.entries(t))d=d.replace(`{${c}}`,String(u));return d}function ne(o,e,t=2){return e.toLocaleString(o?.language??void 0,{maximumFractionDigits:t})}var Bl={"6h":216e5,"24h":864e5,"7d":6048e5},Mf=5*6e4,Ol=400,Tf=/^[a-z_]+\.[a-z0-9_]+$/;function Vl(o,e){let t=new Set,n=i=>{typeof i=="string"?Tf.test(i)&&e.states[i]&&t.add(i):Array.isArray(i)?i.forEach(n):i&&typeof i=="object"&&Object.values(i).forEach(n)};return n(o),e.states["sun.sun"]&&t.add("sun.sun"),[...t].sort()}function Wl(o){return o.startsWith("sensor.")}function If(o,e){let t=[],n;for(let i of o??[]){let r=Math.round((i.lc??i.lu)*1e3),s={t:r,state:i.s,...i.a?{attributes:i.a}:{}};if(!(n&&n.state===s.state&&!s.attributes)){if(e&&n&&r-n.t<Mf&&t.length>1){t[t.length-1]=s,n=s;continue}t.push(s),n=s}}return t}async function Kl(o,e,t,n){let i=new Map,r=async(s,a)=>{if(!s.length)return;let l=await o.callWS({type:"history/history_during_period",start_time:new Date(t).toISOString(),end_time:new Date(n).toISOString(),entity_ids:s,include_start_time_state:!0,significant_changes_only:a,minimal_response:a,no_attributes:a});for(let d of s)i.set(d,If(l?.[d],a))};return await Promise.all([r(e.filter(s=>!Wl(s)),!1),r(e.filter(Wl),!0)]),i}function Pf(o,e){if(!o?.length)return null;let t=0,n=o.length-1;if(e<o[0].t)return o[0];for(;t<n;){let i=t+n+1>>1;o[i].t<=e?t=i:n=i-1}return o[t]}var Ef=async()=>{},Nl=new WeakMap;function Gl(o,e,t){let n={...o.states};for(let[i,r]of e){let s=Pf(r,t),a=o.states[i];if(!s||!a)continue;let l=Nl.get(s);if(l&&l.live===a){n[i]=l.entity;continue}let d=new Date(s.t).toISOString(),c={...a,state:s.state,attributes:s.attributes??a.attributes,last_changed:d,last_updated:d};Nl.set(s,{live:a,entity:c}),n[i]=c}return{...o,states:n,callService:Ef}}function zf(o,e,t,n){let i=o.split(".")[0];if(i==="binary_sensor"){if(t!=="on"||e==="on")return null;let r=String(n?.device_class??"");return/door|window|opening|garage/.test(r)||/door|window|fenetre|porte|tur|fenster|contact/.test(o)?"open":/smoke|gas|moisture|safety|problem|tamper/.test(r)?"alarm":/motion|occupancy|presence|person|moving/.test(r)||/motion|person|presence|mouvement/.test(o)?"motion":null}return i==="cover"?t==="open"&&e!=="open"?"open":null:i==="lock"?t==="unlocked"&&e!=="unlocked"?"open":null:i==="light"?t==="on"&&e!=="on"?"light":null:i==="alarm_control_panel"&&t==="triggered"?"alarm":null}function Ul(o,e,t){let n=[];for(let[l,d]of o)for(let c=0;c<d.length;c++){let u=d[c];if(u.t<e||u.t>t)continue;let h=zf(l,d[c-1]?.state,u.state,u.attributes);h&&n.push({t:u.t,kind:h,entity:l})}if(n.sort((l,d)=>l.t-d.t),n.length<=Ol)return n;let i=n.filter(l=>l.kind==="alarm"),r=n.filter(l=>l.kind!=="alarm"),s=r.length/Math.max(1,Ol-i.length),a=r.filter((l,d)=>Math.floor(d/s)!==Math.floor((d-1)/s));return[...i,...a].sort((l,d)=>l.t-d.t)}function jl(o,e,t){if(t>0)return o.find(n=>n.t>e+500)??null;for(let n=o.length-1;n>=0;n--)if(o[n].t<e-500)return o[n];return null}var Af=[60,360,1800,7200],ql=200,Rf={open:"#cc5446",motion:"#e0a030",light:"#ffd75e",alarm:"#ff3b3b"},Or=class extends ie{static properties={live:{attribute:!1},building:{attribute:!1},_range:{state:!0},_t:{state:!0},_playing:{state:!0},_speed:{state:!0},_loading:{state:!0},_error:{state:!0}};hist=new Map;marks=[];start=0;end=0;timer;loadId=0;constructor(){super(),this.live=null,this.building=null,this._range="24h",this._t=Date.now(),this._playing=!1,this._speed=360,this._loading=!1,this._error=null}connectedCallback(){super.connectedCallback(),this.load()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.timer=void 0}t(e,t){return P(this.live??void 0,e,t)}async load(){let e=this.live,t=this.building;if(!e||!t)return;let n=++this.loadId;this._loading=!0,this._error=null,this.pause(),this.end=Date.now(),this.start=this.end-Bl[this._range];try{let i=await Kl(e,Vl(t,e),this.start,this.end);if(n!==this.loadId)return;this.hist=i,this.marks=Ul(i,this.start,this.end),this._loading=!1,this.seek(this.start),this.play()}catch(i){if(n!==this.loadId)return;this._loading=!1,this._error=String(i?.message??i)}}seek(e){this._t=Math.min(this.end,Math.max(this.start,e)),this.live&&this.dispatchEvent(new CustomEvent("m3d-tt-hass",{detail:Gl(this.live,this.hist,this._t),bubbles:!0,composed:!0}))}play(){this._t>=this.end-1e3&&this.seek(this.start),this._playing=!0,clearInterval(this.timer),this.timer=setInterval(()=>{let e=this._t+this._speed*ql;this.seek(e),e>=this.end&&this.pause()},ql)}pause(){this._playing=!1,clearInterval(this.timer),this.timer=void 0}close(){this.pause(),this.dispatchEvent(new CustomEvent("m3d-tt-close",{bubbles:!0,composed:!0}))}jump(e){let t=jl(this.marks,this._t,e);t&&(this.pause(),this.seek(t.t-2e3))}label(e){let t=this.live?.language??"fr",n=this.live?.config?.time_zone,i={weekday:"short",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",...n?{timeZone:n}:{}};try{return new Date(e).toLocaleString(t,i)}catch{return new Date(e).toLocaleString()}}render(){let e=Math.max(1,this.end-this.start),t=n=>`${((n-this.start)/e*100).toFixed(3)}%`;return p`<div class="bar">
      <b class="title">⏪ ${this.t("m3d_tt_title")}</b>
      <select
        .value=${this._range}
        @change=${n=>{this._range=n.target.value,this.load()}}
      >
        ${["6h","24h","7d"].map(n=>p`<option value=${n} ?selected=${n===this._range}>${this.t(`m3d_tt_range_${n}`)}</option>`)}
      </select>
      ${this._loading?p`<span class="note">${this.t("m3d_tt_loading")}</span>`:this._error?p`<span class="note err"
                >${this.t("m3d_tt_error")} ${this._error}</span
              >`:p`<button
                  title=${this.t("m3d_tt_prev")}
                  @click=${()=>this.jump(-1)}
                >
                  ⏮
                </button>
                <button
                  class="play"
                  @click=${()=>this._playing?this.pause():this.play()}
                >
                  ${this._playing?"\u23F8":"\u25B6"}
                </button>
                <button
                  title=${this.t("m3d_tt_next")}
                  @click=${()=>this.jump(1)}
                >
                  ⏭
                </button>
                <select
                  title=${this.t("m3d_tt_speed")}
                  @change=${n=>this._speed=Number(n.target.value)}
                >
                  ${Af.map(n=>p`<option value=${n} ?selected=${n===this._speed}>×${n}</option>`)}
                </select>
                <div class="track">
                  <div class="marks">
                    ${this.marks.map(n=>p`<i style="left:${t(n.t)};background:${Rf[n.kind]}" title=${`${this.label(n.t)} \xB7 ${n.entity}`}></i>`)}
                  </div>
                  <input
                    type="range"
                    min=${this.start}
                    max=${this.end}
                    step="1000"
                    .value=${String(this._t)}
                    @input=${n=>{this.pause(),this.seek(Number(n.target.value))}}
                  />
                </div>
                <span class="when">${this.label(this._t)}</span>`}
      <span class="ro">${this.t("m3d_tt_readonly")}</span>
      <button class="now" @click=${()=>this.close()}>
        ${this.t("m3d_tt_now")}
      </button>
    </div>`}static styles=se`
    :host {
      display: block;
      pointer-events: auto;
    }
    .bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 16px;
      background: rgba(8, 14, 24, 0.92);
      border: 1px solid rgba(255, 196, 80, 0.55);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
      color: #fff;
      font:
        14px/1.2 system-ui,
        sans-serif;
    }
    .title {
      white-space: nowrap;
      color: #ffc450;
    }
    button,
    select {
      border: 0;
      border-radius: 10px;
      padding: 6px 10px;
      background: rgba(255, 255, 255, 0.12);
      color: #fff;
      font: inherit;
      cursor: pointer;
    }
    select option {
      color: #000;
    }
    .play {
      min-width: 40px;
      background: #ffc450;
      color: #1a1200;
    }
    .now {
      background: #36d6ff;
      color: #00222c;
      font-weight: 600;
    }
    .track {
      position: relative;
      flex: 1 1 220px;
      min-width: 160px;
      height: 28px;
    }
    .marks {
      position: absolute;
      left: 8px;
      right: 8px;
      top: 0;
      bottom: 0;
      pointer-events: none;
    }
    .marks i {
      position: absolute;
      top: 3px;
      width: 2px;
      height: 7px;
      border-radius: 1px;
      opacity: 0.9;
    }
    input[type="range"] {
      position: absolute;
      inset: 8px 0 0 0;
      width: 100%;
      accent-color: #ffc450;
    }
    .when {
      min-width: 130px;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }
    .note {
      opacity: 0.8;
    }
    .err {
      color: #ff8a80;
    }
    .ro {
      font-size: 11px;
      opacity: 0.6;
    }
  `};customElements.get("m3d-timebar")||customElements.define("m3d-timebar",Or);function Zl(o,e){return e==="metric"||e==="imperial"?e:o?.config?.unit_system?.length==="mi"?"imperial":"metric"}function Ff(o,e){return String(Number(o.toFixed(e)))}function Yl(o,e=2){let t=o<0?"-":"",n=Math.round(Math.abs(o)/.0254*(e>=2?10:1))/(e>=2?10:1),i=Math.floor(n/12+1e-9),r=n-i*12,s=Ff(r,e>=2?1:0);return i?r<.05?`${t}${i}'`:`${t}${i}' ${s}"`:`${t}${s}"`}function Ql(o,e){let t=o.trim().toLowerCase().replace(/,/g,".").replace(/[′’]/g,"'").replace(/[″”“]/g,'"').replace(/''/g,'"');if(!t)return null;let n=/(-?\d+(?:\.\d+)?|-?\.\d+)\s*(feet|foot|ft|'|inches|inch|in|"|mm|cm|m)?/g,i=0,r=!1,s=!1,a=t;for(let l of t.matchAll(n)){let d=Number(l[1]);if(!Number.isFinite(d))return null;let c=l[2];r=!0,a=a.replace(l[0],""),c==="feet"||c==="foot"||c==="ft"||c==="'"?(i+=d*.3048,s=!0):c==="inches"||c==="inch"||c==="in"||c==='"'?i+=d*.0254:c==="mm"?i+=d/1e3:c==="cm"?i+=d/100:c==="m"?i+=d:i+=e==="imperial"?d*(s?.0254:.3048):d}return!r||/[^\s+]/.test(a)?null:i}function vn(o){let e=o?.locale?.time_format;if(e==="12")return{hourCycle:"h12"};if(e==="24")return{hourCycle:"h23"};if(e==="system")try{let t=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return t?{hourCycle:t==="h11"||t==="h12"?"h12":"h23"}:{}}catch{return{}}return{}}var fe="main",Wr=o=>o&&o!==fe?{plan:o}:{};async function Zo(o,e){return o.callWS({type:"maison3d/building/get",...Wr(e)})}async function io(o,e,t,n){let i=r=>o.callWS({type:"maison3d/building/save",building:e,...Wr(t),...r&&n!==void 0&&n>=0?{base_revision:n}:{}});try{return(await i(!0)).revision}catch(r){if(n===void 0||!/extra keys not allowed.*base_revision/i.test(String(r?.message??r)))throw r;return(await i(!1)).revision}}function Xl(o){return!!o&&typeof o=="object"&&o.code==="stale_plan"}function Jl(o,e,t){return o.connection.subscribeMessage(n=>e(n.revision),{type:"maison3d/building/subscribe",...Wr(t)})}function ed(o,e){return o.connection.subscribeMessage(t=>e(t.plan??fe,t.revision),{type:"maison3d/building/subscribe",plan:"*"})}async function td(o){try{return await o.callWS({type:"maison3d/plans/list"})}catch{return{plans:[],trash:[],locate_plan:fe}}}function nd(o,e){return o.connection.subscribeMessage(e,{type:"maison3d/plans/subscribe"})}function Nr(o,e,t,n,i,r){return o.connection.subscribeMessage(s=>{"announce"in s?t?.(s.announce):"reload"in s?n?.(s.reload):"style"in s?i?.(s.style):typeof s.text=="string"&&e(s)},{type:"maison3d/voice/subscribe",...t?{announce:!0}:{},...n?{reload:!0}:{},...i?{style:!0}:{},...r?{view:r}:{}})}async function od(o,e,t,n){return(await o.callWS({type:"maison3d/voice/answer",ask_id:e,text:t,answered:n})).taken}async function id(o,e){return(await o.callWS({type:"maison3d/image/get",image_id:e})).data}async function rd(o){return(await o.callWS({type:"maison3d/packs/list"})).packs}var Hf="maison3d.seenOffers";function sd(o){let e=[];try{e=JSON.parse(localStorage.getItem(Hf)??"[]")}catch{}return o.filter(t=>!e.includes(t.id))}var Df="maison3d.seenUpdates";function ad(o){let e=[];try{e=JSON.parse(localStorage.getItem(Df)??"[]")}catch{}return o.filter(t=>!e.includes(`${t.id}@${t.release}`))}function ld(o){return o.callWS({type:"maison3d/license/get"})}var Cf="4.2.0-m36",Lf="maison3d-diagnostics";var Of="alarm_control_panel|automation|binary_sensor|button|calendar|camera|climate|counter|cover|date|datetime|device_tracker|event|fan|group|humidifier|image|input_boolean|input_button|input_datetime|input_number|input_select|input_text|lawn_mower|light|lock|media_player|notify|number|person|remote|scene|script|select|sensor|siren|sun|switch|text|time|timer|todo|update|vacuum|valve|water_heater|weather|zone",Wf=[[/\b(?:https?|wss?|file|blob|data|ftp):[^\s'"<>)\]]*/gi,"<url>"],[/\beyJ[\w-]+\.[\w-]+\.[\w-]+/g,"<token>"],[/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,"<email>"],[/\b\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?\b/g,"<ip>"],[/\b[0-9a-f]{1,4}(?::[0-9a-f]{0,4}){2,7}\b/gi,"<ip>"],[new RegExp(`\\b(?:${Of})\\.[a-z0-9_]+\\b`,"g"),"<entity>"],[/\b[a-z][a-z0-9_]*\.[a-z0-9]*_[a-z0-9_]*\b/g,"<entity>"],[/\b[0-9a-f]{16,}\b/gi,"<id>"]];function Nf(o){let e=String(o??"");for(let[t,n]of Wf)e=e.replace(t,n);return e.replace(/\s+/g," ").trim().slice(0,200)}var Bf=/(maison3d[\w-]*\.js)(?:\?[^:\s)]*)?:(\d+):(\d+)/;function md(o,e,t,n){let i=Bf.exec(o??"");if(i)return`${i[1]}:${i[2]}:${i[3]}`;let r=/(maison3d[\w-]*\.js)(?:\?|$)/.exec(e??"");return r?`${r[1]}:${t??0}:${n??0}`:null}function Kr(o,e,t){return/iPad|Tablet|Silk|\bKF[A-Z]{2,4}\b/.test(o)||/Macintosh/.test(o)&&t>1?"tablet":/iPhone|iPod|Windows Phone/.test(o)?"phone":/Android/.test(o)?/Mobile/.test(o)&&e<600?"phone":"tablet":t>0&&e>0&&e<500?"phone":"desktop"}function Vf(o){let e=[[/Edg(?:e|A|iOS)?\/(\d+)/,"Edge"],[/OPR\/(\d+)/,"Opera"],[/SamsungBrowser\/(\d+)/,"Samsung"],[/Silk\/(\d+)/,"Silk"],[/(?:Firefox|FxiOS)\/(\d+)/,"Firefox"],[/CriOS\/(\d+)/,"Chrome"],[/; wv\).*Chrome\/(\d+)/,"WebView"],[/Chrome\/(\d+)/,"Chrome"],[/Version\/(\d+)[\d.]* (?:Mobile\/\w+ )?Safari/,"Safari"]];for(let[t,n]of e){let i=t.exec(o);if(i)return`${n} ${i[1]}`}return/AppleWebKit/.test(o)&&/iPhone|iPad|Macintosh/.test(o)?"WebKit":"other"}function Kf(o,e=0){let t;return(t=/Android (\d+)/.exec(o))?`Android ${t[1]}`:(t=/iPad.*? OS (\d+)/.exec(o))?`iPadOS ${t[1]}`:(t=/(?:iPhone|iPod).*? OS (\d+)/.exec(o))?`iOS ${t[1]}`:/Macintosh/.test(o)?e>1?"iPadOS":"macOS":(t=/Windows NT (\d+)/.exec(o))?`Windows ${t[1]}`:/CrOS/.test(o)?"ChromeOS":/Linux/.test(o)?"Linux":"other"}function Gf(o){let e=o??"";return e.trim()?/SwiftShader|llvmpipe|Software|Mali-[4T]|Mali-G(?:31|51|52|57)\b|Adreno[^\d]*[2-5]\d\d\b|PowerVR|Vivante|VideoCore|\bGC\d{3,4}\b|Intel.*\bHD Graphics(?:[2-5]\d{3})?\b/i.test(e)?"low":/RTX|GTX|GeForce|Quadro|Radeon (?:RX|Pro)|Apple (?:M\d|GPU)|Adreno[^\d]*[67]\d\d\b|Mali-G7\d|Iris Xe|Intel.*Arc/i.test(e)?"high":"mid":null}var pd,dd=!1,yt=!1,Br,wt={},Yo=0,wn=0,fd=null,gd=null,_d=null,rt=[],Vr=new Set;function Gr(){return yt}function bd(o){return Vr.add(o),()=>Vr.delete(o)}function vd(o){pd=o,!dd&&(dd=!0,window.addEventListener(Lf,e=>{let t=!!e.detail?.enabled;xd(t)}),Ur())}function jt(o){yt&&(wt[o]=(wt[o]??0)+1)}function wd(o){if(!yt)return;o.fps>0&&(Yo+=o.fps,wn++),fd=o.low;let e=window.devicePixelRatio||1;gd=Math.round(o.pixelRatio/e*100)/100,o.gpu!==void 0&&(_d=Gf(o.gpu))}function yd(o,e){if(!e)return;let t=Nf(o);if(!t)return;let n=rt.find(i=>i.msg===t&&i.where===e);n?n.count++:rt.length<20&&rt.push({msg:t,where:e,count:1,version:Cf})}function cd(o){let e=o.error,t=e?`${e.name}: ${e.message}`:o.message;yd(t,md(e?.stack,o.filename,o.lineno,o.colno))}function ud(o){let e=o.reason;e instanceof Error&&yd(`${e.name}: ${e.message}`,md(e.stack))}function hd(){Ur()}function xd(o){if(o!==yt){yt=o,o?(window.addEventListener("error",cd),window.addEventListener("unhandledrejection",ud),window.addEventListener("pagehide",hd),Br=setInterval(()=>{Ur()},6e5)):(window.removeEventListener("error",cd),window.removeEventListener("unhandledrejection",ud),window.removeEventListener("pagehide",hd),clearInterval(Br),Br=void 0,wt={},Yo=wn=0,rt=[]);for(let e of Vr)e(o)}}function Uf(){let o=navigator.userAgent,e=navigator.maxTouchPoints||0,t=Math.min(screen.width||0,screen.height||0);return{device:Kr(o,t,e),browser:Vf(o),os:Kf(o,e),low_end:fd,render_scale:gd,fps:wn?Math.round(Yo/wn*10)/10:null,fps_n:wn,gpu_tier:_d,views:{...wt}}}async function Ur(){let o=pd;if(!o)return;let e={type:"maison3d/diagnostics/client"};yt&&(e.client=Uf(),e.errors=rt);let t=wt,n=rt;yt&&(wt={},Yo=wn=0,rt=[]);try{let i=await o.callWS(e);xd(!!i?.enabled)}catch{if(yt){for(let[i,r]of Object.entries(t))wt[i]=(wt[i]??0)+r;rt=[...n,...rt].slice(0,20)}}}function jf(o){return o.shape==="cyl"&&(o.axis??"y")==="y"&&(o.y>.9||!!o.glow)&&o.h<.02}function Zr(o){let e=we(o);return!!e&&/(hob|cooker|stove|herd)/.test(o)&&e.parts.filter(jf).length>=2}function Yr(o){let e=o?.parts.find(t=>t.spin==="y"||t.spin==="z");return e?e.spin:null}function kd(o=new Date){let e=o.getFullYear(),t=o.getMonth();if(t===0&&o.getDate()<=6)return 4;if(t<10)return 0;let n=new Date(e,t,o.getDate()).getTime(),i=new Date(e,11,24),r=new Date(e,11,24-i.getDay()).getTime(),s=168*3600*1e3,a=0;for(let l=1;l<=4;l++)n>=r-(4-l)*s-3600*1e3&&(a=l);return a}var $d=[],qr=new Map,Sd=0,Qo=new Map,Md=new Map;function Xo(o,e){Qo.get(o)!==(e||void 0)&&(Qo.delete(o),e&&Qo.set(o,e),Md=new Map([...Qo.values()].flatMap(t=>Object.entries(t).map(([n,i])=>[Td("plan",n),i]))))}function Qr(o){$d=o,qr=new Map(o.flatMap(e=>e.items.map(t=>[Td(e.id,t.id),t]))),Sd++}function xt(){return $d}function yn(){return Sd}function Td(o,e){return`pack:${o}:${e}`}function kt(o){return o.startsWith("pack:")}function Jo(o){return kt(o)?o.endsWith(":curtain_motor")?"curtain":o.endsWith(":screen_roll")?"screen":null:null}function qt(o){return o==="robot_vacuum"||kt(o)&&o.endsWith(":robot_vacuum")}function qf(o){return o.z>.05}function Id(o){let e=(o?.parts??[]).filter(t=>t.shape==="cyl"&&qf(t));return e.length?e.reduce((t,n)=>n.w*n.d>t.w*t.d?n:t).z:.227}function Pd(o){return kt(o)&&/:(heat_pump_indoor|gas_boiler|buffer_tank|water_heater)$/.test(o)}var Zf={"mastershort.living_basics":"mastershort.living","mastershort.kitchen_basics":"mastershort.kitchen","mastershort.bedroom_basics":"mastershort.bedroom","mastershort.bath_basics":"mastershort.bath"};function Ed(o){return we(o)?.parts.find(e=>e.screen)}function we(o){if(!kt(o))return;let e=qr.get(o)??Md.get(o);if(e)return e;let[,t,...n]=o.split(":"),i=Zf[t];return i?qr.get(`pack:${i}:${n.join(":")}`):void 0}function zd(o,e){let t=e.split("-")[0];return o.name[t]??o.name.en??Object.values(o.name)[0]??o.id}var Yf={architecture:"Architecture & Fit-out",balcony:"Balcony & Small Spaces",bath:"Bathroom",cabinet_kit:"Cabinets & Shelves \u2013 Kit",deco:"Decor & Plants",dining_hall:"Dining Room & Hallway",fun_halloween:"Fun Pack: Halloween",fun_winter:"Fun Pack: Winter & Christmas",fun_pets:"Fun Pack: Pets",bedroom:"Bedroom",cinema:"Home Cinema & Hi-Fi",exclusive:"Exclusive: Smart Fridge",fitness:"Fitness",garage:"Garage & Workshop",garden:"Garden & Terrace",kids:"Kids' Room",kitchen:"Kitchen",living:"Living Room",office:"Office & Gaming",pets:"Pets",smarthome:"Smart Home & Tech",stairs:"Stairs & Railings",utility:"Utility & Building Services",vehicles:"Vehicles",starter:"Starter Pack",pro_auto:"Pro: Car Pro",pro_timetravel:"Pro: Time travel",pro_pool:"Pro: Pool Pro",pro_camera:"Pro: Camera Cockpit",pro_energy:"Pro: Energy Pro",pro_screens:"Pro: Live Screens",pro_sound:"Pro: Sound & Cinema",pro_weather:"Pro: Weather Outside",pro_heat:"Pro: Heat Pro",pro_household:"Pro: Household Pro",frames:"Digital Picture Frames",homelab:"Homelab & Workshop",hobby:"Hobby & Music",workshop:"Workshop & Machines",announce:"Module: Announcements",voice_answers:"Module: The house answers",window_watch:"Module: Window watch",leave_check:"Module: Leave check",pro_stairs:"Furniture workshop: Stair kit",pro_kitchen:"Furniture workshop: Kitchen kit"};function Ad(o,e){if(e.split("-")[0]==="de")return o.name;let t=o.id.replace(/^mastershort\./,""),n=t.endsWith("_sample"),i=Yf[n?t.slice(0,-7):t];return i?n?`${i} \u2013 Sampler`:i:o.name.replace(/^Modul:/,"Module:").replace(/^Fun-Pack:/,"Fun Pack:")}var Qf=.005;function ge(o,e){let t=we(e.type);if(e.mount_y!=null)return e.mount_y;let n=Hd(e,o.height);if(n!==null)return n;if(e.type==="lamp_wall")return Rd;if(ei.has(e.type))return Math.max(0,o.height-ti(e.type,e.h));if(e.type==="led_strip"){let i=o.rooms.find(s=>s.points.length>=3&&V([e.x,e.z],s.points)),r=typeof i?.ceiling_height=="number"&&i.ceiling_height>0?i.ceiling_height:o.height;return Math.max(0,r-.04-Math.max(.02,e.h))}switch(t?.mount){case"surface":return jr(o,e)+ni(o,e.x,e.z,e.h);case"wall":return t.wall_y??1;case"ceiling":return Math.max(0,o.height-e.h-Qf);default:return t?jr(o,e):Fd(e)||jr(o,e)}}function jr(o,e){let t=o.rooms.filter(n=>n.points.length>=3);return!t.length||t.some(n=>V([e.x,e.z],n.points))?0:st(o,e.x,e.z)}var et={field:null,size:1,right:0,up:0},Ld=["navigate","more_info","service","fire_dom_event"];var Od=["rain","snow","clouds","lightning","sky"];var es={lawn:.012,terrace:.12,path:.02,driveway:.02,pool:-.25,bed:.15,wild:.03,hedge:1.2,fence:1,pergola:2.2,balcony:.02};function ts(o){return o==="hedge"||o==="fence"||o==="pergola"}function ns(o){return(o.outdoor??[]).filter(e=>e.area_id&&e.points.length>=3&&!ts(e.type)).map(e=>({id:e.id,name:(e.name??"").trim(),area_id:e.area_id??null,points:e.points,floor_material:"wood",outdoor:!0,panel:e.panel,hidden:e.hidden,no_state:e.no_state}))}function re(o){return[...o.rooms,...ns(o)]}function oi(o,e){let t=Math.abs($t(e.points)),n=re(o).filter(i=>i.id!==e.id&&i.points.length>=3&&(e.outdoor&&!i.outdoor?!0:Math.abs($t(i.points))<t-.01));return(i,r)=>V([i,r],e.points)&&!n.some(s=>V([i,r],s.points))}function Jf(o,e,t){let n=o.slope??0;if(!n||o.type==="pool")return 0;let i=o.slope_dir??"x",r=(d,c)=>i==="x"?d:i==="-x"?-d:i==="z"?c:-c,s=1/0,a=-1/0;for(let[d,c]of o.points){let u=r(d,c);s=Math.min(s,u),a=Math.max(a,u)}if(a-s<1e-6)return 0;let l=Math.min(1,Math.max(0,(r(e,t)-s)/(a-s)));return n*l}function eg(o,e,t,n){return ii(o,e)+es[e.type]-tg(o,e,t,n)}var os=-.2,Jr={set:!1,level:os};function Wd(o){let e=o?.settings.terrain??null;Jr={set:e?.level!=null,level:e?.level??os}}function Nd(o){return o.elevation>.3?0:Jr.set?Jr.level-o.elevation:os}function ii(o,e){return Nd(o)+(e.offset??0)}function tg(o,e,t,n){return e.type==="pool"?0:Jf(e,t,n)}function st(o,e,t){let n=(o.outdoor??[]).filter(r=>!ts(r.type)&&r.type!=="pool"&&V([e,t],r.points)),i=[...n].reverse().find(r=>r.cut)??n[0];return i?eg(o,i,e,t):Nd(o)}function Bd(o,e){return ii(o,e)+(e.above?Vd(e):Math.min(2,Math.max(-.3,e.rim??.06)))}function ng(o){return o.depth&&o.depth>=.3?Math.min(5,o.depth):o.above?Vd(o):1.5}function og(o,e){return e.above?!1:(o.outdoor??[]).some(t=>t!==e&&t.type!=="pool"&&!ts(t.type)&&!t.cut&&t.points.length>=3&&e.points.every(n=>V(n,t.points)))}function ro(o,e){return!e.above&&!og(o,e)?xn(o,e)-.05:Bd(o,e)-ng(e)}function xn(o,e){return Bd(o,e)-.15}function Vd(o){return o.height&&o.height>.3?o.height:1.2}var ig={meter:null,grid:null,grid_invert:!1,solar:null,battery:null,battery_invert:!1,battery_soc:null,consumption:null,tariff:null};var Kd={type:"none",pitch:35,overhang:.4},rg={wall_exterior:.24,wall_interior:.12,grid:.05,north:0,roof:{...Kd}};var Gd=["pool_pump","pool_filter","pool_heat_pump","pool_dosing","pool_valve"],Ud=.3,jd=["meter","inverter","home_battery","wallbox","grid_point"],qd=new Set(["lamp_ceiling","lamp_fan","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"]),Rd=1.75;function Zd(o){if(["lamp_pendant","lamp_fan","stairwell","parking"].includes(o.type)||is.has(o.type))return!1;let e=we(o.type);return!(e?.mount==="ceiling"&&e.light&&e.light!=="panel")}var ei=new Set(["lamp_downlight","lamp_spot","lamp_ceiling","lamp_panel"]);function ti(o,e){return o==="lamp_spot"?Math.max(.06,e)+.008:o==="lamp_ceiling"||o==="lamp_panel"?Math.max(.02,e)+.005:.02}var is=new Set(["stairs","stairs_u"]);function Zt(o){return qd.has(o)||!!we(o)?.light}var sg=new Set(["table","table_round","coffee_table","desk","nightstand","sideboard","dresser","kitchen","island","worktop","tv_board","dishwasher","washer","dryer"]);function Fd(o){switch(o.type){case"home_battery":return o.variant==="wall"?.5:0;case"kitchen_wall":return 1.45;case"tv_wall":return Math.max(0,1.3-o.h/2);case"neon_sign":return Math.max(0,1.6-o.h/2);case"radiator":return .12;case"ac_unit":return 2.05;case"awning":return 2.3;case"mailbox":return o.variant==="bank"?.75:o.variant==="pole"||o.variant==="pillar"||o.variant==="parcel"?0:1;case"wall_switch":return 1.05;case"wall_socket":return o.variant==="outdoor"?.5:.3;case"inverter":return 1.1;case"wallbox":return 1;case"meter":return .4;default:return 0}}var Cd=.04,ag=1.2;function ni(o,e,t,n=0){let i=0;for(let r of o.furniture)!(sg.has(r.type)||we(r.type)?.surface)||!V([e,t],Yt(r))||r.type==="worktop"&&n>0&&r.h-Cd>=ag&&n<=r.h-Cd-.02||(i=Math.max(i,r.h));return i}var Yd=new Set(["wall_switch","wall_socket"]),lg=4;function so(o){let e=(o.gangs??[]).slice(0,lg);return e.length?e:[{entity:null}]}function ri(o){return[...new Set(so(o).map(e=>e.entity).filter(e=>!!e&&e!=="none"))]}var Qd=new Set(["wifi_ap","water_heater"]);function Hd(o,e){return o.type==="wifi_ap"?o.variant==="wall"?2.1:Math.max(0,e-o.h):o.type==="water_heater"?o.variant==="wall"?1.1:0:null}var Xf=new Set([...qd,"model3d","radiator","ac_unit","awning","robot_vacuum","inverter","home_battery","wallbox","meter","pool_pump","pool_heat_pump","pool_dosing","tv_board","tv_wall","neon_sign","hob","wood_stove","oven_column","desk","fridge","fridge_smart","stove","kitchen_tall","dishwasher","washer","dryer","kitchen","island","sink"]),Dd={sofa:[2.2,.9,.82],sofa_l:[2.6,1.8,.82],sofa_u:[3,2.2,.82],armchair:[.85,.85,.8],table:[1.6,.9,.75],chair:[.46,.5,.9],bed:[1.6,2.05,.9],nightstand:[.45,.4,.5],wardrobe:[1.8,.6,2.1],shelf:[.9,.35,1.9],kitchen:[2.4,.62,.92],worktop:[1.2,.62,.91],inverter:[.5,.2,.65],home_battery:[.6,.25,1.1],wallbox:[.3,.15,.42],pool_pump:[.7,.32,.4],pool_filter:[.6,.6,1],pool_heat_pump:[1,.45,.75],pool_dosing:[.4,.2,.5],pool_valve:[.16,.1,.14],meter:[.55,.21,1.1],grid_point:[.4,.22,.6],fridge:[.6,.65,1.8],fridge_smart:[.91,.73,1.78],stairwell:[1,2.6,.02],stove:[.6,.62,.92],hob:[.8,.62,.92],wood_stove:[.5,.45,2.4],sofa_kivik:[3.87,2.57,.83],besta:[3,.42,1.92],oven_column:[.6,.58,2.1],model3d:[1,1,1],sink:[.9,.62,.92],bathtub:[1.7,.75,.58],shower:[.9,.9,2],wc:[.38,.6,.8],washbasin:[.6,.46,.85],desk:[1.4,.7,.75],tv_board:[1.8,.42,.5],plant:[.45,.45,1.1],rug:[2,1.4,.01],stairs:[1,3.2,2.75],stairs_u:[2.1,2.7,2.75],stool:[.55,.55,.42],lamp_ceiling:[.4,.4,.08],lamp_downlight:[.1,.1,.02],lamp_spot:[.1,.1,.14],lamp_panel:[.6,.6,.03],lamp_uplight:[.35,.35,1.8],lamp_bollard:[.16,.16,.8],lamp_garden:[.12,.12,.3],radiator:[1,.1,.6],ac_unit:[.85,.22,.3],awning:[3,2.5,.22],waste_bin:[.58,.73,1.07],mailbox:[.38,.14,.34],neon_sign:[.9,.03,.32],wall_switch:[.085,.012,.085],wall_socket:[.085,.014,.085],wifi_ap:[.2,.2,.04],water_heater:[.56,.56,1.5],robot_vacuum:[.36,.5,.1],parking:[2.6,5.2,.02],lamp_pendant:[.4,.4,.8],lamp_fan:[1.3,1.3,.45],lamp_floor:[.4,.4,1.7],lamp_table:[.28,.28,.45],lamp_wall:[.22,.12,.2],led_strip:[2,.04,.03],coffee_table:[1.1,.6,.42],tv_wall:[1.3,.08,.75],sideboard:[1.6,.45,.8],table_round:[1.1,1.1,.75],bench:[1.4,.45,.85],corner_bench:[2,1.6,.9],bar_stool:[.42,.42,.75],kitchen_wall:[.8,.35,.7],kitchen_tall:[.6,.62,2.1],island:[1.8,.9,.92],dishwasher:[.6,.62,.92],bunk_bed:[1,2.05,1.65],dresser:[1,.5,.9],washer:[.6,.6,.85],dryer:[.6,.6,.85],office_chair:[.65,.65,1.1],tall_cabinet:[.6,.6,2.1],coat_rack:[1,.35,1.9]};var dg=["interior","front","front_glass","sidelight","sidelights","glass","sliding","pocket","passage"],cg=["standard","bars","glass_wall","slide"];function ug(o,e){return o.type==="door"?o.style&&dg.includes(o.style)?o.style:e?"front":"interior":o.style&&cg.includes(o.style)?o.style:"standard"}function hg(o,e,t,n){if(e!=="sidelight"&&e!=="sidelights")return null;let i=e==="sidelights",r=o-.04,s=Math.min(1.05,Math.max(.6,r-(i?.6:.3))),a=(r-s)/(i?2:1),l=n.sidelight_width??a,d=i?n.sidelight_width2??n.sidelight_width??a:0;l=Math.max(.1,l),d=i?Math.max(.1,d):0;let c=r-.5;if(l+d>c){let h=Math.max(0,c)/(l+d);l*=h,d*=h}return i?{panels:[[.02,.02+l],[o-.02-d,o-.02]],x0:.02+l,x1:o-.02-d}:(t?!!n.sidelight_hinge:!n.sidelight_hinge)?{panels:[[.02,.02+l]],x0:.02+l,x1:o-.02}:{panels:[[o-.02-l,o-.02]],x0:.02,x1:o-.02-l}}function Xd(o,e){let t=o.width,n=hg(t,ug(o,!1),e,o),i=n?.x0??0,r=n?.x1??t;return o.leaves!==2?(i+r)/2:e?i+(r-i)/4:r-(r-i)/4}function ao(o){o.energy={...ig,...o.energy??{}},o.presence=o.presence??[],o.settings={...rg,...o.settings,roof:{...Kd,...o.settings?.roof??{}}};for(let e of o.floors){e.outdoor=e.outdoor??[],e.walls=e.walls??[],e.rooms=e.rooms.map(n=>({...n,panel:n.panel??[]})),e.ha_floor=e.ha_floor??null,e.placements=e.placements.map(n=>({...n,mount:n.mount??null,rotation:n.rotation??0})),e.furniture=e.furniture.map(n=>({...n,entity:n.entity??null,power:n.power??null,...n.show_if&&!n.show_if.entity?{show_if:null}:{}}));let t=e.placements.filter(n=>n.entity_id.startsWith("light.")&&!n.pin);if(t.length){let n={ceiling:"lamp_ceiling",floor:"lamp_floor",table:"lamp_table",wall:"lamp_wall"};for(let i of t){let r=n[i.mount??"ceiling"],[s,a,l]=Dd[r];e.furniture.push({id:`lamp_${i.entity_id.slice(6).replace(/[^A-Za-z0-9_\-.]/g,"_")}`.slice(0,64),type:r,x:i.x,z:i.z,rotation:0,w:s,d:a,h:l,variant:null,entity:i.entity_id,power:null})}e.placements=e.placements.filter(i=>!i.entity_id.startsWith("light.")||i.pin)}e.openings=e.openings.map(n=>({...n,hinge:n.hinge??"left",leaves:n.leaves??1,swing:n.swing??"in",style:n.style??null,cover:n.cover??null,contact:n.contact??null,contact2:n.contact2??null,tilt:n.tilt??null}))}return o}function Jd(o){return`${o}_${Math.random().toString(36).slice(2,10)}`}function Le(o){let e=0;for(let t=0;t<o.length;t++){let[n,i]=o[t],[r,s]=o[(t+1)%o.length];e+=n*s-r*i}return e/2}function $t(o){return Math.abs(Le(o))}function Xr(o,e){let t=1/0;for(let n=0;n<e.length;n++){let i=e[n],r=e[(n+1)%e.length],s=r[0]-i[0],a=r[1]-i[1],l=s*s+a*a,d=l>0?Math.max(0,Math.min(1,((o[0]-i[0])*s+(o[1]-i[1])*a)/l)):0;t=Math.min(t,Math.hypot(o[0]-i[0]-d*s,o[1]-i[1]-d*a))}return t}function rs(o){let e=Ae(o);if(o.length<3||V(e,o)&&Xr(e,o)>=.6)return e;let t=o.map(u=>u[0]),n=o.map(u=>u[1]),[i,r,s,a]=[Math.min(...t),Math.max(...t),Math.min(...n),Math.max(...n)],l=24,d=e,c=V(e,o)?Xr(e,o):-1;for(let u=0;u<=l;u++)for(let h=0;h<=l;h++){let m=[i+(r-i)*u/l,s+(a-s)*h/l];if(!V(m,o))continue;let _=Xr(m,o);_>c+1e-9&&([d,c]=[m,_])}return d}function Ae(o){let e=Le(o);if(Math.abs(e)<1e-9){let i=o.length||1;return[o.reduce((r,s)=>r+s[0],0)/i,o.reduce((r,s)=>r+s[1],0)/i]}let t=0,n=0;for(let i=0;i<o.length;i++){let[r,s]=o[i],[a,l]=o[(i+1)%o.length],d=r*l-a*s;t+=(r+a)*d,n+=(s+l)*d}return[t/(6*e),n/(6*e)]}function Yt(o){let e=o.rotation*Math.PI/180,t=Math.cos(e),n=Math.sin(e),i=o.w/2,r=o.d/2;return[[-i,-r],[i,-r],[i,r],[-i,r]].map(([s,a])=>[o.x+s*t-a*n,o.z+s*n+a*t])}function V(o,e){let t=!1;for(let n=0,i=e.length-1;n<e.length;i=n++){let[r,s]=e[n],[a,l]=e[i];s>o[1]!=l>o[1]&&o[0]<(a-r)*(o[1]-s)/(l-s)+r&&(t=!t)}return t}var ec={lamp_ceiling:"ceiling",lamp_downlight:"downlight",lamp_spot:"spot",lamp_panel:"panel",lamp_uplight:"uplight",lamp_bollard:"bollard",lamp_garden:"garden",lamp_pendant:"pendant",lamp_fan:"fan",lamp_floor:"floor",lamp_table:"table",lamp_wall:"wall",led_strip:"strip"};var mg=700,pg=0,tc="maison3d.unsaved",nc=new Map,oc=new Map,ss=null,St="4.2.0-m36",sc="neonplan3d.unsaved",as=o=>o===fe?tc:`${tc}.${o}`;function fg(o){try{let e=localStorage.getItem(as(o))??(o===fe?localStorage.getItem(sc):null);return e?JSON.parse(e):null}catch{return null}}function lo(o,e){try{e?localStorage.setItem(as(o),JSON.stringify(e)):(localStorage.removeItem(as(o)),o===fe&&localStorage.removeItem(sc))}catch{}}function ac(o,e){let t=o??e;return{plan:t,site:t==="site"}}function ic(o,e){return o&&e.some(t=>t.id===o)?o:fe}var kn=class{get building(){return this.shown}set building(e){this.shown=e,Xo(this.source,e?.settings?.items)}shown=null;source=`plan${++pg}`;error=null;saveState="idle";saveError=null;backendVersion=null;draft=null;packs=[];packsLoaded=!1;planId=fe;plans=[];trash=[];locatePlan=fe;plansLoaded=!1;wanted=null;unsubscribePlans=null;host;hass=null;revision=-1;ownRevisions=new Set;unsubscribe=null;saveTimer;pending=null;saving=null;connected=!1;onVisible=()=>{document.visibilityState!=="visible"||!this.hass||this.pending||this.saving||this.reload()};constructor(e){this.host=e,e.addController(this)}setHass(e){let t=this.hass===null;this.hass=e,t&&this.connected&&this.start()}hostConnected(){this.connected=!0,typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.hass&&this.start()}hostDisconnected(){this.connected=!1,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.flush(),this.unsubscribe?.(),this.unsubscribe=null,this.unsubscribePlans?.(),this.unsubscribePlans=null,clearTimeout(this.endTimer)}async switchPlan(e){if(!this.plansLoaded||!this.hass){this.wanted=e??null;return}let t=ic(e,this.plans);this.wanted=t,!(t===this.planId&&this.building)&&(await this.flush(),this.unsubscribe?.(),this.unsubscribe=null,this.planId=t,this.building=null,this.revision=-1,this.ownRevisions=new Set,this.draft=null,this.saveState="idle",this.host.requestUpdate(),await this.reload(),await this.follow())}planName(e,t){return this.plans.find(i=>i.id===e)?.name||(e===fe?t:"?")}edit(e){this.building=e,this.pending=e,clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>{this.flush()},mg),this.host.requestUpdate()}get frontendVersion(){return St}get versionGap(){return!this.backendVersion||St==="dev"||this.backendVersion===St?null:gg(this.backendVersion,St)>0?"frontend":"backend"}get needsRestart(){return this.saveError&&/extra keys not allowed/i.test(this.saveError)?!0:!!this.backendVersion&&St!=="dev"&&this.backendVersion!==St}restoreDraft(){let e=this.draft;this.draft=null,e?.conflict&&lo(this.planId,null),e&&this.edit(ao(e.building))}discardDraft(){this.draft=null,lo(this.planId,null),this.host.requestUpdate()}async flush(){clearTimeout(this.saveTimer),this.saving&&await this.saving;let e=this.pending;if(!e||!this.hass)return;this.pending=null;let t=this.planId;for(let n of e.floors)for(let i of n.furniture)i.mount_y!=null&&i.mount_y>10&&(i.mount_y=10);this.saveState="saving",this.host.requestUpdate(),this.saving=(async()=>{try{let n=await io(this.hass,e,t,t===this.planId?this.revision:void 0);t===this.planId&&(this.ownRevisions.add(n),this.revision=n),this.saveState=this.pending?"saving":"saved",this.saveError=null,lo(t,null)}catch(n){if(Xl(n)&&t===this.planId){let i={building:e,savedAt:Date.now(),conflict:!0};lo(t,i),this.pending=null,this.saveState="idle",this.saveError=null,await this.reload(),this.draft=i,this.host.requestUpdate();return}this.saveState="error",this.saveError=rc(n),lo(t,{building:e,savedAt:Date.now()})}this.host.requestUpdate()})(),await this.saving,this.saving=null}async start(){if(!this.hass)return;this.takeKept(),vd(this.hass),await Promise.all([this.reloadPacks(),this.reloadPlans()]);let e=this.wanted??this.planId;if(this.planId=ic(e,this.plans),oc.set(e,this.planId),await this.reload(),await this.follow(),!this.unsubscribePlans&&this.connected)try{this.unsubscribePlans=await nd(this.hass,t=>{this.takePlans(t),this.plans.some(n=>n.id===this.planId)||this.switchPlan(fe)})}catch{}}takeKept(){if(this.building)return;let e=this.wanted??this.planId,t=oc.get(e)??e,n=nc.get(t);n&&(ss&&!this.packsLoaded&&(this.packs=ss,Qr(this.packs),this.packsLoaded=!0),this.planId=t,this.building=structuredClone(n.building),this.revision=n.revision,this.backendVersion=n.version,this.host.requestUpdate())}async follow(){if(this.unsubscribe||!this.connected||!this.hass)return;let e=this.planId;try{let t=await Jl(this.hass,n=>{e===this.planId&&(this.ownRevisions.has(n)||n===this.revision||this.pending||this.saving||this.reload())},e);e!==this.planId||this.unsubscribe?t():this.unsubscribe=t}catch{}}async reloadPlans(){this.hass&&this.takePlans(await td(this.hass))}takePlans(e){this.plans=e.plans,this.trash=e.trash,this.locatePlan=e.locate_plan,this.plansLoaded=!0,this.host.requestUpdate()}packTries=0;packTimer;endTimer;async reloadPacks(){if(!this.hass)return;try{this.packs=await rd(this.hass),this.packTries=0,ss=this.packs}catch(t){if(t?.code==="unknown_command")this.packs=[];else if(this.packTries<4){let n=[1500,4e3,1e4,3e4][this.packTries++];clearTimeout(this.packTimer),this.packTimer=setTimeout(()=>{this.reloadPacks()},n)}}Qr(this.packs),this.packsLoaded=!0,this.host.requestUpdate(),clearTimeout(this.endTimer);let e=_g(this.packs,Date.now());e!==null&&this.connected&&(this.endTimer=setTimeout(()=>{this.reloadPacks()},e))}async reload(){if(!this.hass)return;let e=this.planId;try{let t=await Zo(this.hass,e);if(e!==this.planId)return;(!this.building||t.revision!==this.revision)&&(this.building=ao(t.building)),this.backendVersion=t.version??null,nc.set(e,{building:this.building,revision:t.revision,version:this.backendVersion}),this.draft===null&&!this.pending&&(this.draft=fg(e)),this.revision=t.revision,this.error=null}catch(t){this.error=rc(t)}this.host.requestUpdate()}};function rc(o){return o&&typeof o=="object"&&"message"in o?String(o.message):String(o)}function gg(o,e){let t=o.split(/[.-]/).map(i=>Number.parseInt(i,10)||0),n=e.split(/[.-]/).map(i=>Number.parseInt(i,10)||0);for(let i=0;i<Math.max(t.length,n.length);i++){let r=(t[i]??0)-(n[i]??0);if(r)return r}return 0}function _g(o,e){let t=o.map(n=>n.valid_until?Date.parse(n.valid_until):NaN).filter(n=>Number.isFinite(n));return t.length?Math.min(Math.max(Math.min(...t)-e,0)+6e4,864e5):null}function si(o){if(!o||o.state==="off"||o.state==="standby"||o.state==="unavailable"||o.state==="unknown")return null;let e=o.attributes,t=`${e.app_name??""} ${e.source??""} ${e.app_id??""}`.toLowerCase();return t.includes("netflix")?[.9,.04,.08]:t.includes("youtube")?[1,.1,.15]:t.includes("prime")||t.includes("amazon")?[.1,.6,.95]:t.includes("disney")?[.2,.35,1]:t.includes("spotify")?[.12,.85,.4]:t.includes("zdf")||t.includes("ard")||t.includes("mediathek")?[1,.5,.1]:[.22,.88,1]}function lc(o,e){let t=o.states[e.entity];if(!t)return!1;let n=e.attribute?t.attributes[e.attribute]:t.state;if(n==null)return!1;let i=String(n).toLowerCase(),r=e.state.trim().toLowerCase();return e.state.trim()==="*"||i===r||r.length>=3&&i.includes(r)}var ls={mediaScreen:o=>({color:si(o),picture:o.attributes.entity_picture??null}),pictureRule:(o,e)=>e.find(t=>lc(o,t))??null},bg=o=>Array.isArray(o)&&o.length===3&&o.every(e=>typeof e=="number"&&Number.isFinite(e));function dc(o,e=()=>{}){return o?{mediaScreen(t){try{let n=o.mediaScreen(t);if(n&&(n.color===null||bg(n.color))&&(n.picture===null||typeof n.picture=="string"))return{color:n.color,picture:n.picture};e(new Error("mediaScreen answered out of shape"))}catch(n){e(n)}return ls.mediaScreen(t)},pictureRule(t,n){try{let i=o.pictureRule(t,n);if(i===null||n.includes(i))return i;e(new Error("pictureRule answered a rule the screen does not have"))}catch(i){e(i)}return ls.pictureRule(t,n)}}:ls}var vg={light:"light",switch:"switch",input_boolean:"switch",fan:"fan",cover:"cover",climate:"climate",media_player:"media",lock:"lock",sensor:"sensor",binary_sensor:"binary",camera:"camera",scene:"scene",script:"script"},wg=new Set(["temperature","humidity","power","carbon_dioxide","energy","gas","water","volume","volume_storage","volume_flow_rate","illuminance","pressure","atmospheric_pressure","pm1","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","carbon_monoxide","nitrogen_dioxide","moisture","sound_pressure","ph","conductivity"]),yg=new Set(["m\xB3","m3","L","l","kWh","Wh","MWh","lx","mV","mg/L","mg/l","ppm","\xB5S/cm","\u03BCS/cm","mS/cm"]),xg=new Set(["door","window","opening","garage_door","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"]),ai=["light","cover","climate","media","switch","fan","lock","binary","sensor","camera","scene","script"],bc=new Set(["light","switch","fan"]);function vc(o){return o.slice(0,o.indexOf("."))}function K(o){return vg[vc(o)]??null}function cc(o){return o!==null&&o!=="scene"&&o!=="script"}var kg=new Set(["shutter","garage","gate","door","curtain","awning","window","shade"]);function li(o){return!o||!(((o.attributes.supported_features??0)|0)&48)?!1:typeof o.attributes.current_tilt_position=="number"||!kg.has(String(o.attributes.device_class??""))}function cs(o,e){let t=(o?.attributes.supported_features??0)|0;return t!==0&&!(t&3)&&(t&176)!==0?e==="stop"?{service:"stop_cover_tilt",data:{}}:t&(e==="open"?16:32)?{service:e==="open"?"open_cover_tilt":"close_cover_tilt",data:{}}:{service:"set_cover_tilt_position",data:{tilt_position:e==="open"?100:0}}:{service:e==="open"?"open_cover":e==="close"?"close_cover":"stop_cover",data:{}}}function di(o,e,t){let n=new Map;for(let i of e){let r=cs(o.states[i],t),s=`${r.service}|${JSON.stringify(r.data)}`,a=n.get(s)??{...r,ids:[]};a.ids.push(i),n.set(s,a)}return[...n.values()].map(i=>({service:i.service,data:{...i.data,entity_id:i.ids}}))}function $g(o,e){let t=new Set,n=e;for(;n&&!t.has(n);){t.add(n);let i=o.devices?.[n];if(!i)return null;if(i.area_id)return i.area_id;n=i.parent_device_id}return null}function Re(o,e){let t=o.entities?.[e];return t?t.area_id?t.area_id:$g(o,t.device_id):null}function ci(o,e){let t=o.entities?.[e];return!!t&&(!!t.hidden||!!t.hidden_by||!!t.disabled_by)}function uc(o,e){let t=K(e);if(!t)return!1;let n=o.entities?.[e];if(ci(o,e)||n?.entity_category)return!1;let i=o.states[e];if(!i)return!1;let r=i.attributes.device_class,s=String(i.attributes.unit_of_measurement??"");return t==="sensor"?r?wg.has(r)||r==="voltage"&&s==="mV":yg.has(s):t==="binary"?r?xg.has(r):!!n?.area_id:!0}var Sg=new Set(["battery","signal_strength","timestamp","date","duration","data_rate","data_size","frequency","enum"]);function hc(o,e){if(K(e)!=="sensor")return!1;let t=o.entities?.[e];if(ci(o,e)||t?.entity_category)return!1;let n=o.states[e];return!n||!n.attributes.unit_of_measurement||Sg.has(String(n.attributes.device_class??""))?!1:Number.isFinite(Number(n.state))||Y(n)}var ds=null;function uo(o){let e=ds;if(e&&e.entities===o.entities&&e.devices===o.devices&&(e.states===o.states||(e.states=o.states,Object.keys(o.states).length===e.stateCount)))return e;let t=new Map,n=new Map,i=[],r=new Map,s=new Map;for(let l of Object.keys(o.entities??{})){let d=o.entities[l],c=d.device_id;c&&d.area_id&&(s.get(c)??s.set(c,new Set).get(c)).add(d.area_id),c&&_s(o,l)&&(n.get(c)??n.set(c,[]).get(c)).push(l),c&&!ci(o,l)&&!d.entity_category&&(r.get(c)??r.set(c,new Set).get(c)).add(vc(l));let u=uc(o,l),h=Re(o,l);if(!h){(u||hc(o,l))&&cc(K(l))&&i.push(l);continue}u&&(t.get(h)??t.set(h,[]).get(h)).push(l)}if(o.entities)for(let l of Object.keys(o.states))o.entities[l]||(uc(o,l)||hc(o,l))&&cc(K(l))&&i.push(l);i.sort((l,d)=>ai.indexOf(K(l))-ai.indexOf(K(d))||G(o,l).localeCompare(G(o,d)));for(let[l,d]of t){let c=o.areas?.[l]?.name;d.sort((u,h)=>{let m=ai.indexOf(K(u)),_=ai.indexOf(K(h));return m-_||G(o,u,c).localeCompare(G(o,h,c))})}let a=new Set([...s].filter(([,l])=>l.size>1).map(([l])=>l));return ds={entities:o.entities,devices:o.devices,states:o.states,stateCount:Object.keys(o.states).length,areas:t,power:n,unassigned:i,domains:r,hubs:a},ds}function ye(o,e){return!e||!o.entities?[]:uo(o).areas.get(e)??[]}var Mg={temperature:"temperature",humidity:"humidity",co2:"carbon_dioxide",pm25:"pm25"},Tg=new Set(["climate","water_heater","switch","button","camera","media_player","vacuum","light","fan","lawn_mower"]),Ig=/((^|[^a-z])soll|set[ _-]?point|target|ziel[ _-]?temp|vorlauf|r(ü|ue)cklauf|flow|return|d(ü|ue)se|nozzle|hotend|extruder|druckbett|heatbed|(^|[^a-z])bed($|[^a-z])|chamber|cpu|gpu|chip|soc|akku|batter|wasser|water|kessel|boiler|au(ß|ss)en|outdoor|outside|abgas|exhaust|sole|brine|verdampfer|kondensat|verdichter|compressor|motor|k(ü|ue)hl|freezer|fridge|gefrier)/i;function Pg(o,e){let t=o.entities?.[e]?.device_id,n=t&&!uo(o).hubs.has(t)?uo(o).domains.get(t):void 0;return n&&[...n].some(i=>Tg.has(i))?!1:!Ig.test(`${e} ${o.states[e]?.attributes.friendly_name??""}`)}function us(o,e,t,n){let i=t.climate?.[n];if(i==="none")return[];if(i)return o.states[i]?[i]:[];let r=Mg[n],s=(m,_)=>V([m,_],t.points),a=e?.placements.filter(m=>m.entity_id.startsWith("sensor."))??[],l=a.filter(m=>s(m.x,m.z)).map(m=>m.entity_id),d=new Set(a.filter(m=>!s(m.x,m.z)).map(m=>m.entity_id)),c=[...new Set([...ye(o,t.area_id).filter(m=>!d.has(m)),...l])],u=c.filter(m=>m.startsWith("sensor.")&&o.states[m]?.attributes.device_class===r&&(t.outdoor||Pg(o,m)));if(u.length)return u;let h=wc[n];return h?c.filter(m=>m.startsWith("climate.")&&typeof o.states[m]?.attributes[h]=="number"):[]}var wc={temperature:"current_temperature",humidity:"current_humidity"};function Eg(o,e,t){let n=o.states[e];if(e.startsWith("climate.")){let r=wc[t],s=r?Number(n?.attributes[r]):Number.NaN;return t==="temperature"?mc(s,Ge(o)):s}let i=Number(n?.state);return t==="temperature"?mc(i,n?.attributes.unit_of_measurement):i}function Ge(o){return o.config?.unit_system?.temperature==="\xB0F"?"\xB0F":"\xB0C"}function mc(o,e){return e==="\xB0F"?(o-32)*5/9:e==="K"?o-273.15:o}function Mt(o,e){return Ge(o)==="\xB0F"?e*9/5+32:e}function Fe(o,e,t,n){let i=us(o,e,t,n).map(r=>Eg(o,r,n)).filter(r=>Number.isFinite(r));return i.length?i.reduce((r,s)=>r+s,0)/i.length:null}function zg(o,e){return!!o.entities&&uo(o).hubs.has(e)}function Ag(o,e){return o.entities?uo(o).power.get(e)??[]:[]}function G(o,e,t,n=!1){let i=o.states[e],r=o.entities?.[e],s=i?.attributes.friendly_name??r?.name??e;if(n&&r?.name&&r.device_id){let a=o.devices?.[r.device_id],l=(a?.name_by_user||a?.name||"").trim();l&&s.toLowerCase()===`${l} ${r.name}`.toLowerCase()&&(s=r.name)}if(t&&s.length>t.length+1&&s.toLowerCase().startsWith(t.toLowerCase()+" ")){let a=s.slice(t.length+1);return a.charAt(0).toUpperCase()+a.slice(1)}return s}function yc(o,e){if(!e||e==="none")return null;let t=o.states[e];if(!t||Y(t))return null;let n=t.state.toLowerCase();if(["on","open","opened","heating","heat","true","active","running"].includes(n))return!0;if(["off","closed","idle","false","inactive","standby"].includes(n))return!1;let i=Number(n);return Number.isFinite(i)?i>0:null}function xc(o){let e=o.toLowerCase().trim().replace(/[\s-]+/g,"_"),t=/(^|_)(not|no|nicht|kein|keine|un|dis)_?(charging|charge|connected|plugged|verbunden|angesteckt)/.test(e),n=/charger_free|^available$|^idle$|frei|abgesteckt|no_car|kein_fahrzeug/.test(e),i=!t&&!/ready_to_charge|charger_|complete|finish|charged|fertig|beendet|voll$|full/.test(e)&&/(^|_)(charging|charge|laden|lädt|ladend|lade)($|_)/.test(e),r=i||!t&&!n&&/connect|plug|ready|insert|angesteckt|verbunden|wait|paused|suspend|preparing|complete|finish|charged|fertig|full|voll/.test(e);return{charging:i,plugged:r}}function Y(o){return!o||o.state==="unavailable"||o.state==="unknown"}var Rg=new Set(["run","cooking","running","printing","prepare","preparing","slicing","heating","busy","working","active","washing","rinsing","spinning","drying","cleaning","in_progress","in progress","on"]);function hs(o){return!!o&&o.entity_id.startsWith("sensor.")&&o.attributes.device_class==="enum"}function ms(o){return o?o==="cleaning"||/clean|sweep|mop/.test(o.toLowerCase()):!1}function ui(o,e){return!!o&&e!==null&&/^(switch|input_boolean)\./.test(o)}function kc(o,e,t){return e?t:He(o)}function $c(o,e,t){if(o&&ui(o.entity_id,e)){let r=(e??0)>t;return{heating:r,on:r}}let n=!!o&&K(o.entity_id)==="switch"&&o.state==="on",i=o?.attributes.hvac_action==="heating"||n||(e??0)>t;return{heating:i,on:i||!!o&&!["off","unavailable","unknown"].includes(o.state)}}function He(o){if(!o)return!1;if(o.entity_id.startsWith("vacuum."))return ms(o.state)||o.state==="returning";switch(K(o.entity_id)){case"light":case"switch":case"fan":case"binary":return o.state==="on";case"cover":return o.state==="open"||o.state==="opening";case"climate":return o.attributes.hvac_action==="heating"||o.attributes.hvac_action==="cooling";case"media":return o.state==="playing";case"lock":return o.state==="unlocked"||o.state==="open";case"sensor":return hs(o)&&Rg.has(String(o.state).toLowerCase());default:return!1}}function hi(o,e){if(!o||Y(o))return e?1:0;let t=String(o.state).toLowerCase();return e||t==="run"||t==="cooking"||t==="on"?1:t==="ready"||t==="standby"||t==="pause"||t==="paused"?.3:0}function Sc(o){if(!o||Y(o))return null;let e=String(o.state).toLowerCase();if(e==="off")return null;let t=String(o.attributes.hvac_action??"").toLowerCase(),n=e==="heat"?[1,.32,.12]:e==="cool"?[.3,.65,1]:e==="dry"?[1,.85,.3]:e==="fan_only"?[.85,.92,1]:[.3,1,.5],i=["heating","cooling","drying","fan"].includes(t);return{color:n,level:i||!t?1:.45}}function Mc(o,e){if(!o||!e||!/^#[0-9a-f]{6}$/i.test(e))return o;let t=[1,3,5].map(a=>parseInt(e.slice(a,a+2),16)/255),n=a=>{let l=Math.max(...a),d=Math.min(...a),c=l-d;return l<=0||c/l<.25?[-1,0]:[(l===a[0]?((a[1]-a[2])/c+6)%6:l===a[1]?(a[2]-a[0])/c+2:(a[0]-a[1])/c+4)*60,c/l]},[i]=n(t),[r]=n(o.color);if(i<0||r<0)return i<0&&r<0?o:null;let s=Math.abs(i-r);return Math.min(s,360-s)<=30?o:null}function Tc(o,e){if(!o||!e||!/^#[0-9a-f]{6}$/i.test(e))return o;let t=[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)/255);return{...o,color:t}}function We(o,e){if(!o||o.state!=="on")return null;let t=e&&!["unavailable","unknown"].includes(e.state)?e.attributes:o.attributes,n=typeof t.brightness=="number"?.2+.8*Math.sqrt(Math.min(1,Math.max(0,t.brightness/255))):1,i=t.rgb_color,r;return i&&t.color_mode!=="color_temp"&&t.color_mode!=="brightness"&&t.color_mode!=="onoff"?r=[i[0]/255,i[1]/255,i[2]/255]:typeof t.color_temp_kelvin=="number"?r=Fg(t.color_temp_kelvin):r=[1,.71,.28],{color:r,level:n}}function Ic(o){let e=o.attributes.supported_color_modes;return!Array.isArray(e)||!e.length?!0:e.some(t=>["hs","rgb","rgbw","rgbww","xy"].includes(String(t)))}function Fg(o){let e=Math.min(1,Math.max(0,(o-2200)/4300)),t=[1,.66,.26],n=[.78,.9,1];return[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e,t[2]+(n[2]-t[2])*e]}function $n(o,e,t=null){if(o==="camera")return t==="ceiling"?Math.max(.5,e-.05):2.2;if(o==="light"&&t){if(t==="floor")return 1.95;if(t==="table")return 1.25;if(t==="wall")return 1.95}switch(o){case"light":return Math.max(.5,e-.25);case"cover":return Math.min(2,e-.3);case"climate":return .6;case"media":return .9;case"binary":case"sensor":return 1.4;default:return 1.05}}var Hg=new Set([void 0,"shutter","blind","awning","shade","curtain","window"]),Dg=new Set(["garage","gate"]),Cg=new Set(["window","opening"]),Lg=/valve|ventil|actuator|aktor|stellantrieb|klep/i,Og=/window|fenster|raam|fen[eê]tre|finestra|ventana/i,Wg=(o,e)=>{let t=o.states[e],n=t?.attributes.device_class;if(!n||!Cg.has(n))return!1;if(n==="window")return!0;let i=`${e} ${String(t?.attributes.friendly_name??"")}`;return!Lg.test(i)||Og.test(i)};function co(o,e,t=!1){let n=new Map;return e.length&&o.forEach((i,r)=>{let s=t&&e.length===1?e[0]:e[r];s&&n.set(i.id,s)}),n}function Tt(o,e){let t=new Map,n=(r,s)=>r==="none"?null:r??s??null,i=(r,s,a)=>{let l=n(r.cover,s);return{cover:l,contact:r.sensor==="handle"&&r.contact==null?null:n(r.contact,a),tilt:r.tilt==="none"?null:r.tilt,contact2:r.leaves===2&&r.contact2&&r.contact2!=="none"?r.contact2:null,lock:(r.type==="door"||r.type==="window"&&r.sill<=.01)&&r.lock&&r.lock!=="none"?r.lock:null,tilt2:r.leaves===2&&r.tilt2&&r.tilt2!=="none"?r.tilt2:null,position:l&&K(l)==="cover"&&r.position&&r.position!=="none"?r.position:null,positionInverted:!!r.position_inverted,...r.slat_invert?{slatInvert:!0}:{},tiltAngle:r.tilt_angle&&r.tilt_angle!=="none"?r.tilt_angle:null,...r.open_as==="tilt"?{tiltWhenOpen:!0}:{},tiltMax:r.tilt_max??null,tiltOffset:r.tilt_offset??null,tiltInvert:!!r.tilt_invert,shut:!!r.shut,...r.contact_invert?{contactInvert:!0}:{},...r.m3d_curtain?.entity&&r.m3d_curtain.entity!=="none"?{curtain:r.m3d_curtain.entity}:{}}};for(let r of e){for(let s of r.rooms){let a=r.openings.filter(k=>k.room_id===s.id).sort((k,v)=>k.edge-v.edge||k.offset-v.offset);if(!a.length)continue;let l=ye(o,s.area_id),d=k=>o.states[k]?.attributes.device_class,c=l.filter(k=>K(k)==="cover"&&Hg.has(d(k))),u=a.filter(k=>k.type==="window"),h=a.filter(k=>k.type==="door"),m=a.filter(k=>k.type==="garage"),_=co(u,c,!0),b=co(u,l.filter(k=>K(k)==="binary"&&Wg(o,k))),f=co(h,l.filter(k=>K(k)==="binary"&&d(k)==="door")),y=co(m,l.filter(k=>K(k)==="cover"&&Dg.has(d(k)??""))),$=co(m,l.filter(k=>K(k)==="binary"&&d(k)==="garage_door"));for(let k of a){let v=k.type==="window"?_:k.type==="garage"?y:null,g=k.type==="window"?b:k.type==="garage"?$:f;t.set(k.id,i(k,v?.get(k.id),g.get(k.id)))}}for(let s of r.openings)t.has(s.id)||t.set(s.id,i(s))}return t}var Ng=[[/^(tilted|tilt|gekippt|kipp)/i,"tilted"],[/^(open|opened|offen|geöffnet|on)$/i,"open"],[/^(closed|close|geschlossen|zu|off)$/i,"closed"]];function Bg(o){if(!o||Y(o))return null;let e=o.attributes.window_state;for(let t of[typeof e=="string"?e:null,o.state]){if(!t)continue;let n=Ng.find(([i])=>i.test(t.trim()));if(n)return n[1]}return null}var Vg=new Set(["unlocked","unlocking","open","opening"]);function ps(o){return!!o&&/^(switch|button|input_button)\./.test(o)}var Kg=.5;function Ne(o,e,t="window"){let n=e.curtain?o.states[e.curtain]:void 0,i=n?.attributes.current_position,r=n?{curtain:typeof i=="number"?1-Math.min(100,Math.max(0,i))/100:["closed","on"].includes(n.state)?1:n.state==="opening"||n.state==="closing"?.5:0}:{};e.cover&&ps(e.cover)&&(e={...e,cover:null,position:null});let s=e.lock?o.states[e.lock]:void 0,a=s&&Vg.has(s.state)?{unlocked:!0}:{},l=S=>!!S&&o.states[S]?.state==="on",d=S=>!!S&&!!o.states[S]&&!Y(o.states[S]),c=S=>S?Bg(o.states[S]):null,u=S=>{let I=c(S);return e.contactInvert&&S&&S!==e.tilt&&S!==e.tilt2&&I!=="tilted"&&I?I==="open"?"closed":"open":I},h=l(e.tilt2)||u(e.tilt2)==="tilted"||u(e.contact2)==="tilted",m=u(e.contact2)==="open"&&!h?1:0,_=l(e.tilt)||u(e.tilt)==="tilted"||u(e.contact)==="tilted",b=_?1:0,f=e.tiltAngle?Number(o.states[e.tiltAngle]?.state):NaN;if(Number.isFinite(f)){let S=(f-(e.tiltOffset??0))*(e.tiltInvert?-1:1);b=Math.min(1,Math.max(0,S/(e.tiltMax||15))),b<.08&&(b=0),_=b>0}e.tiltWhenOpen&&!_&&!e.tilt&&!e.tiltAngle&&u(e.contact)==="open"&&(_=!0,b=1);let y=u(e.contact)==="open"&&!_?1:0,$=null,k=e.cover?o.states[e.cover]:void 0,v=Pc(o,e.position);if(v!==null)$=e.positionInverted?v:1-v;else if(k&&!Y(k)){let S=k.attributes.current_position;typeof S=="number"?$=1-Math.min(100,Math.max(0,S))/100:$=k.state==="closed"?1:k.state==="opening"||k.state==="closing"?.5:0}else e.cover&&($=0);let g=k&&!Y(k)?Sn(k,!!e.slatInvert):null,x=g===null?{}:{slats:g/100};if(t==="door"){let S=u(e.contact);if($!==null&&k&&Dc.has(String(k.attributes.device_class??""))){let I=S===null?1-$:S==="closed"?0:1;return{...r,open:I,open2:u(e.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:null,sensed:!0,...a}}return{...r,open:S===null?e.shut?0:Kg:S==="closed"?0:1,open2:u(e.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:$,...x,sensed:S!==null||$!==null,...a}}if(t==="garage"){let S=u(e.contact),I=$!==null||S!==null;return $===null&&($=S===null||S==="closed"?1:0),{...r,open:0,open2:0,tilt:0,tilt2:0,cover:$,sensed:I}}return{...r,open:y,open2:m,tilt:b,tilt2:h?1:0,cover:$,...x,sensed:d(e.contact)||d(e.tilt)||Number.isFinite(f),...a}}function ho(o,e){return e==="garage"?(o.cover??1)<.98:o.open>.02||o.open2>.02}function Sn(o,e=!1){let t=o?.attributes.current_tilt_position;if(typeof t!="number"||!Number.isFinite(t))return null;let n=Math.min(100,Math.max(0,t));return e?100-n:n}function mo(o,e){return!!o?.floors.some(t=>t.openings.some(n=>n.cover===e&&n.slat_invert))}function Pc(o,e){let t=e?o.states[e]:void 0;if(!t||Y(t))return null;let n=Number(t.state);if(!Number.isFinite(n))return null;let i=t.attributes.unit_of_measurement==="%"||n>1;return Math.min(1,Math.max(0,i?n/100:n))}function fs(o,e){let t=new Map,n=[];for(let s of e){let a=K(s)==="camera"?`camera:${s}`:o.entities?.[s]?.device_id??`entity:${s}`,l=t.get(a);l||(t.set(a,l=[]),n.push(a)),l.push(s)}let i=n.map(s=>{let a=t.get(s),l=a.find(d=>!o.entities?.[d]?.name)??a[0];return{primary:l,others:a.filter(d=>d!==l)}}),r=new Map(e.map((s,a)=>[s,a]));return i.sort((s,a)=>r.get(s.primary)-r.get(a.primary))}function mi(o,e){return fs(o,e).map(t=>t.primary)}var pc={robot_vacuum:/(saug|vacuum|robo|roomba|roborock|dreame|ecovacs|deebot)/i,tv_board:/\b(tv|fernseh|television|fire ?tv|apple ?tv|chromecast|shield)/i,tv_wall:/\b(tv|fernseh|television|fire ?tv|apple ?tv|chromecast|shield)/i,desk:/\b(pc|computer|rechner|desktop|monitor|workstation)/i,fridge:/(kühl|fridge|gefrier|freezer)/i,fridge_smart:/(kühl|fridge|gefrier|freezer)/i,stove:/(herd|kochfeld|cooktop|stove|induktion)/i,kitchen_tall:/(backofen|oven|ofen)/i,dishwasher:/(spülmaschine|geschirrspül|dishwasher)/i,washer:/(waschmaschine|washer|washing)/i,dryer:/(trockner|dryer)/i,kitchen:/(kaffee|coffee|wasserkocher|kettle)/i,island:/(kochfeld|herd|induktion|cooktop)/i,sink:/(spülmaschine|geschirrspül|dishwasher)/i,radiator:/(heiz|radiator|thermostat|climate|hk|trv)/i,ac_unit:/(klima|air ?con|aircon|airco|split|\bac\b|clim)/i,awning:/(markise|awning|sonnensegel|beschattung|store|zonnescherm)/i},Ec=new Set(["tv_board","tv_wall"]);function zc(o){return Ec.has(o)||!!Ed(o)}function pi(o){return zc(o)||o==="desk"||o==="fridge_smart"}function Ac(o){return!!o&&o.entity_id.startsWith("binary_sensor.")&&["motion","occupancy","presence"].includes(String(o.attributes?.device_class))}function Mn(o,e,t=[]){let n=new Set;for(let s of t)s.confirm&&s.cover&&s.cover!=="none"&&n.add(s.cover);let i=Qt(o,e),r=e.some(s=>s.openings.some(a=>a.confirm))?Tt(o,e):null;for(let s of e){for(let a of s.placements)a.confirm&&n.add(a.entity_id);for(let a of s.openings){let l=a.confirm?r?.get(a.id)?.cover:null;l&&l!=="none"&&n.add(l)}for(let a of s.furniture){let l=a.confirm?i.get(a.id)?.entity:null;if(l&&l!=="none"&&n.add(l),a.confirm)for(let d of a.gangs??[])d.entity&&d.entity!=="none"&&n.add(d.entity)}}return n}function Rc(o,e,t){let n=new Map;for(let i of e)for(let r of i.furniture){if(r.type!=="awning"&&!Jo(r.type))continue;let s=r.entity??t?.get(r.id)?.entity??null,a=s&&s!=="none"?s:null,l=a?o.states[a]:void 0,d=r.awning_time??20;if(!l||Y(l)){n.set(r.id,{out:0,moving:0,time:d});continue}let c=_=>r.awning_invert?1-_:_,u=Pc(o,r.awning_position&&r.awning_position!=="none"?r.awning_position:null),h=l.attributes.current_position,m=l.state==="opening"?r.awning_invert?-1:1:l.state==="closing"?r.awning_invert?1:-1:0;u!==null?n.set(r.id,{out:c(u),moving:0,time:d}):typeof h=="number"&&Number.isFinite(h)?n.set(r.id,{out:c(Math.min(1,Math.max(0,h/100))),moving:0,time:d}):m?n.set(r.id,{out:null,moving:m,time:d}):n.set(r.id,{out:c(l.state==="open"||l.state==="on"?1:0),moving:0,time:d})}for(let i of e)for(let r of i.outdoor??[])if(r.type==="fence")for(let s of r.gates??[])n.set(s.id,Gg(o,s));return n}function Gg(o,e){let t=e.time??(e.kind==="slide"?15:4),n=a=>a&&a!=="none"?o.states[a]:void 0,i=n(e.contact);if(i&&!Y(i))return{out:null,moving:i.state==="on"||i.state==="open"?1:-1,time:t,settled:!0};let r=n(e.entity);if(!r||Y(r))return{out:null,moving:-1,time:t,settled:!0};let s=r.attributes.current_position;return typeof s=="number"&&Number.isFinite(s)?{out:Math.min(1,Math.max(0,s/100)),moving:0,time:t}:r.state==="opening"?{out:null,moving:1,time:t}:r.state==="closing"?{out:null,moving:-1,time:t}:{out:null,moving:r.state==="open"||r.state==="on"?1:-1,time:t,settled:!0}}function gs(o,e){let t=i=>{if(!i||i==="none")return!1;let r=o.states[i]?.state;return r==="on"||r==="open"},n=new Map;for(let i of e)for(let r of i.furniture)r.type==="fridge_smart"&&n.set(r.id,{left:t(r.door_left),right:t(r.door_right)});return n}var fc={lamp_ceiling:/(decke|ceiling|haupt|main)/i,lamp_downlight:/(spot|strahler|downlight|einbau)/i,lamp_spot:/(spot|strahler)/i,lamp_panel:/(panel|decke|ceiling)/i,lamp_uplight:/(fluter|uplight|steh)/i,lamp_bollard:/(weg|garten|garden|path|poller|außen|aussen|outdoor)/i,lamp_garden:/(garten|garden|spot|außen|aussen|outdoor|baum|tree)/i,lamp_pendant:/(pendel|pendant|hänge|esstisch|dining)/i,lamp_fan:/(ventilator|fan|lüfter|luefter|decke|ceiling)/i,lamp_floor:/(steh|floor)/i,lamp_table:/(tisch|nacht|table|bedside|lese|reading)/i,lamp_wall:/(wand|wall)/i,led_strip:/(led|strip|streifen|leiste|band)/i};function _s(o,e){return e.startsWith("sensor.")&&o.states[e]?.attributes.device_class==="power"}function po(o,e){if(_s(o,e))return e;if(e.startsWith("binary_sensor."))return null;let t=o.entities?.[e]?.device_id;if(!t)return null;let n=zg(o,t),i=Re(o,e),r=Ag(o,t).filter(b=>b!==e);if(!r.length)return null;let s=`sensor.${e.slice(e.indexOf(".")+1)}_power`;if(r.includes(s))return s;let a=b=>String(o.states[b]?.attributes.friendly_name??"").trim().toLowerCase(),l=(b,f)=>{let y=f.slice(f.indexOf(".")+1),$=a(f);return y.length>=4&&b.slice(b.indexOf(".")+1).includes(y)?y.length:$.length>=4&&a(b).includes($)?$.length:0},d=r.length>1||n?Object.values(o.entities??{}).filter(b=>b.device_id===t&&!b.entity_id.startsWith("sensor.")).map(b=>b.entity_id):[e],c=b=>{let f=null,y=0;for(let $ of d){let k=l(b,$);k>y&&([f,y]=[$,k])}return f},u=new Map(r.map(b=>[b,c(b)])),h=r.find(b=>u.get(b)===e);if(h)return h;let m=r.filter(b=>u.get(b)===null),_=m.find(b=>i!==null&&Re(o,b)===i);return _||n?_??null:m.find(b=>i===null||Re(o,b)===null||Re(o,b)===i)??null}function Qt(o,e){let t=new Map;for(let n of e){let i=new Set([...n.furniture.flatMap(r=>[r.entity,r.power]),...n.placements.map(r=>r.entity_id)].filter(r=>!!r&&r!=="none"));for(let r of n.furniture){let s=r.type in fc,a=s?fc[r.type]:pc[r.type]??(qt(r.type)?pc.robot_vacuum:void 0);if(!a&&r.entity==null&&r.power==null)continue;let l=n.rooms.find(m=>m.points.length>=3&&V([r.x,r.z],m.points))??(r.type==="awning"?ns(n).find(m=>V([r.x,r.z],m.points)):void 0),d=l?mi(o,ye(o,l.area_id)):[],c=m=>`${m} ${G(o,m)}`,u=r.entity==="none"?null:r.entity??null;if(r.entity==null){let m=d.filter(_=>!i.has(_));if(s){let _=m.filter(b=>K(b)==="light");u=_.find(b=>a.test(c(b)))??_[0]??null}else if(qt(r.type)){let _=l?.area_id??null;u=Object.keys(o.entities??{}).find(b=>b.startsWith("vacuum.")&&!i.has(b)&&!ci(o,b)&&Re(o,b)===_)??null}else if(r.type==="radiator"||r.type==="ac_unit"){let _=m.filter(b=>K(b)==="climate");u=_.find(b=>a.test(c(b)))??_[0]??null}else if(zc(r.type)){let _=m.filter(b=>K(b)==="media");u=_.find(b=>o.states[b]?.attributes.device_class==="tv")??_.find(b=>a?.test(c(b)))??(Ec.has(r.type)?_[0]??null:null)}else r.type==="awning"?u=m.find(_=>_.startsWith("cover.")&&(a?.test(c(_))||o.states[_]?.attributes.device_class==="awning"))??null:a&&(u=m.find(_=>["switch","media","fan"].includes(K(_)??"")&&a.test(c(_)))??null);u&&i.add(u)}let h=r.power==="none"?null:r.power??null;r.power==null&&(h=u?po(o,u):null,!h&&a&&l&&!s&&(h=ye(o,l.area_id).find(_=>_s(o,_)&&!i.has(_)&&a.test(c(_)))??null),h&&i.add(h)),(u||h)&&t.set(r.id,{entity:u,power:h})}}return t}function bs(o){if(!o)return null;let e=String(o.state).toLowerCase();return e==="unavailable"?!1:e==="unknown"||e===""?null:!["off","disconnected","offline","not_home","disabled","down","isolated"].includes(e)}function fi(o){if(!o||o.state!=="on")return 0;let e=o.attributes.percentage;return typeof e=="number"&&Number.isFinite(e)?Math.max(0,Math.min(1,e/100)):.6}function vs(o){return o?o.state==="idle"?o.attributes.device_class==="tv":["playing","paused","buffering","on"].includes(o.state):!1}function Tn(o,e,t,n=[]){let i=oi(e,t),r=Qt(o,[e]),s=Tt(o,[e]),a=[...e.placements.filter(u=>i(u.x,u.z)).map(u=>u.entity_id),...e.furniture.filter(u=>i(u.x,u.z)).flatMap(u=>[r.get(u.id)?.entity,r.get(u.id)?.power]),...e.openings.filter(u=>u.room_id===t.id).flatMap(u=>{let h=s.get(u.id);return h?[h.cover,h.contact,h.tilt,h.contact2]:[]}),...n.flatMap(u=>[u.window,u.cover,u.contact,u.tilt]),...t.panel??[]].filter(u=>!!u&&!!o.states[u]),l=new Set(t.hidden??[]),d=[...new Set(a)].filter(u=>!l.has(u)),c=new Set(d);return{shown:d,more:ye(o,t.area_id).filter(u=>!c.has(u)&&!l.has(u))}}var gc=/(^|_)(current_room|current_segment|aktueller_raum|current_area)($|_)/,Ug={soc:/(^|_)(soc|state_of_charge|battery_level|battery|ladestand|ladezustand|akku)($|_)/,range:/(^|_)(range|reichweite|remaining_range)($|_)/,charging:/(charging|charge_power|ladeleistung|laden|charger_power|lade)/,plugged:/(plug|cable|connected|stecker|kabel|angeschlossen)/,lock:/(lock|verriegel|schloss)/,climate:/(climat|preheat|precondition|hvac|heiz|klima|standheizung)/,tracker:/./};function gi(o,e){let t=e.car??{},n=u=>u&&u!=="none"?u:null,i=n(t.device)??n(e.entity),r=i?o.entities?.[i]?.device_id:null,s=r&&o.entities?Object.values(o.entities).filter(u=>u.device_id===r).map(u=>u.entity_id):[],a=u=>`${u} ${o.states[u]?.attributes.friendly_name??""} ${o.entities?.[u]?.translation_key??""}`.toLowerCase().replace(/[\s-]+/g,"_"),l=(u,h,m)=>s.find(_=>h.includes(_.split(".")[0])&&Ug[u].test(a(_))&&(!m||m(_)))??null,d=u=>String(o.states[u]?.attributes.unit_of_measurement??""),c=u=>String(o.states[u]?.attributes.device_class??"");return{soc:n(t.soc)??s.find(u=>u.startsWith("sensor.")&&c(u)==="battery")??l("soc",["sensor"],u=>d(u)==="%"),range:n(t.range)??l("range",["sensor"],u=>/km|mi/.test(d(u)))??l("range",["sensor"]),charging:n(t.charging)??l("charging",["sensor"],u=>/^k?W$/.test(d(u)))??l("charging",["binary_sensor","switch"]),plugged:n(t.plugged)??s.find(u=>u.startsWith("binary_sensor.")&&c(u)==="plug")??l("plugged",["binary_sensor"]),lock:n(t.lock)??s.find(u=>u.startsWith("lock."))??l("lock",["binary_sensor"]),climate:n(t.climate)??s.find(u=>u.startsWith("climate."))??l("climate",["switch","binary_sensor"]),tracker:n(t.tracker)??s.find(u=>u.startsWith("device_tracker."))??null}}function jg(o){let e=o.entity_id,t=String(o.state).toLowerCase().trim();return e.startsWith("lock.")?t==="locked":e.startsWith("binary_sensor.")?o.attributes.device_class==="lock"?t==="off":t==="on":e.startsWith("sensor.")?/^(locked|secured|double_locked|verriegelt|gesichert|abgeschlossen)$/.test(t)?!0:/^(unlocked|unsecured|selective_locked|partially_locked|open|entriegelt|offen|unverriegelt)$/.test(t)?!1:null:t==="on"}function fo(o,e){let t=gi(o,e),n=f=>f?o.states[f]:void 0,i=f=>{let y=Number(n(f)?.state);return f&&Number.isFinite(y)?y:null},r=i(t.soc),s=i(t.range),a=n(t.charging),l=String(a?.attributes.unit_of_measurement??""),d=a&&/^k?W$/.test(l)?(i(t.charging)??0)*(l==="kW"?1e3:1):null,c=d!==null?d>50:!!a&&["on","charging","laden"].includes(a.state.toLowerCase()),u=n(t.plugged),h=n(t.lock),m=n(t.climate),_=n(t.tracker),b=_?.state.toLowerCase()??"";return{entities:t,soc:r!==null?Math.max(0,Math.min(100,r)):null,range:s,rangeUnit:String(n(t.range)?.attributes.unit_of_measurement??"km"),chargingW:d,charging:c,plugged:u?u.state==="on":null,locked:h?jg(h):null,climateOn:m?m.entity_id.startsWith("climate.")?m.state!=="off"&&m.state!=="unavailable":m.state==="on":null,away:_&&b!=="home"&&!Y(_)?b==="not_home"?"":_.state:null}}function Fc(o,e){return e.flatMap(t=>t.furniture.filter(n=>n.type==="parking"&&n.car).flatMap(n=>Object.values(gi(o,n)))).filter(t=>!!t)}function go(o,e,t){if(t==="none")return null;if(t)return t;let n=e?o.entities?.[e]?.device_id:null;if(!n||!o.entities)return null;for(let i of Object.values(o.entities))if(!(i.device_id!==n||!i.entity_id.startsWith("sensor."))&&(gc.test(i.translation_key??"")||gc.test(i.entity_id.split(".")[1])))return i.entity_id;return null}function _c(o){return o.toLowerCase().replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u").normalize("NFD").replace(/[^a-z0-9]/g,"")}function ws(o,e,t,n){if(typeof t!="string"||!t||t==="unknown"||t==="unavailable")return null;let i=_c(t);if(!i)return null;let r=s=>[s.name,s.area_id??"",s.area_id&&o.areas?.[s.area_id]?.name||""].map(_c).filter(Boolean);return(n!=="loose"?e.find(s=>r(s).includes(i)):void 0)??(n!=="exact"?e.find(s=>r(s).some(a=>a.length>=3&&(a.includes(i)||i.includes(a)))):void 0)??null}function Hc(o,e,t,n,i,r=new Set){let s=n?o.states[n]?.attributes:void 0,a=[...e.filter(l=>l.id===t),...e.filter(l=>l.id!==t&&!r.has(l.id))];for(let l of[i?o.states[i]?.state:void 0,s?.current_room,s?.room,s?.current_segment])for(let d of["exact","loose"])for(let c of a){let u=ws(o,c.rooms,l,d);if(u)return{floor:c,room:u}}return null}var Dc=new Set(["garage","gate","door"]);function In(o,e){let t=new Set,n=new Set,i=r=>{if(!r||r==="none"||!o.states[r])return;let s=K(r);s==="light"?t.add(r):s==="cover"&&!Dc.has(String(o.states[r].attributes.device_class??""))&&n.add(r)};for(let r of e.rooms){let s=new Set(r.hidden??[]);for(let a of mi(o,ye(o,r.area_id)))s.has(a)||i(a)}for(let r of e.placements)i(r.entity_id);for(let r of e.furniture)i(r.entity);for(let r of Tt(o,[e]).values())i(r.cover);return{lights:[...t],covers:[...n]}}function Cc(o,e){let t=new Set,n=i=>{i&&i.startsWith("climate.")&&o.states[i]&&t.add(i)};for(let i of e.rooms){let r=new Set(i.hidden??[]);for(let s of ye(o,i.area_id))r.has(s)||n(s)}for(let i of e.placements)n(i.entity_id);for(let i of e.furniture)n(i.entity);return[...t]}function at(o){let e=o.split(".")[0];return e==="scene"||e==="script"?[e,"turn_on"]:e==="automation"?[e,"trigger"]:e==="button"||e==="input_button"?[e,"press"]:["homeassistant","toggle"]}function _o(o){o!==location.pathname+location.search&&(history.pushState({from:location.pathname},"",o),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0,detail:{replace:!1}})))}function ys(o,e,t){let n=t.target?.trim()??"";if(t.action==="navigate"&&n)_o(n);else if(t.action==="more_info"&&n)e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}));else if(t.action==="service"&&n.includes(".")){let[i,r]=n.split(".",2);o.callService(i,r,t.data??{})}else t.action==="fire_dom_event"&&e.dispatchEvent(new CustomEvent("ll-custom",{detail:t.data??{},bubbles:!0,composed:!0}))}function Lc(o,e,t,n=[2500,4e3,5200,6300]){if(o!==null&&Number.isFinite(o)){if(o<60)return 0;let i=1;for(let r of n)o>r&&i++;return Math.min(5,i)}return hi(e,t)>=1?1:0}function Oc(o,e){if(e!==null&&e>30)return 1;if(!o||Y(o))return 0;let t=o.entity_id;if(t.startsWith("climate."))return o.attributes.hvac_action==="heating"?1:o.state==="off"?0:.35;if(t.startsWith("sensor.")||t.startsWith("number.")||t.startsWith("input_number.")){let n=Number(o.state);return!Number.isFinite(n)||n<45?0:Math.min(1,.4+(n-45)/150)}return["on","heat","heating","burning","running","active"].includes(String(o.state).toLowerCase())?1:0}function Wc(o){if(!o)return;let e=o.entity_id,t=e.startsWith("select.")||e.startsWith("input_select."),n=t?o.state:e.startsWith("climate.")&&o.attributes.hvac_action==null?o.attributes.preset_mode:void 0;if(typeof n!="string"||!n)return;let i=n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\s_]+/g,"-");if(Y(o)||/^(off|arret|stop|delestage|none|aucun)$/.test(i))return null;if(/^(comfort|confort)(-?-?[12])?$/.test(i)||i==="boost"||i==="heat")return{color:[1,.32,.12],level:/[12]$/.test(i)?.75:1,mode:i};if(/^(eco|economy|economique|night|nuit)$/.test(i))return{color:[1,.62,.2],level:.55,mode:i};if(/^(frost|hors-gel|horsgel|frost-protection|antifreeze|anti-gel|away|absent)$/.test(i))return{color:[.45,.75,1],level:.45,mode:i}}function Bc(o,e,t){let n=o.q[0]-o.p[0],i=o.q[1]-o.p[1],r=n*n+i*i,s=r>0?Math.min(1,Math.max(0,((e-o.p[0])*n+(t-o.p[1])*i)/r)):0;return o.h0+(o.h1-o.h0)*s}var $e=(o,e)=>[o[0]-e[0],o[1]-e[1]],tt=(o,e)=>[o[0]+e[0],o[1]+e[1]],Be=(o,e)=>[o[0]*e,o[1]*e],vo=(o,e)=>o[0]*e[0]+o[1]*e[1],Xt=(o,e)=>o[0]*e[1]-o[1]*e[0],bo=o=>Math.hypot(o[0],o[1]),Ue=o=>{let e=bo(o)||1;return[o[0]/e,o[1]/e]},ks=o=>[-o[1],o[0]],Nc=o=>[o[1],-o[0]];function lt(o,e,t=[]){let n=e.eps??.005,i=[],r=t.filter(M=>Math.hypot(M.b[0]-M.a[0],M.b[1]-M.a[1])>.05),s=[],a=M=>{for(let E=0;E<s.length;E++)if(Math.abs(s[E][0]-M[0])<=n&&Math.abs(s[E][1]-M[1])<=n)return E;return s.push([M[0],M[1]]),s.length-1},l=[];for(let M of o){let E=M.points;if(M.m3d_zone||E.length<3||Math.abs(Le(E))<1e-6)continue;let D=Le(E)>0,H=E.map(a);for(let W=0;W<E.length;W++){let Z=H[W],O=H[(W+1)%E.length];Z!==O&&l.push(D?{u:Z,v:O,room:M.id,edge:W,forward:!0}:{u:O,v:Z,room:M.id,edge:W,forward:!1})}}let d=r.map(M=>[a(M.a),a(M.b)]),c=new Set;for(let M of o){let E=M.points;E.length<3||(M.wall_splits??[]).forEach((D,H)=>{if(!D||H>=E.length)return;let W=E[H],Z=$e(E[(H+1)%E.length],W),O=bo(Z);for(let N of D)N>n&&N<O-n&&c.add(a(tt(W,Be(Z,N/O))))})}let u=[];for(let M of l){let E=s[M.u],D=s[M.v],H=$e(D,E),W=bo(H),Z=Be(H,1/W),O=[];for(let X=0;X<s.length;X++){if(X===M.u||X===M.v)continue;let C=$e(s[X],E),ee=vo(C,Z);ee<=n||ee>=W-n||Math.abs(Xt(Z,C))<=n&&O.push({t:ee,id:X})}O.sort((X,C)=>X.t-C.t);let N=[{t:0,id:M.u},...O,{t:W,id:M.v}];for(let X=0;X+1<N.length;X++){let C=N[X],ee=N[X+1],te=M.forward?C.t:W-ee.t,ve=M.forward?ee.t:W-C.t;u.push({u:C.id,v:ee.id,room:M.room,edge:M.edge,t0:te,t1:ve})}}let h=new Map;for(let M of u){let E=M.u<M.v?`${M.u}-${M.v}`:`${M.v}-${M.u}`,D=h.get(E);D||h.set(E,D=[]),D.push(M)}let m=M=>({room_id:M.room,edge:M.edge,t0:M.t0,t1:M.t1}),_=new Map;for(let M of u){let E=`${M.room}:${M.edge}`;_.set(E,[..._.get(E)??[],M.t0].sort((D,H)=>D-H))}let b=M=>{let E=o.find(H=>H.id===M.room)?.wall_heights?.[M.edge];if(!Array.isArray(E))return E;let D=_.get(`${M.room}:${M.edge}`)??[];return E[D.indexOf(M.t0)]??null},f=M=>{let E=M.map(b).filter(H=>typeof H=="number"&&H>0);if(E.length)return Math.min(...E);let D=M.map(H=>o.find(W=>W.id===H.room)?.ceiling_height);return D.every(H=>typeof H=="number"&&H>0)?Math.max(...D):void 0},y=M=>{let E=M.map(D=>o.find(H=>H.id===D.room)?.wall_thickness?.[D.edge]).filter(D=>typeof D=="number"&&D>0);return E.length?Math.max(...E):void 0},$=M=>{for(let E of M){let D=o.find(O=>O.id===E.room),H=D?.wall_slopes?.[E.edge];if(!D||!H)continue;let W=D.points[E.edge],Z=D.points[(E.edge+1)%D.points.length];return{p:[W[0],W[1]],q:[Z[0],Z[1]],h0:Math.max(.05,H[0]),h1:Math.max(.05,H[1])}}},k=M=>M.some(E=>b(E)===0),v=M=>{let E=$(M);return E?{height:Math.max(E.h0,E.h1),slope:E}:{height:f(M)}},g=[],x=[],S=[];for(let M of h.values()){let E=M[0],D=M.find(H=>H!==E&&H.u===E.v&&H.v===E.u&&H.room!==E.room);for(let H of M)H!==E&&H!==D&&H.room!==E.room&&i.push(`overlap:${E.room}:${H.room}`);if(k(D?[E,D]:[E])){D&&g.push([E.room,D.room]),x.push(D?[m(E),m(D)]:[m(E)]);continue}if(D){let H=y([E,D])??e.interior;S.push({a:E.u,b:E.v,left:H/2,right:H/2,exterior:!1,roomLeft:E.room,roomRight:D.room,sources:[m(E),m(D)],...v([E,D])})}else S.push({a:E.u,b:E.v,left:0,right:y([E])??e.exterior,exterior:!0,roomLeft:E.room,roomRight:null,sources:[m(E)],...v([E])})}let I=M=>Ue($e(s[M.b],s[M.a]));for(let M of S){if(M.exterior||M.free)continue;let E=new Set;for(let H of[M.a,M.b])for(let W of S)!W.exterior||W.free||W.a!==H&&W.b!==H||Math.abs(Xt(I(M),I(W)))>1e-6||(W.roomLeft===M.roomLeft?E.add("left"):W.roomLeft===M.roomRight&&E.add("right"));if(E.size!==1)continue;let D=M.left+M.right;E.has("left")?(M.left=0,M.right=D):(M.left=D,M.right=0)}let z=new Map;for(let M of S)!M.exterior&&!M.free&&M.left+M.right>0&&(M.left===0||M.right===0)&&z.set(M,M.left===0?-1:1);for(let M=!0;M;){M=!1;for(let E of S){if(E.exterior||E.free||z.has(E)||E.left!==E.right||E.left<=0)continue;let D=new Set;for(let Z of[E.a,E.b]){let O=S.filter(C=>C!==E&&!C.free&&(C.a===Z||C.b===Z)&&Math.abs(Xt(I(E),I(C)))<=1e-6);if(O.length!==1||O[0].exterior)continue;let N=z.get(O[0]);if(!N)continue;let X=I(E)[0]*I(O[0])[0]+I(E)[1]*I(O[0])[1];D.add(X>0?N:-N)}if(D.size!==1)continue;let H=E.left+E.right,W=[...D][0];E.left=W===1?H:0,E.right=W===1?0:H,z.set(E,W),M=!0}}r.forEach((M,E)=>{let[D,H]=d[E];if(D===H)return;let W=[(M.a[0]+M.b[0])/2,(M.a[1]+M.b[1])/2],Z=o.find(ee=>ee.points.length>=3&&V(W,ee.points))?.id??null,O=(M.thickness??e.interior)/2,N=typeof M.height=="number"&&M.height>0?M.height:void 0,X=M.slope,C=X?{p:[M.a[0],M.a[1]],q:[M.b[0],M.b[1]],h0:Math.max(.05,X[0]),h1:Math.max(.05,X[1])}:void 0;S.push({free:M.id,a:D,b:H,left:O,right:O,exterior:!1,roomLeft:Z,roomRight:Z,sources:[],...C?{height:Math.max(C.h0,C.h1),slope:C}:{height:N}})}),S=Zg(S,s,c);let A=Qg(S,s);return{walls:S.map((M,E)=>{let D=s[M.a],H=s[M.b],W=A.get(`${E}:a`),Z=A.get(`${E}:b`),O=Xg([W.right,Z.left,H,Z.right,W.left,D],1e-6);return{id:qg(D,H),a:[D[0],D[1]],b:[H[0],H[1]],left:M.left,right:M.right,exterior:M.exterior,roomLeft:M.roomLeft,roomRight:M.roomRight,sources:M.sources,footprint:O,...M.free?{free:M.free}:{},...M.height!==void 0?{height:M.height}:{},...M.slope?{slope:M.slope}:{}}}),warnings:[...new Set(i)],open:g,noWalls:x}}function qg(o,e){let t=r=>Math.round(r*100),[n,i]=o[0]<e[0]||o[0]===e[0]&&o[1]<=e[1]?[o,e]:[e,o];return`w_${t(n[0])}_${t(n[1])}_${t(i[0])}_${t(i[1])}`}function xs(o){return{...o,a:o.b,b:o.a,left:o.right,right:o.left,roomLeft:o.roomRight,roomRight:o.roomLeft}}function Zg(o,e,t=new Set){let n=o.slice(),i=!0;for(;i;){i=!1;let r=new Map;n.forEach((s,a)=>{for(let l of[s.a,s.b]){let d=r.get(l);d||r.set(l,d=[]),d.push(a)}});for(let[s,a]of r){if(a.length!==2||t.has(s))continue;let l=n[a[0]],d=n[a[1]],c=l.b!==s&&d.a!==s;if(l.b!==s&&(l=xs(l)),d.a!==s&&(d=xs(d)),l.a===d.b)continue;let u=Ue($e(e[l.b],e[l.a])),h=Ue($e(e[d.b],e[d.a]));if(Math.abs(Xt(u,h))>1e-6||vo(u,h)<=0||l.free||d.free||l.height!==d.height||l.slope||d.slope||l.exterior!==d.exterior||l.roomLeft!==d.roomLeft||l.roomRight!==d.roomRight||Math.abs(l.left-d.left)>1e-9||Math.abs(l.right-d.right)>1e-9)continue;let m={...l,b:d.b,sources:Yg(l.sources,d.sources)},_=c?xs(m):m,b=n.filter((f,y)=>y!==a[0]&&y!==a[1]);b.push(_),n.length=0,n.push(...b),i=!0;break}}return n}function Yg(o,e){let t=o.map(n=>({...n}));for(let n of e){let i=t.find(r=>r.room_id===n.room_id&&r.edge===n.edge&&(Math.abs(r.t1-n.t0)<1e-6||Math.abs(n.t1-r.t0)<1e-6));i?(i.t0=Math.min(i.t0,n.t0),i.t1=Math.max(i.t1,n.t1)):t.push({...n})}return t}function Qg(o,e){let t=new Map;o.forEach((i,r)=>{let s=Ue($e(e[i.b],e[i.a])),a=[[i.a,{key:`${r}:a`,d:s,left:i.left,right:i.right,angle:Math.atan2(s[1],s[0])}],[i.b,{key:`${r}:b`,d:Be(s,-1),left:i.right,right:i.left,angle:Math.atan2(-s[1],-s[0])}]];for(let[l,d]of a){let c=t.get(l);c||t.set(l,c=[]),c.push(d)}});let n=new Map;for(let[i,r]of t){let s=e[i];r.sort((d,c)=>d.angle-c.angle);let a=d=>({left:tt(s,Be(ks(d.d),d.left)),right:tt(s,Be(Nc(d.d),d.right))});for(let d of r)n.set(d.key,a(d));if(r.length<2)continue;let l=4*Math.max(...r.map(d=>Math.max(d.left,d.right)))+1e-9;for(let d=0;d<r.length;d++){let c=r[d],u=r[(d+1)%r.length],h=tt(s,Be(ks(c.d),c.left)),m=tt(s,Be(Nc(u.d),u.right)),_=Xt(c.d,u.d);if(Math.abs(_)<1e-4)continue;let b=Xt($e(m,h),u.d)/_,f=tt(h,Be(c.d,b));bo($e(f,s))>l||(n.get(c.key).left=f,n.get(u.key).right=f)}}return n}function Xg(o,e){let t=o.filter((i,r)=>bo($e(i,o[(r+1)%o.length]))>e),n=!0;for(;n&&t.length>3;){n=!1;for(let i=0;i<t.length;i++){let r=t[(i+t.length-1)%t.length],s=t[i],a=t[(i+1)%t.length],l=$e(s,r),d=$e(a,s);if(Math.abs(Xt(Ue(l),Ue(d)))<1e-7&&vo(l,d)>0){t=t.filter((c,u)=>u!==i),n=!0;break}}}return t}function Pn(o,e,t){let n=o.points[e],i=o.points[(e+1)%o.points.length],r=Ue($e(i,n));return tt(n,Be(r,t))}function Vc(o,e){let t=$e(o.b,o.a),n=ks(Ue(t)),i=a=>e.some(l=>l.points.length>=3&&V(a,l.points)),r=0,s=0;for(let a of[.2,.5,.8]){let l=tt(o.a,Be(t,a));i(tt(l,Be(n,o.left+.2)))&&r++,i($e(l,Be(n,o.right+.2)))&&s++}return{left:r,right:s}}function Jg(o,e){let{left:t,right:n}=Vc(o,e);return t>=2&&n===0?!0:n>=2&&t===0?!1:null}function Kc(o,e,t,n){let i=o.wall?t.find(s=>s.id===o.wall):void 0;if(!i||Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1])<.05)return!1;let r=(i.thickness??n)/2;return Jg({a:i.a,b:i.b,left:r,right:r},e)===!1}function $s(o,e,t){if(o.wall){let i=t.find(a=>a.id===o.wall);if(!i||Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1])<.05)return null;let r=Ue($e(i.b,i.a));return{room:{id:o.room_id,name:"",area_id:null,points:[i.a,i.b,tt(i.a,[-r[1],r[0]])]},edge:0}}let n=e.find(i=>i.id===o.room_id);return n&&o.edge<n.points.length?{room:n,edge:o.edge}:null}function e_(o,e,t){if(!e.wall)return t_(o,t.room,t.edge,e.offset);let n=o.find(r=>r.free===e.wall);if(!n)return null;let i=Pn(t.room,0,e.offset);return{wall:n,s:vo($e(i,n.a),Ue($e(n.b,n.a)))}}function Gc(o,e,t,n){if(e.wall){let r=o.find(l=>l.free===e.wall);if(!r)return!0;let{left:s,right:a}=Vc(r,t);return!(s>=2&&a>=2)}let i=$s(e,t,n);return(i&&e_(o,e,i)?.wall.exterior)??!0}function t_(o,e,t,n){for(let i of o){if(!i.sources.find(a=>a.room_id===e.id&&a.edge===t&&n>=a.t0-1e-6&&n<=a.t1+1e-6))continue;let s=Pn(e,t,n);return{wall:i,s:vo($e(s,i.a),Ue($e(i.b,i.a)))}}return null}function Uc(o,e,t,n){let i=e.rotation*Math.PI/180,r=[-Math.sin(i),Math.cos(i)],s=Math.max(.005,e.d),a=null;for(let d of o){let c=Math.hypot(d.b[0]-d.a[0],d.b[1]-d.a[1]);if(c<.05)continue;let u=[(d.b[0]-d.a[0])/c,(d.b[1]-d.a[1])/c],h=(e.x-d.a[0])*u[0]+(e.z-d.a[1])*u[1];if(h<-.02||h>c+.02)continue;let m=[-u[1],u[0]],_=(e.x-d.a[0])*m[0]+(e.z-d.a[1])*m[1],b=r[0]*m[0]+r[1]*m[1]>=0?1:-1;if(Math.abs(r[0]*m[0]+r[1]*m[1])<.5)continue;let f=b>0?d.left:-d.right,y=_>-d.right-1e-4&&_<d.left+1e-4,$=Math.abs(_-(f+b*(s/2)));if(!y&&$>.03||a&&$>=a.off)continue;let k=d.a[0]+u[0]*h,v=d.a[1]+u[1]*h,g=y?f+b*(s/2):_,x=d.slope?Bc(d.slope,e.x,e.z):Math.min(t,d.height??t);a={x:k+m[0]*g,z:v+m[1]*g,top:x,off:$}}if(!a)return{x:e.x,z:e.z,y:n};let l=e.mount_y==null?Math.max(.02,Math.min(n,a.top-.1,a.top-e.h-.02)):n;return{x:a.x,z:a.z,y:l}}var dt=Math.PI/180;function En(o){let e=o.rotation??0;if(!e||o.points&&o.points.length>=3)return null;let t=e*dt;return{p:o.pivot??[(o.x0+o.x1)/2,(o.z0+o.z1)/2],c:Math.cos(t),s:Math.sin(t)}}function je(o,e,t=!1){if(!o)return e;let n=e[0]-o.p[0],i=e[1]-o.p[1],r=t?-o.s:o.s;return[o.p[0]+n*o.c-i*r,o.p[1]+n*r+i*o.c]}function ct(o){let e=Math.min(o.x0,o.x1),t=Math.max(o.x0,o.x1),n=Math.min(o.z0,o.z1),i=Math.max(o.z0,o.z1),r=En(o),s=o.axis==="x"?(l,d)=>[l,o.flip?i-d:n+d]:(l,d)=>[o.flip?t-d:e+d,l],a=r?(l,d)=>je(r,s(l,d)):s;return o.axis==="x"?{u0:e,u1:t,w:i-n,at:a}:{u0:n,u1:i,w:t-e,at:a}}function n_(o,e,t,n=1e-6){let[i,r]=nu(o,e,t),s=ct({...o,rotation:0});return i>=s.u0-n&&i<=s.u1+n&&r>=-n&&r<=s.w+n}function zn(o){let e=ct(o).w,t=o.eave_a,n=o.eave_b,i=Math.tan(Math.min(80,Math.max(0,o.pitch_a))*dt),r=Math.tan(Math.min(80,Math.max(0,o.pitch_b))*dt);if(o.shape==="flat"||o.shape==="parapet")return{vr:e/2,rh:t,y:()=>t};if(o.shape==="pent")return{vr:e,rh:t+e*i,y:l=>t+l*i};if(o.shape==="mansard"){let l=eu(e,t,n,i,r,Jc(o));return{vr:l.vr,rh:l.rh,y:l.y}}let s=i+r>1e-6?Math.min(e,Math.max(0,(n-t+e*r)/(i+r))):e/2,a=t+s*i;return{vr:s,rh:a,y:l=>l<=s?t+l*i:n+(e-l)*r}}function Ss(o){let e=o.settings.roof;return e.type===void 0||e.type==="custom"?e.sections??[]:[]}var Zc=.14,jc=.03;function Yc(o,e){return!o.open&&Math.min(o.base,o.eave_a,o.eave_b)<e-.05}function Ms(o,e){return zn(o).rh-Zc>e+.01}function o_(o,e,t,n){for(let i=0;i<o.length;i++){let[r,s]=o[i],[a,l]=o[(i+1)%o.length],[d,c]=[a-r,l-s],u=d*d+c*c,h=u<1e-12?0:Math.max(0,Math.min(1,((e-r)*d+(t-s)*c)/u));if(Math.hypot(e-r-d*h,t-s-c*h)<=n)return!0}return!1}function Qc(o,e,t,n){let i=null,r=[],s=[],a=Math.max(0,o.settings.roof.overhang??0),l=Ss(o);for(let c of l){if(c.open||n!==void 0&&!Ms(c,n))continue;let u=c.points&&c.points.length>=3?null:c.overhang_sides??null,h=E=>typeof u?.[E]=="number"?Math.max(0,u[E]):null,[m,_]=nu(c,e,t),b=ct({...c,rotation:0}),f=1e-6,[y,$,k,v]=[b.u0-(h(2)??0),b.u1+(h(3)??0),-(h(0)??0),b.w+(h(1)??0)],g=Math.max(y-m,m-$,k-_,_-v),x=!!c.points&&c.points.length>=3;if(g>jc||x&&!V([e,t],c.points)&&!o_(c.points,e,t,jc))continue;let S=c.shape==="flat"||c.shape==="parapet",I=Math.max(0,c.overhang??a),[z,A]=[Math.min($,Math.max(y,m)),Math.min(v,Math.max(k,_))],M=((S?null:c_(d_(c,{a:h(0)??I,b:h(1)??I,u0:h(2)??I,u1:h(3)??I}),z,A))??zn(c).y(A))-(S?0:Zc);g>f&&!x?r.push({s:c,y:M}):(i=i===null?M:Math.max(i,M),s.push(c))}let d=null;if(i!==null)for(let{s:c,y:u}of r){if(d!==null&&u<=d)continue;let h=Ps(l,c);h&&s.includes(h)||(d=u)}return i!==null&&d!==null&&d>i?d:i}function Xc(o,e){let t=o.length;if(t<3||Math.abs(e)<1e-9)return o.map(r=>[r[0],r[1]]);let n=$t(o)>=0?1:-1,i=[];for(let r=0;r<t;r++){let s=o[(r+t-1)%t],a=o[r],l=o[(r+1)%t],d=qc([a[0]-s[0],a[1]-s[1]]),c=qc([l[0]-a[0],l[1]-a[1]]),u=[d[1]*n,-d[0]*n],h=[c[1]*n,-c[0]*n],m=u[0]+h[0],_=u[1]+h[1],b=Math.hypot(m,_);if(b<1e-6){i.push([a[0]+u[0]*e,a[1]+u[1]*e]);continue}let f=(m*u[0]+_*u[1])/b,y=Math.min(4,1/Math.max(.25,f));i.push([a[0]+m/b*e*y,a[1]+_/b*e*y])}return i}function qc(o){let e=Math.hypot(o[0],o[1])||1;return[o[0]/e,o[1]/e]}function _i(o,e){if(o.points&&o.points.length>=3)return Xc(o.points,e);let t=Math.min(o.x0,o.x1)-e,n=Math.max(o.x0,o.x1)+e,i=Math.min(o.z0,o.z1)-e,r=Math.max(o.z0,o.z1)+e,s=En(o);return[[t,i],[n,i],[n,r],[t,r]].map(a=>je(s,a))}function i_(o){let e=o.map(n=>n[0]),t=o.map(n=>n[1]);return{x0:Math.min(...e),z0:Math.min(...t),x1:Math.max(...e),z1:Math.max(...t)}}var r_=30,s_=5,a_=60;function l_(o){let e=o.pitch_upper;return typeof e=="number"&&Number.isFinite(e)?Math.min(a_,Math.max(s_,e)):r_}function Jc(o){return Math.tan(l_(o)*dt)}function eu(o,e,t,n,i,r){let s=Math.min(o*.3,n>1e-6?2.4/n:o*.3),a=Math.min(o*.3,i>1e-6?2.4/i:o*.3),l=e+s*n,d=t+a*i,c=Math.min(o-a,Math.max(s,(d-l+r*(o-a+s))/(2*r))),u=l+(c-s)*r;return{vla:s,vlb:a,yla:l,ylb:d,vr:c,rh:u,y:m=>m<=s?e+m*n:m<=c?l+(m-s)*r:m<=o-a?d+(o-a-m)*r:t+(o-m)*i}}function d_(o,e){let t=ct(o),n=zn(o),i=t.w,r=Math.max(0,e.a),s=Math.max(0,e.b),a=t.u0-Math.max(0,e.u0),l=t.u1+Math.max(0,e.u1),d=(O,N)=>[O,N,n.y(N)],c=d(a,-r),u=d(l,-r),h=d(l,i+s),m=d(a,i+s),_=Math.tan(Math.min(80,Math.max(0,o.pitch_a))*dt),b=Math.tan(Math.min(80,Math.max(0,o.pitch_b))*dt);if(o.shape==="pent"){let O=[c,u,h,m],N=[[0,n.y(0)],[i,n.y(i)]];return{faces:[O],rim:O,ridges:[[h,m]],gable:N,gables:[N,N]}}if(o.shape==="pyramid"){let O=[(t.u0+t.u1)/2,n.vr,n.rh];return{faces:[[c,u,O],[u,h,O],[h,m,O],[m,c,O]],rim:[c,u,h,m],ridges:[[c,O],[m,O],[u,O],[h,O]],gable:null,gables:[null,null]}}if(o.shape==="mansard"){let O=eu(i,o.eave_a,o.eave_b,_,b,Jc(o)),N=[[0,n.y(0)],[O.vla,O.yla],[O.vr,O.rh],[i-O.vlb,O.ylb],[i,n.y(i)]],X=[a,O.vla,O.yla],C=[l,O.vla,O.yla],ee=[a,i-O.vlb,O.ylb],te=[l,i-O.vlb,O.ylb],ve=[a,O.vr,O.rh],Ce=[l,O.vr,O.rh];return{faces:[[c,u,C,X],[X,C,Ce,ve],[ve,Ce,te,ee],[ee,te,h,m]],rim:[c,u,C,Ce,te,h,m,ee,ve,X],ridges:[[ve,Ce],[X,C],[ee,te]],gable:N,gables:[N,N]}}let[f,y]=Ts(o)??["gable","gable"],$=Is(o,[f,y]),k=f==="gable"?[a,n.vr,n.rh]:[t.u0+$.d0,n.vr,n.rh],v=y==="gable"?[l,n.vr,n.rh]:[t.u1-$.d1,n.vr,n.rh],g=[a,$.vah,$.yh],x=[a,$.vbh,$.yh],S=[l,$.vah,$.yh],I=[l,$.vbh,$.yh],z=f==="halfhip",A=y==="halfhip",F=[[c,u,...A?[S]:[],v,k,...z?[g]:[]],[k,v,...A?[I]:[],h,m,...z?[x]:[]]];f==="hip"&&F.push([m,c,k]),z&&F.push([x,g,k]),y==="hip"&&F.push([u,h,v]),A&&F.push([S,I,v]);let M=[c,u,...y==="gable"?[v]:A?[S,I]:[],h,m,...f==="gable"?[k]:z?[x,g]:[]],E=[[k,v]];f==="hip"&&E.push([c,k],[m,k]),z&&E.push([g,k],[x,k]),y==="hip"&&E.push([u,v],[h,v]),A&&E.push([S,v],[I,v]);let D=[[0,n.y(0)],[n.vr,n.rh],[i,n.y(i)]],H=[[0,n.y(0)],[$.vah,$.yh],[$.vbh,$.yh],[i,n.y(i)]],W=O=>O==="gable"?D:O==="halfhip"?H:null,Z=[W(f),W(y)];return{faces:F,rim:M,ridges:E,gable:Z[0]??Z[1],gables:Z}}function Ts(o){if(o.shape!=="gable"&&o.shape!=="hip"&&o.shape!=="halfhip")return null;let e=o.shape,t=n=>n==="gable"||n==="hip"||n==="halfhip"?n:e;return[t(o.end_u0),t(o.end_u1)]}function Is(o,e){let t=ct(o),n=zn(o),i=t.w,r=Math.tan(Math.min(80,Math.max(0,o.pitch_a))*dt),s=Math.tan(Math.min(80,Math.max(0,o.pitch_b))*dt),a=t.u1-t.u0,l=e[0]!=="gable"&&e[1]!=="gable"?a/2:a,d=Math.min(n.y(0),n.y(i)),c=d+(n.rh-d)*.55,u=r>1e-6?Math.min(n.vr,(c-o.eave_a)/r):n.vr,h=s>1e-6?Math.max(n.vr,i-(c-o.eave_b)/s):n.vr,m=Math.min(l,Math.min(n.vr,i-n.vr)||i/2),_=Math.min(l-.1,(n.rh-c)/Math.max(.2,r)),b=f=>f==="hip"?m:f==="halfhip"?_:0;return{d0:b(e[0]),d1:b(e[1]),yh:c,vah:u,vbh:h}}function c_(o,e,t){let n=null;for(let i of o.faces){if(!V([e,t],i.map($=>[$[0],$[1]])))continue;let[r,s]=i,a=i.slice(2).find($=>Math.abs((s[0]-r[0])*($[1]-r[1])-(s[1]-r[1])*($[0]-r[0]))>1e-9);if(!a)continue;let l=s[0]-r[0],d=s[2]-r[2],c=s[1]-r[1],u=a[0]-r[0],h=a[2]-r[2],m=a[1]-r[1],_=d*m-c*h,b=c*u-l*m,f=l*h-d*u;if(Math.abs(b)<1e-9)continue;let y=r[2]-(_*(e-r[0])+f*(t-r[1]))/b;n=n===null?y:Math.min(n,y)}return n}function tu(o,e,t){let n=e*dt,i={p:t,c:Math.cos(n),s:Math.sin(n)};if(o.points&&o.points.length>=3)return{...o,points:o.points.map(c=>je(i,c)),...i_(o.points.map(c=>je(i,c)))};let r=o.pivot??[(o.x0+o.x1)/2,(o.z0+o.z1)/2],s=je(i,r),a=s[0]-r[0],l=s[1]-r[1],d=(((o.rotation??0)+e)%360+360)%360;return d>180&&(d-=360),{...o,x0:o.x0+a,x1:o.x1+a,z0:o.z0+l,z1:o.z1+l,pivot:s,rotation:Math.abs(d)<1e-9?0:d}}function nu(o,e,t){let[n,i]=je(En(o),[e,t],!0),r=Math.min(o.x0,o.x1),s=Math.max(o.x0,o.x1),a=Math.min(o.z0,o.z1),l=Math.max(o.z0,o.z1);return o.axis==="x"?[n,o.flip?l-i:i-a]:[i,o.flip?s-n:n-r]}function Ps(o,e){let[t,n]=je(En(e),[(e.x0+e.x1)/2,(e.z0+e.z1)/2]),i=s=>Math.abs((s.x1-s.x0)*(s.z1-s.z0)),r=null;for(let s of o)s===e||s.dormer||s.open||s.shape==="flat"||s.shape==="parapet"||i(s)<i(e)*1.5||n_(s,t,n)&&(!r||i(s)<i(r))&&(r=s);return r}function ou(o,e,t){let n=ct(e),i=o.floors.flatMap(b=>b.rooms.filter(f=>f.points.length>=3&&b.elevation+b.height>e.base+.05)),r=o.settings.wall_exterior,s=i.map(b=>Xc(b.points,Math.max(r,...(b.wall_thickness??[]).map(f=>f??0))+.01)),a=.35,l=(b,f)=>{if(i.some($=>V(b(a),$.points)))return!0;let y=b(-Math.min(.3,f/2));return s.some($=>!V(y,$)&&[.05,.2,a].some(k=>V(b(k),$)))},d=[.15,.5,.85],c=d.map(b=>n.u0+(n.u1-n.u0)*b),u=d.map(b=>n.w*b),h=b=>b==="a"?c.some(f=>l(y=>n.at(f,-y),n.w)):b==="b"?c.some(f=>l(y=>n.at(f,n.w+y),n.w)):b==="u0"?u.some(f=>l(y=>n.at(n.u0-y,f),n.u1-n.u0)):u.some(f=>l(y=>n.at(n.u1+y,f),n.u1-n.u0)),m=e.overhang_sides??null,_=(b,f)=>{let y=m?.[b];return typeof y=="number"?Math.max(0,y):h(f)?0:t};return{a:_(0,"a"),b:_(1,"b"),u0:_(2,"u0"),u1:_(3,"u1")}}function iu(o,e){let t=o.floors.filter(i=>i.rooms.length>0).sort((i,r)=>i.elevation-r.elevation),n=[...t].reverse().filter(i=>i.elevation<e.base-.05);if(e.x0!==void 0&&e.z0!==void 0&&e.x1!==void 0&&e.z1!==void 0){let i=_i({x0:e.x0,z0:e.z0,x1:e.x1,z1:e.z1,points:e.points,rotation:e.rotation,pivot:e.pivot},0),r=i.reduce((u,h)=>u+h[0],0)/i.length,s=i.reduce((u,h)=>u+h[1],0)/i.length,a=[[r,s],...i.map(u=>[r+(u[0]-r)*.6,s+(u[1]-s)*.6])],l=u=>u.rooms.some(h=>h.points.length>=3&&a.some(m=>V(m,h.points))),d=t.find(u=>Math.abs(u.elevation-e.base)<=.05&&l(u));if(d)return d;let c=n.length>1?n.find(l):void 0;if(c)return c}return n[0]??t[0]}function ru(o,e=t=>`roof_${t+1}`){let t=o.settings.roof?.pitch??35,n=o.settings.wall_exterior,i=o.floors.filter(l=>l.rooms.some(d=>d.points.length>=3)).sort((l,d)=>d.elevation-l.elevation),r=[],s=[],a=l=>Math.round(l*1e3)/1e3;for(let l of i){let d=l.rooms.filter(k=>k.points.length>=3),c=[...new Set(d.flatMap(k=>k.points.map(v=>a(v[0]))))].sort((k,v)=>k-v),u=[...new Set(d.flatMap(k=>k.points.map(v=>a(v[1]))))].sort((k,v)=>k-v),h=c.length-1,m=u.length-1,_=(k,v)=>k.some(g=>V(v,g.points)),b=[];for(let k=0;k<m;k++){b.push([]);for(let v=0;v<h;v++){let g=[(c[v]+c[v+1])/2,(u[k]+u[k+1])/2];b[k].push(_(d,g)&&!_(s,g))}}let f=b.map(k=>k.map(()=>!1)),y=(k,v)=>b[v][k]&&!f[v][k],$=l.elevation+l.height;for(let k=0;k<m;k++)for(let v=0;v<h;v++){if(!y(v,k))continue;let g=v;for(;g+1<h&&y(g+1,k);)g++;let x=k;for(;x+1<m&&Array.from({length:g-v+1},(F,M)=>y(v+M,x+1)).every(Boolean);)x++;for(let F=k;F<=x;F++)for(let M=v;M<=g;M++)f[F][M]=!0;let S=c[v]-n,I=c[g+1]+n,z=u[k]-n,A=u[x+1]+n;Math.min(I-S,A-z)<.8||r.push({id:e(r.length),x0:a(S),z0:a(z),x1:a(I),z1:a(A),shape:"gable",axis:I-S>=A-z?"x":"z",eave_a:a($),eave_b:a($),pitch_a:t,pitch_b:t,base:a($),overhang:null})}s.push(...d)}return r}var vi=Math.PI/180,u_=1.13,h_=1.72,wi=.025,Jt=.07,su=.25;function yo(o,e){let t=[];for(let n of o.floors){if(e&&n.id!==e)continue;let{walls:i}=lt(n.rooms,{exterior:o.settings.wall_exterior,interior:o.settings.wall_interior},n.walls??[]);for(let r of i){if(!r.exterior&&!r.free)continue;let s=r.b[0]-r.a[0],a=r.b[1]-r.a[1],l=Math.hypot(s,a);if(l<.5)continue;let d=a/l,c=-s/l,u=Math.min(n.height,r.height??n.height),h=r.sources.find(b=>b.room_id===r.roomLeft)?.edge??null,m={floorId:n.id,room:r.roomLeft,edge:h,free:!!r.free},_=(b,f,y,$)=>t.push({key:b,section:null,side:"top",flat:!1,o:f,eu:y,es:[0,1,0],n:$,lu:l,ls:u,pitch:90,span:()=>[0,l],facing:[$[0],$[2]],wall:m});_(`wall:${n.id}:${r.id}`,[r.a[0]+d*r.right,n.elevation,r.a[1]+c*r.right],[s/l,0,a/l],[d,0,c]),r.free&&_(`wall:${n.id}:${r.id}:back`,[r.b[0]-d*r.left,n.elevation,r.b[1]-c*r.left],[-s/l,0,-a/l],[-d,0,-c])}}return t}var au="ground";function m_(o){let e=[...o.floors.filter(t=>t.rooms.some(n=>n.points.length>=3))].sort((t,n)=>t.elevation-n.elevation);return e.find(t=>t.elevation>-.5)??e[0]??o.floors[0]??null}function p_(o,e){let t=(e.rotation??0)*Math.PI/180,n=[Math.cos(t),0,Math.sin(t)],i=[-Math.sin(t),0,Math.cos(t)],r=m_(o),s=n[0]*e.u+i[0]*e.v,a=n[2]*e.u+i[2]*e.v,l=r?r.elevation+(e.base!=null?e.base:st(r,s,a)):e.base??0;return{key:au,section:null,side:"top",flat:!0,o:[0,l,0],eu:n,es:i,n:[0,1,0],lu:1e4,ls:1e4,pitch:0,span:()=>[-1e4,1e4],facing:[i[0],i[2]],unbounded:!0}}function tn(o,e,t=Pt(o)){return e.face===au?p_(o,e):e.face.startsWith("wall:")?yo(o,e.face.split(":")[1]).find(n=>n.key===e.face)??null:t.find(n=>n.key===e.face)??null}function Es(o){return o.floors.filter(t=>t.rooms.some(n=>n.points.length>=3)).sort((t,n)=>n.elevation-t.elevation)[0]??null}function f_(o,e){let t=o.settings.roof?.frame;if(t&&t.length===4&&t.every(r=>Number.isFinite(r)))return t;let n=e.rooms.flatMap(r=>r.points.map(s=>s[0])),i=e.rooms.flatMap(r=>r.points.map(s=>s[1]));return[Math.min(...n),Math.min(...i),Math.max(...n),Math.max(...i)]}function Pt(o){let e=o.settings.roof;if(!e||e.type==="none")return[];if(e.type==="custom")return(e.sections??[]).flatMap(v=>g_(v,ou(o,v,v.overhang??e.overhang)));let t=Es(o);if(!t)return[];let[n,i,r,s]=f_(o,t),a=o.settings.wall_exterior+e.overhang,l=n-a,d=r+a,c=i-a,u=s+a,h=t.elevation+t.height;if(e.type==="flat")return[lu("main",null,l,c,d,u,h+su)];let m=d-l>=u-c,_=e.ridge==="short"?!m:m,b=(_?u-c:d-l)/2,f=b*Math.tan(e.pitch*vi),y=(v,g,x)=>_?[v,h+x,(c+u)/2+g]:[(l+d)/2+g,h+x,v],[$,k]=_?[l,d]:[c,u];return[-1,1].map(v=>bi(`main:${v<0?"a":"b"}`,null,v<0?"a":"b",y($,v*b,0),y(k,v*b,0),y($,0,f),e.pitch,()=>[0,k-$]))}function g_(o,e){let t=ct(o),n=zn(o),i=(k,v,g)=>{let[x,S]=t.at(k,v);return[x,g,S]},r=Math.max(0,e.a),s=Math.max(0,e.b),a=t.u0-Math.max(0,e.u0),l=t.u1+Math.max(0,e.u1),d=l-a;if(o.shape==="flat"||o.shape==="parapet"){let k=ct({...o,rotation:0}),v=k.at(a,-r),g=k.at(l,t.w+s),x=lu(o.id,o.id,Math.min(v[0],g[0]),Math.min(v[1],g[1]),Math.max(v[0],g[0]),Math.max(v[1],g[1]),o.eave_a+su);return o.points&&o.points.length>=3?[{...x,rim:_i(o,o.shape==="parapet"?0:Math.max(0,Math.min(e.a,e.b,e.u0,e.u1)))}]:[b_(x,En(o))]}if(o.shape==="pent")return[bi(`${o.id}:a`,o.id,"a",i(a,-r,n.y(-r)),i(l,-r,n.y(-r)),i(a,t.w+s,n.y(t.w+s)),o.pitch_a,()=>[0,d])];let c=Ts(o),u=c?Is(o,c):null,h=o.shape==="pyramid"||c?.[0]==="hip",m=o.shape==="pyramid"||c?.[1]==="hip",_=o.shape==="pyramid"?(t.u1-t.u0)/2:h?u.d0:0,b=o.shape==="pyramid"?(t.u1-t.u0)/2:m?u.d1:0,f=h?t.u0+_-a:0,y=m?l-(t.u1-b):0,$=[];if(n.vr>.3){let k=Math.hypot(n.vr+r,n.rh-n.y(-r));$.push(bi(`${o.id}:a`,o.id,"a",i(a,-r,n.y(-r)),i(l,-r,n.y(-r)),i(a,n.vr,n.rh),o.pitch_a,v=>[f*(v/k),d-y*(v/k)]))}if(t.w-n.vr>.3){let k=Math.hypot(t.w+s-n.vr,n.rh-n.y(t.w+s));$.push(bi(`${o.id}:b`,o.id,"b",i(l,t.w+s,n.y(t.w+s)),i(a,t.w+s,n.y(t.w+s)),i(l,n.vr,n.rh),o.pitch_b,v=>[y*(v/k),d-f*(v/k)]))}if(h||m){let k=n.y(-r),v=n.y(t.w+s),g=[];h&&g.push([`${o.id}:c`,"c",i(a,t.w+s,v),i(a,-r,k),i(t.u0+_,n.vr,n.rh)]),m&&g.push([`${o.id}:d`,"d",i(l,-r,k),i(l,t.w+s,v),i(t.u1-b,n.vr,n.rh)]);for(let[x,S,I,z,A]of g){let F=__(x,o.id,S,I,z,A);F&&$.push(F)}}return $}function __(o,e,t,n,i,r){let s=wo(en(i,n));if(s<.3)return null;let a=It(en(i,n)),l=en(r,n),d=l[0]*a[0]+l[1]*a[1]+l[2]*a[2],c=[l[0]-a[0]*d,l[1]-a[1]*d,l[2]-a[2]*d],u=wo(c);if(u<.3)return null;let h=It(c),m=It(uu(a,h));m[1]<0&&(m=[-m[0],-m[1],-m[2]]);let _=It([-h[0],0,-h[2]]),b=Math.atan2(h[1],Math.hypot(h[0],h[2]))/vi;return{key:o,section:e,side:t,flat:!1,o:n,eu:a,es:h,n:m,lu:s,ls:u,pitch:b,span:y=>{let $=Math.min(1,Math.max(0,y/u));return[d*$,s-(s-d)*$]},facing:[_[0],_[2]]}}function bi(o,e,t,n,i,r,s,a){let l=It(en(i,n)),d=It(en(r,n)),c=It(uu(l,d));c[1]<0&&(c=[-c[0],-c[1],-c[2]]);let u=It([-d[0],0,-d[2]]);return{key:o,section:e,side:t,flat:!1,o:n,eu:l,es:d,n:c,lu:wo(en(i,n)),ls:wo(en(r,n)),pitch:s,span:a,facing:[u[0],u[2]]}}function b_(o,e){if(!e)return o;let t=a=>{let[l,d]=je({p:[0,0],c:e.c,s:e.s},[a[0],a[2]]);return[l,a[1],d]},[n,i]=je(e,[o.o[0],o.o[2]]),[r,s]=je({p:[0,0],c:e.c,s:e.s},o.facing);return{...o,o:[n,o.o[1],i],eu:t(o.eu),es:t(o.es),n:t(o.n),facing:[r,s]}}function lu(o,e,t,n,i,r,s){let a=i-t>=r-n,l=a?i-t:r-n,d=a?r-n:i-t;return{key:`${o}:top`,section:e,side:"top",flat:!0,o:[t,s,n],eu:a?[1,0,0]:[0,0,1],es:a?[0,0,1]:[1,0,0],n:[0,1,0],lu:l,ls:d,pitch:0,span:()=>[0,l],facing:a?[0,1]:[1,0]}}function zs(o){let e=o.module_w||u_,t=o.module_h||h_;return o.portrait===!1?[t,e]:[e,t]}function du(o){if(o.layout?.length)return o.layout.slice(0,40).map(n=>Math.max(0,Math.min(60,Math.round(n)||0)));let e=Math.max(1,Math.min(40,Math.round(o.rows)||1)),t=Math.max(1,Math.min(60,Math.round(o.cols)||1));return Array.from({length:e},()=>t)}function As(o,e){return o.flat?Math.min(45,Math.max(0,e.tilt??15))*vi:o.wall?Math.min(90,Math.max(0,e.tilt??0))*vi:0}function nn(o,e){let[t,n]=zs(e),i=du(e),r=Math.max(1,...i),a=(i.length-1)*cu(o,e)+n*Math.cos(As(o,e));return[r*t+(r-1)*wi,a]}function cu(o,e){let[,t]=zs(e),n=As(o,e);return o.wall?t*Math.cos(n)+wi:o.flat?t*Math.cos(n)+Math.max(.3,2*t*Math.sin(n)):t+wi}function v_(o,e,t=!1){let[n,i]=zs(e),r=[],s=As(o,e),a=i*Math.cos(s),l=cu(o,e),d=du(e),c=Math.max(1,...d),u=new Set(e.skip??[]),h=!!o.wall&&n>o.lu+1e-6,m=(b,f,y)=>[o.o[0]+o.eu[0]*b+o.es[0]*f+o.n[0]*y,o.o[1]+o.eu[1]*b+o.es[1]*f+o.n[1]*y,o.o[2]+o.eu[2]*b+o.es[2]*f+o.n[2]*y],_=(b,f)=>{if(o.unbounded)return!0;if(f<-1e-6||f>o.ls+1e-6)return!1;let[y,$]=o.span(f);return b>=y-1e-6&&b<=$+1e-6};return d.forEach((b,f)=>{let y=e.align==="right"?c-b:e.align==="center"?(c-b)/2:0;for(let $=0;$<b;$++){let k=`${f}:${$}`,v=u.has(k);if(v&&!t)continue;let g=e.u+($+y)*(n+wi),x=e.v+f*l,S=g+n,I=x+(o.flat||o.wall?a:i);if(h){if(!(_((g+S)/2,x)&&_((g+S)/2,I)))continue}else if(![[g,x],[S,x],[S,I],[g,I]].every(([D,H])=>_(D,H)))continue;if(o.wall&&s>.001){let D=Jt+i*Math.sin(s),[H,W]=e.flip?[D,Jt]:[Jt,D],Z=[m(g,x,H),m(S,x,H),m(S,I,W),m(g,I,W)],O=e.flip?x:I,N=[g+.05,S-.05].map(X=>[m(X,O,0),m(X,O,D)]);r.push({corners:Z,posts:N,cell:k,skipped:v});continue}if(!o.flat){r.push({corners:[m(g,x,Jt),m(S,x,Jt),m(S,I,Jt),m(g,I,Jt)],posts:[],cell:k,skipped:v});continue}let z=.15,A=z+i*Math.sin(s),[F,M]=e.flip?[I,x]:[x,I],E=[m(g,F,z),m(S,F,z),m(S,M,A),m(g,M,A)];r.push({corners:E,posts:[g+.05,S-.05].flatMap(D=>[[m(D,F,0),m(D,F,z)],[m(D,M,0),m(D,M,A)]]),cell:k,skipped:v})}}),r}function en(o,e){return[o[0]-e[0],o[1]-e[1],o[2]-e[2]]}function wo(o){return Math.hypot(o[0],o[1],o[2])}function It(o){let e=wo(o)||1;return[o[0]/e,o[1]/e,o[2]/e]}function uu(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}var w_=.78,y_=1.18;function x_(o){return{id:o.id,face:o.face,u:o.u,v:o.v,rows:1,cols:1,portrait:!0,tilt:0,module_w:o.w||w_,module_h:o.h||y_}}function k_(o,e){let t=v_(o,x_(e))[0];if(!t)return null;let n=i=>[i[0]-o.n[0]*.05,i[1]-o.n[1]*.05,i[2]-o.n[2]*.05];return[n(t.corners[0]),n(t.corners[1]),n(t.corners[2]),n(t.corners[3])]}function Rs(o,e,t){let n=e?k_(e,t):null;if(!n)return null;let i=(n[0][0]+n[2][0])/2,r=(n[0][1]+n[2][1])/2,s=(n[0][2]+n[2][2])/2;for(let a of[...o.floors].sort((l,d)=>d.elevation-l.elevation)){if(a.elevation>r)continue;let l=a.rooms.find(d=>V([i,s],d.points));if(l)return{floor:a,roomId:l.id,corners:n}}return null}function yi(o,e){let t=o.settings.roof?.windows??[];if(!t.length)return[];let n=new Map(Pt(o).map(i=>[i.key,i]));return t.filter(i=>Rs(o,n.get(i.face),i)?.roomId===e)}function hu(o,e){let[t,n]=nn(o,e);return[o.o[0]+o.eu[0]*(e.u+t/2)+o.es[0]*(e.v+n/2),o.o[2]+o.eu[2]*(e.u+t/2)+o.es[2]*(e.v+n/2)]}var $_=new Set(["window","door","opening","garage_door"]),An=null;function S_(o,e,t,n){(!An||An.entities!==o.entities||An.building!==e)&&(An={entities:o.entities,building:e,rooms:new Map});let i=An.rooms.get(n.id);return i||(i=Tn(o,t,n,yi(e,n.id)).shown,An.rooms.set(n.id,i)),i}function Et(o,e,t){let n=t?e.floors.filter(r=>r.id===t):[...e.floors].sort((r,s)=>r.elevation-s.elevation),i=[];for(let r of n)for(let[s,a]of re(r).entries()){if(!a.name?.trim()||a.outdoor&&re(r).findIndex(f=>f.outdoor&&f.area_id===a.area_id&&f.name===a.name)<s)continue;let l=S_(o,e,r,a),d=l.filter(f=>K(f)==="light"&&o.states[f]),c=d.filter(f=>o.states[f].state==="on"),u=l.filter(f=>{let y=o.states[f];return K(f)==="binary"&&y?.state==="on"&&$_.has(String(y.attributes.device_class??""))}).length,h=l.some(f=>K(f)==="media"&&o.states[f]?.state==="playing"),m=Fe(o,r,a,"temperature"),_=m===null?null:Mt(o,m);if(_===null&&a.climate?.temperature!=="none"){let f=l.filter(y=>K(y)==="climate").map(y=>o.states[y]?.attributes.current_temperature).find(y=>typeof y=="number");typeof f=="number"&&(_=f)}let b=Fe(o,r,a,"humidity");i.push({floorId:r.id,roomId:a.id,name:a.name,temp:_,humidity:b,lights:d,lightsOn:c,open:u,playing:h,active:c.length>0||u>0||h})}return i}function mu(o){return o.lightsOn.length?["turn_off",o.lightsOn]:["turn_on",o.lights]}function pu(o,e){return(e.settings.favorites??[]).filter(t=>o.states[t]).map(t=>{let[n,i]=at(t);return{id:t,domain:n,service:i,on:n==="homeassistant"&&o.states[t].state==="on"}})}var Rn=(o,e=4)=>(o.length>e?[...o.slice(0,e),"\u2026"]:o).join(", ");function fu(o){let e=new Set;return o.openings.filter(t=>(t.open||t.tilted)&&!e.has(t.id)&&!!e.add(t.id))}function gu(o,e){let t=[];for(let u of o.alerts)t.push({kind:"alert",level:2,title:u.text,detail:"",targets:[u]});let n=fu(o);if(n.length){let u=n.map(m=>m.tilted?`${m.room} (${e.tilted})`:m.room).filter(Boolean),h=n.map(m=>({entity:m.entity,opening:m.id,floorId:m.floorId,roomId:m.roomId,label:[m.room,m.name,m.tilted?`(${e.tilted})`:""].filter(Boolean).join(" ")}));t.push({kind:"open",level:1,title:e.open(n.length),detail:Rn([...new Set(u)]),targets:h})}if(o.unlocked.length&&t.push({kind:"unlocked",level:1,title:e.unlocked(o.unlocked.length),detail:Rn(o.unlocked.map(u=>u.name)),targets:o.unlocked.map(u=>({entity:u.entity,floorId:u.floorId,roomId:u.roomId,label:u.name})),action:{kind:"lock",entities:o.unlocked.flatMap(u=>u.entity?[u.entity]:[])}}),o.people.length){let u=o.people.filter(b=>b.home),h=o.people.filter(b=>!b.home),m=u.length?`${e.home}: ${Rn(u.map(b=>b.room?`${b.name} (${b.room})`:b.name))}`:e.nobodyHome,_=u.filter(b=>b.roomId).map(b=>({floorId:b.floorId,roomId:b.roomId,label:`${b.name} \xB7 ${b.room}`}));t.push({kind:"people",level:0,title:m,detail:h.length?`${e.away}: ${Rn(h.map(b=>b.name))}`:"",targets:_})}let i=o.household.filter(u=>u.hot),r=o.household.filter(u=>!u.hot);for(let u of i)t.push({kind:"household",level:1,title:u.text,detail:"",targets:u.entity?[{entity:u.entity}]:[]});r.length&&t.push({kind:"household",level:0,title:r[0].text,detail:Rn(r.slice(1).map(u=>u.text),3),targets:[]});let s=o.lights.filter(u=>u.count>0),a=s.reduce((u,h)=>u+h.count,0);if(a){let u=s.flatMap(h=>h.on??[]);t.push({kind:"lights",level:0,title:e.lights(a),detail:Rn(s.map(h=>h.room)),targets:s.map(h=>({floorId:h.floorId,roomId:h.roomId,label:h.count>1?`${h.room} (${h.count})`:h.room})),...u.length?{action:{kind:"lights_off",entities:u}}:{}})}for(let u of o.cars){let h=u.soc!==null?`${Math.round(u.soc)} %`:"",m=u.present?u.charging?e.charging:"":e.carAway;(m||h)&&t.push({kind:"car",level:0,title:u.name,detail:[m,h].filter(Boolean).join(" \xB7 "),targets:[]})}let l=o.energy;if(l&&(l.consumption!==null||l.solar!==null)){let u=[];l.solar!==null&&l.solar>5&&u.push(`${e.energySolar} ${e.watts(l.solar)}`),l.grid!==null&&Math.abs(l.grid)>5&&u.push(`${l.grid<0?e.energyFeed:e.energyGrid} ${e.watts(Math.abs(l.grid))}`),l.soc!==null&&u.push(`${e.battery} ${Math.round(l.soc)} %`),t.push({kind:"energy",level:0,title:l.consumption!==null?`${e.energyUse} ${e.watts(l.consumption)}`:u.shift(),detail:u.join(" \xB7 "),targets:[]})}let d=u=>u.level===2?0:o.away&&u.kind==="people"?1:u.level===1?2:3,c=t.map((u,h)=>({it:u,n:h})).sort((u,h)=>d(u.it)-d(h.it)||u.n-h.n).map(u=>u.it);return c.some(u=>u.level>0)||c.unshift({kind:"calm",level:0,title:e.calm,detail:e.calmDetail,targets:[]}),c}function _u(o){let e=o.filter(r=>r.level===2);if(e.length)return{text:e.length>1?`${e[0].title} (+${e.length-1})`:e[0].title,level:2};let t=o.filter(r=>r.level===1),n=o.find(r=>r.kind==="lights");return t.length?{text:[...t.slice(0,2).map(r=>r.title),...n&&t.length<2?[n.title]:[]].join(" \xB7 "),level:1}:{text:[o.find(r=>r.kind==="calm")?.title??"",n?.title??""].filter(Boolean).join(" \xB7 "),level:0}}function bu(o,e){let t=[];for(let n of fu(o))t.push({kind:"open",title:[n.room,n.name,n.tilted?`(${e.tilted})`:""].filter(Boolean).join(" \xB7 "),target:{entity:n.entity,opening:n.id,floorId:n.floorId,roomId:n.roomId}});for(let n of o.unlocked)t.push({kind:"unlocked",title:n.name,target:{entity:n.entity,floorId:n.floorId,roomId:n.roomId},...n.entity?{action:{kind:"lock",entities:[n.entity]}}:{}});for(let n of o.lights)n.count<=0||t.push({kind:"lights",title:`${n.room} \xB7 ${e.lights(n.count)}`,target:{floorId:n.floorId,roomId:n.roomId},...n.on?.length?{action:{kind:"lights_off",entities:n.on}}:{}});return t}var M_=new Set(["lights","climate","action","link"]);function Fs(o){if(!Array.isArray(o))return[];let e=[];for(let t of o)if(!(!t||typeof t!="object"||!M_.has(String(t.kind)))&&!(t.kind==="action"&&!/^[a-z_]+\.[a-z0-9_]+$/.test(String(t.entity??"")))&&!(t.kind==="link"&&!/^\/[^/]/.test(String(t.path??"")))&&(e.push({kind:t.kind,name:typeof t.name=="string"?t.name.slice(0,24):void 0,icon:typeof t.icon=="string"?t.icon.slice(0,4):void 0,entity:t.entity,path:t.path}),e.length===2))break;return e}function vu(o,e){return[...o].sort((t,n)=>t.elevation-n.elevation).map(t=>{let n=e.filter(i=>i.floorId===t.id);return{id:t.id,name:t.name,rooms:n,lightsOn:n.reduce((i,r)=>i+r.lightsOn.length,0)}}).filter(t=>t.rooms.length>0)}function wu(o,e,t,n,i=[]){let r=o.length===2?o.map(s=>({id:`floor:${s.id}`,label:s.name,badge:s.lightsOn})):o.length?[{id:"rooms",label:"",badge:o.reduce((s,a)=>s+a.lightsOn,0)}]:[];return[{id:"now",label:"",badge:e},...r,...n?[{id:"covers",label:"",badge:t}]:[],...i,{id:"more",label:"",badge:0}]}var T_=5;function yu(o,e=T_){let t=[...o];if(t.length>e){let i=t.filter(r=>r.id.startsWith("floor:"));if(i.length>1){let r=t.indexOf(i[0]);t=t.filter(s=>!s.id.startsWith("floor:")),t.splice(r,0,{id:"rooms",label:"",badge:i.reduce((s,a)=>s+a.badge,0)})}}let n=[];for(;t.length>e;){let i=t.length-2;if(i<1||t[i].id==="rooms"||t[i].id.startsWith("floor:"))break;n.unshift(...t.splice(i,1))}return{bar:t,over:n}}function xu(o,e,t,n){let i=typeof n=="number"&&Number.isFinite(n)?Math.round(n):null;return{entity:o,name:e,position:i,shut:t==="closed"||i===0}}var I_={alert:"\u26A0\uFE0F",open:"\u{1FA9F}",unlocked:"\u{1F513}",people:"\u{1F464}",household:"\u{1F9FA}",lights:"\u{1F4A1}",energy:"\u26A1",car:"\u{1F697}",calm:"\u2705"},P_={open:"\u{1FA9F}",unlocked:"\u{1F513}",lights:"\u{1F4A1}"},Hs=class extends ie{static properties={items:{attribute:!1},stops:{attribute:!1},labels:{attribute:!1},favorites:{attribute:!1},summary:{attribute:!1},mode:{reflect:!0},_open:{state:!0},_step:{state:!0},_did:{state:!0}};constructor(){super(),this.items=[],this.stops=[],this.favorites=[],this.summary={text:"",level:0},this.mode="bar",this._open=null,this._step=0,this._did=0}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}willUpdate(e){e.has("mode")&&(this._open=null,this.mode==="check"&&(this._step=0,this._did=0))}updated(e){if(this.mode==="check"&&(e.has("mode")||e.has("_step"))){let t=this.stops[this._step];t&&this.fire("now-go",t.target)}}tapRow(e,t){if(e.targets.length){if(e.targets.length===1)return this.fire("now-go",e.targets[0]);this._open=this._open===t?null:t}}actLabel(e){return e.kind==="lock"?this.labels.lock:this.labels.lightsOff}renderBar(){return p`<button class="bar level${this.summary.level}" @click=${()=>this.fire("now-mode","page")}>
      <span class="dot" aria-hidden="true"></span>
      <span class="sum">${this.summary.text}</span>
      <span class="go" aria-hidden="true">›</span>
    </button>`}renderPage(){return p`<header>
        <b>${this.labels.title}</b>
        <button class="x" aria-label=${this.labels.close} @click=${()=>this.fire("now-mode","bar")}>✕</button>
      </header>
      ${this.favorites.length?p`<div class="favs">${this.favorites.map(e=>p`<button @click=${()=>this.fire("now-fav",e.entity)}>★ ${e.name}</button>`)}</div>`:w}
      <ul>
        ${this.items.map((e,t)=>{let n=e.targets.length>1,i=this._open===t;return p`<li class="level${e.level}">
            <div class="line">
              <button class="row" ?disabled=${!e.targets.length} aria-expanded=${n?i:w} @click=${()=>this.tapRow(e,t)}>
                <span class="icon" aria-hidden="true">${I_[e.kind]}</span>
                <span class="text"><b>${e.title}</b>${e.detail?p`<small>${e.detail}</small>`:w}</span>
                ${e.targets.length?p`<span class="go" aria-hidden="true">${n?i?"\u25BE":"\u25B8":"\u203A"}</span>`:w}
              </button>
              ${e.action?p`<button class="act" @click=${()=>this.fire("now-act",e.action)}>${this.actLabel(e.action)}</button>`:w}
            </div>
            ${n&&i?p`<div class="places">
                  ${e.targets.map(r=>p`<button class="place" @click=${()=>this.fire("now-go",r)}>${r.label??""}<span aria-hidden="true">›</span></button>`)}
                </div>`:w}
          </li>`})}
      </ul>
      <footer>
        <button class="check" @click=${()=>this.fire("now-mode","check")}>
          <b>🚪 ${this.labels.check}</b>
          <small>${this.labels.checkHint}</small>
        </button>
      </footer>`}renderCheck(){let e=this.stops[this._step],t=p`<button class="x" aria-label=${this.labels.close} @click=${()=>this.fire("now-mode","bar")}>✕</button>`;if(!e)return p`<div class="card">
        <div class="card-top"><b>✅ ${this.stops.length?this.labels.checkDone:this.labels.checkNothing}</b>${t}</div>
        <div class="card-btns"><button class="primary" @click=${()=>this.fire("now-mode","bar")}>${this.labels.done}</button></div>
      </div>`;let n=()=>this._step+=1,i=this.stops.slice(this._step).filter(s=>s.kind==="lights"&&s.action),r=e.kind==="lights"&&i.length>1?[...new Set(i.flatMap(s=>s.action.entities))]:null;return p`<div class="card">
      <div class="card-top">
        <span class="icon" aria-hidden="true">${P_[e.kind]}</span>
        <span class="text"><b>${e.title}</b><small>${this._step+1} / ${this.stops.length}${e.kind==="open"?p` · ${this.labels.windowHint}`:w}</small></span>
        ${t}
      </div>
      <div class="card-btns">
        ${e.action?p`<button
              class="primary"
              @click=${()=>{this.fire("now-act",e.action),this._did+=1,n()}}
            >
              ${this.actLabel(e.action)}
            </button>`:w}
        <button @click=${n}>${this.labels.next}</button>
      </div>
      ${r?p`<div class="card-btns">
            <button
              @click=${()=>{this.fire("now-act",{kind:"lights_off",entities:r}),this._step=this.stops.length}}
            >
              ${this.labels.allLightsOff.replace("{n}",String(r.length))}
            </button>
          </div>`:w}
    </div>`}render(){return this.mode==="page"?this.renderPage():this.mode==="check"?this.renderCheck():this.renderBar()}static styles=se`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 0;
      color: #e8f0ff;
      font: 14px/1.3 var(--m3d-font, system-ui, sans-serif);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    /* ---- the line under the house */
    .bar {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      min-height: 44px;
      padding: 8px 14px;
      background: #0e1626;
      border: 1px solid rgba(120, 160, 255, 0.25);
      border-radius: 999px;
      text-align: left;
    }
    .dot {
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #3ddc84;
    }
    .level1 .dot {
      background: #ffb547;
    }
    .level2 .dot {
      background: #ff5a5a;
    }
    .bar.level2 {
      border-color: #ff5a5a;
    }
    .sum {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 600;
    }
    .go {
      flex: none;
      opacity: 0.6;
    }
    /* ---- the page */
    :host([mode="page"]) {
      background: #0b1220;
    }
    header {
      display: flex;
      align-items: center;
      padding: 14px 10px 8px 18px;
    }
    header b {
      flex: 1;
      font-size: 19px;
    }
    .x {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: none;
      border: 0;
      font-size: 18px;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0 10px;
      overflow-y: auto;
      overscroll-behavior: contain;
      flex: 1;
      min-height: 0;
    }
    li {
      border-radius: 14px;
      margin-bottom: 6px;
      background: #121c30;
    }
    li.level2 {
      background: rgba(255, 70, 70, 0.18);
    }
    .line {
      display: flex;
      align-items: center;
      gap: 6px;
      padding-right: 8px;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      min-width: 0;
      min-height: 56px;
      padding: 10px 6px 10px 12px;
      background: none;
      border: 0;
      text-align: left;
    }
    .row:disabled {
      cursor: default;
    }
    .icon {
      flex: none;
      width: 28px;
      text-align: center;
      font-size: 19px;
    }
    .text {
      flex: 1;
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    .text b {
      font-weight: 600;
      font-size: 15px;
    }
    .text small {
      opacity: 0.75;
      font-size: 13px;
    }
    .level2 .text b {
      color: #ff9a9a;
    }
    .level1 .text b {
      color: #ffc46b;
    }
    .act {
      flex: none;
      min-height: 40px;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid #00e5ff;
      background: rgba(0, 229, 255, 0.12);
      color: #7df3ff;
      font-weight: 600;
    }
    .places {
      display: grid;
      gap: 2px;
      padding: 0 8px 8px 50px;
    }
    .place {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      min-height: 40px;
      align-items: center;
      padding: 6px 10px;
      border-radius: 10px;
      background: rgba(120, 160, 255, 0.1);
      border: 0;
      text-align: left;
    }
    footer {
      padding: 8px 10px calc(10px + env(safe-area-inset-bottom, 0px));
    }
    .check {
      display: grid;
      gap: 2px;
      width: 100%;
      padding: 12px 16px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: #16233c;
      text-align: left;
    }
    .check b {
      font-size: 15px;
    }
    .check small {
      opacity: 0.75;
    }
    .favs {
      display: flex;
      gap: 8px;
      padding: 0 10px 10px;
      overflow-x: auto;
    }
    .favs button {
      flex: none;
      min-height: 46px;
      padding: 8px 16px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: #16233c;
      font-weight: 600;
    }
    /* ---- the house check */
    .card {
      background: #0e1626;
      border: 1px solid rgba(120, 160, 255, 0.3);
      border-radius: 16px;
      padding: 8px 8px 10px 12px;
    }
    .card-top {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .card-top > b {
      flex: 1;
      font-size: 15px;
      padding: 6px 0;
    }
    .card-btns {
      display: flex;
      gap: 8px;
      padding: 6px 4px 0 0;
    }
    .card-btns button {
      flex: 1;
      min-height: 44px;
      border-radius: 999px;
      border: 1px solid rgba(120, 160, 255, 0.35);
      background: #16233c;
      font-weight: 600;
    }
    .card-btns .primary {
      border-color: #00e5ff;
      background: #00e5ff;
      color: #06101c;
    }
  `};customElements.get("m3d-now-list")||customElements.define("m3d-now-list",Hs);var E_={now:"\u25CF",rooms:"\u25A6",covers:"\u25A4",more:"\u22EF"},Ds=class extends ie{static properties={slots:{attribute:!1},floors:{attribute:!1},covers:{attribute:!1},more:{attribute:!1},group:{attribute:!1},labels:{attribute:!1},sheet:{},floorId:{},active:{},level:{type:Number},attention:{},roomId:{}};constructor(){super(),this.slots=[],this.floors=[],this.covers=[],this.more=[],this.group=null,this.sheet=null,this.floorId=null,this.active=null,this.level=0,this.attention="",this.roomId=null}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}slotLabel(e){return e.label||(e.id==="now"?this.labels.now:e.id==="rooms"?this.labels.rooms:e.id==="covers"?this.labels.covers:this.labels.more)}renderRooms(){let e=this.floors.find(t=>t.id===this.floorId)??this.floors[0];return e?p`${this.floors.length>1&&this.slots.some(t=>t.id==="rooms")?p`<div class="tabs">${this.floors.map(t=>p`<button aria-pressed=${t.id===e.id} @click=${()=>this.fire("nav-floor",t.id)}>${t.name}</button>`)}</div>`:w}
      <div class="tiles">
        <button class="tile whole" @click=${()=>this.fire("nav-room",{floorId:e.id,roomId:null})}><b>${this.labels.wholeFloor}</b><small>${e.name}</small></button>
        ${e.rooms.map(t=>p`<button class="tile ${t.active?"on":""}" aria-pressed=${t.roomId===this.roomId} @click=${()=>this.fire("nav-room",{floorId:t.floorId,roomId:t.roomId})}>
            <b>${t.name}</b>
            <small>${t.temp!==null?`${t.temp.toLocaleString(void 0,{maximumFractionDigits:1})}\xB0`:""}</small>
            <span class="marks">
              ${t.lightsOn.length?p`<span class="mark light">💡 ${t.lightsOn.length}</span>`:w} ${t.open?p`<span class="mark open">🪟 ${t.open}</span>`:w}
              ${t.playing?p`<span class="mark">♪</span>`:w}
            </span>
          </button>`)}
      </div>`:w}renderCovers(){let e=(t,n)=>this.fire("nav-cover",{entities:t,service:n});return p`${this.covers.map(t=>p`<section>
        <header>
          <b>${t.name}</b>
          <button @click=${()=>e(t.items.map(n=>n.entity),"open_cover")}>▲ ${this.labels.allUp}</button>
          <button @click=${()=>e(t.items.map(n=>n.entity),"close_cover")}>▼ ${this.labels.allDown}</button>
        </header>
        ${t.items.map(n=>p`<div class="cover">
            <span class="name">${n.name}</span>
            <span class="pos">${n.position!==null?`${n.position} %`:""}</span>
            <button aria-label="▲" @click=${()=>e([n.entity],"open_cover")}>▲</button>
            <button aria-label="■" @click=${()=>e([n.entity],"stop_cover")}>■</button>
            <button aria-label="▼" @click=${()=>e([n.entity],"close_cover")}>▼</button>
          </div>`)}
      </section>`)}`}renderGroup(){let e=this.group;if(!e)return w;let t=(n,i)=>this.fire("nav-group",{entities:n,on:i});return p`${e.floors.map(n=>p`<section>
        <header>
          <b>${n.name}</b>
          ${e.allOn?p`<button @click=${()=>t(n.items.map(i=>i.entity),!0)}>${this.labels.allOn}</button>`:w}
          <button @click=${()=>t(n.items.filter(i=>i.on).map(i=>i.entity),!1)}>${this.labels.allOff}</button>
        </header>
        ${n.items.map(i=>p`<div class="cover">
            <span class="name">${i.name}</span>
            <span class="pos">${i.detail}</span>
            <button class="power" aria-pressed=${i.on} @click=${()=>t([i.entity],!i.on)}>${i.on?this.labels.on:this.labels.off}</button>
          </div>`)}
      </section>`)}`}renderMore(){return p`<div class="more">
      ${this.more.map(e=>p`<button aria-pressed=${e.pressed===void 0?w:e.pressed} @click=${()=>this.fire("nav-more",e.id)}>
          <span class="icon" aria-hidden="true">${e.icon}</span>
          <span class="text"><b>${e.label}</b>${e.hint?p`<small>${e.hint}</small>`:w}</span>
          ${e.pressed===void 0?w:p`<span class="switch" aria-hidden="true"></span>`}
        </button>`)}
    </div>`}render(){let e=this.sheet==="rooms"?"":this.sheet==="covers"?this.labels.covers:this.sheet==="more"?this.labels.more:this.sheet==="group"?this.group?.title??"":"";return p`${this.sheet?p`<div class="veil" @click=${()=>this.fire("nav-close")}></div>
            <div class="sheet" role="dialog">
              ${e?p`<h3>${e}</h3>`:w} ${this.sheet==="rooms"?this.renderRooms():this.sheet==="covers"?this.renderCovers():this.sheet==="group"?this.renderGroup():this.renderMore()}
            </div>`:w}
      ${this.attention&&!this.sheet&&this.active!=="now"?p`<button class="attention level${this.level}" @click=${()=>this.fire("nav-slot","now")}><span class="dot"></span><span class="sum">${this.attention}</span><span aria-hidden="true">›</span></button>`:w}
      <nav>
        ${this.slots.map(t=>p`<button class="slot" aria-pressed=${this.active===t.id} @click=${()=>this.fire("nav-slot",t.id)}>
            <span class="glyph ${t.id==="now"?`dot level${this.level}`:""}" aria-hidden="true">${t.id==="now"?"":t.icon?t.icon:t.id.startsWith("floor:")?"\u25A6":E_[t.id]}</span>
            <span class="label">${this.slotLabel(t)}</span>
            ${t.badge?p`<span class="badge">${t.badge}</span>`:w}
          </button>`)}
      </nav>`}static styles=se`
    :host {
      display: block;
      color: #e8f0ff;
      font: 14px/1.3 var(--m3d-font, system-ui, sans-serif);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    nav {
      position: relative;
      z-index: 3;
      display: flex;
      gap: 2px;
      padding: 6px 6px calc(6px + env(safe-area-inset-bottom, 0px));
      background: #0b1220;
      border-top: 1px solid rgba(120, 160, 255, 0.22);
    }
    .slot {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      min-height: 52px;
      display: grid;
      justify-items: center;
      align-content: center;
      gap: 3px;
      background: none;
      border: 0;
      border-radius: 14px;
      padding: 4px 2px;
    }
    .slot[aria-pressed="true"] {
      background: rgba(0, 229, 255, 0.16);
      color: #7df3ff;
    }
    .glyph {
      font-size: 18px;
      line-height: 20px;
      height: 20px;
    }
    .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #3ddc84;
      display: inline-block;
    }
    .glyph.dot {
      margin-top: 3px;
      height: 14px;
    }
    .level1.dot,
    .level1 .dot {
      background: #ffb547;
    }
    .level2.dot,
    .level2 .dot {
      background: #ff5a5a;
    }
    .label {
      font-size: 11.5px;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .badge {
      position: absolute;
      top: 2px;
      left: calc(50% + 8px);
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      box-sizing: border-box;
      border-radius: 9px;
      background: #ffb547;
      color: #1a1200;
      font-size: 11px;
      font-weight: 700;
      line-height: 18px;
      text-align: center;
    }
    .attention {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      gap: 10px;
      width: calc(100% - 16px);
      margin: 0 8px 6px;
      min-height: 40px;
      padding: 6px 14px;
      border-radius: 999px;
      background: #0e1626;
      border: 1px solid rgba(255, 181, 71, 0.6);
      text-align: left;
    }
    .attention.level2 {
      border-color: #ff5a5a;
    }
    .sum {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 600;
    }
    .veil {
      position: fixed;
      inset: 0;
      z-index: 1;
      background: rgba(0, 0, 0, 0.45);
    }
    .sheet {
      position: relative;
      z-index: 2;
      max-height: 62vh;
      overflow-y: auto;
      overscroll-behavior: contain;
      margin: 0 8px 6px;
      padding: 12px;
      border-radius: 18px;
      background: #0e1626;
      border: 1px solid rgba(120, 160, 255, 0.25);
    }
    h3 {
      margin: 0 0 10px 4px;
      font-size: 17px;
    }
    .tabs {
      display: flex;
      gap: 6px;
      margin-bottom: 10px;
      overflow-x: auto;
    }
    .tabs button {
      flex: none;
      min-height: 38px;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: none;
    }
    .tabs button[aria-pressed="true"] {
      background: #00e5ff;
      border-color: #00e5ff;
      color: #06101c;
      font-weight: 600;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
      gap: 8px;
    }
    .tile {
      position: relative;
      min-height: 76px;
      display: grid;
      align-content: start;
      gap: 2px;
      padding: 10px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.2);
      background: #121c30;
      text-align: left;
    }
    .tile.on {
      border-color: rgba(255, 196, 107, 0.7);
      background: #1d2334;
    }
    .tile[aria-pressed="true"] {
      border-color: #00e5ff;
    }
    .tile.whole {
      background: #16233c;
    }
    .tile b {
      font-size: 14px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tile small {
      opacity: 0.75;
      min-height: 16px;
    }
    .marks {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 12px;
    }
    .mark.light {
      color: #ffc46b;
    }
    section + section {
      margin-top: 14px;
    }
    section header {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 6px;
    }
    section header b {
      flex: 1;
      font-size: 15px;
    }
    section header button,
    .cover button {
      min-height: 40px;
      min-width: 44px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: #16233c;
    }
    .cover .power {
      min-width: 60px;
    }
    .cover .power[aria-pressed="true"] {
      background: #ffb02e;
      border-color: #ffb02e;
      color: #1a1205;
      font-weight: 600;
    }
    .cover {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 0;
    }
    .cover .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .cover .pos {
      opacity: 0.7;
      font-size: 12.5px;
      min-width: 44px;
      text-align: right;
    }
    .more {
      display: grid;
      gap: 6px;
    }
    .more button {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 54px;
      padding: 8px 12px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.2);
      background: #121c30;
      text-align: left;
    }
    .more .icon {
      flex: none;
      width: 28px;
      text-align: center;
      font-size: 19px;
    }
    .more .text {
      flex: 1;
      display: grid;
      gap: 2px;
    }
    .more small {
      opacity: 0.75;
      font-size: 12.5px;
    }
    .switch {
      flex: none;
      width: 38px;
      height: 22px;
      border-radius: 11px;
      background: #33425c;
      position: relative;
    }
    .switch::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #e8f0ff;
      transition: left 0.15s;
    }
    button[aria-pressed="true"] .switch {
      background: #00e5ff;
    }
    button[aria-pressed="true"] .switch::after {
      left: 19px;
    }
  `};customElements.get("m3d-phone-nav")||customElements.define("m3d-phone-nav",Ds);var Cs=class extends ie{static properties={hass:{attribute:!1},building:{attribute:!1},view:{attribute:!1},floorId:{attribute:!1},roomId:{attribute:!1},extras:{attribute:!1},solo:{type:Boolean},hide:{attribute:!1},places:{attribute:!1},_own:{state:!0},start:{attribute:!1},watts:{attribute:!1},mode:{reflect:!0},_sheet:{state:!0},_navFloor:{state:!0}};started=!1;stops=[];lastFloors=[];constructor(){super(),this.building=null,this.view=()=>null,this.floorId=null,this.roomId=null,this.extras=[],this.solo=!1,this.hide=[],this.start=void 0,this.places=void 0,this._own=0,this.watts=e=>`${Math.round(e)} W`,this.mode="bar",this._sheet=null,this._navFloor=null}t(e){return P(this.hass,e)}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}words(){let e=(t,n)=>i=>this.t(i===1?t:n).replace("{n}",String(i));return{open:e("now_open_one","now_open"),tilted:this.t("now_tilted"),unlocked:e("now_unlocked_one","now_unlocked"),home:this.t("now_home"),away:this.t("now_away"),nobodyHome:this.t("now_nobody"),lights:e("now_lights_one","now_lights"),energyUse:this.t("energy_consumption"),energySolar:this.t("energy_solar"),energyGrid:this.t("energy_grid_import"),energyFeed:this.t("energy_grid_export"),battery:this.t("now_battery"),charging:this.t("wallbox_charging"),carAway:this.t("now_car_away"),calm:this.t("now_calm"),calmDetail:this.t("now_calm_detail"),watts:this.watts}}setMode(e){if(e==="check"){let t=this.view()?.nowInput();this.stops=t?bu(t,this.words()):[]}this.mode==="check"&&e!=="check"&&this.fire("phone-room",{floorId:this.floorId,roomId:null}),e==="check"!=(this.mode==="check")&&this.view()?.quietCards?.(e==="check"),this._sheet=null,this.mode=e,this.fire("phone-mode",e)}updated(){this.started||!this.hass||!this.building||(this.started=!0,this.start==="now"&&this.mode==="bar"&&this.setMode("page"))}openList(){this.setMode("page")}go(e){this.mode==="page"&&this.setMode("bar"),this.view()?.showNow(e)}act(e){!this.hass||!e.entities.length||(e.kind==="lock"?this.hass.callService("lock","lock",{entity_id:e.entities}):this.hass.callService("homeassistant","turn_off",{entity_id:e.entities}))}fav(e){let[t,n]=at(e);this.hass?.callService(t,n,{entity_id:e})}groupOf(e){let t=this.hass,n=this.building;if(!t||!n||e.kind!=="lights"&&e.kind!=="climate")return null;let i=e.kind==="lights",r=l=>typeof l=="number"?`${l.toLocaleString(t.language,{maximumFractionDigits:1})}\xB0`:"",s=l=>{let d=t.states[l],c=d?.attributes??{},u=i?d?.state==="on":!!d&&d.state!=="off"&&d.state!=="unavailable"&&d.state!=="unknown",h=i?u&&typeof c.brightness=="number"?`${Math.round(c.brightness/2.55)} %`:"":[r(c.current_temperature),u?r(c.temperature):""].filter(Boolean).join(" \u2192 ");return{entity:l,name:G(t,l),on:u,detail:h}},a=[...n.floors].sort((l,d)=>l.elevation-d.elevation).map(l=>({id:l.id,name:l.name,items:(i?In(t,l).lights:Cc(t,l)).map(s)})).filter(l=>l.items.length);return{title:e.name||this.t(i?"nav_lights":"nav_climate"),allOn:i,floors:a}}switchGroup(e,t){let n=this.hass;if(!n||!e.length)return;let i=e.filter(s=>s.startsWith("climate.")),r=e.filter(s=>!s.startsWith("climate."));r.length&&n.callService("homeassistant",t?"turn_on":"turn_off",{entity_id:r});for(let s of i){let a=n.states[s]?.attributes.hvac_modes??[],l=t?["heat","auto","heat_cool"].find(d=>a.includes(d))??a.find(d=>d!=="off"):"off";l&&(t||a.includes("off")||!a.length)&&n.callService("climate","set_hvac_mode",{entity_id:s,hvac_mode:l})}}tapSlot(e,t){if(e==="now")return this.setMode(this.mode==="page"?"bar":"page");if(this.mode!=="bar"&&this.setMode("bar"),e.startsWith("own:")){let s=Number(e.slice(4)),a=Fs(this.places)[s];if(!a)return;if(a.kind==="action"&&a.entity){this._sheet=null;let[l,d]=at(a.entity);this.hass?.callService(l,d==="toggle"?"turn_on":d,{entity_id:a.entity})}else if(a.kind==="link"&&a.path)this._sheet=null,this.fire("phone-link",a.path);else{let l=this._sheet==="group"&&this._own===s;this._own=s,this._sheet=l?null:"group"}return}let n=e.startsWith("floor:")?e.slice(6):null,i=n||e==="rooms"?"rooms":e==="covers"?"covers":"more",r=this._sheet===i&&(!n||n===this._navFloor);this._sheet=r?null:i,i==="rooms"&&(this._navFloor=n??(t.some(s=>s.id===this.floorId)?this.floorId:t[0]?.id??null))}tapMore(e){this._sheet=null,e==="check"?this.setMode("check"):e==="house"?this.fire("phone-room",{floorId:null,roomId:null}):e==="solo"?this.fire("phone-solo",!this.solo):e==="find"?this.view()?.openFind?.():e.startsWith("slot:")?this.tapSlot(e.slice(5),this.lastFloors):this.fire("phone-more",e)}render(){let e=this.hass,t=this.building;if(!e||!t)return w;let n=this.view()?.nowInput()??null,i=this.words();n?.away&&(i.calm=this.t("now_calm_away"));let r=n?gu(n,i):[],s=n?_u(r):{text:"",level:0},a=vu(t.floors,Et(e,t,null)),l=[...t.floors].sort((x,S)=>x.elevation-S.elevation).map(x=>({id:x.id,name:x.name,items:In(e,x).covers.map(S=>xu(S,G(e,S),e.states[S]?.state,e.states[S]?.attributes.current_position))})).filter(x=>x.items.length),d=l.reduce((x,S)=>x+S.items.filter(I=>I.shut).length,0),c=new Set(this.hide??[]),u=Fs(this.places),h=u.map(x=>this.groupOf(x)),m={lights:"\u{1F4A1}",climate:"\u{1F321}",action:"\u25B6",link:"\u2197"},_=u.map((x,S)=>({id:`own:${S}`,label:x.name||(x.kind==="lights"?this.t("nav_lights"):x.kind==="climate"?this.t("nav_climate"):x.kind==="action"&&x.entity?G(e,x.entity):this.t("nav_page")),icon:x.icon||m[x.kind],badge:x.kind==="lights"?h[S]?.floors.reduce((I,z)=>I+z.items.filter(A=>A.on).length,0)??0:0})).filter((x,S)=>h[S]?h[S].floors.length>0:u[S].kind==="link"||!!e.states[u[S].entity??""]),{bar:b,over:f}=yu(wu(c.has("rooms")?[]:a,r.filter(x=>x.level>0).length,d,l.length>0&&!c.has("covers"),_));this.lastFloors=a;let y=this.mode==="page"?"now":this._sheet==="rooms"?b.some(x=>x.id==="rooms")?"rooms":`floor:${this._navFloor}`:this._sheet==="group"?`own:${this._own}`:this._sheet,$={title:this.t("now_title"),close:this.t("close"),lightsOff:this.t("now_lights_off"),lock:this.t("now_lock"),check:this.t("now_check"),checkHint:this.t("now_check_hint"),next:this.t("now_next"),done:this.t("now_done"),checkDone:this.t("now_check_done"),checkNothing:this.t("now_check_nothing"),windowHint:this.t("now_window_hint"),allLightsOff:this.t("now_all_lights_off")},k={now:this.t("nav_now"),rooms:this.t("nav_rooms"),covers:this.t("nav_covers"),more:this.t("nav_more"),wholeFloor:this.t("nav_whole_floor"),allUp:this.t("nav_all_up"),allDown:this.t("nav_all_down"),allOn:this.t("nav_all_on"),allOff:this.t("nav_all_off"),on:this.t("nav_dev_on"),off:this.t("nav_dev_off"),close:this.t("close")},v=[...f.map(x=>({id:`slot:${x.id}`,icon:x.icon??(x.id==="covers"?"\u25A4":"\u25A6"),label:x.label||this.t(x.id==="covers"?"nav_covers":"nav_rooms"),hint:x.badge?String(x.badge):void 0})),{id:"find",icon:"\u{1F50D}",label:this.t("find")},{id:"check",icon:"\u{1F6AA}",label:this.t("now_check"),hint:this.t("now_check_hint")},{id:"house",icon:"\u{1F3E0}",label:this.t("nav_house")},{id:"solo",icon:"\u{1F50E}",label:this.t("nav_solo"),hint:this.t("nav_solo_hint"),pressed:this.solo},...this.extras],g=c.has("favorites")?[]:(t.settings.favorites??[]).filter(x=>!!e.states[x]).map(x=>({entity:x,name:G(e,x)}));return p`${this.mode!=="bar"?p`<m3d-now-list
            class="list"
            .items=${r}
            .summary=${s}
            .stops=${this.stops}
            .labels=${$}
            .favorites=${g}
            .mode=${this.mode}
            @now-mode=${x=>this.setMode(x.detail)}
            @now-go=${x=>this.go(x.detail)}
            @now-act=${x=>this.act(x.detail)}
            @now-fav=${x=>this.fav(x.detail)}
          ></m3d-now-list>`:w}
      ${this.mode!=="check"?p`<m3d-phone-nav
            class="nav"
            .slots=${b}
            .floors=${a}
            .covers=${l}
            .more=${v}
            .group=${this._sheet==="group"?h[this._own]??null:null}
            .labels=${k}
            .sheet=${this._sheet}
            .floorId=${this._navFloor}
            .roomId=${this.roomId}
            .active=${y}
            .level=${s.level}
            .attention=${s.level>0&&!this.roomId?s.text:""}
            @nav-slot=${x=>this.tapSlot(x.detail,a)}
            @nav-floor=${x=>this._navFloor=x.detail}
            @nav-close=${()=>this._sheet=null}
            @nav-room=${x=>{this._sheet=null,this.fire("phone-room",x.detail)}}
            @nav-cover=${x=>{e.callService("cover",x.detail.service,{entity_id:x.detail.entities})}}
            @nav-group=${x=>this.switchGroup(x.detail.entities,x.detail.on)}
            @nav-more=${x=>this.tapMore(x.detail)}
          ></m3d-phone-nav>`:w}`}static styles=se`
    /* over the 3D view, without taking its touches: only the bar, the pages and the card catch them */
    :host {
      position: absolute;
      inset: 0;
      z-index: 9;
      pointer-events: none;
    }
    .nav,
    .list {
      pointer-events: auto;
      position: absolute;
      left: 0;
      right: 0;
    }
    .nav {
      bottom: 0;
      z-index: 2;
    }
    .list[mode="page"] {
      top: 0;
      bottom: calc(64px + env(safe-area-inset-bottom, 0px));
      z-index: 1;
    }
    .list[mode="check"] {
      left: 8px;
      right: 8px;
      bottom: 8px;
    }
  `};customElements.get("m3d-phone-shell")||customElements.define("m3d-phone-shell",Cs);var ku;function Ls(){let o=new URL("./maison3d-editor.js?v=58641fd6bbb9",new URL(import.meta.url)).href;return ku??=import(o),ku}var z_={"clear-night":{},sunny:{},partlycloudy:{cloud:.45},cloudy:{cloud:.9},fog:{fog:1,cloud:.6},hail:{rain:.8,cloud:1},lightning:{lightning:!0,cloud:.9},"lightning-rainy":{rain:.8,lightning:!0,cloud:1},pouring:{rain:1,cloud:1},rainy:{rain:.55,cloud:.85},snowy:{snow:.8,cloud:.9},"snowy-rainy":{rain:.35,snow:.5,cloud:1},windy:{wind:.8,cloud:.2},"windy-variant":{wind:.8,cloud:.7},exceptional:{cloud:.5}};function ut(o,e){return e&&o.states[e]?e:Object.keys(o.states).filter(t=>t.startsWith("weather.")).sort()[0]??null}function Os(o,e){let t=e?o.states[e]:void 0;if(!t||t.state==="unavailable"||t.state==="unknown")return null;if(t.entity_id.startsWith("binary_sensor."))return t.state==="on"?.6:0;let n=Number(t.state);if(!Number.isFinite(n))return null;let r=String(t.attributes.unit_of_measurement??"").startsWith("in")?n*25.4:n;return r<=.1?0:Math.min(1,.3+r/10)}function $u(o,e,t){let n=e?o.states[e]:void 0;if(!n||n.state==="unavailable"||n.state==="unknown")return null;let i=z_[n.state];if(!i)return null;let r=n.attributes,s=i.cloud??0;typeof r.cloud_coverage=="number"&&(s=Math.min(1,Math.max(0,r.cloud_coverage/100)));let a=i.wind??0;if(typeof r.wind_speed=="number"){let d=r.wind_speed_unit==="m/s"?r.wind_speed*3.6:r.wind_speed_unit==="mph"?r.wind_speed*1.609:r.wind_speed;a=Math.max(a,Math.min(1,d/60))}let l=Os(o,t);return l!==null&&l>0&&(s=Math.max(s,.85)),{entity:n.entity_id,condition:n.state,rain:l??i.rain??0,snow:i.snow??0,fog:i.fog??0,cloud:s,wind:a,lightning:!!i.lightning}}function Su(o,e){let t=new Set(e??Od);return{...o,rain:t.has("rain")?o.rain:0,snow:t.has("snow")?o.snow:0,fog:t.has("fog")?o.fog:0,cloud:t.has("clouds")?o.cloud:0,lightning:t.has("lightning")&&o.lightning,sky:t.has("sky")}}var A_=["camera_cockpit","weather","screens","energy_pro","sound","auto_pro","time_travel","pool","household","frames"],R_=["fun_pets","fun_halloween","fun_winter"],Ws=["pool","room_bar"];function Ns(){try{let o=new URLSearchParams(location.search).get("fp3d_lab");return o==="1"?localStorage.setItem("maison3d.lab","1"):o==="0"&&localStorage.removeItem("maison3d.lab"),localStorage.getItem("maison3d.lab")==="1"}catch{return!1}}function Mu(){try{let o=new URLSearchParams(location.search).get("fp3d_projection");return o==="1"?localStorage.setItem("maison3d.projection","1"):o==="0"&&localStorage.removeItem("maison3d.projection"),localStorage.getItem("maison3d.projection")==="1"}catch{return!1}}function ht(o){return!Ws.includes(o)||o!=="diagnostics"&&o!=="locate"&&o!=="room_bar"&&j(o)||Ns()}var F_=["fridge_smart"];function H_(o){return A_.includes(o)||F_.includes(o)||R_.includes(o)}var Bs=o=>(o??navigator.language).toLowerCase().startsWith("de");function Tu(o){return`https://mastershort.de/my-account/?lang=${Bs(o)?"de":"en"}&src=neonplan-app`}function xi(o){return Bs(o)?"https://mastershort.de/neonplan3d/?lang=de":"https://mastershort.de/en/neonplan3d/?lang=en"}var D_={camera_cockpit:{de:"6-pro-erweiterungen/#61-kamera-cockpit",en:"6-pro-add-ons/#61-camera-cockpit"},weather:{de:"6-pro-erweiterungen/#62-wetter-drau%C3%9Fen",en:"6-pro-add-ons/#62-weather-outside"},screens:{de:"6-pro-erweiterungen/#63-bildschirme-live",en:"6-pro-add-ons/#63-live-screens"},energy_pro:{de:"6-pro-erweiterungen/#64-energie-pro",en:"6-pro-add-ons/#64-energy-pro"},sound:{de:"6-pro-erweiterungen/#65-klang-kino",en:"6-pro-add-ons/#65-sound-cinema"},auto_pro:{de:"6-pro-erweiterungen/#66-auto-pro",en:"6-pro-add-ons/#66-auto-pro"},time_travel:{de:"6-pro-erweiterungen/#67-zeitreise",en:"6-pro-add-ons/#67-time-travel"},pool:{de:"6-pro-erweiterungen/#68-pool-pro",en:"6-pro-add-ons/#68-pool-pro"},household:{de:"6-pro-erweiterungen/#68-haushalt-pro",en:"6-pro-add-ons/#68-household-pro"},extensions:{de:"7-erweiterungen-shop-und-moebel-packs/",en:"7-extensions-shop-and-furniture-packs/"}};function Iu(o,e){let t=Bs(o),n=t?"https://neonplan.app/de/anleitung/":"https://neonplan.app/manual/",i=e?D_[e]:void 0,r=i?t?i.de:i.en:"",[s,a]=r.split("#");return`${n}${s}${a?`#${a}`:""}`}function C_(o=xt()){let e=new Set;for(let t of o)for(let n of t.features??[])H_(n)&&e.add(n);return e}function j(o,e){return C_(e).has(o)}var L_=new Set(["ob","on_battery","onbattery","on battery","battery","outage","power_outage","power outage","offline","off_grid","off grid","off-grid","no_grid","no grid"]),O_=new Set(["power","plug","connectivity","running"]);function ki(o){if(!o||o.state==="unavailable"||o.state==="unknown")return!1;let e=o.entity_id.split(".")[0];if(e==="binary_sensor")return O_.has(String(o.attributes.device_class))?o.state==="off":o.state==="on";if(e==="input_boolean"||e==="switch")return o.state==="on";let t=Number(o.state);if(o.state!==""&&Number.isFinite(t))return o.attributes.unit_of_measurement==="V"&&t<100;let n=String(o.state).toLowerCase().trim();return L_.has(n)||n.startsWith("ob ")}function Gs(o){let e=we(o);if(!e)return!1;if(W_.test([e.id,...e.tags??[],...Object.values(e.name??{})].join(" ")))return!e.light||/plant|pflanz/i.test(e.id);if(e.light)return!1;let t=e.parts.filter(n=>n.color==="plant").length;return t>0&&t+e.parts.filter(n=>n.color==="pot").length>=e.parts.length/2}var W_=/plant|pflanz|palm|monstera|ficus|feige|\bfig\b|fig_|bonsai|kaktus|cactus|yucca|orchid|bambus|bamboo|bogenhanf|snake_|einblatt|lily|gummibaum|rubber|olive|kräuter|\bherb|\bfarn|\bfern\b|\befeu\b|\bivy\b|blumen|flower|tulp|tulip/i;var ke=["#3a3f47","#3a3f47"],on=["#23262b","#23262b"],qe=["#5a3b25","#5a3b25"],be=["#1f4fa8","#1f4fa8"],zt=["#e3b616","#e3b616"],oe=["#2f7d3b","#2f7d3b"],Pu={default:{rest:ke,bio:qe,paper:be,plastic:zt,glass:oe,garden:oe,recycling:zt,other:ke},DE:{rest:on,bio:qe,paper:be,plastic:zt,glass:oe,garden:oe,recycling:zt},AT:{rest:ke,bio:qe,paper:[ke[0],"#c0262d"],plastic:zt,glass:oe,garden:oe},CH:{rest:["#d8d8d8","#d8d8d8"],bio:oe,paper:be,plastic:ke,glass:oe,garden:oe},NL:{rest:ke,bio:oe,paper:be,plastic:["#3a3f47","#e57a1f"],glass:oe,garden:oe},BE:{rest:ke,bio:oe,paper:be,plastic:be,glass:oe,garden:oe},GB:{rest:on,bio:["#3a3f47","#5a3b25"],paper:be,plastic:be,glass:on,garden:qe,recycling:be},US:{rest:on,bio:oe,paper:be,plastic:be,glass:be,garden:oe,recycling:be},CA:{rest:on,bio:oe,paper:be,plastic:be,glass:be,garden:oe,recycling:be},AU:{rest:["#2f7d3b","#c0262d"],bio:["#2f7d3b","#55b043"],paper:["#2f7d3b","#e3b616"],plastic:["#2f7d3b","#e3b616"],recycling:["#2f7d3b","#e3b616"],glass:["#2f7d3b","#7a3e9d"],garden:["#2f7d3b","#55b043"]},FR:{rest:ke,bio:qe,paper:[ke[0],"#e3b616"],plastic:[ke[0],"#e3b616"],recycling:[ke[0],"#e3b616"],glass:oe,garden:oe},IT:{rest:ke,bio:qe,paper:be,plastic:zt,glass:oe,garden:oe},ES:{rest:ke,bio:qe,paper:be,plastic:zt,glass:oe,garden:oe},PT:{rest:ke,bio:qe,paper:be,plastic:zt,glass:oe,garden:oe},DK:{rest:on,bio:oe,paper:be,plastic:ke,glass:oe,garden:oe},SE:{rest:on,bio:qe,paper:be,plastic:ke,glass:oe,garden:oe},NO:{rest:ke,bio:qe,paper:be,plastic:ke,glass:oe,garden:oe},FI:{rest:ke,bio:qe,paper:be,plastic:ke,glass:oe,garden:oe}},Ru="DE";function Fu(o){Ru=o}function Hu(o){let e=o?.config?.country;if(e)return e.toUpperCase();let t=(o?.language??"").split("-")[1];return t?t.toUpperCase():"DE"}function N_(o,e){return Pu[e]?.[o]??Pu.default[o]??ke}function Du(o,e=Ru){let t=N_(o.bin_kind??"rest",e),n=o.bin_color||t[0];return[n,o.bin_lid||(o.bin_color?n:t[1])]}var B_={rest:["rest","hausm\xFCll","hausmuell","general","garbage","trash","refuse","landfill","residual","black bin","grijs","ordures","m\xE9nag","indifferenzia","secco","residu","restavfall","sekaj\xE4te","sekajate","dagrenovation","hushold","kommunal","zmieszane","sm\u011Bsn","smesn","vegyes","rifiut","basura","resto","lixo","indiferenciad","\u5176\u4ED6\u5783\u573E"],bio:["bio","organic","food","gft","vgf","compost","kompost","organico","organique","umido","matavfall","bioj\xE4te","biojate","madaffald","bioaffald","bioodpad","organik","org\xE1nic","organic","\u53A8\u4F59"],paper:["papier","paper","papp","karton","cardboard","carta","cart\xF3n","carton","pap\xEDr","paperi","papper","pap ","pap\xEDr","papel","makulatur","\u7EB8"],plastic:["gelb","gelbe","verpackung","lvp","plastic","plastik","plastica","pmd","emballage","packaging","envases","embalag","muovi","f\xF6rpackning","forpackning","emballasje","obaly","m\u0171anyag","tworzyw","\u5851\u6599"],glass:["glas","glass","verre","vetro","vidrio","vidro","lasi","sklo","\xFCveg","szk\u0142o","\u73BB\u7483"],garden:["garten","gr\xFCn","gruen","baum","laub","garden","yard","green waste","tuin","snoei","sfalci","potature","d\xE9chets verts","dechets verts","jard\xEDn","jardin","tr\xE4dg\xE5rd","tradgard","have","puutarha","zahrad","z\xF6ld","zielone"],recycling:["recycl","wertstoff","recyclage","riciclo","reciclaje","kierr\xE4tys","\xE5tervinning","genbrug","gjenvinning","\u53EF\u56DE\u6536"]};function Ks(o,e,t){let n=` ${o.toLowerCase()} `;return t&&t.trim()?t.toLowerCase().split(/[,;|]/).some(i=>i.trim()&&n.includes(i.trim())):e==="other"?!1:B_[e].some(i=>n.includes(i))}function Us(o){let e=typeof o=="string"?o:o?.date??o?.dateTime;if(!e)return null;let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e),n=t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):new Date(e);return Number.isNaN(n.getTime())?null:new Date(n.getFullYear(),n.getMonth(),n.getDate())}function V_(o){return o.map(e=>({day:Us(e.start),summary:String(e.summary??"")})).filter(e=>!!e.day).sort((e,t)=>e.day.getTime()-t.day.getTime())}function Cu(o){let e=new Set;for(let t of o.flatMap(n=>n.furniture))t.type==="waste_bin"&&typeof t.bin_source=="string"&&t.bin_source.startsWith("calendar.")&&e.add(t.bin_source);return[...e]}async function Lu(o,e,t=new Date,n=42){let i=new Map,r=o.callApi;if(!r)return i;let s=new Date(t.getFullYear(),t.getMonth(),t.getDate()),a=Mi(s,n);return await Promise.all(e.map(async l=>{try{let d=await r.call(o,"GET",`calendars/${l}?start=${encodeURIComponent(s.toISOString())}&end=${encodeURIComponent(a.toISOString())}`);i.set(l,V_(Array.isArray(d)?d:[]))}catch{}})),i}function Eu(o){let e=typeof o=="string"?o:o?.dateTime??o?.date;if(!e)return null;let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e),n=t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):new Date(e);return Number.isNaN(n.getTime())?null:{at:n,allDay:!!t}}function K_(o,e){return o.map(t=>{let n=Eu(t.start),i=Eu(t.end);return{summary:String(t.summary??"").trim(),calendar:e,allDay:!!n?.allDay,start:n?.at??null,end:i?.at??null}}).filter(t=>t.summary)}async function Ou(o,e,t=new Date){let n=o.callApi;if(!n||!e.length)return[];let i=new Date(t.getFullYear(),t.getMonth(),t.getDate()),r=Mi(i,1);return(await Promise.all(e.map(async a=>{try{let l=await n.call(o,"GET",`calendars/${a}?start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(r.toISOString())}`);return K_(Array.isArray(l)?l:[],a)}catch{return[]}}))).flat()}function Wu(o,e=new Date,t,n=6){let i=new Date(e.getFullYear(),e.getMonth(),e.getDate()),r=Mi(i,1),s=a=>a.toLocaleTimeString(t||void 0,{hour:"2-digit",minute:"2-digit"});return o.filter(a=>a.allDay?(!a.start||a.start<r)&&(!a.end||a.end>i):a.end&&a.end<=e?!1:!a.start||a.start<r).sort((a,l)=>Number(l.allDay)-Number(a.allDay)||(a.start?.getTime()??0)-(l.start?.getTime()??0)).filter((a,l,d)=>d.findIndex(c=>c.summary===a.summary&&c.start?.getTime()===a.start?.getTime())===l).slice(0,n).map(a=>{let l=!a.allDay&&a.start&&a.start>=i,d=!a.allDay&&!!a.start&&a.start.getTime()-e.getTime()<=36e5&&(!a.end||a.end>e);return{icon:"calendar-clock",text:l?`${s(a.start)} ${a.summary}`:a.summary,entity:a.calendar,...d?{hot:!0}:{}}})}var Fn=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()),Mi=(o,e)=>new Date(o.getFullYear(),o.getMonth(),o.getDate()+e),$i=(o,e)=>Math.round((Fn(e).getTime()-Fn(o).getTime())/864e5);function Vs(o,e,t={}){let n=t.from??14,i=t.until??12,r=e.getHours()+e.getMinutes()/60;return o===1&&r>=n||o===0&&r<i}function Nu(o,e,t,n=new Date,i=3){let r=typeof o.bin_source=="string"&&o.bin_source!=="none"?o.bin_source:null;if(!r)return[];if(r.startsWith("calendar.")){let a=Fn(n);return(t.get(r)??[]).filter(l=>l.day>=a&&Ks(l.summary,o.bin_kind??"rest",o.bin_match)).slice(0,i)}let s=js(o,e,t,n);return s?[{day:s.day,summary:s.summary}]:[]}function js(o,e,t,n=new Date,i={}){let r=typeof o.bin_source=="string"&&o.bin_source!=="none"?o.bin_source:null;if(!r)return null;let s=Fn(n);if(r.startsWith("calendar.")){let c=(t.get(r)??[]).find(h=>h.day>=s&&Ks(h.summary,o.bin_kind??"rest",o.bin_match));if(!c)return null;let u=$i(s,c.day);if(u===0&&n.getHours()+n.getMinutes()/60>=(i.until??12)){let h=(t.get(r)??[]).find(m=>m.day>s&&Ks(m.summary,o.bin_kind??"rest",o.bin_match));if(h)return{days:$i(s,h.day),day:h.day,summary:h.summary,glow:Vs($i(s,h.day),n,i)}}return{days:u,day:c.day,summary:c.summary,glow:Vs(u,n,i)}}let a=e.states[r];if(!a)return null;let l=j_(a,n);if(l===null||l<0)return null;let d=Mi(s,l);return{days:l,day:d,summary:String(a.attributes.friendly_name??""),glow:Vs(l,n,i)}}function G_(o,e){let t=typeof o=="string"&&o!=="none"?o:null,n=t?e.states[t]:void 0;return!!n&&Gu.has(String(n.state).toLowerCase())}function qs(o,e){return G_(o.bin_out,e)}function Bu(o){return typeof o.bin_out=="string"&&/^(input_boolean|switch)\./.test(o.bin_out)}function Vu(o,e=.3){let t=o.filter(a=>!a.icon),n=t.map((a,l)=>l),i=a=>n[a]===a?a:n[a]=i(n[a]);for(let a=0;a<t.length;a++)for(let l=a+1;l<t.length;l++){let d=t[a],c=t[l];d.floorId===c.floorId&&Math.hypot(d.x-c.x,d.z-c.z)<=d.r+c.r+e&&(n[i(l)]=i(a))}let r=new Map;t.forEach((a,l)=>r.set(i(l),[...r.get(i(l))??[],a]));let s=[];for(let a of r.values())a.sort((l,d)=>l.days-d.days||l.name.localeCompare(d.name)),s.push({floorId:a[0].floorId,x:a.reduce((l,d)=>l+d.x,0)/a.length,z:a.reduce((l,d)=>l+d.z,0)/a.length,y:Math.max(...a.map(l=>l.y)),lines:a});for(let a of o)a.icon&&s.push({floorId:a.floorId,x:a.x,z:a.z,y:a.y,lines:[a]});return s}function Ku(o,e={}){let t=typeof e.ahead=="number"&&e.ahead>=0?e.ahead:null,n=o.length?Math.min(...o.map(i=>i.days)):0;return new Set(o.filter(i=>(t===null||i.days<=t)&&(!e.nextOnly||i.days===n)).map(i=>i.id))}function U_(o,e=new Date){let t=/(\d{4})-(\d{1,2})-(\d{1,2})/.exec(o),n=/(?:^|[^\d])(\d{1,2})([./])(\d{1,2})\2(\d{4}|\d{2})?(?![\d])/.exec(o)??/(?:^|[^\d])(\d{1,2})(-)(\d{1,2})-(\d{4})(?![\d])/.exec(o),i,r,s;if(t)[i,r,s]=[Number(t[1]),Number(t[2]),Number(t[3])];else if(n){let l=Number(n[1]),d=Number(n[3]);n[2]==="/"&&d>12&&l<=12&&([l,d]=[d,l]),s=l,r=d;let c=n[4];i=c?c.length===2?2e3+Number(c):Number(c):e.getFullYear(),!c&&new Date(i,r-1,s)<Fn(e)&&(i+=1)}else return null;if(r<1||r>12||s<1||s>31)return null;let a=new Date(i,r-1,s);return a.getMonth()===r-1?a:null}function j_(o,e=new Date){let t=o.attributes;if(typeof t.daysTo=="number")return t.daysTo;for(let l of["Days_until","days_until"]){let d=t[l];if(typeof d=="number"&&Number.isFinite(d))return Math.round(d);if(typeof d=="string"&&/^-?\d+$/.test(d.trim()))return Number(d.trim())}let n=String(o.state).trim();if(/^-?\d+(\.\d+)?$/.test(n))return Math.round(Number(n));let i=/^\d{4}-\d{2}-\d{2}T/.test(n)?Us(n):U_(n,e);if(i)return $i(e,i);let r=n.toLowerCase();if(/(^|\s)(heute|today|vandaag|aujourd|oggi|hoy|hoje|idag|i dag|tänään|dnes|ma$|dziś|dzis|今天)/.test(r))return 0;if(/(^|\s)(morgen|tomorrow|demain|domani|mañana|amanhã|imorgon|i morgen|huomenna|zítra|holnap|jutro|明天)/.test(r))return 1;let s=/(\d+)\s*(tag|day|dag|jour|giorn|día|dia|päiv|paiv|den|dn|nap|天)/.exec(r)??/\bin\s+(\d+)/.exec(r);if(s)return Number(s[1]);let a=r.match(/\d+/g);return a?Number(a[a.length-1]):null}var Gu=new Set(["on","open","true","detected","home"]);function zu(o){let e=o?.last_changed?Date.parse(o.last_changed):NaN;return Number.isFinite(e)?e:null}function Uu(o,e,t=Date.now()){let n=typeof o.entity=="string"&&o.entity!=="none"?o.entity:null;if(!n)return!1;let i=e.states[n];if(!i||i.state==="unavailable"||i.state==="unknown")return!1;let r=typeof o.mailbox_door=="string"&&o.mailbox_door!=="none"?o.mailbox_door:null;if(!r){let l=Number(i.state);return Gu.has(i.state.toLowerCase())||Number.isFinite(l)&&l>0}let s=zu(i),a=zu(e.states[r]);return s===null||t-s>7*864e5?!1:a===null||s>a+1e3}function ju(o){return o.type==="waste_bin"?[o.bin_source??null,o.bin_out??null]:o.type==="mailbox"?[o.entity??null,o.mailbox_door??null]:Y_(o)}function qu(o){if(o==="washer"||o==="dryer"||o==="dishwasher")return o;let e=we(o)?.id;return e?/dishwasher|geschirr/.test(e)?"dishwasher":/dryer|trockner/.test(e)?"dryer":/washer|washing|waschmaschine/.test(e)?"washer":/oven|cooker|backofen/.test(e)?"oven":null:null}var Zu=o=>{let e=o?Number(o.state):NaN;return Number.isFinite(e)?e:null};function Zs(o,e){let t=typeof o.moisture=="string"&&o.moisture!=="none"?o.moisture:null,n=t?e.states[t]:void 0;if(!t||!n)return!1;if(t.startsWith("plant.")){let r=n.attributes,s=String(r.problem??"").toLowerCase();return String(r.moisture_status??"").toLowerCase()==="low"||n.state==="problem"&&s.includes("moisture")&&!s.includes("high")}let i=Zu(n);return i!==null&&i<(o.moisture_min??20)}function Ys(o,e=Date.now()){if(!o||o.state==="unavailable"||o.state==="unknown")return null;let t=String(o.state).trim(),n=String(o.attributes.unit_of_measurement??"min").toLowerCase();if(/^-?\d+(\.\d+)?$/.test(t)){let s=Number(t),a=n==="s"?s/60:n==="h"?s*60:s;return Math.max(0,Math.round(a))}let i=/^(\d+):(\d{2})(?::(\d{2}))?$/.exec(t);if(i)return Number(i[1])*60+Number(i[2])+Math.round(Number(i[3]??0)/60);let r=Date.parse(t);return Number.isFinite(r)&&/\d{4}-\d{2}-\d{2}T/.test(t)?Math.max(0,Math.round((r-e)/6e4)):null}var q_=new Set(["finished","end","ended","done","complete","completed","program_finished","programfinished","fertig","beendet","ende","termine","finito","klaar","klar","valmis"]);function Qs(o){if(!o)return!1;let e=String(o.state).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/\s+/g,"_");return q_.has(e)}var Z_=new Set(["off","idle","standby","stand_by","ready","inactive","sleep","sleeping","power_off","aus","bereit","unavailable"]);function Xs(o,e,t){let n=o?String(o.state).toLowerCase().replace(/\s+/g,"_"):null;if(n!==null&&Z_.has(n))return!0;let i=!!o&&/^(switch|input_boolean|light)\./.test(o.entity_id),r=!!o&&!i&&n!==null&&(n==="on"||/run|wash|dry|rinse|spin|clean|läuft|laeuft|betrieb/.test(n));return e!==null&&e<=t&&!r}function Yu(o){return o>=60?`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")} h`:`${o} min`}function Au(o,e,t,n){let i=typeof o=="string"&&o!=="none"?o:null,r=i?t.states[i]:void 0;if(!i||!r||r.state==="unavailable"||r.state==="unknown")return!1;if(i.startsWith("binary_sensor.")||i.startsWith("input_boolean."))return r.state==="on";let s=Zu(r);if(s!==null)return s<=(e??10);let a=Us(r.state);return!!a&&a.getTime()<=Fn(n).getTime()}function Qu(o,e,t=new Date){let n=[];return Au(o.service,o.service_min,e,t)&&n.push(o.service),o.service2!==o.service&&Au(o.service2,o.service2_min,e,t)&&n.push(o.service2),n}var At=o=>[o.door_left,o.door_right].filter(e=>typeof e=="string"&&e!=="none"),Xu=o=>!!o&&(o.state==="on"||o.state==="open");function Ti(o,e,t=Date.now()){let n=(o.door_alarm??2)*6e4;for(let i of At(o)){let r=e.states[i];if(Xu(r)&&r?.last_changed&&t-Date.parse(r.last_changed)>=n)return i}return null}function Ju(o,e,t=Date.now()){let n=null;for(let i of o)if(!(i.type!=="fridge"&&i.type!=="fridge_smart"))for(let r of At(i)){let s=e.states[r];if(!Xu(s)||!s?.last_changed)continue;let a=Date.parse(s.last_changed)+(i.door_alarm??2)*6e4-t;a>0&&(n===null||a<n)&&(n=a)}return n}var Si=class{running=new Map;ended=new Map;update(e,t,n,i=Date.now()){let r=this.running.get(e);if(this.running.set(e,t),t)return this.ended.delete(e),!1;r===!0&&this.ended.set(e,i);let s=this.ended.get(e);return s===void 0?!1:i-s>12*36e5||n(s)?(this.ended.delete(e),!1):!0}};function Y_(o){return[o.moisture??null,o.remaining??null,o.service??null,o.service2??null]}var Q_=10*6e4,X_=new Set(["rainy","pouring","lightning-rainy","hail","snowy-rainy"]),eh={smoke:"smoke",gas:"gas",carbon_monoxide:"co",moisture:"water"};function xo(o,e,t){let n=[];for(let c of e.floors)for(let u of c.rooms){let h=ye(o,u.area_id).filter(m=>m.startsWith("binary_sensor.")&&!!eh[String(o.states[m]?.attributes.device_class)]);h.length&&n.push({floorId:c.id,roomId:u.id,sensors:h})}let i=Object.keys(o.states),r=e.settings.rain_warning===!1?null:ut(o,t??e.settings.weather_entity),s=e.settings.outage_entity&&o.states[e.settings.outage_entity]?e.settings.outage_entity:null,a=j("household")?e.floors.flatMap(c=>c.furniture.filter(u=>(u.type==="fridge"||u.type==="fridge_smart")&&At(u).length).map(u=>({floorId:c.id,roomId:c.rooms.find(h=>h.points.length>=3&&V([u.x,u.z],h.points))?.id??null,furnitureId:u.id,ids:At(u)}))):[],l=e.settings.rain_warning===!1?null:e.settings.rain_entity,d=l&&o.states[l]?l:null;return{rooms:n,alarms:i.filter(c=>c.startsWith("alarm_control_panel.")),weather:r,outage:s,rain:d,fridges:a}}function Js(o){return[...o.rooms.flatMap(e=>e.sensors),...o.alarms,...o.weather?[o.weather]:[],...o.outage?[o.outage]:[],...o.rain?[o.rain]:[],...(o.fridges??[]).flatMap(e=>e.ids)]}function Ii(o,e,t,n){let i=[];for(let a of t.rooms)for(let l of a.sensors){let d=o.states[l];d?.state==="on"&&i.push({kind:eh[String(d.attributes.device_class)],entity:l,roomId:a.roomId,floorId:a.floorId})}let r=t.rain?Os(o,t.rain):null;if(r!==null?r>0:!!t.weather&&X_.has(o.states[t.weather]?.state??""))for(let a of e.floors)for(let l of a.openings){if(l.type!=="window"||l.rain_ignore)continue;let d=n.get(l.id);if(!d)continue;let c=Ne(o,d,"window");c.open<.5&&c.tilt<.5&&c.open2<.5&&c.tilt2<.5||i.push({kind:"window_rain",entity:d.contact??d.tilt??d.contact2??l.id,roomId:l.room_id,floorId:a.id})}if(t.outage&&ki(o.states[t.outage])&&i.push({kind:"power_outage",entity:t.outage,roomId:null,floorId:null}),e.settings.alert_unavailable){let a=Date.now(),l=new Set;for(let d of e.floors)for(let c of d.openings){let u=n.get(c.id);if(u)for(let h of[u.contact,u.tilt,u.contact2,u.tilt2]){if(!h||l.has(h))continue;let m=o.states[h];if(!m||m.state!=="unavailable"&&m.state!=="unknown")continue;let _=Date.parse(m.last_changed??"");Number.isFinite(_)&&a-_<Q_||(l.add(h),i.push({kind:"contact_unavailable",entity:h,roomId:c.room_id,floorId:d.id}))}}}for(let a of t.fridges??[]){let l=e.floors.find(c=>c.id===a.floorId)?.furniture.find(c=>c.id===a.furnitureId),d=l?Ti(l,o):null;d&&i.push({kind:"fridge_door",entity:d,roomId:a.roomId,floorId:a.floorId})}for(let a of t.alarms){let l=o.states[a]?.state;l==="triggered"?i.push({kind:"alarm",entity:a,roomId:null,floorId:null}):l==="pending"&&i.push({kind:"alarm_pending",entity:a,roomId:null,floorId:null})}return i}function th(o){if(o.color)return o.color;switch(o.kind){case"water":return[.2,.6,1];case"window_rain":return[.35,.72,1];case"alarm_pending":return[1,.62,.2];case"power_outage":return[1,.78,.2];case"fridge_door":return[.45,.85,1];case"contact_unavailable":return[.72,.62,1];default:return[1,.2,.25]}}function Rt(o,e,t){let n=t.roomId?e.floors.flatMap(s=>s.rooms).find(s=>s.id===t.roomId):null;if(t.text!==void 0)return n?`${n.name} \xB7 ${t.text}`:t.text;let i=o?G(o,t.entity):t.entity,r=P(o,`alert_${t.kind}`,{name:i});return n?e.settings.alert_names===!1?`${n.name} \xB7 ${P(o,`alert_short_${t.kind}`)}`:`${n.name} \xB7 ${r}`:r}function Pi(o,e){let t=Et(o,e,null),n=t.map(r=>r.temp).filter(r=>r!==null),i=Ii(o,e,xo(o,e),new Map).filter(r=>r.roomId!==null);return{rooms:t.length,lightsOn:t.reduce((r,s)=>r+s.lightsOn.length,0),open:t.reduce((r,s)=>r+s.open,0),playing:t.filter(r=>r.playing).length,temp:n.length?Math.round(n.reduce((r,s)=>r+s,0)/n.length*10)/10:null,alerts:i}}var Ee=se`
  :host {
    --m3d-bg: #070b14;
    --m3d-bg2: #0d1424;
    --m3d-chrome: rgba(14, 21, 38, 0.86);
    --m3d-chrome-solid: #0f1729;
    --m3d-line: rgba(120, 170, 255, 0.16);
    --m3d-text: #e6eefc;
    --m3d-muted: #8a9bb8;
    --m3d-accent: #37e0ff;
    --m3d-accent-text: #041018;
    --m3d-soft: #5b7cff;
    --m3d-warm: #ffb547;
    --m3d-danger: #ff6b8b;
    --m3d-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
    --m3d-font: "Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --m3d-title-font: "Bricolage Grotesque", "Figtree", system-ui, sans-serif;
    color-scheme: dark;
    font-family: var(--m3d-font);
    color: var(--m3d-text);
  }
`,De=se`
  .m3d-seg {
    display: inline-flex;
    padding: 3px;
    gap: 2px;
    border-radius: 999px;
    background: var(--m3d-chrome);
    box-shadow: var(--m3d-shadow);
  }
  .m3d-seg button,
  .m3d-chip {
    font: inherit;
    font-weight: 500;
    border: none;
    background: none;
    color: var(--m3d-muted);
    padding: 7px 13px;
    border-radius: 999px;
    cursor: pointer;
    white-space: nowrap;
    min-height: 34px;
  }
  .m3d-seg button[aria-pressed="true"],
  .m3d-chip[aria-pressed="true"] {
    background: var(--m3d-accent);
    color: var(--m3d-accent-text);
  }
  .m3d-seg button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .m3d-chip {
    background: var(--m3d-chrome);
    color: var(--m3d-text);
    box-shadow: var(--m3d-shadow);
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--m3d-accent);
    outline-offset: 2px;
  }
  .m3d-btn {
    font: inherit;
    font-weight: 600;
    border: 1px solid var(--m3d-line);
    background: rgba(55, 224, 255, 0.06);
    color: var(--m3d-text);
    border-radius: 10px;
    padding: 7px 12px;
    cursor: pointer;
    min-height: 34px;
  }
  .m3d-btn:hover {
    border-color: var(--m3d-accent);
  }
  .m3d-btn.m3d-danger {
    color: var(--m3d-danger);
  }
  .m3d-btn.m3d-primary {
    background: var(--m3d-accent);
    color: var(--m3d-accent-text);
    border-color: transparent;
  }
  .m3d-field {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--m3d-muted);
  }
  .m3d-field input,
  .m3d-field select {
    font: inherit;
    font-size: 14px;
    color: var(--m3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--m3d-line);
    border-radius: 8px;
    padding: 7px 9px;
    min-width: 0;
  }
  .m3d-field input[type="range"] {
    padding: 0;
    accent-color: var(--m3d-accent);
  }
  /* a colour picker shows its colour as a full swatch, not a line inside the text field's padding */
  .m3d-field input[type="color"] {
    padding: 3px;
    height: 36px;
    width: 100%;
    cursor: pointer;
  }
  .m3d-field select option,
  select option {
    /* the opened list keeps the dark look (else light text on the browser's white list) */
    background: var(--m3d-chrome-solid);
    color: var(--m3d-text);
  }
  /* the group titles of an opened list (the styles): dark too, else a white bar with light text */
  .m3d-field select optgroup,
  select optgroup {
    background: var(--m3d-chrome-solid);
    color: var(--m3d-accent);
    font-style: normal;
    font-weight: 700;
  }
  /* a list to edit line by line (a module's sentences): ✕ per line, a field to add one */
  .m3d-lines {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--m3d-muted);
  }
  .m3d-lines-row {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 4px 4px 9px;
    border: 1px solid var(--m3d-line);
    border-radius: 8px;
    font-size: 14px;
    color: var(--m3d-text);
  }
  .m3d-lines-row span {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .m3d-lines-row button {
    border: 0;
    background: none;
    color: var(--m3d-muted);
    font: inherit;
    cursor: pointer;
    padding: 2px 8px;
    border-radius: 6px;
  }
  .m3d-lines-row button:hover:not(:disabled) {
    color: var(--m3d-danger);
  }
  .m3d-lines-add {
    display: flex;
    gap: 6px;
  }
  .m3d-lines-add input {
    flex: 1;
    min-width: 0;
    font: inherit;
    font-size: 14px;
    color: var(--m3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--m3d-line);
    border-radius: 8px;
    padding: 7px 9px;
  }
  /* fingers need 40 px */
  @media (pointer: coarse) {
    .m3d-seg button,
    .m3d-chip,
    .m3d-btn {
      min-height: 40px;
    }
  }
`;var Ei=o=>o?.icon||"\u{1F3E0}";function rn(o,e,t){return e.find(i=>i.id===t)?.name||(t===fe?P(o,"plan_main"):"?")}var ea=class extends ie{static properties={hass:{attribute:!1},plans:{attribute:!1},current:{attribute:!1},admin:{type:Boolean},alerts:{attribute:!1},site:{type:Boolean},hasSite:{type:Boolean},_open:{state:!0}};constructor(){super(),this.plans=[],this.current=fe,this.admin=!1,this.alerts=null,this.site=!1,this.hasSite=!1,this._open=!1}t(e,t){return P(this.hass,e,t)}fire(e,t={}){this._open=!1,this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}close=e=>{e.composedPath().includes(this)||(this._open=!1)};connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.close)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.close)}render(){let e=this.plans.find(n=>n.id===this.current),t=[...this.alerts??new Map].filter(([n,i])=>n!==this.current&&i>0).reduce((n,[,i])=>n+i,0);return p`<button
        class="m3d-pp-btn"
        aria-haspopup="listbox"
        aria-expanded=${this._open}
        title=${this.t("plan_pick")}
        @click=${()=>this._open=!this._open}
      >
        <span class="m3d-pp-icon">${this.site?"\u{1F3D8}":Ei(e)}</span>
        <span class="m3d-pp-name">${this.site?this.t("plan_site"):rn(this.hass,this.plans,this.current)}</span>
        ${t?p`<span class="m3d-pp-alert" title=${this.t("plan_alerts_elsewhere",{n:t})}>${t}</span>`:w}
        <span class="m3d-pp-caret">▾</span>
      </button>
      ${this._open?p`<div class="m3d-pp-menu" role="listbox">
            ${this.plans.map(n=>p`<button role="option" aria-selected=${!this.site&&n.id===this.current} @click=${()=>this.fire("plan-pick",{plan:n.id})}>
                <span class="m3d-pp-icon">${Ei(n)}</span>
                <span class="m3d-pp-name">${rn(this.hass,this.plans,n.id)}</span>
                ${this.alerts?.get(n.id)?p`<span class="m3d-pp-alert">${this.alerts.get(n.id)}</span>`:w}
                <span class="m3d-pp-size">${this.t(n.rooms===1?"floor_rooms_one":"floor_rooms",{n:n.rooms})}</span>
              </button>`)}
            ${this.hasSite?p`<button role="option" aria-selected=${this.site} @click=${()=>this.fire("plan-site")}>
                  <span class="m3d-pp-icon">🏘</span><span class="m3d-pp-name">${this.t("plan_site")}</span>
                </button>`:w}
            ${this.plans.length>1?p`<button class="m3d-pp-extra" @click=${()=>this.fire("plan-overview")}>▦ ${this.t("plan_all")}</button>`:w}
            ${this.admin?p`<hr />
                  <button class="m3d-pp-extra" @click=${()=>this.fire("plan-new")}>＋ ${this.t("plan_new")}</button>
                  <button class="m3d-pp-extra" @click=${()=>this.fire("plan-manage")}>⚙ ${this.t("plan_manage")}</button>`:w}
          </div>`:w}`}static styles=[Ee,De,se`
      :host {
        position: relative;
        display: inline-block;
        min-width: 0;
      }
      .m3d-pp-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 260px;
        min-height: 36px;
        padding: 4px 10px;
        border: 1px solid var(--m3d-line);
        border-radius: 10px;
        background: transparent;
        color: var(--m3d-text);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }
      .m3d-pp-btn:hover,
      .m3d-pp-btn[aria-expanded="true"] {
        border-color: var(--m3d-accent);
      }
      .m3d-pp-name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .m3d-pp-caret {
        color: var(--m3d-muted);
        font-size: 11px;
      }
      .m3d-pp-alert {
        min-width: 18px;
        padding: 0 5px;
        border-radius: 9px;
        background: var(--m3d-alert, #ff4d6d);
        color: #fff;
        font-size: 11.5px;
        font-weight: 700;
        line-height: 18px;
        text-align: center;
      }
      .m3d-pp-menu {
        position: absolute;
        z-index: 20;
        top: calc(100% + 6px);
        left: 0;
        display: grid;
        min-width: 240px;
        max-width: min(340px, 90vw);
        max-height: 60vh;
        overflow: auto;
        padding: 6px;
        border: 1px solid var(--m3d-line);
        border-radius: 12px;
        background: var(--m3d-chrome-solid);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      }
      .m3d-pp-menu button {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        padding: 6px 10px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--m3d-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .m3d-pp-menu button:hover,
      .m3d-pp-menu button[aria-selected="true"] {
        background: color-mix(in srgb, var(--m3d-accent) 16%, transparent);
      }
      .m3d-pp-menu .m3d-pp-name {
        flex: 1;
      }
      .m3d-pp-size {
        color: var(--m3d-muted);
        font-size: 12px;
        white-space: nowrap;
      }
      .m3d-pp-extra {
        color: var(--m3d-muted) !important;
      }
      hr {
        width: 100%;
        margin: 4px 0;
        border: 0;
        border-top: 1px solid var(--m3d-line);
      }
    `]};customElements.get("m3d-plan-picker")||customElements.define("m3d-plan-picker",ea);var ta=class extends ie{static properties={hass:{attribute:!1},plans:{attribute:!1},buildings:{attribute:!1},current:{attribute:!1}};t(e,t){return P(this.hass,e,t)}fire(e,t={}){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}render(){let e=String(this.hass?.config?.unit_system?.temperature??"\xB0C");return p`<div class="m3d-po-veil" @click=${t=>t.target===t.currentTarget&&this.fire("close")}>
      <section class="m3d-po" role="dialog" aria-label=${this.t("plan_all")}>
        <header>
          <h2>${this.t("plan_all")}</h2>
          <button class="m3d-btn" aria-label=${this.t("close")} @click=${()=>this.fire("close")}>✕</button>
        </header>
        <div class="m3d-po-grid">
          ${this.plans.map(t=>{let n=this.buildings.get(t.id),i=n&&this.hass?Pi(this.hass,n):null;return p`<button class="m3d-po-tile ${i?.alerts.length?"m3d-po-alert":""} ${t.id===this.current?"m3d-po-current":""}" @click=${()=>this.fire("plan-pick",{plan:t.id})}>
              <span class="m3d-po-head"><span class="m3d-po-icon">${Ei(t)}</span><strong>${rn(this.hass,this.plans,t.id)}</strong></span>
              ${i?p`<span class="m3d-po-facts">
                      <span>${this.t(i.rooms===1?"floor_rooms_one":"floor_rooms",{n:i.rooms})}</span>
                      <span title=${this.t("plan_lights_on")}>💡 ${i.lightsOn}</span>
                      ${i.open?p`<span title=${this.t("plan_open_now")}>${this.t("plan_open_n",{n:i.open})}</span>`:w}
                      ${i.playing?p`<span>♪ ${i.playing}</span>`:w}
                      ${i.temp!==null?p`<span>🌡 ${ne(this.hass,i.temp,1)} ${e}</span>`:w}
                    </span>
                    ${i.alerts.slice(0,3).map(r=>p`<span class="m3d-po-warn">⚠ ${Rt(this.hass,n,r)}</span>`)}`:p`<span class="m3d-po-facts">…</span>`}
            </button>`})}
        </div>
      </section>
    </div>`}static styles=[Ee,De,se`
      .m3d-po-veil {
        position: fixed;
        inset: 0;
        z-index: 30;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.55);
      }
      .m3d-po {
        width: min(920px, 100%);
        max-height: 90vh;
        overflow: auto;
        padding: 16px;
        border: 1px solid var(--m3d-line);
        border-radius: 16px;
        background: var(--m3d-chrome-solid);
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      h2 {
        margin: 0;
        font-family: var(--m3d-title-font);
        font-size: 20px;
      }
      .m3d-po-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 12px;
      }
      .m3d-po-tile {
        display: grid;
        align-content: start;
        gap: 8px;
        min-height: 120px;
        padding: 14px;
        border: 1px solid var(--m3d-line);
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.03);
        color: var(--m3d-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .m3d-po-tile:hover,
      .m3d-po-current {
        border-color: var(--m3d-accent);
        box-shadow: 0 0 18px -6px var(--m3d-accent);
      }
      .m3d-po-alert {
        border-color: var(--m3d-alert, #ff4d6d);
        box-shadow: 0 0 20px -6px var(--m3d-alert, #ff4d6d);
      }
      .m3d-po-head {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16px;
      }
      .m3d-po-icon {
        font-size: 24px;
      }
      .m3d-po-facts {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 12px;
        color: var(--m3d-muted);
        font-size: 13px;
      }
      .m3d-po-warn {
        color: var(--m3d-alert, #ff4d6d);
        font-size: 13px;
        font-weight: 600;
      }
    `]};customElements.get("m3d-plan-overview")||customElements.define("m3d-plan-overview",ta);var zi=":",na="pack:plan:",J_=.05;function oh(o,e){let t=o.indexOf(zi);return t>0?{plan:o.slice(0,t),id:o.slice(t+1)}:{plan:e,id:o}}function eb(o,e){let t=e.rot*Math.PI/180,n=Math.cos(t),i=Math.sin(t),r=s=>Math.round(s*1e3)/1e3;return[r(o[0]*n-o[1]*i+e.x),r(o[0]*i+o[1]*n+e.y)]}function tb(o,e,t){let n=s=>`${e}${zi}${s}`,i=s=>eb(s,t),r=s=>(((s??0)+t.rot)%360+360)%360;return{...o,id:n(o.id),rooms:o.rooms.map(s=>({...s,id:n(s.id),points:s.points.map(i),start_view:null})),openings:o.openings.map(s=>({...s,id:n(s.id),room_id:n(s.room_id),wall:s.wall?n(s.wall):s.wall})),furniture:o.furniture.map(s=>{let[a,l]=i([s.x,s.z]);return{...s,id:n(s.id),x:a,z:l,rotation:r(s.rotation),type:s.type.startsWith(na)?na+n(s.type.slice(na.length)):s.type}}),placements:o.placements.map(s=>{let[a,l]=i([s.x,s.z]);return{...s,x:a,z:l,rotation:r(s.rotation)}}),outdoor:(o.outdoor??[]).map(s=>({...s,id:n(s.id),points:s.points.map(i)})),walls:(o.walls??[]).map(s=>({...s,id:n(s.id),a:i(s.a),b:i(s.b)})),background:null,start_view:null}}function nh(o,e=""){let t=o.settings.roof;if(!t||t.type==="none")return[];if(t.type===void 0||t.type==="custom")return t.sections??[];let n=ru(o,i=>`${e}roof_${i+1}`);return t.type==="flat"?n.map(i=>({...i,shape:"flat"})):n}function nb(o,e,t){let n=t.rot?tu(o,t.rot,[0,0]):o,i=r=>[r[0]+t.x,r[1]+t.y];return{...n,id:`${e}${zi}${o.id}`,x0:n.x0+t.x,x1:n.x1+t.x,z0:n.z0+t.y,z1:n.z1+t.y,pivot:n.pivot?i(n.pivot):n.pivot,points:n.points?n.points.map(i):n.points}}function ih(o,e){let t=o.floors.map(c=>({...c,rooms:[...c.rooms],openings:[...c.openings],furniture:[...c.furniture],placements:[...c.placements],outdoor:[...c.outdoor??[]],walls:[...c.walls??[]]}));for(let c of e)if(c.site?.on)for(let u of c.building.floors){let h=tb(u,c.id,c.site),m=t.find(_=>Math.abs(_.elevation-u.elevation)<J_);if(!m){t.push(h);continue}m.rooms.push(...h.rooms),m.openings.push(...h.openings),m.furniture.push(...h.furniture),m.placements.push(...h.placements),m.outdoor.push(...h.outdoor),m.walls=[...m.walls??[],...h.walls??[]]}t.sort((c,u)=>c.elevation-u.elevation);let n=c=>c.floors.some(u=>u.rooms.some(h=>h.points.length>=3)),i=n(o)?nh(o):[],r=o.settings.roof.type!=="custom"&&o.settings.roof.type!==void 0,s=(o.settings.roof.solar??[]).map(c=>r&&i[0]&&c.face.startsWith("main:")?{...c,face:`${i[0].id}:${c.face.slice(5)}`}:c),a=[...i,...e.filter(c=>c.site?.on&&n(c.building)).flatMap(c=>nh(c.building).map(u=>nb(u,c.id,c.site)))],l={...o.settings.roof,type:"custom",sections:a,solar:s},d=o.settings.items;for(let c of e){let u=c.site?.on?c.building.settings.items:null;u&&(d={...d,...Object.fromEntries(Object.entries(u).map(([h,m])=>[`${c.id}${zi}${h}`,m]))})}return{...o,floors:t,card_templates:[],settings:{...o.settings,start_view:null,roof:l,items:d}}}var ob=5,ib=3e3,Hn=class{others=new Map;watched="";unsubscribe=null;siteOf=null;host;constructor(e){this.host=e}watch(e,t){let n=t.plans.map(s=>s.id).filter(s=>s!==t.planId),i=`${t.planId}|${n.join(",")}`;if(!e||i===this.watched)return;this.watched=i;let r=(s,a=0)=>Zo(e,s).then(l=>{!t.plans.some(d=>d.id===s)||s===t.planId||(this.others=new Map(this.others).set(s,ao(l.building)),this.host.requestUpdate())},()=>{a<ob&&setTimeout(()=>this.watched===i&&void r(s,a+1),ib)});this.others=new Map([...this.others].filter(([s])=>n.includes(s)));for(let s of n)r(s);n.length&&!this.unsubscribe&&ed(e,s=>{s!==t.planId&&t.plans.some(a=>a.id===s)&&r(s)}).then(s=>this.unsubscribe=s,()=>{})}stop(){this.unsubscribe?.(),this.unsubscribe=null,this.watched=""}all(e){let t=new Map(this.others);return e.building&&t.set(e.planId,e.building),t}site(e){let t=this.all(e),n=t.get(fe);if(!n)return null;let i=e.plans.filter(a=>a.id!==fe&&a.site?.on).map(a=>({id:a.id,site:a.site,building:t.get(a.id)}));if(i.some(a=>!a.building))return null;let r=[n,...i.flatMap(a=>[a.building,a.site?.x,a.site?.y,a.site?.rot])];if(this.siteOf&&this.siteOf.key.length===r.length&&this.siteOf.key.every((a,l)=>a===r[l]))return this.siteOf.to;let s=ih(n,i.map(a=>({id:a.id,site:a.site,building:a.building})));return this.siteOf={key:r,to:s},s}};var rh={light:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2v.5h5V16c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",switch:"M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM12 8v8",fan:"M12 12c0-4 1-8 4-8s2 5-4 8zm0 0c4 0 8 1 8 4s-5 2-8-4zm0 0c0 4-1 8-4 8s-2-5 4-8zm0 0c-4 0-8-1-8-4s5-2 8 4z",cover:"M4 4h16v3H4zM5 7v13M19 7v13M7 10h10M7 13h10M7 16h10",climate:"M12 14.5V5a2 2 0 1 0-4 0v9.5a4 4 0 1 0 4 0zM10 11v6M16 6h4M16 10h3",media:"M4 6h16v10H4zM9 20h6M12 16v4M10.5 8.8v4.4l3.8-2.2z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2",sensor:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",binary:"M5 21V4h11v17M16 21H4M8 21V7h5v14M12.5 13.5h.01",camera:"M4 7h11v10H4zM15 10.5l5-3v9l-5-3",scene:"M5 19l9-9M14 4l.8 2.2L17 7l-2.2.8L14 10l-.8-2.2L11 7l2.2-.8zM19 11l.5 1.5L21 13l-1.5.5L19 15l-.5-1.5L17 13l1.5-.5z",script:"M8 4h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2h9M8 4a2 2 0 0 0-2 2v10M9 9h6M9 12h4"};function Dn(o){return rh[o]}function nt(o){return`<ha-icon icon="mdi:${o.replace(/^mdi:/,"").replace(/[^a-z0-9-]/gi,"")}" style="--mdc-icon-size:18px"></ha-icon>`}function sn(o){return`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${rh[o]}"/></svg>`}var sh="maison3d.roombar_min",rb="M5 4h14v16H5zM12 4v16M5 12h14",ah="M8 5.5v13l10.5-6.5z",Ai=o=>p`<svg class="m3d-rb-ico" viewBox="0 0 24 24" aria-hidden="true">${Te`<path d=${o} />`}</svg>`,oa=class extends ie{static properties={hass:{attribute:!1},building:{attribute:!1},floorId:{attribute:!1},roomId:{attribute:!1},favorites:{type:Boolean},readOnly:{type:Boolean},_min:{state:!0},_fired:{state:!0}};constructor(){super(),this.building=null,this.floorId=null,this.roomId=null,this.favorites=!1,this.readOnly=!1,this._fired=null;try{this._min=localStorage.getItem(sh)==="1"}catch{this._min=!1}}t(e,t){return P(this.hass,e,t)}setMin(e){this._min=e;try{localStorage.setItem(sh,e?"1":"0")}catch{}}toggleLights(e,t){if(e.stopPropagation(),this.readOnly)return;let[n,i]=mu(t);i.length&&this.hass.callService("light",n,{entity_id:i})}pick(e,t){this.dispatchEvent(new CustomEvent("room-pick",{detail:{floorId:e,roomId:t},bubbles:!0,composed:!0}))}render(){let e=this.building;if(!e||!this.hass)return w;if(this._min)return p`<button class="m3d-chip m3d-rb-open" aria-expanded="false" title=${this.t("room_bar")} @click=${()=>this.setMin(!1)}>▴ ${this.t("room_bar_rooms")}</button>`;let t=this.hass,n=Et(t,e,this.floorId),i=this.favorites?pu(t,e):[],r=!this.floorId&&e.floors.length>1,s=a=>e.floors.find(l=>l.id===a)?.name??"";return p`<div class="m3d-rb" role="toolbar" aria-label=${this.t("room_bar")}>
      <button class="m3d-rb-min" aria-expanded="true" title=${this.t("room_bar_hide")} aria-label=${this.t("room_bar_hide")} @click=${()=>this.setMin(!0)}>▾</button>
      ${i.map(a=>{let l=t.states[a.id],d=a.domain!=="homeassistant",c=this.readOnly||Y(l),u=()=>{c||(t.callService(a.domain,a.service,{entity_id:a.id}),this._fired=a.id,setTimeout(()=>this._fired=null,700))};return p`<div class="m3d-rb-card m3d-rb-fav ${a.on||this._fired===a.id?"m3d-rb-on":""} ${c?"m3d-rb-off":""}">
          <div class="m3d-rb-top"><b class="m3d-rb-name">${G(t,a.id)}</b></div>
          <div class="m3d-rb-row"></div>
          ${d?p`<button class="m3d-rb-act" ?disabled=${c} @click=${u}>${Ai(ah)} ${this.t("room_bar_activate")}</button>`:p`<button class="m3d-rb-switch" role="switch" aria-checked=${a.on} ?disabled=${c} @click=${u}>
                <span>${a.on?this.t("room_bar_on"):this.t("room_bar_off")}</span><i aria-hidden="true"></i>
              </button>`}
        </div>`})}
      ${i.length&&n.length?p`<span class="m3d-rb-sep" aria-hidden="true"></span>`:w}
      ${n.map(a=>{let l=a.temp===null&&!a.lights.length&&!a.open&&!a.playing,d=a.lightsOn.length>0;return p`<div
          class="m3d-rb-card ${l?"m3d-rb-quiet":""} ${a.active?"m3d-rb-active":""} ${a.roomId===this.roomId?"m3d-rb-sel":""}"
          role="button"
          tabindex="0"
          title=${r?`${a.name} \xB7 ${s(a.floorId)}`:a.name}
          aria-pressed=${a.roomId===this.roomId}
          @click=${()=>this.pick(a.floorId,a.roomId)}
          @keydown=${c=>c.target===c.currentTarget&&(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),this.pick(a.floorId,a.roomId))}
        >
          <div class="m3d-rb-top">
            <b class="m3d-rb-name">${a.name}</b>
            ${a.temp===null?w:p`<span class="m3d-rb-temp">${ne(t,a.temp,1)}°</span>`}
          </div>
          <div class="m3d-rb-row">
            ${r?p`<span class="m3d-rb-floor">${s(a.floorId)}</span>`:w}
            ${a.humidity===null?w:p`<span>${ne(t,a.humidity,0)} %</span>`}
            ${a.open?p`<span class="m3d-rb-state m3d-rb-win" title=${this.t("room_bar_open")}>${Ai(rb)}${a.open>1?a.open:""}</span>`:w}
            ${a.playing?p`<span class="m3d-rb-state m3d-rb-play" title=${this.t("room_bar_playing")}>${Ai(ah)}</span>`:w}
          </div>
          ${a.lights.length?p`<button
                class="m3d-rb-switch"
                role="switch"
                aria-checked=${d}
                aria-label=${`${this.t("room_bar_light")} ${a.name}`}
                ?disabled=${this.readOnly}
                @click=${c=>this.toggleLights(c,a)}
                @keydown=${c=>c.stopPropagation()}
              >
                <span>${Ai(Dn("light"))} ${d?`${this.t("room_bar_light")} \xB7 ${this.t("room_bar_lights",{n:a.lightsOn.length})}`:this.t("room_bar_light")}</span><i aria-hidden="true"></i>
              </button>`:p`<div class="m3d-rb-switch-gap"></div>`}
        </div>`})}
    </div>`}static styles=[Ee,De,se`
      :host {
        display: block;
        pointer-events: none;
      }
      .m3d-rb,
      .m3d-rb-open {
        pointer-events: auto;
      }
      /* one row of even cards, solid like the room panel, scrolling sideways */
      .m3d-rb {
        display: flex;
        align-items: stretch;
        gap: 8px;
        padding: 2px;
        overflow-x: auto;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
      }
      .m3d-rb::-webkit-scrollbar {
        display: none;
      }
      .m3d-rb-min {
        flex: none;
        width: 26px;
        padding: 0;
        border-radius: 12px;
        border: 1px solid var(--m3d-line);
        background: var(--m3d-chrome);
        color: var(--m3d-muted);
        font: inherit;
        cursor: pointer;
      }
      .m3d-rb-sep {
        flex: none;
        width: 1px;
        margin: 8px 0;
        background: var(--m3d-line);
      }
      .m3d-rb-card {
        flex: none;
        box-sizing: border-box;
        width: 164px;
        height: 96px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 9px 10px 8px 12px;
        border-radius: 14px;
        border: 1px solid var(--m3d-line);
        background: var(--m3d-chrome-solid);
        box-shadow: var(--m3d-shadow);
        color: var(--m3d-text);
        cursor: pointer;
        user-select: none;
      }
      .m3d-rb-top {
        display: flex;
        align-items: baseline;
        gap: 6px;
        min-width: 0;
      }
      .m3d-rb-name {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13px;
        font-weight: 700;
      }
      .m3d-rb-temp {
        flex: none;
        color: var(--m3d-accent);
        font-family: var(--m3d-title-font);
        font-size: 19px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      .m3d-rb-row {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 16px;
        color: var(--m3d-muted);
        font-size: 11px;
      }
      .m3d-rb-floor {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .m3d-rb-ico {
        width: 14px;
        height: 14px;
        flex: none;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.9;
        stroke-linecap: round;
        stroke-linejoin: round;
        vertical-align: -2px;
      }
      .m3d-rb-state {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      .m3d-rb-win {
        color: var(--m3d-danger);
      }
      .m3d-rb-play {
        color: var(--m3d-accent);
      }
      /* the switch at the foot of a card: a label and a small toggle */
      .m3d-rb-switch,
      .m3d-rb-act {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        height: 26px;
        padding: 0 4px 0 9px;
        border-radius: 999px;
        border: 1px solid var(--m3d-line);
        background: rgba(255, 255, 255, 0.04);
        color: var(--m3d-muted);
        font: inherit;
        font-size: 11px;
        cursor: pointer;
      }
      .m3d-rb-switch span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .m3d-rb-switch i {
        flex: none;
        position: relative;
        width: 28px;
        height: 16px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.14);
        transition: background 0.15s;
      }
      .m3d-rb-switch i::after {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #c9d6ee;
        transition: transform 0.15s;
      }
      .m3d-rb-switch[aria-checked="true"] {
        color: var(--m3d-warm);
        border-color: rgba(255, 181, 71, 0.45);
        background: rgba(255, 181, 71, 0.1);
      }
      .m3d-rb-switch[aria-checked="true"] i {
        background: var(--m3d-warm);
      }
      .m3d-rb-switch[aria-checked="true"] i::after {
        transform: translateX(12px);
        background: #1a1200;
      }
      .m3d-rb-act {
        justify-content: center;
        padding: 0 10px;
        color: var(--m3d-text);
      }
      .m3d-rb-switch:disabled,
      .m3d-rb-act:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .m3d-rb-switch-gap {
        height: 26px;
      }
      /* something on or open: a warm edge; the open room: the accent */
      .m3d-rb-active,
      .m3d-rb-on {
        border-color: rgba(255, 181, 71, 0.65);
        box-shadow: 0 0 14px rgba(255, 181, 71, 0.2), var(--m3d-shadow);
      }
      .m3d-rb-sel {
        border-color: var(--m3d-accent);
        box-shadow: 0 0 0 1px var(--m3d-accent) inset, var(--m3d-shadow);
      }
      .m3d-rb-quiet .m3d-rb-name {
        color: var(--m3d-muted);
      }
      .m3d-rb-fav {
        cursor: default;
      }
      .m3d-rb-off {
        opacity: 0.55;
      }
      @media (max-width: 600px) {
        .m3d-rb-card {
          width: 132px;
          height: 86px;
          padding: 7px 8px 6px 10px;
        }
        .m3d-rb-temp {
          font-size: 16px;
        }
      }
    `]};customElements.get("m3d-room-bar")||customElements.define("m3d-room-bar",oa);function ia(o){return o?.settings.person_look??"figure"}function Fi(o){return ia(o)!=="off"}var lh=["#ff5fd2","#37e0ff","#ffb84d","#7dff8a","#b18cff","#ff7a6b","#4dd2c0","#f5e663"];function Ri(o){let e=0;for(let t of o)e=e*31+t.charCodeAt(0)>>>0;return lh[e%lh.length]}var dh=o=>o.toLowerCase().replace(/[_\-]+/g," ").replace(/\s+/g," ").trim();function sb(o,e,t){let n=dh(t);if(!n||n==="unknown"||n==="unavailable"||n==="not home"||n==="away")return null;for(let i of e.floors)for(let r of i.rooms)if([r.name,r.area_id??"",r.area_id?o.areas?.[r.area_id]?.name??"":""].filter(Boolean).map(dh).includes(n))return{floorId:i.id,room:r};return null}function ch(o){let e=o.trim().split(/\s+/).filter(Boolean);return e.length?(e.length>1?e[0][0]+e[e.length-1][0]:e[0].slice(0,2)).toUpperCase():"?"}function ab(o,e){return["home","on","unknown","unavailable",""].includes(o)?!1:!(e&&o!=="not_home"&&lb(e,o))}function lb(o,e){let t=o.states["zone.home"]?.attributes;if(!t||typeof t.latitude!="number"||typeof t.longitude!="number")return!1;let n=Math.PI/180;for(let[i,r]of Object.entries(o.states)){if(!i.startsWith("zone.")||i==="zone.home")continue;let s=r.attributes;if(s.friendly_name!==e||typeof s.latitude!="number"||typeof s.longitude!="number")continue;let a=(s.latitude-t.latitude)*n,l=(s.longitude-t.longitude)*n,d=Math.sin(a/2)**2+Math.cos(t.latitude*n)*Math.cos(s.latitude*n)*Math.sin(l/2)**2;if(2*6371e3*Math.asin(Math.sqrt(d))<=(typeof t.radius=="number"?t.radius:100)+(typeof s.radius=="number"?s.radius:0))return!0}return!1}function uh(o,e){let t=[],n=new Map;for(let i of e.presence){let r=o.states[i.person];if(!r||!i.sensor||r.state!=="home"&&r.state!=="on")continue;let s=o.states[i.sensor];if(!s)continue;let a=sb(o,e,s.state);if(!a)continue;let l=n.get(a.room.id)??0;n.set(a.room.id,l+1);let[d,c]=rs(a.room.points),u=-Math.PI/2+.9+l*1.15,h=.75,m=r.attributes.friendly_name??i.person;t.push({id:i.person,name:m,initials:ch(m),picture:r.attributes.entity_picture??null,floorId:a.floorId,roomId:a.room.id,x:d+Math.cos(u)*h,z:c+Math.sin(u)*h})}return t}function Hi(o,e,t=new Set,n=Date.now()){let i=[];for(let[u,h]of Object.entries(o.states)){let m=h.attributes;if(!u.startsWith("sensor.")||m.neonplan_locate!==!0||typeof m.room_id!="string")continue;let _=null;for(let y of e.floors){let $=re(y).find(k=>k.id===m.room_id);$&&(_={floorId:y.id,room:$})}if(!_)continue;let b=typeof m.last_seen=="string"?Date.parse(m.last_seen):NaN,f=typeof m.since=="string"?Date.parse(m.since):NaN;i.push({entityId:u,name:typeof m.device_name=="string"?m.device_name:u,person:typeof m.person=="string"?m.person:null,floorId:_.floorId,room:_.room,seen:Number.isFinite(b)?b:0,since:Number.isFinite(f)?f:0,probability:typeof m.probability=="number"?m.probability:0,worn:m.wearable===!0})}let r=[],s=new Map,a=new Map,l=(u,h)=>{let m=s.get(u.room.id)??0;if(s.set(u.room.id,m+1),!h.thing){let v=a.get(u.room.id);if(!v){try{v=mb(o,e,u.floorId,u.room)}catch{v=[]}a.set(u.room.id,v)}let g=v.shift();for(;g&&!V(g,u.room.points);)g=v.shift();if(g){r.push({...h,floorId:u.floorId,roomId:u.room.id,x:g[0],z:g[1]});return}}let[_,b]=rs(u.room.points),f=-Math.PI/2+.9+m*1.15,y=[_+Math.cos(f)*.75,b+Math.sin(f)*.75],[$,k]=V(y,u.room.points)?y:[_,b];r.push({...h,floorId:u.floorId,roomId:u.room.id,x:$,z:k})},d=(u,h)=>l(u,{id:u.entityId,name:u.name,initials:u.name.slice(0,1).toUpperCase(),picture:null,color:h,entity:u.entityId,tag:u.name,thing:!0}),c=new Map;for(let u of i)u.person?c.set(u.person,[...c.get(u.person)??[],u]):d(u,Ri(u.entityId));for(let[u,h]of c){if(t.has(u))continue;let m=o.states[u];if(m&&ab(m.state,o)){for(let v of h)d(v,Ri(u));continue}let _=v=>v.reduce((g,x)=>x.seen>g.seen?x:g),b=h.filter(v=>v.worn&&n-v.seen<12e4),f=_(b.length?b:h),y=v=>n-v.seen<3e4&&n-f.seen<3e4&&v.since>=f.since-12e4,$=null;if(f.worn){let v=h.filter(x=>!x.worn&&x.room.id!==f.room.id&&y(x)),g=v.length?v.reduce((x,S)=>S.probability>x.probability?S:x):null;g&&n-f.since>=6e5&&g.since>f.since+12e4?($=f,f=g):g&&g.probability>f.probability+.15&&(f=g)}let k=m?.attributes.friendly_name??f.name;l(f,{id:u,name:k,initials:ch(k),picture:m?.attributes.entity_picture??null,color:Ri(u),entity:f.entityId,tag:k.split(/\s+/)[0]});for(let v of h)v===f||v.room.id===f.room.id||v!==$&&(v.worn&&n-v.seen<12e4||y(v))||d(v,Ri(u))}return r}var db=[[/sofa|couch|corner|chesterfield|recamiere|chaise|^module_/,["sofa","couch","wohnlandschaft","ecksofa","eckcouch"]],[/armchair|club_chair|wingback|recliner|lounge_chair|cocktail_chair|rocking_chair|bean_bag/,["sessel","armchair","ohrensessel","relaxsessel","chair"]],[/bed/,["bett","bed"]],[/^dining/,["esstisch","essen","essbereich","dining","tisch","table"]],[/^coffee/,["couchtisch"]],[/desk/,["schreibtisch","desk","arbeitsplatz","office"]]],cb=["terrasse","garten","balkon","aussen","draussen","terrace","garden","patio","balcony","outside"];function ub(o,e){let t=[],[n,i]=Ae(e.points),r=(s,a)=>s.points.some((l,d)=>{let c=s.points[(d+1)%s.points.length],[u,h]=[c[0]-l[0],c[1]-l[1]],m=u*u+h*h||1,_=Math.max(0,Math.min(1,((a[0]-l[0])*u+(a[1]-l[1])*h)/m));return Math.hypot(l[0]+_*u-a[0],l[1]+_*h-a[1])<.3});for(let s of o.openings){if(s.wall||s.type==="window"&&s.sill>.3||s.type==="garage")continue;let a=o.rooms.find(_=>_.id===s.room_id);if(!a)continue;let l=a.points[s.edge],d=a.points[(s.edge+1)%a.points.length];if(!l||!d)continue;let c=Math.hypot(d[0]-l[0],d[1]-l[1])||1,u=[l[0]+(d[0]-l[0])*s.offset/c,l[1]+(d[1]-l[1])*s.offset/c];if(!r(e,u))continue;let h=o.rooms.find(_=>_.id!==e.id&&r(_,u)),m=.6/(Math.hypot(n-u[0],i-u[1])||1);t.push({to:h?Cn(h.name):null,spot:[u[0]+(n-u[0])*m,u[1]+(i-u[1])*m]})}return t}var hb=["praesenz","presence","occupancy","anwesenheit","belegt","zone","bereich","raum","room","rest","sensor","fp2"],Cn=o=>o.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").split(/[^a-z0-9]+/).filter(e=>e.length>1);function mb(o,e,t,n){let i=e.floors.find(d=>d.id===t);if(!i||!n.area_id)return[];let r=i.furniture.filter(d=>V([d.x,d.z],n.points)),s=ub(i,n),a=[],l=new Set([...Cn(n.name),...Cn(o.areas?.[n.area_id]?.name??""),...Cn(n.area_id),...hb]);for(let[d,c]of Object.entries(o.states)){if(!d.startsWith("binary_sensor.")||c.state!=="on")continue;let u=c.attributes.device_class;if(u!=="occupancy"&&u!=="presence"||Re(o,d)!==n.area_id)continue;let m=new Set(Cn(String(c.attributes.friendly_name??d.slice(14))).filter(y=>!l.has(y))),_=r.find(y=>y.name&&Cn(y.name).some($=>m.has($))||db.some(([$,k])=>$.test(y.type.split(":").pop()??"")&&k.some(v=>m.has(v)))),b=_?null:s.find(y=>y.to?y.to.some($=>m.has($)):[...m].some($=>cb.some(k=>$.includes(k)))),f=_?[_.x,_.z]:b?b.spot:null;f&&!a.some(([y,$])=>y===f[0]&&$===f[1])&&a.push(f)}return a}function hh(o,e,t,n){let i=new Map,r=s=>!!s&&o.states[s]?.state==="on";for(let s of e.floors){let a=new Set;for(let d of s.rooms)for(let c of mi(o,ye(o,d.area_id)))K(c)==="light"&&a.add(c);for(let d of s.placements)K(d.entity_id)==="light"&&a.add(d.entity_id);let l=s.openings.filter(d=>{let c=t.get(d.id);if(!c)return!1;if(d.type==="garage")return(Ne(o,c,"garage").cover??1)<.95;if(d.type==="door")return r(c.contact)||r(c.contact2??null);let u=Ne(o,c,"window");return u.open>.5||u.tilt>.5||u.open2>.5||u.tilt2>.5}).length;i.set(s.id,{rooms:s.rooms.length,lightsOn:[...a].filter(d=>o.states[d]?.state==="on").length,open:l,persons:n.filter(d=>d.floorId===s.id).length})}return i}function mh(o,e){let t=[e.rooms===1?P(o,"floor_rooms_one"):P(o,"floor_rooms",{n:e.rooms})];return e.lightsOn&&t.push(P(o,"floor_lights",{n:e.lightsOn})),e.open&&t.push(P(o,"floor_open",{n:e.open})),e.persons&&t.push(P(o,"floor_persons",{n:e.persons})),t.join(" \xB7 ")}var Ft=(o,e)=>P(o,e);function he(o,e){if(!e||Y(e))return Ft(o,"state_unavailable");let t=e.attributes;switch(K(e.entity_id)){case"light":return e.state!=="on"?Ft(o,"state_off"):typeof t.brightness=="number"?`${Math.round(t.brightness/255*100)} %`:Ft(o,"state_on");case"switch":case"fan":{let n=Ft(o,e.state==="on"?"state_on":"state_off"),i=o?po(o,e.entity_id):null,r=i&&i!==e.entity_id?Number(o?.states[i]?.state):Number.NaN;if(!Number.isFinite(r))return n;let a=o?.states[i]?.attributes.unit_of_measurement==="kW"?r*1e3:r;return`${n} \xB7 ${a>=1e3?`${ne(o,a/1e3,1)} kW`:`${ne(o,a,0)} W`}`}case"cover":return typeof t.current_position=="number"&&e.state!=="opening"&&e.state!=="closing"?`${t.current_position} %`:Di(o,e.state);case"climate":{let n=typeof t.current_temperature=="number"?`${ne(o,t.current_temperature,1)} ${o?Ge(o):"\xB0C"}`:null;return e.state==="off"?n?`${n} \xB7 ${Ft(o,"state_off")}`:Ft(o,"state_off"):n??Di(o,e.state)}case"media":{let n=e.state==="playing"||e.state==="paused"||e.state==="on"||e.state==="idle",i=[t.app_name,t.media_title,t.source].find(r=>typeof r=="string"&&r);return n&&i?i:Di(o,e.state)}case"lock":case"camera":return Di(o,e.state);case"binary":return["door","window","opening","garage_door"].includes(t.device_class)?Ft(o,e.state==="on"?"state_open":"state_closed"):Ft(o,e.state==="on"?"state_detected":"state_clear");case"sensor":{let n=Number(e.state),i=t.unit_of_measurement??"",r=o?.entities?.[e.entity_id]?.display_precision??1;return Number.isFinite(n)?`${ne(o,n,r)}${i?` ${i}`:""}`:e.state}default:return""}}function Di(o,e){let t=`state_${e}`,n=P(o,t);return n===t?e:n}function ph(o,e){let t=[],n=new Set(e.floors.flatMap(i=>i.furniture.map(r=>r.look_of).filter(r=>!!r)));for(let i of e.floors)for(let r of i.placements){let s=K(r.entity_id),a=o.states[r.entity_id];if(!s||!a)continue;let l=i.rooms.find(c=>c.points.length>=3&&V([r.x,r.z],c.points))??null,d=l?.area_id?o.areas?.[l.area_id]?.name:void 0;t.push({id:r.entity_id,floorId:i.id,roomId:l?.id??null,x:r.x,z:r.z,y:r.y??$n(s,i.height,r.mount??null),lamp:s==="light"?r.mount??"ceiling":null,model:s==="camera"?r.mount==="ceiling"?"camera_ceiling":"camera_wall":void 0,...s==="camera"&&n.has(r.entity_id)?{ownLook:!0}:{},motion:s==="camera"?pb(o,r.entity_id):void 0,fov:r.fov??void 0,reach:r.reach??void 0,tilt:r.tilt??void 0,rotation:r.rotation??0,icon:r.icon?nt(r.icon):sn(s),cone:s==="camera"&&r.cone===!1?!1:void 0,name:r.name||G(o,r.entity_id,d),ownName:r.name||void 0,showName:!!r.show_name,text:he(o,a),active:He(a),unavailable:Y(a),glow:s==="light"?ra(We(a),r.glow_scale):null,show:r.marker??void 0,fixed:!!r.locked})}return t}function ko(o,e){let t=`${e} ${String(o.states[e]?.attributes.friendly_name??"")}`.toLowerCase().replace(/[_.-]/g," ");return/person|people|human|pedestrian/.test(t)?"person":/\bcar\b|vehicle|truck|bus|motorcycle|bicycle|fahrzeug|auto\b/.test(t)?"car":/\bdog\b|\bcat\b|\bpet\b|animal|bird|hund|katze|tier/.test(t)?"pet":"motion"}function pb(o,e){return Ze(o,e).some(t=>o.states[t]?.state==="on")}var fh=new Map;function gh(o){fh=new Map(o?.floors.flatMap(e=>e.placements.filter(t=>Array.isArray(t.detect_sensors)).map(t=>[t.entity_id,t.detect_sensors]))??[])}function Ze(o,e){return fh.get(e)??fb(o,e)}function fb(o,e){let t=o.entities?.[e]?.device_id;return t?Object.values(o.entities??{}).filter(n=>n.device_id===t&&n.entity_id.startsWith("binary_sensor.")).map(n=>n.entity_id).filter(n=>["motion","occupancy","presence"].includes(String(o.states[n]?.attributes.device_class))):[]}function _h(o){return o.floors.flatMap(e=>e.placements.map(t=>t.entity_id))}function Ie(o,e){o.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}function Ci(o,e){let t=e.slice(0,e.indexOf("."));return o.callService(t,"toggle",{entity_id:e})}function ra(o,e){return!o||e==null||e===1?o:{...o,level:Math.max(.02,Math.min(1.5,o.level*e))}}function Li(o,e,t){let{shown:n,more:i}=Tn(o,e,t),r=oi(e,t),s=new Set(e.furniture.filter(_=>r(_.x,_.z)&&Zt(_.type)&&_.entity?.startsWith("switch.")).map(_=>_.entity)),a=[],l=[],d=[],c=[],u=[];for(let _ of new Set([...n,...i])){let b=o.states[_];if(!b||Y(b))continue;let f=_.split(".")[0];f==="light"&&b.state==="on"?a.push(_):f==="fan"&&b.state==="on"?l.push(_):f==="switch"&&b.state==="on"&&s.has(_)?d.push(_):f==="media_player"&&b.state!=="off"&&b.state!=="standby"&&(b.attributes.device_class==="tv"?c.push(_):b.state==="playing"&&u.push(_))}let h=[],m=(_,b,f)=>f.length&&h.push({domain:_,service:b,data:{entity_id:f}});return m("light","turn_off",a),m("fan","turn_off",l),m("switch","turn_off",d),m("media_player","turn_off",c),m("media_player","media_pause",u),h}function Oi(o){return o.reduce((e,t)=>e+t.data.entity_id.length,0)}function Wi(o,e){let t=e.cleaning;if(!t||!o.states[t])return null;if(t.startsWith("vacuum."))return e.area_id&&_b(o.states[t])?{domain:"vacuum",service:"clean_area",data:{entity_id:t,cleaning_area_id:[e.area_id]}}:null;let[n,i]=at(t);return{domain:n,service:i,data:{entity_id:t}}}var gb=16384;function _b(o){return!!o&&o.entity_id.startsWith("vacuum.")&&((Number(o.attributes.supported_features)||0)&gb)!==0}function bh(o,e){if(!e)return null;for(let t of o){let n=t.rooms.find(i=>i.area_id===e);if(n)return{floor:t,room:n}}return null}var bb=4,vb=3e3,wb=8,yb=[[255,181,71],[255,236,210],[55,224,255],[91,124,255],[255,95,210],[120,255,150]],xb=o=>p`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d=${Dn(o)} />
  </svg>`,Ni={previous:"M6 6h2v12H6zM20 6v12l-10-6z",play:"M8 5v14l11-7z",pause:"M7 5h4v14H7zM13 5h4v14h-4z",next:"M16 6h2v12h-2zM4 6v12l10-6z"},sa=o=>p`<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d=${o} /></svg>`,aa=class extends ie{static properties={hass:{attribute:!1},room:{attribute:!1},floor:{attribute:!1},building:{attribute:!1},confirmEntities:{attribute:!1},sheets:{attribute:!1},readOnly:{type:Boolean},walk:{type:Boolean},collapsible:{type:Boolean},compact:{type:Boolean,reflect:!0},_showAll:{state:!0},_tick:{state:!0}};cameraTimer;memo=null;hasCameras=!1;constructor(){super(),this.room=null,this.floor=null,this.building=null,this.sheets=null,this.readOnly=!1,this._showAll=!1,this._tick=0}connectedCallback(){super.connectedCallback(),this.cameraTimer=setInterval(()=>{this.hasCameras&&!document.hidden&&this._tick++},vb)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.cameraTimer)}t(e,t){return P(this.hass,e,t)}call(e,t,n){this.readOnly||this.hass.callService(e,t,n)}renderRoomActions(e){if(this.readOnly)return w;let t=Wi(this.hass,e),n=this.floor?Li(this.hass,this.floor,e):[];if(!t&&!n.length)return w;let i=r=>r.forEach(s=>this.call(s.domain,s.service,s.data));return p`<div class="m3d-rp-sheets">
      ${t?p`<button class="m3d-rp-sheet" @click=${()=>i([t])}><span aria-hidden="true">🧹</span>${this.t("panel_clean")}</button>`:w}
      ${n.length?p`<button class="m3d-rp-sheet" @click=${()=>i(n)}><span aria-hidden="true">⏻</span>${this.t("panel_everything_off",{n:Oi(n)})}</button>`:w}
    </div>`}get areaName(){return this.room?.area_id?this.hass.areas?.[this.room.area_id]?.name:void 0}name(e){return G(this.hass,e,this.areaName,!0)}nameButton(e){return p`<button class="m3d-rp-name" title=${this.t("details")} @click=${()=>!this.readOnly&&Ie(this,e)}>${this.name(e)}</button>`}askFor(e){return!this.confirmEntities?.has(e)||confirm(this.t("confirm_switch",{name:this.name(e)}))}toggle(e,t,n){let i=()=>{this.readOnly||this.confirmEntities?.has(e.entity_id)&&!confirm(this.t("confirm_switch",{name:this.name(e.entity_id)}))||n()};return p`<button
      class="m3d-switch"
      role="switch"
      aria-checked=${t?"true":"false"}
      aria-label=${this.name(e.entity_id)}
      ?disabled=${Y(e)}
      @click=${i}
    ></button>`}renderHere(e){if(!this.building||!ht("locate")||!Fi(this.building))return w;let t=Hi(this.hass,this.building).filter(n=>n.roomId===e.id);return t.length?p`<p class="m3d-rp-facts m3d-rp-here">
      ${t.map((n,i)=>p`${i?", ":""}<span style="color:${n.color}">●</span> ${n.name}`)}
    </p>`:w}willUpdate(e){this.collapsible&&(e.has("room")||e.has("collapsible"))&&e.get("room")?.id!==this.room?.id&&(this.compact=!0),!this.collapsible&&this.compact&&(this.compact=!1)}render(){let e=this.room;if(!e||!this.hass)return w;let t=ye(this.hass,e.area_id),n=this.memo,{shown:i,more:r}=n&&n.entities===this.hass.entities&&n.floor===this.floor&&n.building===this.building&&n.room===e?n:this.memo={entities:this.hass.entities,floor:this.floor,building:this.building,room:e,...this.floor?Tn(this.hass,this.floor,e,this.building?yi(this.building,e.id):[]):{shown:t,more:[]}},s=fs(this.hass,r).map(v=>v.primary),a=s.length,l=this._showAll?[...i,...s]:i,d=v=>l.filter(g=>v.includes(K(g))).map(g=>this.hass.states[g]).filter(g=>!!g),c=d(["light"]),u=d(["cover"]),h=d(["climate"]),m=d(["media"]),_=d(["switch","fan","lock"]),b=d(["sensor","binary"]),f=d(["camera"]);this.hasCameras=f.length>0;let y=d(["scene","script"]),$=this.facts(h),k=c.filter(v=>v.state==="on");return p`<section class="m3d-rp ${this.readOnly?"m3d-rp-ro":""}" aria-label=${e.name}>
      <header class="m3d-rp-head">
        <div>
          <h2>${e.name}</h2>
          ${$.length?p`<p class="m3d-rp-facts">${$.join(" \xB7 ")}</p>`:w}
          ${this.renderHere(e)}
          ${this.renderRoomActions(e)}
          ${this.readOnly?p`<p class="m3d-rp-facts m3d-rp-ro-note">⏪ ${this.t("tt_readonly")}</p>`:w}
          ${this.sheets?.length&&!this.readOnly?p`<div class="m3d-rp-sheets">
                ${this.sheets.map(v=>p`<button class="m3d-rp-sheet" @click=${()=>this.dispatchEvent(new CustomEvent("sheet-open",{detail:{id:v.id},bubbles:!0,composed:!0}))}>
                    <span aria-hidden="true">${v.icon}</span>${v.title}
                  </button>`)}
              </div>`:w}
        </div>
        ${this.walk&&!this.readOnly&&e.points.length>=3?p`<button class="m3d-rp-close m3d-rp-walk" title=${this.t("walk_start")} aria-label=${this.t("walk_start")} @click=${()=>this.fire("walk-here")}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.5" r="1.8" /><path d="m9 20 2.5-6 2.5 2.5V21M7.5 11l3-3.5 3.5 1.5 2 3.5M11.5 14l1-5" /></svg>
            </button>`:w}
        <button class="m3d-rp-close" aria-label=${this.t("close")} @click=${()=>this.fire("close")}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </header>
      ${this.collapsible&&e.area_id&&l.length?p`<button class="m3d-rp-fold" aria-expanded=${!this.compact} @click=${()=>this.compact=!this.compact}>
            <span aria-hidden="true">${this.compact?"\u25B4":"\u25BE"}</span>
            ${this.compact?`${this.t("panel_fold_open")}${k.length?` \xB7 ${this.t("panel_fold_lights",{n:k.length})}`:""}`:this.t("panel_fold_close")}
          </button>`:w}
      <div class="m3d-rp-body">
        ${e.area_id?l.length?w:p`<p class="m3d-rp-note">${this.t("panel_empty")}</p>`:p`<p class="m3d-rp-note">${this.t("panel_no_area")}</p>`}
        ${c.length?this.section("panel_lights",c.map(v=>this.lightRow(v)),p`${k.length<c.length?p`<button class="m3d-btn m3d-rp-small" @click=${()=>this.call("light","turn_on",{entity_id:c.filter(v=>!Y(v)).map(v=>v.entity_id)})}>
                    ${this.t("panel_all_on")}
                  </button>`:w}${k.length?p`<button class="m3d-btn m3d-rp-small" @click=${()=>this.call("light","turn_off",{entity_id:k.map(v=>v.entity_id)})}>
                    ${this.t("panel_all_off")}
                  </button>`:w}`):w}
        ${u.length?this.section("panel_covers",u.map(v=>this.coverRow(v)),u.length>1?p`<button class="m3d-btn m3d-rp-small" @click=${()=>this.covers(u,"open")}>
                      ${this.t("panel_all_open")}</button
                    ><button class="m3d-btn m3d-rp-small" @click=${()=>this.covers(u,"close")}>
                      ${this.t("panel_all_close")}
                    </button>`:w):w}
        ${h.length?this.section("panel_climate",h.map(v=>this.climateRow(v))):w}
        ${m.length?this.section("panel_media",m.map(v=>this.mediaRow(v))):w}
        ${_.length?this.section("panel_switches",_.map(v=>this.switchRow(v))):w}
        ${f.length?this.section("panel_cameras",f.map(v=>this.cameraTile(v))):w}
        ${b.length?this.section("panel_sensors",b.map(v=>this.sensorRow(v))):w}
        ${y.length?this.section("panel_scenes",[p`<div class="m3d-rp-scenes">
                  ${y.map(v=>p`<button
                      class="m3d-btn"
                      ?disabled=${Y(v)}
                      @click=${()=>this.call(K(v.entity_id)==="scene"?"scene":"script","turn_on",{entity_id:v.entity_id})}
                    >
                      ${this.name(v.entity_id)}
                    </button>`)}
                </div>`]):w}
        ${a?p`<button class="m3d-btn m3d-rp-small m3d-rp-more" @click=${()=>this._showAll=!this._showAll}>
              ${this._showAll?this.t("panel_less"):this.t("panel_more",{n:a})}
            </button>`:w}
      </div>
    </section>`}facts(e){let t=[],n=this.room,i=(l,d)=>{let c=Fe(this.hass,this.floor,n,l);if(c===null)return null;if(l==="temperature")return`${ne(this.hass,Mt(this.hass,c),1)} ${Ge(this.hass)}`;let u=us(this.hass,this.floor,n,l)[0],h=this.hass.states[u]?.attributes.unit_of_measurement??d;return`${ne(this.hass,c,1)} ${h}`},r=e.find(l=>typeof l.attributes.current_temperature=="number"),s=i("temperature","\xB0C");s?t.push(s):r&&n.climate?.temperature!=="none"&&t.push(`${ne(this.hass,r.attributes.current_temperature,1)} ${Ge(this.hass)}`);let a=i("humidity","%");return a&&t.push(a),t}section(e,t,n=w){return p`<div class="m3d-rp-sec">
      <div class="m3d-rp-sec-head"><h3>${this.t(e)}</h3>${n}</div>
      ${t}
    </div>`}rowIcon(e,t){let n=this.floor,i=n?.furniture.find(s=>s.icon&&(s.entity===t||s.fan===t))?.icon??n?.placements.find(s=>s.icon&&s.entity_id===t)?.icon;if(!i)return xb(e);let r=i.replace(/^mdi:/,"").replace(/[^a-z0-9-]/gi,"");return p`<ha-icon icon=${`mdi:${r}`} style="--mdc-icon-size:18px"></ha-icon>`}lightRow(e){let t=e.attributes,n=e.state==="on",i=t.supported_color_modes??[],r=i.some(h=>h!=="onoff"),s=i.includes("color_temp"),a=i.some(h=>["hs","rgb","rgbw","rgbww","xy"].includes(h)),l=typeof t.brightness=="number"?Math.round(t.brightness/255*100):100,d=t.min_color_temp_kelvin??2200,c=t.max_color_temp_kelvin??6500,u=e.entity_id;return p`<div class="m3d-rp-row">
      <span class="m3d-rp-icon ${n?"m3d-rp-on":""}">${this.rowIcon("light",u)}</span>
      ${this.nameButton(u)}
      <span class="m3d-rp-state">${this.stateOf(e)}</span>
      ${this.toggle(e,n,()=>this.call("light","toggle",{entity_id:u}))}
      ${n&&r?p`<label class="m3d-rp-slider"
            ><span>${this.t("brightness")}</span>
            <input
              type="range"
              min="1"
              max="100"
              .value=${String(l)}
              @change=${h=>this.call("light","turn_on",{entity_id:u,brightness_pct:Number(h.target.value)})}
          /></label>`:w}
      ${n&&s?p`<label class="m3d-rp-slider m3d-rp-ct"
            ><span>${this.t("color_temp")}</span>
            <input
              type="range"
              min=${d}
              max=${c}
              step="50"
              .value=${String(t.color_temp_kelvin??d)}
              @change=${h=>this.call("light","turn_on",{entity_id:u,color_temp_kelvin:Number(h.target.value)})}
          /></label>`:w}
      ${n&&a?p`<div class="m3d-rp-swatches" role="group" aria-label=${this.t("color")}>
            ${yb.map(h=>p`<button
                class="m3d-rp-swatch"
                style="--c: rgb(${h.join(",")})"
                aria-label="rgb(${h.join(", ")})"
                @click=${()=>this.call("light","turn_on",{entity_id:u,rgb_color:h})}
              ></button>`)}
          </div>`:w}
    </div>`}covers(e,t){let n=e.filter(i=>!Y(i)).map(i=>i.entity_id);for(let i of di(this.hass,n,t))this.call("cover",i.service,i.data)}coverRow(e){let t=e.attributes,n=t.supported_features??0,i=e.entity_id,r=Y(e);return p`<div class="m3d-rp-row">
      <span class="m3d-rp-icon">${this.rowIcon("cover",e.entity_id)}</span>
      ${this.nameButton(i)}
      <span class="m3d-rp-state">${this.stateOf(e)}</span>
      <div class="m3d-rp-buttons">
        <button class="m3d-btn m3d-rp-small" ?disabled=${r} @click=${()=>this.askFor(i)&&this.covers([e],"open")}>${this.t("cover_open")}</button>
        ${n&wb||n&64&&!(n&3)?p`<button class="m3d-btn m3d-rp-small" ?disabled=${r} @click=${()=>this.covers([e],"stop")}>${this.t("cover_stop")}</button>`:w}
        <button class="m3d-btn m3d-rp-small" ?disabled=${r} @click=${()=>this.askFor(i)&&this.covers([e],"close")}>${this.t("cover_close")}</button>
      </div>
      ${n&bb&&typeof t.current_position=="number"?p`<label class="m3d-rp-slider"
            ><span>${this.t("position")}</span>
            <input
              type="range"
              min="0"
              max="100"
              ?disabled=${r}
              .value=${String(t.current_position)}
              @change=${s=>this.call("cover","set_cover_position",{entity_id:i,position:Number(s.target.value)})}
          /></label>`:w}
      ${n&128&&typeof t.current_tilt_position=="number"?p`<label class="m3d-rp-slider"
            ><span>${this.t("cover_tilt")}</span>
            <input
              type="range"
              min="0"
              max="100"
              ?disabled=${r}
              .value=${String(Sn(e,mo(this.building,i))??0)}
              @change=${s=>{let a=Number(s.target.value);this.call("cover","set_cover_tilt_position",{entity_id:i,tilt_position:mo(this.building,i)?100-a:a})}}
          /></label>`:li(this.hass?.states[i])?p`<div class="m3d-rp-buttons">
              ${n&16?p`<button class="m3d-btn m3d-rp-small" ?disabled=${r} @click=${()=>this.call("cover","open_cover_tilt",{entity_id:i})}>${this.t("cover_tilt_open")}</button>`:w}
              ${n&32?p`<button class="m3d-btn m3d-rp-small" ?disabled=${r} @click=${()=>this.call("cover","close_cover_tilt",{entity_id:i})}>${this.t("cover_tilt_close")}</button>`:w}
            </div>`:w}
    </div>`}climateRow(e){let t=e.attributes,n=e.entity_id,i=typeof t.temperature=="number"?t.temperature:null,r=t.target_temp_step??.5,s=t.min_temp??5,a=t.max_temp??30,l=t.hvac_modes??[],d=c=>this.call("climate","set_temperature",{entity_id:n,temperature:Math.min(a,Math.max(s,Math.round(c/r)*r))});return p`<div class="m3d-rp-row">
      <span class="m3d-rp-icon ${t.hvac_action==="heating"?"m3d-rp-on":""}">${this.rowIcon("climate",e.entity_id)}</span>
      ${this.nameButton(n)}
      <span class="m3d-rp-state">${this.stateOf(e)}</span>
      ${i!==null?p`<div class="m3d-rp-stepper m3d-rp-wide">
            <button class="m3d-btn" aria-label=${this.t("temp_down")} @click=${()=>d(i-r)}>−</button>
            <span><small>${this.t("target_temp")}</small> ${ne(this.hass,i,1)} ${Ge(this.hass)}</span>
            <button class="m3d-btn" aria-label=${this.t("temp_up")} @click=${()=>d(i+r)}>+</button>
          </div>`:w}
      ${l.length>1?p`<div class="m3d-rp-chips">
            ${l.map(c=>p`<button
                class="m3d-chip"
                aria-pressed=${e.state===c}
                @click=${()=>this.call("climate","set_hvac_mode",{entity_id:n,hvac_mode:c})}
              >
                ${this.stateLabel(c)}
              </button>`)}
          </div>`:w}
    </div>`}stateOf(e,t=he(this.hass,e)){if(this.room?.no_state?.includes(e.entity_id))return"";let n=K(e.entity_id);return e.state==="unknown"&&n!=="sensor"&&n!=="binary"?"":t}stateLabel(e){let t=`state_${e}`,n=this.t(t);return n===t?e:n}mediaRow(e){let t=e.attributes,n=e.entity_id,i=Y(e)||e.state==="off",r=[t.media_title,t.media_artist].filter(s=>typeof s=="string"&&s).join(" \xB7 ");return p`<div class="m3d-rp-row">
      <span class="m3d-rp-icon ${e.state==="playing"?"m3d-rp-on":""}">${this.rowIcon("media",e.entity_id)}</span>
      ${this.nameButton(n)}
      <span class="m3d-rp-state">${this.stateOf(e,this.stateLabel(e.state))}</span>
      ${r?p`<p class="m3d-rp-media m3d-rp-wide">${r}</p>`:w}
      <div class="m3d-rp-buttons m3d-rp-wide">
        <button class="m3d-btn m3d-rp-small" aria-label=${this.t("previous")} ?disabled=${i} @click=${()=>this.call("media_player","media_previous_track",{entity_id:n})}>
          ${sa(Ni.previous)}
        </button>
        <button class="m3d-btn m3d-rp-small" aria-label=${this.t("play_pause")} ?disabled=${Y(e)} @click=${()=>this.call("media_player",e.state==="playing"?"media_pause":"media_play",{entity_id:n})}>
          ${sa(e.state==="playing"?Ni.pause:Ni.play)}
        </button>
        <button class="m3d-btn m3d-rp-small" aria-label=${this.t("next")} ?disabled=${i} @click=${()=>this.call("media_player","media_next_track",{entity_id:n})}>
          ${sa(Ni.next)}
        </button>
      </div>
      ${typeof t.volume_level=="number"?p`<label class="m3d-rp-slider"
            ><span>${this.t("volume")}</span>
            <input
              type="range"
              min="0"
              max="100"
              .value=${String(Math.round(t.volume_level*100))}
              @change=${s=>this.call("media_player","volume_set",{entity_id:n,volume_level:Number(s.target.value)/100})}
          /></label>`:w}
    </div>`}switchRow(e){let t=e.entity_id,n=K(t),i=t.slice(0,t.indexOf(".")),r=n==="lock"?e.state==="unlocked"||e.state==="open":e.state==="on",s=()=>n==="lock"?this.call("lock",r?"lock":"unlock",{entity_id:t}):this.call(i,"toggle",{entity_id:t});return p`<div class="m3d-rp-row">
      <span class="m3d-rp-icon ${r?"m3d-rp-on":""}">${this.rowIcon(n,t)}</span>
      ${this.nameButton(t)}
      <span class="m3d-rp-state">${this.stateOf(e)}</span>
      ${this.toggle(e,r,s)}
    </div>`}cameraTile(e){let t=e.attributes.entity_picture,n=t&&!Y(e)?t.startsWith("data:")?t:`${t}${t.includes("?")?"&":"?"}fp3d=${this._tick}`:null,i=this.floor?.placements.some(r=>r.entity_id===e.entity_id);return p`<div class="m3d-rp-camera-wrap">
      <button class="m3d-rp-camera" title=${this.t("camera_live")} @click=${()=>!this.readOnly&&Ie(this,e.entity_id)}>
        ${n?p`<img src=${n} alt=${this.name(e.entity_id)} loading="lazy" />`:p`<span class="m3d-rp-note">${he(this.hass,e)}</span>`}
        <span class="m3d-rp-camera-name">${this.name(e.entity_id)}</span>
      </button>
      ${i?p`<button
            class="m3d-rp-look"
            title=${this.t("through_camera")}
            @click=${()=>this.dispatchEvent(new CustomEvent("camera-look",{detail:{entity:e.entity_id},bubbles:!0,composed:!0}))}
          >
            📷 ${this.t("through_camera")}
          </button>`:w}
    </div>`}sensorRow(e){let t=K(e.entity_id),n=t==="binary"&&e.state==="on";return p`<div class="m3d-rp-row">
      <span class="m3d-rp-icon ${n?"m3d-rp-on":""}">${this.rowIcon(t,e.entity_id)}</span>
      ${this.nameButton(e.entity_id)}
      <span class="m3d-rp-state">${this.stateOf(e)}</span>
    </div>`}fire(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}static styles=[Ee,De,se`
      :host {
        display: block;
      }
      .m3d-rp {
        /* the host may be pointer-events: none so the 3D view stays usable around the panel */
        pointer-events: auto;
        display: flex;
        flex-direction: column;
        max-height: 100%;
        min-height: 0;
        background: var(--m3d-chrome-solid);
        border: 1px solid var(--m3d-line);
        border-radius: 18px;
        box-shadow: var(--m3d-shadow);
        overflow: hidden;
      }
      /* time travel: the controls show the past and take no touches (the list still scrolls) */
      .m3d-rp-ro .m3d-rp-body :is(button, input, select) {
        pointer-events: none;
      }
      .m3d-rp-ro-note {
        color: #ffb020;
      }
      .m3d-rp-head {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 14px 14px 10px 16px;
        border-bottom: 1px solid var(--m3d-line);
      }
      .m3d-rp-head > div {
        flex: 1;
        min-width: 0;
      }
      .m3d-rp-sheets {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 8px;
      }
      .m3d-rp-sheet {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--m3d-line);
        background: color-mix(in srgb, var(--m3d-accent, #37e0ff) 12%, transparent);
        color: inherit;
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .m3d-rp-sheet:hover {
        border-color: var(--m3d-accent, #37e0ff);
      }
      h2 {
        margin: 0;
        font: 700 21px var(--m3d-title-font);
        letter-spacing: -0.01em;
      }
      .m3d-rp-facts {
        margin: 2px 0 0;
        color: var(--m3d-muted);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }
      @media (pointer: coarse) {
        .m3d-rp-close {
          width: 40px;
          height: 40px;
        }
        .m3d-rp-swatch {
          width: 36px;
          height: 36px;
        }
        .m3d-rp-small {
          min-height: 36px;
        }
      }
      .m3d-rp-close {
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.06);
        color: var(--m3d-text);
        cursor: pointer;
      }
      .m3d-rp-fold {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 40px;
        padding: 6px 14px;
        border: none;
        border-bottom: 1px solid var(--m3d-line);
        background: rgba(255, 255, 255, 0.04);
        color: var(--m3d-text);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      :host([compact]) .m3d-rp-fold {
        border-bottom: none;
      }
      :host([compact]) .m3d-rp-body {
        display: none;
      }
      .m3d-rp-walk {
        margin-right: 6px;
        color: #37e0ff;
      }
      .m3d-rp-body {
        overflow-y: auto;
        padding: 6px 14px 16px 16px;
        display: grid;
        gap: 14px;
        overscroll-behavior: contain;
      }
      .m3d-rp-note {
        color: var(--m3d-muted);
        font-size: 13px;
        margin: 8px 0 0;
      }
      .m3d-rp-sec-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 6px;
      }
      h3 {
        margin: 0;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--m3d-muted);
      }
      .m3d-rp-row {
        display: grid;
        grid-template-columns: 28px 1fr auto auto;
        align-items: center;
        gap: 6px 10px;
        padding: 9px 0;
        border-bottom: 1px solid var(--m3d-line);
      }
      .m3d-rp-row:last-child {
        border-bottom: none;
      }
      .m3d-rp-row > :nth-child(n + 5),
      .m3d-rp-row > .m3d-rp-wide {
        grid-column: 2 / -1;
      }
      .m3d-rp-icon {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        color: var(--m3d-muted);
        background: rgba(91, 124, 255, 0.12);
      }
      .m3d-rp-on {
        color: #2a1a00;
        background: var(--m3d-warm);
        box-shadow: 0 0 14px rgba(255, 181, 71, 0.55);
      }
      .m3d-rp-name {
        font: inherit;
        font-weight: 500;
        color: var(--m3d-text);
        background: none;
        border: none;
        padding: 0;
        text-align: left;
        cursor: pointer;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .m3d-rp-state {
        font-size: 12.5px;
        color: var(--m3d-muted);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        max-width: 110px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .m3d-rp-row > .m3d-rp-state:last-child {
        grid-column: 3 / -1;
        justify-self: end;
      }
      .m3d-switch {
        position: relative;
        width: 44px;
        height: 26px;
        border-radius: 999px;
        border: none;
        background: rgba(255, 255, 255, 0.1);
        cursor: pointer;
      }
      .m3d-switch::after {
        content: "";
        position: absolute;
        top: 3px;
        left: 3px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #e6eefc;
        transition: transform 0.2s ease;
      }
      .m3d-switch[aria-checked="true"] {
        background: var(--m3d-warm);
      }
      .m3d-switch[aria-checked="true"]::after {
        transform: translateX(18px);
      }
      .m3d-switch:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .m3d-rp-slider {
        display: grid;
        grid-template-columns: 110px 1fr;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        color: var(--m3d-muted);
      }
      .m3d-rp-slider input {
        width: 100%;
        accent-color: var(--m3d-accent);
      }
      .m3d-rp-ct input {
        accent-color: var(--m3d-warm);
      }
      .m3d-rp-swatches,
      .m3d-rp-buttons,
      .m3d-rp-chips,
      .m3d-rp-scenes {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .m3d-rp-swatch {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: var(--c);
        box-shadow: 0 0 10px var(--c);
        cursor: pointer;
      }
      .m3d-rp-camera {
        position: relative;
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        margin: 6px 0;
        padding: 0;
        border: 1px solid var(--m3d-line);
        border-radius: 12px;
        overflow: hidden;
        background: #05080f;
        cursor: pointer;
      }
      .m3d-rp-camera img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .m3d-rp-camera-wrap {
        position: relative;
      }
      .m3d-rp-look {
        position: absolute;
        right: 8px;
        bottom: 12px;
        padding: 4px 10px;
        border: 1px solid var(--m3d-line);
        border-radius: 999px;
        background: rgba(7, 11, 20, 0.8);
        color: var(--m3d-accent);
        font: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      .m3d-rp-camera-name {
        position: absolute;
        left: 8px;
        bottom: 6px;
        padding: 2px 8px;
        border-radius: 8px;
        background: rgba(7, 11, 20, 0.75);
        color: var(--m3d-text);
        font-size: 12px;
        font-weight: 600;
      }
      .m3d-rp-more {
        justify-self: start;
      }
      .m3d-rp-small {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 5px 10px;
        min-height: 30px;
        font-size: 13px;
      }
      .m3d-rp-stepper {
        display: flex;
        align-items: center;
        gap: 10px;
        font-variant-numeric: tabular-nums;
        font-weight: 600;
      }
      .m3d-rp-stepper small {
        color: var(--m3d-muted);
        font-weight: 500;
        margin-right: 4px;
      }
      .m3d-rp-stepper .m3d-btn {
        width: 36px;
        padding: 4px 0;
        font-size: 17px;
      }
      .m3d-rp-chips .m3d-chip {
        box-shadow: none;
        border: 1px solid var(--m3d-line);
        min-height: 30px;
        padding: 4px 11px;
        font-size: 13px;
      }
      .m3d-rp-media {
        margin: 0;
        font-size: 12.5px;
        color: var(--m3d-muted);
      }
      button:focus-visible,
      input:focus-visible {
        outline: 2px solid var(--m3d-accent);
        outline-offset: 2px;
      }
    `]};customElements.get("m3d-room-panel")||customElements.define("m3d-room-panel",aa);var kb=/^(light|switch|fan|input_boolean|cover|lock|scene|script|button|input_button|media_player|climate)\./;function $b(o){if(typeof o.attributes.icon=="string")return o.attributes.icon;let e=o.entity_id.split(".")[0],t=String(o.attributes.device_class??""),n=o.state==="on"||o.state==="open";switch(e){case"light":return n?"mdi:lightbulb-on":"mdi:lightbulb-outline";case"switch":return t==="outlet"?"mdi:power-socket-eu":"mdi:toggle-switch-variant";case"fan":return"mdi:fan";case"cover":return o.state==="closed"?"mdi:window-shutter":"mdi:window-shutter-open";case"lock":return o.state==="locked"?"mdi:lock":"mdi:lock-open-variant";case"climate":return"mdi:thermostat";case"camera":return"mdi:cctv";case"media_player":return"mdi:television";case"vacuum":return"mdi:robot-vacuum";case"binary_sensor":return/door|window|opening|garage/.test(t)?n?"mdi:door-open":"mdi:door-closed":/motion|occupancy|presence/.test(t)?n?"mdi:motion-sensor":"mdi:motion-sensor-off":/smoke|gas|carbon_monoxide/.test(t)?"mdi:smoke-detector":/moisture/.test(t)?"mdi:water-alert":"mdi:checkbox-blank-circle-outline";case"sensor":return t==="temperature"?"mdi:thermometer":t==="humidity"?"mdi:water-percent":t==="power"?"mdi:flash":"mdi:gauge";case"scene":return"mdi:palette";case"script":return"mdi:script-text";default:return"mdi:circle-medium"}}function Sb(o){let e=o.entity_id.split(".")[0];return{light:"\u{1F4A1}",switch:"\u{1F50C}",fan:"\u{1F300}",cover:"\u{1FA9F}",lock:"\u{1F512}",climate:"\u{1F321}",camera:"\u{1F4F7}",media_player:"\u{1F4FA}",vacuum:"\u{1F916}",sensor:"\u{1F4DF}",binary_sensor:"\u25C9",scene:"\u{1F3A8}",script:"\u25B6"}[e]??"\u2022"}function Mb(o){let e=o.map(h=>h[0]),t=o.map(h=>h[1]),[n,i,r,s]=[Math.min(...e),Math.max(...e),Math.min(...t),Math.max(...t)],a=h=>{let m=!1;for(let _=0,b=o.length-1;_<o.length;b=_++){let f=o[_],y=o[b];f[1]>h[1]!=y[1]>h[1]&&h[0]<(y[0]-f[0])*(h[1]-f[1])/(y[1]-f[1])+f[0]&&(m=!m)}return m},l=h=>{let m=1/0;for(let _=0;_<o.length;_++){let b=o[_],f=o[(_+1)%o.length],y=f[0]-b[0],$=f[1]-b[1],k=Math.max(0,Math.min(1,((h[0]-b[0])*y+(h[1]-b[1])*$)/(y*y+$*$||1)));m=Math.min(m,Math.hypot(h[0]-b[0]-y*k,h[1]-b[1]-$*k))}return m},d=[(n+i)/2,(r+s)/2],c=-1/0,u=14;for(let h=0;h<=u;h++)for(let m=0;m<=u;m++){let _=[n+(i-n)*h/u,r+(s-r)*m/u];if(!a(_))continue;let b=Math.round(l(_)*10)/10-Math.hypot(_[0]-(n+i)/2,_[1]-(r+s)/2)*.01;b>c&&(c=b,d=_)}return d}function Tb(o){return o.entity_id.startsWith("cover.")?!1:["on","opening","unlocked","playing","heat","cool","heat_cool","cleaning","home"].includes(o.state)}var la=class extends ie{static properties={hass:{attribute:!1},building:{attribute:!1},floorId:{attribute:!1},_floor:{state:!0},_info:{state:!0}};pressTimer;pressed=!1;constructor(){super(),this.hass=null,this.building=null,this.floorId=null,this._floor=null,this._info=null}floors(){return(this.building?.floors??[]).filter(e=>e.rooms.some(t=>t.points.length>=3))}shown(){let e=this.floors(),t=this._floor??this.floorId;return e.find(n=>n.id===t)??[...e].sort((n,i)=>Math.abs(n.elevation)-Math.abs(i.elevation))[0]??null}devices(e){let t=this.hass,n=new Map;for(let i of e.placements)t.states[i.entity_id]&&n.set(i.entity_id,{id:i.entity_id,x:i.x,z:i.z});for(let i of e.furniture){let r=i.entity&&i.entity!=="none"?i.entity:null;!r||!t.states[r]||n.has(r)||(Zt(i.type)||i.type==="model3d"||/oven|hob|washer|dryer|dishwasher|fridge|tv|radiator|ac_unit|stove/.test(i.type))&&n.set(r,{id:r,x:i.x,z:i.z})}return[...n.values()]}act(e){let t=this.hass,n=t?.states[e];if(!t||!n)return;let i=e.split(".")[0];if(!kb.test(e))return this.more(e);i==="cover"?t.callService("cover","toggle",{entity_id:e}):i==="lock"?t.callService("lock",n.state==="locked"?"unlock":"lock",{entity_id:e}):i==="scene"||i==="script"?t.callService(i,"turn_on",{entity_id:e}):i==="button"||i==="input_button"?t.callService(i,"press",{entity_id:e}):i==="climate"?this.more(e):t.callService("homeassistant","toggle",{entity_id:e})}more(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}down(e){this.pressed=!1,clearTimeout(this.pressTimer),this.pressTimer=setTimeout(()=>{this.pressed=!0,this.more(e)},500)}up(e){clearTimeout(this.pressTimer),this.pressed||this.act(e),this.pressed=!1}render(){let e=this.hass,t=this.shown();if(!e||!t)return p`<div class="empty">
        ${P(e??void 0,"m3d_map_empty")}
      </div>`;let n=t.rooms.flatMap(g=>g.points),i=n.map(g=>g[0]),r=n.map(g=>g[1]),s=.6,a=Math.min(...i)-s,l=Math.min(...r)-s,d=Math.max(...i)-Math.min(...i)+2*s,c=Math.max(...r)-Math.min(...r)+2*s,u=Math.max(d,c),h=Math.max(.16,Math.min(.3,u/34)),m=this.devices(t),_=(g,x)=>{let S=!1;for(let I=0,z=x.length-1;I<x.length;z=I++){let A=x[I],F=x[z];A[1]>g[1]!=F[1]>g[1]&&g[0]<(F[0]-A[0])*(g[1]-A[1])/(F[1]-A[1])+A[0]&&(S=!S)}return S},b=Tt(e,[t]),f=t.rooms.filter(g=>g.points.length>=3).map(g=>{let x=m.filter(z=>z.id.startsWith("light.")&&_([z.x,z.z],g.points)).map(z=>We(e.states[z.id])).filter(z=>!!z).sort((z,A)=>A.level-z.level)[0],S=x?`rgba(${x.color.map(z=>Math.round(z*255)).join(",")},${(.25+.35*x.level).toFixed(2)})`:"var(--m3d-map-room)",I=g.points.map((z,A)=>`${A?"L":"M"}${z[0]},${z[1]}`).join(" ")+"Z";return Te`<path d=${I} class="room ${x?"lit":""}" style="fill:${S}"></path>`}),y=t.rooms.filter(g=>g.points.length>=3).map(g=>{let x=Mb(g.points),S=Fe(e,t,g,"temperature"),I=Math.max(...g.points.map(M=>M[0]))-Math.min(...g.points.map(M=>M[0])),z=Math.abs($t(g.points))<4,A=Math.max(...g.points.map(M=>M[1]))-Math.min(...g.points.map(M=>M[1])),F=Math.min(z?h*.75:h*1.05,I/Math.max(4,g.name.length*.62),A*.3);return Te`<text x=${x[0]} y=${x[1]-(z?0:h*.9)} class="name" font-size=${F}>${g.name}</text>
          ${S!==null&&!z?Te`<text x=${x[0]} y=${x[1]+h*.4} class="temp" font-size=${h*.95}>${S.toFixed(1)}°</text>`:w}`}),$=t.openings.map(g=>{let x=t.rooms.find(Z=>Z.id===g.room_id);if(!x||x.points.length<3)return w;let S=x.points[g.edge%x.points.length],I=x.points[(g.edge+1)%x.points.length],z=Math.hypot(I[0]-S[0],I[1]-S[1])||1,A=(I[0]-S[0])/z,F=(I[1]-S[1])/z,M=S[0]+A*g.offset,E=S[1]+F*g.offset,D=b.get(g.id),H=D?Ne(e,D,g.type):null,W=!!H?.sensed&&(ho(H,g.type)||H.tilt>.02);return Te`<line x1=${M-A*g.width/2} y1=${E-F*g.width/2} x2=${M+A*g.width/2} y2=${E+F*g.width/2}
        class="opening ${g.type} ${W?"open":""}"></line>`}),k=m.map(g=>{let x=e.states[g.id],S=Tb(x),I=g.id.startsWith("light.")?We(x):null,z=I?`rgb(${I.color.map(F=>Math.round(F*255)).join(",")})`:S?"#ffd36b":"var(--m3d-map-off)",A=x.state==="unavailable";return Te`<g class="dev ${S?"on":""} ${A?"na":""}" transform="translate(${g.x} ${g.z})"
          @pointerdown=${F=>{F.stopPropagation(),this.down(g.id)}}
          @pointerup=${F=>{F.stopPropagation(),this.up(g.id)}}
          @pointerleave=${()=>clearTimeout(this.pressTimer)}
          @mouseenter=${()=>this._info=g.id}
          @mouseleave=${()=>this._info=null}>
        <circle r=${h} style="fill:${S?z:"var(--m3d-map-dev)"}"></circle>
        ${customElements.get("ha-icon")?Te`<foreignObject x=${-h} y=${-h} width=${h*2} height=${h*2}>
                <div class="ico" style="--s:${h*1.25}px"><ha-icon .icon=${$b(x)}></ha-icon></div>
              </foreignObject>`:Te`<text class="emo" font-size=${h*1.05} dy=${h*.36}>${Sb(x)}</text>`}
      </g>`}),v=this._info?e.states[this._info]:void 0;return p`<div class="wrap">
      <div class="floors">
        ${this.floors().map(g=>p`<button class=${g.id===t.id?"on":""} @click=${()=>this._floor=g.id}>${g.name}</button>`)}
      </div>
      <svg viewBox="${a} ${l} ${d} ${c}" preserveAspectRatio="xMidYMid meet">
        <g class="rooms">${f}</g>
        <g>${$}</g>
        <g>${y}</g>
        <g style="--r:${h}">${k}</g>
      </svg>
      ${v?p`<div class="info"><b>${G(e,v.entity_id)}</b> · ${he(e,v)}</div>`:w}
    </div>`}static styles=se`
    :host {
      display: block;
      height: 100%;
      --m3d-map-bg: #10161f;
      --m3d-map-room: #273242;
      --m3d-map-wall: #4d5b70;
      --m3d-map-dev: #3a4658;
      --m3d-map-off: #8894a6;
      color: #e8edf3;
      font-family: system-ui, sans-serif;
    }
    .wrap {
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
      background: var(--m3d-map-bg);
      border-radius: 16px;
      overflow: hidden;
    }
    .floors {
      display: flex;
      gap: 6px;
      padding: 10px;
      overflow-x: auto;
    }
    .floors button {
      border: 0;
      border-radius: 999px;
      padding: 8px 16px;
      background: #1e2733;
      color: inherit;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
    .floors button.on {
      background: #36d6ff;
      color: #00222c;
    }
    svg {
      flex: 1;
      padding-bottom: var(--m3d-map-bottom, 56px);
      box-sizing: border-box;
      min-height: 0;
      width: 100%;
      touch-action: manipulation;
    }
    .room {
      stroke: var(--m3d-map-wall);
      stroke-width: 0.08;
      stroke-linejoin: round;
      transition: fill 0.4s;
    }
    .name {
      fill: #c9d3df;
      text-anchor: middle;
      font-weight: 600;
      pointer-events: none;
    }
    .temp {
      fill: #8fd6ff;
      text-anchor: middle;
      font-weight: 700;
      pointer-events: none;
    }
    .opening {
      stroke: var(--m3d-map-bg);
      stroke-width: 0.14;
    }
    .opening.window {
      stroke: #5fb7e6;
      stroke-width: 0.08;
    }
    .opening.open {
      stroke: #ff4d4d;
      stroke-width: 0.16;
    }
    .dev {
      cursor: pointer;
    }
    .dev circle {
      stroke: rgba(255, 255, 255, 0.35);
      stroke-width: 0.03;
      transition: fill 0.3s;
    }
    .dev.on circle {
      filter: drop-shadow(0 0 0.12px rgba(255, 210, 120, 0.9));
    }
    .dev.na {
      opacity: 0.4;
    }
    .emo {
      text-anchor: middle;
      pointer-events: none;
    }
    .ico {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #e8edf3;
    }
    .dev.on .ico {
      color: #1a1200;
    }
    .ico ha-icon {
      --mdc-icon-size: var(--s);
    }
    .info {
      position: absolute;
      left: 50%;
      bottom: 12px;
      transform: translateX(-50%);
      padding: 6px 14px;
      border-radius: 12px;
      background: rgba(0, 0, 0, 0.7);
      white-space: nowrap;
    }
    .empty {
      padding: 24px;
      opacity: 0.7;
    }
  `};customElements.get("m3d-map")||customElements.define("m3d-map",la);var Ib="#cc5446",Pb="#e0a030";function da(o,e){let t=o.entities?.[e]?.device_id;return t?Object.values(o.entities??{}).filter(n=>n.device_id===t&&n.entity_id!==e).map(n=>n.entity_id):[]}function ca(o,e){if(e.m3d_battery==="none")return null;if(e.m3d_battery&&o.states[e.m3d_battery])return e.m3d_battery;let t=s=>s.startsWith("sensor.")&&(o.states[s]?.attributes.device_class==="battery"||/battery|batterie/.test(s)),n=da(o,e.entity_id).find(t);if(n)return n;let i=e.entity_id.slice(e.entity_id.indexOf(".")+1);return[`sensor.${i}_battery`,`sensor.${i}_battery_level`,`sensor.${i}_batterie`].find(s=>o.states[s])??null}function vh(o,e){if(!e)return null;let t=Number(o.states[e]?.state);return Number.isFinite(t)?Math.max(0,Math.min(100,t)):null}function wh(o,e=20,t=40){return o===null?null:o<=e?Ib:o<=t?Pb:null}function Bi(o,e){let t=`${e} ${String(o?.attributes.friendly_name??"")}`.toLowerCase();if(/ring|sonnette|doorbell|klingel/.test(t))return"ring";if(/person|personne|human|humain|face|visage/.test(t))return"person";if(/vehicle|vehicule|véhicule|car\b|voiture/.test(t))return"vehicle";if(/pet|animal|dog|chien|cat\b|chat\b/.test(t))return"animal";if(/sound|son\b|cry|pleur|bruit/.test(t))return"sound";let n=String(o?.attributes.device_class??"");return/motion|mouvement|occupancy|presence/.test(t)||n==="motion"||n==="occupancy"||n==="presence"?"motion":null}function Ln(o,e){let t=e.m3d_detectors?.length?e.m3d_detectors:da(o,e.entity_id).filter(i=>i.startsWith("binary_sensor.")),n=[];for(let i of t){let r=Bi(o.states[i],i);r&&n.push({id:i,kind:r})}return n}function an(o){let e=[];for(let t of o?.floors??[])for(let n of t.placements??[])n.entity_id.startsWith("camera.")&&e.push({p:n,floor:t});return e}function ua(o,e=.9){let t=(o.rotation??0)*Math.PI/180;return{x:o.x-Math.sin(t)*e,z:o.z+Math.cos(t)*e}}function yh(o,e){let t=[];for(let{p:n}of e)if(n.m3d_doorbell!=="none"){if(n.m3d_doorbell&&o.states[n.m3d_doorbell]){t.push({id:n.m3d_doorbell,camera:n});continue}for(let i of da(o,n.entity_id)){let r=o.states[i];(i.startsWith("event.")&&r?.attributes.device_class==="doorbell"||i.startsWith("binary_sensor.")&&Bi(r,i)==="ring")&&t.push({id:i,camera:n})}}return t}function xh(o,e,t=15e3){if(!o)return!1;if(o.entity_id.startsWith("binary_sensor."))return o.state==="on";let n=Date.parse(o.state);return Number.isFinite(n)&&e-n<t}function kh(o,e){let t=new Map;for(let n of e?.floors??[])for(let i of n.placements??[])if(i.entity_id.startsWith("binary_sensor.")&&Bi(o.states[i.entity_id],i.entity_id)&&Bi(o.states[i.entity_id],i.entity_id)!=="ring"&&t.set(i.entity_id,{x:i.x,z:i.z,floorId:n.id}),i.entity_id.startsWith("camera.")){let r=ua(i,.9);for(let s of Ln(o,i))s.kind!=="ring"&&t.set(s.id,{...r,floorId:n.id})}return t}function $h(o,e){let t=[];for(let[n,i]of Object.entries(o)){let r=e.get(n);if(!r)continue;let s="off";for(let a of i){let l=(a.lc??a.lu??0)*1e3;a.s==="on"&&s!=="on"&&l&&t.push({...r,at:l,id:n}),s=a.s}}return t.sort((n,i)=>n.at-i.at)}function Sh(o){switch(o){case"rainy":return"rain";case"pouring":return"pouring";case"snowy":return"snow";case"snowy-rainy":return"sleet";case"hail":return"hail";case"fog":return"fog";case"lightning":case"lightning-rainy":return"storm";case"cloudy":case"partlycloudy":case"windy":case"windy-variant":return"cloudy";default:return"clear"}}var $o=["fajr","dhuhr","asr","maghrib","isha"],Eb={fajr:/fajr|fadjr|sobh|subh/,dhuhr:/dhuhr|dhohr|dohr|zuhr|zohr|duhr|dhur/,asr:/(^|[^a-z])asr/,maghrib:/maghrib|maghreb|magrib/,isha:/isha|icha/},zb=/next|prochain|jumu|joumou|shuruq|chourouk|sunrise|lever|midnight|minuit|tarawih|eid|last_third|imsak|remaining|countdown|restant/,Ab=/iqama|iqamah|jamaa|jamaat|jama_a/;function Rb(o,e){if(!o||o==="unknown"||o==="unavailable")return null;let t=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(o.trim());if(t){let n=new Date(e);return n.setHours(Number(t[1]),Number(t[2]),Number(t[3]??0),0),n.getTime()}if(/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(o)){let n=Date.parse(o.replace(" ","T"));return Number.isFinite(n)?n:null}return null}function Mh(o,e){let t=o;for(;t<=e-6e4;)t+=864e5;return t}function Fb(o){let e=`${o.entity_id} ${String(o.attributes.friendly_name??"")}`.toLowerCase();if(zb.test(e))return null;for(let t of $o)if(Eb[t].test(e))return t;return null}function Th(o,e,t){let n=e?.length?e:Object.keys(o.states).filter(a=>a.startsWith("sensor.")),i=new Map,r=new Map;for(let a of n){let l=o.states[a];if(!l)continue;let d=Fb(l);if(!d)continue;let c=Rb(l.state,t);if(c===null)continue;let h=Ab.test(`${a} ${String(l.attributes.friendly_name??"")}`.toLowerCase())?r:i;h.has(d)||h.set(d,c)}let s=[];for(let a of $o){let l=i.get(a)??r.get(a);if(l===void 0)continue;let d=Mh(l,t),c=r.get(a);s.push(i.has(a)&&c!==void 0?{key:a,at:d,iqama:Mh(c,t)}:{key:a,at:d})}return s.sort((a,l)=>a.at-l.at)}function Ih(o){let e=Math.max(0,Math.round(o/6e4));return e<60?`${e} min`:`${Math.floor(e/60)} h ${String(e%60).padStart(2,"0")}`}function Ph(o,e,t,n,i=!1){let r=s=>{let a=s?.value.trim();!s||!a||(s.value="",n([...o,a]))};return p`<div class="m3d-lines ${i?"m3d-wide":""}" role="group" aria-label=${t.label}>
    ${t.label}
    ${o.map((s,a)=>p`<div class="m3d-lines-row">
        <span>${s}</span>
        <button type="button" title=${t.remove} aria-label=${`${t.remove}: ${s}`} ?disabled=${e} @click=${()=>n(o.filter((l,d)=>d!==a))}>✕</button>
      </div>`)}
    <div class="m3d-lines-add">
      <input
        type="text"
        maxlength="160"
        placeholder=${t.placeholder}
        aria-label=${t.placeholder}
        ?disabled=${e}
        @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),r(s.target))}}
      />
      <button type="button" class="m3d-btn" ?disabled=${e} @click=${s=>r(s.currentTarget.previousElementSibling)}>
        ${t.add}
      </button>
    </div>
  </div>`}var Hb="#ff3fb4";function zh(o,e){let t=String(o??"").trim();return e===null?t.replace(/\s*\{\}/g,""):t.includes("{}")?t.replace(/\{\}/g,e):t?`${t} ${e}`:e}function Ah(o,e,t,n){let i=String(o??"").trim();if(!i||i==="unavailable"||i==="unknown")return null;let r=Number(i);if(!Number.isFinite(r))return i.slice(0,40);let s=Math.min(3,(i.split(".")[1]??"").length),a=typeof t=="number"?Math.max(0,Math.min(6,t)):s,l;try{l=r.toLocaleString(n,{minimumFractionDigits:a,maximumFractionDigits:a})}catch{l=r.toFixed(a)}return e?`${l} ${e}`:l}function Rh(o){let e=String(o??"").split(/\s*(?:\||\n)\s*/).map(t=>t.trim().slice(0,40)).filter(Boolean).slice(0,2);return e.length?e:["Neon"]}function Eh(o){return!o||!/^#[0-9a-f]{6}$/i.test(o)?null:[1,3,5].map(e=>parseInt(o.slice(e,e+2),16)/255)}function Fh(o,e,t){let n=Eh(o.sign_color)??Eh(Hb);if(!t)return{on:!0,color:n,level:1};if(!e)return{on:!1,color:n,level:0};if(e.entity_id.split(".")[0]==="light"){let s=We(e);if(!s)return{on:!1,color:n,level:0};let a=e.attributes.color_mode;return{on:!0,color:Array.isArray(e.attributes.rgb_color)&&a!=="color_temp"&&a!=="brightness"&&a!=="onoff"&&a!=="white"?s.color:n,level:s.level}}let r=["on","open","home","playing","heat","cool","auto"].includes(e.state);return{on:r,color:n,level:r?1:0}}var So=new Map;function Hh(o,e,t,n,i){let r=Math.min(8,Math.max(.25,Number.isFinite(i)&&i>0?i:3)),s=t?Math.round(Math.min(1,Math.max(.2,n))*10)/10:0,a=`${o.join(`
`)}|${e.map(v=>Math.round(v*32)).join(",")}|${s}|${r.toFixed(2)}`,l=So.get(a);if(l)return l;if(typeof document>"u")return null;let d=r>=1?1024:Math.round(1024*r),c=r>=1?Math.round(1024/r):1024,u=document.createElement("canvas");u.width=d,u.height=c;let h=u.getContext("2d");if(!h)return null;let m="'Dancing Script', 'Segoe Script', 'Brush Script MT', 'Comic Sans MS', cursive";h.font=`600 100px ${m}`;let _=Math.max(...o.map(v=>h.measureText(v).width),1),b=Math.max(12,Math.min(d*.86*100/_,c*.78/(o.length*1.15)));h.font=`600 ${b}px ${m}`,h.textAlign="center",h.textBaseline="middle",h.lineJoin="round";let f=(v,g,x=1)=>`rgba(${v.map(S=>Math.round(Math.min(1,Math.max(0,S*g))*255)).join(",")},${x})`,y=e.map(v=>v+(1-v)*.65),$=c/2-(o.length-1)*b*1.15/2;o.forEach((v,g)=>{let x=$+g*b*1.15;t?(h.shadowColor=f(e,1),h.shadowBlur=b*.45*s,h.strokeStyle=f(e,1,.55*s),h.lineWidth=b*.12,h.strokeText(v,d/2,x),h.shadowBlur=b*.2*s,h.fillStyle=f(y,.55+.45*s),h.fillText(v,d/2,x)):(h.shadowBlur=0,h.fillStyle=f(e.map(S=>.12+S*.22),1),h.fillText(v,d/2,x))});let k=u.toDataURL("image/png");return So.size>40&&So.delete(So.keys().next().value),So.set(a,k),k}var Oe=.03,Vi=o=>o&&o!=="none"?o:null;function Wn(o,e=t=>Vi(t.power)){let t={grid:null,gridExport:null,solar:[],battery:[],charge:[],batteries:[],soc:[]};for(let n of o.floors)for(let i of n.furniture){let r=e(i);if(i.type==="meter")t.grid??=r,t.gridExport??=Vi(i.export);else if(i.type==="inverter"&&r&&!t.solar.includes(r))t.solar.push(r);else if(i.type==="home_battery"){r&&!t.battery.includes(r)&&t.battery.push(r);let s=Vi(i.charge);s&&!t.charge.includes(s)&&t.charge.push(s),(r||s)&&t.batteries.push({power:r,charge:s});let a=Vi(i.soc);a&&!t.soc.includes(a)&&t.soc.push(a)}}return t}function ma(o){if(Db(o))return o.energy.meter;for(let e of o.floors){let t=e.furniture.find(n=>n.type==="meter");if(t)return{floor_id:e.id,x:t.x,z:t.z}}return o.energy.meter}function Db(o){let e=o.energy.meter;return!!o.energy.hub_point&&!!e&&o.floors.some(t=>t.id===e.floor_id)}async function Bh(o,e){let t=new Date;t.setHours(0,0,0,0);try{let n=await o.callWS({type:"recorder/statistics_during_period",start_time:t.toISOString(),statistic_ids:e,period:"hour",types:["change"]}),i=new Map;for(let r of e)i.set(r,(n?.[r]??[]).reduce((s,a)=>s+(typeof a.change=="number"?a.change:0),0));return i}catch{return null}}var Vh=.07;function ue(o,e=!1){if(!o)return null;let t=Number(o.state);if(!Number.isFinite(t))return null;let n=String(o.attributes.unit_of_measurement??"W"),i=n==="kW"?t*1e3:n==="MW"?t*1e6:t;return e?-i:i}function Po(o,e){return po(o,e)}function Kh(o,e){let t=e.energy,n=new Set([t.grid,t.solar,t.battery].filter(Boolean)),i=[],r=new Set;for(let s of e.floors)for(let a of s.placements){let l=Po(o,a.entity_id);!l||n.has(l)||r.has(l)||(r.add(l),i.push({id:a.entity_id,powerEntity:l,floorId:s.id,x:a.x,z:a.z,power:Math.max(0,ue(o.states[l])??0)}))}return i}function Ui(o,e,t){let n=(e.settings.roof.strings??[]).filter(i=>(t===void 0||i.inverter===t)&&i.entity&&i.entity!=="none").map(i=>ue(o.states[i.entity])).filter(i=>i!==null);return n.length?n.reduce((i,r)=>i+Math.max(0,r),0):null}function ji(o,e){return e===null?o:o===null||Math.max(0,o)<5&&e>50?e:o}function Gh(o,e,t,n=Wn(e)){let i=e.energy,r=i.grid??n.grid,s=r?ue(o.states[r],i.grid_invert):null;if(!i.grid&&n.gridExport){let b=Math.max(0,ue(o.states[n.gridExport])??0);s=Math.max(0,s??0)-b}let a=i.solar?ue(o.states[i.solar]):null;if(!i.solar&&n.solar.length){let b=n.solar.map(f=>ue(o.states[f])).filter(f=>f!==null);a=b.length?b.reduce((f,y)=>f+y,0):null}a=ji(a,Ui(o,e));let l=i.battery?ue(o.states[i.battery],i.battery_invert):null;if(!i.battery&&n.batteries.length){let b=n.batteries.map(f=>{if(f.charge){let y=f.power?Math.max(0,ue(o.states[f.power])??0):0,$=Math.max(0,ue(o.states[f.charge])??0);return y-$}return f.power?ue(o.states[f.power],i.battery_invert):null}).filter(f=>f!==null);l=b.length?b.reduce((f,y)=>f+y,0):null}let c=(i.battery_soc?[i.battery_soc]:n.soc).map(b=>Number(o.states[b]?.state)).filter(b=>Number.isFinite(b)),u=c.length?c.reduce((b,f)=>b+f,0)/c.length:NaN,h=i.tariff?o.states[i.tariff]:void 0,m=Number(h?.state),_=i.consumption?ue(o.states[i.consumption]):null;return _!==null?_=Math.max(0,_):s!==null||a!==null||l!==null?_=Math.max(0,(s??0)+Math.max(0,a??0)+(l??0)):t.length&&(_=t.reduce((b,f)=>b+f.power,0)),{grid:s,solar:a===null?null:Math.max(0,a),battery:l,soc:Number.isFinite(u)?u:null,tariff:h&&Number.isFinite(m)?{value:m,unit:String(h.attributes.unit_of_measurement??"")}:null,consumption:_}}function ln(o,e){return o.pos.push(e),o.adj.push([]),o.pos.length-1}function Ht(o,e,t){let n=Math.hypot(o.pos[e][0]-o.pos[t][0],o.pos[e][1]-o.pos[t][1]);o.adj[e].push({to:t,w:n}),o.adj[t].push({to:e,w:n})}function Cb(o,e){let t=o.length,n=o.map((i,r)=>{let s=o[(r+1)%t],a=s[0]-i[0],l=s[1]-i[1],d=Math.hypot(a,l)||1,c=-l/d,u=a/d;return{p:[i[0]+c*e[r],i[1]+u*e[r]],d:[a/d,l/d],n:[c,u]}});return o.map((i,r)=>{let s=n[(r-1+t)%t],a=n[r],l=s.d[0]*a.d[1]-s.d[1]*a.d[0];if(Math.abs(l)<1e-6)return[i[0]+a.n[0]*e[r],i[1]+a.n[1]*e[r]];let d=((a.p[0]-s.p[0])*a.d[1]-(a.p[1]-s.p[1])*a.d[0])/l;return[s.p[0]+s.d[0]*d,s.p[1]+s.d[1]*d]})}function Lb(o){return Le(o.points)>=0?{pts:o.points,flipped:!1}:{pts:[...o.points].reverse(),flipped:!0}}function pa(o,e,t){let n={pos:[],adj:[],rings:new Map},{walls:i}=lt(o.rooms,{exterior:e,interior:t},o.walls??[]);for(let r of o.rooms){if(r.points.length<3)continue;let{pts:s,flipped:a}=Lb(r),l=s.length,d=s.map((h,m)=>{let _=a?(l-2-m+l)%l:m,b=i.some(f=>!f.exterior&&f.sources.some(y=>y.room_id===r.id&&y.edge===_));return Vh+(b?t/2:0)}),c=Cb(s,d).map(h=>ln(n,h)),u=c.map((h,m)=>[h,c[(m+1)%l]]);for(let[h,m]of u)Ht(n,h,m);n.rings.set(r.id,u)}for(let r of i){if(r.exterior||!r.roomLeft||!r.roomRight)continue;let s=[(r.a[0]+r.b[0])/2,(r.a[1]+r.b[1])/2],a=To(n,r.roomLeft,s),l=To(n,r.roomRight,s);a!==null&&l!==null&&Ht(n,a,l)}return Wb(n),n}var Ob=1;function Wb(o){let e=[...o.rings.entries()];for(;;){let t=new Array(o.pos.length).fill(-1),n=0;for(let s=0;s<o.pos.length;s++){if(t[s]>=0)continue;let a=[s];for(t[s]=n;a.length;)for(let{to:l}of o.adj[a.pop()])t[l]<0&&(a.push(l),t[l]=n);n++}if(n<2)return;let i=null;for(let[,s]of e)for(let a of new Set(s.flat()))for(let[l,d]of e)if(t[d[0][0]]!==t[a])for(let[c,u]of d){let h=o.pos[a],m=o.pos[c],_=o.pos[u],b=_[0]-m[0],f=_[1]-m[1],y=Math.min(1,Math.max(0,((h[0]-m[0])*b+(h[1]-m[1])*f)/(b*b+f*f||1))),$=Math.hypot(h[0]-m[0]-b*y,h[1]-m[1]-f*y);(!i||$<i.d)&&(i={a,room:l,d:$})}if(!i||i.d>Ob+2*Vh)return;let r=To(o,i.room,o.pos[i.a]);if(r===null)return;Ht(o,i.a,r)}}function To(o,e,t){let n=o.rings.get(e);if(!n)return null;let i=null;for(let s of n){let a=o.pos[s[0]],l=o.pos[s[1]],d=l[0]-a[0],c=l[1]-a[1],u=d*d+c*c||1,h=Math.min(1,Math.max(0,((t[0]-a[0])*d+(t[1]-a[1])*c)/u)),m=[a[0]+d*h,a[1]+c*h],_=Math.hypot(t[0]-m[0],t[1]-m[1]);(!i||_<i.d)&&(i={seg:s,q:m,d:_})}if(!i)return null;let r=ln(o,i.q);return Ht(o,r,i.seg[0]),Ht(o,r,i.seg[1]),r}function Ki(o,e,t){let n=o.pos[t],i=To(o,e.id,n);if(i===null)return!1;let r=o.pos[i],s=o.pos[o.adj[i][0].to],a=o.pos[o.adj[i][1].to],l=Math.hypot(a[0]-s[0],a[1]-s[1])||1,d=[(a[0]-s[0])/l,(a[1]-s[1])/l],c=(n[0]-r[0])*d[0]+(n[1]-r[1])*d[1],u=(n[1]-r[1])*d[0]-(n[0]-r[0])*d[1];if(Math.abs(c)<.01||Math.abs(u)<.01)return Ht(o,t,i),!0;let h=[r[0]+d[0]*c,r[1]+d[1]*c],m=[r[0]-d[1]*u,r[1]+d[0]*u],_=ln(o,V(m,e.points)||!V(h,e.points)?m:h);return Ht(o,i,_),Ht(o,_,t),!0}function Io(o,e){let t=o.rooms.filter(r=>r.points.length>=3),n=t.find(r=>V(e,r.points));if(n)return n;let i=null;for(let r of t)for(let s of r.points){let a=Math.hypot(e[0]-s[0],e[1]-s[1]);(!i||a<i.d)&&(i={room:r,d:a})}return i?.room??null}function Uh(o,e){let t=o.pos.map(()=>1/0),n=o.pos.map(()=>-1),i=o.pos.map(()=>!1);for(t[e]=0;;){let r=-1;for(let s=0;s<t.length;s++)!i[s]&&t[s]<1/0&&(r<0||t[s]<t[r])&&(r=s);if(r<0)break;i[r]=!0;for(let{to:s,w:a}of o.adj[r])t[r]+a<t[s]-1e-9&&(t[s]=t[r]+a,n[s]=r)}return{dist:t,prev:n}}function Dh(o,e){return o.every(t=>e[t].kind==="battery")?"battery":o.every(t=>e[t].kind==="wallbox")?"wallbox":"consumer"}var Ch=new WeakMap;function Nb(o,e){let t=ma(o),n=o.floors.find(c=>c.id===t.floor_id),i=[],{wall_exterior:r,wall_interior:s}=o.settings,a=new Map,l=new Map;e.forEach((c,u)=>l.set(c.floorId,[...l.get(c.floorId)??[],u]));let d=o.floors.filter(c=>l.has(c.id));for(let c of d){if(c.id===n.id)continue;let u=c.elevation>n.elevation,h=l.get(c.id),m=Dh(h,e);i.push({floorId:n.id,a:[t.x,Oe,t.z],b:[t.x,u?n.height:-.2,t.z],dist:0,members:h,kind:m});let _=Math.abs(c.elevation-n.elevation);i.push({floorId:c.id,a:[t.x,u?-.2:c.height,t.z],b:[t.x,Oe,t.z],dist:_,members:h,kind:m}),a.set(c.id,_+.25)}for(let c of d){let u=pa(c,r,s),h=Io(c,[t.x,t.z]);if(!h)continue;let m=ln(u,[t.x,t.z]);if(!Ki(u,h,m))continue;let _=[];for(let k of l.get(c.id)){let v=e[k],g=Io(c,[v.x,v.z]);if(!g)continue;let x=ln(u,[v.x,v.z]);Ki(u,g,x)&&_.push({node:x,member:k})}let{dist:b,prev:f}=Uh(u,m),y=new Map;for(let k of _)if(Number.isFinite(b[k.node]))for(let v=k.node;f[v]>=0;v=f[v]){let g=f[v],x=`${g}>${v}`,S=y.get(x)??{a:g,b:v,members:[]};S.members.push(k.member),y.set(x,S)}let $=a.get(c.id)??0;for(let{a:k,b:v,members:g}of y.values()){let x=u.pos[k],S=u.pos[v],I=Dh(g,e);i.push({floorId:c.id,a:[x[0],Oe,x[1]],b:[S[0],Oe,S[1]],dist:$+b[k],members:g,kind:I})}}return i}function jh({building:o,consumers:e,summary:t,battery:n,fieldPower:i,devicePower:r}){let s=ma(o);if(!s)return[];let a=o.floors.find(A=>A.id===s.floor_id);if(!a)return[];let l=A=>r?.get(A),d=ha(o,"inverter"),c=ha(o,"home_battery");!c.length&&n&&c.push({id:"battery",type:"home_battery",floorId:n.floorId,x:n.x,z:n.z,h:1.1,variant:null});let u=A=>{let F=null;for(let M of d)M.floorId===A.floorId&&(!F||Math.hypot(M.x-A.x,M.z-A.z)<Math.hypot(F.x-A.x,F.z-A.z))&&(F=M);return F},h=A=>l(A.id)??(c.length===1?t.battery??0:0),m=new Map;for(let A of c){let F=u(A);F&&m.set(A.id,F)}let _=e.map(A=>({floorId:A.floorId,x:A.x,z:A.z,kind:A.wallbox?"wallbox":"consumer",power:A.power}));for(let A of c)!m.has(A.id)&&t.battery!==null&&_.push({floorId:A.floorId,x:A.x,z:A.z,kind:"battery",power:Math.abs(h(A))});let b=`${s.floor_id}:${s.x},${s.z}|${_.map(A=>`${A.floorId}:${A.x},${A.z}:${A.kind}`).join(";")}`,f=Ch.get(o);f||Ch.set(o,f=new Map);let y=f.get(b);y||(y=Nb(o,_),f.clear(),f.set(b,y));let $=y.map(A=>({floorId:A.floorId,a:A.a,b:A.b,dist:A.dist,power:A.members.reduce((F,M)=>F+_[M].power,0),kind:A.kind})),k=t.grid!==null?Gi(o):null,v=o.settings.roof.cables??[],g=A=>v.find(F=>F.id===A),x=(A,F)=>A.map(M=>({...M,key:F}));if(k){let A=t.grid>=0,F=g("grid"),M=F?Mo(o,F,[k.end[0],a.elevation+Math.max(Oe,k.height),k.end[1]],[s.x,a.elevation+.4+1.1,s.z]):[...k.height>.05?[[k.end[0],k.height,k.end[1]]]:[],[k.end[0],Oe,k.end[1]],[k.wall[0],Oe,k.wall[1]],[s.x,Oe,s.z]],E=F?On(o,A?M:[...M].reverse(),Math.abs(t.grid),A?"grid":"export",a):Zh(a.id,A?M:[...M].reverse(),Math.abs(t.grid),A?"grid":"export",0);$.push(...x(E,"grid"))}if(t.battery!==null&&t.battery>0)for(let A of $)A.kind==="battery"&&([A.a,A.b]=[A.b,A.a]);let S=o.settings.roof.solar??[],I=o.settings.roof.strings??[],z=new Map;if(i&&S.length){let A=[...Pt(o),...yo(o)];for(let F of S){let M=i.get(F.id)??0,E=F.string?I.find(C=>C.id===F.string)?.inverter:null,D=E?c.find(C=>C.id===E)??null:null,H=E&&!D?d.find(C=>C.id===E)??null:null;if(D){let C=m.get(D.id);C&&z.set(C.id,(z.get(C.id)??0)+M);let ee=D.variant==="wall"?.5+D.h:.9,te=g(`solar:${F.id}`),ve=te?Wh(o,F):null,Ce=o.floors.find(Ot=>Ot.id===D.floorId);te&&ve&&Ce?$.push(...x(On(o,Mo(o,te,ve,[D.x,Ce.elevation+ee,D.z]),M,"solar",Ce),`solar:${F.id}`)):$.push(...x(Nh(o,F,M,D,ee),`solar:${F.id}`));continue}if(!H&&d.length){let C=tn(o,F,A),ee=C?hu(C,F):[F.u,F.v];H=d.reduce((te,ve)=>!te||Math.hypot(ve.x-ee[0],ve.z-ee[1])<Math.hypot(te.x-ee[0],te.z-ee[1])?ve:te,null)}H&&z.set(H.id,(z.get(H.id)??0)+M);let W=H??{floorId:s.floor_id,x:s.x,z:s.z},Z=H?1.1+H.h:1.5,O=g(`solar:${F.id}`),N=O?Wh(o,F):null,X=o.floors.find(C=>C.id===W.floorId);O&&N&&X?$.push(...x(On(o,Mo(o,O,N,[W.x,X.elevation+Z,W.z]),M,"solar",X),`solar:${F.id}`)):$.push(...x(Nh(o,F,M,W,Z),`solar:${F.id}`))}}else t.solar!==null&&!d.length&&$.push({floorId:a.id,a:[s.x+.08,a.height+.6,s.z+.08],b:[s.x+.08,Oe,s.z+.08],dist:0,power:t.solar,kind:"solar"});for(let A of d){let F=1.1+A.h,M=c.filter(H=>m.get(H.id)===A),E=l(A.id);if(E===void 0){E=z.get(A.id)??(d.length===1?t.solar??0:0);for(let H of M)E+=h(H)}let D=o.floors.find(H=>H.id===A.floorId);if(t.solar!==null||t.battery!==null){let H=g(`inv:${A.id}`),W=Bb(o,A.id)?Gi(o):null,Z=W?{floorId:W.floorId,x:W.end[0],z:W.end[1],y:Math.max(Oe,W.height)}:{floorId:s.floor_id,x:s.x,z:s.z,y:1.5},O=W?o.floors.find(X=>X.id===W.floorId)??a:a,N=H&&D?On(o,Mo(o,H,[A.x,D.elevation+F,A.z],[Z.x,O.elevation+Z.y,Z.z]),Math.max(0,E),"inverter",D):Oh(o,A,F,Z,Z.y,Math.max(0,E),"inverter",0);$.push(...x(N,`inv:${A.id}`))}for(let H of M){let W=h(H);if(t.battery===null&&l(H.id)===void 0)continue;let Z=H.variant==="wall"?.5+H.h:.9,O=g(`bat:${H.id}`),N=O&&D?On(o,Mo(o,O,[A.x,D.elevation+F-.1,A.z],[H.x,D.elevation+Z,H.z]),Math.abs(W),"battery",D):Oh(o,A,F-.1,H,Z,Math.abs(W),"battery",0);$.push(...x(W<=0?N:N.map(X=>({...X,a:X.b,b:X.a})).reverse(),`bat:${H.id}`))}}return $}function Gi(o){let e=ma(o),t=e?o.floors.find(m=>m.id===e.floor_id):void 0;if(!e||!t)return null;let{wall_exterior:n,wall_interior:i}=o.settings,{walls:r}=lt(t.rooms,{exterior:n,interior:i},t.walls??[]),s=ha(o,"grid_point")[0],a=r.filter(m=>m.exterior);if(s){let m=null;for(let f of a){let y=f.b[0]-f.a[0],$=f.b[1]-f.a[1],k=s.x-e.x,v=s.z-e.z,g=k*$-v*y;if(Math.abs(g)<1e-9)continue;let x=((f.a[0]-e.x)*$-(f.a[1]-e.z)*y)/g,S=((f.a[0]-e.x)*v-(f.a[1]-e.z)*k)/g;if(x<=0||x>1||S<0||S>1||m&&x>=m.t)continue;let I=Math.hypot(y,$)||1;m={q:[e.x+k*x,e.z+v*x],out:[$/I,-y/I],t:x}}let _=m?[m.q[0]+m.out[0]*(n/2+.05),m.q[1]+m.out[1]*(n/2+.05)]:[e.x,e.z],b=o.floors.flatMap(f=>f.furniture).find(f=>f.id===s.id)?.mount_y??0;return{floorId:t.id,wall:_,end:[s.x,s.z],height:Math.max(0,b)}}let l=null;for(let m of a){let _=m.b[0]-m.a[0],b=m.b[1]-m.a[1],f=_*_+b*b||1,y=Math.min(1,Math.max(0,((e.x-m.a[0])*_+(e.z-m.a[1])*b)/f)),$=[m.a[0]+_*y,m.a[1]+b*y],k=Math.hypot(e.x-$[0],e.z-$[1]),v=Math.sqrt(f);(!l||k<l.d)&&(l={q:$,out:[b/v,-_/v],d:k})}if(!l)return null;let{q:d,out:c}=l,u=0;for(let m of o.floors)for(let _ of m.outdoor??[]){let b=_.points.length;for(let f=0;f<b;f++){let y=_.points[f],$=_.points[(f+1)%b],k=$[0]-y[0],v=$[1]-y[1],g=c[0]*v-c[1]*k;if(Math.abs(g)<1e-9)continue;let x=((y[0]-d[0])*v-(y[1]-d[1])*k)/g,S=((y[0]-d[0])*c[1]-(y[1]-d[1])*c[0])/g;x>0&&S>=0&&S<=1&&(u=Math.max(u,Math.min(15,x)))}}let h=u>n+1?u:n+2.5;return{floorId:t.id,wall:[d[0]+c[0]*(n/2+.05),d[1]+c[1]*(n/2+.05)],end:[d[0]+c[0]*h,d[1]+c[1]*h],height:0}}function Bb(o,e){return o.floors.some(t=>t.furniture.some(n=>n.id===e&&n.type==="inverter"&&n.cable_to==="grid"))}function ha(o,e){let t=[];for(let n of o.floors)for(let i of n.furniture)i.type===e&&t.push({id:i.id,type:i.type,floorId:n.id,x:i.x,z:i.z,h:i.h,variant:i.variant??null});return t}var Lh=new WeakMap;function qh(o,e,t,n){let i=`${e.id}:${t.join(",")}>${n.join(",")}`,r=Lh.get(o);r||Lh.set(o,r=new Map);let s=r.get(i);if(s)return s;let{wall_exterior:a,wall_interior:l}=o.settings,d=pa(e,a,l),c=[t,n],u=Io(e,t),h=Io(e,n);if(u&&h){let m=ln(d,t),_=ln(d,n);if(Ki(d,u,m)&&Ki(d,h,_)){let{dist:b,prev:f}=Uh(d,m);if(Number.isFinite(b[_])){c.length=0;for(let y=_;y>=0;y=f[y])c.unshift(d.pos[y])}}}return r.set(i,c),c}function Oh(o,e,t,n,i,r,s,a){let l=o.floors.find(u=>u.id===e.floorId);if(!l||e.floorId!==n.floorId)return[];let d=qh(o,l,[e.x,e.z],[n.x,n.z]),c=[[e.x,t,e.z],...d.map(u=>[u[0],Oe,u[1]]),[n.x,i,n.z]];return Zh(l.id,c,r,s,a)}function Zh(o,e,t,n,i){let r=[];for(let s=0;s+1<e.length;s++){let a=e[s],l=e[s+1],d=Math.hypot(l[0]-a[0],l[1]-a[1],l[2]-a[2]);d<1e-4||(r.push({floorId:o,a,b:l,dist:i,power:t,kind:n}),i+=d)}return r}function Mo(o,e,t,n){let r=(o.floors.find(s=>s.id===e.floor_id)?.elevation??0)+Math.max(Oe,e.height);return[t,...e.points.map(s=>[s[0],r,s[1]]),n]}function Wh(o,e){let t=tn(o,e,[...Pt(o),...yo(o)]);if(!t)return null;let[n,i]=nn(t,e),r=e.u+n/2,s=t.unbounded?e.v+i/2:e.v;return[t.o[0]+t.eu[0]*r+t.es[0]*s,t.o[1]+t.eu[1]*r+t.es[1]*s,t.o[2]+t.eu[2]*r+t.es[2]*s]}function Vb(o,e,t){let{wall_exterior:n,wall_interior:i}=o.settings,r=pa(e,n,i),s=Io(e,t),a=s?To(r,s.id,t):null;return a===null?t:r.pos[a]}function On(o,e,t,n,i){let r=[...o.floors].sort((d,c)=>d.elevation-c.elevation),s=d=>{let c=i;for(let u of r)d>=u.elevation-.01&&(c=u);return c},a=[],l=0;for(let d=0;d+1<e.length;d++){let c=e[d],u=e[d+1];if(Math.hypot(u[0]-c[0],u[1]-c[1],u[2]-c[2])<1e-4)continue;let m=[];if(Math.abs(u[1]-c[1])>.01){let _=Math.min(c[1],u[1]),b=Math.max(c[1],u[1]);for(let f of r)f.elevation>_+.01&&f.elevation<b-.01&&m.push(f.elevation);u[1]<c[1]&&m.reverse()}for(let _ of[...m,u[1]]){let b=(_-c[1])/(u[1]-c[1]||1),f=Math.abs(u[1]-c[1])>.01?[c[0]+(u[0]-c[0])*b,_,c[2]+(u[2]-c[2])*b]:u,y=s((c[1]+f[1])/2),$=Math.hypot(f[0]-c[0],f[1]-c[1],f[2]-c[2]);$>1e-4&&a.push({floorId:y.id,a:[c[0],c[1]-y.elevation,c[2]],b:[f[0],f[1]-y.elevation,f[2]],dist:l,power:t,kind:n}),l+=$,c=f}}return a}function Nh(o,e,t,n,i){let r=[...Pt(o),...yo(o)],s=tn(o,e,r),a=o.floors.find(f=>f.id===n.floorId);if(!s||!a)return[];let[l,d]=nn(s,e),c=(f,y)=>[s.o[0]+s.eu[0]*f+s.es[0]*y,s.o[1]+s.eu[1]*f+s.es[1]*y,s.o[2]+s.eu[2]*f+s.es[2]*y],u=e.u+l/2,h=a.elevation+Oe,m=[],_;if(s.unbounded){let f=c(u,e.v+d/2);_=[f[0],h,f[2]],m.push(_)}else if(s.wall){let f=c(u,e.v);_=[f[0],h,f[2]],m.push(f,_)}else{let f=c(u,e.v),y=Es(o)??a,$=Math.max(a.elevation+.5,Math.min(f[1]-.25,y.elevation+y.height-.12));_=[f[0],$,f[2]],m.push(f)}let b=Vb(o,a,[_[0],_[2]]);m.push([b[0],_[1],b[1]]),Math.abs(_[1]-h)>.05&&m.push([b[0],h,b[1]]);for(let f of qh(o,a,b,[n.x,n.z]).slice(1))m.push([f[0],h,f[1]]);return m.push([n.x,a.elevation+i,n.z]),On(o,m,t,"solar",a)}function Yh(o,e=new Date){let t=new Date(e);t.setHours(0,0,0,0);let n=Math.max(1,Math.floor((e.getTime()-t.getTime())/3e5)+1),i=new Array(n).fill(0),r=-1;for(let a of Object.values(o))for(let l of a){let d=typeof l.start=="number"?l.start:Date.parse(l.start),c=Math.floor((d-t.getTime())/3e5);c<0||c>=n||typeof l.mean!="number"||(i[c]+=Math.max(0,l.mean),r=Math.max(r,c))}return i.length=Math.max(r+1,n-3,1),{kwh:i.reduce((a,l)=>a+l*5/60/1e3,0),peak:Math.max(0,...i),curve:i}}async function Qh(o,e){let t=new Date;t.setHours(0,0,0,0);try{return await o.callWS({type:"recorder/statistics_during_period",start_time:t.toISOString(),statistic_ids:e,period:"5minute",types:["mean"],units:{power:"W"}})??{}}catch{return null}}function fa(o,e){let n=l=>42-(e>0?l/e*36:0),i=o.map((l,d)=>[d/288*220,n(l)]),r=i.map(([l,d],c)=>`${c?"L":"M"}${l.toFixed(1)} ${d.toFixed(1)}`).join(" "),[s,a]=i[i.length-1];return{line:r,area:`${r} L${s.toFixed(1)} 44 L0 44 Z`,endX:s,endY:a}}function Xh(o){return Math.max(1,o.rows*o.cols-(o.skip?.length??0))}var Kb=400;function Jh(o,e){let t=new Map;for(let n of o.settings.roof.solar??[]){let i=Math.min(1,(e.get(n.id)??0)/(Xh(n)*(n.wp??Kb)));t.set(n.id,i>.003?Math.pow(i,.6):0)}return t}function em(o,e,t){let n=new Map,i=e.settings.roof.solar??[],r=e.settings.roof.strings??[],s=Xh,a=[],l=0,d=new Map;for(let h of i){let m=h.entity&&h.entity!=="none"?ue(o.states[h.entity]):null;if(m!==null){n.set(h.id,Math.max(0,m)),l+=Math.max(0,m);continue}let _=h.string?r.find(f=>f.id===h.string):void 0,b=_?.entity&&_.entity!=="none"?ue(o.states[_.entity]):null;if(_&&b!==null){d.set(_.id,[...d.get(_.id)??[],h]);continue}a.push(h)}for(let[h,m]of d){let _=r.find(y=>y.id===h),b=Math.max(0,ue(o.states[_.entity])??0),f=m.reduce((y,$)=>y+s($),0);for(let y of m)n.set(y.id,b*s(y)/f);l+=b}let c=Math.max(0,(t??0)-l),u=a.reduce((h,m)=>h+s(m),0);for(let h of a)n.set(h.id,u?c*s(h)/u:0);return n}var Ye={solar:[1,.78,.2],battery:[.25,1,.6],wallbox:[.3,.75,1],house:[.6,.72,1],export:[.2,.95,1],import:[1,.3,.65]};function tm(o,e){if(o==="grid")return Ye.import;if(o==="export")return Ye.export;if(o==="solar")return Ye.solar;if(o==="battery")return Ye.battery;if(o==="wallbox")return Ye.wallbox;if(o==="inverter")return(e.solar??0)>5?Ye.solar:Ye.battery;let t=[[Math.max(0,e.grid??0),Ye.house],[Math.max(0,(e.solar??0)-Math.max(0,-(e.grid??0))-Math.max(0,-(e.battery??0))),Ye.solar],[Math.max(0,e.battery??0),Ye.battery]],[n]=t.reduce((i,r)=>r[0]>i[0]?r:i);return n>0?t.find(i=>i[0]===n)[1]:Ye.house}var Eo={neon:{night:[[11,17,32],[7,11,20]],day:[[26,44,78],[12,20,36]]},blueprint:{night:[[26,70,130],[10,38,78]],day:[[34,86,150],[14,48,96]]},day:{night:[[214,224,238],[176,190,210]],day:[[242,246,251],[205,216,230]]}};var zo={natural:!0,signal:!0,shadows:!0,floors:1,cutDark:!0,sun:.45,ao:.45},Zi=[{id:"neon",base:"neon",group:"neon",aliases:["neon","standard"]},{id:"blueprint",base:"blueprint",group:"neon",aliases:["blueprint","bauplan","blaupause"]},{id:"day",base:"day",group:"neon",aliases:["tag","day","hell","light"]},{id:"focus",base:"neon",group:"neon",palette:{line:"#394150",dark:"#07090d",light:"#2c313a",hue:0,lift:.05,contrast:2.5},signal:!0,sun:.2,bg:["#030407","#0b0e14"],aliases:["fokus","focus","nacht","night","dunkel","dark"]},{id:"synth",base:"neon",group:"neon",palette:{line:"#ff3fd2",dark:"#12051f",light:"#3a1460",hue:.2,lift:.05,contrast:2.5},signal:!0,sun:.2,bg:["#08010f","#2a0838"],aliases:["synthwave","synth","retro","party"]},{id:"cozy",base:"day",group:"homely",...zo,palette:null,bg:["#f1efeb","#d9d5ce"],aliases:["wohnlich","gem\xFCtlich","cozy","homely","echt","real"]},{id:"evening",base:"neon",group:"homely",...zo,sun:.4,dim:.75,bg:["#14161c","#272630"],aliases:["wohnlich abend","abend","abendstimmung","evening","cozy evening"]},{id:"winter",base:"neon",group:"homely",...zo,sun:.4,dim:.8,bg:["#0b1322","#1d2a40"],aliases:["winterabend","winter","advent","weihnachten","christmas"]},{id:"model",base:"day",group:"designed",palette:{line:"#8a8f98",dark:"#cfcac2",light:"#fbfaf7",hue:.08,lift:.35,contrast:3.2},signal:!0,sun:.3,ao:.3,shadows:!0,bg:["#eeece8","#d6d2cb"],aliases:["architekturmodell","modell","model","architect","wei\xDF","white"]},{id:"pastel",base:"day",group:"designed",palette:{line:"#3b3f5c",dark:"#b7c4e6",light:"#fff4ea",hue:.55,lift:.3,contrast:3},signal:!0,sun:.25,ao:.2,shadows:!0,bg:["#f4efe8","#e3e7f2"],aliases:["pastell","pastel","bunt","kids"]},{id:"warm",base:"day",group:"designed",palette:{line:"#5a4632",dark:"#b0906c",light:"#f4ead9",hue:.15,lift:.3,contrast:3},signal:!0,sun:.3,ao:.3,shadows:!0,bg:["#f0e7d7","#d9cbb3"],aliases:["warm","holz","papier","holz und papier","wood","paper"]},{id:"origami",base:"day",group:"designed",...zo,cutDark:!1,floors:.7,sun:.35,ao:.4,palette:null,bg:["#F3F1ED","#E5E1DB"],aliases:["origami","origami clair","maison","clair"]},{id:"origami_dark",base:"neon",group:"designed",...zo,floors:.7,sun:.4,ao:.4,dim:.6,palette:null,bg:["#161615","#2D2C2A"],aliases:["origami sombre","origami dark","maison nuit","sombre"]}],ux=Zi.map(o=>o.id),Gb=new Map(Zi.map(o=>[o.id,o])),Yi=[];function Nn(o){Yi=(o??[]).filter(e=>e&&typeof e.id=="string"&&e.id.startsWith("my_")&&typeof e.name=="string").map(e=>({...e,group:"custom",aliases:[e.name]}))}function dn(){return Yi.length?[...Zi,...Yi]:Zi}function Dt(o){return o?Gb.get(o)??Yi.find(e=>e.id===o):void 0}function ga(o){let e=/^(\d{1,2}):(\d{2})$/.exec(o?.trim()??"");if(!e)return null;let t=Number(e[1]),n=Number(e[2]);return t<24&&n<60?t*60+n:null}function Ub(o,e,t){let n=e.getHours()*60+e.getMinutes(),i=ga(o?.style_morning_at)??420,r=ga(o?.style_evening_at)??1080,s=ga(o?.style_night_at)??1380,a=s>i?n>=s||n<i:n>=s&&n<i;return(o?.style_switch??"sun")==="sun"&&t!==null?t?"day":e.getHours()<12||a?"night":"evening":a?"night":n>=r?"evening":"day"}function qi(o){return o.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"")}function Qi(o,e={}){if(!o)return null;let t=qi(o);if(!t)return null;for(let n of dn())if(qi(n.id)===t||n.aliases.some(i=>qi(i)===t)||(e[n.id]??[]).some(i=>qi(i)===t))return n.id;return null}function nm(o){let e=d=>Dt(d)?d:null,t=e(o.override);if(t)return t;let n=Qi(o.entityState,o.names);if(n)return n;let i=o.choice||"neon";if(i==="auto")return o.sunUp===!1?"neon":o.sunUp===!0?"day":"neon";let r=(d,c,u,h)=>{let m=Ub(h,o.now,o.sunUp);return m==="night"?u??c??d??"neon":m==="evening"?c??d??"neon":d??"neon"};if(i==="house"){let d=o.plan;return r(e(d?.style_day),e(d?.style_evening),e(d?.style_night),d)}let s=e(i)??"neon",a=e(o.evening),l=e(o.night);return a||l?r(s,a,l,o.plan):s}var Xi={temperature:{deviceClass:"temperature",unit:"\xB0C",stops:[[17,[.24,.48,1]],[20.5,[.2,.9,.7]],[23,[1,.75,.25]],[25.5,[1,.32,.2]]]},humidity:{deviceClass:"humidity",unit:"%",stops:[[30,[1,.6,.2]],[45,[.3,.9,.5]],[60,[.2,.8,1]],[75,[.3,.4,1]]]},co2:{deviceClass:"carbon_dioxide",unit:"ppm",stops:[[450,[.3,.9,.5]],[800,[1,.85,.3]],[1200,[1,.5,.2]],[1600,[1,.25,.25]]]},power:{deviceClass:"power",unit:"W",stops:[[20,[.3,.9,.5]],[300,[1,.85,.3]],[1e3,[1,.5,.2]],[2500,[1,.25,.25]]]},pm25:{deviceClass:"pm25",unit:"\xB5g/m\xB3",stops:[[5,[.3,.9,.5]],[15,[1,.85,.3]],[35,[1,.5,.2]],[55,[1,.25,.25]]]}};function om(o,e){let t=Xi[o].stops;if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++){let[i,r]=t[n],[s,a]=t[n-1];if(e<=i){let l=(e-s)/(i-s);return[a[0]+(r[0]-a[0])*l,a[1]+(r[1]-a[1])*l,a[2]+(r[2]-a[2])*l]}}return t[t.length-1][1]}function im(o,e,t){let n=new Map;for(let i of e.floors)for(let r of i.rooms){let s=t==="power"?qb(o,i,r):Fe(o,i,r,t);s!==null&&n.set(r.id,s)}return n}function jb(o,e){let t=e?o.states[e]:void 0;if(!t)return null;let n=String(t.attributes.unit_of_measurement??"");if(t.attributes.device_class!=="power"&&!/^k?W$/.test(n))return null;let i=Number(t.state);return Number.isFinite(i)?n==="kW"?i*1e3:i:null}function qb(o,e,t){if(t.points.length<3)return null;let n=0,i=!1,r=s=>{let a=jb(o,s);a!==null&&(n+=a,i=!0)};for(let s of e.placements)V([s.x,s.z],t.points)&&r(s.entity_id);for(let s of e.furniture)s.power&&V([s.x,s.z],t.points)&&r(s.power);return i?n:null}function rm(o){let e=Xi[o].stops,t=e[0][0],n=e[e.length-1][0];return`linear-gradient(90deg, ${e.map(([i,r])=>`rgb(${r.map(s=>Math.round(s*255)).join(",")}) ${Math.round((i-t)/(n-t)*100)}%`).join(", ")})`}function xe(o,e){if(!kt(e))return P(o,`furn_${e}`);let t=we(e);return t?zd(t,o?.language??navigator.language):P(o,"pack_missing_item")}var _a=.06;function sm(o,e,t){let n=t[0]-e[0],i=t[1]-e[1],r=Math.hypot(n,i)||1e-9,s=((o[0]-e[0])*n+(o[1]-e[1])*i)/r;return{off:Math.abs((o[0]-e[0])*i-(o[1]-e[1])*n)/r,at:s,len:r}}function ba(o,e){for(let t=0;t<e.length;t++){let n=sm(o,e[t],e[(t+1)%e.length]);if(n.off<_a&&n.at>-_a&&n.at<n.len+_a)return t}return-1}function Zb(o,e,t){let n=o.points[e],i=o.points[(e+1)%o.points.length];if(!n||!i)return null;let r=Math.hypot(i[0]-n[0],i[1]-n[1])||1e-9;return[n[0]+(i[0]-n[0])*t/r,n[1]+(i[1]-n[1])*t/r]}function Ji(o,e){if(!o||!e?.length)return[];let t=new Set(o.floors.flatMap(n=>[...n.rooms.map(i=>i.id),...(n.outdoor??[]).map(i=>i.id)]));return e.filter(n=>t.has(n))}function er(o,e){o.settings.surroundings&&(o={...o,settings:{...o.settings,surroundings:null}});let t=new Set(e),n=o.settings.wall_interior??.12,i=[];for(let m of o.floors){let _=m.rooms.filter(S=>t.has(S.id)),b=(m.outdoor??[]).filter(S=>t.has(S.id));if(!_.length&&!b.length)continue;let f=[..._.map(S=>S.points),...b.map(S=>S.points)].filter(S=>S.length>=3),y=(S,I)=>f.some(z=>V([S,I],z)),$=m.rooms.filter(S=>!t.has(S.id)&&S.points.length>=3),k=_.map(S=>{let I=S.points.length,z=Array.from({length:I},(F,M)=>S.wall_thickness?.[M]??null),A=!1;for(let F=0;F<I;F++){if(z[F]!==null)continue;let M=S.points[F],E=S.points[(F+1)%I],D=[(M[0]+E[0])/2,(M[1]+E[1])/2];$.some(H=>ba(D,H.points)>=0)&&(z[F]=n,A=!0)}return A?{...S,wall_thickness:z}:S}),v=(m.walls??[]).filter(S=>y((S.a[0]+S.b[0])/2,(S.a[1]+S.b[1])/2)),g=new Set(v.map(S=>S.id)),x=[];for(let S of m.openings){if(S.wall){g.has(S.wall)&&x.push(S);continue}let I=m.rooms.find(M=>M.id===S.room_id),z=I?Zb(I,S.edge,S.offset):null,F=S.type==="door"&&!S.style&&!!z&&m.rooms.some(M=>M.id!==S.room_id&&M.points.length>=3&&ba(z,M.points)>=0)?{...S,style:"interior"}:S;if(t.has(F.room_id)){x.push(F);continue}if(z)for(let M of _){let E=ba(z,M.points);if(E<0)continue;let D=sm(z,M.points[E],M.points[(E+1)%M.points.length]);x.push({...F,room_id:M.id,edge:E,offset:D.at,hinge:F.hinge==="left"?"right":"left",swing:F.swing==="in"?"out":"in"});break}}i.push({...m,rooms:k,outdoor:b,walls:v,openings:x,furniture:m.furniture.filter(S=>y(S.x,S.z)),placements:m.placements.filter(S=>y(S.x,S.z))})}let r=Yb(o),s=o.settings.roof;if(s?.type==="custom"&&s.sections?.length){let m=new Set(i.map(y=>y.id)),_=s.sections,b=new Set(_.filter(y=>m.has(iu(o,y)?.id??""))),f=_.filter(y=>b.has(y.dormer&&Ps(_,y)||y));return f.length===_.length?{...o,floors:i}:{...o,floors:i,settings:{...o.settings,roof:f.length?{...s,sections:f}:{...s,type:"none"}}}}if(!(!s||s.type==="none"||r===null||i.some(m=>m.id===r)))return{...o,floors:i,settings:{...o.settings,roof:{...s,type:"none"}}};let d=s&&(s.type==="flat"||s.type==="gable")&&r!==null?(o.floors.find(m=>m.id===r)?.rooms??[]).filter(m=>m.points.length>=3):[];if(!d.length)return{...o,floors:i};let c=d.flatMap(m=>m.points.map(_=>_[0])),u=d.flatMap(m=>m.points.map(_=>_[1])),h=[Math.min(...c),Math.min(...u),Math.max(...c),Math.max(...u)];return{...o,floors:i,settings:{...o.settings,roof:{...s,frame:h}}}}function Yb(o){return o.floors.filter(t=>t.rooms.some(n=>n.points.length>=3)).sort((t,n)=>n.elevation-t.elevation)[0]?.id??null}function Qb(o,e){let t=o?.states[e.entity]?.state;if(t===void 0)return!1;let n=(e.state??"").trim(),i=n.startsWith("!");i&&(n=n.slice(1).trim());let r=n?n.split(",").map(l=>l.trim()).filter(Boolean):["on"],s=Number(t),a=r.some(l=>{let d=/^([<>]=?)\s*(-?\d+(?:[.,]\d+)?)$/.exec(l);if(d){if(!Number.isFinite(s)||t.trim()==="")return!1;let c=Number(d[2].replace(",","."));return d[1]==="<"?s<c:d[1]==="<="?s<=c:d[1]===">"?s>c:s>=c}return t.toLowerCase()===l.toLowerCase()});return i?!a:a}function va(o,e){return!e.show_if?.entity||Qb(o,e.show_if)}function wa(o,e){if(!e)return"";let t="";for(let n of e.floors)for(let i of n.furniture)i.show_if?.entity&&(t+=`${i.id}:${va(o,i)?1:0};`);return t}var Ct=o=>o?.settings?.winter??{},Xb=o=>kd(o)>0;function dm(o,e,t=new Date){let n=Ct(e);if(!j("fun_winter")||n.roof_lights===!1)return!1;if(n.roof_entity)return o.states[n.roof_entity]?.state==="on";let i=o.states["sun.sun"],r=i?i.state==="below_horizon":t.getHours()>=16||t.getHours()<7;return Xb(t)&&r}var cm=new Set(["snowy","snowy-rainy"]),am="maison3d.winter_last_snow";function Jb(o,e){let t=e?o.states[e]:void 0,n=t?.attributes.temperature;return typeof n!="number"?null:String(t.attributes.temperature_unit??"\xB0C").includes("F")?(n-32)*5/9:n}var um=72*36e5,tr=new Map,lm=new Map;function e0(o,e){let t=0;return o.forEach((n,i)=>{if(!cm.has(n.s??""))return;let r=o[i+1],s=r?(r.lu??r.lc??0)*1e3:e;t=Math.max(t,Math.min(e,s))}),t}async function hm(o,e,t=Date.now()){if(!e||!j("fun_winter")||t-(lm.get(e)??0)<36e5)return!1;lm.set(e,t);try{let n=await o.callWS({type:"history/history_during_period",start_time:new Date(t-um).toISOString(),entity_ids:[e],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),i=e0(n?.[e]??[],t),r=tr.get(e)!==i;return tr.set(e,i),r}catch{return!1}}function mm(o,e,t,n=Date.now(),i=t0()){if(!j("fun_winter")||Ct(e).snow===!1||!t)return 0;let r=o.states[t]?.state??"",s=tr.get(t);if(cm.has(r)){s!==void 0&&tr.set(t,n);try{i?.setItem(am,String(n))}catch{}return 1}let a=s??Number(i?.getItem(am)??0);if(!a||n-a>um)return 0;let l=Jb(o,t);return l===null||l<=1?1:Math.max(0,1-(n-a)/(6*36e5))}function t0(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}function pm(o,e){if(e<=0)return[];let t=[];for(let n of o.floors)for(let i of n.outdoor??[])i.type==="lawn"&&i.points.length>=3&&t.push({floorId:n.id,points:i.points,y:ii(n,i)+es[i.type]+.025,color:[.93,.96,1],opacity:.78*e,...i.slope?{follow:{areaId:i.id,lift:.025}}:{}});return t}function fm(o,e=new Date){if(!j("fun_winter")||Ct(o).firework===!1)return!1;if(typeof location<"u"&&new URLSearchParams(location.search).has("fp3d_firework"))return!0;let t=e.getMonth(),n=e.getDate(),i=e.getHours()*60+e.getMinutes();return t===11&&n===31&&i>=1439||t===0&&n===1&&i<10}var or=new Set(["on","home","true","present","occupied","detected","parked","yes","1"]);function nr(o){return o&&o!=="none"?o:null}function Bn(o,e){if(e.type!=="parking")return null;let t=nr(e.entity);if(t){let r=o.states[t];if(!r||!or.has(r.state.toLowerCase()))return null}let n=e.vehicle??null,i=nr(e.type_entity);if(i&&e.types?.length){let r=(o.states[i]?.state??"").trim().toLowerCase();if(r){let s=l=>l.trim().toLowerCase(),a=e.types.find(l=>s(l.state)===r)??e.types.find(l=>s(l.state)&&r.includes(s(l.state)));a&&(n=a.vehicle)}}return n&&we(n)?n:null}function ya(o,e){let t=new Map;for(let n of e.floors)for(let i of n.furniture){let r=Bn(o,i);r&&t.set(i.id,r)}return t}function gm(o){return o.flatMap(e=>e.furniture.filter(t=>t.type==="parking").flatMap(t=>[nr(t.entity),nr(t.type_entity)])).filter(e=>!!e)}function _m(o,e){let t=we(e);if(!t)return null;let n=o.scale??1;return{id:`${o.id}:vehicle`,type:e,x:o.x,z:o.z,rotation:o.rotation,w:t.size[0]*n,d:t.size[1]*n,h:t.size[2]*n,variant:null,entity:null,power:null}}var Ao=1800*1e3,n0=new Set(["motion","occupancy","presence"]);function bm(o,e){return e.startsWith("binary_sensor.")&&n0.has(String(o.states[e]?.attributes.device_class))}function Ro(o,e){let t=[],n=new Set,i=(r,s,a,l)=>{n.has(r)||(n.add(r),t.push({entity:r,floorId:s,x:a,z:l}))};for(let r of e.floors)for(let s of r.placements)if(bm(o,s.entity_id))i(s.entity_id,r.id,s.x,s.z);else if(K(s.entity_id)==="camera")for(let a of Ze(o,s.entity_id))i(a,r.id,s.x,s.z);for(let r of e.floors)for(let s of r.rooms){if(!s.area_id||s.points.length<3)continue;let[a,l]=Ae(s.points);for(let d of ye(o,s.area_id))bm(o,d)&&i(d,r.id,a,l)}return t}function vm(o,e,t,n=Ao){let i=t-n,r=[];for(let[s,a]of Object.entries(o)){let l="";for(let d of a){let c=(d.lc??d.lu)*1e3;d.s==="on"&&l!=="on"&&c>=i&&c<=t&&r.push({entity:s,time:c}),l=d.s}}for(let s of e){let a=s.lastChanged??NaN;s.state!=="on"||!(a>=i&&a<=t)||r.some(l=>l.entity===s.entity&&Math.abs(l.time-a)<2e3)||r.push({entity:s.entity,time:a})}return r.sort((s,a)=>s.time-a.time)}function wm(o,e,t,n=Ao){let i=new Map(o.map(s=>[s.entity,s])),r=[];for(let s of e){let a=i.get(s.entity);if(!a)continue;let l=r[r.length-1];l&&l.entity===s.entity&&s.time-l.time<6e4||r.push({...a,time:s.time,age:Math.min(1,Math.max(0,(t-s.time)/n))})}return r.slice(-40)}function ir(o,e){return new Date(e).toLocaleTimeString(o.language,{hour:"2-digit",minute:"2-digit",...vn(o)})}var ym='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6z"/></svg>';var rr=o=>o.toLocaleLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");function sr(o,e){let t=[],n=Qt(o,e.floors),i=e.floors.length>1;for(let r of e.floors){let s=(c,u)=>r.rooms.find(h=>h.points.length>=3&&V([c,u],h.points))??null,a=(c,u)=>[s(c,u)?.name,i?r.name:null].filter(Boolean).join(" \xB7 ");for(let c of r.rooms){if(c.points.length<3)continue;let[u,h]=Ae(c.points);t.push({kind:"room",name:c.name,where:i?r.name:"",floorId:r.id,roomId:c.id,entity:null,icon:null,x:u,z:h,y:0})}let l=new Set,d=(c,u,h,m)=>{l.has(c)||!o.states[c]||(l.add(c),t.push({kind:"device",name:G(o,c),where:a(u,h),floorId:r.id,roomId:s(u,h)?.id??null,entity:c,icon:K(c),x:u,z:h,y:m}))};for(let c of r.placements)d(c.entity_id,c.x,c.z,c.y??$n(K(c.entity_id)??"sensor",r.height,c.mount));for(let c of r.furniture){let u=n.get(c.id),h=u?.entity??u?.power;h&&d(h,c.x,c.z,Math.min(r.height-.3,Math.max(.5,c.h)))}}return t}function xm(o,e,t=8){let n=rr(e).split(/\s+/).filter(Boolean);if(!n.length)return[];let i=o.filter(a=>{let l=rr(`${a.name} ${a.where} ${a.entity??""}`);return n.every(d=>l.includes(d))}),r=rr(e.trim()),s=a=>(rr(a.name).startsWith(r)?0:2)+(a.kind==="room"?0:1);return i.sort((a,l)=>s(a)-s(l)||a.name.localeCompare(l.name)).slice(0,t)}var Ve=new Map,Fo=new Map,km=new Map;async function o0(o,e){return o.callWS({type:"maison3d/modules/code",pack_id:e})}async function i0(o,e){let t=await o0(o,e.id);if(t.api!==1)return null;let n=URL.createObjectURL(new Blob([t.code],{type:"text/javascript"}));try{let r=(await import(n)).default;if(!r||r.api!==1||typeof r.id!="string")return null;let s=km.get(e.id);s&&URL.revokeObjectURL(s),km.set(e.id,n);let a={id:e.id,release:t.release,module:r,preview:!!e.preview};return Ve.set(e.id,a),a}catch(i){throw URL.revokeObjectURL(n),i}}async function xa(o,e){let t=new Map(e.filter(n=>n.module&&n.module.api===1&&n.module.approved===!0).map(n=>[n.id,n]));for(let n of[...Ve.keys()])t.has(n)||Ve.delete(n);await Promise.all([...t.values()].map(n=>{let i=Ve.get(n.id);if(i&&i.release===(n.release??1))return i.preview=!!n.preview,Promise.resolve(i);let r=Fo.get(n.id);return r||(r=i0(o,n).catch(s=>(console.warn(`NeonPlan 3D: module ${n.id} did not load`,s),null)).finally(()=>Fo.delete(n.id)),Fo.set(n.id,r)),r}))}function ar(o,e){return o.preview?Object.create(e,{preview:{value:!0,enumerable:!0}}):e}async function Sm(o,e){for(let t of Ve.values())if(t.module.voice)try{let n=await t.module.voice(o,ar(t,e));if(n)return n}catch(n){console.warn(`NeonPlan 3D: module ${t.id} failed on "${o}"`,n)}return null}function Mm(o){return un(o,(e,t)=>e.scene?.(t))}function Tm(o){return[...Ve.values()].flatMap(e=>e.module.popups?.(ar(e,o))??[])}function Im(o){return un(o,(e,t)=>e.cards?.(t))}function Pm(o){return un(o,(e,t)=>e.alerts?.(t))}function Em(o){return un(o,(e,t)=>e.watched?.(t))}function ka(o,e){return un(o,(t,n)=>t.roomSheets?.(n,e))}function $a(o){return un(o,(e,t)=>e.menuSheets?.(t))}function Sa(){return[...Ve.values()].filter(o=>!!o.module.settings).map(o=>o.id)}function zm(o,e){let t=Ve.get(o);if(!t?.module.settings)return[];try{return t.module.settings(ar(t,e))??[]}catch(n){return console.warn(`NeonPlan 3D: module ${t.id} failed`,n),[]}}function Am(o){return un(o,(e,t)=>e.pools?.(t))}async function Rm(){Fo.size&&await Promise.all(Fo.values())}var $m=new Set;function Fm(o,e){let t=`${o.id}:${e}`;$m.has(t)||($m.add(t),console.info(`NeonPlan 3D: ${e} from module ${o.id} (release ${o.release})`))}function Hm(){for(let o of Ve.values())if(typeof o.module.timeTravel?.startTimeTravel=="function")return Fm(o,"time travel"),o.module.timeTravel;return null}function Dm(){for(let o of Ve.values()){let e=o.module.screens;if(e&&typeof e.mediaScreen=="function"&&typeof e.pictureRule=="function")return Fm(o,"live screens"),e}return null}function cn(){return Ve.size>0}function un(o,e){let t=[];for(let n of Ve.values())try{t.push(...e(n.module,ar(n,o))??[])}catch(i){console.warn(`NeonPlan 3D: module ${n.id} failed`,i)}return t}function Lm(o,e,t){let n=o.filter(l=>Number.isFinite(l));if(n.length<2)return"";let i=Math.min(...n),s=Math.max(...n)-i||1,a=l=>Math.round(l*10)/10;return n.map((l,d)=>`${a(d/(n.length-1)*e)},${a(t-1-(l-i)/s*(t-2))}`).join(" ")}function Cm(o,e){if(!o.length)return[.25,.7,1];if(o.length===1)return o[0];let t=Math.min(1,Math.max(0,e))*(o.length-1),n=Math.min(o.length-2,Math.floor(t)),i=t-n,[r,s]=[o[n],o[n+1]];return[r[0]+(s[0]-r[0])*i,r[1]+(s[1]-r[1])*i,r[2]+(s[2]-r[2])*i]}function Om(o){let e=[];for(let t of o){let n=t.points;if(n.length<2)continue;let i=[],r=0;for(let l=1;l<n.length;l++){let d=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1],n[l][2]-n[l-1][2]);i.push(d),r+=d}if(r<.01)continue;let s=t.colors.length===n.length,a=0;for(let l=1;l<n.length;l++){let d=i[l-1];if(d<.005)continue;let c=s?Cm([t.colors[l-1],t.colors[l]],.5):Cm(t.colors,(a+d/2)/r);e.push({floorId:t.floorId,a:[...n[l-1]],b:[...n[l]],dist:a,power:Math.max(0,t.flow),color:c,...t.width?{width:Math.min(3,Math.max(.5,t.width))}:{},...t.look==="pipe"?{pipe:!0}:{},...t.views==="house"?{house:!0}:t.views==="floor"?{floor:!0}:{}}),a+=d}}return e}function Wm(o){return o&&[...o].length<=4&&!/[<>&"'\\\sA-Za-z0-9]/.test(o)?o:null}function Nm(o){return o&&o.length<2e3&&/^[MmLlHhVvCcSsQqTtAaZz0-9 .,-]+$/.test(o)?o:null}function lr(o,e){return(o??[]).filter(t=>!e||!t.minor)}function Bm(o,e,t){let n=o?.[e]?.[t];if(!n||typeof n!="object")return null;let i=n;if(i.action==="none")return{action:"none"};if(typeof i.action!="string"||!Ld.includes(i.action))return null;let r=i.action,s=typeof i.target=="string"?i.target.trim():"",a=i.data&&typeof i.data=="object"&&!Array.isArray(i.data)?i.data:null;return r==="more_info"?{action:r,target:s||e}:r==="navigate"?s?{action:r,target:s}:null:r==="service"?/^[a-z0-9_]+\.[a-z0-9_]+$/.test(s)?{action:r,target:s,data:a}:null:{action:r,target:s||null,data:a}}function Vm(o){return o.action==="service"||o.action==="fire_dom_event"}var Km="https://www.openstreetmap.org/copyright";var r0=[[255,181,71],[255,236,210],[55,224,255],[91,124,255],[190,90,255],[255,95,210],[255,70,70],[120,255,150]],s0=[2200,2700,3200,4e3,5e3,6500],a0=["hs","rgb","rgbw","rgbww","xy"],l0=4,d0=16,c0=32,u0=128;function Ta(o){let e=o.attributes.supported_color_modes??[],t=e.some(n=>a0.includes(n));return{dim:e.some(n=>n!=="onoff"),color:t,temp:e.includes("color_temp")}}function Ia(o){return((o.attributes.supported_features??0)&l0)!==0&&typeof o.attributes.current_position=="number"}var Ma=class extends ie{static properties={hass:{attribute:!1},entity:{attribute:!1},car:{attribute:!1},presets:{attribute:!1},confirmSwitch:{type:Boolean},doorLock:{type:Boolean},pro:{type:Boolean},slatInvert:{type:Boolean},low:{type:Boolean,reflect:!0},_tick:{state:!0}};tickTimer;connectedCallback(){super.connectedCallback(),this._tick=0,this.tickTimer=setInterval(()=>{K(this.entity)==="camera"&&!document.hidden&&this._tick++},3e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tickTimer)}renderCamera(e){let t=e.attributes.entity_picture,n=t?t.startsWith("data:")?t:`${t}${t.includes("?")?"&":"?"}fp3d=${this._tick}`:null;return p`<button class="qm-camera" title=${this.t("camera_live")} @click=${()=>this.details()}>
        ${n?p`<img src=${n} alt=${G(this.hass,this.entity)} />`:p`<span class="qm-note">${he(this.hass,e)}</span>`}
      </button>
      <button class="qm-details qm-look" @click=${()=>this.dispatchEvent(new CustomEvent("camera-look",{detail:{entity:this.entity},bubbles:!0,composed:!0}))}>
        📷 ${this.t("through_camera")}
      </button>`}t(e,t){return P(this.hass,e,t)}ask(){return!this.confirmSwitch||confirm(this.t("confirm_switch",{name:G(this.hass,this.entity)}))}call(e,t,n={}){this.hass.callService(e,t,{entity_id:this.entity,...n})}cover(e,t){let n=cs(e,t);this.call("cover",n.service,n.data)}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}details(){Ie(this,this.entity),this.close()}ring(e){let t=e.length;return e.map((n,i)=>{let r=i/t*Math.PI*2-Math.PI/2;return p`<div class="qm-at" style="left:${50+Math.cos(r)*39}%;top:${50+Math.sin(r)*39}%">${n}</div>`})}renderLight(e){let t=Ta(e),n=e.state==="on",i=n&&typeof e.attributes.brightness=="number"?Math.round(e.attributes.brightness/2.55):n?100:0,r=t.color?r0.map(s=>p`<button class="qm-swatch" style="background:rgb(${s.join(",")})" aria-label=${`RGB ${s.join(", ")}`} @click=${()=>this.call("light","turn_on",{rgb_color:s})}></button>`):t.temp?s0.map(s=>p`<button class="qm-swatch" style="background:${h0(s)}" aria-label=${`${s} K`} @click=${()=>this.call("light","turn_on",{color_temp_kelvin:s})}></button>`):[];return p`<div class="qm-ring ${r.length?"":"qm-ring-small"}">
        ${this.ring(r)}
        <button class="qm-power ${n?"qm-on":""}" aria-pressed=${n} @click=${()=>this.ask()&&this.call("light","toggle")}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
          <b>${n?`${i} %`:this.t("qm_off")}</b>
        </button>
      </div>
      ${t.dim?p`<input
            class="qm-slider"
            type="range"
            min="1"
            max="100"
            .value=${String(Math.max(1,i))}
            aria-label=${this.t("brightness")}
            @change=${s=>this.call("light","turn_on",{brightness_pct:Number(s.target.value)})}
          />`:w}`}renderCover(e){let t=typeof e.attributes.current_position=="number"?e.attributes.current_position:null,n=e.state==="opening"||e.state==="closing",i=Ia(e),r=(c,u,h,m=!1)=>p`<button class="qm-swatch qm-slot ${m?"qm-slot-on":""}" aria-label=${u} @click=${h}>${c}</button>`,s=c=>t!==null&&Math.abs(t-c)<3,a=[r("\u25B2",this.t("cover_open"),()=>this.ask()&&this.cover(e,"open"),s(100)),...i?[75,50].map(c=>r(`${c}`,`${c} %`,()=>this.ask()&&this.call("cover","set_cover_position",{position:c}),s(c))):[],r("\u25BC",this.t("cover_close"),()=>this.ask()&&this.cover(e,"close"),s(0)),...i?[25].map(c=>r(`${c}`,`${c} %`,()=>this.ask()&&this.call("cover","set_cover_position",{position:c}),s(c))):[],r("\u25A0",this.t("cover_stop"),()=>this.cover(e,"stop"),n)],l=Sn(e,this.slatInvert),d=t!==null?100-t:l!==null?100-l:e.state==="closed"?100:0;return p`<div class="qm-ring">
        ${this.ring(a)}
        <button
          class="qm-power qm-blind ${d<100?"qm-on":""}"
          style="--closed:${d}%"
          aria-label=${n?this.t("cover_stop"):d>50?this.t("cover_open"):this.t("cover_close")}
          @click=${()=>n?this.cover(e,"stop"):this.ask()&&this.cover(e,d>50?"open":"close")}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16M5 4v15M19 4v15M7 8h10M7 12h10M7 16h10" /></svg>
          <b>${t!==null?`${t} %`:he(this.hass,e)}</b>
        </button>
      </div>
      ${i?p`<input
            class="qm-slider"
            type="range"
            min="0"
            max="100"
            .value=${String(t??0)}
            aria-label=${this.t("position")}
            @change=${c=>this.call("cover","set_cover_position",{position:Number(c.target.value)})}
          />`:w}
      ${this.renderTilt(e)}`}renderTilt(e){let t=(e.attributes.supported_features??0)|0,n=Sn(e,this.slatInvert),i=r=>this.slatInvert?100-r:r;return t&u0&&n!==null?p`<label class="qm-tilt"
        ><span>${this.t("cover_tilt")} · ${n} %</span>
        <input
          class="qm-slider"
          type="range"
          min="0"
          max="100"
          .value=${String(n)}
          aria-label=${this.t("cover_tilt")}
          @change=${r=>this.call("cover","set_cover_tilt_position",{tilt_position:i(Number(r.target.value))})}
      /></label>`:li(e)?p`<div class="qm-tilt-buttons">
        ${t&d0?p`<button class="qm-swatch qm-slot" @click=${()=>this.call("cover","open_cover_tilt")}>${this.t("cover_tilt_open")}</button>`:w}
        ${t&c0?p`<button class="qm-swatch qm-slot" @click=${()=>this.call("cover","close_cover_tilt")}>${this.t("cover_tilt_close")}</button>`:w}
      </div>`:w}renderCar(e){let t=e.entities,n=(u,h,m,_={})=>{this.hass.callService(u,h,{entity_id:m,..._})},i=t.lock,r=!!i&&i.startsWith("lock."),s=u=>/^(switch|input_boolean|fan|light)\./.test(u),a=t.climate,l=!!a&&a.startsWith("climate."),d=t.charging&&s(t.charging)?t.charging:null,c=[e.soc!==null?`${Math.round(e.soc)} %`:null,e.range!==null?`${Math.round(e.range)} ${e.rangeUnit}`:null,e.charging?`\u26A1 ${this.t("car_charging_short")}`:e.plugged?"\u{1F50C}":null].filter(Boolean).join(" \xB7 ");return p`<p class="qm-car-line">${c||he(this.hass,this.hass.states[this.entity])}</p>
      <div class="qm-car">
        ${r||i&&s(i)?p`<button
              class="qm-swatch qm-slot ${e.locked?"qm-slot-on":""}"
              @click=${()=>e.locked?confirm(this.t("car_unlock_confirm"))&&(r?n("lock","unlock",i):n("homeassistant","turn_off",i)):r?n("lock","lock",i):n("homeassistant","turn_on",i)}
            >
              ${e.locked?`\u{1F513} ${this.t("car_unlock_btn")}`:`\u{1F512} ${this.t("car_lock_btn")}`}
            </button>`:w}
        ${a?p`<button class="qm-swatch qm-slot ${e.climateOn?"qm-slot-on":""}" @click=${()=>n(l?"climate":"homeassistant",e.climateOn?"turn_off":"turn_on",a)}>
              ${e.climateOn?`\u2744 ${this.t("car_climate_off")}`:`\u{1F321} ${this.t("car_climate_on")}`}
            </button>`:w}
        ${d?p`<button class="qm-swatch qm-slot ${e.charging?"qm-slot-on":""}" @click=${()=>n("homeassistant",e.charging?"turn_off":"turn_on",d)}>
              ${e.charging?`\u23F9 ${this.t("car_charge_stop")}`:`\u26A1 ${this.t("car_charge_start")}`}
            </button>`:w}
        ${!r&&!a&&!d?p`<p class="qm-note">${this.t("car_no_controls")}</p>`:w}
      </div>`}renderMedia(e){let t=e.attributes,n=e.state==="playing",i=e.state==="off"||e.state==="standby",r=typeof t.volume_level=="number"?Math.round(t.volume_level*100):null,s=[t.media_title,t.media_artist].filter(l=>typeof l=="string"&&l).join(" \xB7 "),a=typeof t.entity_picture=="string"?t.entity_picture:null;return p`<div class="qm-media">
        <button class="qm-swatch qm-slot" aria-label=${this.t("previous")} ?disabled=${i} @click=${()=>this.call("media_player","media_previous_track")}>⏮</button>
        <button class="qm-power qm-media-main ${n?"qm-on":""}" aria-label=${this.t("play_pause")} style=${a?`background-image:url(${a})`:""} @click=${()=>this.call("media_player",i?"turn_on":n?"media_pause":"media_play")}>
          <span>${i?"\u23FB":n?"\u23F8":"\u25B6"}</span>
        </button>
        <button class="qm-swatch qm-slot" aria-label=${this.t("next")} ?disabled=${i} @click=${()=>this.call("media_player","media_next_track")}>⏭</button>
      </div>
      ${s?p`<p class="qm-media-title">${s}</p>`:w}
      ${r!==null?p`<input
            class="qm-slider"
            type="range"
            min="0"
            max="100"
            .value=${String(r)}
            aria-label=${this.t("volume")}
            @change=${l=>this.call("media_player","volume_set",{volume_level:Number(l.target.value)/100})}
          />`:w}
      ${this.renderPlay(e)}`}renderPlay(e){if(!j("sound"))return w;let t=Array.isArray(e.attributes.source_list)?e.attributes.source_list.slice(0,10):[],n=this.presets??[];if(!t.length&&!n.length)return w;let i=e.attributes.source;return p`<p class="qm-play-head">${this.t("media_play_head")}</p>
      <div class="qm-play">
        ${n.map(r=>p`<button class="qm-chip" @click=${()=>this.call("media_player","play_media",{media_content_type:r.type,media_content_id:r.content})}>
            ▶ ${r.label}
          </button>`)}
        ${t.map(r=>p`<button class="qm-chip ${r===i?"qm-chip-on":""}" @click=${()=>this.call("media_player","select_source",{source:r})}>${r}</button>`)}
      </div>`}renderDoorLock(e){let t=e.state==="locked"||e.state==="locking"||e.state==="jammed",n=G(this.hass,this.entity),i=()=>{confirm(this.t(t?"door_unlock_confirm":"door_lock_confirm",{name:n}))&&(this.call("lock",t?"unlock":"lock"),this.close())};return p`<p class="qm-car-line">${he(this.hass,e)}</p>
      <div class="qm-car">
        <button class="qm-swatch qm-slot ${t?"qm-slot-on":""}" @click=${i}>${t?`\u{1F513} ${this.t("door_unlock_btn")}`:`\u{1F512} ${this.t("door_lock_btn")}`}</button>
      </div>`}renderToggle(e){let t=e.state==="on"||e.state==="unlocked"||e.state==="playing",n=e.entity_id.split(".")[0];return p`<div class="qm-ring qm-ring-small">
      <button
        class="qm-power ${t?"qm-on":""}"
        aria-pressed=${t}
        @click=${()=>this.ask()&&(n==="lock"?this.call("lock",t?"lock":"unlock"):this.call("homeassistant","toggle"))}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
        <b>${he(this.hass,e)}</b>
      </button>
    </div>`}render(){let e=this.hass?.states[this.entity];if(!e)return w;let t=K(this.entity),n=this.car?this.renderCar(this.car):Y(e)?p`<p class="qm-note">${he(this.hass,e)}</p>`:this.doorLock&&t==="lock"?this.renderDoorLock(e):t==="light"?this.renderLight(e):t==="cover"?this.renderCover(e):t==="camera"?this.renderCamera(e):t==="media"&&j("sound")?this.renderMedia(e):this.renderToggle(e);return p`<div class="qm" role="dialog" aria-label=${G(this.hass,this.entity)}>
      <div class="qm-title">${G(this.hass,this.entity)}</div>
      ${n}
      <button class="qm-details" @click=${()=>this.details()}>${this.t("details")} …</button>
    </div>`}static styles=[Ee,se`
    .qm-play-head {
      margin: 10px 0 4px;
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.7;
    }
    .qm-play {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      max-height: 110px;
      overflow-y: auto;
    }
    .qm-chip {
      border: 1px solid rgba(160, 240, 255, 0.35);
      border-radius: 999px;
      padding: 5px 10px;
      background: rgba(8, 16, 34, 0.55);
      color: inherit;
      font: inherit;
      font-size: 12.5px;
      cursor: pointer;
    }
    .qm-chip-on {
      border-color: var(--m3d-accent, #37e0ff);
      color: var(--m3d-accent, #37e0ff);
    }
      .qm-camera {
        display: block;
        width: 100%;
        padding: 0;
        margin: 6px 0 8px;
        border: 0;
        border-radius: 12px;
        overflow: hidden;
        background: #000;
        cursor: pointer;
      }
      .qm-camera img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
      }
      .qm:has(.qm-camera) {
        width: 300px;
      }
      .qm {
        width: 232px;
        padding: 12px 14px 10px;
        border-radius: 22px;
        background: var(--m3d-chrome);
        box-shadow: var(--m3d-shadow), 0 0 0 1px var(--m3d-line);
        backdrop-filter: blur(10px);
      }
      :host([low]) .qm {
        backdrop-filter: none;
        box-shadow: 0 0 0 1px var(--m3d-line);
        animation: none;
        color: var(--m3d-text);
        text-align: center;
        animation: qm-in 140ms ease-out;
      }
      @keyframes qm-in {
        from {
          opacity: 0;
          transform: scale(0.85);
        }
      }
      .qm-title {
        font: 700 14.5px var(--m3d-title-font);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qm-ring {
        position: relative;
        width: 196px;
        height: 196px;
        margin: 6px auto 4px;
        display: grid;
        place-items: center;
      }
      .qm-ring-small {
        height: 110px;
      }
      .qm-at {
        position: absolute;
        transform: translate(-50%, -50%);
      }
      .qm-swatch {
        width: 34px;
        height: 34px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 0 12px rgba(0, 0, 0, 0.35);
      }
      .qm-swatch:active {
        transform: scale(0.9);
      }
      .qm-power {
        display: grid;
        place-items: center;
        gap: 2px;
        width: 88px;
        height: 88px;
        border: 0;
        border-radius: 50%;
        background: var(--m3d-bg2, #16223a);
        color: var(--m3d-muted);
        box-shadow: inset 0 0 0 2px var(--m3d-line);
        cursor: pointer;
        font: inherit;
      }
      .qm-power b {
        font: 700 15px var(--m3d-title-font);
        color: var(--m3d-text);
      }
      .qm-power small {
        font-size: 11px;
      }
      .qm-on {
        color: #1a1204;
        background: var(--m3d-warm);
        box-shadow: 0 0 24px rgba(255, 181, 71, 0.55);
      }
      .qm-on b {
        color: #1a1204;
      }
      .qm-slot {
        display: grid;
        place-items: center;
        border-color: var(--m3d-line);
        background: var(--m3d-bg2, #16223a);
        color: var(--m3d-text);
        font: 700 12px var(--m3d-title-font);
      }
      .qm-slot-on {
        background: var(--m3d-accent);
        color: var(--m3d-accent-text);
        border-color: transparent;
        box-shadow: 0 0 14px rgba(55, 224, 255, 0.45);
      }
      /* the blind: its closed part covers the circle from the top, the open part glows like daylight */
      .qm-blind.qm-on {
        background: linear-gradient(to bottom, #1e2c4c var(--closed), #9fd9ff var(--closed));
        box-shadow: 0 0 22px rgba(120, 200, 255, 0.4);
        color: #06101f;
      }
      .qm-blind b {
        text-shadow: 0 0 6px rgba(0, 0, 0, 0.6);
        color: #fff;
      }
      .qm-round {
        width: 46px;
        height: 46px;
        border: 0;
        border-radius: 50%;
        background: var(--m3d-accent);
        color: var(--m3d-accent-text);
        font-size: 17px;
        cursor: pointer;
      }
      .qm-car-line {
        margin: 2px 0 8px;
        text-align: center;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .qm-car {
        display: grid;
        gap: 6px;
        justify-items: stretch;
      }
      .qm-car .qm-slot {
        width: auto;
        padding: 6px 10px;
        font-size: 13px;
      }
      .qm-media {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        margin: 6px 0;
      }
      .qm-media-main {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background-size: cover;
        background-position: center;
        position: relative;
      }
      .qm-media-main span {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 22px;
        text-shadow: 0 0 6px rgba(0, 0, 0, 0.8);
        color: #fff;
      }
      .qm-media .qm-slot {
        width: auto;
        padding: 0 10px;
      }
      .qm-media-title {
        margin: 2px 0 4px;
        text-align: center;
        font-size: 12px;
        opacity: 0.85;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qm-tilt {
        display: grid;
        gap: 4px;
        margin-top: 8px;
        font-size: 12px;
        color: var(--m3d-muted);
      }
      .qm-tilt-buttons {
        display: flex;
        gap: 6px;
        justify-content: center;
        margin-top: 8px;
      }
      .qm-tilt-buttons .qm-slot {
        width: auto;
        padding: 0 10px;
        font-size: 12px;
      }
      .qm-slider {
        width: 100%;
        margin: 4px 0 6px;
        accent-color: var(--m3d-accent);
      }
      .qm-look {
        display: block;
        width: 100%;
        margin-top: -4px;
      }
      .qm-details {
        border: 0;
        background: none;
        color: var(--m3d-accent);
        font: inherit;
        font-size: 13px;
        padding: 6px;
        cursor: pointer;
      }
      .qm-note {
        color: var(--m3d-muted);
      }
    `]};function h0(o){let e=Math.min(1,Math.max(0,(o-2200)/4300)),t=(n,i)=>Math.round(n+(i-n)*e);return`rgb(${t(255,200)},${t(170,225)},${t(80,255)})`}customElements.get("m3d-quick-menu")||customElements.define("m3d-quick-menu",Ma);var m0=new URL(import.meta.url),p0=new URL("./maison3d-3d.js?v=49b9b3fcb216",m0).href,Gm;function Ho(){return Gm??=import(p0),Gm}var Pa;function Ea(){let o=new URL("./maison3d-fun.js?v=e92fdd449b41",new URL(import.meta.url)).href;return Pa??=import(o).catch(e=>{throw Pa=void 0,e}),Pa}function Um(o,e){let t=o.points,n=t[e],i=t[(e+1)%t.length],r=Math.hypot(i[0]-n[0],i[1]-n[1])||1,s=[(i[0]-n[0])/r,(i[1]-n[1])/r],a=[-s[1],s[0]],l=[(n[0]+i[0])/2,(n[1]+i[1])/2];V([l[0]+a[0]*.02,l[1]+a[1]*.02],t)||(a=[-a[0],-a[1]]);let d=[a[1],-a[0]];return{a:n,b:i,u:s,n:a,length:r,rightward:s[0]*d[0]+s[1]*d[1]>0}}function dr(o,e){let t=e[0]-o.a[0],n=e[1]-o.a[1];return{s:t*o.u[0]+n*o.u[1],d:t*o.n[0]+n*o.n[1]}}function za(o,e,t){return[o.a[0]+o.u[0]*e+o.n[0]*t,o.a[1]+o.u[1]*e+o.n[1]*t]}var f0=.45;function jm(o,e){let t=[];for(let n of e.openings){if(n.wall)continue;let i=e.rooms.find(a=>a.id===n.room_id);if(!i||n.edge>=i.points.length)continue;let{s:r,d:s}=dr(o,Pn(i,n.edge,n.offset));Math.abs(s)>.4||r<-.05||r>o.length+.05||t.push(g0(n,r))}return t}function g0(o,e){return{kind:"opening",id:o.id,s0:e-o.width/2,s1:e+o.width/2,y0:o.sill,y1:o.sill+o.height,d:0}}function qm(o,e,t,n=f0){let i=[];for(let r of e.furniture){if(r.type==="stairwell"||r.type==="parking")continue;let s=V([r.x,r.z],t.points),a=Yt(r).map(m=>dr(o,m)),l=Math.min(...a.map(m=>m.d)),d=Math.min(...a.map(m=>m.s)),c=Math.max(...a.map(m=>m.s)),u=dr(o,[r.x,r.z]);if(!s&&u.d<=0||u.d<=0||l>n||l<-.3||c<.02||d>o.length-.02)continue;let h=ge(e,r);i.push({kind:"furniture",id:r.id,s0:d,s1:c,y0:h,y1:h+r.h,d:l})}return i}var Zm=.3;function Do(o,e){let t=o.from?e(o.from):null,n=o.to?e(o.to):null,i=o.height??Zm,r=[];if(o.heights)t&&r.push([t.x,t.y,t.z]),o.points.forEach(([s,a],l)=>r.push([s,o.heights?.[l]??i,a])),n&&r.push([n.x,n.y,n.z]);else{if(!t||!n)return[];r.push([t.x,t.y,t.z],[t.x,i,t.z]);for(let[s,a]of o.points)r.push([s,i,a]);r.push([n.x,i,n.z],[n.x,n.y,n.z])}return r.filter((s,a)=>a===0||Aa(s,r[a-1])>.001)}function Aa(o,e){return Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2])}function cr(o){let e=0;for(let t=1;t<o.length;t++)e+=Aa(o[t-1],o[t]);return e}function ur(o,e){if(o.length<2)return null;let t=Math.max(0,e);for(let n=1;n<o.length;n++){let[i,r]=[o[n-1],o[n]],s=Aa(i,r);if(!(s<1e-6)){if(t<=s||n===o.length-1){let a=Math.min(1,t/s),l=[(r[0]-i[0])/s,(r[1]-i[1])/s,(r[2]-i[2])/s];return{p:[i[0]+(r[0]-i[0])*a,i[1]+(r[1]-i[1])*a,i[2]+(r[2]-i[2])*a],dir:l,seg:n-1}}t-=s}}return null}function hn(o){let[e="",t="",n]=o.split(":");return{kind:e,id:t,port:n||null}}function _0(o,e){let{w:t,d:n,h:i}=o;if(o.type==="pool_pump")return e==="suction"?[t*.5,i*.55,0]:e==="pressure"?[t*.05,i*.9,0]:null;if(o.type==="pool_filter"){let r=Math.min(t,n)/2;if(o.variant==="side6"){let l=r+.08;return e==="pump"?[l,i*.6,0]:e==="return"?[l+.06,i*.48,0]:e==="waste"?[l,i*.36,0]:null}let s=i*.89,a=r*.45+.04;return e==="pump"?[-a,s,0]:e==="return"?[a,s,0]:e==="waste"?[0,s,-a]:null}if(o.type==="pool_heat_pump"){let r=o.variant==="left"||o.variant==="back"?o.variant:"right";if(e!=="in"&&e!=="out")return null;let s=e==="in"?i*.25:i*.45;return r==="back"?[e==="in"?-t*.15:t*.15,s,-n/2-.04]:[(r==="left"?-1:1)*(t/2+.04),s,-n*.2]}return null}function Ym(o,e){let t=_0(o,e);if(!t)return null;let n=o.rotation*Math.PI/180,[i,r]=[Math.cos(n),Math.sin(n)];return{x:o.x+t[0]*i-t[2]*r,y:t[1],z:o.z+t[0]*r+t[2]*i}}function Co(o,e){if(e==="outside"){if(o.kind==="floor")return{x:o.x,y:o.y-.3,z:o.z};if(o.kind==="wall"){let t=(o.depth??.3)+.05;return{x:o.x-(o.nx??0)*t,y:o.y,z:o.z-(o.nz??0)*t}}}return{x:o.x,y:o.y,z:o.z}}function Xm(o){return o.flatMap(e=>(e.outdoor??[]).filter(t=>t.type==="pool"&&t.pool&&t.points.length>=3).map(t=>({floor:e,area:t})))}var Ra=[.25,.7,1],b0=900;function Jm(o,e,t,n=i=>i){let i=[];for(let r of o){let s=n(Do(r,t),r);if(s.length<2)continue;let a=e.get(r.id),l=a?.color??Ra,d=0;for(let c=1;c<s.length;c++){let[u,h]=[s[c-1],s[c]],m=Math.hypot(h[0]-u[0],h[1]-u[1],h[2]-u[2]);m<.01||(i.push({floorId:r.floor_id,a:u,b:h,dist:d,power:a?.active?b0:0,color:l}),d+=m)}}return i}function hr(o,e,t){let n=t.pool??{},i=xn(e,t);return r=>{let{kind:s,id:a,port:l}=hn(r);if(s==="port"){let d=n.ports?.find(u=>u.id===a);if(!d)return null;let c=d.kind==="skimmer"?i-(d.depth??0):d.kind==="drain"?ro(e,t)+.03:d.kind==="inlet"?i-(d.depth??.3):.02;return{x:d.x,z:d.z,y:c}}if(s==="joint"){let d=n.joints?.find(c=>c.id===a);return d?Co(d,l):null}if(s!=="dev")return null;for(let d of o.floors){let c=d.furniture.find(_=>_.id===a);if(!c||!Gd.includes(c.type))continue;let u=l?Ym(c,l):null,h=d.elevation-e.elevation;if(u)return{...u,y:u.y+ge(d,c)+h};let m=c.type==="pool_filter"?c.h*.88:c.type==="pool_dosing"?.95:c.type==="pool_valve"?Ud:c.type==="pool_pump"?.2:.3;return{x:c.x,z:c.z,y:m+ge(d,c)+h}}return null}}function Fa(o,e,t,n){let i=c=>{let{kind:u,id:h}=hn(c);return u==="port"?t.pool?.ports?.find(m=>m.id===h)?.kind:void 0},r=c=>i(c)==="drain",s=c=>i(c)==="inlet"||i(c)==="skimmer",a=c=>{if(c.length<2)return c;let u=c[0],h=Ha(t,[u[0],u[2]]);if(!h)return c;let m=[u[0]+h[0]*.35,u[1],u[2]+h[1]*.35],_=1;for(;_<c.length&&Math.hypot(c[_][0]-u[0],c[_][2]-u[2])<.01;)_++;let b=c.slice(_).map(y=>[...y]);for(let y=0;y<b.length-1;y++){let $=(b[y][0]-u[0])*h[0]+(b[y][2]-u[2])*h[1];if($>=.349999)break;b[y][0]+=h[0]*(.35-$),b[y][2]+=h[1]*(.35-$)}let f=b[0]??c[c.length-1];return[u,m,[m[0],f[1],m[2]],...b]},l=c=>{if(c.length<2)return c;let u=c[0];if(!V([u[0],u[2]],t.points))return c;let h=ro(n,t)-.15,m=c.findIndex((y,$)=>$>0&&Math.hypot(y[0]-u[0],y[2]-u[2])>.01);if(m<0)return c;let _=c[m],b=[_[0],_[2]];for(let y=0;y<t.points.length;y++){let $=t.points[y],k=t.points[(y+1)%t.points.length],v=v0([u[0],u[2]],[_[0],_[2]],$,k);v&&(b=v)}let f=Math.hypot(b[0]-u[0],b[1]-u[2])>1e-6?[b[0]+(b[0]-u[0])*.02,b[1]+(b[1]-u[2])*.02]:b;return[u,[u[0],h,u[2]],[f[0],h,f[1]],[f[0],_[1],f[1]],...c.slice(m)]},d=o;return e.from&&r(e.from)&&(d=l(d)),e.to&&r(e.to)&&(d=l([...d].reverse()).reverse()),e.from&&s(e.from)&&(d=a(d)),e.to&&s(e.to)&&(d=a([...d].reverse()).reverse()),d}function Ha(o,e){let t=o.points;if(t.length<3)return null;let n=0;for(let r=0;r<t.length;r++){let s=t[r],a=t[(r+1)%t.length];n+=s[0]*a[1]-a[0]*s[1]}let i=null;for(let r=0;r<t.length;r++){let s=t[r],a=t[(r+1)%t.length],l=a[0]-s[0],d=a[1]-s[1],c=Math.hypot(l,d);if(c<1e-6)continue;let u=Math.max(0,Math.min(1,((e[0]-s[0])*l+(e[1]-s[1])*d)/(c*c))),h=Math.hypot(s[0]+l*u-e[0],s[1]+d*u-e[1]),m=n>0?[d/c+0,-l/c+0]:[-d/c+0,l/c+0];(!i||h<i.d)&&(i={d:h,n:m})}return i?i.n:null}function v0(o,e,t,n){let i=[e[0]-o[0],e[1]-o[1]],r=[n[0]-t[0],n[1]-t[1]],s=i[0]*r[1]-i[1]*r[0];if(Math.abs(s)<1e-9)return null;let a=((t[0]-o[0])*r[1]-(t[1]-o[1])*r[0])/s,l=((t[0]-o[0])*i[1]-(t[1]-o[1])*i[0])/s;return a>=0&&a<=1&&l>=0&&l<=1?[o[0]+i[0]*a,o[1]+i[1]*a]:null}var Me=o=>Math.round(o*1e3)/1e3;var ep=-.3;function tp(o,e,t,n,i){let r=[],s=[],a=f=>e(f),l=[],d=o.from,c=[];for(let f of o.vias){if(f.kind!=="hole"){c.push(f.kind);continue}let y=t.find(x=>x.id===f.joint),$=a(d);if(!y||!$)continue;let k=a(`joint:${y.id}:inside`),v=a(`joint:${y.id}:outside`),g=f.dir?f.dir==="out":Math.hypot($.x-k.x,$.z-k.z)<=Math.hypot($.x-v.x,$.z-v.z);l.push({a:d,b:`joint:${y.id}:${g?"inside":"outside"}`,fits:c}),c=[],d=`joint:${y.id}:${g?"outside":"inside"}`}let u=o.to;if(u.length>1){let f=a(d),y=u.map(a).filter($=>!!$);if(f&&y.length===u.length){let $=y.reduce((I,z)=>I+z.x,0)/y.length,k=y.reduce((I,z)=>I+z.z,0)/y.length,v=Math.hypot(f.x-$,f.z-k)||1,g=Math.min(1,v/2)/v,x=f.y<0||y.some(I=>I.y<0),S={id:i("joint"),kind:"tee",x:Me($+(f.x-$)*g),z:Me(k+(f.z-k)*g),y:x?ep:Me(f.y)};s.push(S),l.push({a:d,b:`joint:${S.id}:in`,fits:c}),c=[],u.forEach((I,z)=>l.push({a:`joint:${S.id}:out${z+1}`,b:I,fits:[]})),u=[]}}u.length&&l.push({a:d,b:u[0],fits:c});let h=f=>{let{kind:y,id:$,port:k}=hn(f),v=y==="joint"?s.find(g=>g.id===$):void 0;return v?Co(v,k):a(f)},m=f=>n(f)==="source",_=f=>n(f)==="sink",b=o.to.some(m)&&!m(o.from)||_(o.from)&&!o.to.some(_);for(let f of l){let y=h(f.a),$=h(f.b);if(!y||!$)continue;let k=w0(y,$,Qm(f.a,t),Qm(f.b,t)),v={id:i("pipe"),from:f.a,to:f.b,floor_id:o.floorId,points:k.map(x=>[x[0],x[2]]),heights:k.map(x=>x[1])},g=cr(Do(v,h));v.fittings=f.fits.map((x,S)=>({id:i("fit"),kind:x,at:Me(Math.min(g/2,.4+S*.25)),...x==="valve"?{open:!0}:{}})),b&&(v={...v,from:v.to,to:v.from,points:[...v.points].reverse(),heights:[...v.heights??[]].reverse(),fittings:v.fittings?.map(x=>({...x,at:Me(Math.max(0,g-x.at))}))}),r.push(v)}return{pipes:r,joints:s}}function Qm(o,e){let{kind:t,id:n,port:i}=hn(o),r=t==="joint"&&i==="outside"?e.find(s=>s.id===n):void 0;return r?.kind==="wall"?[-(r.nx??0),-(r.nz??0)]:null}function w0(o,e,t=null,n=null){let i=o.y<0||e.y<0?ep:Me(Math.max(o.y,e.y)),r=[],[s,a]=[o.x,o.z];t&&([s,a]=[Me(s+t[0]*.5),Me(a+t[1]*.5)],r.push([s,Me(o.y),a]));let[l,d]=[e.x,e.z],c=[];return n&&([l,d]=[Me(l+n[0]*.5),Me(d+n[1]*.5)],c.push([l,Me(e.y),d])),r.push([Me(s),i,Me(a)]),Math.abs(l-s)>.01&&r.push([Me(l),i,Me(a)]),Math.abs(d-a)>.01&&r.push([Me(l),i,Me(d)]),r.push(...c),r.filter((u,h)=>h===0||Math.hypot(u[0]-r[h-1][0],u[1]-r[h-1][1],u[2]-r[h-1][2])>.001)}var y0=2e3;function np(o){return Math.max(0,y0-o)}var op=120;var ip="maison3d.gpu_lost",mr="4.2.0-m36";function rp(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}function Da(o,e=rp()){try{return!!e&&e.getItem(ip)===o}catch{return!1}}function sp(o,e,t,n,i=rp()){if(n||t-e>2e4||t<e||!i)return!1;try{return i.setItem(ip,o),!0}catch{return!1}}function ap(o,e,t,n=12,i=180){let r=Math.max(i,e),s=Math.max(i*.5625,t),a={cols:1,tile:Math.min(r,s*16/9)};for(let l=1;l<=Math.max(1,o);l++){let d=Math.ceil(o/l),c=(r-n*(l-1))/l,u=(s-n*(d-1))/d*16/9,h=Math.min(c,u);(h>a.tile||l===1)&&(a={cols:l,tile:h})}if(a.tile<i){let l=Math.max(1,Math.floor((r+n)/(i+n)));return{cols:Math.min(l,Math.max(1,o)),tile:i}}return{cols:a.cols,tile:Math.floor(a.tile)}}function Ca(o,e,t){let n=[...t.openings.values()].flatMap(I=>[I.cover,I.contact,I.tilt,I.contact2??null,I.tilt2??null,I.position??null,I.tiltAngle??null,I.lock??null,I.curtain??null]),i=_h(e),r=i.filter(I=>K(I)==="camera").flatMap(I=>Ze(o,I)),s=i.map(I=>Po(o,I)),a=e.energy,l=e.presence.flatMap(I=>[I.person,I.sensor]),d=e.floors.flatMap(I=>I.rooms.flatMap(z=>ye(o,z.area_id).filter(A=>K(A)==="light"))),c=[...t.furniture.values()].flatMap(I=>[I.entity,I.power]),u=e.floors.flatMap(I=>I.furniture.flatMap(z=>[z.state_entity??null,z.state_entity2??null,z.color_entity??null,z.sign_entity??null])),h=e.floors.flatMap(I=>I.furniture.flatMap(z=>[z.door_left??null,z.door_right??null,z.soc??null,z.status??null,z.charge??null,z.export??null])),m=e.floors.flatMap(I=>I.furniture.flatMap(z=>Object.values(z.binds??{}))),_=(e.settings.roof?.windows??[]).flatMap(I=>[I.cover,I.contact,I.tilt]).filter(I=>!!I&&I!=="none"),b=[...(e.settings.roof?.solar??[]).map(I=>I.entity),...(e.settings.roof?.strings??[]).map(I=>I.entity)].filter(I=>!!I&&I!=="none"),f=e.floors.flatMap(I=>I.furniture.filter(z=>z.type==="robot_vacuum").map(z=>go(o,t.furniture.get(z.id)?.entity??null,z.room_sensor))),y=e.floors.flatMap(I=>I.furniture.flatMap(z=>(z.pictures??[]).flatMap(A=>[A.entity,...A.image.startsWith("camera:")?[A.image.slice(7)]:[]]))),$=t.heat?e.floors.flatMap(I=>I.rooms.flatMap(z=>ye(o,z.area_id).filter(A=>A.startsWith("sensor.")))):[],k=[...gm(e.floors),...j("auto_pro")?Fc(o,e.floors):[]],v=Ro(o,e).map(I=>I.entity),g=j("household")?[...e.floors.flatMap(I=>I.furniture.flatMap(ju)),e.settings.household?.notes??null].filter(I=>!!I&&I!=="none"):[],x=ut(o,t.weatherEntityId??e.settings.weather_entity),S=[...i,...r,...n,...s,...c,...u,...h,...m,...f,..._,...b,...y,a.grid,a.solar,a.battery,a.battery_soc,a.consumption,a.tariff,...l,...d,...$,...t.warnings,...k,...v,...g,x,"sun.sun"];return[...new Set(S.filter(I=>!!I))]}var lp=/^#[0-9a-f]{3,8}$/i;function x0(o){let e=(o??"").trim();return!e||/["'()\\\s]/.test(e)?null:/^(https?:\/\/|\/)/i.test(e)||/^data:image\//i.test(e)?e:null}function dp(o){if(!o||!o.kind)return null;let e=o.color&&lp.test(o.color)?o.color:"#0b1426",t=o.color2&&lp.test(o.color2)?o.color2:"#03060c";if(o.kind==="color")return e;if(o.kind==="gradient")return`linear-gradient(180deg, ${e}, ${t})`;let n=x0(o.image);if(!n)return null;let i=Math.min(.9,Math.max(0,o.dim??.45));return`linear-gradient(rgba(4, 8, 16, ${i}), rgba(4, 8, 16, ${i})), url("${n}") center / cover no-repeat`}var La;function mt(){let o=new URL("./maison3d-voice.js?v=2a9337863e00",new URL(import.meta.url)).href;return La??=import(o).catch(e=>{throw La=void 0,e}),La}function pr(){try{return/[?&#]fp3d_mic=1\b/.test(location.href)&&sessionStorage.setItem("maison3d.mic","1"),sessionStorage.getItem("maison3d.mic")==="1"}catch{return!1}}function Oa(){try{return localStorage.getItem("maison3d.voice")==="1"}catch{return!1}}function Wa(){try{return localStorage.getItem("maison3d.screen")??""}catch{return""}}function ot(){try{return localStorage.getItem("maison3d.voicePipeline")}catch{return null}}function Na(){try{return localStorage.getItem("maison3d.voiceArea")}catch{return null}}function fr(){try{sessionStorage.removeItem("maison3d.mic")}catch{}}var k0=[[/KFTRWI|KFTRPWI|KFMAWI|KFSNWI|KFTUWI/,"Fire HD 10"],[/KFONWI|KFRAWI|KFRAPWI|KFTBWI|KFDOWI/,"Fire HD 8"],[/KFQUWI|KFMUWI|KFKAWI|KFGIWI/,"Fire 7"]];function cp(o=typeof navigator>"u"?"":navigator.userAgent){if(!o)return null;let e=/Fully/i.test(o)?"Fully Kiosk":/Home ?Assistant/i.test(o)?"HA app":/Silk\//.test(o)?"Silk":/Edg\//.test(o)?"Edge":/Firefox\//.test(o)?"Firefox":/Chrome\//.test(o)?"Chrome":/Safari\//.test(o)?"Safari":null,i=[k0.find(([r])=>r.test(o))?.[1]??(/KF[A-Z]{2,5}WI|Silk\//.test(o)?"Fire tablet":null)??(/iPad/.test(o)?"iPad":/iPhone/.test(o)?"iPhone":/Android/.test(o)?/Android [\d.]+; ([^;)]+?)(?: Build|\))/.exec(o)?.[1]?.trim()??"Android":/Windows/.test(o)?"Windows":/Mac OS X/.test(o)?"Mac":/Linux/.test(o)?"Linux":null),e].filter(Boolean).join(" \xB7 ");return i?i.slice(0,80):null}var $0=.25,up=o=>Math.round(o*1e3)/1e3;function Ba(o,e,t,n,i){let r=o.rooms.find(s=>s.points.length>=3&&V([e,t],s.points));return!r||V([n,i],r.points)?[n,i]:V([n,t],r.points)?[n,t]:V([e,i],r.points)?[e,i]:[e,t]}function hp(o,e,t,n){let i=Math.hypot(n[0]-t[0],n[1]-t[1]);if(i<.01)return!1;let r=[(n[0]-t[0])/i,(n[1]-t[1])/i],s=l=>Math.abs(-(l[0]-t[0])*r[1]+(l[1]-t[1])*r[0]),a=l=>(l[0]-t[0])*r[0]+(l[1]-t[1])*r[1];return o.rooms.some(l=>l.id!==e&&l.points.some((d,c)=>{let u=l.points[(c+1)%l.points.length];return s(d)>.02||s(u)>.02?!1:Math.min(i,Math.max(a(d),a(u)))-Math.max(0,Math.min(a(d),a(u)))>.05}))}function mp(o,e,t,n=$0){let i=o.rooms.find(d=>d.points.length>=3&&V([e.x,e.z],d.points));if(!i)return null;let r=i.points,s=Le(r)>=0?1:-1,a=t/2,l=null;for(let d=0;d<r.length;d++){let c=r[d],u=r[(d+1)%r.length],h=Math.hypot(u[0]-c[0],u[1]-c[1]);if(h<.3)continue;let m=[(u[0]-c[0])/h,(u[1]-c[1])/h],_=[-m[1]*s,m[0]*s],b=(e.x-c[0])*m[0]+(e.z-c[1])*m[1];if(b<0||b>h)continue;let y=o.rooms.some(I=>I.id!==i.id&&I.points.some((z,A)=>{let F=I.points[(A+1)%I.points.length],M=Math.abs((z[0]-c[0])*_[0]+(z[1]-c[1])*_[1]),E=Math.abs((F[0]-c[0])*_[0]+(F[1]-c[1])*_[1]);return M<.02&&E<.02}))?a:0,$=(e.x-c[0])*_[0]+(e.z-c[1])*_[1]-y,k=Math.atan2(-_[0],_[1])*180/Math.PI,v=I=>Math.abs((e.rotation-I+540)%360-180),x=[{rotation:k,extent:e.d/2},{rotation:k+90,extent:e.w/2},{rotation:k-90,extent:e.w/2}].reduce((I,z)=>v(z.rotation)<v(I.rotation)?z:I);if(v(x.rotation)>50)continue;let S=$-x.extent;Math.abs(S)>n||l&&Math.abs(S)>=Math.abs(l.gap)||(l={x:up(e.x-_[0]*S),z:up(e.z-_[1]*S),rotation:(Math.round(x.rotation)%360+360)%360,gap:S})}return l?{x:l.x,z:l.z,rotation:l.rotation}:null}function S0(o){return{a:o.a,b:o.b,u:o.u,n:o.n,length:o.length,rightward:!0}}var Va={walls(o,e,t){let n=o.floors.find(r=>r.id===e),i=n?.rooms.find(r=>r.id===t);return!n||!i||i.points.length<3?[]:i.points.map((r,s)=>{let a=Um(i,s),l=hp(n,i.id,a.a,a.b),d=[...qm(a,n,i).map(c=>[c.s0,c.s1]),...jm(a,n).filter(c=>c.y0<.05).map(c=>[c.s0,c.s1])];return{roomId:i.id,edge:s,a:a.a,b:a.b,u:a.u,n:a.n,length:a.length,shared:l,thickness:l?o.settings.wall_interior:o.settings.wall_exterior,taken:d}})},onWall(o,e,t){return za(S0(o),e,t)},freeSpot(o,e,t=.1){let n=r=>r>=t&&r+e<=o.length-t&&!o.taken.some(([s,a])=>r<a+.05&&r+e>s-.05),i=o.length/2-e/2;for(let r=0;r<=o.length;r+=.05){if(n(i-r))return Math.round((i-r)*100)/100;if(n(i+r))return Math.round((i+r)*100)/100}return null},nodeAt(o,e,t){let n=o.floors.find(a=>a.id===e),i=n?.outdoor.find(a=>a.id===t);if(!n||!i)return()=>null;let r=hr(o,n,i),s=i.pool??{};return a=>{let{kind:l,id:d,port:c}=hn(a),u=l==="joint"?(s.joints??[]).find(m=>m.id===d):void 0;if(u)return Co(u,c);let h=l==="port"?(s.ports??[]).find(m=>m.id===d):void 0;return h?r(a)??{x:h.x,y:.02,z:h.z}:r(a)}},connect(o,e,t,n,i,r){let s=o.floors.find(l=>l.id===e),a=s?.outdoor.find(l=>l.id===t);return!s||!a?{pipes:[],joints:[]}:tp({...n,floorId:e},Va.nodeAt(o,e,t),a.pool?.joints??[],i,r)}};var gr=30,M0=10,T0=600,pp={alert:3,doorbell:2,trigger:1.5,motion:1,appliance:0},I0={alert:0,doorbell:2e4,trigger:3e4,motion:12e4,appliance:6e4},P0=2e4,E0=3*6e4,Ka=new Set(["unavailable","unknown",""]),z0="maison3d.director";function Ga(){try{return localStorage.getItem(z0)==="1"}catch{return!1}}function gp(o){return!!o&&!!(o.doorbell||o.motion&&o.motion!=="off"||o.appliances||o.alerts||(o.triggers??[]).some(e=>e.entity))}var A0=/(doorbell|klingel|visitor|besucher|\bding\b|deurbel|sonnette|campanello)/;function _p(o,e){return e?o.states[e]?[e]:[]:Object.keys(o.states).filter(t=>{let n=o.states[t];if(t.startsWith("event."))return n.attributes.device_class==="doorbell";if(!t.startsWith("binary_sensor."))return!1;let i=`${t} ${String(n.attributes.friendly_name??"")}`.toLowerCase().replace(/[_.-]/g," ");return A0.test(i)}).sort()}function Ua(o,e,t=Date.now()){if(!o||!e||Ka.has(e.state)||o.state===e.state)return!1;if(e.entity_id.startsWith("event.")){let n=Date.parse(e.state);return Number.isFinite(n)&&t-n<3e4}return o.state==="off"&&e.state==="on"}var fp=new Set(["on","open","opening","unlocked","unlocking","detected","home","playing","triggered"]);function bp(o,e,t=Date.now()){return!o||!e||Ka.has(e.state)||o.state===e.state?!1:e.entity_id.startsWith("event.")?Ua(o,e,t):Ka.has(o.state)?!1:fp.has(e.state)&&!fp.has(o.state)}function vp(o,e,t,n){if(n)return n;let i=o.entities??{},r=i[e]?.device_id,s=t.filter(c=>c.startsWith("camera.")),a=r?s.find(c=>i[c]?.device_id===r):void 0;if(a)return a;let l=c=>Re(o,c),d=l(e);return d&&s.find(c=>l(c)===d)||null}var Lo=class{seen=new Map;runs=new Map;shown=new Map;touchedAt=-1/0;current=null;edge(e,t,n){let i=this.seen.has(e),r=this.seen.get(e);return this.seen.set(e,t),i&&r!==t&&n(r,t)}stopped(e,t,n){let i=this.runs.get(e);return t?(i?.run||this.runs.set(e,{run:!0,since:n,ran:!0}),!1):!i||i.run?(this.runs.set(e,{run:!1,since:n,ran:!!i?.run}),!1):i.ran&&n-i.since>=E0?(i.ran=!1,!0):!1}resting(){for(let e of this.runs.values())if(!e.run&&e.ran)return!0;return!1}touch(e){this.touchedAt=e,this.current&&(this.current.touched=!0)}offer(e,t,n=gr){let i=this.shown.get(e.key);if(i!==void 0&&t-i<I0[e.kind]||!(e.kind==="alert"||e.kind==="doorbell")&&t-this.touchedAt<P0)return!1;let s=this.current;if(s&&t<s.until&&pp[s.shot.kind]>pp[e.kind])return!1;let a=Math.min(T0,Math.max(M0,n))*(e.kind==="doorbell"?2:1)*1e3;return this.current={shot:e,since:t,until:t+a,touched:!1},this.shown.set(e.key,t),!0}due(e){let t=this.current;return!t||e<t.until?null:(this.current=null,{shot:t.shot,back:!t.touched})}clear(){this.current=null}};var Se=Math.PI/180,_r=-.833;function R0(o,e,t){let n=(o/864e5+24405875e-1-2451545)/36525,i=((280.46646+n*(36000.76983+n*3032e-7))%360+360)%360,r=357.52911+n*(35999.05029-1537e-7*n),s=.016708634-n*(42037e-9+1267e-10*n),a=Math.sin(r*Se)*(1.914602-n*(.004817+14e-6*n))+Math.sin(2*r*Se)*(.019993-101e-6*n)+Math.sin(3*r*Se)*289e-6,l=125.04-1934.136*n,d=i+a-.00569-.00478*Math.sin(l*Se),u=23+(26+(21.448-n*(46.815+n*(59e-5-n*.001813)))/60)/60+.00256*Math.cos(l*Se),h=Math.asin(Math.sin(u*Se)*Math.sin(d*Se)),m=Math.tan(u/2*Se)**2,_=4*(m*Math.sin(2*i*Se)-2*s*Math.sin(r*Se)+4*s*m*Math.sin(r*Se)*Math.cos(2*i*Se)-.5*m*m*Math.sin(4*i*Se)-1.25*s*s*Math.sin(2*r*Se))/Se,b=new Date(o),$=(((b.getUTCHours()*60+b.getUTCMinutes()+b.getUTCSeconds()/60+_+4*t)%1440+1440)%1440/4-180)*Se,k=e*Se,v=Math.sin(k)*Math.sin(h)+Math.cos(k)*Math.cos(h)*Math.cos($),g=90-Math.acos(Math.min(1,Math.max(-1,v)))/Se;return{azimuth:(Math.atan2(Math.sin($),Math.cos($)*Math.sin(k)-Math.tan(h)*Math.cos(k))/Se+180+360)%360,elevation:g}}function wp(o,e,t){let n=new Date(o);n.setHours(0,0,0,0);let i=n.getTime(),r=10*6e4,s=u=>({...R0(u,e,t),t:u}),a=[],l=null,d=null,c=s(i);for(let u=i+r;u<=i+24*36e5;u+=r){let h=s(u),m=h.elevation>_r,_=c.elevation>_r;if(m!==_){let b=c.t,f=h.t;for(let $=0;$<12;$++){let k=(b+f)/2;s(k).elevation>_r===_?b=k:f=k}let y=s(Math.round((b+f)/2));m?(l??=y,a.push(y)):(d=y,a.push(y))}m&&a.push(h),c=h}return!l&&a.length&&s(i).elevation>_r&&a.unshift(s(i)),{points:a,rise:l,set:d}}var ja=Math.PI/180;function yp(o,e,t,n){let i=o*ja,r=(e-n)*ja,s=t*ja;return Math.sin(s)*Math.sin(i)+Math.cos(s)*Math.cos(i)*Math.cos(r)<0?null:[Math.cos(i)*Math.sin(r),Math.cos(s)*Math.sin(i)-Math.sin(s)*Math.cos(i)*Math.cos(r)]}var xp=o=>o<0?0:o>1?1:o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2,F0={turn:1500,dive:1300,fade:600},qa=class extends ie{static properties={lat:{type:Number},lon:{type:Number}};raf=0;t0=0;dove=!1;ended=!1;constructor(){super(),this.lat=50,this.lon=10}firstUpdated(){this.t0=performance.now();let e=()=>{this.ended||(this.draw(performance.now()-this.t0),this.raf=requestAnimationFrame(e))};this.raf=requestAnimationFrame(e)}disconnectedCallback(){super.disconnectedCallback(),cancelAnimationFrame(this.raf)}skip=()=>this.finish(!0);finish(e){this.ended||(this.ended=!0,cancelAnimationFrame(this.raf),this.dove||this.dispatchEvent(new CustomEvent("flyin-dive",{detail:{fast:!0}})),this.dispatchEvent(new CustomEvent("flyin-done",{detail:{skipped:e}})))}draw(e){let t=this.renderRoot.querySelector("canvas"),n=t?.getContext("2d");if(!t||!n)return;let i=1,r=Math.round(t.clientWidth*i),s=Math.round(t.clientHeight*i);(t.width!==r||t.height!==s)&&(t.width=r,t.height=s);let{turn:a,dive:l,fade:d}=F0;if(e>a+l*.55&&!this.dove&&(this.dove=!0,this.dispatchEvent(new CustomEvent("flyin-dive",{detail:{fast:!1}}))),e>a+l+d)return this.finish(!1);n.clearRect(0,0,r,s);let c=e<a+l?0:(e-a-l)/d;n.globalAlpha=1-c,n.fillStyle="#02040a",n.fillRect(0,0,r,s);let u=xp(e/a),h=this.lon-100*(1-u),m=this.lat*u,_=e<a?0:xp((e-a)/l),f=Math.min(r,s)*.32*Math.pow(14,_),y=yp(this.lat,this.lon,m,h),$=r/2-(y?y[0]*f*_:0),k=s/2+(y?y[1]*f*_:0);if(f<Math.max(r,s)){let g=n.createRadialGradient($,k,f*.95,$,k,f*1.25);g.addColorStop(0,"rgba(62,232,255,0.35)"),g.addColorStop(1,"rgba(62,232,255,0)"),n.fillStyle=g;let x=f*1.25,S=Math.max(0,$-x),I=Math.max(0,k-x);n.fillRect(S,I,Math.min(r,$+x)-S,Math.min(s,k+x)-I)}n.fillStyle="#06101f",n.beginPath(),n.arc($,k,f,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(62,232,255,${.5*(1-_*.7)})`,n.lineWidth=Math.max(1,i);let v=g=>{let x=!1;n.beginPath();for(let[S,I]of g){let z=yp(S,I,m,h);if(!z){x=!1;continue}let A=$+z[0]*f,F=k-z[1]*f;x?n.lineTo(A,F):n.moveTo(A,F),x=!0}n.stroke()};if(_<.8){for(let g=-75;g<=75;g+=15)v(Array.from({length:73},(x,S)=>[g,S*5-180]));for(let g=-180;g<180;g+=15)v(Array.from({length:37},(x,S)=>[S*5-90,g]))}if(y){let g=$+y[0]*f,x=k-y[1]*f,S=.5+.5*Math.sin(e/140),I=n.createLinearGradient(g,x,g,x-s*.35);I.addColorStop(0,`rgba(255,95,210,${.8*u})`),I.addColorStop(1,"rgba(255,95,210,0)"),n.fillStyle=I,n.fillRect(g-2*i,x-s*.35,4*i,s*.35),n.fillStyle=`rgba(255,95,210,${.9*u})`,n.beginPath(),n.arc(g,x,(4+3*S)*i,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(255,95,210,${.6*u*(1-S)})`,n.beginPath(),n.arc(g,x,(8+16*S)*i,0,Math.PI*2),n.stroke()}n.globalAlpha=1}render(){return p`<canvas @pointerdown=${this.skip} aria-hidden="true"></canvas>`}static styles=se`
    :host {
      position: absolute;
      inset: 0;
      z-index: 30;
      cursor: pointer;
    }
    canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
  `};customElements.get("m3d-flyin")||customElements.define("m3d-flyin",qa);function kp(o,e){return String(e&&o.states[e]?.attributes.unit_of_measurement||"m\xB3")}function L0(o,e){return p`<svg
    class="m3d-holo-spark"
    viewBox="0 0 120 22"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    ${Te`<polyline points=${Lm(o,120,22)} style=${`stroke:${e}`} />`}
  </svg>`}function O0(o,e,t){return(t==="m\xB3"||t==="m3")&&e<10?`${ne(o,e*1e3,0)} l`:`${ne(o,e,e<10?2:0)} ${t}`}var W0=12e4,N0=600*1e3,$p={person:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6m-3 7h6a2 2 0 0 1 2 2v6h-2v6H9v-6H7v-6a2 2 0 0 1 2-2"/></svg>',car:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5a2 2 0 0 1 2-2m1.1 0h11.8l-1-3H7.1zM6.5 13a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m11 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"/></svg>',pet:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8.3 3.5a2 1.6 0 1 1 0 3.2 2 1.6 0 0 1 0-3.2m7.4 0a2 1.6 0 1 1 0 3.2 2 1.6 0 0 1 0-3.2M4.5 8a1.8 1.5 0 1 1 0 3 1.8 1.5 0 0 1 0-3m15 0a1.8 1.5 0 1 1 0 3 1.8 1.5 0 0 1 0-3M12 10c2.5 0 4.6 1.9 5.3 4.3.6 2 .2 3.7-1.3 4.5-1.4.8-2.6-.2-4-.2s-2.6 1-4 .2c-1.5-.8-1.9-2.5-1.3-4.5C7.4 11.9 9.5 10 12 10"/></svg>',motion:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6z"/></svg>'},B0='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',V0='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/><path d="M3 3l18 18"/></svg>';function Oo(o,e,t){return o.rooms.find(n=>n.points.length>=3&&V([e,t],n.points))?.id??null}function K0(o,e){let t=e.action==="more_info"?e.target:e.data?.entity_id;return typeof t=="string"&&He(o.states[t])}function G0(o){try{return localStorage.getItem(o)==="1"}catch{return!1}}function U0(o,e){try{localStorage.setItem(o,e?"1":"0")}catch{}}function Sp(o,e){let t=s=>s&&s!=="none"?s:null,n=Ne(o,{cover:t(e.cover),contact:t(e.contact),tilt:t(e.tilt)},"window"),i=t(e.window)?o.states[t(e.window)]:void 0,r=n.open;if(i&&!Y(i)){let s=i.attributes.current_position;r=typeof s=="number"?Math.min(1,Math.max(0,s/100)):i.state==="open"||i.state==="opening"?1:0}return{open:r,tilt:n.tilt,cover:n.cover??0}}function j0(o){let{card_templates:e,...t}=o;return JSON.stringify(t)}var Mp=new Set,q0=0,Tp=new Set;async function Z0(){let o=window.AudioContext??window.webkitAudioContext;if(!o)return;let e=new o;try{if(await Promise.race([e.resume(),new Promise(n=>setTimeout(n,300))]),e.state!=="running")return;let t=e.currentTime;for(let[n,i]of[[784,0],[523,.45]]){let r=e.createOscillator(),s=e.createGain();r.frequency.value=n,s.gain.setValueAtTime(1e-4,t+i),s.gain.exponentialRampToValueAtTime(.3,t+i+.02),s.gain.exponentialRampToValueAtTime(1e-4,t+i+.9),r.connect(s).connect(e.destination),r.start(t+i),r.stop(t+i+.95)}await new Promise(n=>setTimeout(n,1300))}finally{e.close().catch(()=>{})}}var Ip=!1;function Pp(){return j("screens")?dc(Dm(),o=>{Ip||(Ip=!0,console.warn("NeonPlan 3D: the screens module failed, the built-in screens take over",o))}):null}function Y0(o){let e=o?.settings.label_scale;return typeof e=="number"&&Number.isFinite(e)?Math.min(2,Math.max(.5,e)):1}var Za=18,Qa=class extends ie{static properties={hass:{attribute:!1},building:{attribute:!1},planId:{attribute:!1},rooms:{attribute:!1,hasChanged:(e,t)=>(e??[]).join(",")!==(t??[]).join(",")},noSave:{attribute:!1},floorId:{attribute:!1},roomId:{attribute:!1},wallMode:{attribute:!1},explode:{type:Boolean},keepRoof:{attribute:!1},surroundings:{attribute:!1},plain:{attribute:!1},markerMode:{attribute:!1},pinSize:{attribute:!1},markerNames:{attribute:!1},heatMode:{attribute:!1},theme:{attribute:!1},themeEvening:{attribute:!1},themeNight:{attribute:!1},styleEntity:{attribute:!1},zoomStyle:{attribute:!1},zoomLate:{attribute:!1},zoomScope:{attribute:!1},_styleOverride:{state:!0},clock:{attribute:!1},prayers:{attribute:!1},prayerEntities:{attribute:!1},m3dWeather:{attribute:!1},m3dWeatherEntity:{attribute:!1},m3dCameras:{attribute:!1},_m3dLook:{state:!0},_m3dCamMenu:{state:!0},_m3dFlash:{state:!0},m3dDirector:{attribute:!1},m3dTour:{attribute:!1},m3dCar:{attribute:!1},m3dMapStart:{attribute:!1},_m3dMap:{state:!0},_m3dCarList:{state:!0},_m3dTrail:{state:!0},_m3dFlat:{state:!0},_m3dWall:{state:!0},_clockTick:{state:!0},accent:{attribute:!1},packs:{attribute:!1},showEnergy:{attribute:!1},flows:{attribute:!1},holograms:{attribute:!1},furnish:{type:Boolean},surfaceGrab:{attribute:!1},furnishTypes:{attribute:!1},trail:{type:Boolean},cameraWall:{attribute:!1},weather:{type:Boolean},sunFx:{attribute:!1},weatherEntityId:{attribute:!1},_flash:{state:!0},_proHint:{state:!0},trialDays:{attribute:!1},selectedFurniture:{attribute:!1},selectedSet:{attribute:!1},selectedDevice:{attribute:!1},_sky:{state:!0},quality:{attribute:!1},showStats:{type:Boolean},_stats:{state:!0},_error:{state:!0},_energy:{state:!0},_holos:{state:!0},_menuFresh:{state:!0},_rows:{state:!0},_meters:{state:!0},_holoOpen:{state:!0},_wallboxW:{state:!0},_plants:{state:!0},_holoOn:{state:!0},_flows:{state:!0},_holoShow:{state:!0},_swipe:{state:!0},_menu:{state:!0},_through:{state:!0},_camPop:{state:!0},_blend:{state:!0},_wallBig:{state:!0},_find:{state:!0},_walk:{state:!0},walkable:{attribute:!1},pivotMark:{attribute:!1},petsOn:{attribute:!1},ghostOn:{attribute:!1},_central:{state:!0},_sheet:{state:!0},_popup:{state:!0},popupValues:{state:!0},_settingsOpen:{state:!0},_note:{state:!0},_tourStop:{state:!0},_thumbsCompact:{state:!0},_armed:{state:!0},central:{attribute:!1},buttons:{attribute:!1},deviceActions:{attribute:!1},_thumbs:{state:!0},_cardsQuiet:{state:!0},floorThumbs:{attribute:!1},clean:{attribute:!1},cleanButton:{attribute:!1},roomLabels:{attribute:!1},floorStack:{attribute:!1},panelOpen:{attribute:!1},controlsRight:{attribute:!1},keepView:{attribute:!1},angleLock:{attribute:!1},alerts:{attribute:!1},alertJump:{attribute:!1},director:{attribute:!1},hideRoof:{attribute:!1},voice:{attribute:!1},screen:{attribute:!1},template:{attribute:!1},viewKind:{attribute:!1},voiceArea:{attribute:!1},_voice:{state:!0},_announce:{state:!0},scenes:{attribute:!1},dimmed:{attribute:!1},autoOrbit:{attribute:!1},startView:{attribute:!1},_low:{state:!0},_flyIn:{state:!0},_spotHint:{state:!0},_micProbe:{state:!0},_narrowStage:{state:!0},_alerts:{state:!0},_household:{state:!0},_hhFolded:{state:!0},_binInfo:{state:!0},_gangMenu:{state:!0},householdCard:{attribute:!1},_sceneFired:{state:!0},replay:{attribute:!1},_info:{state:!0}};infoTimer;seenSeek=0;seenT=0;replayTicked=!1;seenFocus=0;unlistenReplay=null;unwatchDiag=null;detecting=!1;syncMs=0;morph=0;m3dMapStarted=!1;m3dIdleTimer;m3dTourTimer;m3dTouring=!1;m3dTrailPts=[];m3dTrailTimer;m3dWallTimer;m3dWallTick=0;m3dSeen=new Map;m3dDirectorTimer;m3dDirected=!1;m3dWxSig="";m3dFlashTimer;clockTimer;flashTimer;cloud=0;sunPathKey="";sunPathCache=null;confirmSet=new Set;trailRows={};trailTimer;menuFreshTimer;holoTimer;holoFolded=new Set;mediaFolded=new Set;moduleFull=new Set(ev());cardPing=null;cardPingTimer;mediaGrace=new Map;mediaGraceTimer;mediaVolume=new Map;mediaIntent=new Map;scene=[];volumeSent=0;holoIds="";holoFetched=0;holoRefetch=null;shownStartView;popSeen=new Set;throughWall=!1;live=null;resizeObs=null;unsubAsk=null;voiceTimer;announceTimer;binInfoTimer;alertSrc=null;alertTimer;seenAlerts=new Set;roomFlash=null;findIndex=null;lastConsumers=[];tourToken=0;tourTimer;tintSig="";thumbTimer;thumbSig="";thumbsAt=0;popupTimer;noteTimer;lastPersons=[];armTimer;walker=null;pets=null;petsFor=null;petsLoading=!1;ghost=null;ghostLoading=!1;walkKeys=null;walkRoomPts=null;swipeSent=0;swipeFar=0;swipeTimer;viewer=null;starting=!1;shownStates=new Map;shownPacks=-1;planSource=`view${++q0}`;openingLinks=null;linkedRegistry;furnitureLinks=new Map;pickups=new Map;dayEvents=[];pickupKey="";householdTimer;binHolos=[];finished=new Si;appliances=new Map;directing=new Lo;directorTimer;restTimer;directorSrc=null;directorBack=null;fridgeTimer;sensorTimer;winterTimer;moduleTimer;lastSync=0;heatValues=new Map;watched=[];pictureUrls=new Map;cameraTick=0;cameraTimer;cameraScreens=0;throughFloor=null;constructor(){super(),this.building=null,this.planId=null,this.rooms=null,this.noSave=!1,this.replay=null,this._info=null,this.floorId=null,this.roomId=null,this.wallMode="auto",this.explode=!0,this.keepRoof=!1,this.surroundings=!0,this.plain=!1,this.markerMode="important",this.pinSize="normal",this.heatMode="none",this.theme="neon",this.clock=null,this.prayers=null,this.prayerEntities=null,this.m3dWeather=null,this.m3dWeatherEntity=null,this.m3dCameras=null,this._m3dLook=null,this._m3dCamMenu=!1,this._m3dFlash=!1,this.m3dDirector=null,this.m3dTour=null,this.m3dCar=!1,this.m3dMapStart=!1,this._m3dMap=!1,this._m3dCarList=!1,this._m3dTrail=!1,this._m3dFlat=!1,this._m3dWall=!1,this._clockTick=0,this.accent=null,this.furnish=!1,this.trail=!1,this.weather=!0,this.sunFx=!0,this.weatherEntityId=null,this._flash=!1,this._proHint=null,this.showEnergy=!0,this.flows=null,this.selectedFurniture=null,this.selectedSet=[],this.selectedDevice=null,this._sky=0,this.quality="auto",this.showStats=!1,this._stats=null,this._error=null,this._energy=null,this._holos=[],this._menuFresh=!1,this._rows=null,this._holoOpen=!0,this._wallboxW=null,this._plants=[],this._holoOn=!1,this._swipe=null,this._menu=null,this._through=null,this._wallBig=null,this._blend=.6,this._find=null,this._central=!1,this._sheet=null,this._settingsOpen=!1,this._note=null,this._tourStop=null,this._popup=null,this.popupValues={};try{this._thumbsCompact=localStorage.getItem("maison3d.thumbs_compact")==="1"}catch{this._thumbsCompact=!1}this._armed=null,this.central=!0,this.walkable=!0,this.pivotMark=!1,this.petsOn=!0,this.ghostOn=!0,this._walk=!1,this.buttons=null,this.deviceActions=null,this._thumbs=[],this._cardsQuiet=!1,this.floorThumbs=!0,this.clean=!1,this.cleanButton=!1,this.roomLabels=!0,this.floorStack="dim",this._low=!1,this.panelOpen=!1,this.controlsRight=!1,this.keepView=!1,this.angleLock=!1,this._narrowStage=!1,this.alerts=!0,this.alertJump=!1,this.director=!1,this.hideRoof=!1,this.voice=!1,this.screen=null,this.template=null,this.viewKind="panel",this.voiceArea=null,this._voice=null,this._micProbe=pr(),this._alerts=[],this._household=[],this._hhFolded=G0("maison3d.hhFolded"),this._binInfo=null,this._gangMenu=null,this.householdCard=!0,this.scenes=!0,this._sceneFired=null,this.dimmed=!1,this.autoOrbit=!1,this.startView=null,this.cameraWall=!1,this.holograms=null,this._flyIn=null,this._spotHint=null;try{this._flows=localStorage.getItem("maison3d.flows")==="1",this._holoShow=localStorage.getItem("maison3d.holos")!=="0"}catch{this._flows=!1,this._holoShow=!0}}connectedCallback(){super.connectedCallback();for(let e of["pointerdown","wheel","keydown"])this.addEventListener(e,this.m3dWake,{passive:!0});this.listenReplay(),this.unwatchDiag=bd(e=>this.viewer?.setStats(this.showStats||e)),this.hasUpdated&&(this.observeStage(),this.viewer||this.start(),this.watchTrail()),document.addEventListener("visibilitychange",this.onVisible);try{let e=JSON.parse(localStorage.getItem(Ya)??"null");this._styleOverride=e&&(e.until===null||e.until>Date.now())&&Dt(e.style)?e:null}catch{this._styleOverride=null}this.watchAsk()}watchAsk(){let e=this.hass;this.unsubAsk||!e?.connection||!this.isConnected||(this.unsubAsk=Nr(e,t=>{this.onAsk(t)},t=>{this.onAnnounce(t)},t=>this.onReload(t),t=>this.onStyle(t),this.viewInfo()).catch(()=>Nr(e,t=>{this.onAsk(t)},t=>{this.onAnnounce(t)},t=>this.onReload(t),void 0,this.viewInfo())).catch(()=>(this.unsubAsk=null,async()=>{})))}viewInfo(){return{kind:this.viewKind,screen:this.screen,template:this.template,device:cp(),version:St,...this.planId&&this.planId!==fe?{plan:this.planId}:{}}}unwatchAsk(){let e=this.unsubAsk;this.unsubAsk=null,e?.then(t=>t()).catch(()=>{})}keepTouch=e=>{e.stopPropagation()};onVisible=()=>{document.hidden||this.holoRefetch?.()};disconnectedCallback(){super.disconnectedCallback();for(let e of["pointerdown","wheel","keydown"])this.removeEventListener(e,this.m3dWake);clearTimeout(this.m3dIdleTimer),clearTimeout(this.m3dTourTimer),this.watchWinter(!1),document.removeEventListener("visibilitychange",this.onVisible),this.stopWalk(),this.pets?.dispose(),this.pets=null,this.petsFor=null,this.ghost?.dispose(),this.ghost=null,this.unlistenReplay?.(),this.unlistenReplay=null,this.unwatchDiag?.(),this.unwatchDiag=null,this.unwatchAsk(),clearInterval(this.clockTimer),this.clockTimer=void 0,this.resizeObs?.disconnect(),this.resizeObs=null,clearInterval(this.alertTimer),this.alertTimer=void 0,clearInterval(this.cameraTimer),this.cameraTimer=void 0,this.live=null,clearInterval(this.trailTimer),this.trailTimer=void 0,clearInterval(this.holoTimer),this.holoTimer=void 0,clearInterval(this.householdTimer),this.householdTimer=void 0,clearTimeout(this.fridgeTimer),clearTimeout(this.sensorTimer),this.sensorTimer=void 0,clearTimeout(this.directorTimer),clearTimeout(this.restTimer),clearTimeout(this.voiceTimer),this.directing.clear(),this.pickupKey="",this.holoIds="",this.tintSig="",clearTimeout(this.flashTimer),this.flashTimer=void 0,clearTimeout(this.infoTimer),this.viewer?.dispose(),this.viewer=null}firstUpdated(){this.observeStage(),this._micProbe&&mt().catch(()=>this._micProbe=!1);let e=()=>this.directing.touch(Date.now());this.addEventListener("pointerdown",e,{passive:!0}),this.addEventListener("wheel",e,{passive:!0}),this.renderRoot.addEventListener("wheel",t=>{let n=t;if(!n.target?.closest?.(".m3d-holo"))return;let i=this.renderRoot.querySelector("canvas");i&&(n.preventDefault(),i.dispatchEvent(new WheelEvent("wheel",n)))},{passive:!1}),this.start()}observeStage(){let e=this.renderRoot.querySelector(".m3d-stage");!e||this.resizeObs||typeof ResizeObserver!="function"||(this.resizeObs=new ResizeObserver(t=>{let n=(t[0]?.contentRect.width??1e3)<700;n!==this._narrowStage&&(this._narrowStage=n,this.scheduleThumbs())}),this.resizeObs.observe(e))}async start(){if(!(this.starting||this.viewer)){this.starting=!0;try{let e=await Ho();if(!this.isConnected)return;let t=this.renderRoot.querySelector(".m3d-stage");t.addEventListener("pointerdown",i=>{this._central&&!i.target?.closest?.(".m3d-central, .m3d-central-btn")&&(this._central=!1),this._info&&(this._info=null)});let n=Date.now();this.viewer=e.createViewer(t,{quality:this.quality,explode:this.explode,safeFx:Da(mr),onContextLost:()=>sp(mr,n,Date.now(),document.hidden),onRoomTap:(i,r)=>this.fire("room-tap",{floorId:i,roomId:r}),onFloorTap:i=>this.fire("floor-tap",{floorId:i}),floorInfo:i=>i.rooms.length===1?P(this.hass,"floor_rooms_one"):P(this.hass,"floor_rooms",{n:i.rooms.length}),onBack:()=>this.fire("back",{}),onDeviceTap:(i,r,s)=>this.onDeviceTap(i,r,s),onRoofWindowTap:(i,r,s)=>this.m3dRoofWindowTap(i,r,s),onDeviceHold:(i,r,s)=>this.onDeviceHold(i,r,s),onRoomDoubleTap:(i,r)=>this.onRoomDoubleTap(i,r),onDeviceSwipe:(i,r,s,a,l)=>this.onDeviceSwipe(i,r,s,a,l),onMorph:i=>{this.morph=i;let r=this.renderRoot.querySelector(".m3d-zoom-bg");r&&(r.style.opacity=String(i))},onFurnitureSelect:i=>this.fire("furniture-select",{id:i}),onFurnitureMove:(i,r,s)=>this.fire("furniture-move",{id:i,x:r,z:s}),onDeviceSelect:i=>this.fire("device-select",{id:i}),onDeviceMove:(i,r,s)=>this.fire("device-move",{id:i,x:r,z:s}),onStats:i=>{this.showStats&&(this._stats=i),wd(i)}}),this.viewer.setWallMode(this.wallMode),this.viewer.setKeepView(this.keepView),this.viewer.setAngleLock(this.angleLock),this.viewer.setStyle(this.effectiveStyle()),this.viewer.setZoomStyle(this.zoomDef()),this.viewer.setZoomLate((this.zoomLate??50)/100),this.viewer.setZoomScope(this.zoomScope==="room"?"room":"all"),this.viewer.setAccent(this.accent??null),this.viewer.setFurnishMode(this.furnish),this.viewer.setSurfaceGrab(this.surfaceGrab??null),this.viewer.setFurnishTypes(this.furnishTypes??null),this.viewer.setAnchorCallback((i,r,s,a,l,d)=>this.placeHolo(i,r,s,a,l,d)),this.viewer.setFloorStack(this.floorStack),this.viewer.setStats(this.showStats||Gr()),jt("3d"),this.viewer.setAutoOrbit(this.autoOrbit?.06:0),this.viewer.setKeepRoof(this.keepRoof),this.viewer.setHideRoof(this.roofHidden),this._low=this.viewer.low,this.viewer.setPacks([...xt()]),this.hass&&xa(this.hass,xt()).then(()=>this.syncDevices(!0)),this.shownPacks=yn(),this.building&&(this.shownStartView=JSON.stringify(this.startViewOf()),this.viewer.setStartView(this.startViewOf()),this.viewer.setBuilding(this.shownBuilding()),this.maybeFlyIn()),this.scheduleThumbs(),this.syncDevices(!0),this.syncPets(),this.syncGhost(),this.viewer.setFloor(this.floorId,!1),this.roomId&&this.viewer.selectRoom(this.roomId)}catch(e){this._error=/WebGL context/i.test(String(e))?P(this.hass,"error_webgl"):String(e)}finally{this.starting=!1}}}willUpdate(e){e.has("building")&&(Wd(this.building??null),gh(this.building),Xo(this.planSource,this.building?.settings.items)),e.has("hass")&&this.hass&&Fu(Hu(this.hass))}updated(e){if(e.has("hass")&&this.live?.el&&(this.live.el.hass=this.hass),(e.has("hass")||e.has("m3dWeather")||e.has("m3dWeatherEntity")||e.has("building"))&&this.m3dSyncWeather(),e.has("hass")&&this.m3dCameras&&this.m3dDirect(),this.viewer&&this.hass&&this.building){let l=new Map;for(let c of this.building.floors)for(let u of c.furniture){let h=u.m3d_part?.entity;if(!h)continue;let m=this.hass.states[h]?.state;l.set(u.id,m==="on"||m==="open"||m==="opening")}this.viewer.m3dSetOpenParts(l);let d=new Map;for(let c of this.building.floors)for(let u of c.furniture){if(u.type!=="model3d")continue;let h=u.power&&u.power!=="none"?ue(this.hass.states[u.power]):null,m=u.entity&&u.entity!=="none"?this.hass.states[u.entity]:void 0;if(h===null&&!m)continue;let _=typeof u.run_w=="number"&&u.run_w>0?u.run_w:10,b=ui(u.entity,h);d.set(u.id,(h??0)>_||!b&&!!m&&["on","running","heating","cooking","washing","drying","busy","active"].includes(m.state))}this.viewer.m3dSetRunning(d),this.m3dRunningNow=d}if(e.has("m3dTour")&&this.m3dWake(),this.m3dMapStart&&!this.m3dMapStarted&&(this.m3dMapStarted=!0,this._m3dMap=!0),this.m3dCar&&this.viewer&&!this._m3dFlat&&!this.m3dCarStarted&&(this.m3dCarStarted=!0,setTimeout(()=>this.m3dToggleFlat(),800)),e.has("m3dCameras")&&e.get("m3dCameras")!==void 0&&this.syncDevices(!0),e.has("_menu")&&this._menu&&!e.get("_menu")&&(this._menuFresh=!0,clearTimeout(this.menuFreshTimer),this.menuFreshTimer=setTimeout(()=>this._menuFresh=!1,400)),e.has("_holos")){let l=this._holos.map(d=>d.kind).join(",");if(l!==this.holoShape){this.holoShape=l;for(let d of this.renderRoot.querySelectorAll(".m3d-holo"))d.hidden=!0;for(let d of this.renderRoot.querySelectorAll(".m3d-holo-link"))d.toggleAttribute("hidden",!0);this.viewer?.invalidate()}}(e.has("screen")||e.has("template")||e.has("viewKind")||e.has("planId"))&&this.unsubAsk&&this.hasUpdated?(this.unwatchAsk(),this.watchAsk()):e.has("hass")&&this.watchAsk(),this._central&&(e.has("roomId")&&e.get("roomId")!==void 0||e.has("floorId")&&e.get("floorId")!==void 0)&&(this._central=!1);let t=this.viewer;if(!t)return;this._through&&(e.has("roomId")||e.has("floorId"))&&(this.floorId===this.throughFloor?this.throughFloor=null:this._through=null),e.has("_through")&&!this._through&&e.get("_through")&&t.endLook(),this.shownPacks!==yn()&&(this.shownPacks=yn(),t.setPacks([...xt()]),this.hass&&xa(this.hass,xt()).then(()=>this.syncDevices(!0)),this.hass&&this.building&&t.setParked(ya(this.hass,this.building)),this.syncDevices(!0));let n=e.has("building")&&this.building?j0(this.building):this.drawnPlan,i=e.has("building")&&n===this.drawnPlan;if(this.drawnPlan=n,e.has("building")&&this.building&&!i){let l=JSON.stringify(this.startViewOf()),d=this.shownStartView!==void 0&&this.shownStartView!==l;this.shownStartView=l,t.setStartView(this.startViewOf()),t.setBuilding(this.shownBuilding()),d&&this.atStart()&&t.resetView(),this.maybeFlyIn()}else(e.has("plain")&&e.get("plain")!==void 0||e.has("rooms")&&e.get("rooms")!==void 0||e.has("surroundings")&&e.get("surroundings")!==void 0)&&this.building?(t.setBuilding(this.shownBuilding()),e.has("rooms")&&(this.syncDevices(!0),t.resetView())):e.has("hass")&&this.building&&wa(this.hass,this.building)!==this.shownSig&&(t.setBuilding(this.shownBuilding()),this.syncDevices(!0));(e.has("building")||e.has("packs")||e.has("petsOn"))&&this.syncPets(),(e.has("building")||e.has("packs")||e.has("ghostOn"))&&this.syncGhost(),e.has("startView")&&e.get("startView")!==void 0&&(t.setStartView(this.startViewOf()),this.atStart()&&t.resetView()),(e.has("building")||e.has("theme")||e.has("floorThumbs")||e.has("packs"))&&this.scheduleThumbs();let r=["building","markerMode","heatMode","flows","alerts","dimmed"].some(l=>e.has(l))||this.markerMode==="room"&&e.has("roomId"),s=this.replayTicked&&!!this.replay;this.replayTicked=!1,(r||e.has("hass")||s)&&this.syncDevices(r,s&&(this.trail||this.detecting)),(e.has("hass")||e.has("director"))&&this.direct(),e.has("autoOrbit")&&t.setAutoOrbit(this.autoOrbit?.06:0),(e.has("_thumbs")||e.has("_narrowStage"))&&t.setLabelInset(this._thumbs.length?this.narrowThumbs?136:184:0),(e.has("clean")||e.has("_narrowStage"))&&this.scheduleThumbs(),e.has("floorId")&&t.setFloor(this.floorId),e.has("roomId")&&(this.roomId||e.get("roomId"))&&t.selectRoom(this.roomId),e.has("wallMode")&&t.setWallMode(this.wallMode),e.has("keepView")&&t.setKeepView(this.keepView),e.has("angleLock")&&t.setAngleLock(this.angleLock),e.has("explode")&&t.setExplode(this.explode),e.has("keepRoof")&&t.setKeepRoof(this.keepRoof),(e.has("hideRoof")||e.has("rooms"))&&t.setHideRoof(this.roofHidden),e.has("floorStack")&&t.setFloorStack(this.floorStack),["theme","themeEvening","themeNight"].some(l=>e.has(l)&&e.get(l)!==void 0)&&this._styleOverride&&this.setStyleOverride("reset",null),(e.has("theme")||e.has("themeEvening")||e.has("themeNight")||e.has("styleEntity")||e.has("_styleOverride")||e.has("building"))&&t.setStyle(this.effectiveStyle()),(e.has("zoomStyle")||e.has("building"))&&t.setZoomStyle(this.zoomDef()),e.has("zoomLate")&&t.setZoomLate((this.zoomLate??50)/100),e.has("zoomScope")&&t.setZoomScope(this.zoomScope==="room"?"room":"all"),e.has("accent")&&t.setAccent(this.accent??null),e.has("surfaceGrab")&&t.setSurfaceGrab(this.surfaceGrab??null),e.has("furnishTypes")&&t.setFurnishTypes(this.furnishTypes??null),e.has("furnish")&&(t.setFurnishMode(this.furnish),this.syncDevices(!0)),e.has("selectedFurniture")&&t.selectFurniture(this.selectedFurniture),e.has("selectedSet")&&t.selectFurnitureSet(this.selectedSet??[]),e.has("selectedDevice")&&t.setSelectedDevice(this.selectedDevice),(e.has("trail")||e.has("replay"))&&this.watchTrail(),e.has("replay")&&(this.listenReplay(),this.replay||(this._info=null)),(e.has("weather")||e.has("weatherEntityId"))&&this.syncDevices(!0),e.has("quality")&&e.get("quality")!==void 0&&(t.setQuality(this.quality),this._low=t.low,this.replay?.setQuality(this.quality,t.low)),e.has("showStats")&&t.setStats(this.showStats||Gr()),e.has("building")&&(this.findIndex=null)}watchWinter(e){e&&!this.winterTimer?this.winterTimer=setInterval(()=>this.syncDevices(!1,!0),6e4):!e&&this.winterTimer&&(clearInterval(this.winterTimer),this.winterTimer=void 0)}syncDevices(e,t=!1){let n=this.viewer,i=this.conditioned();if(!n||!i||!this.hass)return;let r=this.hass;if(e||!this.openingLinks||this.linkedRegistry!==r.entities){this.openingLinks=Tt(r,i.floors),this.furnitureLinks=Qt(r,i.floors),this.linkedRegistry=r.entities,this.findIndex=null,this.alertSrc=this.alerts?xo(r,i,this.weatherEntityId):null,this.watchHousehold(r,i),this.watched=Ca(r,i,{openings:this.openingLinks,furniture:this.furnitureLinks,heat:this.heatMode!=="none"||this.roomLabels,warnings:this.alertSrc?Js(this.alertSrc):[],weatherEntityId:this.weatherEntityId}),cn()&&(this.watched=[...new Set([...this.watched,...Em(this.sceneHost(r,i))])]);let T=this.styleEntity||i.settings.style_entity;if(T&&!this.watched.includes(T)&&(this.watched=[...this.watched,T]),j("fun_winter")){let R=[Ct(i).roof_entity,ut(r,this.weatherEntityId??i.settings.weather_entity),"sun.sun"].filter(B=>!!B);this.watched=[...new Set([...this.watched,...R])]}if(this.m3dCameras){let B=an(i).flatMap(({p:J})=>[ca(r,J),...Ln(r,J).map(L=>L.id)]).filter(J=>!!J);this.watched=[...new Set([...this.watched,...B])]}e=!0}let s=e||t,a=!s;if(!s){for(let T of this.watched)if(this.shownStates.get(T)!==r.states[T]&&(s=!0,!T.startsWith("sensor."))){a=!1;break}}let l=!!this.replay&&this.replay.seek!==this.seenSeek;if(this.seenSeek=this.replay?.seek??0,this.seenT=this.replay?.t??0,!s)return;if(!e&&!this.replay&&n.cameraBusy()){this.sensorTimer??=setTimeout(()=>{this.sensorTimer=void 0,this.syncDevices(!1)},op);return}if(a&&this._low&&!this.replay){let T=np(performance.now()-this.lastSync);if(T>0){this.sensorTimer??=setTimeout(()=>{this.sensorTimer=void 0,this.syncDevices(!1)},T);return}}this.lastSync=performance.now();let d=this.showStats?performance.now():0;this.shownStates=new Map(this.watched.map(T=>[T,r.states[T]])),this.scene=cn()?Mm(this.sceneHost(r,i)):[];let c=Kh(r,i),u=ph(r,i),h=this.furnitureMarkers(r,i,new Set(u.map(T=>T.id)),new Set(c.map(T=>T.powerEntity)));c.push(...h.consumers),this.lastConsumers=c;let m=Gh(r,i,c,Wn(i,T=>this.furnitureLinks?.get(T.id)?.power??null)),_=new Map(c.filter(T=>T.id!==T.powerEntity).map(T=>[T.id,T.power]));this.confirmSet=Mn(r,i.floors,i.settings.roof?.windows);let b=this.trail?this.trailNow(r,i):[],f=j("camera_cockpit")&&!this.dimmed?this.detectionPins(r,u):[];this.detecting=f.length>0;let y=j("energy_pro"),$=new Set(j("auto_pro")?i.floors.flatMap(T=>T.furniture.filter(R=>R.type==="parking"&&R.car&&Bn(r,R)).map(R=>R.id)):[]);n.setDevices([...[...u,...h.markers,...this.lockMarkers(r,i)].map(T=>{let R=T.show==="no_power"||"energyDevice"in T&&T.energyDevice||"standby"in T&&T.standby?null:_.get(T.id)??null,B={...T,power:R,powerText:R===null?void 0:le(r,R),effect:this.dimmed?!1:T.effect},J=T.ownName&&(T.showName||this.markerNames)?T.ownName:"",L=this.cardsOn()&&(j("sound")&&this.mediaCardUp(r,T.id)||j("auto_pro")&&!!T.furnitureId&&$.has(T.furnitureId)),Q=this.m3dBattery(r,i,B);return{...Q,pin:(this.showPin(B)||!!Q.tone&&this.markerMode!=="none")&&!L,full:T.show==="always"||T.full===!0||!!Q.tone,caption:J,sense:Ac(r.states[T.id])}}),...this.m3dCameras&&!this.dimmed?this.m3dDetectionPins(r,i):[],...this.m3dCameras&&this._m3dTrail?this.m3dTrailPins():[],...(y&&(this.flows??this._flows)&&!this.dimmed&&m.grid!==null?[this.gridPin(r,i,m.grid)]:[]).filter(T=>!!T),...f,...b.map((T,R)=>({id:`trail:${R}`,floorId:T.floorId,roomId:null,x:T.x,z:T.z,y:.3+.4*b.slice(0,R).filter(B=>B.entity===T.entity).length,icon:ym,name:G(r,T.entity),text:ir(r,T.time),active:!1,unavailable:!1,glow:null,pin:!0})),...this.moduleMarkers(i)]);for(let T of this.scene)T.kind==="marker"&&T.card&&T.furnitureId&&!h.targets.has(T.furnitureId)&&h.targets.set(T.furnitureId,`module:${T.id}`);n.setTrail(b,this.replay?this.robotPaths(r,i):[]),n.setPickTargets(h.targets,this.openingTargets()),n.setScreens(h.screens),n.setFridgeDoors(gs(r,i.floors)),n.setAwnings(Rc(r,i.floors,this.furnitureLinks)),n.setProjections(this.projectedCameras(r,i)),n.setRobots(this.robotInfos(r,i));let k=new Map;for(let T of i.settings.roof?.windows??[])k.set(T.id,Sp(r,T));n.setRoofWindows(k),n.setParked(ya(r,i));let v=new Map(i.floors.flatMap(T=>T.openings.map(R=>[R.id,R.type]))),g=new Map([...this.openingLinks].map(([T,R])=>[T,Ne(r,R,v.get(T))]));n.setOpeningStates(g,l);let x=this.alertSrc?Ii(r,i,this.alertSrc,this.openingLinks):[],S=this.alerts&&cn()?Pm(this.sceneHost(r,i)).map(T=>({kind:T.kind,entity:T.entity,roomId:T.roomId,floorId:T.floorId,text:T.text,color:T.color,quiet:!T.roomId})):[];this.setAlerts([...x,...S]),clearTimeout(this.fridgeTimer);let I=j("household")&&!this.replay?Ju(i.floors.flatMap(T=>T.furniture),r):null;I!==null&&(this.fridgeTimer=setTimeout(()=>this.syncDevices(!0),I+500));let z=[...u,...h.markers].map(T=>`${T.id}:${T.glow?`${T.glow.level.toFixed(1)}/${T.glow.color.map(R=>R.toFixed(1)).join("/")}`:0}`).join(";")+"|"+[...g].map(([T,R])=>`${T}:${R.open}:${R.cover===null?"-":R.cover.toFixed(1)}`).join(";");if(z!==this.thumbSig){let T=this.thumbSig==="";this.thumbSig=z,T||this.scheduleThumbs(1500)}let A=i.floors.flatMap(T=>T.furniture.filter(R=>R.type==="home_battery").map(R=>({floorId:T.id,x:R.x,z:R.z})))[0]??(i.energy.battery?i.floors.flatMap(T=>T.placements.filter(R=>R.entity_id===i.energy.battery).map(R=>({floorId:T.id,x:R.x,z:R.z})))[0]:null),F=y?em(r,i,m.solar):null,M=i.settings.roof.hologram??et,E=[...i.settings.roof.solar??[]].sort((T,R)=>R.rows*R.cols-T.rows*T.cols),D=i.settings.roof.strings??[],H=T=>(T.string?D.find(R=>R.id===T.string)?.inverter:null)??null,W=M.plant_floor?"all":"house",Z=(T,R,B,J)=>{let L=tn(i,T);if(!L)return null;let[Q,de]=nn(L,T),ce=T.u+Q/2+R,_e=T.v+de/2+B,Xe=[L.o[0]+L.eu[0]*ce+L.es[0]*_e,L.o[1]+L.eu[1]*ce+L.es[1]*_e,L.o[2]+L.eu[2]*ce+L.es[2]*_e],pe=L.wall?.floorId??(L.unbounded?i.floors.find(Pe=>Pe.elevation===Math.min(...i.floors.map(fn=>fn.elevation)))?.id??i.floors[0].id:[...i.floors].sort((Pe,fn)=>fn.elevation-Pe.elevation)[0].id);return{p:[Xe[0]+L.n[0]*.05,Xe[1]+L.n[1]*.05,Xe[2]+L.n[2]*.05],n:[L.n[0],L.n[1],L.n[2]],floorId:pe,size:J,roof:!0,views:W}},O=[],N=[],X=m.grid!==null||m.battery!==null||m.solar!==null,C=M.place==="free"&&Number.isFinite(M.x)&&Number.isFinite(M.z),ee=y&&m.solar!==null&&!C?E.find(T=>T.id===M.field)??E[0]:void 0,te=ee?H(ee):null,ve=!!ee&&!!te&&!E.some(T=>T.id!==ee.id&&H(T)===te)&&M.right===0&&M.up===0,Ce=(()=>{if(!ve||!ee)return 0;let T=tn(i,ee);return T?nn(T,ee)[0]/2+1.2:0})(),Ot=ee?Z(ee,M.right+Ce,M.up,M.size):null,Kn=this.devicePowers(r,i),Wt=i.energy.solar?[i.energy.solar]:Wn(i,T=>this.furnitureLinks?.get(T.id)?.power??null).solar,ze=Wt.map(T=>ue(r.states[T])).filter(T=>T!==null),pt=(i.settings.roof.strings??[]).flatMap(T=>T.entity&&T.entity!=="none"?[T.entity]:[]),mn=ji(ze.length?ze.reduce((T,R)=>T+R,0):null,Ui(r,i))!==(ze.length?ze.reduce((T,R)=>T+R,0):null),ft=y&&m.solar!==null?mn?pt:Wt:[];if(Ot)O.push(Ot),N.push({kind:"main",name:P(r,"holo_title"),w:null,dayIds:ft,battery:null});else if(y&&X&&C){let T=0,R=0,B=0,J=1/0,L=i.floors[0];for(let _e of i.floors){_e.rooms.length&&(J=Math.min(J,_e.elevation)),_e.rooms.length&&(!L.rooms.length||_e.elevation+_e.height>L.elevation+L.height)&&(L=_e);for(let Xe of _e.rooms)for(let[pe,Pe]of Xe.points)T+=pe,R+=Pe,B++}B&&(T/=B,R/=B);let Q=M.x-T,de=M.z-R,ce=Math.hypot(Q,de);O.push({p:[M.x,(Number.isFinite(J)?J:0)+(M.height??3),M.z],n:ce>.01?[Q/ce,0,de/ce]:[1,0,0],floorId:L.id,size:M.size,roof:!0,views:W}),N.push({kind:"main",name:P(r,"holo_title"),w:null,dayIds:ft,battery:null})}else if(y&&X&&i.floors.some(T=>T.rooms.length)){let T=-1/0,R=1/0,B=-1/0,J=0,L=i.floors[0];for(let Q of i.floors){for(let de of Q.rooms)for(let[ce,_e]of de.points)T=Math.max(T,ce),R=Math.min(R,_e),B=Math.max(B,_e);Q.rooms.length&&Q.elevation+Q.height>J&&(J=Q.elevation+Q.height,L=Q)}O.push({p:[T+.6,J+.4,(R+B)/2],n:[1,0,0],floorId:L.id,size:M.size,roof:!0,views:W}),N.push({kind:"main",name:P(r,"holo_title"),w:null,dayIds:ft,battery:null})}if(y&&m.solar!==null){let T=new Set;for(let R of i.floors)for(let B of R.furniture.filter(J=>J.type==="inverter")){if(B.plant_card===!1||T.has(B.id))continue;T.add(B.id);let J=E.filter(pe=>H(pe)===B.id),L=(ee&&B.id===te?J.find(pe=>pe.id!==ee.id):null)??J[0],Q=this.furnitureLinks?.get(B.id)?.power??null,de=L?Z(L,B.plant_right??0,B.plant_up??0,M.size*.85):null,ce=Ui(r,i,B.id);if(!de||!Q&&ce===null)continue;let _e=R.furniture.filter(pe=>pe.type==="home_battery").sort((pe,Pe)=>Math.hypot(pe.x-B.x,pe.z-B.z)-Math.hypot(Pe.x-B.x,Pe.z-B.z))[0],Xe=_e?.soc&&_e.soc!=="none"?Number(r.states[_e.soc]?.state):NaN;O.push(de),N.push({kind:"plant",name:B.name||xe(r,B.type),w:Math.max(0,ji(Q?ue(r.states[Q]):null,ce)??0),dayIds:Q?[Q]:[],battery:_e?{soc:Number.isFinite(Xe)?Xe:null,w:Kn.get(_e.id)??null}:null})}}let Gn=M.device_house===!1?"floor":"all";if(y)for(let T of i.floors){for(let R of T.furniture){if(!R.holo)continue;let B=this.furnitureLinks?.get(R.id)?.power??null,J=c.find(Q=>Q.id===R.id);if(!B&&!J)continue;let L=T.elevation+ge(T,R)+R.h;O.push({p:[R.x,L+.1,R.z],n:[0,1,0],floorId:T.id,size:M.size*.7,roof:!1,views:Gn,room:Oo(T,R.x,R.z)}),N.push({kind:"device",name:R.name||xe(r,R.type),w:J?.power??(B?ue(r.states[B]):null),dayIds:B?[B]:[],battery:null})}for(let R of T.placements){if(!R.holo)continue;let B=Po(r,R.entity_id);if(!B)continue;let J=T.elevation+(R.y??.4)+.2;O.push({p:[R.x,J,R.z],n:[0,1,0],floorId:T.id,size:M.size*.7,roof:!1,views:Gn,room:Oo(T,R.x,R.z)}),N.push({kind:"device",name:R.name||G(r,R.entity_id),w:ue(r.states[B]),dayIds:[B],battery:null})}}let Ke=[];if(j("sound")){let T=new Set,R=(i.settings.roof.hologram??et).size,B=(L,Q,de,ce,_e,Xe)=>{let pe=r.states[Q];if(!pe||K(Q)!=="media")return;if(T.has(Q)){let Nt=Ke.find(kr=>kr.id===Q);Nt&&Ke.push({...Nt,id:`${Q}#${Ke.filter(kr=>kr.id.startsWith(`${Q}#`)).length+2}`,floorId:L.id,x:de,z:ce,members:[Q]});return}T.add(Q);let Pe=this.ro?void 0:this.mediaGrace.get(Q),fn=[pe.attributes.media_title,pe.attributes.app_name,pe.attributes.source].find(Nt=>typeof Nt=="string"&&!!Nt.trim())??"";if(!(!Y(pe)&&(pe.state==="playing"||pe.state==="paused"&&!!fn&&this.pausedRecently(pe)||pe.state==="on"&&!!pe.attributes.source))){Pe&&Pe.until>Date.now()?(Ke.push({...Pe.source,playing:!1,level:0}),O.push(Pe.anchor),N.push({...Pe.card,media:{...Pe.card.media,playing:!1}}),clearTimeout(this.mediaGraceTimer),this.mediaGraceTimer=setTimeout(()=>this.syncDevices(!0),Math.max(500,Pe.until-Date.now()+100))):Y(pe)||(this.mediaGrace.delete(Q),Ke.push({id:Q,floorId:L.id,x:de,z:ce,level:0,playing:!1,members:[]}));return}let xr=pe.state==="playing",Je=pe.attributes,hl=typeof Je.volume_level=="number"?Math.min(1,Math.max(0,Je.volume_level)):.5,rf=Array.isArray(Je.group_members)?Je.group_members.filter(Nt=>Nt!==Q):[];Ke.push({id:Q,floorId:L.id,x:de,z:ce,level:xr?.3+.7*hl:0,playing:xr,members:rf});let sf=fn||P(r,"holo_media_playing"),ml={p:[de,L.elevation+_e+.12,ce],n:[0,1,0],floorId:L.id,size:R*.7,roof:!1,views:"all",room:Oo(L,de,ce)},pl={kind:"media",name:Xe,w:null,dayIds:[],battery:null,media:{id:Q,title:sf,artist:typeof Je.media_artist=="string"?Je.media_artist:typeof Je.media_album_name=="string"?Je.media_album_name:"",picture:typeof Je.entity_picture=="string"?Je.entity_picture:null,volume:Math.round(hl*100),playing:xr}};O.push(ml),N.push(pl),this.ro||this.mediaGrace.set(Q,{until:Date.now()+45e3,card:pl,source:Ke[Ke.length-1],anchor:ml})},J=(L,Q)=>{for(let de of L.furniture){if((de.entity!=null&&de.entity!=="none")!==Q)continue;let ce=this.furnitureLinks?.get(de.id)?.entity;ce&&B(L,ce,de.x,de.z,ge(L,de)+de.h,de.name||xe(r,de.type))}};for(let L of i.floors)J(L,!0);for(let L of i.floors)for(let Q of L.placements)B(L,Q.entity_id,Q.x,Q.z,Q.y??1.1,Q.name||G(r,Q.entity_id));for(let L of i.floors)J(L,!1)}if(j("auto_pro")){let T=(i.settings.roof.hologram??et).size;for(let R of i.floors)for(let B of R.furniture){if(B.type!=="parking"||!B.car)continue;let J=Bn(r,B);if(!J)continue;let L=fo(r,B);if(L.soc===null&&L.range===null&&L.locked===null&&L.climateOn===null)continue;let Q=_m(B,J),de=ge(R,B)+(Q?.h??1.6);O.push({p:[B.x,R.elevation+de+.25,B.z],n:[0,1,0],floorId:R.id,size:T*.7,roof:!1,views:"all"});let ce=L.entities;N.push({kind:"car",name:B.name||xe(r,J),w:null,dayIds:[],battery:null,car:{spot:B.id,soc:L.soc,range:L.range,rangeUnit:L.rangeUnit,chargingW:L.chargingW,charging:L.charging,locked:L.locked,climateOn:L.climateOn,lock:ce.lock,climate:ce.climate,charge:ce.charging&&/^(switch|input_boolean)\./.test(ce.charging)?ce.charging:null}})}}let yr=this.scene.filter(T=>T.kind==="water").map(T=>({...T,level:this.dimmed?T.level*.4:T.level}));if(n.setPools(yr),cn()){let T=(i.settings.roof.hologram??et).size;for(let R of Im(this.sceneHost(r,i))){let B=i.floors.find(L=>L.id===R.anchor.floorId);if(!B)continue;let J=null;if(R.anchor.areaId){let L=B.outdoor.find(_e=>_e.id===R.anchor.areaId);if(!L||L.points.length<3)continue;let[Q,de]=Ae(L.points),ce=L.type==="pool"?xn(B,L):st(B,Q,de);J=[Q,B.elevation+Math.max(ce,0)+(L.above?.6:1.1),de]}else if(R.anchor.furnitureId){let L=B.furniture.find(Q=>Q.id===R.anchor.furnitureId);if(!L)continue;J=[L.x,B.elevation+ge(B,L)+L.h+.25,L.z]}J&&(O.push({p:J,n:[0,1,0],floorId:B.id,size:T*.7,roof:!1,views:"all"}),N.push({kind:"module",name:R.title,w:null,dayIds:[],battery:null,module:R}))}for(let R of this.scene){if(R.kind!=="tag")continue;let B=i.floors.find(J=>J.id===R.floorId);B&&(O.push({p:[R.at[0],B.elevation+R.at[1],R.at[2]],n:[0,1,0],floorId:B.id,size:T*.75,roof:!1,views:R.views??"all"}),N.push({kind:"bin",name:R.sub??"",w:null,dayIds:[],battery:null,bin:{lines:[{color:R.color??"#37e0ff",when:R.text,name:R.sub??"",soon:!0,out:!1}],soon:!0,icon:null},tag:!0}))}}if(j("household")){let T=(i.settings.roof.hologram??et).size;for(let R of Vu(this.binHolos)){let B=i.floors.find(L=>L.id===R.floorId);if(!B)continue;O.push({p:[R.x,B.elevation+R.y+.04,R.z],n:[0,1,0],floorId:R.floorId,size:T*.75,roof:!1,views:"all",room:Oo(B,R.x,R.z)});let J=R.lines.map(L=>({color:L.color,when:L.when,name:L.name,soon:!!L.soon&&!L.out,out:!!L.out}));N.push({kind:"bin",name:R.lines.map(L=>L.name).join(", "),w:null,dayIds:[],battery:null,bin:{lines:J,soon:J.some(L=>L.soon),icon:R.lines.length===1?R.lines[0].icon??null:null}})}}n.setSound(Ke);let gt=this._walk?this.walkRoomPts:null,q=O.map(T=>!this._walk||!!gt&&V([T.p[0],T.p[2]],gt)),ae=N.filter((T,R)=>q[R]);n.setAnchors(O.filter((T,R)=>q[R])),JSON.stringify(ae)!==JSON.stringify(this._holos)&&(this._holos=ae),n.setSolarLevels(F&&!this.dimmed?Jh(i,F):new Map);let me=!y||!(this.flows??this._flows)||this.dimmed?[]:jh({building:i,consumers:c,summary:m,battery:A??null,fieldPower:F,devicePower:this.devicePowers(r,i)}).map(T=>({floorId:T.floorId,a:T.a,b:T.b,dist:T.dist,power:T.power,color:tm(T.kind,m)})),Qe=this.poolPipes(i),_t=this.scene.filter(T=>T.kind==="line"),bt=j("fun_winter")&&!this.replay;n.setRoofLights(bt&&dm(r,i)?Ct(i).roof_color?"color":"warm":"off",Ct(i).roof_outline!==!1);let Un=bt?ut(r,this.weatherEntityId??i.settings.weather_entity):null,Wo=bt?mm(r,i,Un):0;bt&&Ct(i).snow!==!1&&hm(r,Un).then(T=>{T&&this.viewer&&this.syncDevices(!0)}),n.setRoofSnow(Wo),n.setFirework(bt&&fm(i)),this.watchWinter(bt),n.setFlows(this.dimmed?me:[...me,...Qe.flows,...Om(_t)]),n.setPipes(Qe.tubes),n.setPatches([...this.scene.filter(T=>T.kind==="patch").map(T=>({floorId:T.floorId,points:T.points,y:T.y,color:T.color,opacity:this.dimmed?T.opacity*.4:T.opacity,...T.glow?{glow:!0}:{}})),...pm(i,Wo)]);let jn=[],pn=ht("locate")&&Fi(i)?[...jn,...Hi(r,i,new Set(jn.map(T=>T.id)))]:jn;n.setPersonLook(ia(i)==="pin"?"pin":"figure"),n.setPersons([...pn,...this.moduleFigures(i)]),this.lastPersons=pn.map(T=>({id:T.id,floorId:T.floorId,roomId:T.roomId}));let nf=hh(r,i,this.openingLinks,pn);n.setFloorInfo(new Map([...nf].map(([T,R])=>[T,this.clean&&this._narrowStage?"":mh(r,R)]))),this.fire("status-change",{});let No=r.states["sun.sun"]?.attributes,Bo=typeof No?.elevation=="number"?No.elevation:null;n.setSun(this.sunFx!==!1&&Bo!==null&&typeof No?.azimuth=="number"?{elevation:Bo,azimuth:No.azimuth}:null);let Vo=T=>P(r,T).charAt(0).toUpperCase();n.setSunPath(this.sunFx===!1?null:this.sunPathToday(r),[Vo("compass_n"),Vo("compass_e"),Vo("compass_s"),Vo("compass_w")],vn(r)),n.setStyle(this.effectiveStyle());let al=this.weather&&!this.dimmed&&j("weather")?$u(r,ut(r,this.weatherEntityId??i.settings.weather_entity),i.settings.rain_entity):null,qn=al?Su(al,i.settings.weather_effects):null;this.cloud=qn?.cloud??0,this._sky=(Bo===null?0:Math.min(1,Math.max(0,(Bo+4)/16)))*(1-.45*this.cloud);let of=qn?qn.sky:(i.settings.weather_effects??["sky"]).includes("sky");n.setWeather(this.weather&&!this.dimmed&&j("weather")?{...qn??{rain:0,snow:0,fog:0,cloud:0,wind:0},sky:this.skyColor(),disc:of}:null),this.watchLightning(!!qn?.lightning),this.applyTint();let ll=m.grid!==null||m.solar!==null||m.battery!==null||m.tariff!==null?m:null;JSON.stringify(ll)!==JSON.stringify(this._energy)&&(this._energy=ll);let dl=c.some(T=>T.wallbox)?c.filter(T=>T.wallbox).reduce((T,R)=>T+R.power,0):null,cl=i.floors.flatMap(T=>T.furniture.filter(R=>R.type==="inverter")).map(T=>{let R=this.furnitureLinks?.get(T.id)?.power,B=R?ue(r.states[R]):null;return B===null?null:{name:T.name||xe(r,T.type),w:Math.max(0,B)}}).filter(T=>!!T);JSON.stringify(cl)!==JSON.stringify(this._plants)&&(this._plants=cl),dl!==this._wallboxW&&(this._wallboxW=dl),this.watchSolarDay([...new Set(N.flatMap(T=>T.dayIds))]);let ul=j("energy_pro");this.watchMeters(ul?i.energy.gas??null:null,ul?i.energy.water??null:null),d&&(this.syncMs=this.syncMs*.8+(performance.now()-d)*.2)}listenReplay(){this.unlistenReplay?.(),this.unlistenReplay=null;let e=this.replay;!e||!this.isConnected||(this.seenT=e.t,this.seenFocus=e.focusSeq,this.unlistenReplay=e.listen(()=>{this.replay===e&&(e.focusSeq!==this.seenFocus&&(this.seenFocus=e.focusSeq,e.focus&&this.showEntity(e.focus)),!(e.t===this.seenT&&e.seek===this.seenSeek)&&(e.pulses.length&&this.viewer?.flashDevices(e.pulses),this.seenT=e.t,!(e.seek===this.seenSeek&&!this.trail&&!this.detecting&&!this._holos.length)&&(this.replayTicked=!0,this.requestUpdate())))}))}nowInput(){let e=this.hass,t=this.building;if(!e||!t||!this.openingLinks)return null;let n=new Map(this.lastPersons.map(a=>[a.id,a])),i=new Map(t.floors.flatMap(a=>re(a).map(l=>[l.id,l.name]))),r=Object.values(e.states).filter(a=>a.entity_id.startsWith("person.")).map(a=>{let l=n.get(a.entity_id);return{name:G(e,a.entity_id),home:a.state==="home",room:l?i.get(l.roomId)??null:null,floorId:l?.floorId??null,roomId:l?.roomId??null}}),s=Object.values(e.states).find(a=>a.entity_id.startsWith("person.")&&!!e.user?.id&&a.attributes.user_id===e.user.id);return{alerts:this._alerts.map(a=>({text:Rt(e,t,a),entity:a.entity,floorId:a.floorId,roomId:a.roomId})),openings:this.spokenOpenings(e,t),unlocked:this.lockMarkers(e,t).filter(a=>a.active).map(a=>({name:G(e,a.id),entity:a.id,floorId:a.floorId,roomId:a.roomId})),people:r,household:this._household.map(a=>({text:a.text,entity:a.entity,hot:!!a.hot})),lights:Et(e,t,null).map(a=>({room:a.name,count:a.lightsOn.length,on:a.lightsOn,floorId:a.floorId,roomId:a.roomId})),energy:this._energy?{consumption:this._energy.consumption,solar:this._energy.solar,grid:this._energy.grid,soc:this._energy.soc}:null,cars:this.spokenCars(e,t).map(a=>({name:a.name,present:a.present,charging:a.charging,soc:a.soc,floorId:a.floorId})),away:!!s&&s.state!=="home"}}quietCards(e){this._cardsQuiet=e}showNow(e){let t=this.building,n=e.opening&&t?this.openingSpot(t,e.opening):null;if(n){(this.floorId!==n.floorId||this.roomId)&&this.fire("floor-tap",{floorId:n.floorId}),setTimeout(()=>this.viewer?.focus(n.floorId,n.x,n.z,n.y,e.entity??null,{radius:4.6,phi:1,theta:n.theta}),120);return}if(e.entity){let i=this.floorId;if(this.showEntity(e.entity),this.findIndex?.some(r=>r.entity===e.entity)||this.floorId!==i)return}e.floorId&&this.jumpTo({kind:"now",entity:e.entity??"",floorId:e.floorId,roomId:e.roomId??null})}showEntity(e){let t=this.hass,n=this.building;if(!t||!n)return;let i=(this.findIndex??=sr(t,n)).find(s=>s.entity===e);if(i){this.goTo(i);return}let r=Re(t,e);for(let s of n.floors){let a=s.openings.find(u=>{let h=this.openingLinks?.get(u.id);return!!h&&[h.contact,h.tilt,h.contact2,h.tilt2,h.cover].includes(e)}),l=s.rooms.find(u=>u.points.length>=3&&(a?u.id===a.room_id:!!r&&u.area_id===r));if(!l)continue;let[d,c]=Ae(l.points);this.goTo({kind:"device",name:l.name,where:"",floorId:s.id,roomId:l.id,entity:e,icon:null,x:d,z:c,y:1});return}}now(){return this.replay?.t??Date.now()}get ro(){return!!this.replay}historyEntities(){let e=this.building,t=this.hass;if(!e||!t)return{entities:[],openings:[],furniture:[],low:this._low};let n=!this.openingLinks||this.linkedRegistry!==t.entities,i=n?Tt(t,e.floors):this.openingLinks,r=n?Qt(t,e.floors):this.furnitureLinks,s=Js(xo(t,e,this.weatherEntityId)),a=Ca(t,e,{openings:i,furniture:r,heat:!0,warnings:s,weatherEntityId:this.weatherEntityId}),l=j("auto_pro")?e.floors.flatMap(d=>d.furniture.filter(c=>c.type==="parking").flatMap(c=>[typeof c.entity=="string"?c.entity:null,c.car?gi(t,c).tracker:null]).filter(c=>!!c&&c.startsWith("device_tracker."))):[];return{entities:a,openings:[...i],furniture:[...r],low:this._low,cars:l,energy:j("energy_pro"),auto:j("auto_pro")}}proHint(e){this._proHint=e}showInfo(e,t,n){this._menu=null,this._info={entity:e,x:t,y:n},clearTimeout(this.infoTimer),this.infoTimer=setTimeout(()=>this._info=null,4e3)}renderInfo(){let e=this._info;if(!e||!this.hass)return w;let t=this.hass,n=t.states[e.entity],i=he(t,n),r=K(e.entity)==="light"&&n?.state==="on"&&i.endsWith("%")?`${P(t,"state_on")} \xB7 ${i}`:i,s=n?.last_changed?P(t,"tt_since",{time:ir(t,Date.parse(n.last_changed))}):"";return p`<div
      class="m3d-swipe m3d-info"
      style="left:${e.x}px;top:${e.y}px"
    >
      <span>${G(t,e.entity)}</span>
      <b>${s?`${r} \xB7 ${s}`:r}</b>
    </div>`}devicePowers(e,t){let n=new Map;for(let i of t.floors)for(let r of i.furniture){if(r.type!=="inverter"&&r.type!=="home_battery")continue;let s=this.furnitureLinks?.get(r.id)?.power,a=r.type==="home_battery"&&r.charge&&r.charge!=="none"?ue(e.states[r.charge]):null,l=s?ue(e.states[s],r.type==="home_battery"&&t.energy.battery_invert&&a===null):null;l!==null&&a!==null?l=Math.max(0,l)-Math.max(0,a):l===null&&a!==null&&(l=-Math.max(0,a)),l!==null&&n.set(r.id,l)}return n}detectionPins(e,t){let n=[],i=new Set(this.building?.floors.flatMap(s=>s.placements.filter(a=>a.detect_pins===!1).map(a=>a.entity_id))??[]),r=new Set(this.building?.floors.flatMap(s=>s.placements.filter(a=>a.detect_popup).map(a=>a.entity_id))??[]);for(let s of t){if(r.has(s.id)&&s.model?.startsWith("camera")&&this.popOnDetection(e,s.id),!s.model?.startsWith("camera")||i.has(s.id))continue;let a=this.now(),l=Ze(e,s.id).filter(_=>{let b=e.states[_];return b?b.state==="on"?!0:b.state==="off"&&!!b.last_changed&&a-Date.parse(b.last_changed)<W0:!1}),d=new Map;for(let _ of l){let b=ko(e,_);d.has(b)||d.set(b,_)}d.size>1&&d.delete("motion");let c=(s.rotation??0)*Math.PI/180,u=[-Math.sin(c),Math.cos(c)],h=s.model==="camera_ceiling",m=0;for(let[_,b]of d){let f=e.states[b],y=f?.last_changed?ir(e,Date.parse(f.last_changed)):"";n.push({id:`detect:${b}`,floorId:s.floorId,roomId:s.roomId,x:s.x+(h?0:u[0]*1.1),z:s.z+(h?0:u[1]*1.1),y:1.4+.4*m++,icon:$p[_]??$p.motion,name:G(e,b),text:`${P(e,`detect_${_}`)}${y?` \xB7 ${y}`:""}`,active:!0,unavailable:!1,glow:null,pin:!0})}}return n}gridPin(e,t,n){let i=Gi(t);if(!i)return null;let r=Math.abs(n)<5,s=t.settings.outage_entity;return s&&ki(e.states[s])?{id:"grid",floorId:i.floorId,roomId:null,x:i.end[0],z:i.end[1],y:.9+i.height,icon:V0,name:P(e,"holo_grid"),text:P(e,"power_outage"),active:!0,unavailable:!1,glow:null,pin:!0}:{id:"grid",floorId:i.floorId,roomId:null,x:i.end[0],z:i.end[1],y:.9+i.height,icon:B0,name:P(e,"holo_grid"),text:r?le(e,0):`${P(e,n<0?"energy_grid_export":"energy_grid_import")} ${le(e,Math.abs(n))}`,active:!r,unavailable:!1,glow:null,pin:!0}}meterKey="";meterTimer;watchMeters(e,t){let n=[e,t].filter(s=>!!s),i=this.replay?"":n.join(",");if(i===this.meterKey)return;if(this.meterKey=i,clearInterval(this.meterTimer),this.meterTimer=void 0,!i){this._meters=null;return}let r=async()=>{if(!this.hass||document.hidden)return;let s=await Bh(this.hass,n);this.meterKey===i&&s&&(this._meters={gas:e?s.get(e)??null:null,water:t?s.get(t)??null:null})};r(),this.meterTimer=setInterval(()=>{r()},3e5)}poolPipes(e){let t=[],n=[],i=new Map(this.scene.filter(r=>r.kind==="pipeflow").map(r=>[r.areaId,r.flows]));for(let{floor:r,area:s}of Xm(e.floors)){let a=s.pool;if(!a.pipes?.length&&!a.joints?.length)continue;let l=a.ports??[],d=new Map(Object.entries(i.get(s.id)??{})),c=hr(e,r,s),u=(h,m)=>Fa(h,m,s,r);t.push(...Jm(a.pipes??[],d,c,u));for(let h of l){if(h.kind!=="inlet")continue;let m=c(`port:${h.id}`),_=m&&Ha(s,[m.x,m.z]);if(!m||!_)continue;let b=(a.pipes??[]).find(y=>y.to===`port:${h.id}`),f=b?d.get(b.id):void 0;n.push({floorId:r.id,points:[[m.x+_[0]*.03,m.y,m.z+_[1]*.03],[m.x-_[0]*.09,m.y,m.z-_[1]*.09]],radius:.035,water:f?.active?f.color:null,fittings:[]})}for(let h of a.joints??[]){if(h.kind!=="wall"&&h.kind!=="floor")continue;let m=c(`joint:${h.id}:inside`),_=c(`joint:${h.id}:outside`),b=h.kind==="floor"?.03:m.y;n.push({floorId:r.id,points:[[m.x,b,m.z],[_.x,_.y,_.z]],radius:.05,water:null,fittings:[]})}for(let h of a.pipes??[]){let m=Fa(Do(h,c),h,s,r);if(m.length<2)continue;let _=d.get(h.id),b=[],f=cr(m);for(let[y,$]of[[h.from,.04],[h.to,f-.04]]){let k=y.startsWith("dev:")||y.startsWith("joint:")?ur(m,$):null;k&&b.push({kind:"sleeve",p:k.p,dir:k.dir})}for(let y of h.fittings??[]){let $=ur(m,y.at);$&&b.push({kind:y.kind,p:$.p,dir:$.dir,open:y.open!==!1})}n.push({floorId:h.floor_id,points:m,radius:.025,water:_?.active?_.color??Ra:null,fittings:b})}}return{flows:t,tubes:n}}watchSolarDay(e){let t=this.replay;if(t){clearInterval(this.holoTimer),this.holoTimer=void 0;let r=`tt|${e.join(",")}|${Math.floor(t.t/3e5)}`;if(r===this.holoIds)return;this.holoIds=r,this._rows=e.length?t.stats(e,new Date(t.t).setHours(0,0,0,0),t.t+1):null;return}let n=e.join(",");if(n===this.holoIds)return;if(this.holoIds=n,clearInterval(this.holoTimer),this.holoTimer=void 0,!e.length){this._rows=null;return}let i=async()=>{if(!this.hass||document.hidden)return;this.holoFetched=Date.now();let r=await Qh(this.hass,e);this.holoIds===n&&(this._rows=r)};i(),this.holoTimer=setInterval(()=>{i()},3e5),this.holoRefetch=()=>{Date.now()-this.holoFetched>3e5&&i()}}holoShape="";holoBoxes=[];holoSizes=new Map;holoStage={w:0,h:0,at:0};placeHolo(e,t,n,i,r,s){(!this.holoBoxes.length||e<=this.holoBoxes[this.holoBoxes.length-1].i)&&(this.holoBoxes=[]);let a=this.renderRoot.querySelector(`.m3d-holo[data-holo="${e}"]`),l=this.renderRoot.querySelector(`.m3d-holo-link[data-holo="${e}"]`),d=this._holos[e]?.kind==="main";if(!a){d&&this._holoOn&&(this._holoOn=!1);return}d&&i!==this._holoOn&&(this._holoOn=i);let c=this._holos[e],u=(this.building?.settings.roof.hologram??et).device_min_w??0;c?.kind==="device"&&u>0&&(c.w??0)<u&&(i=!1);let h=!i;if(a.hidden!==h&&(a.hidden=h),l&&l.hasAttribute("hidden")!==h&&l.toggleAttribute("hidden",h),!i)return;if(c?.kind==="bin"){let H=Math.max(.6,r*.8),W=!!c.bin?.icon&&r*.8<.62;a.classList.contains("m3d-holo-far")!==W&&(a.classList.toggle("m3d-holo-far",W),this.holoSizes.delete(e)),W&&(H=1);let Z=this.holoSizes.get(e),O=performance.now();(!Z||O-Z.at>2e3)&&(Z={w:a.offsetWidth||90,h:a.offsetHeight||40,at:O},this.holoSizes.set(e,Z));let N=Z.w*H,X=Z.h*H,C=n;for(let ee=0;ee<6;ee++){let te=this.holoBoxes.find(ve=>t-N/2<ve.x1+3&&t+N/2>ve.x0-3&&C-X<ve.y1+3&&C>ve.y0-3);if(!te)break;C=te.y0-4}this.holoBoxes.push({i:e,x0:t-N/2,x1:t+N/2,y0:C-X,y1:C}),a.style.transform=`translate(${t.toFixed(1)}px, ${C.toFixed(1)}px) scale(${H.toFixed(3)}) translate(-50%, -100%)`,l&&!l.hasAttribute("hidden")&&l.toggleAttribute("hidden",!0);return}let m=r*.8,_=34*m,b=46*m,f=t+(s?_:-_),y=n-b,$=this.holoSizes.get(e),k=performance.now();(!$||k-$.at>2e3)&&($={w:a.offsetWidth||184,h:a.offsetHeight||90,at:k},this.holoSizes.set(e,$));let v=$.w*m,g=$.h*m;if(k-this.holoStage.at>2e3){let H=a.parentElement;this.holoStage={w:H?.clientWidth||innerWidth,h:H?.clientHeight||innerHeight,at:k}}let x=8,S=this.holoStage.w,I=this.holoStage.h,z=s?f:f-v,A=S>v+2*x?Math.max(0,x-z)-Math.max(0,z+v-(S-x)):0;z+=A,f+=A;let F=z+v;for(let H=0;H<6;H++){let W=this.holoBoxes.find(Z=>z<Z.x1+4&&F>Z.x0-4&&y-g<Z.y1+4&&y>Z.y0-4);if(!W)break;y=W.y0-6}let M=60,E=y-g<M;if(E){y=n+b+g;for(let H=0;H<6;H++){let W=this.holoBoxes.find(Z=>z<Z.x1+4&&F>Z.x0-4&&y-g<Z.y1+4&&y>Z.y0-4);if(!W)break;y=W.y1+6+g}I>g+M+x&&(y=Math.min(y,I-x)),y=Math.max(y,M+g)}this.holoBoxes.push({i:e,x0:z,x1:F,y0:y-g,y1:y});let D=s||(this.building?.settings.roof.hologram??et).mirror!==!1;if(a.style.transform=D?`translate(${f.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(s?m:-m).toFixed(3)}, ${m.toFixed(3)}) translate(0, -100%)`:`translate(${z.toFixed(1)}px, ${y.toFixed(1)}px) scale(${m.toFixed(3)}) translate(0, -100%)`,l){let H=l.firstElementChild,W=l.lastElementChild;H?.setAttribute("x1",t.toFixed(1)),H?.setAttribute("y1",n.toFixed(1)),H?.setAttribute("x2",f.toFixed(1)),H?.setAttribute("y2",(E?y-g:y).toFixed(1)),W?.setAttribute("cx",t.toFixed(1)),W?.setAttribute("cy",n.toFixed(1))}}renderHologram(){let e=this._energy,t=()=>this._holos.map((s,a)=>s.kind==="bin"?this.renderBinCard(s,a):w),n=this._holos.some(s=>s.kind==="module"||s.tag);if(!(n||j("energy_pro")||j("sound")||j("auto_pro")||j("pool")||j("household"))||!this.cardsOn())return j("household")||n?t():w;if(this.roomId&&!(this.building?.settings.roof.hologram??et).device_room)return this._holos.map((s,a)=>s.kind==="media"?this.renderMediaCard(s,a):s.kind==="bin"?this.renderBinCard(s,a):w);let i=this.floorId===null||(this.building?.floors.length??0)<=1,r=!!e&&(e.solar!==null||e.grid!==null||e.battery!==null)&&i;return this._holos.map((s,a)=>s.kind==="module"?this.renderModuleCard(s,a):s.kind==="bin"?this.renderBinCard(s,a):s.kind==="car"?this.renderCarCard(s,a):s.kind==="media"?this.renderMediaCard(s,a):s.kind==="device"?this.renderDeviceCard(s,a):r?this.renderHoloCard(s,a,e):w)}renderBinCard(e,t){let n=e.bin,i=n.lines.length===1?n.lines[0]:null,r=n.lines.map(s=>`${s.name}: ${s.when}`).join(", ");return p`<div
      class="m3d-holo m3d-holo-bin ${n.soon?"":"m3d-holo-later"} ${i?.out?"m3d-holo-out":""} ${i?"":"m3d-holo-multi"} ${this._low?"m3d-holo-plain":""}"
      data-holo=${t}
      hidden
      role="note"
      aria-label=${r}
      style="--bin:${n.lines[0].color}"
    >
      ${n.icon?p`<span class="m3d-holo-sym" aria-hidden="true"
              ><svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d=${n.icon==="mail"?"M3.5 6.5h17v11h-17z M3.5 7l8.5 6.5L20.5 7":"M12 21v-9 M12 12c0-4.5 3-7 8-7 0 4.5-3 7-8 7z M12 14.5c0-3.5-2.4-6-6.5-6 0 3.5 2.4 6 6.5 6z M8 21h8"}
                /></svg
            ></span>`:w}
      ${i?p`<div class="m3d-holo-body">
              <b>${i.when}</b><span>${i.name}</span>
            </div>`:p`<div class="m3d-holo-body m3d-holo-lines">
              ${n.lines.map(s=>p`<div class="m3d-holo-line ${s.soon?"":"m3d-holo-line-later"} ${s.out?"m3d-holo-line-out":""}" style="--bin:${s.color}"><b>${s.when}</b><span>${s.name}</span></div>`)}
            </div>`}
    </div>`}renderCarCard(e,t){let n=this.hass,i=_=>P(n,_),r=e.car,s=!this.mediaFolded.has(r.spot),a=()=>{this.mediaFolded.has(r.spot)?this.mediaFolded.delete(r.spot):this.mediaFolded.add(r.spot),this.requestUpdate()},l=(_,b,f)=>{n.callService(_,b,{entity_id:f})},d=(_,b)=>_.startsWith("climate.")?l("climate",b?"turn_on":"turn_off",_):l("homeassistant",b?"turn_on":"turn_off",_),c=()=>{if(!r.lock)return;let _=r.lock.startsWith("lock.");if(r.locked){if(!confirm(i("car_unlock_confirm")))return;_?l("lock","unlock",r.lock):l("homeassistant","turn_off",r.lock)}else _?l("lock","lock",r.lock):l("homeassistant","turn_on",r.lock)},u=r.soc===null?"#37e0ff":r.soc>=50?"#4dff80":r.soc>=20?"#ffcc40":"#ff4d40",h=!!r.lock&&/^(lock|input_boolean|switch)\./.test(r.lock),m=!!r.climate&&/^(climate|switch|input_boolean)\./.test(r.climate);return p`<svg
        class="m3d-holo-link"
        data-holo=${t}
        hidden
        aria-hidden="true"
      >
        <line x1="0" y1="0" x2="0" y2="0" />
        <circle cx="0" cy="0" r="3" />
      </svg>
      <div
        class="m3d-holo m3d-holo-dev m3d-holo-car ${s?"":"m3d-holo-min"} ${this._low?"m3d-holo-plain":""}"
        data-holo=${t}
        hidden
        role="group"
        aria-label=${e.name}
      >
        <div class="m3d-holo-sheen"></div>
        <div class="m3d-holo-scan"></div>
        <div class="m3d-holo-body">
          <div
            class="m3d-holo-head"
            role="button"
            tabindex="0"
            @click=${a}
          >
            <span>🚗 ${e.name}</span
            ><span class="m3d-holo-live"
              >${r.charging?`\u26A1 ${i("car_charging_short")}`:r.locked===null?"":r.locked?"\u{1F512}":"\u{1F513}"}</span
            >
          </div>
          <div class="m3d-holo-car-main">
            <b style="color:${u}"
              >${r.soc!==null?`${Math.round(r.soc)} %`:"\u2013"}</b
            >
            <span
              >${r.range!==null?`${ne(n,r.range,0)} ${r.rangeUnit}`:""}${r.charging&&r.chargingW?` \xB7 ${le(n,r.chargingW)}`:""}</span
            >
          </div>
          ${r.soc!==null?p`<div class="m3d-holo-car-bar"><i style="width:${Math.max(2,Math.min(100,r.soc))}%;background:${u}"></i></div>`:w}
          ${s&&!this.ro&&(h||m||r.charge)?p`<div class="m3d-holo-media-controls m3d-holo-car-controls">
                  ${h?p`<button title=${r.locked?i("car_unlock_btn"):i("car_lock_btn")} @click=${c}>${r.locked?"\u{1F512}":"\u{1F513}"}</button>`:w}
                  ${m?p`<button class=${r.climateOn?"m3d-holo-on":""} title=${i("car_climate")} @click=${()=>d(r.climate,!r.climateOn)}>❄</button>`:w}
                  ${r.charge?p`<button class=${r.charging?"m3d-holo-on":""} title=${i("car_charging")} @click=${()=>d(r.charge,!r.charging)}>⚡</button>`:w}
                </div>`:w}
        </div>
      </div>`}renderModuleCard(e,t){let n=e.module,i=!this.mediaFolded.has(n.id),r=()=>{this.mediaFolded.has(n.id)?this.mediaFolded.delete(n.id):this.mediaFolded.add(n.id),this.requestUpdate()},s=f=>f?`color:${f}`:"",a=this._low||this.clientWidth<600,l=a&&!this.moduleFull.has(n.id),d=a&&[...n.rows??[],...n.cells??[],...n.chain?.items??[],...n.spark?[n.spark]:[]].some(f=>f.minor),c=()=>{this.moduleFull.has(n.id)?this.moduleFull.delete(n.id):this.moduleFull.add(n.id);try{localStorage.setItem(zp,JSON.stringify([...this.moduleFull]))}catch{}this.requestUpdate()},u=lr(n.rows,l),h=lr(n.cells,l),m=n.chain?lr(n.chain.items,l):[],_=n.spark&&n.spark.values.length>1&&!(l&&n.spark.minor)?n.spark:null,b=!!(n.chain||n.cells?.length||n.status);return p`<svg
        class="m3d-holo-link"
        data-holo=${t}
        hidden
        aria-hidden="true"
      >
        <line x1="0" y1="0" x2="0" y2="0" />
        <circle cx="0" cy="0" r="3" />
      </svg>
      <div
        class="m3d-holo m3d-holo-dev m3d-holo-mod ${b?"m3d-holo-mod-wide":""} ${this.cardPing===n.id?"m3d-holo-ping":""} ${i?"":"m3d-holo-min"} ${this._low?"m3d-holo-plain":""}"
        data-holo=${t}
        hidden
        role="group"
        aria-label=${n.title}
      >
        <div class="m3d-holo-sheen"></div>
        <div class="m3d-holo-scan"></div>
        <div class="m3d-holo-body">
          <div
            class="m3d-holo-head"
            role="button"
            tabindex="0"
            @click=${r}
          >
            <span>${n.icon} ${n.title}</span
            ><span class="m3d-holo-live" style=${s(n.liveColor)}
              >${n.live??""}</span
            >
          </div>
          ${n.status?p`<div
                  class="m3d-holo-status"
                  style=${n.status.color?`--st:${n.status.color}`:""}
                >
                  ${n.status.icon?p`<i>${n.status.icon}</i>`:w}<b>${n.status.text}</b>${n.status.since?p`<span>${n.status.since}</span>`:w}
                </div>`:w}
          ${n.main?p`<div class="m3d-holo-car-main m3d-holo-mod-main">
                  <b style=${s(n.main.color)}>${n.main.text}</b
                  ><span>${n.main.sub??""}</span>
                  ${n.main.side?p`<em style=${s(n.main.side.color)}><b>${n.main.side.text}</b>${n.main.side.sub?p`<small>${n.main.side.sub}</small>`:w}</em>`:w}
                </div>`:w}
          ${i&&m.length?p`<div class="m3d-holo-chain">
                    ${m.map((f,y)=>p`${y?p`<s>→</s>`:w}
                          <div>
                            <small>${f.label}</small
                            ><b style=${s(f.color)}>${f.value}</b>
                          </div>`)}
                  </div>
                  ${n.chain.note?p`<div class="m3d-holo-chain-note" style=${s(n.chain.noteColor)}>${n.chain.note}</div>`:w}`:w}
          ${i?u.map(f=>p`<div class="m3d-holo-mrow">
                      <span>${f.label}</span
                      ><b style=${s(f.color)}>${f.value}</b>${f.at!==void 0?f.fill?p`<i class="m3d-holo-mrow-fill"
                                ><s
                                  style="width:${f.at}%;background:${f.color??"#37e0ff"}"
                                ></s
                              ></i>`:p`<i
                                ><em
                                  style="left:${f.at}%;background:${f.color??"#37e0ff"};color:${f.color??"#37e0ff"}"
                                ></em
                              ></i>`:p`<i class="m3d-holo-mrow-none"></i>`}
                    </div>`):w}
          ${i&&h.length?p`<div class="m3d-holo-cells">${h.map(f=>p`<div><small>${f.label}</small><b style=${s(f.color)}>${f.value}</b></div>`)}</div>`:w}
          ${i&&n.hint?p`<div class="m3d-holo-hint" style=${n.hint.color?`--hint:${n.hint.color}`:""}>${n.hint.text}</div>`:w}
          ${i?(n.lines??[]).map(f=>p`<div class="m3d-holo-mline">${f}</div>`):w}
          ${i&&_?p`${_.label?p`<div class="m3d-holo-spark-label">${_.label}</div>`:w}${L0(_.values,_.color??"#ffb347")}`:w}
          ${i&&n.chips?.length?p`<div class="m3d-holo-chips">
                  ${n.chips.map(f=>p`<div class="m3d-holo-mline">${f.title}</div>
                        <div class="m3d-holo-chip-row">
                          ${f.items.map(y=>p`<button class=${y.on?"m3d-holo-on":""} title=${y.title??""} @click=${()=>y.onTap()}>${y.label}</button>`)}
                        </div>`)}
                </div>`:w}
          ${i&&d?p`<button class="m3d-holo-more" @click=${c}>
                  ${P(this.hass,l?"holo_more":"holo_less")}
                </button>`:w}
          ${i&&!this.ro&&n.buttons?.length?p`<div class="m3d-holo-media-controls m3d-holo-car-controls">
                  ${n.buttons.map(f=>p`<button class=${f.on?"m3d-holo-on":""} title=${f.title??""} @click=${()=>f.onTap()}>${f.label}</button>`)}
                </div>`:w}
        </div>
      </div>`}serviceFailed(e,t){let n=t&&typeof t=="object"&&"message"in t?String(t.message):String(t);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`${e}: ${n}`},bubbles:!0,composed:!0}))}renderMediaCard(e,t){let n=this.hass,i=k=>P(n,k),r=e.media,s=!this.mediaFolded.has(r.id),a=()=>{this.mediaFolded.has(r.id)?this.mediaFolded.delete(r.id):this.mediaFolded.add(r.id),this.requestUpdate()},l=(k,v={})=>{Promise.resolve(n.callService("media_player",k,{entity_id:r.id,...v})).catch(g=>this.serviceFailed(`media_player.${k}`,g))},d={down:k=>k.currentTarget.dataset.pressed=String(k.pointerId),up:k=>v=>{let g=v.currentTarget;g.dataset.pressed===String(v.pointerId)&&(delete g.dataset.pressed,v.stopPropagation(),g.dataset.acted=String(Date.now()),k())},key:k=>v=>{let g=v.currentTarget;Date.now()-Number(g.dataset.acted??0)<700||(g.dataset.acted=String(Date.now()),k())}},c=n.states[r.id]?.attributes.supported_features,u=k=>typeof c!="number"||(c&k)!==0,h=this.mediaIntent.get(r.id);h&&(h.playing===r.playing||Date.now()-h.at>3e4)&&this.mediaIntent.delete(r.id);let m=this.mediaIntent.get(r.id)?.playing??r.playing,_=u(16384)||u(1),b=()=>{this.mediaIntent.set(r.id,{playing:!m,at:Date.now()}),this.requestUpdate(),l(m?"media_pause":u(16384)?"media_play":"media_play_pause")},f=this.mediaVolume.get(r.id);f&&(Math.abs(f.v-r.volume)<=2||Date.now()-f.at>3e4)&&this.mediaVolume.delete(r.id);let y=this.mediaVolume.get(r.id)?.v??r.volume,$=(k,v)=>{this.mediaVolume.set(r.id,{v:k,at:Date.now()}),this.requestUpdate(),(v||Date.now()-this.volumeSent>350)&&(this.volumeSent=Date.now(),l("volume_set",{volume_level:k/100}))};return p`<svg
        class="m3d-holo-link"
        data-holo=${t}
        hidden
        aria-hidden="true"
      >
        <line x1="0" y1="0" x2="0" y2="0" />
        <circle cx="0" cy="0" r="3" />
      </svg>
      <div
        class="m3d-holo m3d-holo-dev m3d-holo-media ${s?"":"m3d-holo-min"} ${this._low?"m3d-holo-plain":""}"
        data-holo=${t}
        hidden
        role="group"
        aria-label=${e.name}
      >
        <div class="m3d-holo-sheen"></div>
        <div class="m3d-holo-scan"></div>
        <div class="m3d-holo-body">
          <div
            class="m3d-holo-head"
            role="button"
            tabindex="0"
            @click=${a}
          >
            <span>♪ ${e.name}</span
            ><span class="m3d-holo-live"
              >${m?`\u25CF ${i("holo_media_playing")}`:i("holo_media_paused")}</span
            >
          </div>
          <div class="m3d-holo-track">
            ${r.picture?p`<img class="m3d-holo-cover" src=${r.picture} alt="" />`:p`<span class="m3d-holo-cover m3d-holo-cover-none">♪</span>`}
            <div class="m3d-holo-titles">
              <b>${r.title}</b
              >${r.artist?p`<span>${r.artist}</span>`:w}
            </div>
          </div>
          ${s&&!this.ro?p`<div class="m3d-holo-media-controls">
                  <button
                    aria-label=${i("previous")}
                    ?disabled=${!u(16)}
                    @pointerdown=${d.down}
                    @pointerup=${d.up(()=>l("media_previous_track"))}
                    @click=${d.key(()=>l("media_previous_track"))}
                  >
                    ⏮
                  </button>
                  <button
                    aria-label=${i("play_pause")}
                    ?disabled=${m?!u(1):!_}
                    @pointerdown=${d.down}
                    @pointerup=${d.up(b)}
                    @click=${d.key(b)}
                  >
                    ${m?"\u23F8":"\u25B6"}
                  </button>
                  <button
                    aria-label=${i("next")}
                    ?disabled=${!u(32)}
                    @pointerdown=${d.down}
                    @pointerup=${d.up(()=>l("media_next_track"))}
                    @click=${d.key(()=>l("media_next_track"))}
                  >
                    ⏭
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    .value=${String(y)}
                    aria-label=${i("volume")}
                    @input=${k=>$(Number(k.target.value),!1)}
                    @change=${k=>$(Number(k.target.value),!0)}
                  />
                  <span class="m3d-holo-vol">${y} %</span>
                </div>`:w}
        </div>
      </div>`}renderDeviceCard(e,t){let n=this.hass,i=d=>P(n,d),r=!this.holoFolded.has(t),s=this.dayOf(e),a=s&&s.curve.length>1?fa(s.curve,s.peak):null,l=()=>{this.holoFolded.has(t)?this.holoFolded.delete(t):this.holoFolded.add(t),this.requestUpdate()};return p`<svg
        class="m3d-holo-link"
        data-holo=${t}
        hidden
        aria-hidden="true"
      >
        <line x1="0" y1="0" x2="0" y2="0" />
        <circle cx="0" cy="0" r="3" />
      </svg>
      <div
        class="m3d-holo m3d-holo-dev ${r?"":"m3d-holo-min"} ${this._low?"m3d-holo-plain":""}"
        data-holo=${t}
        hidden
        role="button"
        tabindex="0"
        aria-label=${e.name}
        @click=${l}
      >
        <div class="m3d-holo-sheen"></div>
        <div class="m3d-holo-scan"></div>
        <div class="m3d-holo-body">
          <div class="m3d-holo-head">
            <span>⚡ ${e.name}</span
            ><span class="m3d-holo-live"
              >${this.replay?"\u23EA":`\u25CF ${i("holo_live")}`}</span
            >
          </div>
          <div class="m3d-holo-big">
            <b>${le(n,e.w??0)}</b
            ><span>${i("holo_dev_now")}</span>
          </div>
          ${r&&s?p`<div class="m3d-holo-sub">${i("holo_today")} <b>${ne(n,s.kwh,1)} kWh</b> · ${i("holo_peak")} <b>${le(n,s.peak)}</b></div>`:w}
          ${r&&a?Te`<svg class="m3d-holo-curve" viewBox="0 0 220 44" width="156" height="30">
              <defs><linearGradient id="fp3dHoloG${t}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7fe8ff" stop-opacity=".5"/><stop offset="1" stop-color="#7fe8ff" stop-opacity="0"/></linearGradient></defs>
              <path d="${a.area}" fill="url(#fp3dHoloG${t})"/>
              <path d="${a.line}" fill="none" stroke="#a8f0ff" stroke-width="2"/>
              <circle cx="${a.endX}" cy="${a.endY}" r="3.5" fill="#fff" stroke="#7fe8ff" stroke-width="2"/>
              <line x1="0" y1="43.5" x2="220" y2="43.5" stroke="rgba(160,240,255,.35)"/>
            </svg>`:w}
        </div>
      </div>`}dayOf(e){if(!this._rows||!e.dayIds.length)return null;let t=Object.fromEntries(e.dayIds.filter(n=>this._rows[n]).map(n=>[n,this._rows[n]]));return Object.keys(t).length?Yh(t,new Date(this.now())):null}renderHoloCard(e,t,n){let i=this.hass,r=f=>P(i,f),s=!this.holoFolded.has(t),a=this.dayOf(e),l=e.kind==="main",d=l&&n.grid!==null&&n.consumption!==null&&n.consumption>0?Math.round(Math.min(100,Math.max(0,(1-Math.max(0,n.grid)/n.consumption)*100))):null,c=a&&a.curve.length>1?fa(a.curve,a.peak):null,u=new Date(this.now()),h=(u.getHours()+u.getMinutes()/60)/24*220,m=()=>{this.holoFolded.has(t)?this.holoFolded.delete(t):this.holoFolded.add(t),this.requestUpdate()},_=l?n.solar??n.consumption??0:e.w??0,b=l?n.battery!==null||n.soc!==null?{soc:n.soc,w:n.battery}:null:e.battery;return p`<svg
        class="m3d-holo-link"
        data-holo=${t}
        hidden
        aria-hidden="true"
      >
        <line x1="0" y1="0" x2="0" y2="0" />
        <circle cx="0" cy="0" r="3" />
      </svg>
      <div
        class="m3d-holo ${s?"":"m3d-holo-min"} ${this._low?"m3d-holo-plain":""}"
        data-holo=${t}
        hidden
        role="button"
        tabindex="0"
        aria-label=${e.name}
        @click=${m}
      >
        <div class="m3d-holo-sheen"></div>
        <div class="m3d-holo-scan"></div>
        <div class="m3d-holo-body">
          <div class="m3d-holo-head">
            <span>☀ ${e.name}</span
            ><span class="m3d-holo-live"
              >${this.replay?"\u23EA":`\u25CF ${r("holo_live")}`}</span
            >
          </div>
          <div class="m3d-holo-big">
            <b>${le(i,_)}</b
            ><span
              >${r(l&&n.solar===null?"holo_house_now":"holo_pv_now")}</span
            >
          </div>
          ${s?p`${l&&this._plants.length>1?p`<div class="m3d-holo-plants">
                          ${this._plants.map(f=>p`<span>${f.name}</span><b>${le(i,f.w)}</b>`)}
                        </div>`:w}
                  ${a?p`<div class="m3d-holo-sub">
                          ${r("holo_today")}
                          <b>${ne(i,a.kwh,1)} kWh</b> ·
                          ${r("holo_peak")}
                          <b>${le(i,a.peak)}</b>
                        </div>`:w}
                  ${c?Te`<svg class="m3d-holo-curve" viewBox="0 0 220 44" width="208" height="38">
                    <defs><linearGradient id="fp3dHoloG${t}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd75a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd75a" stop-opacity="0"/></linearGradient></defs>
                    <path d="${c.area}" fill="url(#fp3dHoloG${t})"/>
                    <path d="${c.line}" fill="none" stroke="#ffe27a" stroke-width="2"/>
                    <circle cx="${c.endX}" cy="${c.endY}" r="3.5" fill="#fff" stroke="#ffd75a" stroke-width="2"/>
                    <line x1="0" y1="43.5" x2="220" y2="43.5" stroke="rgba(160,240,255,.35)"/>
                    <line x1="${h}" y1="2" x2="${h}" y2="43" stroke="rgba(160,240,255,.18)" stroke-dasharray="2 3"/>
                  </svg>`:w}
                  <div class="m3d-holo-grid">
                    ${b?p`<div class="m3d-holo-cell m3d-holo-bat">
                            ${r("holo_battery")}<br /><b
                              >${b.soc!==null?`${Math.round(b.soc)} %`:le(i,Math.abs(b.w??0))}</b
                            >
                            ${b.w!==null&&Math.abs(b.w)>=5?p`<span>${b.w<0?"\u25B2":"\u25BC"} ${le(i,Math.abs(b.w))}</span>`:w}
                          </div>`:w}
                    ${l&&n.grid!==null?p`<div
                            class="m3d-holo-cell ${n.grid<-5?"m3d-holo-exp":"m3d-holo-imp"}"
                          >
                            ${r("holo_grid")}<br /><b
                              >${le(i,Math.abs(n.grid))}</b
                            >
                            <span
                              >${Math.abs(n.grid)<5?"":r(n.grid<0?"energy_grid_export":"energy_grid_import")}</span
                            >
                          </div>`:w}
                    ${l&&n.consumption!==null?p`<div class="m3d-holo-cell m3d-holo-house">${r("holo_house")}<br /><b>${le(i,n.consumption)}</b></div>`:w}
                    ${l&&this._wallboxW!==null?p`<div class="m3d-holo-cell m3d-holo-wb">${r("holo_wallbox")}<br /><b>${le(i,this._wallboxW)}</b></div>`:w}
                  </div>
                  ${l&&this._meters&&(this._meters.gas!==null||this._meters.water!==null)?p`<div class="m3d-holo-sub m3d-holo-meters">
                          ${this._meters.gas!==null?p`<span>🔥 ${r("holo_gas")} <b>${ne(i,this._meters.gas,this._meters.gas<10?2:1)} ${kp(i,this.building?.energy.gas)}</b></span>`:w}
                          ${this._meters.water!==null?p`<span>💧 ${r("holo_water")} <b>${O0(i,this._meters.water,kp(i,this.building?.energy.water))}</b></span>`:w}
                          <span>${r("holo_today_short")}</span>
                        </div>`:w}
                  ${d!==null?p`<div class="m3d-holo-bar">
                            <div style="width:${d}%"></div>
                          </div>
                          <div class="m3d-holo-foot">
                            <span>${r("holo_autarky")}</span><b>${d} %</b>
                          </div>`:w}`:w}
        </div>
      </div>`}setAlerts(e){let t=e.map(s=>`${s.kind}:${s.entity}`),n=this.ro?[]:e.filter((s,a)=>!this.seenAlerts.has(t[a]));this.ro||(this.seenAlerts=new Set(t)),t.join()!==this._alerts.map(s=>`${s.kind}:${s.entity}`).join()&&(this._alerts=e);let i=e.some(s=>!s.quiet);if(i&&!this.alertTimer&&!this.ro&&(this.alertTimer=setInterval(()=>!document.hidden&&this.applyTint(),this._low?200:100)),(!i||this.ro)&&this.alertTimer&&(clearInterval(this.alertTimer),this.alertTimer=void 0),!n.length)return;let r=this.directorSettings();if(r?.alerts){let s=n[0];if(this.directing.offer({kind:"alert",key:`alert:${s.kind}:${s.entity}`,entity:s.entity},Date.now(),r.hold??gr)){this.directorShow(()=>this.jumpTo(s));return}}this.alertJump&&this.jumpTo(n[0])}directorSettings(){let e=this.building?.settings.director;return this.director&&!this.ro&&j("camera_cockpit")&&gp(e)?e:null}direct(){let e=this.directorSettings(),t=this.hass,n=this.building;if(!e||!t||!n){this.directorSrc&&(this.directing=new Lo,this.directorSrc=null,clearTimeout(this.directorTimer),clearTimeout(this.restTimer),this.directorBack=null);return}let i=Date.now(),r=e.hold??gr,s=`${JSON.stringify(e)}|${n.floors.map(d=>d.placements.length).join()}`;if(!this.directorSrc||this.directorSrc.registry!==t.entities||this.directorSrc.building!==n||this.directorSrc.sig!==s){let d=[...new Set(n.floors.flatMap(u=>u.placements.map(h=>h.entity_id)))],c=e.motion??"off";this.directorSrc={registry:t.entities,building:n,sig:s,bells:(e.doorbell?_p(t,e.doorbell_entity):[]).map(u=>({id:u,camera:vp(t,u,d,e.doorbell_camera)})),motion:c==="off"?[]:d.filter(u=>u.startsWith("camera.")).flatMap(u=>Ze(t,u).filter(h=>c==="all"||ko(t,h)==="person").map(h=>({sensor:h,cam:u})))}}let a=[];for(let d of this.directorSrc.bells)this.directing.edge(d.id,t.states[d.id],(c,u)=>Ua(c,u,i))&&a.push({kind:"doorbell",key:`bell:${d.id}`,entity:d.id,camera:d.camera});for(let d of e.triggers??[])d.entity&&this.directing.edge(`trigger:${d.entity}`,t.states[d.entity],(c,u)=>bp(c,u,i))&&a.push({kind:"trigger",key:`trigger:${d.entity}`,entity:d.entity,camera:d.camera});for(let d of this.directorSrc.motion)this.directing.edge(d.sensor,t.states[d.sensor],(c,u)=>c?.state==="off"&&u?.state==="on")&&a.push({kind:"motion",key:`cam:${d.cam}`,entity:d.sensor,camera:d.cam});if(e.appliances){for(let[d,c]of this.appliances)this.directing.stopped(`app:${d}`,c.running,i)&&a.push({kind:"appliance",key:`app:${d}`,entity:d});clearTimeout(this.restTimer),this.directing.resting()&&(this.restTimer=setTimeout(()=>this.direct(),6e4))}let l=["doorbell","trigger","motion","appliance"];a.sort((d,c)=>l.indexOf(d.kind)-l.indexOf(c.kind));for(let d of a)if(this.directing.offer(d,i,r)){this.directorShow(()=>this.directorGo(d));break}}directorShow(e){let t=this.viewer;if(!t)return;this.directorBack||(this.directorBack={floorId:this.floorId,roomId:this.roomId,view:this._through?.back??t.getView()}),t.setAutoOrbit(0),e(),clearTimeout(this.directorTimer);let n=this.directing.current;n&&(this.directorTimer=setTimeout(()=>this.directorDue(),Math.max(0,n.until-Date.now())+50))}directorGo(e){let t=this.building;if(t){if(e.camera&&t.floors.some(n=>n.placements.some(i=>i.entity_id===e.camera))){let n=e.camera;this.roomId?(this.fire("room-tap",{floorId:this.floorId,roomId:this.roomId}),setTimeout(()=>this.lookThrough(n),250)):this.lookThrough(n);return}if(e.kind==="appliance"){let n=this.appliances.get(e.key.slice(4));n&&this.goTo({kind:"device",name:"",where:"",floorId:n.floorId,roomId:null,entity:n.entity,icon:null,x:n.x,z:n.z,y:1});return}this.showEntity(e.entity)}}directorDue(){let e=this.directing.due(Date.now()),t=this.directorBack;if(e){if(!e.back||!t){this.directorBack=null;return}this._through&&(this._through=null),this.floorId!==t.floorId&&this.fire("floor-tap",{floorId:t.floorId}),t.roomId?setTimeout(()=>this.fire("room-tap",{floorId:t.floorId,roomId:t.roomId}),60):this.roomId&&t.floorId&&setTimeout(()=>this.fire("room-tap",{floorId:t.floorId,roomId:null}),60),setTimeout(()=>{this.directing.current||(this.viewer?.flyTo(t.view),this.viewer?.setAutoOrbit(this.autoOrbit?.06:0))},400),setTimeout(()=>{!this.directing.current&&this.directorBack===t&&(this.directorBack=null)},1400)}}jumpTo(e){if(!e.floorId){this.fire("floor-tap",{floorId:null});return}this.floorId!==e.floorId&&this.fire("floor-tap",{floorId:e.floorId}),e.roomId&&setTimeout(()=>this.fire("room-tap",{floorId:e.floorId,roomId:e.roomId}),60)}onRoomDoubleTap(e,t){let n=this.building,i=this.hass,r=n?.floors.find(c=>c.id===e),s=r?re(r).find(c=>c.id===t):void 0;if(!n||!i||!r||!s||this.ro)return;let a=new Set(ye(i,s.area_id).filter(c=>K(c)==="light"));for(let c of r.placements)K(c.entity_id)==="light"&&V([c.x,c.z],s.points)&&a.add(c.entity_id);for(let c of r.furniture){let u=this.furnitureLinks.get(c.id)?.entity;u&&Zt(c.type)&&V([c.x,c.z],s.points)&&a.add(u)}let l=[...a].filter(c=>!this.confirmSet.has(c));if(!l.length)return;let d=l.some(c=>i.states[c]?.state==="on");i.callService("homeassistant",d?"turn_off":"turn_on",{entity_id:l}),this.roomFlash={roomId:t,until:performance.now()+350},this.applyTint(),setTimeout(()=>{this.roomFlash=null,this.applyTint()},380)}runScene(e){this.ro||(this.hass.callService(e.split(".")[0],"turn_on",{entity_id:e}),this._sceneFired=e,setTimeout(()=>this._sceneFired=null,600))}applyTint(){let e=this.viewer,t=this.building,n=this.hass;if(!e||!t||!n)return;let i=null;if(this.heatMode!=="none"&&this.heatMode!=="values"){let a=this.heatMode,l=im(n,t,a);!l.size!=!this.heatValues.size&&this.requestUpdate(),this.heatValues=l,i=new Map([...l].map(([d,c])=>[d,om(a,c)]))}let r=new Map;if(this.heatMode==="values")for(let a of t.floors)for(let l of re(a)){let d=Fe(n,a,l,"temperature"),c=Fe(n,a,l,"humidity"),u=Fe(n,a,l,"co2"),h=Fe(n,a,l,"pm25"),m=[d!==null?`${ne(n,Mt(n,d),1)} ${Ge(n)}`:null,c!==null?`${ne(n,c,0)} %`:null,u!==null?`${ne(n,u,0)} ppm`:null,h!==null?`PM2.5 ${ne(n,h,0)} \xB5g/m\xB3`:null].filter(_=>!!_);m.length&&r.set(l.id,m.join(" \xB7 "))}if(e.setRoomInfo(r),this._alerts.length){i??=new Map;let a=this.ro?1:.55+.45*Math.sin(performance.now()/160);for(let l of this._alerts){if(l.quiet)continue;let d=th(l).map(c=>c*a);if(l.roomId)i.set(l.roomId,d);else for(let c of t.floors)if(!l.floorId||c.id===l.floorId)for(let u of c.rooms)i.set(u.id,d)}}this.roomFlash&&performance.now()<this.roomFlash.until&&(i??=new Map,i.set(this.roomFlash.roomId,[.9,.95,1]));let s=i?[...i].map(([a,l])=>`${a}:${l.map(d=>d.toFixed(2)).join(",")}`).join(";"):"";s!==this.tintSig&&(this.tintSig=s,e.setRoomTint(i))}furnitureMarkers(e,t,n,i){let r=[],s=[],a=new Map,l=new Map,d=Pp(),c=new Set(n),u=j("household"),h=[];this.binHolos=[];let m=new Map(this.scene.filter(v=>v.kind==="glow").map(v=>[v.furnitureId,v]));for(let v of t.floors)for(let g of v.furniture){let x=this.furnitureLinks.get(g.id),S=this.stateFaces(e,g);if(S.length&&a.set(g.id,{color:S[0].color,level:S[0].level,faces:S}),Zt(g.type)){let q=this.lampMarker(e,v,g,x?.entity??null);r.push(q);let ae=(g.type==="lamp_fan"||Yr(we(g.type)))&&g.fan&&g.fan!=="none"?g.fan:null;if(ae&&!n.has(ae)){n.add(ae);let me=e.states[ae],Qe=g.rotation*Math.PI/180,_t=Math.min(.45,g.w*.3);r.push({id:ae,floorId:v.id,roomId:q.roomId,x:g.x+Math.cos(Qe)*_t,z:g.z+Math.sin(Qe)*_t,y:q.y,icon:g.icon?nt(g.icon):sn("fan"),name:G(e,ae),text:me&&fi(me)>0&&typeof me.attributes.percentage=="number"?`${Math.round(me.attributes.percentage)} %`:me?he(e,me):"",active:me?He(me):!1,unavailable:me?Y(me):!1,glow:null,furnitureId:g.id,show:g.marker??"always",fromFurniture:!0})}continue}if(Qd.has(g.type)){let q=this.techItem(e,v,g,a,n);q&&(r.push(q),l.set(g.id,q.id));continue}if(Yd.has(g.type)){let q=this.gangItem(e,v,g,s,a,i);q&&(r.push(q),l.set(g.id,q.id));continue}let I=m.get(g.id);I&&a.set(g.id,{color:I.color,level:I.level});let z=(g.type==="plant"||Gs(g.type))&&!!g.moisture&&g.moisture!=="none";if(g.type==="waste_bin"||g.type==="mailbox"||z){let q=u?this.householdState(e,v,g):null;q?.screen&&a.set(g.id,q.screen),q?.marker&&r.push(q.marker);let ae=g.type==="waste_bin"?g.bin_source:g.type==="mailbox"?g.entity:g.moisture;if(u&&typeof ae=="string"&&ae!=="none"&&l.set(g.id,`hh:${ae}#${g.id}`),q?.item&&h.push(q.item),!z)continue}if(u){let q=Qu(g,e);q.length&&!a.has(g.id)&&a.set(g.id,{color:[1,.8,.2],level:.8,faces:[{part:"top",color:[1,.8,.2],level:.8}]});for(let ae of q){let me=g.name||xe(e,g.type);h.push({icon:"wrench-outline",text:ae===g.service?P(e,"hh_service",{name:me}):P(e,"hh_service2",{name:me,what:G(e,ae)}),entity:ae})}(g.type==="fridge"||g.type==="fridge_smart")&&Ti(g,e)&&(a.set(g.id,{color:[.45,.85,1],level:1,faces:[{part:"band",color:[.45,.85,1],level:1}]}),h.push({icon:"fridge-alert-outline",text:P(e,"hh_fridge_open",{name:g.name||xe(e,g.type)}),entity:At(g)[0]??null}))}let F=g.type==="parking"&&j("auto_pro")&&!!g.car?fo(e,g):null,M=qu(g.type),E=!!M,D=g.type==="home_battery"?g.soc:g.type==="wallbox"?g.status:g.type==="parking"&&F?g.car?.device??F.entities.soc:u&&E?g.remaining??null:null,H=D&&D!=="none"?D:null,W=g.extra&&g.extra!=="none"&&e.states[g.extra]?g.extra:null,Z=W?he(e,e.states[W]):"",O=q=>Z?q?`${q} \xB7 ${Z}`:Z:q,N=x??(H||W?{entity:null,power:null}:void 0);if(!N)continue;let X=g.type==="home_battery"?H??N.entity??N.power:N.entity??N.power??H??W;l.set(g.id,X);let C=N.entity?e.states[N.entity]:void 0,ee=g.type==="meter"?t.energy.grid_invert&&!g.export:g.type==="home_battery"?t.energy.battery_invert&&!g.charge:!1,te=N.power?ue(e.states[N.power],ee):null,ve=g.type==="home_battery"&&g.charge&&g.charge!=="none"?g.charge:g.type==="meter"&&g.export&&g.export!=="none"?g.export:null,Ce=ve?ue(e.states[ve]):null;Ce!==null&&(te=Math.max(0,te??0)-Math.max(0,Ce)),N.power&&te!==null&&!i.has(N.power)&&(i.add(N.power),s.push({id:X,powerEntity:N.power,floorId:v.id,x:g.x,z:g.z,power:Math.max(0,te),wallbox:g.type==="wallbox"||void 0}));let Ot=typeof g.run_w=="number"&&g.run_w>0?g.run_w:10,Kn=typeof g.run_w=="number"&&g.run_w>0&&te!==null&&te<=g.run_w,Wt=ui(N.entity,te),ze=(te??0)>Ot||!Wt&&(C?.state==="on"||C?.state==="running"||hs(C)&&He(C));E&&this.appliances.set(g.id,{floorId:v.id,x:g.x,z:g.z,entity:N.entity??N.power??g.id,running:ze});let pt=null;if(u&&E){let q=g.remaining&&g.remaining!=="none"?e.states[g.remaining]:void 0,ae=Ys(q),me=ze||!N.power&&!N.entity&&(ae??0)>0,Qe=At(g),_t=Wo=>Qe.some(jn=>{let pn=e.states[jn];return!!pn?.last_changed&&Date.parse(pn.last_changed)>Wo}),bt=this.finished.update(g.id,me,_t),Un=g.name||(N.entity?G(e,N.entity):xe(e,g.type));me?(ze||a.set(g.id,Ep(M)),ae!==null&&!Xs(C,N.power?te:null,Ot)&&(pt=P(e,"hh_left",{t:Yu(ae)}),h.push({icon:"timer-outline",text:`${Un}: ${pt}`,entity:g.remaining??N.entity}))):(Qs(C)||Qs(q)||bt)&&(pt=P(e,"hh_done"),a.set(g.id,{color:[.35,1,.55],level:.9,faces:[{part:"top",color:[.35,1,.55],level:.9}]}),h.push({icon:"check-circle-outline",text:P(e,"hh_finished",{name:Un}),entity:N.entity??N.power}))}if(F&&Bn(e,g)){let q=[];if(F.soc!==null){let ae=F.soc>=50?[.3,1,.5]:F.soc>=20?[1,.8,.25]:[1,.3,.25];q.push({part:"band",color:ae,level:F.charging?1:.6})}if(F.locked===!1&&q.push({part:"lights",color:[1,.42,.02],level:1}),F.climateOn){let ae=F.entities.climate?e.states[F.entities.climate]:void 0,me=!!ae&&(ae.attributes.hvac_action==="cooling"||ae.state==="cool");q.push({part:"cabin",color:me?[.45,.8,1]:[1,.55,.22],level:.35})}q.length&&a.set(`${g.id}:vehicle`,{color:q[0].color,level:q[0].level,faces:q})}let mn=g.type==="radiator"?Wc(C):void 0;if(mn!==void 0)mn?a.set(g.id,{color:mn.color,level:mn.level}):m.has(g.id)&&a.delete(g.id);else if(g.type==="radiator"&&(C&&K(C.entity_id)==="climate"||g.heat_sensor)){let q=C&&K(C.entity_id)==="climate"?C.attributes:null;if(yc(e,g.heat_sensor)??q?.hvac_action==="heating"){let me=q&&typeof q.temperature=="number"&&typeof q.current_temperature=="number"?q.temperature-q.current_temperature:1;a.set(g.id,{color:[1,.42,.1],level:Math.min(1,.45+.25*Math.max(0,me))})}else m.has(g.id)&&a.delete(g.id)}else if(g.type==="ac_unit"&&C&&K(C.entity_id)==="climate"){let q=Sc(C);q&&a.set(g.id,q)}else if(M&&ze)a.set(g.id,Ep(M));else if(g.type==="hob"){let q=Lc(N.power?te:null,C,ze);q>0&&a.set(g.id,{color:[1,.05,.01],level:1,faces:[{part:"hobzones",color:[1,.05,.01],level:1,index:q}]})}else if(g.type==="oven_column")(ze||hi(C,ze)>=1)&&a.set(g.id,{color:[1,.48,.12],level:.85,plain:!0});else if(g.type==="wood_stove"){let q=Oc(C,N.power?te:null);q>0&&a.set(g.id,{color:[1,.32,.04],level:q,plain:!0})}else if(g.type==="stove"||Zr(g.type)){let q=hi(C,ze);q>0&&a.set(g.id,{color:[1,.05,.01],level:q,faces:[{part:"burners",color:[1,.05,.01],level:q}]})}let ft=we(g.type),Gn=!!ft&&!ft.light&&ft.parts.some(q=>q.glow);if(C&&Gn&&j("sound")&&K(C.entity_id)==="media"&&C.state==="playing"&&!pi(g.type)){let q=typeof C.attributes.volume_level=="number"?C.attributes.volume_level:.5;a.set(g.id,{color:si(C)??[.22,.88,1],level:.5+.5*q,ring:!0,plain:!0})}if(C&&pi(g.type)&&!Zr(g.type)&&!(Jo(g.type)&&K(C.entity_id)==="cover")){let q=K(C.entity_id)==="light"?We(C):null,ae=K(C.entity_id)==="media",me=ae&&vs(C)?d?.mediaScreen(C)??null:null,Qe=ae?vs(C)?me?me.color:[.22,.88,1]:null:q?q.color:kc(C,Wt,ze)?[.22,.88,1]:null,_t=me?.picture??null;Qe&&a.set(g.id,{color:Qe,level:C.state==="playing"?1:.6,picture:_t,ring:Gn&&j("sound")&&C.state==="playing"})}if(C&&!S.length&&ft?.family==="towel_radiator"&&He(C)&&a.set(g.id,{color:[1,.55,.25],level:.85,faces:[{part:"all",color:[1,.55,.25],level:.85}]}),c.has(X))continue;n.add(X);let Ke=N.entity?K(N.entity):null,yr=v.rooms.find(q=>q.points.length>=3&&V([g.x,g.z],q.points)),gt=C&&Pd(g.type)&&C.entity_id.startsWith("water_heater.")?Q0(e,C):null;r.push({id:X,floorId:v.id,roomId:yr?.id??null,x:g.x,z:g.z,y:J0(g)+ge(v,g),icon:g.icon?nt(g.icon):gt?nt("water-boiler"):sn(Ke??"switch"),name:g.name||(N.entity?G(e,N.entity):xe(e,g.type)),ownName:g.name||void 0,showName:!!g.show_name,text:O(pt??(F?this.carText(e,F,!!C&&!or.has(C.state.toLowerCase())):g.type==="home_battery"?this.batteryText(e,H,te):g.type==="wallbox"?this.wallboxText(e,H,te):g.type==="meter"?this.meterText(e,te):gt?gt.text:C&&!Wt?he(e,C):Kn?P(e,"pin_standby"):te!==null?le(e,Math.max(0,te)):"")),active:pt?!0:F?F.charging:gt?gt.on:C&&!Wt?He(C):(te??0)>(typeof g.run_w=="number"&&g.run_w>0?g.run_w:5),unavailable:C?Y(C):!1,glow:null,furnitureId:g.id,energyDevice:g.type==="inverter"||g.type==="home_battery"||g.type==="wallbox"||g.type==="meter"||!!F||!!W,...Kn?{standby:Kn}:{},show:g.marker??(F||pt?"always":void 0),fromFurniture:!0})}let _=t.settings.household;if(_?.bin_next_only||typeof _?.bin_days=="number"){let v=Ku(this.binHolos.filter(g=>!g.icon),{nextOnly:_.bin_next_only,ahead:_.bin_days});this.binHolos=this.binHolos.filter(g=>g.icon||v.has(g.id))}let b=t.settings.household?.notes,f=b&&b!=="none"?e.states[b]:void 0;if(u&&f&&!Y(f)&&f.state.trim()){let v=f.state.split(/\s*(?:\||\n|;)\s*/).map(g=>g.trim()).filter(Boolean).slice(0,8);h.unshift(...v.map(g=>({icon:"pin-outline",text:g,entity:b})))}if(u&&this.dayEvents.length){let v=h.findIndex(g=>g.icon!=="pin-outline");h.splice(v<0?h.length:v,0,...Wu(this.dayEvents,new Date,e.language))}this._household=h.filter((v,g)=>h.findIndex(x=>x.text===v.text)===g),this.cameraScreens=0;let y=gs(e,t.floors),$=Pp();for(let v of t.floors)for(let g of v.furniture){if(!$||!g.pictures?.length||!pi(g.type)||g.type==="fridge_smart"&&y.get(g.id)?.right)continue;let x=$.pictureRule(e,g.pictures);if(!x)continue;let S=this.pictureUrl(x.image),I=g.screen_bg==="white"?[.92,.94,1]:[.08,.08,.1];S&&a.set(g.id,{color:I,level:1,picture:S,plain:!0})}for(let v of t.floors)for(let g of v.furniture){if(g.type!=="neon_sign")continue;let x=this.furnitureLinks.get(g.id)?.entity??null,S=Fh(g,x?e.states[x]:void 0,!!x),I=g.sign_entity?e.states[g.sign_entity]:void 0,z=g.sign_entity?Ah(I?.state,I?.attributes.unit_of_measurement,e.entities?.[g.sign_entity]?.display_precision,e.language):null,A=Hh(Rh(g.sign_entity?zh(g.sign_text,z):g.sign_text),S.color,S.on,S.level,Math.max(.05,g.w)/Math.max(.05,g.h));a.set(g.id,{color:[.015,.015,.03],level:1,picture:A,plain:!0})}let k=new Map;for(let v of t.floors)for(let g of v.furniture){if(!Yr(we(g.type)))continue;let x=g.fan&&g.fan!=="none"?g.fan:this.furnitureLinks.get(g.id)?.entity??null,S=x?e.states[x]:void 0,I=x?.split(".")[0];k.set(g.id,I==="fan"?fi(S):I!=="light"&&S&&He(S)?.6:0)}this.viewer?.setSpinSpeeds(k),this.viewer?.setLiveStates(e.states,v=>this.furnitureLinks.get(v)?.entity??null);for(let v of m.values())v.top?a.set(v.furnitureId,{color:v.color,level:v.level,faces:[{part:"strata",color:v.color,top:v.top,level:v.level}]}):v.plate?a.set(v.furnitureId,{color:v.color,level:v.level,faces:[{part:"plate",color:v.color,level:v.level}]}):v.band&&a.set(v.furnitureId,{color:v.color,level:v.level,faces:[{part:"band",color:v.color,level:v.level}]});for(let v of this.scene)v.kind==="screen"&&(a.set(v.furnitureId,{color:v.color??[.06,.08,.14],level:v.level??1,picture:v.picture,plain:!0}),v.popup&&l.set(v.furnitureId,`popup:${v.popup}`));return this.watchCameras(this.cameraScreens>0||!!this._through||this.cameraWall||this.projecting),{markers:r,consumers:s,screens:a,targets:l}}watchHousehold(e,t){let n=t.floors.flatMap(d=>d.furniture).filter(d=>d.type==="waste_bin"||d.type==="mailbox"),i=(t.settings.household?.calendars??[]).filter(d=>typeof d=="string"&&d.startsWith("calendar.")),r=j("household")&&(n.length>0||i.length>0)&&!this.replay,s=r?Cu(t.floors):[],a=`${s.join(",")}|${i.join(",")}`;if(!r){clearInterval(this.householdTimer),this.householdTimer=void 0,this.pickupKey="",this.dayEvents=[];return}let l=async d=>{let[c,u]=await Promise.all([s.length?Lu(d,s):null,i.length?Ou(d,i):null]);c&&(this.pickups=c),this.dayEvents=u??[],this.syncDevices(!0)};(a!==this.pickupKey||!this.householdTimer)&&(this.pickupKey=a,clearInterval(this.householdTimer),this.householdTimer=setInterval(()=>!document.hidden&&void l(this.hass??e),6e5),s.length||i.length?l(e):this.dayEvents=[])}gangItem(e,t,n,i,r,s){let a=so(n),l=n.type==="wall_socket",d=[],c=0,u=0,h=null,m=!1;if(a.forEach((v,g)=>{let x=v.entity&&v.entity!=="none"?v.entity:null,S=v.power&&v.power!=="none"?v.power:null;if(!x&&!S)return;u++;let I=x?e.states[x]:void 0,z=S?ue(e.states[S]):null;if(S&&z!==null&&(h=(h??0)+Math.max(0,z),s.has(S)||(s.add(S),i.push({id:x??S,powerEntity:S,floorId:t.id,x:n.x,z:n.z,power:Math.max(0,z)}))),I&&!Y(I)&&(m=!0),!(I?He(I):(z??0)>5))return;c++;let F=I&&K(I.entity_id)==="light"?We(I):null;if(!l){d.push({part:"gang",index:g,of:a.length,color:F?F.color:[.22,.88,1],level:.5,accent:!F});return}let M=F?F.color:[.35,1,.55];d.push({part:"gang",index:g,of:a.length,color:M,level:z!==null?Math.min(1,.55+z/1500):.8})}),d.length&&r.set(n.id,{color:d[0].color,level:d[0].level,faces:d}),!u)return null;let _=ri(n),b=_[0]??null,f=b?e.states[b]:void 0,y=t.rooms.find(v=>v.points.length>=3&&V([n.x,n.z],v.points)),$=h,k=Uc(this.floorWalls(t),n,t.height,ge(t,n));return{id:`gangs:${n.id}`,floorId:t.id,roomId:y?.id??null,x:k.x,z:k.z,y:n.h+.2+k.y,icon:nt(n.icon||(l?"power-socket-de":"light-switch")),name:n.name||(_.length===1&&b?G(e,b):xe(e,n.type)),ownName:n.name||void 0,showName:!!n.show_name,text:u>1?`${c}/${u}${$!==null?` \xB7 ${le(e,$)}`:""}`:$!==null?le(e,$):f?he(e,f):"",active:c>0,unavailable:!!b&&!m,glow:null,power:$??void 0,furnitureId:n.id,show:n.marker??void 0,fromFurniture:!0}}techItem(e,t,n,i,r){let s=g=>typeof g=="string"&&g!=="none"?g:null,a=s(n.entity),l=a?e.states[a]:void 0,d=t.rooms.find(g=>g.points.length>=3&&V([n.x,n.z],g.points)),c={floorId:t.id,roomId:d?.id??null,x:n.x,z:n.z,ownName:n.name||void 0,showName:!!n.show_name,glow:null,furnitureId:n.id,fromFurniture:!0};if(n.type==="wifi_ap"){let g=s(n.clients),x=g?e.states[g]:void 0,S=x&&Number.isFinite(Number(x.state))?Math.round(Number(x.state)):null,I=a?bs(l):x?bs(x):null;if(I!==null){let A=I?[.25,.6,1]:[1,.25,.2];i.set(n.id,{color:A,level:.85,faces:[{part:"apring",color:A,level:.85}]})}let z=a??g;return!z||r.has(z)?null:(r.add(z),{...c,id:z,y:ge(t,n)-(n.variant==="wall"?-n.h-.2:.3),icon:nt(n.icon||"access-point"),name:n.name||G(e,z),text:I===!1?P(e,"ap_offline"):S!==null?P(e,"ap_clients",{n:S}):l?he(e,l):"",active:I===!0,unavailable:I===!1,show:n.marker??(I===!1?"always":void 0),energyDevice:S!==null})}let u=s(n.power),h=u?ue(e.states[u]):null,m=typeof n.run_w=="number"&&n.run_w>0?n.run_w:30,{heating:_,on:b}=$c(l,h,m);b&&i.set(n.id,{color:[1,.45,.15],level:_?.9:.3,faces:[{part:"band",color:[1,.45,.15],level:_?.9:.3}]});let f=s(n.water_temp),y=f?e.states[f]:void 0,$=y&&Number.isFinite(Number(y.state))?Number(y.state):typeof l?.attributes.current_temperature=="number"?l.attributes.current_temperature:null,k=y?.attributes.unit_of_measurement??"\xB0C",v=a??f??u;return!v||r.has(v)?null:(r.add(v),{...c,id:v,y:ge(t,n)+n.h+.25,icon:nt(n.icon||"water-boiler"),name:n.name||(a?G(e,a):xe(e,n.type)),text:$!==null?`${ne(e,Math.round($))} ${k}${_?" \xB7 \u{1F525}":""}`:l?he(e,l):"",active:_,unavailable:l?Y(l):!1,power:h??void 0,show:n.marker??void 0,energyDevice:$!==null})}floorWalls(e){let t=this.wallCache.get(e);if(!t){let n=this.building?.settings;t=lt(e.rooms,{exterior:n?.wall_exterior??.24,interior:n?.wall_interior??.12},e.walls??[]).walls,this.wallCache.set(e,t)}return t}wallCache=new WeakMap;renderGangMenu(){let e=this._gangMenu,t=this.hass,n=e&&this.building?.floors.flatMap(s=>s.furniture).find(s=>s.id===e.furnitureId);if(!e||!t||!n)return w;let i=n.type==="wall_socket";return p`<div class="m3d-menu-backdrop" @click=${()=>this._gangMenu=null}></div>
      <div
        class="m3d-swipe m3d-info m3d-gang-menu"
        style="left:${e.x}px;top:${e.y}px"
      >
        <span>${n.name||xe(t,n.type)}</span>
        ${so(n).map((s,a)=>{let l=s.entity&&s.entity!=="none"?s.entity:null,d=l?t.states[l]:void 0,c=s.power&&s.power!=="none"?ue(t.states[s.power]):null,u=`${i?"\u{1F50C}":"\u25AD"} ${a+1} \xB7 ${l?G(t,l):"\u2013"}`;return p`<button
            class="m3d-chip ${d&&He(d)?"m3d-gang-on":""}"
            ?disabled=${!l||(d?Y(d):!0)}
            @click=${()=>{l&&(this.confirmSet.has(l)&&!confirm(P(t,"confirm_switch",{name:G(t,l)}))||Ci(t,l))}}
          >
            ${u}${d?p` <small>${he(t,d)}${c!==null?` \xB7 ${le(t,Math.max(0,c))}`:""}</small>`:w}
          </button>`})}
      </div>`}householdState(e,t,n){let i=l=>{let d=parseInt(l.slice(1),16);return[(d>>16&255)/255,(d>>8&255)/255,(d&255)/255]};if(n.type==="waste_bin"){let l=typeof n.bin_source=="string"&&n.bin_source!=="none"?n.bin_source:null;if(!l)return null;let d=js(n,e,this.pickups,new Date,{from:this.building?.settings.household?.bin_from,until:this.building?.settings.household?.bin_until});if(!d)return null;let c=d.days===0?P(e,"bin_today"):d.days===1?P(e,"bin_tomorrow"):P(e,"bin_in_days",{n:d.days}),u=i(Du(n)[1]),h=Math.max(...u),_=h-Math.min(...u)<.12?[.92,.95,1]:u.map(k=>Math.min(1,k/Math.max(.001,h)*1.05)),b=n.name||P(e,`bin_kind_${n.bin_kind??"rest"}`),f=qs(n,e),y=`#${_.map(k=>Math.round(k*255).toString(16).padStart(2,"0")).join("")}`,$=f?P(e,"bin_out_done"):c;return this.binHolos.push({id:n.id,floorId:t.id,x:n.x,z:n.z,y:ge(t,n)+n.h,r:Math.max(n.w,n.d)/2,name:b,color:y,when:$,soon:d.days<=1&&!f,days:d.days,out:f}),{item:d.days<=1?{icon:f?"check-circle-outline":"trash-can-outline",text:`${b}: ${$}`,entity:l,hot:d.glow&&!f}:void 0}}if(n.type!=="mailbox"){let l=Zs(n,e),d=[1,.55,.12],c=n.name||xe(e,n.type);return l?(this.binHolos.push({id:n.id,floorId:t.id,x:n.x,z:n.z,y:ge(t,n)+n.h,r:Math.max(n.w,n.d)/2,name:c,color:"#ff8c1f",when:P(e,"hh_thirsty"),soon:!0,days:-1,icon:"plant"}),{screen:{color:d,level:.9,faces:[{part:"band",color:d,level:.9}]},item:{icon:"watering-can-outline",text:P(e,"hh_plant",{name:c}),entity:n.moisture??null,hot:!0}}):null}let r=typeof n.entity=="string"&&n.entity!=="none"?n.entity:null;if(!r)return null;let s=Uu(n,e),a=[1,.62,.15];return s&&this.binHolos.push({id:n.id,floorId:t.id,x:n.x,z:n.z,y:ge(t,n)+n.h,r:Math.max(n.w,n.d)/2,name:n.name||xe(e,n.type),color:"#ffb547",when:P(e,"mailbox_post"),soon:!0,days:-1,icon:"mail"}),{screen:s?{color:a,level:1,faces:[{part:"top",color:a,level:1},{part:"band",color:a,level:.8}]}:void 0,item:s?{icon:"email-alert-outline",text:n.name?`${n.name}: ${P(e,"mailbox_post")}`:P(e,"mailbox_post"),entity:r,hot:!0}:void 0}}robotPaths(e,t){let n=this.replay;if(!n)return[];let i=[];for(let r of t.floors){let s=r.rooms.filter(a=>a.points.length>=3);for(let a of r.furniture){if(!qt(a.type))continue;let l=this.furnitureLinks?.get(a.id)?.entity??null;if(!l)continue;let d=n.robotRooms(l,go(e,l,a.room_sensor)),c=[];for(let u of d){let h=ws(e,s,u),m=h?Ae(h.points):null,_=c[c.length-1];m&&(!_||_[0]!==m[0]||_[1]!==m[1])&&c.push([m[0],m[1]])}c.length&&i.push({floorId:r.id,points:c})}}return i}trailNow(e,t){let n=this.now(),i=Ro(e,t),r=this.replay?this.replay.rows(i.map(a=>a.entity),n-Ao,n):this.trailRows,s=i.map(a=>{let l=e.states[a.entity];return{entity:a.entity,state:l?.state,lastChanged:l?.last_changed?Date.parse(l.last_changed):void 0}});return wm(i,vm(r,s,n),n)}watchTrail(){if(clearInterval(this.trailTimer),this.trailTimer=void 0,!j("camera_cockpit")&&!!this.trail!==this._m3dTrail&&this.m3dToggleTrail(),!this.trail||!j("camera_cockpit")||this.replay){this.trailRows={},this.syncDevices(!0);return}let e=async()=>{let t=this.hass,n=this.building;if(!t||!n||document.hidden)return;let i=Ro(t,n).map(r=>r.entity);if(i.length){try{let r=await t.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-Ao).toISOString(),entity_ids:i,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});this.trailRows=r??{}}catch{this.trailRows={}}this.syncDevices(!0)}};e(),this.trailTimer=setInterval(()=>{e()},6e4)}projecting=!1;projectedCameras(e,t){let n=[];if(Mu()){let i=new Set(t.floors.flatMap(r=>r.placements.map(s=>s.entity_id)).filter(r=>K(r)==="camera"));for(let r of i){let s=e.states[r],a=s?.attributes.entity_picture;!a||Y(s)||n.push({id:r,url:a.startsWith("data:")?a:`${a}${a.includes("?")?"&":"?"}fp3d=${this.cameraTick}`})}}return this.projecting=n.length>0,n}watchCameras(e){e&&!this.cameraTimer?this.cameraTimer=setInterval(()=>{document.hidden||(this.cameraTick++,this.syncDevices(!0),(this._through||this.cameraWall)&&this.requestUpdate())},this._low?1e4:5e3):!e&&this.cameraTimer&&(clearInterval(this.cameraTimer),this.cameraTimer=void 0)}pictureUrl(e){if(/^https?:\/\//.test(e))return e;if(e.startsWith("camera:")){let t=this.hass.states[e.slice(7)],n=t?.attributes.entity_picture;return!n||Y(t)?null:(this.cameraScreens++,n.startsWith("data:")?n:`${n}${n.includes("?")?"&":"?"}fp3d=${this.cameraTick}`)}return this.pictureUrls.has(e)?this.pictureUrls.get(e)??null:(this.pictureUrls.set(e,null),id(this.hass,e).then(t=>{this.pictureUrls.set(e,t),this.syncDevices(!0)},()=>{}),null)}robotObstacles(e,t){let n=new Set(["rug","worktop","table","table_round","coffee_table","chair","office_chair","stool","bar_stool","bench","desk","robot_vacuum","parking","stairwell","radiator","ac_unit","tv_wall","kitchen_wall","led_strip"]);return e.furniture.filter(i=>{if(n.has(i.type)||i.type.startsWith("lamp_")&&i.type!=="lamp_floor"&&i.type!=="lamp_uplight"||i.h<.04||ge(e,i)>.12)return!1;let r=we(i.type);return r&&(r.hole||/table|desk|chair|stool|bench|rug|carpet|mat$/.test(i.type))?!1:V([i.x,i.z],t)||Yt(i).some(s=>V(s,t))}).map(i=>Yt(i))}robotInfos(e,t){let n=[];for(let i of t.floors)for(let r of i.furniture){if(!qt(r.type))continue;let s=this.furnitureLinks.get(r.id)?.entity??null,a=s?e.states[s]?.state:void 0,l=ms(a)?"cleaning":a==="returning"?"returning":a==="error"?"error":a==="docked"||!a?"docked":"idle",d=r.rotation*Math.PI/180,c=kt(r.type),u=r.d*(c?Id(we(r.type)):.14),h=[r.x-Math.sin(d)*u,r.z+Math.cos(d)*u],m=v=>({id:v.id,rooms:v.rooms.filter(g=>g.points.length>=3)}),_=m(i).rooms,b=new Set(t.floors.filter(v=>v!==i&&v.furniture.some(g=>qt(g.type)&&(this.furnitureLinks.get(g.id)?.entity??null)===s)).map(v=>v.id)),f=l==="cleaning"&&s?Hc(e,t.floors.map(m),i.id,s,go(e,s,r.room_sensor),b):null,y=f&&t.floors.find(v=>v.id===f.floor.id)||i,$=f?.room??_.find(v=>V(h,v.points)),k=l==="cleaning"&&$?this.robotObstacles(y,$.points):[];n.push({id:r.id,floorId:y.id,rest:h,restHeading:-d,mode:l,room:$?.points??null,roomId:$?.id??null,obstacles:k,...c?{model:{type:r.type,w:r.w,d:r.d,h:r.h}}:{}})}return n}batteryText(e,t,n){let i=t?Number(e.states[t]?.state):Number.NaN,r=[];return Number.isFinite(i)&&r.push(`${ne(e,i,0)} %`),n!==null&&Math.abs(n)>=10&&r.push(`${n<0?"\u25B2":"\u25BC"} ${le(e,Math.abs(n))}`),r.join(" \xB7 ")}meterText(e,t){return t===null?"":Math.abs(t)<5?le(e,0):`${P(e,t<0?"energy_grid_export":"energy_grid_import")} ${le(e,Math.abs(t))}`}wallboxText(e,t,n){let i=t?e.states[t]:void 0,r=String(i?.state??"").toLowerCase(),s=xc(r),a=(n??0)>50||s.charging,l=i?.entity_id.startsWith("binary_sensor.")?r==="on":s.plugged,d=a?P(e,"wallbox_charging"):l?P(e,"wallbox_plugged"):i&&!Y(i)&&!i.entity_id.startsWith("binary_sensor.")?he(e,i):"",c=n!==null&&n>50?le(e,n):"";return[d,c].filter(Boolean).join(" \xB7 ")}stateFaces(e,t){let n=[],i=t.state_entity&&t.state_entity!=="none"&&t.state_entity2&&t.state_entity2!=="none"?[[t.state_entity,t.state_split==="top_bottom"?"bottom":"left"],[t.state_entity2,t.state_split==="top_bottom"?"top":"right"]]:[[t.state_entity,"all"]];for(let[r,s]of i){if(!r||r==="none")continue;let a=e.states[r];if(!a||Y(a)||!(He(a)||a.state==="home"||a.state==="occupied"||a.state==="on"))continue;let d=K(r)==="light"?We(a):null;n.push({part:s,color:d?d.color:[1,.71,.28],level:d?d.level:.85})}return n}carText(e,t,n){let i=s=>P(e,s);if(n||t.away!==null){let s=t.away?` \xB7 ${t.away}`:"";return`${i("car_away")}${s}`}let r=[];return t.soc!==null&&r.push(`${ne(e,t.soc,0)} %`),t.range!==null&&r.push(`${ne(e,t.range,0)} ${t.rangeUnit}`),t.charging?r.push(t.chargingW!==null?`\u26A1 ${le(e,t.chargingW)}`:`\u26A1 ${i("car_charging_short")}`):t.plugged&&r.push("\u{1F50C}"),t.locked!==null&&r.push(t.locked?"\u{1F512}":"\u{1F513}"),r.join(" \xB7 ")}ceilingAt(e,t,n){let r=e.rooms.find(l=>l.ceiling_height&&l.points.length>=3&&V([t,n],l.points))?.ceiling_height||e.height,s=this.building;if(!s||!Ss(s).some(l=>Yc(l,e.elevation+r)&&Ms(l,e.elevation)))return r;let a=Qc(s,t,n,e.elevation);return a===null?r:Math.max(.5,Math.min(r,a-e.elevation))}lampMarker(e,t,n,i){let r=i?e.states[i]:void 0,s=we(n.type),a=ec[n.type]??s?.light??"floor",l=t.rooms.some($=>$.points.length>=3&&V([n.x,n.z],$.points)),d=a==="strip"&&!l?st(t,n.x,n.z)+(n.mount_y??0):n.mount_y!=null&&!s?n.mount_y:s||a==="wall"||a==="strip"?ge(t,n):a==="table"?ni(t,n.x,n.z,n.h):a==="bollard"||a==="garden"?st(t,n.x,n.z):0,c=t.rooms.find($=>$.points.length>=3&&V([n.x,n.z],$.points)),u=this.ceilingAt(t,n.x,n.z),h=(s?s.mount==="ceiling":["ceiling","downlight","spot","panel","pendant","fan"].includes(a))&&n.mount_y==null,m=h?t.height-u:0,_=s&&h?Math.max(0,d-m):d,b=ei.has(n.type)&&n.mount_y!=null?Math.min(t.height,n.mount_y+ti(n.type,n.h)):Math.abs(m)>.01?u:void 0,f=b??t.height,y=s?s.mount==="ceiling"?Math.max(.5,_-.15):_+n.h+.2:{ceiling:f-.3,downlight:f-.25,spot:f-.35,panel:f-.25,pendant:Math.max(.6,f-n.h-.25),fan:Math.max(.6,f-n.h-.25),floor:_+n.h+.25,uplight:_+n.h+.25,table:_+n.h+.2,wall:_+n.h+.2,strip:n.upright?_+n.w+.15:Math.max(.3,_-.2),bollard:_+n.h+.25,garden:_+n.h+.25}[a];return{id:i??`lamp:${n.id}`,floorId:t.id,roomId:c?.id??null,x:n.x,z:n.z,y,icon:n.icon?nt(n.icon):sn("light"),name:n.name||(i?G(e,i):xe(e,n.type)),text:r?he(e,r):"",active:r?He(r):!1,unavailable:r?Y(r):!1,glow:r?ra(Tc(Mc(We(r,n.color_entity&&n.color_entity!=="none"?e.states[n.color_entity]:void 0),n.only_color),n.glow_color),n.glow_scale):null,lamp:a,glb:n.model??null,glbLit:n.m3d_lit??null,rotation:n.rotation,mirror:!!n.mirror,roll:n.tilt??0,upright:!!n.upright,rise:n.rise??0,fanSpeed:a==="fan"?fi(n.fan&&n.fan!=="none"?e.states[n.fan]:void 0):void 0,size:[n.w,n.d,n.h],base:_,top:b,pickable:!!i,furnitureId:n.id,pack:s?n.type:null,finish:s?n.finish??null:null,lightY:s?s.mount==="ceiling"?_:_+n.h*.85:void 0,effect:!!r&&r.state==="on"&&!n.glow_color&&Ic(r)&&typeof r.attributes.effect=="string"&&!/^(none|off|solid|static|normal|white|colou?r|rgb|manual|default|-|)$/i.test(r.attributes.effect.trim()),variant:n.variant,show:n.marker??void 0,fromFurniture:!0}}inOpenRoom(e){if(!this.roomId)return!1;if(e.roomId)return e.roomId===this.roomId;let t=this.building?.floors.find(i=>i.id===e.floorId),n=t?re(t).find(i=>i.id===this.roomId):void 0;return!!n&&V([e.x,e.z],n.points)}showPin(e){if(e.id.startsWith("lamp:"))return!1;if(this.furnish&&!e.fromFurniture)return!0;if(e.show==="never"||this.markerMode==="none")return!1;if(e.show==="active")return e.active;if(e.show==="always"||this.markerMode==="all")return!0;if(this.markerMode==="room")return this.inOpenRoom(e);if(e.lamp||e.model)return!1;let t=K(e.id);return t==="light"?!1:e.fromFurniture?(e.power??0)>=1||t==="media"&&e.active||!!e.energyDevice&&!!e.text:!0}openingTargets(){let e=new Map;for(let[t,n]of this.openingLinks??[]){if(n.lock&&!n.cover||ps(n.cover)){e.set(t,`opening:${t}`);continue}let i=n.cover??n.contact??n.tilt;i&&e.set(t,i)}return e}scheduleThumbs(e=600){clearTimeout(this.thumbTimer);let t=this.building?.floors.filter(i=>i.rooms.length).length??0;if(!this.floorThumbs||t<2||this.clean&&this._narrowStage){this._thumbs=[];return}let n=Math.max(e,this.thumbsAt+(this._low?8e3:4e3)-Date.now());this.thumbTimer=setTimeout(()=>{if(!(!this.viewer||this.dimmed&&this._thumbs.length)){if(document.hidden){this.scheduleThumbs(3e3);return}this.thumbsAt=Date.now(),this._thumbs=this.viewer.floorThumbnails(this.narrowThumbs?104:150,this.narrowThumbs?78:112)}},n)}get narrowThumbs(){return this._narrowStage}renderThumbs(){if(!this._thumbs.length||!this.building)return w;let e=new Map(this.building.floors.map(r=>[r.id,r.name])),t=[...this._thumbs].sort((r,s)=>(this.building.floors.find(a=>a.id===s.floorId)?.elevation??0)-(this.building.floors.find(a=>a.id===r.floorId)?.elevation??0)),n=this._thumbsCompact,i=()=>{this._thumbsCompact=!n;try{localStorage.setItem("maison3d.thumbs_compact",this._thumbsCompact?"1":"0")}catch{}};return p`<nav
      class="m3d-thumbs ${this.narrowThumbs?"m3d-thumbs-small":""} ${n?"m3d-thumbs-compact":""}"
      aria-label=${P(this.hass,"floors")}
    >
      <button
        class="m3d-thumbs-fold"
        title=${P(this.hass,n?"thumbs_show":"thumbs_fold")}
        aria-label=${P(this.hass,n?"thumbs_show":"thumbs_fold")}
        @click=${i}
      >
        ${n?"\u25B8":"\u25C2"}
      </button>
      <button
        class="m3d-thumb m3d-thumb-house"
        aria-pressed=${this.floorId===null}
        @click=${()=>this.fire("floor-tap",{floorId:null})}
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linejoin="round"
        >
          <path d="M3 11l9-7 9 7M5 10v10h14V10" />
        </svg>
        <span>${P(this.hass,"all_floors")}</span>
      </button>
      ${t.map(r=>p`<button
            class="m3d-thumb"
            aria-pressed=${this.floorId===r.floorId}
            @click=${()=>this.fire("floor-tap",{floorId:r.floorId})}
          >
            ${n?w:p`<img src=${r.url} alt="" />`}
            <span>${e.get(r.floorId)??""}</span>
          </button>`)}
    </nav>`}onDeviceHold(e,t,n){if(e.startsWith("opening:"))return this.onOpeningTap(e.slice(8),t,n,!0);if(/^(module|popup|trail|lamp):/.test(e))return this.onDeviceTap(e,t,n);if(e.startsWith("gangs:")){let r=this.building?.floors.flatMap(a=>a.furniture).find(a=>a.id===e.slice(6)),s=r?ri(r):[];s.length===1?this.onDeviceHold(s[0],t,n):this.onDeviceTap(e,t,n);return}if(this.ownDeviceAction(e,"hold"))return;if(this.ro){this.onDeviceTap(e,t,n);return}if(j("auto_pro")&&this.hass&&this.building)for(let r of this.building.floors)for(let s of r.furniture){if(s.type!=="parking"||!s.car)continue;let a=fo(this.hass,s);if([s.entity,s.car.device,...Object.values(a.entities)].filter(d=>!!d&&d!=="none").includes(e)){this._menu={entity:e,x:t,y:n,car:a};return}}let i=K(e);i==="light"||i==="cover"||i==="switch"||i==="fan"||i==="lock"||i==="camera"?this._menu={entity:e,x:t,y:n}:Ie(this,e)}onDeviceSwipe(e,t,n,i,r){let s=this.hass?.states[e];if(this.ro)return!1;if(t==="start"){if(!s||Y(s)||this.confirmSet.has(e))return!1;let l=K(e);if(l==="light"&&Ta(s).dim){let d=s.state==="on"?typeof s.attributes.brightness=="number"?Math.round(s.attributes.brightness/2.55):100:0;return this._swipe={entity:e,kind:"light",start:d,value:d,x:i,y:r},this.swipeFar=0,!0}if(l==="cover"&&Ia(s)){let d=s.attributes.current_position;return this._swipe={entity:e,kind:"cover",start:d,value:d,x:i,y:r},this.swipeFar=0,!0}return!1}let a=this._swipe;if(!a||a.entity!==e)return!1;if(t==="move"){this.swipeFar=Math.max(this.swipeFar,Math.abs(n));let l=Math.abs(n)<=Za?0:n-Math.sign(n)*Za,d=Math.round(Math.min(100,Math.max(0,a.start-l/220*100)));d!==a.value&&(this._swipe={...a,value:d});let c=performance.now();a.kind==="light"&&d!==a.start&&c-this.swipeSent>350&&(this.swipeSent=c,this.applySwipe())}else{if(clearTimeout(this.swipeTimer),this.swipeFar<=Za)return this._swipe=null,this.onDeviceTap(e,i,r),!0;a.value!==a.start&&this.applySwipe(),this.swipeTimer=setTimeout(()=>this._swipe=null,700)}return!0}applySwipe(){let e=this._swipe;!e||!this.hass||(e.kind==="light"?e.value<=0?this.hass.callService("light","turn_off",{entity_id:e.entity}):this.hass.callService("light","turn_on",{entity_id:e.entity,brightness_pct:e.value}):this.hass.callService("cover","set_cover_position",{entity_id:e.entity,position:e.value}))}goTo(e){if(this._find=null,e.kind==="room"){this.fire("room-tap",{floorId:e.floorId,roomId:e.roomId});return}this.floorId!==e.floorId&&this.fire("floor-tap",{floorId:e.floorId}),setTimeout(()=>this.viewer?.focus(e.floorId,e.x,e.z,e.y,e.entity),120)}renderBinInfo(){let e=this._binInfo,t=this.hass,n=e&&this.building?.floors.flatMap(c=>c.furniture).find(c=>c.id===e.furnitureId);if(!e||!t||!n)return w;let i=Nu(n,t,this.pickups),r=new Date;r.setHours(0,0,0,0);let s=c=>{let u=Math.round((c.getTime()-r.getTime())/864e5);return u===0?P(t,"bin_today"):u===1?P(t,"bin_tomorrow"):c.toLocaleDateString(t.language||void 0,{weekday:"short",day:"numeric",month:"numeric"})},a=n.name||P(t,`bin_kind_${n.bin_kind??"rest"}`),l=qs(n,t),d=c=>{c.stopPropagation(),typeof n.bin_out=="string"&&Ci(t,n.bin_out),clearTimeout(this.binInfoTimer),this.binInfoTimer=setTimeout(()=>this._binInfo=null,6e3)};return p`<div
      class="m3d-swipe m3d-info m3d-bin-info"
      style="left:${e.x}px;top:${e.y}px"
      @click=${()=>this._binInfo=null}
    >
      <span>🗑 ${a}</span>
      ${i.length?i.map(c=>p`<b
                  >${s(c.day)}${c.summary&&c.summary!==a?p` <small>· ${c.summary}</small>`:w}</b
                >`):p`<b>${P(t,"bin_none")}</b>`}
      ${Bu(n)&&!this.ro?p`<button
              class="m3d-bin-out ${l?"m3d-bin-out-on":""}"
              aria-pressed=${l}
              @click=${d}
            >
              ${l?P(t,"bin_out_done"):P(t,"bin_out_mark")}
            </button>`:l?p`<small>${P(t,"bin_out_done")}</small>`:w}
    </div>`}renderHousehold(){if(!this._household.length||!this.householdCard||!j("household")||this.panelOpen)return w;let e=()=>{this._hhFolded=!this._hhFolded,U0("maison3d.hhFolded",this._hhFolded)};return p`<div class="m3d-hh ${this._hhFolded?"m3d-hh-folded":""}">
      <button
        class="m3d-hh-head"
        aria-expanded=${!this._hhFolded}
        @click=${e}
      >
        🏠 ${P(this.hass,"hh_title")} <b>${this._household.length}</b>
      </button>
      ${this._hhFolded?w:this._household.map(t=>p`<button
                  class="m3d-hh-row ${t.hot?"m3d-hh-hot":""}"
                  ?disabled=${!t.entity}
                  @click=${()=>t.entity&&(this.ro?this.showInfo(t.entity,0,0):Ie(this,t.entity))}
                >
                  <span class="m3d-hh-icon"
                    ><ha-icon
                      icon=${`mdi:${t.icon}`}
                      style="--mdc-icon-size:18px"
                    ></ha-icon></span
                  ><span>${t.text}</span>
                </button>`)}
    </div>`}renderClock(){let e=!!this.prayers&&this.prayers!=="off"||!!this.m3dWeather,t=this.clock&&this.clock!=="off"?this.clock:e?"tr":this.clock,n=!!this.clock&&this.clock!=="off";if(!t||t==="off"||!this.hass)return this.clockTimer&&(clearInterval(this.clockTimer),this.clockTimer=void 0),w;this.clockTimer??=setInterval(()=>this._clockTick=Date.now(),3e4);let i=new Date(this.now()),r=(this.hass.language||"en").replace("_","-"),s=this.hass.config?.time_zone,a=l=>{try{return i.toLocaleString(r,s?{...l,timeZone:s}:l)}catch{return i.toLocaleString(r,l)}};return p`<div class="m3d-clock m3d-clock-${t}" aria-hidden="true">
      ${n?p`<b>${a({hour:"2-digit",minute:"2-digit",...vn(this.hass)})}</b><span>${a({weekday:"short",day:"numeric",month:"short"})}</span>`:w}
      ${this.m3dWeather?this.renderM3dWeatherLine():w}
      ${this.prayers&&this.prayers!=="off"?this.renderPrayers(i.getTime(),r,s):w}
    </div>`}m3dWeatherState(){if(!this.hass)return;let e=this.m3dWeatherEntity??Object.keys(this.hass.states).find(t=>t.startsWith("weather."));return e?this.hass.states[e]:void 0}m3dSyncWeather(){let e=this.viewer,t=this.m3dWeather?this.m3dWeatherState():void 0,n=t?Sh(t.state):"clear",i=Number(t?.attributes.wind_bearing??0)||0,r=Number(t?.attributes.wind_speed??0)||0,s=this.hass?.states["sun.sun"]?.state==="below_horizon",a=`${n}|${Math.round(i/15)}|${Math.round(r/5)}|${s}|${!!e}`;a!==this.m3dWxSig&&(this.m3dWxSig=a,e?.setMaisonWeather(this.m3dWeather?{kind:n,bearing:i,wind:r,night:s}:null),clearTimeout(this.m3dFlashTimer),n==="storm"&&this.m3dFlashLater())}m3dFlashLater(){this.m3dFlashTimer=setTimeout(()=>{!this.isConnected||!this.m3dWxSig.startsWith("storm")||(this._m3dFlash=!0,setTimeout(()=>this._m3dFlash=!1,180),this.m3dFlashLater())},4e3+Math.random()*9e3)}renderM3dWeatherLine(){let e=this.m3dWeatherState();if(!e||!this.hass)return w;let t={sunny:"\u2600\uFE0F","clear-night":"\u{1F319}",partlycloudy:"\u26C5",cloudy:"\u2601\uFE0F",fog:"\u{1F32B}\uFE0F",rainy:"\u{1F327}\uFE0F",pouring:"\u{1F327}\uFE0F",snowy:"\u{1F328}\uFE0F","snowy-rainy":"\u{1F328}\uFE0F",hail:"\u{1F328}\uFE0F",lightning:"\u26C8\uFE0F","lightning-rainy":"\u26C8\uFE0F",windy:"\u{1F4A8}","windy-variant":"\u{1F4A8}"},n=Number(e.attributes.temperature),i=String(e.attributes.temperature_unit??"\xB0C");return p`<div class="m3d-prayer-next">
      ${t[e.state]??"\u{1F321}\uFE0F"}
      ${Number.isFinite(n)?p`<b>${ne(this.hass,n,0)} ${i}</b>`:w}
    </div>`}m3dWake=()=>{clearTimeout(this.m3dIdleTimer),clearTimeout(this.m3dTourTimer),this.m3dTouring&&(this.m3dTouring=!1,this.fire("floor-tap",{floorId:null}));let e=this.m3dTour??0;e>0&&(this.m3dIdleTimer=setTimeout(()=>this.m3dTourStep(0),e*6e4))};m3dTourStep(e){let t=this.building;if(!t||this._m3dLook||this._walk)return this.m3dWake();let n=t.floors.flatMap(i=>i.rooms.filter(r=>r.points.length>=3).map(r=>({floorId:i.id,roomId:r.id})));if(n.length){if(this.m3dTouring=!0,e>=n.length){this.fire("floor-tap",{floorId:null}),this.m3dTourTimer=setTimeout(()=>this.m3dTourStep(0),15e3);return}this.fire("room-tap",n[e]),this.m3dTourTimer=setTimeout(()=>this.m3dTourStep(e+1),9e3)}}m3dCarStarted=!1;m3dRunningNow=new Map;m3dRunningNames(){let e=this.hass,t=this.building;if(!e||!t)return[];let n=[];for(let i of t.floors)for(let r of i.furniture)(r.type==="model3d"?this.m3dRunningNow.get(r.id):this.appliances.get(r.id)?.running)&&n.push(r.name||(r.entity&&r.entity!=="none"?G(e,r.entity):xe(e,r.type)));return n}m3dOpenNow(){let e=this.hass,t=this.building;if(!e||!t||!this.openingLinks)return[];let n=[];for(let i of t.floors)for(let r of i.openings){let s=this.openingLinks.get(r.id);if(!s)continue;let a=Ne(e,s,r.type);if(!a.sensed||!(ho(a,r.type)||a.tilt>.02||(a.tilt2??0)>.02))continue;let l=i.rooms.find(u=>u.id===r.room_id)?.name??"",d=s.contact??s.cover,c=P(e,r.type==="door"?"opening_door":r.type==="garage"?"opening_garage":"opening_window");n.push(d?G(e,d):`${l} \xB7 ${c}`)}return n}m3dCarAction(e){let t=this.hass,n=t.states[e];if(!n)return w;let i=e.split(".")[0],r=["on","open","opening","unlocked","armed_away","armed_home","armed_night"].includes(n.state);return p`<button class="m3d-car-btn ${r?"on":""}" @click=${()=>{i==="cover"?t.callService("cover","toggle",{entity_id:e}):i==="lock"?t.callService("lock",n.state==="locked"?"unlock":"lock",{entity_id:e}):i==="scene"||i==="script"?t.callService(i,"turn_on",{entity_id:e}):i==="button"||i==="input_button"?t.callService(i,"press",{entity_id:e}):t.callService("homeassistant","toggle",{entity_id:e})}}>
      <b>${G(t,e)}</b><small>${he(t,n)}</small>
    </button>`}renderM3dCar(){if(!this.m3dCar||!this.hass||!this.building)return w;let e=this.hass,t=this.m3dOpenNow(),n=this.m3dWeatherEntity??this.weatherEntityId??Object.keys(e.states).find(l=>l.startsWith("weather.")),i=n?e.states[n]:void 0,r=i?.attributes.temperature,s=new Date().toLocaleTimeString(e.language,{hour:"2-digit",minute:"2-digit"}),a=this.building.settings.m3d_car_actions??[];return p`<div class="m3d-car">
        <span class="m3d-car-time">${s}</span>
        ${i?p`<span class="m3d-car-wx">${typeof r=="number"?`${Math.round(r)}\xB0`:""} ${he(e,i)}</span>`:w}
        <button class="m3d-car-open ${t.length?"alert":""}" @click=${()=>this._m3dCarList=!this._m3dCarList}>
          ${t.length?`\u26A0 ${P(e,"m3d_car_open",{n:t.length})}`:`\u2713 ${P(e,"m3d_car_closed")}`}
        </button>
        ${(()=>{let l=this.m3dRunningNames();return l.length?p`<span class="m3d-car-run" title=${l.join(", ")}>⚙ ${P(e,"m3d_car_running",{n:l.length})}</span>`:w})()}
        <span class="m3d-car-actions">${a.map(l=>this.m3dCarAction(l))}</span>
      </div>
      ${this._m3dCarList&&t.length?p`<div class="m3d-car-list" @click=${()=>this._m3dCarList=!1}>${t.map(l=>p`<div>🔓 ${l}</div>`)}</div>`:w}`}renderM3dFlat(){return!this.viewer||this._m3dLook?w:p`<button
      class="m3d-flat-btn"
      aria-pressed=${this._m3dFlat}
      title=${P(this.hass,this._m3dFlat?"m3d_flat_off":"m3d_flat_on")}
      @click=${()=>this.m3dToggleFlat()}
    >
      ${this._m3dFlat?"3D":"2D"}
    </button>
    <button class="m3d-flat-btn m3d-snap-btn" title=${P(this.hass,"m3d_snapshot")} @click=${()=>this.m3dSnapshot()}>📸</button>
    <button class="m3d-flat-btn m3d-map-btn" title=${P(this.hass,"m3d_map")} @click=${()=>this._m3dMap=!0}>🗺</button>
    ${this._m3dMap?p`<div class="m3d-map-layer">
            <m3d-map .hass=${this.hass} .building=${this.building} .floorId=${this.floorId}></m3d-map>
            <button class="m3d-map-close" title=${P(this.hass,"m3d_flat_off")} @click=${()=>this._m3dMap=!1}>3D</button>
          </div>`:w}`}m3dSnapshot(){let e=this.viewer?.m3dSnapshot(3);if(!e)return;let t=document.createElement("a"),n=new Date().toISOString().slice(0,16).replace(/[-:T]/g,"");t.href=e,t.download=`maison3d-${this._m3dFlat?"plan":"vue"}-${n}.png`,document.body.appendChild(t),t.click(),t.remove()}m3dToggleFlat(){let e=this.viewer;if(e)if(this._m3dFlat=!this._m3dFlat,this._m3dFlat&&!this.floorId&&this.building?.floors.length){let t=[...this.building.floors].sort((n,i)=>Math.abs(n.elevation)-Math.abs(i.elevation))[0];this.fire("floor-tap",{floorId:t.id}),setTimeout(()=>this.viewer?.m3dFlat(this._m3dFlat),450)}else e.m3dFlat(this._m3dFlat)}m3dBattery(e,t,n){if(!this.m3dCameras||!n.id.startsWith("camera."))return n;let i=an(t).find(a=>a.p.entity_id===n.id);if(!i)return n;let r=vh(e,ca(e,i.p));if(r===null)return n;let s=wh(r,t.settings.m3d_battery_low??20,t.settings.m3d_battery_warn??40);return{...n,text:`${n.text?`${n.text} \xB7 `:""}\u{1F50B} ${Math.round(r)} %`,tone:s}}m3dDetectionPins(e,t){let n=[],i={person:"\u{1F9CD}",vehicle:"\u{1F697}",animal:"\u{1F43E}",motion:"\u3030",sound:"\u{1F50A}",ring:"\u{1F514}"};for(let{p:r,floor:s}of an(t))Ln(e,r).filter(l=>e.states[l.id]?.state==="on").forEach((l,d)=>{let c=e.states[l.id],u=ua(r,.9),h=c?.last_changed?new Date(c.last_changed).toLocaleTimeString(e.language,{hour:"2-digit",minute:"2-digit"}):"";n.push({id:`m3d-det:${l.id}`,floorId:s.id,roomId:null,x:u.x,z:u.z,y:Math.max(.4,(r.y??2.2)-.6+d*.45),icon:`<span style="font-size:15px">${i[l.kind]}</span>`,name:G(e,l.id),text:`${P(e,`m3d_det_${l.kind}`)}${h?` \xB7 ${h}`:""}`,tone:l.kind==="ring"||l.kind==="person"?"#cc5446":"#e0a030",active:!0,unavailable:!1,glow:null,full:!0,pin:!0})});return n}m3dTrailPins(){let e=Date.now();return this.m3dTrailPts.filter(n=>e-n.at<30*6e4).map((n,i)=>{let r=(e-n.at)/18e5,s=Math.max(.25,1-r);return{id:`m3d-trail:${n.id}:${n.at}`,floorId:n.floorId,roomId:null,x:n.x+(i%3-1)*.12,z:n.z,y:.25+i%4*.12,icon:'<span style="font-size:12px">\u2022</span>',name:P(this.hass,"m3d_trail"),text:new Date(n.at).toLocaleTimeString(this.hass.language,{hour:"2-digit",minute:"2-digit"}),tone:`rgba(255, 120, 60, ${s.toFixed(2)})`,active:!1,unavailable:!1,glow:null,full:!0,pin:!0}})}async m3dLoadTrail(){let e=this.hass,t=this.building;if(!e||!t||!this._m3dTrail)return;let n=kh(e,t);if(!n.size){this.m3dTrailPts=[];return}try{let i=await e.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-18e5).toISOString(),entity_ids:[...n.keys()],minimal_response:!0,no_attributes:!0});this.m3dTrailPts=$h(i,n)}catch{this.m3dTrailPts=[]}this.syncDevices(!0)}m3dToggleTrail(){this._m3dTrail=!this._m3dTrail,clearInterval(this.m3dTrailTimer),this._m3dTrail?(this.m3dLoadTrail(),this.m3dTrailTimer=setInterval(()=>{this.m3dLoadTrail()},6e4)):(this.m3dTrailPts=[],this.syncDevices(!0))}m3dToggleWall(){this._m3dWall=!this._m3dWall,this._m3dCamMenu=!1,clearInterval(this.m3dWallTimer),this._m3dWall&&(this.m3dWallTimer=setInterval(()=>{this.m3dWallTick++,this.requestUpdate()},5e3))}renderM3dWall(e=this._m3dWall,t){if(!e||!this.hass)return w;let n=an(this.building),i=Math.max(1,Math.ceil(Math.sqrt(n.length))),r=this.hass;return p`<div
        class="m3dw-wall"
        style="grid-template-columns:repeat(${i}, 1fr)"
      >
        ${n.map(({p:s,floor:a})=>{let d=r.states[s.entity_id]?.attributes.access_token,c=Ln(r,s).some(u=>r.states[u.id]?.state==="on");return p`<figure
            class=${c?"m3dw-wall-motion":""}
            @click=${()=>{t?t():this.m3dToggleWall(),this.m3dLookThrough(s,a)}}
          >
            ${d?p`<img src=${`/api/camera_proxy/${s.entity_id}?token=${encodeURIComponent(d)}&t=${this.m3dWallTick}`} alt="" @error=${u=>u.target.style.visibility="hidden"} @load=${u=>u.target.style.visibility=""} />`:w}
            <figcaption>
              ${s.name??G(r,s.entity_id)}${c?" \xB7 \u{1F534}":""}
            </figcaption>
          </figure>`})}
      </div>
      <button class="m3dw-wall-close" @click=${()=>t?t():this.m3dToggleWall()}>
        ✕
      </button>`}m3dDirect(){let e=this.hass,t=this.building;if(!e||!t)return;let n=t.settings,i=an(t),r=Date.now(),s=(()=>{let a=d=>{let c=`${e.states[d]?.state}|${e.states[d]?.last_changed??""}`,u=this.m3dSeen.get(d);return this.m3dSeen.set(d,c),u!==void 0&&u!==c},l=null;for(let d of yh(e,i))if(a(d.id)&&n.m3d_director_ring!==!1&&xh(e.states[d.id],r)){let c=i.find(u=>u.p===d.camera);c&&(l={camera:c.p,floor:c.floor})}for(let{p:d,floor:c}of i)for(let u of Ln(e,d))u.kind==="person"&&a(u.id)&&n.m3d_director_person&&e.states[u.id]?.state==="on"&&!l&&(l={camera:d,floor:c});return l})();!s||!this.m3dDirector||this._m3dLook&&!this.m3dDirected||(this.m3dDirected=!0,this.m3dLookThrough(s.camera,s.floor),clearTimeout(this.m3dDirectorTimer),this.m3dDirectorTimer=setTimeout(()=>{this.m3dDirected&&this._m3dLook&&this.m3dLookBack(),this.m3dDirected=!1},Math.max(10,n.m3d_director_back??30)*1e3))}m3dLookThrough(e,t){let n=this.viewer;if(!n)return;let i=this._m3dLook?.back??n.getView(),r=this._m3dLook?this._m3dLook.floorId:this.floorId;n.setFloor(t.id,!0),n.m3dLook({x:e.x,y:t.elevation+(e.y??2.2),z:e.z,rot:e.rotation??0,tilt:e.tilt??20,fov:e.fov&&e.fov<360?e.fov:90}),this._m3dCamMenu=!1,this._m3dLook={entity:e.entity_id,back:i,floorId:r,blend:.75,full:!1,ready:!1},setTimeout(()=>{let s=this._m3dLook;s&&s.entity===e.entity_id&&(this._m3dLook={...s,ready:!0})},950)}m3dLookBack(){this.m3dDirected=!1;let e=this._m3dLook;e&&(this._m3dLook=null,this.viewer?.setFloor(e.floorId,!0),this.viewer?.m3dLookEnd(e.back))}renderM3dCameras(){if(!this.hass||!this.m3dCameras&&!this._m3dLook)return w;let e=an(this.building);if(!e.length)return w;let t=a=>String(this.hass.states[a]?.attributes.friendly_name??a.replace("camera.","")),n=this._m3dLook,r=(n?this.hass.states[n.entity]:void 0)?.attributes.access_token,s=n&&r?`/api/camera_proxy_stream/${n.entity}?token=${encodeURIComponent(r)}`:"";return p`
      ${n&&n.ready&&s?p`<img
                class="m3d-look-img ${n.full?"m3d-look-full":""}"
                style="opacity:${n.full?1:n.blend}"
                src=${s}
                alt=""
                @error=${a=>a.target.style.visibility="hidden"}
              />
              <div class="m3d-look-bar">
                <b>📷 ${t(n.entity)}</b>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  .value=${String(n.blend)}
                  aria-label=${P(this.hass,"m3d_look_blend")}
                  @input=${a=>this._m3dLook={...n,blend:Number(a.target.value),full:!1}}
                />
                <button
                  @click=${()=>this._m3dLook={...n,full:!n.full}}
                >
                  ⛶
                </button>
                <button @click=${()=>this.m3dLookBack()}>
                  ${P(this.hass,"m3d_look_back")}
                </button>
              </div>`:w}
      ${n&&!s&&n.ready?p`<div class="m3d-look-bar"><b>📷 ${t(n.entity)}</b><button @click=${()=>this.m3dLookBack()}>${P(this.hass,"m3d_look_back")}</button></div>`:w}
      ${n||!this.m3dCameras?w:p`<button
                class="m3d-cam-btn"
                @click=${()=>this._m3dCamMenu=!this._m3dCamMenu}
                title=${P(this.hass,"m3d_cameras")}
              >
                📷
              </button>
              ${this._m3dCamMenu?p`<div class="m3d-cam-menu">
                      ${e.map(({p:a,floor:l})=>p`<button @click=${()=>this.m3dLookThrough(a,l)}>📷 ${a.name??t(a.entity_id)} <small>${l.name}</small></button>`)}
                      <button @click=${()=>this.m3dToggleWall()}>
                        🧱 ${P(this.hass,"m3d_wall")}
                      </button>
                      <button @click=${()=>this.m3dToggleTrail()}>
                        ${this._m3dTrail?"\u2705":"\u3030"}
                        ${P(this.hass,"m3d_trail")}
                      </button>
                    </div>`:w}`}
    `}renderPrayers(e,t,n){let i=Th(this.hass,this.prayerEntities,e);if(!i.length)return p`<span class="m3d-prayer-none"
        >🕌 ${P(this.hass,"m3d_prayers_none")}</span
      >`;let r=c=>{let u={hour:"2-digit",minute:"2-digit",...vn(this.hass)};try{return new Date(c).toLocaleTimeString(t,n?{...u,timeZone:n}:u)}catch{return new Date(c).toLocaleTimeString(t,u)}},s=c=>P(this.hass,`m3d_prayer_${c}`),a=i[0],l=p`<div class="m3d-prayer-next">
      🕌 <b>${s(a.key)}</b> ${r(a.at)}
      <em
        >${P(this.hass,"m3d_prayer_in")}
        ${Ih(a.at-e)}</em
      >${a.iqama?p` · ${P(this.hass,"m3d_prayer_iqama")} ${r(a.iqama)}`:w}
    </div>`;if(this.prayers!=="all")return l;let d=[...i].sort((c,u)=>$o.indexOf(c.key)-$o.indexOf(u.key));return p`${l}
      <div class="m3d-prayer-list">
        ${d.map(c=>p`<span class=${c===a?"m3d-prayer-on":""}>${s(c.key)} ${r(c.at)}${c.iqama?p` <small>(${r(c.iqama)})</small>`:w}</span>`)}
      </div>`}renderAlerts(){let e=this.building;if(!this._alerts.length||!e)return w;let t=this._alerts.slice(0,3);return p`<div class="m3d-alert-banner" role="alert">
      ${t.map(n=>p`<button class="m3d-alert m3d-alert-${n.kind}" title=${Rt(this.hass,e,n)} @click=${()=>this.jumpTo(n)}>${Rt(this.hass,e,n)}</button>`)}
      ${this._alerts.length>3?p`<span class="m3d-alert-more">+${this._alerts.length-3}</span>`:w}
    </div>`}renderScenes(){let e=this.building;if(!this.scenes||!this.roomId||this.panelOpen||!e||!this.hass||this.ro)return w;let t=e.floors.flatMap(r=>re(r)).find(r=>r.id===this.roomId),n=t?ye(this.hass,t.area_id).filter(r=>K(r)==="scene"||K(r)==="script").slice(0,6):[];if(!n.length)return w;let i=t?.area_id?this.hass.areas?.[t.area_id]?.name:void 0;return p`<div class="m3d-scenes">
      ${n.map(r=>p`<button class="m3d-chip" aria-pressed=${this._sceneFired===r} @click=${()=>this.runScene(r)}>${G(this.hass,r,i)}</button>`)}
    </div>`}async syncPets(){let e=this.building,t=this.viewer,n=e?.settings.pets?.on!==!1&&this.petsOn!==!1,i=n?e?.settings.pets?.list??[]:[],r=n&&!!e?.floors.some(s=>s.furniture.some(a=>/:aquarium(_large)?$/.test(a.type)));if(!t||!e||!j("fun_pets")||!i.length&&!r){this.pets?.dispose(),this.pets=null,this.petsFor=null;return}if(this.pets){this.petsFor!==e&&(this.petsFor=e,this.pets.update(e,i));return}if(!this.petsLoading){this.petsLoading=!0;try{let[s,a]=await Promise.all([Ea(),Ho()]),l=await a.loadWalk();if(!this.viewer||this.pets)return;this.petsFor=this.building,this.pets=s.startPets({lib:a.funLib,FloorMap:l.FloorMap,viewer:this.viewer,building:this.building,pets:this.building?.settings.pets?.on!==!1&&this.petsOn!==!1?this.building?.settings.pets?.list??[]:[],night:()=>this.hass?.states["sun.sun"]?.state==="below_horizon",base:(d,c)=>ge(d,c),closedDoors:()=>{let d=new Set,c=this.hass?.states??{};for(let u of this.building?.floors??[])for(let h of u.openings)h.type==="door"&&h.contact&&c[h.contact]?.state==="off"&&d.add(h.id);return d}})}catch(s){console.error("NeonPlan 3D: the pets failed to load",s)}finally{this.petsLoading=!1}}}async syncGhost(){let e=this.building,t=!!e&&j("fun_halloween")&&e.settings.halloween?.ghost!==!1&&this.ghostOn!==!1;if(!this.viewer||!t){this.ghost?.dispose(),this.ghost=null;return}if(this.ghost){this.ghost.update(e);return}if(!this.ghostLoading){this.ghostLoading=!0;try{let[n,i]=await Promise.all([Ea(),Ho()]);if(!this.viewer||this.ghost||!this.building)return;this.ghost=n.startGhost({lib:i.funLib,viewer:this.viewer,building:this.building,night:()=>this.hass?.states["sun.sun"]?.state==="below_horizon"})}catch(n){console.error("NeonPlan 3D: the ghost failed to load",n)}finally{this.ghostLoading=!1}}}walkHere(){this.startWalk()}async startWalk(){jt("walk");let e=this.building,t=this.viewer;if(!e||!t||this._walk)return;let n=this.roomId,i=e.floors.filter(h=>h.rooms.some(m=>m.points.length>=3)),s=(n?i.find(h=>h.rooms.some(m=>m.id===n)):void 0)??i.find(h=>h.id===this.floorId)??[...i].sort((h,m)=>Math.abs(h.elevation)-Math.abs(m.elevation))[0];if(!s)return;let a=await(await Ho()).loadWalk();this._walk={room:null,hint:!0},this.walkChanged(!0),await this.updateComplete;let l=this.renderRoot.querySelector(".m3d-walk-surface");if(!l)return;t.setFloor(s.id,!1),t.setWallMode("auto");let d=new a.FloorMap(e,s),c=n?s.rooms.find(h=>h.id===n):void 0,u;if(c){let h=d.freeNear(Ae(c.points));u={x:h[0],z:h[1],yaw:d.openYaw(h,null,V(h,c.points)?c.points:null),pitch:-.05}}this.walker=new a.WalkCamera(t,d,l,{start:u,onRoom:h=>{this.walkRoomPts=h?.points??null,this._walk&&(this._walk={...this._walk,room:h?.name??null}),this.syncDevices(!0)}}),this.walkKeys=h=>{h.key==="Escape"&&this.stopWalk()},window.addEventListener("keydown",this.walkKeys),setTimeout(()=>{this._walk&&(this._walk={...this._walk,hint:!1})},9e3)}walkChanged(e){this.dispatchEvent(new CustomEvent("walk-change",{detail:{walking:e},bubbles:!0,composed:!0}))}stopWalk(){if(!this.walker&&!this._walk)return;this.walker?.dispose(),this.walker=null,this.walkKeys&&window.removeEventListener("keydown",this.walkKeys),this.walkKeys=null,this._walk=!1,this.walkRoomPts=null,this.walkChanged(!1);let e=this.viewer;e&&(e.setWallMode(this.wallMode),e.setFloor(this.floorId,!0)),this.syncDevices(!0)}renderWalk(){if(!this.walkable||this.ro||!this.building||!this.hass)return w;let e=r=>P(this.hass,r);if(!this._walk&&this.panelOpen)return w;if(!this._walk)return p`<button
        class="m3d-walk-btn"
        title=${e("walk_start")}
        aria-label=${e("walk_start")}
        @click=${()=>{this.startWalk()}}
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="13" cy="4.5" r="1.8" />
          <path
            d="m9 20 2.5-6 2.5 2.5V21M7.5 11l3-3.5 3.5 1.5 2 3.5M11.5 14l1-5"
          />
        </svg>
        <span>${e("walk_title")}</span>
      </button>`;let t=this._walk,n=null,i=(r,s)=>{if(!n)return;let a=44,l=r.clientX-n.cx,d=r.clientY-n.cy,c=Math.hypot(l,d);c>a&&([l,d]=[l/c*a,d/c*a]),s.firstElementChild.style.transform=`translate(${l}px, ${d}px)`,this.walker?.setStick({x:l/a,y:d/a})};return p`<div class="m3d-walk-surface"></div>
      <div class="m3d-walk-top">
        <span class="m3d-walk-room">🚶 ${t.room??e("walk_title")}</span>
        <button class="m3d-walk-exit" @click=${()=>this.stopWalk()}>
          ✕ ${e("walk_end")}
        </button>
      </div>
      ${t.hint?p`<div class="m3d-walk-hint">${e("walk_hint")}</div>`:w}
      <div
        class="m3d-walk-stick"
        @pointerdown=${r=>{let s=r.currentTarget,a=s.getBoundingClientRect();n={id:r.pointerId,cx:a.left+a.width/2,cy:a.top+a.height/2},s.setPointerCapture(r.pointerId),i(r,s)}}
        @pointermove=${r=>i(r,r.currentTarget)}
        @pointerup=${r=>{n=null,r.currentTarget.firstElementChild.style.transform="",this.walker?.setStick(null)}}
        @pointercancel=${r=>{n=null,r.currentTarget.firstElementChild.style.transform="",this.walker?.setStick(null)}}
      >
        <span></span>
      </div>`}openFind(){this._find=""}renderFind(){let e=this.building;if(!e||!this.hass)return w;if(this._find===null)return p`<button
        class="m3d-find-btn"
        title=${P(this.hass,"find")}
        aria-label=${P(this.hass,"find")}
        @click=${()=>this._find=""}
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
      </button>`;let t=xm(this.findIndex??=sr(this.hass,e),this._find);return p`<div class="m3d-find ${this.clean?"m3d-find-up":""}">
      <input
        type="search"
        placeholder=${P(this.hass,"find_placeholder")}
        .value=${this._find}
        @input=${n=>this._find=n.target.value}
        @keydown=${n=>{n.key==="Escape"&&(this._find=null),n.key==="Enter"&&t[0]&&this.goTo(t[0])}}
      />
      <button
        class="m3d-find-close"
        aria-label=${P(this.hass,"close")}
        @click=${()=>this._find=null}
      >
        ✕
      </button>
      ${this._find.trim()?p`<div class="m3d-find-list">
              ${t.length?t.map(n=>p`<button @click=${()=>this.goTo(n)}>
                          <span class="m3d-find-icon"
                            ><svg
                              viewBox="0 0 24 24"
                              width="16"
                              height="16"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="1.8"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path
                                d=${n.icon?Dn(n.icon):"M4 10l8-6 8 6v10H4z"}
                              /></svg
                          ></span>
                          <span
                            ><b>${n.name}</b
                            >${n.where?p`<small>${n.where}</small>`:w}</span
                          >
                        </button>`):p`<p>${P(this.hass,"find_none")}</p>`}
            </div>`:w}
    </div>`}renderCentral(){let e=this.building,t=this.hass;if(!e||!t||!this.central||this._find!==null||this.ro)return w;let n=(f,y)=>P(t,f,y),i=p`<button
      class="m3d-central-btn ${this._central?"m3d-central-on":""}"
      title=${n("central")}
      aria-label=${n("central")}
      aria-expanded=${this._central}
      @click=${()=>{this._central=!this._central,this._armed=null}}
    >
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        stroke-width="1.9"
        stroke-linejoin="round"
      >
        <path
          d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"
        />
      </svg>
    </button>`;if(!this._central)return i;let r=this.floorId?e.floors.find(f=>f.id===this.floorId):void 0,s=r?[r]:e.floors,a=s.flatMap(f=>In(t,f).lights),l=s.flatMap(f=>In(t,f).covers),d=a.filter(f=>t.states[f]?.state==="on").length,c=!r,u=(f,y,$,k)=>{if(k.length){if(c&&this._armed!==f){this._armed=f,clearTimeout(this.armTimer),this.armTimer=setTimeout(()=>this._armed=null,3500);return}if(this._armed=null,y==="cover"&&($==="open_cover"||$==="close_cover")){for(let v of di(t,k,$==="open_cover"?"open":"close"))t.callService("cover",v.service,v.data);return}t.callService(y,$,{entity_id:k})}},h=(f,y,$,k,v)=>p`<button
        class="m3d-btn ${this._armed===f?"m3d-central-armed":""}"
        ?disabled=${!v.length}
        @click=${()=>u(f,$,k,v)}
      >
        ${this._armed===f?n("central_sure"):n(y)}
      </button>`,m=(e.settings.favorites??[]).filter(f=>t.states[f]),_=this.buttons??e.settings.buttons??[],b=cn()?$a(this.sceneHost(t,e)):[];return p`${i}
      <div class="m3d-central" role="dialog" aria-label=${n("central")}>
        <div class="m3d-central-top">
          <b>${r?r.name:n("central_house")}</b>
          <button
            class="m3d-btn m3d-central-gear"
            title=${n("view_settings")}
            aria-label=${n("view_settings")}
            @click=${()=>{this._central=!1,this._settingsOpen=!0}}
          >
            ⚙ ${n("view_settings")}
          </button>
        </div>
        ${b.length?p`<div class="m3d-central-favs">
                ${b.map(f=>p`<button
                      class="m3d-chip"
                      @click=${()=>{this._central=!1,this._sheet={id:f.id,floorId:null,roomId:null}}}
                    >
                      <span aria-hidden="true">${f.icon}</span> ${f.title}
                    </button>`)}
              </div>`:w}
        <div class="m3d-central-row">
          <span
            >${n("central_lights")}${a.length?p` <small>${d}/${a.length}</small>`:w}</span
          >
          ${h("lights_on","central_on","light","turn_on",a.filter(f=>t.states[f]?.state==="off"))}
          ${h("lights_off","central_off","light","turn_off",a.filter(f=>t.states[f]?.state==="on"))}
        </div>
        ${l.length?p`<div class="m3d-central-row">
                <span
                  >${n("central_covers")} <small>${l.length}</small></span
                >
                ${h("covers_open","central_open","cover","open_cover",l)}
                ${h("covers_close","central_close","cover","close_cover",l)}
              </div>`:w}
        <b>${n("central_favorites")}</b>
        ${m.length?p`<div class="m3d-central-favs">
                ${m.map(f=>{let[y,$]=at(f),k=t.states[f],v=y==="homeassistant"&&k?.state==="on";return p`<button
                    class="m3d-chip"
                    aria-pressed=${v||this._sceneFired===f}
                    ?disabled=${Y(k)}
                    @click=${()=>{t.callService(y,$,{entity_id:f}),this._sceneFired=f,setTimeout(()=>this._sceneFired=null,600)}}
                  >
                    ${G(t,f)}
                  </button>`})}
              </div>`:_.length?w:p`<p class="m3d-central-hint">
                  ${n("central_no_favorites")}
                </p>`}
        ${_.length?p`<div class="m3d-central-favs">
                ${_.map(f=>p`<button
                      class="m3d-chip m3d-own-btn"
                      aria-pressed=${K0(t,f)}
                      @click=${y=>{ys(t,y.currentTarget,f),f.action!=="service"&&(this._central=!1)}}
                    >
                      ${f.icon?p`<ha-icon .icon=${f.icon.startsWith("mdi:")?f.icon:`mdi:${f.icon}`}></ha-icon>`:w}${f.label}
                    </button>`)}
              </div>`:w}
      </div>`}maybeFlyIn(e=!1){let t=this.viewer,n=this.hass?.config?.latitude,i=this.hass?.config?.longitude;!t||!e&&(this.flownIn||!this.building?.settings.flyin)||this.walkable===!1||this.ro||this._low||typeof n!="number"||typeof i!="number"||matchMedia("(prefers-reduced-motion: reduce)").matches||(this.flownIn=!0,t.flyInStart(),this._flyIn={lat:n,lon:i})}flownIn=!1;renderFlyIn(){let e=this._flyIn;return e?p`<m3d-flyin
      .lat=${e.lat}
      .lon=${e.lon}
      @flyin-dive=${t=>this.viewer?.flyInLand(t.detail.fast)}
      @flyin-done=${()=>this._flyIn=null}
    ></m3d-flyin>`:w}mediaCardUp(e,t){let n=e.states[t];if(!n||K(t)!=="media")return!1;if(!this.ro&&(this.mediaGrace.get(t)?.until??0)>Date.now()&&Y(n))return!0;let i=[n.attributes.media_title,n.attributes.app_name,n.attributes.source].some(r=>typeof r=="string"&&!!r.trim());return!Y(n)&&(n.state==="playing"||n.state==="paused"&&i&&this.pausedRecently(n))}pausedRecently(e){let t=Date.parse(e.last_changed??"");if(!Number.isFinite(t))return!0;let n=t+N0-Date.now();if(n<=0)return!1;let i=Date.now()+n+500;return(!this.pausedTimer||i<this.pausedDue)&&(clearTimeout(this.pausedTimer),this.pausedDue=i,this.pausedTimer=setTimeout(()=>{this.pausedTimer=void 0,this.syncDevices(!0)},n+500)),!0}pausedTimer;pausedDue=0;renderEye(){if(!this.cleanButton||!this.hass||this._find!==null&&!this.clean)return w;let e=P(this.hass,this.clean?"controls_show":"controls_hide");return p`<button
      class="m3d-eye ${this.clean?"m3d-eye-clean":""}"
      title=${e}
      aria-label=${e}
      aria-pressed=${this.clean}
      @click=${()=>this.dispatchEvent(new CustomEvent("clean-toggle",{bubbles:!0,composed:!0}))}
    >
      ${this.clean?Te`<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 6a9.8 9.8 0 0 1 9 6 9.8 9.8 0 0 1-9 6 9.8 9.8 0 0 1-9-6 9.8 9.8 0 0 1 9-6m0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8m0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4" /></svg>`:Te`<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M2.4 3.8 3.8 2.4l17.8 17.8-1.4 1.4-3.3-3.3A10.5 10.5 0 0 1 12 19a9.8 9.8 0 0 1-9-6 10.3 10.3 0 0 1 3.6-4.3L2.4 3.8M12 7a4 4 0 0 1 4 4c0 .5-.1 1-.3 1.5l-5.2-5.2c.5-.2 1-.3 1.5-.3m-4 4a4 4 0 0 0 5.5 3.7l-5.2-5.2c-.2.5-.3 1-.3 1.5m4-7a9.8 9.8 0 0 1 9 6 10 10 0 0 1-2.6 3.6l-1.4-1.4A8 8 0 0 0 18.8 12 8 8 0 0 0 9.6 7.2L8 5.6A10.3 10.3 0 0 1 12 4" /></svg>`}
    </button>`}renderMic(){let e=this.hass;if(!this.voice||!e||this.ro||this._walk)return w;let t=this._voice,n=t?.phase==="wait"||t?.phase==="listen",i=P(e,"voice_button"),r=this.cleanButton&&!(this._find!==null&&!this.clean)?this.clean?56:100:56;return p`<button
        class="m3d-mic ${t?.phase==="listen"?"m3d-mic-on":""}"
        style="left:${r}px"
        title=${i}
        aria-label=${i}
        ?disabled=${n}
        @click=${()=>{this.onMic()}}
      >
        ${Te`<svg viewBox="0 0 24 24" width="28" height="28"><path fill="currentColor" d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3m7 9c0 3.5-2.6 6.4-6 6.9V21h-2v-3.1c-3.4-.5-6-3.4-6-6.9h2a5 5 0 0 0 10 0h2Z" /></svg>`}
      </button>
      ${t?p`<div class="m3d-mic-say ${t.phase==="error"?"m3d-mic-err":""}" style="left:${r}px">${t.text}</div>`:w}`}sayVoice(e,t){this._voice={phase:e,text:t},clearTimeout(this.voiceTimer),(e==="done"||e==="error")&&(this.voiceTimer=setTimeout(()=>this._voice=null,e==="error"?9e3:6e3))}async onAsk(e){let t=this.hass,n=this.building;if(!t||!n)return;let i=(this.screen??"").trim().toLowerCase();if(e.screen&&e.screen.trim().toLowerCase()!==i)return;if(e.show_rooms){(!e.admins_only||t.user?.is_admin)&&this.showRooms(n,e.show_rooms);return}let r=null;try{let s=await mt();r=await this.handleSentence(t,n,s,e.text,e.speak),r===null&&this.sayVoice("error",P(t,"voice_none"))}catch(s){this.sayVoice("error",P(t,"voice_error",{msg:String(s?.message??s)}))}try{await od(t,e.ask_id,r??"",r!==null)}catch{}}async onAnnounce(e){let t=this.hass;if(!t)return;let n=(this.screen??"").trim().toLowerCase();if(!(e.screens.length&&!e.screens.some(i=>i.trim().toLowerCase()===n))&&!Mp.has(e.id)){Mp.add(e.id),this._announce=e.message,clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>this._announce=null,12e3);try{await Z0(),await(await mt()).speak(t,e.message,ot())}catch{}}}onReload(e){e.plan&&e.plan!==(this.planId??fe)||e.templates.length&&!(this.template&&e.templates.includes(this.template))||Tp.has(e.id)||(Tp.add(e.id),!(Date.now()-(window.fp3dReloadSent??0)<15e3)&&(this._announce=P(this.hass,"screen_reloading"),setTimeout(()=>location.reload(),500+Math.random()*4e3)))}openRoom(e){if(!this.roomId)return null;for(let t of e.floors){let n=re(t).find(i=>i.id===this.roomId);if(n)return{floor:t,room:n}}return null}async roomAction(e,t,n){let i=()=>bh(t.floors,this.voiceArea??Na()),r=c=>{let u=t.floors.find(m=>m.id===c.floorId),h=u&&re(u).find(m=>m.id===c.roomId);return u&&h?{floor:u,room:h}:null},s=n.room==="there"?this.openRoom(t):n.room==="here"?i():n.room?r(n.room):i()??this.openRoom(t);if(!s)return P(e,n.room==="there"?"voice_noroom_open":"voice_noroom");let a=s.room.name,l=async c=>{await Promise.all(c.map(u=>e.callService(u.domain,u.service,u.data)))};if(n.action==="clean"){let c=Wi(e,s.room);return c?(await l([c]),P(e,"voice_clean_started",{room:a})):P(e,"voice_clean_none",{room:a})}let d=Li(e,s.floor,s.room);return d.length?(await l(d),P(e,"voice_off_done",{room:a,n:Oi(d)})):P(e,"voice_off_nothing",{room:a})}async onMic(){let e=this.hass,t=this.building;if(!e||!t||this._voice?.phase==="wait"||this._voice?.phase==="listen")return;clearTimeout(this.voiceTimer);let n=(r,s)=>this.sayVoice(r,s);n("wait","\u2026"),this.tourToken++;let i;try{let r=window.AudioContext??window.webkitAudioContext;i=new r,i.resume().catch(()=>{})}catch{i=void 0}try{let r=await mt(),s=await r.listenOnce(e,()=>n("listen",P(e,"voice_listen")),ot(),i);if(!s){n("error",P(e,"voice_none"));return}if(await this.handleSentence(e,t,r,s,!0)!==null)return;n("wait",`\u201C${s}\u201D \u2026`);let a=this.voiceArea??Na(),l=s,d=this.openRoom(t);d?.room.area_id&&r.saysThere(s,e.language)&&(a=d.room.area_id,l=r.withoutThere(s,e.language));let c=await r.converse(e,l,a);n("done",c?`\u201C${s}\u201D \u2013 ${c}`:`\u201C${s}\u201D`)}catch(r){let s=r,a=s?.message==="no_pipeline"?"voice_no_pipeline":s?.message==="silent"?"voice_silent":s?.name==="NotAllowedError"||s?.name==="SecurityError"||!window.isSecureContext?"voice_denied":null;n("error",a?P(e,a):P(e,"voice_error",{msg:String(s?.message??s?.name??r)}))}}async handleSentence(e,t,n,i,r){let s=(u,h)=>this.sayVoice(u,h),a=this.replay?null:this.styleSentence(i);if(a)return s("done",`\u201C${i}\u201D \u2013 ${a}`),r&&n.speak(e,a,ot()),a;let{devices:l,items:d}=this.spokenDevices(e,t,n.SYNONYMS),c=this.replay?null:n.roomIntent(i,t,e.language,u=>u.area_id?e.areas?.[u.area_id]?.name:null);if(c){let u=await this.roomAction(e,t,c);return s("done",`\u201C${i}\u201D \u2013 ${u}`),r&&n.speak(e,u,ot()),u}{let u=n.showTarget(i,t,l,b=>b.area_id?e.areas?.[b.area_id]?.name:null);if(u){let b=u.kind==="house"?P(e,"all_floors"):u.kind==="cameras"?P(e,"camera_wall_title"):u.name;if(s("done",`\u201C${i}\u201D \u2192 ${b}`),this.directing.touch(Date.now()),u.kind==="cameras")j("camera_cockpit")?this.dispatchEvent(new CustomEvent("camera-wall-open",{bubbles:!0,composed:!0})):this._proHint="camera_cockpit";else if(u.kind==="device"){let f=d.get(u.id);u.camera&&u.entity&&j("camera_cockpit")?this.lookThrough(u.entity):f&&this.goTo(f)}else u.kind==="house"?this.fire("floor-tap",{floorId:null}):u.kind==="floor"?this.fire("floor-tap",{floorId:u.floorId}):(this.floorId!==u.floorId&&this.fire("floor-tap",{floorId:u.floorId}),setTimeout(()=>this.fire("room-tap",{floorId:u.floorId,roomId:u.roomId}),60));return P(e,"voice_showing",{name:b})}let h=await e.callWS({type:"maison3d/locate/ask",text:i,language:e.language}).catch(()=>null);if(h)return s("done",`\u201C${i}\u201D \u2013 ${h.text}`),h.rooms.length&&(!h.admins_only||e.user?.is_admin)&&this.showRooms(t,h.rooms),r&&n.speak(e,h.text,ot()),h.text;let m=this.moduleHost(e,t,n.SYNONYMS,b=>n.showTarget(b,t,l,f=>f.area_id?e.areas?.[f.area_id]?.name:null)),_=await Sm(i,m);if(_){s("done",_.text?`\u201C${i}\u201D \u2013 ${_.text}`:`\u201C${i}\u201D`),this.directing.touch(Date.now()),_.highlight?.length&&this.viewer?.flashDevices(_.highlight);let b=_.focus,f=_.spoken??_.text??"";if(_.tour?.length){let y=r&&_.speak!==!1?k=>n.speak(e,k,ot()):null,$=_.spoken??_.text;return $&&y&&await y($),this.runTour(_.tour,t,d,y),f}if(b?.roomId&&b.floorId)this.floorId!==b.floorId&&this.fire("floor-tap",{floorId:b.floorId}),setTimeout(()=>this.fire("room-tap",{floorId:b.floorId,roomId:b.roomId}),60);else if(b?.floorId&&!b.entity&&!b.furnitureId)this.fire("floor-tap",{floorId:b.floorId});else if(b?.entity||b?.furnitureId){let y=d.get(b.entity??`furniture:${b.furnitureId}`);y&&this.goTo(y)}return _.text&&_.speak!==!1&&r&&n.speak(e,_.text,ot()),f}}return null}spokenDevices(e,t,n){let i=this.findIndex??=sr(e,t),r=new Map(t.floors.flatMap(u=>re(u).map(h=>[h.id,h.name]))),s=[],a=[],l=new Map;for(let u of i)u.kind==="device"&&u.entity&&l.set(u.entity,u);let d=new Set;for(let u of t.floors){let h=re(u);for(let m of u.furniture){if(X0.has(m.type))continue;let _=this.furnitureLinks.get(m.id),b=_?.entity??_?.power??null,f=b??`furniture:${m.id}`,y=h.find(I=>I.points.length>=3&&V([m.x,m.z],I.points)),$=xe(e,m.type),k=[m.name,...m.aliases??[],$,b?G(e,b):null,...n[m.type]??[]].filter(I=>!!I),v=m.name||(b?G(e,b):$);s.push({id:f,entity:b,name:v,names:k,room:y?.name??"",camera:!!b&&K(b)==="camera"});let g=(m.type==="plant"||Gs(m.type))&&!!m.moisture&&m.moisture!=="none",x=Xs(_?.entity?e.states[_.entity]:void 0,_?.power?ue(e.states[_.power]):null,typeof m.run_w=="number"&&m.run_w>0?m.run_w:10),S=j("household")&&typeof m.remaining=="string"&&m.remaining!=="none"&&!x?Ys(e.states[m.remaining]):null;a.push({id:f,entity:b,name:v,names:k,room:y?.name??"",floorId:u.id,roomId:y?.id??null,power:_?.power??null,type:m.type,remaining:S,thirsty:g&&j("household")?Zs(m,e):null}),b?d.add(b):l.set(f,{kind:"device",name:v,where:"",floorId:u.id,roomId:y?.id??null,entity:null,icon:null,x:m.x,z:m.z,y:Math.min(u.height-.3,Math.max(.5,m.h))})}}let c=new Map(t.floors.flatMap(u=>u.placements.map(h=>[h.entity_id,h])));for(let[u,h]of l){if(d.has(u)||u.startsWith("furniture:"))continue;let m=h.roomId&&r.get(h.roomId)||"",_=c.get(u),b=[_?.name,..._?.aliases??[],h.name].filter(f=>!!f);s.push({id:u,entity:u,name:h.name,names:b,room:m,camera:K(u)==="camera"}),a.push({id:u,entity:u,name:h.name,names:b,room:m,floorId:h.floorId,roomId:h.roomId,power:null,type:"device"})}return{devices:s,items:l,spoken:a}}lockMarkers(e,t){let n=[];for(let i of t.floors)for(let r of i.openings){let s=this.openingLinks?.get(r.id)?.lock;if(!s)continue;let a=this.openingSpot(t,r.id,!0);if(!a)continue;let l=e.states[s];n.push({id:s,floorId:i.id,roomId:r.room_id,x:a.x,z:a.z,y:Math.min(a.y+.35,1.5),icon:sn("lock"),name:G(e,s),text:l?he(e,l):"",active:!!l&&(l.state==="unlocked"||l.state==="open"||l.state==="unlocking"),unavailable:!l||Y(l),glow:null,full:!0,fromFurniture:!1})}return n}openingSpot(e,t,n=!1){for(let i of e.floors){let r=i.openings.find($=>$.id===t);if(!r)continue;let s=$s(r,i.rooms,i.walls??[]);if(!s)return null;let a=s.room.points,l=a[s.edge],d=a[(s.edge+1)%a.length],c=Math.hypot(d[0]-l[0],d[1]-l[1])||1,u=[(d[0]-l[0])/c,(d[1]-l[1])/c],m=Le(a)>0!==Kc(r,i.rooms,i.walls??[],e.settings.wall_interior)?[-u[1],u[0]]:[u[1],-u[0]],_=r.offset;if(n){let $=u[0]*m[1]-u[1]*m[0]>0;_=r.offset-r.width/2+Xd(r,r.hinge==="left"===$)}let[b,f]=Pn(s.room,s.edge,_),y=1/0;for(let $=0;$<a.length;$++){if($===s.edge)continue;let k=a[$],v=[a[($+1)%a.length][0]-k[0],a[($+1)%a.length][1]-k[1]],g=v[0]*m[1]-v[1]*m[0];if(Math.abs(g)<1e-9)continue;let x=(v[0]*(k[1]-f)-v[1]*(k[0]-b))/g,S=(m[0]*(k[1]-f)-m[1]*(k[0]-b))/g;x>.05&&S>=0&&S<=1&&(y=Math.min(y,x))}return{floorId:i.id,x:b+m[0]*.2,z:f+m[1]*.2,y:Math.max(.5,r.sill+r.height/2),theta:Math.atan2(m[0],m[1]),depth:y}}return null}async showRooms(e,t){let n=t.map(l=>({roomId:l,floorId:e.floors.find(d=>d.rooms.some(c=>c.id===l))?.id})).filter(l=>!!l.floorId).slice(0,8);if(!n.length)return;let i=++this.tourToken;clearTimeout(this.tourTimer),this.directing.touch(Date.now());let r=this.renderRoot.querySelector(".m3d-stage"),s=()=>{this.tourToken++,clearTimeout(this.tourTimer)};r?.addEventListener("pointerdown",s,{once:!0});let a=l=>new Promise(d=>this.tourTimer=setTimeout(d,l));for(let[l,d]of n.entries()){if(i!==this.tourToken||(this.floorId!==d.floorId&&(this.fire("floor-tap",{floorId:d.floorId}),await a(150)),i!==this.tourToken))break;this.roomId!==d.roomId&&this.fire("room-tap",{floorId:d.floorId,roomId:d.roomId}),this.directing.touch(Date.now()),l<n.length-1&&await a(4e3)}r?.removeEventListener("pointerdown",s)}async runTour(e,t,n,i){let r=++this.tourToken;clearTimeout(this.tourTimer);let s=e.map(c=>{if(c.openingId){let h=this.openingSpot(t,c.openingId);return h?{...h,entity:null,say:c.say,inside:!0}:null}let u=n.get(c.entity??`furniture:${c.furnitureId}`);return u?{floorId:u.floorId,x:u.x,z:u.z,y:u.y,theta:void 0,depth:1/0,entity:u.entity,say:c.say,inside:!1}:null}).filter(c=>!!c).slice(0,8);if(!s.length)return;let a=this.renderRoot.querySelector(".m3d-stage"),l=()=>{this.tourToken++,clearTimeout(this.tourTimer),this._tourStop=null};a?.addEventListener("pointerdown",l,{once:!0});let d=c=>new Promise(u=>this.tourTimer=setTimeout(u,c));for(let[c,u]of s.entries()){if(r!==this.tourToken||(this._tourStop=u.say?{text:u.say,step:s.length>1?`${c+1} / ${s.length}`:""}:null,this.floorId!==u.floorId&&(this.fire("floor-tap",{floorId:u.floorId}),await d(150)),r!==this.tourToken))break;let h=Math.min(1,Math.max(.3,(u.depth-.4)/6.5));if(this.viewer?.focus(u.floorId,u.x,u.z,u.y,u.entity,u.inside?{radius:6.5,phi:Math.min(.72,Math.asin(h)),theta:u.theta}:void 0),await d(900),r!==this.tourToken)break;let m=u.say&&i?await i(u.say):!1;if(r!==this.tourToken)break;await d(m?1200:2600)}r===this.tourToken&&(this._tourStop=null),a?.removeEventListener("pointerdown",l)}spokenOpenings(e,t){let n=[],i=a=>P(e,a);for(let a of t.floors){let l=new Map(re(a).map(d=>[d.id,d.name]));for(let d of a.openings){let c=this.openingLinks?.get(d.id);if(!c)continue;let u=d.type==="garage"?"garage":d.type==="door"?"door":"window",h=Ne(e,c,d.type),m=ho(h,d.type),_=!m&&(h.tilt>.02||h.tilt2>.02),b=Gc(this.floorWalls(a),d,a.rooms,a.walls??[]);for(let f of[c.contact,c.contact2,c.cover,c.tilt,c.tilt2])f&&f!=="none"&&n.push({id:d.id,entity:f,kind:u,name:i(`opening_${d.type}`),room:l.get(d.room_id)??"",floorId:a.id,roomId:d.room_id,open:m,tilted:_,exterior:b})}}let r=t.settings.roof?.windows??[],s=r.length?new Map(Pt(t).map(a=>[a.key,a])):null;for(let a of r){let l=Sp(e,a),d=l.open>.02,c=!d&&l.tilt>.02,u=[a.window,a.contact,a.cover,a.tilt].filter(f=>!!f&&f!=="none"),h=u.map(f=>Re(e,f)).filter(f=>!!f).map(f=>t.floors.flatMap(y=>y.rooms.filter($=>$.area_id===f).map($=>({floor:y,room:$})))).find(f=>f.length===1)?.[0],m=h?null:Rs(t,s?.get(a.face),a),_=h?.floor??m?.floor??t.floors[t.floors.length-1],b=h?.room??(m?_?.rooms.find(f=>f.id===m.roomId):void 0);for(let f of u)n.push({id:a.id,entity:f,kind:"roof_window",name:a.name||i("roof_window"),room:b?.name??"",floorId:_?.id??"",roomId:b?.id??null,open:d,tilted:c,exterior:!0})}return n}sceneHost(e,t){return this.moduleHost(e,t,{},()=>null)}moduleHost(e,t,n,i){let r=null,s=()=>r??=this.spokenDevices(e,t,n).spoken,a={api:1,stage:2,hass:()=>this.hass,building:()=>this.building,language:()=>e.language||"en",devices:()=>s(),findDevice:l=>{let d=i(l);return d?.kind==="device"&&d.id?s().find(c=>c.id===d.id)??null:null},dimmed:()=>this.dimmed,canEdit:()=>!!this.hass?.user?.is_admin&&!this.ro&&!this.noSave,updateBuilding:l=>{let d=this.building;if(!d||!this.hass||this.ro||this.noSave||!this.hass.user?.is_admin)return;let c=structuredClone(d);l(c),this.building=c,io(this.hass,c,this.planId??void 0).catch(u=>this.serviceFailed("maison3d/building/save",u))},callService:(l,d,c)=>this.hass?this.hass.callService(l,d,c):Promise.resolve(),newId:l=>Jd(l),waterLevel:(l,d)=>{let c=this.building?.floors.find(h=>h.id===l),u=c?.outdoor.find(h=>h.id===d);return!c||!u||u.type!=="pool"?null:{y:xn(c,u),floorY:ro(c,u)}},groundAt:(l,d,c)=>{let u=this.building?.floors.find(h=>h.id===l);return u?st(u,d,c):0},openPopup:(l,d)=>this.openModulePopup(l,d),closePopup:()=>this.closeModulePopup(),imageUrl:l=>this.pictureUrl(l),people:()=>this.lastPersons.flatMap(l=>{let d=this.building?.floors.find(c=>c.id===l.floorId)?.rooms.find(c=>c.id===l.roomId);return d?[{id:l.id,floorId:l.floorId,roomId:l.roomId,roomName:d.name}]:[]}),look:()=>this.effectiveTheme()==="day"?"light":"dark",lowPower:()=>this._low,refresh:()=>{this.requestUpdate(),this.moduleTimer??=setTimeout(()=>{this.moduleTimer=void 0,this.syncDevices(!1,!0)},50)},plan:Va,openings:()=>this.spokenOpenings(e,t),energy:()=>this._energy?{consumption:this._energy.consumption,solar:this._energy.solar,grid:this._energy.grid,battery:this._energy.battery,soc:this._energy.soc}:null,consumers:()=>[...this.lastConsumers].map(l=>({id:l.id,entity:l.powerEntity,name:s().find(d=>d.entity===l.id||d.power===l.powerEntity)?.name??G(e,l.id),watts:l.power})).sort((l,d)=>d.watts-l.watts),household:()=>this._household.map(l=>({text:l.text,entity:l.entity,hot:!!l.hot})),alerts:()=>this.spokenAlerts(e,t),cars:()=>this.spokenCars(e,t),pools:()=>Am(a),weather:()=>ut(e,this.weatherEntityId??t.settings.weather_entity),listen:async l=>{try{return(await(await mt()).listenOnce(e,l,ot())).trim()||null}catch{return null}},notify:l=>this.showNote(l),tour:(l,d)=>{let c=this.spokenDevices(e,t,n).items,u=d?h=>mt().then(m=>m.speak(e,h,ot())):null;this.runTour(l,t,c,u)},occupied:()=>this.occupiedRooms(e,t),speakers:()=>this.planSpeakers(e,t),cameras:()=>this.planCameras(e,t),pickSpot:l=>this.pickSpot(l)};return a}pickSpot(e){return new Promise(t=>{let n=this.viewer;if(!n)return t(null);clearTimeout(this.spotTimer);let i=r=>{clearTimeout(this.spotTimer),this._spotHint=null,t(r)};n.pickSpot(i),this._spotHint=e,this.spotTimer=setTimeout(()=>n.pickSpot(null),6e4)})}spotTimer;planCameras(e,t){return t.floors.flatMap(n=>n.placements.filter(i=>i.entity_id.startsWith("camera.")).map(i=>{let r=i.mount==="ceiling";return{entity:i.entity_id,floorId:n.id,x:i.x,z:i.z,height:r?n.height-.1:i.y??2.2,heading:i.rotation??0,tilt:i.tilt??(r?65:20),fov:i.fov??(r?120:90),reach:i.reach??(r?3:4.5),dome:r,detections:Ze(e,i.entity_id).map(s=>({sensor:s,kind:ko(e,s),on:e.states[s]?.state==="on"}))}}))}moduleFigures(e){let t=[];for(let n of this.scene){if(n.kind!=="figure")continue;let i=e.floors.find(s=>s.id===n.floorId);if(!i)continue;let r=n.look==="person";t.push({id:`module:${n.id}`,name:n.name,initials:r?"":n.look==="car"?"\u{1F697}":"\u{1F43E}",picture:null,floorId:n.floorId,roomId:Oo(i,n.at[0],n.at[1])??"",x:n.at[0],z:n.at[1],color:n.color??(r?"#ff5fd2":"#3ee8ff"),...n.entity?{entity:n.entity}:{},...r?{}:{thing:!0}})}return t}showNote(e){this._note=e,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this._note=null,3500)}occupiedRooms(e,t){let n=new Map;for(let i of this.lastPersons)i.roomId&&n.set(i.roomId,i);for(let i of t.floors)for(let r of i.rooms){if(n.has(r.id)||!r.area_id)continue;ye(e,r.area_id).some(a=>{let l=e.states[a];return a.startsWith("binary_sensor.")&&l?.state==="on"&&["presence","occupancy","motion"].includes(String(l.attributes.device_class))})&&n.set(r.id,{floorId:i.id,roomId:r.id})}return[...n.values()]}planSpeakers(e,t){let n=[],i=new Set;for(let r of t.floors){let s=(a,l)=>re(r).find(d=>d.points.length>=3&&V([a,l],d.points))?.id??null;for(let a of r.placements)!a.entity_id.startsWith("media_player.")||i.has(a.entity_id)||!e.states[a.entity_id]||(i.add(a.entity_id),n.push({entity:a.entity_id,name:G(e,a.entity_id),floorId:r.id,roomId:s(a.x,a.z),at:[a.x,a.z],top:a.y??1.1}));for(let a of r.furniture){let l=a.entity;!l||!l.startsWith("media_player.")||i.has(l)||!e.states[l]||(i.add(l),n.push({entity:l,name:G(e,l),floorId:r.id,roomId:s(a.x,a.z),furnitureId:a.id,at:[a.x,a.z],top:ge(r,a)+a.h}))}}return n}roomSheets(e){let t=this.hass,n=this.building;if(!t||!n||this.ro||!cn())return[];let i=n.floors.find(r=>re(r).some(s=>s.id===e));return i?ka(this.sceneHost(t,n),{floorId:i.id,roomId:e}).map(r=>({id:r.id,icon:r.icon,title:r.title})):[]}plainOf=null;drawnPlan="";condOf=null;shownSig="";conditioned(){let e=this.building,t=wa(this.hass,e);this.shownSig=t;let n=Ji(e,this.rooms),i=!this.surroundings&&!!e?.settings.surroundings,r=`${t}|${n.join(",")}|${i}`;if(!e||!t&&!n.length&&!i)return e;if(this.condOf?.from===e&&this.condOf.sig===r)return this.condOf.to;let s=t?{...e,floors:e.floors.map(a=>({...a,furniture:a.furniture.filter(l=>va(this.hass,l))}))}:e;return n.length&&(s=er(s,n)),i&&s.settings.surroundings&&(s={...s,settings:{...s.settings,surroundings:null}}),this.condOf={from:e,sig:r,to:s},s}shownBuilding(){let e=this.conditioned();if(!e||!this.plain)return e;if(this.plainOf?.from===e)return this.plainOf.to;let t=i=>is.has(i.type)||i.type==="stairwell"||!!we(i.type)?.hole,n={...e,floors:e.floors.map(i=>({...i,furniture:i.furniture.filter(t)}))};return this.plainOf={from:e,to:n},n}openRoomSheet(e,t){let n=this.building?.floors.find(i=>i.rooms.some(r=>r.id===e));this._sheet={id:t,floorId:n?.id??null,roomId:e}}currentSheet(e,t){let n=this._sheet;if(!n)return null;let i=this.sceneHost(e,t);return(n.roomId&&n.floorId?ka(i,{floorId:n.floorId,roomId:n.roomId}):$a(i)).find(s=>s.id===n.id)??null}openModulePopup(e,t=6e4){clearTimeout(this.popupTimer),this._popup={id:e},this.popupValues={},this.popupTimer=setTimeout(()=>this._popup=null,t)}closeModulePopup(){clearTimeout(this.popupTimer),this._popup=null,this.popupValues={}}renderModulePopup(){let e=this.hass,t=this.building,n=this._popup;if(!e||!t||!n)return w;let i=Tm(this.sceneHost(e,t)).find(l=>l.id===n.id);if(!i)return w;let r=()=>this.closeModulePopup(),s=l=>P(e,l),a=l=>{switch(l.kind){case"image":{let d=l.live&&j("camera_cockpit")&&t.settings.director?.live?this.liveFor(l.live):null;return d?p`<div class="m3d-pop-big m3d-pop-live">${d}</div>`:p`<img class="m3d-pop-big" src=${l.src} alt="" />`}case"text":return p`<p class=${l.muted?"m3d-sub":"m3d-pop-text"}>
            ${l.text}
          </p>`;case"heading":return p`<h4 class="m3d-pop-h">${l.text}</h4>`;case"line":return p`<div class="m3d-pop-line">
            <span>${l.text}</span
            >${l.sub?p`<span>${l.sub}</span>`:w}${l.note?p`<em>${l.note}</em>`:w}
          </div>`;case"groups":return l.groups.length?p`<div class="m3d-pop-groups">
                ${l.groups.map(d=>p`<section class=${d.strong?"m3d-pop-strong":""}>
                      <h4
                        role=${d.onToggle?"button":w}
                        tabindex=${d.onToggle?0:w}
                        @click=${()=>d.onToggle?.()}
                      >
                        ${d.title}
                        ${d.onToggle?p`<small>${d.open?"\u25BE":"\u25B8"}</small>`:w}
                      </h4>
                      ${d.rows.map(c=>p`<div
                            class="m3d-pop-row ${c.leadStrong?"m3d-pop-rowlive":""}"
                            style=${c.color?`--cal:${c.color}`:""}
                          >
                            <span class="m3d-pop-lead">${c.lead}</span>
                            <span class="m3d-pop-sum"
                              >${c.text}${c.sub?p`<small> · ${c.sub}</small>`:w}${d.open&&c.detail?p`<em>${c.detail}</em>`:w}</span
                            >
                          </div>`)}
                    </section>`)}
              </div>`:p`<p class="m3d-sub">${l.empty??""}</p>`;case"checklist":return p`<div class="m3d-pop-todo">
            ${l.items.length?l.items.map(d=>p`<label
                        class="m3d-pop-todoitem ${d.done?"m3d-pop-done":""}"
                      >
                        <input
                          type="checkbox"
                          .checked=${d.done}
                          ?disabled=${this.ro}
                          @change=${()=>{d.onToggle()}}
                        />
                        <span>${d.text}</span>
                      </label>`):p`<p class="m3d-sub">${l.empty??""}</p>`}
          </div>`;case"people":return p`<div class="m3d-pop-people">
            ${l.items.map(d=>p`<div
                  class="m3d-pop-personrow ${d.bright?"m3d-pop-bright":""}"
                >
                  ${d.picture?p`<img src=${d.picture} alt="" />`:p`<span class="m3d-pop-initial">${d.name.slice(0,1)}</span>`}
                  <div><b>${d.name}</b><span>${d.sub}</span></div>
                </div>`)}
          </div>`;case"tiles":return p`<div class="m3d-pop-tiles">
            ${l.items.map(d=>p`<div><small>${d.label}</small><span>${d.symbol}</span><b>${d.main}</b>${d.sub?p`<small>${d.sub}</small>`:w}</div>`)}
          </div>`;case"media":return p`<div class="m3d-pop-media">
            ${l.picture?p`<img class="m3d-pop-cover" src=${l.picture} alt="" />`:w}
            <div class="m3d-pop-mediatext">
              <b>${l.title}</b>
              ${l.sub?p`<span>${l.sub}</span>`:w}
              ${l.buttons?.length?p`<div class="m3d-pop-ctl">${l.buttons.map(d=>p`<button class="m3d-chip" @click=${()=>{d.onTap()}}>${d.label}</button>`)}</div>`:w}
            </div>
          </div>`;case"form":{if(this.ro)return w;if(!l.open)return p`<button
              class="m3d-btn m3d-pop-addbtn"
              @click=${()=>l.onOpen()}
            >
              ${l.button}
            </button>`;let d=u=>this.popupValues[`${l.id}:${u.id}`]??u.value,c=(u,h)=>this.popupValues={...this.popupValues,[`${l.id}:${u.id}`]:h};return p`<form
            class="m3d-pop-form"
            @submit=${u=>{u.preventDefault(),l.onSubmit(Object.fromEntries(l.fields.map(h=>[h.id,d(h)])))}}
          >
            ${l.fields.map(u=>u.kind==="select"?p`<select
                    class="m3d-pop-in"
                    @change=${h=>c(u,h.target.value)}
                  >
                    ${(u.options??[]).map(h=>p`<option value=${h.id} ?selected=${h.id===d(u)}>${h.label}</option>`)}
                  </select>`:p`<input
                    class="m3d-pop-in"
                    type=${u.kind}
                    placeholder=${u.placeholder??""}
                    .value=${d(u)}
                    @input=${h=>c(u,h.target.value)}
                  />`)}
            <div class="m3d-pop-ctl">
              <button class="m3d-btn m3d-primary" type="submit">
                ${l.submit}</button
              ><button
                class="m3d-btn"
                type="button"
                @click=${()=>l.onCancel()}
              >
                ${s("cancel")}
              </button>
            </div>
          </form>`}case"input":return this.ro?w:p`<form
                class="m3d-pop-form"
                @submit=${d=>{d.preventDefault();let c=d.target.querySelector("input");l.onSubmit(c.value),c.value=""}}
              >
                <input class="m3d-pop-in" placeholder=${l.placeholder} />
                <button class="m3d-btn m3d-primary" type="submit">
                  ${l.button}
                </button>
              </form>`;default:return w}};return p`<div class="m3d-sheet-backdrop" @click=${r}></div>
      <div
        class="m3d-sheet m3d-pop ${i.wide?"m3d-pop-wide":""}"
        role="dialog"
        aria-label=${i.title}
      >
        <header>
          <span>${i.icon?`${i.icon} `:""}${i.title}</span
          ><button class="m3d-sheet-x" aria-label=${s("close")} @click=${r}>
            ✕
          </button>
        </header>
        ${i.sections.map(a)}
      </div>`}renderSheet(){let e=this.hass,t=this.building;if(!e||!t||!this._sheet)return w;let n=this.currentSheet(e,t);if(!n)return w;let i=c=>P(e,c),r=this._sheet.roomId?t.floors.flatMap(c=>c.rooms).find(c=>c.id===this._sheet.roomId):void 0,s=()=>this._sheet=null,a=async c=>{s();try{await c()}catch(u){console.warn("NeonPlan 3D: module sheet failed",u)}},l=()=>{let u=this.renderRoot.querySelector(".m3d-sheet-input")?.value.trim();u&&n.input&&a(()=>n.input.onSubmit(u))},d=async()=>{let c=this.renderRoot.querySelector(".m3d-sheet-input");if(!c)return;c.placeholder=i("sheet_listening");let h=await this.sceneHost(e,t).listen?.(()=>c.placeholder=i("sheet_listening"));c.placeholder=n.input?.placeholder??"",h?c.value=h:this.showNote(i("sheet_mic_failed"))};return p`<div class="m3d-sheet-backdrop" @click=${s}></div>
      <div class="m3d-sheet" role="dialog" aria-label=${n.title}>
        <header>
          <b
            ><span aria-hidden="true">${n.icon}</span>
            ${n.title}${r?` \xB7 ${r.name}`:""}</b
          >
          <button class="m3d-sheet-x" aria-label=${i("close")} @click=${s}>
            ✕
          </button>
        </header>
        ${n.choice?p`<div class="m3d-sheet-choice">
                ${n.choice.options.map(c=>p`<button
                      class="m3d-chip"
                      aria-pressed=${c.id===n.choice.value}
                      @click=${()=>{n.choice.set(c.id),this.requestUpdate()}}
                    >
                      ${c.label}
                    </button>`)}
              </div>`:w}
        ${n.chips?.length?p`<div class="m3d-sheet-chips">
                ${n.chips.map(c=>p`<button class="m3d-sheet-chip" @click=${()=>{a(()=>c.onTap())}}>${c.label}</button>`)}
              </div>`:w}
        ${n.input?p`<div class="m3d-sheet-row">
                <input
                  class="m3d-sheet-input"
                  placeholder=${n.input.placeholder}
                  @keydown=${c=>c.key==="Enter"&&l()}
                />
                ${n.input.mic?p`<button
                        class="m3d-btn m3d-sheet-mic"
                        title=${i("sheet_mic")}
                        aria-label=${i("sheet_mic")}
                        @click=${()=>{d()}}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="1.9"
                          stroke-linecap="round"
                          aria-hidden="true"
                        >
                          <rect x="9" y="3" width="6" height="11" rx="3" />
                          <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
                        </svg>
                      </button>`:w}
                <button class="m3d-btn m3d-primary" @click=${l}>
                  ${n.input.button}
                </button>
              </div>`:w}
        ${n.lines?.length?p`<div class="m3d-sheet-lines">${n.lines.map(c=>p`<p>${c}</p>`)}</div>`:w}
        ${e.user?.is_admin&&!this.ro&&Sa().length?p`<button
                class="m3d-sheet-gear"
                @click=${()=>{s(),this._settingsOpen=!0,this.updateComplete.then(()=>this.renderRoot.querySelector(".m3d-set-module")?.scrollIntoView({block:"start"}))}}
              >
                ⚙ ${i("view_settings")}
              </button>`:w}
      </div>`}setPlanSettings(e){let t=this.building;if(!t||!this.hass?.user?.is_admin||this.ro||this.noSave)return;let n=structuredClone(t);Object.assign(n.settings,e),this.building=n,io(this.hass,n,this.planId??void 0).catch(i=>this.serviceFailed("maison3d/building/save",i))}renderSettings(){let e=this.hass,t=this.building;if(!e||!t||!this._settingsOpen)return w;let n=c=>P(e,c),i=!!e.user?.is_admin&&!this.ro&&!this.noSave,r=t.settings,s=(c,u,h,m)=>p`<label class="m3d-set-check" title=${m?n(m):""}
        ><input
          type="checkbox"
          .checked=${u}
          ?disabled=${!i}
          @change=${_=>this.setPlanSettings(h(_.target.checked))}
        />
        ${n(c)}</label
      >`,a=this.sceneHost(e,t),l=xt(),d=Sa().map(c=>{let u=zm(c,a);if(!u.length||u[0].kind==="heading")return u;let h=l.find(_=>_.id===c);return[{kind:"heading",text:h?Ad(h,e.language??"en").replace(/^(Modul|Module):\s*/i,""):c},...u]}).filter(c=>c.length);return p`<div
        class="m3d-sheet-backdrop"
        @click=${()=>this._settingsOpen=!1}
      ></div>
      <div
        class="m3d-sheet m3d-settings"
        role="dialog"
        aria-label=${n("view_settings")}
      >
        <header>
          <b>⚙ ${n("view_settings")}</b>
          <button
            class="m3d-sheet-x"
            aria-label=${n("close")}
            @click=${()=>this._settingsOpen=!1}
          >
            ✕
          </button>
        </header>
        ${i?w:p`<p class="m3d-set-note">${n("view_settings_admin")}</p>`}
        <h4>${n("view_settings_look")}</h4>
        ${s("sky",r.sky!==!1,c=>({sky:c}),"sky_hint")}
        ${s("flyin",!!r.flyin,c=>(c&&setTimeout(()=>this.maybeFlyIn(!0),300),{flyin:c||void 0}),"flyin_hint")}
        ${s("sun_shadow",r.sun_shadow!==!1,c=>({sun_shadow:c}),"sun_shadow_hint")}
        ${r.sun_shadow!==!1?p`<label class="m3d-set-field" title=${n("sun_arc_hint")}
                >${n("sun_arc")}
                <select
                  ?disabled=${!i}
                  @change=${c=>this.setPlanSettings({sun_arc:c.target.value==="plot"?"plot":null})}
                >
                  <option value="house" ?selected=${r.sun_arc!=="plot"}>
                    ${n("sun_arc_house")}
                  </option>
                  <option value="plot" ?selected=${r.sun_arc==="plot"}>
                    ${n("sun_arc_plot")}
                  </option>
                </select></label
              >`:w}
        ${s("window_glow",r.window_glow!==!1,c=>({window_glow:c}),"window_glow_hint")}
        ${Da(mr)?p`<p class="m3d-set-note">${n("gpu_safe_note")}</p>`:w}
        ${s("sun_patches",r.sun_patches!==!1,c=>({sun_patches:c}))}
        ${this.renderGlassSize(n,i,r)}
        <h4>${n("view_settings_control")}</h4>
        ${s("tap_in_room",!!r.tap_in_room,c=>({tap_in_room:c}),"tap_in_room_hint")}
        ${s("right_click_back",!!r.right_click_back,c=>({right_click_back:c}),"right_click_back_hint")}
        <h4>${n("view_settings_alerts")}</h4>
        ${s("rain_warning",r.rain_warning!==!1,c=>({rain_warning:c}))}
        ${s("alert_unavailable",!!r.alert_unavailable,c=>({alert_unavailable:c}))}
        ${s("alert_names",r.alert_names!==!1,c=>({alert_names:c}))}
        ${d.map(c=>p`<div class="m3d-set-module">${c.map(u=>this.renderViewField(e,u,i))}</div>`)}
        <p class="m3d-set-note">${n("view_settings_more")}</p>
      </div>`}renderGlassSize(e,t,n){let i=n.roof.hologram??et,r=[.75,1,1.25,1.5,2],s=r.includes(i.size)?r:[...r,i.size].sort((a,l)=>a-l);return p`<label class="m3d-set-field" title=${e("glass_size_hint")}
      >${e("glass_size")}
      <select
        ?disabled=${!t}
        @change=${a=>this.setPlanSettings({roof:{...n.roof,hologram:{...i,size:Number(a.target.value)}}})}
      >
        ${s.map(a=>p`<option value=${a} ?selected=${a===i.size}>${Math.round(a*100)} %</option>`)}
      </select></label
    >`}renderViewField(e,t,n){switch(t.kind){case"heading":return p`<h4>${t.text}</h4>`;case"text":return p`<p class="m3d-set-note">${t.text}</p>`;case"check":return p`<label class="m3d-set-check"
          ><input
            type="checkbox"
            .checked=${t.value}
            ?disabled=${!n}
            @change=${i=>t.set(i.target.checked)}
          />
          ${t.label}</label
        >`;case"select":return p`<label class="m3d-set-field"
          >${t.label}
          <select
            ?disabled=${!n}
            @change=${i=>t.set(i.target.value)}
          >
            ${t.options.map(i=>p`<option value=${i.id} ?selected=${i.id===t.value}>${i.label}</option>`)}
          </select></label
        >`;case"entity":{let i=Object.keys(e.states).filter(r=>t.filter(r)).sort((r,s)=>G(e,r).localeCompare(G(e,s)));return p`<label class="m3d-set-field"
          >${t.label}
          <select
            ?disabled=${!n}
            @change=${r=>{let s=r.target.value;t.set(s===""?null:s)}}
          >
            <option value="" ?selected=${!t.value}>
              ${t.auto?P(e,"entity_auto",{name:G(e,t.auto)}):"\u2014"}
            </option>
            ${i.map(r=>p`<option value=${r} ?selected=${r===t.value}>${G(e,r)}</option>`)}
          </select></label
        >`}case"lines":return Ph(t.value,!n,{label:t.label,placeholder:t.placeholder??P(e,"lines_new"),add:P(e,"lines_add"),remove:P(e,"delete")},i=>t.set(i));case"button":return p`<button
          class="m3d-btn ${t.primary?"m3d-primary":""}"
          ?disabled=${!n}
          title=${t.title??""}
          @click=${()=>t.onTap()}
        >
          ${t.label}
        </button>`}}renderNote(){return this._note?p`<div class="m3d-note" role="status">${this._note}</div>`:w}renderTourStop(){let e=this._tourStop;return e?p`<div class="m3d-tour-stop" role="status">
          ${e.step?p`<span class="m3d-tour-step">${e.step}</span>`:w}${e.text}
        </div>`:w}spokenAlerts(e,t){let n=new Map(t.floors.flatMap(i=>re(i).map(r=>[r.id,r.name])));return this._alerts.map(i=>({kind:i.kind,entity:i.entity,name:G(e,i.entity),...i.text?{text:i.text}:{},room:i.roomId?n.get(i.roomId)??null:null,floorId:i.floorId,roomId:i.roomId}))}spokenCars(e,t){if(!j("auto_pro"))return[];let n=[];for(let i of t.floors)for(let r of i.furniture){if(r.type!=="parking"||!r.car)continue;let s=Bn(e,r),a=fo(e,r),l=a.entities.tracker?e.states[a.entities.tracker]:void 0,d=!!s&&!(l&&!or.has(l.state.toLowerCase()));n.push({name:r.name||(s?xe(e,s):xe(e,"car")),spot:r.id,floorId:i.id,present:d,away:a.away,soc:a.soc,range:a.range,rangeUnit:a.rangeUnit,charging:a.charging,chargingW:a.chargingW,plugged:a.plugged,locked:a.locked})}return n}renderSwipe(){let e=this._swipe;if(!e||!this.hass)return w;let t=e.kind==="light"&&e.value<=0;return p`<div class="m3d-swipe" style="left:${e.x}px;top:${e.y}px">
      <span>${G(this.hass,e.entity)}</span>
      <b>${t?P(this.hass,"swipe_off"):`${e.value} %`}</b>
      <i><em style="height:${e.value}%"></em></i>
    </div>`}lookThrough(e){let t=this.viewer,n=this.building;if(!t||!n||this.ro)return;if(!j("camera_cockpit")){this._menu=null;let s=n.floors.find(l=>l.placements.some(d=>d.entity_id===e)),a=s?.placements.find(l=>l.entity_id===e);s&&a&&this.m3dLookThrough(a,s);return}let i=n.floors.find(s=>s.placements.some(a=>a.entity_id===e))?.id;if(!i)return;this._menu=null,this._through?this._through={...this._through,entity:e,ready:!1}:this._through={entity:e,back:t.getView(),ready:!1},this.watchCameras(!0);let r=this.floorId===i?0:300;r&&(this.throughFloor=i,this.fire("floor-tap",{floorId:i})),setTimeout(()=>{this._through?.entity===e&&!this.viewer?.lookThrough(e)&&(this._through=null)},r),setTimeout(()=>{this._through?.entity===e&&(this._through={...this._through,ready:!0})},r+950)}endThrough(){let e=this._through;e&&(this._through=null,this.live?.id===e.entity&&(this.live=null),this.viewer?.endLook(),this.viewer?.flyTo(e.back),this.throughWall&&(this.throughWall=!1,this.dispatchEvent(new CustomEvent("camera-wall-open",{bubbles:!0,composed:!0}))))}renderProHint(){return!this._proHint||!this.hass?w:p`<div class="m3d-pro" role="dialog">
      <b>${P(this.hass,"pro_title")}</b>
      <span
        >${P(this.hass,`pro_feature_${this._proHint}`)}</span
      >
      <span class="m3d-sub">${P(this.hass,"pro_locked")}</span>
      <div>
        ${this.trialDays?p`<button
                class="m3d-chip m3d-chip-on"
                @click=${()=>(this._proHint=null,this.fire("open-extensions","trial"))}
              >
                ${P(this.hass,"trial_try",{days:this.trialDays})}
              </button>`:w}
        <a
          class="m3d-chip ${this.trialDays?"":"m3d-chip-on"}"
          href=${xi(this.hass.language)}
          target="_blank"
          rel="noopener"
          >${P(this.hass,"pro_shop")}</a
        >
        <a
          class="m3d-chip"
          href=${Iu(this.hass.language,this._proHint)}
          target="_blank"
          rel="noopener"
          >${P(this.hass,"manual_more")}</a
        >
        <button
          class="m3d-chip"
          @click=${()=>(this._proHint=null,this.fire("open-extensions",null))}
        >
          ${P(this.hass,"ext_tab")}
        </button>
        <button class="m3d-chip" @click=${()=>this._proHint=null}>
          ${P(this.hass,"close")}
        </button>
      </div>
    </div>`}renderCameraWall(){if(!this.cameraWall||!this.hass||!this.building||this.ro)return w;let e=this.hass,t=()=>{this._wallBig=null,this.live=null,this.dispatchEvent(new CustomEvent("camera-wall-close",{bubbles:!0,composed:!0}))};if(!j("camera_cockpit"))return this.renderM3dWall(!0,t);let n=[...new Set(this.building.floors.flatMap(c=>c.placements.map(u=>u.entity_id)).filter(c=>K(c)==="camera"))];this.watchCameras(!0);let i=c=>{let u=e.states[c],h=u?.attributes.entity_picture;return h&&u&&!Y(u)?h.startsWith("data:")?h:`${h}${h.includes("?")?"&":"?"}fp3d=${this.cameraTick}`:null},r=c=>{let u=e.states[c];return p`${G(e,c)}${u?.state==="recording"?p` <b>● ${P(e,"state_recording")}</b>`:w}`},s=this._wallBig&&n.includes(this._wallBig)?this._wallBig:null;if(s){let c=i(s),u=this.liveFor(s),h=()=>{this.throughWall=!0,t(),this.lookThrough(s)};return p`<div class="m3d-wall">
        <div class="m3d-wall-head">
          <button
            class="m3d-chip"
            @click=${()=>{this._wallBig=null,this.live=null}}
          >
            ‹ ${P(e,"camera_wall_all")}
          </button>
          <span class="m3d-wall-title">${r(s)}</span>
          <span class="m3d-wall-tools"
            ><button class="m3d-chip" @click=${h}>
              ${P(e,"through_camera")}</button
            ><button class="m3d-chip" aria-label="✕" @click=${t}>
              ✕
            </button></span
          >
        </div>
        <div class="m3d-wall-big">
          ${u??(c?p`<img src=${c} alt="" />`:p`<div class="m3d-wall-none">${P(e,"state_unavailable")}</div>`)}
        </div>
      </div>`}let a=this.renderRoot.querySelector(".m3d-wall-grid");a||requestAnimationFrame(()=>this.requestUpdate());let{cols:l,tile:d}=ap(n.length,a?.clientWidth??this.clientWidth-48,a?.clientHeight??this.clientHeight-160);return p`<div class="m3d-wall">
      <div class="m3d-wall-head">
        <span
          >${P(e,"camera_wall_title")} · ${n.length}
          <span class="m3d-still"
            >${P(e,"camera_still",{s:this._low?10:5})}</span
          ></span
        >
        <button class="m3d-chip" aria-label="✕" @click=${t}>✕</button>
      </div>
      <div
        class="m3d-wall-grid"
        style="grid-template-columns: repeat(${l}, ${d}px); grid-auto-rows: ${Math.round(d*9/16)}px"
      >
        ${n.map(c=>{let u=i(c),h=Ze(e,c).some(m=>e.states[m]?.state==="on");return p`<button
            class="m3d-wall-cam ${h?"m3d-wall-seen":""}"
            title=${P(e,"camera_wall_big")}
            @click=${()=>this._wallBig=c}
          >
            ${u?p`<img src=${u} alt="" />`:p`<div class="m3d-wall-none">${P(e,"state_unavailable")}</div>`}
            <span class="m3d-wall-name">${r(c)}</span>
          </button>`})}
      </div>
    </div>`}liveFor(e){if(this.live?.id!==e){let t={id:e,el:null,failed:!1};this.live=t;let n=window;n.loadCardHelpers?n.loadCardHelpers().then(i=>{if(this.live!==t)return;let r=i.createCardElement({type:"picture-entity",entity:e,camera_view:"live",show_name:!1,show_state:!1,tap_action:{action:"none"},hold_action:{action:"none"}});r.hass=this.hass,t.el=r,this.requestUpdate()}).catch(()=>{t.failed=!0,this.requestUpdate()}):t.failed=!0}return this.live.el}popOnDetection(e,t){let n=this.now();for(let i of Ze(e,t)){let r=e.states[i];if(r?.state!=="on"||!r.last_changed)continue;let s=Date.parse(r.last_changed),a=`${i}@${r.last_changed}`;if(this.popSeen.has(a)||n-s>3e4)continue;this.popSeen.add(a),this.popSeen.size>200&&(this.popSeen=new Set([...this.popSeen].slice(-50)));let l=e.states[t],d=l?.attributes.entity_picture,c=d&&!Y(l)?d.startsWith("data:")?d:`${d}${d.includes("?")?"&":"?"}fp3d=${Date.now()}`:null;this._camPop={entity:t,text:`${P(e,`detect_${ko(e,i)}`)} \xB7 ${G(e,t)}`,until:n+2e4,src:c},clearTimeout(this.camPopTimer),this.camPopTimer=setTimeout(()=>this._camPop=null,2e4);return}}camPopTimer;renderCamPop(){let e=this._camPop;return!e||!this.hass||this._through?w:p`<div class="m3d-campop" role="status">
      <button
        class="m3d-campop-img"
        title=${P(this.hass,"camera_popup_open")}
        @click=${()=>(this._camPop=null,this.lookThrough(e.entity))}
      >
        ${e.src?p`<img src=${e.src} alt="" />`:w}
      </button>
      <div class="m3d-campop-bar">
        <span>${e.text}</span
        ><button
          class="m3d-chip"
          aria-label=${P(this.hass,"close")}
          @click=${()=>this._camPop=null}
        >
          ✕
        </button>
      </div>
    </div>`}get roofHidden(){return this.hideRoof||!!this.rooms?.length}zoomDef(){return Nn(this.building?.settings.styles_custom),this.zoomStyle?Dt(this.zoomStyle)??null:null}renderZoomBackground(){let e=this.morph,t=this.zoomDef()?.bg;return t?p`<div
      class="m3d-zoom-bg"
      style="opacity:${e};background:linear-gradient(180deg, ${t[0]}, ${t[1]})"
    ></div>`:w}renderThrough(){let e=this._through;if(!e||!this.hass)return w;let t=this.hass.states[e.entity],n=t?.attributes.entity_picture,i=n&&!Y(t)?n.startsWith("data:")?n:`${n}${n.includes("?")?"&":"?"}fp3d=${this.cameraTick}`:null,r=this.building?.settings.director?.live?this.liveFor(e.entity):null;return p`<div class="m3d-through" style="--m3d-blend:${this._blend}">
      ${e.ready?r?p`<div class="m3d-through-img m3d-through-live">${r}</div>`:i?p`<img class="m3d-through-img" src=${i} alt="" />`:w:w}
      <div class="m3d-through-bar">
        <span class="m3d-through-name">${G(this.hass,e.entity)}</span>
        <span class="m3d-still"
          >${r?"\u25CF Live":P(this.hass,"camera_still",{s:this._low?10:5})}</span
        >
        <input
          type="range"
          min="0"
          max="100"
          .value=${String(Math.round(this._blend*100))}
          aria-label=${P(this.hass,"through_blend")}
          @input=${s=>this._blend=Number(s.target.value)/100}
        />
        <button
          class="m3d-chip"
          title=${P(this.hass,"through_full_hint")}
          @click=${()=>this.throughFull(e.entity)}
        >
          ⛶ ${P(this.hass,"through_full")}
        </button>
        <button class="m3d-chip" @click=${()=>this.endThrough()}>
          ${P(this.hass,"through_back")}
        </button>
      </div>
    </div>`}throughFull(e){let t=this.renderRoot.querySelector(".m3d-through-img");t&&typeof t.requestFullscreen=="function"?t.requestFullscreen().catch(()=>Ie(this,e)):Ie(this,e)}renderMenu(){let e=this._menu;if(!e||!this.hass||this.ro)return w;let t=this.renderRoot.querySelector(".m3d-stage"),n=t?.clientWidth??800,i=t?.clientHeight??600,r=Math.max(8,Math.min(n-240,e.x-116)),s=Math.max(8,Math.min(i-360,e.y-170));return p`<div
        class="m3d-menu-backdrop"
        @click=${()=>!this._menuFresh&&(this._menu=null)}
      ></div>
      <m3d-quick-menu
        style="left:${r}px;top:${s}px;${this._menuFresh?"pointer-events:none":""}"
        ?low=${this._low}
        .hass=${this.hass}
        .entity=${e.entity}
        .car=${e.car??null}
        ?doorLock=${!!e.doorLock}
        ?slatInvert=${mo(this.building,e.entity)}
        .presets=${j("sound")?this.building?.settings.media_presets??[]:[]}
        ?confirmSwitch=${this.confirmSet.has(e.entity)}
        ?pro=${j("camera_cockpit")}
        @close=${()=>this._menu=null}
        @camera-look=${a=>this.lookThrough(a.detail.entity)}
      ></m3d-quick-menu>`}moduleMarkers(e){let t=[];for(let n of this.scene){if(n.kind!=="marker")continue;let i=e.floors.find(c=>c.id===n.floorId),r=n.furnitureId?i?.furniture.find(c=>c.id===n.furnitureId):void 0;if(!i||!r&&!n.at)continue;let[s,a]=r?[r.x,r.z]:n.at,l=Nm(n.path),d=Wm(n.emoji);t.push({id:`module:${n.id}`,floorId:i.id,roomId:i.rooms.find(c=>c.points.length>=3&&V([s,a],c.points))?.id??null,x:s,z:a,y:n.y??(r?ge(i,r)+r.h*.6:1.2),icon:d?`<span style="font-size:18px;line-height:1" aria-hidden="true">${d}</span>`:l?`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${l}"/></svg>`:"",name:n.name,text:n.text??"",active:!!n.active&&!this.dimmed,unavailable:!1,glow:n.color&&n.active&&!this.dimmed?{color:n.color,level:1}:null,pin:!0,full:!0,...r?{furnitureId:r.id}:{}})}return t}openModuleCard(e){let t=this.scene.find(r=>r.kind==="marker"&&r.id===e);if(!t)return;if(t.sheet){this.openRoomSheet(t.sheet.roomId,t.sheet.id);return}t.card&&(this.mediaFolded.delete(t.card),this.cardPing=t.card,clearTimeout(this.cardPingTimer),this.cardPingTimer=setTimeout(()=>{this.cardPing=null,this.requestUpdate()},2600),this.requestUpdate());let n=this.building?.floors.find(r=>r.id===t.floorId),i=n?.furniture.find(r=>r.id===t.furnitureId);n&&i&&this.viewer?.focus(n.id,i.x,i.z,ge(n,i)+i.h*.6,`module:${t.id}`)}ownDeviceAction(e,t){let n=this.deviceActions?Bm(this.deviceActions,e,t):null;if(!n||!this.hass)return!1;if(n.action==="none")return!0;let i=Vm(n);return i&&this.ro?!1:(i&&this.confirmSet.has(e)&&!confirm(P(this.hass,"confirm_switch",{name:G(this.hass,e)}))||ys(this.hass,this,n),!0)}onDeviceTap(e,t=0,n=0){if(e.startsWith("trail:")||e.startsWith("lamp:"))return;if(e.startsWith("module:"))return this.openModuleCard(e.slice(7));if(e.startsWith("popup:"))return this.openModulePopup(e.slice(6));if(e.startsWith("opening:"))return this.onOpeningTap(e.slice(8),t,n,!1);if(e.startsWith("gangs:")){let r=e.slice(6),s=this.building?.floors.flatMap(d=>d.furniture).find(d=>d.id===r);if(!s)return;let a=ri(s);if(a.length===1)return this.onDeviceTap(a[0],t,n);if(a.length>1){this._gangMenu={furnitureId:r,x:t,y:n};return}let l=so(s).find(d=>d.power&&d.power!=="none")?.power;l&&(this.ro?this.showInfo(l,t,n):Ie(this,l));return}if(e.startsWith("hh:")){let[r,s]=e.slice(3).split("#");this.building?.floors.flatMap(l=>l.furniture).find(l=>l.id===s&&l.type==="waste_bin")?(this._binInfo={furnitureId:s,x:t,y:n},clearTimeout(this.binInfoTimer),this.binInfoTimer=setTimeout(()=>this._binInfo=null,6e3)):this.ro?this.showInfo(r,t,n):Ie(this,r);return}if(this.ownDeviceAction(e,"tap"))return;if(this.ro){let r=this.building,s=r?r.energy.grid??Wn(r,l=>this.furnitureLinks?.get(l.id)?.power??null).grid:null,a=e==="grid"?s:e.startsWith("detect:")?e.slice(7):e;a&&this.showInfo(a,t,n);return}if(e==="grid"){let r=this.building,s=r?r.energy.grid??Wn(r,a=>this.furnitureLinks?.get(a.id)?.power??null).grid:null;s&&Ie(this,s);return}if(e.startsWith("detect:")){Ie(this,e.slice(7));return}let i=K(e);if(i==="cover"||i==="camera"){this._menu={entity:e,x:t,y:n};return}if(i&&bc.has(i)){if(this.confirmSet.has(e)&&!confirm(P(this.hass,"confirm_switch",{name:G(this.hass,e)})))return;Ci(this.hass,e)}else Ie(this,e)}m3dRoofWindowTap(e,t,n){let i=this.hass,r=this.building?.settings.roof?.windows?.find(d=>d.id===e);if(!i||!r)return;let s=d=>d&&d!=="none"&&i.states[d]?d:null,a=s(r.cover)??s(r.window),l=a??s(r.contact)??s(r.tilt);if(l){if(this.ro||!a)return this.showInfo(l,t,n);this.onDeviceTap(a,t,n)}}onOpeningTap(e,t,n,i){let r=this.openingLinks?.get(e);if(!r||!this.hass)return;if(r.lock&&!r.cover){this.ro?this.showInfo(r.lock,t,n):this._menu={entity:r.lock,x:t,y:n,doorLock:!0};return}let s=r.cover;if(!s)return;if(this.ro){this.showInfo(r.contact??s,t,n);return}if(i){Ie(this,s);return}let a=this.hass.states[s];if(!a||Y(a)){Ie(this,s);return}if(this.confirmSet.has(s)&&!confirm(P(this.hass,"confirm_switch",{name:G(this.hass,s)})))return;let[l]=s.split(".");this.hass.callService(l,l==="switch"?"turn_on":"press",{entity_id:s})}effectiveTheme(){return this.effectiveStyle().base}effectiveStyle(){let e=this.hass,t=this.building?.settings,n=this._styleOverride,i=n&&(n.until===null||n.until>Date.now())?n.style:null,r=this.styleEntity||t?.style_entity||null;Nn(t?.styles_custom);let s={};for(let d of dn())s[d.id]=[d.name??P(e,`style_${d.id}`)];let a=e?.states["sun.sun"]?.state,l=nm({choice:this.theme,evening:this.themeEvening,night:this.themeNight,plan:t,entityState:r?e?.states[r]?.state??null:null,override:i,now:new Date,sunUp:a==="above_horizon"?!0:a==="below_horizon"?!1:null,names:s});return Dt(l)??Dt("neon")}setStyleOverride(e,t){let n=e===""||e==="reset"||e==="auto_reset"?null:Dt(e)?e:Qi(e);this._styleOverride=n?{style:n,until:t?Date.now()+t*6e4:null}:null;try{this._styleOverride?localStorage.setItem(Ya,JSON.stringify(this._styleOverride)):localStorage.removeItem(Ya)}catch{}return this.viewer?.setStyle(this.effectiveStyle()),n}onStyle(e){let t=(this.screen??"").trim().toLowerCase();e.screens.length&&!e.screens.some(n=>n.trim().toLowerCase()===t)||this.setStyleOverride(e.style,e.minutes??null)}styleSentence(e){let t=this.hass,n=e.toLowerCase().trim(),i=/\b(stil|style|look|design|farbstil|ansicht|optik)\b/.test(n),r=n.replace(/\b(neon ?plan|haus|house|bitte|please|stelle?|schalte?|mach|setze?|set|switch|change|to|auf|zu|um|in|den|die|das|the|an|on|ein|als|modus|mode|stil|style|look|design|farbstil|ansicht|optik)\b/g," ").replace(/\s+/g," ").trim();if(i&&/^(zurück|zurueck|normal|reset|back|standard|automatisch|auto)$/.test(r))return this.setStyleOverride("reset",null),P(t,"style_reset");Nn(this.building?.settings.styles_custom);let s={};for(let l of dn())s[l.id]=[l.name??P(t,`style_${l.id}`)];let a=Qi(r,s);return a?(this.setStyleOverride(a,null),P(t,"style_set",{name:Dt(a)?.name??P(t,`style_${a}`)})):null}atStart(){return this.floorId===null||this.building?.floors.length===1&&!this.roomId}startViewOf(){return this.startView??this.building?.settings.start_view??null}currentView(){return this.viewer?.currentView()??null}resetView(){this._through=null,this.viewer?.resetView()}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}toggleHolos(){this._holoShow=!this._holoShow;try{localStorage.setItem("maison3d.holos",this._holoShow?"1":"0")}catch{}}holoVisible(){return this.holograms??this._holoShow}cardsOn(){return(this.showEnergy||!!this.holograms)&&this.holoVisible()&&!this._cardsQuiet}toggleFlows(){this._flows=!this._flows;try{localStorage.setItem("maison3d.flows",this._flows?"1":"0")}catch{}this.syncDevices(!0)}renderEnergy(){let e=this._energy;if(!j("energy_pro")||!e||this.roomId||!this.showEnergy)return w;let t=i=>P(this.hass,i),n=[];if(e.consumption!==null&&n.push({cls:"total",label:t("energy_consumption"),value:le(this.hass,e.consumption)}),e.grid!==null){let i=e.grid<0;n.push({cls:i?"export":"grid",label:t(i?"energy_grid_export":"energy_grid_import"),value:le(this.hass,Math.abs(e.grid))})}if(e.solar!==null&&n.push({cls:"solar",label:t("energy_solar"),value:le(this.hass,e.solar)}),e.battery!==null||e.soc!==null){let i=[e.battery!==null?le(this.hass,Math.abs(e.battery)):null,e.soc!==null?`${Math.round(e.soc)} %`:null].filter(Boolean);n.push({cls:"battery",label:t("energy_battery"),value:i.join(" \xB7 ")})}return e.tariff&&n.push({cls:"tariff",label:t("energy_tariff"),value:`${ne(this.hass,e.tariff.value,3)} ${e.tariff.unit}`.trim()}),p`<div class="m3d-energy" aria-live="off">
      ${this._holoOn?w:n.map(i=>p`<div class="m3d-energy-item m3d-energy-${i.cls}"><span>${i.label}</span><b>${i.value}</b></div>`)}
      ${this.flows!==null?w:p`<button
              class="m3d-energy-item m3d-flow-toggle"
              aria-pressed=${this._flows}
              title=${`${t("flows_hint")} (${t(this._flows?"flow_on":"flow_off")})`}
              aria-label=${t("flows")}
              @click=${()=>this.toggleFlows()}
            >
              <span>${t("flows")}</span><b>⚡</b>
            </button>`}
      ${this.holograms!==null||!this._holos.length?w:p`<button
              class="m3d-energy-item m3d-flow-toggle"
              aria-pressed=${this._holoShow}
              title=${t("holos_hint")}
              aria-label=${t("holos")}
              @click=${()=>this.toggleHolos()}
            >
              <span>${t("holos")}</span><b>◫</b>
            </button>`}
    </div>`}renderLegend(){if(this.heatMode==="none"||this.heatMode==="values")return w;let e=Xi[this.heatMode],t=this.heatMode==="temperature",n=t?Mt(this.hass,e.stops[0][0]):e.stops[0][0],i=t?Mt(this.hass,e.stops[e.stops.length-1][0]):e.stops[e.stops.length-1][0],r=t?Ge(this.hass):e.unit,s=a=>P(this.hass,a);return p`<div class="m3d-legend">
      <b>${s(`heat_${this.heatMode}`)}</b>
      <span
        class="m3d-legend-bar"
        style="background:${rm(this.heatMode)}"
      ></span>
      <span class="m3d-legend-range"
        ><span>${ne(this.hass,n,0)} ${r}</span
        ><span>${ne(this.hass,i,0)} ${r}</span></span
      >
      ${this.heatValues.size?w:p`<span class="m3d-legend-none">${s("heat_none_found")}</span>`}
    </div>`}sunPathToday(e){let t=e.config?.latitude,n=e.config?.longitude;if(typeof t!="number"||typeof n!="number")return null;let i=`${new Date().toDateString()},${t},${n}`;return this.sunPathKey!==i&&(this.sunPathKey=i,this.sunPathCache=wp(Date.now(),t,n)),this.sunPathCache}skyColor(){let e=Eo[this.effectiveTheme()]??Eo.neon,t=this._sky;return e.night[0].map((n,i)=>Math.round(n+(e.day[0][i]-n)*t))}watchLightning(e){if(!e){clearTimeout(this.flashTimer),this.flashTimer=void 0;return}if(this.flashTimer)return;let t=()=>{this.flashTimer=setTimeout(()=>{document.hidden||(this._flash=!0,setTimeout(()=>this._flash=!1,140)),t()},5e3+Math.random()*9e3)};t()}render(){let e=this._sky,t=(l,d)=>`rgb(${l.map((c,u)=>Math.round(c+(d[u]-c)*e)).join(",")})`,n=Eo[this.effectiveTheme()]??Eo.neon,i=this.effectiveStyle().bg,r=dp(this.building?.settings.backdrop)??(i?`linear-gradient(180deg, ${i[0]}, ${i[1]})`:null),a=`--m3d-pin-k:${this.pinSize==="small"?.8:this.pinSize==="large"?1.25:1};--m3d-room-scale:${Y0(this.building)};--m3d-sky:${t(n.night[0],n.day[0])};--m3d-ground:${t(n.night[1],n.day[1])}${r?`;background:${r}`:""}`;return p`<div
      @touchstart=${this.keepTouch}
      @touchmove=${this.keepTouch}
      @touchend=${this.keepTouch}
      class="m3d-stage ${this.effectiveTheme()==="day"?"m3d-bright":""} ${this.roomLabels?"":"m3d-no-room-names"} ${this._low?"m3d-low":""} ${this.panelOpen?"m3d-panel-open":""} ${this.controlsRight?"m3d-side-right":""} ${this._alerts.length?"m3d-has-alerts":""} ${this._through?"m3d-through-on":""} ${this._flash?"m3d-flash":""} ${this.replay?"m3d-replay":""} ${this._spotHint?"m3d-picking":""}"
      style=${a}
    >
      ${this.renderZoomBackground()}
      ${this._error?p`<p class="m3d-error">${this._error}</p>`:w}
      ${this.clean?w:this.renderEnergy()} ${this.renderHologram()}
      ${this.clean?w:this.renderLegend()}
      ${this.clean&&this._find!==null&&!this._walk?this.renderFind():w}
      ${this.renderClock()} ${this.renderM3dCameras()} ${this.renderM3dWall()} ${this.renderM3dFlat()} ${this.renderM3dCar()}
      ${this._m3dFlash?p`<div class="m3d-flash"></div>`:w}
      ${this.renderAlerts()}
      ${this.clean||this._walk?w:p`${this.renderHousehold()} ${this.renderThumbs()} ${this.renderScenes()} ${this.renderFind()} ${this.renderCentral()}`}
      ${this.clean?w:this.renderWalk()} ${this.renderSwipe()}
      ${this.renderInfo()} ${this.renderBinInfo()} ${this.renderGangMenu()}
      ${this.renderThrough()} ${this.renderCamPop()} ${this.renderCameraWall()}
      ${this.renderSheet()} ${this.renderModulePopup()} ${this.renderSettings()}
      ${this.renderNote()} ${this.renderTourStop()}
      ${this.clean?w:this.renderProHint()} ${this.renderMenu()}
      ${this.renderEye()}
      ${this.building?.settings.surroundings?.on&&this.surroundings?p`<a class="m3d-osm-credit" href=${Km} target="_blank" rel="noopener">© OpenStreetMap</a>`:w}
      ${this.renderMic()} ${this.renderFlyIn()}
      ${this._spotHint?p`<button class="m3d-spot-hint" @click=${()=>this.viewer?.pickSpot(null)}>📍 ${this._spotHint} <span aria-hidden="true">✕</span></button>`:w}
      ${this._announce?p`<div class="m3d-announce" role="status" @click=${()=>this._announce=null}>📢 ${this._announce}</div>`:w}
      ${this.pivotMark&&!this._walk?p`<span class="m3d-pivot" aria-hidden="true"></span>`:w}
      ${this._micProbe&&this.hass?p`<m3d-mic-probe .hass=${this.hass} .building=${this.building} @close=${()=>(this._micProbe=!1,fr())}></m3d-mic-probe>`:w}
      ${this.showStats&&this._stats?p`<span class="m3d-stats"
              ><b
                >${this._stats.fps?P(this.hass,"stats_fps",{fps:this._stats.fps,ms:this._stats.worstMs}):P(this.hass,"stats_idle")}</b
              >
              ${this._stats.busy.length?p`(${this._stats.busy.map(l=>P(this.hass,`stats_busy_${l}`)).join(", ")})`:w}
              ·
              ${P(this.hass,"stats",{calls:this._stats.calls,tris:this._stats.triangles.toLocaleString()})}
              ·
              ${P(this.hass,this._stats.low?"stats_low":"stats_full",{r:ne(this.hass,this._stats.pixelRatio,2)})}${this.syncMs?` \xB7 sync ${ne(this.hass,this.syncMs,1)} ms`:""}</span
            >`:w}
    </div>`}static styles=[Ee,De,se`
      :host {
        display: block;
        position: relative;
        min-height: 200px;
      }
      /* a tag: light text on a solid dark plate, the bin's colour as its edge and a soft glow (coloured text – a
         blue paper bin's – was hard to read) */
      .m3d-holo.m3d-holo-bin {
        min-width: 0;
        width: auto;
        padding: 0;
        border-radius: 8px;
        pointer-events: none;
        border: 1.5px solid color-mix(in srgb, var(--bin) 85%, white);
        border-left-width: calc(6px * var(--m3d-pin-k, 1));
        background: rgba(9, 13, 22, 0.94);
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        box-shadow:
          0 0 16px color-mix(in srgb, var(--bin) 50%, transparent),
          0 2px 6px rgba(0, 0, 0, 0.5);
        color: #f5f8ff;
        text-shadow: none;
      }
      /* the tags of bins, mailboxes and plants follow the symbol size like the pins' labels (#645) */
      .m3d-holo-bin .m3d-holo-body {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0;
        padding: calc(4px * var(--m3d-pin-k, 1))
          calc(10px * var(--m3d-pin-k, 1));
        white-space: nowrap;
      }
      .m3d-holo.m3d-holo-later {
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
        border-color: color-mix(in srgb, var(--bin) 60%, #3a4252);
      }
      .m3d-holo-bin b {
        font-size: calc(19px * var(--m3d-pin-k, 1));
        font-weight: 700;
        line-height: 1.15;
        color: #ffffff;
      }
      .m3d-holo-later b {
        font-weight: 600;
        color: #dfe5f0;
      }
      .m3d-holo-bin span {
        font-size: calc(13px * var(--m3d-pin-k, 1));
        line-height: 1.2;
        color: #cfd7e6;
      }
      /* put out already: a calm green edge, no glow */
      .m3d-holo.m3d-holo-out {
        border-color: #4ddf7a;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
      }
      .m3d-holo-out b,
      .m3d-holo-line-out b {
        color: #a8ffc2;
      }
      /* bins standing together: one plate, one line each in pickup order with its own colour edge */
      .m3d-holo.m3d-holo-bin.m3d-holo-multi {
        border-color: rgba(190, 205, 230, 0.55);
        border-left-width: 1.5px;
      }
      .m3d-holo-bin .m3d-holo-lines {
        align-items: stretch;
        gap: calc(3px * var(--m3d-pin-k, 1));
        padding: calc(5px * var(--m3d-pin-k, 1)) calc(9px * var(--m3d-pin-k, 1))
          calc(5px * var(--m3d-pin-k, 1)) calc(6px * var(--m3d-pin-k, 1));
      }
      .m3d-holo-line {
        display: flex;
        align-items: baseline;
        gap: calc(7px * var(--m3d-pin-k, 1));
        border-left: calc(5px * var(--m3d-pin-k, 1)) solid var(--bin);
        padding-left: calc(6px * var(--m3d-pin-k, 1));
      }
      .m3d-holo-line b {
        font-size: calc(16px * var(--m3d-pin-k, 1));
      }
      .m3d-holo-line-later b {
        font-weight: 600;
        color: #dfe5f0;
      }
      .m3d-holo-line-later {
        border-left-color: color-mix(in srgb, var(--bin) 65%, #3a4252);
      }
      /* a mailbox's or a plant's tag from afar: a round symbol (the text comes back close up) */
      .m3d-holo-sym {
        display: none;
      }
      .m3d-holo.m3d-holo-bin.m3d-holo-far {
        border-radius: 50%;
        border-width: 2px;
      }
      .m3d-holo-far .m3d-holo-body {
        display: none;
      }
      .m3d-holo-far .m3d-holo-sym {
        display: flex;
        align-items: center;
        justify-content: center;
        width: calc(34px * var(--m3d-pin-k, 1));
        height: calc(34px * var(--m3d-pin-k, 1));
        color: #ffffff;
      }
      .m3d-holo-far .m3d-holo-sym svg {
        width: 62%;
        height: 62%;
      }
      .m3d-holo-link[style*="--bin"] line,
      .m3d-holo-link[style*="--bin"] circle {
        stroke: var(--bin);
      }
      /* two classes, like the bin bubble: the info bubbles' rule (.m3d-swipe) lets taps through – its buttons must
         take them (#868) */
      .m3d-swipe.m3d-gang-menu {
        display: flex;
        flex-direction: column;
        gap: 6px;
        z-index: 6;
        pointer-events: auto;
      }
      .m3d-gang-menu .m3d-chip {
        text-align: left;
      }
      .m3d-gang-menu .m3d-gang-on {
        border-color: var(--m3d-accent, #37e0ff);
        box-shadow: 0 0 10px rgba(55, 224, 255, 0.35);
      }
      .m3d-gang-menu small {
        opacity: 0.7;
      }
      .m3d-pivot {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 22px;
        height: 22px;
        margin: -11px 0 0 -11px;
        border: 1.5px solid
          color-mix(in srgb, var(--m3d-accent, #37e0ff) 75%, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 2;
      }
      .m3d-pivot::before,
      .m3d-pivot::after {
        content: "";
        position: absolute;
        background: color-mix(
          in srgb,
          var(--m3d-accent, #37e0ff) 75%,
          transparent
        );
      }
      .m3d-pivot::before {
        left: 50%;
        top: -6px;
        bottom: -6px;
        width: 1.5px;
        margin-left: -0.75px;
      }
      .m3d-pivot::after {
        top: 50%;
        left: -6px;
        right: -6px;
        height: 1.5px;
        margin-top: -0.75px;
      }
      /* two classes: the info bubbles' own rule (.m3d-swipe, further down) lets taps through to the house and
         would win over a single class – this bubble has a button (#793) */
      .m3d-swipe.m3d-bin-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
        cursor: pointer;
        pointer-events: auto;
      }
      .m3d-swipe.m3d-bin-info .m3d-bin-out {
        pointer-events: auto;
      }
      .m3d-bin-info small {
        opacity: 0.7;
        font-weight: 400;
      }
      .m3d-bin-info .m3d-bin-out {
        margin-top: 6px;
        padding: 7px 12px;
        border-radius: 999px;
        border: 1px solid rgba(190, 205, 230, 0.55);
        background: rgba(255, 255, 255, 0.08);
        color: #f5f8ff;
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }
      .m3d-bin-info .m3d-bin-out-on {
        border-color: #4ddf7a;
        background: rgba(77, 223, 122, 0.16);
        color: #a8ffc2;
      }
      .m3d-hh {
        position: absolute;
        right: 12px;
        top: 58px;
        z-index: 3;
        width: min(250px, calc(100% - 24px));
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 6px;
        border-radius: 14px;
        background: rgba(10, 18, 34, 0.72);
        border: 1px solid rgba(110, 220, 255, 0.28);
        backdrop-filter: blur(8px);
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.35);
      }
      .m3d-hh-folded {
        width: auto;
      }
      .m3d-hh button {
        font: inherit;
        color: inherit;
        background: none;
        border: 0;
        text-align: left;
        cursor: pointer;
        border-radius: 9px;
      }
      .m3d-hh-head {
        font-size: 12px;
        font-weight: 600;
        padding: 3px 6px;
        opacity: 0.9;
      }
      .m3d-hh-head b {
        margin-left: 4px;
        color: var(--m3d-accent, #37e0ff);
      }
      .m3d-hh-row {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        padding: 5px 6px;
      }
      .m3d-hh-row:hover:not(:disabled) {
        background: rgba(255, 255, 255, 0.06);
      }
      .m3d-hh-row:disabled {
        cursor: default;
      }
      .m3d-hh-hot .m3d-hh-icon {
        color: #ffb547;
      }
      .m3d-hh-icon {
        flex: none;
        display: inline-flex;
        color: var(--m3d-accent, #37e0ff);
      }
      .m3d-alert-banner {
        position: absolute;
        left: 50%;
        top: 10px;
        transform: translateX(-50%);
        display: flex;
        justify-content: center;
        gap: 6px;
        max-width: calc(100% - 24px);
        z-index: 4;
      }
      .m3d-alert {
        flex: 0 1 auto;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: 7px 14px 7px 12px;
        border: 0;
        border-left: 4px solid #ff3b4f;
        border-radius: 12px;
        background: var(--m3d-chrome-solid);
        color: var(--m3d-text);
        font: 600 13.5px var(--m3d-font);
        box-shadow: 0 0 18px rgba(255, 59, 79, 0.35);
        cursor: pointer;
        animation: m3d-alert-pulse 1.2s ease-in-out infinite;
      }
      .m3d-alert-water,
      .m3d-alert-window_rain {
        border-left-color: #4fb3ff;
        box-shadow: 0 0 18px rgba(79, 179, 255, 0.35);
      }
      .m3d-alert-alarm_pending {
        border-left-color: #ffb547;
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.35);
      }
      .m3d-alert-more {
        align-self: center;
        color: var(--m3d-muted);
        font-size: 13px;
      }
      @keyframes m3d-alert-pulse {
        50% {
          box-shadow: 0 0 4px transparent;
        }
      }
      .m3d-has-alerts .m3d-energy {
        top: 58px;
      }
      .m3d-scenes {
        position: absolute;
        left: 60px;
        right: 60px;
        bottom: calc(10px + var(--m3d-bottom-inset, 0px));
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
        z-index: 2;
        pointer-events: none;
      }
      .m3d-scenes .m3d-chip {
        pointer-events: auto;
      }
      @media (prefers-reduced-motion: reduce) {
        .m3d-alert,
        .m3d-dev-found {
          animation: none;
        }
      }
      .m3d-stage {
        position: absolute;
        inset: 0;
        overflow: hidden;
        container-type: size;
        container-name: fp3d;
        background: radial-gradient(
          ellipse at 50% 35%,
          var(--m3d-sky, var(--m3d-bg2)),
          var(--m3d-ground, var(--m3d-bg)) 72%
        );
        transition: background 2s ease;
        isolation: isolate;
      }
      /* under everything on the stage, above the stage's own background (the stage isolates its layers) */
      .m3d-zoom-bg {
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
      }
      /* while a spot is picked, names and pins on the view let the tap through to the plan */
      .m3d-picking .m3d-labels,
      .m3d-picking .m3d-labels * {
        pointer-events: none !important;
      }
      .m3d-picking .m3d-canvas {
        cursor: crosshair;
      }
      /* a module asks for a spot: the hint stands at the top until the tap (a tap on it cancels) */
      .m3d-spot-hint {
        position: absolute;
        top: calc(12px + env(safe-area-inset-top, 0px));
        left: 50%;
        transform: translateX(-50%);
        z-index: 25;
        padding: 8px 14px;
        border-radius: 999px;
        border: 1px solid rgba(62, 232, 255, 0.6);
        background: rgba(6, 12, 24, 0.85);
        color: #e6ecff;
        font: inherit;
        font-size: 14px;
        cursor: pointer;
        box-shadow: 0 0 18px rgba(62, 232, 255, 0.25);
      }
      /* the real sky (drawn by the 3D view): first on the stage, so the zoom style's background lies over it */
      .m3d-sky {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        z-index: -1;
        pointer-events: none;
      }
      .m3d-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        touch-action: none;
        cursor: grab;
      }
      .m3d-canvas:active {
        cursor: grabbing;
      }
      .m3d-labels {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .m3d-pin-info {
        display: grid;
        gap: 1px;
        text-align: center;
      }
      .m3d-pin-info small {
        font-size: calc(11px * var(--m3d-room-scale, 1));
        font-weight: 500;
        opacity: 0.9;
        font-variant-numeric: tabular-nums;
      }
      .m3d-pin {
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: auto;
        font: 600 12.5px var(--m3d-title-font);
        color: var(--m3d-text);
        background: var(--m3d-chrome);
        border: 1px solid var(--m3d-line);
        border-radius: 10px;
        padding: 5px 10px;
        cursor: pointer;
        white-space: nowrap;
        backdrop-filter: blur(6px);
        box-shadow: var(--m3d-shadow);
      }
      /* the house's size of the room names (idea: Banhammer1919) */
      .m3d-pin[data-room] {
        font-size: calc(12.5px * var(--m3d-room-scale, 1));
        padding: calc(5px * var(--m3d-room-scale, 1))
          calc(10px * var(--m3d-room-scale, 1));
        border-radius: calc(10px * var(--m3d-room-scale, 1));
      }
      .m3d-pin-floor {
        display: grid;
        justify-items: start;
        gap: 1px;
        padding: 8px 14px;
        border-radius: 12px;
        background: var(--m3d-accent);
        color: var(--m3d-accent-text);
        border-color: transparent;
        box-shadow: 0 0 22px rgba(55, 224, 255, 0.28);
      }
      .m3d-pin-floor b {
        font: 700 15px var(--m3d-title-font);
        letter-spacing: -0.01em;
      }
      .m3d-pin-floor span {
        font: 500 12px var(--m3d-font);
        opacity: 0.78;
      }
      .m3d-dev {
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px;
        border-radius: 999px;
        border: 1px solid var(--m3d-line);
        background: var(--m3d-chrome);
        color: var(--m3d-muted);
        /* the symbol size (small 0.8, normal 1, large 1.25) scales the pin from inside, not its position */
        font: 600 calc(12px * var(--m3d-pin-k, 1)) var(--m3d-font);
        cursor: pointer;
        white-space: nowrap;
        backdrop-filter: blur(6px);
        touch-action: manipulation;
        -webkit-user-select: none;
        user-select: none;
        transition: opacity 0.2s ease;
      }
      .m3d-dev-icon {
        display: grid;
        place-items: center;
        width: calc(24px * var(--m3d-pin-k, 1));
        height: calc(24px * var(--m3d-pin-k, 1));
        border-radius: 50%;
        background: rgba(91, 124, 255, 0.14);
      }
      .m3d-dev-icon svg {
        width: calc(18px * var(--m3d-pin-k, 1));
        height: calc(18px * var(--m3d-pin-k, 1));
      }
      .m3d-dev[data-entity^="trail:"] {
        padding: 2px 4px 2px 2px;
        font-size: 11px;
        border-color: rgba(55, 224, 255, 0.5);
      }
      .m3d-dev[data-entity^="trail:"] .m3d-dev-icon {
        color: #37e0ff;
      }
      .m3d-dev[data-entity^="trail:"] .m3d-dev-text {
        display: inline;
      }
      .m3d-dev-text {
        display: none;
        padding-right: 6px;
        color: var(--m3d-text);
        font-variant-numeric: tabular-nums;
        max-width: 160px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .m3d-dev-watt:empty {
        display: none;
      }
      .m3d-dev-watt {
        padding: 1px 6px 1px 0;
        color: #37e0ff;
        font-variant-numeric: tabular-nums;
        font-weight: 700;
      }
      .m3d-dev-on .m3d-dev-watt {
        color: #2a1a00;
      }
      .m3d-person {
        position: absolute;
        left: 0;
        top: 0;
        width: 30px;
        height: 30px;
        pointer-events: auto;
      }
      .m3d-person-tap {
        cursor: pointer;
      }
      .m3d-person-face {
        display: grid;
        place-items: center;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        overflow: hidden;
        background: var(--m3d-pc, #ff5fd2);
        color: #fff;
        font: 700 12px var(--m3d-font);
        box-shadow:
          0 0 0 2px color-mix(in srgb, var(--m3d-pc, #ff5fd2) 55%, transparent),
          0 0 18px var(--m3d-pc, #ff5fd2);
      }
      .m3d-person img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .m3d-person-figure {
        width: auto;
        height: auto;
      }
      .m3d-person-figure .m3d-person-face {
        display: none;
      }
      .m3d-person-figure .m3d-person-tag {
        position: static;
        display: block;
        transform: none;
      }
      .m3d-person-tag {
        position: absolute;
        left: 50%;
        top: calc(100% + 4px);
        transform: translateX(-50%);
        padding: 1px 7px;
        border-radius: 8px;
        background: rgba(8, 14, 28, 0.82);
        border: 1px solid
          color-mix(in srgb, var(--m3d-pc, #ff5fd2) 60%, transparent);
        color: #fff;
        font: 600 11px var(--m3d-font);
        white-space: nowrap;
      }
      .m3d-person[hidden] {
        display: none;
      }
      /* room names off: the pins go, but the "values" stay (without the name) */
      .m3d-no-room-names .m3d-pin:not(.m3d-pin-info),
      .m3d-no-room-names .m3d-pin-info .m3d-pin-name {
        display: none !important;
      }
      /* tablet level: blur over the canvas and glowing shadows are expensive on weak GPUs */
      .m3d-stage.m3d-low {
        transition: none;
      }
      .m3d-low .m3d-pin,
      .m3d-low .m3d-dev,
      .m3d-low .m3d-dev-on,
      .m3d-low .m3d-energy-item,
      .m3d-low .m3d-find input,
      .m3d-low .m3d-find-list,
      .m3d-low .m3d-find-btn,
      .m3d-low .m3d-swipe,
      .m3d-low .m3d-thumb {
        backdrop-filter: none;
        box-shadow: none;
        transition: none;
      }
      /* a shadow that pulses repaints the warning every frame: it glows steadily on the tablet level */
      .m3d-low .m3d-alert {
        animation: none;
      }
      .m3d-low .m3d-holo-link line,
      .m3d-low .m3d-holo-link circle,
      .m3d-low .m3d-holo-curve {
        filter: none;
      }
      .m3d-thumbs {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: calc(100% - 140px);
        overflow-y: auto;
        scrollbar-width: none;
        z-index: 2;
      }
      .m3d-thumb {
        position: relative;
        display: grid;
        padding: 0;
        width: 150px;
        border: 1px solid var(--m3d-line);
        border-radius: 14px;
        background: color-mix(in srgb, var(--m3d-chrome) 70%, transparent);
        color: var(--m3d-text);
        cursor: pointer;
        overflow: hidden;
        font: inherit;
        box-shadow: var(--m3d-shadow);
        opacity: 0.72;
        transition:
          opacity 0.15s,
          border-color 0.15s;
      }
      .m3d-thumb:hover,
      .m3d-thumb[aria-pressed="true"] {
        opacity: 1;
      }
      .m3d-thumb[aria-pressed="true"] {
        border-color: var(--m3d-accent);
        box-shadow:
          var(--m3d-shadow),
          0 0 0 1px var(--m3d-accent),
          0 0 18px rgba(55, 224, 255, 0.25);
      }
      .m3d-thumb img {
        display: block;
        width: 100%;
        aspect-ratio: 4 / 3;
      }
      .m3d-thumb span {
        position: absolute;
        left: 8px;
        bottom: 6px;
        font-size: 12px;
        font-weight: 600;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
      }
      .m3d-thumbs-fold {
        align-self: flex-start;
        width: 26px;
        height: 22px;
        padding: 0;
        border: 1px solid var(--m3d-line);
        border-radius: 8px;
        background: var(--m3d-chrome);
        color: var(--m3d-text);
        font-size: 11px;
        cursor: pointer;
      }
      /* folded: plain floor buttons with their names, no pictures (D177) */
      .m3d-thumbs-compact .m3d-thumb {
        padding: 6px 10px;
        min-width: 0;
      }
      .m3d-thumbs-compact .m3d-thumb span {
        position: static;
        background: none;
        padding: 0;
      }
      .m3d-thumb-house {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
      }
      .m3d-thumb-house span {
        position: static;
        text-shadow: none;
      }
      .m3d-thumbs-small .m3d-thumb {
        width: 104px;
      }
      /* at the top right, clear of the floor pictures and the switch rows (a card moves it beside its own buttons) */
      .m3d-walk-btn {
        position: absolute;
        z-index: 3;
        top: 12px;
        right: var(--m3d-walk-right, 12px);
        height: 38px;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 14px 0 10px;
        font: inherit;
        font-weight: 700;
        font-size: 14px;
        border: 1px solid rgba(55, 224, 255, 0.45);
        border-radius: 13px;
        background: var(--m3d-chrome);
        color: var(--m3d-text);
        box-shadow: var(--m3d-shadow);
        cursor: pointer;
      }
      .m3d-walk-surface {
        position: absolute;
        inset: 0;
        z-index: 4;
        touch-action: none;
        cursor: grab;
      }
      .m3d-walk-top {
        position: absolute;
        z-index: 5;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: none;
        white-space: nowrap;
      }
      .m3d-walk-room,
      .m3d-walk-exit,
      .m3d-walk-hint {
        padding: 8px 14px;
        border-radius: 14px;
        background: var(--m3d-chrome);
        color: var(--m3d-text);
        box-shadow: var(--m3d-shadow);
        font: inherit;
        font-weight: 700;
      }
      .m3d-walk-exit {
        border: 0;
        cursor: pointer;
        pointer-events: auto;
      }
      .m3d-walk-hint {
        position: absolute;
        z-index: 5;
        left: 50%;
        top: 62px;
        transform: translateX(-50%);
        max-width: min(560px, calc(100% - 32px));
        font-weight: 500;
        font-size: 13px;
        text-align: center;
        pointer-events: none;
      }
      .m3d-walk-stick {
        position: absolute;
        z-index: 5;
        right: 18px;
        bottom: calc(18px + var(--m3d-bottom-inset, 0px));
        width: 112px;
        height: 112px;
        border-radius: 50%;
        background: rgba(14, 21, 38, 0.55);
        border: 1px solid var(--m3d-line);
        display: grid;
        place-items: center;
        touch-action: none;
      }
      .m3d-walk-stick span {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: var(--m3d-accent);
        box-shadow: 0 0 16px rgba(55, 224, 255, 0.5);
        pointer-events: none;
      }
      /* with a mouse the stick is not needed */
      @media (pointer: fine) {
        .m3d-walk-stick {
          display: none;
        }
      }
      .m3d-find-btn {
        position: absolute;
        left: 12px;
        bottom: calc(10px + var(--m3d-bottom-inset, 0px));
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 13px;
        background: var(--m3d-chrome);
        color: var(--m3d-text);
        box-shadow: var(--m3d-shadow);
        cursor: pointer;
      }
      /* the star sits above the search button, its menu opens above it */
      .m3d-central-btn {
        position: absolute;
        left: 12px;
        bottom: calc(56px + var(--m3d-bottom-inset, 0px));
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 13px;
        background: var(--m3d-chrome);
        color: var(--m3d-text);
        box-shadow: var(--m3d-shadow);
        cursor: pointer;
        z-index: 3;
      }
      .m3d-central-on {
        color: var(--m3d-accent);
      }
      .m3d-central {
        position: absolute;
        left: 12px;
        bottom: calc(104px + var(--m3d-bottom-inset, 0px));
        width: min(320px, calc(100% - 24px));
        max-height: calc(100% - 140px);
        overflow-y: auto;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px 14px;
        border: 1px solid var(--m3d-line);
        border-radius: 16px;
        background: var(--m3d-chrome);
        color: var(--m3d-text);
        box-shadow: var(--m3d-shadow);
        backdrop-filter: blur(10px);
        z-index: 4;
      }
      .m3d-central > b {
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        opacity: 0.7;
      }
      .m3d-central-row {
        display: grid;
        grid-template-columns: 1fr auto auto;
        gap: 6px;
        align-items: center;
      }
      .m3d-central-row small {
        opacity: 0.6;
      }
      .m3d-central .m3d-btn {
        min-width: 64px;
      }
      .m3d-central-armed {
        background: #ff8a3d !important;
        color: #1a0d00 !important;
      }
      .m3d-central-favs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .m3d-own-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .m3d-own-btn ha-icon {
        --mdc-icon-size: 18px;
      }
      .m3d-central-hint {
        margin: 0;
        font-size: 13px;
        opacity: 0.7;
      }
      .m3d-low .m3d-central {
        backdrop-filter: none;
      }
      /* the eye sits beside the search button; alone in the corner once the view is clean */
      .m3d-osm-credit {
        position: absolute;
        right: 8px;
        bottom: 4px;
        z-index: 3;
        font-size: 10px;
        color: var(--m3d-muted, rgba(200, 210, 230, 0.7));
        opacity: 0.75;
        text-decoration: none;
      }
      .m3d-eye {
        position: absolute;
        left: 56px;
        bottom: calc(10px + var(--m3d-bottom-inset, 0px));
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--m3d-text);
        cursor: pointer;
        z-index: 4;
      }
      /* the clock in a corner of the view (view settings / card option clock) */
      .m3d-clock {
        position: absolute;
        z-index: 4;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        padding: 8px 14px;
        border-radius: 14px;
        background: rgba(4, 16, 24, 0.55);
        color: var(--m3d-text);
        line-height: 1.1;
        pointer-events: none;
        backdrop-filter: blur(6px);
      }
      .m3d-clock b {
        font-size: 30px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.02em;
      }
      .m3d-clock span {
        font-size: 13px;
        color: var(--m3d-muted);
      }
      /* Maison 3D: lightning, the camera button and the look through a camera */
      .m3d-flash {
        position: absolute;
        inset: 0;
        background: rgba(235, 240, 255, 0.55);
        pointer-events: none;
        z-index: 6;
      }
      .m3d-car {
        position: absolute;
        left: 8px;
        right: 8px;
        top: 8px;
        z-index: 8;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 12px;
        border-radius: 18px;
        background: rgba(6, 12, 20, 0.88);
        color: #fff;
        font: 600 18px/1.1 system-ui, sans-serif;
        overflow-x: auto;
      }
      .m3d-car-time {
        font-size: 30px;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
      }
      .m3d-car-wx {
        opacity: 0.85;
        white-space: nowrap;
      }
      .m3d-car-open,
      .m3d-car-btn {
        min-height: 56px;
        padding: 6px 16px;
        border: 0;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.12);
        color: #fff;
        font: inherit;
        white-space: nowrap;
        cursor: pointer;
      }
      .m3d-car-run {
        padding: 6px 12px;
        border-radius: 14px;
        background: #b26b12;
        white-space: nowrap;
      }
      .m3d-car-open.alert {
        background: #cc5446;
      }
      .m3d-car-actions {
        display: flex;
        gap: 8px;
        margin-left: auto;
      }
      .m3d-car-btn {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
      }
      .m3d-car-btn small {
        font-size: 13px;
        opacity: 0.75;
        font-weight: 500;
      }
      .m3d-car-btn.on {
        background: #2f8f5b;
      }
      .m3d-car-list {
        position: absolute;
        top: 90px;
        left: 8px;
        z-index: 9;
        padding: 10px 14px;
        border-radius: 14px;
        background: rgba(6, 12, 20, 0.94);
        color: #fff;
        font: 600 18px/1.6 system-ui, sans-serif;
      }
      .m3d-flat-btn {
        position: absolute;
        right: 12px;
        bottom: calc(166px + var(--m3d-bottom-inset, 0px));
        z-index: 5;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        border: 1px solid rgba(55, 224, 255, 0.45);
        background: var(--m3d-chrome, rgba(4, 16, 24, 0.6));
        color: var(--m3d-text, #fff);
        font: inherit;
        font-weight: 800;
        font-size: 14px;
        cursor: pointer;
      }
      .m3d-map-btn {
        bottom: calc(262px + var(--m3d-bottom-inset, 0px));
        font-size: 17px;
      }
      .m3d-map-layer {
        position: absolute;
        inset: 0;
        z-index: 11;
      }
      .m3d-map-close {
        position: absolute;
        top: 10px;
        right: 10px;
        border: 0;
        border-radius: 12px;
        padding: 8px 14px;
        background: #36d6ff;
        color: #00222c;
        font: inherit;
        font-weight: 800;
        cursor: pointer;
      }
      .m3d-snap-btn {
        bottom: calc(214px + var(--m3d-bottom-inset, 0px));
        font-size: 17px;
      }
      .m3d-flat-btn[aria-pressed="true"] {
        background: #36d6ff;
        color: #00222c;
      }
      .m3d-cam-btn {
        position: absolute;
        right: 12px;
        bottom: calc(118px + var(--m3d-bottom-inset, 0px));
        z-index: 5;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.15);
        background: rgba(4, 16, 24, 0.6);
        font-size: 18px;
        cursor: pointer;
      }
      .m3d-cam-menu {
        position: absolute;
        right: 60px;
        bottom: calc(118px + var(--m3d-bottom-inset, 0px));
        z-index: 6;
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 6px;
        border-radius: 12px;
        background: rgba(4, 16, 24, 0.85);
      }
      .m3d-cam-menu button {
        text-align: left;
        border: 0;
        border-radius: 8px;
        padding: 8px 10px;
        background: rgba(255, 255, 255, 0.06);
        color: var(--m3d-text);
        cursor: pointer;
      }
      .m3d-cam-menu small {
        color: var(--m3d-muted);
        margin-left: 6px;
      }
      .m3d-look-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        pointer-events: none;
        z-index: 4;
        transition: opacity 0.2s;
      }
      .m3d-look-full {
        object-fit: contain;
        background: #000;
        z-index: 7;
      }
      .m3d-look-bar {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        bottom: calc(60px + var(--m3d-bottom-inset, 0px));
        z-index: 8;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 12px;
        border-radius: 14px;
        background: rgba(4, 16, 24, 0.8);
        color: var(--m3d-text);
      }
      .m3d-look-bar button {
        border: 0;
        border-radius: 8px;
        padding: 6px 10px;
        background: rgba(255, 255, 255, 0.1);
        color: var(--m3d-text);
        cursor: pointer;
      }
      /* Maison 3D: prayer times under the clock */
      .m3d-prayer-next {
        font-size: 15px;
        margin-top: 4px;
      }
      .m3d-clock .m3d-prayer-next b {
        font-size: 15px;
        letter-spacing: 0;
      }
      .m3d-prayer-next em {
        font-style: normal;
        color: var(--m3d-muted);
        font-size: 13px;
      }
      .m3d-prayer-list {
        display: grid;
        grid-template-columns: auto auto;
        column-gap: 12px;
        row-gap: 1px;
        margin-top: 4px;
      }
      .m3d-clock .m3d-prayer-list span {
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }
      .m3d-clock .m3d-prayer-list span.m3d-prayer-on {
        color: var(--m3d-accent, #4fd1ff);
        font-weight: 700;
      }
      /* at the top it sits under the energy strip and the walk button */
      .m3d-clock-tl {
        top: 64px;
        left: 12px;
      }
      .m3d-clock-tr {
        top: 64px;
        right: 12px;
      }
      .m3d-clock-bl {
        bottom: calc(66px + var(--m3d-bottom-inset, 0px));
        left: 12px;
      }
      .m3d-clock-br {
        bottom: calc(66px + var(--m3d-bottom-inset, 0px));
        right: 12px;
      }
      .m3d-mic {
        position: absolute;
        bottom: calc(6px + var(--m3d-bottom-inset, 0px));
        /* a big target: it is tapped from across the room, often with a thumb */
        width: 52px;
        height: 52px;
        touch-action: manipulation;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--m3d-text);
        cursor: pointer;
        z-index: 4;
      }
      .m3d-mic-on {
        color: #ff5a6a;
        border-color: #ff5a6a;
        box-shadow: 0 0 12px rgba(255, 90, 106, 0.7);
      }
      .m3d-mic-say {
        position: absolute;
        bottom: calc(66px + var(--m3d-bottom-inset, 0px));
        max-width: min(420px, calc(100% - 80px));
        padding: 6px 12px;
        border-radius: 14px;
        background: rgba(8, 16, 34, 0.85);
        border: 1px solid rgba(160, 240, 255, 0.35);
        color: var(--m3d-text);
        font-size: 14px;
        z-index: 4;
      }
      .m3d-announce {
        position: absolute;
        left: 50%;
        top: 18%;
        transform: translateX(-50%);
        max-width: min(640px, calc(100% - 32px));
        padding: 16px 26px;
        border-radius: 18px;
        background: rgba(8, 16, 34, 0.9);
        border: 1px solid rgba(160, 240, 255, 0.6);
        box-shadow: 0 0 24px rgba(0, 229, 255, 0.35);
        color: var(--m3d-text);
        font-size: clamp(20px, 4vw, 34px);
        text-align: center;
        z-index: 6;
      }
      .m3d-mic-err {
        border-color: rgba(255, 90, 106, 0.7);
      }
      .m3d-eye-clean {
        left: 12px;
        opacity: 0.55;
      }
      .m3d-eye:hover,
      .m3d-eye-clean:hover {
        opacity: 1;
      }
      .m3d-find {
        position: absolute;
        left: 12px;
        bottom: calc(10px + var(--m3d-bottom-inset, 0px));
        width: min(340px, calc(100% - 24px));
        display: flex;
        flex-direction: column-reverse;
        gap: 6px;
        z-index: 3;
      }
      /* opened from the phone view's "More": above the line that says what needs a look */
      .m3d-find-up {
        bottom: calc(66px + var(--m3d-bottom-inset, 0px));
      }
      .m3d-find input {
        box-sizing: border-box;
        width: 100%;
        height: 42px;
        padding: 0 42px 0 14px;
        border: 1px solid var(--m3d-line);
        border-radius: 14px;
        background: var(--m3d-chrome);
        color: var(--m3d-text);
        font: inherit;
        font-size: 15px;
        box-shadow: var(--m3d-shadow);
        backdrop-filter: blur(8px);
      }
      .m3d-find-close {
        position: absolute;
        right: 6px;
        bottom: 6px;
        width: 30px;
        height: 30px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--m3d-muted);
        cursor: pointer;
      }
      .m3d-find-list {
        display: grid;
        padding: 6px;
        border-radius: 14px;
        background: var(--m3d-chrome);
        box-shadow: var(--m3d-shadow);
        backdrop-filter: blur(8px);
      }
      .m3d-find-list button {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--m3d-text);
        text-align: left;
        font: inherit;
        cursor: pointer;
      }
      .m3d-find-list button:hover,
      .m3d-find-list button:focus-visible {
        background: rgba(127, 127, 127, 0.14);
      }
      .m3d-find-list b {
        display: block;
        font-weight: 600;
      }
      .m3d-find-list small,
      .m3d-find-list p {
        color: var(--m3d-muted);
        font-size: 12px;
        margin: 0;
      }
      .m3d-find-list p {
        padding: 8px 10px;
      }
      .m3d-find-icon {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border-radius: 10px;
        background: rgba(127, 127, 127, 0.15);
        flex: none;
      }
      .m3d-find-icon svg {
        width: 16px;
        height: 16px;
      }
      .m3d-swipe {
        position: absolute;
        transform: translate(-50%, calc(-100% - 28px));
        display: grid;
        grid-template-columns: auto auto;
        align-items: center;
        gap: 2px 12px;
        padding: 8px 12px;
        border-radius: 14px;
        background: var(--m3d-chrome);
        box-shadow: var(--m3d-shadow);
        pointer-events: none;
        white-space: nowrap;
        z-index: 4;
      }
      /* time travel: the clock sits at the top centre, the warnings below it */
      .m3d-replay .m3d-alert-banner {
        top: 74px;
      }
      /* the time bar takes the bottom: the heat legend moves up under the energy values */
      .m3d-replay .m3d-legend,
      .m3d-replay.m3d-has-alerts .m3d-legend {
        bottom: auto;
        top: 62px;
      }
      .m3d-replay .m3d-energy {
        max-width: calc(50% - 96px);
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        pointer-events: auto;
      }
      .m3d-replay .m3d-energy > * {
        flex: none;
      }
      /* the warnings sit below the clock, so the energy values stay at the top */
      .m3d-replay.m3d-has-alerts .m3d-energy {
        top: 10px;
      }
      @container fp3d (max-width: 700px) {
        .m3d-replay .m3d-energy,
        .m3d-replay.m3d-has-alerts .m3d-energy {
          top: 68px;
          max-width: calc(100% - 24px);
        }
        .m3d-replay .m3d-alert-banner,
        .m3d-replay .m3d-legend {
          top: 116px;
        }
        .m3d-replay.m3d-has-alerts .m3d-legend {
          top: 164px;
        }
      }
      .m3d-info {
        grid-template-columns: auto;
        z-index: 5;
      }
      .m3d-swipe.m3d-info b {
        font-size: 15px;
      }
      .m3d-swipe span {
        font-size: 12px;
        color: var(--m3d-muted);
      }
      .m3d-swipe b {
        grid-row: 2;
        font: 700 22px var(--m3d-title-font);
      }
      .m3d-swipe i {
        grid-row: 1 / 3;
        grid-column: 2;
        position: relative;
        width: 10px;
        height: 44px;
        border-radius: 5px;
        background: rgba(127, 127, 127, 0.25);
        overflow: hidden;
      }
      .m3d-swipe em {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        background: var(--m3d-warm);
      }
      .m3d-menu-backdrop {
        position: absolute;
        inset: 0;
        z-index: 5;
      }
      .m3d-central-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .m3d-central-top > b {
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--m3d-muted);
      }
      .m3d-central-gear {
        padding: 4px 10px;
        font-size: 12px;
      }
      /* a module's sheet and the ⚙ settings: a glass box in the middle, over a dim backdrop */
      .m3d-sheet-backdrop {
        position: absolute;
        inset: 0;
        z-index: 7;
        background: rgba(4, 8, 16, 0.35);
      }
      .m3d-pop {
        width: min(560px, calc(100% - 24px));
      }
      .m3d-pop.m3d-pop-wide {
        width: min(960px, calc(100% - 24px));
      }
      .m3d-pop-big {
        display: block;
        width: 100%;
        max-height: calc(100vh - 160px);
        object-fit: contain;
        border-radius: 12px;
        background: #000;
      }
      .m3d-pop-groups {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .m3d-pop-groups h4 {
        margin: 0 0 6px;
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--m3d-muted, #8fa0c0);
      }
      .m3d-pop-strong h4 {
        color: var(--m3d-accent, #37e0ff);
      }
      .m3d-pop-row {
        display: grid;
        grid-template-columns: 96px 1fr;
        gap: 10px;
        align-items: baseline;
        padding: 6px 0 6px 12px;
        border-left: 3px solid var(--cal, #37e0ff);
        margin-bottom: 4px;
      }
      .m3d-pop-lead {
        font-variant-numeric: tabular-nums;
        color: var(--m3d-muted, #8fa0c0);
        font-size: 13px;
      }
      .m3d-pop-sum {
        font-size: 15px;
      }
      .m3d-pop-sum small {
        color: var(--m3d-muted, #8fa0c0);
      }
      .m3d-pop-media,
      .m3d-pop-person {
        display: flex;
        gap: 16px;
        align-items: center;
      }
      .m3d-pop-cover {
        width: 160px;
        height: 160px;
        object-fit: cover;
        border-radius: 12px;
        background: #000;
        flex: none;
      }
      .m3d-pop-sym {
        font-size: 72px;
        line-height: 1;
        flex: none;
      }
      .m3d-pop-mediatext {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
      }
      .m3d-pop-mediatext b {
        font-size: 18px;
      }
      .m3d-pop-mediatext span {
        color: var(--m3d-muted, #8fa0c0);
      }
      .m3d-pop-ctl {
        display: flex;
        gap: 8px;
        margin-top: 6px;
      }
      .m3d-pop-rowlive .m3d-pop-lead {
        color: var(--m3d-accent, #37e0ff);
        font-weight: 700;
      }
      .m3d-pop-groups h4 {
        cursor: pointer;
      }
      .m3d-pop-sum em {
        display: block;
        font-style: normal;
        font-size: 13px;
        color: var(--m3d-muted, #8fa0c0);
        margin-top: 2px;
      }
      .m3d-pop-form {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        margin-top: 6px;
      }
      .m3d-pop-in {
        flex: 1 1 140px;
        min-width: 0;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--m3d-line);
        background: rgba(255, 255, 255, 0.06);
        color: inherit;
        font: inherit;
      }
      .m3d-pop-addbtn {
        align-self: flex-start;
        margin-top: 4px;
      }
      .m3d-pop-todo {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .m3d-pop-todoitem {
        display: flex;
        gap: 12px;
        align-items: center;
        padding: 8px 6px;
        border-radius: 10px;
        font-size: 16px;
        cursor: pointer;
      }
      .m3d-pop-todoitem:hover {
        background: rgba(255, 255, 255, 0.05);
      }
      .m3d-pop-todoitem input {
        width: 22px;
        height: 22px;
        accent-color: var(--m3d-accent, #37e0ff);
      }
      .m3d-pop-done span {
        text-decoration: line-through;
        color: var(--m3d-muted, #8fa0c0);
      }
      .m3d-pop-people {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .m3d-pop-personrow {
        display: flex;
        gap: 12px;
        align-items: center;
        opacity: 0.6;
      }
      .m3d-pop-personrow.m3d-pop-bright {
        opacity: 1;
      }
      .m3d-pop-personrow img,
      .m3d-pop-initial {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        object-fit: cover;
        background: rgba(255, 255, 255, 0.1);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        flex: none;
      }
      .m3d-pop-personrow div {
        display: flex;
        flex-direction: column;
      }
      .m3d-pop-personrow span {
        color: var(--m3d-muted, #8fa0c0);
        font-size: 13px;
      }
      .m3d-pop-h {
        margin: 10px 0 4px;
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--m3d-muted, #8fa0c0);
      }
      .m3d-pop-line {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 12px;
        align-items: baseline;
        font-size: 18px;
      }
      .m3d-pop-line span + span {
        color: var(--m3d-muted, #8fa0c0);
        font-size: 14px;
      }
      .m3d-pop-line em,
      .m3d-pop-mediatext em {
        font-style: normal;
        color: var(--m3d-accent, #37e0ff);
        font-size: 14px;
      }
      .m3d-pop-waste {
        margin: 0;
      }
      .m3d-pop-tiles {
        display: flex;
        gap: 10px;
        margin-top: 12px;
      }
      .m3d-pop-tiles div {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 8px 4px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.05);
      }
      .m3d-pop-tiles span {
        font-size: 26px;
      }
      .m3d-pop-tiles small {
        color: var(--m3d-muted, #8fa0c0);
      }
      .m3d-pop-live {
        aspect-ratio: 16 / 9;
        overflow: hidden;
      }
      .m3d-sheet {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: min(440px, calc(100% - 24px));
        max-height: calc(100% - 40px);
        overflow-y: auto;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 14px 16px 16px;
        border: 1px solid var(--m3d-line);
        border-radius: 18px;
        background: var(--m3d-chrome);
        color: var(--m3d-text);
        box-shadow: var(--m3d-shadow);
        backdrop-filter: blur(12px);
        z-index: 8;
      }
      .m3d-sheet header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 16px;
      }
      .m3d-sheet-x {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 1px solid var(--m3d-line);
        background: transparent;
        color: inherit;
        cursor: pointer;
      }
      .m3d-sheet-choice,
      .m3d-sheet-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .m3d-sheet-chip {
        min-height: 40px;
        padding: 0 14px;
        border-radius: 12px;
        border: 1px solid var(--m3d-line);
        background: color-mix(
          in srgb,
          var(--m3d-accent, #37e0ff) 10%,
          transparent
        );
        color: inherit;
        font: inherit;
        font-size: 14px;
        cursor: pointer;
      }
      .m3d-sheet-chip:hover {
        border-color: var(--m3d-accent, #37e0ff);
      }
      .m3d-sheet-row {
        display: flex;
        gap: 6px;
      }
      .m3d-sheet-input {
        flex: 1;
        min-width: 0;
        min-height: 38px;
        padding: 0 10px;
        border-radius: 10px;
        border: 1px solid var(--m3d-line);
        background: rgba(0, 0, 0, 0.18);
        color: inherit;
        font: inherit;
      }
      .m3d-sheet-lines p,
      .m3d-set-note {
        margin: 0;
        color: var(--m3d-muted);
        font-size: 12px;
      }
      .m3d-settings h4 {
        margin: 6px 0 0;
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--m3d-muted);
      }
      .m3d-set-check {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
      }
      .m3d-set-field {
        display: grid;
        gap: 4px;
        font-size: 13px;
        color: var(--m3d-muted);
      }
      .m3d-set-field select,
      .m3d-set-field textarea {
        font: inherit;
        font-size: 14px;
        color: var(--m3d-text);
        background: rgba(0, 0, 0, 0.18);
        border: 1px solid var(--m3d-line);
        border-radius: 8px;
        padding: 6px 8px;
      }
      .m3d-sheet-gear {
        align-self: flex-start;
        border: 0;
        background: none;
        color: var(--m3d-muted);
        font: inherit;
        font-size: 13px;
        padding: 4px 0;
        cursor: pointer;
      }
      .m3d-sheet-gear:hover {
        color: var(--m3d-accent);
      }
      .m3d-set-module {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding-top: 4px;
        border-top: 1px solid var(--m3d-line);
      }
      .m3d-note {
        position: absolute;
        left: 50%;
        bottom: calc(80px + var(--m3d-bottom-inset, 0px));
        transform: translateX(-50%);
        max-width: calc(100% - 32px);
        padding: 8px 14px;
        border-radius: 999px;
        background: var(--m3d-chrome);
        border: 1px solid var(--m3d-line);
        color: var(--m3d-text);
        font-size: 13px;
        box-shadow: var(--m3d-shadow);
        z-index: 9;
        pointer-events: none;
      }
      /* a tour's stop: what the view is looking at, large enough to read from across the room */
      .m3d-tour-stop {
        position: absolute;
        left: 50%;
        top: calc(64px + env(safe-area-inset-top, 0px));
        transform: translateX(-50%);
        max-width: calc(100% - 32px);
        padding: 10px 18px;
        border-radius: 14px;
        background: rgba(6, 12, 24, 0.82);
        border: 1px solid rgba(62, 232, 255, 0.6);
        box-shadow: 0 0 22px rgba(62, 232, 255, 0.25);
        color: #e6ecff;
        font-size: 18px;
        font-weight: 600;
        text-align: center;
        z-index: 9;
        pointer-events: none;
      }
      .m3d-tour-step {
        margin-right: 10px;
        font-size: 13px;
        font-weight: 400;
        opacity: 0.7;
      }
      /* a camera's new detection as a small picture (#442) */
      .m3d-campop {
        position: absolute;
        right: 12px;
        bottom: calc(var(--m3d-bottom-inset, 0px) + 64px);
        z-index: 5;
        width: min(360px, 70vw);
        border-radius: 14px;
        overflow: hidden;
        background: rgba(8, 16, 34, 0.9);
        border: 1px solid rgba(255, 120, 120, 0.6);
        box-shadow: 0 0 26px rgba(255, 80, 80, 0.35);
      }
      .m3d-campop-img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        padding: 0;
        border: 0;
        background: #000;
        cursor: pointer;
      }
      .m3d-campop-img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .m3d-campop-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 10px;
        font-size: 13px;
        color: #ffd6d6;
      }
      .m3d-through {
        position: absolute;
        inset: 0;
        z-index: 4;
        pointer-events: none;
      }
      /* the camera wall: a glass sheet over the scene with every camera's picture */
      .m3d-wall {
        position: absolute;
        inset: 56px 12px calc(var(--m3d-bottom-inset, 0px) + 12px);
        z-index: 5;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 16px;
        background: rgba(8, 16, 34, 0.86);
        border: 1px solid rgba(160, 240, 255, 0.4);
        box-shadow: 0 0 28px rgba(55, 224, 255, 0.25);
        overflow: auto;
      }
      .m3d-wall-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-weight: 600;
        color: #e6fbff;
      }
      .m3d-wall-pro {
        margin: 0;
        color: #ffd75a;
      }
      .m3d-wall-head .m3d-wall-title {
        flex: 1;
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 0 8px;
      }
      .m3d-wall-title b {
        color: #ff6b6b;
        font-weight: 600;
      }
      .m3d-wall-tools {
        display: flex;
        gap: 6px;
      }
      .m3d-wall-big {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        overflow: hidden;
        background: #0a1426;
      }
      .m3d-wall-big img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      /* the stream player: a bare card, as wide as the sheet allows for a 16:9 picture */
      .m3d-wall-big > hui-picture-entity-card,
      .m3d-wall-big > hui-error-card {
        width: min(100%, calc((100vh - 200px) * 16 / 9));
        --ha-card-background: transparent;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
      .m3d-wall-grid {
        flex: 1;
        display: grid;
        align-content: safe center;
        justify-content: center;
        gap: 12px;
        min-height: 0;
        overflow-y: auto;
      }
      .m3d-wall-cam {
        position: relative;
        padding: 0;
        border: 1px solid rgba(160, 240, 255, 0.3);
        border-radius: 12px;
        overflow: hidden;
        background: #0a1426;
        cursor: pointer;
        width: 100%;
        height: 100%;
      }
      .m3d-wall-cam img,
      .m3d-wall-none {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #8aa;
      }
      .m3d-wall-seen {
        border-color: rgba(255, 80, 90, 0.9);
        box-shadow: 0 0 14px rgba(255, 60, 70, 0.5);
      }
      .m3d-wall-name {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 4px 8px;
        font-size: 12px;
        text-align: left;
        color: #e6fbff;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
      }
      .m3d-wall-name b {
        color: #ff6b6b;
        font-weight: 600;
      }
      .m3d-pro {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 6;
        display: flex;
        flex-direction: column;
        gap: 8px;
        /* left: 50% leaves only half the width to shrink into: a width of its own keeps the buttons inside */
        width: min(320px, calc(100% - 60px));
        padding: 16px 18px;
        border-radius: 14px;
        background: var(--m3d-chrome-solid);
        border: 1px solid var(--m3d-accent);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      }
      .m3d-pro div {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .m3d-pro a {
        text-decoration: none;
      }
      .m3d-flash::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 3;
        background: rgba(225, 238, 255, 0.4);
        pointer-events: none;
      }
      .m3d-through-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: var(--m3d-blend);
      }
      .m3d-through-live {
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
      .m3d-through-live > * {
        width: 100%;
        --ha-card-background: transparent;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
      .m3d-through-img:fullscreen {
        opacity: 1;
        object-fit: contain;
        background: #000;
      }
      .m3d-through-bar {
        position: absolute;
        left: 50%;
        bottom: calc(var(--m3d-bottom-inset, 0px) + 14px);
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: calc(100% - 32px);
        padding: 8px 10px 8px 16px;
        border-radius: 999px;
        background: var(--m3d-chrome);
        backdrop-filter: blur(12px);
        border: 1px solid var(--m3d-line);
        pointer-events: auto;
      }
      .m3d-through-name {
        font-weight: 600;
        white-space: nowrap;
      }
      /* a small note that the picture is a still, so nobody wonders why it does not move */
      .m3d-still {
        font-size: 11px;
        font-weight: 400;
        opacity: 0.65;
        white-space: nowrap;
        margin-left: 6px;
      }
      .m3d-through-bar input[type="range"] {
        width: 140px;
        accent-color: var(--m3d-accent);
      }
      .m3d-through-on
        :is(
          .m3d-pin,
          .m3d-dev,
          .m3d-energy,
          .m3d-legend,
          .m3d-thumbs,
          .m3d-scenes,
          .m3d-find-btn,
          .m3d-stats
        ) {
        display: none;
      }
      m3d-quick-menu {
        position: absolute;
        z-index: 6;
      }
      .m3d-dev-found {
        animation: m3d-found 0.6s ease-in-out 4;
      }
      @keyframes m3d-found {
        50% {
          scale: 1.35;
          filter: drop-shadow(0 0 12px var(--m3d-accent));
        }
      }
      .m3d-legend {
        position: absolute;
        left: 12px;
        /* above the star button */
        bottom: calc(104px + var(--m3d-bottom-inset, 0px));
        display: grid;
        gap: 4px;
        min-width: 180px;
        padding: 8px 11px;
        border-radius: 12px;
        background: var(--m3d-chrome);
        box-shadow: var(--m3d-shadow);
        font-size: 12px;
        pointer-events: none;
      }
      .m3d-legend-bar {
        height: 8px;
        border-radius: 4px;
      }
      .m3d-legend-range {
        display: flex;
        justify-content: space-between;
        color: var(--m3d-muted);
        font-variant-numeric: tabular-nums;
      }
      .m3d-legend-none {
        color: var(--m3d-warm);
      }
      /* Energie Pro: the glass hologram beside the house */
      .m3d-holo {
        position: absolute;
        left: 0;
        top: 0;
        z-index: 4;
        width: 236px;
        padding: 12px 14px 11px;
        border-radius: 16px;
        overflow: hidden;
        cursor: pointer;
        background: linear-gradient(
          140deg,
          rgba(150, 235, 255, 0.2) 0%,
          rgba(70, 140, 230, 0.08) 45%,
          rgba(20, 60, 140, 0.05) 100%
        );
        backdrop-filter: blur(7px) saturate(150%);
        -webkit-backdrop-filter: blur(7px) saturate(150%);
        border: 1px solid rgba(160, 240, 255, 0.55);
        box-shadow:
          0 0 28px rgba(55, 224, 255, 0.35),
          0 0 2px rgba(200, 250, 255, 0.9),
          inset 0 1px 0 rgba(255, 255, 255, 0.45),
          inset 0 0 36px rgba(55, 224, 255, 0.14);
        color: #e6fbff;
        font-size: 12px;
        line-height: 1.35;
        text-shadow: 0 0 6px rgba(80, 220, 255, 0.55);
        will-change: transform;
        transform-origin: 0 0;
      }
      .m3d-holo[hidden],
      .m3d-holo-link[hidden] {
        display: none;
      }
      /* a device's card: smaller than the plant's */
      /* the now-playing card: cover, titles, transport and volume */
      .m3d-holo-media .m3d-holo-head {
        cursor: pointer;
      }
      .m3d-holo-track {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 6px;
      }
      .m3d-holo-cover {
        width: 46px;
        height: 46px;
        border-radius: 8px;
        object-fit: cover;
        flex: none;
        box-shadow: 0 0 12px rgba(55, 224, 255, 0.35);
      }
      .m3d-holo-cover-none {
        display: grid;
        place-items: center;
        font-size: 22px;
        background: rgba(55, 224, 255, 0.15);
        color: #a8f0ff;
      }
      .m3d-holo-titles {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .m3d-holo-titles b {
        font-size: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 170px;
      }
      .m3d-holo-titles span {
        font-size: 12px;
        opacity: 0.8;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 170px;
      }
      .m3d-holo-media-controls {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
      }
      .m3d-holo-media-controls button {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.4);
        background: rgba(8, 16, 34, 0.6);
        color: var(--m3d-text);
        cursor: pointer;
        font-size: 12px;
      }
      .m3d-holo-media-controls button:disabled {
        opacity: 0.3;
        cursor: default;
      }
      .m3d-holo-media-controls input[type="range"] {
        width: 70px;
        accent-color: var(--m3d-accent);
      }
      .m3d-holo-car-main {
        display: flex;
        align-items: baseline;
        gap: 8px;
        margin-top: 4px;
      }
      .m3d-holo-car-main b {
        font-size: 22px;
        font-variant-numeric: tabular-nums;
      }
      .m3d-holo-car-main span {
        font-size: 12px;
        opacity: 0.85;
      }
      .m3d-holo-car-bar {
        height: 5px;
        margin-top: 6px;
        border-radius: 3px;
        background: rgba(160, 240, 255, 0.15);
        overflow: hidden;
      }
      .m3d-holo-car-bar i {
        display: block;
        height: 100%;
        border-radius: 3px;
        box-shadow: 0 0 8px currentColor;
      }
      .m3d-holo-meters {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 10px;
      }
      .m3d-holo-mrow {
        display: grid;
        grid-template-columns: 50px 64px 1fr;
        align-items: center;
        gap: 6px;
        margin-top: 5px;
        font-size: 12px;
      }
      .m3d-holo-mrow span {
        opacity: 0.8;
      }
      .m3d-holo-mrow b {
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .m3d-holo-mrow i {
        position: relative;
        height: 4px;
        border-radius: 2px;
        /* red – yellow – green (the ideal range in the middle) – yellow – red */
        background: linear-gradient(
          90deg,
          rgba(255, 77, 64, 0.35),
          rgba(255, 204, 64, 0.35) 25%,
          rgba(77, 255, 128, 0.45) 40%,
          rgba(77, 255, 128, 0.45) 60%,
          rgba(255, 204, 64, 0.35) 75%,
          rgba(255, 77, 64, 0.35)
        );
      }
      .m3d-holo-mrow-none {
        visibility: hidden;
      }
      .m3d-holo-mrow em {
        position: absolute;
        top: -2px;
        width: 8px;
        height: 8px;
        margin-left: -4px;
        border-radius: 50%;
        box-shadow: 0 0 6px currentColor;
      }
      .m3d-holo-more {
        display: block;
        margin: 6px 0 0 auto;
        padding: 2px 9px;
        border: 1px solid
          color-mix(in srgb, var(--m3d-accent, #37e0ff) 45%, transparent);
        border-radius: 9px;
        background: transparent;
        color: var(--m3d-accent, #37e0ff);
        font: 600 11px var(--m3d-font);
        cursor: pointer;
        pointer-events: auto;
      }
      .m3d-holo-mline {
        margin-top: 5px;
        font-size: 12px;
        opacity: 0.85;
      }
      /* a bright style (Day, Homely, Architect's model, Pastel, Wood & paper): the darker glass of the module cards,
         so the light text stays readable over a light house and sky (#1126) */
      .m3d-bright .m3d-holo:not(.m3d-holo-plain) {
        background: linear-gradient(
          140deg,
          rgba(40, 80, 130, 0.62) 0%,
          rgba(12, 28, 58, 0.78) 55%,
          rgba(8, 18, 40, 0.82) 100%
        );
      }
      /* a module's richer card: a state line, a second big value, a chain, cells, a hint */
      .m3d-holo.m3d-holo-mod-wide {
        width: 236px;
        /* a denser card: darker glass, so its many small values stay readable over a bright room */
        background: linear-gradient(
          140deg,
          rgba(40, 80, 130, 0.62) 0%,
          rgba(12, 28, 58, 0.78) 55%,
          rgba(8, 18, 40, 0.82) 100%
        );
      }
      .m3d-holo-mod-wide .m3d-holo-mrow {
        grid-template-columns: 74px 78px 1fr;
      }
      .m3d-holo-ping {
        box-shadow:
          0 0 0 2px var(--m3d-accent, #37e0ff),
          0 0 26px rgba(55, 224, 255, 0.55);
      }
      .m3d-holo-status {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 6px;
        padding: 4px 8px;
        border-radius: 9px;
        font-size: 13.5px;
        color: var(--st, #37e0ff);
        background: color-mix(in srgb, var(--st, #37e0ff) 14%, transparent);
        border: 1px solid
          color-mix(in srgb, var(--st, #37e0ff) 45%, transparent);
      }
      .m3d-holo-status i {
        font-style: normal;
      }
      .m3d-holo-status span {
        margin-left: auto;
        font-size: 11px;
        color: inherit;
        opacity: 0.8;
        white-space: nowrap;
      }
      .m3d-holo-mod-main em {
        margin-left: auto;
        display: grid;
        justify-items: end;
        font-style: normal;
        line-height: 1.1;
      }
      .m3d-holo-mod-main em b {
        font-size: 18px;
      }
      .m3d-holo-mod-main em small {
        font-size: 10.5px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .m3d-holo-chain {
        display: flex;
        align-items: stretch;
        gap: 3px;
        margin-top: 7px;
      }
      .m3d-holo-chain > div,
      .m3d-holo-cells > div {
        flex: 1;
        min-width: 0;
        display: grid;
        padding: 3px 5px;
        border-radius: 7px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(160, 240, 255, 0.16);
      }
      .m3d-holo-chain small,
      .m3d-holo-cells small {
        font-size: 10px;
        opacity: 0.75;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .m3d-holo-chain b,
      .m3d-holo-cells b {
        font-size: 12.5px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .m3d-holo-chain s {
        align-self: center;
        text-decoration: none;
        opacity: 0.6;
        font-size: 11px;
      }
      .m3d-holo-chain-note {
        margin-top: 3px;
        font-size: 11px;
        text-align: right;
        opacity: 0.9;
      }
      .m3d-holo-cells {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
        margin-top: 7px;
      }
      .m3d-holo-hint {
        margin-top: 6px;
        padding: 4px 7px;
        border-radius: 7px;
        font-size: 11.5px;
        color: var(--hint, #ffc04d);
        background: color-mix(in srgb, var(--hint, #ffc04d) 13%, transparent);
        border-left: 3px solid var(--hint, #ffc04d);
      }
      .m3d-holo-mrow-fill {
        background: rgba(160, 240, 255, 0.14) !important;
        overflow: hidden;
      }
      .m3d-holo-mrow-fill s {
        display: block;
        height: 100%;
        border-radius: 2px;
        box-shadow: 0 0 6px currentColor;
      }
      .m3d-holo-spark-label {
        margin-top: 6px;
        font-size: 10.5px;
        opacity: 0.7;
      }
      .m3d-holo-spark-label + .m3d-holo-spark {
        margin-top: 1px;
      }
      .m3d-holo-spark {
        display: block;
        width: 100%;
        height: 22px;
        margin-top: 6px;
      }
      .m3d-holo-spark polyline {
        fill: none;
        stroke-width: 1.6;
        vector-effect: non-scaling-stroke;
        stroke-linejoin: round;
      }
      /* a module's chips (Pool Pro: ball valves and the six-way valve, set by hand) */
      .m3d-holo-chips {
        display: grid;
        gap: 4px;
        margin-top: 4px;
        max-height: 220px;
        overflow-y: auto;
        pointer-events: auto;
      }
      .m3d-holo-chip,
      .m3d-holo-chip-row button {
        font: inherit;
        font-size: 11.5px;
        color: inherit;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(91, 124, 255, 0.35);
        border-radius: 8px;
        padding: 4px 8px;
        cursor: pointer;
        text-align: left;
      }
      .m3d-holo-chip {
        display: grid;
        grid-template-columns: 14px 1fr auto;
        gap: 6px;
        align-items: center;
      }
      .m3d-holo-chip i {
        font-style: normal;
        color: #ff6b5a;
      }
      .m3d-holo-chip.m3d-holo-on i {
        color: #4dff9a;
      }
      .m3d-holo-chip small {
        opacity: 0.75;
      }
      .m3d-holo-valve-pos {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .m3d-holo-on {
        border-color: var(--m3d-accent) !important;
        color: var(--m3d-accent) !important;
      }
      .m3d-holo-vol {
        font-size: 11px;
        opacity: 0.8;
        font-variant-numeric: tabular-nums;
      }
      .m3d-holo-dev {
        width: 184px;
        padding: 10px 12px 9px;
      }
      /* tablet level: no blur and no sheen, the glass is painted */
      .m3d-holo-plain {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        background: rgba(12, 26, 50, 0.9);
      }
      .m3d-holo-plain .m3d-holo-sheen,
      .m3d-holo-plain .m3d-holo-scan {
        display: none;
      }
      /* the thin line from the solar field up to the card, with a dot on the field */
      .m3d-holo-link {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 3;
        pointer-events: none;
        overflow: visible;
      }
      .m3d-holo-link line {
        stroke: rgba(160, 240, 255, 0.75);
        stroke-width: 1.2;
        filter: drop-shadow(0 0 3px rgba(55, 224, 255, 0.8));
      }
      .m3d-holo-link circle {
        fill: #cffaff;
        stroke: rgba(55, 224, 255, 0.8);
        stroke-width: 2;
        filter: drop-shadow(0 0 4px rgba(55, 224, 255, 0.9));
      }
      .m3d-holo-min {
        width: 150px;
      }
      .m3d-holo-sheen {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          115deg,
          rgba(255, 255, 255, 0.22) 0%,
          rgba(255, 255, 255, 0) 32%,
          rgba(255, 255, 255, 0) 68%,
          rgba(255, 255, 255, 0.07) 100%
        );
        pointer-events: none;
      }
      .m3d-holo-scan {
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(
          0deg,
          rgba(160, 240, 255, 0.06) 0 1px,
          transparent 1px 4px
        );
        pointer-events: none;
      }
      .m3d-holo-body {
        position: relative;
      }
      .m3d-holo-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 10px;
        letter-spacing: 0.14em;
        color: #8ff0ff;
        text-transform: uppercase;
      }
      .m3d-holo-live {
        color: #5dffb0;
      }
      .m3d-holo-big {
        display: flex;
        align-items: baseline;
        gap: 9px;
        margin: 6px 0 1px;
      }
      .m3d-holo-big b {
        font-size: 26px;
        color: #ffe27a;
        text-shadow: 0 0 12px rgba(255, 210, 80, 0.85);
        font-variant-numeric: tabular-nums;
      }
      .m3d-holo-big span,
      .m3d-holo-sub {
        color: #aee9ff;
      }
      .m3d-holo-sub {
        margin-bottom: 6px;
      }
      .m3d-holo-plants {
        display: grid;
        grid-template-columns: auto auto;
        justify-content: space-between;
        column-gap: 10px;
        margin: 0 0 5px;
        font-size: 11px;
        color: #aee9ff;
      }
      .m3d-holo-plants b {
        color: #ffe27a;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .m3d-holo-sub b,
      .m3d-holo-cell b,
      .m3d-holo-foot b {
        color: #fff;
        font-variant-numeric: tabular-nums;
      }
      .m3d-holo-curve {
        display: block;
        margin-bottom: 7px;
        filter: drop-shadow(0 0 4px rgba(255, 215, 90, 0.7));
      }
      .m3d-holo-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .m3d-holo-cell {
        border-left: 2px solid #aee9ff;
        padding-left: 6px;
      }
      .m3d-holo-cell span {
        font-size: 11px;
      }
      .m3d-holo-bat {
        border-left-color: #5dffb0;
      }
      .m3d-holo-bat span {
        color: #5dffb0;
      }
      .m3d-holo-exp {
        border-left-color: #4ff6ff;
      }
      .m3d-holo-exp span {
        color: #4ff6ff;
      }
      .m3d-holo-imp {
        border-left-color: #ff6fb0;
      }
      .m3d-holo-imp span {
        color: #ff8fc4;
      }
      .m3d-holo-house {
        border-left-color: #a9c0ff;
      }
      .m3d-holo-wb {
        border-left-color: #63c9ff;
      }
      .m3d-holo-bar {
        margin-top: 8px;
        height: 5px;
        border-radius: 3px;
        background: rgba(160, 240, 255, 0.16);
        overflow: hidden;
      }
      .m3d-holo-bar div {
        height: 100%;
        background: linear-gradient(90deg, #5dffb0, #4ff6ff);
        box-shadow: 0 0 8px rgba(80, 240, 255, 0.8);
      }
      .m3d-holo-foot {
        display: flex;
        justify-content: space-between;
        margin-top: 3px;
        font-size: 10px;
        color: #aee9ff;
      }
      .m3d-energy {
        position: absolute;
        left: 12px;
        top: 10px;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        max-width: calc(100% - 24px);
        pointer-events: none;
      }
      .m3d-energy-item {
        display: grid;
        padding: 5px 11px 6px;
        border-radius: 12px;
        background: var(--m3d-chrome);
        border-left: 3px solid var(--m3d-line);
        box-shadow: var(--m3d-shadow);
        backdrop-filter: blur(6px);
        font-variant-numeric: tabular-nums;
      }
      .m3d-energy-item span {
        font-size: 11px;
        color: var(--m3d-muted);
      }
      .m3d-energy-item b {
        font: 700 15px var(--m3d-title-font);
      }
      .m3d-energy-total {
        border-left-color: #6fd8ff;
      }
      .m3d-energy-grid {
        border-left-color: #37e0ff;
      }
      .m3d-energy-export,
      .m3d-energy-solar {
        border-left-color: #ffc633;
      }
      .m3d-energy-battery {
        border-left-color: #59ff8c;
      }
      .m3d-flow-toggle {
        pointer-events: auto;
        cursor: pointer;
        border: 0;
        border-left: 3px solid var(--m3d-line);
        color: inherit;
        text-align: left;
        font: inherit;
      }
      .m3d-flow-toggle[aria-pressed="true"] {
        border-left-color: var(--m3d-accent);
      }
      .m3d-flow-toggle span {
        display: none;
      }
      .m3d-flow-toggle b {
        opacity: 0.4;
        filter: grayscale(1);
      }
      .m3d-flow-toggle[aria-pressed="true"] b {
        opacity: 1;
        filter: none;
      }
      .m3d-energy-tariff {
        border-left-color: #b98cff;
      }
      /* narrow stages (portrait tablets, phones): the energy values scroll in one row */
      @container fp3d (max-width: 900px) {
        .m3d-energy {
          flex-wrap: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
          pointer-events: auto;
        }
        .m3d-legend {
          bottom: auto;
          top: 62px;
        }
        .m3d-has-alerts .m3d-legend {
          top: 110px;
        }
      }
      /* the view's own controls on the right (#285); the room panel opens there, so they make way for it */
      .m3d-side-right
        :is(
          .m3d-thumbs,
          .m3d-find-btn,
          .m3d-central-btn,
          .m3d-central,
          .m3d-eye-clean,
          .m3d-find,
          .m3d-legend
        ) {
        left: auto;
        right: 12px;
      }
      .m3d-side-right .m3d-eye {
        left: auto;
        right: 56px;
      }
      .m3d-side-right.m3d-panel-open
        :is(
          .m3d-thumbs,
          .m3d-find-btn,
          .m3d-central-btn,
          .m3d-central,
          .m3d-eye-clean,
          .m3d-find,
          .m3d-legend
        ) {
        display: none;
      }
      /* a room sheet covers the lower half: the view's own controls step aside */
      @container fp3d ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .m3d-panel-open
          :is(
            .m3d-find-btn,
            .m3d-find,
            .m3d-thumbs,
            .m3d-legend,
            .m3d-stats,
            .m3d-scenes
          ) {
          display: none;
        }
      }
      @media (pointer: coarse) {
        .m3d-find-close {
          width: 40px;
          height: 40px;
          right: 1px;
          bottom: 1px;
        }
        .m3d-dev {
          padding: 6px;
        }
        .m3d-pin {
          padding: 8px 12px;
        }
      }
      .m3d-dev-full .m3d-dev-text {
        display: inline;
      }
      .m3d-dev-name:empty {
        display: none;
      }
      .m3d-dev-name {
        position: absolute;
        top: calc(100% + 3px);
        left: 50%;
        transform: translateX(-50%);
        max-width: 140px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 1px 6px;
        border-radius: 6px;
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1.35;
        color: var(--m3d-text);
        background: rgba(10, 16, 32, 0.72);
        pointer-events: none;
      }
      .m3d-dev-sel {
        outline: 2px solid var(--m3d-accent);
        outline-offset: 2px;
      }
      /* Maison 3D: a coloured ring round a pin (camera battery, trail) */
      .m3d-dev-tone .m3d-dev-icon {
        box-shadow:
          0 0 0 3px var(--m3d-tone),
          0 0 12px var(--m3d-tone);
      }
      .m3d-dev-tone .m3d-dev-text {
        color: var(--m3d-tone);
        font-weight: 700;
      }
      .m3dw-wall {
        position: absolute;
        inset: 8px;
        z-index: 9;
        display: grid;
        gap: 6px;
        padding: 6px;
        border-radius: 14px;
        background: rgba(4, 10, 16, 0.92);
        overflow: auto;
      }
      .m3dw-wall figure {
        position: relative;
        margin: 0;
        border-radius: 10px;
        overflow: hidden;
        background: #000;
        cursor: pointer;
        min-height: 120px;
      }
      .m3dw-wall figure.m3dw-wall-motion {
        outline: 3px solid #cc5446;
      }
      .m3dw-wall img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .m3dw-wall figcaption {
        position: absolute;
        left: 8px;
        bottom: 6px;
        padding: 2px 8px;
        border-radius: 8px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        font-size: 13px;
      }
      .m3dw-wall-close {
        position: absolute;
        top: 14px;
        right: 16px;
        z-index: 10;
        border: 0;
        border-radius: 10px;
        padding: 6px 12px;
        background: rgba(255, 255, 255, 0.15);
        color: #fff;
        cursor: pointer;
      }
      .m3d-dev-on {
        color: #2a1a00;
        border-color: transparent;
        background: var(--m3d-glow, var(--m3d-warm));
        box-shadow: 0 0 16px var(--m3d-glow, var(--m3d-warm));
      }
      .m3d-dev-on .m3d-dev-icon {
        background: rgba(255, 255, 255, 0.28);
      }
      .m3d-dev-on .m3d-dev-text {
        color: #2a1a00;
      }
      /* a motion, occupancy or presence sensor is no lamp: while it senses someone, waves run out from its pin (#886) */
      .m3d-dev-sense.m3d-dev-on {
        color: var(--m3d-text);
        border-color: var(--m3d-accent);
        background: var(--m3d-chrome);
        box-shadow: none;
      }
      .m3d-dev-sense.m3d-dev-on .m3d-dev-icon {
        background: rgba(91, 124, 255, 0.14);
        color: var(--m3d-accent);
      }
      .m3d-dev-sense.m3d-dev-on .m3d-dev-text {
        color: var(--m3d-text);
      }
      .m3d-dev-sense.m3d-dev-on::after {
        content: "";
        position: absolute;
        inset: -1px;
        border-radius: inherit;
        border: 2px solid var(--m3d-accent);
        pointer-events: none;
        animation: m3d-sense-wave 1.6s ease-out infinite;
      }
      @keyframes m3d-sense-wave {
        from {
          transform: scale(1);
          opacity: 0.85;
        }
        to {
          transform: scale(1.8);
          opacity: 0;
        }
      }
      /* the tablet level and reduced motion: a steady ring, no wave repainting every frame */
      .m3d-low .m3d-dev-sense.m3d-dev-on::after {
        animation: none;
        opacity: 0.6;
        inset: -4px;
      }
      @media (prefers-reduced-motion: reduce) {
        .m3d-dev-sense.m3d-dev-on::after {
          animation: none;
          opacity: 0.6;
          inset: -4px;
        }
      }
      .m3d-dev-na {
        opacity: 0.45;
      }
      .m3d-dev-dim {
        opacity: 0.35;
      }
      .m3d-dev[hidden],
      .m3d-pin[hidden] {
        display: none;
      }
      .m3d-pin-active {
        background: var(--m3d-accent);
        color: var(--m3d-accent-text);
        border-color: transparent;
        box-shadow: 0 0 18px rgba(55, 224, 255, 0.45);
      }
      .m3d-stats b {
        color: var(--m3d-accent);
        font-weight: 700;
      }
      .m3d-stats {
        padding: 4px 9px;
        border-radius: 8px;
        background: var(--m3d-chrome);
        position: absolute;
        right: 10px;
        bottom: calc(8px + var(--m3d-bottom-inset, 0px));
        font-size: 11.5px;
        color: var(--m3d-muted);
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }
      .m3d-error {
        position: absolute;
        inset: auto 16px 16px;
        color: var(--m3d-danger);
      }
    `]};customElements.get("m3d-view3d")||customElements.define("m3d-view3d",Qa);function Q0(o,e){let t=e.attributes.current_temperature,n=typeof t=="number"&&Number.isFinite(t)?`${ne(o,Math.round(t))} \xB0C`:"",i=!["off","unavailable","unknown"].includes(e.state);return{text:[he(o,e),n].filter(Boolean).join(" \xB7 "),on:i}}function le(o,e){return Math.abs(e)>=1e3?`${ne(o,e/1e3,1)} kW`:`${Math.round(e)} W`}function Ep(o){let e=[.3,.85,1];return o==="washer"||o==="dryer"?{color:e,level:.8,faces:[{part:"drum",color:e,level:.8}]}:{color:e,level:.8}}var X0=new Set(["rug","stairwell","grid_point","worktop"]);function J0(o){return o.type==="tv_board"?o.h+.9:o.type==="tv_wall"||o.type==="kitchen_wall"?o.h+.25:o.h+.35}var Ya="maison3d.style_override",zp="maison3d.module_full";function ev(){try{let o=JSON.parse(localStorage.getItem(zp)??"[]");return Array.isArray(o)?o.filter(e=>typeof e=="string"):[]}catch{return[]}}function Xa(o,e,t={}){let n=["neon","homely","designed","custom"],i=dn();return p`${t.none?p`<option value="" ?selected=${!e}>${o("style_none")}</option>`:w}
    ${t.auto||t.house?p`<optgroup label=${o("style_group_auto")}>
          ${t.house?p`<option value="house" ?selected=${e==="house"}>${o("style_house")}</option>`:w}
          ${t.auto?p`<option value="auto" ?selected=${e==="auto"}>${o("theme_auto")}</option>`:w}
        </optgroup>`:w}
    ${n.filter(r=>i.some(s=>s.group===r)).map(r=>p`<optgroup label=${o(`style_group_${r}`)}>
            ${i.filter(s=>s.group===r).map(s=>p`<option value=${s.id} ?selected=${e===s.id}>${s.name??o(`style_${s.id}`)}</option>`)}
          </optgroup>`)}`}function Ap(o){return typeof o=="string"&&(o==="auto"||o==="house"||o.startsWith("my_")||dn().some(e=>e.id===o))}var tv=/^[a-z0-9]{6,16}$/;function Fp(o){let e=new URLSearchParams(o).get("mirror");return e&&tv.test(e)?e:null}function Hp(o){try{return typeof BroadcastChannel=="function"?new BroadcastChannel(`maison3d-mirror-${o}`):null}catch{return null}}var Rp=o=>typeof o=="string",br=o=>o===null||typeof o=="string";function Dp(o){if(!o||typeof o!="object")return!1;let e=o;if(e.type==="bye")return!0;if(e.type!=="state"||!e.view||typeof e.view!="object")return!1;let t=e.view;if(!(br(t.floorId)&&Rp(t.tool)&&(t.wallMode==="auto"||t.wallMode==="cut")&&Rp(t.style)&&typeof t.fx=="boolean"&&typeof t.names=="boolean"&&typeof t.furnish=="boolean"&&br(t.furniture)&&br(t.device)&&br(t.room)))return!1;if(e.building===void 0)return!0;let i=e.building;return!!i&&typeof i=="object"&&Array.isArray(i.floors)&&!!i.settings&&typeof i.settings=="object"}function Cp(o){return o==="roof"||o==="energy"}var Lp="maison3d.trialNotes";function Op(o,e){let t=new Date(o);return Number.isNaN(t.getTime())?o:t.toLocaleString(e,{dateStyle:"medium",timeStyle:"short"})}function Ja(o){return!!o?.available&&!o.active}function Wp(o,e,t){if(!o)return null;let n=null;if(o.active&&o.until){let i=Date.parse(o.until);Number.isFinite(i)&&i>e&&i-e<=1728e5&&(n={kind:"ending",key:`ending@${o.until}`})}else o.used&&o.had&&(n={kind:"ended",key:`ended@${o.had}`});return n&&!t.includes(n.key)?n:null}function el(){try{let o=JSON.parse(localStorage.getItem(Lp)??"[]");return Array.isArray(o)?o.filter(e=>typeof e=="string"):[]}catch{return[]}}function Np(o){try{localStorage.setItem(Lp,JSON.stringify([...el().filter(e=>e!==o),o].slice(-6)))}catch{}}var tl;function Bp(){let o=new URL("./maison3d-locate.js?v=99ca51e9f280",new URL(import.meta.url)).href;return tl??=import(o).catch(e=>{throw tl=void 0,e}),tl}var nv=`
.m3d-loclab{position:fixed;right:8px;bottom:8px;z-index:9999;max-width:min(360px,calc(100vw - 16px));max-height:70vh;overflow:auto;
background:#0b1120f2;color:#e6f7ff;border:1px solid #37e0ff66;border-radius:12px;padding:10px;font:13px system-ui,sans-serif;box-shadow:0 6px 30px #0008}
.m3d-loclab h4{margin:0 0 6px;font-size:13px;display:flex;justify-content:space-between;gap:8px;cursor:pointer}
.m3d-loclab button{font:inherit;color:#e6f7ff;background:#16233d;border:1px solid #37e0ff55;border-radius:8px;padding:7px 9px;margin:2px;cursor:pointer}
.m3d-loclab button.on{background:#37e0ff;color:#04121c;font-weight:700}
.m3d-loclab .rec{background:#d6336c;border-color:#d6336c}
.m3d-loclab small{opacity:.75}
.m3d-loclab .fl{margin:6px 0 2px;opacity:.7;font-size:11px;text-transform:uppercase}`;function Vp(o){let e=document.createElement("style");e.textContent=nv;let t=document.createElement("div");t.className="m3d-loclab",document.body.append(e,t);let n=null,i="",r=!0,s=async(d,c={})=>{let u=o().hass;if(u){try{n=await u.callWS({type:"maison3d/locate/rec",action:d,...c}),i=""}catch(h){i=h.message??String(h)}a()}},a=()=>{let d=o().building,c=n,u=c?.mark?.room??null,h=`<h4 data-a="toggle"><span>\u{1F4E1} Ortung \xB7 Aufnahme (Labor)</span><span>${r?"\u25BE":"\u25B8"}</span></h4>`;if(!r){t.innerHTML=h;return}let m=(c?.devices??[]).map(b=>{let f=b.t?Math.round(Date.now()/1e3-b.t):null;return`<div>\u231A ${Lt(b.title)}: ${f===null?"<small>noch nicht geh\xF6rt</small>":`${b.rssi} dBm \xB7 ${Lt(b.scanner??"")} <small>vor ${f} s</small>`}</div>`}).join(""),_=(d?.floors??[]).map(b=>`<div class="fl">${Lt(b.name)}</div>`+b.rooms.map(f=>`<button data-room="${Lt(f.id)}" data-name="${Lt(f.name)}" class="${u===f.id?"on":""}">${Lt(f.name)}</button>`).join("")).join("");t.innerHTML=`${h}
      <div><button data-a="setup">\u2699 Ortung einrichten</button></div>
      <div>${c?.running?`<button class="rec" data-a="stop">\u25A0 Stopp</button> <small>${Math.floor(c.seconds/60)}:${String(c.seconds%60).padStart(2,"0")} \xB7 ${c.lines} Zeilen</small>`:'<button data-a="start">\u25CF Aufnahme starten</button>'}</div>
      ${i?`<div style="color:#ff8fa3">${Lt(i)}</div>`:""}
      ${m||(c?"<div><small>Keine iPhone/Watch-Schl\xFCssel (Private BLE Device) in HA \u2013 alles wird trotzdem aufgezeichnet.</small></div>":"")}
      ${c?.mark?`<div style="margin-top:6px">\u23F1 seit <b>${ov(Date.now()/1e3-c.mark.t)}</b> in <b>${Lt(c.mark.name)}</b> ${Date.now()/1e3-c.mark.t>=120?"\u2713 2 Min. geschafft":""}</div>`:""}
      <div class="fl">Ich bin jetzt in \u2026</div>
      <button data-room="" class="${u?"":"on"}">\u{1F6B6} unterwegs / nirgends</button>
      ${_}`};t.addEventListener("click",d=>{let c=d.target.closest("button,h4");if(!c)return;let u=c.dataset.a;if(u==="toggle")r=!r,a();else if(u==="start")s("start",{note:"lab walk"});else if(u==="stop")s("stop");else if(u==="setup"){let{hass:h,building:m}=o();h&&m&&Bp().then(_=>_.openLocateSetup(h,m,()=>o().hass))}else c.dataset.room!==void 0&&s("mark",c.dataset.room?{room:c.dataset.room,name:c.dataset.name}:{room:null})}),s("status");let l=window.setInterval(()=>{s("status")},1e3);return()=>{window.clearInterval(l),t.remove(),e.remove()}}function ov(o){let e=Math.max(0,Math.round(o));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function Lt(o){return o.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var Kp="maison3d.print_seen";function Gp(o,e){return o&&!e}function Up(){try{return localStorage.getItem(Kp)==="1"}catch{return!0}}function jp(){try{localStorage.setItem(Kp,"1")}catch{}}var nl;function iv(){let o=new URL("./maison3d-timetravel.js?v=29f4398f07e9",new URL(import.meta.url)).href;return nl??=import(o).catch(e=>{throw nl=void 0,e}),nl}var Vn=class{session=null;starting=!1;host;constructor(e){this.host=e}get active(){return this.starting||!!this.session}start(e){if(this.active)return;this.starting=!0,this.host.requestUpdate();let t={...e,onChange:()=>this.host.requestUpdate(),onExit:()=>this.stop()};Rm().then(()=>{if(!this.starting)return;let n=Hm();if(n)try{this.session=n.startTimeTravel(t),this.starting=!1,this.host.requestUpdate();return}catch(i){console.warn("NeonPlan 3D: the time travel module failed to start, the built-in one takes over",i)}this.startBuiltIn(t)})}startBuiltIn(e){iv().then(t=>{this.starting&&(this.starting=!1,this.session=t.startTimeTravel(e),this.host.requestUpdate())},t=>{this.starting=!1,console.error("NeonPlan 3D: time travel failed to load",t),this.host.requestUpdate()})}stop(){this.active&&(this.starting=!1,this.session?.dispose(),this.session=null,this.host.requestUpdate())}hass(e){return this.session?.hass??e}};var rv={tl:"\u2196",tr:"\u2197",bl:"\u2199",br:"\u2198"},U={get(o){try{return localStorage.getItem(`maison3d.${o}`)}catch{return null}},set(o,e){try{localStorage.setItem(`maison3d.${o}`,e)}catch{}}},ol=class extends ie{static properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_mode:{state:!0},_newOffers:{state:!0},_printDot:{state:!0},_readyPacks:{state:!0},_shopConnected:{state:!0},_trial:{state:!0},_focusTrial:{state:!0},_trialNote:{state:!0},_giftLater:{state:!0},_showOpen:{state:!0},_editorReady:{state:!0},_floorId:{state:!0},_roomId:{state:!0},_walking:{state:!0},_overview:{state:!0},_site:{state:!0},_mirrorView:{state:!0},_mirrorDoc:{state:!0},_mirrorGone:{state:!0},_wallMode:{state:!0},_explode:{state:!0},_keepRoof:{state:!0},_plain:{state:!0},_roomBar:{state:!0},_quality:{state:!0},_stats:{state:!0},_markers:{state:!0},_pinSize:{state:!0},_heat:{state:!0},_theme:{state:!0},_zoomStyle:{state:!0},_zoomLate:{state:!0},_zoomScope:{state:!0},_clock:{state:!0},_prayers:{state:!0},_m3dWeather:{state:!0},_m3dCameras:{state:!0},_m3dTT:{state:!0},_m3dTTHass:{state:!0},_m3dDirector:{state:!0},_m3dCar:{state:!0},_m3dTour:{state:!0},_furnish:{state:!0},_selFurniture:{state:!0},_selDevice:{state:!0},_floorStack:{state:!0},_roomNames:{state:!0},_controlsRight:{state:!0},_keepView:{state:!0},_angleLock:{state:!0},_trail:{state:!0},_cameraWall:{state:!0},_clean:{state:!0},_phone:{state:!0},_phoneAsk:{state:!0},_nowMode:{state:!0},_solo:{state:!0},_navWrap:{state:!0},_optsOpen:{state:!0},_pinHover:{state:!0},_accent:{state:!0},_weather:{state:!0},_director:{state:!0},_micProbe:{state:!0},_voiceHere:{state:!0},_screen:{state:!0}};offersChecked=!1;watch=new Hn(this);otherAlerts={at:0,list:[]};pendingRoom=null;nowLinked=!1;nowLinkOpen=!1;pendingLink=null;data=new kn(this);mirrorKey=typeof location>"u"?null:Fp(location.search);mirrorCh=null;locateLab=null;tt=new Vn(this);ttLinked=!1;constructor(){super(),this.narrow=!1,this._mode="view",this._newOffers=0,this._printDot=!1,this._readyPacks=0,this._shopConnected=null,this._trial=null,this._focusTrial=0,this._trialNote=null,this._giftLater=!1,this._showOpen=!1,this._editorReady=!!customElements.get("m3d-editor"),this._floorId=null,this._roomId=null,this._walking=!1,this._overview=!1;let e=ac(new URLSearchParams(location.search).get("plan"),U.get("plan"));this._site=e.site,this.data.switchPlan(e.plan),this._wallMode=U.get("walls")==="cut"?"cut":"auto",this._explode=U.get("explode")!=="0",this._keepRoof=U.get("roof")==="1",this._plain=U.get("plain")==="1";let t=U.get("roombar");this._roomBar=t==="rooms"||t==="all"?t:"off";let n=U.get("quality");this._quality=n==="low"||n==="high"?n:"auto",this._m3dCar=new URLSearchParams(location.search).has("car"),this._m3dCar&&(this._quality="low"),this._stats=U.get("stats")==="1"||new URLSearchParams(location.search).has("fp3d_stats");let i=U.get("markers");this._markers=i==="none"||i==="all"||i==="room"?i:"important";let r=U.get("pinSize");this._pinSize=r==="small"||r==="large"?r:"normal";let s=U.get("heat");this._heat=s==="temperature"||s==="humidity"||s==="co2"||s==="pm25"||s==="power"||s==="values"?s:"none";let a=U.get("theme");this._theme=Ap(a)?a:"neon",this._zoomStyle=U.get("zoom_style")??"";let l=Number(U.get("zoom_late"));this._zoomLate=Number.isFinite(l)&&U.get("zoom_late")!==null?Math.min(100,Math.max(0,l)):50,this._zoomScope=U.get("zoom_scope")==="room"?"room":"all";let d=U.get("clock");this._clock=d==="tl"||d==="tr"||d==="bl"||d==="br"?d:"off";let c=U.get("prayers");this._prayers=c==="next"||c==="all"?c:"off",this._m3dWeather=U.get("m3d_weather")==="on",this._m3dCameras=U.get("m3d_cameras")==="on",this._m3dTT=!1,this._m3dTTHass=null,this._m3dDirector=U.get("m3d_director")==="on",this._m3dTour=Number(U.get("m3d_tour")??0)||0;let u=U.get("accent");this._accent=u&&/^#[0-9a-f]{6}$/i.test(u)?u:null,this._furnish=!1,this._selFurniture=null,this._selDevice=null;let h=U.get("floor_stack");this._floorStack=h==="stacked"||h==="single"?h:"dim",this._roomNames=U.get("room_names")!=="0",this._controlsRight=U.get("controls")==="right",this._keepView=U.get("keep_view")==="1",this._angleLock=U.get("angle_lock")==="1",this._trail=U.get("trail")==="1",this._cameraWall=!1,this._clean=U.get("clean")==="1"||new URLSearchParams(location.search).has("car"),this._phone=U.get("phone")==="1",this._nowMode="bar",this._solo=U.get("phone_solo")==="1";let m=new URLSearchParams(location.search);m.get("view")==="now"&&(this.nowLinked=!0,this.nowLinkOpen=!0),(m.get("room")||m.get("show"))&&(this.pendingLink={room:m.get("room"),show:m.get("show")}),this._phoneAsk=U.get("phone")===null&&Kr(navigator.userAgent,Math.min(screen.width,screen.height),navigator.maxTouchPoints)==="phone",this._navWrap=U.get("nav_wrap")==="1",this._optsOpen=!1,this._pinHover=!1,this._weather=U.get("weather")!=="0",this._director=Ga(),this._micProbe=!1,this._voiceHere=Oa(),this._screen=Wa(),this._mirrorView=null,this._mirrorDoc=null,this._mirrorGone=!1}t(e,t){return P(this.hass,e,t)}willUpdate(e){e.has("hass")&&this.hass&&(this.data.setHass(this.hass),this.tt.session?.setLive(this.hass)),e.has("hass")&&this.hass&&!Ut(this.hass.language)&&oo(this.hass.language).then(()=>this.requestUpdate());let t=this.data.building;t&&this._floorId&&!t.floors.some(n=>n.id===this._floorId)&&(this._floorId=null,this._roomId=null)}get isAdmin(){return this.hass?.user?.is_admin??!1}setMode(e){e!==this._mode&&(this.tt.stop(),e==="view"&&this.data.flush(),this._mode=e,e==="extensions"&&this.printOpened(),jt(e))}onRoomTap(e){let{floorId:t,roomId:n}=e.detail;if(this._site){if(!n)return;let i=oh(n,fe);this.pendingRoom={plan:i.plan,floorId:null,roomId:i.id},this._site=!1,U.set("plan",i.plan),i.plan===this.data.planId?this.requestUpdate():this.pickPlan(i.plan);return}if((this.data.building?.floors.length??0)>1&&t&&this._floorId!==t){this._floorId=t,this._roomId=null;return}n&&(this._roomId=n===this._roomId?null:n)}setWallMode(e){this._wallMode=e,U.set("walls",e)}setRoomBar(e){this._roomBar=e,U.set("roombar",e)}setPlain(e){this._plain=e,U.set("plain",e?"1":"0")}setKeepRoof(e){this._keepRoof=e,U.set("roof",e?"1":"0")}setExplode(e){this._explode=e,U.set("explode",e?"1":"0")}followLink(){let e=this.pendingLink,t=this.data.building;if(!(!e||!t||!this.view3d())){if(this.pendingLink=null,e.room){let n=e.room.trim().toLowerCase();for(let i of t.floors){let r=re(i).find(s=>s.id===e.room||s.name.trim().toLowerCase()===n);if(r){this._floorId=i.id,this._roomId=r.id;break}}}e.show&&setTimeout(()=>this.view3d()?.showNow({entity:e.show}),1200)}}get phoneOn(){return this._phone||this.nowLinked}phoneShell(){return this.renderRoot.querySelector("m3d-phone-shell")}phoneExtras(){let e=this.data.plans.length>1?this.data.plans:[],t=e.some(n=>n.site?.on);return[...e.map(n=>({id:`plan:${n.id}`,icon:"\u25A6",label:rn(this.hass,e,n.id),pressed:!this._site&&n.id===this.data.planId})),...t?[{id:"site",icon:"\u2302",label:this.t("plan_site"),pressed:this._site}]:[],{id:"show",icon:"\u{1F441}",label:this.t("show_menu")},{id:"tt",icon:"\u23EA",label:this.t("tt_chip")},{id:"menu",icon:"\u2630",label:"Home Assistant"},{id:"off",icon:"\u{1F4F1}",label:this.t("nav_off")}]}phoneMore(e){e.startsWith("plan:")?this.pickPlan(e.slice(5)):e==="site"?this.showSite():e==="show"?this._showOpen=!0:e==="tt"?this.toggleTimeTravel():e==="menu"?this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0})):e==="off"&&this.setPhone(!1)}setPhone(e){this._phone=e,this._phoneAsk=!1,e||(this.nowLinked=!1),U.set("phone",e?"1":"0")}setQuality(e){this._quality=e,U.set("quality",e)}editFurniture(e,t){let n=this.data.building;if(!n)return;let i=structuredClone(n);for(let r of i.floors){let s=r.furniture.find(a=>a.id===e);s&&t(s,r)}this.data.edit(i)}editDevice(e,t){let n=this.data.building;if(!n)return;let i=structuredClone(n);for(let r of i.floors){let s=r.placements.find(a=>a.entity_id===e);s&&t(s,r)}this.data.edit(i)}moveDevice(e){let{id:t,x:n,z:i}=e.detail;this.editDevice(t,(r,s)=>{let[a,l]=Ba(s,r.x,r.z,n,i);Object.assign(r,{x:a,z:l})})}turnStep(){return K(this._selDevice??"")==="camera"?15:45}turnDevice(e){this._selDevice&&this.editDevice(this._selDevice,t=>t.rotation=(((t.rotation??0)+e)%360+360)%360)}deleteDevice(){let e=this._selDevice,t=this.data.building;if(!e||!t)return;let n=structuredClone(t);for(let i of n.floors)i.placements=i.placements.filter(r=>r.entity_id!==e);this.data.edit(n),this._selDevice=null}renderDeviceFields(e){let n=this.data.building?.floors.find(u=>u.placements.some(h=>h.entity_id===e)),i=n?.placements.find(u=>u.entity_id===e);if(!n||!i)return w;let r=K(e),s=r==="light",a=r==="camera",l=i.mount==="ceiling",d=r?$n(r,n.height,s||a?i.mount??(a?"wall":"ceiling"):null):1,c=(u,h,m,_,b,f)=>p`<label class="m3d-size" title=${u}
        >${u}
        <input
          type="number"
          inputmode="decimal"
          step=${m}
          min=${_}
          max=${b}
          .value=${String(Math.round(h*100)/100)}
          @change=${y=>{let $=parseFloat(y.target.value.replace(",","."));Number.isFinite($)&&f(Math.min(b,Math.max(_,$)))}}
        />
      </label>`;return p`${s?p`<select
              class="m3d-size-select"
              title=${this.t("lamp_mount")}
              @change=${u=>this.editDevice(e,h=>Object.assign(h,{mount:u.target.value,y:null}))}
            >
              ${["ceiling","floor","table","wall"].map(u=>p`<option value=${u} ?selected=${u===(i.mount??"ceiling")}>${this.t(`lamp_${u}`)}</option>`)}
            </select>`:w}
      ${a?p`<select
                class="m3d-size-select"
                title=${this.t("camera_mount")}
                @change=${u=>this.editDevice(e,h=>Object.assign(h,{mount:u.target.value,y:null}))}
              >
                <option value="wall" ?selected=${!l}>
                  ${this.t("camera_mount_wall")}
                </option>
                <option value="ceiling" ?selected=${l}>
                  ${this.t("camera_mount_ceiling")}
                </option>
              </select>
              ${c(this.t("camera_fov_short"),i.fov??(l?360:90),5,10,360,u=>this.editDevice(e,h=>h.fov=u))}
              ${c(this.t("camera_reach_short"),i.reach??(l?3:4.5),.5,.5,50,u=>this.editDevice(e,h=>h.reach=u))}
              ${c(this.t("camera_tilt_short"),i.tilt??(l?65:20),5,0,90,u=>this.editDevice(e,h=>h.tilt=u))}`:w}
      <label class="m3d-size" title=${this.t("marker_height")}
        >${this.t("size_short_h")}
        <input
          type="number"
          inputmode="decimal"
          step="0.05"
          min="0"
          .value=${String(Math.round((i.y??d)*100)/100)}
          @change=${u=>{let h=parseFloat(u.target.value.replace(",","."));Number.isFinite(h)&&h>=0&&this.editDevice(e,m=>m.y=Math.round(h*1e3)/1e3)}}
        />
      </label>
      ${i.y!==null?p`<button class="m3d-chip" @click=${()=>this.editDevice(e,u=>u.y=null)}>${this.t("height_auto")}</button>`:w}`}furnitureName(e){let t=this.data.building?.floors.flatMap(n=>n.furniture).find(n=>n.id===e);return t?xe(this.hass,t.type):""}moveFurniture(e){let{id:t,x:n,z:i}=e.detail,r=this.data.building?.settings.wall_interior??.12;this.editFurniture(t,(s,a)=>{let[l,d]=Ba(a,s.x,s.z,n,i);Object.assign(s,{x:l,z:d});let c=mp(a,s,r);c&&Object.assign(s,c)})}renderSizeFields(e){let t=this.data.building?.floors.flatMap(l=>l.furniture).find(l=>l.id===e);if(!t)return w;let n=Zl(this.hass,this.data.building?.settings.units)==="imperial",i=l=>n?Yl(l):String(Math.round(l*100)/100),r=l=>n?Ql(l,"imperial"):parseFloat(l.replace(",",".")),s=(l,d)=>p`<label class="m3d-size" title=${this.t(`size_${l}`)}
        >${d}
        <input
          type=${n?"text":"number"}
          inputmode="decimal"
          step="0.05"
          min="0.05"
          .value=${i(t[l])}
          @change=${c=>{let u=r(c.target.value)??NaN;Number.isFinite(u)&&u>0&&this.editFurniture(e,h=>h[l]=Math.round(u*1e3)/1e3)}}
      /></label>`,a=this.data.building?.floors.find(l=>l.furniture.some(d=>d.id===e));return p`${s("w",this.t("size_short_w"))}${s("d",this.t("size_short_d"))}${s("h",this.t("size_short_h"))}
    ${a&&Zd(t)?p`<label class="m3d-size" title=${this.t("mount_height")}
              >↕
              <input
                type=${n?"text":"number"}
                inputmode="decimal"
                step="0.05"
                min="0"
                .value=${i(t.mount_y??ge(a,t))}
                @change=${l=>{let d=r(l.target.value)??NaN;Number.isFinite(d)&&d>=0&&this.editFurniture(e,c=>c.mount_y=Math.round(d*1e3)/1e3)}}
            /></label>
            ${t.mount_y!=null?p`<button class="m3d-chip" @click=${()=>this.editFurniture(e,l=>l.mount_y=null)}>${this.t("height_auto")}</button>`:w}`:w}`}turnFurniture(e){this._selFurniture&&this.editFurniture(this._selFurniture,t=>t.rotation=((t.rotation+e)%360+360)%360)}deleteFurniture(){let e=this._selFurniture,t=this.data.building;if(!e||!t)return;let n=structuredClone(t);for(let i of n.floors)i.furniture=i.furniture.filter(r=>r.id!==e);this.data.edit(n),this._selFurniture=null}rememberStartView(e=!1){let t=this.data.building;if(!t)return;let n=e?null:this.view3d()?.currentView();!e&&!n||this.data.edit({...t,settings:{...t.settings,start_view:n??null}})}openFunSettings(e="fun",t=null){this.setMode("editor");let n=0,i=()=>{let r=this.renderRoot.querySelector("m3d-editor");r?.openSettings?r.openSettings(e,t):n++<60&&setTimeout(i,100)};this.updateComplete.then(i)}siteBuilding(){return this.watch.site(this.data)}showSite(){this.tt.active&&this.tt.stop(),this._site=!0,U.set("plan","site"),this._floorId=null,this._roomId=null,this._mode="view"}planBuildings(){return this.watch.all(this.data)}alertsElsewhere(){if(!this.hass||this.data.plans.length<2)return[];let e=Date.now();if(e-this.otherAlerts.at<2e3)return this.otherAlerts.list;let t=[];for(let[n,i]of this.watch.others)if(n!==this.data.planId)for(let r of Pi(this.hass,i).alerts)t.push({plan:n,alert:r});return this.otherAlerts={at:e,list:t},t}alertCounts(){let e=new Map;for(let{plan:t}of this.alertsElsewhere())e.set(t,(e.get(t)??0)+1);return e}pickPlan(e){this._site&&(this._site=!1,this._floorId=null,this._roomId=null,U.set("plan",e)),e!==this.data.planId&&(this.tt.active&&this.tt.stop(),U.set("plan",e),this._floorId=null,this._roomId=null,this.data.switchPlan(e))}showElsewhere(e,t){this.pendingRoom={plan:e,floorId:t.floorId,roomId:t.roomId},this.pickPlan(e)}view3d(){return this.renderRoot.querySelector("m3d-view3d")}toggleTimeTravel(e=null){if(this.tt.active){this.tt.stop();return}let t=this.view3d(),n=this.data.building;if(!(!t||!n||!this.hass)){if(!j("time_travel")){this._m3dTT=!this._m3dTT,this._m3dTTHass=null,this._m3dTT&&(this._furnish=!1,this._cameraWall=!1);return}this._furnish=!1,this._cameraWall=!1,this.tt.start({live:this.hass,building:n,spec:t.historyEntities(),quality:this._quality,at:e,t:(i,r)=>P(this.hass,i,r)})}}updated(){this.data.plans.length>1&&this.watch.watch(this.hass,this.data),this.followLink(),this.nowLinkOpen&&this.phoneShell()&&(this.nowLinkOpen=!1,this.phoneShell().openList());let e=this.pendingRoom;if(e&&this.data.planId===e.plan&&this.data.building&&(this.pendingRoom=null,this._floorId=e.floorId??this.data.building.floors.find(n=>re(n).some(i=>i.id===e.roomId))?.id??null,this._roomId=e.roomId),!this.locateLab&&this.hass?.user?.is_admin&&this.data.building&&Ns()&&(this.locateLab=Vp(()=>({hass:this.hass,building:this.data.building}))),this.pendingTemplate!==null&&this.hass?.user&&this.data.building){let n=this.pendingTemplate;this.pendingTemplate=null,this.hass.user.is_admin&&this.openFunSettings("cards",n||null)}if(this.ttLinked||!this.data.building||!yn()||this._mode!=="view"||!this.view3d())return;this.ttLinked=!0;let t=new URLSearchParams(location.search).get("tt");t!==null&&j("time_travel")&&this.toggleTimeTravel(t)}back(){this._roomId?this._roomId=null:this._floorId&&(this.data.building?.floors.length??0)>1?this._floorId=null:this.view3d()?.resetView()}onKey=e=>{e.key!=="Escape"||this._mode!=="view"||(this.tt.active?this.tt.stop():this.back())};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey),this.mirrorKey&&!this.mirrorCh&&(this.mirrorCh=Hp(this.mirrorKey),this.mirrorCh&&(this.mirrorCh.onmessage=t=>this.onMirrorMessage(t.data),this.toEditor({type:"hello"}),window.addEventListener("pagehide",this.mirrorLeave)));let e=new URLSearchParams(location.search);e.get("tab")==="extensions"&&(this._mode="extensions"),e.get("settings")==="cards"&&(this.pendingTemplate=e.get("template")??"")}pendingTemplate=null;checkOffers(){this.offersChecked||!this.hass?.user?.is_admin||(this.offersChecked=!0,ld(this.hass).then(e=>{this._shopConnected=!!e.active,this.takeTrial(e.active?e.trial??null:null);let t=(e.packs??[]).some(n=>!/^(mastershort\.)?fun_|_sample$/.test(n.id));this._newOffers=e.active&&t?sd(e.offers??[]).length:0,this._printDot=Gp(!!(e.active&&e.supporter),Up()),this._mode==="extensions"&&this.printOpened(),this._readyPacks=e.active?ad(e.updates??[]).length+(e.packs??[]).filter(n=>n.installed===null).length:0}).catch(()=>{}))}takeTrial(e){this._trial=e;let t=Wp(e,Date.now(),el());t&&(Np(t.key),this._trialNote=t.kind)}openExtensions(e){e.detail==="trial"&&(this._focusTrial=Date.now()),this.setMode("extensions")}printOpened(){this._printDot&&(this._printDot=!1,jp())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),this.mirrorLeave(),this.tt.stop(),this.locateLab?.(),this.locateLab=null}render(){if(this.hass&&!Ut(this.hass.language))return w;if(this.mirrorKey)return this.renderMirror();this.checkOffers();let e=this.data.building;Nn(e?.settings.styles_custom);let t=this.data.saveState;return p`
      <div
        class="m3d-app ${(this._clean||this.phoneOn)&&this._mode==="view"?"m3d-clean":""}"
        style=${this._accent?`--m3d-accent:${this._accent}`:""}
      >
        ${this._micProbe&&this.hass?p`<m3d-mic-probe .hass=${this.hass} .building=${e} @close=${()=>(this._micProbe=!1,fr())}></m3d-mic-probe>`:w}
        ${(this._clean||this.phoneOn)&&this._mode==="view"?w:p`<header class="m3d-header">
                <ha-menu-button
                  .hass=${this.hass}
                  .narrow=${this.narrow}
                ></ha-menu-button>
                <h1>Maison 3D</h1>
                ${this.data.plans.length>1||this.isAdmin&&this.data.plans.length>0?p`<m3d-plan-picker
                        .hass=${this.hass}
                        .plans=${this.data.plans}
                        .current=${this.data.planId}
                        ?admin=${this.isAdmin}
                        @plan-pick=${n=>this.pickPlan(n.detail.plan)}
                        .alerts=${this.alertCounts()}
                        @plan-new=${()=>this.openFunSettings("plans")}
                        @plan-manage=${()=>this.openFunSettings("plans")}
                        @plan-overview=${()=>this._overview=!0}
                        @plan-site=${()=>this.showSite()}
                        .site=${this._site}
                        .hasSite=${this.data.plans.some(n=>n.site?.on)}
                      ></m3d-plan-picker>`:w}
                ${this._overview?p`<m3d-plan-overview
                        .hass=${this.hass}
                        .plans=${this.data.plans}
                        .buildings=${this.planBuildings()}
                        .current=${this.data.planId}
                        @plan-pick=${n=>{this._overview=!1,this.pickPlan(n.detail.plan)}}
                        @close=${()=>this._overview=!1}
                      ></m3d-plan-overview>`:w}
                ${this.isAdmin?p`<div class="m3d-seg" role="tablist">
                        <button
                          role="tab"
                          aria-pressed=${this._mode==="view"}
                          @click=${()=>this.setMode("view")}
                        >
                          ${this.t("view")}
                        </button>
                        <button
                          role="tab"
                          aria-pressed=${this._mode==="editor"}
                          @click=${()=>this.setMode("editor")}
                        >
                          ${this.t("editor")}
                        </button>
                        <button
                          role="tab"
                          class="m3d-tab-ext"
                          aria-pressed=${this._mode==="extensions"}
                          @click=${()=>this.setMode("extensions")}
                        >
                          ✦
                          ${this.t("ext_tab")}${this._readyPacks?p`<span
                                  class="m3d-badge"
                                  title=${this.t("ext_badge_ready_hint")}
                                  >⬇
                                  ${this.t("ext_badge_ready",{n:this._readyPacks})}</span
                                >`:this._newOffers?p`<span
                                    class="m3d-badge"
                                    title=${this.t("offers_dot")}
                                    >${this.t("ext_badge_new",{n:this._newOffers})}</span
                                  >`:this._printDot?p`<span
                                      class="m3d-badge"
                                      title=${this.t("print_dot_hint")}
                                      >${this.t("print_dot")}</span
                                    >`:w}
                        </button>
                      </div>`:w}
                <span class="m3d-grow"></span>
                ${this._mode==="view"&&e?.floors.some(n=>n.rooms.length)?p`<button
                          class="m3d-opts-btn"
                          aria-expanded=${this._optsOpen}
                          title=${this.t("view_options")}
                          aria-label=${this.t("view_options")}
                          @click=${()=>this._optsOpen=!this._optsOpen}
                        >
                          ⚙
                        </button>
                        <div
                          class="m3d-view-opts ${this._optsOpen?"m3d-opts-open":""}"
                        >
                          <button
                            class="m3d-chip"
                            aria-pressed=${this._phone}
                            title=${this.t("now_setting_hint")}
                            @click=${()=>this.setPhone(!this._phone)}
                          >
                            📱 ${this.t("now_setting")}
                          </button>
                          <div
                            class="m3d-seg m3d-quality"
                            role="group"
                            aria-label=${this.t("quality")}
                          >
                            ${["auto","low","high"].map(n=>p`<button
                                  aria-pressed=${this._quality===n}
                                  @click=${()=>this.setQuality(n)}
                                >
                                  ${this.t(`quality_${n}`)}
                                </button>`)}
                          </div>
                          <div
                            class="m3d-seg m3d-quality"
                            role="group"
                            aria-label=${this.t("style")}
                          >
                            <label
                              class="m3d-style-pick"
                              title=${this.t("style")}
                            >
                              <span aria-hidden="true">🎨</span>
                              <select
                                aria-label=${this.t("style")}
                                @change=${n=>{this._theme=n.target.value,U.set("theme",this._theme)}}
                              >
                                ${Xa(n=>this.t(n),this._theme,{auto:!0,house:!0})}
                              </select>
                            </label>
                            <label
                              class="m3d-style-pick"
                              title=${this.t("zoom_style_hint")}
                            >
                              <span aria-hidden="true">🔍</span>
                              <select
                                aria-label=${this.t("zoom_style")}
                                @change=${n=>{this._zoomStyle=n.target.value,U.set("zoom_style",this._zoomStyle)}}
                              >
                                <option value="" ?selected=${!this._zoomStyle}>
                                  ${this.t("zoom_style_off")}
                                </option>
                                ${Xa(n=>this.t(n),this._zoomStyle,{})}
                              </select>
                            </label>
                            ${this._zoomStyle?p`<label
                                      class="m3d-style-pick m3d-zoom-late"
                                      title=${this.t("zoom_late_hint")}
                                    >
                                      <span>${this.t("zoom_late_early")}</span>
                                      <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        step="5"
                                        aria-label=${this.t("zoom_late_hint")}
                                        .value=${String(this._zoomLate)}
                                        @input=${n=>{this._zoomLate=Number(n.target.value),U.set("zoom_late",String(this._zoomLate))}}
                                      />
                                      <span>${this.t("zoom_late_late")}</span>
                                    </label>
                                    <label
                                      class="m3d-style-pick"
                                      title=${this.t("zoom_scope_hint")}
                                    >
                                      <select
                                        aria-label=${this.t("zoom_scope_hint")}
                                        @change=${n=>{this._zoomScope=n.target.value,U.set("zoom_scope",this._zoomScope)}}
                                      >
                                        <option
                                          value="all"
                                          ?selected=${this._zoomScope!=="room"}
                                        >
                                          ${this.t("zoom_scope_all")}
                                        </option>
                                        <option
                                          value="room"
                                          ?selected=${this._zoomScope==="room"}
                                        >
                                          ${this.t("zoom_scope_room")}
                                        </option>
                                      </select>
                                    </label>`:w}
                            <label
                              class="m3d-accent-pick"
                              title=${this.t("accent_hint")}
                            >
                              <input
                                type="color"
                                .value=${this._accent??"#37e0ff"}
                                aria-label=${this.t("accent")}
                                @input=${n=>{this._accent=n.target.value,U.set("accent",this._accent)}}
                              />
                              ${this._accent?p`<button
                                      class="m3d-accent-reset"
                                      title=${this.t("accent_reset")}
                                      aria-label=${this.t("accent_reset")}
                                      @click=${()=>{this._accent=null,U.set("accent","")}}
                                    >
                                      ↺
                                    </button>`:w}
                            </label>
                          </div>
                          <div
                            class="m3d-seg m3d-quality"
                            role="group"
                            aria-label=${this.t("clock")}
                            title=${this.t("clock")}
                          >
                            <span class="m3d-seg-label" aria-hidden="true"
                              >🕐</span
                            >
                            ${["off","tl","tr","bl","br"].map(n=>p`<button
                                  aria-pressed=${this._clock===n}
                                  title=${this.t(`clock_${n}`)}
                                  aria-label=${this.t(`clock_${n}`)}
                                  @click=${()=>{this._clock=n,U.set("clock",n)}}
                                >
                                  ${n==="off"?this.t("clock_off"):rv[n]}
                                </button>`)}
                          </div>
                          <div
                            class="m3d-seg m3d-quality"
                            role="group"
                            aria-label=${this.t("m3d_weather")}
                          >
                            <button
                              aria-pressed=${this._m3dWeather}
                              @click=${()=>{this._m3dWeather=!this._m3dWeather,U.set("m3d_weather",this._m3dWeather?"on":"off")}}
                            >
                              🌦 ${this.t("m3d_weather")}
                            </button>
                            <button
                              aria-pressed=${this._m3dCameras}
                              @click=${()=>{this._m3dCameras=!this._m3dCameras,U.set("m3d_cameras",this._m3dCameras?"on":"off")}}
                            >
                              📷 ${this.t("m3d_cameras")}
                            </button>
                            <button
                              aria-pressed=${this._m3dDirector}
                              title=${this.t("m3d_director_here")}
                              @click=${()=>{this._m3dDirector=!this._m3dDirector,U.set("m3d_director",this._m3dDirector?"on":"off")}}
                            >
                              🎬 ${this.t("m3d_director")}
                            </button>
                            <button
                              aria-pressed=${this._m3dTour>0}
                              title=${this.t("m3d_tour_hint")}
                              @click=${()=>{this._m3dTour=this._m3dTour===0?2:this._m3dTour===2?5:0,U.set("m3d_tour",String(this._m3dTour))}}
                            >
                              🎞 ${this.t("m3d_tour")}${this._m3dTour?` \xB7 ${this._m3dTour} min`:""}
                            </button>
                          </div>
                          <div
                            class="m3d-seg m3d-quality"
                            role="group"
                            aria-label=${this.t("m3d_prayers")}
                            title=${this.t("m3d_prayers")}
                          >
                            <span class="m3d-seg-label" aria-hidden="true"
                              >🕌</span
                            >
                            ${["off","next","all"].map(n=>p`<button
                                  aria-pressed=${this._prayers===n}
                                  @click=${()=>{this._prayers=n,U.set("prayers",n)}}
                                >
                                  ${this.t(`m3d_prayers_${n}`)}
                                </button>`)}
                          </div>
                          <div
                            class="m3d-seg m3d-quality"
                            role="group"
                            aria-label=${this.t("markers")}
                          >
                            ${["none","room","important","all"].map(n=>p`<button
                                  aria-pressed=${this._markers===n}
                                  title=${this.t("markers")}
                                  @click=${()=>{this._markers=n,U.set("markers",n)}}
                                >
                                  ${this.t(`markers_${n}`)}
                                </button>`)}
                          </div>
                          <div
                            class="m3d-seg m3d-quality"
                            role="group"
                            aria-label=${this.t("pin_size")}
                            title=${this.t("pin_size")}
                          >
                            ${["small","normal","large"].map(n=>p`<button
                                  aria-pressed=${this._pinSize===n}
                                  @click=${()=>{this._pinSize=n,U.set("pinSize",n)}}
                                >
                                  ${this.t(`pin_size_${n}`)}
                                </button>`)}
                          </div>
                          <div
                            class="m3d-seg m3d-quality"
                            role="group"
                            aria-label=${this.t("controls_side")}
                            title=${this.t("controls_side")}
                          >
                            ${[!1,!0].map(n=>p`<button
                                  aria-pressed=${this._controlsRight===n}
                                  title=${this.t(n?"controls_right":"controls_left")}
                                  aria-label=${this.t(n?"controls_right":"controls_left")}
                                  @click=${()=>{this._controlsRight=n,U.set("controls",n?"right":"left")}}
                                >
                                  ${n?"\u25E8":"\u25E7"}
                                </button>`)}
                            ${this.isAdmin?p`<button
                                      title=${`${this.t("start_view")}: ${this.t("start_view_set")}`}
                                      aria-label=${this.t("start_view_set")}
                                      @click=${()=>this.rememberStartView()}
                                      @mouseenter=${()=>this._pinHover=!0}
                                      @mouseleave=${()=>this._pinHover=!1}
                                      @focus=${()=>this._pinHover=!0}
                                      @blur=${()=>this._pinHover=!1}
                                    >
                                      📌
                                    </button>
                                    ${this.data.building?.settings.start_view?p`<button
                                            title=${`${this.t("start_view")}: ${this.t("start_view_reset")}`}
                                            aria-label=${this.t("start_view_reset")}
                                            @click=${()=>this.rememberStartView(!0)}
                                          >
                                            📌✕
                                          </button>`:w}`:w}
                            <button
                              aria-pressed=${this._keepView}
                              title=${`${this.t("keep_view")}: ${this.t("keep_view_hint")}`}
                              aria-label=${this.t("keep_view")}
                              @click=${()=>{this._keepView=!this._keepView,U.set("keep_view",this._keepView?"1":"0")}}
                            >
                              ⌖
                            </button>
                            <button
                              aria-pressed=${this._angleLock}
                              title=${`${this.t("angle_lock")}: ${this.t("angle_lock_hint")}`}
                              aria-label=${this.t("angle_lock")}
                              @click=${()=>{this._angleLock=!this._angleLock,U.set("angle_lock",this._angleLock?"1":"0")}}
                            >
                              🔒
                            </button>
                            <button
                              aria-pressed=${this._stats}
                              title=${this.t("fps_title")}
                              @click=${()=>{this._stats=!this._stats,U.set("stats",this._stats?"1":"0")}}
                            >
                              ${this.t("fps")}
                            </button>
                          </div>
                        </div>`:w}
                ${this._mode==="editor"&&t!=="idle"?p`<span class="m3d-save m3d-save-${t}"
                        >${this.t(t==="saving"?"saving":t==="saved"?"saved":"save_error")}</span
                      >`:w}
                <span
                  class="m3d-version"
                  title=${this.t("version_hint",{backend:this.data.backendVersion??"?"})}
                  >v${this.data.frontendVersion}</span
                >
              </header>`}
        ${this._clean&&this._mode==="view"?w:this.renderNotices()}
        ${this.data.error&&!e?p`<p class="m3d-message">${this.t("load_error")}: ${this.data.error}</p>`:w}
        ${!e&&!this.data.error?p`<p class="m3d-message">${this.t("loading")}</p>`:w}
        ${e?this._mode==="editor"&&this.isAdmin?this.renderEditor(e):this._mode==="extensions"&&this.isAdmin?this.renderExtensions():this.renderView(this._site?this.siteBuilding()??e:e):w}
        ${this.renderGift()}
      </div>
    `}renderGift(){let e="fun_gifts_winter_2026";if(!this.isAdmin||this._giftLater||this._shopConnected===null||!this.data.packsLoaded||Ws.includes("fun_winter")||j("fun_winter")&&j("fun_pets"))return w;try{if(localStorage.getItem(`maison3d.news.${e}`)==="never")return w}catch{}let t=()=>{try{localStorage.setItem(`maison3d.news.${e}`,"never")}catch{}this._giftLater=!0},n=this._shopConnected;return p`<div
      class="m3d-gift-veil"
      @click=${i=>i.target===i.currentTarget&&(this._giftLater=!0)}
    >
      <div
        class="m3d-gift"
        role="dialog"
        aria-label=${this.t(n?"gift_title":"gift_title_free")}
      >
        <div class="m3d-gift-pic">🎄 ❄️ 🐱 🐶</div>
        <h3>${this.t(n?"gift_title":"gift_title_free")}</h3>
        <p>${this.t(n?"gift_text":"gift_text_free")}</p>
        <div class="m3d-gift-actions">
          ${n?p`<button
                  class="m3d-btn m3d-primary"
                  @click=${()=>(this._giftLater=!0,this.setMode("extensions"))}
                >
                  ⬇ ${this.t("gift_install")}
                </button>`:p`<a
                  class="m3d-btn m3d-primary"
                  href=${Tu(this.hass?.language)}
                  target="_blank"
                  rel="noopener"
                  @click=${()=>this._giftLater=!0}
                  >🎁 ${this.t("gift_register")}</a
                >`}
          <button class="m3d-btn" @click=${()=>this._giftLater=!0}>
            ${this.t("news_later")}
          </button>
          <button class="m3d-btn" @click=${t}>
            ${this.t("news_never")}
          </button>
        </div>
      </div>
    </div>`}renderNotices(){let e=this.data,t=[];for(let{plan:n,alert:i}of this.alertsElsewhere()){let r=this.watch.others.get(n);r&&t.push(p`<div class="m3d-notice m3d-notice-error">
          <span
            >⚠
            ${this.t("plan_alert",{plan:rn(this.hass,e.plans,n),text:Rt(this.hass,r,i)})}</span
          >
          <button
            class="m3d-btn"
            @click=${()=>this.showElsewhere(n,i)}
          >
            ${this.t("plan_alert_go")}
          </button>
        </div>`)}if(e.needsRestart&&(e.versionGap==="frontend"?t.push(p`<div class="m3d-notice m3d-notice-warn">
            ${this.t("needs_reload",{frontend:e.frontendVersion,backend:e.backendVersion??"?"})}
            <button class="m3d-btn" @click=${()=>location.reload()}>
              ${this.t("reload_page")}
            </button>
          </div>`):t.push(p`<div class="m3d-notice m3d-notice-warn">
            ${e.backendVersion?this.t("needs_restart",{version:e.backendVersion,frontend:e.frontendVersion}):this.t("needs_restart_old")}
          </div>`)),this._trialNote&&this._trial&&this.isAdmin){let n=this._trialNote==="ended",i=this._trial.until?Op(this._trial.until,this.hass?.language):"";t.push(p`<div class="m3d-notice" role="note">
          <span
            >${n?this.t("trial_note_ended"):this.t("trial_note_ending",{date:i})}</span
          >
          ${n?p`<a
                  class="m3d-btn m3d-primary"
                  style="text-decoration:none"
                  href=${xi(this.hass?.language)}
                  target="_blank"
                  rel="noopener"
                  @click=${()=>this._trialNote=null}
                  >${this.t("pro_shop")}</a
                >`:p`<button
                  class="m3d-btn m3d-primary"
                  @click=${()=>(this._trialNote=null,this.setMode("extensions"))}
                >
                  ${this.t("ext_tab")}
                </button>`}
          <button class="m3d-btn" @click=${()=>this._trialNote=null}>
            ${this.t("close")}
          </button>
        </div>`)}if(e.saveState==="error"&&e.saveError&&t.push(p`<div class="m3d-notice m3d-notice-error">
          ${this.t("save_failed_detail",{error:e.saveError})}
        </div>`),e.draft&&this.isAdmin){let n=new Date(e.draft.savedAt).toLocaleString(this.hass?.language);t.push(p`<div class="m3d-notice">
          <span
            >${this.t(e.draft.conflict?"draft_conflict":"draft_found",{time:n})}</span
          >
          <button class="m3d-btn m3d-primary" @click=${()=>e.restoreDraft()}>
            ${this.t("draft_restore")}
          </button>
          <button class="m3d-btn" @click=${()=>e.discardDraft()}>
            ${this.t("draft_discard")}
          </button>
        </div>`)}return t.length?p`<div class="m3d-notices">${t}</div>`:w}renderExtensions(){return this._editorReady?p`<m3d-extensions
      class="m3d-body"
      .hass=${this.hass}
      .packs=${this.data.packs}
      .building=${this.data.building}
      @building-edit=${e=>this.data.edit(e.detail)}
      @open-fun-settings=${()=>this.openFunSettings()}
      @packs-changed=${()=>{this.data.reloadPacks()}}
      @offers-seen=${()=>this._newOffers=0}
      @packs-ready=${e=>this._readyPacks=e.detail}
      @trial-changed=${e=>this._trial=e.detail}
      .focusTrial=${this._focusTrial}
    ></m3d-extensions>`:(Ls().then(()=>this._editorReady=!0,e=>this.data.error=String(e)),p`<div class="m3d-empty"><p>${this.t("loading")}</p></div>`)}renderEditor(e){return this._editorReady?p`<m3d-editor
      class="m3d-body"
      .hass=${this.hass}
      .building=${e}
      .planId=${this.data.planId}
      .plans=${this.data.plans}
      .trash=${this.data.trash}
      .locatePlan=${this.data.locatePlan}
      @plan-pick=${t=>this.pickPlan(t.detail.plan)}
      @plans-changed=${()=>{this.data.reloadPlans()}}
      .narrow=${this.narrow}
      .packs=${this.data.packs}
      .trialDays=${Ja(this._trial)?this._trial?.days??0:0}
      @packs-changed=${()=>{this.data.reloadPacks()}}
      @director-here=${()=>this._director=Ga()}
      @voice-here=${()=>{this._voiceHere=Oa(),this._screen=Wa()}}
      @mic-probe=${()=>mt().then(()=>this._micProbe=!0).catch(()=>{})}
      @open-extensions=${this.openExtensions}
      @building-changed=${t=>this.data.edit(t.detail.building)}
    ></m3d-editor>`:(Ls().then(()=>this._editorReady=!0,t=>this.data.error=String(t)),p`<div class="m3d-empty"><p>${this.t("loading")}</p></div>`)}toEditor(e){try{this.mirrorCh?.postMessage(e)}catch{}}mirrorLeave=()=>{window.removeEventListener("pagehide",this.mirrorLeave),this.mirrorCh&&(this.toEditor({type:"bye"}),this.mirrorCh.close(),this.mirrorCh=null)};onMirrorMessage(e){if(Dp(e)){if(e.type==="bye"){this._mirrorGone=!0;return}e.building&&(this._mirrorDoc=e.building),this._mirrorView=e.view,this._mirrorGone=!1}}mirrorFullscreen(){let e=this.renderRoot.querySelector(".m3d-mirror");document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e?.requestFullscreen?.().catch(()=>{})}renderMirror(){let e=this._mirrorView,t=this._mirrorDoc??this.data.building;if(!t)return p`<p class="m3d-message">${this.t("loading")}</p>`;let n=!!e&&Cp(e.tool),i=this._mirrorGone?this.t("mirror_gone"):e?null:this.t("mirror_wait");return p`<div class="m3d-app m3d-clean m3d-mirror">
      <m3d-view3d
        class="m3d-body"
        .walkable=${!1}
        .pivotMark=${!0}
        .hass=${this.hass}
        .building=${t}
        .planId=${null}
        .noSave=${!0}
        .packs=${this.data.packs}
        .floorId=${n?null:e?.floorId??t.floors[0]?.id??null}
        .roomId=${null}
        .wallMode=${n?"auto":e?.wallMode??"auto"}
        .explode=${!1}
        .weather=${!!e?.fx}
        .petsOn=${!!e?.fx}
        .ghostOn=${!!e?.fx}
        .sunFx=${!!e?.fx}
        .keepRoof=${n}
        .markerMode=${"important"}
        .heatMode=${"none"}
        .theme=${e?.style??this._theme}
        .showEnergy=${!1}
        .holograms=${e?.tool==="energy"?!0:null}
        .flows=${!1}
        ?furnish=${!!e?.furnish&&!this._mirrorGone}
        .furnishTypes=${e?.tool==="energy"?jd:e?.tool==="roof"?[]:null}
        .selectedFurniture=${e?.furniture??null}
        .selectedDevice=${e?.device??null}
        .quality=${this._quality}
        .floorThumbs=${!1}
        .roomLabels=${e?.names??!0}
        .floorStack=${n?"stacked":"single"}
        .panelOpen=${!1}
        .alerts=${!1}
        .scenes=${!1}
        @furniture-select=${r=>this.toEditor({type:"select",kind:"furniture",id:r.detail.id})}
        @device-select=${r=>this.toEditor({type:"select",kind:"device",id:r.detail.id})}
        @furniture-move=${r=>this.toEditor({type:"move",kind:"furniture",...r.detail})}
        @device-move=${r=>this.toEditor({type:"move",kind:"device",...r.detail})}
        @floor-tap=${r=>this.toEditor({type:"floor",floorId:r.detail.floorId})}
        @room-tap=${r=>this.toEditor({type:"room",floorId:r.detail.floorId,roomId:r.detail.roomId})}
      ></m3d-view3d>
      ${i?p`<div class="m3d-mirror-note">${i}</div>`:w}
      <div class="m3d-mirror-bar">
        ${e&&!n&&!this._mirrorGone?p`<div class="m3d-seg">
                <button
                  aria-pressed=${e.wallMode==="auto"}
                  @click=${()=>this.toEditor({type:"walls",mode:"auto"})}
                >
                  ${this.t("walls_auto")}
                </button>
                <button
                  aria-pressed=${e.wallMode==="cut"}
                  @click=${()=>this.toEditor({type:"walls",mode:"cut"})}
                >
                  ${this.t("walls_cut")}
                </button>
              </div>`:w}
        <button
          class="m3d-btn"
          title=${this.t("mirror_fullscreen_hint")}
          @click=${()=>this.mirrorFullscreen()}
        >
          ${this.t("mirror_fullscreen")}
        </button>
      </div>
    </div>`}onNavWheel=e=>{if(this._navWrap||!e.deltaY||e.deltaX)return;let t=e.currentTarget;t.scrollWidth<=t.clientWidth||(t.scrollLeft+=e.deltaY,e.preventDefault())};renderView(e){if(!e.floors.length||!e.floors.some(d=>d.rooms.length))return p`<div class="m3d-empty">
        <p>${this.t(this.isAdmin?"no_building_admin":"no_building")}</p>
        ${this.isAdmin?p`<button
                  class="m3d-btn m3d-primary"
                  @click=${()=>this.setMode("editor")}
                >
                  ${this.t("open_editor")}
                </button>
                <p class="m3d-phone-only">${this.t("phone_hint")}</p>`:w}
      </div>`;let t=e.floors.find(d=>d.id===this._floorId),n=t?[t]:e.floors,i=this.tt.active,r=ht("room_bar")?this._roomBar:"off",s=r!=="off"&&!i,a=this.phoneOn&&!i&&!this._walking,l=r==="off";return p`
      ${this._clean||this.phoneOn||!l&&e.floors.length<2?w:p`<nav
              class="m3d-nav ${this._navWrap?"m3d-nav-wrap":""}"
              @wheel=${this.onNavWheel}
            >
              ${e.floors.length>1?p`<button
                        class="m3d-chip"
                        aria-pressed=${this._floorId===null}
                        @click=${()=>{this._floorId=null,this._roomId=null}}
                      >
                        ${this.t("all_floors")}
                      </button>
                      ${[...e.floors].reverse().map(d=>p`<button
                            class="m3d-chip"
                            aria-pressed=${d.id===this._floorId}
                            @click=${()=>{this._floorId=d.id,this._roomId=null}}
                          >
                            ${d.name}
                          </button>`)}
                      ${l?p`<span class="m3d-sep"></span>`:w}`:w}
              ${(l?n:[]).flatMap(d=>[n.length>1&&re(d).some(c=>c.name.trim())?p`<span class="m3d-nav-floor">${d.name}</span>`:w,...re(d).filter((c,u,h)=>c.name.trim()&&!(c.outdoor&&h.findIndex(m=>m.outdoor&&m.area_id===c.area_id&&m.name===c.name)<u)).map(c=>p`<button
                        class="m3d-chip m3d-room-chip"
                        aria-pressed=${c.id===this._roomId}
                        @click=${()=>{e.floors.length>1&&(this._floorId=d.id),this._roomId=c.id===this._roomId?null:c.id}}
                      >
                        ${c.name}
                      </button>`)])}
              <button
                class="m3d-chip m3d-nav-toggle"
                title=${this.t(this._navWrap?"nav_row":"nav_wrap")}
                aria-label=${this.t(this._navWrap?"nav_row":"nav_wrap")}
                aria-pressed=${this._navWrap}
                @click=${()=>{this._navWrap=!this._navWrap,U.set("nav_wrap",this._navWrap?"1":"0")}}
              >
                ${this._navWrap?"\u2194":"\u2261"}
              </button>
            </nav>`}
      <div
        class="m3d-stage-wrap ${this._roomId?"m3d-room-open":""} ${this._controlsRight?"m3d-side-right":""} ${i?"m3d-tt":""} ${s?"m3d-has-bar":""} ${a?`m3d-phone m3d-now-${this._nowMode}`:""}"
      >
        <m3d-view3d
          class="m3d-body"
          @walk-change=${d=>this._walking=d.detail.walking}
          .pivotMark=${this._pinHover}
          .hass=${this._m3dTT&&this._m3dTTHass||this.tt.hass(this.hass)}
          .replay=${this.tt.session?.replay??null}
          .building=${e}
          .planId=${this._site?null:this.data.planId}
          .noSave=${this._site}
          .packs=${this.data.packs}
          .trialDays=${Ja(this._trial)?this._trial?.days??0:0}
          .floorStack=${this._floorStack}
          .roomLabels=${this._roomNames}
          .controlsRight=${this._controlsRight}
          .keepView=${this._keepView}
          .angleLock=${this._angleLock}
          ?trail=${this._trail}
          .cameraWall=${this._cameraWall&&!i}
          @camera-wall-close=${()=>this._cameraWall=!1}
          @camera-wall-open=${()=>this._cameraWall=!0}
          .clean=${this._clean||this.phoneOn}
          .cleanButton=${!this.phoneOn}
          .rooms=${a&&this._solo&&this._roomId?[this._roomId]:null}
          @clean-toggle=${()=>{this._clean=!this._clean,U.set("clean",this._clean?"1":"0")}}
          .weather=${this._weather}
          .director=${this._director}
          .voice=${this._voiceHere}
          .screen=${this._screen||null}
          .panelOpen=${!!this._roomId}
          .floorId=${e.floors.length>1?this._floorId:e.floors[0]?.id??null}
          .roomId=${this._roomId}
          .wallMode=${this._wallMode}
          .explode=${this._explode}
          .keepRoof=${this._keepRoof}
          .plain=${this._plain}
          .markerMode=${this._markers}
          .pinSize=${this._pinSize}
          .heatMode=${this._heat}
          .theme=${this._theme}
          .zoomStyle=${this._zoomStyle}
          .zoomLate=${this._zoomLate}
          .zoomScope=${this._zoomScope}
          .clock=${this._clock}
          .prayers=${this._prayers}
          .m3dWeather=${this._m3dWeather}
          .m3dCameras=${this._m3dCameras}
          .m3dDirector=${this._m3dDirector}
          .m3dCar=${this._m3dCar}
          .m3dMapStart=${new URLSearchParams(location.search).has("map")}
          .m3dTour=${this._m3dTour}
          .accent=${this._accent}
          ?furnish=${this._furnish&&!i}
          .selectedFurniture=${this._selFurniture}
          @furniture-select=${d=>this._selFurniture=d.detail.id}
          @furniture-move=${this.moveFurniture}
          @device-select=${d=>this._selDevice=d.detail.id}
          @device-move=${this.moveDevice}
          .quality=${this._quality}
          ?showStats=${this._stats}
          @status-change=${()=>this.phoneOn&&setTimeout(()=>this.phoneShell()?.requestUpdate(),0)}
          @room-tap=${this.onRoomTap}
          @open-extensions=${this.openExtensions}
          @floor-tap=${d=>{this._floorId=d.detail.floorId,this._roomId=null}}
          @back=${()=>this.back()}
        ></m3d-view3d>
        ${this._m3dTT?p`<m3d-timebar
                class="m3d-timebar"
                .live=${this.hass}
                .building=${e}
                @m3d-tt-hass=${d=>this._m3dTTHass=d.detail}
                @m3d-tt-close=${()=>{this._m3dTT=!1,this._m3dTTHass=null}}
              ></m3d-timebar>`:w}
        ${this._roomId&&!this._walking&&!(a&&this._nowMode==="check")?p`<m3d-room-panel
                ?walk=${!0}
                @walk-here=${()=>this.view3d()?.walkHere()}
                class="m3d-room-panel"
                ?collapsible=${this.phoneOn}
                @camera-look=${d=>this.view3d()?.lookThrough(d.detail.entity)}
                .hass=${this._m3dTT&&this._m3dTTHass||this.tt.hass(this.hass)}
                ?readOnly=${i||this._m3dTT}
                .room=${e.floors.flatMap(d=>re(d)).find(d=>d.id===this._roomId)??null}
                .floor=${e.floors.find(d=>re(d).some(c=>c.id===this._roomId))??null}
                .building=${e}
                .confirmEntities=${Mn(this.hass,e.floors,e.settings.roof?.windows)}
                .sheets=${this._roomId?this.view3d()?.roomSheets(this._roomId)??null:null}
                @sheet-open=${d=>this._roomId&&this.view3d()?.openRoomSheet(this._roomId,d.detail.id)}
                @close=${()=>this._roomId=null}
              ></m3d-room-panel>`:w}
        ${a?p`<m3d-phone-shell
                .hass=${this.hass}
                .building=${e}
                .view=${()=>this.view3d()}
                .floorId=${this._floorId}
                .roomId=${this._roomId}
                .solo=${this._solo}
                .extras=${this.phoneExtras()}
                .watts=${d=>le(this.hass,d)}
                @phone-mode=${d=>this._nowMode=d.detail}
                @phone-room=${d=>{this._floorId=e.floors.length>1||d.detail.roomId?d.detail.floorId:null,this._roomId=d.detail.roomId}}
                @phone-solo=${d=>{this._solo=d.detail,U.set("phone_solo",this._solo?"1":"0")}}
                @phone-more=${d=>this.phoneMore(d.detail)}
              ></m3d-phone-shell>`:w}
        ${this._phoneAsk&&!i?p`<div class="m3d-now-ask" role="dialog">
                <span>${this.t("now_try")}</span>
                <button class="m3d-chip" @click=${()=>this.setPhone(!0)}>
                  ${this.t("now_try_yes")}
                </button>
                <button class="m3d-chip" @click=${()=>this.setPhone(!1)}>
                  ${this.t("now_try_no")}
                </button>
              </div>`:w}
        ${s?p`<m3d-room-bar
                class="m3d-room-bar"
                .hass=${this.hass}
                .building=${e}
                .floorId=${e.floors.length>1?this._floorId:e.floors[0]?.id??null}
                .roomId=${this._roomId}
                ?favorites=${r==="all"}
                @room-pick=${d=>{e.floors.length>1&&(this._floorId=d.detail.floorId),this._roomId=d.detail.roomId===this._roomId?null:d.detail.roomId}}
              ></m3d-room-bar>`:w}
        ${this.tt.session?p`<m3d-time-bar .session=${this.tt.session}></m3d-time-bar>`:w}
        ${this._clean||a&&!this._showOpen?w:p`<div class="m3d-overlay">
                <div class="m3d-show-wrap">
                  <button
                    class="m3d-chip"
                    aria-haspopup="true"
                    aria-expanded=${this._showOpen}
                    @click=${()=>this._showOpen=!this._showOpen}
                  >
                    ${this.t("show_menu")} <span class="m3d-caret">▾</span>
                  </button>
                  ${this._showOpen?p`<div
                            class="m3d-show-veil"
                            @click=${()=>this._showOpen=!1}
                          ></div>
                          <div class="m3d-show-panel">
                            <div class="m3d-seg">
                              <button
                                aria-pressed=${this._wallMode==="auto"}
                                @click=${()=>this.setWallMode("auto")}
                              >
                                ${this.t("walls_auto")}
                              </button>
                              <button
                                aria-pressed=${this._wallMode==="cut"}
                                @click=${()=>this.setWallMode("cut")}
                              >
                                ${this.t("walls_cut")}
                              </button>
                            </div>
                            <div class="m3d-seg" title=${this.t("plain_hint")}>
                              <button
                                aria-pressed=${!this._plain}
                                @click=${()=>this.setPlain(!1)}
                              >
                                ${this.t("plain_off")}
                              </button>
                              <button
                                aria-pressed=${this._plain}
                                @click=${()=>this.setPlain(!0)}
                              >
                                ${this.t("plain_on")}
                              </button>
                            </div>
                            ${ht("room_bar")?p`<div
                                    class="m3d-seg"
                                    title=${this.t("room_bar_hint")}
                                  >
                                    <button
                                      aria-pressed=${this._roomBar==="off"}
                                      @click=${()=>this.setRoomBar("off")}
                                    >
                                      ${this.t("room_bar_none")}
                                    </button>
                                    <button
                                      aria-pressed=${this._roomBar==="rooms"}
                                      @click=${()=>this.setRoomBar("rooms")}
                                    >
                                      ${this.t("room_bar_rooms")}
                                    </button>
                                    <button
                                      aria-pressed=${this._roomBar==="all"}
                                      @click=${()=>this.setRoomBar("all")}
                                    >
                                      ${this.t("room_bar_all")}
                                    </button>
                                  </div>`:w}
                            ${e.floors.length>1&&!this._floorId?p`<div class="m3d-seg">
                                    <button
                                      aria-pressed=${this._explode}
                                      @click=${()=>this.setExplode(!0)}
                                    >
                                      ${this.t("floors_apart")}
                                    </button>
                                    <button
                                      aria-pressed=${!this._explode}
                                      @click=${()=>this.setExplode(!1)}
                                    >
                                      ${this.t("floors_stacked")}
                                    </button>
                                  </div>`:w}
                            ${!this._floorId&&e.settings.roof.type!=="none"?p`<div class="m3d-seg">
                                    <button
                                      aria-pressed=${this._keepRoof}
                                      title=${this.t("roof_keep_hint")}
                                      @click=${()=>this.setKeepRoof(!this._keepRoof)}
                                    >
                                      ${this.t("roof_keep")}
                                    </button>
                                  </div>`:w}
                            ${e.floors.length>1&&this._floorId?p`<div
                                    class="m3d-seg"
                                    role="group"
                                    aria-label=${this.t("card_floor_stack")}
                                  >
                                    ${["dim","stacked","single"].map(d=>p`<button
                                          aria-pressed=${this._floorStack===d}
                                          @click=${()=>{this._floorStack=d,U.set("floor_stack",d)}}
                                        >
                                          ${this.t(`floor_stack_short_${d}`)}
                                        </button>`)}
                                  </div>`:w}
                            <div
                              class="m3d-seg"
                              role="group"
                              aria-label=${this.t("heatmap")}
                            >
                              ${["none","temperature","humidity","co2","pm25","power","values"].map(d=>p`<button
                                    aria-pressed=${this._heat===d}
                                    @click=${()=>{this._heat=d,U.set("heat",d)}}
                                  >
                                    ${this.t(d==="none"?"heat_off":`heat_short_${d}`)}
                                  </button>`)}
                            </div>
                            <button
                              class="m3d-chip"
                              aria-pressed=${this._roomNames}
                              @click=${()=>{this._roomNames=!this._roomNames,U.set("room_names",this._roomNames?"1":"0")}}
                            >
                              ${this.t("room_names_short")}
                            </button>
                            <button
                              class="m3d-chip"
                              aria-pressed=${this._trail}
                              title=${this.t("trail_hint")}
                              @click=${()=>{this._trail=!this._trail,U.set("trail",this._trail?"1":"0")}}
                            >
                              ${this.t("trail_short")}
                            </button>
                            <button
                              class="m3d-chip"
                              aria-pressed=${this._cameraWall}
                              title=${this.t("camera_wall_hint")}
                              @click=${()=>this._cameraWall=!this._cameraWall}
                            >
                              ${this.t("cameras_short")}
                            </button>
                            <button
                              class="m3d-chip"
                              aria-pressed=${this._weather}
                              title=${this.t("weather_hint")}
                              @click=${()=>{this._weather=!this._weather,U.set("weather",this._weather?"1":"0")}}
                            >
                              ${j("weather")?"":"\u{1F512} "}${this.t("weather_short")}
                            </button>
                          </div>`:w}
                </div>
                <button
                  class="m3d-chip m3d-tt-chip"
                  aria-pressed=${i||this._m3dTT}
                  title=${this.t("tt_hint")}
                  @click=${()=>this.toggleTimeTravel()}
                >
                  ⏪
                  ${this.t("tt_chip")}
                </button>
                ${this._roomId||this._floorId&&e.floors.length>1?p`<button class="m3d-chip" @click=${()=>this.back()}>
                        ${this.t("back")}
                      </button>`:w}
              </div>`}
        ${this._furnish?p`<div class="m3d-furnish-bar">
                ${this._selFurniture?p`<span
                          >${this.furnitureName(this._selFurniture)}</span
                        >
                        ${this.renderSizeFields(this._selFurniture)}
                        <button
                          class="m3d-chip"
                          @click=${()=>this.turnFurniture(-45)}
                        >
                          ↺ 45°
                        </button>
                        <button
                          class="m3d-chip"
                          @click=${()=>this.turnFurniture(45)}
                        >
                          ↻ 45°
                        </button>
                        <button
                          class="m3d-chip"
                          title=${this.t("furn_mirror_hint")}
                          @click=${()=>this.editFurniture(this._selFurniture,d=>d.mirror=!d.mirror)}
                        >
                          ⇋ ${this.t("furn_mirror")}
                        </button>
                        <button
                          class="m3d-chip m3d-danger-chip"
                          @click=${()=>this.deleteFurniture()}
                        >
                          ${this.t("delete")}
                        </button>`:this._selDevice?p`<span
                            >${G(this.hass,this._selDevice)}</span
                          >
                          ${this.renderDeviceFields(this._selDevice)}
                          <button
                            class="m3d-chip"
                            @click=${()=>this.turnDevice(-this.turnStep())}
                          >
                            ↺ ${this.turnStep()}°
                          </button>
                          <button
                            class="m3d-chip"
                            @click=${()=>this.turnDevice(this.turnStep())}
                          >
                            ↻ ${this.turnStep()}°
                          </button>
                          <button
                            class="m3d-chip m3d-danger-chip"
                            @click=${()=>this.deleteDevice()}
                          >
                            ${this.t("delete")}
                          </button>`:p`<span>${this.t("furnish_hint")}</span>`}
                <button
                  class="m3d-chip m3d-chip-on"
                  @click=${()=>(this._furnish=!1,this._selFurniture=null,this._selDevice=null)}
                >
                  ${this.t("done")}
                </button>
              </div>`:w}
      </div>
    `}static styles=[Ee,De,se`
      .m3d-gift-veil {
        position: fixed;
        inset: 0;
        z-index: 40;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(2, 6, 14, 0.55);
      }
      .m3d-gift {
        max-width: 440px;
        padding: 22px 22px 18px;
        border-radius: 18px;
        border: 1px solid #ff9a3c;
        background: var(--m3d-panel, #0d1628);
        box-shadow: 0 0 40px rgba(255, 154, 60, 0.3);
        text-align: center;
      }
      .m3d-gift-pic {
        font-size: 34px;
        letter-spacing: 6px;
      }
      .m3d-gift h3 {
        margin: 10px 0 6px;
      }
      .m3d-gift p {
        margin: 0 0 14px;
        color: var(--m3d-muted, #a9b8d4);
      }
      .m3d-gift-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: center;
      }
      .m3d-badge {
        display: inline-block;
        margin-left: 6px;
        padding: 1px 8px;
        border-radius: 999px;
        background: #ffb547;
        color: #1a1204;
        font-size: 0.78em;
        font-weight: 700;
        line-height: 1.5;
        box-shadow: 0 0 10px rgba(255, 181, 71, 0.7);
        vertical-align: middle;
        white-space: nowrap;
        animation: m3d-badge-in 1.6s ease-out 2;
      }
      @keyframes m3d-badge-in {
        0% {
          box-shadow: 0 0 0 0 rgba(255, 181, 71, 0.9);
        }
        100% {
          box-shadow: 0 0 0 10px rgba(255, 181, 71, 0);
        }
      }
      :host {
        display: block;
        /* HA gives the custom panel's parent no explicit height, so 100% collapses. The parent may pad itself by the
           screen's safe areas (notches; some themes set them on every screen): those are taken off, or the panel is
           taller than the window and its bottom is cut off (#529). */
        height: calc(
          100vh - var(--safe-area-inset-top, 0px) - var(
              --safe-area-inset-bottom,
              0px
            )
        );
        background: var(--m3d-bg);
      }
      /* dvh only where the browser knows it: a line with var() is not dropped while it is read, so a WebView without
         dvh (Chrome before 108, the Fire 7) lost the height altogether and the 3D view stayed empty (idea: CasaNeon) */
      @supports (height: 100dvh) {
        :host {
          height: calc(
            100dvh - var(--safe-area-inset-top, 0px) - var(
                --safe-area-inset-bottom,
                0px
              )
          );
        }
      }
      .m3d-app {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
      }
      .m3d-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 14px 6px 4px;
        min-height: 52px;
        border-bottom: 1px solid var(--m3d-line);
        background: var(--m3d-chrome-solid);
        flex-wrap: wrap;
        /* the header's menus (the floor plan picker) open over the editor's tool bar and the 3D view below */
        position: relative;
        z-index: 30;
      }
      ha-menu-button {
        color: var(--m3d-text);
      }
      h1 {
        font-family: var(--m3d-title-font);
        font-weight: 700;
        font-size: 19px;
        letter-spacing: -0.01em;
        margin: 0 4px 0 8px;
        white-space: nowrap;
      }
      .m3d-notices {
        display: grid;
        gap: 6px;
        padding: 8px 14px 0;
      }
      .m3d-notice {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 12px;
        padding: 9px 12px;
        border-radius: 10px;
        border: 1px solid var(--m3d-line);
        background: var(--m3d-chrome-solid);
        font-size: 13.5px;
      }
      .m3d-notice span {
        flex: 1;
        min-width: 200px;
      }
      .m3d-notice-warn {
        border-color: rgba(255, 181, 71, 0.6);
        color: var(--m3d-warm);
      }
      .m3d-notice-error {
        border-color: rgba(255, 107, 139, 0.6);
        color: var(--m3d-danger);
        word-break: break-word;
      }
      .m3d-chip-on {
        background: var(--m3d-accent);
        color: var(--m3d-accent-text);
      }
      .m3d-furnish-bar {
        position: absolute;
        left: 50%;
        bottom: 16px;
        transform: translateX(-50%);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px;
        max-width: calc(100% - 24px);
        padding: 8px 10px 8px 16px;
        border-radius: 999px;
        background: var(--m3d-chrome);
        box-shadow: var(--m3d-shadow);
        font-size: 13.5px;
      }
      .m3d-size-select {
        font: inherit;
        color: var(--m3d-text);
        background: var(--m3d-chrome-solid);
        border: 1px solid var(--m3d-line);
        border-radius: 999px;
        padding: 4px 10px;
      }
      .m3d-size {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: var(--m3d-muted);
      }
      .m3d-size input {
        width: 58px;
        padding: 5px 6px;
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 13px;
      }
      .m3d-danger-chip {
        color: var(--m3d-danger);
      }
      .m3d-grow {
        flex: 1;
      }
      .m3d-save {
        font-size: 12.5px;
        color: var(--m3d-muted);
      }
      /* the view options (quality, look, symbols, side) fold behind ⚙ on every screen: a tidy header */
      .m3d-opts-btn {
        display: grid;
        place-items: center;
        order: 3;
        width: 36px;
        height: 36px;
        border: 1px solid var(--m3d-line);
        border-radius: 10px;
        background: transparent;
        color: var(--m3d-text);
        font-size: 17px;
        cursor: pointer;
      }
      .m3d-opts-btn[aria-expanded="true"] {
        color: var(--m3d-accent);
        border-color: var(--m3d-accent);
      }
      .m3d-view-opts {
        display: none;
      }
      .m3d-view-opts.m3d-opts-open {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        order: 5;
        width: 100%;
      }
      /* phones: version and grow move with it */
      @media (max-width: 700px) {
        .m3d-version {
          order: 4;
        }
        .m3d-header .m3d-grow {
          display: none;
        }
      }
      /* the installed version, at the far right of the header */
      .m3d-version {
        margin-left: auto;
        font-size: 11.5px;
        color: var(--m3d-muted);
        white-space: nowrap;
        opacity: 0.8;
      }
      .m3d-save-error {
        color: var(--m3d-danger);
      }
      .m3d-body {
        flex: 1;
        min-height: 0;
      }
      .m3d-mirror {
        /* the window is only the house: it lies over Home Assistant's sidebar and header */
        position: fixed;
        inset: 0;
        z-index: 1000;
        background: var(--m3d-bg, #05070d);
      }
      .m3d-mirror-note {
        position: absolute;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        max-width: min(560px, 90%);
        padding: 8px 14px;
        border-radius: 10px;
        background: rgba(8, 12, 24, 0.86);
        border: 1px solid var(--m3d-accent, #22d3ee);
        color: #e6f6ff;
        font-size: 14px;
        text-align: center;
        pointer-events: none;
        z-index: 5;
      }
      .m3d-mirror-bar {
        position: absolute;
        bottom: 12px;
        right: 12px;
        z-index: 5;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      /* the colour well beside the look: a small round swatch, the reset arrow next to it */
      .m3d-style-pick {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 6px;
      }
      .m3d-zoom-late {
        font-size: 12px;
        color: var(--m3d-muted, var(--m3d-text));
      }
      .m3d-zoom-late input {
        width: 110px;
      }
      .m3d-style-pick select {
        background: var(--m3d-chrome-solid);
        color: var(--m3d-text);
        border: 1px solid var(--m3d-line);
        border-radius: 10px;
        padding: 6px 8px;
        font: inherit;
        max-width: 230px;
      }
      .m3d-accent-pick {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 0 4px;
      }
      .m3d-accent-pick input[type="color"] {
        width: 22px;
        height: 22px;
        padding: 0;
        border: 1px solid var(--m3d-line);
        border-radius: 50%;
        background: none;
        cursor: pointer;
      }
      .m3d-accent-pick input[type="color"]::-webkit-color-swatch-wrapper {
        padding: 2px;
      }
      .m3d-accent-pick input[type="color"]::-webkit-color-swatch {
        border: none;
        border-radius: 50%;
      }
      .m3d-accent-reset {
        border: none;
        background: none;
        color: var(--m3d-muted);
        cursor: pointer;
        font-size: 14px;
        padding: 0 2px;
      }
      .m3d-nav {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 10px 14px;
        overflow-x: auto;
        scrollbar-width: none;
        flex: none;
      }
      /* a desktop shows a thin scrollbar while the pointer rests on the bar. Its room is kept all the time (an
         invisible thumb), so the bar does not grow on hover and the 3D view below does not jump; the bottom padding
         gives that room back (idea from TRusselo, #1053). Touch screens keep their overlay scrollbars. */
      @media (hover: hover) and (pointer: fine) {
        .m3d-nav:not(.m3d-nav-wrap) {
          scrollbar-width: thin;
          scrollbar-color: transparent transparent;
          padding-bottom: 3px;
        }
        .m3d-nav:not(.m3d-nav-wrap):hover {
          scrollbar-color: color-mix(in srgb, var(--m3d-text) 35%, transparent)
            transparent;
        }
      }
      /* wrapped (several lines, scrolling up and down): the thin scrollbar on hover as before */
      .m3d-nav-wrap:hover {
        scrollbar-width: thin;
      }
      /* wrapped: several lines, at most about three before the bar itself scrolls */
      .m3d-nav-wrap {
        flex-wrap: wrap;
        overflow-x: visible;
        overflow-y: auto;
        max-height: 132px;
      }
      .m3d-nav-floor {
        flex: none;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--m3d-muted);
        margin-left: 6px;
      }
      .m3d-nav-toggle {
        flex: none;
        margin-left: auto;
        position: sticky;
        right: 0;
        min-width: 34px;
        padding-left: 8px;
        padding-right: 8px;
      }
      .m3d-nav .m3d-chip {
        box-shadow: none;
        border: 1px solid var(--m3d-line);
      }
      .m3d-sep {
        flex: none;
        width: 1px;
        margin: 4px 4px;
        background: var(--m3d-line);
      }
      .m3d-timebar {
        position: absolute;
        left: 12px;
        right: 12px;
        bottom: 64px;
        z-index: 12;
      }
      .m3d-stage-wrap {
        position: relative;
        flex: 1;
        min-height: 0;
        display: flex;
        container-type: size;
        container-name: fp3d;
      }
      .m3d-stage-wrap m3d-view3d {
        flex: 1;
      }
      .m3d-room-panel {
        position: absolute;
        top: 58px;
        right: 14px;
        bottom: 14px;
        width: min(360px, calc(100% - 28px));
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        pointer-events: none;
      }
      /* the switches sit at the bottom (as in the card), where they never meet the energy values or warnings */
      m3d-view3d {
        --m3d-bottom-inset: 52px;
      }
      .m3d-clean m3d-view3d {
        --m3d-bottom-inset: 0px;
      }
      .m3d-furnish-bar {
        bottom: 68px;
      }
      /* time travel: its bar at the bottom; the switches, the buttons of the view and the room panel above it */
      .m3d-tt > * {
        --m3d-tt-h: 64px;
      }
      .m3d-tt m3d-view3d {
        --m3d-bottom-inset: calc(52px + var(--m3d-tt-h));
      }
      .m3d-tt .m3d-overlay {
        bottom: calc(var(--m3d-tt-h) + 4px);
      }
      .m3d-tt .m3d-room-panel {
        bottom: calc(var(--m3d-tt-h) + 6px);
      }
      .m3d-tt-chip[aria-pressed="true"] {
        background: #ffb020;
        color: #1a1200;
      }
      /* the room bar: above the switches, beside the view's own buttons (search, eye, microphone) – nothing moves for it;
         beside an open room panel */
      .m3d-room-bar {
        position: absolute;
        left: 148px;
        right: 12px;
        bottom: 56px;
      }
      .m3d-side-right .m3d-room-bar {
        left: 12px;
        right: 148px;
      }
      /* the eye tidied the switches away: the room bar sits at the bottom */
      .m3d-clean .m3d-room-bar {
        bottom: 12px;
      }
      .m3d-room-open .m3d-room-bar {
        right: calc(14px + min(360px, calc(100% - 28px)) + 10px);
      }
      /* phones and portrait tablets: panel as a sheet at the bottom, the switches step aside */
      @container fp3d ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .m3d-room-open .m3d-room-bar {
          display: none;
        }
        .m3d-room-panel {
          top: auto;
          left: 8px;
          right: 8px;
          bottom: 8px;
          width: auto;
          height: 55%;
          justify-content: flex-end;
        }
        .m3d-room-open .m3d-overlay {
          display: none;
        }
        /* the view's own buttons (search, eye) step up above the sheet */
        .m3d-room-open m3d-view3d {
          --m3d-bottom-inset: calc(55% + 8px);
        }
        /* phones: the time bar takes two rows; the switches make way for it */
        .m3d-tt > * {
          --m3d-tt-h: 100px;
        }
        .m3d-tt .m3d-overlay {
          display: none;
        }
        .m3d-tt m3d-view3d {
          --m3d-bottom-inset: var(--m3d-tt-h);
        }
      }
      /* the phone view: a bar at the bottom (Now, the rooms by floor, the blinds, More); the list is a page of its
         own above the bar, the house check a small card – the house and the list never share the screen */
      /* the view's own things step up above the bar; an open room's panel stands on it */
      .m3d-phone m3d-view3d {
        --m3d-bottom-inset: calc(72px + env(safe-area-inset-bottom, 0px));
      }
      .m3d-phone .m3d-overlay {
        bottom: calc(76px + env(safe-area-inset-bottom, 0px));
      }
      .m3d-phone .m3d-room-panel {
        bottom: calc(70px + env(safe-area-inset-bottom, 0px));
        height: auto;
        max-height: calc(62% - 62px);
      }
      .m3d-now-check m3d-view3d {
        --m3d-bottom-inset: 190px;
      }
      .m3d-now-ask {
        position: absolute;
        left: 8px;
        right: 8px;
        top: 8px;
        z-index: 6;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 14px;
        background: var(--m3d-panel-bg, rgba(13, 20, 34, 0.94));
        border: 1px solid var(--m3d-line, rgba(120, 160, 255, 0.22));
        color: var(--m3d-text, #e8f0ff);
      }
      .m3d-now-ask span {
        flex: 1 1 180px;
      }
      /* search and eye on the right (#285): the bar leaves room there instead */
      .m3d-side-right .m3d-overlay {
        left: 12px;
        right: 100px;
      }
      /* an open room panel keeps the switches beside it, not over its last rows */
      .m3d-room-open .m3d-overlay {
        right: calc(min(360px, 100% - 28px) + 26px);
      }
      .m3d-overlay {
        position: absolute;
        right: 12px;
        bottom: 12px;
        /* room for the search button and the eye beside it */
        left: 100px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
        align-items: center;
        pointer-events: none;
      }
      .m3d-overlay > * {
        pointer-events: auto;
      }
      /* the view's switches in one "Show" menu that opens upwards */
      .m3d-show-wrap {
        position: relative;
        display: inline-flex;
      }
      .m3d-show-veil {
        position: fixed;
        inset: 0;
        z-index: 29;
      }
      .m3d-show-panel {
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%);
        z-index: 30;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        width: min(470px, 92vw);
        padding: 10px;
        border-radius: 16px;
        background: var(--m3d-chrome-solid, #0d1628);
        border: 1px solid var(--m3d-line, rgba(120, 190, 255, 0.22));
        box-shadow: var(--m3d-shadow);
      }
      .m3d-show-panel > .m3d-seg {
        flex-wrap: wrap;
      }
      .m3d-show-panel > .m3d-chip {
        box-shadow: none;
      }
      .m3d-caret {
        font-size: 0.8em;
        opacity: 0.7;
      }
      .m3d-seg-label {
        display: inline-flex;
        align-items: center;
        padding: 0 4px 0 8px;
        opacity: 0.75;
      }
      .m3d-quality button {
        padding: 5px 11px;
        min-height: 30px;
        font-size: 13px;
      }
      .m3d-message,
      .m3d-empty {
        padding: 32px 20px;
        color: var(--m3d-muted);
        text-align: center;
      }
      .m3d-phone-only {
        display: none;
      }
      @media (max-width: 600px) {
        .m3d-phone-only {
          display: block;
        }
      }
      .m3d-empty {
        display: grid;
        justify-items: center;
        gap: 12px;
        margin: auto;
      }
    `]};customElements.get("maison3d-panel")||customElements.define("maison3d-panel",ol);function il(o){let e=o?.orientation?.type;return typeof e=="string"&&e?e.startsWith("portrait"):(o?.height??0)>(o?.width??0)}function qp(o,e){return(e?o?.start_view_portrait:void 0)??o?.start_view??null}function vr(o,e){let t=e?.trim(),n=o?.card_templates;return t?n?.find(i=>i.id===t)??n?.find(i=>i.aliases?.includes(t)):void 0}var sv=["fill","height","fullscreen_button","plan"];function rl(o,e){let t=vr(e,o.template);if(!t)return o;let n=Object.fromEntries(sv.filter(i=>o[i]!==void 0).map(i=>[i,o[i]]));return{...t.config,...n,screen:t.config.screen||t.name,type:o.type,template:o.template}}function wr(o,e,t=new Date){if(!o||o==="off")return!1;if(o==="sun")return e?.states["sun.sun"]?.state==="below_horizon";let n=/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/.exec(o.trim());if(!n)return!1;let i=Number(n[1])*60+Number(n[2]),r=Number(n[3])*60+Number(n[4]),s=t.getHours()*60+t.getMinutes();return i<=r?s>=i&&s<r:s>=i||s<r}var Zp=new WeakMap;function Yp(o){let e=Zp.get(o);return e||(e={...o,callService:async()=>{}},Zp.set(o,e)),e}var Qp;function Xp(){let o=new URL("./maison3d-card-editor.js?v=b51a3a407285",new URL(import.meta.url)).href;return Qp??=import(o),Qp}function Jp(o,e,t){let n=o.get(e);return n?(o.delete(e),t-n.at<=5e3?n:null):null}function ef(){try{let o=localStorage.getItem("maison3d.card_walls");return o==="auto"||o==="cut"?o:null}catch{return null}}function av(o){let e=o;for(let t=0;e&&t<40;t++){if(e.localName==="hui-grid-section")return!0;e=e.parentElement??e.getRootNode().host??null}return!1}var tf=new Map,sl=class extends ie{static properties={hass:{attribute:!1},_config:{state:!0},_upright:{state:!0},_roomId:{state:!0},_walking:{state:!0},_phoneMode:{state:!0},_solo:{state:!0},_floorId:{state:!0},_walls:{state:!0},_heat:{state:!0},_explode:{state:!0},_fullscreen:{state:!0},_pseudoFull:{state:!0},_vh:{state:!0},_top:{state:!0},_cameraWall:{state:!0},_m3dTT:{state:!0},_m3dTTHass:{state:!0},_clean:{state:!0},_night:{state:!0},_orbit:{state:!0},_stretch:{state:!0}};yaml=null;appliedTemplate="";roomApplied=!1;cleanTimer;cellObserver=null;carried=null;idleTimer;nightTimer;data=new kn(this);watch=new Hn(this);yamlPlan=null;tt=new Vn(this);constructor(){super(),this._roomId=null,this._walking=!1,this._phoneMode="bar";let e=localStorage.getItem("maison3d.phone_solo");this._solo=e===null?null:e==="1",this._floorId=void 0,this._walls=ef(),this._heat=null,this._explode=null,this._fullscreen=!1,this._pseudoFull=!1,this._vh=window.innerHeight,this._upright=il(globalThis.screen),this._top=null,this._m3dTT=!1,this._m3dTTHass=null,this._cameraWall=!1,this._clean=!1,this._night=!1,this._orbit=!1,this._stretch=!1}touch=()=>{this._orbit&&(this._orbit=!1),this.armIdle(),this.armClean(!0)};armClean(e=!1){clearTimeout(this.cleanTimer);let t=this._config?.controls_hide_after??0;t>0&&(e&&this._clean&&(this._clean=!1),this.cleanTimer=setTimeout(()=>this._clean=!0,t*1e3))}armIdle(){clearTimeout(this.idleTimer);let e=this._config?.idle_return??0;e>0&&(this.idleTimer=setTimeout(()=>this.returnHome(),e*1e3))}get shownHass(){return this._config?.view_only===!0&&this.hass?Yp(this.hass):this.hass}view3d(){return this.shadowRoot?.querySelector("m3d-view3d")}toggleTimeTravel(){if(this.tt.active){this.tt.stop();return}let e=this.view3d(),t=this.data.building;if(!e||!t||!this.hass)return;if(!j("time_travel")){this._m3dTT=!this._m3dTT,this._m3dTTHass=null,this._m3dTT&&(this._cameraWall=!1);return}this._cameraWall=!1;let n=this._config;this.tt.start({live:this.hass,building:t,spec:e.historyEntities(),quality:n?.quality??"auto",speed:n?.time_travel_speed??null,range:n?.time_travel_range??null,t:(i,r)=>P(this.hass,i,r)})}onKey=e=>{e.key==="Escape"&&this.tt.stop(),this.touch()};returnHome(){if(this.tt.session?.playing){this.armIdle();return}this.tt.stop(),this._roomId=this.homeRoom(),this._floorId=void 0,this.view3d()?.resetView(),this._config?.idle_orbit&&(this._orbit=!0)}openDashboard(e){_o(e)}onFullscreen=()=>{this._fullscreen=!!document.fullscreenElement&&this.shadowRoot?.contains(document.fullscreenElement)===!0,requestAnimationFrame(this.onViewport)};startView(e){return qp(e,this._upright)}onViewport=()=>{let e=il(globalThis.screen);e!==this._upright&&(this._upright=e);let t=Math.round(window.visualViewport?.height??window.innerHeight);if(Math.abs(t-this._vh)>1&&(this._vh=t),this._config?.fill&&!this._fullscreen){let n=Math.round(this.getBoundingClientRect().top+window.scrollY);(this._top===null||Math.abs(n-this._top)>1)&&(this._top=n)}};preview=!1;connectedCallback(){super.connectedCallback(),this.preview||jt("card"),!this.hasUpdated&&!this.preview&&this.yaml&&(this.carried=Jp(tf,JSON.stringify(this.yaml),Date.now())),document.addEventListener("fullscreenchange",this.onFullscreen),window.addEventListener("resize",this.onViewport),window.visualViewport?.addEventListener("resize",this.onViewport),globalThis.screen?.orientation?.addEventListener?.("change",this.onViewport),requestAnimationFrame(this.onViewport),setTimeout(this.onViewport,600),this.cellObserver??=new ResizeObserver(()=>{let e=this._config?.height??420,t=!this._config?.fill&&this.clientHeight>e+4&&av(this);t!==this._stretch&&(this._stretch=t)}),this.cellObserver.observe(this),this.armIdle(),this.nightTimer=setInterval(()=>this._night=wr(this._config?.night,this.hass),6e4)}disconnectedCallback(){if(super.disconnectedCallback(),document.removeEventListener("fullscreenchange",this.onFullscreen),window.removeEventListener("resize",this.onViewport),window.visualViewport?.removeEventListener("resize",this.onViewport),globalThis.screen?.orientation?.removeEventListener?.("change",this.onViewport),this.cellObserver?.disconnect(),this.cellObserver=null,this.tt.stop(),clearTimeout(this.cleanTimer),clearTimeout(this.idleTimer),clearInterval(this.nightTimer),!this.preview&&this.yaml&&this.hasUpdated){let e=this.carried??{floor:this._floorId,room:this._roomId};tf.set(JSON.stringify(this.yaml),{floor:e.floor,room:e.room,at:Date.now()})}}toggleFullscreen(){if(this._pseudoFull){this._pseudoFull=!1,this._fullscreen=!1,requestAnimationFrame(this.onViewport);return}if(document.fullscreenElement){document.exitFullscreen();return}let e=this.shadowRoot?.querySelector("ha-card"),t=()=>{this._pseudoFull=!0,this._fullscreen=!0,requestAnimationFrame(this.onViewport)};e?.requestFullscreen?e.requestFullscreen().catch(t):t()}static async getConfigElement(){return await Xp(),document.createElement("maison3d-card-editor")}static getStubConfig(){return{type:"custom:maison3d-card"}}setWalls(e){this._walls=e;try{localStorage.setItem("maison3d.card_walls",e)}catch{}}setConfig(e){if(e.height!==void 0&&!(e.height>100))throw new Error("height must be a number of pixels above 100");this.yaml=e,e.plan!==this.yamlPlan&&(this.yamlPlan=e.plan,this.roomApplied=!1,this._floorId=void 0,this._roomId=null,this.data.switchPlan(e.plan==="site"?fe:e.plan??null)),this.appliedTemplate=this.templateKey(),this.applyConfig(rl(e,this.data.building))}templateKey(){let e=vr(this.data.building,this.yaml?.template);return e?JSON.stringify([e.name,e.config]):""}applyConfig(e,t){let n=i=>!t||JSON.stringify(t[i])!==JSON.stringify(e[i]);this._config=e,n("floor")&&(this._floorId=void 0),(n("room")||n("rooms"))&&(this.roomApplied=!1),n("rooms")&&(this._floorId=void 0),n("walls")&&(this._walls=ef()),n("heatmap")&&(this._heat=null),n("explode")&&(this._explode=null),this._orbit=!1,this._night=wr(e.night,this.hass),n("controls_hidden")&&(this._clean=e.controls_hidden===!0),(n("controls_hide_after")||n("controls_hidden"))&&this.armClean(),(n("idle_return")||n("idle_orbit"))&&this.armIdle()}getCardSize(){return Math.ceil((this._config?.height??420)/50)}getGridOptions(){return{columns:"full",rows:this._config?.fill?12:Math.ceil((this._config?.height??420)/56),min_rows:4}}willUpdate(e){if(this.yaml?.template){let n=this.templateKey();n!==this.appliedTemplate&&(this.appliedTemplate=n,this.applyConfig(rl(this.yaml,this.data.building),this._config))}let t=this.data.building;if(this.carried&&t){let{floor:n,room:i}=this.carried;this.carried=null,(n==null||t.floors.some(r=>r.id===n))&&(this._floorId=n),this._roomId=i&&t.floors.some(r=>re(r).some(s=>s.id===i))?i:null,this.roomApplied=!0}if(e.has("hass")&&this.hass){this.data.setHass(this.hass),this.tt.session?.setLive(this.hass),Ut(this.hass.language)||oo(this.hass.language).then(()=>this.requestUpdate());let n=wr(this._config?.night,this.hass);n!==this._night&&(this._night=n)}}get shownRooms(){return Ji(this.data.building,this._config?.rooms)}get roomsLocked(){return this.shownRooms.length>0&&this._config?.rooms_lock!==!1}get roomFloors(){let e=new Set(this.shownRooms);return(this.data.building?.floors??[]).filter(t=>re(t).some(n=>e.has(n.id))).map(t=>t.id)}homeRoom(){if(this._config?.room)return this._config.room;let e=this.shownRooms;return e.length===1&&this._config?.room_panel!==!1?e[0]:null}allowed(e){return!e||!this.roomsLocked||this.shownRooms.includes(e)}roomsOf=null;shownBuilding(e){let t=this.shownRooms;if(!t.length)return e;let n=t.join(",");return(this.roomsOf?.from!==e||this.roomsOf.key!==n)&&(this.roomsOf={from:e,key:n,to:er(e,t)}),this.roomsOf.to}get canSwitch(){return this.shownRooms.length?this.roomFloors.length>1:!this._config?.floor||this.thumbs}get thumbs(){return this.shownRooms.length?!1:this._config?.floor_thumbs??!this._config?.floor}currentFloor(){let e=this.data.building,t=this._floorId===void 0?this._config?.floor??null:this._floorId,n=this.roomFloors;return this.shownRooms.length?n.length===1?n[0]:t&&n.includes(t)?t:null:e&&e.floors.length===1?e.floors[0].id:e?.floors.some(i=>i.id===t)?t:null}back(){this._roomId?this._roomId=null:this.canSwitch&&(this._floorId=null)}get isSite(){return this._config?.plan==="site"}updated(){this.isSite&&this.data.plans.length>1&&this.watch.watch(this.hass,this.data);let e=this.shadowRoot?.querySelector("m3d-view3d");if(e){let t=Math.min(...[...this.shadowRoot?.querySelectorAll(".m3d-card-full")??[]].map(i=>i.offsetLeft),1/0),n=Number.isFinite(t)?Math.max(104,e.clientWidth-t+8):104;e.style.getPropertyValue("--m3d-walk-right")!==`${n}px`&&e.style.setProperty("--m3d-walk-right",`${n}px`)}}render(){if(this.hass&&!Ut(this.hass.language))return w;let e=this.isSite?this.watch.site(this.data)??this.data.building:this.data.building,t=this._config?.height??420,n=this._config,i=e?this.homeRoom():null;!this.roomApplied&&e&&i&&(this.roomApplied=!0,e.floors.some(x=>re(x).some(S=>S.id===i))&&(this._roomId=i));let r=this.shownRooms,s=r.length===1?e?.floors.flatMap(x=>re(x)).find(x=>x.id===r[0])?.area_id??null:null,a=this.currentFloor(),l=!!this._roomId&&n?.room_panel===!1||!this.thumbs&&this.canSwitch&&!this._roomId&&!!a&&(e?.floors.length??0)>1,d=x=>n?.controls===!0||Array.isArray(n?.controls)&&n.controls.includes(x),c=["temperature","humidity","co2","pm25","power"].filter(x=>d(x)),u=this._walls??n?.walls??"auto",h=this._heat??n?.heatmap??"none",m=this._explode??n?.explode??!0,_=this._fullscreen?"100%":n?.fill?this._top!==null?`${Math.max(240,this._vh-this._top-2)}px`:"calc(100vh - var(--header-height, 56px) - 2px)":this._stretch?"100%":`${t}px`,b=!!e&&!this._clean&&n?.phone!==!0&&(l||(!!n?.controls||!!n?.time_travel)&&!(this._roomId&&n.room_panel!==!1)),f=this.tt.active,y=!!e&&!!n?.room_bar&&n.phone!==!0&&ht("room_bar")&&!f&&!(this._roomId&&n.room_panel!==!1),$=n?.controls_hidden!==void 0||(n?.controls_hide_after??0)>0,k=n?.phone===!0&&!!e&&!f&&!this._walking,v=x=>P(this.hass,x),g=/^#[0-9a-f]{6}$/i.test(n?.accent??"")?n.accent:null;return p`<ha-card
      class="${this._night?"m3d-night":""} ${this._pseudoFull?"m3d-pseudo-full":""}"
      style=${g?`--m3d-accent:${g}`:""}
      @pointerdown=${this.touch}
      @keydown=${this.onKey}
      @wheel=${this.touch}
    >
      <div
        class="m3d-card-body ${f?"m3d-tt":""} ${k?"m3d-phone":""}"
        style="height:${_}"
      >
        ${e&&e.floors.some(x=>x.rooms.length)?p`<m3d-view3d
                .hass=${this._m3dTT&&this._m3dTTHass||this.tt.hass(this.shownHass)}
                .replay=${this.tt.session?.replay??null}
                .building=${e}
                .planId=${this.isSite?null:this.data.planId}
                .noSave=${this.isSite}
                .rooms=${n?.phone===!0&&(this._solo??n.phone_solo===!0)&&this._roomId?[this._roomId]:r.length?r:null}
                .packs=${this.data.packs}
                .floorId=${a}
                .roomId=${this._roomId}
                .wallMode=${u}
                .explode=${m}
                .keepRoof=${n?.roof_fade===!1}
                .plain=${n?.plain===!0}
                .surroundings=${n?.surroundings!==!1}
                .hideRoof=${n?.roof===!1||r.length>0}
                .quality=${this._config?.quality??"auto"}
                ?showStats=${this._config?.stats??!1}
                .markerMode=${this._config?.markers??"important"}
                .pinSize=${this._config?.marker_size??"normal"}
                .markerNames=${this._config?.marker_names===!0}
                .central=${this._config?.central!==!1}
                .walkable=${this._config?.walk!==!1}
                @walk-change=${x=>this._walking=x.detail.walking}
                .petsOn=${this._config?.pets!==!1}
                .ghostOn=${this._config?.ghost!==!1}
                .buttons=${this._config?.buttons?.map((x,S)=>({id:`card_${S}`,...x}))??null}
                .deviceActions=${this._config?.device_actions??null}
                .heatMode=${h}
                .theme=${this._config?.theme??"neon"}
                .zoomStyle=${this._config?.zoom_style??null}
                .zoomLate=${this._config?.zoom_late??null}
                .zoomScope=${this._config?.zoom_scope??null}
                .themeEvening=${this._config?.theme_evening??null}
                .themeNight=${this._config?.theme_night??null}
                .styleEntity=${this._config?.style_entity??null}
                .clock=${this._config?.clock??null}
                .prayers=${this._config?.prayers??null}
                .prayerEntities=${this._config?.prayer_entities??null}
                .m3dWeather=${this._config?.m3d_weather??!1}
                .m3dWeatherEntity=${this._config?.weather_entity??null}
                .m3dCameras=${this._config?.m3d_cameras??!1}
                .m3dDirector=${this._config?.m3d_director??!1}
                .m3dTour=${this._config?.m3d_tour??0}
                .m3dMapStart=${this._config?.m3d_map??!1}
                .accent=${this._config?.accent??null}
                .showEnergy=${this._config?.energy??!0}
                .flows=${this._config?.flows??null}
                .holograms=${this._config?.holograms??null}
                .floorThumbs=${this.thumbs}
                .roomLabels=${n?.room_names!==!1}
                .controlsRight=${n?.controls_side==="right"}
                .keepView=${n?.keep_view===!0}
                .angleLock=${n?.angle_lock===!0}
                .floorStack=${n?.floor_stack??"dim"}
                .panelOpen=${!!this._roomId&&n?.room_panel!==!1}
                .alerts=${n?.alerts!==!1}
                .householdCard=${n?.household_card!==!1}
                .alertJump=${!!n?.alert_jump}
                .director=${!!n?.director}
                .voice=${!!n?.voice}
                .screen=${n?.screen?.trim()||null}
                .template=${n?.template?.trim()||null}
                .viewKind=${this.preview?"preview":"card"}
                .voiceArea=${n?.voice_area?.trim()||s}
                @open-extensions=${()=>this.openDashboard("/maison3d?tab=extensions")}
                .scenes=${n?.scenes!==!1}
                ?trail=${!!n?.motion_trail}
                .cameraWall=${this._cameraWall&&!f}
                @camera-wall-close=${()=>this._cameraWall=!1}
                @camera-wall-open=${()=>this._cameraWall=!0}
                .clean=${this._clean||k}
                .cleanButton=${$&&!k}
                @status-change=${()=>k&&setTimeout(()=>this.shadowRoot?.querySelector("m3d-phone-shell")?.requestUpdate(),0)}
                @clean-toggle=${()=>{this._clean=!this._clean,this._clean?clearTimeout(this.cleanTimer):this.armClean()}}
                .weather=${n?.weather!==!1}
                .weatherEntityId=${n?.weather_entity??null}
                .dimmed=${this._night}
                .autoOrbit=${this._orbit}
                .startView=${this.startView(n)}
                style=${f?`--m3d-bottom-inset: ${b?"calc(52px + var(--m3d-tt-h))":"var(--m3d-tt-h)"}`:b?"--m3d-bottom-inset: 52px":""}
                @room-tap=${x=>{if(this.allowed(x.detail.roomId)){if(this.canSwitch&&(e?.floors.length??0)>1&&x.detail.floorId&&this.currentFloor()!==x.detail.floorId){if(this.roomsLocked&&!this.roomFloors.includes(x.detail.floorId))return;this._floorId=x.detail.floorId,this._roomId=null;return}x.detail.roomId&&(this._roomId=x.detail.roomId===this._roomId?null:x.detail.roomId)}}}
                @floor-tap=${x=>{this.roomsLocked&&x.detail.floorId&&!this.roomFloors.includes(x.detail.floorId)||(this._floorId=x.detail.floorId,this._roomId=null)}}
                @back=${()=>this.back()}
              ></m3d-view3d>`:p`<p class="m3d-card-msg">
                ${this.data.error??(e?P(this.hass,"no_building"):P(this.hass,"loading"))}
              </p>`}
        ${this._m3dTT&&e&&this.hass?p`<m3d-timebar
                class="m3d-timebar"
                .live=${this.hass}
                .building=${e}
                @m3d-tt-hass=${x=>this._m3dTTHass=x.detail}
                @m3d-tt-close=${()=>{this._m3dTT=!1,this._m3dTTHass=null}}
              ></m3d-timebar>`:w}
        ${e&&n?.template&&!vr(e,n.template)?p`<div class="m3d-card-tpl-missing">${P(this.hass,"card_template_missing",{name:n.template})}</div>`:w}
        ${y?p`<m3d-room-bar
                class="m3d-card-room-bar"
                style="bottom:${b?54:8}px"
                .hass=${this.shownHass}
                .building=${this.shownBuilding(e)}
                .floorId=${a}
                .roomId=${this._roomId}
                ?favorites=${n?.room_bar_favorites===!0}
                @room-pick=${x=>{if(this.allowed(x.detail.roomId)){if(x.detail.floorId!==this.currentFloor()){if(!this.canSwitch)return;this._floorId=x.detail.floorId}this._roomId=x.detail.roomId===this._roomId?null:x.detail.roomId}}}
              ></m3d-room-bar>`:w}
        ${this._roomId&&e&&this._config?.room_panel!==!1&&!this._walking&&!(k&&this._phoneMode==="check")?p`<m3d-room-panel
                ?walk=${this._config?.walk!==!1}
                @walk-here=${()=>this.view3d()?.walkHere()}
                @camera-look=${x=>this.view3d()?.lookThrough(x.detail.entity)}
                class="m3d-card-panel"
                ?collapsible=${k}
                .hass=${this._m3dTT&&this._m3dTTHass||this.tt.hass(this.shownHass)}
                ?readOnly=${f||this._m3dTT||n?.view_only===!0}
                .room=${e.floors.flatMap(x=>re(x)).find(x=>x.id===this._roomId)??null}
                .floor=${e.floors.find(x=>re(x).some(S=>S.id===this._roomId))??null}
                .building=${e}
                .confirmEntities=${Mn(this.hass,e.floors,e.settings.roof?.windows)}
                .sheets=${this._roomId?this.view3d()?.roomSheets(this._roomId)??null:null}
                @sheet-open=${x=>this._roomId&&this.view3d()?.openRoomSheet(this._roomId,x.detail.id)}
                @close=${()=>this._roomId=null}
              ></m3d-room-panel>`:w}
        ${k&&e?p`<m3d-phone-shell
                .hass=${this.shownHass}
                .building=${e}
                .view=${()=>this.view3d()}
                .floorId=${this._floorId??null}
                .roomId=${this._roomId}
                .solo=${this._solo??n?.phone_solo===!0}
                .hide=${n?.phone_hide??[]}
                .start=${n?.phone_start}
                .places=${n?.phone_places}
                @phone-link=${x=>_o(x.detail)}
                .extras=${n?.dashboard?[{id:"dash",icon:"\u2302",label:n.dashboard_label||n.dashboard}]:[]}
                .watts=${x=>le(this.hass,x)}
                @phone-mode=${x=>this._phoneMode=x.detail}
                @phone-room=${x=>{this.allowed(x.detail.roomId)&&(this._floorId=e.floors.length>1||x.detail.roomId?x.detail.floorId:null,this._roomId=x.detail.roomId)}}
                @phone-solo=${x=>{this._solo=x.detail;try{localStorage.setItem("maison3d.phone_solo",this._solo?"1":"0")}catch{}}}
                @phone-more=${x=>x.detail==="dash"&&n?.dashboard&&_o(n.dashboard)}
              ></m3d-phone-shell>`:w}
        ${b&&e?p`<div class="m3d-card-controls">
                ${l?p`<button class="m3d-chip" @click=${()=>this.back()}>${v("back")}</button>`:w}
                ${n?.time_travel?p`<button
                        class="m3d-chip m3d-tt-chip"
                        aria-pressed=${f||this._m3dTT}
                        title=${v("tt_hint")}
                        @click=${()=>this.toggleTimeTravel()}
                      >
                        ⏪
                        ${v("tt_chip")}
                      </button>`:w}
                ${n?.camera_wall?p`<button class="m3d-chip" aria-pressed=${this._cameraWall} title=${v("camera_wall_hint")} @click=${()=>this._cameraWall=!this._cameraWall}>${v("cameras_short")}</button>`:w}
                ${d("walls")?p`<div class="m3d-seg">
                        <button
                          aria-pressed=${u==="auto"}
                          @click=${()=>this.setWalls("auto")}
                        >
                          ${v("walls_auto")}
                        </button>
                        <button
                          aria-pressed=${u==="cut"}
                          @click=${()=>this.setWalls("cut")}
                        >
                          ${v("walls_cut")}
                        </button>
                      </div>`:w}
                ${d("floors")&&e.floors.length>1&&!a?p`<div class="m3d-seg">
                        <button
                          aria-pressed=${m}
                          @click=${()=>this._explode=!0}
                        >
                          ${v("floors_apart")}
                        </button>
                        <button
                          aria-pressed=${!m}
                          @click=${()=>this._explode=!1}
                        >
                          ${v("floors_stacked")}
                        </button>
                      </div>`:w}
                ${c.length?p`<div
                        class="m3d-seg"
                        role="group"
                        aria-label=${v("heatmap")}
                      >
                        ${["none",...c].map(x=>p`<button
                              aria-pressed=${h===x}
                              @click=${()=>this._heat=x}
                            >
                              ${v(x==="none"?"heat_off":`heat_short_${x}`)}
                            </button>`)}
                      </div>`:w}
              </div>`:w}
        ${this.tt.session?p`<m3d-time-bar .session=${this.tt.session}></m3d-time-bar>`:w}
        ${""}
        ${n?.fullscreen_button&&(!this._clean||this._fullscreen)&&(!k||this._fullscreen)&&!(this._roomId&&n.room_panel!==!1)?p`<button
                class="m3d-card-full"
                title=${v(this._fullscreen?"fullscreen_exit":"fullscreen")}
                aria-label=${v(this._fullscreen?"fullscreen_exit":"fullscreen")}
                @click=${()=>this.toggleFullscreen()}
              >
                ${this._fullscreen?"\u2715":"\u26F6"}
              </button>`:w}
        ${n?.dashboard&&!this._clean&&!k&&!(this._roomId&&n.room_panel!==!1)?p`<button
                class="m3d-card-full m3d-card-dash ${n.fullscreen_button?"m3d-card-dash-2":""}"
                title=${n.dashboard_label||n.dashboard}
                aria-label=${n.dashboard_label||n.dashboard}
                @click=${()=>this.openDashboard(n.dashboard)}
              >
                ${n.dashboard_label?p`<span>${n.dashboard_label}</span>`:"\u2302"}
              </button>`:w}
      </div>
    </ha-card>`}static styles=[Ee,De,se`
      .m3d-card-controls {
        position: absolute;
        left: 60px;
        right: 10px;
        bottom: 10px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
        pointer-events: none;
      }
      .m3d-card-controls > * {
        pointer-events: auto;
      }
      /* time travel: its bar at the bottom, the switches and the room panel above it */
      .m3d-tt > * {
        --m3d-tt-h: 64px;
      }
      .m3d-tt .m3d-card-controls {
        bottom: calc(var(--m3d-tt-h) + 2px);
      }
      .m3d-tt .m3d-card-panel {
        bottom: calc(var(--m3d-tt-h) + 4px);
      }
      .m3d-tt-chip[aria-pressed="true"] {
        background: #ffb020;
        color: #1a1200;
      }
      /* the view's walk button steps aside for the card's own buttons at the top right */
      m3d-view3d {
        --m3d-walk-right: 104px;
      }
      .m3d-card-full {
        position: absolute;
        right: 10px;
        top: 10px;
        width: 38px;
        height: 38px;
        border: 0;
        border-radius: 12px;
        background: var(--m3d-chrome);
        color: var(--m3d-text);
        box-shadow: var(--m3d-shadow);
        font-size: 18px;
        cursor: pointer;
      }
      /* the dashboard button: after the rule above, so its own width wins and, beside the full screen button, it
         steps to the left instead of covering it (D1002) */
      .m3d-card-full.m3d-card-dash {
        width: auto;
        min-width: 38px;
        padding: 0 12px;
        font-size: 14px;
        font-weight: 600;
      }
      .m3d-card-full.m3d-card-dash-2 {
        right: 56px;
      }
      /* full screen made by the card itself (iPad, the app on iOS): over the whole page */
      ha-card.m3d-pseudo-full {
        position: fixed;
        inset: 0;
        z-index: 9999;
        height: 100vh !important;
        max-height: none !important;
        border-radius: 0;
      }
      @supports (height: 100dvh) {
        ha-card.m3d-pseudo-full {
          height: 100dvh !important;
        }
      }
      /* a block, so the dashboard's grid cell gives it its height (and the card can measure it, #926) */
      :host {
        display: block;
      }
      ha-card {
        overflow: hidden;
        background: var(--m3d-bg);
        height: 100%;
      }
      ha-card:fullscreen {
        display: flex;
        flex-direction: column;
        width: 100vw;
        height: 100vh;
        border-radius: 0;
        border: 0;
      }
      ha-card:fullscreen .m3d-card-body {
        flex: 1 1 auto;
        min-height: 0;
      }
      /* night (kiosk): the whole card dimmed */
      ha-card.m3d-night .m3d-card-body {
        filter: brightness(0.55);
      }
      .m3d-timebar {
        position: absolute;
        left: 8px;
        right: 8px;
        bottom: 56px;
        z-index: 12;
      }
      .m3d-card-body {
        position: relative;
        display: flex;
        height: 100%;
        container-type: size;
        container-name: fp3d;
      }
      m3d-view3d {
        flex: 1;
      }
      .m3d-card-tpl-missing {
        position: absolute;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        max-width: calc(100% - 40px);
        padding: 6px 12px;
        border-radius: 10px;
        background: var(--m3d-chrome-solid, rgba(10, 16, 30, 0.92));
        border: 1px solid rgba(255, 170, 60, 0.6);
        color: var(--m3d-text, #fff);
        font-size: 13px;
        z-index: 5;
      }
      .m3d-card-msg {
        margin: auto;
        color: var(--m3d-muted);
        padding: 16px;
        text-align: center;
      }
      /* beside the view's own buttons (search, eye) at the bottom left: nothing moves for the room bar */
      .m3d-card-room-bar {
        position: absolute;
        left: 148px;
        right: 10px;
      }
      .m3d-card-panel {
        position: absolute;
        top: 10px;
        right: 10px;
        bottom: 10px;
        width: min(340px, calc(100% - 20px));
        display: flex;
        flex-direction: column;
        pointer-events: none;
      }
      /* phones and portrait tablets: the room panel becomes a sheet at the bottom */
      @container fp3d ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .m3d-card-panel {
          top: auto;
          left: 8px;
          right: 8px;
          bottom: 8px;
          width: auto;
          height: 55%;
          justify-content: flex-end;
        }
        /* the time bar takes two rows here */
        .m3d-tt > * {
          --m3d-tt-h: 100px;
        }
      }
      /* the phone view: the view's own things and an open room's panel stand above its bar */
      .m3d-phone m3d-view3d {
        --m3d-bottom-inset: calc(72px + env(safe-area-inset-bottom, 0px));
      }
      /* above the bar, which is taller on a phone with a home indicator */
      .m3d-phone .m3d-card-panel {
        bottom: calc(70px + env(safe-area-inset-bottom, 0px));
        height: auto;
        max-height: calc(62% - 62px);
      }
    `]};if(!customElements.get("maison3d-card")){customElements.define("maison3d-card",sl);let o=window;o.customCards=o.customCards??[],o.customCards.push({type:"maison3d-card",name:P(void 0,"card_name"),description:P(void 0,"card_description"),preview:!1})}globalThis.__fp3dI18n=Lr;vl();pr();
