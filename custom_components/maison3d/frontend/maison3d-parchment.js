var bt=globalThis,_t=bt.ShadowRoot&&(bt.ShadyCSS===void 0||bt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Et=Symbol(),qt=new WeakMap,lt=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==Et)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(_t&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=qt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&qt.set(e,t))}return t}toString(){return this.cssText}},Xt=n=>new lt(typeof n=="string"?n:n+"",void 0,Et),Rt=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((r,o,i)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+n[i+1],n[0]);return new lt(e,n,Et)},Jt=(n,t)=>{if(_t)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),o=bt.litNonce;o!==void 0&&r.setAttribute("nonce",o),r.textContent=e.cssText,n.appendChild(r)}},At=_t?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return Xt(e)})(n):n;var{is:We,defineProperty:Ne,getOwnPropertyDescriptor:Ie,getOwnPropertyNames:Ve,getOwnPropertySymbols:De,getPrototypeOf:Ue}=Object,yt=globalThis,Qt=yt.trustedTypes,Be=Qt?Qt.emptyScript:"",Ge=yt.reactiveElementPolyfillSupport,ct=(n,t)=>n,Pt={toAttribute(n,t){switch(t){case Boolean:n=n?Be:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},ee=(n,t)=>!We(n,t),te={attribute:!0,type:String,converter:Pt,reflect:!1,useDefault:!1,hasChanged:ee};Symbol.metadata??=Symbol("metadata"),yt.litPropertyMetadata??=new WeakMap;var U=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=te){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),o=this.getPropertyDescriptor(t,r,e);o!==void 0&&Ne(this.prototype,t,o)}}static getPropertyDescriptor(t,e,r){let{get:o,set:i}=Ie(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:o,set(s){let p=o?.call(this);i?.call(this,s),this.requestUpdate(t,p,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??te}static _$Ei(){if(this.hasOwnProperty(ct("elementProperties")))return;let t=Ue(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ct("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ct("properties"))){let e=this.properties,r=[...Ve(e),...De(e)];for(let o of r)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,o]of e)this.elementProperties.set(r,o)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let o=this._$Eu(e,r);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let o of r)e.unshift(At(o))}else t!==void 0&&e.push(At(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Jt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,r);if(o!==void 0&&r.reflect===!0){let i=(r.converter?.toAttribute!==void 0?r.converter:Pt).toAttribute(e,r.type);this._$Em=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(t,e){let r=this.constructor,o=r._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let i=r.getPropertyOptions(o),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Pt;this._$Em=o;let p=s.fromAttribute(e,i.type);this[o]=p??this._$Ej?.get(o)??p,this._$Em=null}}requestUpdate(t,e,r,o=!1,i){if(t!==void 0){let s=this.constructor;if(o===!1&&(i=this[t]),r??=s.getPropertyOptions(t),!((r.hasChanged??ee)(i,e)||r.useDefault&&r.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:o,wrapped:i},s){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),i!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[o,i]of r){let{wrapped:s}=i,p=this[o];s!==!0||this._$AL.has(o)||p===void 0||this.C(o,void 0,i,p)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};U.elementStyles=[],U.shadowRootOptions={mode:"open"},U[ct("elementProperties")]=new Map,U[ct("finalized")]=new Map,Ge?.({ReactiveElement:U}),(yt.reactiveElementVersions??=[]).push("2.1.2");var Ht=globalThis,ne=n=>n,vt=Ht.trustedTypes,re=vt?vt.createPolicy("lit-html",{createHTML:n=>n}):void 0,ce="$lit$",j=`lit$${Math.random().toFixed(9).slice(2)}$`,ue="?"+j,je=`<${ue}>`,et=document,dt=()=>et.createComment(""),pt=n=>n===null||typeof n!="object"&&typeof n!="function",Wt=Array.isArray,Ke=n=>Wt(n)||typeof n?.[Symbol.iterator]=="function",Ot=`[ 	
\f\r]`,ut=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,oe=/-->/g,ie=/>/g,Q=RegExp(`>|${Ot}(?:([^\\s"'>=/]+)(${Ot}*=${Ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),se=/'/g,ae=/"/g,de=/^(?:script|style|textarea|title)$/i,Nt=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),A=Nt(1),z=Nt(2),Xn=Nt(3),nt=Symbol.for("lit-noChange"),S=Symbol.for("lit-nothing"),le=new WeakMap,tt=et.createTreeWalker(et,129);function pe(n,t){if(!Wt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return re!==void 0?re.createHTML(t):t}var Ye=(n,t)=>{let e=n.length-1,r=[],o,i=t===2?"<svg>":t===3?"<math>":"",s=ut;for(let p=0;p<e;p++){let a=n[p],d,m,h=-1,y=0;for(;y<a.length&&(s.lastIndex=y,m=s.exec(a),m!==null);)y=s.lastIndex,s===ut?m[1]==="!--"?s=oe:m[1]!==void 0?s=ie:m[2]!==void 0?(de.test(m[2])&&(o=RegExp("</"+m[2],"g")),s=Q):m[3]!==void 0&&(s=Q):s===Q?m[0]===">"?(s=o??ut,h=-1):m[1]===void 0?h=-2:(h=s.lastIndex-m[2].length,d=m[1],s=m[3]===void 0?Q:m[3]==='"'?ae:se):s===ae||s===se?s=Q:s===oe||s===ie?s=ut:(s=Q,o=void 0);let b=s===Q&&n[p+1].startsWith("/>")?" ":"";i+=s===ut?a+je:h>=0?(r.push(d),a.slice(0,h)+ce+a.slice(h)+j+b):a+j+(h===-2?p:b)}return[pe(n,i+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},ft=class n{constructor({strings:t,_$litType$:e},r){let o;this.parts=[];let i=0,s=0,p=t.length-1,a=this.parts,[d,m]=Ye(t,e);if(this.el=n.createElement(d,r),tt.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(o=tt.nextNode())!==null&&a.length<p;){if(o.nodeType===1){if(o.hasAttributes())for(let h of o.getAttributeNames())if(h.endsWith(ce)){let y=m[s++],b=o.getAttribute(h).split(j),w=/([.?@])?(.*)/.exec(y);a.push({type:1,index:i,name:w[2],strings:b,ctor:w[1]==="."?zt:w[1]==="?"?Ft:w[1]==="@"?Lt:at}),o.removeAttribute(h)}else h.startsWith(j)&&(a.push({type:6,index:i}),o.removeAttribute(h));if(de.test(o.tagName)){let h=o.textContent.split(j),y=h.length-1;if(y>0){o.textContent=vt?vt.emptyScript:"";for(let b=0;b<y;b++)o.append(h[b],dt()),tt.nextNode(),a.push({type:2,index:++i});o.append(h[y],dt())}}}else if(o.nodeType===8)if(o.data===ue)a.push({type:2,index:i});else{let h=-1;for(;(h=o.data.indexOf(j,h+1))!==-1;)a.push({type:7,index:i}),h+=j.length-1}i++}}static createElement(t,e){let r=et.createElement("template");return r.innerHTML=t,r}};function st(n,t,e=n,r){if(t===nt)return t;let o=r!==void 0?e._$Co?.[r]:e._$Cl,i=pt(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(n),o._$AT(n,e,r)),r!==void 0?(e._$Co??=[])[r]=o:e._$Cl=o),o!==void 0&&(t=st(n,o._$AS(n,t.values),o,r)),t}var Ct=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,o=(t?.creationScope??et).importNode(e,!0);tt.currentNode=o;let i=tt.nextNode(),s=0,p=0,a=r[0];for(;a!==void 0;){if(s===a.index){let d;a.type===2?d=new mt(i,i.nextSibling,this,t):a.type===1?d=new a.ctor(i,a.name,a.strings,this,t):a.type===6&&(d=new Tt(i,this,t)),this._$AV.push(d),a=r[++p]}s!==a?.index&&(i=tt.nextNode(),s++)}return tt.currentNode=et,o}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},mt=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,o){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=st(this,t,e),pt(t)?t===S||t==null||t===""?(this._$AH!==S&&this._$AR(),this._$AH=S):t!==this._$AH&&t!==nt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ke(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==S&&pt(this._$AH)?this._$AA.nextSibling.data=t:this.T(et.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,o=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=ft.createElement(pe(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===o)this._$AH.p(e);else{let i=new Ct(o,this),s=i.u(this.options);i.p(e),this.T(s),this._$AH=i}}_$AC(t){let e=le.get(t.strings);return e===void 0&&le.set(t.strings,e=new ft(t)),e}k(t){Wt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,o=0;for(let i of t)o===e.length?e.push(r=new n(this.O(dt()),this.O(dt()),this,this.options)):r=e[o],r._$AI(i),o++;o<e.length&&(this._$AR(r&&r._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=ne(t).nextSibling;ne(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},at=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,o,i){this.type=1,this._$AH=S,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=i,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=S}_$AI(t,e=this,r,o){let i=this.strings,s=!1;if(i===void 0)t=st(this,t,e,0),s=!pt(t)||t!==this._$AH&&t!==nt,s&&(this._$AH=t);else{let p=t,a,d;for(t=i[0],a=0;a<i.length-1;a++)d=st(this,p[r+a],e,a),d===nt&&(d=this._$AH[a]),s||=!pt(d)||d!==this._$AH[a],d===S?t=S:t!==S&&(t+=(d??"")+i[a+1]),this._$AH[a]=d}s&&!o&&this.j(t)}j(t){t===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},zt=class extends at{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===S?void 0:t}},Ft=class extends at{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==S)}},Lt=class extends at{constructor(t,e,r,o,i){super(t,e,r,o,i),this.type=5}_$AI(t,e=this){if((t=st(this,t,e,0)??S)===nt)return;let r=this._$AH,o=t===S&&r!==S||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,i=t!==S&&(r===S||o);o&&this.element.removeEventListener(this.name,this,r),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Tt=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){st(this,t)}};var Ze=Ht.litHtmlPolyfillSupport;Ze?.(ft,mt),(Ht.litHtmlVersions??=[]).push("3.3.3");var fe=(n,t,e)=>{let r=e?.renderBefore??t,o=r._$litPart$;if(o===void 0){let i=e?.renderBefore??null;r._$litPart$=o=new mt(t.insertBefore(dt(),i),i,void 0,e??{})}return o._$AI(n),o};var It=globalThis,K=class extends U{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=fe(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return nt}};K._$litElement$=!0,K.finalized=!0,It.litElementHydrateSupport?.({LitElement:K});var qe=It.litElementPolyfillSupport;qe?.({LitElement:K});(It.litElementVersions??=[]).push("4.2.2");var me=new Map;var Xe=new Map;function Je(n){return n.startsWith("pack:")}var Qe={"mastershort.living_basics":"mastershort.living","mastershort.kitchen_basics":"mastershort.kitchen","mastershort.bedroom_basics":"mastershort.bedroom","mastershort.bath_basics":"mastershort.bath"};function he(n){if(!Je(n))return;let t=me.get(n)??Xe.get(n);if(t)return t;let[,e,...r]=n.split(":"),o=Qe[e];return o?me.get(`pack:${o}:${r.join(":")}`):void 0}var en={type:"none",pitch:35,overhang:.4},xr={wall_exterior:.24,wall_interior:.12,grid:.05,north:0,roof:{...en}};var ge=new Set(["lamp_ceiling","lamp_fan","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"]);function Vt(n){return ge.has(n)||!!he(n)?.light}var tn=new Set([...ge,"model3d","radiator","ac_unit","awning","robot_vacuum","inverter","home_battery","wallbox","meter","pool_pump","pool_heat_pump","pool_dosing","tv_board","tv_wall","neon_sign","hob","wood_stove","oven_column","desk","fridge","fridge_smart","stove","kitchen_tall","dishwasher","washer","dryer","kitchen","island","sink"]);function Dt(n){let t=0;for(let e=0;e<n.length;e++){let[r,o]=n[e],[i,s]=n[(e+1)%n.length];t+=r*s-i*o}return t/2}function B(n,t){let e=!1;for(let r=0,o=t.length-1;r<t.length;o=r++){let[i,s]=t[r],[p,a]=t[o];s>n[1]!=a>n[1]&&n[0]<(p-i)*(n[1]-s)/(a-s)+i&&(e=!e)}return e}var nn={light:"light",switch:"switch",input_boolean:"switch",fan:"fan",cover:"cover",climate:"climate",media_player:"media",lock:"lock",sensor:"sensor",binary_sensor:"binary",camera:"camera",scene:"scene",script:"script"},rn=new Set(["temperature","humidity","power","carbon_dioxide","energy","gas","water","volume","volume_storage","volume_flow_rate","illuminance","pressure","atmospheric_pressure","pm1","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","carbon_monoxide","nitrogen_dioxide","moisture","sound_pressure","ph","conductivity"]),on=new Set(["m\xB3","m3","L","l","kWh","Wh","MWh","lx","mV","mg/L","mg/l","ppm","\xB5S/cm","\u03BCS/cm","mS/cm"]),sn=new Set(["door","window","opening","garage_door","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"]),xt=["light","cover","climate","media","switch","fan","lock","binary","sensor","camera","scene","script"];function xe(n){return n.slice(0,n.indexOf("."))}function F(n){return nn[xe(n)]??null}function be(n){return n!==null&&n!=="scene"&&n!=="script"}function an(n,t){let e=new Set,r=t;for(;r&&!e.has(r);){e.add(r);let o=n.devices?.[r];if(!o)return null;if(o.area_id)return o.area_id;r=o.parent_device_id}return null}function ln(n,t){let e=n.entities?.[t];return e?e.area_id?e.area_id:an(n,e.device_id):null}function Gt(n,t){let e=n.entities?.[t];return!!e&&(!!e.hidden||!!e.hidden_by||!!e.disabled_by)}function _e(n,t){let e=F(t);if(!e)return!1;let r=n.entities?.[t];if(Gt(n,t)||r?.entity_category)return!1;let o=n.states[t];if(!o)return!1;let i=o.attributes.device_class,s=String(o.attributes.unit_of_measurement??"");return e==="sensor"?i?rn.has(i)||i==="voltage"&&s==="mV":on.has(s):e==="binary"?i?sn.has(i):!!r?.area_id:!0}var cn=new Set(["battery","signal_strength","timestamp","date","duration","data_rate","data_size","frequency","enum"]);function ye(n,t){if(F(t)!=="sensor")return!1;let e=n.entities?.[t];if(Gt(n,t)||e?.entity_category)return!1;let r=n.states[t];return!r||!r.attributes.unit_of_measurement||cn.has(String(r.attributes.device_class??""))?!1:Number.isFinite(Number(r.state))||Z(r)}var Ut=null;function Bt(n){let t=Ut;if(t&&t.entities===n.entities&&t.devices===n.devices&&(t.states===n.states||(t.states=n.states,Object.keys(n.states).length===t.stateCount)))return t;let e=new Map,r=new Map,o=[],i=new Map,s=new Map;for(let a of Object.keys(n.entities??{})){let d=n.entities[a],m=d.device_id;m&&d.area_id&&(s.get(m)??s.set(m,new Set).get(m)).add(d.area_id),m&&On(n,a)&&(r.get(m)??r.set(m,[]).get(m)).push(a),m&&!Gt(n,a)&&!d.entity_category&&(i.get(m)??i.set(m,new Set).get(m)).add(xe(a));let h=_e(n,a),y=ln(n,a);if(!y){(h||ye(n,a))&&be(F(a))&&o.push(a);continue}h&&(e.get(y)??e.set(y,[]).get(y)).push(a)}if(n.entities)for(let a of Object.keys(n.states))n.entities[a]||(_e(n,a)||ye(n,a))&&be(F(a))&&o.push(a);o.sort((a,d)=>xt.indexOf(F(a))-xt.indexOf(F(d))||Y(n,a).localeCompare(Y(n,d)));for(let[a,d]of e){let m=n.areas?.[a]?.name;d.sort((h,y)=>{let b=xt.indexOf(F(h)),w=xt.indexOf(F(y));return b-w||Y(n,h,m).localeCompare(Y(n,y,m))})}let p=new Set([...s].filter(([,a])=>a.size>1).map(([a])=>a));return Ut={entities:n.entities,devices:n.devices,states:n.states,stateCount:Object.keys(n.states).length,areas:e,power:r,unassigned:o,domains:i,hubs:p},Ut}function we(n,t){return!t||!n.entities?[]:Bt(n).areas.get(t)??[]}var un={temperature:"temperature",humidity:"humidity",co2:"carbon_dioxide",pm25:"pm25"},dn=new Set(["climate","water_heater","switch","button","camera","media_player","vacuum","light","fan","lawn_mower"]),pn=/((^|[^a-z])soll|set[ _-]?point|target|ziel[ _-]?temp|vorlauf|r(ü|ue)cklauf|flow|return|d(ü|ue)se|nozzle|hotend|extruder|druckbett|heatbed|(^|[^a-z])bed($|[^a-z])|chamber|cpu|gpu|chip|soc|akku|batter|wasser|water|kessel|boiler|au(ß|ss)en|outdoor|outside|abgas|exhaust|sole|brine|verdampfer|kondensat|verdichter|compressor|motor|k(ü|ue)hl|freezer|fridge|gefrier)/i;function fn(n,t){let e=n.entities?.[t]?.device_id,r=e&&!Bt(n).hubs.has(e)?Bt(n).domains.get(e):void 0;return r&&[...r].some(o=>dn.has(o))?!1:!pn.test(`${t} ${n.states[t]?.attributes.friendly_name??""}`)}function mn(n,t,e,r){let o=e.climate?.[r];if(o==="none")return[];if(o)return n.states[o]?[o]:[];let i=un[r],s=(b,w)=>B([b,w],e.points),p=t?.placements.filter(b=>b.entity_id.startsWith("sensor."))??[],a=p.filter(b=>s(b.x,b.z)).map(b=>b.entity_id),d=new Set(p.filter(b=>!s(b.x,b.z)).map(b=>b.entity_id)),m=[...new Set([...we(n,e.area_id).filter(b=>!d.has(b)),...a])],h=m.filter(b=>b.startsWith("sensor.")&&n.states[b]?.attributes.device_class===i&&(e.outdoor||fn(n,b)));if(h.length)return h;let y=ke[r];return y?m.filter(b=>b.startsWith("climate.")&&typeof n.states[b]?.attributes[y]=="number"):[]}var ke={temperature:"current_temperature",humidity:"current_humidity"};function hn(n,t,e){let r=n.states[t];if(t.startsWith("climate.")){let i=ke[e],s=i?Number(r?.attributes[i]):Number.NaN;return e==="temperature"?ve(s,gn(n)):s}let o=Number(r?.state);return e==="temperature"?ve(o,r?.attributes.unit_of_measurement):o}function gn(n){return n.config?.unit_system?.temperature==="\xB0F"?"\xB0F":"\xB0C"}function ve(n,t){return t==="\xB0F"?(n-32)*5/9:t==="K"?n-273.15:n}function Se(n,t,e,r){let o=mn(n,t,e,r).map(i=>hn(n,i,r)).filter(i=>Number.isFinite(i));return o.length?o.reduce((i,s)=>i+s,0)/o.length:null}function Y(n,t,e,r=!1){let o=n.states[t],i=n.entities?.[t],s=o?.attributes.friendly_name??i?.name??t;if(r&&i?.name&&i.device_id){let p=n.devices?.[i.device_id],a=(p?.name_by_user||p?.name||"").trim();a&&s.toLowerCase()===`${a} ${i.name}`.toLowerCase()&&(s=i.name)}if(e&&s.length>e.length+1&&s.toLowerCase().startsWith(e.toLowerCase()+" ")){let p=s.slice(e.length+1);return p.charAt(0).toUpperCase()+p.slice(1)}return s}function Z(n){return!n||n.state==="unavailable"||n.state==="unknown"}function $e(n,t){if(!n||n.state!=="on")return null;let e=t&&!["unavailable","unknown"].includes(t.state)?t.attributes:n.attributes,r=typeof e.brightness=="number"?.2+.8*Math.sqrt(Math.min(1,Math.max(0,e.brightness/255))):1,o=e.rgb_color,i;return o&&e.color_mode!=="color_temp"&&e.color_mode!=="brightness"&&e.color_mode!=="onoff"?i=[o[0]/255,o[1]/255,o[2]/255]:typeof e.color_temp_kelvin=="number"?i=bn(e.color_temp_kelvin):i=[1,.71,.28],{color:i,level:r}}function bn(n){let t=Math.min(1,Math.max(0,(n-2200)/4300)),e=[1,.66,.26],r=[.78,.9,1];return[e[0]+(r[0]-e[0])*t,e[1]+(r[1]-e[1])*t,e[2]+(r[2]-e[2])*t]}var _n=new Set([void 0,"shutter","blind","awning","shade","curtain","window"]),yn=new Set(["garage","gate"]),vn=new Set(["window","opening"]),xn=/valve|ventil|actuator|aktor|stellantrieb|klep/i,wn=/window|fenster|raam|fen[eê]tre|finestra|ventana/i,kn=(n,t)=>{let e=n.states[t],r=e?.attributes.device_class;if(!r||!vn.has(r))return!1;if(r==="window")return!0;let o=`${t} ${String(e?.attributes.friendly_name??"")}`;return!xn.test(o)||wn.test(o)};function ht(n,t,e=!1){let r=new Map;return t.length&&n.forEach((o,i)=>{let s=e&&t.length===1?t[0]:t[i];s&&r.set(o.id,s)}),r}function Me(n,t){let e=new Map,r=(i,s)=>i==="none"?null:i??s??null,o=(i,s,p)=>{let a=r(i.cover,s);return{cover:a,contact:i.sensor==="handle"&&i.contact==null?null:r(i.contact,p),tilt:i.tilt==="none"?null:i.tilt,contact2:i.leaves===2&&i.contact2&&i.contact2!=="none"?i.contact2:null,lock:(i.type==="door"||i.type==="window"&&i.sill<=.01)&&i.lock&&i.lock!=="none"?i.lock:null,tilt2:i.leaves===2&&i.tilt2&&i.tilt2!=="none"?i.tilt2:null,position:a&&F(a)==="cover"&&i.position&&i.position!=="none"?i.position:null,positionInverted:!!i.position_inverted,...i.slat_invert?{slatInvert:!0}:{},tiltAngle:i.tilt_angle&&i.tilt_angle!=="none"?i.tilt_angle:null,...i.open_as==="tilt"?{tiltWhenOpen:!0}:{},tiltMax:i.tilt_max??null,tiltOffset:i.tilt_offset??null,tiltInvert:!!i.tilt_invert,shut:!!i.shut,...i.contact_invert?{contactInvert:!0}:{},...i.m3d_curtain?.entity&&i.m3d_curtain.entity!=="none"?{curtain:i.m3d_curtain.entity}:{}}};for(let i of t){for(let s of i.rooms){let p=i.openings.filter(_=>_.room_id===s.id).sort((_,W)=>_.edge-W.edge||_.offset-W.offset);if(!p.length)continue;let a=we(n,s.area_id),d=_=>n.states[_]?.attributes.device_class,m=a.filter(_=>F(_)==="cover"&&_n.has(d(_))),h=p.filter(_=>_.type==="window"),y=p.filter(_=>_.type==="door"),b=p.filter(_=>_.type==="garage"),w=ht(h,m,!0),P=ht(h,a.filter(_=>F(_)==="binary"&&kn(n,_))),H=ht(y,a.filter(_=>F(_)==="binary"&&d(_)==="door")),I=ht(b,a.filter(_=>F(_)==="cover"&&yn.has(d(_)??""))),O=ht(b,a.filter(_=>F(_)==="binary"&&d(_)==="garage_door"));for(let _ of p){let W=_.type==="window"?w:_.type==="garage"?I:null,D=_.type==="window"?P:_.type==="garage"?O:H;e.set(_.id,o(_,W?.get(_.id),D.get(_.id)))}}for(let s of i.openings)e.has(s.id)||e.set(s.id,o(s))}return e}var Sn=[[/^(tilted|tilt|gekippt|kipp)/i,"tilted"],[/^(open|opened|offen|geöffnet|on)$/i,"open"],[/^(closed|close|geschlossen|zu|off)$/i,"closed"]];function $n(n){if(!n||Z(n))return null;let t=n.attributes.window_state;for(let e of[typeof t=="string"?t:null,n.state]){if(!e)continue;let r=Sn.find(([o])=>o.test(e.trim()));if(r)return r[1]}return null}var Mn=new Set(["unlocked","unlocking","open","opening"]);function En(n){return!!n&&/^(switch|button|input_button)\./.test(n)}var Rn=.5;function Ee(n,t,e="window"){let r=t.curtain?n.states[t.curtain]:void 0,o=r?.attributes.current_position,i=r?{curtain:typeof o=="number"?1-Math.min(100,Math.max(0,o))/100:["closed","on"].includes(r.state)?1:r.state==="opening"||r.state==="closing"?.5:0}:{};t.cover&&En(t.cover)&&(t={...t,cover:null,position:null});let s=t.lock?n.states[t.lock]:void 0,p=s&&Mn.has(s.state)?{unlocked:!0}:{},a=l=>!!l&&n.states[l]?.state==="on",d=l=>!!l&&!!n.states[l]&&!Z(n.states[l]),m=l=>l?$n(n.states[l]):null,h=l=>{let v=m(l);return t.contactInvert&&l&&l!==t.tilt&&l!==t.tilt2&&v!=="tilted"&&v?v==="open"?"closed":"open":v},y=a(t.tilt2)||h(t.tilt2)==="tilted"||h(t.contact2)==="tilted",b=h(t.contact2)==="open"&&!y?1:0,w=a(t.tilt)||h(t.tilt)==="tilted"||h(t.contact)==="tilted",P=w?1:0,H=t.tiltAngle?Number(n.states[t.tiltAngle]?.state):NaN;if(Number.isFinite(H)){let l=(H-(t.tiltOffset??0))*(t.tiltInvert?-1:1);P=Math.min(1,Math.max(0,l/(t.tiltMax||15))),P<.08&&(P=0),w=P>0}t.tiltWhenOpen&&!w&&!t.tilt&&!t.tiltAngle&&h(t.contact)==="open"&&(w=!0,P=1);let I=h(t.contact)==="open"&&!w?1:0,O=null,_=t.cover?n.states[t.cover]:void 0,W=Pn(n,t.position);if(W!==null)O=t.positionInverted?W:1-W;else if(_&&!Z(_)){let l=_.attributes.current_position;typeof l=="number"?O=1-Math.min(100,Math.max(0,l))/100:O=_.state==="closed"?1:_.state==="opening"||_.state==="closing"?.5:0}else t.cover&&(O=0);let D=_&&!Z(_)?An(_,!!t.slatInvert):null,X=D===null?{}:{slats:D/100};if(e==="door"){let l=h(t.contact);if(O!==null&&_&&Cn.has(String(_.attributes.device_class??""))){let v=l===null?1-O:l==="closed"?0:1;return{...i,open:v,open2:h(t.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:null,sensed:!0,...p}}return{...i,open:l===null?t.shut?0:Rn:l==="closed"?0:1,open2:h(t.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:O,...X,sensed:l!==null||O!==null,...p}}if(e==="garage"){let l=h(t.contact),v=O!==null||l!==null;return O===null&&(O=l===null||l==="closed"?1:0),{...i,open:0,open2:0,tilt:0,tilt2:0,cover:O,sensed:v}}return{...i,open:I,open2:b,tilt:P,tilt2:y?1:0,cover:O,...X,sensed:d(t.contact)||d(t.tilt)||Number.isFinite(H),...p}}function Re(n,t){return t==="garage"?(n.cover??1)<.98:n.open>.02||n.open2>.02}function An(n,t=!1){let e=n?.attributes.current_tilt_position;if(typeof e!="number"||!Number.isFinite(e))return null;let r=Math.min(100,Math.max(0,e));return t?100-r:r}function Pn(n,t){let e=t?n.states[t]:void 0;if(!e||Z(e))return null;let r=Number(e.state);if(!Number.isFinite(r))return null;let o=e.attributes.unit_of_measurement==="%"||r>1;return Math.min(1,Math.max(0,o?r/100:r))}function On(n,t){return t.startsWith("sensor.")&&n.states[t]?.attributes.device_class==="power"}var Cn=new Set(["garage","gate","door"]);var N=(n,t)=>[n[0]-t[0],n[1]-t[1]],rt=(n,t)=>[n[0]+t[0],n[1]+t[1]],q=(n,t)=>[n[0]*t,n[1]*t],Kt=(n,t)=>n[0]*t[0]+n[1]*t[1],ot=(n,t)=>n[0]*t[1]-n[1]*t[0],gt=n=>Math.hypot(n[0],n[1]),it=n=>{let t=gt(n)||1;return[n[0]/t,n[1]/t]},Ae=n=>[-n[1],n[0]],Pe=n=>[n[1],-n[0]];function Oe(n,t,e=[]){let r=t.eps??.005,o=[],i=e.filter(c=>Math.hypot(c.b[0]-c.a[0],c.b[1]-c.a[1])>.05),s=[],p=c=>{for(let u=0;u<s.length;u++)if(Math.abs(s[u][0]-c[0])<=r&&Math.abs(s[u][1]-c[1])<=r)return u;return s.push([c[0],c[1]]),s.length-1},a=[];for(let c of n){let u=c.points;if(c.m3d_zone||u.length<3||Math.abs(Dt(u))<1e-6)continue;let f=Dt(u)>0,g=u.map(p);for(let x=0;x<u.length;x++){let M=g[x],k=g[(x+1)%u.length];M!==k&&a.push(f?{u:M,v:k,room:c.id,edge:x,forward:!0}:{u:k,v:M,room:c.id,edge:x,forward:!1})}}let d=i.map(c=>[p(c.a),p(c.b)]),m=new Set;for(let c of n){let u=c.points;u.length<3||(c.wall_splits??[]).forEach((f,g)=>{if(!f||g>=u.length)return;let x=u[g],M=N(u[(g+1)%u.length],x),k=gt(M);for(let L of f)L>r&&L<k-r&&m.add(p(rt(x,q(M,L/k))))})}let h=[];for(let c of a){let u=s[c.u],f=s[c.v],g=N(f,u),x=gt(g),M=q(g,1/x),k=[];for(let E=0;E<s.length;E++){if(E===c.u||E===c.v)continue;let $=N(s[E],u),T=Kt($,M);T<=r||T>=x-r||Math.abs(ot(M,$))<=r&&k.push({t:T,id:E})}k.sort((E,$)=>E.t-$.t);let L=[{t:0,id:c.u},...k,{t:x,id:c.v}];for(let E=0;E+1<L.length;E++){let $=L[E],T=L[E+1],St=c.forward?$.t:x-T.t,$t=c.forward?T.t:x-$.t;h.push({u:$.id,v:T.id,room:c.room,edge:c.edge,t0:St,t1:$t})}}let y=new Map;for(let c of h){let u=c.u<c.v?`${c.u}-${c.v}`:`${c.v}-${c.u}`,f=y.get(u);f||y.set(u,f=[]),f.push(c)}let b=c=>({room_id:c.room,edge:c.edge,t0:c.t0,t1:c.t1}),w=new Map;for(let c of h){let u=`${c.room}:${c.edge}`;w.set(u,[...w.get(u)??[],c.t0].sort((f,g)=>f-g))}let P=c=>{let u=n.find(g=>g.id===c.room)?.wall_heights?.[c.edge];if(!Array.isArray(u))return u;let f=w.get(`${c.room}:${c.edge}`)??[];return u[f.indexOf(c.t0)]??null},H=c=>{let u=c.map(P).filter(g=>typeof g=="number"&&g>0);if(u.length)return Math.min(...u);let f=c.map(g=>n.find(x=>x.id===g.room)?.ceiling_height);return f.every(g=>typeof g=="number"&&g>0)?Math.max(...f):void 0},I=c=>{let u=c.map(f=>n.find(g=>g.id===f.room)?.wall_thickness?.[f.edge]).filter(f=>typeof f=="number"&&f>0);return u.length?Math.max(...u):void 0},O=c=>{for(let u of c){let f=n.find(k=>k.id===u.room),g=f?.wall_slopes?.[u.edge];if(!f||!g)continue;let x=f.points[u.edge],M=f.points[(u.edge+1)%f.points.length];return{p:[x[0],x[1]],q:[M[0],M[1]],h0:Math.max(.05,g[0]),h1:Math.max(.05,g[1])}}},_=c=>c.some(u=>P(u)===0),W=c=>{let u=O(c);return u?{height:Math.max(u.h0,u.h1),slope:u}:{height:H(c)}},D=[],X=[],l=[];for(let c of y.values()){let u=c[0],f=c.find(g=>g!==u&&g.u===u.v&&g.v===u.u&&g.room!==u.room);for(let g of c)g!==u&&g!==f&&g.room!==u.room&&o.push(`overlap:${u.room}:${g.room}`);if(_(f?[u,f]:[u])){f&&D.push([u.room,f.room]),X.push(f?[b(u),b(f)]:[b(u)]);continue}if(f){let g=I([u,f])??t.interior;l.push({a:u.u,b:u.v,left:g/2,right:g/2,exterior:!1,roomLeft:u.room,roomRight:f.room,sources:[b(u),b(f)],...W([u,f])})}else l.push({a:u.u,b:u.v,left:0,right:I([u])??t.exterior,exterior:!0,roomLeft:u.room,roomRight:null,sources:[b(u)],...W([u])})}let v=c=>it(N(s[c.b],s[c.a]));for(let c of l){if(c.exterior||c.free)continue;let u=new Set;for(let g of[c.a,c.b])for(let x of l)!x.exterior||x.free||x.a!==g&&x.b!==g||Math.abs(ot(v(c),v(x)))>1e-6||(x.roomLeft===c.roomLeft?u.add("left"):x.roomLeft===c.roomRight&&u.add("right"));if(u.size!==1)continue;let f=c.left+c.right;u.has("left")?(c.left=0,c.right=f):(c.left=f,c.right=0)}let R=new Map;for(let c of l)!c.exterior&&!c.free&&c.left+c.right>0&&(c.left===0||c.right===0)&&R.set(c,c.left===0?-1:1);for(let c=!0;c;){c=!1;for(let u of l){if(u.exterior||u.free||R.has(u)||u.left!==u.right||u.left<=0)continue;let f=new Set;for(let M of[u.a,u.b]){let k=l.filter($=>$!==u&&!$.free&&($.a===M||$.b===M)&&Math.abs(ot(v(u),v($)))<=1e-6);if(k.length!==1||k[0].exterior)continue;let L=R.get(k[0]);if(!L)continue;let E=v(u)[0]*v(k[0])[0]+v(u)[1]*v(k[0])[1];f.add(E>0?L:-L)}if(f.size!==1)continue;let g=u.left+u.right,x=[...f][0];u.left=x===1?g:0,u.right=x===1?0:g,R.set(u,x),c=!0}}i.forEach((c,u)=>{let[f,g]=d[u];if(f===g)return;let x=[(c.a[0]+c.b[0])/2,(c.a[1]+c.b[1])/2],M=n.find(T=>T.points.length>=3&&B(x,T.points))?.id??null,k=(c.thickness??t.interior)/2,L=typeof c.height=="number"&&c.height>0?c.height:void 0,E=c.slope,$=E?{p:[c.a[0],c.a[1]],q:[c.b[0],c.b[1]],h0:Math.max(.05,E[0]),h1:Math.max(.05,E[1])}:void 0;l.push({free:c.id,a:f,b:g,left:k,right:k,exterior:!1,roomLeft:M,roomRight:M,sources:[],...$?{height:Math.max($.h0,$.h1),slope:$}:{height:L}})}),l=Fn(l,s,m);let C=Tn(l,s);return{walls:l.map((c,u)=>{let f=s[c.a],g=s[c.b],x=C.get(`${u}:a`),M=C.get(`${u}:b`),k=Hn([x.right,M.left,g,M.right,x.left,f],1e-6);return{id:zn(f,g),a:[f[0],f[1]],b:[g[0],g[1]],left:c.left,right:c.right,exterior:c.exterior,roomLeft:c.roomLeft,roomRight:c.roomRight,sources:c.sources,footprint:k,...c.free?{free:c.free}:{},...c.height!==void 0?{height:c.height}:{},...c.slope?{slope:c.slope}:{}}}),warnings:[...new Set(o)],open:D,noWalls:X}}function zn(n,t){let e=i=>Math.round(i*100),[r,o]=n[0]<t[0]||n[0]===t[0]&&n[1]<=t[1]?[n,t]:[t,n];return`w_${e(r[0])}_${e(r[1])}_${e(o[0])}_${e(o[1])}`}function jt(n){return{...n,a:n.b,b:n.a,left:n.right,right:n.left,roomLeft:n.roomRight,roomRight:n.roomLeft}}function Fn(n,t,e=new Set){let r=n.slice(),o=!0;for(;o;){o=!1;let i=new Map;r.forEach((s,p)=>{for(let a of[s.a,s.b]){let d=i.get(a);d||i.set(a,d=[]),d.push(p)}});for(let[s,p]of i){if(p.length!==2||e.has(s))continue;let a=r[p[0]],d=r[p[1]],m=a.b!==s&&d.a!==s;if(a.b!==s&&(a=jt(a)),d.a!==s&&(d=jt(d)),a.a===d.b)continue;let h=it(N(t[a.b],t[a.a])),y=it(N(t[d.b],t[d.a]));if(Math.abs(ot(h,y))>1e-6||Kt(h,y)<=0||a.free||d.free||a.height!==d.height||a.slope||d.slope||a.exterior!==d.exterior||a.roomLeft!==d.roomLeft||a.roomRight!==d.roomRight||Math.abs(a.left-d.left)>1e-9||Math.abs(a.right-d.right)>1e-9)continue;let b={...a,b:d.b,sources:Ln(a.sources,d.sources)},w=m?jt(b):b,P=r.filter((H,I)=>I!==p[0]&&I!==p[1]);P.push(w),r.length=0,r.push(...P),o=!0;break}}return r}function Ln(n,t){let e=n.map(r=>({...r}));for(let r of t){let o=e.find(i=>i.room_id===r.room_id&&i.edge===r.edge&&(Math.abs(i.t1-r.t0)<1e-6||Math.abs(r.t1-i.t0)<1e-6));o?(o.t0=Math.min(o.t0,r.t0),o.t1=Math.max(o.t1,r.t1)):e.push({...r})}return e}function Tn(n,t){let e=new Map;n.forEach((o,i)=>{let s=it(N(t[o.b],t[o.a])),p=[[o.a,{key:`${i}:a`,d:s,left:o.left,right:o.right,angle:Math.atan2(s[1],s[0])}],[o.b,{key:`${i}:b`,d:q(s,-1),left:o.right,right:o.left,angle:Math.atan2(-s[1],-s[0])}]];for(let[a,d]of p){let m=e.get(a);m||e.set(a,m=[]),m.push(d)}});let r=new Map;for(let[o,i]of e){let s=t[o];i.sort((d,m)=>d.angle-m.angle);let p=d=>({left:rt(s,q(Ae(d.d),d.left)),right:rt(s,q(Pe(d.d),d.right))});for(let d of i)r.set(d.key,p(d));if(i.length<2)continue;let a=4*Math.max(...i.map(d=>Math.max(d.left,d.right)))+1e-9;for(let d=0;d<i.length;d++){let m=i[d],h=i[(d+1)%i.length],y=rt(s,q(Ae(m.d),m.left)),b=rt(s,q(Pe(h.d),h.right)),w=ot(m.d,h.d);if(Math.abs(w)<1e-4)continue;let P=ot(N(b,y),h.d)/w,H=rt(y,q(m.d,P));gt(N(H,s))>a||(r.get(m.key).left=H,r.get(h.key).right=H)}}return r}function Hn(n,t){let e=n.filter((o,i)=>gt(N(o,n[(i+1)%n.length]))>t),r=!0;for(;r&&e.length>3;){r=!1;for(let o=0;o<e.length;o++){let i=e[(o+e.length-1)%e.length],s=e[o],p=e[(o+1)%e.length],a=N(s,i),d=N(p,s);if(Math.abs(ot(it(a),it(d)))<1e-7&&Kt(a,d)>0){e=e.filter((m,h)=>h!==o),r=!0;break}}}return e}function Ce(n,t,e){if(n.wall){let o=e.find(p=>p.id===n.wall);if(!o||Math.hypot(o.b[0]-o.a[0],o.b[1]-o.a[1])<.05)return null;let i=it(N(o.b,o.a));return{room:{id:n.room_id,name:"",area_id:null,points:[o.a,o.b,rt(o.a,[-i[1],i[0]])]},edge:0}}let r=t.find(o=>o.id===n.room_id);return r&&n.edge<r.points.length?{room:r,edge:n.edge}:null}var ze=()=>globalThis.__fp3dI18n||(()=>{throw new Error("NeonPlan 3D: the editor needs the main bundle loaded first")})(),Wr=ze().EXTRA_LANGUAGES;var Fe=(...n)=>ze().translate(...n);var Wn=520,Nn=4300,wt=(()=>{let n=7,t=()=>(n=n*16807%2147483647)/2147483647-.5,e=[],r=(o,i,s,p,a)=>{for(let d=0;d<a;d++){let m=d/a,h=o+(s-o)*m,y=i+(p-i)*m,b=2.2*t()+(d%7===3?2.5*t():0);e.push(`${(h+(i===p?0:b)).toFixed(1)},${(y+(i===p?b:0)).toFixed(1)}`)}};return r(5,5,395,5,70),r(395,5,395,295,54),r(395,295,5,295,70),r(5,295,5,5,54),`M${e.join(" L")} Z`})(),Le=.36,Te=5200,In=500,Vn="M0,-0.11 C0.035,-0.11 0.045,-0.06 0.042,-0.02 C0.04,0.02 0.03,0.04 0.03,0.06 C0.03,0.1 0.012,0.12 0,0.12 C-0.012,0.12 -0.03,0.1 -0.03,0.06 C-0.03,0.04 -0.04,0.02 -0.042,-0.02 C-0.045,-0.06 -0.035,-0.11 0,-0.11 Z";function Dn(n){return n.floors.length?[...n.floors].sort((t,e)=>Math.abs(t.elevation)-Math.abs(e.elevation)||e.elevation-t.elevation)[0]:null}function Un(n,t,e){let r=n.entities,o=n.devices,i=s=>!!s&&s.entity_id.startsWith("binary_sensor.")&&s.state==="on"&&/motion|occupancy|presence/.test(String(s.attributes.device_class??""));for(let s of t.placements)if(B([s.x,s.z],e.points)&&i(n.states[s.entity_id]))return!0;if(!e.area_id||!r)return!1;for(let[s,p]of Object.entries(r)){if(!s.startsWith("binary_sensor."))continue;if((p.area_id??(p.device_id?o?.[p.device_id]?.area_id:null))===e.area_id&&i(n.states[s]))return!0}return!1}function Bn(n,t,e=Math.random){for(let r=0;r<12;r++){let o=n.a+(e()-.5)*(r?1.6+r*.5:.7),i=n.x+Math.cos(o)*Le,s=n.z+Math.sin(o)*Le;if([0,1,2,3].every(a=>B([i+Math.cos(a*Math.PI/2)*.25,s+Math.sin(a*Math.PI/2)*.25],t)))return{x:i,z:s,a:o,left:!n.left}}return{x:n.x,z:n.z,a:n.a+Math.PI,left:!n.left}}function Gn(n){let t=n.points.map(r=>r[0]),e=n.points.map(r=>r[1]);for(let r=0;r<40;r++){let o=Math.min(...t)+Math.random()*(Math.max(...t)-Math.min(...t)),i=Math.min(...e)+Math.random()*(Math.max(...e)-Math.min(...e));if(B([o,i],n.points))return{x:o,z:i,a:Math.random()*Math.PI*2,left:!1}}return{x:t[0],z:e[0],a:0,left:!1}}function jn(){if(document.getElementById("m3d-parchment-font"))return;let n=document.createElement("link");n.id="m3d-parchment-font",n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&display=swap",document.head.appendChild(n)}var kt=class extends K{static properties={hass:{attribute:!1},building:{attribute:!1},config:{attribute:!1},_floorId:{state:!0},_open:{state:!0},_steps:{state:!0},_now:{state:!0}};walkers=new Map;timer;press=null;seal=null;constructor(){super(),this.building=null,this.config={},this._floorId=null,this._open="sealed",this._steps=[],this._now=Date.now()}connectedCallback(){super.connectedCallback(),jn(),this.config?.seal===!1&&(this._open="open"),this.timer=setInterval(()=>this.walk(),Wn)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}willUpdate(t){t.has("config")&&this.config?.seal===!1&&this._open==="sealed"&&(this._open="open")}t(t,e){return Fe(this.hass,t,e)}get floor(){let t=this.building;if(!t)return null;let e=this._floorId??this.config?.floor??null;return t.floors.find(r=>r.id===e||r.name===e)??Dn(t)}walk(){if(document.hidden||this._open!=="open"||!this.hass)return;let t=this.floor,e=Date.now(),r=this._steps.filter(o=>e-o.t<Te);if(t)for(let o of t.rooms){if(o.points.length<3||!Un(this.hass,t,o)){this.walkers.delete(o.id);continue}let i=Bn(this.walkers.get(o.id)??Gn(o),o.points);this.walkers.set(o.id,i);let s=i.left?-.07:.07;r.push({x:i.x-Math.sin(i.a)*s,z:i.z+Math.cos(i.a)*s,a:i.a,left:i.left,t:e})}this._steps=r,this._now=e}fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}act(t){let e=this.hass?.states[t];if(!e||Z(e))return;let r=t.split(".")[0];r==="light"||r==="switch"||r==="fan"||r==="input_boolean"?this.hass.callService("homeassistant","toggle",{entity_id:t}):r==="cover"?this.hass.callService("cover","toggle",{entity_id:t}):r==="lock"?this.hass.callService("lock",e.state==="locked"?"unlock":"lock",{entity_id:t}):r==="scene"||r==="script"?this.hass.callService(r,"turn_on",{entity_id:t}):r==="media_player"?this.hass.callService("media_player","media_play_pause",{entity_id:t}):this.fire("hass-more-info",{entityId:t})}down(t,e){t.stopPropagation();let r={id:e,long:!1};r.t=setTimeout(()=>{r.long=!0,this.fire("hass-more-info",{entityId:e})},In),this.press=r}up(t){let e=this.press;this.press=null,!(!e||e.id!==t)&&(clearTimeout(e.t),e.long||this.act(t))}sealDown(t){this.seal={x:t.clientX,at:Date.now()},t.currentTarget.setPointerCapture(t.pointerId)}sealUp(t){let e=this.seal;this.seal=null,e&&(Math.abs(t.clientX-e.x)>30||Date.now()-e.at<400)&&this.unfold()}unfold(){this._open==="sealed"&&(this._open="opening",setTimeout(()=>this._open="open",Nn))}render(){if(!this.building||!this.hass)return A`<div class="sheet empty">
        <p>${this.t("m3d_parch_loading")}</p>
      </div>`;let e=this.floor,r=this.config?.title||this.t("m3d_parch_title");if(!e)return A`<div class="sheet empty">
        <p>${this.t("m3d_parch_empty")}</p>
      </div>`;let o=this._open,i=this.renderFace(e,r,o==="opening");if(o==="open")return A`<div class="sheet st-open">
        <div class="flat">${i}</div>
      </div>`;let s=this.paperBack();return A`<div class="sheet st-${o}">
      <div class="stage">
        <div class="panel mid"><div class="face">${i}</div></div>
        <div class="panel left">
          <div class="face">
            ${i}
            <div class="shade"></div>
          </div>
          <div class="back">${s}</div>
        </div>
        <div class="panel right">
          <div class="face">
            ${i}
            <div class="shade"></div>
          </div>
          <div class="back">${s}</div>
        </div>
      </div>
      <div class="cover">
        <div class="fold-title">${r}</div>
        <button
          class="seal"
          aria-label=${this.t("m3d_parch_open")}
          @pointerdown=${p=>this.sealDown(p)}
          @pointerup=${p=>this.sealUp(p)}
        >
          ${this.sealSvg(r,"l")} ${this.sealSvg(r,"r")}
        </button>
        <p class="hint">${this.t("m3d_parch_seal_hint")}</p>
      </div>
    </div>`}sealSvg(t,e){let r=(t.trim().split(/\s+/).pop()??"M").slice(0,1);return A`<svg
      class="half ${e}"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <defs>
        <clipPath id=${`seal-${e}`}>
          <path
            d=${e==="l"?"M0 0 L52 0 L46 22 L55 38 L45 55 L54 72 L47 88 L50 100 L0 100 Z":"M52 0 L100 0 L100 100 L50 100 L47 88 L54 72 L45 55 L55 38 L46 22 Z"}
          />
        </clipPath>
        <radialGradient id=${`wax-${e}`} cx="38%" cy="34%" r="70%">
          <stop offset="0" stop-color="#c2372c" />
          <stop offset="0.55" stop-color="#8e1b17" />
          <stop offset="1" stop-color="#5a0d0a" />
        </radialGradient>
      </defs>
      <g clip-path=${`url(#seal-${e})`}>
        <path
          d="M50 4 C62 6 66 2 74 10 C84 14 90 22 92 32 C98 42 96 52 94 60 C96 72 88 80 80 86 C72 94 62 96 50 96 C38 98 28 92 20 86 C10 80 4 70 6 58 C2 48 4 38 10 28 C14 18 24 10 34 8 C40 4 46 6 50 4 Z"
          fill=${`url(#wax-${e})`}
        />
        <circle
          cx="50"
          cy="50"
          r="29"
          fill="none"
          stroke="#4d0b09"
          stroke-width="3"
          opacity="0.8"
        />
        <circle
          cx="50"
          cy="50"
          r="23"
          fill="none"
          stroke="#d65a4c"
          stroke-width="1"
          opacity="0.5"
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
          ${r}
        </text>
        <ellipse
          cx="36"
          cy="28"
          rx="12"
          ry="6"
          fill="#fff"
          opacity="0.12"
          transform="rotate(-30 36 28)"
        />
      </g>
    </svg>`}renderFace(t,e,r){let o=this.building;return A`<div class="page ${r?"inking":""}">
      ${this.paperFace()}
      ${o.floors.length>1?A`<nav class="ribbons">
              ${[...o.floors].sort((i,s)=>s.elevation-i.elevation).map(i=>A`<button
                      aria-pressed=${i.id===t.id}
                      @click=${()=>this._floorId=i.id}
                    >
                      ${i.name}
                    </button>`)}
            </nav>`:S}
      ${this.renderPlan(t)}
      <aside class="cartouche title">
        <b>${e}</b><span>${t.name}</span>
      </aside>
      ${this.renderPeople()} ${this.renderWeather()}
      ${(this.config?.actions??[]).length?A`<div class="stamps">
              ${(this.config.actions??[]).filter(i=>this.hass.states[i]).map(i=>A`<button @click=${()=>this.act(i)}>${Y(this.hass,i)}</button>`)}
            </div>`:S}
    </div>`}paperFace(){return A`<svg
      class="paper"
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="sheet"><path d=${wt} /></clipPath>
        <radialGradient id="tone" cx="48%" cy="46%" r="75%">
          <stop offset="0" stop-color="#f2e2b9" />
          <stop offset="0.6" stop-color="#e6cd96" />
          <stop offset="1" stop-color="#caa266" />
        </radialGradient>
        <filter id="age" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012"
            numOctaves="4"
            seed="11"
          />
          <feColorMatrix
            values="0 0 0 0 0.42  0 0 0 0 0.27  0 0 0 0 0.08  0 0 0 1.1 -0.42"
          />
        </filter>
        <filter id="fibres" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.006 0.18"
            numOctaves="2"
            seed="5"
          />
          <feColorMatrix
            values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.08  0 0 0 0.9 -0.38"
          />
        </filter>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.1"
            numOctaves="2"
            seed="4"
          />
          <feColorMatrix
            values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0.45 -0.05"
          />
        </filter>
        <filter id="foxing" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.09"
            numOctaves="2"
            seed="23"
          />
          <feColorMatrix
            values="0 0 0 0 0.45  0 0 0 0 0.25  0 0 0 0 0.07  0 0 0 4 -2.55"
          />
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        <filter id="burn" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="soft"><feGaussianBlur stdDeviation="1.4" /></filter>
      </defs>
      <g clip-path="url(#sheet)">
        <rect width="400" height="300" fill="url(#tone)" />
        <rect width="400" height="300" filter="url(#age)" opacity="0.75" />
        <rect width="400" height="300" filter="url(#fibres)" opacity="0.28" />
        <rect width="400" height="300" filter="url(#foxing)" opacity="0.8" />
        <rect width="400" height="300" filter="url(#grain)" />
        <!-- a ring left by a cup, long ago -->
        <ellipse
          cx="318"
          cy="226"
          rx="27"
          ry="25"
          fill="none"
          stroke="#7a4a17"
          stroke-width="2.2"
          opacity="0.22"
          filter="url(#soft)"
        />
        <ellipse
          cx="318"
          cy="226"
          rx="24"
          ry="22"
          fill="#8a5a22"
          opacity="0.06"
        />
        <!-- the creases: a fold in three across, once down the middle -->
        ${[133.3,266.7].map(t=>z`<rect x=${t-7} y="0" width="7" height="300" fill="#3b2208" opacity="0.07" filter="url(#soft)" />
            <rect x=${t} y="0" width="5" height="300" fill="#fff8e6" opacity="0.18" filter="url(#soft)" />
            <line x1=${t} y1="0" x2=${t} y2="300" stroke="#5a3a14" stroke-width="0.6" opacity="0.35" />`)}
        <rect
          x="0"
          y="146"
          width="400"
          height="5"
          fill="#3b2208"
          opacity="0.06"
          filter="url(#soft)"
        />
        <line
          x1="0"
          y1="150"
          x2="400"
          y2="150"
          stroke="#5a3a14"
          stroke-width="0.5"
          opacity="0.25"
        />
        <!-- the rim, darkened and scorched -->
        <path
          d=${wt}
          fill="none"
          stroke="#4a2a08"
          stroke-width="26"
          opacity="0.5"
          filter="url(#burn)"
        />
        <path
          d=${wt}
          fill="none"
          stroke="#2e1704"
          stroke-width="3"
          opacity="0.35"
          filter="url(#soft)"
        />
      </g>
    </svg>`}paperBack(){return A`<svg
      class="paper"
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g clip-path="url(#sheet)">
        <rect width="400" height="300" fill="#dcc08a" />
        <rect width="400" height="300" filter="url(#age)" opacity="0.9" />
        <rect width="400" height="300" filter="url(#fibres)" opacity="0.32" />
        <rect width="400" height="300" filter="url(#grain)" />
        <path
          d=${wt}
          fill="none"
          stroke="#4a2a08"
          stroke-width="26"
          opacity="0.45"
          filter="url(#burn)"
        />
      </g>
    </svg>`}renderPlan(t){let e=this.hass,r=this.building.settings,o=Oe(t.rooms,{exterior:r.wall_exterior,interior:r.wall_interior},t.walls??[]).walls,i=[...t.rooms.flatMap(l=>l.points),...o.flatMap(l=>l.footprint)];if(!i.length)return A`<p class="note">${this.t("m3d_parch_empty")}</p>`;let s=i.map(l=>l[0]),p=i.map(l=>l[1]),a=1.6,[d,m]=[Math.min(...s)-a,Math.min(...p)-a],[h,y]=[Math.max(...s)-d+a,Math.max(...p)-m+a*1.6],b=Me(e,[t]),w=l=>`${l[0].toFixed(3)},${l[1].toFixed(3)}`,P=this._open==="opening",H=o.map((l,v)=>z`<polygon class="wall ${l.exterior?"outer":""} ${P?"ink":""}" style=${P?`animation-delay:${(1.9+v*.03).toFixed(2)}s`:""} points=${l.footprint.map(w).join(" ")}></polygon>`),I=t.rooms.filter(l=>l.points.length>=3).map(l=>{let v=l.points.reduce((u,f)=>u+f[0],0)/l.points.length,R=l.points.reduce((u,f)=>u+f[1],0)/l.points.length,C=Math.max(...l.points.map(u=>u[0]))-Math.min(...l.points.map(u=>u[0])),V=Math.min(.42,C/Math.max(5,l.name.length*.55)),c=Se(e,t,l,"temperature");return z`<text class="room-name" x=${v} y=${R-.1} font-size=${V}>${l.name}</text>
          ${c!==null?z`<text class="room-temp" x=${v} y=${R+V*.9} font-size=${V*.72}>${c.toFixed(1)}°</text>`:S}`}),O=t.furniture.filter(l=>!Vt(l.type)&&l.w*l.d>.05&&l.type!=="stairs").map(l=>z`<rect class="furn" x=${l.x-l.w/2} y=${l.z-l.d/2} width=${l.w} height=${l.d} rx="0.04" transform=${`rotate(${l.rotation} ${l.x} ${l.z})`}></rect>`),_=t.furniture.filter(l=>l.type==="stairs").map(l=>{let v=Math.max(4,Math.round(l.d/.27));return z`<g transform=${`rotate(${l.rotation} ${l.x} ${l.z})`}>
          <rect class="furn" x=${l.x-l.w/2} y=${l.z-l.d/2} width=${l.w} height=${l.d}></rect>
          ${Array.from({length:v-1},(R,C)=>z`<line class="tread" x1=${l.x-l.w/2} x2=${l.x+l.w/2} y1=${l.z-l.d/2+(C+1)*l.d/v} y2=${l.z-l.d/2+(C+1)*l.d/v}></line>`)}
        </g>`}),W=t.openings.map(l=>{let v=Ce(l,t.rooms,t.walls??[]);if(!v)return S;let R=v.room.points,C=R[v.edge%R.length],V=R[(v.edge+1)%R.length],c=Math.hypot(V[0]-C[0],V[1]-C[1])||1,u=(V[0]-C[0])/c,f=(V[1]-C[1])/c,g=C[0]+u*l.offset,x=C[1]+f*l.offset,M=b.get(l.id),k=M?Ee(e,M,l.type):null,L=!!k?.sensed&&(Re(k,l.type)||k.tilt>.02),E=l.width/2,$=[g-u*E,x-f*E],T=[g+u*E,x+f*E],St=-f,$t=u,Yt=z`<line class="gap" x1=${$[0]} y1=${$[1]} x2=${T[0]} y2=${T[1]}></line>`;if(l.type==="window")return z`${Yt}<line class="win ${L?"open":""}" x1=${$[0]} y1=${$[1]} x2=${T[0]} y2=${T[1]}></line>`;let G=l.width*(l.leaves===2?.5:1),J=l.hinge==="right"?T:$,Mt=l.swing==="out"?-1:1,He=[J[0]+St*G*Mt,J[1]+$t*G*Mt],Zt=l.hinge==="right"?[J[0]-u*G,J[1]-f*G]:[J[0]+u*G,J[1]+f*G];return z`${Yt}<path class="door ${L?"open":""}" d=${`M${w(J)} L${w(He)} A${G} ${G} 0 0 ${l.hinge==="right"==Mt>0?0:1} ${Zt[0]},${Zt[1]}`}></path>`}),D=this._steps.map(l=>{let v=(this._now-l.t)/Te;return z`<path class="foot" d=${Vn} opacity=${Math.max(0,.85*(1-v)).toFixed(2)}
        transform=${`translate(${l.x.toFixed(3)} ${l.z.toFixed(3)}) rotate(${(l.a*180/Math.PI+90).toFixed(1)}) scale(${l.left?-1:1} 1)`}></path>`}),X=this.things(t).map(l=>{let v=e.states[l.id],R=F(l.id),C=v.state==="on"||v.state==="open"||v.state==="playing"||v.state==="unlocked",V=R==="light"?$e(v):null,c=g=>this.down(g,l.id),u=()=>this.up(l.id);if(R==="light")return z`<g class="candle ${C?"lit":""}" transform=${`translate(${l.x} ${l.z})`} @pointerdown=${c} @pointerup=${u} role="button" aria-label=${Y(e,l.id)}>
          <circle r="0.42" class="hit"></circle>
          ${C?z`<circle r=${.35+.35*(V?.level??1)} class="halo"></circle>`:S}
          <rect x="-0.07" y="-0.05" width="0.14" height="0.3" rx="0.02" class="wax"></rect>
          <line x1="0" y1="-0.05" x2="0" y2="-0.1" class="wick"></line>
          ${C?z`<path class="flame" d="M0,-0.32 C0.06,-0.22 0.07,-0.15 0,-0.09 C-0.07,-0.15 -0.06,-0.22 0,-0.32 Z"></path>`:z`<path class="smoke" d="M0,-0.12 c0.05,-0.05 -0.05,-0.1 0,-0.16"></path>`}
        </g>`;let f=R==="lock"?v.state==="locked"?"\u26BF":"\u26B7":R==="media"?"\u266B":R==="climate"?"\u263C":R==="cover"?"\u2630":R==="camera"?"\u25C9":R==="switch"||R==="fan"?"\u2723":"\u2726";return z`<g class="mark ${C?"on":""}" transform=${`translate(${l.x} ${l.z})`} @pointerdown=${c} @pointerup=${u} role="button" aria-label=${Y(e,l.id)}>
        <circle r="0.34" class="hit"></circle>
        <text class="glyph" y="0.13" font-size="0.42">${f}</text>
      </g>`});return A`<svg
      class="plan"
      viewBox=${`${d} ${m} ${h} ${y}`}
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
        ${t.rooms.map(l=>z`<polygon class="floor-ink" points=${l.points.map(w).join(" ")}></polygon>`)}
        ${O} ${_} ${H} ${W}
      </g>
      ${D} ${I} ${X}
      ${this.compass(d+h-1.3,m+y-1.5)}
    </svg>`}compass(t,e){let r=this.building?.settings?.north??0;return z`<g class="rose" transform=${`translate(${t} ${e}) rotate(${-r})`}>
      <circle r="0.75"></circle>
      <path d="M0,-0.95 L0.16,0 L0,0.95 L-0.16,0 Z"></path>
      <path d="M-0.95,0 L0,0.16 L0.95,0 L0,-0.16 Z" class="soft"></path>
      <text y="-1.05" font-size="0.36">N</text>
    </g>`}things(t){let e=this.hass,r=new Map,o=new Set(["light","lock","media","climate","cover","camera","switch","fan"]);for(let i of t.placements)e.states[i.entity_id]&&o.has(F(i.entity_id)??"")&&r.set(i.entity_id,{id:i.entity_id,x:i.x,z:i.z});for(let i of t.furniture){let s=i.entity&&i.entity!=="none"?i.entity:null;s&&e.states[s]&&!r.has(s)&&(Vt(i.type)||o.has(F(s)??""))&&r.set(s,{id:s,x:i.x,z:i.z})}return[...r.values()]}renderPeople(){let t=this.hass,e=this.config?.people??Object.keys(t.states).filter(a=>a.startsWith("person."));if(!e.length)return S;let r=a=>{let d=Object.values(t.states).find(m=>m.entity_id.startsWith("zone.")&&m.attributes.friendly_name&&String(m.attributes.friendly_name).toLowerCase()===a.state.toLowerCase());return a.state==="not_home"?this.t("m3d_parch_far"):String(d?.attributes.friendly_name??a.state)},o=e.map(a=>t.states[a]).filter(a=>!!a),i=o.filter(a=>a.state==="home"),s=o.filter(a=>a.state!=="home"),p=a=>String(a.attributes.friendly_name??a.entity_id.slice(7));return A`<aside class="cartouche people">
      <b>${this.t("m3d_parch_home")}</b>
      ${i.length?i.map(a=>A`<span>${p(a)}</span>`):A`<span class="soft">${this.t("m3d_parch_nobody")}</span>`}
      ${s.length?A`<b>${this.t("m3d_parch_away")}</b>
              ${s.map(a=>A`<span>${p(a)} <i>· ${r(a)}</i></span>`)}`:S}
    </aside>`}renderWeather(){let t=Object.values(this.hass.states).find(i=>i.entity_id.startsWith("weather."));if(!t)return S;let e=t.attributes.temperature,r=String(t.attributes.temperature_unit??"\xB0");return A`<aside
      class="cartouche weather"
      @click=${()=>this.fire("hass-more-info",{entityId:t.entity_id})}
    >
      <span class="sky">${{sunny:"\u2600","clear-night":"\u263E",cloudy:"\u2601",partlycloudy:"\u26C5",rainy:"\u2602",pouring:"\u2614",snowy:"\u2744","snowy-rainy":"\u2744",fog:"\u224B",windy:"\u0F04","windy-variant":"\u0F04",lightning:"\u03DF","lightning-rainy":"\u03DF",hail:"\u2744"}[t.state]??"\u2601"}</span>
      <span
        >${typeof e=="number"?`${Math.round(e)} ${r}`:""}</span
      >
    </aside>`}static styles=Rt`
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
      user-select: none;
      perspective: 1600px;
    }
    .flat,
    .stage,
    .page,
    .face,
    .back {
      position: absolute;
      inset: 0;
    }
    .paper {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      filter: drop-shadow(0 14px 18px rgba(40, 20, 0, 0.35));
    }
    .plan {
      position: absolute;
      inset: 4% 3% 9% 3%;
      width: 94%;
      height: 87%;
    }
    /* folded in three: the flaps turn about the creases at a third and two thirds */
    .stage {
      transform-style: preserve-3d;
    }
    .panel {
      position: absolute;
      inset: 0;
      transform-style: preserve-3d;
    }
    .panel .face,
    .panel .back {
      backface-visibility: hidden;
    }
    .mid .face {
      clip-path: inset(0 33.333% 0 33.333%);
    }
    .left {
      transform-origin: 33.333% 50%;
      transform: rotateY(178deg);
    }
    .left .face {
      clip-path: inset(0 66.667% 0 0);
    }
    .left .back {
      transform: rotateY(180deg);
      clip-path: inset(0 0 0 66.667%);
    }
    .right {
      transform-origin: 66.667% 50%;
      transform: rotateY(-176deg) translateZ(-1px);
    }
    .right .face {
      clip-path: inset(0 0 0 66.667%);
    }
    .right .back {
      transform: rotateY(180deg);
      clip-path: inset(0 66.667% 0 0);
    }
    .shade {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        rgba(40, 20, 0, 0.45),
        rgba(40, 20, 0, 0.1)
      );
      opacity: 0;
      pointer-events: none;
    }
    .st-opening .right {
      animation: flap-r 1.15s cubic-bezier(0.45, 0.05, 0.25, 1) 0.55s both;
    }
    .st-opening .left {
      animation: flap-l 1.15s cubic-bezier(0.45, 0.05, 0.25, 1) 1.2s both;
    }
    .st-opening .right .shade {
      animation: shade 1.15s ease-out 0.55s both;
    }
    .st-opening .left .shade {
      animation: shade 1.15s ease-out 1.2s both;
    }
    @keyframes flap-r {
      from {
        transform: rotateY(-176deg) translateZ(-1px);
      }
      to {
        transform: rotateY(0deg);
      }
    }
    @keyframes flap-l {
      from {
        transform: rotateY(178deg);
      }
      to {
        transform: rotateY(0deg);
      }
    }
    @keyframes shade {
      0% {
        opacity: 0.9;
      }
      100% {
        opacity: 0;
      }
    }
    /* the outside: a title in ink and the wax seal */
    .cover {
      position: absolute;
      left: 33.333%;
      width: 33.333%;
      top: 0;
      bottom: 0;
      display: grid;
      place-items: center;
      align-content: center;
      gap: 14px;
      pointer-events: none;
      transform: translateZ(4px);
    }
    .fold-title {
      font-size: clamp(20px, 3.2vw, 34px);
      font-style: italic;
      color: var(--ink);
      opacity: 0.85;
    }
    .seal {
      position: relative;
      width: 110px;
      height: 110px;
      border: 0;
      background: none;
      padding: 0;
      cursor: pointer;
      touch-action: none;
      pointer-events: auto;
      filter: drop-shadow(0 5px 6px rgba(60, 10, 5, 0.5));
    }
    .st-sealed .seal {
      animation: breathe 2.8s ease-in-out infinite;
    }
    .half {
      position: absolute;
      inset: 0;
    }
    .st-opening .half.l {
      animation: break-l 0.9s cubic-bezier(0.3, 0.1, 0.6, 1) both;
    }
    .st-opening .half.r {
      animation: break-r 0.9s cubic-bezier(0.3, 0.1, 0.6, 1) both;
    }
    .st-opening .fold-title,
    .st-opening .hint {
      animation: away 0.5s ease-in both;
    }
    @keyframes break-l {
      20% {
        transform: translate(-4px, 0) rotate(-6deg);
        opacity: 1;
      }
      100% {
        transform: translate(-70px, 140px) rotate(-70deg);
        opacity: 0;
      }
    }
    @keyframes break-r {
      20% {
        transform: translate(4px, 0) rotate(6deg);
        opacity: 1;
      }
      100% {
        transform: translate(70px, 150px) rotate(80deg);
        opacity: 0;
      }
    }
    @keyframes away {
      to {
        opacity: 0;
      }
    }
    @keyframes breathe {
      50% {
        transform: scale(1.05) rotate(-2deg);
      }
    }
    .hint {
      font-style: italic;
      color: var(--ink-soft);
      margin: 0;
      font-size: 13px;
      text-align: center;
      padding: 0 8px;
    }
    /* once open, the ink: walls first, then names, candles and marks */
    .inking .room-name,
    .inking .room-temp,
    .inking .candle,
    .inking .mark,
    .inking .cartouche,
    .inking .stamps,
    .inking .ribbons,
    .inking .rose {
      animation: ink-in 1.2s ease-out 2.9s both;
    }
    @keyframes ink-in {
      from {
        opacity: 0;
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
    .door.open,
    .win.open {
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

    .empty {
      display: grid;
      place-items: center;
    }
    .empty p,
    .note {
      position: relative;
      font-style: italic;
    }
  `};customElements.get("m3d-parchment")||customElements.define("m3d-parchment",kt);export{kt as M3dParchment};
