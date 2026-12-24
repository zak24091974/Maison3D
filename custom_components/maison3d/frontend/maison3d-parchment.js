var bt=globalThis,_t=bt.ShadowRoot&&(bt.ShadyCSS===void 0||bt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,$t=Symbol(),qt=new WeakMap,at=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==$t)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(_t&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=qt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&qt.set(e,t))}return t}toString(){return this.cssText}},Zt=n=>new at(typeof n=="string"?n:n+"",void 0,$t),Et=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((r,o,i)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+n[i+1],n[0]);return new at(e,n,$t)},Xt=(n,t)=>{if(_t)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),o=bt.litNonce;o!==void 0&&r.setAttribute("nonce",o),r.textContent=e.cssText,n.appendChild(r)}},Rt=_t?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return Zt(e)})(n):n;var{is:He,defineProperty:We,getOwnPropertyDescriptor:Ne,getOwnPropertyNames:Ve,getOwnPropertySymbols:Ie,getPrototypeOf:De}=Object,yt=globalThis,Jt=yt.trustedTypes,Ue=Jt?Jt.emptyScript:"",Be=yt.reactiveElementPolyfillSupport,ut=(n,t)=>n,At={toAttribute(n,t){switch(t){case Boolean:n=n?Ue:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},te=(n,t)=>!He(n,t),Qt={attribute:!0,type:String,converter:At,reflect:!1,useDefault:!1,hasChanged:te};Symbol.metadata??=Symbol("metadata"),yt.litPropertyMetadata??=new WeakMap;var U=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Qt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),o=this.getPropertyDescriptor(t,r,e);o!==void 0&&We(this.prototype,t,o)}}static getPropertyDescriptor(t,e,r){let{get:o,set:i}=Ne(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:o,set(s){let p=o?.call(this);i?.call(this,s),this.requestUpdate(t,p,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Qt}static _$Ei(){if(this.hasOwnProperty(ut("elementProperties")))return;let t=De(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ut("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ut("properties"))){let e=this.properties,r=[...Ve(e),...Ie(e)];for(let o of r)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,o]of e)this.elementProperties.set(r,o)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let o=this._$Eu(e,r);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let o of r)e.unshift(Rt(o))}else t!==void 0&&e.push(Rt(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Xt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,r);if(o!==void 0&&r.reflect===!0){let i=(r.converter?.toAttribute!==void 0?r.converter:At).toAttribute(e,r.type);this._$Em=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(t,e){let r=this.constructor,o=r._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let i=r.getPropertyOptions(o),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:At;this._$Em=o;let p=s.fromAttribute(e,i.type);this[o]=p??this._$Ej?.get(o)??p,this._$Em=null}}requestUpdate(t,e,r,o=!1,i){if(t!==void 0){let s=this.constructor;if(o===!1&&(i=this[t]),r??=s.getPropertyOptions(t),!((r.hasChanged??te)(i,e)||r.useDefault&&r.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:o,wrapped:i},s){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),i!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[o,i]of r){let{wrapped:s}=i,p=this[o];s!==!0||this._$AL.has(o)||p===void 0||this.C(o,void 0,i,p)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};U.elementStyles=[],U.shadowRootOptions={mode:"open"},U[ut("elementProperties")]=new Map,U[ut("finalized")]=new Map,Be?.({ReactiveElement:U}),(yt.reactiveElementVersions??=[]).push("2.1.2");var Lt=globalThis,ee=n=>n,xt=Lt.trustedTypes,ne=xt?xt.createPolicy("lit-html",{createHTML:n=>n}):void 0,ae="$lit$",j=`lit$${Math.random().toFixed(9).slice(2)}$`,ue="?"+j,Ge=`<${ue}>`,et=document,dt=()=>et.createComment(""),pt=n=>n===null||typeof n!="object"&&typeof n!="function",Ht=Array.isArray,je=n=>Ht(n)||typeof n?.[Symbol.iterator]=="function",Pt=`[ 	
\f\r]`,ct=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,re=/-->/g,oe=/>/g,Q=RegExp(`>|${Pt}(?:([^\\s"'>=/]+)(${Pt}*=${Pt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ie=/'/g,se=/"/g,ce=/^(?:script|style|textarea|title)$/i,Wt=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),z=Wt(1),A=Wt(2),qn=Wt(3),nt=Symbol.for("lit-noChange"),S=Symbol.for("lit-nothing"),le=new WeakMap,tt=et.createTreeWalker(et,129);function de(n,t){if(!Ht(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ne!==void 0?ne.createHTML(t):t}var Ke=(n,t)=>{let e=n.length-1,r=[],o,i=t===2?"<svg>":t===3?"<math>":"",s=ct;for(let p=0;p<e;p++){let l=n[p],d,h,m=-1,w=0;for(;w<l.length&&(s.lastIndex=w,h=s.exec(l),h!==null);)w=s.lastIndex,s===ct?h[1]==="!--"?s=re:h[1]!==void 0?s=oe:h[2]!==void 0?(ce.test(h[2])&&(o=RegExp("</"+h[2],"g")),s=Q):h[3]!==void 0&&(s=Q):s===Q?h[0]===">"?(s=o??ct,m=-1):h[1]===void 0?m=-2:(m=s.lastIndex-h[2].length,d=h[1],s=h[3]===void 0?Q:h[3]==='"'?se:ie):s===se||s===ie?s=Q:s===re||s===oe?s=ct:(s=Q,o=void 0);let b=s===Q&&n[p+1].startsWith("/>")?" ":"";i+=s===ct?l+Ge:m>=0?(r.push(d),l.slice(0,m)+ae+l.slice(m)+j+b):l+j+(m===-2?p:b)}return[de(n,i+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},ft=class n{constructor({strings:t,_$litType$:e},r){let o;this.parts=[];let i=0,s=0,p=t.length-1,l=this.parts,[d,h]=Ke(t,e);if(this.el=n.createElement(d,r),tt.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(o=tt.nextNode())!==null&&l.length<p;){if(o.nodeType===1){if(o.hasAttributes())for(let m of o.getAttributeNames())if(m.endsWith(ae)){let w=h[s++],b=o.getAttribute(m).split(j),v=/([.?@])?(.*)/.exec(w);l.push({type:1,index:i,name:v[2],strings:b,ctor:v[1]==="."?Ct:v[1]==="?"?zt:v[1]==="@"?Ft:lt}),o.removeAttribute(m)}else m.startsWith(j)&&(l.push({type:6,index:i}),o.removeAttribute(m));if(ce.test(o.tagName)){let m=o.textContent.split(j),w=m.length-1;if(w>0){o.textContent=xt?xt.emptyScript:"";for(let b=0;b<w;b++)o.append(m[b],dt()),tt.nextNode(),l.push({type:2,index:++i});o.append(m[w],dt())}}}else if(o.nodeType===8)if(o.data===ue)l.push({type:2,index:i});else{let m=-1;for(;(m=o.data.indexOf(j,m+1))!==-1;)l.push({type:7,index:i}),m+=j.length-1}i++}}static createElement(t,e){let r=et.createElement("template");return r.innerHTML=t,r}};function st(n,t,e=n,r){if(t===nt)return t;let o=r!==void 0?e._$Co?.[r]:e._$Cl,i=pt(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(n),o._$AT(n,e,r)),r!==void 0?(e._$Co??=[])[r]=o:e._$Cl=o),o!==void 0&&(t=st(n,o._$AS(n,t.values),o,r)),t}var Ot=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,o=(t?.creationScope??et).importNode(e,!0);tt.currentNode=o;let i=tt.nextNode(),s=0,p=0,l=r[0];for(;l!==void 0;){if(s===l.index){let d;l.type===2?d=new mt(i,i.nextSibling,this,t):l.type===1?d=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(d=new Tt(i,this,t)),this._$AV.push(d),l=r[++p]}s!==l?.index&&(i=tt.nextNode(),s++)}return tt.currentNode=et,o}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},mt=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,o){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=st(this,t,e),pt(t)?t===S||t==null||t===""?(this._$AH!==S&&this._$AR(),this._$AH=S):t!==this._$AH&&t!==nt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):je(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==S&&pt(this._$AH)?this._$AA.nextSibling.data=t:this.T(et.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,o=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=ft.createElement(de(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new Ot(o,this),s=i.u(this.options);i.p(e),this.T(s),this._$AH=i}}_$AC(t){let e=le.get(t.strings);return e===void 0&&le.set(t.strings,e=new ft(t)),e}k(t){Ht(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,o=0;for(let i of t)o===e.length?e.push(r=new n(this.O(dt()),this.O(dt()),this,this.options)):r=e[o],r._$AI(i),o++;o<e.length&&(this._$AR(r&&r._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=ee(t).nextSibling;ee(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},lt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,o,i){this.type=1,this._$AH=S,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=i,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=S}_$AI(t,e=this,r,o){let i=this.strings,s=!1;if(i===void 0)t=st(this,t,e,0),s=!pt(t)||t!==this._$AH&&t!==nt,s&&(this._$AH=t);else{let p=t,l,d;for(t=i[0],l=0;l<i.length-1;l++)d=st(this,p[r+l],e,l),d===nt&&(d=this._$AH[l]),s||=!pt(d)||d!==this._$AH[l],d===S?t=S:t!==S&&(t+=(d??"")+i[l+1]),this._$AH[l]=d}s&&!o&&this.j(t)}j(t){t===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ct=class extends lt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===S?void 0:t}},zt=class extends lt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==S)}},Ft=class extends lt{constructor(t,e,r,o,i){super(t,e,r,o,i),this.type=5}_$AI(t,e=this){if((t=st(this,t,e,0)??S)===nt)return;let r=this._$AH,o=t===S&&r!==S||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,i=t!==S&&(r===S||o);o&&this.element.removeEventListener(this.name,this,r),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Tt=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){st(this,t)}};var Ye=Lt.litHtmlPolyfillSupport;Ye?.(ft,mt),(Lt.litHtmlVersions??=[]).push("3.3.3");var pe=(n,t,e)=>{let r=e?.renderBefore??t,o=r._$litPart$;if(o===void 0){let i=e?.renderBefore??null;r._$litPart$=o=new mt(t.insertBefore(dt(),i),i,void 0,e??{})}return o._$AI(n),o};var Nt=globalThis,K=class extends U{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=pe(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return nt}};K._$litElement$=!0,K.finalized=!0,Nt.litElementHydrateSupport?.({LitElement:K});var qe=Nt.litElementPolyfillSupport;qe?.({LitElement:K});(Nt.litElementVersions??=[]).push("4.2.2");var fe=new Map;var Ze=new Map;function Xe(n){return n.startsWith("pack:")}var Je={"mastershort.living_basics":"mastershort.living","mastershort.kitchen_basics":"mastershort.kitchen","mastershort.bedroom_basics":"mastershort.bedroom","mastershort.bath_basics":"mastershort.bath"};function me(n){if(!Xe(n))return;let t=fe.get(n)??Ze.get(n);if(t)return t;let[,e,...r]=n.split(":"),o=Je[e];return o?fe.get(`pack:${o}:${r.join(":")}`):void 0}var tn={type:"none",pitch:35,overhang:.4},yr={wall_exterior:.24,wall_interior:.12,grid:.05,north:0,roof:{...tn}};var he=new Set(["lamp_ceiling","lamp_fan","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"]);function Vt(n){return he.has(n)||!!me(n)?.light}var Qe=new Set([...he,"model3d","radiator","ac_unit","awning","robot_vacuum","inverter","home_battery","wallbox","meter","pool_pump","pool_heat_pump","pool_dosing","tv_board","tv_wall","neon_sign","hob","wood_stove","oven_column","desk","fridge","fridge_smart","stove","kitchen_tall","dishwasher","washer","dryer","kitchen","island","sink"]);function It(n){let t=0;for(let e=0;e<n.length;e++){let[r,o]=n[e],[i,s]=n[(e+1)%n.length];t+=r*s-i*o}return t/2}function B(n,t){let e=!1;for(let r=0,o=t.length-1;r<t.length;o=r++){let[i,s]=t[r],[p,l]=t[o];s>n[1]!=l>n[1]&&n[0]<(p-i)*(n[1]-s)/(l-s)+i&&(e=!e)}return e}var en={light:"light",switch:"switch",input_boolean:"switch",fan:"fan",cover:"cover",climate:"climate",media_player:"media",lock:"lock",sensor:"sensor",binary_sensor:"binary",camera:"camera",scene:"scene",script:"script"},nn=new Set(["temperature","humidity","power","carbon_dioxide","energy","gas","water","volume","volume_storage","volume_flow_rate","illuminance","pressure","atmospheric_pressure","pm1","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","carbon_monoxide","nitrogen_dioxide","moisture","sound_pressure","ph","conductivity"]),rn=new Set(["m\xB3","m3","L","l","kWh","Wh","MWh","lx","mV","mg/L","mg/l","ppm","\xB5S/cm","\u03BCS/cm","mS/cm"]),on=new Set(["door","window","opening","garage_door","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"]),wt=["light","cover","climate","media","switch","fan","lock","binary","sensor","camera","scene","script"];function xe(n){return n.slice(0,n.indexOf("."))}function F(n){return en[xe(n)]??null}function ge(n){return n!==null&&n!=="scene"&&n!=="script"}function sn(n,t){let e=new Set,r=t;for(;r&&!e.has(r);){e.add(r);let o=n.devices?.[r];if(!o)return null;if(o.area_id)return o.area_id;r=o.parent_device_id}return null}function ln(n,t){let e=n.entities?.[t];return e?e.area_id?e.area_id:sn(n,e.device_id):null}function Bt(n,t){let e=n.entities?.[t];return!!e&&(!!e.hidden||!!e.hidden_by||!!e.disabled_by)}function be(n,t){let e=F(t);if(!e)return!1;let r=n.entities?.[t];if(Bt(n,t)||r?.entity_category)return!1;let o=n.states[t];if(!o)return!1;let i=o.attributes.device_class,s=String(o.attributes.unit_of_measurement??"");return e==="sensor"?i?nn.has(i)||i==="voltage"&&s==="mV":rn.has(s):e==="binary"?i?on.has(i):!!r?.area_id:!0}var an=new Set(["battery","signal_strength","timestamp","date","duration","data_rate","data_size","frequency","enum"]);function _e(n,t){if(F(t)!=="sensor")return!1;let e=n.entities?.[t];if(Bt(n,t)||e?.entity_category)return!1;let r=n.states[t];return!r||!r.attributes.unit_of_measurement||an.has(String(r.attributes.device_class??""))?!1:Number.isFinite(Number(r.state))||q(r)}var Dt=null;function Ut(n){let t=Dt;if(t&&t.entities===n.entities&&t.devices===n.devices&&(t.states===n.states||(t.states=n.states,Object.keys(n.states).length===t.stateCount)))return t;let e=new Map,r=new Map,o=[],i=new Map,s=new Map;for(let l of Object.keys(n.entities??{})){let d=n.entities[l],h=d.device_id;h&&d.area_id&&(s.get(h)??s.set(h,new Set).get(h)).add(d.area_id),h&&Pn(n,l)&&(r.get(h)??r.set(h,[]).get(h)).push(l),h&&!Bt(n,l)&&!d.entity_category&&(i.get(h)??i.set(h,new Set).get(h)).add(xe(l));let m=be(n,l),w=ln(n,l);if(!w){(m||_e(n,l))&&ge(F(l))&&o.push(l);continue}m&&(e.get(w)??e.set(w,[]).get(w)).push(l)}if(n.entities)for(let l of Object.keys(n.states))n.entities[l]||(be(n,l)||_e(n,l))&&ge(F(l))&&o.push(l);o.sort((l,d)=>wt.indexOf(F(l))-wt.indexOf(F(d))||Y(n,l).localeCompare(Y(n,d)));for(let[l,d]of e){let h=n.areas?.[l]?.name;d.sort((m,w)=>{let b=wt.indexOf(F(m)),v=wt.indexOf(F(w));return b-v||Y(n,m,h).localeCompare(Y(n,w,h))})}let p=new Set([...s].filter(([,l])=>l.size>1).map(([l])=>l));return Dt={entities:n.entities,devices:n.devices,states:n.states,stateCount:Object.keys(n.states).length,areas:e,power:r,unassigned:o,domains:i,hubs:p},Dt}function we(n,t){return!t||!n.entities?[]:Ut(n).areas.get(t)??[]}var un={temperature:"temperature",humidity:"humidity",co2:"carbon_dioxide",pm25:"pm25"},cn=new Set(["climate","water_heater","switch","button","camera","media_player","vacuum","light","fan","lawn_mower"]),dn=/((^|[^a-z])soll|set[ _-]?point|target|ziel[ _-]?temp|vorlauf|r(ü|ue)cklauf|flow|return|d(ü|ue)se|nozzle|hotend|extruder|druckbett|heatbed|(^|[^a-z])bed($|[^a-z])|chamber|cpu|gpu|chip|soc|akku|batter|wasser|water|kessel|boiler|au(ß|ss)en|outdoor|outside|abgas|exhaust|sole|brine|verdampfer|kondensat|verdichter|compressor|motor|k(ü|ue)hl|freezer|fridge|gefrier)/i;function pn(n,t){let e=n.entities?.[t]?.device_id,r=e&&!Ut(n).hubs.has(e)?Ut(n).domains.get(e):void 0;return r&&[...r].some(o=>cn.has(o))?!1:!dn.test(`${t} ${n.states[t]?.attributes.friendly_name??""}`)}function fn(n,t,e,r){let o=e.climate?.[r];if(o==="none")return[];if(o)return n.states[o]?[o]:[];let i=un[r],s=(b,v)=>B([b,v],e.points),p=t?.placements.filter(b=>b.entity_id.startsWith("sensor."))??[],l=p.filter(b=>s(b.x,b.z)).map(b=>b.entity_id),d=new Set(p.filter(b=>!s(b.x,b.z)).map(b=>b.entity_id)),h=[...new Set([...we(n,e.area_id).filter(b=>!d.has(b)),...l])],m=h.filter(b=>b.startsWith("sensor.")&&n.states[b]?.attributes.device_class===i&&(e.outdoor||pn(n,b)));if(m.length)return m;let w=ve[r];return w?h.filter(b=>b.startsWith("climate.")&&typeof n.states[b]?.attributes[w]=="number"):[]}var ve={temperature:"current_temperature",humidity:"current_humidity"};function mn(n,t,e){let r=n.states[t];if(t.startsWith("climate.")){let i=ve[e],s=i?Number(r?.attributes[i]):Number.NaN;return e==="temperature"?ye(s,hn(n)):s}let o=Number(r?.state);return e==="temperature"?ye(o,r?.attributes.unit_of_measurement):o}function hn(n){return n.config?.unit_system?.temperature==="\xB0F"?"\xB0F":"\xB0C"}function ye(n,t){return t==="\xB0F"?(n-32)*5/9:t==="K"?n-273.15:n}function ke(n,t,e,r){let o=fn(n,t,e,r).map(i=>mn(n,i,r)).filter(i=>Number.isFinite(i));return o.length?o.reduce((i,s)=>i+s,0)/o.length:null}function Y(n,t,e,r=!1){let o=n.states[t],i=n.entities?.[t],s=o?.attributes.friendly_name??i?.name??t;if(r&&i?.name&&i.device_id){let p=n.devices?.[i.device_id],l=(p?.name_by_user||p?.name||"").trim();l&&s.toLowerCase()===`${l} ${i.name}`.toLowerCase()&&(s=i.name)}if(e&&s.length>e.length+1&&s.toLowerCase().startsWith(e.toLowerCase()+" ")){let p=s.slice(e.length+1);return p.charAt(0).toUpperCase()+p.slice(1)}return s}function q(n){return!n||n.state==="unavailable"||n.state==="unknown"}function Se(n,t){if(!n||n.state!=="on")return null;let e=t&&!["unavailable","unknown"].includes(t.state)?t.attributes:n.attributes,r=typeof e.brightness=="number"?.2+.8*Math.sqrt(Math.min(1,Math.max(0,e.brightness/255))):1,o=e.rgb_color,i;return o&&e.color_mode!=="color_temp"&&e.color_mode!=="brightness"&&e.color_mode!=="onoff"?i=[o[0]/255,o[1]/255,o[2]/255]:typeof e.color_temp_kelvin=="number"?i=gn(e.color_temp_kelvin):i=[1,.71,.28],{color:i,level:r}}function gn(n){let t=Math.min(1,Math.max(0,(n-2200)/4300)),e=[1,.66,.26],r=[.78,.9,1];return[e[0]+(r[0]-e[0])*t,e[1]+(r[1]-e[1])*t,e[2]+(r[2]-e[2])*t]}var bn=new Set([void 0,"shutter","blind","awning","shade","curtain","window"]),_n=new Set(["garage","gate"]),yn=new Set(["window","opening"]),xn=/valve|ventil|actuator|aktor|stellantrieb|klep/i,wn=/window|fenster|raam|fen[eê]tre|finestra|ventana/i,vn=(n,t)=>{let e=n.states[t],r=e?.attributes.device_class;if(!r||!yn.has(r))return!1;if(r==="window")return!0;let o=`${t} ${String(e?.attributes.friendly_name??"")}`;return!xn.test(o)||wn.test(o)};function ht(n,t,e=!1){let r=new Map;return t.length&&n.forEach((o,i)=>{let s=e&&t.length===1?t[0]:t[i];s&&r.set(o.id,s)}),r}function Me(n,t){let e=new Map,r=(i,s)=>i==="none"?null:i??s??null,o=(i,s,p)=>{let l=r(i.cover,s);return{cover:l,contact:i.sensor==="handle"&&i.contact==null?null:r(i.contact,p),tilt:i.tilt==="none"?null:i.tilt,contact2:i.leaves===2&&i.contact2&&i.contact2!=="none"?i.contact2:null,lock:(i.type==="door"||i.type==="window"&&i.sill<=.01)&&i.lock&&i.lock!=="none"?i.lock:null,tilt2:i.leaves===2&&i.tilt2&&i.tilt2!=="none"?i.tilt2:null,position:l&&F(l)==="cover"&&i.position&&i.position!=="none"?i.position:null,positionInverted:!!i.position_inverted,...i.slat_invert?{slatInvert:!0}:{},tiltAngle:i.tilt_angle&&i.tilt_angle!=="none"?i.tilt_angle:null,...i.open_as==="tilt"?{tiltWhenOpen:!0}:{},tiltMax:i.tilt_max??null,tiltOffset:i.tilt_offset??null,tiltInvert:!!i.tilt_invert,shut:!!i.shut,...i.contact_invert?{contactInvert:!0}:{},...i.m3d_curtain?.entity&&i.m3d_curtain.entity!=="none"?{curtain:i.m3d_curtain.entity}:{}}};for(let i of t){for(let s of i.rooms){let p=i.openings.filter(_=>_.room_id===s.id).sort((_,W)=>_.edge-W.edge||_.offset-W.offset);if(!p.length)continue;let l=we(n,s.area_id),d=_=>n.states[_]?.attributes.device_class,h=l.filter(_=>F(_)==="cover"&&bn.has(d(_))),m=p.filter(_=>_.type==="window"),w=p.filter(_=>_.type==="door"),b=p.filter(_=>_.type==="garage"),v=ht(m,h,!0),P=ht(m,l.filter(_=>F(_)==="binary"&&vn(n,_))),H=ht(w,l.filter(_=>F(_)==="binary"&&d(_)==="door")),V=ht(b,l.filter(_=>F(_)==="cover"&&_n.has(d(_)??""))),O=ht(b,l.filter(_=>F(_)==="binary"&&d(_)==="garage_door"));for(let _ of p){let W=_.type==="window"?v:_.type==="garage"?V:null,D=_.type==="window"?P:_.type==="garage"?O:H;e.set(_.id,o(_,W?.get(_.id),D.get(_.id)))}}for(let s of i.openings)e.has(s.id)||e.set(s.id,o(s))}return e}var kn=[[/^(tilted|tilt|gekippt|kipp)/i,"tilted"],[/^(open|opened|offen|geöffnet|on)$/i,"open"],[/^(closed|close|geschlossen|zu|off)$/i,"closed"]];function Sn(n){if(!n||q(n))return null;let t=n.attributes.window_state;for(let e of[typeof t=="string"?t:null,n.state]){if(!e)continue;let r=kn.find(([o])=>o.test(e.trim()));if(r)return r[1]}return null}var Mn=new Set(["unlocked","unlocking","open","opening"]);function $n(n){return!!n&&/^(switch|button|input_button)\./.test(n)}var En=.5;function $e(n,t,e="window"){let r=t.curtain?n.states[t.curtain]:void 0,o=r?.attributes.current_position,i=r?{curtain:typeof o=="number"?1-Math.min(100,Math.max(0,o))/100:["closed","on"].includes(r.state)?1:r.state==="opening"||r.state==="closing"?.5:0}:{};t.cover&&$n(t.cover)&&(t={...t,cover:null,position:null});let s=t.lock?n.states[t.lock]:void 0,p=s&&Mn.has(s.state)?{unlocked:!0}:{},l=a=>!!a&&n.states[a]?.state==="on",d=a=>!!a&&!!n.states[a]&&!q(n.states[a]),h=a=>a?Sn(n.states[a]):null,m=a=>{let y=h(a);return t.contactInvert&&a&&a!==t.tilt&&a!==t.tilt2&&y!=="tilted"&&y?y==="open"?"closed":"open":y},w=l(t.tilt2)||m(t.tilt2)==="tilted"||m(t.contact2)==="tilted",b=m(t.contact2)==="open"&&!w?1:0,v=l(t.tilt)||m(t.tilt)==="tilted"||m(t.contact)==="tilted",P=v?1:0,H=t.tiltAngle?Number(n.states[t.tiltAngle]?.state):NaN;if(Number.isFinite(H)){let a=(H-(t.tiltOffset??0))*(t.tiltInvert?-1:1);P=Math.min(1,Math.max(0,a/(t.tiltMax||15))),P<.08&&(P=0),v=P>0}t.tiltWhenOpen&&!v&&!t.tilt&&!t.tiltAngle&&m(t.contact)==="open"&&(v=!0,P=1);let V=m(t.contact)==="open"&&!v?1:0,O=null,_=t.cover?n.states[t.cover]:void 0,W=An(n,t.position);if(W!==null)O=t.positionInverted?W:1-W;else if(_&&!q(_)){let a=_.attributes.current_position;typeof a=="number"?O=1-Math.min(100,Math.max(0,a))/100:O=_.state==="closed"?1:_.state==="opening"||_.state==="closing"?.5:0}else t.cover&&(O=0);let D=_&&!q(_)?Rn(_,!!t.slatInvert):null,X=D===null?{}:{slats:D/100};if(e==="door"){let a=m(t.contact);if(O!==null&&_&&On.has(String(_.attributes.device_class??""))){let y=a===null?1-O:a==="closed"?0:1;return{...i,open:y,open2:m(t.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:null,sensed:!0,...p}}return{...i,open:a===null?t.shut?0:En:a==="closed"?0:1,open2:m(t.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:O,...X,sensed:a!==null||O!==null,...p}}if(e==="garage"){let a=m(t.contact),y=O!==null||a!==null;return O===null&&(O=a===null||a==="closed"?1:0),{...i,open:0,open2:0,tilt:0,tilt2:0,cover:O,sensed:y}}return{...i,open:V,open2:b,tilt:P,tilt2:w?1:0,cover:O,...X,sensed:d(t.contact)||d(t.tilt)||Number.isFinite(H),...p}}function Ee(n,t){return t==="garage"?(n.cover??1)<.98:n.open>.02||n.open2>.02}function Rn(n,t=!1){let e=n?.attributes.current_tilt_position;if(typeof e!="number"||!Number.isFinite(e))return null;let r=Math.min(100,Math.max(0,e));return t?100-r:r}function An(n,t){let e=t?n.states[t]:void 0;if(!e||q(e))return null;let r=Number(e.state);if(!Number.isFinite(r))return null;let o=e.attributes.unit_of_measurement==="%"||r>1;return Math.min(1,Math.max(0,o?r/100:r))}function Pn(n,t){return t.startsWith("sensor.")&&n.states[t]?.attributes.device_class==="power"}var On=new Set(["garage","gate","door"]);var N=(n,t)=>[n[0]-t[0],n[1]-t[1]],rt=(n,t)=>[n[0]+t[0],n[1]+t[1]],Z=(n,t)=>[n[0]*t,n[1]*t],jt=(n,t)=>n[0]*t[0]+n[1]*t[1],ot=(n,t)=>n[0]*t[1]-n[1]*t[0],gt=n=>Math.hypot(n[0],n[1]),it=n=>{let t=gt(n)||1;return[n[0]/t,n[1]/t]},Re=n=>[-n[1],n[0]],Ae=n=>[n[1],-n[0]];function Pe(n,t,e=[]){let r=t.eps??.005,o=[],i=e.filter(u=>Math.hypot(u.b[0]-u.a[0],u.b[1]-u.a[1])>.05),s=[],p=u=>{for(let c=0;c<s.length;c++)if(Math.abs(s[c][0]-u[0])<=r&&Math.abs(s[c][1]-u[1])<=r)return c;return s.push([u[0],u[1]]),s.length-1},l=[];for(let u of n){let c=u.points;if(u.m3d_zone||c.length<3||Math.abs(It(c))<1e-6)continue;let f=It(c)>0,g=c.map(p);for(let x=0;x<c.length;x++){let $=g[x],k=g[(x+1)%c.length];$!==k&&l.push(f?{u:$,v:k,room:u.id,edge:x,forward:!0}:{u:k,v:$,room:u.id,edge:x,forward:!1})}}let d=i.map(u=>[p(u.a),p(u.b)]),h=new Set;for(let u of n){let c=u.points;c.length<3||(u.wall_splits??[]).forEach((f,g)=>{if(!f||g>=c.length)return;let x=c[g],$=N(c[(g+1)%c.length],x),k=gt($);for(let T of f)T>r&&T<k-r&&h.add(p(rt(x,Z($,T/k))))})}let m=[];for(let u of l){let c=s[u.u],f=s[u.v],g=N(f,c),x=gt(g),$=Z(g,1/x),k=[];for(let E=0;E<s.length;E++){if(E===u.u||E===u.v)continue;let M=N(s[E],c),L=jt(M,$);L<=r||L>=x-r||Math.abs(ot($,M))<=r&&k.push({t:L,id:E})}k.sort((E,M)=>E.t-M.t);let T=[{t:0,id:u.u},...k,{t:x,id:u.v}];for(let E=0;E+1<T.length;E++){let M=T[E],L=T[E+1],kt=u.forward?M.t:x-L.t,St=u.forward?L.t:x-M.t;m.push({u:M.id,v:L.id,room:u.room,edge:u.edge,t0:kt,t1:St})}}let w=new Map;for(let u of m){let c=u.u<u.v?`${u.u}-${u.v}`:`${u.v}-${u.u}`,f=w.get(c);f||w.set(c,f=[]),f.push(u)}let b=u=>({room_id:u.room,edge:u.edge,t0:u.t0,t1:u.t1}),v=new Map;for(let u of m){let c=`${u.room}:${u.edge}`;v.set(c,[...v.get(c)??[],u.t0].sort((f,g)=>f-g))}let P=u=>{let c=n.find(g=>g.id===u.room)?.wall_heights?.[u.edge];if(!Array.isArray(c))return c;let f=v.get(`${u.room}:${u.edge}`)??[];return c[f.indexOf(u.t0)]??null},H=u=>{let c=u.map(P).filter(g=>typeof g=="number"&&g>0);if(c.length)return Math.min(...c);let f=u.map(g=>n.find(x=>x.id===g.room)?.ceiling_height);return f.every(g=>typeof g=="number"&&g>0)?Math.max(...f):void 0},V=u=>{let c=u.map(f=>n.find(g=>g.id===f.room)?.wall_thickness?.[f.edge]).filter(f=>typeof f=="number"&&f>0);return c.length?Math.max(...c):void 0},O=u=>{for(let c of u){let f=n.find(k=>k.id===c.room),g=f?.wall_slopes?.[c.edge];if(!f||!g)continue;let x=f.points[c.edge],$=f.points[(c.edge+1)%f.points.length];return{p:[x[0],x[1]],q:[$[0],$[1]],h0:Math.max(.05,g[0]),h1:Math.max(.05,g[1])}}},_=u=>u.some(c=>P(c)===0),W=u=>{let c=O(u);return c?{height:Math.max(c.h0,c.h1),slope:c}:{height:H(u)}},D=[],X=[],a=[];for(let u of w.values()){let c=u[0],f=u.find(g=>g!==c&&g.u===c.v&&g.v===c.u&&g.room!==c.room);for(let g of u)g!==c&&g!==f&&g.room!==c.room&&o.push(`overlap:${c.room}:${g.room}`);if(_(f?[c,f]:[c])){f&&D.push([c.room,f.room]),X.push(f?[b(c),b(f)]:[b(c)]);continue}if(f){let g=V([c,f])??t.interior;a.push({a:c.u,b:c.v,left:g/2,right:g/2,exterior:!1,roomLeft:c.room,roomRight:f.room,sources:[b(c),b(f)],...W([c,f])})}else a.push({a:c.u,b:c.v,left:0,right:V([c])??t.exterior,exterior:!0,roomLeft:c.room,roomRight:null,sources:[b(c)],...W([c])})}let y=u=>it(N(s[u.b],s[u.a]));for(let u of a){if(u.exterior||u.free)continue;let c=new Set;for(let g of[u.a,u.b])for(let x of a)!x.exterior||x.free||x.a!==g&&x.b!==g||Math.abs(ot(y(u),y(x)))>1e-6||(x.roomLeft===u.roomLeft?c.add("left"):x.roomLeft===u.roomRight&&c.add("right"));if(c.size!==1)continue;let f=u.left+u.right;c.has("left")?(u.left=0,u.right=f):(u.left=f,u.right=0)}let R=new Map;for(let u of a)!u.exterior&&!u.free&&u.left+u.right>0&&(u.left===0||u.right===0)&&R.set(u,u.left===0?-1:1);for(let u=!0;u;){u=!1;for(let c of a){if(c.exterior||c.free||R.has(c)||c.left!==c.right||c.left<=0)continue;let f=new Set;for(let $ of[c.a,c.b]){let k=a.filter(M=>M!==c&&!M.free&&(M.a===$||M.b===$)&&Math.abs(ot(y(c),y(M)))<=1e-6);if(k.length!==1||k[0].exterior)continue;let T=R.get(k[0]);if(!T)continue;let E=y(c)[0]*y(k[0])[0]+y(c)[1]*y(k[0])[1];f.add(E>0?T:-T)}if(f.size!==1)continue;let g=c.left+c.right,x=[...f][0];c.left=x===1?g:0,c.right=x===1?0:g,R.set(c,x),u=!0}}i.forEach((u,c)=>{let[f,g]=d[c];if(f===g)return;let x=[(u.a[0]+u.b[0])/2,(u.a[1]+u.b[1])/2],$=n.find(L=>L.points.length>=3&&B(x,L.points))?.id??null,k=(u.thickness??t.interior)/2,T=typeof u.height=="number"&&u.height>0?u.height:void 0,E=u.slope,M=E?{p:[u.a[0],u.a[1]],q:[u.b[0],u.b[1]],h0:Math.max(.05,E[0]),h1:Math.max(.05,E[1])}:void 0;a.push({free:u.id,a:f,b:g,left:k,right:k,exterior:!1,roomLeft:$,roomRight:$,sources:[],...M?{height:Math.max(M.h0,M.h1),slope:M}:{height:T}})}),a=zn(a,s,h);let C=Tn(a,s);return{walls:a.map((u,c)=>{let f=s[u.a],g=s[u.b],x=C.get(`${c}:a`),$=C.get(`${c}:b`),k=Ln([x.right,$.left,g,$.right,x.left,f],1e-6);return{id:Cn(f,g),a:[f[0],f[1]],b:[g[0],g[1]],left:u.left,right:u.right,exterior:u.exterior,roomLeft:u.roomLeft,roomRight:u.roomRight,sources:u.sources,footprint:k,...u.free?{free:u.free}:{},...u.height!==void 0?{height:u.height}:{},...u.slope?{slope:u.slope}:{}}}),warnings:[...new Set(o)],open:D,noWalls:X}}function Cn(n,t){let e=i=>Math.round(i*100),[r,o]=n[0]<t[0]||n[0]===t[0]&&n[1]<=t[1]?[n,t]:[t,n];return`w_${e(r[0])}_${e(r[1])}_${e(o[0])}_${e(o[1])}`}function Gt(n){return{...n,a:n.b,b:n.a,left:n.right,right:n.left,roomLeft:n.roomRight,roomRight:n.roomLeft}}function zn(n,t,e=new Set){let r=n.slice(),o=!0;for(;o;){o=!1;let i=new Map;r.forEach((s,p)=>{for(let l of[s.a,s.b]){let d=i.get(l);d||i.set(l,d=[]),d.push(p)}});for(let[s,p]of i){if(p.length!==2||e.has(s))continue;let l=r[p[0]],d=r[p[1]],h=l.b!==s&&d.a!==s;if(l.b!==s&&(l=Gt(l)),d.a!==s&&(d=Gt(d)),l.a===d.b)continue;let m=it(N(t[l.b],t[l.a])),w=it(N(t[d.b],t[d.a]));if(Math.abs(ot(m,w))>1e-6||jt(m,w)<=0||l.free||d.free||l.height!==d.height||l.slope||d.slope||l.exterior!==d.exterior||l.roomLeft!==d.roomLeft||l.roomRight!==d.roomRight||Math.abs(l.left-d.left)>1e-9||Math.abs(l.right-d.right)>1e-9)continue;let b={...l,b:d.b,sources:Fn(l.sources,d.sources)},v=h?Gt(b):b,P=r.filter((H,V)=>V!==p[0]&&V!==p[1]);P.push(v),r.length=0,r.push(...P),o=!0;break}}return r}function Fn(n,t){let e=n.map(r=>({...r}));for(let r of t){let o=e.find(i=>i.room_id===r.room_id&&i.edge===r.edge&&(Math.abs(i.t1-r.t0)<1e-6||Math.abs(r.t1-i.t0)<1e-6));o?(o.t0=Math.min(o.t0,r.t0),o.t1=Math.max(o.t1,r.t1)):e.push({...r})}return e}function Tn(n,t){let e=new Map;n.forEach((o,i)=>{let s=it(N(t[o.b],t[o.a])),p=[[o.a,{key:`${i}:a`,d:s,left:o.left,right:o.right,angle:Math.atan2(s[1],s[0])}],[o.b,{key:`${i}:b`,d:Z(s,-1),left:o.right,right:o.left,angle:Math.atan2(-s[1],-s[0])}]];for(let[l,d]of p){let h=e.get(l);h||e.set(l,h=[]),h.push(d)}});let r=new Map;for(let[o,i]of e){let s=t[o];i.sort((d,h)=>d.angle-h.angle);let p=d=>({left:rt(s,Z(Re(d.d),d.left)),right:rt(s,Z(Ae(d.d),d.right))});for(let d of i)r.set(d.key,p(d));if(i.length<2)continue;let l=4*Math.max(...i.map(d=>Math.max(d.left,d.right)))+1e-9;for(let d=0;d<i.length;d++){let h=i[d],m=i[(d+1)%i.length],w=rt(s,Z(Re(h.d),h.left)),b=rt(s,Z(Ae(m.d),m.right)),v=ot(h.d,m.d);if(Math.abs(v)<1e-4)continue;let P=ot(N(b,w),m.d)/v,H=rt(w,Z(h.d,P));gt(N(H,s))>l||(r.get(h.key).left=H,r.get(m.key).right=H)}}return r}function Ln(n,t){let e=n.filter((o,i)=>gt(N(o,n[(i+1)%n.length]))>t),r=!0;for(;r&&e.length>3;){r=!1;for(let o=0;o<e.length;o++){let i=e[(o+e.length-1)%e.length],s=e[o],p=e[(o+1)%e.length],l=N(s,i),d=N(p,s);if(Math.abs(ot(it(l),it(d)))<1e-7&&jt(l,d)>0){e=e.filter((h,m)=>m!==o),r=!0;break}}}return e}function Oe(n,t,e){if(n.wall){let o=e.find(p=>p.id===n.wall);if(!o||Math.hypot(o.b[0]-o.a[0],o.b[1]-o.a[1])<.05)return null;let i=it(N(o.b,o.a));return{room:{id:n.room_id,name:"",area_id:null,points:[o.a,o.b,rt(o.a,[-i[1],i[0]])]},edge:0}}let r=t.find(o=>o.id===n.room_id);return r&&n.edge<r.points.length?{room:r,edge:n.edge}:null}var Ce=()=>globalThis.__fp3dI18n||(()=>{throw new Error("NeonPlan 3D: the editor needs the main bundle loaded first")})(),Lr=Ce().EXTRA_LANGUAGES;var ze=(...n)=>Ce().translate(...n);var Hn=520,Fe=.36,Te=5200,Wn=500,Nn="M0,-0.11 C0.035,-0.11 0.045,-0.06 0.042,-0.02 C0.04,0.02 0.03,0.04 0.03,0.06 C0.03,0.1 0.012,0.12 0,0.12 C-0.012,0.12 -0.03,0.1 -0.03,0.06 C-0.03,0.04 -0.04,0.02 -0.042,-0.02 C-0.045,-0.06 -0.035,-0.11 0,-0.11 Z";function Vn(n){return n.floors.length?[...n.floors].sort((t,e)=>Math.abs(t.elevation)-Math.abs(e.elevation)||e.elevation-t.elevation)[0]:null}function In(n,t,e){let r=n.entities,o=n.devices,i=s=>!!s&&s.entity_id.startsWith("binary_sensor.")&&s.state==="on"&&/motion|occupancy|presence/.test(String(s.attributes.device_class??""));for(let s of t.placements)if(B([s.x,s.z],e.points)&&i(n.states[s.entity_id]))return!0;if(!e.area_id||!r)return!1;for(let[s,p]of Object.entries(r)){if(!s.startsWith("binary_sensor."))continue;if((p.area_id??(p.device_id?o?.[p.device_id]?.area_id:null))===e.area_id&&i(n.states[s]))return!0}return!1}function Dn(n,t,e=Math.random){for(let r=0;r<12;r++){let o=n.a+(e()-.5)*(r?1.6+r*.5:.7),i=n.x+Math.cos(o)*Fe,s=n.z+Math.sin(o)*Fe;if([0,1,2,3].every(l=>B([i+Math.cos(l*Math.PI/2)*.25,s+Math.sin(l*Math.PI/2)*.25],t)))return{x:i,z:s,a:o,left:!n.left}}return{x:n.x,z:n.z,a:n.a+Math.PI,left:!n.left}}function Un(n){let t=n.points.map(r=>r[0]),e=n.points.map(r=>r[1]);for(let r=0;r<40;r++){let o=Math.min(...t)+Math.random()*(Math.max(...t)-Math.min(...t)),i=Math.min(...e)+Math.random()*(Math.max(...e)-Math.min(...e));if(B([o,i],n.points))return{x:o,z:i,a:Math.random()*Math.PI*2,left:!1}}return{x:t[0],z:e[0],a:0,left:!1}}function Bn(){if(document.getElementById("m3d-parchment-font"))return;let n=document.createElement("link");n.id="m3d-parchment-font",n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&display=swap",document.head.appendChild(n)}var vt=class extends K{static properties={hass:{attribute:!1},building:{attribute:!1},config:{attribute:!1},_floorId:{state:!0},_open:{state:!0},_steps:{state:!0},_now:{state:!0}};walkers=new Map;timer;press=null;seal=null;constructor(){super(),this.building=null,this.config={},this._floorId=null,this._open="sealed",this._steps=[],this._now=Date.now()}connectedCallback(){super.connectedCallback(),Bn(),this.config?.seal===!1&&(this._open="open"),this.timer=setInterval(()=>this.walk(),Hn)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}willUpdate(t){t.has("config")&&this.config?.seal===!1&&this._open==="sealed"&&(this._open="open")}t(t,e){return ze(this.hass,t,e)}get floor(){let t=this.building;if(!t)return null;let e=this._floorId??this.config?.floor??null;return t.floors.find(r=>r.id===e||r.name===e)??Vn(t)}walk(){if(document.hidden||this._open!=="open"||!this.hass)return;let t=this.floor,e=Date.now(),r=this._steps.filter(o=>e-o.t<Te);if(t)for(let o of t.rooms){if(o.points.length<3||!In(this.hass,t,o)){this.walkers.delete(o.id);continue}let i=Dn(this.walkers.get(o.id)??Un(o),o.points);this.walkers.set(o.id,i);let s=i.left?-.07:.07;r.push({x:i.x-Math.sin(i.a)*s,z:i.z+Math.cos(i.a)*s,a:i.a,left:i.left,t:e})}this._steps=r,this._now=e}fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}act(t){let e=this.hass?.states[t];if(!e||q(e))return;let r=t.split(".")[0];r==="light"||r==="switch"||r==="fan"||r==="input_boolean"?this.hass.callService("homeassistant","toggle",{entity_id:t}):r==="cover"?this.hass.callService("cover","toggle",{entity_id:t}):r==="lock"?this.hass.callService("lock",e.state==="locked"?"unlock":"lock",{entity_id:t}):r==="scene"||r==="script"?this.hass.callService(r,"turn_on",{entity_id:t}):r==="media_player"?this.hass.callService("media_player","media_play_pause",{entity_id:t}):this.fire("hass-more-info",{entityId:t})}down(t,e){t.stopPropagation();let r={id:e,long:!1};r.t=setTimeout(()=>{r.long=!0,this.fire("hass-more-info",{entityId:e})},Wn),this.press=r}up(t){let e=this.press;this.press=null,!(!e||e.id!==t)&&(clearTimeout(e.t),e.long||this.act(t))}sealDown(t){this.seal={x:t.clientX,at:Date.now()},t.currentTarget.setPointerCapture(t.pointerId)}sealUp(t){let e=this.seal;this.seal=null,e&&(Math.abs(t.clientX-e.x)>30||Date.now()-e.at<400)&&this.unfold()}unfold(){this._open="opening",setTimeout(()=>this._open="open",2600)}render(){let t=this.building;if(!t||!this.hass)return z`<div class="sheet empty">
        <p>${this.t("m3d_parch_loading")}</p>
      </div>`;let e=this.floor,r=this.config?.title||this.t("m3d_parch_title");return this._open==="sealed"?z`<div class="sheet folded">
        ${this.paperDefs()}
        <div class="fold-title">${r}</div>
        <button
          class="seal"
          aria-label=${this.t("m3d_parch_open")}
          @pointerdown=${o=>this.sealDown(o)}
          @pointerup=${o=>this.sealUp(o)}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path
              d="M50 4 C62 6 66 2 74 10 C84 14 90 22 92 32 C98 42 96 52 94 60 C96 72 88 80 80 86 C72 94 62 96 50 96 C38 98 28 92 20 86 C10 80 4 70 6 58 C2 48 4 38 10 28 C14 18 24 10 34 8 C40 4 46 6 50 4 Z"
              fill="#8e1b17"
            />
            <circle
              cx="50"
              cy="50"
              r="30"
              fill="none"
              stroke="#5d0f0c"
              stroke-width="3"
            />
            <circle
              cx="50"
              cy="50"
              r="24"
              fill="none"
              stroke="#b8332c"
              stroke-width="1.2"
              opacity="0.7"
            />
            <text
              x="50"
              y="62"
              text-anchor="middle"
              font-size="34"
              fill="#4d0b09"
              font-family="'IM Fell English', Georgia, serif"
              font-style="italic"
            >
              ${(r.trim().split(/\s+/).pop()??"M").slice(0,1)}
            </text>
          </svg>
        </button>
        <p class="hint">${this.t("m3d_parch_seal_hint")}</p>
      </div>`:e?z`<div
      class="sheet ${this._open==="opening"?"unfolding":""}"
    >
      ${this.paperDefs()}
      ${t.floors.length>1?z`<nav class="ribbons">
              ${[...t.floors].sort((o,i)=>i.elevation-o.elevation).map(o=>z`<button
                      aria-pressed=${o.id===e.id}
                      @click=${()=>this._floorId=o.id}
                    >
                      ${o.name}
                    </button>`)}
            </nav>`:S}
      ${this.renderPlan(e)}
      <aside class="cartouche title">
        <b>${r}</b><span>${e.name}</span>
      </aside>
      ${this.renderPeople()} ${this.renderWeather()}
      ${(this.config?.actions??[]).length?z`<div class="stamps">
              ${(this.config.actions??[]).filter(o=>this.hass.states[o]).map(o=>z`<button @click=${()=>this.act(o)}>${Y(this.hass,o)}</button>`)}
            </div>`:S}
    </div>`:z`<div class="sheet empty">
        <p>${this.t("m3d_parch_empty")}</p>
      </div>`}paperDefs(){return z`<svg
      class="paper"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="3"
            seed="4"
          />
          <feColorMatrix
            values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0.35 0"
          />
        </filter>
        <filter id="stain" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="4"
            seed="9"
          />
          <feColorMatrix
            values="0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.1  0 0 0 0.9 -0.35"
          />
        </filter>
        <radialGradient id="rim" cx="50%" cy="50%" r="72%">
          <stop offset="55%" stop-color="#000" stop-opacity="0" />
          <stop offset="100%" stop-color="#4a2c0c" stop-opacity="0.55" />
        </radialGradient>
        <linearGradient id="foldV" x1="0" x2="1">
          <stop offset="0" stop-color="#fff" stop-opacity="0" />
          <stop offset="0.48" stop-color="#fff" stop-opacity="0.18" />
          <stop offset="0.52" stop-color="#3b2208" stop-opacity="0.16" />
          <stop offset="1" stop-color="#3b2208" stop-opacity="0" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="#e9d3a2" />
      <rect width="100" height="100" filter="url(#stain)" />
      <rect width="100" height="100" filter="url(#grain)" />
      ${[33.3,66.6].map(t=>A`<rect x=${t-1.2} y="0" width="2.4" height="100" fill="url(#foldV)" />`)}
      ${[50].map(t=>A`<rect x="0" y=${t-.6} width="100" height="1.2" fill="#3b2208" opacity="0.07" />`)}
      <rect width="100" height="100" fill="url(#rim)" />
    </svg>`}renderPlan(t){let e=this.hass,r=this.building.settings,o=Pe(t.rooms,{exterior:r.wall_exterior,interior:r.wall_interior},t.walls??[]).walls,i=[...t.rooms.flatMap(a=>a.points),...o.flatMap(a=>a.footprint)];if(!i.length)return z`<p class="note">${this.t("m3d_parch_empty")}</p>`;let s=i.map(a=>a[0]),p=i.map(a=>a[1]),l=1.6,[d,h]=[Math.min(...s)-l,Math.min(...p)-l],[m,w]=[Math.max(...s)-d+l,Math.max(...p)-h+l*1.6],b=Me(e,[t]),v=a=>`${a[0].toFixed(3)},${a[1].toFixed(3)}`,P=this._open==="opening",H=o.map((a,y)=>A`<polygon class="wall ${a.exterior?"outer":""} ${P?"ink":""}" style=${P?`animation-delay:${(y*.03).toFixed(2)}s`:""} points=${a.footprint.map(v).join(" ")}></polygon>`),V=t.rooms.filter(a=>a.points.length>=3).map(a=>{let y=a.points.reduce((c,f)=>c+f[0],0)/a.points.length,R=a.points.reduce((c,f)=>c+f[1],0)/a.points.length,C=Math.max(...a.points.map(c=>c[0]))-Math.min(...a.points.map(c=>c[0])),I=Math.min(.42,C/Math.max(5,a.name.length*.55)),u=ke(e,t,a,"temperature");return A`<text class="room-name" x=${y} y=${R-.1} font-size=${I}>${a.name}</text>
          ${u!==null?A`<text class="room-temp" x=${y} y=${R+I*.9} font-size=${I*.72}>${u.toFixed(1)}°</text>`:S}`}),O=t.furniture.filter(a=>!Vt(a.type)&&a.w*a.d>.05&&a.type!=="stairs").map(a=>A`<rect class="furn" x=${a.x-a.w/2} y=${a.z-a.d/2} width=${a.w} height=${a.d} rx="0.04" transform=${`rotate(${a.rotation} ${a.x} ${a.z})`}></rect>`),_=t.furniture.filter(a=>a.type==="stairs").map(a=>{let y=Math.max(4,Math.round(a.d/.27));return A`<g transform=${`rotate(${a.rotation} ${a.x} ${a.z})`}>
          <rect class="furn" x=${a.x-a.w/2} y=${a.z-a.d/2} width=${a.w} height=${a.d}></rect>
          ${Array.from({length:y-1},(R,C)=>A`<line class="tread" x1=${a.x-a.w/2} x2=${a.x+a.w/2} y1=${a.z-a.d/2+(C+1)*a.d/y} y2=${a.z-a.d/2+(C+1)*a.d/y}></line>`)}
        </g>`}),W=t.openings.map(a=>{let y=Oe(a,t.rooms,t.walls??[]);if(!y)return S;let R=y.room.points,C=R[y.edge%R.length],I=R[(y.edge+1)%R.length],u=Math.hypot(I[0]-C[0],I[1]-C[1])||1,c=(I[0]-C[0])/u,f=(I[1]-C[1])/u,g=C[0]+c*a.offset,x=C[1]+f*a.offset,$=b.get(a.id),k=$?$e(e,$,a.type):null,T=!!k?.sensed&&(Ee(k,a.type)||k.tilt>.02),E=a.width/2,M=[g-c*E,x-f*E],L=[g+c*E,x+f*E],kt=-f,St=c,Kt=A`<line class="gap" x1=${M[0]} y1=${M[1]} x2=${L[0]} y2=${L[1]}></line>`;if(a.type==="window")return A`${Kt}<line class="win ${T?"open":""}" x1=${M[0]} y1=${M[1]} x2=${L[0]} y2=${L[1]}></line>`;let G=a.width*(a.leaves===2?.5:1),J=a.hinge==="right"?L:M,Mt=a.swing==="out"?-1:1,Le=[J[0]+kt*G*Mt,J[1]+St*G*Mt],Yt=a.hinge==="right"?[J[0]-c*G,J[1]-f*G]:[J[0]+c*G,J[1]+f*G];return A`${Kt}<path class="door ${T?"open":""}" d=${`M${v(J)} L${v(Le)} A${G} ${G} 0 0 ${a.hinge==="right"==Mt>0?0:1} ${Yt[0]},${Yt[1]}`}></path>`}),D=this._steps.map(a=>{let y=(this._now-a.t)/Te;return A`<path class="foot" d=${Nn} opacity=${Math.max(0,.85*(1-y)).toFixed(2)}
        transform=${`translate(${a.x.toFixed(3)} ${a.z.toFixed(3)}) rotate(${(a.a*180/Math.PI+90).toFixed(1)}) scale(${a.left?-1:1} 1)`}></path>`}),X=this.things(t).map(a=>{let y=e.states[a.id],R=F(a.id),C=y.state==="on"||y.state==="open"||y.state==="playing"||y.state==="unlocked",I=R==="light"?Se(y):null,u=g=>this.down(g,a.id),c=()=>this.up(a.id);if(R==="light")return A`<g class="candle ${C?"lit":""}" transform=${`translate(${a.x} ${a.z})`} @pointerdown=${u} @pointerup=${c} role="button" aria-label=${Y(e,a.id)}>
          <circle r="0.42" class="hit"></circle>
          ${C?A`<circle r=${.35+.35*(I?.level??1)} class="halo"></circle>`:S}
          <rect x="-0.07" y="-0.05" width="0.14" height="0.3" rx="0.02" class="wax"></rect>
          <line x1="0" y1="-0.05" x2="0" y2="-0.1" class="wick"></line>
          ${C?A`<path class="flame" d="M0,-0.32 C0.06,-0.22 0.07,-0.15 0,-0.09 C-0.07,-0.15 -0.06,-0.22 0,-0.32 Z"></path>`:A`<path class="smoke" d="M0,-0.12 c0.05,-0.05 -0.05,-0.1 0,-0.16"></path>`}
        </g>`;let f=R==="lock"?y.state==="locked"?"\u26BF":"\u26B7":R==="media"?"\u266B":R==="climate"?"\u263C":R==="cover"?"\u2630":R==="camera"?"\u25C9":R==="switch"||R==="fan"?"\u2723":"\u2726";return A`<g class="mark ${C?"on":""}" transform=${`translate(${a.x} ${a.z})`} @pointerdown=${u} @pointerup=${c} role="button" aria-label=${Y(e,a.id)}>
        <circle r="0.34" class="hit"></circle>
        <text class="glyph" y="0.13" font-size="0.42">${f}</text>
      </g>`});return z`<svg
      class="plan"
      viewBox=${`${d} ${h} ${m} ${w}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern
          id="hatch"
          width="0.12"
          height="0.12"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="0.12"
            stroke="#4b2e12"
            stroke-width="0.035"
          />
        </pattern>
        <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="2.2"
            numOctaves="2"
            seed="3"
            result="n"
          />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="0.05" />
        </filter>
      </defs>
      <g filter="url(#wobble)">
        ${t.rooms.map(a=>A`<polygon class="floor-ink" points=${a.points.map(v).join(" ")}></polygon>`)}
        ${O} ${_} ${H} ${W}
      </g>
      ${D} ${V} ${X}
      ${this.compass(d+m-1.3,h+w-1.5)}
    </svg>`}compass(t,e){let r=this.building?.settings?.north??0;return A`<g class="rose" transform=${`translate(${t} ${e}) rotate(${-r})`}>
      <circle r="0.75"></circle>
      <path d="M0,-0.95 L0.16,0 L0,0.95 L-0.16,0 Z"></path>
      <path d="M-0.95,0 L0,0.16 L0.95,0 L0,-0.16 Z" class="soft"></path>
      <text y="-1.05" font-size="0.36">N</text>
    </g>`}things(t){let e=this.hass,r=new Map,o=new Set(["light","lock","media","climate","cover","camera","switch","fan"]);for(let i of t.placements)e.states[i.entity_id]&&o.has(F(i.entity_id)??"")&&r.set(i.entity_id,{id:i.entity_id,x:i.x,z:i.z});for(let i of t.furniture){let s=i.entity&&i.entity!=="none"?i.entity:null;s&&e.states[s]&&!r.has(s)&&(Vt(i.type)||o.has(F(s)??""))&&r.set(s,{id:s,x:i.x,z:i.z})}return[...r.values()]}renderPeople(){let t=this.hass,e=this.config?.people??Object.keys(t.states).filter(l=>l.startsWith("person."));if(!e.length)return S;let r=l=>{let d=Object.values(t.states).find(h=>h.entity_id.startsWith("zone.")&&h.attributes.friendly_name&&String(h.attributes.friendly_name).toLowerCase()===l.state.toLowerCase());return l.state==="not_home"?this.t("m3d_parch_far"):String(d?.attributes.friendly_name??l.state)},o=e.map(l=>t.states[l]).filter(l=>!!l),i=o.filter(l=>l.state==="home"),s=o.filter(l=>l.state!=="home"),p=l=>String(l.attributes.friendly_name??l.entity_id.slice(7));return z`<aside class="cartouche people">
      <b>${this.t("m3d_parch_home")}</b>
      ${i.length?i.map(l=>z`<span>${p(l)}</span>`):z`<span class="soft">${this.t("m3d_parch_nobody")}</span>`}
      ${s.length?z`<b>${this.t("m3d_parch_away")}</b>
              ${s.map(l=>z`<span>${p(l)} <i>· ${r(l)}</i></span>`)}`:S}
    </aside>`}renderWeather(){let t=Object.values(this.hass.states).find(i=>i.entity_id.startsWith("weather."));if(!t)return S;let e=t.attributes.temperature,r=String(t.attributes.temperature_unit??"\xB0");return z`<aside
      class="cartouche weather"
      @click=${()=>this.fire("hass-more-info",{entityId:t.entity_id})}
    >
      <span class="sky">${{sunny:"\u2600","clear-night":"\u263E",cloudy:"\u2601",partlycloudy:"\u26C5",rainy:"\u2602",pouring:"\u2614",snowy:"\u2744","snowy-rainy":"\u2744",fog:"\u224B",windy:"\u0F04","windy-variant":"\u0F04",lightning:"\u03DF","lightning-rainy":"\u03DF",hail:"\u2744"}[t.state]??"\u2601"}</span>
      <span
        >${typeof e=="number"?`${Math.round(e)} ${r}`:""}</span
      >
    </aside>`}static styles=Et`
    :host {
      display: block;
      --ink: #3b240c;
      --ink-soft: rgba(59, 36, 12, 0.55);
      --red: #9b1c13;
      font-family:
        "IM Fell English", "Palatino Linotype", Palatino, Georgia, serif;
      color: var(--ink);
    }
    .sheet {
      position: relative;
      width: 100%;
      aspect-ratio: var(--m3d-parch-ratio, 4 / 3);
      min-height: 320px;
      overflow: hidden;
      border-radius: 6px;
      box-shadow:
        0 18px 40px rgba(40, 20, 0, 0.35),
        0 2px 0 rgba(255, 255, 255, 0.4) inset;
      background: #e9d3a2;
      user-select: none;
    }
    .paper {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .plan {
      position: absolute;
      inset: 4% 3% 9% 3%;
      width: 94%;
      height: 87%;
    }
    .unfolding .plan {
      animation: unfold 1.4s cubic-bezier(0.2, 0.7, 0.2, 1);
      transform-origin: 50% 50%;
    }
    @keyframes unfold {
      0% {
        transform: scaleX(0.34) scaleY(0.5);
        opacity: 0;
      }
      60% {
        transform: scaleX(1) scaleY(0.5);
        opacity: 1;
      }
      100% {
        transform: none;
      }
    }
    .floor-ink {
      fill: rgba(120, 80, 30, 0.06);
      stroke: var(--ink-soft);
      stroke-width: 0.02;
    }
    .wall {
      fill: url(#hatch);
      stroke: var(--ink);
      stroke-width: 0.035;
      stroke-linejoin: round;
    }
    .wall.outer {
      stroke-width: 0.055;
    }
    .wall.ink {
      stroke-dasharray: 40;
      stroke-dashoffset: 40;
      fill-opacity: 0;
      animation: ink 2.2s ease-out forwards;
    }
    @keyframes ink {
      70% {
        fill-opacity: 0;
      }
      100% {
        stroke-dashoffset: 0;
        fill-opacity: 1;
      }
    }
    .gap {
      stroke: #e6cf9c;
      stroke-width: 0.3;
    }
    .win {
      stroke: var(--ink);
      stroke-width: 0.05;
      stroke-dasharray: 0.08 0.05;
    }
    .door {
      fill: none;
      stroke: var(--ink);
      stroke-width: 0.03;
    }
    .open {
      stroke: var(--red) !important;
      stroke-width: 0.06;
    }
    .furn {
      fill: rgba(80, 50, 15, 0.05);
      stroke: var(--ink-soft);
      stroke-width: 0.02;
    }
    .tread {
      stroke: var(--ink-soft);
      stroke-width: 0.015;
    }
    .room-name {
      text-anchor: middle;
      font-style: italic;
      fill: var(--ink);
      letter-spacing: 0.01em;
    }
    .room-temp {
      text-anchor: middle;
      fill: var(--ink-soft);
    }
    .foot {
      fill: var(--ink);
      transition: opacity 0.5s;
    }
    .candle {
      cursor: pointer;
    }
    .hit {
      fill: transparent;
    }
    .wax {
      fill: #f4ead2;
      stroke: var(--ink);
      stroke-width: 0.02;
    }
    .wick {
      stroke: var(--ink);
      stroke-width: 0.02;
    }
    .halo {
      fill: rgba(255, 190, 70, 0.28);
      animation: halo 2.4s ease-in-out infinite alternate;
    }
    .flame {
      fill: #f2a23a;
      stroke: #9b4a10;
      stroke-width: 0.012;
      transform-box: fill-box;
      transform-origin: 50% 100%;
      animation: flicker 0.9s ease-in-out infinite alternate;
    }
    .smoke {
      fill: none;
      stroke: var(--ink-soft);
      stroke-width: 0.015;
    }
    @keyframes flicker {
      0% {
        transform: scale(1, 1) rotate(-3deg);
      }
      50% {
        transform: scale(0.9, 1.12) rotate(2deg);
      }
      100% {
        transform: scale(1.05, 0.94) rotate(-1deg);
      }
    }
    @keyframes halo {
      to {
        opacity: 0.55;
      }
    }
    .mark {
      cursor: pointer;
    }
    .glyph {
      text-anchor: middle;
      fill: var(--ink-soft);
    }
    .mark.on .glyph {
      fill: var(--red);
    }
    .rose circle {
      fill: none;
      stroke: var(--ink-soft);
      stroke-width: 0.03;
    }
    .rose path {
      fill: var(--ink);
    }
    .rose .soft {
      fill: var(--ink-soft);
    }
    .rose text {
      text-anchor: middle;
      fill: var(--ink);
    }
    .cartouche {
      position: absolute;
      background: rgba(244, 228, 190, 0.82);
      border: 1.5px solid var(--ink);
      outline: 1px solid var(--ink-soft);
      outline-offset: 3px;
      padding: 6px 12px;
      display: flex;
      flex-direction: column;
      gap: 1px;
      font-size: 14px;
    }
    .cartouche b {
      font-weight: normal;
      font-style: italic;
      font-size: 15px;
      border-bottom: 1px solid var(--ink-soft);
      margin-top: 2px;
    }
    .cartouche i,
    .cartouche .soft {
      color: var(--ink-soft);
    }
    .title {
      left: 4%;
      top: 4%;
      align-items: center;
    }
    .title b {
      font-size: 22px;
      border: 0;
    }
    .people {
      right: 4%;
      top: 4%;
      max-width: 34%;
    }
    .weather {
      left: 4%;
      bottom: 4%;
      flex-direction: row;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      cursor: pointer;
    }
    .sky {
      font-size: 24px;
    }
    .ribbons {
      position: absolute;
      left: 50%;
      top: 3%;
      transform: translateX(-50%);
      display: flex;
      gap: 6px;
    }
    .ribbons button,
    .stamps button {
      font: inherit;
      color: var(--ink);
      background: rgba(244, 228, 190, 0.7);
      border: 1px solid var(--ink);
      padding: 3px 12px;
      cursor: pointer;
      font-style: italic;
    }
    .ribbons button[aria-pressed="true"] {
      background: var(--ink);
      color: #f4e4be;
    }
    .stamps {
      position: absolute;
      right: 4%;
      bottom: 3.5%;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: flex-end;
      max-width: 60%;
    }
    .stamps button {
      color: var(--red);
      border: 2px solid var(--red);
      border-radius: 4px;
      transform: rotate(-3deg);
      background: rgba(244, 228, 190, 0.5);
    }
    .folded {
      display: grid;
      place-items: center;
      align-content: center;
      gap: 14px;
    }
    .fold-title {
      position: relative;
      font-size: 34px;
      font-style: italic;
    }
    .seal {
      position: relative;
      width: 120px;
      height: 120px;
      border: 0;
      background: none;
      padding: 0;
      cursor: pointer;
      filter: drop-shadow(0 6px 8px rgba(60, 10, 5, 0.45));
      touch-action: none;
      animation: breathe 2.6s ease-in-out infinite;
    }
    @keyframes breathe {
      50% {
        transform: scale(1.05) rotate(-2deg);
      }
    }
    .hint {
      position: relative;
      font-style: italic;
      color: var(--ink-soft);
      margin: 0;
    }
    .empty {
      display: grid;
      place-items: center;
    }
    .empty p,
    .note {
      position: relative;
      font-style: italic;
    }
  `};customElements.get("m3d-parchment")||customElements.define("m3d-parchment",vt);export{vt as M3dParchment};
